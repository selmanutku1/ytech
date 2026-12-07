import React, { useState } from 'react';
import { 
  Trophy, 
  MapPin, 
  Users, 
  Calendar, 
  Award, 
  Search, 
  Download, 
  Activity, 
  Compass 
} from 'lucide-react';

interface Facility {
  id: string;
  name: string;
  sehir: string;
  tur: string;
  kapasite: string;
  uyeSayisi: number;
  durum: string;
}

const FACILITIES: Facility[] = [
  { id: 'FAC-01', name: 'Tarihi Yarımada Bisiklet Akademisi', sehir: 'İstanbul (Fatih)', tur: 'Bisiklet & Velodrom', kapasite: '250 Bisiklet', uyeSayisi: 1450, durum: 'Aktif' },
  { id: 'FAC-02', name: 'Uludağ Doğa Sporları ve Kamp Tesisi', sehir: 'Bursa', tur: 'Doğa Yürüyüşü & Kamp', kapasite: '180 Yatak / Çadır', uyeSayisi: 890, durum: 'Aktif' },
  { id: 'FAC-03', name: 'Geleneksel Okçuluk & Atıcılık Kompleksi', sehir: 'Ankara (Gölbaşı)', tur: 'Geleneksel Okçuluk', kapasite: '32 Poligon', uyeSayisi: 620, durum: 'Aktif' },
  { id: 'FAC-04', name: 'Körfez Su Sporları ve Yüzme Merkezi', sehir: 'İzmir (İnciraltı)', tur: 'Yüzme & Kürek', kapasite: '120 Sporcu', uyeSayisi: 480, durum: 'Aktif' },
  { id: 'FAC-05', name: 'Akdeniz Gençlik Atletizm Sahası', sehir: 'Antalya (Kepez)', tur: 'Atletizm & Koşu Pisti', kapasite: '300 Kişi', uyeSayisi: 530, durum: 'Aktif' },
];

interface EventItem {
  id: string;
  title: string;
  tarih: string;
  lokasyon: string;
  hedef: string;
  katilimci: number;
  durum: 'Yaklaşan' | 'Kayıt Açık' | 'Tamamlandı';
}

const EVENTS: EventItem[] = [
  { id: 'EV-01', title: '12. Uluslararası Yeşilay Bisiklet Turu', tarih: '07 Haziran 2026', lokasyon: '81 İl Eş Zamanlı', hedef: 'Bağımsız Yaşam İçin Pedalla', katilimci: 58000, durum: 'Kayıt Açık' },
  { id: 'EV-02', title: 'Sağlıklı Gelecek Doğa Kampları (Yaz Dönemi)', tarih: '15 Temmuz - 20 Ağustos 2026', lokasyon: 'Bursa Uludağ / Bolu Aladağlar', hedef: 'Gençler İçin Doğada Detoks', katilimci: 1200, durum: 'Kayıt Açık' },
  { id: 'EV-03', title: 'Yeşilay Geleneksel Okçuluk Kupası', tarih: '25 Mayıs 2026', lokasyon: 'İstanbul Okmeydanı', hedef: 'Ata Sporuyla Bağımsızlık', katilimci: 450, durum: 'Yaklaşan' },
  { id: 'EV-04', title: 'Avrasya Maratonu Yeşilay Adım Adım Koşusu', tarih: '08 Kasım 2026', lokasyon: 'İstanbul Boğaziçi Köprüsü', hedef: 'YEDAM Çocuk Destek Fonu', katilimci: 6500, durum: 'Yaklaşan' },
];

export const SporDetay: React.FC<{ subitem: string }> = ({ subitem }) => {
  const [searchTerm, setSearchTerm] = useState('');

  if (subitem === 'etkinlik_takvimi') {
    return (
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Turnuva ve Etkinlikler
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Yeşilay Spor A.Ş. · Ulusal Spor Organizasyonları ve Turnuva Takvimi
            </p>
          </div>
          <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-xl border border-emerald-200">
            Yıllık 65.000+ Katılımcı
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {EVENTS.map((ev) => (
            <div key={ev.id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    {ev.durum}
                  </span>
                  <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-emerald-600" /> {ev.tarih}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 mt-1">{ev.title}</h3>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" /> {ev.lokasyon}
                </p>
                <div className="mt-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600">
                  <span className="font-semibold text-slate-800">Organizasyon Teması:</span> {ev.hedef}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-extrabold text-emerald-700">
                  {ev.katilimci.toLocaleString()} Kayıtlı Sporcu
                </span>
                <button className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors">
                  Kayıtları Yönet
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (subitem === 'sporcu_kadrosu') {
    return (
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Sporcu & Antrenör Dağılımı
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Yeşilay Spor A.Ş. · Lisanslı Sporcular ve Uzman Antrenör Kadrosu
            </p>
          </div>
          <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-xl border border-emerald-200">
            1,420 Lisanslı Sporcu
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <span className="text-[11px] font-semibold text-slate-400">Bisiklet Branşı</span>
            <p className="text-2xl font-extrabold text-emerald-700 mt-1">540 Sporcu</p>
            <span className="text-[10px] text-slate-500 mt-1 block">18 Profesyonel Antrenör</span>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <span className="text-[11px] font-semibold text-slate-400">Doğa Yürüyüşü & Koşu</span>
            <p className="text-2xl font-extrabold text-blue-700 mt-1">420 Sporcu</p>
            <span className="text-[10px] text-slate-500 mt-1 block">12 Dağcılık Rehberi</span>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <span className="text-[11px] font-semibold text-slate-400">Geleneksel Okçuluk</span>
            <p className="text-2xl font-extrabold text-purple-700 mt-1">280 Sporcu</p>
            <span className="text-[10px] text-slate-500 mt-1 block">10 Kademe Antrenör</span>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <span className="text-[11px] font-semibold text-slate-400">Yüzme & Masa Tenisi</span>
            <p className="text-2xl font-extrabold text-amber-600 mt-1">180 Sporcu</p>
            <span className="text-[10px] text-slate-500 mt-1 block">8 Uzman Eğitmen</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs">
          <h3 className="text-sm font-bold text-slate-800 mb-3">Antrenör ve Teknik Kadro</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <h4 className="font-bold text-xs text-slate-900">Mustafa Kaan Şahin</h4>
              <p className="text-[11px] text-emerald-800 font-semibold">Bisiklet Başantrenörü</p>
              <p className="text-[10px] text-slate-400 mt-1">Milli Takım Eski Antrenörü</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <h4 className="font-bold text-xs text-slate-900">Ayşe Betül Yurtsever</h4>
              <p className="text-[11px] text-emerald-800 font-semibold">Okçuluk Teknik Koordinatörü</p>
              <p className="text-[10px] text-slate-400 mt-1">Geleneksel Türk Okçuluğu Federasyonu</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <h4 className="font-bold text-xs text-slate-900">Emre Deniz</h4>
              <p className="text-[11px] text-emerald-800 font-semibold">Doğa Sporları Direktörü</p>
              <p className="text-[10px] text-slate-400 mt-1">AKUT & Dağcılık Federasyonu Akredite</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Kulüp ve Tesis Yönetimi
  return (
    <div className="flex-1 p-6 overflow-y-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Kulüp ve Tesis Yönetimi
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Yeşilay Spor A.Ş. · 18 Spor Tesisi ve Kulüp Tesis Altyapısı
          </p>
        </div>
        <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-xl border border-emerald-200">
          18 Tesis & 4,500+ Aylık Ziyaretçi
        </span>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 font-bold text-slate-600 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Tesis Kodu</th>
                <th className="py-3 px-4">Tesis Adı</th>
                <th className="py-3 px-4">Şehir / Konum</th>
                <th className="py-3 px-4">Branş & Tür</th>
                <th className="py-3 px-4">Kapasite</th>
                <th className="py-3 px-4">Aktif Üye</th>
                <th className="py-3 px-4">Durum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {FACILITIES.map((f) => (
                <tr key={f.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-4 font-mono text-slate-500 font-bold">{f.id}</td>
                  <td className="py-3 px-4 font-bold text-slate-900">{f.name}</td>
                  <td className="py-3 px-4 text-slate-600">{f.sehir}</td>
                  <td className="py-3 px-4 text-emerald-800 font-semibold">{f.tur}</td>
                  <td className="py-3 px-4 text-slate-700">{f.kapasite}</td>
                  <td className="py-3 px-4 font-bold text-blue-700">{f.uyeSayisi} Üye</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {f.durum}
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
