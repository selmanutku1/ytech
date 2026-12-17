import React, { useMemo, useState } from 'react';
import { ArrowLeftRight, Building2, CalendarRange, Globe, MapPin } from 'lucide-react';
import { ProvinceData } from '../../types';
import { getYedamStatsForProvince, YedamPeriodKey, YEDAM_PERIOD_OPTIONS } from '../../data/yedamDanisanData';
import { getGencYesilayForProvince } from '../../data/gencYesilayData';
import {
  UYEF_COUNTRIES,
  UYEF_CONTINENT_ORDER,
  getUyefCountryStats,
} from '../../data/uyefCountriesData';
import { TURKEY_REGIONS } from './reportTypes';

type CompareAxis = 'province' | 'region' | 'uyef_country' | 'uyef_continent' | 'period_compare';

interface CompareMetricRow {
  label: string;
  unit?: string;
  leftVal: number;
  rightVal: number;
  isDecimal?: boolean;
}

interface RaporKarsilastirmaPanelProps {
  provinces: ProvinceData[];
  period: YedamPeriodKey;
  randomSeed: number;
  defaultAxis?: CompareAxis;
}

export const RaporKarsilastirmaPanel: React.FC<RaporKarsilastirmaPanelProps> = ({
  provinces,
  period,
  randomSeed,
  defaultAxis = 'province',
}) => {
  const [axis, setAxis] = useState<CompareAxis>(defaultAxis);
  const [leftProvinceId, setLeftProvinceId] = useState<string>('istanbul');
  const [rightProvinceId, setRightProvinceId] = useState<string>('ankara');
  const [leftRegion, setLeftRegion] = useState<string>('Marmara');
  const [rightRegion, setRightRegion] = useState<string>('İç Anadolu');
  const [leftCountryId, setLeftCountryId] = useState<string>('turkiye');
  const [rightCountryId, setRightCountryId] = useState<string>('azerbaycan');
  const [leftContinent, setLeftContinent] = useState<string>('Avrupa');
  const [rightContinent, setRightContinent] = useState<string>('Asya');
  const [leftPeriodId, setLeftPeriodId] = useState<YedamPeriodKey>('2026_all');
  const [rightPeriodId, setRightPeriodId] = useState<YedamPeriodKey>('son_6_ay');

  const periodFactor = useMemo(
    () => YEDAM_PERIOD_OPTIONS.find((p) => p.id === period)?.factor ?? 1,
    [period]
  );

  const sortedProvinces = useMemo(
    () => [...provinces].sort((a, b) => a.name.localeCompare(b.name, 'tr')),
    [provinces]
  );

  const sortedCountries = useMemo(
    () => [...UYEF_COUNTRIES].sort((a, b) => a.name.localeCompare(b.name, 'tr')),
    []
  );

  const handleSwap = () => {
    if (axis === 'province') {
      setLeftProvinceId(rightProvinceId);
      setRightProvinceId(leftProvinceId);
    } else if (axis === 'region') {
      setLeftRegion(rightRegion);
      setRightRegion(leftRegion);
    } else if (axis === 'uyef_country') {
      setLeftCountryId(rightCountryId);
      setRightCountryId(leftCountryId);
    } else if (axis === 'uyef_continent') {
      setLeftContinent(rightContinent);
      setRightContinent(leftContinent);
    } else {
      setLeftPeriodId(rightPeriodId);
      setRightPeriodId(leftPeriodId);
    }
  };

  const comparison = useMemo<{
    leftName: string;
    leftSub: string;
    rightName: string;
    rightSub: string;
    rows: CompareMetricRow[];
  }>(() => {
    if (axis === 'province') {
      const pA = provinces.find((p) => p.id === leftProvinceId) || provinces[0];
      const pB = provinces.find((p) => p.id === rightProvinceId) || provinces[1] || provinces[0];
      const yA = getYedamStatsForProvince(pA, period);
      const yB = getYedamStatsForProvince(pB, period);
      const gA = getGencYesilayForProvince(pA.id);
      const gB = getGencYesilayForProvince(pB.id);

      return {
        leftName: pA.name,
        leftSub: `${pA.region} · Plaka ${pA.plate || 'KKTC'}`,
        rightName: pB.name,
        rightSub: `${pB.region} · Plaka ${pB.plate || 'KKTC'}`,
        rows: [
          { label: 'Şube Sayısı', leftVal: pA.subeCount, rightVal: pB.subeCount },
          { label: 'YEDAM Merkezi', leftVal: pA.yedamCount, rightVal: pB.yedamCount },
          { label: 'YEDAM Toplam Danışan', leftVal: yA.toplamDanisan, rightVal: yB.toplamDanisan },
          { label: 'İlk Kez Başvuran Danışan', leftVal: yA.ilkKezBasvuran, rightVal: yB.ilkKezBasvuran },
          {
            label: 'Toplam Klinik Görüşme',
            leftVal: yA.operasyon.toplamGorusmeSayisi,
            rightVal: yB.operasyon.toplamGorusmeSayisi,
          },
          {
            label: 'Psikolog Günlük Ort. Danışan',
            leftVal: yA.operasyon.psikologGunlukOrtDanisan,
            rightVal: yB.operasyon.psikologGunlukOrtDanisan,
            isDecimal: true,
          },
          { label: 'Genç Yeşilay Topluluğu (Üni+Lise)', leftVal: gA.total, rightVal: gB.total },
          { label: 'Aktif Genç Gönüllü', leftVal: gA.aktifGenc, rightVal: gB.aktifGenc },
          { label: 'Taşınmaz Sayısı', leftVal: pA.tasinmazCount, rightVal: pB.tasinmazCount },
        ],
      };
    }

    if (axis === 'region') {
      const aggregateRegion = (reg: string) => {
        const list = provinces.filter((p) => p.region === reg);
        let sube = 0;
        let yedam = 0;
        let danisan = 0;
        let gorusme = 0;
        let gencTotal = 0;
        let aktifGenc = 0;
        let tasinmaz = 0;

        for (const p of list) {
          sube += p.subeCount;
          yedam += p.yedamCount;
          tasinmaz += p.tasinmazCount;
          const y = getYedamStatsForProvince(p, period);
          danisan += y.toplamDanisan;
          gorusme += y.operasyon.toplamGorusmeSayisi;
          const g = getGencYesilayForProvince(p.id);
          gencTotal += g.total;
          aktifGenc += g.aktifGenc;
        }
        return { ilCount: list.length, sube, yedam, danisan, gorusme, gencTotal, aktifGenc, tasinmaz };
      };

      const a = aggregateRegion(leftRegion);
      const b = aggregateRegion(rightRegion);
      return {
        leftName: leftRegion,
        leftSub: `${a.ilCount} İl Kapsamı`,
        rightName: rightRegion,
        rightSub: `${b.ilCount} İl Kapsamı`,
        rows: [
          { label: 'Kapsanan İl Sayısı', leftVal: a.ilCount, rightVal: b.ilCount },
          { label: 'Toplam Şube', leftVal: a.sube, rightVal: b.sube },
          { label: 'YEDAM Merkezi', leftVal: a.yedam, rightVal: b.yedam },
          { label: 'YEDAM Toplam Danışan', leftVal: a.danisan, rightVal: b.danisan },
          { label: 'Toplam Klinik Görüşme', leftVal: a.gorusme, rightVal: b.gorusme },
          { label: 'Genç Yeşilay Topluluğu', leftVal: a.gencTotal, rightVal: b.gencTotal },
          { label: 'Aktif Genç Üye', leftVal: a.aktifGenc, rightVal: b.aktifGenc },
          { label: 'Taşınmaz Varlığı', leftVal: a.tasinmaz, rightVal: b.tasinmaz },
        ],
      };
    }

    if (axis === 'uyef_country') {
      const cA = UYEF_COUNTRIES.find((c) => c.id === leftCountryId) || UYEF_COUNTRIES[0];
      const cB = UYEF_COUNTRIES.find((c) => c.id === rightCountryId) || UYEF_COUNTRIES[1];
      const sA = getUyefCountryStats(cA, randomSeed);
      const sB = getUyefCountryStats(cB, randomSeed);

      return {
        leftName: cA.name,
        leftSub: `${cA.continent} · Kuruluş ${cA.foundingYear}`,
        rightName: cB.name,
        rightSub: `${cB.continent} · Kuruluş ${cB.foundingYear}`,
        rows: [
          { label: 'Aktif Temsilci Sayısı', leftVal: sA.representatives, rightVal: sB.representatives },
          { label: 'Yerel Şube / Birim', leftVal: sA.localBranches, rightVal: sB.localBranches },
          {
            label: 'Dönem Faaliyet Hacmi',
            leftVal: Math.max(1, Math.round(sA.annualActivityVolume * periodFactor)),
            rightVal: Math.max(1, Math.round(sB.annualActivityVolume * periodFactor)),
          },
          { label: 'Gönüllü Ağı', leftVal: sA.volunteers, rightVal: sB.volunteers },
          { label: 'Uygulanan Program', leftVal: sA.programs, rightVal: sB.programs },
          {
            label: 'Dönem Erişilen Kişi',
            leftVal: Math.round(sA.annualReach * periodFactor),
            rightVal: Math.round(sB.annualReach * periodFactor),
          },
        ],
      };
    }

    if (axis === 'period_compare') {
      const pOptA = YEDAM_PERIOD_OPTIONS.find((p) => p.id === leftPeriodId) || YEDAM_PERIOD_OPTIONS[0];
      const pOptB = YEDAM_PERIOD_OPTIONS.find((p) => p.id === rightPeriodId) || YEDAM_PERIOD_OPTIONS[1] || YEDAM_PERIOD_OPTIONS[0];

      const aggPeriod = (pKey: YedamPeriodKey, factor: number) => {
        let danisan = 0;
        let ilkKez = 0;
        let gorusme = 0;
        let gunlukSum = 0;
        let etkinlik = 0;
        for (const prov of provinces) {
          const y = getYedamStatsForProvince(prov, pKey);
          danisan += y.toplamDanisan;
          ilkKez += y.ilkKezBasvuran;
          gorusme += y.operasyon.toplamGorusmeSayisi;
          gunlukSum += y.operasyon.psikologGunlukOrtDanisan;
          etkinlik += Math.round((prov.subeCount * 14 + 8) * factor);
        }
        let uyefActivity = 0;
        let uyefReach = 0;
        for (const c of UYEF_COUNTRIES) {
          const s = getUyefCountryStats(c, randomSeed);
          uyefActivity += Math.max(1, Math.round(s.annualActivityVolume * factor));
          uyefReach += Math.round(s.annualReach * factor);
        }
        const avgGunluk = provinces.length > 0 ? Number((gunlukSum / provinces.length).toFixed(2)) : 0;
        return { danisan, ilkKez, gorusme, avgGunluk, etkinlik, uyefActivity, uyefReach };
      };

      const a = aggPeriod(leftPeriodId, pOptA.factor);
      const b = aggPeriod(rightPeriodId, pOptB.factor);

      return {
        leftName: pOptA.label,
        leftSub: '81 İl + KKTC + 70 UYEF Ülkesi',
        rightName: pOptB.label,
        rightSub: '81 İl + KKTC + 70 UYEF Ülkesi',
        rows: [
          { label: 'YEDAM Toplam Danışan', leftVal: a.danisan, rightVal: b.danisan },
          { label: 'İlk Kez Başvuran Danışan', leftVal: a.ilkKez, rightVal: b.ilkKez },
          { label: 'Toplam Klinik Görüşme', leftVal: a.gorusme, rightVal: b.gorusme },
          { label: 'Psikolog Günlük Ort. Danışan', leftVal: a.avgGunluk, rightVal: b.avgGunluk, isDecimal: true },
          { label: 'Şube Saha Etkinlik Sayısı', leftVal: a.etkinlik, rightVal: b.etkinlik },
          { label: 'UYEF Uluslararası Faaliyet', leftVal: a.uyefActivity, rightVal: b.uyefActivity },
          { label: 'UYEF Küresel Kişi Erişimi', leftVal: a.uyefReach, rightVal: b.uyefReach },
        ],
      };
    }

    // uyef_continent
    const aggCont = (cont: string) => {
      const list = UYEF_COUNTRIES.filter((c) => c.continent === cont);
      let rep = 0;
      let branches = 0;
      let activity = 0;
      let volunteers = 0;
      let reach = 0;
      for (const c of list) {
        const s = getUyefCountryStats(c, randomSeed);
        rep += s.representatives;
        branches += s.localBranches;
        activity += Math.max(1, Math.round(s.annualActivityVolume * periodFactor));
        volunteers += s.volunteers;
        reach += Math.round(s.annualReach * periodFactor);
      }
      return { count: list.length, rep, branches, activity, volunteers, reach };
    };

    const a = aggCont(leftContinent);
    const b = aggCont(rightContinent);
    return {
      leftName: leftContinent,
      leftSub: `${a.count} UYEF Ülke Temsilciliği`,
      rightName: rightContinent,
      rightSub: `${b.count} UYEF Ülke Temsilciliği`,
      rows: [
        { label: 'Ülke Temsilciliği Sayısı', leftVal: a.count, rightVal: b.count },
        { label: 'Toplam Temsilci', leftVal: a.rep, rightVal: b.rep },
        { label: 'Yerel Şube Ağı', leftVal: a.branches, rightVal: b.branches },
        { label: 'Dönem Faaliyet Hacmi', leftVal: a.activity, rightVal: b.activity },
        { label: 'Toplam Gönüllü', leftVal: a.volunteers, rightVal: b.volunteers },
        { label: 'Dönem Toplam Erişim', leftVal: a.reach, rightVal: b.reach },
      ],
    };
  }, [
    axis,
    provinces,
    leftProvinceId,
    rightProvinceId,
    leftRegion,
    rightRegion,
    leftCountryId,
    rightCountryId,
    leftContinent,
    rightContinent,
    leftPeriodId,
    rightPeriodId,
    period,
    periodFactor,
    randomSeed,
  ]);

  const formatNum = (val: number, isDecimal?: boolean) =>
    isDecimal
      ? val.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      : val.toLocaleString('tr-TR');

  return (
    <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      {/* Header & Axis Switcher */}
      <div className="px-4 sm:px-5 py-4 border-b border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-3 bg-slate-50/70">
        <div>
          <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
            Yan Yana Karşılaştırma Modu
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            İki il, bölge, UYEF ülkesi/kıtası veya farklı iki dönemi yan yana kıyaslayın
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 overflow-x-auto max-w-full">
          {[
            { id: 'province', label: 'İl vs İl', icon: MapPin },
            { id: 'region', label: 'Bölge vs Bölge', icon: Building2 },
            { id: 'period_compare', label: 'Dönem vs Dönem', icon: CalendarRange },
            { id: 'uyef_country', label: 'UYEF Ülke', icon: Globe },
            { id: 'uyef_continent', label: 'UYEF Kıta', icon: Globe },
          ].map((item) => {
            const Icon = item.icon;
            const active = axis === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setAxis(item.id as CompareAxis)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[#01352c] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selector Row */}
      <div className="p-4 sm:p-5 border-b border-slate-100 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-3">
        {/* Left Entity */}
        <div className="bg-emerald-50/50 border border-emerald-200/80 rounded-xl p-3">
          <div className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider mb-1.5">
            Karşılaştırma A
          </div>
          {axis === 'province' && (
            <select
              value={leftProvinceId}
              onChange={(e) => setLeftProvinceId(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm font-bold rounded-lg border border-emerald-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              {sortedProvinces.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.plate ? `${String(p.plate).padStart(2, '0')} · ` : 'KKTC · '}
                  {p.name}
                </option>
              ))}
            </select>
          )}
          {axis === 'region' && (
            <select
              value={leftRegion}
              onChange={(e) => setLeftRegion(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm font-bold rounded-lg border border-emerald-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              {TURKEY_REGIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          )}
          {axis === 'uyef_country' && (
            <select
              value={leftCountryId}
              onChange={(e) => setLeftCountryId(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm font-bold rounded-lg border border-emerald-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              {sortedCountries.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.continent})
                </option>
              ))}
            </select>
          )}
          {axis === 'uyef_continent' && (
            <select
              value={leftContinent}
              onChange={(e) => setLeftContinent(e.target.value)}
              className="form-select form-select-yesilay w-full px-3 py-2 text-xs sm:text-sm font-bold rounded-lg border border-emerald-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              {UYEF_CONTINENT_ORDER.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          )}
          {axis === 'period_compare' && (
            <select
              value={leftPeriodId}
              onChange={(e) => setLeftPeriodId(e.target.value as YedamPeriodKey)}
              className="form-select form-select-yesilay w-full px-3 py-2 text-xs sm:text-sm font-bold rounded-lg border border-emerald-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              {YEDAM_PERIOD_OPTIONS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          )}
          <div data-no-randomize="true" className="text-[11px] text-slate-500 font-medium mt-1.5">
            {comparison.leftSub}
          </div>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleSwap}
            title="Yer Değiştir"
            className="w-10 h-10 rounded-full border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 text-slate-600 hover:text-emerald-700 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right Entity */}
        <div className="bg-sky-50/50 border border-sky-200/80 rounded-xl p-3">
          <div className="text-[11px] font-bold text-sky-800 uppercase tracking-wider mb-1.5">
            Karşılaştırma B
          </div>
          {axis === 'province' && (
            <select
              value={rightProvinceId}
              onChange={(e) => setRightProvinceId(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm font-bold rounded-lg border border-sky-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
            >
              {sortedProvinces.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.plate ? `${String(p.plate).padStart(2, '0')} · ` : 'KKTC · '}
                  {p.name}
                </option>
              ))}
            </select>
          )}
          {axis === 'region' && (
            <select
              value={rightRegion}
              onChange={(e) => setRightRegion(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm font-bold rounded-lg border border-sky-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
            >
              {TURKEY_REGIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          )}
          {axis === 'uyef_country' && (
            <select
              value={rightCountryId}
              onChange={(e) => setRightCountryId(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm font-bold rounded-lg border border-sky-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
            >
              {sortedCountries.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.continent})
                </option>
              ))}
            </select>
          )}
          {axis === 'uyef_continent' && (
            <select
              value={rightContinent}
              onChange={(e) => setRightContinent(e.target.value)}
              className="form-select form-select-yesilay w-full px-3 py-2 text-xs sm:text-sm font-bold rounded-lg border border-sky-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
            >
              {UYEF_CONTINENT_ORDER.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          )}
          {axis === 'period_compare' && (
            <select
              value={rightPeriodId}
              onChange={(e) => setRightPeriodId(e.target.value as YedamPeriodKey)}
              className="form-select form-select-yesilay w-full px-3 py-2 text-xs sm:text-sm font-bold rounded-lg border border-sky-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
            >
              {YEDAM_PERIOD_OPTIONS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          )}
          <div data-no-randomize="true" className="text-[11px] text-slate-500 font-medium mt-1.5">
            {comparison.rightSub}
          </div>
        </div>
      </div>

      {/* Visual Metric Comparison Table */}
      <div className="p-4 sm:p-5 divide-y divide-slate-100">
        {comparison.rows.map((row) => {
          const maxVal = Math.max(row.leftVal, row.rightVal, 1);
          const leftPct = Math.round((row.leftVal / maxVal) * 100);
          const rightPct = Math.round((row.rightVal / maxVal) * 100);
          const diff = row.leftVal - row.rightVal;
          const pctDiff =
            row.rightVal > 0 ? Math.round(((row.leftVal - row.rightVal) / row.rightVal) * 100) : 0;

          return (
            <div key={row.label} className="py-3 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-xs font-bold text-slate-800">{row.label}</span>
                <span className="text-[11px] font-bold tabular-nums text-slate-500">
                  {diff === 0
                    ? 'Eşit'
                    : diff > 0
                    ? `${comparison.leftName} +${formatNum(diff, row.isDecimal)}${
                        row.rightVal > 0 ? ` (+%${Math.abs(pctDiff)})` : ''
                      }`
                    : `${comparison.rightName} +${formatNum(Math.abs(diff), row.isDecimal)}${
                        row.leftVal > 0
                          ? ` (+%${Math.round((Math.abs(diff) / row.leftVal) * 100)})`
                          : ''
                      }`}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {/* Left Bar */}
                <div>
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-semibold text-emerald-900 truncate pr-2">
                      {comparison.leftName}
                    </span>
                    <span className="font-extrabold text-slate-900 tabular-nums shrink-0">
                      {formatNum(row.leftVal, row.isDecimal)}
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                      style={{ width: `${Math.max(4, leftPct)}%` }}
                    />
                  </div>
                </div>

                {/* Right Bar */}
                <div>
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-semibold text-sky-900 truncate pr-2">
                      {comparison.rightName}
                    </span>
                    <span className="font-extrabold text-slate-900 tabular-nums shrink-0">
                      {formatNum(row.rightVal, row.isDecimal)}
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-sky-600 transition-all duration-300"
                      style={{ width: `${Math.max(4, rightPct)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
