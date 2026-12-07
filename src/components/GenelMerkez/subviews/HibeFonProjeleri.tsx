import React, { useState } from 'react';
import { Layers, Award, Calendar, TrendingUp, Search, Download, DollarSign, FileText } from 'lucide-react';

interface GrantProject {
  id: string;
  kod: string;
  ad: string;
  fonKurulusu: string;
  butce: string;
  yesilayPayi: string;
  baslangic: string;
  bitis: string;
  asama: 'Yürütmede' | 'Raporlamada' | 'Başvuru/Değerlendirme' | 'Tamamlandı';
  ilerleme: number;
  koordinator: string;
}

const GRANTS: GrantProject[] = [
  {
    id: 'GNT-01',
    kod: 'EU-ERASMUS-2024-YTH',
    ad: 'Youth Against Addiction: Empowering Communities Through Digital Wellness',
    fonKurulusu: 'Avrupa Birliği Erasmus+ Gençlik Programı',
    butce: '420.000 €',
    yesilayPayi: '185.000 €',
    baslangic: '01.01.2024',
    bitis: '31.12.2026',
    asama: 'Yürütmede',
    ilerleme: 72,
    koordinator: 'Dr. Mehmet Dinç',
  },
  {
    id: 'GNT-02',
    kod: 'TUBITAK-1001-2025',
    ad: 'Genç Yetişkinlerde Davranışsal Bağımlılıkların Nörobiyolojik Belirteçleri ve AI Tahmin Modelleri',
    fonKurulusu: 'TÜBİTAK 1001 Bilimsel ve Teknolojik Araştırma Fonu',
    butce: '3.850.000 ₺',
    yesilayPayi: '3.850.000 ₺',
    baslangic: '15.09.2025',
    bitis: '15.09.2027',
    asama: 'Yürütmede',
    ilerleme: 45,
    koordinator: 'Prof. Dr. Peyami Çelikcan',
  },
  {
    id: 'GNT-03',
    kod: 'ISTKA-2025-SOSYAL',
    ad: 'YEDAM Bağımsız Yaşam ve Mesleki Rehabilitasyon Atölyeleri Altyapı Desteği',
    fonKurulusu: 'İstanbul Kalkınma Ajansı (İSTKA)',
    butce: '8.400.000 ₺',
    yesilayPayi: '6.720.000 ₺',
    baslangic: '01.03.2025',
    bitis: '01.03.2026',
    asama: 'Raporlamada',
    ilerleme: 95,
    koordinator: 'Uzm. Psk. Melike Şimşek',
  },
  {
    id: 'GNT-04',
    kod: 'WHO-EURO-2025-PREV',
    ad: 'Ulusal Tütün Kontrolü ve Gençlerde Yeni Nesil Nikotin Ürünleriyle Mücadele İnisiyatifi',
    fonKurulusu: 'Dünya Sağlık Örgütü (WHO) Avrupa Bölge Ofisi',
    butce: '280.000 $',
    yesilayPayi: '280.000 $',
    baslangic: '01.06.2025',
    bitis: '01.06.2027',
    asama: 'Yürütmede',
    ilerleme: 60,
    koordinator: 'Dr. Selim Aktaş',
  },
  {
    id: 'GNT-05',
    kod: 'HORIZON-HLTH-2026',
    ad: 'Predictive Analytics for Adolescent Mental Health and Substance Vulnerability in Urban Areas',
    fonKurulusu: 'Horizon Europe Sağlık Kümesi',
    butce: '1.250.000 €',
    yesilayPayi: '340.000 €',
    baslangic: '01.10.2026',
    bitis: '01.10.2029',
    asama: 'Başvuru/Değerlendirme',
    ilerleme: 20,
    koordinator: 'Dr. Serhat Kaya (Teknoloji A.Ş.)',
  },
];

export const HibeFonProjeleri: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = GRANTS.filter((g) => {
    return (
      g.ad.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.fonKurulusu.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.kod.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="flex-1 p-6 overflow-y-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Hibe ve Fon Projeleri
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Paydaş İlişkiler ve Proje Yönetimi · Ulusal ve Uluslararası Fon Portföyü
          </p>
        </div>

        <button className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-xl text-xs font-bold border border-emerald-200 transition-colors">
          <Download className="w-3.5 h-3.5" />
          <span>Hibe Portföy Raporu</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400">Toplam Hibe Fon Hacmi</span>
          <p className="text-2xl font-extrabold text-[#00473e] mt-1">64.8 Milyon ₺</p>
          <span className="text-[10px] text-emerald-600 font-bold mt-1 block">Aktif 14 Proje Konsorsiyumu</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400">Uluslararası Fon Payı</span>
          <p className="text-2xl font-extrabold text-blue-700 mt-1">%58</p>
          <span className="text-[10px] text-blue-600 font-semibold mt-1 block">AB Erasmus+ & DSÖ Destekleri</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400">Ortalama Fon Tamamlanma</span>
          <p className="text-2xl font-extrabold text-purple-700 mt-1">%78.5</p>
          <span className="text-[10px] text-purple-600 font-semibold mt-1 block">Denetim ve İlerleme Raporu</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400">Başvuru Aşamasındaki Fonlar</span>
          <p className="text-2xl font-extrabold text-amber-600 mt-1">5 Proje</p>
          <span className="text-[10px] text-slate-500 font-medium mt-1 block">Horizon Europe & Kalkınma</span>
        </div>
      </div>

      {/* Grant Projects Table */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs">
        <div className="mb-4 relative">
          <input
            type="text"
            placeholder="Proje adı, fon kuruluşu veya kod ara..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        </div>

        <div className="space-y-3">
          {filtered.map((g) => (
            <div key={g.id} className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-all">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold text-slate-400">{g.kod}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      {g.fonKurulusu}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 mt-1">{g.ad}</h4>
                </div>
                <div className="flex items-center gap-4 text-right">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold">Toplam Bütçe</span>
                    <span className="text-xs font-extrabold text-slate-800">{g.butce}</span>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                      g.asama === 'Yürütmede'
                        ? 'bg-emerald-100 text-emerald-800'
                        : g.asama === 'Raporlamada'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {g.asama}
                  </span>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-500">
                <span>Koordinatör: <strong className="text-slate-700">{g.koordinator}</strong></span>
                <span>Dönem: {g.baslangic} - {g.bitis}</span>
                <span className="text-emerald-700 font-bold">İlerleme: %{g.ilerleme}</span>
              </div>
              <div className="mt-2 w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${g.ilerleme}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
