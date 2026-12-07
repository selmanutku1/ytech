import React, { useMemo, useState } from 'react';
import {
  Tent,
  Users,
  Calendar,
  TrendingUp,
  Award,
  Moon,
  Compass,
  BarChart3,
  Globe,
  ArrowUpRight,
} from 'lucide-react';
import { useDataRandomizer } from '../context/RandomizerContext';
import { jitterFloat, jitterInt } from '../utils/dataRandomizer';

interface KampIstatistikleriPanelProps {
  onOpenKampModal: (campId: string) => void;
}

type CampFilterKey = 'all' | 'duzce_yaylagol' | 'osmaniye_kamp';

interface ThematicItem {
  key: string;
  label: string;
  color: string;
  badgeBg: string;
  campers: number;
  terms: number;
}

interface AgeGroupItem {
  label: string;
  color: string;
  count: number;
}

interface CampStatRecord {
  id: 'duzce_yaylagol' | 'osmaniye_kamp';
  name: string;
  shortName: string;
  city: string;
  bedCapacity: number;
  tentCapacity: number;
  totalCampers: number;
  totalTerms: number;
  totalNights: number;
  occupancyRate: number;
  satisfactionRate: number;
  femalePct: number;
  countries: number;
  monthly: { ay: string; campers: number; occupancy: number }[];
  thematic: ThematicItem[];
  ageGroups: AgeGroupItem[];
}

const CAMP_STATS: CampStatRecord[] = [
  {
    id: 'duzce_yaylagol',
    name: 'Düzce Yaylagöl Uluslararası Kamp Merkezi',
    shortName: 'Düzce Yaylagöl',
    city: 'Düzce',
    bedCapacity: 250,
    tentCapacity: 400,
    totalCampers: 7480,
    totalTerms: 28,
    totalNights: 28420,
    occupancyRate: 93.2,
    satisfactionRate: 98.1,
    femalePct: 52.1,
    countries: 24,
    monthly: [
      { ay: 'Oca', campers: 260, occupancy: 74 },
      { ay: 'Şub', campers: 290, occupancy: 78 },
      { ay: 'Mar', campers: 410, occupancy: 84 },
      { ay: 'Nis', campers: 560, occupancy: 89 },
      { ay: 'May', campers: 740, occupancy: 95 },
      { ay: 'Haz', campers: 1020, occupancy: 98 },
      { ay: 'Tem', campers: 1240, occupancy: 100 },
      { ay: 'Ağu', campers: 1180, occupancy: 99 },
      { ay: 'Eyl', campers: 720, occupancy: 94 },
      { ay: 'Eki', campers: 480, occupancy: 88 },
      { ay: 'Kas', campers: 320, occupancy: 81 },
      { ay: 'Ara', campers: 260, occupancy: 76 },
    ],
    thematic: [
      { key: 'liderlik', label: 'Genç Yeşilay Liderlik & Akran', color: 'bg-teal-600', badgeBg: 'bg-teal-100 text-teal-800', campers: 2140, terms: 8 },
      { key: 'detoks', label: 'Dijital Detoks & Sağlıklı Yaşam', color: 'bg-emerald-600', badgeBg: 'bg-emerald-100 text-emerald-800', campers: 1560, terms: 6 },
      { key: 'izcilik', label: 'İzcilik, Oryantiring & Doğa Sporları', color: 'bg-cyan-600', badgeBg: 'bg-cyan-100 text-cyan-800', campers: 1320, terms: 5 },
      { key: 'aile', label: 'Aile & YEDAM Yeni Yaşam Kampları', color: 'bg-indigo-600', badgeBg: 'bg-indigo-100 text-indigo-800', campers: 980, terms: 4 },
      { key: 'uluslararasi', label: 'Uluslararası Gençlik & Zirve Kampları', color: 'bg-amber-500', badgeBg: 'bg-amber-100 text-amber-800', campers: 860, terms: 3 },
      { key: 'gonullu', label: 'Gönüllü & Şube Kapasite Geliştirme', color: 'bg-purple-600', badgeBg: 'bg-purple-100 text-purple-800', campers: 620, terms: 2 },
    ],
    ageGroups: [
      { label: '12–15 Yaş (Ortaokul / İzci)', color: 'bg-cyan-500', count: 1420 },
      { label: '16–18 Yaş (Lise Genç Yeşilay)', color: 'bg-teal-600', count: 2390 },
      { label: '19–24 Yaş (Üniversite Toplulukları)', color: 'bg-emerald-600', count: 2550 },
      { label: '25+ Yaş (Gönüllü, Eğitmen & Aile)', color: 'bg-indigo-500', count: 1120 },
    ],
  },
  {
    id: 'osmaniye_kamp',
    name: 'Osmaniye Aslantaş Doğa ve Gençlik Kamp Merkezi',
    shortName: 'Osmaniye Aslantaş',
    city: 'Osmaniye',
    bedCapacity: 180,
    tentCapacity: 250,
    totalCampers: 5160,
    totalTerms: 20,
    totalNights: 18400,
    occupancyRate: 88.8,
    satisfactionRate: 96.9,
    femalePct: 50.4,
    countries: 11,
    monthly: [
      { ay: 'Oca', campers: 180, occupancy: 68 },
      { ay: 'Şub', campers: 210, occupancy: 72 },
      { ay: 'Mar', campers: 340, occupancy: 82 },
      { ay: 'Nis', campers: 460, occupancy: 88 },
      { ay: 'May', campers: 580, occupancy: 93 },
      { ay: 'Haz', campers: 720, occupancy: 96 },
      { ay: 'Tem', campers: 810, occupancy: 98 },
      { ay: 'Ağu', campers: 780, occupancy: 97 },
      { ay: 'Eyl', campers: 460, occupancy: 90 },
      { ay: 'Eki', campers: 290, occupancy: 82 },
      { ay: 'Kas', campers: 190, occupancy: 74 },
      { ay: 'Ara', campers: 140, occupancy: 66 },
    ],
    thematic: [
      { key: 'liderlik', label: 'Genç Yeşilay Liderlik & Akran', color: 'bg-teal-600', badgeBg: 'bg-teal-100 text-teal-800', campers: 1480, terms: 6 },
      { key: 'detoks', label: 'Dijital Detoks & Sağlıklı Yaşam', color: 'bg-emerald-600', badgeBg: 'bg-emerald-100 text-emerald-800', campers: 1040, terms: 4 },
      { key: 'izcilik', label: 'İzcilik, Oryantiring & Doğa Sporları', color: 'bg-cyan-600', badgeBg: 'bg-cyan-100 text-cyan-800', campers: 1120, terms: 4 },
      { key: 'aile', label: 'Aile & YEDAM Yeni Yaşam Kampları', color: 'bg-indigo-600', badgeBg: 'bg-indigo-100 text-indigo-800', campers: 740, terms: 3 },
      { key: 'uluslararasi', label: 'Uluslararası Gençlik & Zirve Kampları', color: 'bg-amber-500', badgeBg: 'bg-amber-100 text-amber-800', campers: 310, terms: 1 },
      { key: 'gonullu', label: 'Gönüllü & Şube Kapasite Geliştirme', color: 'bg-purple-600', badgeBg: 'bg-purple-100 text-purple-800', campers: 470, terms: 2 },
    ],
    ageGroups: [
      { label: '12–15 Yaş (Ortaokul / İzci)', color: 'bg-cyan-500', count: 1080 },
      { label: '16–18 Yaş (Lise Genç Yeşilay)', color: 'bg-teal-600', count: 1690 },
      { label: '19–24 Yaş (Üniversite Toplulukları)', color: 'bg-emerald-600', count: 1640 },
      { label: '25+ Yaş (Gönüllü, Eğitmen & Aile)', color: 'bg-indigo-500', count: 750 },
    ],
  },
];

export const KampIstatistikleriPanel: React.FC<KampIstatistikleriPanelProps> = ({
  onOpenKampModal,
}) => {
  const { randomSeed } = useDataRandomizer();
  const [selectedCamp, setSelectedCamp] = useState<CampFilterKey>('all');
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);

  const liveCampStats = useMemo<CampStatRecord[]>(() => {
    if (!randomSeed) return CAMP_STATS;
    return CAMP_STATS.map((camp) => {
      const monthly = camp.monthly.map((m, idx) => ({
        ay: m.ay,
        campers: jitterInt(m.campers, randomSeed, `camp_m_${camp.id}_${idx}`, 0.68, 1.38, 80),
        occupancy: Math.min(100, jitterInt(m.occupancy, randomSeed, `camp_occ_${camp.id}_${idx}`, 0.84, 1.12, 55)),
      }));
      const totalCampers = monthly.reduce((s, m) => s + m.campers, 0);
      const scaleRatio = totalCampers / Math.max(1, camp.totalCampers);

      const thematic = camp.thematic.map((t, idx) => ({
        ...t,
        campers: jitterInt(Math.round(t.campers * scaleRatio), randomSeed, `camp_th_${camp.id}_${idx}`, 0.78, 1.25, 120),
        terms: jitterInt(t.terms, randomSeed, `camp_tht_${camp.id}_${idx}`, 0.75, 1.35, 1),
      }));
      const totalTerms = thematic.reduce((s, t) => s + t.terms, 0);

      const rawAges = camp.ageGroups.map((a, idx) => ({
        ...a,
        count: jitterInt(a.count, randomSeed, `camp_age_${camp.id}_${idx}`, 0.72, 1.32, 150),
      }));
      const rawAgeSum = rawAges.reduce((s, a) => s + a.count, 0) || 1;
      let allocated = 0;
      const ageGroups = rawAges.map((a, idx) => {
        if (idx === rawAges.length - 1) {
          return { ...a, count: Math.max(100, totalCampers - allocated) };
        }
        const nextCount = Math.max(100, Math.round((a.count / rawAgeSum) * totalCampers));
        allocated += nextCount;
        return { ...a, count: nextCount };
      });

      const avgNightsPerCamper = jitterFloat(camp.totalNights / Math.max(1, camp.totalCampers), randomSeed, `camp_nights_${camp.id}`, 0.88, 1.14, 2, 2.5, 5.5);

      return {
        ...camp,
        bedCapacity: jitterInt(camp.bedCapacity, randomSeed, `camp_bed_${camp.id}`, 0.85, 1.25, 120),
        tentCapacity: jitterInt(camp.tentCapacity, randomSeed, `camp_tent_${camp.id}`, 0.85, 1.3, 150),
        totalCampers,
        totalTerms,
        totalNights: Math.round(totalCampers * avgNightsPerCamper),
        occupancyRate: jitterFloat(camp.occupancyRate, randomSeed, `camp_occrate_${camp.id}`, 0.88, 1.08, 1, 72, 99.2),
        satisfactionRate: jitterFloat(camp.satisfactionRate, randomSeed, `camp_sat_${camp.id}`, 0.96, 1.015, 1, 91.5, 99.6),
        femalePct: jitterFloat(camp.femalePct, randomSeed, `camp_fem_${camp.id}`, 0.9, 1.1, 1, 44, 58),
        countries: jitterInt(camp.countries, randomSeed, `camp_cnt_${camp.id}`, 0.75, 1.4, 4),
        monthly,
        thematic,
        ageGroups,
      };
    });
  }, [randomSeed]);

  const aggregated = useMemo(() => {
    const activeCamps =
      selectedCamp === 'all'
        ? liveCampStats
        : liveCampStats.filter((c) => c.id === selectedCamp);

    const totalCampers = activeCamps.reduce((s, c) => s + c.totalCampers, 0);
    const totalTerms = activeCamps.reduce((s, c) => s + c.totalTerms, 0);
    const totalNights = activeCamps.reduce((s, c) => s + c.totalNights, 0);
    const totalBeds = activeCamps.reduce((s, c) => s + c.bedCapacity, 0);

    const occupancyRate =
      totalBeds > 0
        ? activeCamps.reduce((s, c) => s + c.occupancyRate * c.bedCapacity, 0) / totalBeds
        : 0;

    const satisfactionRate =
      totalCampers > 0
        ? activeCamps.reduce((s, c) => s + c.satisfactionRate * c.totalCampers, 0) / totalCampers
        : 0;

    const femalePct =
      totalCampers > 0
        ? activeCamps.reduce((s, c) => s + c.femalePct * c.totalCampers, 0) / totalCampers
        : 0;

    const avgNights = totalCampers > 0 ? totalNights / totalCampers : 0;
    const countries = selectedCamp === 'all' ? Math.max(...liveCampStats.map((c) => c.countries)) : activeCamps[0]?.countries || 0;

    const monthly = liveCampStats[0].monthly.map((m, idx) => {
      const campers = activeCamps.reduce((s, c) => s + c.monthly[idx].campers, 0);
      const occ =
        totalBeds > 0
          ? activeCamps.reduce((s, c) => s + c.monthly[idx].occupancy * c.bedCapacity, 0) /
            totalBeds
          : 0;
      return { ay: m.ay, campers, occupancy: Math.round(occ) };
    });

    const thematic = liveCampStats[0].thematic.map((t, idx) => ({
      ...t,
      campers: activeCamps.reduce((s, c) => s + c.thematic[idx].campers, 0),
      terms: activeCamps.reduce((s, c) => s + c.thematic[idx].terms, 0),
    }));

    const ageGroups = liveCampStats[0].ageGroups.map((a, idx) => ({
      ...a,
      count: activeCamps.reduce((s, c) => s + c.ageGroups[idx].count, 0),
    }));

    return {
      totalCampers,
      totalTerms,
      totalNights,
      occupancyRate,
      satisfactionRate,
      femalePct,
      avgNights,
      countries,
      monthly,
      thematic,
      ageGroups,
    };
  }, [selectedCamp, liveCampStats]);

  const maxMonthlyCampers = Math.max(...aggregated.monthly.map((m) => m.campers), 1);

  return (
    <div data-native-randomized="true" className="space-y-5">
      {/* Header & Campus Filter Bar */}
      <div className="bg-gradient-to-br from-teal-50/90 via-white to-emerald-50/70 rounded-2xl p-5 border border-teal-200/80 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-teal-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-xs shrink-0">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-black text-slate-900 tracking-tight">
                Kamp İstatistikleri ve Dönem Analitiği
              </h4>
              <p className="text-xs text-slate-600 font-medium">
                2026 yılı katılımcı sayıları, kamp dönemleri, konaklama geceleme verileri, doluluk ve tematik dağılım
              </p>
            </div>
          </div>

          <div className="flex items-center bg-white rounded-xl border border-teal-200/80 p-1 shadow-2xs">
            {[
              { id: 'all' as CampFilterKey, label: 'Tüm Kampüsler (2)' },
              { id: 'duzce_yaylagol' as CampFilterKey, label: 'Düzce Yaylagöl' },
              { id: 'osmaniye_kamp' as CampFilterKey, label: 'Osmaniye Aslantaş' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCamp(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                  selectedCamp === tab.id
                    ? 'bg-teal-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:bg-teal-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 5 Core Camp KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mt-4">
          <div className="bg-white rounded-2xl p-3.5 border border-teal-200/80 shadow-2xs">
            <div className="flex items-center justify-between text-teal-700">
              <span className="text-[10px] font-extrabold uppercase tracking-wider">Toplam Kampçı</span>
              <Users className="w-4 h-4" />
            </div>
            <div className="text-2xl font-black text-slate-900 tabular-nums mt-1.5">
              {aggregated.totalCampers.toLocaleString('tr-TR')}
            </div>
            <div className="text-[10px] text-teal-700 font-semibold mt-0.5">
              81 il · {aggregated.countries} ülkeden katılım
            </div>
          </div>

          <div className="bg-white rounded-2xl p-3.5 border border-emerald-200/80 shadow-2xs">
            <div className="flex items-center justify-between text-emerald-700">
              <span className="text-[10px] font-extrabold uppercase tracking-wider">Kamp Dönemi</span>
              <Calendar className="w-4 h-4" />
            </div>
            <div className="text-2xl font-black text-slate-900 tabular-nums mt-1.5">
              {aggregated.totalTerms} <span className="text-xs font-bold text-slate-500">dönem</span>
            </div>
            <div className="text-[10px] text-slate-500 font-semibold mt-0.5">
              Ort. {Math.round(aggregated.totalCampers / Math.max(1, aggregated.totalTerms))} kişi / dönem
            </div>
          </div>

          <div className="bg-white rounded-2xl p-3.5 border border-cyan-200/80 shadow-2xs">
            <div className="flex items-center justify-between text-cyan-700">
              <span className="text-[10px] font-extrabold uppercase tracking-wider">Doluluk Oranı</span>
              <TrendingUp className="w-4 h-4" />
            </div>
            <div className="text-2xl font-black text-cyan-800 tabular-nums mt-1.5">
              %{aggregated.occupancyRate.toFixed(1)}
            </div>
            <div className="w-full h-1.5 rounded-full bg-slate-100 mt-1.5 overflow-hidden">
              <div
                className="h-full bg-cyan-600 rounded-full"
                style={{ width: `${aggregated.occupancyRate.toFixed(1)}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-3.5 border border-indigo-200/80 shadow-2xs">
            <div className="flex items-center justify-between text-indigo-700">
              <span className="text-[10px] font-extrabold uppercase tracking-wider">Toplam Geceleme</span>
              <Moon className="w-4 h-4" />
            </div>
            <div className="text-2xl font-black text-slate-900 tabular-nums mt-1.5">
              {aggregated.totalNights.toLocaleString('tr-TR')}
            </div>
            <div className="text-[10px] text-slate-500 font-semibold mt-0.5">
              Ort. {aggregated.avgNights.toFixed(1)} gece / kampçı
            </div>
          </div>

          <div className="bg-gradient-to-br from-teal-700 to-emerald-800 text-white rounded-2xl p-3.5 border border-teal-500/40 shadow-sm col-span-2 sm:col-span-1">
            <div className="flex items-center justify-between text-teal-100">
              <span className="text-[10px] font-extrabold uppercase tracking-wider">Memnuniyet</span>
              <Award className="w-4 h-4 text-amber-300" />
            </div>
            <div className="text-2xl font-black text-white tabular-nums mt-1.5">
              %{aggregated.satisfactionRate.toFixed(1)}
            </div>
            <div className="text-[10px] text-teal-100/90 font-semibold mt-0.5">
              Kamp sonu anket ortalaması
            </div>
          </div>
        </div>

        {/* Monthly Camper Volume & Occupancy Trend Chart */}
        <div className="mt-5 bg-white rounded-2xl p-4 border border-teal-100">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <h5 className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-teal-600" />
                <span>Aylık Kampçı Sayısı ve Doluluk Dağılımı (2026)</span>
              </h5>
              <p className="text-[11px] text-slate-500">
                4 mevsim kesintisiz kamp faaliyetleri (yaz döneminde zirve kapasite)
              </p>
            </div>
            {hoveredMonth !== null ? (
              <span className="px-2.5 py-1 rounded-lg bg-teal-50 text-teal-800 text-[11px] font-extrabold border border-teal-200 tabular-nums">
                {aggregated.monthly[hoveredMonth].ay}:{' '}
                {aggregated.monthly[hoveredMonth].campers.toLocaleString('tr-TR')} Kampçı · %
                {aggregated.monthly[hoveredMonth].occupancy} Doluluk
              </span>
            ) : (
              <span className="text-[11px] font-bold text-slate-400">
                Detay için ayların üzerine gelin
              </span>
            )}
          </div>

          <div className="grid grid-cols-12 gap-1.5 sm:gap-2.5 items-end h-36 pt-4">
            {aggregated.monthly.map((m, idx) => {
              const heightPct = Math.max(14, Math.round((m.campers / maxMonthlyCampers) * 100));
              const isPeak = m.campers === maxMonthlyCampers;
              const isHovered = hoveredMonth === idx;

              return (
                <div
                  key={m.ay}
                  onMouseEnter={() => setHoveredMonth(idx)}
                  onMouseLeave={() => setHoveredMonth(null)}
                  className="flex flex-col items-center h-full justify-end gap-1 cursor-pointer group"
                >
                  <span
                    className={`text-[9px] sm:text-[10px] font-bold tabular-nums transition-colors ${
                      isHovered || isPeak ? 'text-teal-800 font-black' : 'text-slate-500'
                    }`}
                  >
                    {m.campers.toLocaleString('tr-TR')}
                  </span>
                  <div className="w-full flex-1 flex items-end justify-center">
                    <div
                      className={`w-full max-w-[30px] rounded-t-lg transition-all duration-200 ${
                        isHovered
                          ? 'bg-teal-500 shadow-sm'
                          : isPeak
                          ? 'bg-gradient-to-t from-teal-700 to-emerald-500'
                          : 'bg-gradient-to-t from-teal-600/85 to-teal-400/85 group-hover:from-teal-700 group-hover:to-emerald-500'
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-bold text-slate-500">{m.ay}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom 2-Column Analytics: Thematic Camps + Demographics & Campus Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Thematic Camp Breakdown (7 cols) */}
        <div className="lg:col-span-7 bg-slate-50/80 rounded-2xl p-5 border border-slate-200/80">
          <div className="flex items-center justify-between mb-3.5">
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <Compass className="w-4 h-4 text-teal-600" />
              <span>Tematik Kamp Türlerine Göre Katılım Dağılımı</span>
            </h4>
            <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">
              {aggregated.totalTerms} Dönem · {aggregated.totalCampers.toLocaleString('tr-TR')} Kampçı
            </span>
          </div>

          <div className="space-y-3">
            {aggregated.thematic.map((item) => {
              const share =
                aggregated.totalCampers > 0
                  ? (item.campers / aggregated.totalCampers) * 100
                  : 0;
              return (
                <div
                  key={item.key}
                  className="bg-white rounded-xl p-3 border border-slate-200/70"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                      <span className="font-extrabold text-slate-800">{item.label}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] tabular-nums">
                      <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${item.badgeBg}`}>
                        {item.terms} Dönem
                      </span>
                      <span className="font-black text-slate-900">
                        {item.campers.toLocaleString('tr-TR')} Kişi
                      </span>
                      <span className="text-slate-400 font-bold">(%{share.toFixed(1)})</span>
                    </div>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full transition-all duration-300`}
                      style={{ width: `${Math.min(100, share * 2.5)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Participant Demographics & Campus Comparison (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Age & Gender Profile */}
          <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/80">
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Users className="w-4 h-4 text-teal-600" />
              <span>Katılımcı Yaş & Cinsiyet Profili</span>
            </h4>

            <div className="space-y-2.5">
              {aggregated.ageGroups.map((grp) => {
                const pct =
                  aggregated.totalCampers > 0
                    ? (grp.count / aggregated.totalCampers) * 100
                    : 0;
                return (
                  <div key={grp.label} className="text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-slate-700">{grp.label}</span>
                      <span className="font-extrabold text-slate-900 tabular-nums">
                        {grp.count.toLocaleString('tr-TR')}{' '}
                        <span className="text-slate-400 font-semibold">(%{pct.toFixed(1)})</span>
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-200/80 overflow-hidden">
                      <div
                        className={`h-full ${grp.color} rounded-full`}
                        style={{ width: `${pct.toFixed(1)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Gender Split Bar */}
            <div className="mt-4 pt-3 border-t border-slate-200/70">
              <div className="flex items-center justify-between text-[11px] font-bold mb-1.5">
                <span className="text-teal-800">Kadın: %{aggregated.femalePct.toFixed(1)}</span>
                <span className="text-indigo-800">
                  Erkek: %{(100 - aggregated.femalePct).toFixed(1)}
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full overflow-hidden flex">
                <div
                  className="bg-teal-500 h-full"
                  style={{ width: `${aggregated.femalePct.toFixed(1)}%` }}
                />
                <div
                  className="bg-indigo-500 h-full"
                  style={{ width: `${(100 - aggregated.femalePct).toFixed(1)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Campus Comparison Summary */}
          <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/80">
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Globe className="w-4 h-4 text-teal-600" />
              <span>Kampüs Performans Özeti</span>
            </h4>
            <div className="space-y-2.5">
              {liveCampStats.map((camp) => (
                <button
                  key={camp.id}
                  type="button"
                  onClick={() => onOpenKampModal(camp.id)}
                  className="w-full text-left bg-white rounded-xl p-3 border border-slate-200/80 hover:border-teal-300 hover:bg-teal-50/30 transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5 group-hover:text-teal-800">
                      <Tent className="w-3.5 h-3.5 text-teal-600" />
                      {camp.shortName}
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-teal-700">
                      Detay <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-2 text-[10px]">
                    <div>
                      <span className="text-slate-400 block">Kampçı</span>
                      <strong className="text-slate-900 tabular-nums">
                        {camp.totalCampers.toLocaleString('tr-TR')}
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Dönem / Doluluk</span>
                      <strong className="text-teal-700 tabular-nums">
                        {camp.totalTerms} · %{camp.occupancyRate}
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Memnuniyet</span>
                      <strong className="text-emerald-700 tabular-nums">
                        %{camp.satisfactionRate}
                      </strong>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
