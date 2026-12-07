import { useEffect, useMemo, useState } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { DistrictStats } from '../data/turkeyDistrictsData';
import { GeoLatLng, getProvinceCenter } from '../data/turkeyGeoCoords';

export interface ResolvedDistrictGeo {
  position: GeoLatLng;
  viewport?: google.maps.LatLngBoundsLiteral;
  isLiveResolved: boolean;
}

// Session-only in-memory lookup (not persisted to disk/storage)
const SESSION_GEO_CACHE: Record<string, ResolvedDistrictGeo> = {};

function buildFallbackPosition(
  provinceCenter: GeoLatLng,
  index: number,
  total: number,
  isMerkez: boolean
): GeoLatLng {
  if (isMerkez || index === 0) {
    return provinceCenter;
  }
  const ringIdx = index - 1;
  const ringCount = Math.max(1, total - 1);
  const angle = (ringIdx / ringCount) * Math.PI * 2 + 0.35;
  const radiusLat = 0.11 + (ringIdx % 2) * 0.065;
  const radiusLng = radiusLat * 1.28;
  return {
    lat: Number((provinceCenter.lat + Math.sin(angle) * radiusLat).toFixed(5)),
    lng: Number((provinceCenter.lng + Math.cos(angle) * radiusLng).toFixed(5)),
  };
}

/**
 * Resolves exact real geographic coordinates and viewport bounds for each district
 * of a province using Google Maps Places API (New) Place.searchByText.
 */
export function useDistrictGeoLocations(
  provinceId: string | null,
  provinceName: string | null,
  districts: DistrictStats[]
): {
  positions: Record<string, ResolvedDistrictGeo>;
  isResolving: boolean;
} {
  const placesLib = useMapsLibrary('places');
  const [resolvedMap, setResolvedMap] = useState<Record<string, ResolvedDistrictGeo>>({});
  const [isResolving, setIsResolving] = useState<boolean>(false);

  const provinceCenter = useMemo(
    () => (provinceId ? getProvinceCenter(provinceId) : { lat: 39.05, lng: 35.25 }),
    [provinceId]
  );

  // Immediate baseline positions (uses session cache if already resolved, else clean radial fallback)
  const basePositions = useMemo(() => {
    const out: Record<string, ResolvedDistrictGeo> = {};
    districts.forEach((dist, idx) => {
      const cacheKey = `${dist.provinceId}::${dist.name}`;
      if (SESSION_GEO_CACHE[cacheKey]) {
        out[dist.id] = SESSION_GEO_CACHE[cacheKey];
      } else {
        out[dist.id] = {
          position: buildFallbackPosition(provinceCenter, idx, districts.length, dist.isMerkez),
          isLiveResolved: false,
        };
      }
    });
    return out;
  }, [districts, provinceCenter]);

  useEffect(() => {
    if (!placesLib || !provinceId || !provinceName || districts.length === 0) {
      return;
    }

    let cancelled = false;
    const missing = districts.filter((d) => !SESSION_GEO_CACHE[`${d.provinceId}::${d.name}`]);

    if (missing.length === 0) {
      const cached: Record<string, ResolvedDistrictGeo> = {};
      districts.forEach((d) => {
        const hit = SESSION_GEO_CACHE[`${d.provinceId}::${d.name}`];
        if (hit) cached[d.id] = hit;
      });
      setResolvedMap(cached);
      return;
    }

    setIsResolving(true);
    const regionCode = provinceId === 'kktc' ? 'CY' : 'TR';
    const countryLabel = provinceId === 'kktc' ? 'KKTC' : 'Türkiye';

    const resolveAll = async () => {
      const updates: Record<string, ResolvedDistrictGeo> = {};

      await Promise.all(
        missing.map(async (dist) => {
          const cacheKey = `${dist.provinceId}::${dist.name}`;
          const queryName =
            dist.name === 'Merkez'
              ? `${provinceName} Merkez, ${countryLabel}`
              : `${dist.name}, ${provinceName}, ${countryLabel}`;

          try {
            const { places } = await placesLib.Place.searchByText({
              textQuery: queryName,
              fields: ['location', 'viewport'],
              region: regionCode,
              language: 'tr',
              maxResultCount: 1,
              locationBias: {
                center: provinceCenter,
                radius: 50000,
              },
              internalUsageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio'],
            });

            const first = places?.[0];
            if (first?.location) {
              const pos: GeoLatLng = {
                lat: first.location.lat(),
                lng: first.location.lng(),
              };
              const vp = first.viewport ? first.viewport.toJSON() : undefined;
              const entry: ResolvedDistrictGeo = {
                position: pos,
                viewport: vp,
                isLiveResolved: true,
              };
              SESSION_GEO_CACHE[cacheKey] = entry;
              updates[dist.id] = entry;
            }
          } catch {
            // Keep graceful fallback coordinates if Places search is unavailable
          }
        })
      );

      if (!cancelled) {
        setResolvedMap((prev) => ({ ...prev, ...updates }));
        setIsResolving(false);
      }
    };

    void resolveAll();

    return () => {
      cancelled = true;
    };
  }, [placesLib, provinceId, provinceName, districts, provinceCenter]);

  const mergedPositions = useMemo(() => {
    const out: Record<string, ResolvedDistrictGeo> = { ...basePositions };
    for (const key of Object.keys(resolvedMap)) {
      if (out[key]) {
        out[key] = resolvedMap[key];
      }
    }
    return out;
  }, [basePositions, resolvedMap]);

  return { positions: mergedPositions, isResolving };
}
