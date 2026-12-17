import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Map as GoogleMap,
  AdvancedMarker,
  useMap,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import {
  ArrowLeft,
  Map as MapIcon,
  MapPin,
  Users,
  HeartHandshake,
  Activity,
  GraduationCap,
  BookOpen,
  UserCheck,
  Search,
  TrendingUp,
  Building2,
  Compass,
  Layers,
  Plus,
  Minus,
  RotateCcw,
  Loader2,
  Maximize2,
  Minimize2,
  Package,
} from 'lucide-react';
import { ProvinceData } from '../types';
import { DistrictStats, getDistrictsForProvince } from '../data/turkeyDistrictsData';
import { getProvinceCenter } from '../data/turkeyGeoCoords';
import { ResolvedDistrictGeo, useDistrictGeoLocations } from '../hooks/useDistrictGeoLocations';
import { formatCurrencyTL } from '../data/bagisSponsorlukData';
import { hasGoogleMapsApiKey } from './GoogleMapsProvider';
import { useDataRandomizer } from '../context/RandomizerContext';

interface ProvinceDistrictMapViewProps {
  province: ProvinceData;
  initialDistrictName?: string | null;
  onBackToProvince: () => void;
  onBackToTurkeyMap: () => void;
}

type MetricKey = 'gonulluSayisi' | 'faaliyetSayisi' | 'yedamDanisan' | 'uyeSayisi' | 'egitimSayisi';
type MapStyleMode = 'roadmap' | 'terrain' | 'hybrid';
type CameraFocusMode = 'province' | 'district';

const Z_INDEX_SELECTED = 1000;
const Z_INDEX_HOVER = 999;

const METRIC_OPTIONS: {
  key: MetricKey;
  label: string;
  shortLabel: string;
  unit: string;
  palette: [string, string, string, string];
  badgeClass: string;
}[] = [
  {
    key: 'gonulluSayisi',
    label: 'Aktif Gönüllü',
    shortLabel: 'Gönüllü',
    unit: 'Gönüllü',
    palette: ['#d1fae5', '#6ee7b7', '#10b981', '#047857'],
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  {
    key: 'faaliyetSayisi',
    label: 'Faaliyet Sayısı',
    shortLabel: 'Faaliyet',
    unit: 'Faaliyet',
    palette: ['#dbeafe', '#93c5fd', '#3b82f6', '#1d4ed8'],
    badgeClass: 'bg-blue-50 text-blue-800 border-blue-200',
  },
  {
    key: 'yedamDanisan',
    label: 'YEDAM Danışan',
    shortLabel: 'YEDAM',
    unit: 'Danışan',
    palette: ['#f3e8ff', '#d8b4fe', '#a855f7', '#7e22ce'],
    badgeClass: 'bg-purple-50 text-purple-800 border-purple-200',
  },
  {
    key: 'uyeSayisi',
    label: 'Kayıtlı Üye',
    shortLabel: 'Üye',
    unit: 'Üye',
    palette: ['#FBEAF2', '#FADAE9', '#B5658C', '#80305C'],
    badgeClass: 'bg-[#FBEAF2] text-[#80305C] border-[#D69AB7]',
  },
  {
    key: 'egitimSayisi',
    label: 'Eğitim Sayısı',
    shortLabel: 'Eğitim',
    unit: 'Eğitim',
    palette: ['#fef3c7', '#fcd34d', '#f59e0b', '#b45309'],
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
];

function getHeatColor(value: number, min: number, max: number, palette: [string, string, string, string]) {
  if (max <= min) return palette[2];
  const ratio = (value - min) / (max - min);
  if (ratio >= 0.75) return palette[3];
  if (ratio >= 0.45) return palette[2];
  if (ratio >= 0.2) return palette[1];
  return palette[0];
}

function isDarkFill(value: number, min: number, max: number) {
  if (max <= min) return true;
  return (value - min) / (max - min) >= 0.45;
}

interface DistrictMapCameraControllerProps {
  provinceId: string;
  districts: DistrictStats[];
  districtPositions: Record<string, ResolvedDistrictGeo>;
  selectedDistrictId: string;
  focusMode: CameraFocusMode;
  focusSeq: number;
  resetSeq: number;
  zoomDeltaSignal: { seq: number; delta: number };
}

const DistrictMapCameraController: React.FC<DistrictMapCameraControllerProps> = ({
  provinceId,
  districts,
  districtPositions,
  selectedDistrictId,
  focusMode,
  focusSeq,
  resetSeq,
  zoomDeltaSignal,
}) => {
  const map = useMap('province-district-map');
  const fittedProvinceRef = useRef<string | null>(null);

  // Manual +/- zoom buttons
  useEffect(() => {
    if (!map || zoomDeltaSignal.seq === 0) return;
    const current = map.getZoom() ?? 9;
    map.setZoom(Math.max(6, Math.min(16, current + zoomDeltaSignal.delta)));
  }, [map, zoomDeltaSignal]);

  // Fit entire province with all resolved districts
  useEffect(() => {
    if (!map || focusMode !== 'province') return;

    const center = getProvinceCenter(provinceId);
    const liveEntries = districts
      .map((d) => districtPositions[d.id])
      .filter((entry): entry is ResolvedDistrictGeo => Boolean(entry && entry.isLiveResolved));

    if (liveEntries.length >= 2) {
      const bounds = new google.maps.LatLngBounds();
      liveEntries.forEach((entry) => bounds.extend(entry.position));
      bounds.extend(center);
      map.fitBounds(bounds, { top: 64, bottom: 52, left: 48, right: 48 });
      fittedProvinceRef.current = `${provinceId}:${resetSeq}`;
    } else if (fittedProvinceRef.current !== `${provinceId}:${resetSeq}`) {
      map.panTo(center);
      map.setZoom(provinceId === 'istanbul' ? 10 : 9);
      fittedProvinceRef.current = `${provinceId}:${resetSeq}`;
    }
  }, [map, provinceId, districts, districtPositions, focusMode, resetSeq]);

  // Smooth zoom to the clicked district
  useEffect(() => {
    if (!map || focusMode !== 'district' || !selectedDistrictId) return;
    const geo = districtPositions[selectedDistrictId];
    if (!geo) return;

    if (geo.viewport) {
      map.fitBounds(geo.viewport, { top: 68, bottom: 56, left: 56, right: 56 });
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
  }, [map, focusMode, selectedDistrictId, districtPositions, focusSeq]);

  return null;
};

export const ProvinceDistrictMapView: React.FC<ProvinceDistrictMapViewProps> = ({
  province,
  initialDistrictName = null,
  onBackToProvince,
  onBackToTurkeyMap,
}) => {
  const { randomVersion } = useDataRandomizer();
  const apiStatus = useApiLoadingStatus();
  const districts = useMemo(() => {
    void randomVersion;
    const all = getDistrictsForProvince(province.id);
    if (province.rehapCount > 0) {
      const REHAB_DISTRICT_MAP: Record<string, string> = {
        bursa: 'Nilüfer',
        diyarbakir: 'Sur',
        kayseri: 'İncesu',
      };
      const allowedDistrict = REHAB_DISTRICT_MAP[province.id];
      if (allowedDistrict) {
        return all.filter(
          (d) => d.name.toLocaleLowerCase('tr-TR') === allowedDistrict.toLocaleLowerCase('tr-TR')
        );
      }
    }
    return all;
  }, [province.id, province.rehapCount, randomVersion]);
  const provinceCenter = useMemo(() => getProvinceCenter(province.id), [province.id]);

  const initialSelectedId = useMemo(() => {
    if (initialDistrictName) {
      const matched = districts.find(
        (d) => d.name.toLocaleLowerCase('tr-TR') === initialDistrictName.toLocaleLowerCase('tr-TR')
      );
      if (matched) return matched.id;
    }
    return districts[0]?.id || '';
  }, [districts, initialDistrictName]);

  const [selectedDistrictId, setSelectedDistrictId] = useState<string>(initialSelectedId);
  const [hoveredDistrictId, setHoveredDistrictId] = useState<string | null>(null);
  const [activeMetric, setActiveMetric] = useState<MetricKey>('gonulluSayisi');
  const [searchQuery, setSearchQuery] = useState('');
  const [mapTypeId, setMapTypeId] = useState<MapStyleMode>('roadmap');
  const [focusMode, setFocusMode] = useState<CameraFocusMode>(initialDistrictName ? 'district' : 'province');
  const [focusSeq, setFocusSeq] = useState<number>(initialDistrictName ? 1 : 0);
  const [resetSeq, setResetSeq] = useState<number>(0);
  const [zoomDeltaSignal, setZoomDeltaSignal] = useState<{ seq: number; delta: number }>({ seq: 0, delta: 0 });
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [isMapFullscreen, setIsMapFullscreen] = useState<boolean>(false);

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

  // Sync selection if province or initialDistrictName changes
  useEffect(() => {
    setSelectedDistrictId(initialSelectedId);
    setFocusMode(initialDistrictName ? 'district' : 'province');
    setFocusSeq(initialDistrictName ? 1 : 0);
    setResetSeq((s) => s + 1);
  }, [province.id, initialSelectedId, initialDistrictName]);

  // Real Google Maps Places API (New) geographic positions & viewports for every district
  const { positions: districtPositions, isResolving } = useDistrictGeoLocations(
    province.id,
    province.name,
    districts
  );

  const handleSelectDistrict = useCallback((districtId: string) => {
    setSelectedDistrictId(districtId);
    setFocusMode('district');
    setFocusSeq((s) => s + 1);
  }, []);

  const handleResetToProvince = useCallback(() => {
    setFocusMode('province');
    setResetSeq((s) => s + 1);
  }, []);

  const handleZoomDelta = useCallback((delta: number) => {
    setZoomDeltaSignal((prev) => ({ seq: prev.seq + 1, delta }));
  }, []);

  const selectedDistrict: DistrictStats | null = useMemo(
    () => districts.find((d) => d.id === selectedDistrictId) || districts[0] || null,
    [districts, selectedDistrictId]
  );

  const metricMeta = useMemo(
    () => METRIC_OPTIONS.find((m) => m.key === activeMetric) || METRIC_OPTIONS[0],
    [activeMetric]
  );

  const provinceTotals = useMemo(() => {
    return districts.reduce(
      (acc, d) => {
        acc.gonulluSayisi += d.gonulluSayisi;
        acc.uyeSayisi += d.uyeSayisi;
        acc.faaliyetSayisi += d.faaliyetSayisi;
        acc.egitimSayisi += d.egitimSayisi;
        acc.yedamDanisan += d.yedamDanisan;
        acc.gencYesilayOkul += d.gencYesilayOkul;
        acc.ulasilanKisi += d.ulasilanKisi;
        return acc;
      },
      {
        gonulluSayisi: 0,
        uyeSayisi: 0,
        faaliyetSayisi: 0,
        egitimSayisi: 0,
        yedamDanisan: 0,
        gencYesilayOkul: 0,
        ulasilanKisi: 0,
      }
    );
  }, [districts]);

  const metricValues = useMemo(
    () => districts.map((d) => d[activeMetric]),
    [districts, activeMetric]
  );
  const minVal = Math.min(...metricValues, 0);
  const maxVal = Math.max(...metricValues, 1);

  const filteredTableDistricts = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    return districts
      .filter((d) => !q || d.name.toLocaleLowerCase('tr-TR').includes(q) || d.koordinator.toLocaleLowerCase('tr-TR').includes(q))
      .sort((a, b) => b[activeMetric] - a[activeMetric]);
  }, [districts, searchQuery, activeMetric]);

  const hoveredDistrict = hoveredDistrictId
    ? districts.find((d) => d.id === hoveredDistrictId) || null
    : null;

  const mapAvailable = hasGoogleMapsApiKey() && apiStatus !== APILoadingStatus.FAILED;

  return (
    <div data-native-randomized="true" className="flex-1 bg-[#f4f7f5] h-[calc(100dvh-3.5rem)] sm:h-[calc(100dvh-4.5rem)] pb-16 md:pb-0 overflow-y-auto flex flex-col animate-in fade-in duration-200">
      {/* Top Sticky Action Bar */}
      <div className="bg-white border-b border-slate-200/80 px-3.5 sm:px-6 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 shadow-2xs sticky top-0 z-30">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs font-bold text-slate-500 min-w-0">
          <button
            type="button"
            onClick={onBackToTurkeyMap}
            className="text-emerald-700 hover:underline font-extrabold cursor-pointer whitespace-nowrap"
          >
            Türkiye Haritası
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={onBackToProvince}
            className="text-emerald-700 hover:underline font-extrabold cursor-pointer whitespace-nowrap"
          >
            {province.name}
          </button>
          <span>/</span>
          <span className="text-slate-900 font-black truncate">İlçe Detayları ({districts.length})</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBackToProvince}
            className="px-3 sm:px-3.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{province.name} Genel Bakış</span>
          </button>
          <button
            type="button"
            onClick={onBackToTurkeyMap}
            className="px-3 sm:px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer whitespace-nowrap"
          >
            Türkiye Haritası
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1600px] w-full mx-auto p-3 sm:p-6 space-y-4 sm:space-y-6">
        {/* Header Strip & Metric Heat-Map Switcher */}
        <div className="bg-gradient-to-r from-[#013d32] via-[#055847] to-[#024437] text-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-md border border-emerald-800/50">
          <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-3 sm:gap-3.5">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                <MapIcon className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-200" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-400/20 border border-emerald-300/30 text-[10px] font-black uppercase tracking-wider text-emerald-100">
                    Plaka {province.plate ? (province.plate < 10 ? `0${province.plate}` : province.plate) : 'KKTC'} · {province.region}
                  </span>
                  <span className="text-xs font-bold text-emerald-200">
                    {districts.length} Aktif İlçe
                  </span>
                </div>
                <h1 className="text-lg sm:text-2xl font-black tracking-tight mt-1">
                  {province.name} İl Haritası ve İlçe Bazlı İstatistikler
                </h1>
                <p className="text-[11px] sm:text-xs text-emerald-100/80 mt-0.5">
                  Harita üzerinde herhangi bir ilçeye tıklayarak o ilçeye yakınlaşın ve gönüllü, üye, faaliyet, YEDAM ve eğitim verilerini inceleyin.
                </p>
              </div>
            </div>

            {/* Metric Selector Pills */}
            <div className="flex items-center gap-1 bg-black/20 p-1.5 rounded-2xl border border-white/15 overflow-x-auto max-w-full">
              {METRIC_OPTIONS.map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setActiveMetric(m.key)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    activeMetric === m.key
                      ? 'bg-white text-emerald-950 shadow-xs'
                      : 'text-emerald-100 hover:bg-white/10'
                  }`}
                >
                  {m.shortLabel}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 12-Col Main Split: Interactive Real Google District Map (Left 7) + Selected District Details (Right 5) */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-6 items-start">
          {/* LEFT: REAL INTERACTIVE GOOGLE MAPS DISTRICT VIEW */}
          <div className="xl:col-span-7 bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-sm p-3.5 sm:p-5 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-slate-100">
              <div>
                <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <Compass className="w-4 h-4 text-emerald-600" />
                  <span>{province.name} İnteraktif Gerçek İlçe Haritası</span>
                  {isResolving && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                      <Loader2 className="w-3 h-3 animate-spin" />
                      <span>İlçe konumları güncelleniyor</span>
                    </span>
                  )}
                </h2>
                <p className="text-[11px] text-slate-500 font-medium">
                  Renk yoğunluğu: <strong className="text-slate-800">{metricMeta.label}</strong> (Yakınlaşmak için haritada ilçe pinine tıklayın)
                </p>
              </div>

              {/* Heat-map legend */}
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500">
                <span>Düşük</span>
                {metricMeta.palette.map((hex, i) => (
                  <span
                    key={i}
                    className="w-4 h-3 rounded-xs border border-slate-300/60"
                    style={{ backgroundColor: hex }}
                  />
                ))}
                <span>Yüksek</span>
              </div>
            </div>

            {/* Real Google Map Canvas */}
            <div
              ref={mapContainerRef}
              className={
                isMapFullscreen
                  ? 'fixed inset-0 z-[100] w-screen h-[100dvh] overflow-hidden bg-slate-100'
                  : 'relative mt-3 sm:mt-4 rounded-2xl border border-slate-200/90 overflow-hidden bg-slate-100 h-[340px] sm:h-[440px] lg:h-[480px] w-full'
              }
            >
              {mapAvailable ? (
                <GoogleMap
                  id="province-district-map"
                  mapId="0123456789abcdef"
                  defaultCenter={provinceCenter}
                  defaultZoom={province.id === 'istanbul' ? 10 : 9}
                  mapTypeId={mapTypeId}
                  gestureHandling="greedy"
                  disableDefaultUI={true}
                  clickableIcons={false}
                  internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                  className="w-full h-full"
                >
                  <DistrictMapCameraController
                    provinceId={province.id}
                    districts={districts}
                    districtPositions={districtPositions}
                    selectedDistrictId={selectedDistrictId}
                    focusMode={focusMode}
                    focusSeq={focusSeq}
                    resetSeq={resetSeq}
                    zoomDeltaSignal={zoomDeltaSignal}
                  />

                  {districts.map((dist) => {
                    const geo = districtPositions[dist.id];
                    if (!geo) return null;

                    const val = dist[activeMetric];
                    const fill = getHeatColor(val, minVal, maxVal, metricMeta.palette);
                    const darkText = !isDarkFill(val, minVal, maxVal);
                    const isSelected = selectedDistrict?.id === dist.id;
                    const isHovered = hoveredDistrictId === dist.id;

                    return (
                      <AdvancedMarker
                        key={dist.id}
                        position={geo.position}
                      >
                        <div
                          onMouseEnter={() => setHoveredDistrictId(dist.id)}
                          onMouseLeave={() => setHoveredDistrictId(null)}
                          onClick={() => handleSelectDistrict(dist.id)}
                          style={{ transform: 'translate(-50%, -50%)' }}
                          className={`group relative flex flex-col items-center cursor-pointer select-none transition-transform duration-150 ${
                            isSelected
                              ? 'scale-110'
                              : isHovered
                                ? 'scale-105'
                                : 'hover:scale-105'
                          }`}
                          title={`${dist.name} — ${val.toLocaleString('tr-TR')} ${metricMeta.unit}`}
                        >
                          <div
                            style={{
                              backgroundColor: fill,
                              borderColor: isSelected ? '#0f172a' : isHovered ? '#065f46' : '#ffffff',
                            }}
                            className={`px-2.5 py-1.5 rounded-xl border-2 shadow-md flex items-center gap-1.5 backdrop-blur-xs transition-all ${
                              isSelected ? 'ring-3 ring-slate-900/25 shadow-lg' : ''
                            }`}
                          >
                            {dist.isMerkez && (
                              <span
                                className={`w-2 h-2 rounded-full shrink-0 ${
                                  darkText ? 'bg-emerald-800' : 'bg-amber-300'
                                }`}
                              />
                            )}
                            <span
                              className={`text-[11px] font-extrabold tracking-tight whitespace-nowrap ${
                                darkText ? 'text-slate-900' : 'text-white'
                              }`}
                            >
                              {dist.name}
                            </span>
                            <span
                              className={`text-[10px] font-black tabular-nums px-1.5 py-0.5 rounded-md ${
                                darkText
                                  ? 'bg-slate-900/10 text-slate-900'
                                  : 'bg-black/25 text-white'
                              }`}
                            >
                              {val.toLocaleString('tr-TR')}
                            </span>
                          </div>
                          {/* Pin pointer arrow */}
                          <div
                            style={{
                              borderTopColor: isSelected ? '#0f172a' : fill,
                            }}
                            className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[7px] -mt-[1px] drop-shadow-xs"
                          />
                        </div>
                      </AdvancedMarker>
                    );
                  })}
                </GoogleMap>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-50">
                  <MapPin className="w-10 h-10 text-emerald-600 mb-3" />
                  <p className="text-sm font-black text-slate-800">Harita Yüklenemedi</p>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm">
                    Harita servisine şu an erişilemiyor. Aşağıdaki hızlı ilçe listesinden veya tablodan tüm ilçe verilerini inceleyebilirsiniz.
                  </p>
                </div>
              )}

              {/* Top-left floating status pill & hover badge */}
              <div className="pointer-events-none absolute top-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2">
                <div className="pointer-events-auto flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-200 text-[11px] font-bold text-slate-700 shadow-sm">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                    <span>
                      {focusMode === 'district' ? 'Yakınlaşılan İlçe:' : 'Seçili İlçe:'}{' '}
                      <strong className="text-emerald-800">{selectedDistrict?.name}</strong>
                    </span>
                  </span>

                  {focusMode === 'district' && (
                    <button
                      type="button"
                      onClick={handleResetToProvince}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold shadow-sm transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-3 h-3 text-emerald-300" />
                      <span>İl Geneline Uzaklaş</span>
                    </button>
                  )}
                </div>

                {/* Map Style Switcher & Map-Only Fullscreen Toggle */}
                <div className="pointer-events-auto flex items-center gap-2">
                  <div className="flex items-center bg-white/95 backdrop-blur-sm rounded-xl border border-slate-200 p-0.5 shadow-sm">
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
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold transition-colors cursor-pointer ${
                          mapTypeId === mode.id
                            ? 'bg-[#00473e] text-white shadow-2xs'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={toggleMapFullscreen}
                    title={isMapFullscreen ? 'Harita Tam Ekrandan Çık (ESC)' : 'Sadece Haritayı Tam Ekran Yap'}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[10px] font-extrabold shadow-sm transition-colors cursor-pointer whitespace-nowrap ${
                      isMapFullscreen
                        ? 'bg-slate-900 hover:bg-slate-800 text-white border-slate-700'
                        : 'bg-white/95 hover:bg-emerald-50 text-[#00473e] border-slate-200 backdrop-blur-sm'
                    }`}
                  >
                    {isMapFullscreen ? (
                      <>
                        <Minimize2 className="w-3.5 h-3.5 text-emerald-300" />
                        <span className="hidden sm:inline">Tam Ekrandan Çık</span>
                      </>
                    ) : (
                      <>
                        <Maximize2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="hidden sm:inline">Tam Ekran</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Hover quick readout bottom-left */}
              {hoveredDistrict && (
                <div className="pointer-events-none absolute bottom-3 left-3 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/95 text-white text-xs font-bold shadow-md animate-in fade-in duration-150">
                  <MapPin className="w-3.5 h-3.5 text-emerald-300" />
                  <span>{hoveredDistrict.name}:</span>
                  <strong className="text-emerald-300 tabular-nums">
                    {hoveredDistrict[activeMetric].toLocaleString('tr-TR')} {metricMeta.unit}
                  </strong>
                </div>
              )}

              {/* Bottom-right Zoom & Reset controls */}
              <div className="absolute bottom-3 right-3 z-10 flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => handleZoomDelta(1)}
                  title="Yakınlaştır"
                  aria-label="Haritayı yakınlaştır"
                  className="w-9 h-9 rounded-xl bg-white/95 hover:bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-700 hover:text-emerald-700 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleZoomDelta(-1)}
                  title="Uzaklaştır"
                  aria-label="Haritayı uzaklaştır"
                  className="w-9 h-9 rounded-xl bg-white/95 hover:bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-700 hover:text-emerald-700 transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleResetToProvince}
                  title="İl Geneline Uzaklaş"
                  aria-label="İl geneline uzaklaş"
                  className="w-9 h-9 rounded-xl bg-white/95 hover:bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-700 hover:text-emerald-700 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Quick Clickable District Chips below Map */}
            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                  Hızlı İlçe Seçimi & Yakınlaşma ({districts.length} İlçe)
                </div>
                <button
                  type="button"
                  onClick={handleResetToProvince}
                  className="text-[10px] font-extrabold text-emerald-700 hover:underline cursor-pointer"
                >
                  Tüm İlçeleri Göster
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {districts.map((d) => {
                  const isSelected = selectedDistrict?.id === d.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => handleSelectDistrict(d.id)}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 border ${
                        isSelected
                          ? 'bg-[#00473e] text-white border-[#00473e] shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50'
                      }`}
                    >
                      <span>{d.name}</span>
                      <span
                        className={`text-[10px] font-black tabular-nums ${
                          isSelected ? 'text-emerald-200' : 'text-slate-400'
                        }`}
                      >
                        {d[activeMetric].toLocaleString('tr-TR')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: SELECTED DISTRICT DETAILED STATISTICS */}
          {selectedDistrict && (
            <div className="xl:col-span-5 bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-5 space-y-5">
              {/* District Header */}
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase tracking-wider">
                      {selectedDistrict.isMerkez ? 'İl Merkezi' : 'İlçe Teşkilatı'}
                    </span>
                    <span className="text-[11px] font-bold text-slate-400">
                      {province.name} · {selectedDistrict.region}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight mt-1">
                    {selectedDistrict.name} İlçesi
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 mt-1.5 font-medium">
                    <span className="inline-flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-emerald-600" />
                      {selectedDistrict.subeTemsilcilik}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                      Sorumlu: <strong className="text-slate-800">{selectedDistrict.koordinator}</strong>
                    </span>
                  </div>
                </div>

                <div className="text-right shrink-0 bg-emerald-50 px-3 py-2 rounded-2xl border border-emerald-200">
                  <div className="text-[10px] font-bold text-emerald-700 uppercase">İl Payı</div>
                  <div className="text-base font-black text-emerald-900 tabular-nums">
                    %{((selectedDistrict.gonulluSayisi / Math.max(1, provinceTotals.gonulluSayisi)) * 100).toFixed(1)}
                  </div>
                </div>
              </div>

              {/* 6 District KPI Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="bg-emerald-50/70 rounded-2xl p-3 border border-emerald-200/70">
                  <div className="flex items-center justify-between text-emerald-700">
                    <span className="text-[10px] font-extrabold uppercase">Aktif Gönüllü</span>
                    <Users className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-xl font-black text-slate-900 tabular-nums mt-1">
                    {selectedDistrict.gonulluSayisi.toLocaleString('tr-TR')}
                  </div>
                </div>

                <div className="bg-[#FBEAF2]/75 rounded-2xl p-3 border border-[#E6C0D3]">
                  <div className="flex items-center justify-between text-[#80305C]">
                    <span className="text-[10px] font-extrabold uppercase">Kayıtlı Üye</span>
                    <Users className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-xl font-black text-slate-900 tabular-nums mt-1">
                    {selectedDistrict.uyeSayisi.toLocaleString('tr-TR')}
                  </div>
                </div>

                <div className="bg-blue-50/70 rounded-2xl p-3 border border-blue-200/70">
                  <div className="flex items-center justify-between text-blue-700">
                    <span className="text-[10px] font-extrabold uppercase">2026 Faaliyet</span>
                    <Activity className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-xl font-black text-slate-900 tabular-nums mt-1">
                    {selectedDistrict.faaliyetSayisi.toLocaleString('tr-TR')}
                  </div>
                </div>

                <div className="bg-purple-50/70 rounded-2xl p-3 border border-purple-200/70">
                  <div className="flex items-center justify-between text-purple-700">
                    <span className="text-[10px] font-extrabold uppercase">YEDAM Danışan</span>
                    <HeartHandshake className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-xl font-black text-purple-800 tabular-nums mt-1">
                    {selectedDistrict.yedamDanisan.toLocaleString('tr-TR')}
                  </div>
                </div>

                <div className="bg-amber-50/70 rounded-2xl p-3 border border-amber-200/70">
                  <div className="flex items-center justify-between text-amber-700">
                    <span className="text-[10px] font-extrabold uppercase">Eğitim Sayısı</span>
                    <BookOpen className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-xl font-black text-slate-900 tabular-nums mt-1">
                    {selectedDistrict.egitimSayisi.toLocaleString('tr-TR')}
                  </div>
                </div>

                <div className="bg-lime-50/80 rounded-2xl p-3 border border-lime-200/80">
                  <div className="flex items-center justify-between text-lime-700">
                    <span className="text-[10px] font-extrabold uppercase">Genç Yeşilay</span>
                    <GraduationCap className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-xl font-black text-slate-900 tabular-nums mt-1">
                    {selectedDistrict.gencYesilayOkul} <span className="text-[10px] font-bold text-slate-500">Okul</span>
                  </div>
                </div>
              </div>

              {/* Toplam Ulaşılan Kişi Highlight */}
              <div className="rounded-2xl bg-slate-900 text-white p-3.5 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 block">
                    {selectedDistrict.name} Toplam Toplumsal Erişim
                  </span>
                  <span className="text-xs text-slate-300">
                    Eğitim, farkındalık standı ve gönüllülük temas toplamı
                  </span>
                </div>
                <span className="text-xl font-black text-white tabular-nums">
                  {selectedDistrict.ulasilanKisi.toLocaleString('tr-TR')}
                </span>
              </div>

              {/* District Addiction Breakdown */}
              <div className="bg-slate-50/90 rounded-2xl p-4 border border-slate-200/70 space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-wider">
                    Bağımlılık Türüne Göre YEDAM Başvuruları
                  </h4>
                  <span className="text-[11px] font-extrabold text-purple-700 tabular-nums">
                    {selectedDistrict.yedamDanisan} Danışan
                  </span>
                </div>
                <div className="space-y-2">
                  {[
                    { label: 'Tütün', val: selectedDistrict.bagimlilikBasvuru.tutun, color: 'bg-purple-600' },
                    { label: 'Alkol', val: selectedDistrict.bagimlilikBasvuru.alkol, color: 'bg-indigo-600' },
                    { label: 'Madde', val: selectedDistrict.bagimlilikBasvuru.madde, color: 'bg-amber-600' },
                    { label: 'Kumar', val: selectedDistrict.bagimlilikBasvuru.kumar, color: 'bg-rose-600' },
                    { label: 'İnternet', val: selectedDistrict.bagimlilikBasvuru.internet, color: 'bg-emerald-600' },
                  ].map((item) => {
                    const pct = (item.val / Math.max(1, selectedDistrict.yedamDanisan)) * 100;
                    return (
                      <div key={item.label} className="text-[11px]">
                        <div className="flex justify-between font-bold text-slate-700 mb-0.5">
                          <span>{item.label}</span>
                          <span className="tabular-nums">
                            {item.val} <span className="text-slate-400 font-medium">(%{pct.toFixed(1)})</span>
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div className={`h-full ${item.color} rounded-full`} style={{ width: `${Math.min(100, pct * 2.2)}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* District Material & Expense Tracking */}
              <div className="bg-slate-50/90 rounded-2xl p-4 border border-slate-200/70 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <Package className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{selectedDistrict.name} İlçe Malzeme & Harcama Takibi</span>
                  </h4>
                  <span className="text-[11px] font-extrabold text-emerald-800 tabular-nums">
                    {formatCurrencyTL ? formatCurrencyTL((selectedDistrict.gonulluSayisi * 350 + selectedDistrict.faaliyetSayisi * 1250) % 75000 + 25000) : '45.000 ₺'}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-200">
                    <div className="text-[9px] font-bold text-emerald-800 uppercase">Gıda</div>
                    <div className="font-black text-emerald-950 mt-0.5">35 Koli</div>
                  </div>
                  <div className="p-2 rounded-xl bg-blue-50 border border-blue-200">
                    <div className="text-[9px] font-bold text-blue-800 uppercase">Kırtasiye</div>
                    <div className="font-black text-blue-950 mt-0.5">80 Paket</div>
                  </div>
                  <div className="p-2 rounded-xl bg-purple-50 border border-purple-200">
                    <div className="text-[9px] font-bold text-purple-800 uppercase">Temizlik</div>
                    <div className="font-black text-purple-950 mt-0.5">50 Litre</div>
                  </div>
                </div>
              </div>

              {/* District 6-Month Activity Trend */}
              <div className="bg-slate-50/90 rounded-2xl p-4 border border-slate-200/70">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Son 6 Ay İlçe Faaliyet Trendi</span>
                  </h4>
                  <span className="text-[10px] font-bold text-emerald-700">2026</span>
                </div>
                <div className="grid grid-cols-6 gap-2 items-end h-24 pt-2">
                  {(() => {
                    const maxM = Math.max(...selectedDistrict.aylikFaaliyet.map((m) => m.sayi), 1);
                    return selectedDistrict.aylikFaaliyet.map((m) => {
                      const h = Math.max(18, Math.round((m.sayi / maxM) * 100));
                      return (
                        <div key={m.ay} className="flex flex-col items-center h-full justify-end gap-1">
                          <span className="text-[10px] font-extrabold text-slate-700 tabular-nums">{m.sayi}</span>
                          <div
                            className="w-full max-w-[30px] rounded-t-md bg-gradient-to-t from-emerald-700 to-emerald-400"
                            style={{ height: `${h}%` }}
                          />
                          <span className="text-[10px] font-bold text-slate-400">{m.ay}</span>
                        </div>
                      );
                    });
                  })()}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* BOTTOM: FULL DISTRICTS COMPARATIVE TABLE */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-700" />
                <span>{province.name} Tüm İlçeler Karşılaştırma Tablosu ({districts.length} İlçe)</span>
              </h3>
              <p className="text-xs text-slate-500">
                Herhangi bir ilçe satırına tıklayarak haritada o ilçeye yakınlaşabilir ve detay kartında anında görüntüleyebilirsiniz.
              </p>
            </div>

            <div className="relative w-full sm:w-64">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="İlçe veya sorumlu ara..."
                className="w-full pl-8 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200/80">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 font-extrabold text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">İlçe Adı</th>
                  <th className="py-3 px-4">Teşkilat / Temsilcilik</th>
                  <th className="py-3 px-4">İlçe Sorumlusu</th>
                  <th className="py-3 px-4 text-right">Gönüllü</th>
                  <th className="py-3 px-4 text-right">Üye</th>
                  <th className="py-3 px-4 text-right">Faaliyet</th>
                  <th className="py-3 px-4 text-right">YEDAM Danışan</th>
                  <th className="py-3 px-4 text-right">Eğitim</th>
                  <th className="py-3 px-4 text-right">Genç Yeşilay</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTableDistricts.map((d) => {
                  const isSelected = selectedDistrict?.id === d.id;
                  return (
                    <tr
                      key={d.id}
                      onClick={() => handleSelectDistrict(d.id)}
                      className={`transition-colors cursor-pointer ${
                        isSelected ? 'bg-emerald-50/80' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="py-3 px-4 font-extrabold text-slate-900 flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isSelected ? 'bg-emerald-600' : 'bg-slate-300'
                          }`}
                        />
                        <span>{d.name}</span>
                      </td>
                      <td className="py-3 px-4 text-slate-600 font-medium">{d.subeTemsilcilik}</td>
                      <td className="py-3 px-4 text-slate-700 font-semibold">{d.koordinator}</td>
                      <td className="py-3 px-4 text-right font-extrabold text-emerald-700 tabular-nums">
                        {d.gonulluSayisi.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-3 px-4 text-right font-bold text-slate-700 tabular-nums">
                        {d.uyeSayisi.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-3 px-4 text-right font-bold text-blue-700 tabular-nums">
                        {d.faaliyetSayisi.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-3 px-4 text-right font-bold text-purple-700 tabular-nums">
                        {d.yedamDanisan.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-3 px-4 text-right font-bold text-amber-700 tabular-nums">
                        {d.egitimSayisi.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-3 px-4 text-right font-bold text-lime-700 tabular-nums">
                        {d.gencYesilayOkul} Okul
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot className="bg-emerald-50/70 border-t-2 border-emerald-200 font-black text-slate-900">
                <tr>
                  <td colSpan={3} className="py-3 px-4 text-emerald-950">
                    {province.name.toUpperCase()} İL TOPLAMI ({districts.length} İlçe)
                  </td>
                  <td className="py-3 px-4 text-right text-emerald-800 tabular-nums">
                    {provinceTotals.gonulluSayisi.toLocaleString('tr-TR')}
                  </td>
                  <td className="py-3 px-4 text-right tabular-nums">
                    {provinceTotals.uyeSayisi.toLocaleString('tr-TR')}
                  </td>
                  <td className="py-3 px-4 text-right text-blue-800 tabular-nums">
                    {provinceTotals.faaliyetSayisi.toLocaleString('tr-TR')}
                  </td>
                  <td className="py-3 px-4 text-right text-purple-800 tabular-nums">
                    {provinceTotals.yedamDanisan.toLocaleString('tr-TR')}
                  </td>
                  <td className="py-3 px-4 text-right text-amber-800 tabular-nums">
                    {provinceTotals.egitimSayisi.toLocaleString('tr-TR')}
                  </td>
                  <td className="py-3 px-4 text-right text-lime-800 tabular-nums">
                    {provinceTotals.gencYesilayOkul} Okul
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
