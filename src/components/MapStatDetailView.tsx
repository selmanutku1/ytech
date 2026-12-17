import React from 'react';
import {
  Activity,
  ArrowLeft,
  Award,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Globe,
  GraduationCap,
  HandCoins,
  HeartHandshake,
  Home,
  MapPin,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import { ProvinceData } from '../types';
import { DistrictStats } from '../data/turkeyDistrictsData';
import {
  formatCurrencyTL,
  formatMillionsTL,
  getBagisStatsForProvince,
} from '../data/bagisSponsorlukData';
import { getGencYesilayForProvince } from '../data/gencYesilayData';
import {
  UYEF_COUNTRIES,
  UYEF_SHORT_NAME,
  UyefCountry,
  getUyefCountryStats,
} from '../data/uyefCountriesData';

export type DistrictMetricKey =
  | 'gonullu'
  | 'uye'
  | 'faaliyet'
  | 'yedam'
  | 'egitim'
  | 'genc_yesilay'
  | 'erisim';

export type ProvinceMetricKey =
  | 'sube'
  | 'yedam'
  | 'gonullu'
  | 'rehab'
  | 'genclik'
  | 'tasinmaz'
  | 'bagis';

function splitExact(total: number, weights: number[]): number[] {
  const safeTotal = Math.max(0, Math.round(total));
  const sumW = weights.reduce((a, b) => a + b, 0) || 1;
  const raw = weights.map((w) => (safeTotal * w) / sumW);
  const floored = raw.map((v) => Math.floor(v));
  let remainder = safeTotal - floored.reduce((a, b) => a + b, 0);
  const order = raw
    .map((v, i) => ({ i, frac: v - floored[i] }))
    .sort((a, b) => b.frac - a.frac);
  for (let k = 0; k < order.length && remainder > 0; k++) {
    floored[order[k].i] += 1;
    remainder -= 1;
  }
  return floored;
}

interface DistrictStatDetailViewProps {
  metric: DistrictMetricKey;
  district: DistrictStats;
  province: ProvinceData;
  allDistricts: DistrictStats[];
  onBack: () => void;
  onSelectMetric: (m: DistrictMetricKey) => void;
}

const DISTRICT_METRIC_TABS: { key: DistrictMetricKey; label: string }[] = [
  { key: 'gonullu', label: 'Gönüllü' },
  { key: 'uye', label: 'Üye' },
  { key: 'faaliyet', label: 'Faaliyet' },
  { key: 'yedam', label: 'YEDAM' },
  { key: 'egitim', label: 'Eğitim' },
  { key: 'genc_yesilay', label: 'Genç Y.' },
];

export const DistrictStatDetailView: React.FC<DistrictStatDetailViewProps> = ({
  metric,
  district,
  province,
  allDistricts,
  onBack,
  onSelectMetric,
}) => {
  const seed = district.name.split('').reduce((a, c) => a + c.charCodeAt(0), 0) + province.plate * 7;

  const provTotalGonullu = Math.max(1, allDistricts.reduce((s, d) => s + d.gonulluSayisi, 0));
  const provTotalUye = Math.max(1, allDistricts.reduce((s, d) => s + d.uyeSayisi, 0));
  const provTotalFaaliyet = Math.max(1, allDistricts.reduce((s, d) => s + d.faaliyetSayisi, 0));
  const provTotalYedam = Math.max(1, allDistricts.reduce((s, d) => s + d.yedamDanisan, 0));
  const provTotalEgitim = Math.max(1, allDistricts.reduce((s, d) => s + d.egitimSayisi, 0));
  const provTotalOkul = Math.max(1, allDistricts.reduce((s, d) => s + d.gencYesilayOkul, 0));

  const getRank = (getter: (d: DistrictStats) => number) => {
    const sorted = [...allDistricts].sort((a, b) => getter(b) - getter(a));
    return sorted.findIndex((d) => d.id === district.id) + 1;
  };

  return (
    <div className="space-y-3 animate-in fade-in duration-150">
      {/* Top Back Bar + Quick Metric Switcher */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#00473e] hover:text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 px-2.5 py-1.5 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>İlçe Özeti</span>
        </button>
        <span className="text-[10px] font-bold text-slate-400 truncate">
          {district.name} · Detay İnceleme
        </span>
      </div>

      {/* Compact Metric Switch Pills */}
      <div className="flex flex-wrap gap-1">
        {DISTRICT_METRIC_TABS.map((tab) => {
          const active = metric === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onSelectMetric(tab.key)}
              className={`px-2 py-1 rounded-lg text-[10px] font-extrabold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[#00473e] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 1. AKTİF GÖNÜLLÜ DETAYI */}
      {metric === 'gonullu' && (() => {
        const [uni, prof, kadin, saha] = splitExact(district.gonulluSayisi, [0.36, 0.24, 0.23, 0.17]);
        const sharePct = (district.gonulluSayisi / provTotalGonullu) * 100;
        const rank = getRank((d) => d.gonulluSayisi);
        const new2026 = Math.max(4, Math.round(district.gonulluSayisi * 0.22));
        const orientationRate = 84 + (seed % 12);

        return (
          <>
            <div className="rounded-xl bg-emerald-50/90 border border-emerald-200 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  <span>Aktif Gönüllü Detayı</span>
                </span>
                <span className="text-[10px] font-extrabold text-emerald-700 bg-white px-2 py-0.5 rounded-md border border-emerald-200 tabular-nums">
                  İl Sırası #{rank}/{allDistricts.length}
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-1.5">
                <span className="text-2xl font-black text-slate-900 tabular-nums">
                  {district.gonulluSayisi.toLocaleString('tr-TR')}
                </span>
                <span className="text-[11px] font-bold text-emerald-800 tabular-nums">
                  {province.name} payı: %{sharePct.toFixed(1)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center tabular-nums">
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">2026 YENİ</div>
                <div className="text-sm font-black text-emerald-700 mt-0.5">+{new2026}</div>
              </div>
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">ORYANTASYON</div>
                <div className="text-sm font-black text-slate-900 mt-0.5">%{orientationRate}</div>
              </div>
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">ORT. SAAT/AY</div>
                <div className="text-sm font-black text-teal-700 mt-0.5">{11 + (seed % 6)} sa</div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 space-y-2.5">
              <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider">
                Gönüllü Profil Dağılımı
              </div>
              {[
                { label: 'Üniversite & Genç Gönüllü', val: uni, color: 'bg-emerald-600' },
                { label: 'Meslek & Uzman Gönüllü', val: prof, color: 'bg-teal-600' },
                { label: 'Kadın & Aile Gönüllüsü', val: kadin, color: 'bg-[#80305C]' },
                { label: 'Saha & Etkinlik Ekibi', val: saha, color: 'bg-amber-500' },
              ].map((row) => {
                const pct = (row.val / Math.max(1, district.gonulluSayisi)) * 100;
                return (
                  <div key={row.label} className="text-[11px]">
                    <div className="flex justify-between font-bold text-slate-700 mb-0.5">
                      <span>{row.label}</span>
                      <span className="tabular-nums">
                        {row.val} <span className="text-slate-400">(%{pct.toFixed(0)})</span>
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className={`h-full ${row.color} rounded-full`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-xl p-3 border border-slate-200/80 space-y-2">
              <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider">
                Aktif İlçe Gönüllü Ekipleri
              </div>
              {[
                { name: `${district.name} TBM Saha Ekibi`, count: Math.max(6, Math.round(district.gonulluSayisi * 0.34)), note: 'Okul & meydan farkındalık standı' },
                { name: `${district.name} Gençlik Komisyonu`, count: Math.max(5, Math.round(district.gonulluSayisi * 0.28)), note: 'Spor, kültür ve akran etkinlikleri' },
                { name: `${district.name} Kadın Komisyonu`, count: Math.max(4, Math.round(district.gonulluSayisi * 0.22)), note: 'Aile seminerleri ve ev ziyaretleri' },
              ].map((team) => (
                <div key={team.name} className="flex items-center justify-between gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <div className="min-w-0">
                    <div className="text-[11px] font-extrabold text-slate-900 truncate">{team.name}</div>
                    <div className="text-[10px] text-slate-500 truncate">{team.note}</div>
                  </div>
                  <span className="text-[10.5px] font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md tabular-nums shrink-0">
                    {team.count} Kişi
                  </span>
                </div>
              ))}
            </div>
          </>
        );
      })()}

      {/* 2. KAYITLI ÜYE DETAYI */}
      {metric === 'uye' && (() => {
        const [asil, genc, fahri] = splitExact(district.uyeSayisi, [0.58, 0.24, 0.18]);
        const sharePct = (district.uyeSayisi / provTotalUye) * 100;
        const rank = getRank((d) => d.uyeSayisi);
        const regularDuesRate = 86 + (seed % 11);
        const newMembers = Math.max(8, Math.round(district.uyeSayisi * 0.14));

        return (
          <>
            <div className="rounded-xl bg-[#FBEAF2]/90 border border-[#E6C0D3] p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-[#80305C] uppercase tracking-wider flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Kayıtlı Üye Detayı</span>
                </span>
                <span className="text-[10px] font-extrabold text-[#80305C] bg-white px-2 py-0.5 rounded-md border border-[#E6C0D3] tabular-nums">
                  İl Sırası #{rank}/{allDistricts.length}
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-1.5">
                <span className="text-2xl font-black text-slate-900 tabular-nums">
                  {district.uyeSayisi.toLocaleString('tr-TR')}
                </span>
                <span className="text-[11px] font-bold text-[#80305C] tabular-nums">
                  {province.name} payı: %{sharePct.toFixed(1)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center tabular-nums">
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">2026 KAYIT</div>
                <div className="text-sm font-black text-[#80305C] mt-0.5">+{newMembers}</div>
              </div>
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">AİDAT UYUMU</div>
                <div className="text-sm font-black text-emerald-700 mt-0.5">%{regularDuesRate}</div>
              </div>
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">GÖNÜLLÜ ORANI</div>
                <div className="text-sm font-black text-slate-900 mt-0.5">
                  %{Math.min(100, Math.round((district.gonulluSayisi / Math.max(1, district.uyeSayisi)) * 100))}
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 space-y-2.5">
              <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider">
                Üyelik Tipi Dağılımı
              </div>
              {[
                { label: 'Asil Şube Üyesi', val: asil, color: 'bg-[#80305C]' },
                { label: 'Genç & Öğrenci Üye', val: genc, color: 'bg-emerald-600' },
                { label: 'Fahri & Destekçi Üye', val: fahri, color: 'bg-amber-500' },
              ].map((row) => {
                const pct = (row.val / Math.max(1, district.uyeSayisi)) * 100;
                return (
                  <div key={row.label} className="text-[11px]">
                    <div className="flex justify-between font-bold text-slate-700 mb-0.5">
                      <span>{row.label}</span>
                      <span className="tabular-nums">
                        {row.val.toLocaleString('tr-TR')} <span className="text-slate-400">(%{pct.toFixed(0)})</span>
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className={`h-full ${row.color} rounded-full`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-xl p-3 border border-slate-200/80 space-y-1.5 text-[11px]">
              <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider mb-1">
                Bağlı Teşkilat Bilgisi
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Birim</span>
                <span className="font-extrabold text-slate-900">{district.subeTemsilcilik}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">İlçe Sorumlusu</span>
                <span className="font-bold text-slate-800">{district.koordinator}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Teşkilat Statüsü</span>
                <span className="font-bold text-emerald-700">
                  {district.isMerkez ? 'Merkez Şube Yetki Alanı' : 'Aktif İlçe Temsilciliği'}
                </span>
              </div>
            </div>
          </>
        );
      })()}

      {/* 3. 2026 FAALİYET DETAYI */}
      {metric === 'faaliyet' && (() => {
        const [saha, seminer, spor, protokol] = splitExact(district.faaliyetSayisi, [0.35, 0.28, 0.22, 0.15]);
        const sharePct = (district.faaliyetSayisi / provTotalFaaliyet) * 100;
        const maxMonth = Math.max(...district.aylikFaaliyet.map((m) => m.sayi), 1);

        return (
          <>
            <div className="rounded-xl bg-blue-50/90 border border-blue-200 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-blue-800 uppercase tracking-wider flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5" />
                  <span>2026 Faaliyet Detayı</span>
                </span>
                <span className="text-[10px] font-extrabold text-blue-700 bg-white px-2 py-0.5 rounded-md border border-blue-200 tabular-nums">
                  İl Payı %{sharePct.toFixed(1)}
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-1.5">
                <span className="text-2xl font-black text-slate-900 tabular-nums">
                  {district.faaliyetSayisi.toLocaleString('tr-TR')} Faaliyet
                </span>
                <span className="text-[11px] font-bold text-blue-700 tabular-nums">
                  ~{(district.faaliyetSayisi * 165).toLocaleString('tr-TR')} temas
                </span>
              </div>
            </div>

            {/* 6-Month Bar Chart */}
            <div className="bg-white rounded-xl p-3 border border-slate-200/80">
              <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider mb-2 flex items-center justify-between">
                <span>Son 6 Aylık Faaliyet Dağılımı</span>
                <Calendar className="w-3.5 h-3.5 text-blue-600" />
              </div>
              <div className="flex items-end gap-2 h-24 pt-3 px-1">
                {district.aylikFaaliyet.map((m) => (
                  <div key={m.ay} className="flex-1 flex flex-col items-center justify-end h-full">
                    <span className="text-[9.5px] font-black text-blue-800 tabular-nums mb-0.5">
                      {m.sayi}
                    </span>
                    <div
                      className="w-full rounded-t-md bg-blue-600/85"
                      style={{ height: `${Math.max(18, (m.sayi / maxMonth) * 72)}%` }}
                    />
                    <span className="text-[9px] font-bold text-slate-500 mt-1">{m.ay}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Categories */}
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 space-y-2">
              <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider">
                Faaliyet Türü Dağılımı
              </div>
              {[
                { label: 'Farkındalık Standı & Saha', val: saha, color: 'bg-blue-600' },
                { label: 'Seminer, Panel & Konferans', val: seminer, color: 'bg-indigo-600' },
                { label: 'Spor & Sağlıklı Yaşam', val: spor, color: 'bg-emerald-600' },
                { label: 'Kurum & Protokol Ziyareti', val: protokol, color: 'bg-amber-500' },
              ].map((row) => {
                const pct = (row.val / Math.max(1, district.faaliyetSayisi)) * 100;
                return (
                  <div key={row.label} className="text-[11px]">
                    <div className="flex justify-between font-bold text-slate-700 mb-0.5">
                      <span>{row.label}</span>
                      <span className="tabular-nums">
                        {row.val} <span className="text-slate-400">(%{pct.toFixed(0)})</span>
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className={`h-full ${row.color} rounded-full`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Recent Highlighted District Events */}
            <div className="bg-white rounded-xl p-3 border border-slate-200/80 space-y-2">
              <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider">
                Öne Çıkan 2026 İlçe Etkinlikleri
              </div>
              {[
                { title: `${district.name} Meydanı Bağımlılıkla Mücadele Standı`, people: 320 + (seed % 180), date: 'Kasım 2026' },
                { title: `${district.name} Sağlıklı Yaşam Bisiklet & Yürüyüşü`, people: 190 + (seed % 110), date: 'Ekim 2026' },
                { title: `${district.name} Veli & Aile Farkındalık Buluşması`, people: 145 + (seed % 85), date: 'Eylül 2026' },
              ].map((ev) => (
                <div key={ev.title} className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <div className="text-[11px] font-extrabold text-slate-900 leading-snug">{ev.title}</div>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1">
                    <span data-no-randomize="true">{ev.date}</span>
                    <span className="font-bold text-blue-700 tabular-nums">{ev.people} Katılımcı</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        );
      })()}

      {/* 4. YEDAM DANIŞAN DETAYI */}
      {metric === 'yedam' && (() => {
        const sharePct = (district.yedamDanisan / provTotalYedam) * 100;
        const [bireysel, aile, atolye] = splitExact(Math.round(district.yedamDanisan * 2.8), [0.56, 0.27, 0.17]);
        const devamOrani = 74 + (seed % 14);

        return (
          <>
            <div className="rounded-xl bg-purple-50/90 border border-purple-200 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-purple-800 uppercase tracking-wider flex items-center gap-1.5">
                  <HeartHandshake className="w-3.5 h-3.5" />
                  <span>YEDAM Danışan Detayı</span>
                </span>
                <span className="text-[10px] font-extrabold text-purple-700 bg-white px-2 py-0.5 rounded-md border border-purple-200 tabular-nums">
                  115 Hattı · %{sharePct.toFixed(1)} Pay
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-1.5">
                <span className="text-2xl font-black text-purple-900 tabular-nums">
                  {district.yedamDanisan.toLocaleString('tr-TR')} Danışan
                </span>
                <span className="text-[11px] font-bold text-purple-700 tabular-nums">
                  Takip: %{devamOrani}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center tabular-nums">
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">BİREYSEL GÖR.</div>
                <div className="text-sm font-black text-purple-800 mt-0.5">{bireysel}</div>
              </div>
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">AİLE DESTEĞİ</div>
                <div className="text-sm font-black text-indigo-700 mt-0.5">{aile}</div>
              </div>
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">ATÖLYE/SOSYAL</div>
                <div className="text-sm font-black text-emerald-700 mt-0.5">{atolye}</div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 space-y-2.5">
              <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider">
                5 Bağımlılık Türüne Göre Danışanlar
              </div>
              {[
                { label: 'Tütün Bağımlılığı', val: district.bagimlilikBasvuru.tutun, color: 'bg-purple-600' },
                { label: 'Alkol Bağımlılığı', val: district.bagimlilikBasvuru.alkol, color: 'bg-indigo-600' },
                { label: 'Madde Bağımlılığı', val: district.bagimlilikBasvuru.madde, color: 'bg-amber-600' },
                { label: 'Kumar Bağımlılığı', val: district.bagimlilikBasvuru.kumar, color: 'bg-rose-600' },
                { label: 'İnternet / Teknoloji', val: district.bagimlilikBasvuru.internet, color: 'bg-emerald-600' },
              ].map((item) => {
                const pct = (item.val / Math.max(1, district.yedamDanisan)) * 100;
                return (
                  <div key={item.label} className="text-[11px]">
                    <div className="flex justify-between font-bold text-slate-700 mb-0.5">
                      <span>{item.label}</span>
                      <span className="tabular-nums">
                        {item.val} <span className="text-slate-400">(%{pct.toFixed(1)})</span>
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className={`h-full ${item.color} rounded-full`} style={{ width: `${Math.min(100, pct * 2)}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-xl bg-white border border-purple-200/70 p-3 flex items-start gap-2 text-[11px]">
              <ShieldCheck className="w-4 h-4 text-purple-700 shrink-0 mt-0.5" />
              <div className="text-slate-600 leading-relaxed">
                <strong className="text-slate-900">{province.name} YEDAM</strong> üzerinden tüm psiko-sosyal destek görüşmeleri ücretsiz ve tam gizlilik esaslı yürütülür.
              </div>
            </div>
          </>
        );
      })()}

      {/* 5. EĞİTİM SAYISI DETAYI */}
      {metric === 'egitim' && (() => {
        const [ilkokul, lise, veli, kamu] = splitExact(district.egitimSayisi, [0.34, 0.31, 0.21, 0.14]);
        const sharePct = (district.egitimSayisi / provTotalEgitim) * 100;
        const katilimci = district.egitimSayisi * 120;
        const formatorSayisi = Math.max(3, Math.round(district.egitimSayisi * 0.25));

        return (
          <>
            <div className="rounded-xl bg-amber-50/90 border border-amber-200 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>TBM & YBM Eğitim Detayı</span>
                </span>
                <span className="text-[10px] font-extrabold text-amber-800 bg-white px-2 py-0.5 rounded-md border border-amber-200 tabular-nums">
                  İl Payı %{sharePct.toFixed(1)}
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-1.5">
                <span className="text-2xl font-black text-slate-900 tabular-nums">
                  {district.egitimSayisi.toLocaleString('tr-TR')} Oturum
                </span>
                <span className="text-[11px] font-bold text-amber-800 tabular-nums">
                  {katilimci.toLocaleString('tr-TR')} Katılımcı
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center tabular-nums">
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">FORMATÖR</div>
                <div className="text-sm font-black text-amber-700 mt-0.5">{formatorSayisi}</div>
              </div>
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">ORT. KATILIM</div>
                <div className="text-sm font-black text-slate-900 mt-0.5">120 Kişi</div>
              </div>
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">MEMNUNİYET</div>
                <div className="text-sm font-black text-emerald-700 mt-0.5">%96.4</div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 space-y-2.5">
              <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider">
                Hedef Kitleye Göre Eğitim Oturumları
              </div>
              {[
                { label: 'TBM İlkokul & Ortaokul', val: ilkokul, color: 'bg-amber-500' },
                { label: 'TBM Lise & Gençlik', val: lise, color: 'bg-emerald-600' },
                { label: 'Yetişkin & Veli Seminerleri', val: veli, color: 'bg-blue-600' },
                { label: 'Kamu & Kurum İçi Eğitimler', val: kamu, color: 'bg-teal-600' },
              ].map((row) => {
                const pct = (row.val / Math.max(1, district.egitimSayisi)) * 100;
                return (
                  <div key={row.label} className="text-[11px]">
                    <div className="flex justify-between font-bold text-slate-700 mb-0.5">
                      <span>{row.label}</span>
                      <span className="tabular-nums">
                        {row.val} Oturum <span className="text-slate-400">(%{pct.toFixed(0)})</span>
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className={`h-full ${row.color} rounded-full`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-xl p-3 border border-slate-200/80 space-y-1.5">
              <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider">
                Öncelikli Müfredat Başlıkları
              </div>
              {[
                'Teknoloji ve Dijital Ekran Farkındalığı',
                'Tütün, Elektronik Sigara ve Pasif Etkilenim',
                'Sağlıklı Yaşam ve Akran Dayanışması',
              ].map((topic) => (
                <div key={topic} className="flex items-center gap-2 text-[11px] text-slate-700 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>{topic}</span>
                </div>
              ))}
            </div>
          </>
        );
      })()}

      {/* 6. GENÇ YEŞİLAY DETAYI */}
      {metric === 'genc_yesilay' && (() => {
        const [lise, ortaokul, uni] = splitExact(district.gencYesilayOkul, [0.55, 0.30, 0.15]);
        const sharePct = (district.gencYesilayOkul / provTotalOkul) * 100;
        const clubStudents = district.gencYesilayOkul * (24 + (seed % 12));

        const sampleSchools = [
          { name: `${district.name} Anadolu Lisesi`, level: 'Lise Kulübü', members: 34 + (seed % 18) },
          { name: `${district.name} Fen Lisesi`, level: 'Lise Kulübü', members: 28 + (seed % 14) },
          { name: `${district.name} Mesleki ve Teknik A.L.`, level: 'Lise Kulübü', members: 25 + (seed % 15) },
          { name: `${district.name} Merkez Ortaokulu`, level: 'Ortaokul Tems.', members: 22 + (seed % 12) },
        ].slice(0, Math.min(4, Math.max(2, district.gencYesilayOkul)));

        return (
          <>
            <div className="rounded-xl bg-lime-50/90 border border-lime-200 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-lime-800 uppercase tracking-wider flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Genç Yeşilay Okul & Kulüp Detayı</span>
                </span>
                <span className="text-[10px] font-extrabold text-lime-800 bg-white px-2 py-0.5 rounded-md border border-lime-200 tabular-nums">
                  İl Payı %{sharePct.toFixed(1)}
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-1.5">
                <span className="text-2xl font-black text-slate-900 tabular-nums">
                  {district.gencYesilayOkul} Okul
                </span>
                <span className="text-[11px] font-bold text-lime-800 tabular-nums">
                  ~{clubStudents.toLocaleString('tr-TR')} Kulüp Üyesi
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center tabular-nums">
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">LİSE KULÜBÜ</div>
                <div className="text-sm font-black text-lime-700 mt-0.5">{lise}</div>
              </div>
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">ORTAOKUL</div>
                <div className="text-sm font-black text-emerald-700 mt-0.5">{ortaokul}</div>
              </div>
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">ÜNİVERSİTE</div>
                <div className="text-sm font-black text-teal-700 mt-0.5">{uni}</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-3 border border-slate-200/80 space-y-2">
              <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider">
                Aktif Genç Yeşilay Okulları ({district.name})
              </div>
              {sampleSchools.map((sc) => (
                <div key={sc.name} className="flex items-center justify-between gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <div className="min-w-0">
                    <div className="text-[11px] font-extrabold text-slate-900 truncate">{sc.name}</div>
                    <div className="text-[10px] text-slate-500">{sc.level}</div>
                  </div>
                  <span className="text-[10.5px] font-black text-lime-800 bg-lime-100 px-2 py-0.5 rounded-md tabular-nums shrink-0">
                    {sc.members} Öğrenci
                  </span>
                </div>
              ))}
            </div>
          </>
        );
      })()}

      {/* 7. TOPLAM TOPLUMSAL ERİŞİM DETAYI */}
      {metric === 'erisim' && (() => {
        const sahaErisim = district.faaliyetSayisi * 165;
        const egitimErisim = district.egitimSayisi * 120;
        const gonulluErisim = Math.max(0, district.ulasilanKisi - sahaErisim - egitimErisim);

        return (
          <>
            <div className="rounded-xl bg-slate-900 text-white p-3.5">
              <div className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Toplumsal Erişim Kırılımı</span>
              </div>
              <div className="text-2xl font-black tabular-nums mt-1">
                {district.ulasilanKisi.toLocaleString('tr-TR')} Kişi
              </div>
              <div className="text-[11px] text-slate-300 mt-0.5">
                {district.name} ilçesi 2026 yılı toplam doğrudan temas sayısı
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 space-y-2.5">
              {[
                { label: `Saha & Etkinlik Teması (${district.faaliyetSayisi} faaliyet)`, val: sahaErisim, color: 'bg-blue-600' },
                { label: `TBM & YBM Eğitimleri (${district.egitimSayisi} oturum)`, val: egitimErisim, color: 'bg-amber-500' },
                { label: `Gönüllü & Hane Bilgilendirme (${district.gonulluSayisi} gönüllü)`, val: gonulluErisim, color: 'bg-emerald-600' },
              ].map((row) => {
                const pct = (row.val / Math.max(1, district.ulasilanKisi)) * 100;
                return (
                  <div key={row.label} className="text-[11px]">
                    <div className="flex justify-between font-bold text-slate-700 mb-0.5 gap-2">
                      <span className="truncate">{row.label}</span>
                      <span className="tabular-nums shrink-0">{row.val.toLocaleString('tr-TR')}</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className={`h-full ${row.color} rounded-full`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        );
      })()}
    </div>
  );
};

interface ProvinceStatDetailViewProps {
  metric: ProvinceMetricKey;
  province: ProvinceData;
  districts: DistrictStats[];
  onBack: () => void;
  onSelectMetric: (m: ProvinceMetricKey) => void;
  onSelectDistrict: (d: DistrictStats) => void;
}

const PROVINCE_METRIC_TABS: { key: ProvinceMetricKey; label: string }[] = [
  { key: 'sube', label: 'Şube' },
  { key: 'yedam', label: 'YEDAM' },
  { key: 'gonullu', label: 'Gönüllü' },
  { key: 'rehab', label: 'REHAB' },
  { key: 'genclik', label: 'Gençlik' },
  { key: 'tasinmaz', label: 'Taşınmaz' },
  { key: 'bagis', label: 'Bağış' },
];

export const ProvinceStatDetailView: React.FC<ProvinceStatDetailViewProps> = ({
  metric,
  province,
  districts,
  onBack,
  onSelectMetric,
  onSelectDistrict,
}) => {
  const totals = districts.reduce(
    (acc, d) => {
      acc.gonullu += d.gonulluSayisi;
      acc.uye += d.uyeSayisi;
      acc.faaliyet += d.faaliyetSayisi;
      acc.yedam += d.yedamDanisan;
      acc.egitim += d.egitimSayisi;
      acc.okul += d.gencYesilayOkul;
      acc.tutun += d.bagimlilikBasvuru.tutun;
      acc.alkol += d.bagimlilikBasvuru.alkol;
      acc.madde += d.bagimlilikBasvuru.madde;
      acc.kumar += d.bagimlilikBasvuru.kumar;
      acc.internet += d.bagimlilikBasvuru.internet;
      return acc;
    },
    { gonullu: 0, uye: 0, faaliyet: 0, yedam: 0, egitim: 0, okul: 0, tutun: 0, alkol: 0, madde: 0, kumar: 0, internet: 0 }
  );

  return (
    <div className="space-y-3 animate-in fade-in duration-150">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#00473e] hover:text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 px-2.5 py-1.5 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>İl Özeti</span>
        </button>
        <span className="text-[10px] font-bold text-slate-400 truncate">
          {province.name} · Detay İnceleme
        </span>
      </div>

      <div className="flex flex-wrap gap-1">
        {PROVINCE_METRIC_TABS.map((tab) => {
          const active = metric === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onSelectMetric(tab.key)}
              className={`px-2 py-1 rounded-lg text-[10px] font-extrabold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[#00473e] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ŞUBE */}
      {metric === 'sube' && (
        <>
          <div className="rounded-xl bg-[#FBEAF2]/90 border border-[#E6C0D3] p-3.5">
            <div className="text-[10px] font-black text-[#80305C] uppercase tracking-wider flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5" />
              <span>{province.name} Şube & Teşkilat Detayı</span>
            </div>
            <div className="flex items-baseline justify-between mt-1.5">
              <span className="text-2xl font-black text-slate-900 tabular-nums">
                {province.subeCount} Şube
              </span>
              <span className="text-[11px] font-bold text-[#80305C] tabular-nums">
                {totals.uye.toLocaleString('tr-TR')} Kayıtlı Üye
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-[10.5px] font-black text-slate-700 uppercase tracking-wider">
              İlçe Şube & Temsilcilik Dağılımı
            </div>
            {[...districts]
              .sort((a, b) => b.uyeSayisi - a.uyeSayisi)
              .map((dist) => (
                <button
                  key={dist.id}
                  type="button"
                  onClick={() => onSelectDistrict(dist)}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-[#FBEAF2]/60 border border-slate-200/70 hover:border-[#D69AB7] transition-colors text-left cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-slate-900 truncate">{dist.subeTemsilcilik}</div>
                    <div className="text-[10px] text-slate-500">Sorumlu: {dist.koordinator}</div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="text-[10.5px] font-black text-[#80305C] tabular-nums">
                      {dist.uyeSayisi.toLocaleString('tr-TR')} Üye
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </button>
              ))}
          </div>
        </>
      )}

      {/* YEDAM */}
      {metric === 'yedam' && (
        <>
          <div className="rounded-xl bg-purple-50/90 border border-purple-200 p-3.5">
            <div className="text-[10px] font-black text-purple-800 uppercase tracking-wider flex items-center gap-1.5">
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>{province.name} YEDAM Detayı</span>
            </div>
            <div className="flex items-baseline justify-between mt-1.5">
              <span className="text-2xl font-black text-purple-900 tabular-nums">
                {province.yedamCount} Merkez
              </span>
              <span className="text-[11px] font-bold text-purple-700 tabular-nums">
                {totals.yedam.toLocaleString('tr-TR')} Aktif Danışan
              </span>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 space-y-2">
            <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider">
              İl Geneli Bağımlılık Türü Dağılımı
            </div>
            {[
              { label: 'Tütün', val: totals.tutun, color: 'bg-purple-600' },
              { label: 'Alkol', val: totals.alkol, color: 'bg-indigo-600' },
              { label: 'Madde', val: totals.madde, color: 'bg-amber-600' },
              { label: 'Kumar', val: totals.kumar, color: 'bg-rose-600' },
              { label: 'İnternet', val: totals.internet, color: 'bg-emerald-600' },
            ].map((item) => {
              const pct = (item.val / Math.max(1, totals.yedam)) * 100;
              return (
                <div key={item.label} className="text-[11px]">
                  <div className="flex justify-between font-bold text-slate-700 mb-0.5">
                    <span>{item.label}</span>
                    <span className="tabular-nums">
                      {item.val.toLocaleString('tr-TR')} <span className="text-slate-400">(%{pct.toFixed(0)})</span>
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} rounded-full`} style={{ width: `${Math.min(100, pct * 2)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="space-y-1.5">
            <div className="text-[10.5px] font-black text-slate-700 uppercase tracking-wider">
              İlçelere Göre YEDAM Danışanları
            </div>
            {[...districts]
              .sort((a, b) => b.yedamDanisan - a.yedamDanisan)
              .slice(0, 6)
              .map((dist) => (
                <button
                  key={dist.id}
                  type="button"
                  onClick={() => onSelectDistrict(dist)}
                  className="w-full flex items-center justify-between p-2 rounded-xl bg-white hover:bg-purple-50 border border-slate-200/80 transition-colors text-left cursor-pointer text-xs"
                >
                  <span className="font-bold text-slate-800">{dist.name}</span>
                  <span className="font-black text-purple-800 tabular-nums flex items-center gap-1">
                    {dist.yedamDanisan} Danışan
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  </span>
                </button>
              ))}
          </div>
        </>
      )}

      {/* GÖNÜLLÜ */}
      {metric === 'gonullu' && (
        <>
          <div className="rounded-xl bg-emerald-50/90 border border-emerald-200 p-3.5">
            <div className="text-[10px] font-black text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              <span>{province.name} Gönüllü Ağı</span>
            </div>
            <div className="flex items-baseline justify-between mt-1.5">
              <span className="text-2xl font-black text-slate-900 tabular-nums">
                {totals.gonullu.toLocaleString('tr-TR')}
              </span>
              <span className="text-[11px] font-bold text-emerald-800 tabular-nums">
                {totals.faaliyet} Faaliyet · {totals.egitim} Eğitim
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-[10.5px] font-black text-slate-700 uppercase tracking-wider">
              En Aktif İlçeler (Gönüllü Sayısı)
            </div>
            {[...districts]
              .sort((a, b) => b.gonulluSayisi - a.gonulluSayisi)
              .map((dist) => {
                const pct = (dist.gonulluSayisi / Math.max(1, totals.gonullu)) * 100;
                return (
                  <button
                    key={dist.id}
                    type="button"
                    onClick={() => onSelectDistrict(dist)}
                    className="w-full p-2.5 rounded-xl bg-white hover:bg-emerald-50 border border-slate-200/80 transition-colors text-left cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-extrabold text-slate-900">{dist.name}</span>
                      <span className="font-black text-emerald-700 tabular-nums">
                        {dist.gonulluSayisi.toLocaleString('tr-TR')} (%{pct.toFixed(0)})
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${Math.min(100, pct * 2.5)}%` }} />
                    </div>
                  </button>
                );
              })}
          </div>
        </>
      )}

      {/* REHAB */}
      {metric === 'rehab' && (
        <>
          <div className="rounded-xl bg-amber-50/90 border border-amber-200 p-3.5">
            <div className="text-[10px] font-black text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{province.name} REHAB Merkezi Durumu</span>
            </div>
            <div className="text-2xl font-black text-amber-900 mt-1.5 tabular-nums">
              {province.rehapCount > 0 ? `${province.rehapCount} Yatılı Merkez` : 'Bölge Sevk Ağı'}
            </div>
            <p className="text-[11px] text-amber-900/80 mt-1 leading-relaxed">
              {province.rehapCount > 0
                ? `${province.name} bünyesinde aktif yatılı rehabilitasyon merkezi hizmet vermektedir.`
                : `${province.name} ilindeki yatılı rehabilitasyon yönlendirmeleri YEDAM klinik kurulu koordinasyonuyla Kayseri, Diyarbakır ve Bursa REHAB tesislerine yapılmaktadır.`}
            </p>
          </div>
          <div className="bg-white rounded-xl p-3 border border-slate-200/80 space-y-2 text-[11px]">
            <div className="flex justify-between">
              <span className="text-slate-500">YEDAM Sevk Koordinasyonu</span>
              <span className="font-extrabold text-emerald-700">Aktif (7/24)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Bölge</span>
              <span className="font-bold text-slate-800">{province.region}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">İl YEDAM Danışan Havuzu</span>
              <span className="font-black text-purple-800 tabular-nums">{totals.yedam.toLocaleString('tr-TR')}</span>
            </div>
          </div>
        </>
      )}

      {/* GENÇLİK MERKEZİ & GENÇ YEŞİLAY */}
      {metric === 'genclik' && (() => {
        const gencStats = getGencYesilayForProvince(province.id);
        return (
          <>
            <div className="rounded-xl bg-indigo-50/90 border border-indigo-200 p-3.5">
              <div className="text-[10px] font-black text-indigo-800 uppercase tracking-wider flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>{province.name} Gençlik & Genç Yeşilay</span>
              </div>
              <div className="flex items-baseline justify-between mt-1.5">
                <span className="text-2xl font-black text-indigo-900 tabular-nums">
                  {province.genclikCount} Gençlik M.
                </span>
                <span className="text-[11px] font-bold text-indigo-700 tabular-nums">
                  {totals.okul} Okul Kulübü
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-center tabular-nums">
              <div className="bg-white rounded-xl p-2.5 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">ÜNİVERSİTE KULÜBÜ</div>
                <div className="text-base font-black text-emerald-700 mt-0.5">{gencStats.uniCount}</div>
              </div>
              <div className="bg-white rounded-xl p-2.5 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">LİSE TEMSİLCİLİĞİ</div>
                <div className="text-base font-black text-indigo-700 mt-0.5">{gencStats.liseCount}</div>
              </div>
              <div className="bg-white rounded-xl p-2.5 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">AKTİF GENÇ ÜYE</div>
                <div className="text-base font-black text-slate-900 mt-0.5">
                  {gencStats.aktifGenc.toLocaleString('tr-TR')}
                </div>
              </div>
              <div className="bg-white rounded-xl p-2.5 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">AKRAN EĞİTMENİ</div>
                <div className="text-base font-black text-teal-700 mt-0.5">
                  {gencStats.akranEgitmeni.toLocaleString('tr-TR')}
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-[10.5px] font-black text-slate-700 uppercase tracking-wider">
                İlçelere Göre Genç Yeşilay Okulları
              </div>
              {[...districts]
                .sort((a, b) => b.gencYesilayOkul - a.gencYesilayOkul)
                .slice(0, 6)
                .map((dist) => (
                  <button
                    key={dist.id}
                    type="button"
                    onClick={() => onSelectDistrict(dist)}
                    className="w-full flex items-center justify-between p-2 rounded-xl bg-white hover:bg-indigo-50 border border-slate-200/80 transition-colors text-left cursor-pointer text-xs"
                  >
                    <span className="font-bold text-slate-800">{dist.name}</span>
                    <span className="font-black text-indigo-700 tabular-nums flex items-center gap-1">
                      {dist.gencYesilayOkul} Okul
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    </span>
                  </button>
                ))}
            </div>
          </>
        );
      })()}

      {/* TAŞINMAZ */}
      {metric === 'tasinmaz' && (() => {
        const total = Math.max(0, province.tasinmazCount);
        const [subeBina, yedamBina, sosyalAlan] = splitExact(total, [0.45, 0.35, 0.2]);
        return (
          <>
            <div className="rounded-xl bg-blue-50/90 border border-blue-200 p-3.5">
              <div className="text-[10px] font-black text-blue-800 uppercase tracking-wider flex items-center gap-1.5">
                <Home className="w-3.5 h-3.5" />
                <span>{province.name} Taşınmaz & Tesis Envanteri</span>
              </div>
              <div className="text-2xl font-black text-blue-900 mt-1.5 tabular-nums">
                {total} Taşınmaz
              </div>
              <p className="text-[11px] text-blue-800/80 mt-0.5">
                Mülkiyet, tahsis ve uzun dönem kullanım hakkı kapsamındaki tesisler
              </p>
            </div>

            <div className="bg-white rounded-xl p-3 border border-slate-200/80 space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                <span className="font-bold text-slate-700 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#80305C]" />
                  Şube & Temsilcilik Hizmet Binası
                </span>
                <span className="font-black text-slate-900 tabular-nums">{subeBina}</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                <span className="font-bold text-slate-700 flex items-center gap-1.5">
                  <HeartHandshake className="w-3.5 h-3.5 text-purple-600" />
                  YEDAM Danışma Merkezi
                </span>
                <span className="font-black text-slate-900 tabular-nums">{yedamBina}</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                <span className="font-bold text-slate-700 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-blue-600" />
                  Gençlik, Eğitim & Lojistik Alanı
                </span>
                <span className="font-black text-slate-900 tabular-nums">{sosyalAlan}</span>
              </div>
            </div>
          </>
        );
      })()}

      {/* BAĞIŞ & SPONSORLUK */}
      {metric === 'bagis' && (() => {
        const pBagis = getBagisStatsForProvince(province);
        const maxTrend = Math.max(...pBagis.aylikTrend.map((m) => m.tutarM), 0.1);
        return (
          <>
            <div className="rounded-xl bg-amber-50/90 border border-amber-200 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                  <HandCoins className="w-3.5 h-3.5 text-amber-600" />
                  <span>{province.name} Bağış & Sponsorluk</span>
                </span>
                <span className="text-[11px] font-black text-emerald-700 tabular-nums">
                  +%{pBagis.yillikArtis} Yıllık
                </span>
              </div>
              <div className="text-2xl font-black text-[#00473e] mt-1.5 tabular-nums">
                {formatMillionsTL(pBagis.toplamBagisM)}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-center tabular-nums">
              <div className="bg-white rounded-xl p-2.5 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">KURUMSAL SPONSORLUK</div>
                <div className="text-sm font-black text-amber-700 mt-0.5">{formatMillionsTL(pBagis.sponsorlukM)}</div>
              </div>
              <div className="bg-white rounded-xl p-2.5 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">BİREYSEL & DİJİTAL</div>
                <div className="text-sm font-black text-emerald-700 mt-0.5">{formatMillionsTL(pBagis.bireyselM)}</div>
              </div>
              <div className="bg-white rounded-xl p-2.5 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">TOPLAM BAĞIŞÇI</div>
                <div className="text-sm font-black text-slate-900 mt-0.5">
                  {pBagis.bagisciSayisi.toLocaleString('tr-TR')}
                </div>
              </div>
              <div className="bg-white rounded-xl p-2.5 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">SPONSOR FİRMA</div>
                <div className="text-sm font-black text-slate-900 mt-0.5">{pBagis.kurumsalSponsorSayisi}</div>
              </div>
            </div>

            <div className="rounded-xl bg-teal-50/90 border border-teal-200 p-3 space-y-1">
              <div className="text-[10px] font-black text-teal-900 uppercase tracking-wider flex items-center gap-1.5">
                <MessageSquareText className="w-3.5 h-3.5 text-teal-600" />
                <span>2423 SMS Bağış İstatistiği</span>
              </div>
              <div className="flex items-baseline justify-between tabular-nums">
                <span className="text-base font-black text-[#00473e]">
                  {pBagis.smsAdedi.toLocaleString('tr-TR')} SMS
                </span>
                <span className="text-sm font-black text-teal-800">
                  {formatCurrencyTL(pBagis.smsTutarTL)}
                </span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-3 border border-slate-200/80">
              <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider mb-2">
                6 Aylık Bağış Trendi (M ₺)
              </div>
              <div className="flex items-end gap-2 h-24 pt-3 px-1">
                {pBagis.aylikTrend.map((m) => (
                  <div key={m.label} className="flex-1 flex flex-col items-center justify-end h-full">
                    <span className="text-[9px] font-black text-amber-800 tabular-nums mb-0.5">
                      {m.tutarM.toFixed(1)}
                    </span>
                    <div
                      className="w-full rounded-t-md bg-amber-500/85"
                      style={{ height: `${Math.max(18, (m.tutarM / maxTrend) * 72)}%` }}
                    />
                    <span className="text-[9px] font-bold text-slate-500 mt-1">{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        );
      })()}
    </div>
  );
};

export type UyefMetricKey =
  | 'kurulus'
  | 'temsilci'
  | 'faaliyet'
  | 'gonullu'
  | 'birim'
  | 'erisim';

interface UyefStatDetailViewProps {
  metric: UyefMetricKey;
  country: UyefCountry;
  randomSeed: number;
  onBack: () => void;
  onSelectMetric: (m: UyefMetricKey) => void;
}

const UYEF_METRIC_TABS: { key: UyefMetricKey; label: string }[] = [
  { key: 'kurulus', label: 'Kuruluş' },
  { key: 'temsilci', label: 'Temsilci' },
  { key: 'faaliyet', label: 'Faaliyet' },
  { key: 'gonullu', label: 'Gönüllü' },
  { key: 'birim', label: 'Birim' },
  { key: 'erisim', label: 'Erişim' },
];

export const UyefStatDetailView: React.FC<UyefStatDetailViewProps> = ({
  metric,
  country,
  randomSeed,
  onBack,
  onSelectMetric,
}) => {
  const stats = getUyefCountryStats(country, randomSeed);
  const seed = country.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0) + stats.foundingYear;

  const continentCountries = UYEF_COUNTRIES.filter((c) => c.continent === country.continent);
  const continentStats = continentCountries.map((c) => ({
    country: c,
    stats: getUyefCountryStats(c, randomSeed),
  }));

  const getContinentRank = (getter: (s: ReturnType<typeof getUyefCountryStats>) => number) => {
    const sorted = [...continentStats].sort((a, b) => getter(b.stats) - getter(a.stats));
    return sorted.findIndex((item) => item.country.id === country.id) + 1;
  };

  const activeYears = Math.max(1, 2026 - stats.foundingYear);

  return (
    <div className="space-y-3 animate-in fade-in duration-150">
      {/* Back Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#00473e] hover:text-emerald-900 bg-cyan-50 hover:bg-cyan-100 border border-cyan-200/80 px-2.5 py-1.5 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Ülke Özeti</span>
        </button>
        <span className="text-[10px] font-bold text-slate-400 truncate">
          {country.name} · {UYEF_SHORT_NAME} Detay
        </span>
      </div>

      {/* Quick Metric Tabs */}
      <div className="flex flex-wrap gap-1">
        {UYEF_METRIC_TABS.map((tab) => {
          const active = metric === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onSelectMetric(tab.key)}
              className={`px-2 py-1 rounded-lg text-[10px] font-extrabold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[#00473e] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 1. KURULUŞ YILI & TARİHÇE */}
      {metric === 'kurulus' && (() => {
        const oldestSorted = [...continentCountries].sort((a, b) => a.foundingYear - b.foundingYear);
        const seniorityRank = oldestSorted.findIndex((c) => c.id === country.id) + 1;
        const milestones = [
          {
            year: String(stats.foundingYear),
            title: country.isHeadquarters ? 'Türkiye Yeşilay Cemiyeti Kuruluşu' : 'Resmî Kuruluş & Tescil',
            desc: `${country.capital} merkezli ${country.organizationName} faaliyetlerine başladı.`,
          },
          {
            year: String(Math.min(2026, stats.foundingYear + (country.isHeadquarters ? 96 : 1))),
            title: 'UYEF Federasyon Entegrasyonu',
            desc: country.isHeadquarters
              ? 'Uluslararası Yeşilay Federasyonu (UYEF) kurucu merkezi olarak küresel ağ liderliği üstlenildi.'
              : 'Uluslararası Yeşilay Federasyonu tam üyeliği ve ortak tüzük uyumu tamamlandı.',
          },
          {
            year: String(Math.min(2026, Math.max(stats.foundingYear + 2, 2021))),
            title: 'TBM & Genç Yeşilay Yayılımı',
            desc: `${stats.programs} uluslararası önleme ve gençlik programı yerel dillere uyarlandı.`,
          },
          {
            year: '2026',
            title: 'Aktif Bölgesel Dönem',
            desc: `${country.continent} kıtasında ${stats.localBranches} yerel birim ile kesintisiz saha operasyonu sürüyor.`,
          },
        ];

        return (
          <>
            <div className="rounded-xl bg-amber-50/90 border border-amber-200 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-600" />
                  <span>Kuruluş & Tarihçe Detayı</span>
                </span>
                <span className="text-[10px] font-extrabold text-amber-800 bg-white px-2 py-0.5 rounded-md border border-amber-200 tabular-nums">
                  {activeYears} Yıllık Geçmiş
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-1.5">
                <span data-no-randomize="true" className="text-2xl font-black text-slate-900 tabular-nums">
                  {stats.foundingYear}
                </span>
                <span className="text-[11px] font-bold text-amber-800">
                  {country.isHeadquarters ? 'UYEF Kurucu Merkez' : 'Tam Üye Ülke Yeşilayı'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="bg-white rounded-xl p-2.5 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">MERKEZ ŞEHİR</div>
                <div className="text-xs font-black text-slate-900 mt-0.5 truncate">{country.capital}</div>
              </div>
              <div className="bg-white rounded-xl p-2.5 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">KITA KIDEM SIRASI</div>
                <div className="text-xs font-black text-teal-700 mt-0.5 tabular-nums">
                  #{seniorityRank} / {continentCountries.length} ({country.continent})
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 space-y-2">
              <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider">
                Kurumsal Dönüm Noktaları
              </div>
              {milestones.map((m) => (
                <div key={`${m.year}-${m.title}`} className="bg-white p-2.5 rounded-lg border border-slate-200/70">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold text-slate-900">{m.title}</span>
                    <span
                      data-no-randomize="true"
                      className="text-[10px] font-black text-emerald-800 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded tabular-nums shrink-0"
                    >
                      {m.year}
                    </span>
                  </div>
                  <p className="text-[10.5px] text-slate-600 mt-1 leading-snug">{m.desc}</p>
                </div>
              ))}
            </div>
          </>
        );
      })()}

      {/* 2. TEMSİLCİ SAYISI */}
      {metric === 'temsilci' && (() => {
        const [yonetim, bolge, genclik, formator] = splitExact(stats.representatives, [0.18, 0.34, 0.26, 0.22]);
        const rank = getContinentRank((s) => s.representatives);
        const accredRate = 92 + (seed % 7);

        return (
          <>
            <div className="rounded-xl bg-cyan-50/90 border border-cyan-200 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-cyan-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-cyan-700" />
                  <span>Temsilci Kadrosu Detayı</span>
                </span>
                <span className="text-[10px] font-extrabold text-cyan-800 bg-white px-2 py-0.5 rounded-md border border-cyan-200 tabular-nums">
                  {country.continent} #{rank}/{continentCountries.length}
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-1.5">
                <span className="text-2xl font-black text-slate-900 tabular-nums">
                  {stats.representatives.toLocaleString('tr-TR')} Temsilci
                </span>
                <span className="text-[11px] font-bold text-cyan-800 tabular-nums">
                  Akreditasyon: %{accredRate}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center tabular-nums">
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">PROGRAM</div>
                <div className="text-sm font-black text-cyan-800 mt-0.5">{stats.programs}</div>
              </div>
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">BİRİM/TEMS.</div>
                <div className="text-sm font-black text-slate-900 mt-0.5">
                  {(stats.representatives / Math.max(1, stats.localBranches)).toFixed(1)}
                </div>
              </div>
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">KÜRESEL AĞ</div>
                <div className="text-sm font-black text-emerald-700 mt-0.5">Aktif</div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 space-y-2.5">
              <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider">
                Görev Rollerine Göre Temsilciler
              </div>
              {[
                { label: 'Bölge & Şehir Temsilcileri', val: bolge, color: 'bg-cyan-600' },
                { label: 'Gençlik & Üniversite Elçileri', val: genclik, color: 'bg-emerald-600' },
                { label: 'TBM & Önleme Formatörleri', val: formator, color: 'bg-teal-600' },
                { label: 'Ülke Yönetim Kurulu', val: yonetim, color: 'bg-[#00473e]' },
              ].map((row) => {
                const pct = (row.val / Math.max(1, stats.representatives)) * 100;
                return (
                  <div key={row.label} className="text-[11px]">
                    <div className="flex justify-between font-bold text-slate-700 mb-0.5">
                      <span>{row.label}</span>
                      <span className="tabular-nums">
                        {row.val.toLocaleString('tr-TR')} <span className="text-slate-400">(%{pct.toFixed(0)})</span>
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className={`h-full ${row.color} rounded-full`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        );
      })()}

      {/* 3. YILLIK FAALİYET */}
      {metric === 'faaliyet' && (() => {
        const [egitim, saha, genclik, isbirligi] = splitExact(stats.annualActivityVolume, [0.36, 0.28, 0.22, 0.14]);
        const rank = getContinentRank((s) => s.annualActivityVolume);
        const months = ['Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
        const monthCounts = splitExact(Math.round(stats.annualActivityVolume * 0.54), [0.14, 0.13, 0.17, 0.19, 0.20, 0.17]);
        const maxMonth = Math.max(...monthCounts, 1);

        return (
          <>
            <div className="rounded-xl bg-emerald-50/90 border border-emerald-200 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5" />
                  <span>Yıllık Faaliyet Detayı</span>
                </span>
                <span className="text-[10px] font-extrabold text-emerald-800 bg-white px-2 py-0.5 rounded-md border border-emerald-200 tabular-nums">
                  {country.continent} #{rank}/{continentCountries.length}
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-1.5">
                <span className="text-2xl font-black text-emerald-950 tabular-nums">
                  {stats.annualActivityVolume.toLocaleString('tr-TR')}
                </span>
                <span className="text-[11px] font-bold text-emerald-700 tabular-nums">
                  {stats.programs} Aktif Program
                </span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-3 border border-slate-200/80">
              <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider mb-2">
                Son 6 Aylık Operasyon Dağılımı
              </div>
              <div className="flex items-end gap-2 h-24 pt-3 px-1">
                {months.map((ay, idx) => (
                  <div key={ay} className="flex-1 flex flex-col items-center justify-end h-full">
                    <span className="text-[9px] font-black text-emerald-800 tabular-nums mb-0.5">
                      {monthCounts[idx]}
                    </span>
                    <div
                      className="w-full rounded-t-md bg-emerald-600/85"
                      style={{ height: `${Math.max(18, (monthCounts[idx] / maxMonth) * 72)}%` }}
                    />
                    <span className="text-[9px] font-bold text-slate-500 mt-1">{ay}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 space-y-2">
              <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider">
                Faaliyet Kırılımı
              </div>
              {[
                { label: 'TBM & Önleme Eğitimleri', val: egitim, color: 'bg-emerald-600' },
                { label: 'Saha & Farkındalık Kampanyaları', val: saha, color: 'bg-teal-600' },
                { label: 'Genç Yeşilay & Spor Etkinlikleri', val: genclik, color: 'bg-cyan-600' },
                { label: 'Bölgesel Sempozyum & Diplomasi', val: isbirligi, color: 'bg-amber-500' },
              ].map((row) => {
                const pct = (row.val / Math.max(1, stats.annualActivityVolume)) * 100;
                return (
                  <div key={row.label} className="text-[11px]">
                    <div className="flex justify-between font-bold text-slate-700 mb-0.5">
                      <span>{row.label}</span>
                      <span className="tabular-nums">
                        {row.val.toLocaleString('tr-TR')} <span className="text-slate-400">(%{pct.toFixed(0)})</span>
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className={`h-full ${row.color} rounded-full`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-xl p-3 border border-slate-200/80 space-y-2">
              <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider">
                2026 Öne Çıkan Uluslararası Etkinlikler
              </div>
              {[
                { title: `${country.capital} Bağımlılıkla Mücadele Farkındalık Haftası`, date: 'Kasım 2026' },
                { title: `${country.name} Genç Yeşilay Akran Eğitimi Çalıştayı`, date: 'Ekim 2026' },
                { title: `UYEF ${country.continent} Bölgesel İş Birliği Forumu`, date: 'Eylül 2026' },
              ].map((ev) => (
                <div key={ev.title} className="p-2 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-slate-800 leading-snug">{ev.title}</span>
                  <span data-no-randomize="true" className="text-[9.5px] font-bold text-emerald-700 shrink-0">
                    {ev.date}
                  </span>
                </div>
              ))}
            </div>
          </>
        );
      })()}

      {/* 4. AKTİF GÖNÜLLÜ */}
      {metric === 'gonullu' && (() => {
        const [genc, meslek, aile, saha] = splitExact(stats.volunteers, [0.40, 0.24, 0.20, 0.16]);
        const rank = getContinentRank((s) => s.volunteers);
        const new2026 = Math.max(25, Math.round(stats.volunteers * 0.21));
        const orientation = 86 + (seed % 11);

        return (
          <>
            <div className="rounded-xl bg-teal-50/90 border border-teal-200 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-teal-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-teal-700" />
                  <span>Aktif Gönüllü Ağı Detayı</span>
                </span>
                <span className="text-[10px] font-extrabold text-teal-800 bg-white px-2 py-0.5 rounded-md border border-teal-200 tabular-nums">
                  {country.continent} #{rank}/{continentCountries.length}
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-1.5">
                <span className="text-2xl font-black text-slate-900 tabular-nums">
                  {stats.volunteers.toLocaleString('tr-TR')}
                </span>
                <span className="text-[11px] font-bold text-teal-800 tabular-nums">
                  +{new2026.toLocaleString('tr-TR')} (2026)
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center tabular-nums">
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">ORYANTASYON</div>
                <div className="text-sm font-black text-teal-700 mt-0.5">%{orientation}</div>
              </div>
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">TEMS./GÖNÜLLÜ</div>
                <div className="text-sm font-black text-slate-900 mt-0.5">
                  {Math.round(stats.volunteers / Math.max(1, stats.representatives)).toLocaleString('tr-TR')}
                </div>
              </div>
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">BİRİM ORT.</div>
                <div className="text-sm font-black text-emerald-700 mt-0.5">
                  {Math.round(stats.volunteers / Math.max(1, stats.localBranches)).toLocaleString('tr-TR')}
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 space-y-2.5">
              <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider">
                Gönüllü Profil Dağılımı
              </div>
              {[
                { label: 'Üniversite & Genç Gönüllüler', val: genc, color: 'bg-teal-600' },
                { label: 'Akademisyen & Meslek Uzmanı', val: meslek, color: 'bg-emerald-600' },
                { label: 'Topluluk & Aile Gönüllüleri', val: aile, color: 'bg-cyan-600' },
                { label: 'Saha & Organizasyon Ekibi', val: saha, color: 'bg-amber-500' },
              ].map((row) => {
                const pct = (row.val / Math.max(1, stats.volunteers)) * 100;
                return (
                  <div key={row.label} className="text-[11px]">
                    <div className="flex justify-between font-bold text-slate-700 mb-0.5">
                      <span>{row.label}</span>
                      <span className="tabular-nums">
                        {row.val.toLocaleString('tr-TR')} <span className="text-slate-400">(%{pct.toFixed(0)})</span>
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className={`h-full ${row.color} rounded-full`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        );
      })()}

      {/* 5. YEREL BİRİM */}
      {metric === 'birim' && (() => {
        const [sube, universite, ofis] = splitExact(stats.localBranches, [0.46, 0.34, 0.20]);
        const rank = getContinentRank((s) => s.localBranches);
        const unitSamples = [
          { name: `${country.capital} Merkez Temsilciliği`, role: 'Ana Koordinasyon Merkezi', active: true },
          { name: `${country.name} Genç Yeşilay Masası`, role: 'Üniversite & Akran Ağı', active: true },
          { name: `${country.name} TBM Eğitim Ofisi`, role: 'Önleme & Müfredat Birimi', active: true },
          { name: `${country.continent} Bölgesel Destek Birimi`, role: 'Saha & Paydaş İletişimi', active: true },
        ].slice(0, Math.min(4, Math.max(2, stats.localBranches)));

        return (
          <>
            <div className="rounded-xl bg-blue-50/90 border border-blue-200 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-blue-800 uppercase tracking-wider flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Yerel Birim & Teşkilat Detayı</span>
                </span>
                <span className="text-[10px] font-extrabold text-blue-800 bg-white px-2 py-0.5 rounded-md border border-blue-200 tabular-nums">
                  {country.continent} #{rank}/{continentCountries.length}
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-1.5">
                <span className="text-2xl font-black text-slate-900 tabular-nums">
                  {stats.localBranches.toLocaleString('tr-TR')} Birim
                </span>
                <span className="text-[11px] font-bold text-blue-700">
                  Merkez: {country.capital}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center tabular-nums">
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">ŞUBE / MERKEZ</div>
                <div className="text-sm font-black text-blue-700 mt-0.5">{sube}</div>
              </div>
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">ÜNİVERSİTE</div>
                <div className="text-sm font-black text-emerald-700 mt-0.5">{universite}</div>
              </div>
              <div className="bg-white rounded-xl p-2 border border-slate-200/80">
                <div className="text-[9.5px] font-bold text-slate-400">EĞİTİM OFİSİ</div>
                <div className="text-sm font-black text-teal-700 mt-0.5">{ofis}</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-3 border border-slate-200/80 space-y-2">
              <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider">
                Öne Çıkan Yerel Yapılanmalar
              </div>
              {unitSamples.map((u) => (
                <div key={u.name} className="flex items-center justify-between gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <div className="min-w-0">
                    <div className="text-[11px] font-extrabold text-slate-900 truncate">{u.name}</div>
                    <div className="text-[10px] text-slate-500 truncate">{u.role}</div>
                  </div>
                  <span className="text-[9.5px] font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md shrink-0">
                    Aktif
                  </span>
                </div>
              ))}
            </div>
          </>
        );
      })()}

      {/* 6. YILLIK ERİŞİM */}
      {metric === 'erisim' && (() => {
        const [okul, dijital, saha, aile] = splitExact(stats.annualReach, [0.38, 0.27, 0.22, 0.13]);
        const continentReachTotal = Math.max(
          1,
          continentStats.reduce((sum, item) => sum + item.stats.annualReach, 0)
        );
        const continentShare = (stats.annualReach / continentReachTotal) * 100;
        const perActivity = Math.round(stats.annualReach / Math.max(1, stats.annualActivityVolume));

        return (
          <>
            <div className="rounded-xl bg-purple-50/90 border border-purple-200 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-purple-800 uppercase tracking-wider flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" />
                  <span>Yıllık Toplumsal Erişim Detayı</span>
                </span>
                <span className="text-[10px] font-extrabold text-purple-800 bg-white px-2 py-0.5 rounded-md border border-purple-200 tabular-nums">
                  {country.continent} Payı %{continentShare.toFixed(1)}
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-1.5">
                <span className="text-2xl font-black text-purple-950 tabular-nums">
                  {stats.annualReach.toLocaleString('tr-TR')}
                </span>
                <span className="text-[11px] font-bold text-purple-700 tabular-nums">
                  ~{perActivity.toLocaleString('tr-TR')} kişi/faaliyet
                </span>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 space-y-2.5">
              <div className="text-[10.5px] font-black text-slate-800 uppercase tracking-wider">
                Erişim Kanalları Kırılımı
              </div>
              {[
                { label: 'Okul & Gençlik Programları', val: okul, color: 'bg-purple-600' },
                { label: 'Dijital & Medya Farkındalığı', val: dijital, color: 'bg-indigo-600' },
                { label: 'Saha Etkinlikleri & Seminerler', val: saha, color: 'bg-emerald-600' },
                { label: 'Aile & Toplum Bilgilendirme', val: aile, color: 'bg-amber-500' },
              ].map((row) => {
                const pct = (row.val / Math.max(1, stats.annualReach)) * 100;
                return (
                  <div key={row.label} className="text-[11px]">
                    <div className="flex justify-between font-bold text-slate-700 mb-0.5">
                      <span>{row.label}</span>
                      <span className="tabular-nums">
                        {row.val.toLocaleString('tr-TR')} <span className="text-slate-400">(%{pct.toFixed(0)})</span>
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className={`h-full ${row.color} rounded-full`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-xl bg-white border border-purple-200/70 p-3 flex items-start gap-2 text-[11px]">
              <Globe className="w-4 h-4 text-purple-700 shrink-0 mt-0.5" />
              <div className="text-slate-600 leading-relaxed">
                <strong className="text-slate-900">{country.organizationName}</strong>, {stats.programs} ortak UYEF programı ile {country.continent} genelinde bağımlılıkla mücadele farkındalığını artırmaktadır.
              </div>
            </div>
          </>
        );
      })()}
    </div>
  );
};

