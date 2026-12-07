import React, { useMemo, useState } from 'react';
import {
  Users,
  UserPlus,
  Activity,
  Repeat,
  ChevronRight,
  Calendar,
  MapPin,
  TrendingUp,
  MessageSquareHeart,
  Home,
  Handshake,
  Stethoscope,
  Megaphone,
  Building2,
  Palette,
  Sparkles,
} from 'lucide-react';
import { ProvinceData } from '../types';
import { TURKEY_PROVINCES } from '../data/mockData';
import {
  ADDICTION_TYPES,
  AddictionTypeKey,
  YEDAM_PERIOD_OPTIONS,
  YedamPeriodKey,
  getAggregatedYedamStats,
} from '../data/yedamDanisanData';
import {
  ALL_PROVINCE_LIST,
  getDistrictsForProvince,
} from '../data/turkeyDistrictsData';
import { useDataRandomizer } from '../context/RandomizerContext';

interface YedamDanisanVerileriPanelProps {
  onSelectProvince: (province: ProvinceData) => void;
}

export const YedamDanisanVerileriPanel: React.FC<YedamDanisanVerileriPanelProps> = ({
  onSelectProvince,
}) => {
  const { randomVersion } = useDataRandomizer();
  const [selectedPeriod, setSelectedPeriod] = useState<YedamPeriodKey>('2026_all');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [selectedProvinceId, setSelectedProvinceId] = useState<string>('all');
  const [selectedDistrictName, setSelectedDistrictName] = useState<string>('all');
  const [selectedAddiction, setSelectedAddiction] = useState<AddictionTypeKey | 'all'>('all');

  const regions = useMemo(() => {
    void randomVersion;
    const set = new Set(TURKEY_PROVINCES.filter((p) => p.yedamCount > 0).map((p) => p.region));
    return Array.from(set);
  }, [randomVersion]);

  const provinceOptions = useMemo(() => {
    if (selectedRegion === 'all') return ALL_PROVINCE_LIST;
    return ALL_PROVINCE_LIST.filter((p) => p.region === selectedRegion);
  }, [selectedRegion]);

  const districtOptions = useMemo(() => {
    void randomVersion;
    if (selectedProvinceId === 'all') return [];
    return getDistrictsForProvince(selectedProvinceId);
  }, [selectedProvinceId, randomVersion]);

  const selectedProvinceObj = useMemo(
    () =>
      selectedProvinceId === 'all'
        ? null
        : TURKEY_PROVINCES.find((p) => p.id === selectedProvinceId) || null,
    [selectedProvinceId, randomVersion]
  );

  const handleRegionChange = (region: string) => {
    setSelectedRegion(region);
    setSelectedProvinceId('all');
    setSelectedDistrictName('all');
  };

  const handleProvinceChange = (provId: string) => {
    setSelectedProvinceId(provId);
    setSelectedDistrictName('all');
  };

  const baseStats = useMemo(() => {
    void randomVersion;
    return getAggregatedYedamStats({ region: selectedRegion, period: selectedPeriod });
  }, [selectedRegion, selectedPeriod, randomVersion]);

  const stats = useMemo(() => {
    if (selectedProvinceId === 'all') {
      return baseStats;
    }

    const provStat = baseStats.provinces.find((p) => p.provinceId === selectedProvinceId);
    if (!provStat) {
      return baseStats;
    }

    const districts = getDistrictsForProvince(selectedProvinceId);
    if (selectedDistrictName === 'all' || districts.length === 0) {
      return {
        ...baseStats,
        ilSayisi: 1,
        merkezSayisi: provStat.yedamCount,
        toplamDanisan: provStat.toplamDanisan,
        ilkKezBasvuran: provStat.ilkKezBasvuran,
        tekrarBasvuran: provStat.tekrarBasvuran,
        ilkKezOrani:
          provStat.toplamDanisan > 0
            ? (provStat.ilkKezBasvuran / provStat.toplamDanisan) * 100
            : 0,
        bagimliliklar: provStat.bagimliliklar,
        operasyon: provStat.operasyon,
        provinces: [provStat],
      };
    }

    const totalDistWeight = Math.max(
      1,
      districts.reduce((acc, d) => acc + d.yedamDanisan, 0)
    );
    const chosenDistrict = districts.find((d) => d.name === selectedDistrictName) || districts[0];
    const ratio = chosenDistrict.yedamDanisan / totalDistWeight;

    const scaleBucket = (b: { toplam: number; ilkKez: number; tekrar: number }) => {
      const toplam = Math.max(1, Math.round(b.toplam * ratio));
      const ilkKez = Math.min(toplam, Math.max(0, Math.round(b.ilkKez * ratio)));
      return { toplam, ilkKez, tekrar: toplam - ilkKez };
    };

    const bagimliliklar = {
      tutun: scaleBucket(provStat.bagimliliklar.tutun),
      alkol: scaleBucket(provStat.bagimliliklar.alkol),
      madde: scaleBucket(provStat.bagimliliklar.madde),
      kumar: scaleBucket(provStat.bagimliliklar.kumar),
      internet: scaleBucket(provStat.bagimliliklar.internet),
    };

    const toplamDanisan =
      bagimliliklar.tutun.toplam +
      bagimliliklar.alkol.toplam +
      bagimliliklar.madde.toplam +
      bagimliliklar.kumar.toplam +
      bagimliliklar.internet.toplam;

    const ilkKezBasvuran =
      bagimliliklar.tutun.ilkKez +
      bagimliliklar.alkol.ilkKez +
      bagimliliklar.madde.ilkKez +
      bagimliliklar.kumar.ilkKez +
      bagimliliklar.internet.ilkKez;

    const bireyselKlinikGorusme = Math.max(
      1,
      Math.round(provStat.operasyon.bireyselKlinikGorusme * ratio)
    );
    const aileGorusmeSayisi = Math.max(
      1,
      Math.round(provStat.operasyon.aileGorusmeSayisi * ratio)
    );
    const sosyalHizmetGorusmeSayisi = Math.max(
      1,
      Math.round(provStat.operasyon.sosyalHizmetGorusmeSayisi * ratio)
    );
    const toplamGorusmeSayisi =
      bireyselKlinikGorusme + aileGorusmeSayisi + sosyalHizmetGorusmeSayisi;
    const psikologAktifCalismaGunu = Math.max(
      15,
      Math.round(provStat.operasyon.psikologAktifCalismaGunu * ratio)
    );
    const psikologGunlukOrtDanisan = Number(
      ((bireyselKlinikGorusme + aileGorusmeSayisi * 0.35) / psikologAktifCalismaGunu).toFixed(2)
    );

    return {
      ...baseStats,
      ilSayisi: 1,
      merkezSayisi: Math.max(1, Math.round(provStat.yedamCount * Math.max(ratio, 0.2))),
      toplamDanisan,
      ilkKezBasvuran,
      tekrarBasvuran: toplamDanisan - ilkKezBasvuran,
      ilkKezOrani: toplamDanisan > 0 ? (ilkKezBasvuran / toplamDanisan) * 100 : 0,
      bagimliliklar,
      operasyon: {
        toplamGorusmeSayisi,
        bireyselKlinikGorusme,
        aileGorusmeSayisi,
        sosyalHizmetGorusmeSayisi,
        psikologAktifCalismaGunu,
        psikologGunlukOrtDanisan,
        yedamTanitimSayisi: Math.max(1, Math.round(provStat.operasyon.yedamTanitimSayisi * ratio)),
        kurumIsbirligiZiyareti: Math.max(
          1,
          Math.round(provStat.operasyon.kurumIsbirligiZiyareti * ratio)
        ),
        atolyeCalismasiSayisi: Math.max(
          1,
          Math.round(provStat.operasyon.atolyeCalismasiSayisi * ratio)
        ),
        yeniYasamEtkinligiSayisi: Math.max(
          1,
          Math.round(provStat.operasyon.yeniYasamEtkinligiSayisi * ratio)
        ),
      },
      provinces: [provStat],
    };
  }, [baseStats, selectedProvinceId, selectedDistrictName]);

  const sortedAddictions = useMemo(() => {
    return [...ADDICTION_TYPES].sort(
      (a, b) => stats.bagimliliklar[b.key].toplam - stats.bagimliliklar[a.key].toplam
    );
  }, [stats]);

  const topAddiction = sortedAddictions[0];
  const topAddictionData = stats.bagimliliklar[topAddiction.key];
  const topAddictionShare =
    stats.toplamDanisan > 0 ? (topAddictionData.toplam / stats.toplamDanisan) * 100 : 0;

  const topProvinces = useMemo(() => {
    const list = [...baseStats.provinces];
    if (selectedAddiction !== 'all') {
      list.sort(
        (a, b) =>
          b.bagimliliklar[selectedAddiction].toplam - a.bagimliliklar[selectedAddiction].toplam
      );
    }
    return list.slice(0, 6);
  }, [baseStats.provinces, selectedAddiction]);

  const rankedDistrictsForSelectedProvince = useMemo(() => {
    if (!selectedProvinceObj) return [];
    const list = [...districtOptions];
    if (selectedAddiction !== 'all') {
      list.sort(
        (a, b) =>
          b.bagimlilikBasvuru[selectedAddiction] - a.bagimlilikBasvuru[selectedAddiction]
      );
    } else {
      list.sort((a, b) => b.yedamDanisan - a.yedamDanisan);
    }
    return list;
  }, [selectedProvinceObj, districtOptions, selectedAddiction]);

  const activeAddictionMeta =
    selectedAddiction === 'all'
      ? null
      : ADDICTION_TYPES.find((a) => a.key === selectedAddiction) || null;

  const { operasyon } = stats;
  const gorusmeTotal = Math.max(1, operasyon.toplamGorusmeSayisi);
  const bireyselShare = (operasyon.bireyselKlinikGorusme / gorusmeTotal) * 100;
  const aileShare = (operasyon.aileGorusmeSayisi / gorusmeTotal) * 100;
  const sosyalShare = (operasyon.sosyalHizmetGorusmeSayisi / gorusmeTotal) * 100;

  const tanitimIsbirligiToplam =
    operasyon.yedamTanitimSayisi + operasyon.kurumIsbirligiZiyareti;
  const atolyeEtkinlikToplam =
    operasyon.atolyeCalismasiSayisi + operasyon.yeniYasamEtkinligiSayisi;

  const activePeriodLabel =
    YEDAM_PERIOD_OPTIONS.find((o) => o.id === selectedPeriod)?.label || 'Tüm Yıl 2026';

  return (
    <div data-native-randomized="true" className="space-y-5">
      {/* 1. BAŞVURU VE DANIŞAN VERİLERİ */}
      <div className="bg-gradient-to-br from-purple-50/90 via-white to-indigo-50/70 rounded-2xl p-5 border border-purple-200/80 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-purple-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-xs shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-black text-slate-900 tracking-tight">
                Başvuru ve Danışan Verileri
              </h4>
              <p className="text-xs text-slate-600 font-medium">
                {selectedProvinceObj
                  ? selectedDistrictName !== 'all'
                    ? `${selectedProvinceObj.name} / ${selectedDistrictName} ilçesi YEDAM danışan ve 5 bağımlılık türü başvuru dağılımı`
                    : `${selectedProvinceObj.name} (${districtOptions.length} ilçe · ${stats.merkezSayisi} aktif YEDAM) başvuru dağılımı`
                  : `${stats.ilSayisi} il · ${stats.merkezSayisi} aktif YEDAM merkezinin toplam, ilk kez başvuran ve 5 bağımlılık türüne göre başvuru dağılımı`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Period Filter */}
            <div className="flex items-center bg-white rounded-xl border border-slate-200 p-1 shadow-2xs">
              <Calendar className="w-3.5 h-3.5 text-purple-600 ml-2 mr-1.5 shrink-0" />
              {YEDAM_PERIOD_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setSelectedPeriod(opt.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                    selectedPeriod === opt.id
                      ? 'bg-purple-600 text-white shadow-2xs'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Region Filter */}
            <div className="flex items-center bg-white rounded-xl border border-slate-200 px-2.5 py-1.5 shadow-2xs">
              <MapPin className="w-3.5 h-3.5 text-purple-600 mr-1.5 shrink-0" />
              <select
                value={selectedRegion}
                onChange={(e) => handleRegionChange(e.target.value)}
                className="text-xs font-bold text-slate-700 bg-transparent focus:outline-none cursor-pointer"
                aria-label="Bölge filtresi"
              >
                <option value="all">Tüm Bölgeler ({regions.length})</option>
                {regions.map((reg) => (
                  <option key={reg} value={reg}>
                    {reg}
                  </option>
                ))}
              </select>
            </div>

            {/* Province Filter (All 81 Provinces + KKTC) */}
            <div className="flex items-center bg-white rounded-xl border border-slate-200 px-2.5 py-1.5 shadow-2xs">
              <Building2 className="w-3.5 h-3.5 text-purple-600 mr-1.5 shrink-0" />
              <select
                value={selectedProvinceId}
                onChange={(e) => handleProvinceChange(e.target.value)}
                className="text-xs font-bold text-slate-700 bg-transparent focus:outline-none cursor-pointer"
                aria-label="İl filtresi"
              >
                <option value="all">Tüm İller ({provinceOptions.length} İl)</option>
                {provinceOptions.map((prov) => (
                  <option key={prov.id} value={prov.id}>
                    {prov.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Cascading District Filter */}
            {selectedProvinceId !== 'all' && (
              <div className="flex items-center bg-purple-50 rounded-xl border border-purple-200 px-2.5 py-1.5 shadow-2xs">
                <MapPin className="w-3.5 h-3.5 text-purple-700 mr-1.5 shrink-0" />
                <select
                  value={selectedDistrictName}
                  onChange={(e) => setSelectedDistrictName(e.target.value)}
                  className="text-xs font-extrabold text-purple-900 bg-transparent focus:outline-none cursor-pointer"
                  aria-label="İlçe filtresi"
                >
                  <option value="all">Tüm İlçeler ({districtOptions.length} İlçe)</option>
                  {districtOptions.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>

        {/* 3 Core Danışan Headline KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {/* 1. Toplam Danışan Sayısı */}
          <div className="bg-white rounded-2xl p-4 border border-purple-200/80 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-purple-700">
                Toplam Danışan Sayısı
              </span>
              <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-black text-slate-900 tracking-tight tabular-nums">
                {stats.toplamDanisan.toLocaleString('tr-TR')}
              </span>
              <span className="text-xs font-bold text-slate-500">danışan</span>
            </div>
            <div className="mt-3">
              <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden flex">
                <div
                  className="bg-purple-600 h-full"
                  style={{ width: `${stats.ilkKezOrani.toFixed(1)}%` }}
                  title={`İlk Kez Başvuran: %${stats.ilkKezOrani.toFixed(1)}`}
                />
                <div
                  className="bg-indigo-300 h-full"
                  style={{ width: `${(100 - stats.ilkKezOrani).toFixed(1)}%` }}
                  title={`Tekrar / Takip: %${(100 - stats.ilkKezOrani).toFixed(1)}`}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] mt-1.5 font-semibold text-slate-500">
                <span>
                  İlk Kez: <strong className="text-purple-700">%{stats.ilkKezOrani.toFixed(1)}</strong>
                </span>
                <span>
                  Takip/Tekrar:{' '}
                  <strong className="text-indigo-700">
                    {stats.tekrarBasvuran.toLocaleString('tr-TR')}
                  </strong>
                </span>
              </div>
            </div>
          </div>

          {/* 2. İlk Kez Başvuran Danışan Sayısı */}
          <div className="bg-white rounded-2xl p-4 border border-emerald-200/80 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                İlk Kez Başvuran Danışan
              </span>
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <UserPlus className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-black text-slate-900 tracking-tight tabular-nums">
                {stats.ilkKezBasvuran.toLocaleString('tr-TR')}
              </span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-200">
                %{stats.ilkKezOrani.toFixed(1)}
              </span>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600 font-medium">
              <span className="flex items-center gap-1">
                <Repeat className="w-3.5 h-3.5 text-slate-400" />
                Tekrar / Takip Danışanı
              </span>
              <span className="font-extrabold text-slate-800 tabular-nums">
                {stats.tekrarBasvuran.toLocaleString('tr-TR')} kişi
              </span>
            </div>
          </div>

          {/* 3. En Yüksek Bağımlılık Başvuru Alanı */}
          <div className="bg-white rounded-2xl p-4 border border-indigo-200/80 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700">
                En Yüksek Başvuru Alanı
              </span>
              <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-2">
              <div className="text-base font-black text-slate-900">{topAddiction.label}</div>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-2xl font-black text-indigo-700 tabular-nums">
                  {topAddictionData.toplam.toLocaleString('tr-TR')}
                </span>
                <span className="text-xs font-bold text-slate-500">
                  başvuru (%{topAddictionShare.toFixed(1)})
                </span>
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600 font-medium">
              <span>İlk Kez Başvuran ({topAddiction.shortLabel})</span>
              <span className="font-extrabold text-slate-800 tabular-nums">
                {topAddictionData.ilkKez.toLocaleString('tr-TR')} danışan
              </span>
            </div>
          </div>
        </div>

        {/* 5 Addiction Type Cards (Tütün, Alkol, Madde, Kumar, İnternet) */}
        <div className="mt-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h5 className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <Activity className="w-4 h-4 text-purple-600" />
              <span>Bağımlılık Türüne Göre Başvuru Sayıları (5 Alan)</span>
            </h5>
            {selectedAddiction !== 'all' && (
              <button
                onClick={() => setSelectedAddiction('all')}
                className="text-[11px] font-bold text-purple-700 hover:underline cursor-pointer"
              >
                Tüm Bağımlılık Türlerini Göster
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {ADDICTION_TYPES.map((type) => {
              const bucket = stats.bagimliliklar[type.key];
              const share =
                stats.toplamDanisan > 0 ? (bucket.toplam / stats.toplamDanisan) * 100 : 0;
              const firstTimeRatio =
                bucket.toplam > 0 ? (bucket.ilkKez / bucket.toplam) * 100 : 0;
              const isSelected = selectedAddiction === type.key;

              return (
                <button
                  key={type.key}
                  type="button"
                  onClick={() =>
                    setSelectedAddiction((prev) => (prev === type.key ? 'all' : type.key))
                  }
                  className={`text-left rounded-2xl p-3.5 border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white border-purple-500 ring-2 ring-purple-200 shadow-sm'
                      : `bg-white ${type.borderClass} hover:border-purple-300 hover:shadow-xs`
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wide border ${type.badgeBg}`}
                    >
                      {type.shortLabel}
                    </span>
                    <span className="text-xs font-black text-slate-700 tabular-nums">
                      %{share.toFixed(1)}
                    </span>
                  </div>

                  <div className="mt-2.5 text-xl font-black text-slate-900 tabular-nums tracking-tight">
                    {bucket.toplam.toLocaleString('tr-TR')}
                  </div>
                  <div className="text-[10px] font-semibold text-slate-500">
                    Toplam {type.shortLabel} Başvurusu
                  </div>

                  {/* Stacked bar: First-time vs Returning */}
                  <div className="mt-2.5 w-full h-1.5 rounded-full bg-slate-100 overflow-hidden flex">
                    <div
                      className={`${type.barBg} h-full`}
                      style={{ width: `${firstTimeRatio.toFixed(1)}%` }}
                    />
                    <div
                      className="bg-slate-300 h-full"
                      style={{ width: `${(100 - firstTimeRatio).toFixed(1)}%` }}
                    />
                  </div>

                  <div className="mt-2 pt-2 border-t border-slate-100 space-y-1 text-[10px]">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 font-medium">İlk Kez Başvuran:</span>
                      <strong className={`${type.textClass} tabular-nums`}>
                        {bucket.ilkKez.toLocaleString('tr-TR')}
                      </strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 font-medium">Tekrar / Takip:</span>
                      <strong className="text-slate-700 tabular-nums">
                        {bucket.tekrar.toLocaleString('tr-TR')}
                      </strong>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. GÖRÜŞME VE VERİMLİLİK VERİLERİ */}
      <div className="bg-gradient-to-br from-indigo-50/80 via-white to-violet-50/70 rounded-2xl p-5 border border-indigo-200/80 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-indigo-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-xs shrink-0">
              <MessageSquareHeart className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-black text-slate-900 tracking-tight">
                Görüşme ve Verimlilik Verileri
              </h4>
              <p className="text-xs text-slate-600 font-medium">
                {activePeriodLabel} dönemi danışan, aile ve sosyal hizmet görüşmeleri ile psikolog aktif çalışma günü verimliliği
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-800 text-[11px] font-extrabold border border-indigo-200">
            {operasyon.psikologAktifCalismaGunu.toLocaleString('tr-TR')} Aktif Psikolog İş Günü
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-4">
          {/* Danışanlarla Yapılan Toplam Görüşme Sayısı */}
          <div className="bg-white rounded-2xl p-4 border border-indigo-200/80 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700">
                Toplam Görüşme Sayısı
              </span>
              <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                <MessageSquareHeart className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-2.5 text-2xl sm:text-3xl font-black text-slate-900 tabular-nums tracking-tight">
              {operasyon.toplamGorusmeSayisi.toLocaleString('tr-TR')}
            </div>
            <div className="text-[11px] text-slate-500 font-medium mt-1">
              Bireysel klinik: <strong className="text-slate-700">{operasyon.bireyselKlinikGorusme.toLocaleString('tr-TR')}</strong> seans
            </div>
          </div>

          {/* Aile Görüşme Sayısı */}
          <div className="bg-white rounded-2xl p-4 border border-purple-200/80 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-purple-700">
                Aile Görüşme Sayısı
              </span>
              <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                <Home className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 tabular-nums tracking-tight">
                {operasyon.aileGorusmeSayisi.toLocaleString('tr-TR')}
              </span>
              <span className="text-[11px] font-bold text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded-md border border-purple-200">
                %{aileShare.toFixed(1)}
              </span>
            </div>
            <div className="text-[11px] text-slate-500 font-medium mt-1">
              Danışan yakınlarına psikoeğitim & destek
            </div>
          </div>

          {/* Sosyal Hizmet Görüşme Sayısı */}
          <div className="bg-white rounded-2xl p-4 border border-teal-200/80 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal-700">
                Sosyal Hizmet Görüşmesi
              </span>
              <div className="w-8 h-8 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center">
                <Handshake className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 tabular-nums tracking-tight">
                {operasyon.sosyalHizmetGorusmeSayisi.toLocaleString('tr-TR')}
              </span>
              <span className="text-[11px] font-bold text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded-md border border-teal-200">
                %{sosyalShare.toFixed(1)}
              </span>
            </div>
            <div className="text-[11px] text-slate-500 font-medium mt-1">
              Sosyal uyum, istihdam ve kurum yönlendirme
            </div>
          </div>

          {/* Psikolog Aktif Çalışma Günü Başına Ortalama Danışan */}
          <div className="bg-gradient-to-br from-purple-700 to-indigo-800 text-white rounded-2xl p-4 border border-purple-500/40 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-purple-100">
                Psikolog Günlük Ort. Danışan
              </span>
              <div className="w-8 h-8 rounded-xl bg-white/15 text-white flex items-center justify-center">
                <Stethoscope className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-white tabular-nums tracking-tight">
                {operasyon.psikologGunlukOrtDanisan.toLocaleString('tr-TR', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
              <span className="text-xs font-bold text-purple-200">danışan / gün</span>
            </div>
            <div className="text-[11px] text-purple-200/90 font-medium mt-1">
              Psikolog aktif çalışma günü başına ortalama
            </div>
          </div>
        </div>

        {/* Görüşme Türü Oransal Dağılım Çubuğu */}
        <div className="mt-4 bg-white rounded-xl p-3.5 border border-indigo-100">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-slate-600 mb-2">
            <span>Görüşme Türleri Dağılımı (Toplam: {operasyon.toplamGorusmeSayisi.toLocaleString('tr-TR')})</span>
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-indigo-600 inline-block" />
                Bireysel Klinik (%{bireyselShare.toFixed(1)})
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-purple-500 inline-block" />
                Aile Görüşmesi (%{aileShare.toFixed(1)})
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-teal-500 inline-block" />
                Sosyal Hizmet (%{sosyalShare.toFixed(1)})
              </span>
            </div>
          </div>
          <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden flex">
            <div className="bg-indigo-600 h-full" style={{ width: `${bireyselShare.toFixed(1)}%` }} />
            <div className="bg-purple-500 h-full" style={{ width: `${aileShare.toFixed(1)}%` }} />
            <div className="bg-teal-500 h-full" style={{ width: `${sosyalShare.toFixed(1)}%` }} />
          </div>
        </div>
      </div>

      {/* 3. TANITIM VE İŞ BİRLİĞİ VERİLERİ + 4. ATÖLYE VE ETKİNLİK VERİLERİ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Tanıtım ve İş Birliği Verileri */}
        <div className="bg-gradient-to-br from-amber-50/70 via-white to-orange-50/60 rounded-2xl p-5 border border-amber-200/80 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-amber-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-600 text-white flex items-center justify-center shadow-xs shrink-0">
                  <Megaphone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-slate-900">
                    Tanıtım ve İş Birliği Verileri
                  </h4>
                  <p className="text-[11px] text-slate-600 font-medium">
                    Saha tanıtım faaliyetleri ve paydaş kurum ziyaretleri
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-lg bg-amber-100 text-amber-800 text-[11px] font-extrabold border border-amber-200 tabular-nums">
                {tanitimIsbirligiToplam.toLocaleString('tr-TR')} Faaliyet
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-4">
              <div className="bg-white rounded-2xl p-4 border border-amber-200/70 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800">
                    YEDAM Tanıtım Sayısı
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
                    <Megaphone className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="mt-2.5 text-3xl font-black text-slate-900 tabular-nums">
                  {operasyon.yedamTanitimSayisi.toLocaleString('tr-TR')}
                </div>
                <div className="text-[11px] text-slate-500 font-medium mt-1">
                  Gerçekleştirilen YEDAM tanıtım etkinliği
                </div>
                <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-500">
                  <span>Merkez Başına Ortalama</span>
                  <span className="text-amber-700 tabular-nums">
                    {(operasyon.yedamTanitimSayisi / Math.max(1, stats.merkezSayisi)).toFixed(1)} tanıtım
                  </span>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-orange-200/70 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-orange-800">
                    İş Birliği Ziyareti Sayısı
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-orange-100 text-orange-700 flex items-center justify-center">
                    <Building2 className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="mt-2.5 text-3xl font-black text-slate-900 tabular-nums">
                  {operasyon.kurumIsbirligiZiyareti.toLocaleString('tr-TR')}
                </div>
                <div className="text-[11px] text-slate-500 font-medium mt-1">
                  Diğer kurumlarla yapılan iş birliği ziyareti
                </div>
                <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-500">
                  <span>Merkez Başına Ortalama</span>
                  <span className="text-orange-700 tabular-nums">
                    {(operasyon.kurumIsbirligiZiyareti / Math.max(1, stats.merkezSayisi)).toFixed(1)} ziyaret
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Atölye ve Etkinlik Verileri */}
        <div className="bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/60 rounded-2xl p-5 border border-emerald-200/80 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-emerald-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs shrink-0">
                  <Palette className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-slate-900">
                    Atölye ve Etkinlik Verileri
                  </h4>
                  <p className="text-[11px] text-slate-600 font-medium">
                    Sosyal rehabilitasyon atölyeleri ve Yeni Yaşam buluşmaları
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 text-[11px] font-extrabold border border-emerald-200 tabular-nums">
                {atolyeEtkinlikToplam.toLocaleString('tr-TR')} Program
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-4">
              <div className="bg-white rounded-2xl p-4 border border-emerald-200/70 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
                    Atölye Çalışması Sayısı
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <Palette className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="mt-2.5 text-3xl font-black text-slate-900 tabular-nums">
                  {operasyon.atolyeCalismasiSayisi.toLocaleString('tr-TR')}
                </div>
                <div className="text-[11px] text-slate-500 font-medium mt-1">
                  Sanat, hobi ve mesleki uğraşı atölyeleri
                </div>
                <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-500">
                  <span>Merkez Başına Ortalama</span>
                  <span className="text-emerald-700 tabular-nums">
                    {(operasyon.atolyeCalismasiSayisi / Math.max(1, stats.merkezSayisi)).toFixed(1)} atölye
                  </span>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-teal-200/70 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal-800">
                    Yeni Yaşam Etkinliği
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="mt-2.5 text-3xl font-black text-slate-900 tabular-nums">
                  {operasyon.yeniYasamEtkinligiSayisi.toLocaleString('tr-TR')}
                </div>
                <div className="text-[11px] text-slate-500 font-medium mt-1">
                  Düzenlenen Yeni Yaşam sosyal uyum etkinliği
                </div>
                <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-500">
                  <span>Merkez Başına Ortalama</span>
                  <span className="text-teal-700 tabular-nums">
                    {(operasyon.yeniYasamEtkinligiSayisi / Math.max(1, stats.merkezSayisi)).toFixed(1)} etkinlik
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Comparative Addiction Distribution & Top Provinces Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Detailed Bar Comparison (7 cols) */}
        <div className="lg:col-span-7 bg-slate-50/80 rounded-2xl p-5 border border-slate-200/80">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <Activity className="w-4 h-4 text-purple-600" />
              <span>Bağımlılık Türü — İlk Başvuru & Tekrar Dağılımı</span>
            </h4>
            <div className="flex items-center gap-3 text-[10px] font-bold text-slate-500">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-xs bg-purple-600 inline-block" />
                İlk Kez Başvuran
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-xs bg-slate-300 inline-block" />
                Tekrar / Takip
              </span>
            </div>
          </div>

          <div className="space-y-3.5">
            {ADDICTION_TYPES.map((type) => {
              const bucket = stats.bagimliliklar[type.key];
              const pctOfTotal =
                stats.toplamDanisan > 0 ? (bucket.toplam / stats.toplamDanisan) * 100 : 0;
              const ilkKezPctOfTotal =
                stats.toplamDanisan > 0 ? (bucket.ilkKez / stats.toplamDanisan) * 100 : 0;
              const tekrarPctOfTotal = Math.max(0, pctOfTotal - ilkKezPctOfTotal);

              return (
                <div
                  key={type.key}
                  className="bg-white rounded-xl p-3 border border-slate-200/70"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${type.barBg}`} />
                      <span className="font-extrabold text-slate-800">{type.label}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] tabular-nums">
                      <span className="text-slate-500 font-semibold">
                        İlk Kez: <strong className={type.textClass}>{bucket.ilkKez.toLocaleString('tr-TR')}</strong>
                      </span>
                      <span className="text-slate-300">|</span>
                      <span className="font-black text-slate-900">
                        {bucket.toplam.toLocaleString('tr-TR')} Başvuru
                      </span>
                      <span className="px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold text-[10px]">
                        %{pctOfTotal.toFixed(1)}
                      </span>
                    </div>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden flex">
                    <div
                      className={`${type.barBg} h-full transition-all duration-300`}
                      style={{ width: `${Math.min(100, ilkKezPctOfTotal * 2.2)}%` }}
                    />
                    <div
                      className="bg-slate-300 h-full transition-all duration-300"
                      style={{ width: `${Math.min(100, tekrarPctOfTotal * 2.2)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Top Provinces OR Districts of Selected Province (5 cols) */}
        <div className="lg:col-span-5 bg-slate-50/80 rounded-2xl p-5 border border-slate-200/80 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <MapPin className="w-4 h-4 text-purple-600" />
              <span>
                {selectedProvinceObj
                  ? `${selectedProvinceObj.name} İlçe Bazlı Danışan Dağılımı (${rankedDistrictsForSelectedProvince.length} İlçe)`
                  : activeAddictionMeta
                  ? `${activeAddictionMeta.shortLabel} Başvurusu En Yüksek İller`
                  : 'Danışan Yoğunluğu En Yüksek İller'}
              </span>
            </h4>
            {selectedProvinceObj ? (
              <button
                type="button"
                onClick={() => onSelectProvince(selectedProvinceObj)}
                className="text-[10.5px] font-extrabold text-purple-700 hover:text-purple-900 bg-purple-100 px-2 py-0.5 rounded-lg cursor-pointer shrink-0"
              >
                İl Detayını Aç →
              </button>
            ) : (
              <span className="text-[10px] font-bold text-slate-400">İl Detayı İçin Tıklayın</span>
            )}
          </div>

          <div className="space-y-2 flex-1 max-h-[340px] overflow-y-auto pr-0.5">
            {selectedProvinceObj
              ? rankedDistrictsForSelectedProvince.map((dist, idx) => {
                  const isDistActive = selectedDistrictName === dist.name;
                  const distVal =
                    selectedAddiction === 'all'
                      ? dist.yedamDanisan
                      : dist.bagimlilikBasvuru[selectedAddiction];
                  return (
                    <button
                      key={dist.id}
                      type="button"
                      onClick={() =>
                        setSelectedDistrictName(isDistActive ? 'all' : dist.name)
                      }
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl border transition-all text-left cursor-pointer group ${
                        isDistActive
                          ? 'bg-purple-50 border-purple-500 ring-2 ring-purple-200/70'
                          : 'bg-white border-slate-200/70 hover:border-purple-300 hover:bg-purple-50/30'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-6 h-6 rounded-lg bg-purple-100 text-purple-800 text-[11px] font-black flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-slate-900 truncate group-hover:text-purple-800">
                            {dist.name}
                          </div>
                          <div className="text-[10px] text-slate-500 font-medium truncate">
                            {dist.subeTemsilcilik} · {dist.gonulluSayisi} Gönüllü
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <div className="text-right">
                          <div className="text-xs font-black text-purple-700 tabular-nums">
                            {distVal.toLocaleString('tr-TR')}
                          </div>
                          <div className="text-[9px] text-slate-400 font-semibold">danışan</div>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-purple-600" />
                      </div>
                    </button>
                  );
                })
              : topProvinces.map((provStat, idx) => {
                  const matchedProvince = TURKEY_PROVINCES.find((p) => p.id === provStat.provinceId);
                  const primaryValue =
                    selectedAddiction === 'all'
                      ? provStat.toplamDanisan
                      : provStat.bagimliliklar[selectedAddiction].toplam;
                  const firstTimeValue =
                    selectedAddiction === 'all'
                      ? provStat.ilkKezBasvuran
                      : provStat.bagimliliklar[selectedAddiction].ilkKez;

                  return (
                    <button
                      key={provStat.provinceId}
                      type="button"
                      onClick={() => matchedProvince && onSelectProvince(matchedProvince)}
                      className="w-full flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200/70 hover:border-purple-300 hover:bg-purple-50/30 transition-all text-left cursor-pointer group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-6 h-6 rounded-lg bg-purple-100 text-purple-800 text-[11px] font-black flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-slate-900 truncate group-hover:text-purple-800">
                            {provStat.provinceName}
                          </div>
                          <div className="text-[10px] text-slate-500 font-medium">
                            {provStat.yedamCount} YEDAM · Görüşme:{' '}
                            <strong className="text-slate-700">
                              {provStat.operasyon.toplamGorusmeSayisi.toLocaleString('tr-TR')}
                            </strong>{' '}
                            · İlk Kez:{' '}
                            <strong className="text-slate-700">
                              {firstTimeValue.toLocaleString('tr-TR')}
                            </strong>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <div className="text-right">
                          <div className="text-xs font-black text-purple-700 tabular-nums">
                            {primaryValue.toLocaleString('tr-TR')}
                          </div>
                          <div className="text-[9px] text-slate-400 font-semibold">danışan</div>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-purple-600" />
                      </div>
                    </button>
                  );
                })}
          </div>
        </div>
      </div>
    </div>
  );
};
