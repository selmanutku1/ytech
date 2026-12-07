import React, { useState } from 'react';
import { Handshake, Building2, CheckCircle2, Award, Search, Users, ExternalLink } from 'lucide-react';

interface Partner {
  id: string;
  name: string;
  sektor: string;
  seviye: 'Stratejik Ortak' | 'Kurumsal Destekçi' | 'Proje Bazlı';
  calismaAlani: string;
  baslangic: number;
  durum: 'Aktif' | 'Görüşmede';
  etkiSayisi: string;
}

const PARTNERS: Partner[] = [
  {
    id: 'PRT-THY',
    name: 'Türk Hava Yolları',
    sektor: 'Havacılık & Ulaşım',
    seviye: 'Stratejik Ortak',
    calismaAlani: 'Uçak İçi Bağımlılık Farkındalık Yayınları & Personel Sağlık Taramaları',
    baslangic: 2019,
    durum: 'Aktif',
    etkiSayisi: '2.5 Milyon Yolcu',
  },
  {
    id: 'PRT-TT',
    name: 'Türk Telekom',
    sektor: 'Telekomünikasyon',
    seviye: 'Stratejik Ortak',
    calismaAlani: '115 YEDAM Çağrı Hattı Altyapı Sponsorluğu & Dijital Bağımlılık Kampanyası',
    baslangic: 2021,
    durum: 'Aktif',
    etkiSayisi: '850 Bin Genç',
  },
  {
    id: 'PRT-ZR',
    name: 'Ziraat Bankası',
    sektor: 'Bankacılık & Finans',
    seviye: 'Stratejik Ortak',
    calismaAlani: 'Yeşilay Spor Kulüpleri Ana Sponsorluğu & Gençlik Kampları Desteği',
    baslangic: 2020,
    durum: 'Aktif',
    etkiSayisi: '14.000 Sporcu',
  },
  {
    id: 'PRT-LCW',
    name: 'LC Waikiki',
    sektor: 'Perakende & Tekstil',
    seviye: 'Kurumsal Destekçi',
    calismaAlani: 'Yeşilay Dostu İş Yeri Sertifikasyonu & 12.000 Çalışan Sağlık Rehberliği',
    baslangic: 2022,
    durum: 'Aktif',
    etkiSayisi: '12.000 Çalışan',
  },
  {
    id: 'PRT-IST',
    name: 'İstanbul Üniversitesi',
    sektor: 'Akademi & Sağlık',
    seviye: 'Stratejik Ortak',
    calismaAlani: 'Bağımlılık Enstitüsü Ortak Yüksek Lisans ve Klinik Araştırmalar',
    baslangic: 2017,
    durum: 'Aktif',
    etkiSayisi: '45 Bilimsel Yayın',
  },
  {
    id: 'PRT-TRT',
    name: 'TRT Çocuk & Gençlik',
    sektor: 'Medya & Yayıncılık',
    seviye: 'Proje Bazlı',
    calismaAlani: 'Çocuklarda Ekran Bağımlılığını Önleyici Çizgi Dizi ve Kamu Spotları',
    baslangic: 2023,
    durum: 'Aktif',
    etkiSayisi: '4.2 Milyon İzlenme',
  },
];

export const KurumsalOrtakliklar: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState('all');

  const filtered = PARTNERS.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sektor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.calismaAlani.toLowerCase().includes(searchTerm.toLowerCase());
    const matchLevel = filterLevel === 'all' || p.seviye === filterLevel;
    return matchSearch && matchLevel;
  });

  return (
    <div className="flex-1 p-3.5 sm:p-6 overflow-y-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
            Kurumsal Ortaklıklar & İşbirlikleri
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Paydaş İlişkiler ve Proje Yönetimi · Özel Sektör & STK Stratejik Ağları
          </p>
        </div>

        <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-xl border border-emerald-200 self-start sm:self-auto">
          Toplam 68 Stratejik Paydaş
        </span>
      </div>

      {/* Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-5 sm:mb-6">
        <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-100 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400">Yeşilay Dostu İş Yeri Sertifikası</span>
          <p className="text-xl sm:text-2xl font-extrabold text-[#00473e] mt-1">42 Şirket</p>
          <span className="text-[10px] text-emerald-600 font-bold mt-1 block">
            Dumansız ve sağlıklı çalışma ortamı
          </span>
        </div>
        <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-100 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400">Yıllık Fon & Ayni Destek Hacmi</span>
          <p className="text-xl sm:text-2xl font-extrabold text-blue-700 mt-1">54.2 Milyon ₺</p>
          <span className="text-[10px] text-blue-600 font-semibold mt-1 block">
            Sosyal sorumluluk bütçeleri
          </span>
        </div>
        <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-100 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400">Doğrudan Ulaşılan Kitle</span>
          <p className="text-xl sm:text-2xl font-extrabold text-purple-700 mt-1">8.5 Milyon Kişi</p>
          <span className="text-[10px] text-purple-600 font-semibold mt-1 block">
            Ortak kampanyalarla erişim
          </span>
        </div>
      </div>

      {/* Partner Directory Table */}
      <div className="bg-white rounded-2xl border border-slate-100 p-3.5 sm:p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="relative w-full sm:flex-1 sm:min-w-[240px]">
            <input
              type="text"
              placeholder="Kurum adı, sektör veya işbirliği alanı ara..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </div>

          <select
            value={filterLevel}
            onChange={(e) => setFilterLevel(e.target.value)}
            className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">Tüm Seviyeler</option>
            <option value="Stratejik Ortak">Stratejik Ortak</option>
            <option value="Kurumsal Destekçi">Kurumsal Destekçi</option>
            <option value="Proje Bazlı">Proje Bazlı</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((p) => (
            <div key={p.id} className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:border-emerald-300 transition-all">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
                    {p.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{p.name}</h4>
                    <span className="text-[10px] text-slate-400">{p.sektor}</span>
                  </div>
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    p.seviye === 'Stratejik Ortak'
                      ? 'bg-purple-100 text-purple-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {p.seviye}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">{p.calismaAlani}</p>
              <div className="mt-3 pt-2.5 border-t border-slate-200/60 flex items-center justify-between text-[11px]">
                <span className="text-slate-500">Ortaklık: {p.baslangic}'den beri</span>
                <span className="font-extrabold text-emerald-700">{p.etkiSayisi}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
