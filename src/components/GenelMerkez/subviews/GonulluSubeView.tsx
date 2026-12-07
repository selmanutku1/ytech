import React, { useState } from 'react';
import { 
  UsersRound, 
  GraduationCap, 
  MapPin, 
  Award, 
  Calendar, 
  Search, 
  Download, 
  CheckCircle2, 
  Star, 
  TrendingUp, 
  Clock, 
  ShieldCheck, 
  Sparkles,
  Building2,
  ChevronRight,
  Filter,
  Camera,
  Eye
} from 'lucide-react';
import { findLocationImage, filterLocationImages } from '../../../data/locationImages';
import { YesilayGonulluyuzCrmView } from './YesilayGonulluyuzCrmView';

interface GencKulup {
  id: string;
  universite: string;
  sehir: string;
  baskan: string;
  uyeSayisi: number;
  aktifProje: number;
  durum: 'Aktif' | 'Yeni Kurulan';
}

const GENC_KULUPLER: GencKulup[] = [
  { id: 'GK-01', universite: 'İstanbul Üniversitesi Genç Yeşilay Kulübü', sehir: 'İstanbul', baskan: 'Mehmet Ali Kaya', uyeSayisi: 840, aktifProje: 6, durum: 'Aktif' },
  { id: 'GK-02', universite: 'ODTÜ Genç Yeşilay Topluluğu', sehir: 'Ankara', baskan: 'Ayşe Zeynep Çelik', uyeSayisi: 620, aktifProje: 4, durum: 'Aktif' },
  { id: 'GK-03', universite: 'Ege Üniversitesi Genç Yeşilay Kulübü', sehir: 'İzmir', baskan: 'Burak Demir', uyeSayisi: 540, aktifProje: 5, durum: 'Aktif' },
  { id: 'GK-04', universite: 'Uludağ Üniversitesi Genç Yeşilay Kulübü', sehir: 'Bursa', baskan: 'Fatma Nur Şahin', uyeSayisi: 480, aktifProje: 3, durum: 'Aktif' },
  { id: 'GK-05', universite: 'Selçuk Üniversitesi Genç Yeşilay Kulübü', sehir: 'Konya', baskan: 'Hakan Öztürk', uyeSayisi: 510, aktifProje: 4, durum: 'Aktif' },
  { id: 'GK-06', universite: 'Akdeniz Üniversitesi Genç Yeşilay Topluluğu', sehir: 'Antalya', baskan: 'Elif Doğan', uyeSayisi: 430, aktifProje: 3, durum: 'Aktif' },
];

interface GonulluRecord {
  id: string;
  adSoyad: string;
  sehir: string;
  meslek: string;
  gorevSaati: number;
  rozet: 'Altın Hilal' | 'Gümüş Hilal' | 'Bronz Hilal';
  oryantasyon: 'Tamamlandı' | 'Devam Ediyor';
}

const GONULLULER: GonulluRecord[] = [
  { id: 'GNL-1024', adSoyad: 'Emre Karaca', sehir: 'İstanbul', meslek: 'Klinik Psikolog', gorevSaati: 142, rozet: 'Altın Hilal', oryantasyon: 'Tamamlandı' },
  { id: 'GNL-1025', adSoyad: 'Sena Yılmaz', sehir: 'Ankara', meslek: 'Rehber Öğretmen', gorevSaati: 98, rozet: 'Gümüş Hilal', oryantasyon: 'Tamamlandı' },
  { id: 'GNL-1026', adSoyad: 'Can Polat', sehir: 'İzmir', meslek: 'Tıp Fakültesi Öğrencisi', gorevSaati: 64, rozet: 'Gümüş Hilal', oryantasyon: 'Tamamlandı' },
  { id: 'GNL-1027', adSoyad: 'Merve Şentürk', sehir: 'Bursa', meslek: 'Hukukçu / Avukat', gorevSaati: 45, rozet: 'Bronz Hilal', oryantasyon: 'Tamamlandı' },
  { id: 'GNL-1028', adSoyad: 'Oğuzhan Çetinkaya', sehir: 'Antalya', meslek: 'Beden Eğitimi Öğretmeni', gorevSaati: 38, rozet: 'Bronz Hilal', oryantasyon: 'Devam Ediyor' },
  { id: 'GNL-1029', adSoyad: 'Büşra Aydın', sehir: 'Konya', meslek: 'Sosyolog', gorevSaati: 110, rozet: 'Altın Hilal', oryantasyon: 'Tamamlandı' },
];

interface SubeRecord {
  id: string;
  subeAdi: string;
  sehir: string;
  baskan: string;
  gonulluSayisi: number;
  hedefGerceklesme: number;
  faaliyetSayisi: number;
}

const SUBELER: SubeRecord[] = [
  { id: 'SUB-34', subeAdi: 'İstanbul Şube Başkanlığı', sehir: 'İstanbul', baskan: 'Mehmet Dinç', gonulluSayisi: 24500, hedefGerceklesme: 96, faaliyetSayisi: 142 },
  { id: 'SUB-06', subeAdi: 'Ankara Merkez Şube', sehir: 'Ankara', baskan: 'Prof. Dr. İbrahim Ceylan', gonulluSayisi: 14200, hedefGerceklesme: 92, faaliyetSayisi: 98 },
  { id: 'SUB-35', subeAdi: 'İzmir Şube Başkanlığı', sehir: 'İzmir', baskan: 'Dilek Bozkurt', gonulluSayisi: 11800, hedefGerceklesme: 88, faaliyetSayisi: 84 },
  { id: 'SUB-16', subeAdi: 'Bursa Şube Başkanlığı', sehir: 'Bursa', baskan: 'Murat Akgün', gonulluSayisi: 9400, hedefGerceklesme: 94, faaliyetSayisi: 76 },
  { id: 'SUB-07', subeAdi: 'Antalya Şube Başkanlığı', sehir: 'Antalya', baskan: 'Erol Ergün', gonulluSayisi: 7800, hedefGerceklesme: 90, faaliyetSayisi: 62 },
  { id: 'SUB-42', subeAdi: 'Konya Şube Başkanlığı', sehir: 'Konya', baskan: 'Ahmet Karataş', gonulluSayisi: 6900, hedefGerceklesme: 89, faaliyetSayisi: 58 },
];

export const GonulluSubeView: React.FC<{ subitemId: string }> = ({ subitemId }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // 0. YEŞİLAY GÖNÜLLÜYÜZ (CRM'E AKTARILAN VERİLER)
  if (subitemId === 'yesilay_gonulluyuz_crm') {
    return <YesilayGonulluyuzCrmView />;
  }

  // 1. GENÇ YEŞİLAY VIEW
  if (subitemId === 'genc_yesilay') {
    return (
      <div className="flex-1 p-6 overflow-y-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 uppercase tracking-wide">
                Gençlik Hareketi
              </span>
              <span className="text-xs text-slate-400">81 İl Üniversite & Lise Teşkilatı</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-1 flex items-center gap-2">
              <span>Genç Yeşilay</span>
              <Sparkles className="w-5 h-5 text-emerald-600 fill-emerald-600" />
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Gönüllü Yönetimi ve Şube Operasyonları · Üniversite Kulüpleri ve Akran Eğitimi Ağı
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3.5 py-1.5 bg-[#00473e] text-white rounded-xl text-xs font-bold shadow-xs">
              45,000+ Aktif Genç Yeşilaylı
            </span>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-semibold">Üniversite Kulüpleri</span>
              <GraduationCap className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-extrabold text-[#00473e] mt-2">134 Üniversite</p>
            <span className="text-[10px] text-emerald-600 font-bold mt-1 block">Aktif öğrenci topluluğu</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-semibold">Lise Temsilcilikleri</span>
              <Building2 className="w-4 h-4 text-purple-600" />
            </div>
            <p className="text-2xl font-extrabold text-purple-700 mt-2">2,450 Lise</p>
            <span className="text-[10px] text-purple-600 font-semibold mt-1 block">Yeşilay Kulübü & Kolu</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-semibold">Akran Eğitimi Formatörü</span>
              <Award className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-2xl font-extrabold text-blue-700 mt-2">3,850 Genç</p>
            <span className="text-[10px] text-blue-600 font-semibold mt-1 block">Sertifikalı akran eğitmeni</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-semibold">Yıllık Gençlik Kampları</span>
              <Calendar className="w-4 h-4 text-amber-600" />
            </div>
            <p className="text-2xl font-extrabold text-amber-600 mt-2">12 Kamp / Zirve</p>
            <span className="text-[10px] text-slate-500 font-medium mt-1 block">Uludağ, Bolu, Antalya</span>
          </div>
        </div>

        {/* University Clubs Directory */}
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs mb-6">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Üniversite Genç Yeşilay Kulüpleri</h3>
              <p className="text-xs text-slate-500">Kampüslerde bağımsız yaşam elçisi olan resmi topluluklar</p>
            </div>
            <div className="relative w-64">
              <input
                type="text"
                placeholder="Üniversite veya şehir ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 font-bold text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Kulüp Kodu</th>
                  <th className="py-3 px-4">Üniversite & Topluluk</th>
                  <th className="py-3 px-4">Şehir</th>
                  <th className="py-3 px-4">Kulüp Başkanı</th>
                  <th className="py-3 px-4">Aktif Üye</th>
                  <th className="py-3 px-4">Yürütülen Proje</th>
                  <th className="py-3 px-4">Durum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {GENC_KULUPLER.filter(
                  k => k.universite.toLowerCase().includes(searchTerm.toLowerCase()) || k.sehir.toLowerCase().includes(searchTerm.toLowerCase())
                ).map((k) => (
                  <tr key={k.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-400">{k.id}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{k.universite}</td>
                    <td className="py-3 px-4 text-slate-600">{k.sehir}</td>
                    <td className="py-3 px-4 text-slate-700 font-medium">{k.baskan}</td>
                    <td className="py-3 px-4 font-extrabold text-[#00473e]">{k.uyeSayisi} Üye</td>
                    <td className="py-3 px-4 font-bold text-blue-700">{k.aktifProje} Proje</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        {k.durum}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Youth Programs Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
            <h4 className="text-xs font-bold text-emerald-950 mb-1">Akran Eğitimi Modeli</h4>
            <p className="text-[11px] text-emerald-800 leading-relaxed">
              Üniversiteli gençler eğitilerek liselerde ve yurtlarda akranlarına bağımlılık risklerini ve temiz yaşamı anlatır.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-200">
            <h4 className="text-xs font-bold text-purple-950 mb-1">Genç Yeşilay Liderlik Kampı</h4>
            <p className="text-[11px] text-purple-800 leading-relaxed">
              Her yıl 81 il kulüp başkanlarının katılımıyla doğada liderlik, kriz yönetimi ve proje geliştirme kampları düzenlenir.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200">
            <h4 className="text-xs font-bold text-blue-950 mb-1">Kampüs Dumansız Hava İnisiyatifi</h4>
            <p className="text-[11px] text-blue-800 leading-relaxed">
              Üniversite rektörlükleriyle protokoller imzalanarak dumansız kampüs alanları oluşturulur.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 2. GÖNÜLLÜ HAVUZU & BAŞVURU
  if (subitemId === 'gonullu_havuzu') {
    return (
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Gönüllü Veritabanı & Başvuru
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Gönüllü Yönetimi · 81 İlde 120,450 Kayıtlı Yeşilay Gönüllüsü
            </p>
          </div>
          <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-xl border border-emerald-200">
            120,450 Kayıtlı Gönüllü
          </span>
        </div>

        {/* Directory Table */}
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 font-bold text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Gönüllü ID</th>
                  <th className="py-3 px-4">Ad Soyad</th>
                  <th className="py-3 px-4">Şehir</th>
                  <th className="py-3 px-4">Meslek / Uzmanlık</th>
                  <th className="py-3 px-4">Toplam Görev Saati</th>
                  <th className="py-3 px-4">Rozet Seviyesi</th>
                  <th className="py-3 px-4">Oryantasyon Durumu</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {GONULLULER.map((g) => (
                  <tr key={g.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-400">{g.id}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{g.adSoyad}</td>
                    <td className="py-3 px-4 text-slate-600">{g.sehir}</td>
                    <td className="py-3 px-4 text-slate-700">{g.meslek}</td>
                    <td className="py-3 px-4 font-extrabold text-[#00473e]">{g.gorevSaati} Saat</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900">
                        {g.rozet}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        g.oryantasyon === 'Tamamlandı' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {g.oryantasyon}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // 3. ŞUBE OPERASYONLARI
  if (subitemId === 'sube_operasyonlari') {
    return (
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Şube Performans & Operasyon
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Şube Operasyonları Direktörlüğü · 120 Şube Başkanlığı Karnesi ve Koordinasyonu
            </p>
          </div>
          <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-xl border border-emerald-200">
            120 Şube · Yıllık Gerçekleşme: %92.4
          </span>
        </div>

        {/* Visual Branch Headquarters Showcase with Real Photos */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Camera className="w-4 h-4 text-emerald-600" />
              <span>Fotoğraflı Şube Hizmet Binalarımız ve Saha Temsilcilikleri</span>
            </h3>
            <span className="text-[10px] text-slate-400 font-semibold">Tescilli Hizmet Binaları</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {SUBELER.map((s) => {
              const cityKey = s.sehir.toLowerCase().replace('ı', 'i').replace('ş', 's').replace('ç', 'c');
              const img = findLocationImage(cityKey, 'sube');

              return (
                <div key={s.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all group flex flex-col justify-between">
                  <div>
                    {img && (
                      <div className="relative h-36 w-full bg-slate-100 overflow-hidden">
                        <img 
                          src={img.imageUrl} 
                          alt={s.subeAdi} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                        />
                        <div className="absolute top-2 left-2">
                          <span className="px-2 py-0.5 rounded-md bg-slate-900/80 text-white text-[10px] font-black backdrop-blur-xs">
                            {s.sehir}
                          </span>
                        </div>
                        <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-[#80305C]/90 text-white text-[9px] font-bold backdrop-blur-xs">
                          Şube Binası
                        </span>
                      </div>
                    )}
                    <div className="p-3.5">
                      <div className="flex items-center justify-between text-[10px] text-slate-400 font-semibold mb-1">
                        <span>{s.id}</span>
                        <span className="text-emerald-700 font-bold">%{s.hedefGerceklesme} Başarı</span>
                      </div>
                      <h4 className="font-extrabold text-slate-900 text-xs">{s.subeAdi}</h4>
                      <p className="text-[11px] text-slate-500 mt-1">Başkan: <strong className="text-slate-700">{s.baskan}</strong></p>
                    </div>
                  </div>

                  <div className="p-3.5 pt-0 flex items-center justify-between border-t border-slate-50 text-[11px]">
                    <span className="font-extrabold text-[#00473e]">{s.gonulluSayisi.toLocaleString()} Gönüllü</span>
                    <span className="font-bold text-blue-700">{s.faaliyetSayisi} Faaliyet</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 font-bold text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Şube Kodu</th>
                  <th className="py-3 px-4">Şube Adı</th>
                  <th className="py-3 px-4">Şube Başkanı</th>
                  <th className="py-3 px-4">Kayıtlı Gönüllü</th>
                  <th className="py-3 px-4">Hedef Gerçekleşme</th>
                  <th className="py-3 px-4">Yıllık Faaliyet</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {SUBELER.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-400">{s.id}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{s.subeAdi}</td>
                    <td className="py-3 px-4 text-slate-700">{s.baskan}</td>
                    <td className="py-3 px-4 font-extrabold text-[#00473e]">{s.gonulluSayisi.toLocaleString()}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${s.hedefGerceklesme}%` }} />
                        </div>
                        <span className="font-bold text-emerald-800">%{s.hedefGerceklesme}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-bold text-blue-700">{s.faaliyetSayisi} Faaliyet</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // 4. SAHA GÖREVLERİ & ETKİNLİKLER
  return (
    <div className="flex-1 p-6 overflow-y-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Saha Görevleri & Etkinlikler
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Gönüllü Yönetimi · 81 İlde Saha Stantları, Bilgilendirme ve Etkinlik Görevleri
          </p>
        </div>
        <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-xl border border-emerald-200">
          Aktif 48 Saha Görevi
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-xs">
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
            1-7 Mart Yeşilay Haftası
          </span>
          <h4 className="text-sm font-bold text-slate-900 mt-2">Meydan Stantları ve Halk Bilgilendirmesi</h4>
          <p className="text-xs text-slate-500 mt-1">81 il meydanlarında kurulan bilinçlendirme çadırlarında halka broşür dağıtımı ve karbonmonoksit ölçümü.</p>
          <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between text-xs font-bold text-slate-700">
            <span>Gereken Gönüllü: 4.500 Kişi</span>
            <span className="text-emerald-700">Başvuru: %100 Dolu</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-xs">
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
            Spor Organizasyonu
          </span>
          <h4 className="text-sm font-bold text-slate-900 mt-2">Yeşilay Bisiklet Turu Saha Koordinasyonu</h4>
          <p className="text-xs text-slate-500 mt-1">81 ilde eş zamanlı düzenlenen turlarda su dağıtımı, ilk yardım yönlendirme ve parkur güvenliği desteği.</p>
          <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between text-xs font-bold text-slate-700">
            <span>Gereken Gönüllü: 2.800 Kişi</span>
            <span className="text-emerald-700">Başvuru: %85 Dolu</span>
          </div>
        </div>
      </div>
    </div>
  );
};
