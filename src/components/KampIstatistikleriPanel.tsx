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
  HandCoins,
  Sparkles,
} from 'lucide-react';
import { useDataRandomizer } from '../context/RandomizerContext';
import { jitterFloat, jitterInt } from '../utils/dataRandomizer';

interface KampIstatistikleriPanelProps {
  onOpenKampModal: (campId: string) => void;
}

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
  id: 'duzce_yaylagol';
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
  gidaMaliyeti: number;
  temizlikMaliyeti: number;
  kirtasiyeMaliyeti: number;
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
    gidaMaliyeti: 1420000,
    temizlikMaliyeti: 385000,
    kirtasiyeMaliyeti: 295000,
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
];

export const KampIstatistikleriPanel: React.FC<KampIstatistikleriPanelProps> = ({
  onOpenKampModal,
}) => {
  const { randomSeed } = useDataRandomizer();
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);

  const camp = useMemo<CampStatRecord>(() => {
    const base = CAMP_STATS[0];
    if (!randomSeed) return base;

    const monthly = base.monthly.map((m, idx) => ({
      ay: m.ay,
      campers: jitterInt(m.campers, randomSeed, `camp_m_${base.id}_${idx}`, 0.68, 1.38, 80),
      occupancy: Math.min(100, jitterInt(m.occupancy, randomSeed, `camp_occ_${base.id}_${idx}`, 0.84, 1.12, 55)),
    }));
    const totalCampers = monthly.reduce((s, m) => s + m.campers, 0);
    const scaleRatio = totalCampers / Math.max(1, base.totalCampers);

    const thematic = base.thematic.map((t, idx) => ({
      ...t,
      campers: jitterInt(Math.round(t.campers * scaleRatio), randomSeed, `camp_th_${base.id}_${idx}`, 0.78, 1.25, 120),
      terms: jitterInt(t.terms, randomSeed, `camp_tht_${base.id}_${idx}`, 0.75, 1.35, 1),
    }));
    const totalTerms = thematic.reduce((s, t) => s + t.terms, 0);

    const rawAges = base.ageGroups.map((a, idx) => ({
      ...a,
      count: jitterInt(a.count, randomSeed, `camp_age_${base.id}_${idx}`, 0.72, 1.32, 150),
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

    const avgNightsPerCamper = jitterFloat(base.totalNights / Math.max(1, base.totalCampers), randomSeed, `camp_nights_${base.id}`, 0.88, 1.14, 2, 2.5, 5.5);
    const totalNights = Math.round(totalCampers * avgNightsPerCamper);

    const costFactor = totalCampers / 7480;
    const gidaMaliyeti = Math.round(base.gidaMaliyeti * costFactor);
    const temizlikMaliyeti = Math.round(base.temizlikMaliyeti * costFactor);
    const kirtasiyeMaliyeti = Math.round(base.kirtasiyeMaliyeti * costFactor);

    return {
      ...base,
      totalCampers,
      totalTerms,
      totalNights,
      gidaMaliyeti,
      temizlikMaliyeti,
      kirtasiyeMaliyeti,
      occupancyRate: jitterFloat(base.occupancyRate, randomSeed, `camp_occrate_${base.id}`, 0.88, 1.08, 1, 72, 99.2),
      satisfactionRate: jitterFloat(base.satisfactionRate, randomSeed, `camp_sat_${base.id}`, 0.96, 1.015, 1, 91.5, 99.6),
      femalePct: jitterFloat(base.femalePct, randomSeed, `camp_fem_${base.id}`, 0.9, 1.1, 1, 44, 58),
      countries: jitterInt(base.countries, randomSeed, `camp_cnt_${base.id}`, 0.75, 1.4, 4),
      monthly,
      thematic,
      ageGroups,
    };
  }, [randomSeed]);

  const toplamMaliyet = camp.gidaMaliyeti + camp.temizlikMaliyeti + camp.kirtasiyeMaliyeti;
  const maxMonthlyCampers = Math.max(...camp.monthly.map((m) => m.campers), 1);

  return (
    <div data-native-randomized="true" className="space-y-5">
      {/* Header & Exclusive Camp Info Bar */}
      <div className="bg-gradient-to-br from-teal-50/90 via-white to-emerald-50/70 rounded-2xl p-5 border border-teal-200/80 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-teal-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-xs shrink-0">
              <Tent className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="text-sm sm:text-base font-black text-slate-900 tracking-tight">
                  Düzce Yaylagöl Uluslararası Kamp Merkezi İstatistikleri
                </h4>
                <span className="px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 text-[10px] font-extrabold border border-teal-300">
                  Resmi Ulusal & Doğa Kampüsü
                </span>
              </div>
              <p className="text-xs text-slate-600 font-medium mt-0.5">
                2026 yılı kamp dönemi sayısı, katılan toplam kişi, geceleme konaklama ve gıda, temizlik ile kırtasiye harcama analitiği
              </p>
            </div>
          </div>

          <button
            onClick={() => onOpenKampModal(camp.id)}
            className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span>Kamp Merkezi Detayları</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Core Camp Metrics (Katılımcı, Kamp Sayısı, Konaklama Gecesi, Toplam Harcama) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
          {/* 1. Kaç kişi katıldı */}
          <div className="bg-white rounded-2xl p-4 border border-teal-200/90 shadow-2xs">
            <div className="flex items-center justify-between text-teal-700 mb-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider">Katılan Toplam Kişi</span>
              <Users className="w-4 h-4" />
            </div>
            <div className="text-2xl font-black text-slate-900 tabular-nums">
              {camp.totalCampers.toLocaleString('tr-TR')} <span className="text-xs font-bold text-slate-500">Kampçı</span>
            </div>
            <div className="text-[11px] text-teal-700 font-semibold mt-1">
              81 il ve {camp.countries} ülkeden genç katılımı
            </div>
          </div>

          {/* 2. Kaç kamp yapıldı */}
          <div className="bg-white rounded-2xl p-4 border border-emerald-200/90 shadow-2xs">
            <div className="flex items-center justify-between text-emerald-700 mb-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider">Gerçekleşen Kamp (Dönem)</span>
              <Calendar className="w-4 h-4" />
            </div>
            <div className="text-2xl font-black text-slate-900 tabular-nums">
              {camp.totalTerms} <span className="text-xs font-bold text-slate-500">Kamp Dönemi</span>
            </div>
            <div className="text-[11px] text-slate-500 font-semibold mt-1">
              Ort. {Math.round(camp.totalCampers / Math.max(1, camp.totalTerms))} kişi / kamp dönemi
            </div>
          </div>

          {/* 3. Kaç gün konaklama yapıldı */}
          <div className="bg-white rounded-2xl p-4 border border-cyan-200/90 shadow-2xs">
            <div className="flex items-center justify-between text-cyan-700 mb-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider">Konaklama Gece Sayısı</span>
              <Moon className="w-4 h-4" />
            </div>
            <div className="text-2xl font-black text-cyan-900 tabular-nums">
              {camp.totalNights.toLocaleString('tr-TR')} <span className="text-xs font-bold text-slate-500">Gece</span>
            </div>
            <div className="text-[11px] text-slate-500 font-semibold mt-1">
              Kampçı başı ort. {(camp.totalNights / Math.max(1, camp.totalCampers)).toFixed(1)} gece konaklama
            </div>
          </div>

          {/* 4. Gıda, Temizlik ve Kırtasiye Harcamaları */}
          <div className="bg-white rounded-2xl p-4 border border-indigo-200/90 shadow-2xs">
            <div className="flex items-center justify-between text-indigo-700 mb-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider">Toplam Kamp Harcaması</span>
              <HandCoins className="w-4 h-4" />
            </div>
            <div className="text-2xl font-black text-indigo-950 tabular-nums">
              ₺{toplamMaliyet.toLocaleString('tr-TR')}
            </div>
            <div className="text-[10px] text-slate-600 font-semibold mt-1 flex items-center gap-1">
              <span>Gıda: ₺{(camp.gidaMaliyeti / 1000).toFixed(0)}B</span> · 
              <span>Temizlik: ₺{(camp.temizlikMaliyeti / 1000).toFixed(0)}B</span> · 
              <span>Kırtasiye: ₺{(camp.kirtasiyeMaliyeti / 1000).toFixed(0)}B</span>
            </div>
          </div>
        </div>

        {/* Detailed Expense Breakdown Banner */}
        <div className="mt-4 bg-gradient-to-r from-indigo-900 via-teal-900 to-[#01352c] rounded-2xl p-4 text-white shadow-md flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-amber-300">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs sm:text-sm font-extrabold tracking-tight">
                Düzce Yaylagöl Kamp Merkezi Gıda, Temizlik ve Kırtasiye Harcama Dağılımı
              </h5>
              <p className="text-[11px] text-teal-100/80">
                2026 dönemi toplam operasyonel ve lojistik harcama kalemleri
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center">
            <div className="bg-white/10 rounded-xl px-3 py-2 backdrop-blur-xs">
              <span className="text-[10px] text-teal-200 block font-bold uppercase">Gıda Harcaması</span>
              <span className="text-xs sm:text-sm font-black text-white tabular-nums">₺{camp.gidaMaliyeti.toLocaleString('tr-TR')}</span>
            </div>
            <div className="bg-white/10 rounded-xl px-3 py-2 backdrop-blur-xs">
              <span className="text-[10px] text-teal-200 block font-bold uppercase">Temizlik Malzemesi</span>
              <span className="text-xs sm:text-sm font-black text-white tabular-nums">₺{camp.temizlikMaliyeti.toLocaleString('tr-TR')}</span>
            </div>
            <div className="bg-white/10 rounded-xl px-3 py-2 backdrop-blur-xs">
              <span className="text-[10px] text-teal-200 block font-bold uppercase">Kırtasiye & Eğitim</span>
              <span className="text-xs sm:text-sm font-black text-white tabular-nums">₺{camp.kirtasiyeMaliyeti.toLocaleString('tr-TR')}</span>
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
                {camp.monthly[hoveredMonth].ay}:{' '}
                {camp.monthly[hoveredMonth].campers.toLocaleString('tr-TR')} Kampçı · %
                {camp.monthly[hoveredMonth].occupancy} Doluluk
              </span>
            ) : (
              <span className="text-[11px] font-bold text-slate-400">
                Detay için ayların üzerine gelin
              </span>
            )}
          </div>

          <div className="grid grid-cols-12 gap-1.5 sm:gap-2.5 items-end h-36 pt-4">
            {camp.monthly.map((m, idx) => {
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

      {/* Bottom 2-Column Analytics: Thematic Camps + Demographics & Campus Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Thematic Camp Breakdown (7 cols) */}
        <div className="lg:col-span-7 bg-slate-50/80 rounded-2xl p-5 border border-slate-200/80">
          <div className="flex items-center justify-between mb-3.5">
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <Compass className="w-4 h-4 text-teal-600" />
              <span>Tematik Kamp Türlerine Göre Katılım Dağılımı</span>
            </h4>
            <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">
              {camp.totalTerms} Dönem · {camp.totalCampers.toLocaleString('tr-TR')} Kampçı
            </span>
          </div>

          <div className="space-y-3">
            {camp.thematic.map((item) => {
              const share =
                camp.totalCampers > 0
                  ? (item.campers / camp.totalCampers) * 100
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

        {/* Right: Participant Demographics & Campus Performance Summary (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Age & Gender Profile */}
          <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/80">
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Users className="w-4 h-4 text-teal-600" />
              <span>Katılımcı Yaş & Cinsiyet Profili</span>
            </h4>

            <div className="space-y-2.5">
              {camp.ageGroups.map((grp) => {
                const pct =
                  camp.totalCampers > 0
                    ? (grp.count / camp.totalCampers) * 100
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
                <span className="text-teal-800">Kadın: %{camp.femalePct.toFixed(1)}</span>
                <span className="text-indigo-800">
                  Erkek: %{(100 - camp.femalePct).toFixed(1)}
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full overflow-hidden flex">
                <div
                  className="bg-teal-500 h-full"
                  style={{ width: `${camp.femalePct.toFixed(1)}%` }}
                />
                <div
                  className="bg-indigo-500 h-full"
                  style={{ width: `${(100 - camp.femalePct).toFixed(1)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Campus Performance Summary Card */}
          <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/80">
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Globe className="w-4 h-4 text-teal-600" />
              <span>Kamp Merkezi Performans Özeti</span>
            </h4>
            <button
              type="button"
              onClick={() => onOpenKampModal(camp.id)}
              className="w-full text-left bg-white rounded-xl p-3.5 border border-slate-200/80 hover:border-teal-300 hover:bg-teal-50/30 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5 group-hover:text-teal-800">
                  <Tent className="w-3.5 h-3.5 text-teal-600" />
                  {camp.name}
                </span>
                <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-teal-700">
                  Detay <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3 text-[10px]">
                <div>
                  <span className="text-slate-400 block">Kampçı</span>
                  <strong className="text-slate-900 tabular-nums">
                    {camp.totalCampers.toLocaleString('tr-TR')}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-400 block">Dönem / Doluluk</span>
                  <strong className="text-teal-700 tabular-nums">
                    {camp.totalTerms} · %{camp.occupancyRate.toFixed(1)}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-400 block">Memnuniyet</span>
                  <strong className="text-emerald-700 tabular-nums">
                    %{camp.satisfactionRate.toFixed(1)}
                  </strong>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
