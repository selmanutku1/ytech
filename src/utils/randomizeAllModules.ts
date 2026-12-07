import {
  CAMP_CENTERS,
  CINSIYET_DAGILIMI,
  COMPANIES_DATA,
  FIRMA_DAGILIMI,
  MEDENI_DURUM,
  OGRENIM_DURUMU,
  SUMMARY_STATS,
  TURKEY_PROVINCES,
} from '../data/mockData';
import { setDistrictsRandomSeed } from '../data/turkeyDistrictsData';
import { setYedamRandomSeed } from '../data/yedamDanisanData';
import { setGencYesilayRandomSeed } from '../data/gencYesilayData';
import { setBagisRandomSeed } from '../data/bagisSponsorlukData';
import { ProvinceData } from '../types';
import { jitterFloat, jitterInt, seededFloat } from './dataRandomizer';

// Pristine initial snapshots so repeated clicks always vary realistically around original baselines
const INITIAL_PROVINCES = TURKEY_PROVINCES.map((p) => ({
  subeCount: p.subeCount,
  yedamCount: p.yedamCount,
  rehapCount: p.rehapCount,
  genclikCount: p.genclikCount,
  kampCount: p.kampCount || 0,
  tasinmazCount: p.tasinmazCount,
  total: p.total,
  yedamBasvurular: (p.yedamlar || []).map((y) => y.basvuruSayisi || 420),
}));

const INITIAL_FIRMA = FIRMA_DAGILIMI.map((s) => s.value);
const INITIAL_OGRENIM = OGRENIM_DURUMU.map((s) => s.value);
const INITIAL_CINSIYET = CINSIYET_DAGILIMI.map((s) => s.value);
const INITIAL_MEDENI = MEDENI_DURUM.map((s) => s.value);

const INITIAL_CAMP_CENTERS = CAMP_CENTERS.map((c) => ({
  capacity: c.capacity,
  tentCapacity: c.tentCapacity,
  donemler: c.donemler.map((d) => d.kontenjan),
}));

const INITIAL_COMPANIES: Record<
  string,
  {
    personelSayisi: number;
    ciroNum: number;
    aktifProjeler: number;
    deptCounts: number[];
    projProgress: number[];
  }
> = {};

for (const key of Object.keys(COMPANIES_DATA)) {
  const c = COMPANIES_DATA[key];
  const parsedCiro = parseFloat((c.ciro || '50').replace(/[^\d.,]/g, '').replace(',', '.')) || 50;
  INITIAL_COMPANIES[key] = {
    personelSayisi: c.personelSayisi,
    ciroNum: parsedCiro,
    aktifProjeler: c.aktifProjeler,
    deptCounts: c.departmanlar.map((d) => d.count),
    projProgress: c.projeler.map((p) => p.progress),
  };
}

/**
 * Randomizes EVERY shared data module across the entire application in a mathematically
 * coherent way using `seed`, returning a fresh shallow-cloned `ProvinceData[]` array for React state.
 */
export function randomizeAllDataModules(seed: number): ProvinceData[] {
  // 1. Randomize all 82 provinces in-place + create fresh references for React state
  let sumSube = 0;
  let sumYedam = 0;
  let sumRehap = 0;
  let sumGenclik = 0;
  let sumKamp = 0;
  let sumTasinmaz = 0;

  const updatedProvinces: ProvinceData[] = TURKEY_PROVINCES.map((prov, idx) => {
    const base = INITIAL_PROVINCES[idx];
    const r1 = seededFloat(seed, `prov_sube_${prov.id}`);
    const r2 = seededFloat(seed, `prov_yedam_${prov.id}`);
    const r3 = seededFloat(seed, `prov_rehap_${prov.id}`);
    const r4 = seededFloat(seed, `prov_genclik_${prov.id}`);

    const subeCount =
      base.subeCount > 0
        ? Math.max(1, jitterInt(base.subeCount, seed, `sube_${prov.id}`, 0.5, 1.9, 1))
        : r1 > 0.72
          ? 1
          : 0;

    const yedamCount =
      base.yedamCount > 0
        ? Math.max(1, jitterInt(base.yedamCount, seed, `yedam_${prov.id}`, 0.6, 1.8, 1))
        : r2 > 0.8
          ? 1
          : 0;

    const rehapCount =
      base.rehapCount > 0
        ? (r3 > 0.3 ? Math.max(1, Math.round(base.rehapCount * (0.8 + r3 * 0.9))) : 1)
        : r3 > 0.94
          ? 1
          : 0;

    const genclikCount =
      base.genclikCount > 0
        ? Math.max(1, Math.round(base.genclikCount * (0.7 + r4 * 1.1)))
        : r4 > 0.91
          ? 1
          : 0;

    const kampCount = base.kampCount;
    const tasinmazCount = Math.max(
      1,
      jitterInt(Math.max(2, base.tasinmazCount), seed, `tasinmaz_${prov.id}`, 0.5, 1.75, 1)
    );

    const total = subeCount + yedamCount + rehapCount + genclikCount + kampCount + tasinmazCount;

    // Update underlying YEDAM application counts inside province
    if (prov.yedamlar && prov.yedamlar.length > 0) {
      prov.yedamlar.forEach((y, yIdx) => {
        const baseApp = base.yedamBasvurular[yIdx] || 420;
        y.basvuruSayisi = jitterInt(baseApp, seed, `yedam_app_${prov.id}_${yIdx}`, 0.65, 1.42, 80);
      });
    }

    // Mutate TURKEY_PROVINCES item in-place so all module-level lookups stay in sync
    prov.subeCount = subeCount;
    prov.yedamCount = yedamCount;
    prov.rehapCount = rehapCount;
    prov.genclikCount = genclikCount;
    prov.tasinmazCount = tasinmazCount;
    prov.total = Math.max(1, total);

    sumSube += subeCount;
    sumYedam += yedamCount;
    sumRehap += rehapCount;
    sumGenclik += genclikCount;
    sumKamp += kampCount;
    sumTasinmaz += tasinmazCount;

    return { ...prov };
  });

  // 2. Sync SUMMARY_STATS
  SUMMARY_STATS.sube.count = sumSube;
  SUMMARY_STATS.yedam.count = sumYedam;
  SUMMARY_STATS.rehab.count = sumRehap;
  SUMMARY_STATS.genclik.count = sumGenclik;
  SUMMARY_STATS.kamp.count = Math.max(2, sumKamp);
  SUMMARY_STATS.tasinmaz.count = sumTasinmaz;
  SUMMARY_STATS.tumu.count = sumSube + sumYedam + sumRehap + sumGenclik + Math.max(2, sumKamp);

  // 3. Randomize HR Donut Charts (keeping total personnel coherent across all 4 charts!)
  FIRMA_DAGILIMI.forEach((seg, i) => {
    seg.value = jitterInt(INITIAL_FIRMA[i], seed, `firma_${i}`, 0.72, 1.34, 25);
  });
  const totalPersonnel = FIRMA_DAGILIMI.reduce((acc, s) => acc + s.value, 0);

  const scaleSegmentsToTotal = (segments: { value: number }[], originals: number[], prefix: string) => {
    const raw = originals.map((v, i) => jitterInt(v, seed, `${prefix}_${i}`, 0.7, 1.35, 10));
    const rawSum = raw.reduce((a, b) => a + b, 0) || 1;
    let allocated = 0;
    segments.forEach((seg, i) => {
      if (i === segments.length - 1) {
        seg.value = Math.max(10, totalPersonnel - allocated);
      } else {
        const val = Math.max(10, Math.round((raw[i] / rawSum) * totalPersonnel));
        seg.value = val;
        allocated += val;
      }
    });
  };

  scaleSegmentsToTotal(OGRENIM_DURUMU, INITIAL_OGRENIM, 'ogrenim');
  scaleSegmentsToTotal(CINSIYET_DAGILIMI, INITIAL_CINSIYET, 'cinsiyet');
  scaleSegmentsToTotal(MEDENI_DURUM, INITIAL_MEDENI, 'medeni');

  // 4. Randomize CAMP_CENTERS
  CAMP_CENTERS.forEach((camp, cIdx) => {
    const base = INITIAL_CAMP_CENTERS[cIdx];
    camp.capacity = jitterInt(base.capacity, seed, `camp_cap_${cIdx}`, 0.8, 1.3, 120);
    if (base.tentCapacity !== undefined) {
      camp.tentCapacity = jitterInt(base.tentCapacity, seed, `camp_tent_${cIdx}`, 0.8, 1.35, 150);
    }
    camp.donemler.forEach((d, dIdx) => {
      d.kontenjan = jitterInt(base.donemler[dIdx], seed, `camp_donem_${cIdx}_${dIdx}`, 0.78, 1.25, 100);
    });
  });

  // 5. Randomize COMPANIES_DATA (Danışmanlık, Spor A.Ş., Teknoloji A.Ş.)
  for (const key of Object.keys(COMPANIES_DATA)) {
    const c = COMPANIES_DATA[key];
    const base = INITIAL_COMPANIES[key];
    if (!base) continue;

    let deptSum = 0;
    c.departmanlar.forEach((dept, dIdx) => {
      dept.count = jitterInt(base.deptCounts[dIdx], seed, `comp_dept_${key}_${dIdx}`, 0.72, 1.38, 6);
      deptSum += dept.count;
    });
    c.personelSayisi = deptSum;

    const nextCiro = jitterFloat(base.ciroNum, seed, `comp_ciro_${key}`, 0.72, 1.38, 1, 12);
    c.ciro = `${nextCiro.toFixed(1)} Milyon ₺`;
    c.aktifProjeler = jitterInt(base.aktifProjeler, seed, `comp_proj_${key}`, 0.7, 1.45, 5);

    c.projeler.forEach((proj, pIdx) => {
      const baseProg = base.projProgress[pIdx];
      proj.progress =
        baseProg >= 100
          ? 100
          : Math.min(98, Math.max(25, jitterInt(baseProg, seed, `comp_prog_${key}_${pIdx}`, 0.75, 1.22, 25)));
    });
  }

  // 6. Update Districts, YEDAM, and Genç Yeşilay data modules
  setDistrictsRandomSeed(seed);
  setYedamRandomSeed(seed);
  setGencYesilayRandomSeed(seed);
  setBagisRandomSeed(seed);

  return updatedProvinces;
}
