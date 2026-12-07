import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  GraduationCap,
  Building,
  Users,
  Award,
  Calendar,
  TrendingUp,
  Search,
  Sparkles,
  CheckCircle2,
  BookOpen,
  BarChart3,
  MapPin,
  ChevronDown,
  ChevronUp,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { ProvinceData } from '../types';
import { getProvinceGencYesilayDetails, HighSchoolRepDetail } from '../data/gencYesilayData';
import { useDataRandomizer } from '../context/RandomizerContext';

interface GencYesilayProvinceViewProps {
  province: ProvinceData;
  onClose?: () => void;
  onSwitchToProvinceOverview?: () => void;
  embedded?: boolean;
}

export const GencYesilayProvinceView: React.FC<GencYesilayProvinceViewProps> = ({
  province,
  onClose,
  onSwitchToProvinceOverview,
  embedded = false,
}) => {
  const { randomVersion } = useDataRandomizer();
  const [subTab, setSubTab] = useState<'universities' | 'highschools' | 'analytics'>('universities');
  const [uniSearch, setUniSearch] = useState('');
  const [liseSearch, setLiseSearch] = useState('');
  const [selectedSchoolType, setSelectedSchoolType] = useState<string>('all');
  const [expandedUniId, setExpandedUniId] = useState<string | null>(null);

  const detail = useMemo(() => {
    void randomVersion;
    return getProvinceGencYesilayDetails(province.id, province.name, province.plate);
  }, [province.id, province.name, province.plate, randomVersion]);

  const filteredUniversities = useMemo(() => {
    const q = uniSearch.trim().toLowerCase();
    if (!q) return detail.universities;
    return detail.universities.filter(
      (u) =>
        u.universityName.toLowerCase().includes(q) ||
        u.clubName.toLowerCase().includes(q) ||
        u.president.toLowerCase().includes(q) ||
        u.advisor.toLowerCase().includes(q) ||
        u.code.toLowerCase().includes(q)
    );
  }, [detail.universities, uniSearch]);

  const filteredHighSchools = useMemo(() => {
    const q = liseSearch.trim().toLowerCase();
    return detail.highSchools.filter((s) => {
      if (selectedSchoolType !== 'all' && s.schoolType !== selectedSchoolType) {
        return false;
      }
      if (!q) return true;
      return (
        s.schoolName.toLowerCase().includes(q) ||
        s.district.toLowerCase().includes(q) ||
        s.counselor.toLowerCase().includes(q) ||
        s.schoolType.toLowerCase().includes(q)
      );
    });
  }, [detail.highSchools, liseSearch, selectedSchoolType]);

  const maxMonthlyVal = useMemo(() => {
    const vals = detail.monthlyActivity.flatMap((m) => [m.uniKatilim, m.liseKatilim]);
    return Math.max(100, ...vals);
  }, [detail.monthlyActivity]);

  const content = (
    <div data-native-randomized="true" className={embedded ? 'space-y-4 sm:space-y-5' : 'max-w-[1600px] w-full mx-auto p-3 sm:p-6 pb-20 md:pb-6 space-y-4 sm:space-y-6 flex-1'}>
      {/* Hero Banner & City KPIs */}
      <div className="bg-gradient-to-r from-[#01352c] via-emerald-900 to-lime-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-lime-400/10 blur-2xl pointer-events-none" />
        <div className="absolute right-24 bottom-0 w-40 h-40 rounded-full bg-emerald-400/10 blur-xl pointer-events-none" />

        <div className="relative z-10 flex flex-wrap items-start justify-between gap-3 sm:gap-4">
          <div className="flex items-start sm:items-center gap-3 sm:gap-4">
            <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl bg-lime-400/20 border border-lime-300/30 flex items-center justify-center text-lime-300 shrink-0 shadow-inner">
              <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full bg-lime-400/20 text-lime-200 border border-lime-300/30 text-[10px] font-black uppercase tracking-wider">
                  Plaka: {province.plate ? (province.plate < 10 ? `0${province.plate}` : province.plate) : 'KKTC'} · {province.region}
                </span>
                <span className="text-xs font-bold text-emerald-200/90">
                  Genç Yeşilay İl Teşkilatı & Öğrenci Toplulukları
                </span>
              </div>
              <h1 className="text-xl sm:text-3xl font-black tracking-tight uppercase">
                {province.name} — Üniversite & Lise Detayları
              </h1>
              <p className="text-xs sm:text-sm text-emerald-100/80 mt-0.5">
                {detail.stats.uniCount} aktif üniversite kulübü ve {detail.stats.liseCount} lise Yeşilay temsilciliğinin canlı istatistik ve faaliyet dökümü
              </p>
            </div>
          </div>

          {!embedded && onSwitchToProvinceOverview && (
            <button
              onClick={onSwitchToProvinceOverview}
              className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold border border-white/25 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-lime-300" />
              <span>Tüm İl Tesislerini Gör (Şube & YEDAM)</span>
            </button>
          )}
        </div>

        {/* 6 City-Specific KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-5 relative z-10">
          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5">
            <div className="flex items-center justify-between text-[10px] font-bold text-lime-200 uppercase">
              <span>Üniversite Kulübü</span>
              <GraduationCap className="w-3.5 h-3.5 text-lime-300" />
            </div>
            <div className="text-2xl font-black mt-1">{detail.stats.uniCount}</div>
            <div className="text-[10px] text-white/70 mt-0.5">Aktif kampüs topluluğu</div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5">
            <div className="flex items-center justify-between text-[10px] font-bold text-purple-200 uppercase">
              <span>Lise Temsilciliği</span>
              <Building className="w-3.5 h-3.5 text-purple-300" />
            </div>
            <div className="text-2xl font-black mt-1">{detail.stats.liseCount}</div>
            <div className="text-[10px] text-white/70 mt-0.5">Yeşilay Kulübü & Kolu</div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5">
            <div className="flex items-center justify-between text-[10px] font-bold text-emerald-200 uppercase">
              <span>Aktif Genç Üye</span>
              <Users className="w-3.5 h-3.5 text-emerald-300" />
            </div>
            <div className="text-2xl font-black mt-1">{detail.stats.aktifGenc.toLocaleString('tr-TR')}</div>
            <div className="text-[10px] text-white/70 mt-0.5">Kayıtlı Genç Yeşilaylı</div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5">
            <div className="flex items-center justify-between text-[10px] font-bold text-sky-200 uppercase">
              <span>Akran Formatörü</span>
              <Award className="w-3.5 h-3.5 text-sky-300" />
            </div>
            <div className="text-2xl font-black mt-1">{detail.stats.akranEgitmeni}</div>
            <div className="text-[10px] text-white/70 mt-0.5">Sertifikalı eğitmen</div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5">
            <div className="flex items-center justify-between text-[10px] font-bold text-amber-200 uppercase">
              <span>Yıllık Etkinlik</span>
              <Calendar className="w-3.5 h-3.5 text-amber-300" />
            </div>
            <div className="text-2xl font-black mt-1">{detail.totalEvents.toLocaleString('tr-TR')}</div>
            <div className="text-[10px] text-white/70 mt-0.5">{detail.totalProjects} aktif üniversite projesi</div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5">
            <div className="flex items-center justify-between text-[10px] font-bold text-teal-200 uppercase">
              <span>Ulaşılan Öğrenci</span>
              <TrendingUp className="w-3.5 h-3.5 text-teal-300" />
            </div>
            <div className="text-2xl font-black mt-1">{detail.totalStudentsReached.toLocaleString('tr-TR')}</div>
            <div className="text-[10px] text-white/70 mt-0.5">TBM & kampüs erişimi</div>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSubTab('universities')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-2 cursor-pointer ${
              subTab === 'universities'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Üniversite Kulüpleri ({detail.stats.uniCount})</span>
          </button>

          <button
            onClick={() => setSubTab('highschools')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-2 cursor-pointer ${
              subTab === 'highschools'
                ? 'bg-purple-700 text-white shadow-sm'
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Building className="w-4 h-4" />
            <span>Lise Temsilcilikleri ({detail.stats.liseCount})</span>
          </button>

          <button
            onClick={() => setSubTab('analytics')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-2 cursor-pointer ${
              subTab === 'analytics'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>İstatistik & Dağılım Analizi</span>
          </button>
        </div>

        <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1.5 px-2">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>{province.name} İl Genç Yeşilay Koordinatörlüğü</span>
        </span>
      </div>

      {/* TAB 1: ÜNİVERSİTE KULÜPLERİ */}
      {subTab === 'universities' && (
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-lime-700" />
                <span>{province.name} Üniversite Genç Yeşilay Kulüpleri ({detail.universities.length} Üniversite)</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Satırlara tıklayarak ilgili üniversite topluluğunun aktif projelerini ve kampüs faaliyetlerini inceleyebilirsiniz.
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={uniSearch}
                onChange={(e) => setUniSearch(e.target.value)}
                placeholder="Üniversite, başkan veya kod ara..."
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px]">
                  <th className="pb-3 pr-3">KOD</th>
                  <th className="pb-3 pr-3">ÜNİVERSİTE & TOPLULUK</th>
                  <th className="pb-3 pr-3">KULÜP BAŞKANI</th>
                  <th className="pb-3 pr-3">AKADEMİK DANIŞMAN</th>
                  <th className="pb-3 pr-3 text-right">AKTİF ÜYE</th>
                  <th className="pb-3 pr-3 text-right">AKRAN EĞİTMENİ</th>
                  <th className="pb-3 pr-3 text-right">PROJE / ETKİNLİK</th>
                  <th className="pb-3 pr-3 text-right">ERİŞİM</th>
                  <th className="pb-3 text-right">DURUM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredUniversities.map((uni) => {
                  const isExpanded = expandedUniId === uni.id;
                  return (
                    <React.Fragment key={uni.id}>
                      <tr
                        onClick={() => setExpandedUniId(isExpanded ? null : uni.id)}
                        className="hover:bg-lime-50/40 transition-colors cursor-pointer"
                      >
                        <td className="py-3.5 pr-3 font-mono font-bold text-slate-400 text-[11px] whitespace-nowrap">
                          {uni.code}
                        </td>
                        <td className="py-3.5 pr-3">
                          <div className="flex items-center gap-2">
                            <span className="w-7 h-7 rounded-lg bg-lime-100 text-lime-800 flex items-center justify-center shrink-0">
                              <GraduationCap className="w-4 h-4" />
                            </span>
                            <div>
                              <div className="font-extrabold text-slate-900">{uni.universityName}</div>
                              <div className="text-[10px] text-slate-500 font-medium">{uni.campus}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 pr-3 font-semibold text-slate-700 whitespace-nowrap">{uni.president}</td>
                        <td className="py-3.5 pr-3 text-slate-600 whitespace-nowrap">{uni.advisor}</td>
                        <td className="py-3.5 pr-3 text-right font-black text-emerald-700 whitespace-nowrap">
                          {uni.activeMembers.toLocaleString('tr-TR')} Üye
                        </td>
                        <td className="py-3.5 pr-3 text-right font-bold text-sky-700 whitespace-nowrap">
                          {uni.peerEducators} Kişi
                        </td>
                        <td className="py-3.5 pr-3 text-right whitespace-nowrap">
                          <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-bold text-[10px] mr-1">
                            {uni.activeProjects} Proje
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 font-bold text-[10px]">
                            {uni.annualEvents} Etkinlik
                          </span>
                        </td>
                        <td className="py-3.5 pr-3 text-right font-extrabold text-slate-700 whitespace-nowrap">
                          {uni.studentsReached.toLocaleString('tr-TR')} Öğrenci
                        </td>
                        <td className="py-3.5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                                uni.status === 'Yüksek Performans'
                                  ? 'bg-lime-100 text-lime-800 border border-lime-200'
                                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              }`}
                            >
                              {uni.status}
                            </span>
                            {isExpanded ? (
                              <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                            )}
                          </div>
                        </td>
                      </tr>
                      {isExpanded && (
                        <tr className="bg-lime-50/40">
                          <td colSpan={9} className="px-4 py-3.5 border-b border-lime-200/60">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <div className="space-y-1">
                                <span className="text-[10px] font-black uppercase text-lime-800 tracking-wider flex items-center gap-1">
                                  <Sparkles className="w-3 h-3" /> Öne Çıkan Kampüs Faaliyetleri & Projeler
                                </span>
                                <div className="flex flex-wrap gap-2 mt-1">
                                  {uni.highlights.map((h, i) => (
                                    <span
                                      key={i}
                                      className="px-2.5 py-1 rounded-lg bg-white border border-lime-200 text-[11px] font-bold text-slate-700 flex items-center gap-1"
                                    >
                                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                      {h}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <div className="text-right text-[11px] text-slate-600">
                                <span className="font-bold text-slate-800">{uni.clubName}</span>
                                <p className="text-[10px] text-slate-500">Yıllık Kampüs Erişimi: {uni.studentsReached.toLocaleString('tr-TR')} üniversite öğrencisi</p>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredUniversities.length === 0 && (
            <div className="text-center py-8 text-xs text-slate-400">
              Arama kriterine uygun üniversite kulübü bulunamadı.
            </div>
          )}
        </div>
      )}

      {/* TAB 2: LİSE TEMSİLCİLİKLERİ */}
      {subTab === 'highschools' && (
        <div className="space-y-5">
          {/* School Type Distribution Grid */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-purple-600" />
                  <span>{province.name} Okul Türüne Göre Lise Temsilcilik Dağılımı ({detail.stats.liseCount} Lise)</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Milli Eğitim Bakanlığı iş birliğiyle aktif Yeşilay Kulübü ve Kolu faaliyet gösteren liselerin tür bazlı istatistikleri
                </p>
              </div>
              <button
                onClick={() => setSelectedSchoolType('all')}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-colors cursor-pointer ${
                  selectedSchoolType === 'all'
                    ? 'bg-purple-700 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Tüm Okul Türleri ({detail.stats.liseCount})
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {detail.schoolTypeBreakdown.map((st) => {
                const isActive = selectedSchoolType === st.type;
                return (
                  <div
                    key={st.type}
                    onClick={() => setSelectedSchoolType(isActive ? 'all' : st.type)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      isActive
                        ? 'ring-2 ring-purple-500 border-purple-400 bg-purple-50/40 shadow-sm'
                        : `${st.bgLight} hover:shadow-xs`
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[11px] font-extrabold ${st.textColor} line-clamp-1`}>
                        {st.type}
                      </span>
                      <span className="text-[10px] font-black text-slate-500">%{st.percentage}</span>
                    </div>
                    <div className="text-2xl font-black text-slate-900 mt-1.5">
                      {st.count} <span className="text-xs font-bold text-slate-500">Lise</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/80 rounded-full overflow-hidden mt-2.5">
                      <div className={`h-full ${st.color} rounded-full`} style={{ width: `${Math.max(8, st.percentage)}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detailed High Schools Table */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-purple-600" />
                  <span>Öne Çıkan Aktif Lise Yeşilay Kulüpleri & Temsilcilikleri</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  İl genelinde {detail.stats.liseCount} liseden örnek temsilcilik okulları, rehber öğretmenler ve TBM seminer istatistikleri
                </p>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={liseSearch}
                  onChange={(e) => setLiseSearch(e.target.value)}
                  placeholder="Lise adı, ilçe veya rehber öğretmen ara..."
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px]">
                    <th className="pb-3 pr-3">KOD</th>
                    <th className="pb-3 pr-3">LİSE ADI</th>
                    <th className="pb-3 pr-3">OKUL TÜRÜ</th>
                    <th className="pb-3 pr-3">İLÇE</th>
                    <th className="pb-3 pr-3">DANIŞMAN REHBER ÖĞRETMEN</th>
                    <th className="pb-3 pr-3 text-right">TEMSİLCİ ÖĞRENCİ</th>
                    <th className="pb-3 pr-3 text-right">TBM SEMİNERİ</th>
                    <th className="pb-3 text-right">ULAŞILAN ÖĞRENCİ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredHighSchools.map((school: HighSchoolRepDetail) => (
                    <tr key={school.id} className="hover:bg-purple-50/30 transition-colors">
                      <td className="py-3 pr-3 font-mono font-bold text-slate-400 text-[11px] whitespace-nowrap">
                        {school.code}
                      </td>
                      <td className="py-3 pr-3 font-extrabold text-slate-900">{school.schoolName}</td>
                      <td className="py-3 pr-3 whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 border border-purple-100 font-bold text-[10px]">
                          {school.schoolType}
                        </span>
                      </td>
                      <td className="py-3 pr-3 text-slate-600 font-medium whitespace-nowrap">{school.district}</td>
                      <td className="py-3 pr-3 text-slate-700 font-semibold whitespace-nowrap">{school.counselor}</td>
                      <td className="py-3 pr-3 text-right font-extrabold text-emerald-700 whitespace-nowrap">
                        {school.repCount} Öğrenci
                      </td>
                      <td className="py-3 pr-3 text-right font-bold text-blue-700 whitespace-nowrap">
                        {school.tbmSeminars} Seminer
                      </td>
                      <td className="py-3 text-right font-black text-slate-800 whitespace-nowrap">
                        {school.studentsReached.toLocaleString('tr-TR')} Öğrenci
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredHighSchools.length === 0 && (
              <div className="text-center py-8 text-xs text-slate-400">
                Seçili filtreye uygun lise temsilciliği bulunamadı.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: İSTATİSTİK & DAĞILIM ANALİZİ */}
      {subTab === 'analytics' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Monthly Participation Bar Chart */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-black text-slate-900">
                  Aylık Üniversite & Lise Etkinlik Katılımı (May – Eki 2026)
                </h3>
                <p className="text-xs text-slate-500">
                  {province.name} genelinde gençlik etkinliklerine katılan öğrenci sayıları
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs font-bold">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-lime-600 inline-block" />
                  <span className="text-slate-600">Üniversite</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-purple-600 inline-block" />
                  <span className="text-slate-600">Lise</span>
                </div>
              </div>
            </div>

            <div className="h-60 w-full flex items-end justify-between gap-4 border-b border-slate-200 px-3 pt-4">
              {detail.monthlyActivity.map((m, idx) => {
                const uniH = Math.max(12, Math.round((m.uniKatilim / maxMonthlyVal) * 100));
                const liseH = Math.max(12, Math.round((m.liseKatilim / maxMonthlyVal) * 100));
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group">
                    <div className="w-full flex items-end justify-center gap-2 h-full">
                      <div className="flex flex-col items-center justify-end h-full">
                        <span className="text-[9px] font-bold text-lime-700 mb-1">
                          {m.uniKatilim.toLocaleString('tr-TR')}
                        </span>
                        <div
                          style={{ height: `${uniH}%` }}
                          className="w-5 sm:w-7 bg-lime-600 rounded-t-lg transition-all group-hover:bg-lime-500"
                        />
                      </div>
                      <div className="flex flex-col items-center justify-end h-full">
                        <span className="text-[9px] font-bold text-purple-700 mb-1">
                          {m.liseKatilim.toLocaleString('tr-TR')}
                        </span>
                        <div
                          style={{ height: `${liseH}%` }}
                          className="w-5 sm:w-7 bg-purple-600 rounded-t-lg transition-all group-hover:bg-purple-500"
                        />
                      </div>
                    </div>
                    <span className="text-xs font-extrabold text-slate-700 mt-2">{m.month}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* TBM Seminar Topics Breakdown */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm space-y-4">
            <div>
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Bağımlılık Alanlarına Göre Eğitim & Seminer Dağılımı</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {province.name} kampüs ve liselerinde yürütülen TBM ve akran eğitimi başlıkları
              </p>
            </div>

            <div className="space-y-3.5 pt-1">
              {detail.seminarTopics.map((item, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-700">{item.topic}</span>
                    <span className="font-extrabold text-slate-900">
                      {item.count} Seminer <span className="text-slate-400 font-semibold">(%{item.percent})</span>
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-100">
                <span className="text-[10px] font-bold text-emerald-700 uppercase block">Üniversite / Lise Oranı</span>
                <span className="text-sm font-black text-slate-900">
                  {detail.stats.uniCount} Üni · {detail.stats.liseCount} Lise
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-lime-50/70 border border-lime-200">
                <span className="text-[10px] font-bold text-lime-800 uppercase block">Akran Eğitmeni Kapsaması</span>
                <span className="text-sm font-black text-slate-900">
                  {detail.stats.akranEgitmeni} Sertifikalı Genç
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <div className="flex-1 overflow-y-auto bg-[#f4f7f5] text-slate-800 flex flex-col h-full animate-in fade-in duration-200">
      {/* Sticky Top Breadcrumb & Return Bar */}
      <div className="bg-white border-b border-slate-200/80 px-3.5 sm:px-6 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-2 shadow-2xs sticky top-0 z-30">
        <div className="flex items-center gap-1.5 sm:gap-2 text-xs font-bold text-slate-500 min-w-0">
          <span className="text-lime-700 font-extrabold flex items-center gap-1 shrink-0">
            <GraduationCap className="w-4 h-4" />
            <span className="hidden sm:inline">Genç Yeşilay (Üni & Lise)</span>
            <span className="sm:hidden">Genç Yeşilay</span>
          </span>
          <span>/</span>
          <span className="text-slate-900 font-black truncate">{province.name} Detayları</span>
        </div>

        <button
          onClick={onClose}
          className="px-3 sm:px-4 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-emerald-700" />
          <span>Haritaya Dön</span>
        </button>
      </div>

      {content}
    </div>
  );
};
