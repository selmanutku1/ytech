import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Map as GoogleMap,
  AdvancedMarker,
  useMap,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import { TURKEY_PROVINCES } from '../data/mockData';
import { MainNavCategory, ProvinceData } from '../types';
import {
  Plus,
  Minus,
  RotateCcw,
  MapPin,
  Eye,
  Tent,
  Camera,
  GraduationCap,
  ArrowLeft,
  Users,
  Activity,
  HeartHandshake,
  HeartPulse,
  BookOpen,
  Building2,
  UserCheck,
  ChevronRight,
  Layers,
  ExternalLink,
  Compass,
  Loader2,
  Maximize2,
  Minimize2,
  Globe,
  CheckCircle2,
  ShieldCheck,
  Award,
  Sparkles,
  Search,
  X,
  Calendar,
  HandCoins,
  MessageSquareText,
} from 'lucide-react';
import { PROVINCE_IMAGE_COUNTS, findLocationImage } from '../data/locationImages';
import { getGencYesilayForProvince, MAJOR_UNIVERSITY_HUBS } from '../data/gencYesilayData';
import {
  formatCurrencyTL,
  formatMillionsTL,
  getBagisNationalTotals,
  getBagisStatsForProvince,
  MAJOR_DONATION_HUBS,
} from '../data/bagisSponsorlukData';
import { DistrictStats, getDistrictsForProvince } from '../data/turkeyDistrictsData';
import {
  PROVINCE_GEO_COORDS,
  TURKEY_DEFAULT_CENTER,
  TURKEY_DEFAULT_ZOOM,
  getProvinceCenter,
} from '../data/turkeyGeoCoords';
import {
  UYEF_COUNTRIES,
  UYEF_CONTINENT_ORDER,
  UYEF_FULL_NAME,
  UYEF_LOGO_URL,
  UYEF_SHORT_NAME,
  UYEF_WORLD_CENTER,
  UYEF_WORLD_ZOOM,
  UyefContinent,
  UyefCountry,
  getUyefCountryStats,
} from '../data/uyefCountriesData';
import { useDistrictGeoLocations } from '../hooks/useDistrictGeoLocations';
import { hasGoogleMapsApiKey } from './GoogleMapsProvider';
import { useDataRandomizer } from '../context/RandomizerContext';
import { normalizeTurkish, searchCitiesAndCountries } from '../utils/mapSearch';
import {
  DistrictMetricKey,
  DistrictStatDetailView,
  ProvinceMetricKey,
  ProvinceStatDetailView,
  UyefMetricKey,
  UyefStatDetailView,
} from './MapStatDetailView';

interface TurkeyMapProps {
  activeCategory: MainNavCategory;
  selectedProvince: ProvinceData | null;
  onSelectProvince: (prov: ProvinceData) => void;
  onSelectCategory?: (cat: MainNavCategory) => void;
  externalFocusedUyefId?: string | null;
  onFocusedUyefChange?: (countryId: string | null) => void;
  externalFocusedProvinceId?: string | null;
  onFocusedProvinceChange?: (provinceId: string | null) => void;
  searchTerm?: string;
  onSearchChange?: (term: string) => void;
  provinces?: ProvinceData[];
}

type MapStyleMode = 'roadmap' | 'terrain' | 'hybrid';

const Z_INDEX_SELECTED = 1000;
const Z_INDEX_HOVER = 999;

/** Official UYEF (Uluslararası Yeşilay Federasyonu) emblem */
const UyefLogoImg: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <img
    src={UYEF_LOGO_URL}
    alt={UYEF_SHORT_NAME}
    draggable={false}
    className={`${className} object-contain select-none`}
  />
);

interface MapCameraControllerProps {
  isUyefMode: boolean;
  focusedUyefCountry: UyefCountry | null;
  focusedProvince: ProvinceData | null;
  focusedDistrict: DistrictStats | null;
  districtPositions: Record<
    string,
    { position: { lat: number; lng: number }; viewport?: google.maps.LatLngBoundsLiteral; isLiveResolved: boolean }
  >;
  districts: DistrictStats[];
  resetSignal: number;
  zoomDeltaSignal: { seq: number; delta: number };
}

const MapCameraController: React.FC<MapCameraControllerProps> = ({
  isUyefMode,
  focusedUyefCountry,
  focusedProvince,
  focusedDistrict,
  districtPositions,
  districts,
  resetSignal,
  zoomDeltaSignal,
}) => {
  const map = useMap('turkey-main-map');
  const fittedProvinceRef = useRef<string | null>(null);
  const prevUyefModeRef = useRef<boolean>(isUyefMode);

  // Manual +/- zoom buttons
  useEffect(() => {
    if (!map || zoomDeltaSignal.seq === 0) return;
    const current = map.getZoom() ?? (isUyefMode ? UYEF_WORLD_ZOOM : TURKEY_DEFAULT_ZOOM);
    map.setZoom(Math.max(2, Math.min(16, current + zoomDeltaSignal.delta)));
  }, [map, zoomDeltaSignal, isUyefMode]);

  // Reset to full view (World for UYEF, Turkey for domestic categories)
  useEffect(() => {
    if (!map || resetSignal === 0) return;
    fittedProvinceRef.current = null;
    if (isUyefMode) {
      map.panTo(UYEF_WORLD_CENTER);
      map.setZoom(UYEF_WORLD_ZOOM);
    } else {
      map.panTo(TURKEY_DEFAULT_CENTER);
      map.setZoom(TURKEY_DEFAULT_ZOOM);
    }
  }, [map, resetSignal, isUyefMode]);

  // Smooth transition when toggling between Turkey mode and UYEF World mode
  useEffect(() => {
    if (!map) return;
    if (prevUyefModeRef.current !== isUyefMode) {
      prevUyefModeRef.current = isUyefMode;
      fittedProvinceRef.current = null;
      if (isUyefMode) {
        if (!focusedUyefCountry) {
          map.panTo(UYEF_WORLD_CENTER);
          map.setZoom(UYEF_WORLD_ZOOM);
        }
      } else {
        map.panTo(TURKEY_DEFAULT_CENTER);
        map.setZoom(TURKEY_DEFAULT_ZOOM);
      }
    }
  }, [map, isUyefMode, focusedUyefCountry]);

  // Smooth zoom to selected UYEF country
  useEffect(() => {
    if (!map || !isUyefMode || !focusedUyefCountry) return;
    map.panTo({ lat: focusedUyefCountry.lat, lng: focusedUyefCountry.lng });
    map.setZoom(focusedUyefCountry.isHeadquarters ? 6 : 5.2);
  }, [map, isUyefMode, focusedUyefCountry]);

  // Smooth zoom to Province when clicked
  useEffect(() => {
    if (!map || isUyefMode) return;
    if (!focusedProvince) {
      fittedProvinceRef.current = null;
      return;
    }
    if (focusedDistrict) return;

    const center = getProvinceCenter(focusedProvince.id);
    const liveEntries = districts
      .map((d) => districtPositions[d.id])
      .filter((entry) => entry && entry.isLiveResolved);

    if (liveEntries.length >= 2) {
      const bounds = new google.maps.LatLngBounds();
      liveEntries.forEach((entry) => bounds.extend(entry.position));
      bounds.extend(center);
      map.fitBounds(bounds, { top: 68, bottom: 48, left: 48, right: 390 });
      fittedProvinceRef.current = focusedProvince.id;
    } else if (districts.length === 1 && districtPositions[districts[0].id]?.position) {
      map.panTo(districtPositions[districts[0].id].position);
      map.setZoom(12);
      fittedProvinceRef.current = focusedProvince.id;
    } else if (fittedProvinceRef.current !== focusedProvince.id) {
      map.panTo(center);
      map.setZoom(focusedProvince.id === 'istanbul' ? 10 : 9);
    }
  }, [map, isUyefMode, focusedProvince, focusedDistrict, districts, districtPositions]);

  // Smooth zoom to District when clicked
  useEffect(() => {
    if (!map || isUyefMode || !focusedDistrict) return;
    const geo = districtPositions[focusedDistrict.id];
    if (!geo) return;

    if (geo.viewport) {
      map.fitBounds(geo.viewport, { top: 72, bottom: 56, left: 56, right: 390 });
      const listener = google.maps.event.addListenerOnce(map, 'idle', () => {
        const z = map.getZoom();
        if (z && z > 13.5) {
          map.setZoom(13.5);
        }
      });
      return () => {
        google.maps.event.removeListener(listener);
      };
    } else {
      map.panTo(geo.position);
      map.setZoom(12);
    }
  }, [map, isUyefMode, focusedDistrict, districtPositions]);

  return null;
};

export const TurkeyMap: React.FC<TurkeyMapProps> = ({
  activeCategory,
  selectedProvince,
  onSelectProvince,
  onSelectCategory,
  externalFocusedUyefId = null,
  onFocusedUyefChange,
  externalFocusedProvinceId = null,
  onFocusedProvinceChange,
  searchTerm = '',
  onSearchChange,
  provinces = TURKEY_PROVINCES,
}) => {
  const { randomSeed, randomVersion } = useDataRandomizer();
  const apiStatus = useApiLoadingStatus();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapSearchRef = useRef<HTMLDivElement>(null);
  const [isMapFullscreen, setIsMapFullscreen] = useState(false);
  const [mapTypeId, setMapTypeId] = useState<MapStyleMode>('roadmap');
  const [hoveredProvince, setHoveredProvince] = useState<ProvinceData | null>(null);
  const [hoveredDistrictId, setHoveredDistrictId] = useState<string | null>(null);
  const [isMapSearchOpen, setIsMapSearchOpen] = useState(false);

  // UYEF (Uluslararası Yeşilay Federasyonu) world representation state
  const isUyefMode = activeCategory === 'uyef';
  const [hoveredUyefCountry, setHoveredUyefCountry] = useState<UyefCountry | null>(null);
  const [focusedUyefCountryId, setFocusedUyefCountryId] = useState<string | null>(null);
  const [uyefContinentFilter, setUyefContinentFilter] = useState<UyefContinent | 'all'>('all');

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (mapSearchRef.current && !mapSearchRef.current.contains(e.target as Node)) {
        setIsMapSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMapFullscreen) {
        setIsMapFullscreen(false);
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
      }
    };
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setIsMapFullscreen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [isMapFullscreen]);

  const toggleMapFullscreen = useCallback(async () => {
    if (!isMapFullscreen) {
      setIsMapFullscreen(true);
      try {
        if (mapContainerRef.current && !document.fullscreenElement && mapContainerRef.current.requestFullscreen) {
          await mapContainerRef.current.requestFullscreen();
        }
      } catch {
        // Fallback: fixed inset-0 viewport fullscreen remains active cleanly
      }
    } else {
      setIsMapFullscreen(false);
      try {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
        }
      } catch {
        // Ignore exit errors
      }
    }
  }, [isMapFullscreen]);

  // Interactive drilldown state on the real Google Map: Turkey -> Province -> District
  const [focusedProvinceId, setFocusedProvinceId] = useState<string | null>(null);
  const [focusedDistrictId, setFocusedDistrictId] = useState<string | null>(null);
  const [activeDistrictMetric, setActiveDistrictMetric] = useState<DistrictMetricKey | null>(null);
  const [activeProvinceMetric, setActiveProvinceMetric] = useState<ProvinceMetricKey | null>(null);
  const [activeUyefMetric, setActiveUyefMetric] = useState<UyefMetricKey | null>(null);
  const [resetSignal, setResetSignal] = useState<number>(0);
  const [zoomDeltaSignal, setZoomDeltaSignal] = useState<{ seq: number; delta: number }>({
    seq: 0,
    delta: 0,
  });

  // Reset active stat card drill-down whenever focused province, district, or UYEF country changes
  useEffect(() => {
    setActiveDistrictMetric(null);
    setActiveProvinceMetric(null);
  }, [focusedProvinceId, focusedDistrictId]);

  useEffect(() => {
    setActiveUyefMetric(null);
  }, [focusedUyefCountryId, isUyefMode]);

  // Sync external country selection (e.g. from CategoryDetailPanel or Header search)
  useEffect(() => {
    if (externalFocusedUyefId) {
      setFocusedUyefCountryId(externalFocusedUyefId);
    }
  }, [externalFocusedUyefId]);

  // Sync external province selection (e.g. from Header search)
  useEffect(() => {
    if (externalFocusedProvinceId) {
      setFocusedProvinceId(externalFocusedProvinceId);
      setFocusedDistrictId(null);
    }
  }, [externalFocusedProvinceId]);

  // Clean up focus states when toggling between UYEF and Turkey categories
  useEffect(() => {
    if (isUyefMode) {
      setFocusedProvinceId(null);
      setFocusedDistrictId(null);
      setHoveredProvince(null);
    } else {
      setFocusedUyefCountryId(null);
      setHoveredUyefCountry(null);
      setUyefContinentFilter('all');
    }
  }, [isUyefMode]);

  // Clean up focus state when in REHAB mode if focused on a province without REHAB
  useEffect(() => {
    if (activeCategory === 'rehap' && focusedProvinceId) {
      if (!['bursa', 'diyarbakir', 'kayseri'].includes(focusedProvinceId)) {
        setFocusedProvinceId(null);
        setFocusedDistrictId(null);
      }
    }
  }, [activeCategory, focusedProvinceId]);

  const focusedUyefCountry = useMemo(
    () => (focusedUyefCountryId ? UYEF_COUNTRIES.find((c) => c.id === focusedUyefCountryId) || null : null),
    [focusedUyefCountryId]
  );

  const normalizedQuery = useMemo(() => normalizeTurkish(searchTerm), [searchTerm]);
  const hasSearchQuery = normalizedQuery.length > 0;

  const liveSearchSuggestions = useMemo(
    () => searchCitiesAndCountries(searchTerm, provinces),
    [searchTerm, provinces]
  );

  const filteredUyefCountries = useMemo(() => {
    const qLower = searchTerm.trim().toLocaleLowerCase('tr-TR');
    return UYEF_COUNTRIES.filter((c) => {
      if (uyefContinentFilter !== 'all' && c.continent !== uyefContinentFilter) {
        return false;
      }
      if (normalizedQuery) {
        return (
          c.name.toLocaleLowerCase('tr-TR').includes(qLower) ||
          normalizeTurkish(c.name).includes(normalizedQuery) ||
          c.capital.toLocaleLowerCase('tr-TR').includes(qLower) ||
          normalizeTurkish(c.capital).includes(normalizedQuery) ||
          c.continent.toLocaleLowerCase('tr-TR').includes(qLower) ||
          normalizeTurkish(c.continent).includes(normalizedQuery) ||
          c.organizationName.toLocaleLowerCase('tr-TR').includes(qLower)
        );
      }
      return true;
    }).sort((a, b) => b.lat - a.lat);
  }, [searchTerm, normalizedQuery, uyefContinentFilter]);

  const uyefContinentCounts = useMemo(() => {
    const counts: Record<string, number> = { all: UYEF_COUNTRIES.length };
    UYEF_CONTINENT_ORDER.forEach((cont) => {
      counts[cont] = UYEF_COUNTRIES.filter((c) => c.continent === cont).length;
    });
    return counts;
  }, []);

  const focusedProvince = useMemo(
    () => (focusedProvinceId ? provinces.find((p) => p.id === focusedProvinceId) || null : null),
    [focusedProvinceId, provinces]
  );

  // Districts for the zoomed-in province (re-fetched when global randomVersion changes)
  const focusedDistricts = useMemo(() => {
    void randomVersion;
    if (!focusedProvince) return [];
    const all = getDistrictsForProvince(focusedProvince.id);
    if (activeCategory === 'rehap') {
      const REHAB_DISTRICT_MAP: Record<string, string> = {
        bursa: 'Nilüfer',
        diyarbakir: 'Sur',
        kayseri: 'İncesu',
      };
      const allowedDistrict = REHAB_DISTRICT_MAP[focusedProvince.id];
      if (!allowedDistrict) return [];
      return all.filter(
        (d) => d.name.toLocaleLowerCase('tr-TR') === allowedDistrict.toLocaleLowerCase('tr-TR')
      );
    }
    return all;
  }, [focusedProvince, activeCategory, randomVersion]);

  const focusedDistrict = useMemo(
    () => (focusedDistrictId ? focusedDistricts.find((d) => d.id === focusedDistrictId) || null : null),
    [focusedDistrictId, focusedDistricts]
  );

  // Resolve real district geographic locations via Google Places API (New)
  const { positions: districtGeoMap, isResolving: isResolvingDistricts } = useDistrictGeoLocations(
    isUyefMode ? null : focusedProvince?.id || null,
    isUyefMode ? null : focusedProvince?.name || null,
    isUyefMode ? [] : focusedDistricts
  );

  // Filter provinces based on active category & search term (matches province or district name with Turkish/ASCII support)
  const filteredProvinces = useMemo(() => {
    if (isUyefMode) return [];
    const qLower = searchTerm.trim().toLocaleLowerCase('tr-TR');
    return provinces
      .filter((p) => {
        if (normalizedQuery) {
          const matchProv =
            p.name.toLocaleLowerCase('tr-TR').includes(qLower) ||
            normalizeTurkish(p.name).includes(normalizedQuery) ||
            (p.plate ? String(p.plate) === normalizedQuery : false);
          const matchDist = getDistrictsForProvince(p.id).some(
            (d) =>
              d.name.toLocaleLowerCase('tr-TR').includes(qLower) ||
              normalizeTurkish(d.name).includes(normalizedQuery)
          );
          if (!matchProv && !matchDist) return false;
        }
        if (activeCategory === 'sube') return p.subeCount > 0;
        if (activeCategory === 'yedam') return p.yedamCount > 0;
        if (activeCategory === 'rehap') return p.rehapCount > 0;
        if (activeCategory === 'genclik') return p.genclikCount > 0;
        if (activeCategory === 'genc_yesilay') return getGencYesilayForProvince(p.id).total > 0;
        if (activeCategory === 'kamp') return (p.kampCount || 0) > 0;
        if (activeCategory === 'tasinmaz') return p.tasinmazCount > 0;
        return true;
      })
      .sort((a, b) => {
        const latA = PROVINCE_GEO_COORDS[a.id]?.lat ?? 39;
        const latB = PROVINCE_GEO_COORDS[b.id]?.lat ?? 39;
        return latB - latA; // Southern pins have higher base zIndex
      });
  }, [isUyefMode, provinces, searchTerm, normalizedQuery, activeCategory]);

  const handleProvinceClick = useCallback(
    (province: ProvinceData) => {
      setHoveredProvince(null);
      setFocusedProvinceId(province.id);
      setFocusedDistrictId(null);
      onFocusedProvinceChange?.(province.id);
    },
    [onFocusedProvinceChange]
  );

  const handleDistrictClick = useCallback((district: DistrictStats) => {
    setFocusedDistrictId(district.id);
  }, []);

  const handleUyefCountryClick = useCallback(
    (country: UyefCountry) => {
      setHoveredUyefCountry(null);
      setFocusedUyefCountryId(country.id);
      onFocusedUyefChange?.(country.id);
    },
    [onFocusedUyefChange]
  );

  const handleResetToWorld = useCallback(() => {
    setFocusedUyefCountryId(null);
    onFocusedUyefChange?.(null);
    setResetSignal((s) => s + 1);
  }, [onFocusedUyefChange]);

  const handleResetToTurkey = useCallback(() => {
    if (isUyefMode) {
      handleResetToWorld();
      return;
    }
    setFocusedDistrictId(null);
    setFocusedProvinceId(null);
    onFocusedProvinceChange?.(null);
    setResetSignal((s) => s + 1);
  }, [isUyefMode, handleResetToWorld, onFocusedProvinceChange]);

  const handleSwitchToTurkey = useCallback(() => {
    setFocusedUyefCountryId(null);
    onFocusedUyefChange?.(null);
    setFocusedDistrictId(null);
    setFocusedProvinceId(null);
    onFocusedProvinceChange?.(null);
    onSelectCategory?.('tumu');
  }, [onFocusedUyefChange, onFocusedProvinceChange, onSelectCategory]);

  const handleJumpToCity = useCallback(
    (prov: ProvinceData) => {
      setIsMapSearchOpen(false);
      if (isUyefMode) {
        onSelectCategory?.('tumu');
      }
      setFocusedUyefCountryId(null);
      onFocusedUyefChange?.(null);
      setFocusedProvinceId(prov.id);
      setFocusedDistrictId(null);
      onFocusedProvinceChange?.(prov.id);
    },
    [isUyefMode, onSelectCategory, onFocusedUyefChange, onFocusedProvinceChange]
  );

  const handleJumpToCountry = useCallback(
    (country: UyefCountry) => {
      setIsMapSearchOpen(false);
      if (!isUyefMode) {
        onSelectCategory?.('uyef');
      }
      setFocusedProvinceId(null);
      setFocusedDistrictId(null);
      onFocusedProvinceChange?.(null);
      setFocusedUyefCountryId(country.id);
      onFocusedUyefChange?.(country.id);
    },
    [isUyefMode, onSelectCategory, onFocusedProvinceChange, onFocusedUyefChange]
  );

  const handleBackToProvince = useCallback(() => {
    setFocusedDistrictId(null);
  }, []);

  const handleZoomIn = () =>
    setZoomDeltaSignal((prev) => ({ seq: prev.seq + 1, delta: 1 }));
  const handleZoomOut = () =>
    setZoomDeltaSignal((prev) => ({ seq: prev.seq + 1, delta: -1 }));

  const provinceDistrictTotals = useMemo(() => {
    return focusedDistricts.reduce(
      (acc, d) => {
        acc.gonullu += d.gonulluSayisi;
        acc.faaliyet += d.faaliyetSayisi;
        acc.yedam += d.yedamDanisan;
        return acc;
      },
      { gonullu: 0, faaliyet: 0, yedam: 0 }
    );
  }, [focusedDistricts]);

  const mapAvailable =
    hasGoogleMapsApiKey() &&
    apiStatus !== APILoadingStatus.FAILED &&
    apiStatus !== APILoadingStatus.AUTH_FAILURE;

  return (
    <div
      ref={mapContainerRef}
      data-native-randomized="true"
      className={
        isMapFullscreen
          ? 'fixed inset-0 z-[100] w-screen h-[100dvh] bg-[#eaf2ec] overflow-hidden select-none'
          : 'relative w-full h-[430px] sm:h-[520px] lg:h-[580px] rounded-2xl bg-[#eaf2ec] overflow-hidden border border-emerald-950/10 select-none shadow-sm'
      }
    >
      {/* Top-Left Category, Türkiye/UYEF Switcher, Continent Filters & Live Search */}
      <div className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 z-20 flex flex-wrap items-center gap-1.5 sm:gap-2 max-w-[calc(100%-64px)] sm:max-w-[calc(100%-280px)]">
        {isUyefMode ? (
          <>
            {focusedUyefCountry ? (
              <div className="flex items-center gap-1.5 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-md border border-cyan-950/10 text-xs font-bold">
                <button
                  type="button"
                  onClick={handleResetToWorld}
                  className="text-cyan-700 hover:text-cyan-900 hover:underline flex items-center gap-1 cursor-pointer"
                  title={UYEF_FULL_NAME}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{UYEF_SHORT_NAME} (70 Ülke)</span>
                </button>
                <span className="text-slate-300">/</span>
                <span className="text-slate-900 font-black">{focusedUyefCountry.name}</span>
              </div>
            ) : (
              <div className="relative group/uyefbadge">
                <span
                  title={UYEF_FULL_NAME}
                  className="px-3.5 py-1.5 bg-white/95 backdrop-blur-md rounded-xl text-xs font-bold text-[#00473e] shadow-md border border-cyan-950/15 flex items-center gap-2 cursor-help"
                >
                  <span className="w-6 h-6 rounded-full bg-white border border-emerald-200 flex items-center justify-center shrink-0 p-0.5 shadow-2xs">
                    <UyefLogoImg className="w-full h-full" />
                  </span>
                  <span className="font-black text-cyan-800 underline decoration-dotted underline-offset-2">
                    {UYEF_SHORT_NAME}
                  </span>
                  <span className="text-slate-400">·</span>
                  <span className="truncate">
                    Kuruluşunu Tamamlamış {filteredUyefCountries.length} / {UYEF_COUNTRIES.length} Ülke Temsilciliği
                  </span>
                </span>
                {/* Hover Full-Name Tooltip */}
                <div className="pointer-events-none opacity-0 group-hover/uyefbadge:opacity-100 transition-all duration-150 absolute left-0 top-full mt-1.5 z-50 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-[11px] font-extrabold whitespace-nowrap shadow-xl border border-slate-700">
                  {UYEF_FULL_NAME}
                </div>
              </div>
            )}

            {/* Quick Return to Türkiye Button (visible in both normal & fullscreen UYEF views) */}
            {onSelectCategory && (
              <button
                type="button"
                onClick={handleSwitchToTurkey}
                title="Türkiye Haritasına Geç (81 İl + KKTC)"
                className="px-3 py-1.5 bg-[#00473e] hover:bg-emerald-800 text-white rounded-xl text-xs font-extrabold shadow-md border border-white/25 flex items-center gap-1.5 cursor-pointer transition-all"
              >
                <MapPin className="w-3.5 h-3.5 text-emerald-300" />
                <span>Türkiye</span>
              </button>
            )}

            {/* Continent Quick Filter Bar */}
            <div className="flex items-center gap-1 bg-white/95 backdrop-blur-md p-1 rounded-xl shadow-md border border-slate-200/90 text-[10px] sm:text-[10.5px] font-bold overflow-x-auto max-w-full">
              <button
                type="button"
                onClick={() => setUyefContinentFilter('all')}
                className={`px-2 py-1 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  uyefContinentFilter === 'all'
                    ? 'bg-cyan-700 text-white shadow-2xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Tümü ({uyefContinentCounts.all})
              </button>
              {UYEF_CONTINENT_ORDER.map((cont) => (
                <button
                  key={cont}
                  type="button"
                  onClick={() => setUyefContinentFilter(cont)}
                  className={`px-2 py-1 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    uyefContinentFilter === cont
                      ? 'bg-cyan-700 text-white shadow-2xs'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {cont} ({uyefContinentCounts[cont]})
                </button>
              ))}
            </div>
          </>
        ) : focusedProvince ? (
          <div className="flex items-center gap-1.5 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-md border border-emerald-950/10 text-xs font-bold">
            <button
              type="button"
              onClick={handleResetToTurkey}
              className="text-emerald-700 hover:text-emerald-900 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Türkiye</span>
            </button>
            <span className="text-slate-300">/</span>
            <button
              type="button"
              onClick={handleBackToProvince}
              className={`cursor-pointer ${
                focusedDistrict
                  ? 'text-emerald-700 hover:underline font-extrabold'
                  : 'text-slate-900 font-black'
              }`}
            >
              {activeCategory === 'rehap'
                ? `${focusedProvince.name} · ${focusedDistricts[0]?.name || ''} (REHAB Merkezi)`
                : `${focusedProvince.name} (${focusedDistricts.length} İlçe)`}
            </button>
            {focusedDistrict && (
              <>
                <span className="text-slate-300">/</span>
                <span className="text-slate-900 font-black">{focusedDistrict.name}</span>
              </>
            )}
            {isResolvingDistricts && (
              <Loader2 className="w-3.5 h-3.5 text-emerald-600 animate-spin ml-1" />
            )}
          </div>
        ) : (
          <>
            <span
              className={`px-2.5 sm:px-3.5 py-1 sm:py-1.5 backdrop-blur-md rounded-xl text-[10.5px] sm:text-xs font-bold shadow-md border flex items-center gap-1.5 sm:gap-2 max-w-[230px] sm:max-w-none ${
                activeCategory === 'sube'
                  ? 'bg-[#FBEAF2]/95 text-[#80305C] border-[#D69AB7]'
                  : 'bg-white/95 text-[#00473e] border-emerald-950/10'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  activeCategory === 'sube' ? 'bg-[#80305C]' : 'bg-emerald-500'
                }`}
              />
              <span className="truncate">
                {activeCategory === 'tumu' && 'Türkiye Geneli Gerçek Harita (81 İl + KKTC · İl/İlçe Yakınlaştırma)'}
                {activeCategory === 'sube' && 'Şube Başkanlıkları (120 Şube · İl/İlçe Yakınlaştırma)'}
                {activeCategory === 'yedam' && 'YEDAM - Yeşilay Danışmanlık Merkezleri (114 Merkez)'}
                {activeCategory === 'rehap' && 'REHAB - Yataklı Rehabilitasyon Merkezleri (3 Merkez)'}
                {activeCategory === 'genclik' && 'Yeşilay Gençlik Merkezleri (6 Merkez)'}
                {activeCategory === 'genc_yesilay' && 'Genç Yeşilay Öğrenci Toplulukları (134 Üniversite · 2.450 Lise)'}
                {activeCategory === 'kamp' && 'Yeşilay Kamp Merkezleri (Düzce Yaylagöl & Osmaniye)'}
                {activeCategory === 'tasinmaz' && 'Vakıf & Cemiyet Taşınmazları (243 Taşınmaz)'}
                {activeCategory === 'bagis' && `Bağış ve Sponsorluk İstatistikleri (${formatMillionsTL(getBagisNationalTotals().toplamBagisM)} · 81 İl + KKTC)`}
              </span>
            </span>

            {onSelectCategory && (
              <div className="relative group/uyefquick">
                <button
                  type="button"
                  onClick={() => onSelectCategory('uyef')}
                  title={UYEF_FULL_NAME}
                  className="px-3 py-1.5 bg-gradient-to-r from-cyan-700 to-emerald-700 hover:from-cyan-800 hover:to-emerald-800 text-white rounded-xl text-xs font-extrabold shadow-md border border-white/25 flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center p-0.5 shrink-0">
                    <UyefLogoImg className="w-full h-full" />
                  </span>
                  <span>{UYEF_SHORT_NAME}</span>
                  <span className="px-1.5 py-0.2 rounded-md bg-white/20 text-[10px] font-black">
                    {UYEF_COUNTRIES.length} Ülke
                  </span>
                </button>
                <div className="pointer-events-none opacity-0 group-hover/uyefquick:opacity-100 transition-all duration-150 absolute left-0 top-full mt-1.5 z-50 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-[11px] font-extrabold whitespace-nowrap shadow-xl border border-slate-700">
                  {UYEF_FULL_NAME} (70 Ülke Temsilciliği)
                </div>
              </div>
            )}
          </>
        )}

        {/* Live Map Search Input (shown only in Fullscreen map mode where Header is hidden) */}
        {isMapFullscreen && (
        <div ref={mapSearchRef} className="relative">
          <div className="relative flex items-center">
            <Search className="w-3.5 h-3.5 text-emerald-700 absolute left-2.5 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onFocus={() => setIsMapSearchOpen(true)}
              onChange={(e) => {
                onSearchChange?.(e.target.value);
                setIsMapSearchOpen(true);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setIsMapSearchOpen(false);
                } else if (e.key === 'Enter' && hasSearchQuery) {
                  if (isUyefMode && liveSearchSuggestions.countries.length > 0) {
                    handleJumpToCountry(liveSearchSuggestions.countries[0].country);
                  } else if (!isUyefMode && liveSearchSuggestions.cities.length > 0) {
                    handleJumpToCity(liveSearchSuggestions.cities[0].province);
                  } else if (liveSearchSuggestions.countries.length > 0) {
                    handleJumpToCountry(liveSearchSuggestions.countries[0].country);
                  } else if (liveSearchSuggestions.cities.length > 0) {
                    handleJumpToCity(liveSearchSuggestions.cities[0].province);
                  }
                }
              }}
              placeholder="İl veya ülke ara..."
              className="w-36 sm:w-52 pl-8 pr-7 py-1.5 bg-white/95 backdrop-blur-md border border-slate-200/95 focus:border-emerald-500 rounded-xl text-[11px] sm:text-[11.5px] font-bold text-slate-800 placeholder-slate-400 shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500/25"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange?.('');
                  setIsMapSearchOpen(false);
                }}
                title="Aramayı Temizle"
                className="absolute right-2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Live Letter-by-Letter City & Country Highlights Popover */}
          {isMapSearchOpen && hasSearchQuery && (
            <div className="absolute left-0 top-full mt-1.5 w-[min(20rem,calc(100vw-24px))] bg-white/98 backdrop-blur-md rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50 animate-in fade-in slide-in-from-top-1 duration-150">
              {liveSearchSuggestions.cities.length === 0 && liveSearchSuggestions.countries.length === 0 ? (
                <div className="p-3.5 text-center text-[11px] font-semibold text-slate-500">
                  &ldquo;{searchTerm}&rdquo; ile eşleşen şehir veya ülke bulunamadı.
                </div>
              ) : (
                <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                  {(isUyefMode
                    ? (['countries', 'cities'] as const)
                    : (['cities', 'countries'] as const)
                  ).map((section) => {
                    if (section === 'countries' && liveSearchSuggestions.countries.length > 0) {
                      return (
                        <div key="map-countries" className="p-1.5">
                          <div className="px-2 py-1 text-[9.5px] font-black uppercase tracking-wider text-cyan-700 flex items-center justify-between">
                            <span>Ülkeler · {UYEF_SHORT_NAME}</span>
                            <span className="text-slate-400">{liveSearchSuggestions.countries.length}</span>
                          </div>
                          {liveSearchSuggestions.countries.slice(0, 5).map(({ country, isPrefix }) => (
                            <button
                              key={country.id}
                              type="button"
                              onClick={() => handleJumpToCountry(country)}
                              className="w-full px-2 py-1.5 rounded-xl hover:bg-cyan-50 flex items-center justify-between gap-2 text-left cursor-pointer transition-colors"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span className="w-5 h-5 rounded-full bg-white border border-emerald-200 p-0.5 flex items-center justify-center shrink-0">
                                  <UyefLogoImg className="w-full h-full" />
                                </span>
                                <div className="min-w-0">
                                  <div className="text-[11.5px] font-extrabold text-slate-900 truncate">
                                    {country.name}
                                  </div>
                                  <div className="text-[9.5px] text-slate-500 truncate">
                                    {country.capital} · {country.continent}
                                  </div>
                                </div>
                              </div>
                              {isPrefix && (
                                <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[9px] font-black shrink-0">
                                  Öne Çıkan
                                </span>
                              )}
                            </button>
                          ))}
                        </div>
                      );
                    }

                    if (section === 'cities' && liveSearchSuggestions.cities.length > 0) {
                      return (
                        <div key="map-cities" className="p-1.5">
                          <div className="px-2 py-1 text-[9.5px] font-black uppercase tracking-wider text-emerald-700 flex items-center justify-between">
                            <span>Şehirler · Türkiye</span>
                            <span className="text-slate-400">{liveSearchSuggestions.cities.length}</span>
                          </div>
                          {liveSearchSuggestions.cities.slice(0, 5).map(({ province, matchedDistrict, isPrefix }) => (
                            <button
                              key={province.id}
                              type="button"
                              onClick={() => handleJumpToCity(province)}
                              className="w-full px-2 py-1.5 rounded-xl hover:bg-emerald-50 flex items-center justify-between gap-2 text-left cursor-pointer transition-colors"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span
                                  data-no-randomize="true"
                                  className={`w-5 h-5 rounded-md text-[9.5px] font-black flex items-center justify-center shrink-0 ${
                                    isPrefix ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
                                  }`}
                                >
                                  {province.plate || 'KT'}
                                </span>
                                <div className="min-w-0">
                                  <div className="text-[11.5px] font-extrabold text-slate-900 truncate">
                                    {province.name}
                                    {matchedDistrict && (
                                      <span className="ml-1 text-[10px] font-semibold text-emerald-600">
                                        ({matchedDistrict})
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-[9.5px] text-slate-500 truncate">
                                    {province.region}
                                  </div>
                                </div>
                              </div>
                              {isPrefix && (
                                <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-black shrink-0">
                                  Öne Çıkan
                                </span>
                              )}
                            </button>
                          ))}
                        </div>
                      );
                    }

                    return null;
                  })}
                </div>
              )}
            </div>
          )}
        </div>
        )}
      </div>

      {/* Top-Right Map Type Switcher & Zoom Controls */}
      <div
        className={`absolute top-2.5 sm:top-3.5 z-20 flex items-start gap-1.5 sm:gap-2 transition-all duration-300 ${
          focusedProvince || focusedUyefCountry
            ? 'right-2.5 sm:right-3.5 md:right-[388px]'
            : 'right-2.5 sm:right-3.5'
        }`}
      >
        {/* Map-Only Fullscreen Toggle */}
        <button
          type="button"
          onClick={toggleMapFullscreen}
          title={isMapFullscreen ? 'Harita Tam Ekrandan Çık (ESC)' : 'Sadece Haritayı Tam Ekran Yap'}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl shadow-md border text-[11px] font-extrabold transition-all cursor-pointer ${
            isMapFullscreen
              ? 'bg-slate-900 hover:bg-slate-800 text-white border-slate-700'
              : 'bg-white/95 hover:bg-emerald-50 text-[#00473e] border-slate-200/90 backdrop-blur-md'
          }`}
        >
          {isMapFullscreen ? (
            <>
              <Minimize2 className="w-3.5 h-3.5 text-emerald-300" />
              <span>Tam Ekrandan Çık</span>
            </>
          ) : (
            <>
              <Maximize2 className="w-3.5 h-3.5 text-emerald-600" />
              <span className="hidden md:inline">Tam Ekran</span>
            </>
          )}
        </button>

        {/* Map Type Pills */}
        <div className="hidden sm:flex items-center bg-white/95 backdrop-blur-md rounded-xl shadow-md border border-slate-200/90 p-1 text-[11px] font-bold">
          {(
            [
              { id: 'roadmap', label: 'Harita' },
              { id: 'terrain', label: 'Arazi' },
              { id: 'hybrid', label: 'Uydu' },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setMapTypeId(mode.id)}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                mapTypeId === mode.id
                  ? 'bg-[#00473e] text-white shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>

        {/* Zoom +/- and Reset */}
        <div className="flex flex-col bg-white/95 backdrop-blur-md rounded-xl shadow-md border border-slate-200/90 overflow-hidden">
          <button
            type="button"
            onClick={handleZoomIn}
            title="Yakınlaştır"
            className="p-2 hover:bg-slate-100 text-slate-700 transition-colors border-b border-slate-100 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            title="Uzaklaştır"
            className="p-2 hover:bg-slate-100 text-slate-700 transition-colors border-b border-slate-100 cursor-pointer"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleResetToTurkey}
            title={isUyefMode ? 'Dünya Haritasına Dön' : 'Türkiye Haritasına Dön'}
            className="p-2 hover:bg-emerald-50 text-emerald-700 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* REAL GOOGLE MAP */}
      {mapAvailable ? (
        <div className="w-full h-full">
          <GoogleMap
            id="turkey-main-map"
            mapId="0123456789abcdef"
            defaultCenter={isUyefMode ? UYEF_WORLD_CENTER : TURKEY_DEFAULT_CENTER}
            defaultZoom={isUyefMode ? UYEF_WORLD_ZOOM : TURKEY_DEFAULT_ZOOM}
            minZoom={2}
            maxZoom={16}
            mapTypeId={mapTypeId}
            gestureHandling="greedy"
            disableDefaultUI
            clickableIcons={false}
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            style={{ width: '100%', height: '100%' }}
          >
            <MapCameraController
              isUyefMode={isUyefMode}
              focusedUyefCountry={focusedUyefCountry}
              focusedProvince={focusedProvince}
              focusedDistrict={focusedDistrict}
              districtPositions={districtGeoMap}
              districts={focusedDistricts}
              resetSignal={resetSignal}
              zoomDeltaSignal={zoomDeltaSignal}
            />

            {/* UYEF MODE: ALL 70 ESTABLISHED COUNTRY REPRESENTATION ICONS */}
            {isUyefMode &&
              filteredUyefCountries.map((country, idx) => {
                const isSelected = focusedUyefCountry?.id === country.id;
                const isHovered = hoveredUyefCountry?.id === country.id;
                const isHQ = Boolean(country.isHeadquarters);
                const isPrefixMatch =
                  hasSearchQuery && normalizeTurkish(country.name).startsWith(normalizedQuery);
                const isSearchHighlighted = hasSearchQuery;

                let zIndex = idx + 10;
                if (isHQ) zIndex = 800;
                if (isSearchHighlighted) zIndex = isPrefixMatch ? 900 + idx : 850 + idx;
                if (isHovered) zIndex = Z_INDEX_HOVER;
                if (isSelected) zIndex = Z_INDEX_SELECTED;

                const showLabel = isSelected || isHovered || isHQ || isSearchHighlighted;

                return (
                  <AdvancedMarker
                    key={country.id}
                    position={{ lat: country.lat, lng: country.lng }}
                  >
                    <div
                      onMouseEnter={() => setHoveredUyefCountry(country)}
                      onMouseLeave={() => setHoveredUyefCountry(null)}
                      onClick={() => handleUyefCountryClick(country)}
                      style={{ transform: 'translate(-50%, -50%)' }}
                      className="relative flex flex-col items-center cursor-pointer select-none transition-all duration-150"
                      title={`${country.name} — ${UYEF_SHORT_NAME} (${UYEF_FULL_NAME})`}
                    >
                      <div
                        className={`rounded-full flex items-center justify-center bg-white border-2 transition-all duration-200 p-0.5 ${
                          isSelected
                            ? 'w-10 h-10 border-[#00473e] ring-4 ring-emerald-400/60 shadow-xl scale-115'
                            : isHovered
                            ? 'w-9 h-9 border-emerald-600 ring-4 ring-emerald-300/60 shadow-lg scale-115'
                            : isPrefixMatch
                            ? 'w-9 h-9 border-amber-500 ring-4 ring-amber-400/70 shadow-xl scale-110'
                            : isSearchHighlighted
                            ? 'w-8 h-8 border-cyan-600 ring-3 ring-cyan-300/60 shadow-lg scale-105'
                            : isHQ
                            ? 'w-9 h-9 border-amber-400 ring-2 ring-[#00473e] shadow-lg'
                            : 'w-7 h-7 border-emerald-600/85 hover:border-[#00473e] shadow-md'
                        }`}
                      >
                        <UyefLogoImg className="w-full h-full" />
                      </div>

                      {showLabel && (
                        <div
                          className={`mt-1 px-2 py-0.5 rounded-lg text-[10px] font-extrabold whitespace-nowrap shadow-md pointer-events-none flex items-center gap-1 ${
                            isSelected
                              ? 'bg-[#00473e] text-white border border-amber-300/60'
                              : isHovered
                              ? 'bg-slate-900 text-white'
                              : isPrefixMatch
                              ? 'bg-amber-400 text-slate-950 border border-amber-600 shadow-lg'
                              : isSearchHighlighted
                              ? 'bg-cyan-700 text-white border border-cyan-300'
                              : 'bg-amber-50/95 text-[#00473e] border border-amber-300'
                          }`}
                        >
                          <span>{country.name}</span>
                          {isHQ && (
                            <span className="text-[9px] font-black uppercase px-1 rounded bg-[#00473e] text-amber-200">
                              Merkez
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </AdvancedMarker>
                );
              })}

            {/* LEVEL 1: PROVINCE MARKERS (shown across Turkey; completely hidden when zoomed into a province) */}
            {!focusedProvince &&
              filteredProvinces.map((province, index) => {
                const coords = PROVINCE_GEO_COORDS[province.id];
                if (!coords) return null;

                const isSelected = selectedProvince?.id === province.id;
                const isHovered = hoveredProvince?.id === province.id;
                const isIstanbul = province.id === 'istanbul';
                const isKamp = (province.kampCount || 0) > 0;
                const isSubeMode = activeCategory === 'sube';
                const isSubeHub = province.subeCount >= 2 || isIstanbul;
                const isGencYesilayMode = activeCategory === 'genc_yesilay';
                const isBagisMode = activeCategory === 'bagis';
                const isRehabMode = activeCategory === 'rehap';
                const isMajorUniHub = MAJOR_UNIVERSITY_HUBS.has(province.id);
                const isMajorDonationHub = MAJOR_DONATION_HUBS.has(province.id);
                const gencStats = getGencYesilayForProvince(province.id);
                const bagisStats = getBagisStatsForProvince(province);
                const isPrefixMatch =
                  hasSearchQuery && normalizeTurkish(province.name).startsWith(normalizedQuery);
                const isSearchHighlighted = hasSearchQuery;

                const showLabel =
                  !focusedProvince &&
                  (isHovered ||
                    isSelected ||
                    isSearchHighlighted ||
                    isRehabMode ||
                    isIstanbul ||
                    isKamp ||
                    province.plate === 6 ||
                    province.plate === 35 ||
                    province.plate === 16 ||
                    province.plate === 7 ||
                    province.plate === 1 ||
                    province.plate === 27 ||
                    province.plate === 42 ||
                    province.plate === 61 ||
                    province.plate === 21 ||
                    province.plate === 25 ||
                    (isSubeMode && isSubeHub) ||
                    (isGencYesilayMode && isMajorUniHub) ||
                    (isBagisMode && isMajorDonationHub));

                let zIndex = index + 1;
                if (isSearchHighlighted) zIndex = isPrefixMatch ? 900 + index : 850 + index;
                if (isHovered) zIndex = Z_INDEX_HOVER;
                if (isSelected) zIndex = Z_INDEX_SELECTED;

                return (
                  <AdvancedMarker
                    key={province.id}
                    position={coords}
                    zIndex={zIndex}
                    title={`${province.name} — Yakınlaşmak için tıklayın`}
                    onClick={() => handleProvinceClick(province)}
                  >
                    <div
                      onMouseEnter={() => setHoveredProvince(province)}
                      onMouseLeave={() => setHoveredProvince(null)}
                      className={`relative flex flex-col items-center cursor-pointer transition-all duration-150 ${
                        focusedProvince ? 'opacity-45 hover:opacity-100 scale-90' : 'opacity-100'
                      }`}
                    >
                      <div
                        className={`rounded-full transition-all duration-200 flex items-center justify-center border ${
                          isHovered && isSubeMode
                            ? 'w-6 h-6 bg-[#80305C] border-white ring-4 ring-[#D69AB7]/75 text-white shadow-lg scale-125'
                            : isHovered
                            ? 'w-6 h-6 bg-[#00473e] border-white ring-4 ring-emerald-400/50 text-white shadow-lg scale-125'
                            : isPrefixMatch
                            ? 'w-5.5 h-5.5 bg-amber-500 border-white ring-4 ring-amber-300/80 text-white shadow-lg scale-115'
                            : isSearchHighlighted
                            ? 'w-5 h-5 bg-[#00473e] border-white ring-3 ring-emerald-400/70 text-white shadow-md scale-105'
                            : isSubeMode && (isSelected || isSubeHub)
                            ? 'w-5.5 h-5.5 bg-[#80305C] border-white ring-3 ring-[#FADAE9] text-white shadow-md'
                            : isSubeMode
                            ? 'w-4 h-4 bg-[#FADAE9] hover:bg-[#80305C] border-[#B5658C] shadow-sm'
                            : isBagisMode && isMajorDonationHub
                            ? 'w-5.5 h-5.5 bg-amber-600 border-white ring-3 ring-amber-300/70 text-white shadow-md'
                            : isBagisMode
                            ? 'w-4 h-4 bg-amber-500 hover:bg-amber-600 border-white shadow-sm'
                            : isGencYesilayMode && isMajorUniHub
                            ? 'w-5 h-5 bg-lime-600 border-white text-white shadow-md'
                            : isRehabMode
                            ? 'w-6 h-6 bg-orange-600 border-white ring-4 ring-orange-300 text-white shadow-lg scale-125'
                            : isKamp && activeCategory === 'kamp'
                            ? 'w-6 h-6 bg-teal-600 border-white ring-3 ring-teal-300/70 text-white shadow-md'
                            : isIstanbul
                            ? 'w-4 h-4 bg-[#00473e] border-white ring-2 ring-emerald-300 shadow-md'
                            : isKamp
                            ? 'w-4 h-4 bg-teal-600 border-white shadow-sm'
                            : 'w-3.5 h-3.5 bg-emerald-600 hover:bg-[#00473e] border-white shadow-sm'
                        }`}
                      >
                        {isSubeMode && (isSelected || isSubeHub || isHovered) ? (
                          <MapPin className="w-3 h-3 text-white" />
                        ) : isSubeMode ? (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#80305C]" />
                        ) : isBagisMode && (isMajorDonationHub || isHovered) ? (
                          <HandCoins className="w-3 h-3 text-white" />
                        ) : isGencYesilayMode && (isMajorUniHub || isHovered) ? (
                          <GraduationCap className="w-3 h-3 text-white" />
                        ) : isRehabMode ? (
                          <HeartPulse className="w-3.5 h-3.5 text-white animate-pulse" />
                        ) : isKamp && (activeCategory === 'kamp' || isHovered) ? (
                          <Tent className="w-3 h-3 text-white" />
                        ) : (
                          <span className="w-1.5 h-1.5 rounded-full bg-white" />
                        )}
                      </div>

                      {showLabel && (
                        <div
                          className={`mt-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-extrabold whitespace-nowrap shadow-sm pointer-events-none flex items-center gap-1 tabular-nums ${
                            isHovered && isSubeMode
                              ? 'bg-[#80305C] text-white'
                              : isHovered
                              ? 'bg-[#00473e] text-white'
                              : isPrefixMatch
                              ? 'bg-amber-400 text-slate-950 border border-amber-600 shadow-md'
                              : isSearchHighlighted
                              ? 'bg-[#00473e] text-white border border-emerald-300'
                              : isSubeMode && (isSelected || isSubeHub)
                              ? 'bg-[#80305C] text-white border border-[#D69AB7]/50'
                              : isSubeMode
                              ? 'bg-[#FBEAF2]/95 text-[#80305C] border border-[#D69AB7]'
                              : isBagisMode && isMajorDonationHub
                              ? 'bg-amber-700 text-white'
                              : isBagisMode
                              ? 'bg-amber-50/95 text-amber-950 border border-amber-300'
                              : isGencYesilayMode && isMajorUniHub
                              ? 'bg-lime-700 text-white'
                              : isRehabMode
                              ? 'bg-orange-600 text-white border border-orange-300 font-black shadow-md'
                              : isKamp && activeCategory === 'kamp'
                              ? 'bg-teal-700 text-white'
                              : 'bg-white/95 text-slate-900 border border-slate-200/90'
                          }`}
                        >
                          <span>
                            {isSubeMode
                              ? `${province.name} (${province.subeCount})`
                              : isBagisMode
                              ? `${province.name} (${formatMillionsTL(bagisStats.toplamBagisM)})`
                              : isGencYesilayMode
                              ? `${province.name} (${gencStats.total})`
                              : isRehabMode
                              ? `${province.name} REHAB (${province.id === 'bursa' ? 'Nilüfer' : province.id === 'diyarbakir' ? 'Sur' : 'İncesu'})`
                              : province.name}
                          </span>
                        </div>
                      )}
                    </div>
                  </AdvancedMarker>
                );
              })}

            {/* LEVEL 2 & 3: REAL DISTRICT MARKERS FOR THE ZOOMED-IN PROVINCE */}
            {focusedProvince &&
              focusedDistricts.map((district, idx) => {
                const geo = districtGeoMap[district.id];
                if (!geo) return null;

                const isDistSelected = focusedDistrict?.id === district.id;
                const isDistHovered = hoveredDistrictId === district.id;
                const zIndex = isDistSelected
                  ? Z_INDEX_SELECTED + 50
                  : isDistHovered
                  ? Z_INDEX_HOVER + 20
                  : 500 + idx;

                const isRehabMode = activeCategory === 'rehap';
                if (isRehabMode) {
                  return (
                    <AdvancedMarker
                      key={district.id}
                      position={geo.position}
                      zIndex={zIndex + 100}
                      title={`${focusedProvince.name} ${district.name} Yataklı Bağımlılık Rehabilitasyon Merkezi (REHAB)`}
                      onClick={() => handleDistrictClick(district)}
                    >
                      <div
                        onMouseEnter={() => setHoveredDistrictId(district.id)}
                        onMouseLeave={() => setHoveredDistrictId(null)}
                        className={`group flex items-center gap-2 px-3.5 py-1.5 rounded-2xl border-2 font-black text-xs shadow-xl cursor-pointer transition-all duration-200 ${
                          isDistSelected
                            ? 'bg-orange-600 text-white border-white ring-4 ring-orange-300 scale-110'
                            : isDistHovered
                            ? 'bg-orange-500 text-white border-white scale-105 ring-2 ring-orange-200'
                            : 'bg-white text-orange-950 border-orange-500 hover:bg-orange-600 hover:text-white'
                        }`}
                      >
                        <HeartPulse className="w-4 h-4 text-orange-600 group-hover:text-white shrink-0 animate-pulse" />
                        <div className="flex flex-col text-left">
                          <span className="whitespace-nowrap font-extrabold leading-tight">{district.name} REHAB</span>
                          <span className="text-[9.5px] font-semibold opacity-90">Yataklı Tedavi Kampüsü</span>
                        </div>
                        <span className="ml-1 px-2 py-0.5 rounded-lg text-[10px] font-black bg-orange-100 text-orange-900 group-hover:bg-white group-hover:text-orange-700 tabular-nums">
                          50 Yatak
                        </span>
                      </div>
                    </AdvancedMarker>
                  );
                }

                return (
                  <AdvancedMarker
                    key={district.id}
                    position={geo.position}
                    zIndex={zIndex}
                    title={`${district.name} İlçesi — İstatistikleri görmek için tıklayın`}
                    onClick={() => handleDistrictClick(district)}
                  >
                    <div
                      onMouseEnter={() => setHoveredDistrictId(district.id)}
                      onMouseLeave={() => setHoveredDistrictId(null)}
                      className={`group flex items-center gap-1.5 px-2.5 py-1 rounded-xl border font-extrabold text-[11px] shadow-md cursor-pointer transition-all duration-150 ${
                        isDistSelected
                          ? 'bg-[#00473e] text-white border-emerald-300 ring-4 ring-emerald-400/40 scale-110'
                          : isDistHovered
                          ? 'bg-emerald-700 text-white border-white scale-105'
                          : district.isMerkez
                          ? 'bg-emerald-600 text-white border-white'
                          : 'bg-white/95 text-slate-900 border-emerald-600/40 hover:bg-emerald-600 hover:text-white'
                      }`}
                    >
                      <MapPin
                        className={`w-3 h-3 shrink-0 ${
                          isDistSelected || isDistHovered || district.isMerkez
                            ? 'text-emerald-200'
                            : 'text-emerald-600 group-hover:text-white'
                        }`}
                      />
                      <span className="whitespace-nowrap">{district.name}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded-md text-[9.5px] font-black tabular-nums ${
                          isDistSelected || isDistHovered || district.isMerkez
                            ? 'bg-white/20 text-white'
                            : 'bg-emerald-50 text-emerald-800 group-hover:bg-white/20 group-hover:text-white'
                        }`}
                      >
                        {district.gonulluSayisi}
                      </span>
                    </div>
                  </AdvancedMarker>
                );
              })}
          </GoogleMap>
        </div>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-50">
          <Compass className="w-10 h-10 text-emerald-600 mb-2" />
          <p className="text-sm font-extrabold text-slate-800">
            Harita yüklenemedi. Lütfen ağ bağlantınızı veya Google Maps ayarlarınızı kontrol edin.
          </p>
        </div>
      )}

      {/* FLOATING HOVER PREVIEW CARD — UYEF COUNTRY */}
      {isUyefMode &&
        hoveredUyefCountry &&
        (() => {
          const stats = getUyefCountryStats(hoveredUyefCountry, randomSeed);
          return (
            <div className="hidden md:block absolute bottom-4 left-4 z-30 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-cyan-200 p-4 transition-all duration-150 text-xs min-w-[300px] max-w-[350px] pointer-events-none animate-in fade-in slide-in-from-bottom-2">
              <div className="flex items-center justify-between gap-2.5 border-b border-slate-100 pb-2.5 mb-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-white border border-emerald-200 p-1 flex items-center justify-center shrink-0 shadow-sm">
                    <UyefLogoImg className="w-full h-full" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-extrabold text-slate-900 text-sm truncate">
                      {hoveredUyefCountry.name}
                    </h4>
                    <div className="text-[10.5px] text-slate-500 font-semibold truncate">
                      {hoveredUyefCountry.capital} · {hoveredUyefCountry.continent}
                    </div>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-extrabold shrink-0 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Aktif</span>
                </span>
              </div>

              <div className="text-[11px] font-bold text-cyan-800 bg-cyan-50/80 border border-cyan-100 rounded-xl px-2.5 py-1.5 mb-2.5">
                {UYEF_SHORT_NAME} · {UYEF_FULL_NAME}
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="bg-slate-50 rounded-lg px-2.5 py-1.5 flex justify-between">
                  <span className="text-slate-500">Kuruluş Yılı:</span>
                  <strong data-no-randomize="true" className="text-slate-900 tabular-nums">
                    {stats.foundingYear}
                  </strong>
                </div>
                <div className="bg-slate-50 rounded-lg px-2.5 py-1.5 flex justify-between">
                  <span className="text-slate-500">Temsilci:</span>
                  <strong className="text-cyan-800 tabular-nums">{stats.representatives}</strong>
                </div>
                <div className="bg-slate-50 rounded-lg px-2.5 py-1.5 flex justify-between">
                  <span className="text-slate-500">Faaliyet/Yıl:</span>
                  <strong className="text-emerald-700 tabular-nums">
                    {stats.annualActivityVolume.toLocaleString('tr-TR')}
                  </strong>
                </div>
                <div className="bg-slate-50 rounded-lg px-2.5 py-1.5 flex justify-between">
                  <span className="text-slate-500">Gönüllü:</span>
                  <strong className="text-slate-900 tabular-nums">
                    {stats.volunteers.toLocaleString('tr-TR')}
                  </strong>
                </div>
              </div>

              <div className="mt-2.5 pt-2 border-t border-slate-100 text-[11px] text-emerald-700 font-bold flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" />
                <span>Temsilcilik detayını görmek için tıklayın</span>
              </div>
            </div>
          );
        })()}

      {/* FLOATING BOTTOM-LEFT LEGEND FOR UYEF MODE */}
      {isUyefMode && !hoveredUyefCountry && !focusedUyefCountry && (
        <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:right-auto sm:bottom-4 sm:left-4 z-20 bg-white/95 backdrop-blur-md rounded-2xl shadow-lg border border-cyan-950/10 px-3 py-2 text-[10px] sm:text-[11px] flex flex-wrap items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white p-0.5 flex items-center justify-center border-2 border-emerald-600 shadow-xs shrink-0">
              <UyefLogoImg className="w-full h-full" />
            </span>
            <span className="font-bold text-slate-700">Yeşilay Temsilciliği</span>
          </div>
          <span className="text-slate-300 hidden sm:inline">|</span>
          <div className="flex items-center gap-1.5">
            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white p-0.5 flex items-center justify-center border-2 border-amber-400 ring-1 ring-[#00473e] shadow-xs shrink-0">
              <UyefLogoImg className="w-full h-full" />
            </span>
            <span className="font-bold text-slate-700">UYEF Genel Merkezi (Türkiye)</span>
          </div>
        </div>
      )}

      {/* FLOATING HOVER PREVIEW CARD (only at Turkey level when hovering a province) */}
      {!isUyefMode &&
        !focusedProvince &&
        hoveredProvince &&
        (() => {
          const imgCounts = PROVINCE_IMAGE_COUNTS[hoveredProvince.id];
          const previewImg =
            findLocationImage(hoveredProvince.id, 'sube') ||
            findLocationImage(hoveredProvince.id, 'yedam');
          const gencStats = getGencYesilayForProvince(hoveredProvince.id);
          const distCount = getDistrictsForProvince(hoveredProvince.id).length;
          const hoverBagis = getBagisStatsForProvince(hoveredProvince);

          return (
            <div
              className={`hidden md:block absolute bottom-4 left-4 z-30 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border p-4 transition-all duration-150 text-xs min-w-[300px] max-w-[340px] pointer-events-none animate-in fade-in slide-in-from-bottom-2 ${
                activeCategory === 'sube' ? 'border-[#D69AB7]' : 'border-emerald-100'
              }`}
            >
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-2 mb-2.5">
                <div className="flex items-center gap-2.5">
                  {previewImg && (
                    <img
                      src={previewImg.imageUrl}
                      alt={hoveredProvince.name}
                      className={`w-10 h-10 rounded-xl object-cover border shadow-2xs shrink-0 ${
                        activeCategory === 'sube' ? 'border-[#D69AB7]' : 'border-emerald-200'
                      }`}
                    />
                  )}
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5">
                      <MapPin className={`w-4 h-4 ${activeCategory === 'sube' ? 'text-[#80305C]' : 'text-emerald-600'}`} />
                      {hoveredProvince.name}
                    </h4>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-[10px] text-slate-500 font-semibold">
                        Plaka: {hoveredProvince.plate || 'KKTC'} · {distCount} İlçe
                      </span>
                      {imgCounts && imgCounts.total > 0 && (
                        <span
                          className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-full flex items-center gap-0.5 ${
                            activeCategory === 'sube'
                              ? 'bg-[#FBEAF2] text-[#80305C]'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          <Camera className="w-2.5 h-2.5" /> {imgCounts.total}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full font-extrabold text-xs shrink-0 tabular-nums ${
                    activeCategory === 'sube'
                      ? 'bg-[#FBEAF2] text-[#80305C]'
                      : activeCategory === 'bagis'
                      ? 'bg-amber-50 text-amber-800'
                      : 'bg-emerald-50 text-emerald-700'
                  }`}
                >
                  {activeCategory === 'sube'
                    ? `${hoveredProvince.subeCount} Şube`
                    : activeCategory === 'bagis'
                    ? formatMillionsTL(hoverBagis.toplamBagisM)
                    : activeCategory === 'genc_yesilay'
                    ? `${gencStats.total} Topluluk`
                    : `${hoveredProvince.total} Tesis`}
                </span>
              </div>

              {activeCategory === 'bagis' ? (
                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-slate-600 tabular-nums">
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Bireysel:</span>
                    <span className="font-bold text-emerald-700">{formatMillionsTL(hoverBagis.bireyselM)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Kurumsal:</span>
                    <span className="font-bold text-sky-700">{formatMillionsTL(hoverBagis.kurumsalM)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Sponsorluk:</span>
                    <span className="font-bold text-amber-700">{formatMillionsTL(hoverBagis.sponsorlukM)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Bağışçı:</span>
                    <span className="font-bold text-slate-800">{hoverBagis.bagisciSayisi.toLocaleString('tr-TR')}</span>
                  </div>
                  <div className="flex justify-between col-span-2 pt-1.5 border-t border-slate-100">
                    <span className="text-slate-500 font-medium">2423 SMS Bağışı:</span>
                    <span className="font-bold text-teal-800">
                      {hoverBagis.smsAdedi.toLocaleString('tr-TR')} SMS · {formatCurrencyTL(hoverBagis.smsTutarTL)}
                    </span>
                  </div>
                  <div className="flex justify-between col-span-2 pt-1">
                    <span className="text-slate-500 font-medium">Öncü Kanal & Büyüme:</span>
                    <span className="font-bold text-emerald-700">
                      {hoverBagis.topKanal} · +%{hoverBagis.yillikArtis}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Şube:</span>
                    <span className="font-bold text-slate-800">{hoveredProvince.subeCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">YEDAM:</span>
                    <span className="font-bold text-purple-700">{hoveredProvince.yedamCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">REHAB:</span>
                    <span className="font-bold text-amber-600">{hoveredProvince.rehapCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Gençlik M.:</span>
                    <span className="font-bold text-indigo-600">{hoveredProvince.genclikCount}</span>
                  </div>
                  <div className="flex justify-between col-span-2 pt-1.5 border-t border-slate-100">
                    <span className="text-slate-500 font-medium">Genç Yeşilay (Üni / Lise):</span>
                    <span className="font-bold text-lime-700">
                      {gencStats.uniCount} Üni · {gencStats.liseCount} Lise
                    </span>
                  </div>
                  <div className="flex justify-between col-span-2 pt-1 border-t border-slate-100 tabular-nums">
                    <span className="text-slate-500 font-medium">Bağış & Sponsorluk:</span>
                    <span className="font-bold text-amber-700">
                      {formatMillionsTL(hoverBagis.toplamBagisM)} ({hoverBagis.bagisciSayisi.toLocaleString('tr-TR')} bağışçı)
                    </span>
                  </div>
                </div>
              )}

              <div className="mt-2.5 pt-2 border-t border-slate-100 text-[11px] text-emerald-700 font-bold flex items-center justify-between">
                <span className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Yakınlaşmak ve ilçeleri görmek için tıklayın</span>
                </span>
              </div>
            </div>
          );
        })()}

      {/* RIGHT SLIDE-IN DETAIL DRAWER FOR SELECTED UYEF COUNTRY */}
      {isUyefMode &&
        focusedUyefCountry &&
        (() => {
          const stats = getUyefCountryStats(focusedUyefCountry, randomSeed);
          const sameContinentCountries = UYEF_COUNTRIES.filter(
            (c) => c.continent === focusedUyefCountry.continent && c.id !== focusedUyefCountry.id
          );

          return (
            <div className="absolute inset-x-2 bottom-2 top-auto max-h-[60%] md:inset-x-auto md:top-3 md:right-3 md:bottom-3 md:max-h-none md:w-[364px] z-30 bg-white/97 backdrop-blur-md rounded-2xl shadow-2xl border border-cyan-950/15 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 md:slide-in-from-right-4 duration-200">
              {/* Drawer Header */}
              <div className="bg-gradient-to-r from-[#013d32] via-teal-800 to-cyan-800 text-white px-4 py-3.5 shrink-0">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="relative group/draweruyef">
                    <span
                      title={UYEF_FULL_NAME}
                      className="px-2 py-0.5 rounded-md bg-white/15 border border-white/25 text-[10px] font-black uppercase tracking-wider cursor-help inline-flex items-center gap-1"
                    >
                      <Globe className="w-3 h-3 text-cyan-200" />
                      <span>{UYEF_SHORT_NAME} · {focusedUyefCountry.continent}</span>
                    </span>
                    <div className="pointer-events-none opacity-0 group-hover/draweruyef:opacity-100 transition-opacity absolute left-0 top-full mt-1 z-50 px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[10.5px] font-bold whitespace-nowrap shadow-xl border border-slate-700">
                      {UYEF_FULL_NAME}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetToWorld}
                    className="text-[11px] font-bold text-cyan-100 hover:text-white flex items-center gap-1 bg-white/10 hover:bg-white/20 px-2 py-0.5 rounded-lg transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Dünya</span>
                  </button>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-emerald-200 p-1 flex items-center justify-center shrink-0 shadow-sm">
                    <UyefLogoImg className="w-full h-full" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-black tracking-tight truncate">
                      {focusedUyefCountry.name}
                    </h3>
                    <p className="text-[11px] text-cyan-100/90 truncate">
                      {focusedUyefCountry.organizationName}
                    </p>
                  </div>
                </div>
              </div>

              {/* Drawer Scrollable Body */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
                {activeUyefMetric ? (
                  <UyefStatDetailView
                    metric={activeUyefMetric}
                    country={focusedUyefCountry}
                    randomSeed={randomSeed}
                    onBack={() => setActiveUyefMetric(null)}
                    onSelectMetric={(m) => setActiveUyefMetric(m)}
                  />
                ) : (
                  <>
                    {/* Status & Capital Banner */}
                    <div className="rounded-xl bg-emerald-50/90 border border-emerald-200/80 p-3 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-emerald-900">
                            Kuruluşunu Tamamlamış Ülke Yeşilayı
                          </div>
                          <div className="text-[10.5px] text-emerald-700 font-semibold truncate">
                            Merkez: {focusedUyefCountry.capital} · Kuruluş:{' '}
                            <span data-no-randomize="true" className="tabular-nums font-extrabold">
                              {stats.foundingYear}
                            </span>
                          </div>
                        </div>
                      </div>
                      <span
                        data-no-randomize="true"
                        className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-black shrink-0 tabular-nums"
                      >
                        {stats.foundingYear}
                      </span>
                    </div>

                    {/* 6 Reactive & Core Reporting Metrics (Clickable) */}
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setActiveUyefMetric('kurulus')}
                        className="text-left bg-slate-50 hover:bg-amber-50/60 border border-slate-200/80 hover:border-amber-300 hover:shadow-sm rounded-xl p-2.5 transition-all cursor-pointer group"
                      >
                        <div className="flex items-center justify-between text-slate-600 text-[10px] font-extrabold uppercase">
                          <span>Kuruluş Yılı</span>
                          <Calendar className="w-3.5 h-3.5 text-amber-600" />
                        </div>
                        <div className="flex items-end justify-between gap-1 mt-0.5">
                          <div
                            data-no-randomize="true"
                            className="text-lg font-black text-slate-900 tabular-nums"
                          >
                            {stats.foundingYear}
                          </div>
                          <span className="inline-flex items-center text-[9.5px] font-bold text-amber-700 opacity-75 group-hover:opacity-100">
                            Detay
                            <ChevronRight className="w-3 h-3" />
                          </span>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveUyefMetric('temsilci')}
                        className="text-left bg-cyan-50/70 hover:bg-cyan-50 border border-cyan-200/70 hover:border-cyan-400 hover:shadow-sm rounded-xl p-2.5 transition-all cursor-pointer group"
                      >
                        <div className="flex items-center justify-between text-cyan-800 text-[10px] font-extrabold uppercase">
                          <span>Temsilci Sayısı</span>
                          <Users className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex items-end justify-between gap-1 mt-0.5">
                          <div className="text-lg font-black text-slate-900 tabular-nums">
                            {stats.representatives.toLocaleString('tr-TR')}
                          </div>
                          <span className="inline-flex items-center text-[9.5px] font-bold text-cyan-800 opacity-75 group-hover:opacity-100">
                            Detay
                            <ChevronRight className="w-3 h-3" />
                          </span>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveUyefMetric('faaliyet')}
                        className="text-left bg-emerald-50/70 hover:bg-emerald-50 border border-emerald-200/70 hover:border-emerald-400 hover:shadow-sm rounded-xl p-2.5 transition-all cursor-pointer group"
                      >
                        <div className="flex items-center justify-between text-emerald-700 text-[10px] font-extrabold uppercase">
                          <span>Yıllık Faaliyet</span>
                          <Activity className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex items-end justify-between gap-1 mt-0.5">
                          <div className="text-lg font-black text-emerald-900 tabular-nums">
                            {stats.annualActivityVolume.toLocaleString('tr-TR')}
                          </div>
                          <span className="inline-flex items-center text-[9.5px] font-bold text-emerald-700 opacity-75 group-hover:opacity-100">
                            Detay
                            <ChevronRight className="w-3 h-3" />
                          </span>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveUyefMetric('gonullu')}
                        className="text-left bg-teal-50/70 hover:bg-teal-50 border border-teal-200/70 hover:border-teal-400 hover:shadow-sm rounded-xl p-2.5 transition-all cursor-pointer group"
                      >
                        <div className="flex items-center justify-between text-teal-700 text-[10px] font-extrabold uppercase">
                          <span>Aktif Gönüllü</span>
                          <Users className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex items-end justify-between gap-1 mt-0.5">
                          <div className="text-lg font-black text-slate-900 tabular-nums">
                            {stats.volunteers.toLocaleString('tr-TR')}
                          </div>
                          <span className="inline-flex items-center text-[9.5px] font-bold text-teal-700 opacity-75 group-hover:opacity-100">
                            Detay
                            <ChevronRight className="w-3 h-3" />
                          </span>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveUyefMetric('birim')}
                        className="text-left bg-blue-50/70 hover:bg-blue-50 border border-blue-200/70 hover:border-blue-400 hover:shadow-sm rounded-xl p-2.5 transition-all cursor-pointer group"
                      >
                        <div className="flex items-center justify-between text-blue-700 text-[10px] font-extrabold uppercase">
                          <span>Yerel Birim</span>
                          <Building2 className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex items-end justify-between gap-1 mt-0.5">
                          <div className="text-lg font-black text-slate-900 tabular-nums">
                            {stats.localBranches}
                          </div>
                          <span className="inline-flex items-center text-[9.5px] font-bold text-blue-700 opacity-75 group-hover:opacity-100">
                            Detay
                            <ChevronRight className="w-3 h-3" />
                          </span>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveUyefMetric('erisim')}
                        className="text-left bg-purple-50/70 hover:bg-purple-50 border border-purple-200/70 hover:border-purple-400 hover:shadow-sm rounded-xl p-2.5 transition-all cursor-pointer group"
                      >
                        <div className="flex items-center justify-between text-purple-700 text-[10px] font-extrabold uppercase">
                          <span>Yıllık Erişim</span>
                          <Award className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex items-end justify-between gap-1 mt-0.5">
                          <div className="text-lg font-black text-purple-900 tabular-nums">
                            {stats.annualReach.toLocaleString('tr-TR')}
                          </div>
                          <span className="inline-flex items-center text-[9.5px] font-bold text-purple-700 opacity-75 group-hover:opacity-100">
                            Detay
                            <ChevronRight className="w-3 h-3" />
                          </span>
                        </div>
                      </button>
                    </div>

                    {/* UYEF Federation Programs */}
                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 space-y-2">
                      <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
                        <span>UYEF Ortak Faaliyet Alanları</span>
                      </div>
                      <div className="grid grid-cols-1 gap-1.5 text-[11px] text-slate-700 font-semibold">
                        <div className="flex items-center gap-2 bg-white px-2.5 py-1.5 rounded-lg border border-slate-200/60">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>Bağımlılıkla Mücadele & Önleme Eğitimleri (TBM)</span>
                        </div>
                        <div className="flex items-center gap-2 bg-white px-2.5 py-1.5 rounded-lg border border-slate-200/60">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>Uluslararası Genç Yeşilay & Akran Farkındalığı</span>
                        </div>
                        <div className="flex items-center gap-2 bg-white px-2.5 py-1.5 rounded-lg border border-slate-200/60">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>Kapasite Geliştirme & Bölgesel İş Birliği</span>
                        </div>
                      </div>
                    </div>

                    {/* Same-Continent Quick Jump */}
                    {sameContinentCountries.length > 0 && (
                      <div>
                        <div className="text-[10.5px] font-black text-slate-700 uppercase tracking-wider mb-2">
                          {focusedUyefCountry.continent} Bölgesindeki Diğer Temsilcilikler ({sameContinentCountries.length})
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {sameContinentCountries.map((other) => (
                            <button
                              key={other.id}
                              type="button"
                              onClick={() => handleUyefCountryClick(other)}
                              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-cyan-600 hover:text-white text-slate-700 text-[11px] font-bold transition-colors cursor-pointer"
                            >
                              {other.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Sticky Footer */}
              <div className="p-3 border-t border-slate-200/80 bg-slate-50/90 shrink-0 flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetToWorld}
                  className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-[#00473e] to-cyan-800 hover:from-emerald-800 hover:to-cyan-900 text-white text-xs font-extrabold transition-colors shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>
                    {focusedUyefCountry
                      ? `${focusedUyefCountry.name} Detay Sayfasına Git`
                      : `Tüm ${UYEF_COUNTRIES.length} Ülke (Dünya Haritası)`}
                  </span>
                </button>
              </div>
            </div>
          );
        })()}

      {/* RIGHT SLIDE-IN DETAIL DRAWER WHEN ZOOMED INTO A PROVINCE OR DISTRICT */}
      {!isUyefMode && focusedProvince && (
        <div className="absolute inset-x-2 bottom-2 top-auto max-h-[60%] md:inset-x-auto md:top-3 md:right-3 md:bottom-3 md:max-h-none md:w-[364px] z-30 bg-white/97 backdrop-blur-md rounded-2xl shadow-2xl border border-emerald-950/10 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 md:slide-in-from-right-4 duration-200">
          {/* Drawer Header */}
          <div className="bg-gradient-to-r from-[#013d32] to-[#055847] text-white px-4 py-3.5 shrink-0">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="px-2 py-0.5 rounded-md bg-white/15 border border-white/20 text-[10px] font-black uppercase tracking-wider">
                {focusedDistrict
                  ? `${focusedProvince.name} · İlçe Detayı`
                  : `Plaka ${focusedProvince.plate || 'KKTC'} · ${focusedProvince.region}`}
              </span>
              <button
                type="button"
                onClick={handleResetToTurkey}
                className="text-[11px] font-bold text-emerald-100 hover:text-white flex items-center gap-1 bg-white/10 hover:bg-white/20 px-2 py-0.5 rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Türkiye</span>
              </button>
            </div>

            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-black tracking-tight truncate">
                {focusedDistrict ? `${focusedDistrict.name} İlçesi` : focusedProvince.name}
              </h3>
              {focusedDistrict && (
                <button
                  type="button"
                  onClick={handleBackToProvince}
                  className="text-[10.5px] font-bold bg-white/15 hover:bg-white/25 text-white px-2 py-1 rounded-lg transition-colors shrink-0 cursor-pointer"
                >
                  ← Tüm İlçeler
                </button>
              )}
            </div>
            <p className="text-[11px] text-emerald-100/85 mt-0.5 truncate">
              {focusedDistrict
                ? `${focusedDistrict.subeTemsilcilik} · Sorumlu: ${focusedDistrict.koordinator}`
                : activeCategory === 'rehap'
                ? `1 REHAB Kampüsü (${focusedDistricts[0]?.name || ''}) · 50 Yataklı Yataklı Tedavi`
                : `${focusedDistricts.length} ilçe · Haritada herhangi bir ilçeye tıklayarak yakınlaşın`}
            </p>
          </div>

          {/* Drawer Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
            {focusedDistrict ? (
              activeDistrictMetric ? (
                <DistrictStatDetailView
                  metric={activeDistrictMetric}
                  district={focusedDistrict}
                  province={focusedProvince}
                  allDistricts={focusedDistricts}
                  onBack={() => setActiveDistrictMetric(null)}
                  onSelectMetric={(m) => setActiveDistrictMetric(m)}
                />
              ) : (
                /* LEVEL 3: DISTRICT DETAILED STATISTICS (CLICKABLE CARDS) */
                <>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveDistrictMetric('gonullu')}
                      className="text-left bg-emerald-50/80 hover:bg-emerald-50 border border-emerald-200/70 hover:border-emerald-400 hover:shadow-sm rounded-xl p-2.5 transition-all cursor-pointer group"
                    >
                      <div className="flex items-center justify-between text-emerald-700 text-[10px] font-extrabold uppercase">
                        <span>Aktif Gönüllü</span>
                        <Users className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex items-end justify-between gap-1 mt-0.5">
                        <div className="text-lg font-black text-slate-900 tabular-nums">
                          {focusedDistrict.gonulluSayisi.toLocaleString('tr-TR')}
                        </div>
                        <span className="inline-flex items-center text-[9.5px] font-bold text-emerald-700 opacity-75 group-hover:opacity-100">
                          Detay
                          <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveDistrictMetric('uye')}
                      className="text-left bg-[#FBEAF2]/80 hover:bg-[#FBEAF2] border border-[#E6C0D3] hover:border-[#80305C]/60 hover:shadow-sm rounded-xl p-2.5 transition-all cursor-pointer group"
                    >
                      <div className="flex items-center justify-between text-[#80305C] text-[10px] font-extrabold uppercase">
                        <span>Kayıtlı Üye</span>
                        <UserCheck className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex items-end justify-between gap-1 mt-0.5">
                        <div className="text-lg font-black text-slate-900 tabular-nums">
                          {focusedDistrict.uyeSayisi.toLocaleString('tr-TR')}
                        </div>
                        <span className="inline-flex items-center text-[9.5px] font-bold text-[#80305C] opacity-75 group-hover:opacity-100">
                          Detay
                          <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveDistrictMetric('faaliyet')}
                      className="text-left bg-blue-50/80 hover:bg-blue-50 border border-blue-200/70 hover:border-blue-400 hover:shadow-sm rounded-xl p-2.5 transition-all cursor-pointer group"
                    >
                      <div className="flex items-center justify-between text-blue-700 text-[10px] font-extrabold uppercase">
                        <span>2026 Faaliyet</span>
                        <Activity className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex items-end justify-between gap-1 mt-0.5">
                        <div className="text-lg font-black text-slate-900 tabular-nums">
                          {focusedDistrict.faaliyetSayisi.toLocaleString('tr-TR')}
                        </div>
                        <span className="inline-flex items-center text-[9.5px] font-bold text-blue-700 opacity-75 group-hover:opacity-100">
                          Detay
                          <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveDistrictMetric('yedam')}
                      className="text-left bg-purple-50/80 hover:bg-purple-50 border border-purple-200/70 hover:border-purple-400 hover:shadow-sm rounded-xl p-2.5 transition-all cursor-pointer group"
                    >
                      <div className="flex items-center justify-between text-purple-700 text-[10px] font-extrabold uppercase">
                        <span>YEDAM Danışan</span>
                        <HeartHandshake className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex items-end justify-between gap-1 mt-0.5">
                        <div className="text-lg font-black text-purple-800 tabular-nums">
                          {focusedDistrict.yedamDanisan.toLocaleString('tr-TR')}
                        </div>
                        <span className="inline-flex items-center text-[9.5px] font-bold text-purple-700 opacity-75 group-hover:opacity-100">
                          Detay
                          <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveDistrictMetric('egitim')}
                      className="text-left bg-amber-50/80 hover:bg-amber-50 border border-amber-200/70 hover:border-amber-400 hover:shadow-sm rounded-xl p-2.5 transition-all cursor-pointer group"
                    >
                      <div className="flex items-center justify-between text-amber-700 text-[10px] font-extrabold uppercase">
                        <span>Eğitim Sayısı</span>
                        <BookOpen className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex items-end justify-between gap-1 mt-0.5">
                        <div className="text-lg font-black text-slate-900 tabular-nums">
                          {focusedDistrict.egitimSayisi.toLocaleString('tr-TR')}
                        </div>
                        <span className="inline-flex items-center text-[9.5px] font-bold text-amber-700 opacity-75 group-hover:opacity-100">
                          Detay
                          <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveDistrictMetric('genc_yesilay')}
                      className="text-left bg-lime-50/80 hover:bg-lime-50 border border-lime-200/70 hover:border-lime-500 hover:shadow-sm rounded-xl p-2.5 transition-all cursor-pointer group"
                    >
                      <div className="flex items-center justify-between text-lime-700 text-[10px] font-extrabold uppercase">
                        <span>Genç Yeşilay</span>
                        <GraduationCap className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex items-end justify-between gap-1 mt-0.5">
                        <div className="text-lg font-black text-slate-900 tabular-nums">
                          {focusedDistrict.gencYesilayOkul}{' '}
                          <span className="text-[10px] font-bold text-slate-500">Okul</span>
                        </div>
                        <span className="inline-flex items-center text-[9.5px] font-bold text-lime-700 opacity-75 group-hover:opacity-100">
                          Detay
                          <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </button>
                  </div>

                  {/* Toplumsal Erişim (Clickable) */}
                  <button
                    type="button"
                    onClick={() => setActiveDistrictMetric('erisim')}
                    className="w-full text-left rounded-xl bg-slate-900 hover:bg-slate-800 text-white p-3 flex items-center justify-between transition-colors cursor-pointer group"
                  >
                    <div>
                      <div className="text-[10px] font-bold text-emerald-300 uppercase">
                        Toplam Toplumsal Erişim
                      </div>
                      <div className="text-[11px] text-slate-300">
                        Eğitim ve saha temas toplamı · Detay için tıklayın
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <span className="text-lg font-black tabular-nums">
                        {focusedDistrict.ulasilanKisi.toLocaleString('tr-TR')}
                      </span>
                      <ChevronRight className="w-4 h-4 text-emerald-300 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </button>

                  {/* 5 Bağımlılık Türü YEDAM Dağılımı */}
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/70 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider">
                        YEDAM Bağımlılık Türü Başvuruları
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveDistrictMetric('yedam')}
                        className="text-[10px] font-bold text-purple-700 hover:underline cursor-pointer"
                      >
                        Tüm YEDAM Detayı →
                      </button>
                    </div>
                    {[
                      { label: 'Tütün', val: focusedDistrict.bagimlilikBasvuru.tutun, color: 'bg-purple-600' },
                      { label: 'Alkol', val: focusedDistrict.bagimlilikBasvuru.alkol, color: 'bg-indigo-600' },
                      { label: 'Madde', val: focusedDistrict.bagimlilikBasvuru.madde, color: 'bg-amber-600' },
                      { label: 'Kumar', val: focusedDistrict.bagimlilikBasvuru.kumar, color: 'bg-rose-600' },
                      { label: 'İnternet', val: focusedDistrict.bagimlilikBasvuru.internet, color: 'bg-emerald-600' },
                    ].map((item) => {
                      const pct = (item.val / Math.max(1, focusedDistrict.yedamDanisan)) * 100;
                      return (
                        <div key={item.label} className="text-[11px]">
                          <div className="flex justify-between font-bold text-slate-700 mb-0.5">
                            <span>{item.label}</span>
                            <span className="tabular-nums">
                              {item.val} <span className="text-slate-400">(%{pct.toFixed(0)})</span>
                            </span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${item.color} rounded-full`}
                              style={{ width: `${Math.min(100, pct * 2.2)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )
            ) : activeProvinceMetric ? (
              <ProvinceStatDetailView
                metric={activeProvinceMetric}
                province={focusedProvince}
                districts={focusedDistricts}
                onBack={() => setActiveProvinceMetric(null)}
                onSelectMetric={(m) => setActiveProvinceMetric(m)}
                onSelectDistrict={(dist) => handleDistrictClick(dist)}
              />
            ) : (
              /* LEVEL 2: PROVINCE SUMMARY & CLICKABLE STAT CARDS + DISTRICTS */
              <>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <button
                    type="button"
                    onClick={() => setActiveProvinceMetric('sube')}
                    className="bg-[#FBEAF2]/70 hover:bg-[#FBEAF2] rounded-xl p-2 border border-[#E6C0D3] hover:border-[#80305C]/60 hover:shadow-xs transition-all cursor-pointer"
                  >
                    <div className="text-[9.5px] font-bold text-[#80305C] uppercase">Şube</div>
                    <div className="text-base font-black text-slate-900 tabular-nums">{focusedProvince.subeCount}</div>
                    <span className="text-[8.5px] font-bold text-[#80305C]/80 block">Detay →</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveProvinceMetric('yedam')}
                    className="bg-purple-50/70 hover:bg-purple-50 rounded-xl p-2 border border-purple-200/70 hover:border-purple-400 hover:shadow-xs transition-all cursor-pointer"
                  >
                    <div className="text-[9.5px] font-bold text-purple-700 uppercase">YEDAM</div>
                    <div className="text-base font-black text-purple-800 tabular-nums">{focusedProvince.yedamCount}</div>
                    <span className="text-[8.5px] font-bold text-purple-700/80 block">Detay →</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveProvinceMetric('gonullu')}
                    className="bg-emerald-50/70 hover:bg-emerald-50 rounded-xl p-2 border border-emerald-200/70 hover:border-emerald-400 hover:shadow-xs transition-all cursor-pointer"
                  >
                    <div className="text-[9.5px] font-bold text-emerald-700 uppercase">Gönüllü</div>
                    <div className="text-base font-black text-emerald-800 tabular-nums">
                      {provinceDistrictTotals.gonullu.toLocaleString('tr-TR')}
                    </div>
                    <span className="text-[8.5px] font-bold text-emerald-700/80 block">Detay →</span>
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                  <button
                    type="button"
                    onClick={() => setActiveProvinceMetric('rehab')}
                    className="bg-white hover:bg-amber-50/70 rounded-xl p-2 border border-slate-200/80 hover:border-amber-300 hover:shadow-xs transition-all cursor-pointer"
                  >
                    <span className="text-[9.5px] font-bold text-slate-400 block">REHAB</span>
                    <strong className="text-amber-600 tabular-nums">{focusedProvince.rehapCount}</strong>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveProvinceMetric('genclik')}
                    className="bg-white hover:bg-indigo-50/70 rounded-xl p-2 border border-slate-200/80 hover:border-indigo-300 hover:shadow-xs transition-all cursor-pointer"
                  >
                    <span className="text-[9.5px] font-bold text-slate-400 block">Gençlik M.</span>
                    <strong className="text-indigo-600 tabular-nums">{focusedProvince.genclikCount}</strong>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveProvinceMetric('tasinmaz')}
                    className="bg-white hover:bg-blue-50/70 rounded-xl p-2 border border-slate-200/80 hover:border-blue-300 hover:shadow-xs transition-all cursor-pointer"
                  >
                    <span className="text-[9.5px] font-bold text-slate-400 block">Taşınmaz</span>
                    <strong className="text-blue-600 tabular-nums">{focusedProvince.tasinmazCount}</strong>
                  </button>
                </div>

                {/* Provincial Bağış & Sponsorluk Mini Summary + 6-Month Spark Bars (Clickable) */}
                {(() => {
                  const pBagis = getBagisStatsForProvince(focusedProvince);
                  const maxTrend = Math.max(...pBagis.aylikTrend.map((m) => m.tutarM), 0.1);
                  return (
                    <button
                      type="button"
                      onClick={() => setActiveProvinceMetric('bagis')}
                      className="w-full text-left rounded-xl bg-amber-50/70 hover:bg-amber-50 border border-amber-200/80 hover:border-amber-400 hover:shadow-xs p-3 space-y-2 transition-all cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10.5px] font-black text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                          <HandCoins className="w-3.5 h-3.5 text-amber-600" />
                          <span>Bağış ve Sponsorluk</span>
                        </span>
                        <span className="text-[11px] font-black text-emerald-700 tabular-nums flex items-center gap-0.5">
                          <span>+%{pBagis.yillikArtis}</span>
                          <ChevronRight className="w-3.5 h-3.5 text-amber-700" />
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5 text-center tabular-nums">
                        <div className="bg-white/90 rounded-lg py-1.5 px-1 border border-amber-100">
                          <div className="text-[9px] font-bold text-slate-400">TOPLAM</div>
                          <div className="text-xs font-black text-[#00473e]">{formatMillionsTL(pBagis.toplamBagisM)}</div>
                        </div>
                        <div className="bg-white/90 rounded-lg py-1.5 px-1 border border-amber-100">
                          <div className="text-[9px] font-bold text-slate-400">SPONSORLUK</div>
                          <div className="text-xs font-black text-amber-700">{formatMillionsTL(pBagis.sponsorlukM)}</div>
                        </div>
                        <div className="bg-white/90 rounded-lg py-1.5 px-1 border border-amber-100">
                          <div className="text-[9px] font-bold text-slate-400">BAĞIŞÇI</div>
                          <div className="text-xs font-black text-slate-800">{pBagis.bagisciSayisi.toLocaleString('tr-TR')}</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between bg-teal-50/90 border border-teal-200/80 rounded-lg px-2.5 py-1.5 text-[11px] tabular-nums">
                        <span className="font-bold text-teal-900 flex items-center gap-1">
                          <MessageSquareText className="w-3 h-3 text-teal-600" />
                          <span>2423 SMS: {pBagis.smsAdedi.toLocaleString('tr-TR')}</span>
                        </span>
                        <span className="font-black text-[#00473e]">
                          {formatCurrencyTL(pBagis.smsTutarTL)}
                        </span>
                      </div>
                      <div className="flex items-end gap-1.5 h-10 pt-1 px-1">
                        {pBagis.aylikTrend.map((m) => (
                          <div key={m.label} className="flex-1 flex flex-col items-center justify-end h-full">
                            <div
                              className="w-full rounded-t-xs bg-amber-500/85"
                              style={{ height: `${Math.max(16, (m.tutarM / maxTrend) * 100)}%` }}
                              title={`${m.label}: ${formatMillionsTL(m.tutarM)}`}
                            />
                            <span className="text-[8.5px] font-bold text-amber-900/70 mt-0.5">{m.label}</span>
                          </div>
                        ))}
                      </div>
                    </button>
                  );
                })()}

                {/* Clickable Districts List */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10.5px] font-black text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                      {activeCategory === 'rehap' ? (
                        <HeartPulse className="w-3.5 h-3.5 text-orange-600" />
                      ) : (
                        <Layers className="w-3.5 h-3.5 text-emerald-600" />
                      )}
                      <span>
                        {activeCategory === 'rehap'
                          ? `${focusedProvince.name} REHAB Yerleşkesi (1 Merkez)`
                          : `${focusedProvince.name} İlçeleri (${focusedDistricts.length})`}
                      </span>
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400">
                      {activeCategory === 'rehap' ? 'Yataklı Tedavi Kampüsü' : 'Yakınlaşmak için seçin'}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    {focusedDistricts.map((dist) => (
                      <button
                        key={dist.id}
                        type="button"
                        onClick={() => handleDistrictClick(dist)}
                        className={`w-full flex items-center justify-between p-2.5 rounded-xl border transition-all text-left cursor-pointer group ${
                          activeCategory === 'rehap'
                            ? 'bg-orange-50/80 hover:bg-orange-100/90 border-orange-200 hover:border-orange-400'
                            : 'bg-slate-50 hover:bg-emerald-50 border-slate-200/70 hover:border-emerald-400'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-slate-900 group-hover:text-orange-900 flex items-center gap-1.5">
                            {activeCategory === 'rehap' ? (
                              <HeartPulse className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                            ) : (
                              <Building2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            )}
                            <span className="truncate">
                              {activeCategory === 'rehap' ? `${dist.name} REHAB Merkezi` : dist.name}
                            </span>
                          </div>
                          <div className="text-[10px] text-slate-500 font-medium mt-0.5">
                            {activeCategory === 'rehap'
                              ? '50 Yatak Kapasitesi · %92 Doluluk · Arınma & Tedavi'
                              : `${dist.faaliyetSayisi} Faaliyet · ${dist.yedamDanisan} YEDAM Danışan`}
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span
                            className={`px-2 py-0.5 rounded-lg text-[10.5px] font-black tabular-nums ${
                              activeCategory === 'rehap'
                                ? 'bg-orange-600 text-white'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {activeCategory === 'rehap' ? '50 Yatak' : `${dist.gonulluSayisi} Gönüllü`}
                          </span>
                          <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-orange-700" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Drawer Sticky Footer CTA */}
          <div className="p-3 border-t border-slate-200/80 bg-slate-50/90 shrink-0 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectProvince(focusedProvince)}
              className="flex-1 py-2 px-3 rounded-xl bg-[#00473e] hover:bg-emerald-800 text-white text-xs font-extrabold transition-colors shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>
                {focusedDistrict
                  ? `${focusedDistrict.name} Detay Sayfasına Git`
                  : `${focusedProvince.name} Detay Sayfasına Git`}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
