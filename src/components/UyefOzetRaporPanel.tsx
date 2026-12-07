import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Building2,
  Calendar,
  ChevronRight,
  Filter,
  Globe,
  Layers,
  MapPin,
  RotateCcw,
  Search,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import {
  UYEF_CONTINENT_ORDER,
  UYEF_COUNTRIES,
  UYEF_FULL_NAME,
  UYEF_LOGO_URL,
  UYEF_SHORT_NAME,
  UyefContinent,
  UyefCountry,
  getUyefCountryStats,
} from '../data/uyefCountriesData';
import { useDataRandomizer } from '../context/RandomizerContext';

interface UyefOzetRaporPanelProps {
  onSelectUyefCountry?: (countryId: string) => void;
  selectedContinent?: UyefContinent | 'all';
  onContinentChange?: (continent: UyefContinent | 'all') => void;
}

type FoundingPeriodFilter = 'all' | 'founder' | 'wave1' | 'wave2' | 'wave3';
type CountrySortMetric = 'activity' | 'representatives' | 'year_asc' | 'year_desc';

interface EnrichedUyefCountry {
  country: UyefCountry;
  foundingYear: number;
  representatives: number;
  annualActivityVolume: number;
  volunteers: number;
  programs: number;
  annualReach: number;
  localBranches: number;
  activityPerRep: number;
}

const CONTINENT_RING_COLORS: Record<UyefContinent, string> = {
  Afrika: '#0891b2',
  Avrupa: '#059669',
  Asya: '#0284c7',
  'Orta Doğu': '#d97706',
  Amerika: '#7c3aed',
  Okyanusya: '#0d9488',
};

const PERIOD_FILTERS: { id: FoundingPeriodFilter; label: string; rangeText: string }[] = [
  { id: 'all', label: 'Tüm Dönemler', rangeText: '1920–2024' },
  { id: 'founder', label: 'Kurucu Merkez', rangeText: '1920' },
  { id: 'wave1', label: 'İlk Yayılım', rangeText: '1999–2016' },
  { id: 'wave2', label: 'Küresel Büyüme', rangeText: '2017–2020' },
  { id: 'wave3', label: 'Yeni Temsilcilikler', rangeText: '2021–2024' },
];

function matchesPeriod(year: number, period: FoundingPeriodFilter): boolean {
  if (period === 'all') return true;
  if (period === 'founder') return year === 1920;
  if (period === 'wave1') return year >= 1999 && year <= 2016;
  if (period === 'wave2') return year >= 2017 && year <= 2020;
  if (period === 'wave3') return year >= 2021;
  return true;
}

export const UyefOzetRaporPanel: React.FC<UyefOzetRaporPanelProps> = ({
  onSelectUyefCountry,
  selectedContinent: controlledContinent,
  onContinentChange,
}) => {
  const { randomSeed } = useDataRandomizer();

  const [internalContinent, setInternalContinent] = useState<UyefContinent | 'all'>('all');
  const activeContinent = controlledContinent ?? internalContinent;
  const setActiveContinent = (next: UyefContinent | 'all') => {
    if (onContinentChange) {
      onContinentChange(next);
    } else {
      setInternalContinent(next);
    }
  };

  const [periodFilter, setPeriodFilter] = useState<FoundingPeriodFilter>('all');
  const [includeHeadquarters, setIncludeHeadquarters] = useState<boolean>(true);
  const [sortMetric, setSortMetric] = useState<CountrySortMetric>('activity');
  const [showAllRows, setShowAllRows] = useState<boolean>(false);
  const [tableSearch, setTableSearch] = useState<string>('');
  const [selectedTimelineYear, setSelectedTimelineYear] = useState<number | null>(null);
  const [hoveredTimelineYear, setHoveredTimelineYear] = useState<number | null>(null);
  const [hoveredContinent, setHoveredContinent] = useState<UyefContinent | null>(null);

  // Compute reactive metrics for all 70 UYEF countries
  const allCountriesEnriched = useMemo<EnrichedUyefCountry[]>(() => {
    return UYEF_COUNTRIES.map((country) => {
      const stats = getUyefCountryStats(country, randomSeed);
      return {
        country,
        foundingYear: stats.foundingYear,
        representatives: stats.representatives,
        annualActivityVolume: stats.annualActivityVolume,
        volunteers: stats.volunteers,
        programs: stats.programs,
        annualReach: stats.annualReach,
        localBranches: stats.localBranches,
        activityPerRep:
          stats.representatives > 0
            ? stats.annualActivityVolume / stats.representatives
            : 0,
      };
    });
  }, [randomSeed]);

  // Base scoped list (continent, period, headquarters toggle, timeline year)
  const filteredCountries = useMemo(() => {
    const q = tableSearch.trim().toLocaleLowerCase('tr-TR');
    return allCountriesEnriched.filter((item) => {
      if (!includeHeadquarters && item.country.isHeadquarters) return false;
      if (activeContinent !== 'all' && item.country.continent !== activeContinent) return false;
      if (!matchesPeriod(item.foundingYear, periodFilter)) return false;
      if (selectedTimelineYear !== null && item.foundingYear !== selectedTimelineYear) return false;
      if (q) {
        const matchesQuery =
          item.country.name.toLocaleLowerCase('tr-TR').includes(q) ||
          item.country.capital.toLocaleLowerCase('tr-TR').includes(q) ||
          item.country.continent.toLocaleLowerCase('tr-TR').includes(q) ||
          item.foundingYear.toString().includes(q);
        if (!matchesQuery) return false;
      }
      return true;
    });
  }, [
    allCountriesEnriched,
    includeHeadquarters,
    activeContinent,
    periodFilter,
    selectedTimelineYear,
    tableSearch,
  ]);

  // Executive KPIs across currently filtered countries
  const summaryKpis = useMemo(() => {
    const count = filteredCountries.length;
    const totalReps = filteredCountries.reduce((s, c) => s + c.representatives, 0);
    const totalActivity = filteredCountries.reduce((s, c) => s + c.annualActivityVolume, 0);
    const totalBranches = filteredCountries.reduce((s, c) => s + c.localBranches, 0);
    const years = filteredCountries.map((c) => c.foundingYear);
    const minYear = years.length > 0 ? Math.min(...years) : 1920;
    const maxYear = years.length > 0 ? Math.max(...years) : 2024;
    const avgReps = count > 0 ? totalReps / count : 0;
    const avgActivity = count > 0 ? totalActivity / count : 0;
    const avgActPerRep = totalReps > 0 ? totalActivity / totalReps : 0;
    const newestCountries = filteredCountries
      .filter((c) => c.foundingYear === maxYear)
      .map((c) => c.country.name);

    return {
      count,
      totalReps,
      totalActivity,
      totalBranches,
      minYear,
      maxYear,
      avgReps,
      avgActivity,
      avgActPerRep,
      newestCountries,
    };
  }, [filteredCountries]);

  // Founding Year Timeline Aggregation (respects includeHeadquarters & activeContinent)
  const timelineBuckets = useMemo(() => {
    const scoped = allCountriesEnriched.filter((item) => {
      if (!includeHeadquarters && item.country.isHeadquarters) return false;
      if (activeContinent !== 'all' && item.country.continent !== activeContinent) return false;
      return true;
    });

    const yearMap = new Map<
      number,
      {
        year: number;
        countries: EnrichedUyefCountry[];
        reps: number;
        activity: number;
      }
    >();

    for (const item of scoped) {
      const existing = yearMap.get(item.foundingYear);
      if (existing) {
        existing.countries.push(item);
        existing.reps += item.representatives;
        existing.activity += item.annualActivityVolume;
      } else {
        yearMap.set(item.foundingYear, {
          year: item.foundingYear,
          countries: [item],
          reps: item.representatives,
          activity: item.annualActivityVolume,
        });
      }
    }

    const sortedYears = Array.from(yearMap.values()).sort((a, b) => a.year - b.year);
    let runningCumulative = 0;
    return sortedYears.map((bucket) => {
      runningCumulative += bucket.countries.length;
      return {
        ...bucket,
        newCount: bucket.countries.length,
        cumulativeCount: runningCumulative,
      };
    });
  }, [allCountriesEnriched, includeHeadquarters, activeContinent]);

  const maxBucketNewCount = useMemo(
    () => Math.max(1, ...timelineBuckets.map((b) => b.newCount)),
    [timelineBuckets]
  );
  const maxCumulativeCount = useMemo(
    () => Math.max(1, ...timelineBuckets.map((b) => b.cumulativeCount)),
    [timelineBuckets]
  );

  // Active inspected timeline bucket (hovered or selected)
  const activeTimelineBucket = useMemo(() => {
    const targetYear = hoveredTimelineYear ?? selectedTimelineYear;
    if (targetYear === null) return null;
    return timelineBuckets.find((b) => b.year === targetYear) ?? null;
  }, [timelineBuckets, hoveredTimelineYear, selectedTimelineYear]);

  // Continent breakdown (respects includeHeadquarters & periodFilter)
  const continentBreakdown = useMemo(() => {
    const scoped = allCountriesEnriched.filter((item) => {
      if (!includeHeadquarters && item.country.isHeadquarters) return false;
      if (!matchesPeriod(item.foundingYear, periodFilter)) return false;
      return true;
    });

    const rows = UYEF_CONTINENT_ORDER.map((continent) => {
      const items = scoped.filter((c) => c.country.continent === continent);
      const reps = items.reduce((s, c) => s + c.representatives, 0);
      const activity = items.reduce((s, c) => s + c.annualActivityVolume, 0);
      const avgYear =
        items.length > 0
          ? Math.round(items.reduce((s, c) => s + c.foundingYear, 0) / items.length)
          : null;
      return {
        continent,
        countryCount: items.length,
        reps,
        activity,
        avgYear,
        color: CONTINENT_RING_COLORS[continent],
      };
    });

    const totalActivityAll = rows.reduce((s, r) => s + r.activity, 0);
    const maxReps = Math.max(1, ...rows.map((r) => r.reps));
    const maxActivity = Math.max(1, ...rows.map((r) => r.activity));

    return {
      rows: rows.map((r) => ({
        ...r,
        activitySharePct: totalActivityAll > 0 ? (r.activity / totalActivityAll) * 100 : 0,
      })),
      totalActivityAll,
      maxReps,
      maxActivity,
    };
  }, [allCountriesEnriched, includeHeadquarters, periodFilter]);

  // SVG Donut ring segments for continent annual activity volume share
  const donutSegments = useMemo(() => {
    const radius = 56;
    const circumference = 2 * Math.PI * radius;
    let accumulatedPct = 0;

    return continentBreakdown.rows
      .filter((r) => r.activity > 0)
      .map((r) => {
        const pct = r.activitySharePct;
        const dashLength = (pct / 100) * circumference;
        const dashOffset = -(accumulatedPct / 100) * circumference;
        accumulatedPct += pct;
        return {
          ...r,
          radius,
          circumference,
          dashLength,
          dashOffset,
        };
      });
  }, [continentBreakdown]);

  // Sorted countries for comparative bar chart & analytical table
  const sortedCountries = useMemo(() => {
    const copy = [...filteredCountries];
    copy.sort((a, b) => {
      if (sortMetric === 'activity') {
        return b.annualActivityVolume - a.annualActivityVolume || b.representatives - a.representatives;
      }
      if (sortMetric === 'representatives') {
        return b.representatives - a.representatives || b.annualActivityVolume - a.annualActivityVolume;
      }
      if (sortMetric === 'year_asc') {
        return a.foundingYear - b.foundingYear || b.annualActivityVolume - a.annualActivityVolume;
      }
      return b.foundingYear - a.foundingYear || b.annualActivityVolume - a.annualActivityVolume;
    });
    return copy;
  }, [filteredCountries, sortMetric]);

  const displayedCountries = showAllRows ? sortedCountries : sortedCountries.slice(0, 14);
  const maxDisplayedReps = useMemo(
    () => Math.max(1, ...sortedCountries.map((c) => c.representatives)),
    [sortedCountries]
  );
  const maxDisplayedActivity = useMemo(
    () => Math.max(1, ...sortedCountries.map((c) => c.annualActivityVolume)),
    [sortedCountries]
  );

  const hasActiveFilters =
    activeContinent !== 'all' ||
    periodFilter !== 'all' ||
    !includeHeadquarters ||
    selectedTimelineYear !== null ||
    tableSearch.trim().length > 0;

  const resetAllFilters = () => {
    setActiveContinent('all');
    setPeriodFilter('all');
    setIncludeHeadquarters(true);
    setSelectedTimelineYear(null);
    setTableSearch('');
  };

  // SVG Timeline chart geometry
  const svgWidth = Math.max(580, timelineBuckets.length * 52);
  const svgHeight = 200;
  const padLeft = 34;
  const padRight = 36;
  const padTop = 22;
  const padBottom = 28;
  const plotWidth = svgWidth - padLeft - padRight;
  const plotHeight = svgHeight - padTop - padBottom;

  const timelinePoints = useMemo(() => {
    const n = timelineBuckets.length;
    if (n === 0) return [];
    const slotWidth = plotWidth / n;
    return timelineBuckets.map((bucket, idx) => {
      const cx = padLeft + slotWidth * idx + slotWidth / 2;
      const barWidth = Math.min(28, Math.max(12, slotWidth * 0.56));
      const barH = Math.max(4, (bucket.newCount / maxBucketNewCount) * (plotHeight * 0.78));
      const barY = padTop + plotHeight - barH;
      const cumY =
        padTop + plotHeight - (bucket.cumulativeCount / maxCumulativeCount) * plotHeight;
      return {
        bucket,
        cx,
        barWidth,
        barH,
        barY,
        cumY,
      };
    });
  }, [timelineBuckets, plotWidth, plotHeight, maxBucketNewCount, maxCumulativeCount]);

  const cumulativeLinePath = useMemo(() => {
    if (timelinePoints.length === 0) return '';
    return timelinePoints
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.cx.toFixed(1)} ${pt.cumY.toFixed(1)}`)
      .join(' ');
  }, [timelinePoints]);

  const cumulativeAreaPath = useMemo(() => {
    if (timelinePoints.length === 0) return '';
    const first = timelinePoints[0];
    const last = timelinePoints[timelinePoints.length - 1];
    const baselineY = padTop + plotHeight;
    return `${cumulativeLinePath} L ${last.cx.toFixed(1)} ${baselineY} L ${first.cx.toFixed(1)} ${baselineY} Z`;
  }, [timelinePoints, cumulativeLinePath, plotHeight]);

  return (
    <section
      id="uyef-ozet-rapor"
      data-native-randomized="true"
      className="bg-slate-50/70 rounded-2xl border border-slate-200/90 p-3.5 sm:p-5 space-y-4 sm:space-y-5"
    >
      {/* Header & Top Action Controls */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 border-b border-slate-200/80">
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 p-1.5 flex items-center justify-center shrink-0">
            <img
              src={UYEF_LOGO_URL}
              alt={UYEF_SHORT_NAME}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-sm sm:text-base font-extrabold text-slate-900 tracking-tight">
                {UYEF_SHORT_NAME} Ülkeleri Özet Raporlama Paneli
              </h4>
              <span className="text-[11px] font-semibold text-slate-500">
                {UYEF_FULL_NAME} · Kuruluş Yılı, Temsilci Sayısı ve Yıllık Faaliyet Hacmi
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Kuruluşunu tamamlamış {UYEF_COUNTRIES.length} ülke ve özerk bölge temsilciliğinin dönemsel yayılımı, kadro kapasitesi ve yıllık saha faaliyet grafikleri.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          {/* Headquarters comparison toggle */}
          <div className="inline-flex items-center bg-white border border-slate-200 rounded-xl p-0.5 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setIncludeHeadquarters(true)}
              className={`px-2.5 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                includeHeadquarters
                  ? 'bg-[#00473e] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Türkiye Dahil (70)
            </button>
            <button
              type="button"
              onClick={() => setIncludeHeadquarters(false)}
              className={`px-2.5 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                !includeHeadquarters
                  ? 'bg-cyan-700 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Sadece Yurtdışı (69)
            </button>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Filtreleri Sıfırla</span>
            </button>
          )}
        </div>
      </div>

      {/* Period & Continent Filter Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] font-bold text-slate-500 inline-flex items-center gap-1 mr-1 whitespace-nowrap">
            <Calendar className="w-3.5 h-3.5 text-cyan-700" />
            <span>Kuruluş Dönemi:</span>
          </span>
          {PERIOD_FILTERS.map((pf) => {
            const isActive = periodFilter === pf.id;
            return (
              <button
                key={pf.id}
                type="button"
                onClick={() => {
                  setPeriodFilter(pf.id);
                  setSelectedTimelineYear(null);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-cyan-700 text-white border-cyan-800'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>{pf.label}</span>
                <span
                  data-no-randomize="true"
                  className={`ml-1 text-[10px] tabular-nums ${
                    isActive ? 'text-cyan-100' : 'text-slate-400'
                  }`}
                >
                  ({pf.rangeText})
                </span>
              </button>
            );
          })}
        </div>

        {selectedTimelineYear !== null && (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-bold">
            <Filter className="w-3 h-3" />
            <span data-no-randomize="true" className="tabular-nums">
              Seçili Yıl: {selectedTimelineYear}
            </span>
            <button
              type="button"
              onClick={() => setSelectedTimelineYear(null)}
              className="ml-0.5 text-amber-700 hover:text-amber-950 cursor-pointer"
              aria-label="Yıl filtresini temizle"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* 4 Executive Summary KPI Cards (Single-Elevation Flat Bordered Cells) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white rounded-xl border border-slate-200 p-3.5">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
            <span>Temsilcilik Sayısı</span>
            <Globe className="w-4 h-4 text-cyan-700" />
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-slate-900 tabular-nums">
              {summaryKpis.count}
            </span>
            <span className="text-xs font-semibold text-slate-500">Ülke / Bölge</span>
          </div>
          <div className="mt-1 text-[11px] text-slate-500 tabular-nums">
            {summaryKpis.totalBranches.toLocaleString('tr-TR')} yerel birim ·{' '}
            {activeContinent === 'all' ? '6 kıta' : activeContinent}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-3.5">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
            <span>Toplam Temsilci Sayısı</span>
            <Users className="w-4 h-4 text-teal-700" />
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-slate-900 tabular-nums">
              {summaryKpis.totalReps.toLocaleString('tr-TR')}
            </span>
            <span className="text-xs font-semibold text-slate-500">Temsilci</span>
          </div>
          <div className="mt-1 text-[11px] text-slate-500 tabular-nums">
            Ülke ortalaması: <strong className="text-slate-700">{summaryKpis.avgReps.toFixed(1)}</strong> temsilci
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-3.5">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
            <span>Yıllık Faaliyet Hacmi</span>
            <TrendingUp className="w-4 h-4 text-emerald-700" />
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-emerald-800 tabular-nums">
              {summaryKpis.totalActivity.toLocaleString('tr-TR')}
            </span>
            <span className="text-xs font-semibold text-slate-500">Faaliyet / Yıl</span>
          </div>
          <div className="mt-1 text-[11px] text-slate-500 tabular-nums">
            Ort. <strong className="text-slate-700">{summaryKpis.avgActivity.toFixed(0)}</strong>/ülke ·{' '}
            <strong className="text-emerald-700">{summaryKpis.avgActPerRep.toFixed(1)}</strong>/temsilci
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-3.5">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
            <span>Kuruluş Yılı Aralığı</span>
            <Calendar className="w-4 h-4 text-amber-600" />
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5">
            <span
              data-no-randomize="true"
              className="text-2xl font-black text-slate-900 tabular-nums"
            >
              {summaryKpis.count > 0 ? `${summaryKpis.minYear}–${summaryKpis.maxYear}` : '—'}
            </span>
          </div>
          <div className="mt-1 text-[11px] text-slate-500 truncate">
            {summaryKpis.newestCountries.length > 0
              ? `En güncel (${summaryKpis.maxYear}): ${summaryKpis.newestCountries.join(', ')}`
              : 'Filtre eşleşmesi yok'}
          </div>
        </div>
      </div>

      {/* Empty State if filters yield 0 countries */}
      {filteredCountries.length === 0 ? (
        <div className="bg-white rounded-xl border border-dashed border-slate-300 p-8 text-center">
          <Globe className="w-8 h-8 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-bold text-slate-700">
            Seçili filtre kriterlerine uygun UYEF temsilciliği bulunamadı.
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Tüm 70 ülkenin kuruluş yılı, temsilci sayısı ve yıllık faaliyet hacmini görmek için filtreleri sıfırlayın.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-3 px-4 py-2 rounded-xl bg-[#00473e] hover:bg-emerald-800 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            Tüm Ülkeleri Göster
          </button>
        </div>
      ) : (
        <>
          {/* CHART 1: Kuruluş Yılına Göre Yayılım ve Kümülatif Büyüme Grafiği */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h5 className="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-cyan-700" />
                  <span>Kuruluş Yıllarına Göre UYEF Genişleme & Kümülatif Büyüme Grafiği</span>
                </h5>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Çubuklar ilgili yılda kuruluşunu tamamlayan ülke sayısını, çizgi ise toplam kümülatif temsilcilik ağını gösterir. Detay veya filtre için yıl çubuğuna tıklayın.
                </p>
              </div>

              <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-600 shrink-0">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-xs bg-cyan-600 inline-block" />
                  Yıllık Yeni Ülke
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 bg-[#00473e] inline-block" />
                  Kümülatif Toplam
                </span>
              </div>
            </div>

            <div className="overflow-x-auto pb-1">
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full min-w-[560px] h-52 select-none"
                role="img"
                aria-label="Kuruluş yıllarına göre UYEF büyüme grafiği"
              >
                <defs>
                  <linearGradient id="uyefCumArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00473e" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#00473e" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {/* Horizontal Grid Lines */}
                {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
                  const y = padTop + plotHeight * (1 - ratio);
                  const cumVal = Math.round(maxCumulativeCount * ratio);
                  return (
                    <g key={ratio}>
                      <line
                        x1={padLeft}
                        y1={y}
                        x2={svgWidth - padRight}
                        y2={y}
                        stroke="#e2e8f0"
                        strokeDasharray={ratio === 0 ? undefined : '3 3'}
                        strokeWidth={1}
                      />
                      <text
                        x={svgWidth - padRight + 6}
                        y={y + 3}
                        fontSize="10"
                        fill="#64748b"
                        className="tabular-nums font-semibold"
                      >
                        {cumVal}
                      </text>
                    </g>
                  );
                })}

                {/* Cumulative Area + Polyline */}
                {cumulativeAreaPath && (
                  <path d={cumulativeAreaPath} fill="url(#uyefCumArea)" />
                )}
                {cumulativeLinePath && (
                  <path
                    d={cumulativeLinePath}
                    fill="none"
                    stroke="#00473e"
                    strokeWidth={2.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}

                {/* Year Bars & Cumulative Nodes */}
                {timelinePoints.map(({ bucket, cx, barWidth, barH, barY, cumY }) => {
                  const isSelected = selectedTimelineYear === bucket.year;
                  const isHovered = hoveredTimelineYear === bucket.year;
                  return (
                    <g
                      key={bucket.year}
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredTimelineYear(bucket.year)}
                      onMouseLeave={() => setHoveredTimelineYear(null)}
                      onClick={() =>
                        setSelectedTimelineYear(isSelected ? null : bucket.year)
                      }
                    >
                      {/* Invisible wider hit zone */}
                      <rect
                        x={cx - Math.max(barWidth, 24) / 2}
                        y={padTop}
                        width={Math.max(barWidth, 24)}
                        height={plotHeight + padBottom}
                        fill="transparent"
                      />

                      {/* Annual Country Count Bar */}
                      <rect
                        x={cx - barWidth / 2}
                        y={barY}
                        width={barWidth}
                        height={barH}
                        rx={4}
                        fill={
                          isSelected
                            ? '#d97706'
                            : isHovered
                            ? '#0e7490'
                            : '#0891b2'
                        }
                        opacity={
                          selectedTimelineYear !== null && !isSelected ? 0.45 : 0.92
                        }
                      />

                      {/* Count label above bar */}
                      <text
                        x={cx}
                        y={barY - 5}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="700"
                        fill={isSelected ? '#b45309' : '#0f172a'}
                        className="tabular-nums"
                      >
                        +{bucket.newCount}
                      </text>

                      {/* Cumulative node */}
                      <circle
                        cx={cx}
                        cy={cumY}
                        r={isSelected || isHovered ? 5 : 3.5}
                        fill="#ffffff"
                        stroke="#00473e"
                        strokeWidth={2}
                      />

                      {/* Year X-Axis Label */}
                      <text
                        x={cx}
                        y={svgHeight - 8}
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight={isSelected || isHovered ? '800' : '600'}
                        fill={isSelected ? '#b45309' : '#334155'}
                        className="tabular-nums"
                      >
                        {bucket.year}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Interactive Year Detail Strip */}
            <div className="bg-slate-50 rounded-lg border border-slate-200/80 px-3 py-2.5 text-xs">
              {activeTimelineBucket ? (
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-bold text-slate-800 flex items-center gap-2 flex-wrap">
                      <span
                        data-no-randomize="true"
                        className="px-2 py-0.5 rounded-md bg-cyan-700 text-white text-[11px] font-black tabular-nums"
                      >
                        {activeTimelineBucket.year} Yılı
                      </span>
                      <span className="tabular-nums">
                        {activeTimelineBucket.newCount} yeni temsilcilik · Kümülatif{' '}
                        {activeTimelineBucket.cumulativeCount} ülke
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-600 font-semibold tabular-nums">
                      Toplam Temsilci:{' '}
                      <strong className="text-slate-900">
                        {activeTimelineBucket.reps.toLocaleString('tr-TR')}
                      </strong>{' '}
                      · Yıllık Faaliyet:{' '}
                      <strong className="text-emerald-700">
                        {activeTimelineBucket.activity.toLocaleString('tr-TR')}
                      </strong>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeTimelineBucket.countries.map((item) => (
                      <button
                        key={item.country.id}
                        type="button"
                        onClick={() => onSelectUyefCountry?.(item.country.id)}
                        className="px-2 py-1 rounded-md bg-white border border-slate-200 hover:border-cyan-600 hover:text-cyan-800 text-[11px] font-semibold text-slate-700 transition-colors cursor-pointer"
                      >
                        {item.country.name} ·{' '}
                        <span className="tabular-nums text-slate-500">
                          {item.representatives} tem. / {item.annualActivityVolume} faal.
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2 text-slate-500 text-[11px]">
                  <span>
                    İlgili yılda kurulan ülkeleri, temsilci sayılarını ve yıllık faaliyet hacmini incelemek için grafikteki bir yıl çubuğunun üzerine gelin veya tıklayın.
                  </span>
                  <span className="font-semibold text-slate-700 tabular-nums">
                    En yoğun genişleme:{' '}
                    {timelineBuckets.reduce(
                      (best, b) => (b.newCount > best.newCount ? b : best),
                      timelineBuckets[0]
                    )?.year ?? '—'}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* CHART 2: Kıta Bazlı Karşılaştırmalı Grafik + Yıllık Faaliyet Payı Donut Grafiği */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Dual Horizontal Bar Chart: Continent Reps vs Annual Activity Volume */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h5 className="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                    <BarChart3 className="w-4 h-4 text-emerald-700" />
                    <span>Kıta Bazlı Temsilci Sayısı ve Yıllık Faaliyet Hacmi</span>
                  </h5>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Kıta satırına tıklayarak tüm özet raporu ilgili bölgeye göre filtreleyebilirsiniz.
                  </p>
                </div>
                <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-cyan-600 inline-block" />
                    Temsilci
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600 inline-block" />
                    Faaliyet Hacmi
                  </span>
                </div>
              </div>

              <div className="space-y-2.5">
                {continentBreakdown.rows.map((row) => {
                  const isActive = activeContinent === row.continent;
                  const repPct = (row.reps / continentBreakdown.maxReps) * 100;
                  const actPct = (row.activity / continentBreakdown.maxActivity) * 100;

                  return (
                    <button
                      key={row.continent}
                      type="button"
                      onClick={() =>
                        setActiveContinent(isActive ? 'all' : row.continent)
                      }
                      onMouseEnter={() => setHoveredContinent(row.continent)}
                      onMouseLeave={() => setHoveredContinent(null)}
                      className={`w-full text-left p-2.5 rounded-xl border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-cyan-50/70 border-cyan-600'
                          : 'bg-slate-50/50 border-slate-200/80 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: row.color }}
                          />
                          <span className="font-extrabold text-slate-900">
                            {row.continent}
                          </span>
                          <span className="text-[11px] text-slate-500 tabular-nums">
                            {row.countryCount} ülke
                            {row.avgYear !== null ? ` · Ort. ${row.avgYear}` : ''}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-[11px] font-bold tabular-nums">
                          <span className="text-cyan-800">
                            {row.reps.toLocaleString('tr-TR')} Tem.
                          </span>
                          <span className="text-emerald-800">
                            {row.activity.toLocaleString('tr-TR')} Faal.
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="w-full h-2 bg-slate-200/80 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-cyan-600 rounded-full transition-all duration-300"
                            style={{ width: `${Math.max(row.reps > 0 ? 3 : 0, repPct)}%` }}
                          />
                        </div>
                        <div className="w-full h-2 bg-slate-200/80 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                            style={{
                              width: `${Math.max(row.activity > 0 ? 3 : 0, actPct)}%`,
                            }}
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* SVG Donut Chart: Continental Share of Annual Activity Volume */}
            <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between">
              <div>
                <h5 className="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-cyan-700" />
                  <span>Kıtalara Göre Yıllık Faaliyet Dağılım Payı</span>
                </h5>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Toplam yıllık faaliyet hacminin kıtalar arası oransal dağılımı.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-4 my-3">
                <div className="relative w-40 h-40 shrink-0">
                  <svg viewBox="0 0 150 150" className="w-full h-full -rotate-90">
                    <circle
                      cx="75"
                      cy="75"
                      r={56}
                      fill="none"
                      stroke="#f1f5f9"
                      strokeWidth={18}
                    />
                    {donutSegments.map((seg) => {
                      const isDimmed =
                        (hoveredContinent !== null && hoveredContinent !== seg.continent) ||
                        (activeContinent !== 'all' && activeContinent !== seg.continent);
                      return (
                        <circle
                          key={seg.continent}
                          cx="75"
                          cy="75"
                          r={seg.radius}
                          fill="none"
                          stroke={seg.color}
                          strokeWidth={
                            hoveredContinent === seg.continent ||
                            activeContinent === seg.continent
                              ? 22
                              : 18
                          }
                          strokeDasharray={`${seg.dashLength} ${seg.circumference}`}
                          strokeDashoffset={seg.dashOffset}
                          opacity={isDimmed ? 0.35 : 1}
                          className="transition-all duration-200 cursor-pointer"
                          onMouseEnter={() => setHoveredContinent(seg.continent)}
                          onMouseLeave={() => setHoveredContinent(null)}
                          onClick={() =>
                            setActiveContinent(
                              activeContinent === seg.continent ? 'all' : seg.continent
                            )
                          }
                        />
                      );
                    })}
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-4">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      {hoveredContinent ||
                        (activeContinent !== 'all' ? activeContinent : 'Toplam Hacim')}
                    </span>
                    <span className="text-lg font-black text-slate-900 tabular-nums leading-tight mt-0.5">
                      {(hoveredContinent
                        ? continentBreakdown.rows.find(
                            (r) => r.continent === hoveredContinent
                          )?.activity ?? 0
                        : activeContinent !== 'all'
                        ? continentBreakdown.rows.find(
                            (r) => r.continent === activeContinent
                          )?.activity ?? 0
                        : continentBreakdown.totalActivityAll
                      ).toLocaleString('tr-TR')}
                    </span>
                    <span className="text-[10px] font-semibold text-emerald-700 tabular-nums">
                      {hoveredContinent
                        ? `%${(
                            continentBreakdown.rows.find(
                              (r) => r.continent === hoveredContinent
                            )?.activitySharePct ?? 0
                          ).toFixed(1)}`
                        : activeContinent !== 'all'
                        ? `%${(
                            continentBreakdown.rows.find(
                              (r) => r.continent === activeContinent
                            )?.activitySharePct ?? 0
                          ).toFixed(1)}`
                        : 'Faaliyet / Yıl'}
                    </span>
                  </div>
                </div>

                {/* Legend Table */}
                <div className="flex-1 w-full space-y-1.5">
                  {continentBreakdown.rows.map((r) => {
                    const isActive = activeContinent === r.continent;
                    return (
                      <button
                        key={r.continent}
                        type="button"
                        onClick={() =>
                          setActiveContinent(isActive ? 'all' : r.continent)
                        }
                        onMouseEnter={() => setHoveredContinent(r.continent)}
                        onMouseLeave={() => setHoveredContinent(null)}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-cyan-50 text-cyan-950 font-bold border border-cyan-300'
                            : 'hover:bg-slate-50 text-slate-700 border border-transparent'
                        }`}
                      >
                        <span className="flex items-center gap-2 truncate">
                          <span
                            className="w-2.5 h-2.5 rounded-xs shrink-0"
                            style={{ backgroundColor: r.color }}
                          />
                          <span className="truncate font-semibold">{r.continent}</span>
                        </span>
                        <span className="tabular-nums font-bold text-slate-900 shrink-0 ml-2">
                          %{r.activitySharePct.toFixed(1)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2.5 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
                <span>
                  {includeHeadquarters
                    ? 'Türkiye Genel Merkezi dahil toplam dağılım'
                    : 'Sadece 69 yurtdışı temsilciliği bazlı'}
                </span>
                <span className="font-bold text-slate-700 tabular-nums">
                  {continentBreakdown.rows.reduce((s, r) => s + r.countryCount, 0)} Ülke
                </span>
              </div>
            </div>
          </div>

          {/* CHART 3 & ANALYTICAL MATRIX: Ülke Bazlı Grafiksel Sıralama & Karşılaştırma Tablosu */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h5 className="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#00473e]" />
                  <span>Ülke Bazlı Kuruluş Yılı, Temsilci Sayısı ve Yıllık Faaliyet Karşılaştırması</span>
                </h5>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Haritada ilgili ülkeye odaklanmak için herhangi bir ülke satırına tıklayın.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                {/* Inline search */}
                <div className="relative w-full sm:w-auto">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={tableSearch}
                    onChange={(e) => setTableSearch(e.target.value)}
                    placeholder="Ülke veya yıl ara..."
                    className="pl-8 pr-7 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600 w-full sm:w-44"
                  />
                  {tableSearch && (
                    <button
                      type="button"
                      onClick={() => setTableSearch('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>

                {/* Sort metric buttons */}
                <div className="inline-flex items-center bg-slate-100 rounded-lg p-0.5 text-[11px] font-bold overflow-x-auto max-w-full">
                  <button
                    type="button"
                    onClick={() => setSortMetric('activity')}
                    className={`px-2.5 py-1 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      sortMetric === 'activity'
                        ? 'bg-white text-emerald-800 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Faaliyet Hacmi
                  </button>
                  <button
                    type="button"
                    onClick={() => setSortMetric('representatives')}
                    className={`px-2.5 py-1 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      sortMetric === 'representatives'
                        ? 'bg-white text-cyan-800 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Temsilci Sayısı
                  </button>
                  <button
                    type="button"
                    onClick={() => setSortMetric('year_asc')}
                    className={`px-2.5 py-1 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      sortMetric === 'year_asc'
                        ? 'bg-white text-slate-900 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    En Eski Kuruluş
                  </button>
                  <button
                    type="button"
                    onClick={() => setSortMetric('year_desc')}
                    className={`px-2.5 py-1 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      sortMetric === 'year_desc'
                        ? 'bg-white text-slate-900 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    En Yeni Kuruluş
                  </button>
                </div>
              </div>
            </div>

            {/* High-Density Graphical Comparison Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/90 border-b border-slate-200 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-500">
                    <th className="py-2.5 pl-4 pr-2 w-10">#</th>
                    <th className="py-2.5 px-3">Ülke / Bölge</th>
                    <th className="py-2.5 px-3">Kıta</th>
                    <th className="py-2.5 px-3 text-right">Kuruluş Yılı</th>
                    <th className="py-2.5 px-3 min-w-[165px]">Temsilci Sayısı</th>
                    <th className="py-2.5 px-3 min-w-[195px]">Yıllık Faaliyet Hacmi</th>
                    <th className="py-2.5 px-3 text-right whitespace-nowrap">Faaliyet / Tem.</th>
                    <th className="py-2.5 pl-2 pr-4 text-right">Harita</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {displayedCountries.map((row, idx) => {
                    const repWidth = (row.representatives / maxDisplayedReps) * 100;
                    const actWidth = (row.annualActivityVolume / maxDisplayedActivity) * 100;

                    return (
                      <tr
                        key={row.country.id}
                        onClick={() => onSelectUyefCountry?.(row.country.id)}
                        className="hover:bg-cyan-50/45 transition-colors cursor-pointer group"
                      >
                        <td className="py-2.5 pl-4 pr-2 font-bold text-slate-400 tabular-nums">
                          {idx + 1}
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="font-bold text-slate-900 group-hover:text-cyan-800 flex items-center gap-1.5">
                            <span>{row.country.name}</span>
                            {row.country.isHeadquarters && (
                              <span className="text-[10px] font-extrabold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded">
                                Genel Merkez
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {row.country.capital}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-slate-600 font-medium whitespace-nowrap">
                          {row.country.continent}
                        </td>
                        <td
                          data-no-randomize="true"
                          className="py-2.5 px-3 text-right font-extrabold text-slate-800 tabular-nums"
                        >
                          {row.foundingYear}
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-cyan-600 rounded-full transition-all duration-300"
                                style={{ width: `${Math.max(4, repWidth)}%` }}
                              />
                            </div>
                            <span className="w-10 text-right font-bold text-cyan-900 tabular-nums">
                              {row.representatives.toLocaleString('tr-TR')}
                            </span>
                          </div>
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                                style={{ width: `${Math.max(4, actWidth)}%` }}
                              />
                            </div>
                            <span className="w-12 text-right font-extrabold text-emerald-800 tabular-nums">
                              {row.annualActivityVolume.toLocaleString('tr-TR')}
                            </span>
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-right font-semibold text-slate-600 tabular-nums">
                          {row.activityPerRep.toFixed(1)}
                        </td>
                        <td className="py-2.5 pl-2 pr-4 text-right">
                          <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-cyan-700 group-hover:translate-x-0.5 transition-transform">
                            <MapPin className="w-3 h-3" />
                            <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Footer Expand / Collapse Bar */}
            {sortedCountries.length > 14 && (
              <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
                <span className="text-slate-500 tabular-nums">
                  Gösterilen: <strong className="text-slate-800">{displayedCountries.length}</strong> /{' '}
                  {sortedCountries.length} temsilcilik
                </span>
                <button
                  type="button"
                  onClick={() => setShowAllRows((prev) => !prev)}
                  className="px-3 py-1 rounded-lg bg-white border border-slate-200 hover:border-cyan-600 text-cyan-800 font-bold transition-colors cursor-pointer"
                >
                  {showAllRows
                    ? 'İlk 14 Ülkeye Daralt'
                    : `Tüm ${sortedCountries.length} Ülkeyi Göster`}
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
};
