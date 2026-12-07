import { ProvinceData } from '../types';
import { TURKEY_PROVINCES } from './mockData';

export type AddictionTypeKey = 'tutun' | 'alkol' | 'madde' | 'kumar' | 'internet';

export type YedamPeriodKey = '2026_all' | 'son_6_ay' | 'son_3_ay' | 'bu_ay';

export interface AddictionMeta {
  key: AddictionTypeKey;
  label: string;
  shortLabel: string;
  barBg: string;
  firstTimeBarBg: string;
  badgeBg: string;
  borderClass: string;
  textClass: string;
  softBg: string;
}

export const ADDICTION_TYPES: AddictionMeta[] = [
  {
    key: 'tutun',
    label: 'Tütün Bağımlılığı',
    shortLabel: 'Tütün',
    barBg: 'bg-purple-600',
    firstTimeBarBg: 'bg-purple-500',
    badgeBg: 'bg-purple-100 text-purple-800 border-purple-200',
    borderClass: 'border-purple-200/80',
    textClass: 'text-purple-700',
    softBg: 'bg-purple-50/60',
  },
  {
    key: 'alkol',
    label: 'Alkol Bağımlılığı',
    shortLabel: 'Alkol',
    barBg: 'bg-indigo-600',
    firstTimeBarBg: 'bg-indigo-500',
    badgeBg: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    borderClass: 'border-indigo-200/80',
    textClass: 'text-indigo-700',
    softBg: 'bg-indigo-50/60',
  },
  {
    key: 'madde',
    label: 'Madde Bağımlılığı',
    shortLabel: 'Madde',
    barBg: 'bg-amber-600',
    firstTimeBarBg: 'bg-amber-500',
    badgeBg: 'bg-amber-100 text-amber-800 border-amber-200',
    borderClass: 'border-amber-200/80',
    textClass: 'text-amber-700',
    softBg: 'bg-amber-50/60',
  },
  {
    key: 'kumar',
    label: 'Kumar Bağımlılığı',
    shortLabel: 'Kumar',
    barBg: 'bg-rose-600',
    firstTimeBarBg: 'bg-rose-500',
    badgeBg: 'bg-rose-100 text-rose-800 border-rose-200',
    borderClass: 'border-rose-200/80',
    textClass: 'text-rose-700',
    softBg: 'bg-rose-50/60',
  },
  {
    key: 'internet',
    label: 'İnternet Bağımlılığı',
    shortLabel: 'İnternet',
    barBg: 'bg-emerald-600',
    firstTimeBarBg: 'bg-emerald-500',
    badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    borderClass: 'border-emerald-200/80',
    textClass: 'text-emerald-700',
    softBg: 'bg-emerald-50/60',
  },
];

export const YEDAM_PERIOD_OPTIONS: {
  id: YedamPeriodKey;
  label: string;
  factor: number;
  workdayFactor: number;
}[] = [
  { id: '2026_all', label: 'Tüm Yıl 2026', factor: 1, workdayFactor: 1 },
  { id: 'son_6_ay', label: 'Son 6 Ay', factor: 0.54, workdayFactor: 0.51 },
  { id: 'son_3_ay', label: 'Son 3 Ay', factor: 0.28, workdayFactor: 0.26 },
  { id: 'bu_ay', label: 'Bu Ay', factor: 0.095, workdayFactor: 0.088 },
];

export interface AddictionCount {
  toplam: number;
  ilkKez: number;
  tekrar: number;
}

export interface YedamOperationalMetrics {
  // Görüşme ve Verimlilik Verileri
  toplamGorusmeSayisi: number;
  bireyselKlinikGorusme: number;
  aileGorusmeSayisi: number;
  sosyalHizmetGorusmeSayisi: number;
  psikologAktifCalismaGunu: number;
  psikologGunlukOrtDanisan: number;

  // Tanıtım ve İş Birliği Verileri
  yedamTanitimSayisi: number;
  kurumIsbirligiZiyareti: number;

  // Atölye ve Etkinlik Verileri
  atolyeCalismasiSayisi: number;
  yeniYasamEtkinligiSayisi: number;
}

export interface ProvinceYedamStats {
  provinceId: string;
  provinceName: string;
  plate: number;
  region: string;
  yedamCount: number;
  toplamDanisan: number;
  ilkKezBasvuran: number;
  tekrarBasvuran: number;
  bagimliliklar: Record<AddictionTypeKey, AddictionCount>;
  operasyon: YedamOperationalMetrics;
}

const MAJOR_CITY_MULTIPLIER: Record<string, number> = {
  istanbul: 2.35,
  ankara: 1.95,
  izmir: 1.85,
  bursa: 1.55,
  antalya: 1.5,
  adana: 1.45,
  gaziantep: 1.4,
  konya: 1.38,
  kocaeli: 1.35,
  mersin: 1.3,
  diyarbakir: 1.28,
  kayseri: 1.25,
  samsun: 1.22,
  eskisehir: 1.2,
  sanliurfa: 1.18,
  tekirdag: 1.16,
  hatay: 1.15,
  sakarya: 1.14,
  denizli: 1.12,
  trabzon: 1.12,
};

const EMPTY_OPERASYON: YedamOperationalMetrics = {
  toplamGorusmeSayisi: 0,
  bireyselKlinikGorusme: 0,
  aileGorusmeSayisi: 0,
  sosyalHizmetGorusmeSayisi: 0,
  psikologAktifCalismaGunu: 0,
  psikologGunlukOrtDanisan: 0,
  yedamTanitimSayisi: 0,
  kurumIsbirligiZiyareti: 0,
  atolyeCalismasiSayisi: 0,
  yeniYasamEtkinligiSayisi: 0,
};

let activeYedamSeed = 0;

function computeProvinceYedamAnnual(province: ProvinceData): ProvinceYedamStats {
  const yedamCount = province.yedamCount || 0;
  if (yedamCount <= 0) {
    const empty: AddictionCount = { toplam: 0, ilkKez: 0, tekrar: 0 };
    return {
      provinceId: province.id,
      provinceName: province.name,
      plate: province.plate,
      region: province.region,
      yedamCount: 0,
      toplamDanisan: 0,
      ilkKezBasvuran: 0,
      tekrarBasvuran: 0,
      bagimliliklar: {
        tutun: { ...empty },
        alkol: { ...empty },
        madde: { ...empty },
        kumar: { ...empty },
        internet: { ...empty },
      },
      operasyon: { ...EMPTY_OPERASYON },
    };
  }

  // Deterministic base volume per province scaled by YEDAM count and metropolitan weight
  const sumReported = (province.yedamlar || []).reduce(
    (acc, y) => acc + (y.basvuruSayisi || 420),
    0
  );
  const baseFromCenters = sumReported > 0 ? sumReported : yedamCount * 430;
  const cityMult = MAJOR_CITY_MULTIPLIER[province.id] || 0.92 + ((province.plate * 7) % 19) * 0.014;
  const randVolumeMult =
    activeYedamSeed > 0
      ? 0.68 + (((activeYedamSeed * 31 + province.plate * 17 + province.name.length * 13) % 72) / 100)
      : 1;
  const toplamDanisan = Math.max(40, Math.round(baseFromCenters * cityMult * randVolumeMult));

  // Deterministic slight regional/city variations in addiction shares (always summing to 1.0)
  const seed = (province.plate * 13 + province.name.length * 5 + activeYedamSeed * 19) % 100;
  const rawWeights = {
    tutun: 0.36 + ((seed % 9) - 4) * 0.015,
    alkol: 0.22 + (((seed + 3) % 9) - 4) * 0.012,
    madde: 0.19 + (((seed + 5) % 9) - 4) * 0.012,
    kumar: 0.14 + (((seed + 2) % 7) - 3) * 0.01,
    internet: 0.09 + (((seed + 4) % 7) - 3) * 0.008,
  };
  const weightSum =
    rawWeights.tutun + rawWeights.alkol + rawWeights.madde + rawWeights.kumar + rawWeights.internet;

  const alkolToplam = Math.round((toplamDanisan * rawWeights.alkol) / weightSum);
  const maddeToplam = Math.round((toplamDanisan * rawWeights.madde) / weightSum);
  const kumarToplam = Math.round((toplamDanisan * rawWeights.kumar) / weightSum);
  const internetToplam = Math.round((toplamDanisan * rawWeights.internet) / weightSum);
  const tutunToplam = Math.max(
    0,
    toplamDanisan - alkolToplam - maddeToplam - kumarToplam - internetToplam
  );

  const firstTimeRates: Record<AddictionTypeKey, number> = {
    tutun: 0.69 + ((seed % 5) - 2) * 0.008,
    alkol: 0.61 + ((seed % 5) - 2) * 0.008,
    madde: 0.56 + ((seed % 5) - 2) * 0.008,
    kumar: 0.72 + ((seed % 5) - 2) * 0.008,
    internet: 0.75 + ((seed % 5) - 2) * 0.008,
  };

  const makeCount = (total: number, key: AddictionTypeKey): AddictionCount => {
    const ilkKez = Math.min(total, Math.max(0, Math.round(total * firstTimeRates[key])));
    return {
      toplam: total,
      ilkKez,
      tekrar: total - ilkKez,
    };
  };

  const bagimliliklar: Record<AddictionTypeKey, AddictionCount> = {
    tutun: makeCount(tutunToplam, 'tutun'),
    alkol: makeCount(alkolToplam, 'alkol'),
    madde: makeCount(maddeToplam, 'madde'),
    kumar: makeCount(kumarToplam, 'kumar'),
    internet: makeCount(internetToplam, 'internet'),
  };

  const ilkKezBasvuran =
    bagimliliklar.tutun.ilkKez +
    bagimliliklar.alkol.ilkKez +
    bagimliliklar.madde.ilkKez +
    bagimliliklar.kumar.ilkKez +
    bagimliliklar.internet.ilkKez;

  // Görüşme ve Verimlilik Verileri
  const bireyselFactor = 3.25 + ((seed % 9) - 4) * 0.08;
  const aileFactor = 0.56 + (((seed + 2) % 7) - 3) * 0.025;
  const sosyalFactor = 0.72 + (((seed + 4) % 7) - 3) * 0.03;

  const bireyselKlinikGorusme = Math.round(toplamDanisan * bireyselFactor);
  const aileGorusmeSayisi = Math.round(toplamDanisan * aileFactor);
  const sosyalHizmetGorusmeSayisi = Math.round(toplamDanisan * sosyalFactor);
  const toplamGorusmeSayisi =
    bireyselKlinikGorusme + aileGorusmeSayisi + sosyalHizmetGorusmeSayisi;

  // Active psychologist working days calibrated so daily average is realistically ~4.8 - 6.1 clients/day
  const targetDailyAvg = 5.15 + ((seed % 11) - 5) * 0.14;
  const psikologAktifCalismaGunu = Math.max(
    yedamCount * 210,
    Math.round((bireyselKlinikGorusme + aileGorusmeSayisi * 0.35) / targetDailyAvg)
  );
  const psikologGunlukOrtDanisan =
    psikologAktifCalismaGunu > 0
      ? Number(((bireyselKlinikGorusme + aileGorusmeSayisi * 0.35) / psikologAktifCalismaGunu).toFixed(2))
      : 0;

  // Tanıtım ve İş Birliği Verileri
  const yedamTanitimSayisi = Math.round(
    yedamCount * (28 + (seed % 15)) * (cityMult > 1.3 ? 1.25 : 1)
  );
  const kurumIsbirligiZiyareti = Math.round(
    yedamCount * (21 + ((seed + 5) % 12)) * (cityMult > 1.3 ? 1.2 : 1)
  );

  // Atölye ve Etkinlik Verileri
  const atolyeCalismasiSayisi = Math.round(
    yedamCount * (36 + ((seed + 3) % 18)) * (cityMult > 1.3 ? 1.28 : 1)
  );
  const yeniYasamEtkinligiSayisi = Math.round(
    yedamCount * (12 + ((seed + 7) % 8)) * (cityMult > 1.3 ? 1.22 : 1)
  );

  return {
    provinceId: province.id,
    provinceName: province.name,
    plate: province.plate,
    region: province.region,
    yedamCount,
    toplamDanisan,
    ilkKezBasvuran,
    tekrarBasvuran: toplamDanisan - ilkKezBasvuran,
    bagimliliklar,
    operasyon: {
      toplamGorusmeSayisi,
      bireyselKlinikGorusme,
      aileGorusmeSayisi,
      sosyalHizmetGorusmeSayisi,
      psikologAktifCalismaGunu,
      psikologGunlukOrtDanisan,
      yedamTanitimSayisi,
      kurumIsbirligiZiyareti,
      atolyeCalismasiSayisi,
      yeniYasamEtkinligiSayisi,
    },
  };
}

function scaleProvinceStats(
  stats: ProvinceYedamStats,
  factor: number,
  workdayFactor: number
): ProvinceYedamStats {
  if (factor === 1 || stats.toplamDanisan === 0) return stats;

  const scaleBucket = (b: AddictionCount): AddictionCount => {
    const toplam = Math.round(b.toplam * factor);
    const ilkKez = Math.min(toplam, Math.round(b.ilkKez * factor));
    return { toplam, ilkKez, tekrar: toplam - ilkKez };
  };

  const bagimliliklar: Record<AddictionTypeKey, AddictionCount> = {
    tutun: scaleBucket(stats.bagimliliklar.tutun),
    alkol: scaleBucket(stats.bagimliliklar.alkol),
    madde: scaleBucket(stats.bagimliliklar.madde),
    kumar: scaleBucket(stats.bagimliliklar.kumar),
    internet: scaleBucket(stats.bagimliliklar.internet),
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

  const bireyselKlinikGorusme = Math.round(stats.operasyon.bireyselKlinikGorusme * factor);
  const aileGorusmeSayisi = Math.round(stats.operasyon.aileGorusmeSayisi * factor);
  const sosyalHizmetGorusmeSayisi = Math.round(stats.operasyon.sosyalHizmetGorusmeSayisi * factor);
  const toplamGorusmeSayisi =
    bireyselKlinikGorusme + aileGorusmeSayisi + sosyalHizmetGorusmeSayisi;
  const psikologAktifCalismaGunu = Math.max(
    1,
    Math.round(stats.operasyon.psikologAktifCalismaGunu * workdayFactor)
  );
  const psikologGunlukOrtDanisan = Number(
    ((bireyselKlinikGorusme + aileGorusmeSayisi * 0.35) / psikologAktifCalismaGunu).toFixed(2)
  );

  return {
    ...stats,
    toplamDanisan,
    ilkKezBasvuran,
    tekrarBasvuran: toplamDanisan - ilkKezBasvuran,
    bagimliliklar,
    operasyon: {
      toplamGorusmeSayisi,
      bireyselKlinikGorusme,
      aileGorusmeSayisi,
      sosyalHizmetGorusmeSayisi,
      psikologAktifCalismaGunu,
      psikologGunlukOrtDanisan,
      yedamTanitimSayisi: Math.max(1, Math.round(stats.operasyon.yedamTanitimSayisi * factor)),
      kurumIsbirligiZiyareti: Math.max(
        1,
        Math.round(stats.operasyon.kurumIsbirligiZiyareti * factor)
      ),
      atolyeCalismasiSayisi: Math.max(
        1,
        Math.round(stats.operasyon.atolyeCalismasiSayisi * factor)
      ),
      yeniYasamEtkinligiSayisi: Math.max(
        1,
        Math.round(stats.operasyon.yeniYasamEtkinligiSayisi * factor)
      ),
    },
  };
}

// Precompute annual stats for all provinces once (recomputed when global randomize seed changes)
export const ALL_PROVINCE_YEDAM_STATS: ProvinceYedamStats[] = TURKEY_PROVINCES.map((p) =>
  computeProvinceYedamAnnual(p)
);

const PROVINCE_YEDAM_MAP: Record<string, ProvinceYedamStats> = ALL_PROVINCE_YEDAM_STATS.reduce(
  (acc, item) => {
    acc[item.provinceId] = item;
    return acc;
  },
  {} as Record<string, ProvinceYedamStats>
);

export function setYedamRandomSeed(seed: number): void {
  activeYedamSeed = seed;
  ALL_PROVINCE_YEDAM_STATS.length = 0;
  for (const key of Object.keys(PROVINCE_YEDAM_MAP)) {
    delete PROVINCE_YEDAM_MAP[key];
  }
  for (const prov of TURKEY_PROVINCES) {
    const stat = computeProvinceYedamAnnual(prov);
    ALL_PROVINCE_YEDAM_STATS.push(stat);
    PROVINCE_YEDAM_MAP[stat.provinceId] = stat;
  }
}

export function getYedamStatsForProvince(
  province: ProvinceData,
  period: YedamPeriodKey = '2026_all'
): ProvinceYedamStats {
  const base = PROVINCE_YEDAM_MAP[province.id] || computeProvinceYedamAnnual(province);
  const opt = YEDAM_PERIOD_OPTIONS.find((p) => p.id === period) || YEDAM_PERIOD_OPTIONS[0];
  return scaleProvinceStats(base, opt.factor, opt.workdayFactor);
}

export interface AggregatedYedamStats {
  toplamDanisan: number;
  ilkKezBasvuran: number;
  tekrarBasvuran: number;
  ilkKezOrani: number;
  merkezSayisi: number;
  ilSayisi: number;
  bagimliliklar: Record<AddictionTypeKey, AddictionCount>;
  operasyon: YedamOperationalMetrics;
  provinces: ProvinceYedamStats[];
}

export function getAggregatedYedamStats(options?: {
  region?: string;
  period?: YedamPeriodKey;
}): AggregatedYedamStats {
  const region = options?.region || 'all';
  const period = options?.period || '2026_all';
  const opt = YEDAM_PERIOD_OPTIONS.find((p) => p.id === period) || YEDAM_PERIOD_OPTIONS[0];

  const filtered = ALL_PROVINCE_YEDAM_STATS.filter((p) => {
    if (p.yedamCount <= 0) return false;
    if (region !== 'all' && p.region !== region) return false;
    return true;
  }).map((p) => scaleProvinceStats(p, opt.factor, opt.workdayFactor));

  const bagimliliklar: Record<AddictionTypeKey, AddictionCount> = {
    tutun: { toplam: 0, ilkKez: 0, tekrar: 0 },
    alkol: { toplam: 0, ilkKez: 0, tekrar: 0 },
    madde: { toplam: 0, ilkKez: 0, tekrar: 0 },
    kumar: { toplam: 0, ilkKez: 0, tekrar: 0 },
    internet: { toplam: 0, ilkKez: 0, tekrar: 0 },
  };

  let toplamDanisan = 0;
  let ilkKezBasvuran = 0;
  let tekrarBasvuran = 0;
  let merkezSayisi = 0;

  let toplamGorusmeSayisi = 0;
  let bireyselKlinikGorusme = 0;
  let aileGorusmeSayisi = 0;
  let sosyalHizmetGorusmeSayisi = 0;
  let psikologAktifCalismaGunu = 0;
  let yedamTanitimSayisi = 0;
  let kurumIsbirligiZiyareti = 0;
  let atolyeCalismasiSayisi = 0;
  let yeniYasamEtkinligiSayisi = 0;

  for (const item of filtered) {
    toplamDanisan += item.toplamDanisan;
    ilkKezBasvuran += item.ilkKezBasvuran;
    tekrarBasvuran += item.tekrarBasvuran;
    merkezSayisi += item.yedamCount;

    toplamGorusmeSayisi += item.operasyon.toplamGorusmeSayisi;
    bireyselKlinikGorusme += item.operasyon.bireyselKlinikGorusme;
    aileGorusmeSayisi += item.operasyon.aileGorusmeSayisi;
    sosyalHizmetGorusmeSayisi += item.operasyon.sosyalHizmetGorusmeSayisi;
    psikologAktifCalismaGunu += item.operasyon.psikologAktifCalismaGunu;
    yedamTanitimSayisi += item.operasyon.yedamTanitimSayisi;
    kurumIsbirligiZiyareti += item.operasyon.kurumIsbirligiZiyareti;
    atolyeCalismasiSayisi += item.operasyon.atolyeCalismasiSayisi;
    yeniYasamEtkinligiSayisi += item.operasyon.yeniYasamEtkinligiSayisi;

    for (const meta of ADDICTION_TYPES) {
      bagimliliklar[meta.key].toplam += item.bagimliliklar[meta.key].toplam;
      bagimliliklar[meta.key].ilkKez += item.bagimliliklar[meta.key].ilkKez;
      bagimliliklar[meta.key].tekrar += item.bagimliliklar[meta.key].tekrar;
    }
  }

  const ilkKezOrani = toplamDanisan > 0 ? (ilkKezBasvuran / toplamDanisan) * 100 : 0;
  const psikologGunlukOrtDanisan =
    psikologAktifCalismaGunu > 0
      ? Number(
          ((bireyselKlinikGorusme + aileGorusmeSayisi * 0.35) / psikologAktifCalismaGunu).toFixed(2)
        )
      : 0;

  return {
    toplamDanisan,
    ilkKezBasvuran,
    tekrarBasvuran,
    ilkKezOrani,
    merkezSayisi,
    ilSayisi: filtered.length,
    bagimliliklar,
    operasyon: {
      toplamGorusmeSayisi,
      bireyselKlinikGorusme,
      aileGorusmeSayisi,
      sosyalHizmetGorusmeSayisi,
      psikologAktifCalismaGunu,
      psikologGunlukOrtDanisan,
      yedamTanitimSayisi,
      kurumIsbirligiZiyareti,
      atolyeCalismasiSayisi,
      yeniYasamEtkinligiSayisi,
    },
    provinces: [...filtered].sort((a, b) => b.toplamDanisan - a.toplamDanisan),
  };
}
