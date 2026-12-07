import React, { useState } from 'react';
import { 
  Coffee, 
  Sparkles, 
  Gift, 
  MapPin, 
  Users, 
  TrendingUp, 
  Award, 
  Percent, 
  Clock, 
  Search, 
  CheckCircle2, 
  Star, 
  ShieldCheck, 
  ExternalLink,
  Store 
} from 'lucide-react';

interface CafeBranch {
  id: string;
  name: string;
  sehir: string;
  adres: string;
  kapasite: string;
  aylikZiyaretci: number;
  durum: 'Açık' | 'Yakında Açılacak';
  ozellik: string;
}

const CAFE_BRANCHES: CafeBranch[] = [
  {
    id: 'CF-01',
    name: 'Cafe1920 Sepetçiler Kasrı (Amiral Şube)',
    sehir: 'İstanbul (Sarayburnu / Fatih)',
    adres: 'Kennedy Cad. Sepetçiler Kasrı Tarihi Yarımada',
    kapasite: '280 Kişi',
    aylikZiyaretci: 42000,
    durum: 'Açık',
    ozellik: 'Boğaz Manzaralı Teras, Kitaplık & Tarihi Atmosfer',
  },
  {
    id: 'CF-02',
    name: 'Cafe1920 Üsküdar Sahil',
    sehir: 'İstanbul (Üsküdar)',
    adres: 'Aziz Mahmud Hüdayi Mah. Sahil Yolu No:18',
    kapasite: '160 Kişi',
    aylikZiyaretci: 28500,
    durum: 'Açık',
    ozellik: 'Deniz Manzaralı, Çalışma Alanları & Sağlıklı İçecek Barı',
  },
  {
    id: 'CF-03',
    name: 'Cafe1920 Ankara Hacı Bayram Veli',
    sehir: 'Ankara (Altındağ)',
    adres: 'Hacı Bayram Mah. Tarihi Çarşı No:12',
    kapasite: '140 Kişi',
    aylikZiyaretci: 24000,
    durum: 'Açık',
    ozellik: 'Tarihi Konak Mimarisi & Bitki Çayı Koleksiyonu',
  },
  {
    id: 'CF-04',
    name: 'Cafe1920 Bursa Tophane',
    sehir: 'Bursa (Osmangazi)',
    adres: 'Tophane Meydanı, Saat Kulesi Yanı',
    kapasite: '120 Kişi',
    aylikZiyaretci: 21000,
    durum: 'Açık',
    ozellik: 'Panoramik Şehir Manzarası, Kültür & Sanat Sohbet Alanı',
  },
  {
    id: 'CF-05',
    name: 'Cafe1920 İzmir Konak Gençlik',
    sehir: 'İzmir (Konak)',
    adres: 'Alsancak Kordon Boyu No:85',
    kapasite: '150 Kişi',
    aylikZiyaretci: 26000,
    durum: 'Açık',
    ozellik: 'Açık Hava Bahçesi & YSLY CLUB Özel Alanı',
  },
  {
    id: 'CF-06',
    name: 'Cafe1920 Antalya Muratpaşa',
    sehir: 'Antalya (Kaleiçi)',
    adres: 'Kaleiçi Kılıçarslan Mah. No:44',
    kapasite: '110 Kişi',
    aylikZiyaretci: 18500,
    durum: 'Yakında Açılacak',
    ozellik: 'Restorasyon Aşamasında, Açılış: Kasım 2026',
  },
];

interface PartnerBrand {
  name: string;
  kategori: string;
  indirim: string;
  aciklama: string;
}

const PARTNER_BRANDS: PartnerBrand[] = [
  { name: 'Cafe1920', kategori: 'Yeme & İçme', indirim: '%20 İndirim', aciklama: 'Tüm sıcak ve soğuk içeceklerde YSLY CLUB QR kodu ile indirim' },
  { name: 'Yeşilay Market', kategori: 'Perakende & Mağaza', indirim: '%15 İndirim + 2x Puan', aciklama: 'Lisanslı tekstil, termos, ajanda ve eğitici oyunlarda geçerli' },
  { name: 'D&R & Kitapyurdu', kategori: 'Kitap & Kırtasiye', indirim: '%10 İndirim', aciklama: 'Kişisel gelişim, psikoloji ve edebiyat kategorilerinde' },
  { name: 'İBB Spor & Bisiklet', kategori: 'Spor & Yaşam', indirim: '%25 İndirim', aciklama: 'İsbike bisiklet kiralama ve belediye spor tesislerinde avantaj' },
  { name: 'Türk Telekom Gençlik', kategori: 'Dijital & İletişim', indirim: 'Aylık 5 GB Hediye', aciklama: 'Yeşilay Mobil üzerinden tütün bırakma hedefine ulaşanlara ek data' },
];

export const YslyClubCafe1920: React.FC<{ view: 'ysly_club' | 'cafe_1920' }> = ({ view }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // 1. YSLY CLUB VIEW
  if (view === 'ysly_club') {
    return (
      <div className="flex-1 p-6 overflow-y-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 uppercase tracking-wider">
                Yeşilay Sadakat Platformu
              </span>
              <span className="text-xs text-slate-400">Üyelik Ekosistemi</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-1 flex items-center gap-2">
              <span>YSLY CLUB</span>
              <Sparkles className="w-5 h-5 text-amber-500 fill-amber-500" />
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Yeşilay Danışmanlık Ve Pazarlama A.Ş. · Sağlıklı Yaşam Topluluğu & Avantaj Dünyası
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3.5 py-1.5 bg-[#00473e] text-white rounded-xl text-xs font-bold shadow-xs">
              248,500+ Aktif Kulüp Üyesi
            </span>
          </div>
        </div>

        {/* Top KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-semibold">Toplam Üye Sayısı</span>
              <Users className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-extrabold text-[#00473e] mt-2">248,500</p>
            <span className="text-[10px] text-emerald-600 font-bold mt-1 block">81 ilde aktif gençlik tabanı</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-semibold">Anlaşmalı Marka Ağı</span>
              <Award className="w-4 h-4 text-purple-600" />
            </div>
            <p className="text-2xl font-extrabold text-purple-700 mt-2">185 Marka</p>
            <span className="text-[10px] text-purple-600 font-semibold mt-1 block">Özel indirim ve ayrıcalıklar</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-semibold">YSLY Puan Havuzu</span>
              <Gift className="w-4 h-4 text-amber-500" />
            </div>
            <p className="text-2xl font-extrabold text-amber-600 mt-2">4.8 Milyon ₺</p>
            <span className="text-[10px] text-slate-500 font-medium mt-1 block">Etkinlik & görev kazanımları</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-semibold">Mobil Uygulama Etkileşimi</span>
              <TrendingUp className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-2xl font-extrabold text-blue-700 mt-2">%86.4</p>
            <span className="text-[10px] text-blue-600 font-semibold mt-1 block">Aylık aktif kulüp kullanımı</span>
          </div>
        </div>

        {/* Club Membership Tiers */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs mb-6">
          <h3 className="text-sm font-bold text-slate-900 mb-1">YSLY CLUB Üyelik Kartı Seviyeleri</h3>
          <p className="text-xs text-slate-500 mb-4">Gönüllülük ve sağlıklı yaşam aktiviteleriyle kazanılan statüler</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-linear-to-br from-slate-50 to-emerald-50/50 border border-emerald-200">
              <div className="flex justify-between items-center mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
                  Yeşil Kart (Standart)
                </span>
                <span className="text-xs font-bold text-slate-500">180.000 Üye</span>
              </div>
              <h4 className="text-xs font-bold text-slate-900 mt-1">Başlangıç Seviyesi</h4>
              <p className="text-[11px] text-slate-500 mt-1">Tüm Cafe1920 noktalarında %10 indirim, Yeşilay Market siparişlerinde 1x YSLY Puan kazanımı.</p>
            </div>

            <div className="p-4 rounded-2xl bg-linear-to-br from-emerald-50 to-teal-100/60 border border-emerald-300">
              <div className="flex justify-between items-center mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#00895a] text-white text-[10px] font-extrabold">
                  Hilal Kart (Gönüllü)
                </span>
                <span className="text-xs font-bold text-emerald-800 font-bold">54.000 Üye</span>
              </div>
              <h4 className="text-xs font-bold text-slate-900 mt-1">Aktif Gönüllü Seviyesi</h4>
              <p className="text-[11px] text-slate-600 mt-1">Cafe1920 noktalarında %15 indirim, bisiklet turlarında öncelikli kayıt ve 2x puan çarpanı.</p>
            </div>

            <div className="p-4 rounded-2xl bg-linear-to-br from-[#013a30] to-[#044c3f] text-white border border-emerald-800 shadow-sm">
              <div className="flex justify-between items-center mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-900 text-[10px] font-extrabold">
                  Elmas Hilal (Lider)
                </span>
                <span className="text-xs font-bold text-emerald-200">14.500 Üye</span>
              </div>
              <h4 className="text-xs font-bold text-white mt-1">Gençlik Lideri Seviyesi</h4>
              <p className="text-[11px] text-emerald-100/80 mt-1">Cafe1920'de %20 indirim, tüm kültürel kamplara ücretsiz davetiye ve kurumsal mentorluk erişimi.</p>
            </div>
          </div>
        </div>

        {/* Partner Brands Grid */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Öne Çıkan YSLY CLUB Ayrıcalıkları</h3>
              <p className="text-xs text-slate-500">Üyelere özel indirim ve avantaj sağlayan anlaşmalı kurumlar</p>
            </div>
          </div>

          <div className="space-y-3">
            {PARTNER_BRANDS.map((pb, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-extrabold text-xs">
                    {pb.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-slate-900">{pb.name}</span>
                      <span className="text-[10px] text-slate-400 font-semibold">({pb.kategori})</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{pb.aciklama}</p>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-extrabold text-xs shadow-2xs">
                    {pb.indirim}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 2. CAFE1920 VIEW
  return (
    <div className="flex-1 p-6 overflow-y-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-900 uppercase tracking-wider">
              1920'den Günümüze
            </span>
            <span className="text-xs text-slate-400">Yeşilay İktisadi İşletmesi</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-1 flex items-center gap-2">
            <span>Cafe1920</span>
            <Coffee className="w-5 h-5 text-amber-700" />
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Yeşilay Danışmanlık Ve Pazarlama A.Ş. · Sağlıklı Yaşam ve Dumansız Kafe Zinciri
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3.5 py-1.5 bg-[#00473e] text-white rounded-xl text-xs font-bold shadow-xs">
            14 Aktif Şube · 185.000 Aylık Misafir
          </span>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold">Aktif Şube Sayısı</span>
            <Store className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-[#00473e] mt-2">14 Şube</p>
          <span className="text-[10px] text-emerald-600 font-bold mt-1 block">İstanbul, Ankara, Bursa, İzmir</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold">Aylık Misafir Kapasitesi</span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-extrabold text-blue-700 mt-2">185.000 Kişi</p>
          <span className="text-[10px] text-blue-600 font-semibold mt-1 block">Gençler, aileler ve öğrenciler</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold">Dumansız Alan Standardı</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-700 mt-2">%100</p>
          <span className="text-[10px] text-emerald-600 font-bold mt-1 block">Sıfır tütün sağlıklı hava</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold">Bağımlılık Fonuna Katkı</span>
            <TrendingUp className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-2xl font-extrabold text-amber-600 mt-2">8.6 Milyon ₺</p>
          <span className="text-[10px] text-slate-500 font-medium mt-1 block">Kârın tamamı kamu yararına</span>
        </div>
      </div>

      {/* Branches Table */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h3 className="text-sm font-bold text-slate-900">Cafe1920 Şube Ağı & Lokasyonlar</h3>
          <div className="relative w-64">
            <input
              type="text"
              placeholder="Şube veya şehir ara..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CAFE_BRANCHES.filter(
            b => b.name.toLowerCase().includes(searchTerm.toLowerCase()) || b.sehir.toLowerCase().includes(searchTerm.toLowerCase())
          ).map((branch) => (
            <div key={branch.id} className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:border-emerald-300 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] font-bold text-slate-400">{branch.id}</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      branch.durum === 'Açık'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {branch.durum}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-900">{branch.name}</h4>
                <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-400 shrink-0" /> {branch.adres}
                </p>
                <div className="mt-2.5 p-2 rounded-lg bg-emerald-50/60 border border-emerald-100 text-[11px] text-emerald-800 font-medium">
                  {branch.ozellik}
                </div>
              </div>

              <div className="mt-4 pt-2.5 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-600">
                <span>Kapasite: <strong className="text-slate-800">{branch.kapasite}</strong></span>
                <span className="font-extrabold text-[#00473e]">
                  {branch.aylikZiyaretci.toLocaleString()} Ziyaretçi/Ay
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
