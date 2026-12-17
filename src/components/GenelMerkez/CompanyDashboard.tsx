import React, { useState } from 'react';
import { 
  Briefcase, 
  Trophy, 
  Cpu, 
  Users, 
  TrendingUp, 
  Calendar, 
  Award, 
  Building, 
  CheckCircle2, 
  Clock, 
  Download, 
  Search,
  ExternalLink,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { COMPANIES_DATA, PROTOCOLS_LIST } from '../../data/mockData';
import { GenelMerkezSection } from '../../types';
import { useDataRandomizer } from '../../context/RandomizerContext';

interface CompanyDashboardProps {
  section: GenelMerkezSection;
  subitemId: string;
}

export const CompanyDashboard: React.FC<CompanyDashboardProps> = ({
  section,
  subitemId,
}) => {
  const { randomVersion } = useDataRandomizer();
  void randomVersion;
  const [protocolSearch, setProtocolSearch] = useState('');
  const [protocolStatus, setProtocolStatus] = useState<string>('all');

  // If section is paydas_iliskiler and looking at protocol list
  if (section === 'paydas_iliskiler') {
    const filteredProtocols = PROTOCOLS_LIST.filter((p) => {
      const matchSearch =
        p.kurumAdi.toLowerCase().includes(protocolSearch.toLowerCase()) ||
        p.konu.toLowerCase().includes(protocolSearch.toLowerCase()) ||
        p.protokolNo.toLowerCase().includes(protocolSearch.toLowerCase());
      const matchStatus = protocolStatus === 'all' || p.durum === protocolStatus;
      return matchSearch && matchStatus;
    });

    return (
      <div className="flex-1 p-3.5 sm:p-6 overflow-y-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
              Protokol Listesi
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Paydaş İlişkiler ve Proje Yönetimi · Kurumsal İşbirlikleri
            </p>
          </div>
          <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-xl border border-emerald-200 self-start sm:self-auto">
            Toplam {PROTOCOLS_LIST.length} Aktif Protokol
          </span>
        </div>

        {/* Protocol metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-5 sm:mb-6">
          <div className="card card-yesilay bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-100 shadow-xs">
            <span className="text-[11px] font-semibold text-slate-400">Aktif Protokoller</span>
            <p className="text-xl sm:text-2xl font-extrabold text-emerald-700 mt-1 tabular-nums">42</p>
          </div>
          <div className="card card-yesilay bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-100 shadow-xs">
            <span className="text-[11px] font-semibold text-slate-400">Bakanlık Düzeyi</span>
            <p className="text-xl sm:text-2xl font-extrabold text-blue-700 mt-1 tabular-nums">14</p>
          </div>
          <div className="card card-yesilay bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-100 shadow-xs">
            <span className="text-[11px] font-semibold text-slate-400">Üniversite Ortaklıkları</span>
            <p className="text-xl sm:text-2xl font-extrabold text-purple-700 mt-1 tabular-nums">22</p>
          </div>
          <div className="card card-yesilay bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-100 shadow-xs">
            <span className="text-[11px] font-semibold text-slate-400">Yenileme Sürecinde</span>
            <p className="text-xl sm:text-2xl font-extrabold text-amber-600 mt-1 tabular-nums">3</p>
          </div>
        </div>

        {/* Protocols Table */}
        <div className="card card-yesilay bg-white rounded-2xl border border-slate-100 p-3.5 sm:p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="relative w-full sm:flex-1 sm:min-w-[240px]">
              <input
                type="text"
                placeholder="Kurum adı, protokol konusu veya no ara..."
                value={protocolSearch}
                onChange={(e) => setProtocolSearch(e.target.value)}
                className="form-control form-control-yesilay w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>
            <select
              value={protocolStatus}
              onChange={(e) => setProtocolStatus(e.target.value)}
              className="form-select form-select-yesilay w-auto text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">Tüm Durumlar</option>
              <option value="Aktif">Aktif</option>
              <option value="Yenilemede">Yenilemede</option>
              <option value="Tamamlandı">Tamamlandı</option>
            </select>
          </div>

          <div className="table-responsive overflow-x-auto rounded-xl border border-slate-100">
            <table className="table table-hover table-yesilay align-middle w-full text-left text-xs mb-0">
              <thead className="bg-slate-50/80 text-slate-600 font-bold border-b border-slate-200/60">
                <tr>
                  <th className="py-3 px-4">Protokol No</th>
                  <th className="py-3 px-4">İşbirliği Yapılan Kurum</th>
                  <th className="py-3 px-4">Kapsam & Konu</th>
                  <th className="py-3 px-4">Kategori</th>
                  <th className="py-3 px-4">Tarih Aralığı</th>
                  <th className="py-3 px-4">Durum</th>
                  <th className="py-3 px-4">Koordinatör</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredProtocols.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-600">{p.protokolNo}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{p.kurumAdi}</td>
                    <td className="py-3 px-4 text-slate-600 max-w-xs">{p.konu}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold text-[10px]">
                        {p.kategori}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-500 font-mono text-[11px]">
                      {p.baslangicTarihi} - {p.bitisTarihi}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          p.durum === 'Aktif'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {p.durum}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{p.koordinator}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // Company details
  const companyKey =
    section === 'danismanlik_pazarlama'
      ? 'danismanlik_pazarlama'
      : section === 'spor_as'
      ? 'spor_as'
      : 'teknoloji_as';

  const company = COMPANIES_DATA[companyKey];
  if (!company) return null;

  return (
    <div className="flex-1 p-3.5 sm:p-6 overflow-y-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-extrabold rounded-md uppercase tracking-wide">
              Yeşilay İştiraki
            </span>
            <span className="text-xs text-slate-400">Kuruluş: {company.foundedYear}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
            {company.name}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">{company.title}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="sm:text-right">
            <span className="text-[10px] text-slate-400 block font-semibold">Yönetim Kurulu Başkanı</span>
            <span className="text-xs font-bold text-slate-800">{company.yonetimKuruluBaskani}</span>
          </div>
        </div>
      </div>

      {/* Highlights Bar */}
      <div
        className={`grid gap-3 sm:gap-4 mb-5 sm:mb-6 ${
          company.genelMudur ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-1 sm:grid-cols-3'
        }`}
      >
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Toplam Kadro</span>
            <Users className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{company.personelSayisi} Kişi</p>
          <span className="text-[10px] text-emerald-600 font-bold mt-1 inline-block">
            Tüm haklar vakıf bünyesinde
          </span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Faaliyet / Ciro Hacmi</span>
            <TrendingUp className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{company.ciro}</p>
          <span className="text-[10px] text-slate-500 font-medium mt-1 inline-block">
            Sosyal fayda fonuna aktarılır
          </span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Aktif Proje / Girişim</span>
            <Award className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{company.aktifProjeler} Proje</p>
          <span className="text-[10px] text-purple-600 font-semibold mt-1 inline-block">
            81 il koordinasyonunda
          </span>
        </div>

        {company.genelMudur && (
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-semibold">Genel Müdür</span>
              <Building className="w-4 h-4 text-amber-600" />
            </div>
            <p className="text-base font-extrabold text-slate-900 mt-2 truncate">{company.genelMudur}</p>
            <span className="text-[10px] text-slate-500 font-medium mt-1 inline-block">
              İcra Kurulu Üyesi
            </span>
          </div>
        )}
      </div>

      {/* Description & Departments */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 border border-slate-100 shadow-xs">
          <h3 className="text-sm font-bold text-slate-800 mb-2">Faaliyet Kapsamı ve Misyon</h3>
          <p className="text-xs text-slate-600 leading-relaxed">{company.description}</p>
          <p className="text-xs text-slate-500 leading-relaxed mt-2.5">{company.ozet}</p>

          <h4 className="text-xs font-bold text-slate-800 mt-5 mb-3">
            Devam Eden Stratejik Projeler
          </h4>
          <div className="space-y-3">
            {company.projeler.map((proj, idx) => (
              <div key={idx} className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-slate-800">{proj.name}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                    {proj.status}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500">{proj.desc}</p>
                <div className="mt-2.5 w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-emerald-600 h-full rounded-full transition-all"
                    style={{ width: `${proj.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Departman Kadro Dağılımı */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-1">Departman & Kadro Dağılımı</h3>
            <p className="text-[11px] text-slate-400 mb-4">Şirket içi uzmanlık dağılımı</p>

            <div className="space-y-3">
              {company.departmanlar.map((dep, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex justify-between items-center text-xs mb-1">
                    <span className="font-semibold text-slate-700">{dep.name}</span>
                    <span className="font-bold text-slate-900">{dep.count} Çalışan</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-[#00a86b] h-full rounded-full"
                      style={{ width: `${(dep.count / company.personelSayisi) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 p-3 rounded-xl bg-emerald-50/70 border border-emerald-100 flex items-center gap-2.5 text-xs text-emerald-800">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Tüm iştirakler Yeşilay Cemiyeti ve Vakfı genel denetim ve etik ilkelerine tabidir.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
