import React, { useState } from 'react';
import { 
  GraduationCap, 
  Award, 
  BookOpen, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  Search, 
  Users, 
  Download, 
  TrendingUp, 
  FileCheck2 
} from 'lucide-react';

interface TrainingProgram {
  id: string;
  title: string;
  kategori: string;
  egitmen: string;
  hedefKitle: string;
  toplamSaat: number;
  katilimciSayisi: number;
  tamamlanmaOrani: number;
  baslangic: string;
  durum: 'Devam Ediyor' | 'Tamamlandı' | 'Planlanan';
}

const TRAININGS: TrainingProgram[] = [
  {
    id: 'TRN-2026-01',
    title: 'Bağımlılık Danışmanlığı & Klinik Süpervizyon Programı',
    kategori: 'Klinik & Psikososyal',
    egitmen: 'Doç. Dr. Mehmet DİNÇ & Uzm. Psk. Melike Şimşek',
    hedefKitle: 'YEDAM Klinik Psikologları',
    toplamSaat: 64,
    katilimciSayisi: 512,
    tamamlanmaOrani: 94,
    baslangic: '15.02.2026',
    durum: 'Devam Ediyor',
  },
  {
    id: 'TRN-2026-02',
    title: 'Türkiye Bağımlılıkla Mücadele (TBM) Formatörlük Eğitimi',
    kategori: 'Önleme & Eğitim',
    egitmen: 'Doç. Dr. Mehmet DİNÇ & Doç. Dr. Selin Doğan',
    hedefKitle: 'Rehber Öğretmenler ve Saha Eğitmenleri',
    toplamSaat: 40,
    katilimciSayisi: 820,
    tamamlanmaOrani: 88,
    baslangic: '01.03.2026',
    durum: 'Devam Ediyor',
  },
  {
    id: 'TRN-2026-03',
    title: 'KVKK, Hasta Hakları ve Sağlık Verisi Güvenliği 2026',
    kategori: 'Hukuk & Mevzuat',
    egitmen: 'Av. Zeynep Kaya & Teknoloji Hukuku Kurulu',
    hedefKitle: 'Tüm Genel Merkez & İştirak Personeli',
    toplamSaat: 16,
    katilimciSayisi: 1420,
    tamamlanmaOrani: 98,
    baslangic: '10.01.2026',
    durum: 'Tamamlandı',
  },
  {
    id: 'TRN-2026-04',
    title: 'Kriz Yönetimi ve Motivasyonel Görüşme Teknikleri',
    kategori: 'Vaka Yönetimi',
    egitmen: 'Dr. Selim Aktaş',
    hedefKitle: 'Sosyal Hizmet Uzmanları & Saha Destek',
    toplamSaat: 32,
    katilimciSayisi: 340,
    tamamlanmaOrani: 76,
    baslangic: '20.04.2026',
    durum: 'Devam Ediyor',
  },
  {
    id: 'TRN-2026-05',
    title: 'YEDAM 360 Klinik Otomasyon & AI Erken Risk Kullanımı',
    kategori: 'Dijitalleşme',
    egitmen: 'Yeşilay Teknoloji A.Ş. Mühendislik Ekibi',
    hedefKitle: 'Merkez Koordinatörleri ve Vaka Yöneticileri',
    toplamSaat: 24,
    katilimciSayisi: 480,
    tamamlanmaOrani: 100,
    baslangic: '05.01.2026',
    durum: 'Tamamlandı',
  },
  {
    id: 'TRN-2026-06',
    title: 'Gençlik Liderliği ve Gönüllü Yönetimi Sertifikasyonu',
    kategori: 'Gençlik & Spor',
    egitmen: 'Yeşilay Spor A.Ş. & Gönüllü Koordinatörlüğü',
    hedefKitle: 'Gençlik Merkezi Yöneticileri ve Kulüp Liderleri',
    toplamSaat: 30,
    katilimciSayisi: 260,
    tamamlanmaOrani: 45,
    baslangic: '12.05.2026',
    durum: 'Planlanan',
  },
];

export const EgitimGelisim: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'programlar' | 'sertifikalar'>('programlar');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredTrainings = TRAININGS.filter((t) => {
    const matchSearch =
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.egitmen.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.hedefKitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory =
      selectedCategory === 'all' || t.kategori === selectedCategory;
    return matchSearch && matchCategory;
  });

  return (
    <div className="flex-1 p-3.5 sm:p-6 overflow-y-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight flex flex-wrap items-center gap-2">
            <span>Eğitim & Gelişim</span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800">
              Yeşilay Akademi
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            İnsan Kıymetleri · Sürekli Mesleki Gelişim & Sertifikasyon Yönetimi
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 border border-slate-200 text-xs font-semibold overflow-x-auto max-w-full">
            <button
              onClick={() => setActiveTab('programlar')}
              className={`px-2.5 sm:px-3 py-1 rounded-lg transition-all whitespace-nowrap ${
                activeTab === 'programlar'
                  ? 'bg-white text-emerald-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Eğitim Programları
            </button>
            <button
              onClick={() => setActiveTab('sertifikalar')}
              className={`px-2.5 sm:px-3 py-1 rounded-lg transition-all whitespace-nowrap ${
                activeTab === 'sertifikalar'
                  ? 'bg-white text-emerald-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sertifikasyon Durumu
            </button>
          </div>

          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-xl text-xs font-bold border border-emerald-200 transition-colors whitespace-nowrap">
            <Download className="w-3.5 h-3.5" />
            <span>Akademi Raporu</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-5 sm:mb-6">
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold">Toplam Eğitim Hacmi</span>
            <Clock className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-[#00473e] mt-2">48,250 Saat</p>
          <span className="text-[10px] text-emerald-600 font-bold mt-1 inline-block">
            Yıllık hedef: %112 gerçekleşme
          </span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold">Düzenlenen Sertifikalar</span>
            <Award className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-2xl font-extrabold text-purple-700 mt-2">2,410 Adet</p>
          <span className="text-[10px] text-purple-600 font-semibold mt-1 inline-block">
            E-Devlet ve Yeşilay onaylı
          </span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold">Aktif Eğitim Programı</span>
            <BookOpen className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-extrabold text-blue-700 mt-2">18 Program</p>
          <span className="text-[10px] text-blue-600 font-semibold mt-1 inline-block">
            6 Klinik · 8 Önleme · 4 Bilişim
          </span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold">Memnuniyet & Başarı Oranı</span>
            <TrendingUp className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-2xl font-extrabold text-amber-600 mt-2">%96.4</p>
          <span className="text-[10px] text-slate-500 font-medium mt-1 inline-block">
            Ölçme & Değerlendirme Kurulu
          </span>
        </div>
      </div>

      {activeTab === 'programlar' ? (
        /* Training Programs List */
        <div className="bg-white rounded-2xl border border-slate-100 p-3.5 sm:p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="relative w-full sm:flex-1 sm:min-w-[240px]">
              <input
                type="text"
                placeholder="Eğitim adı, eğitmen veya hedef kitle ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">Tüm Kategoriler</option>
              <option value="Klinik & Psikososyal">Klinik & Psikososyal</option>
              <option value="Önleme & Eğitim">Önleme & Eğitim</option>
              <option value="Hukuk & Mevzuat">Hukuk & Mevzuat</option>
              <option value="Vaka Yönetimi">Vaka Yönetimi</option>
              <option value="Dijitalleşme">Dijitalleşme</option>
              <option value="Gençlik & Spor">Gençlik & Spor</option>
            </select>
          </div>

          <div className="space-y-3">
            {filteredTrainings.map((trn) => (
              <div
                key={trn.id}
                className="p-4 rounded-xl bg-slate-50/70 hover:bg-slate-50 border border-slate-200/70 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold text-slate-400">{trn.id}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800">
                      {trn.kategori}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        trn.durum === 'Tamamlandı'
                          ? 'bg-blue-100 text-blue-800'
                          : trn.durum === 'Devam Ediyor'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {trn.durum}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">{trn.title}</h4>
                  <p className="text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">Eğitmen:</span> {trn.egitmen} &nbsp;|&nbsp;{' '}
                    <span className="font-semibold text-slate-700">Hedef:</span> {trn.hedefKitle}
                  </p>
                </div>

                <div className="flex items-center gap-6 shrink-0">
                  <div className="text-right">
                    <div className="text-xs font-bold text-slate-800">
                      {trn.katilimciSayisi} Katılımcı
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono">{trn.toplamSaat} Saatlik Eğitim</div>
                  </div>

                  <div className="w-28 text-right">
                    <div className="flex justify-between text-[11px] font-bold text-slate-700 mb-1">
                      <span>İlerleme</span>
                      <span className="text-emerald-700">%{trn.tamamlanmaOrani}</span>
                    </div>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-emerald-600 h-full rounded-full transition-all"
                        style={{ width: `${trn.tamamlanmaOrani}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Certification Status */
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs">
          <h3 className="text-sm font-bold text-slate-800 mb-2">Kurumsal Sertifikasyon Standartları</h3>
          <p className="text-xs text-slate-500 mb-5 leading-relaxed">
            Yeşilay çalışanlarının ulusal ve uluslararası standartlarda akredite edilmiş sertifikasyon dağılımı.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-purple-50/60 border border-purple-100">
              <FileCheck2 className="w-6 h-6 text-purple-600 mb-2" />
              <h4 className="text-xs font-bold text-purple-950">Bağımlılık Danışmanlığı Akreditasyonu</h4>
              <p className="text-[11px] text-purple-700/80 mt-1">Avrupa Bağımlılık Çalışmaları Federasyonu onaylı 512 klinik personel sertifikalandırıldı.</p>
              <span className="text-xs font-extrabold text-purple-900 block mt-3">%94 Kapsama Oranı</span>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-100">
              <Award className="w-6 h-6 text-emerald-600 mb-2" />
              <h4 className="text-xs font-bold text-emerald-950">TBM Baş Formatör Sertifikası</h4>
              <p className="text-[11px] text-emerald-700/80 mt-1">MEB ortak protokolü gereği 81 ilde 820 formatör eğitici sertifikasına sahiptir.</p>
              <span className="text-xs font-extrabold text-emerald-900 block mt-3">820 Aktif Formatör</span>
            </div>

            <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-100">
              <GraduationCap className="w-6 h-6 text-blue-600 mb-2" />
              <h4 className="text-xs font-bold text-blue-950">Sağlık Bilişimi & KVKK Uyum Sertifikası</h4>
              <p className="text-[11px] text-blue-700/80 mt-1">115 YEDAM hattı ve vaka veri güvenliği eğitimini tamamlayan tüm personelin zorunlu belgesi.</p>
              <span className="text-xs font-extrabold text-blue-900 block mt-3">%100 Zorunlu Katılım</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
