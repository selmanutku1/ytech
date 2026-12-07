import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BarChart3,
  Building2,
  Coins,
  HandCoins,
  HeartHandshake,
  Layers,
  MapPin,
  MessageSquareText,
  Search,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  formatCurrencyTL,
  formatMillionsTL,
  getBagisNationalTotals,
  getBagisStatsForProvince,
  getDonationCampaigns,
  getDonationChannels,
  getMonthlyDonationSeries,
  getMonthlySmsSeries,
  getSmsKeywordCampaigns,
  getSmsOperatorStats,
  getSponsorshipPortfolio,
} from '../../../data/bagisSponsorlukData';
import { TURKEY_PROVINCES } from '../../../data/mockData';
import { useDataRandomizer } from '../../../context/RandomizerContext';

interface BagisSponsorlukViewProps {
  subitemId: string;
  onSelectSubitem?: (id: string) => void;
  onNavigateToMap?: () => void;
}

type ChartSeriesFilter = 'tumu' | 'bireysel' | 'kurumsal' | 'sponsorluk';

export const BagisSponsorlukView: React.FC<BagisSponsorlukViewProps> = ({
  subitemId,
  onSelectSubitem,
  onNavigateToMap,
}) => {
  const { randomVersion } = useDataRandomizer();
  void randomVersion;

  const [seriesFilter, setSeriesFilter] = useState<ChartSeriesFilter>('tumu');
  const [showPrevYear, setShowPrevYear] = useState<boolean>(true);
  const [smsChartMetric, setSmsChartMetric] = useState<'sms' | 'tl'>('sms');
  const [sponsorSearch, setSponsorSearch] = useState('');
  const [sponsorSector, setSponsorSector] = useState('all');
  const [provinceSearch, setProvinceSearch] = useState('');
  const [provinceRegion, setProvinceRegion] = useState('all');

  const totals = useMemo(() => getBagisNationalTotals(), [randomVersion]);
  const monthlySeries = useMemo(() => getMonthlyDonationSeries(), [randomVersion]);
  const channels = useMemo(() => getDonationChannels(), [randomVersion]);
  const sponsorships = useMemo(() => getSponsorshipPortfolio(), [randomVersion]);
  const campaigns = useMemo(() => getDonationCampaigns(), [randomVersion]);
  const smsKeywords = useMemo(() => getSmsKeywordCampaigns(), [randomVersion]);
  const smsOperators = useMemo(() => getSmsOperatorStats(), [randomVersion]);
  const monthlySmsSeries = useMemo(() => getMonthlySmsSeries(), [randomVersion]);

  const provinceStatsList = useMemo(() => {
    return TURKEY_PROVINCES.map((p) => getBagisStatsForProvince(p)).sort(
      (a, b) => b.toplamBagisM - a.toplamBagisM
    );
  }, [randomVersion]);

  const topSmsProvinces = useMemo(() => {
    return [...provinceStatsList].sort((a, b) => b.smsAdedi - a.smsAdedi).slice(0, 8);
  }, [provinceStatsList]);

  const activeSub =
    subitemId === 'sms_bagis' ||
    subitemId === 'bagis_kanallari' ||
    subitemId === 'sponsorluk_portfoyu' ||
    subitemId === 'il_bazli_bagis'
      ? subitemId
      : 'bagis_grafigi';

  const sectors = useMemo(
    () => Array.from(new Set(sponsorships.map((s) => s.sektor))).sort((a, b) => a.localeCompare(b, 'tr')),
    [sponsorships]
  );

  const regions = useMemo(
    () => Array.from(new Set(provinceStatsList.map((p) => p.region))).sort((a, b) => a.localeCompare(b, 'tr')),
    [provinceStatsList]
  );

  const filteredSponsors = useMemo(() => {
    const q = sponsorSearch.trim().toLocaleLowerCase('tr');
    return sponsorships.filter((s) => {
      if (sponsorSector !== 'all' && s.sektor !== sponsorSector) return false;
      if (!q) return true;
      return (
        s.kurumAdi.toLocaleLowerCase('tr').includes(q) ||
        s.destekAlani.toLocaleLowerCase('tr').includes(q) ||
        s.kod.toLocaleLowerCase('tr').includes(q) ||
        s.sektor.toLocaleLowerCase('tr').includes(q)
      );
    });
  }, [sponsorships, sponsorSearch, sponsorSector]);

  const filteredProvinces = useMemo(() => {
    const q = provinceSearch.trim().toLocaleLowerCase('tr');
    return provinceStatsList.filter((p) => {
      if (provinceRegion !== 'all' && p.region !== provinceRegion) return false;
      if (!q) return true;
      return (
        p.provinceName.toLocaleLowerCase('tr').includes(q) ||
        p.region.toLocaleLowerCase('tr').includes(q) ||
        String(p.plate).includes(q)
      );
    });
  }, [provinceStatsList, provinceSearch, provinceRegion]);

  // Max value for monthly chart Y-axis
  const chartMaxVal = useMemo(() => {
    const maxActual = Math.max(
      ...monthlySeries.map((m) => {
        if (seriesFilter === 'bireysel') return m.bireyselM;
        if (seriesFilter === 'kurumsal') return m.kurumsalM;
        if (seriesFilter === 'sponsorluk') return m.sponsorlukM;
        return Math.max(m.toplamM, showPrevYear ? m.oncekiYilM : 0);
      }),
      10
    );
    return Math.ceil(maxActual / 10) * 10;
  }, [monthlySeries, seriesFilter, showPrevYear]);

  const tabs = [
    { id: 'bagis_grafigi', label: 'Bağış Grafiği & Analiz', icon: BarChart3 },
    { id: 'sms_bagis', label: 'SMS Bağışları (2423)', icon: MessageSquareText },
    { id: 'bagis_kanallari', label: 'Kanallar & Kampanyalar', icon: Target },
    { id: 'sponsorluk_portfoyu', label: 'Sponsorluk Portföyü', icon: Award },
    { id: 'il_bazli_bagis', label: '81 İl Bağış Dağılımı', icon: MapPin },
  ];

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-[1440px] mx-auto w-full">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#00473e] text-amber-300 flex items-center justify-center shrink-0 shadow-sm">
            <HandCoins className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-emerald-700">
              Genel Merkez · Kaynak Geliştirme ve Bağış Yönetimi
            </p>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">
              Bağış ve Sponsorluk
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Aylık bağış grafiği, bireysel ve kurumsal gelir kanalları, stratejik sponsorluk portföyü ve 81 il bağış performansı
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onNavigateToMap && (
            <button
              type="button"
              onClick={onNavigateToMap}
              className="px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-600" />
              <span>Haritada Bağış İstatistikleri</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Sub-view Switcher */}
      <div className="flex items-center gap-1.5 p-1 bg-white border border-slate-200/80 rounded-xl w-fit max-w-full overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSub === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectSubitem?.(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#00473e] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Top 5 Executive KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        <div className="bg-[#00473e] text-white rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-emerald-200 text-xs font-semibold">
            <span>Toplam Bağış & Sponsorluk</span>
            <Coins className="w-4 h-4 text-amber-300" />
          </div>
          <div className="mt-3">
            <p className="text-2xl font-extrabold tabular-nums tracking-tight">
              {formatMillionsTL(totals.toplamBagisM)}
            </p>
            <p className="text-xs text-emerald-200/90 mt-1.5 tabular-nums">
              +%{totals.yillikBuyume.toLocaleString('tr-TR')} · Hedef %{totals.hedefOrani.toLocaleString('tr-TR')}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelectSubitem?.('sms_bagis')}
          className={`text-left rounded-2xl border p-5 flex flex-col justify-between transition-all cursor-pointer ${
            activeSub === 'sms_bagis'
              ? 'bg-teal-50/80 border-teal-400 ring-2 ring-teal-500/20'
              : 'bg-white border-teal-200/80 hover:border-teal-400 hover:bg-teal-50/30'
          }`}
        >
          <div className="flex items-center justify-between text-teal-800 text-xs font-semibold">
            <span>SMS Bağışları (2423)</span>
            <MessageSquareText className="w-4 h-4 text-teal-600" />
          </div>
          <div className="mt-3">
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums tracking-tight">
              {totals.toplamSmsAdedi.toLocaleString('tr-TR')} <span className="text-sm font-bold text-teal-700">SMS</span>
            </p>
            <p className="text-xs font-bold text-teal-700 mt-1.5 tabular-nums">
              {formatCurrencyTL(totals.toplamSmsTutarTL)} · Ort. ₺{totals.ortalamaSmsTL}
            </p>
          </div>
        </button>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Bireysel & Düzenli Bağışlar</span>
            <Users className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-3">
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums tracking-tight">
              {formatMillionsTL(totals.bireyselToplamM)}
            </p>
            <p className="text-xs text-slate-500 mt-1.5 tabular-nums">
              {totals.toplamBagisci.toLocaleString('tr-TR')} bağışçı · {totals.duzenliBagisci.toLocaleString('tr-TR')} düzenli
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Kurumsal Sponsorluk Hacmi</span>
            <Award className="w-4 h-4 text-amber-600" />
          </div>
          <div className="mt-3">
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums tracking-tight">
              {formatMillionsTL(totals.sponsorlukToplamM)}
            </p>
            <p className="text-xs text-slate-500 mt-1.5 tabular-nums">
              {totals.aktifSponsorSayisi} aktif stratejik · {totals.toplamSponsorKurum} sözleşme
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Kurumsal Bağış & Şartlı Fon</span>
            <HeartHandshake className="w-4 h-4 text-sky-600" />
          </div>
          <div className="mt-3">
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums tracking-tight">
              {formatMillionsTL(totals.kurumsalToplamM)}
            </p>
            <p className="text-xs text-slate-500 mt-1.5 tabular-nums">
              81 İl + KKTC · {totals.aktifKampanyaSayisi} aktif kampanya
            </p>
          </div>
        </div>
      </div>

      {/* VIEW 1: BAĞIŞ GRAFİĞİ & GENEL ANALİZ */}
      {activeSub === 'bagis_grafigi' && (
        <div className="space-y-6">
          {/* Interactive 12-Month Bağış & Sponsorluk Grafiği */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100">
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-600" />
                  <span>2026 Aylık Bağış ve Sponsorluk Grafiği (Milyon ₺)</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Bireysel bağış, kurumsal bağış ve sponsorluk gelirlerinin 12 aylık seyri ve 2025 karşılaştırması
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(
                    [
                      { id: 'tumu', label: 'Tümü (Yığın)' },
                      { id: 'bireysel', label: 'Bireysel' },
                      { id: 'kurumsal', label: 'Kurumsal' },
                      { id: 'sponsorluk', label: 'Sponsorluk' },
                    ] as { id: ChartSeriesFilter; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSeriesFilter(opt.id)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        seriesFilter === opt.id
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {seriesFilter === 'tumu' && (
                  <button
                    type="button"
                    onClick={() => setShowPrevYear((prev) => !prev)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                      showPrevYear
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    2025 Karşılaştırma: {showPrevYear ? 'Açık' : 'Kapalı'}
                  </button>
                )}
              </div>
            </div>

            {/* Chart Legend */}
            <div className="flex flex-wrap items-center gap-5 pt-4 pb-2 text-xs font-medium text-slate-600">
              {(seriesFilter === 'tumu' || seriesFilter === 'bireysel') && (
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-xs bg-emerald-600 inline-block" />
                  Bireysel Bağış ({formatMillionsTL(totals.bireyselToplamM)})
                </span>
              )}
              {(seriesFilter === 'tumu' || seriesFilter === 'kurumsal') && (
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-xs bg-sky-600 inline-block" />
                  Kurumsal Bağış ({formatMillionsTL(totals.kurumsalToplamM)})
                </span>
              )}
              {(seriesFilter === 'tumu' || seriesFilter === 'sponsorluk') && (
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-xs bg-amber-500 inline-block" />
                  Sponsorluk ({formatMillionsTL(totals.sponsorlukToplamM)})
                </span>
              )}
              {seriesFilter === 'tumu' && showPrevYear && (
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-xs bg-slate-300 inline-block" />
                  2025 Toplam ({formatMillionsTL(totals.oncekiYilToplamM)})
                </span>
              )}
            </div>

            {/* Vertical Bar Chart Canvas */}
            <div className="mt-4 pt-2 overflow-x-auto">
              <div className="min-w-[680px]">
                <div className="relative h-64 flex items-end gap-2 sm:gap-3 border-b border-slate-200 pb-1 px-2">
                  {/* Horizontal Gridlines */}
                  {[0.25, 0.5, 0.75, 1].map((ratio) => (
                    <div
                      key={ratio}
                      style={{ bottom: `${ratio * 100}%` }}
                      className="absolute left-0 right-0 border-t border-dashed border-slate-100 pointer-events-none flex items-center"
                    >
                      <span className="text-[10px] font-mono tabular-nums text-slate-400 -translate-y-2.5 bg-white pr-1.5">
                        ₺{Math.round(chartMaxVal * ratio)}M
                      </span>
                    </div>
                  ))}

                  {monthlySeries.map((pt) => {
                    const value =
                      seriesFilter === 'bireysel'
                        ? pt.bireyselM
                        : seriesFilter === 'kurumsal'
                        ? pt.kurumsalM
                        : seriesFilter === 'sponsorluk'
                        ? pt.sponsorlukM
                        : pt.toplamM;

                    const barHeightPct = Math.max(4, (value / chartMaxVal) * 100);
                    const prevHeightPct = Math.max(4, (pt.oncekiYilM / chartMaxVal) * 100);
                    const growthPct = Math.round(((pt.toplamM - pt.oncekiYilM) / Math.max(1, pt.oncekiYilM)) * 100);

                    const bShare = (pt.bireyselM / Math.max(0.1, pt.toplamM)) * 100;
                    const kShare = (pt.kurumsalM / Math.max(0.1, pt.toplamM)) * 100;
                    const sShare = Math.max(0, 100 - bShare - kShare);

                    return (
                      <div
                        key={pt.month}
                        className="flex-1 flex flex-col items-center justify-end h-full group relative z-10"
                      >
                        {/* Hover Tooltip */}
                        <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -top-2 -translate-y-full z-30 bg-slate-900 text-white rounded-xl px-3 py-2 text-[11px] shadow-xl whitespace-nowrap">
                          <div className="font-bold text-amber-300 mb-1">
                            {pt.month} 2026 · {formatMillionsTL(pt.toplamM)}
                          </div>
                          <div className="space-y-0.5 tabular-nums text-slate-200">
                            <div>Bireysel: {formatMillionsTL(pt.bireyselM)}</div>
                            <div>Kurumsal: {formatMillionsTL(pt.kurumsalM)}</div>
                            <div>Sponsorluk: {formatMillionsTL(pt.sponsorlukM)}</div>
                            <div className="text-emerald-300 pt-0.5 border-t border-slate-700">
                              2025: {formatMillionsTL(pt.oncekiYilM)} (+%{growthPct})
                            </div>
                          </div>
                        </div>

                        {/* Value Label */}
                        <span className="text-[10px] font-bold text-slate-700 tabular-nums mb-1">
                          {value.toFixed(1)}
                        </span>

                        {/* Bars Container */}
                        <div className="w-full flex items-end justify-center gap-1 h-[84%]">
                          {seriesFilter === 'tumu' && showPrevYear && (
                            <div
                              style={{ height: `${prevHeightPct}%` }}
                              className="w-2.5 sm:w-3 rounded-t-md bg-slate-200 group-hover:bg-slate-300 transition-colors"
                              title={`2025 ${pt.month}: ₺${pt.oncekiYilM}M`}
                            />
                          )}

                          {seriesFilter === 'tumu' ? (
                            <div
                              style={{ height: `${barHeightPct}%` }}
                              className="w-6 sm:w-8 rounded-t-md overflow-hidden flex flex-col justify-end shadow-2xs group-hover:brightness-105 transition-all"
                            >
                              <div style={{ height: `${sShare}%` }} className="bg-amber-500 w-full" />
                              <div style={{ height: `${kShare}%` }} className="bg-sky-600 w-full" />
                              <div style={{ height: `${bShare}%` }} className="bg-emerald-600 w-full" />
                            </div>
                          ) : (
                            <div
                              style={{ height: `${barHeightPct}%` }}
                              className={`w-7 sm:w-9 rounded-t-md transition-all group-hover:brightness-105 ${
                                seriesFilter === 'bireysel'
                                  ? 'bg-emerald-600'
                                  : seriesFilter === 'kurumsal'
                                  ? 'bg-sky-600'
                                  : 'bg-amber-500'
                              }`}
                            />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Month X-axis labels */}
                <div className="flex items-center gap-2 sm:gap-3 px-2 pt-2">
                  {monthlySeries.map((pt) => (
                    <div key={pt.month} className="flex-1 text-center">
                      <span className="text-[11px] font-bold text-slate-600">{pt.shortMonth}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Split: Channel Breakdown & Top 10 Provinces */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Channel Breakdown (6 cols) */}
            <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-5">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">Bağış Kanalları Dağılımı</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Gelir payı ve yıllık büyüme performansı</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectSubitem?.('bagis_kanallari')}
                  className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
                >
                  Tüm Kanallar
                </button>
              </div>

              <div className="mt-4 space-y-3.5">
                {channels.map((ch) => (
                  <div key={ch.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs gap-2">
                      <span className="font-semibold text-slate-800 truncate">{ch.name}</span>
                      <span className="font-bold text-slate-900 tabular-nums shrink-0">
                        {formatMillionsTL(ch.tutarM)}{' '}
                        <span className="text-slate-400 font-medium">(%{ch.payOrani})</span>
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(100, ch.payOrani * 3.1)}%`, backgroundColor: ch.color }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 tabular-nums">
                      <span>{ch.bagisciSayisi.toLocaleString('tr-TR')} bağışçı · Ort. ₺{ch.ortalamaBagisTL.toLocaleString('tr-TR')}</span>
                      <span className="text-emerald-700 font-semibold">+%{ch.yillikArtis} yıllık</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top 10 Provinces by Donation (6 cols) */}
            <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-5">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">En Yüksek Bağış Toplayan İlk 10 İl</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Bireysel, kurumsal ve sponsorluk toplamları</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectSubitem?.('il_bazli_bagis')}
                  className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
                >
                  81 İl Listesi
                </button>
              </div>

              <div className="mt-3 divide-y divide-slate-100">
                {provinceStatsList.slice(0, 10).map((prov, idx) => {
                  const maxM = provinceStatsList[0]?.toplamBagisM || 1;
                  const pct = Math.max(6, (prov.toplamBagisM / maxM) * 100);
                  return (
                    <div key={prov.provinceId} className="py-2.5 flex items-center gap-3">
                      <span className="w-6 text-xs font-bold text-slate-400 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="font-bold text-slate-800 truncate">
                            {prov.provinceName}
                            <span className="text-slate-400 font-normal ml-1.5">· {prov.region}</span>
                          </span>
                          <span className="font-extrabold text-slate-900 tabular-nums shrink-0">
                            {formatMillionsTL(prov.toplamBagisM)}
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-emerald-600"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                      <span className="text-[11px] font-semibold text-emerald-700 tabular-nums w-14 text-right shrink-0">
                        +%{prov.yillikArtis}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 1B: SMS BAĞIŞ İSTATİSTİKLERİ (2423) */}
      {activeSub === 'sms_bagis' && (() => {
        const maxSmsVal = Math.max(
          ...monthlySmsSeries.map((m) => (smsChartMetric === 'sms' ? m.gonderilenSms : m.toplamTutarTL)),
          1
        );
        const totalKwSms = smsKeywords.reduce((s, k) => s + k.gonderilenSms, 0);
        const totalKwTL = smsKeywords.reduce((s, k) => s + k.toplamTutarTL, 0);
        const totalKwUnique = smsKeywords.reduce((s, k) => s + k.tekilNumara, 0);
        const totalKwSub = smsKeywords.reduce((s, k) => s + k.aboneSayisi, 0);

        return (
          <div className="space-y-6">
            {/* 4 SMS Detail KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
              <div className="bg-teal-900 text-white rounded-2xl p-5 shadow-xs">
                <div className="flex items-center justify-between text-teal-200 text-xs font-semibold">
                  <span>Gönderilen Toplam SMS (2423)</span>
                  <MessageSquareText className="w-4 h-4 text-teal-300" />
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold mt-2.5">
                  {totals.toplamSmsAdedi.toLocaleString('tr-TR')}
                </p>
                <p className="text-xs text-teal-200 mt-1">
                  2025&apos;e göre +%{totals.smsYillikArtis.toLocaleString('tr-TR')} artış
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
                <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
                  <span>SMS Toplam TL Karşılığı</span>
                  <Coins className="w-4 h-4 text-emerald-600" />
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#00473e] mt-2.5">
                  {formatCurrencyTL(totals.toplamSmsTutarTL)}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  SMS başına ortalama ₺{totals.ortalamaSmsTL} · {formatMillionsTL(totals.toplamSmsTutarM)}
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
                <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
                  <span>Başarılı Tahsilat Oranı</span>
                  <Smartphone className="w-4 h-4 text-sky-600" />
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2.5">
                  %{totals.smsBasariOrani.toLocaleString('tr-TR')}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Turkcell, Türk Telekom ve Vodafone fatura/bakiye tahsilatı
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
                <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
                  <span>Düzenli SMS Abonesi</span>
                  <Users className="w-4 h-4 text-amber-600" />
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2.5">
                  {totals.aktifSmsAbonesi.toLocaleString('tr-TR')}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Aylık düzenli 2423 bağış talimatı aktif numara
                </p>
              </div>
            </div>

            {/* Monthly SMS Count & TL Equivalent Chart */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                    <MessageSquareText className="w-5 h-5 text-teal-600" />
                    <span>2026 Aylık Gönderilen SMS ve TL Karşılığı Grafiği</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    2423 kısa koduna gelen aylık SMS adetleri ve elde edilen bağış gelirleri
                  </p>
                </div>

                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
                  <button
                    type="button"
                    onClick={() => setSmsChartMetric('sms')}
                    className={`px-3 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                      smsChartMetric === 'sms'
                        ? 'bg-white text-teal-800 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Gönderilen SMS Adedi
                  </button>
                  <button
                    type="button"
                    onClick={() => setSmsChartMetric('tl')}
                    className={`px-3 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                      smsChartMetric === 'tl'
                        ? 'bg-white text-emerald-800 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    TL Karşılığı (₺)
                  </button>
                </div>
              </div>

              <div className="mt-5 overflow-x-auto">
                <div className="min-w-[660px]">
                  <div className="relative h-60 flex items-end gap-2 sm:gap-3 border-b border-slate-200 pb-1 px-2">
                    {monthlySmsSeries.map((pt) => {
                      const val = smsChartMetric === 'sms' ? pt.gonderilenSms : pt.toplamTutarTL;
                      const barPct = Math.max(8, (val / maxSmsVal) * 84);
                      const prevSmsPct = Math.max(8, (pt.oncekiYilSms / maxSmsVal) * 84);
                      const growthPct = Math.round(
                        ((pt.gonderilenSms - pt.oncekiYilSms) / Math.max(1, pt.oncekiYilSms)) * 100
                      );

                      return (
                        <div
                          key={pt.month}
                          className="flex-1 flex flex-col items-center justify-end h-full group relative z-10"
                        >
                          {/* Hover Tooltip */}
                          <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -top-2 -translate-y-full z-30 bg-slate-900 text-white rounded-xl px-3 py-2 text-[11px] shadow-xl whitespace-nowrap">
                            <div className="font-bold text-teal-300 mb-1">{pt.month} 2026 · 2423 SMS</div>
                            <div className="space-y-0.5 tabular-nums text-slate-200">
                              <div>Gönderilen SMS: <strong>{pt.gonderilenSms.toLocaleString('tr-TR')}</strong></div>
                              <div>TL Karşılığı: <strong className="text-emerald-300">{formatCurrencyTL(pt.toplamTutarTL)}</strong></div>
                              <div>Düzenli Abone SMS: {pt.aboneSms.toLocaleString('tr-TR')}</div>
                              <div className="text-slate-400 pt-0.5 border-t border-slate-700">
                                2025 SMS: {pt.oncekiYilSms.toLocaleString('tr-TR')} (+%{growthPct})
                              </div>
                            </div>
                          </div>

                          <span className="text-[10px] font-bold text-slate-700 tabular-nums mb-1">
                            {smsChartMetric === 'sms'
                              ? `${(pt.gonderilenSms / 1000).toFixed(1)}B`
                              : `₺${(pt.toplamTutarTL / 1_000_000).toFixed(2)}M`}
                          </span>

                          <div className="w-full flex items-end justify-center gap-1 h-[84%]">
                            {smsChartMetric === 'sms' && (
                              <div
                                style={{ height: `${prevSmsPct}%` }}
                                className="w-2.5 rounded-t-md bg-slate-200 group-hover:bg-slate-300 transition-colors"
                              />
                            )}
                            <div
                              style={{ height: `${barPct}%` }}
                              className={`w-6 sm:w-8 rounded-t-md transition-all group-hover:brightness-105 ${
                                smsChartMetric === 'sms' ? 'bg-teal-600' : 'bg-[#00473e]'
                              }`}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 px-2 pt-2">
                    {monthlySmsSeries.map((pt) => (
                      <div key={pt.month} className="flex-1 text-center text-[11px] font-bold text-slate-600">
                        {pt.shortMonth}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Keyword Breakdown Table */}
            <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    2423 Anahtar Kelime Bazlı SMS İstatistikleri ve TL Karşılıkları
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Birim SMS bedeli, gönderim adedi, tahsilat başarısı ve toplam bağış tutarı
                  </p>
                </div>
                <span className="text-xs font-extrabold text-teal-800 bg-teal-50 border border-teal-200 px-3 py-1 rounded-lg tabular-nums w-fit">
                  Kısa Kod: 2423 · Toplam {formatCurrencyTL(totalKwTL)}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4 font-bold">Anahtar Kelime</th>
                      <th className="py-3 px-4 font-bold">Kampanya / Fon Açıklaması</th>
                      <th className="py-3 px-4 font-bold text-right">Birim Tutar</th>
                      <th className="py-3 px-4 font-bold text-right">Gönderilen SMS</th>
                      <th className="py-3 px-4 font-bold text-right">Tekil Numara</th>
                      <th className="py-3 px-4 font-bold text-right">Düzenli Abone</th>
                      <th className="py-3 px-4 font-bold text-right">Tahsilat %</th>
                      <th className="py-3 px-4 font-bold text-right">Toplam TL Karşılığı</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 tabular-nums">
                    {smsKeywords.map((kw) => (
                      <tr key={kw.id} className="hover:bg-slate-50/80">
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span
                            data-no-randomize="true"
                            className="inline-flex items-center gap-1.5 font-mono font-extrabold text-slate-900"
                          >
                            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: kw.color }} />
                            {kw.anahtarKelime}
                            <span className="text-[10px] font-semibold text-slate-400">→ {kw.kisaKod}</span>
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-600">{kw.aciklama}</td>
                        <td className="py-3 px-4 text-right font-bold text-slate-800">
                          ₺{kw.birimTutarTL}
                        </td>
                        <td className="py-3 px-4 text-right font-extrabold text-teal-800">
                          {kw.gonderilenSms.toLocaleString('tr-TR')}
                        </td>
                        <td className="py-3 px-4 text-right text-slate-700">
                          {kw.tekilNumara.toLocaleString('tr-TR')}
                        </td>
                        <td className="py-3 px-4 text-right text-slate-700">
                          {kw.aboneSayisi.toLocaleString('tr-TR')}
                        </td>
                        <td className="py-3 px-4 text-right font-semibold text-emerald-700">
                          %{kw.basariliTahsilatOrani.toLocaleString('tr-TR')}
                        </td>
                        <td className="py-3 px-4 text-right font-extrabold text-[#00473e] whitespace-nowrap">
                          {formatCurrencyTL(kw.toplamTutarTL)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-teal-50/60 border-t-2 border-teal-200 font-extrabold text-slate-900 tabular-nums">
                    <tr>
                      <td className="py-3 px-4" colSpan={2}>
                        TOPLAM (2423 SMS BAĞIŞ HATTI)
                      </td>
                      <td className="py-3 px-4 text-right text-slate-600">
                        Ort. ₺{totals.ortalamaSmsTL}
                      </td>
                      <td className="py-3 px-4 text-right text-teal-900">
                        {totalKwSms.toLocaleString('tr-TR')} SMS
                      </td>
                      <td className="py-3 px-4 text-right text-slate-700">
                        {totalKwUnique.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-3 px-4 text-right text-slate-700">
                        {totalKwSub.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-3 px-4 text-right text-emerald-800">
                        %{totals.smsBasariOrani.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-3 px-4 text-right text-[#00473e]">
                        {formatCurrencyTL(totalKwTL)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Bottom Split: GSM Operators & Top SMS Provinces */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Operators (5 cols) */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5">
                <div className="pb-4 border-b border-slate-100">
                  <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-teal-600" />
                    <span>GSM Operatör Bazlı Dağılım</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Operatörlere göre gönderilen SMS sayısı ve TL karşılığı
                  </p>
                </div>

                <div className="mt-4 space-y-4">
                  {smsOperators.map((op) => (
                    <div key={op.id} className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/70 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-extrabold text-slate-900 flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: op.color }} />
                          {op.operator}
                        </span>
                        <span className="font-extrabold text-[#00473e] tabular-nums">
                          {formatCurrencyTL(op.toplamTutarTL)}
                        </span>
                      </div>
                      <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-slate-200/70">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${op.payOrani}%`, backgroundColor: op.color }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-600 tabular-nums">
                        <span>{op.gonderilenSms.toLocaleString('tr-TR')} SMS (%{op.payOrani})</span>
                        <span className="font-semibold text-emerald-700">Tahsilat %{op.tahsilatOrani}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top 8 Provinces by SMS (7 cols) */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">En Çok SMS Bağışı Gönderen İlk 8 İl</h3>
                    <p className="text-xs text-slate-500 mt-0.5">2423 hattına gönderilen SMS adedi ve TL karşılığı</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectSubitem?.('il_bazli_bagis')}
                    className="text-xs font-bold text-teal-700 hover:underline cursor-pointer"
                  >
                    81 İl Tablosu
                  </button>
                </div>

                <div className="mt-3 divide-y divide-slate-100 tabular-nums">
                  {topSmsProvinces.map((prov, idx) => {
                    const maxProvSms = topSmsProvinces[0]?.smsAdedi || 1;
                    const barW = Math.max(8, (prov.smsAdedi / maxProvSms) * 100);
                    return (
                      <div key={prov.provinceId} className="py-2.5 flex items-center gap-3">
                        <span className="w-6 text-xs font-bold text-slate-400">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between text-xs mb-1 gap-2">
                            <span className="font-bold text-slate-800 truncate">
                              {prov.provinceName}
                              <span className="text-slate-400 font-normal ml-1.5">· {prov.region}</span>
                            </span>
                            <span className="font-bold text-teal-800 shrink-0">
                              {prov.smsAdedi.toLocaleString('tr-TR')} SMS
                            </span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full rounded-full bg-teal-600" style={{ width: `${barW}%` }} />
                          </div>
                        </div>
                        <span className="text-xs font-extrabold text-[#00473e] w-28 text-right shrink-0">
                          {formatCurrencyTL(prov.smsTutarTL)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* VIEW 2: BAĞIŞ KANALLARI & KAMPANYALAR */}
      {activeSub === 'bagis_kanallari' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Aktif Bağış Kampanyaları & Fon Gerçekleşme Durumu</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {campaigns.map((cmp) => (
                <div
                  key={cmp.id}
                  className="rounded-xl border border-slate-200 p-4 flex flex-col justify-between gap-3 hover:border-emerald-300 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                      <span data-no-randomize="true" className="font-mono font-semibold text-slate-500">
                        {cmp.kod} · {cmp.kategori}
                      </span>
                      <span
                        className={`font-bold ${
                          cmp.durum === 'Hedef Aşıldı'
                            ? 'text-emerald-700'
                            : cmp.durum === 'Tamamlandı'
                            ? 'text-sky-700'
                            : 'text-amber-700'
                        }`}
                      >
                        {cmp.durum}
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold text-slate-900 leading-snug">{cmp.ad}</h3>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between tabular-nums">
                      <span className="text-lg font-extrabold text-[#00473e]">
                        {formatMillionsTL(cmp.toplananM)}
                      </span>
                      <span className="text-xs text-slate-500">
                        Hedef: {formatMillionsTL(cmp.hedefM)} (%{cmp.gerceklesmeOrani})
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          cmp.gerceklesmeOrani >= 100 ? 'bg-emerald-600' : 'bg-amber-500'
                        }`}
                        style={{ width: `${Math.min(100, cmp.gerceklesmeOrani)}%` }}
                      />
                    </div>
                    <div className="text-[11px] text-slate-500 tabular-nums">
                      {cmp.bagisciSayisi.toLocaleString('tr-TR')} tekil bağışçı desteği
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Channels Comparison Table */}
          <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100">
              <h3 className="text-sm font-extrabold text-slate-900">Bağış Kanalları Performans Tablosu</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4 font-bold">Kanal Adı</th>
                    <th className="py-3 px-4 font-bold">Kategori</th>
                    <th className="py-3 px-4 font-bold text-right">Toplanan (M ₺)</th>
                    <th className="py-3 px-4 font-bold text-right">Pay (%)</th>
                    <th className="py-3 px-4 font-bold text-right">Bağışçı Sayısı</th>
                    <th className="py-3 px-4 font-bold text-right">Ort. Bağış (₺)</th>
                    <th className="py-3 px-4 font-bold text-right">Yıllık Artış</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {channels.map((ch) => (
                    <tr key={ch.id} className="hover:bg-slate-50/80">
                      <td className="py-3 px-4 font-bold text-slate-900">{ch.name}</td>
                      <td className="py-3 px-4 text-slate-600">{ch.category}</td>
                      <td className="py-3 px-4 text-right font-extrabold text-slate-900 tabular-nums">
                        {formatMillionsTL(ch.tutarM)}
                      </td>
                      <td className="py-3 px-4 text-right text-slate-700 tabular-nums">%{ch.payOrani}</td>
                      <td className="py-3 px-4 text-right text-slate-700 tabular-nums">
                        {ch.bagisciSayisi.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-3 px-4 text-right text-slate-700 tabular-nums">
                        ₺{ch.ortalamaBagisTL.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-3 px-4 text-right font-bold text-emerald-700 tabular-nums">
                        +%{ch.yillikArtis}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: SPONSORLUK PORTFÖYÜ */}
      {activeSub === 'sponsorluk_portfoyu' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-emerald-700" />
                <span>Kurumsal Sponsorluk Portföyü ({filteredSponsors.length} Sözleşme)</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Ana, Platin, Altın ve Etkinlik sponsorlarının sözleşme hacimleri ve destek alanları
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={sponsorSearch}
                  onChange={(e) => setSponsorSearch(e.target.value)}
                  placeholder="Sponsor veya destek alanı ara..."
                  className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 w-56"
                />
              </div>
              <select
                value={sponsorSector}
                onChange={(e) => setSponsorSector(e.target.value)}
                className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 font-medium text-slate-700"
              >
                <option value="all">Tüm Sektörler</option>
                {sectors.map((sec) => (
                  <option key={sec} value={sec}>
                    {sec}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4 font-bold">Kod</th>
                  <th className="py-3 px-4 font-bold">Sponsor Kurum</th>
                  <th className="py-3 px-4 font-bold">Sektör / Paket</th>
                  <th className="py-3 px-4 font-bold">Destek Alanı</th>
                  <th className="py-3 px-4 font-bold text-right">Katkı Tutarı</th>
                  <th className="py-3 px-4 font-bold text-right">Gerçekleşme</th>
                  <th className="py-3 px-4 font-bold">Durum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredSponsors.map((sp) => (
                  <tr key={sp.id} className="hover:bg-slate-50/80">
                    <td data-no-randomize="true" className="py-3 px-4 font-mono text-slate-500 whitespace-nowrap">
                      {sp.kod}
                    </td>
                    <td className="py-3 px-4 font-bold text-slate-900">
                      <div>{sp.kurumAdi}</div>
                      <div className="text-[11px] font-normal text-slate-500">
                        {sp.sorumluIl} · {sp.sozlesmeDonemi}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-slate-700">
                      <div className="font-semibold">{sp.paketTuru}</div>
                      <div className="text-[11px] text-slate-500">{sp.sektor}</div>
                    </td>
                    <td className="py-3 px-4 text-slate-600 max-w-xs">{sp.destekAlani}</td>
                    <td className="py-3 px-4 text-right font-extrabold text-[#00473e] tabular-nums whitespace-nowrap">
                      {formatMillionsTL(sp.tutarM)}
                    </td>
                    <td className="py-3 px-4 text-right tabular-nums">
                      <div className="inline-flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-emerald-600 rounded-full"
                            style={{ width: `${sp.gerceklesmeOrani}%` }}
                          />
                        </div>
                        <span className="font-bold text-slate-800">%{sp.gerceklesmeOrani}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`text-xs font-bold ${
                          sp.durum === 'Aktif'
                            ? 'text-emerald-700'
                            : sp.durum === 'Yenilemede'
                            ? 'text-amber-700'
                            : 'text-slate-600'
                        }`}
                      >
                        {sp.durum}
                      </span>
                    </td>
                  </tr>
                ))}
                {filteredSponsors.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-500">
                      Arama kriterlerinize uygun sponsorluk kaydı bulunamadı.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 4: 81 İL BAĞIŞ DAĞILIMI */}
      {activeSub === 'il_bazli_bagis' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-700" />
                <span>81 İl + KKTC Bağış ve Sponsorluk Dağılımı ({filteredProvinces.length} İl)</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                İl bazında bireysel bağış, kurumsal bağış, sponsorluk hacmi ve düzenli bağışçı sayıları
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={provinceSearch}
                  onChange={(e) => setProvinceSearch(e.target.value)}
                  placeholder="İl veya plaka ara..."
                  className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 w-48"
                />
              </div>
              <select
                value={provinceRegion}
                onChange={(e) => setProvinceRegion(e.target.value)}
                className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 font-medium text-slate-700"
              >
                <option value="all">Tüm Bölgeler</option>
                {regions.map((reg) => (
                  <option key={reg} value={reg}>
                    {reg}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto max-h-[540px]">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 sticky top-0 z-10">
                <tr>
                  <th className="py-3 px-4 font-bold">Plaka</th>
                  <th className="py-3 px-4 font-bold">İl</th>
                  <th className="py-3 px-4 font-bold">Bölge</th>
                  <th className="py-3 px-4 font-bold text-right">Toplam Bağış</th>
                  <th className="py-3 px-4 font-bold text-right">Bireysel</th>
                  <th className="py-3 px-4 font-bold text-right">Kurumsal</th>
                  <th className="py-3 px-4 font-bold text-right">Sponsorluk</th>
                  <th className="py-3 px-4 font-bold text-right">Gönderilen SMS</th>
                  <th className="py-3 px-4 font-bold text-right">SMS TL Karşılığı</th>
                  <th className="py-3 px-4 font-bold text-right">Bağışçı</th>
                  <th className="py-3 px-4 font-bold text-right">Yıllık Artış</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredProvinces.map((p) => (
                  <tr key={p.provinceId} className="hover:bg-slate-50/80">
                    <td data-no-randomize="true" className="py-2.5 px-4 font-mono text-slate-500">
                      {p.plate ? String(p.plate).padStart(2, '0') : 'KKTC'}
                    </td>
                    <td className="py-2.5 px-4 font-bold text-slate-900">{p.provinceName}</td>
                    <td className="py-2.5 px-4 text-slate-600">{p.region}</td>
                    <td className="py-2.5 px-4 text-right font-extrabold text-[#00473e] tabular-nums">
                      {formatMillionsTL(p.toplamBagisM)}
                    </td>
                    <td className="py-2.5 px-4 text-right text-slate-700 tabular-nums">
                      {formatMillionsTL(p.bireyselM)}
                    </td>
                    <td className="py-2.5 px-4 text-right text-slate-700 tabular-nums">
                      {formatMillionsTL(p.kurumsalM)}
                    </td>
                    <td className="py-2.5 px-4 text-right text-amber-700 font-semibold tabular-nums">
                      {formatMillionsTL(p.sponsorlukM)}
                    </td>
                    <td className="py-2.5 px-4 text-right text-teal-800 font-bold tabular-nums">
                      {p.smsAdedi.toLocaleString('tr-TR')}
                    </td>
                    <td className="py-2.5 px-4 text-right text-teal-900 font-extrabold tabular-nums">
                      {formatCurrencyTL(p.smsTutarTL)}
                    </td>
                    <td className="py-2.5 px-4 text-right text-slate-700 tabular-nums">
                      {p.bagisciSayisi.toLocaleString('tr-TR')}
                    </td>
                    <td className="py-2.5 px-4 text-right font-bold text-emerald-700 tabular-nums">
                      +%{p.yillikArtis}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
