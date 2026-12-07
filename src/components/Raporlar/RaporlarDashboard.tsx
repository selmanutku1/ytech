import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  BarChart3,
  Bookmark,
  Briefcase,
  Building2,
  Check,
  Columns3,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  FileBarChart2,
  FileDown,
  Filter,
  Gamepad2,
  GitCompareArrows,
  Globe,
  GraduationCap,
  Handshake,
  HandCoins,
  HeartHandshake,
  HeartPulse,
  Home,
  Layers,
  Loader2,
  MapPin,
  PieChart,
  Plus,
  RotateCcw,
  Search,
  Table2,
  Tent,
  Trash2,
  Trophy,
  Users,
  UsersRound,
  Wrench,
} from 'lucide-react';
import { ProvinceData } from '../../types';
import { YEDAM_PERIOD_OPTIONS, YedamPeriodKey } from '../../data/yedamDanisanData';
import { PROVINCE_DISTRICTS_MAP } from '../../data/turkeyDistrictsData';
import {
  UYEF_CONTINENT_ORDER,
  UYEF_COUNTRIES,
  UYEF_LOGO_URL,
  UYEF_SHORT_NAME,
  UyefContinent,
} from '../../data/uyefCountriesData';
import { useDataRandomizer } from '../../context/RandomizerContext';
import {
  DEFAULT_SAVED_REPORTS,
  GENEL_MERKEZ_SCOPES,
  REPORT_SCOPE_META,
  ReportColumnDef,
  ReportScope,
  ReportSubScope,
  SAHA_SCOPES,
  SAVED_REPORTS_STORAGE_KEY,
  SCOPE_COLUMNS,
  SavedReportConfig,
  TURKEY_REGIONS,
  exportRowsToCsv,
  getEffectiveColumns,
  getSubReportOptions,
  isProvinceFilterableScope,
} from './reportTypes';
import { GenericReportRow, buildReportDataset } from './reportDatasets';
import { OzelRaporModal } from './OzelRaporModal';
import { RaporKarsilastirmaPanel } from './RaporKarsilastirmaPanel';
import { PdfReportPayload, exportExecutiveReportToPdf } from './pdfReportExporter';
import { PdfPreviewModal } from './PdfPreviewModal';

interface RaporlarDashboardProps {
  provinces: ProvinceData[];
  onSelectProvince: (prov: ProvinceData) => void;
  onSelectUyefCountry: (countryId: string) => void;
}

type RaporTab = 'ozet' | 'karsilastirma' | 'tablo' | 'kayitli';

const SCOPE_ICON_MAP: Record<ReportScope, React.ComponentType<{ className?: string }>> = {
  konsolide: Home,
  sube: MapPin,
  yedam: HeartHandshake,
  rehap: HeartPulse,
  genclik: Gamepad2,
  genc_yesilay: GraduationCap,
  kamp: Tent,
  tasinmaz: Building2,
  uyef: Globe,
  insan_kiymetleri: Users,
  paydas_iliskiler: Handshake,
  yesilay_akademi: GraduationCap,
  gonullu_sube: UsersRound,
  idari_teknik: Wrench,
  bagis_sponsorluk: HandCoins,
  danismanlik_pazarlama: Briefcase,
  spor_as: Trophy,
  teknoloji_as: Cpu,
};

const PERCENT_COLUMNS = new Set([
  'ilkKezOrani',
  'dolulukOrani',
  'kadinOrani',
  'lisansUstuOrani',
  'ilerleme',
  'tamamlanmaOrani',
  'hedefOrani',
  'bakimSkoru',
  'yillikArtis',
  'gerceklesmeOrani',
  'payOrani',
  'basariliTahsilatOrani',
]);

const DECIMAL_COLUMNS = new Set([
  'gunlukOrt',
  'hacimMilyon',
  'butceMilyon',
  'toplamBagisM',
  'bireyselM',
  'kurumsalM',
  'sponsorlukM',
  'tutarM',
  'hedefM',
  'toplananM',
]);

function loadSavedReports(): SavedReportConfig[] {
  try {
    const raw = localStorage.getItem(SAVED_REPORTS_STORAGE_KEY);
    if (!raw) return DEFAULT_SAVED_REPORTS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      // Filter out any legacy invalid scopes if present
      const valid = parsed.filter((r: SavedReportConfig) => Boolean(SCOPE_COLUMNS[r.scope]));
      return valid.length > 0 ? valid : DEFAULT_SAVED_REPORTS;
    }
    return DEFAULT_SAVED_REPORTS;
  } catch {
    return DEFAULT_SAVED_REPORTS;
  }
}

export const RaporlarDashboard: React.FC<RaporlarDashboardProps> = ({
  provinces,
  onSelectProvince,
  onSelectUyefCountry,
}) => {
  const { randomSeed, randomVersion } = useDataRandomizer();

  // Active report parameters
  const [scope, setScope] = useState<ReportScope>('konsolide');
  const [subReport, setSubReport] = useState<ReportSubScope>('tumu');
  const [period, setPeriod] = useState<YedamPeriodKey>('2026_all');
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const [provinceFilter, setProvinceFilter] = useState<string>('all');
  const [districtFilter, setDistrictFilter] = useState<string>('all');
  const [continentFilter, setContinentFilter] = useState<UyefContinent | 'all'>('all');
  const [activeTab, setActiveTab] = useState<RaporTab>('ozet');
  const [activeReportTitle, setActiveReportTitle] = useState<string>(
    REPORT_SCOPE_META.konsolide.label
  );

  // Table search, sorting & visible columns
  const [tableSearch, setTableSearch] = useState<string>('');
  const [sortKey, setSortKey] = useState<string>(REPORT_SCOPE_META.konsolide.defaultSortKey);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [visibleColumns, setVisibleColumns] = useState<string[]>(() =>
    SCOPE_COLUMNS.konsolide.filter((c) => c.defaultVisible).map((c) => c.key)
  );
  const [isColumnMenuOpen, setIsColumnMenuOpen] = useState(false);
  const colMenuRef = useRef<HTMLDivElement>(null);

  // Saved reports, Custom report modal & A4 PDF Preview modal
  const [savedReports, setSavedReports] = useState<SavedReportConfig[]>(loadSavedReports);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [includeChartsInPdf, setIncludeChartsInPdf] = useState(true);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [previewPayload, setPreviewPayload] = useState<PdfReportPayload | null>(null);
  const [previewSavedReport, setPreviewSavedReport] = useState<SavedReportConfig | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const noticeTimerRef = useRef<number | null>(null);

  const showNotice = (msg: string) => {
    setActionNotice(msg);
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => setActionNotice(null), 3200);
  };

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_REPORTS_STORAGE_KEY, JSON.stringify(savedReports));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedReports]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (colMenuRef.current && !colMenuRef.current.contains(e.target as Node)) {
        setIsColumnMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const periodOption = useMemo(
    () => YEDAM_PERIOD_OPTIONS.find((p) => p.id === period) || YEDAM_PERIOD_OPTIONS[0],
    [period]
  );

  const provinceFilterable = isProvinceFilterableScope(scope);
  const subReportOptions = useMemo(() => getSubReportOptions(scope), [scope]);

  const sortedProvinces = useMemo(
    () => [...provinces].sort((a, b) => a.name.localeCompare(b.name, 'tr')),
    [provinces]
  );

  const selectedProvinceObj = useMemo(
    () => (provinceFilter !== 'all' ? provinces.find((p) => p.id === provinceFilter) : undefined),
    [provinces, provinceFilter]
  );

  const availableDistricts = useMemo(() => {
    if (scope !== 'gonullu_sube' || provinceFilter === 'all') return [];
    return PROVINCE_DISTRICTS_MAP[provinceFilter] || ['Merkez'];
  }, [scope, provinceFilter]);

  const effectiveAllColumns = useMemo(
    () => getEffectiveColumns(scope, subReport, provinceFilter, districtFilter),
    [scope, subReport, provinceFilter, districtFilter]
  );

  const activeDescription = useMemo(() => {
    if (subReportOptions.length > 0 && subReport !== 'tumu') {
      const opt = subReportOptions.find((o) => o.id === subReport);
      if (opt) return opt.description;
    }
    if (scope === 'gonullu_sube' && selectedProvinceObj) {
      if (districtFilter !== 'all') {
        return `${selectedProvinceObj.name} / ${districtFilter} ilçesi gönüllü ekipleri, faaliyet hacmi ve hedef performansı`;
      }
      return `${selectedProvinceObj.name} ili tüm ilçeleri (${availableDistricts.length} ilçe) bazında gönüllü ve şube operasyon raporu`;
    }
    return REPORT_SCOPE_META[scope].description;
  }, [scope, subReport, subReportOptions, selectedProvinceObj, districtFilter, availableDistricts.length]);

  // Switch scope safely while resetting sub-reports, columns & sort defaults
  const applyScope = (
    nextScope: ReportScope,
    options?: {
      title?: string;
      nextSubReport?: ReportSubScope;
      nextPeriod?: YedamPeriodKey;
      nextRegion?: string;
      nextProvince?: string;
      nextDistrict?: string;
      nextContinent?: UyefContinent | 'all';
      nextColumns?: string[];
    }
  ) => {
    const nextSub = options?.nextSubReport ?? 'tumu';
    const nextProv = nextScope === 'gonullu_sube' ? options?.nextProvince ?? 'all' : 'all';
    const nextDist = nextScope === 'gonullu_sube' && nextProv !== 'all' ? options?.nextDistrict ?? 'all' : 'all';

    setScope(nextScope);
    setSubReport(nextSub);
    setProvinceFilter(nextProv);
    setDistrictFilter(nextDist);
    setTableSearch('');

    if (options?.nextPeriod) setPeriod(options.nextPeriod);
    if (options?.nextRegion !== undefined) setRegionFilter(options.nextRegion);
    else if (!isProvinceFilterableScope(nextScope)) setRegionFilter('all');

    if (options?.nextContinent !== undefined) setContinentFilter(options.nextContinent);
    else if (nextScope !== 'uyef') setContinentFilter('all');

    const effCols = getEffectiveColumns(nextScope, nextSub, nextProv, nextDist);
    const defaultCols =
      options?.nextColumns && options.nextColumns.length >= 2
        ? options.nextColumns
        : effCols.filter((c) => c.defaultVisible).map((c) => c.key);
    setVisibleColumns(defaultCols);

    const subOpt = getSubReportOptions(nextScope).find((o) => o.id === nextSub);
    setSortKey(subOpt?.defaultSortKey || REPORT_SCOPE_META[nextScope].defaultSortKey);
    setSortDir('desc');
    setActiveReportTitle(options?.title || subOpt?.title || REPORT_SCOPE_META[nextScope].label);
  };

  const handleSelectSubReport = (nextSub: ReportSubScope) => {
    setSubReport(nextSub);
    setTableSearch('');
    const effCols = getEffectiveColumns(scope, nextSub, provinceFilter, districtFilter);
    setVisibleColumns(effCols.filter((c) => c.defaultVisible).map((c) => c.key));
    const subOpt = subReportOptions.find((o) => o.id === nextSub);
    setSortKey(subOpt?.defaultSortKey || REPORT_SCOPE_META[scope].defaultSortKey);
    setSortDir('desc');
    setActiveReportTitle(subOpt?.title || REPORT_SCOPE_META[scope].label);
  };

  const handleProvinceFilterChange = (nextProvId: string) => {
    setProvinceFilter(nextProvId);
    setDistrictFilter('all');
    setTableSearch('');
    const effCols = getEffectiveColumns('gonullu_sube', 'tumu', nextProvId, 'all');
    setVisibleColumns(effCols.filter((c) => c.defaultVisible).map((c) => c.key));
    setSortKey('gonulluSayisi');
    setSortDir('desc');
    if (nextProvId === 'all') {
      setActiveReportTitle(REPORT_SCOPE_META.gonullu_sube.label);
    } else {
      const prov = provinces.find((p) => p.id === nextProvId);
      setActiveReportTitle(
        prov
          ? `Gönüllü Yönetimi · ${prov.name} İlçe Bazlı Rapor`
          : REPORT_SCOPE_META.gonullu_sube.label
      );
    }
  };

  const handleDistrictFilterChange = (nextDist: string) => {
    setDistrictFilter(nextDist);
    setTableSearch('');
    const effCols = getEffectiveColumns('gonullu_sube', 'tumu', provinceFilter, nextDist);
    setVisibleColumns(effCols.filter((c) => c.defaultVisible).map((c) => c.key));
    setSortKey('gonulluSayisi');
    setSortDir('desc');
    if (selectedProvinceObj) {
      if (nextDist === 'all') {
        setActiveReportTitle(`Gönüllü Yönetimi · ${selectedProvinceObj.name} İlçe Bazlı Rapor`);
      } else {
        setActiveReportTitle(
          `Gönüllü Yönetimi · ${selectedProvinceObj.name} / ${nextDist} Raporu`
        );
      }
    }
  };

  // Build active dataset via unified 17-domain + sub-report + İl/İlçe builder
  const dataset = useMemo(
    () =>
      buildReportDataset({
        scope,
        subReport,
        provinces,
        period,
        regionFilter,
        provinceFilter,
        districtFilter,
        continentFilter,
        randomSeed,
      }),
    [
      scope,
      subReport,
      provinces,
      period,
      regionFilter,
      provinceFilter,
      districtFilter,
      continentFilter,
      randomSeed,
      randomVersion,
    ]
  );

  const { rows: rawRows, kpis, groupBars, groupChartTitle, topChartTitle, topMetricKey, topLabelKey, secondarySectionTitle, secondaryHighlights } = dataset;

  // Filter + sort rows for Detail Table & Exports
  const filteredAndSortedRows = useMemo(() => {
    const q = tableSearch.trim().toLocaleLowerCase('tr');
    const filtered = q
      ? rawRows.filter((row) => {
          const textFields = [
            row.name,
            row.ilAdi,
            row.ilce,
            row.sehir,
            row.region,
            row.continent,
            row.capital,
            row.kurum,
            row.kategori,
            row.seviye,
            row.koordinator,
            row.birimTuru,
            row.lokasyon,
            row.kod,
            row.durum,
          ]
            .filter(Boolean)
            .join(' ')
            .toLocaleLowerCase('tr');
          return textFields.includes(q) || String(row.plate || '').includes(q);
        })
      : rawRows;

    return [...filtered].sort((a, b) => {
      const va = a[sortKey];
      const vb = b[sortKey];
      if (typeof va === 'number' && typeof vb === 'number') {
        return sortDir === 'asc' ? va - vb : vb - va;
      }
      const sa = String(va ?? '');
      const sb = String(vb ?? '');
      return sortDir === 'asc' ? sa.localeCompare(sb, 'tr') : sb.localeCompare(sa, 'tr');
    });
  }, [rawRows, tableSearch, sortKey, sortDir]);

  // Top 10 ranking chart data
  const topRanking = useMemo(() => {
    const sorted = [...rawRows]
      .sort((a, b) => Number(b[topMetricKey] || 0) - Number(a[topMetricKey] || 0))
      .slice(0, 10);
    const max = Math.max(...sorted.map((r) => Number(r[topMetricKey] || 0)), 1);
    return { rows: sorted, max };
  }, [rawRows, topMetricKey]);

  const activeColumns: ReportColumnDef[] = useMemo(() => {
    const filtered = effectiveAllColumns.filter((c) => visibleColumns.includes(c.key));
    return filtered.length > 0 ? filtered : effectiveAllColumns.slice(0, 5);
  }, [effectiveAllColumns, visibleColumns]);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const toggleColumnVisibility = (key: string) => {
    setVisibleColumns((prev) => {
      if (prev.includes(key)) {
        if (prev.length <= 2) return prev;
        return prev.filter((k) => k !== key);
      }
      return [...prev, key];
    });
  };

  const formatCellValue = (col: ReportColumnDef, row: GenericReportRow) => {
    const val = row[col.key];
    if (col.key === 'plate') {
      return val === 0 ? 'KKTC' : String(val ?? '').padStart(2, '0');
    }
    if (col.key === 'foundingYear' || col.key === 'baslangicYili') {
      return String(val ?? '—');
    }
    if (PERCENT_COLUMNS.has(col.key)) {
      return `%${Number(val || 0).toLocaleString('tr-TR', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      })}`;
    }
    if (DECIMAL_COLUMNS.has(col.key)) {
      return Number(val || 0).toLocaleString('tr-TR', {
        minimumFractionDigits: col.key === 'gunlukOrt' ? 2 : 1,
        maximumFractionDigits: col.key === 'gunlukOrt' ? 2 : 1,
      });
    }
    if (typeof val === 'number') {
      return val.toLocaleString('tr-TR');
    }
    return String(val ?? '—');
  };

  const buildTotalsRow = (cols: ReportColumnDef[], rowsList: GenericReportRow[]) => {
    const totalsRow: Record<string, string> = {};
    cols.forEach((col, idx) => {
      if (idx === 0) {
        totalsRow[col.key] = 'TOPLAM';
        return;
      }
      if (col.key === 'name' || col.key === 'kurum' || col.key === 'ilce') {
        totalsRow[col.key] = `${rowsList.length.toLocaleString('tr-TR')} Kayıt`;
        return;
      }
      if (col.isStaticId || col.align === 'left') {
        totalsRow[col.key] = '—';
        return;
      }
      const numericVals = rowsList
        .map((r) => Number(r[col.key]))
        .filter((n) => !Number.isNaN(n));
      if (numericVals.length === 0) {
        totalsRow[col.key] = '—';
        return;
      }
      if (PERCENT_COLUMNS.has(col.key)) {
        const avg = numericVals.reduce((a, b) => a + b, 0) / numericVals.length;
        totalsRow[col.key] = `Ort. %${avg.toLocaleString('tr-TR', {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        })}`;
      } else if (col.key === 'gunlukOrt') {
        const avg = numericVals.reduce((a, b) => a + b, 0) / numericVals.length;
        totalsRow[col.key] = `Ort. ${avg.toLocaleString('tr-TR', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`;
      } else if (col.key === 'hacimMilyon' || col.key === 'butceMilyon') {
        const sum = numericVals.reduce((a, b) => a + b, 0);
        totalsRow[col.key] = sum.toLocaleString('tr-TR', {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        });
      } else {
        const sum = numericVals.reduce((a, b) => a + b, 0);
        totalsRow[col.key] = sum.toLocaleString('tr-TR');
      }
    });
    return totalsRow;
  };

  const handleExportCurrentCsv = () => {
    const exportCols = activeColumns.map((c) => ({ key: c.key, label: c.label }));
    const exportData = filteredAndSortedRows.map((row) => {
      const obj: Record<string, string | number> = {};
      for (const col of activeColumns) {
        obj[col.key] = formatCellValue(col, row);
      }
      return obj;
    });
    exportRowsToCsv(activeReportTitle, exportCols, exportData);
    showNotice(`"${activeReportTitle}" Excel (CSV) formatında indirildi.`);
  };

  const buildPdfVisualAnalytics = (
    targetScope: ReportScope,
    targetBars: { label: string; value: number; sub: string }[],
    targetKpis: { label: string; value: string; sub: string; tone?: 'emerald' | 'slate' }[]
  ) => {
    const hashStr = (str: string) => {
      let h = 2166136261 ^ (randomSeed + 17);
      for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return Math.abs(h);
    };

    // Realistic deterministic delta percentages (mix of clear increases & occasional decreases)
    const calcDelta = (key: string, allowNegative = true): number => {
      const h = hashStr(`${targetScope}_${key}`);
      const raw = ((h % 210) - (allowNegative ? 55 : 0)) / 10; // roughly -5.5% to +15.5%
      return Number((raw === 0 ? 2.4 : raw).toFixed(1));
    };

    const enrichedKpis = targetKpis.map((k, idx) => ({
      ...k,
      deltaPct: calcDelta(`kpi_${idx}`, idx >= 2),
    }));

    const enrichedBars = targetBars.map((b, idx) => ({
      ...b,
      deltaPct: calcDelta(`bar_${idx}_${b.label}`, true),
    }));

    const baseVolume = Math.max(
      100,
      Math.round(targetBars.reduce((s, b) => s + b.value, 0) / 6)
    );
    const months = ['Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem'];
    const multipliers = [0.84, 0.91, 0.87, 0.98, 1.06, 1.14];

    const trendPoints = months.map((m, idx) => {
      const jitter = ((hashStr(`tr_${m}_${idx}`) % 20) - 9) / 100; // -9%..+10%
      const val = Math.max(12, Math.round(baseVolume * (multipliers[idx] + jitter)));
      const prevMult = idx === 0 ? 0.8 : multipliers[idx - 1];
      const deltaPct = Number((((multipliers[idx] + jitter - prevMult) / prevMult) * 100).toFixed(1));
      return {
        label: m,
        value: val,
        deltaPct: deltaPct === 0 ? 1.8 : deltaPct,
      };
    });

    return { enrichedKpis, enrichedBars, trendPoints };
  };

  const buildCurrentPdfPayload = (): PdfReportPayload => {
    const subOpt = subReportOptions.find((o) => o.id === subReport);
    const filterLabel =
      scope === 'uyef'
        ? continentFilter === 'all'
          ? `Tüm Kıtalar (${UYEF_COUNTRIES.length} Ülke)`
          : `Kıta: ${continentFilter}`
        : scope === 'gonullu_sube'
        ? selectedProvinceObj
          ? districtFilter !== 'all'
            ? `${selectedProvinceObj.name} / ${districtFilter}`
            : `${selectedProvinceObj.name} (${availableDistricts.length} İlçe)`
          : 'Tüm Türkiye (81 İl + KKTC)'
        : provinceFilterable
        ? regionFilter === 'all'
          ? 'Tüm Türkiye (81 İl + KKTC)'
          : `Bölge: ${regionFilter}`
        : subOpt && subReport !== 'tumu'
        ? `${REPORT_SCOPE_META[scope].shortLabel} · ${subOpt.label}`
        : REPORT_SCOPE_META[scope].shortLabel;

    const formattedRows: Record<string, string>[] = filteredAndSortedRows.map((row) => {
      const obj: Record<string, string> = {};
      for (const col of activeColumns) {
        obj[col.key] = formatCellValue(col, row);
      }
      return obj;
    });

    const { enrichedKpis, enrichedBars, trendPoints } = buildPdfVisualAnalytics(
      scope,
      groupBars,
      kpis
    );

    return {
      title: activeReportTitle,
      subtitle: activeDescription,
      scopeLabel:
        subOpt && subReport !== 'tumu'
          ? `${REPORT_SCOPE_META[scope].shortLabel} · ${subOpt.label}`
          : REPORT_SCOPE_META[scope].label,
      periodLabel: periodOption.label,
      filterLabel,
      sectionChartTitle: groupChartTitle,
      secondarySectionTitle,
      secondaryHighlights: secondaryHighlights.map((h) => ({
        label: h.label,
        value: h.value,
        detail: h.detail,
      })),
      trendChartTitle: `${subOpt && subReport !== 'tumu' ? subOpt.label : REPORT_SCOPE_META[scope].shortLabel} · 6 Aylık Artış / Azalış Trendi`,
      trendPoints,
      includeCharts: includeChartsInPdf,
      kpis: enrichedKpis,
      bars: enrichedBars,
      columns: activeColumns.map((c) => ({ key: c.key, label: c.label, align: c.align })),
      rows: formattedRows,
      totalsRow: buildTotalsRow(activeColumns, filteredAndSortedRows),
    };
  };

  const handleOpenCurrentPreview = () => {
    setPreviewSavedReport(null);
    setPreviewPayload(buildCurrentPdfPayload());
  };

  const handleExportCurrentPdf = () => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    window.setTimeout(() => {
      try {
        exportExecutiveReportToPdf(buildCurrentPdfPayload());
        showNotice(
          `"${activeReportTitle}" (${includeChartsInPdf ? 'Grafikli' : 'Grafiksiz Tablo'}) A4 PDF olarak indirildi.`
        );
      } catch (err) {
        console.error('PDF oluşturma hatası:', err);
        showNotice('PDF dosyası oluşturulurken bir sorun oluştu, lütfen tekrar deneyin.');
      } finally {
        setIsExportingPdf(false);
      }
    }, 30);
  };

  const handleExportSavedCsv = (rep: SavedReportConfig) => {
    const repData = buildReportDataset({
      scope: rep.scope,
      subReport: rep.subReport,
      provinces,
      period: rep.period,
      regionFilter: rep.regionFilter,
      provinceFilter: rep.provinceFilter,
      districtFilter: rep.districtFilter,
      continentFilter: rep.continentFilter,
      randomSeed,
    });
    const allCols = getEffectiveColumns(
      rep.scope,
      rep.subReport,
      rep.provinceFilter,
      rep.districtFilter
    );
    const cols = allCols.filter((c) => rep.selectedColumns.includes(c.key));
    const finalCols = cols.length > 0 ? cols : allCols.slice(0, 5);
    const formatted = repData.rows.map((row) => {
      const obj: Record<string, string | number> = {};
      for (const col of finalCols) {
        obj[col.key] = formatCellValue(col, row);
      }
      return obj;
    });
    exportRowsToCsv(
      rep.title,
      finalCols.map((c) => ({ key: c.key, label: c.label })),
      formatted
    );
    showNotice(`"${rep.title}" Excel (CSV) olarak indirildi.`);
  };

  const buildSavedPdfPayload = (rep: SavedReportConfig): PdfReportPayload => {
    const repData = buildReportDataset({
      scope: rep.scope,
      subReport: rep.subReport,
      provinces,
      period: rep.period,
      regionFilter: rep.regionFilter,
      provinceFilter: rep.provinceFilter,
      districtFilter: rep.districtFilter,
      continentFilter: rep.continentFilter,
      randomSeed,
    });
    const pOpt = YEDAM_PERIOD_OPTIONS.find((p) => p.id === rep.period) || YEDAM_PERIOD_OPTIONS[0];
    const allCols = getEffectiveColumns(
      rep.scope,
      rep.subReport,
      rep.provinceFilter,
      rep.districtFilter
    );
    const cols = allCols.filter((c) => rep.selectedColumns.includes(c.key));
    const finalCols = cols.length > 0 ? cols : allCols.slice(0, 5);
    const formatted = repData.rows.map((row) => {
      const obj: Record<string, string> = {};
      for (const col of finalCols) {
        obj[col.key] = formatCellValue(col, row);
      }
      return obj;
    });
    const fLabel =
      rep.scope === 'uyef'
        ? rep.continentFilter === 'all'
          ? 'Tüm Kıtalar'
          : `Kıta: ${rep.continentFilter}`
        : isProvinceFilterableScope(rep.scope)
        ? rep.regionFilter === 'all'
          ? 'Tüm Türkiye'
          : `Bölge: ${rep.regionFilter}`
        : REPORT_SCOPE_META[rep.scope].shortLabel;

    const { enrichedKpis, enrichedBars, trendPoints } = buildPdfVisualAnalytics(
      rep.scope,
      repData.groupBars,
      repData.kpis
    );

    return {
      title: rep.title,
      subtitle: rep.description || REPORT_SCOPE_META[rep.scope].description,
      scopeLabel: REPORT_SCOPE_META[rep.scope].label,
      periodLabel: pOpt.label,
      filterLabel: fLabel,
      sectionChartTitle: repData.groupChartTitle,
      secondarySectionTitle: repData.secondarySectionTitle,
      secondaryHighlights: repData.secondaryHighlights.map((h) => ({
        label: h.label,
        value: h.value,
        detail: h.detail,
      })),
      trendChartTitle: `${REPORT_SCOPE_META[rep.scope].shortLabel} · 6 Aylık Artış / Azalış Trendi`,
      trendPoints,
      includeCharts: includeChartsInPdf,
      kpis: enrichedKpis,
      bars: enrichedBars,
      columns: finalCols.map((c) => ({ key: c.key, label: c.label, align: c.align })),
      rows: formatted,
      totalsRow: buildTotalsRow(finalCols, repData.rows),
    };
  };

  const handlePreviewSavedPdf = (rep: SavedReportConfig) => {
    setPreviewSavedReport(rep);
    setPreviewPayload(buildSavedPdfPayload(rep));
  };

  const handleExportSavedPdf = (rep: SavedReportConfig) => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    window.setTimeout(() => {
      try {
        exportExecutiveReportToPdf(buildSavedPdfPayload(rep));
        showNotice(
          `"${rep.title}" (${includeChartsInPdf ? 'Grafikli' : 'Grafiksiz Tablo'}) A4 PDF olarak indirildi.`
        );
      } finally {
        setIsExportingPdf(false);
      }
    }, 30);
  };

  const handleSaveCustomReport = (config: SavedReportConfig) => {
    setSavedReports((prev) => [config, ...prev]);
    applyScope(config.scope, {
      title: config.title,
      nextSubReport: config.subReport,
      nextPeriod: config.period,
      nextRegion: config.regionFilter,
      nextProvince: config.provinceFilter,
      nextDistrict: config.districtFilter,
      nextContinent: config.continentFilter,
      nextColumns: config.selectedColumns,
    });
    setActiveTab('tablo');
    showNotice(`"${config.title}" Kayıtlı Raporlarım listesine eklendi.`);
  };

  const handleDeleteSavedReport = (id: string) => {
    setSavedReports((prev) => prev.filter((r) => r.id !== id));
    showNotice('Kayıtlı rapor kaldırıldı.');
  };

  const handleLoadSavedReport = (rep: SavedReportConfig) => {
    applyScope(rep.scope, {
      title: rep.title,
      nextSubReport: rep.subReport,
      nextPeriod: rep.period,
      nextRegion: rep.regionFilter,
      nextProvince: rep.provinceFilter,
      nextDistrict: rep.districtFilter,
      nextContinent: rep.continentFilter,
      nextColumns: rep.selectedColumns,
    });
    setActiveTab('ozet');
    showNotice(`"${rep.title}" yüklendi.`);
  };

  const isFiltered =
    regionFilter !== 'all' ||
    provinceFilter !== 'all' ||
    districtFilter !== 'all' ||
    continentFilter !== 'all' ||
    tableSearch.trim().length > 0;

  const maxGroupBar = Math.max(...groupBars.map((b) => b.value), 1);

  return (
    <main
      data-native-randomized="true"
      className="print-reset-overflow flex-1 overflow-y-auto bg-[#f4f7f5] px-3 sm:px-6 py-4 sm:py-5 pb-20 md:pb-8"
    >
      <div className="max-w-7xl mx-auto space-y-5">
        {/* TOP PAGE HEADER & EXPORT ACTIONS */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] font-bold text-emerald-800 uppercase tracking-wider">
              <FileBarChart2 className="w-3.5 h-3.5 shrink-0" />
              <span>Kurumsal Raporlama & Analitik Merkezi</span>
            </div>
            <h2 className="text-lg sm:text-2xl font-black text-slate-950 tracking-tight mt-0.5 truncate">
              {activeReportTitle}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {activeDescription}
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsCustomModalOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-[#01352c] hover:bg-[#024a3e] text-white text-xs font-extrabold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Özel Rapor Oluştur</span>
            </button>

            <button
              type="button"
              onClick={handleExportCurrentCsv}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-slate-800 hover:text-emerald-900 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5 text-emerald-700" />
              <span>Excel (CSV) İndir</span>
            </button>

            <button
              type="button"
              onClick={() => setIncludeChartsInPdf((prev) => !prev)}
              aria-pressed={includeChartsInPdf}
              title="PDF raporunda grafik ve renkli trend analizlerinin dahil edilip edilmeyeceğini seçin"
              className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                includeChartsInPdf
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                  : 'bg-slate-100 border-slate-300 text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              <PieChart
                className={`w-3.5 h-3.5 ${includeChartsInPdf ? 'text-emerald-700' : 'text-slate-500'}`}
              />
              <span>PDF Grafik: {includeChartsInPdf ? 'Dahil' : 'Hariç'}</span>
            </button>

            <button
              type="button"
              onClick={handleOpenCurrentPreview}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-slate-800 hover:text-sky-900 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Eye className="w-3.5 h-3.5 text-sky-700" />
              <span>Önizle</span>
            </button>

            <button
              type="button"
              onClick={handleExportCurrentPdf}
              disabled={isExportingPdf}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-300 text-slate-800 hover:text-rose-900 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
            >
              {isExportingPdf ? (
                <Loader2 className="w-3.5 h-3.5 text-rose-600 animate-spin" />
              ) : (
                <FileDown className="w-3.5 h-3.5 text-rose-600" />
              )}
              <span>{isExportingPdf ? 'A4 PDF Hazırlanıyor...' : 'A4 PDF Rapor İndir'}</span>
            </button>
          </div>
        </div>

        {/* Inline Action Notice */}
        {actionNotice && (
          <div className="no-print px-4 py-2.5 rounded-xl bg-emerald-950 text-emerald-50 text-xs font-semibold flex items-center justify-between gap-2">
            <span>{actionNotice}</span>
            <button
              type="button"
              onClick={() => setActionNotice(null)}
              className="text-emerald-300 hover:text-white text-xs font-bold cursor-pointer"
            >
              Kapat
            </button>
          </div>
        )}

        {/* ALL 17 REPORTABLE AREAS: 9 SAHA & HARİTA + 8 GENEL MERKEZ & İŞTİRAKLER */}
        <section className="no-print bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-4 space-y-3.5">
          {/* Group 1: 9 Saha & Harita Alanları */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Saha & Harita Rapor Alanları
              </h3>
              <span className="text-[11px] font-semibold text-slate-400">
                {SAHA_SCOPES.length} alan
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-2">
              {SAHA_SCOPES.map((id) => {
                const meta = REPORT_SCOPE_META[id];
                const Icon = SCOPE_ICON_MAP[id];
                const isSelected = scope === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      applyScope(id, {
                        title: meta.label,
                        nextRegion: 'all',
                        nextContinent: 'all',
                      });
                    }}
                    className={`px-2.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2 min-w-0 ${
                      isSelected
                        ? 'bg-[#01352c] border-[#01352c] text-white'
                        : 'bg-slate-50/70 border-slate-200 hover:border-emerald-400 hover:bg-white text-slate-800'
                    }`}
                  >
                    {id === 'uyef' ? (
                      <img
                        src={UYEF_LOGO_URL}
                        alt={UYEF_SHORT_NAME}
                        className="w-5 h-5 rounded-full bg-white p-0.5 object-contain shrink-0"
                      />
                    ) : (
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isSelected ? 'text-emerald-300' : 'text-emerald-700'
                        }`}
                      />
                    )}
                    <span className="text-xs font-extrabold truncate">{meta.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Group 2: 8 Genel Merkez & İştirakler */}
          <div className="pt-3 border-t border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Genel Merkez & İştirakler Rapor Alanları
              </h3>
              <span className="text-[11px] font-semibold text-slate-400">
                {GENEL_MERKEZ_SCOPES.length} alan
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {GENEL_MERKEZ_SCOPES.map((id) => {
                const meta = REPORT_SCOPE_META[id];
                const Icon = SCOPE_ICON_MAP[id];
                const isSelected = scope === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      applyScope(id, {
                        title: meta.label,
                        nextRegion: 'all',
                        nextContinent: 'all',
                      });
                    }}
                    className={`px-3 py-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2.5 min-w-0 ${
                      isSelected
                        ? 'bg-[#01352c] border-[#01352c] text-white'
                        : 'bg-slate-50/70 border-slate-200 hover:border-emerald-400 hover:bg-white text-slate-800'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-white/15 text-emerald-300' : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-xs font-extrabold leading-snug line-clamp-1">
                      {meta.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* CONTEXTUAL SUB-REPORT STRIP FOR İDARİ & TEKNİK AND PAYDAŞ İLİŞKİLER */}
        {subReportOptions.length > 0 && (
          <section className="no-print bg-white border border-emerald-200/80 rounded-2xl p-3 sm:px-4 sm:py-3 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-900 shrink-0">
              <Layers className="w-4 h-4 text-emerald-700" />
              <span>{REPORT_SCOPE_META[scope].shortLabel} · Alt Raporlar:</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {subReportOptions.map((opt) => {
                const active = subReport === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectSubReport(opt.id)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#01352c] border-[#01352c] text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-emerald-400 hover:bg-emerald-50/60 hover:text-emerald-950'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* GLOBAL FILTER BAR */}
        <section className="no-print bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600 pr-1">
              <Filter className="w-3.5 h-3.5 text-emerald-700" />
              <span>Filtreler</span>
            </div>

            {/* Scope Selector with Optgroups */}
            <select
              aria-label="Rapor Alanı"
              value={scope}
              onChange={(e) => applyScope(e.target.value as ReportScope)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-white text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 cursor-pointer max-w-[240px]"
            >
              <optgroup label="Saha & Harita Alanları (9)">
                {SAHA_SCOPES.map((key) => (
                  <option key={key} value={key}>
                    {REPORT_SCOPE_META[key].shortLabel}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Genel Merkez & İştirakler (8)">
                {GENEL_MERKEZ_SCOPES.map((key) => (
                  <option key={key} value={key}>
                    {REPORT_SCOPE_META[key].shortLabel}
                  </option>
                ))}
              </optgroup>
            </select>

            {/* Period Selector */}
            <select
              aria-label="Dönem Seçimi"
              value={period}
              onChange={(e) => setPeriod(e.target.value as YedamPeriodKey)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-white text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 cursor-pointer"
            >
              {YEDAM_PERIOD_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  Dönem: {opt.label}
                </option>
              ))}
            </select>

            {/* Contextual Geographic Selectors: UYEF Continent / Gönüllü İl+İlçe / Saha Region */}
            {scope === 'uyef' ? (
              <select
                aria-label="Kıta Filtresi"
                value={continentFilter}
                onChange={(e) => setContinentFilter(e.target.value as UyefContinent | 'all')}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-white text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 cursor-pointer"
              >
                <option value="all">Tüm Kıtalar ({UYEF_COUNTRIES.length} Ülke)</option>
                {UYEF_CONTINENT_ORDER.map((cont) => (
                  <option key={cont} value={cont}>
                    Kıta: {cont}
                  </option>
                ))}
              </select>
            ) : scope === 'gonullu_sube' ? (
              <>
                <select
                  aria-label="İl Filtresi"
                  value={provinceFilter}
                  onChange={(e) => handleProvinceFilterChange(e.target.value)}
                  className="px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50/50 hover:bg-white text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 cursor-pointer"
                >
                  <option value="all">İl: Tüm İller (81 İl + KKTC)</option>
                  {sortedProvinces.map((p) => (
                    <option key={p.id} value={p.id}>
                      İl: {p.name} ({p.plate === 0 ? 'KKTC' : String(p.plate).padStart(2, '0')})
                    </option>
                  ))}
                </select>

                <select
                  aria-label="İlçe Filtresi"
                  value={districtFilter}
                  disabled={provinceFilter === 'all'}
                  onChange={(e) => handleDistrictFilterChange(e.target.value)}
                  className="px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50/50 hover:bg-white text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <option value="all">
                    {provinceFilter === 'all'
                      ? 'İlçe: Önce İl Seçin'
                      : `Tüm İlçeler (${availableDistricts.length} İlçe)`}
                  </option>
                  {availableDistricts.map((dist) => (
                    <option key={dist} value={dist}>
                      İlçe: {dist}
                    </option>
                  ))}
                </select>
              </>
            ) : provinceFilterable ? (
              <select
                aria-label="Bölge Filtresi"
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-white text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 cursor-pointer"
              >
                <option value="all">Tüm Türkiye (81 İl + KKTC)</option>
                {TURKEY_REGIONS.map((reg) => (
                  <option key={reg} value={reg}>
                    Bölge: {reg}
                  </option>
                ))}
              </select>
            ) : null}

            {isFiltered && (
              <button
                type="button"
                onClick={() => {
                  setRegionFilter('all');
                  setContinentFilter('all');
                  if (scope === 'gonullu_sube') {
                    handleProvinceFilterChange('all');
                  } else {
                    setProvinceFilter('all');
                    setDistrictFilter('all');
                  }
                  setTableSearch('');
                }}
                className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-rose-700 hover:bg-rose-50 flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Sıfırla</span>
              </button>
            )}
          </div>

          {/* View Mode Segmented Tabs */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 overflow-x-auto max-w-full">
            {[
              { id: 'ozet', label: 'Özet & Grafikler', icon: BarChart3 },
              { id: 'karsilastirma', label: 'Karşılaştırma', icon: GitCompareArrows },
              { id: 'tablo', label: `Detay Tablo (${filteredAndSortedRows.length})`, icon: Table2 },
              { id: 'kayitli', label: `Kayıtlı (${savedReports.length})`, icon: Bookmark },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as RaporTab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#01352c] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* EXECUTIVE KPI STRIP (4 cards) */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className={`rounded-2xl border p-4 flex flex-col justify-between ${
                kpi.tone === 'emerald'
                  ? 'bg-[#01352c] border-[#01352c] text-white'
                  : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              <div
                className={`text-[11px] font-bold uppercase tracking-wider ${
                  kpi.tone === 'emerald' ? 'text-emerald-200' : 'text-slate-500'
                }`}
              >
                {kpi.label}
              </div>
              <div className="text-2xl sm:text-3xl font-black tracking-tight tabular-nums mt-2">
                {kpi.value}
              </div>
              <div
                className={`text-xs font-medium mt-1.5 ${
                  kpi.tone === 'emerald' ? 'text-emerald-100/80' : 'text-slate-500'
                }`}
              >
                {kpi.sub}
              </div>
            </div>
          ))}
        </section>

        {/* TAB 1: ÖZET & GRAFİKLER */}
        {activeTab === 'ozet' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Left Chart: Group Distribution */}
              <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">{groupChartTitle}</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {periodOption.label} dönemi dağılımı
                    </p>
                  </div>
                  <span className="text-[11px] font-bold text-slate-400 tabular-nums">
                    {groupBars.length} grup
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {groupBars.map((bar) => {
                    const widthPct = Math.max(4, Math.round((bar.value / maxGroupBar) * 100));
                    return (
                      <div key={bar.label}>
                        <div className="flex items-baseline justify-between gap-2 text-xs mb-1">
                          <span className="font-bold text-slate-800 truncate">{bar.label}</span>
                          <div className="flex items-center gap-2 shrink-0 tabular-nums">
                            <span className="text-[11px] text-slate-400">{bar.sub}</span>
                            <span className="font-extrabold text-slate-950">
                              {bar.value.toLocaleString('tr-TR')}
                            </span>
                          </div>
                        </div>
                        <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Right Chart: Top Ranking */}
              <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">{topChartTitle}</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      İl veya ülke satırlarına tıklayarak detayına geçebilirsiniz
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('tablo')}
                    className="text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Tümünü Gör
                  </button>
                </div>

                <div className="mt-3 divide-y divide-slate-100">
                  {topRanking.rows.map((row, idx) => {
                    const val = Number(row[topMetricKey] || 0);
                    const pct = Math.max(6, Math.round((val / topRanking.max) * 100));
                    const clickable = row.rowType === 'province' || row.rowType === 'uyef';

                    return (
                      <div
                        key={row.id}
                        onClick={() => {
                          if (row.rowType === 'province' && row.provinceRef) {
                            onSelectProvince(row.provinceRef);
                          } else if (row.rowType === 'uyef' && row.uyefCountryId) {
                            onSelectUyefCountry(row.uyefCountryId);
                          }
                        }}
                        className={`py-2 flex items-center gap-3 ${
                          clickable
                            ? 'hover:bg-emerald-50/60 -mx-2 px-2 rounded-lg cursor-pointer transition-colors'
                            : ''
                        }`}
                      >
                        <span className="w-5 text-[11px] font-black text-slate-400 tabular-nums shrink-0">
                          {idx + 1}.
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 text-xs mb-1">
                            <span className="font-bold text-slate-800 truncate">
                              {String(row[topLabelKey] || '')}
                            </span>
                            <span className="font-extrabold text-slate-900 tabular-nums shrink-0">
                              {val.toLocaleString('tr-TR')}
                            </span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#01352c] transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>

            {/* Secondary Executive Breakdown Cards (Tailored per domain) */}
            {secondaryHighlights.length > 0 && (
              <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">
                      {secondarySectionTitle}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {REPORT_SCOPE_META[scope].shortLabel} · {periodOption.label}
                    </p>
                  </div>
                </div>

                <div
                  className={`mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 ${
                    secondaryHighlights.length === 5
                      ? 'lg:grid-cols-5'
                      : secondaryHighlights.length === 2
                      ? 'lg:grid-cols-2'
                      : secondaryHighlights.length === 3
                      ? 'lg:grid-cols-3'
                      : 'lg:grid-cols-4'
                  }`}
                >
                  {secondaryHighlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-200 p-3.5 bg-slate-50/40 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            data-no-randomize={scope === 'uyef' ? 'true' : undefined}
                            className="text-xs font-extrabold text-slate-800 line-clamp-1"
                          >
                            {item.label}
                          </span>
                        </div>
                        <div
                          data-no-randomize={scope === 'uyef' ? 'true' : undefined}
                          className="text-xl font-black text-slate-950 tabular-nums mt-1.5"
                        >
                          {item.value}
                        </div>
                      </div>
                      <div>
                        {item.pct !== undefined && (
                          <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden mt-2.5">
                            <div
                              className={`h-full rounded-full ${item.barBg || 'bg-emerald-600'}`}
                              style={{ width: `${Math.max(6, Math.min(100, item.pct))}%` }}
                            />
                          </div>
                        )}
                        <div className="mt-2 text-[11px] text-slate-500 leading-snug">
                          {item.detail}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* TAB 2: KARŞILAŞTIRMA MODU */}
        {activeTab === 'karsilastirma' && (
          <RaporKarsilastirmaPanel
            provinces={provinces}
            period={period}
            randomSeed={randomSeed}
            defaultAxis={scope === 'uyef' ? 'uyef_country' : 'province'}
          />
        )}

        {/* TAB 3: DETAY VERİ TABLOSU */}
        {activeTab === 'tablo' && (
          <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            {/* Table Controls Toolbar */}
            <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 bg-slate-50/60">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={tableSearch}
                  onChange={(e) => setTableSearch(e.target.value)}
                  placeholder="Tablo içinde ara..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Column Visibility Dropdown */}
                <div ref={colMenuRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setIsColumnMenuOpen((prev) => !prev)}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <Columns3 className="w-3.5 h-3.5 text-slate-500" />
                    <span>
                      Sütunlar ({activeColumns.length}/{effectiveAllColumns.length})
                    </span>
                  </button>

                  {isColumnMenuOpen && (
                    <div className="absolute right-0 mt-1.5 w-60 bg-white rounded-xl border border-slate-200 shadow-xl p-2 z-30">
                      <div className="px-2 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                        <span>Görünür Sütunlar</span>
                        <button
                          type="button"
                          onClick={() =>
                            setVisibleColumns(effectiveAllColumns.map((c) => c.key))
                          }
                          className="text-emerald-700 hover:underline cursor-pointer"
                        >
                          Tümü
                        </button>
                      </div>
                      <div className="max-h-64 overflow-y-auto space-y-0.5">
                        {effectiveAllColumns.map((col) => {
                          const checked = visibleColumns.includes(col.key);
                          return (
                            <button
                              key={col.key}
                              type="button"
                              onClick={() => toggleColumnVisibility(col.key)}
                              className="w-full px-2 py-1.5 rounded-lg hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-2 text-left cursor-pointer"
                            >
                              <span
                                className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                                  checked
                                    ? 'bg-emerald-600 border-emerald-600 text-white'
                                    : 'border-slate-300 bg-white'
                                }`}
                              >
                                {checked && <Check className="w-3 h-3 stroke-[3]" />}
                              </span>
                              <span className="truncate">{col.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleExportCurrentCsv}
                  className="px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-xs font-bold text-emerald-900 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>CSV</span>
                </button>

                <button
                  type="button"
                  onClick={handleOpenCurrentPreview}
                  className="px-3 py-1.5 rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 text-xs font-bold text-sky-900 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Önizle</span>
                </button>

                <button
                  type="button"
                  onClick={handleExportCurrentPdf}
                  disabled={isExportingPdf}
                  className="px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-bold text-rose-900 flex items-center gap-1.5 cursor-pointer whitespace-nowrap disabled:opacity-60"
                >
                  {isExportingPdf ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <FileDown className="w-3.5 h-3.5" />
                  )}
                  <span>A4 PDF</span>
                </button>
              </div>
            </div>

            {/* Responsive Table */}
            {filteredAndSortedRows.length === 0 ? (
              <div className="p-10 text-center">
                <p className="text-sm font-bold text-slate-700">
                  Seçilen filtrelerle eşleşen kayıt bulunamadı.
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Arama ifadesini veya bölge/kıta filtresini sıfırlayarak tüm kayıtları görebilirsiniz.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setRegionFilter('all');
                    setContinentFilter('all');
                    setTableSearch('');
                  }}
                  className="mt-3 px-4 py-1.5 rounded-lg bg-[#01352c] text-white text-xs font-bold cursor-pointer"
                >
                  Filtreleri Sıfırla
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/80">
                      {activeColumns.map((col) => {
                        const isSorted = sortKey === col.key;
                        return (
                          <th
                            key={col.key}
                            className={`px-3.5 py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-600 whitespace-nowrap ${
                              col.align === 'right' ? 'text-right' : 'text-left'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => handleSort(col.key)}
                              className={`inline-flex items-center gap-1 hover:text-emerald-800 cursor-pointer ${
                                col.align === 'right' ? 'flex-row-reverse' : ''
                              }`}
                            >
                              <span>{col.label}</span>
                              {isSorted ? (
                                sortDir === 'asc' ? (
                                  <ArrowUp className="w-3 h-3 text-emerald-700" />
                                ) : (
                                  <ArrowDown className="w-3 h-3 text-emerald-700" />
                                )
                              ) : (
                                <ArrowUpDown className="w-3 h-3 text-slate-300" />
                              )}
                            </button>
                          </th>
                        );
                      })}
                      <th className="px-3 py-2.5 text-right text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                        İşlem
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {filteredAndSortedRows.map((row) => {
                      const canNavigate = row.rowType === 'province' || row.rowType === 'uyef';
                      return (
                        <tr
                          key={row.id}
                          className="hover:bg-emerald-50/40 transition-colors"
                        >
                          {activeColumns.map((col) => (
                            <td
                              key={col.key}
                              data-no-randomize={col.isStaticId ? 'true' : undefined}
                              className={`px-3.5 py-2.5 whitespace-nowrap ${
                                col.align === 'right'
                                  ? 'text-right tabular-nums font-bold text-slate-900'
                                  : col.key === 'name' || col.key === 'kurum'
                                  ? 'font-extrabold text-slate-900'
                                  : 'text-slate-600 font-medium'
                              }`}
                            >
                              {formatCellValue(col, row)}
                            </td>
                          ))}
                          <td className="px-3 py-2.5 text-right whitespace-nowrap">
                            {canNavigate ? (
                              <button
                                type="button"
                                onClick={() => {
                                  if (row.rowType === 'province' && row.provinceRef) {
                                    onSelectProvince(row.provinceRef);
                                  } else if (row.rowType === 'uyef' && row.uyefCountryId) {
                                    onSelectUyefCountry(row.uyefCountryId);
                                  }
                                }}
                                className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 hover:text-emerald-900 hover:underline cursor-pointer"
                              >
                                <span>{row.rowType === 'uyef' ? 'Haritada Aç' : 'İl Detayı'}</span>
                                <ExternalLink className="w-3 h-3" />
                              </button>
                            ) : (
                              <span className="text-[11px] text-slate-400">—</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* TAB 4: KAYITLI RAPORLARIM */}
        {activeTab === 'kayitli' && (
          <section className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                  Kayıtlı Özel Raporlarım ({savedReports.length})
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Sık kullandığınız rapor kombinasyonlarını açın, Excel (CSV) veya A4 PDF olarak indirin
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCustomModalOpen(true)}
                className="px-3.5 py-2 rounded-xl bg-[#01352c] hover:bg-[#024a3e] text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer whitespace-nowrap self-start sm:self-auto"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Yeni Özel Rapor</span>
              </button>
            </div>

            {savedReports.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
                <p className="text-sm font-bold text-slate-800">Henüz kayıtlı özel raporunuz yok.</p>
                <p className="text-xs text-slate-500 mt-1">
                  17 alandan herhangi biri için kendi filtre ve sütun setinizle özel rapor oluşturabilirsiniz.
                </p>
                <button
                  type="button"
                  onClick={() => setIsCustomModalOpen(true)}
                  className="mt-4 px-4 py-2 rounded-xl bg-[#01352c] text-white text-xs font-extrabold cursor-pointer"
                >
                  İlk Özel Raporu Oluştur
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {savedReports.map((rep) => {
                  const pLabel =
                    YEDAM_PERIOD_OPTIONS.find((p) => p.id === rep.period)?.label || rep.period;
                  const geoLabel =
                    rep.scope === 'uyef'
                      ? rep.continentFilter === 'all'
                        ? 'Tüm Kıtalar'
                        : rep.continentFilter
                      : isProvinceFilterableScope(rep.scope)
                      ? rep.regionFilter === 'all'
                        ? 'Tüm Türkiye'
                        : rep.regionFilter
                      : 'Genel Merkez';

                  return (
                    <div
                      key={rep.id}
                      className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-extrabold text-slate-900 leading-snug">
                            {rep.title}
                          </h4>
                          <span
                            data-no-randomize="true"
                            className="text-[11px] font-semibold text-slate-400 tabular-nums shrink-0"
                          >
                            {rep.createdAt}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">{rep.description}</p>
                        <div className="mt-2.5 text-[11px] font-bold text-emerald-800">
                          {REPORT_SCOPE_META[rep.scope].shortLabel} · {pLabel} · {geoLabel} ·{' '}
                          {rep.selectedColumns.length} sütun
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleLoadSavedReport(rep)}
                            className="px-3 py-1.5 rounded-lg bg-[#01352c] hover:bg-[#024a3e] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                          >
                            Raporu Aç
                          </button>
                          <button
                            type="button"
                            onClick={() => handleExportSavedCsv(rep)}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-900 text-xs font-bold flex items-center gap-1 cursor-pointer whitespace-nowrap"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>CSV</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handlePreviewSavedPdf(rep)}
                            className="px-3 py-1.5 rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 text-sky-900 text-xs font-bold flex items-center gap-1 cursor-pointer whitespace-nowrap"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Önizle</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleExportSavedPdf(rep)}
                            disabled={isExportingPdf}
                            className="px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-900 text-xs font-bold flex items-center gap-1 cursor-pointer whitespace-nowrap disabled:opacity-60"
                          >
                            <FileDown className="w-3.5 h-3.5" />
                            <span>A4 PDF</span>
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDeleteSavedReport(rep.id)}
                          title="Raporu Sil"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </div>

      {/* Custom Report Builder Modal */}
      <OzelRaporModal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
        initialScope={scope}
        initialPeriod={period}
        initialRegion={regionFilter}
        initialContinent={continentFilter}
        onSaveReport={handleSaveCustomReport}
      />

      {/* A4 PDF Live Preview Modal */}
      <PdfPreviewModal
        isOpen={Boolean(previewPayload)}
        onClose={() => {
          setPreviewPayload(null);
          setPreviewSavedReport(null);
        }}
        payload={previewPayload}
        includeCharts={includeChartsInPdf}
        onToggleCharts={() => setIncludeChartsInPdf((prev) => !prev)}
        onDownloadCsv={() => {
          if (previewSavedReport) {
            handleExportSavedCsv(previewSavedReport);
          } else {
            handleExportCurrentCsv();
          }
        }}
        onDownloaded={(fileName) => {
          showNotice(`"${fileName}" A4 PDF olarak indirildi.`);
        }}
      />
    </main>
  );
};
