import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Store, 
  TrendingUp, 
  Package, 
  Users, 
  Search, 
  Download, 
  CheckCircle2, 
  Truck 
} from 'lucide-react';

interface ProductItem {
  id: string;
  name: string;
  category: string;
  stok: number;
  fiyat: string;
  aylikSatis: number;
  durum: 'Stokta' | 'Kritik Stok' | 'Tükendi';
}

const PRODUCTS: ProductItem[] = [
  { id: 'PRD-01', name: 'Yeşilay Çelik Termos (500ml Mat Yeşil)', category: 'Yaşam & Outdoor', stok: 1420, fiyat: '349 ₺', aylikSatis: 840, durum: 'Stokta' },
  { id: 'PRD-02', name: '2026 Yeşilay Ajanda & Hatıra Defteri Seti', category: 'Kırtasiye', stok: 2800, fiyat: '189 ₺', aylikSatis: 1650, durum: 'Stokta' },
  { id: 'PRD-03', name: 'Bağımsız Yaşam Eğitici Aile Kutu Oyunu', category: 'Eğitici Oyunlar', stok: 890, fiyat: '299 ₺', aylikSatis: 720, durum: 'Stokta' },
  { id: 'PRD-04', name: 'Yeşilay Spor Bisiklet Forması & Rüzgarlık', category: 'Tekstil & Spor', stok: 45, fiyat: '549 ₺', aylikSatis: 310, durum: 'Kritik Stok' },
  { id: 'PRD-05', name: 'Bağımlılık Psikolojisi ve Aile Rehberi (Kitap)', category: 'Yayınlar', stok: 3400, fiyat: '120 ₺', aylikSatis: 1100, durum: 'Stokta' },
  { id: 'PRD-06', name: 'Yeşilay Hilal Rozeti ve Emaye Yaka İğnesi', category: 'Hediyelik', stok: 5000, fiyat: '45 ₺', aylikSatis: 2400, durum: 'Stokta' },
];

interface KadroItem {
  id: string;
  name: string;
  unvan: string;
  birim: string;
  lokasyon: string;
}

const KADRO_DP: KadroItem[] = [
  { id: 'DP-01', name: 'Merve Nur Aydın', unvan: 'Pazarlama ve Marka Müdürü', birim: 'Ticari Operasyonlar', lokasyon: 'Genel Merkez' },
  { id: 'DP-02', name: 'Kemal Aksoy', unvan: 'Lojistik & Dağıtım Sorumlusu', birim: 'Tedarik Zinciri', lokasyon: 'Merkez Depo / Tuzla' },
  { id: 'DP-03', name: 'Esra Hilal Özdemir', unvan: 'E-Ticaret Operasyon Uzmanı', birim: 'Dijital Satış', lokasyon: 'Genel Merkez' },
  { id: 'DP-04', name: 'Tolga Çelik', unvan: 'Sepetçiler Kasrı Mağaza Müdürü', birim: 'Perakende Mağazalar', lokasyon: 'Sarayburnu Mağazası' },
  { id: 'DP-05', name: 'Zehra Polat', unvan: 'Kurumsal Satış Yöneticisi', birim: 'B2B & İktisadi İşletmeler', lokasyon: 'Genel Merkez' },
];

export const YesilayMarket: React.FC<{ subitem: string }> = ({ subitem }) => {
  const [searchTerm, setSearchTerm] = useState('');

  if (subitem === 'kadro_dp') {
    return (
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Personel & Ticari Kadro
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Yeşilay Danışmanlık Ve Pazarlama A.Ş. · 112 Kişilik Şirket Kadrosu
            </p>
          </div>
          <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-xl border border-emerald-200">
            112 Çalışan
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 font-bold text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Sicil No</th>
                  <th className="py-3 px-4">Ad Soyad</th>
                  <th className="py-3 px-4">Unvan</th>
                  <th className="py-3 px-4">Departman</th>
                  <th className="py-3 px-4">Görev Lokasyonu</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {KADRO_DP.map((k) => (
                  <tr key={k.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 font-mono text-slate-500 font-bold">{k.id}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{k.name}</td>
                    <td className="py-3 px-4 text-slate-700">{k.unvan}</td>
                    <td className="py-3 px-4 text-emerald-800 font-semibold">{k.birim}</td>
                    <td className="py-3 px-4 text-slate-500">{k.lokasyon}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-6 overflow-y-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Yeşilay Market & E-Ticaret
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Yeşilay Danışmanlık Ve Pazarlama A.Ş. · Perakende & Online Mağazacılık Portalı
          </p>
        </div>

        <a
          href="https://yesilaymarket.com"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>yesilaymarket.com Ziyaret Et</span>
        </a>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400">Aylık Online Sipariş</span>
          <p className="text-2xl font-extrabold text-[#00473e] mt-1">14,280 Sipariş</p>
          <span className="text-[10px] text-emerald-600 font-bold mt-1 block">%99.4 Kargoya Teslim Başarısı</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400">Fiziksel Satış Noktaları</span>
          <p className="text-2xl font-extrabold text-blue-700 mt-1">8 Mağaza</p>
          <span className="text-[10px] text-blue-600 font-semibold mt-1 block">Sepetçiler Kasrı & Şubeler</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400">Sosyal Fona Aktarılan Gelir</span>
          <p className="text-2xl font-extrabold text-purple-700 mt-1">18.4 Milyon ₺</p>
          <span className="text-[10px] text-purple-600 font-semibold mt-1 block">YEDAM ve Önleme Fonuna</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400">Lisanslı Ürün Kataloğu</span>
          <p className="text-2xl font-extrabold text-amber-600 mt-1">185 Çeşit</p>
          <span className="text-[10px] text-slate-500 font-medium mt-1 block">Tekstil, Kırtasiye, Yayın</span>
        </div>
      </div>

      {/* Product Table */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs">
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className="text-xs font-bold text-slate-800">En Çok Satan Lisanslı Ürünler</span>
          <div className="relative w-64">
            <input
              type="text"
              placeholder="Ürün adı veya kategori ara..."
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
                <th className="py-3 px-4">Ürün Kodu</th>
                <th className="py-3 px-4">Ürün Adı</th>
                <th className="py-3 px-4">Kategori</th>
                <th className="py-3 px-4">Fiyat</th>
                <th className="py-3 px-4">Mevcut Stok</th>
                <th className="py-3 px-4">Aylık Satış</th>
                <th className="py-3 px-4">Durum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PRODUCTS.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())).map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-4 font-mono text-slate-500">{p.id}</td>
                  <td className="py-3 px-4 font-bold text-slate-900">{p.name}</td>
                  <td className="py-3 px-4 text-slate-600">{p.category}</td>
                  <td className="py-3 px-4 font-bold text-emerald-800">{p.fiyat}</td>
                  <td className="py-3 px-4 font-semibold text-slate-700">{p.stok} Adet</td>
                  <td className="py-3 px-4 font-bold text-blue-700">{p.aylikSatis} Adet</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        p.durum === 'Stokta'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {p.durum}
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
};
