import React, { useState, useMemo } from 'react';
import {
  HeartPulse,
  Users,
  Calendar,
  Building,
  Award,
  TrendingUp,
  CheckCircle2,
  XCircle,
  FileSpreadsheet,
  Search,
  Activity,
  Briefcase,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import { useDataRandomizer } from '../../context/RandomizerContext';

interface RehabVeriKalemleriPanelProps {
  onSelectProvince?: (province: any) => void;
}

export const RehabVeriKalemleriPanel: React.FC<RehabVeriKalemleriPanelProps> = () => {
  const { randomVersion } = useDataRandomizer();
  const [selectedCenter, setSelectedCenter] = useState<string>('all');
  const [selectedPeriod, setSelectedPeriod] = useState<string>('2026');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // 16 REHAB Data Items based on user request image
  const rehabDataItems = useMemo(() => {
    void randomVersion;
    const multiplier = selectedCenter === 'kayseri' ? 0.35 : selectedCenter === 'diyarbakir' ? 0.32 : selectedCenter === 'bursa' ? 0.33 : 1.0;

    const roundVal = (base: number) => Math.round(base * multiplier);

    return [
      {
        id: 'cinsiyet',
        gosterge: 'Cinsiyet',
        birim: 'Kişi',
        sayi: roundVal(1334),
        detay: 'Erkek: 1.120 (%84) · Kadın: 214 (%16)',
        kategori: 'Demografi',
        icon: Users,
      },
      {
        id: 'yas_araligi',
        gosterge: 'Yaş Aralığı',
        birim: 'Kişi',
        sayi: roundVal(1334),
        detay: '18-25: 380 · 26-35: 540 · 36-50: 320 · 50+: 94',
        kategori: 'Demografi',
        icon: Users,
      },
      {
        id: 'egitim_sayilari',
        gosterge: 'Eğitim Sayıları (hemşire, mesleki vs.)',
        birim: 'Adet',
        sayi: roundVal(48),
        detay: 'Hemşirelik, Psikolojik Danışmanlık ve Mesleki Atölye Modülleri',
        kategori: 'Eğitim & Personel',
        icon: Award,
      },
      {
        id: 'tercih_maddesi',
        gosterge: 'Tercih Maddesine Göre Hasta Sayısı',
        birim: 'Kişi',
        sayi: roundVal(1334),
        detay: 'Madde (Uyuşturucu): 680 · Alkol: 410 · Kumar: 144 · Teknoloji: 100',
        kategori: 'Klinik',
        icon: Activity,
      },
      {
        id: 'aile_egitimi',
        gosterge: 'Aile Eğitimine (SAMBA) Katılım Sayısı',
        birim: 'Kişi',
        sayi: roundVal(1840),
        detay: 'Danışan yakınları için SAMBA aile bilgilendirme ve destek seansları',
        kategori: 'Eğitim',
        icon: Users,
      },
      {
        id: 'ortalama_yatis',
        gosterge: 'Ortalama Yatış Gün Sayısı',
        birim: 'Gün',
        sayi: 182,
        detay: '6.5 Ay kapsamlı yataklı rehabilitasyon ve arınma süreci',
        kategori: 'Klinik Süreç',
        icon: Calendar,
      },
      {
        id: 'ilk_kez_basvuran',
        gosterge: 'İlk kez Başvuran Danışan Sayısı',
        birim: 'Kişi',
        sayi: roundVal(984),
        detay: 'REHAB merkezlerine ilk defa başvuru yapan yeni kayıtlı danışanlar',
        kategori: 'Başvuru',
        icon: Users,
      },
      {
        id: 'faaliyet_katilimci',
        gosterge: 'Faaliyet toplam katılımcı sayısı',
        birim: 'Kişi',
        sayi: roundVal(4250),
        detay: 'Sosyal etkinlikler, spor turnuvaları ve kampüs içi atölye katılımcıları',
        kategori: 'Faaliyet',
        icon: TrendingUp,
      },
      {
        id: 'yatisi_onaylanan',
        gosterge: 'Yatışı Onaylanan Danışan Sayısı',
        birim: 'Kişi',
        sayi: roundVal(1334),
        detay: 'Klinik kurul değerlendirmesi sonucunda yataklı tedaviye kabul edilenler',
        kategori: 'Kabul',
        icon: CheckCircle2,
      },
      {
        id: 'yatisi_onaylanmayan',
        gosterge: 'Yatışı Onaylanmayan Danışan Sayısı',
        birim: 'Kişi',
        sayi: roundVal(245),
        detay: 'Farklı sağlık kuruluşlarına veya ayaktan YEDAM birimlerine yönlendirilenler',
        kategori: 'Kabul',
        icon: XCircle,
      },
      {
        id: 'ise_yerlestirme',
        gosterge: 'İşe yerleştirme',
        birim: 'Kişi',
        sayi: roundVal(312),
        detay: 'Taburculuk sonrası İŞKUR ve kurumsal partnerler aracılığıyla işe yerleştirilenler',
        kategori: 'İstihdam',
        icon: Briefcase,
      },
      {
        id: 'takipli_hasta',
        gosterge: 'Takipli Hasta sayısı',
        birim: 'Kişi',
        sayi: roundVal(1150),
        detay: 'Taburculuk sonrası 12 ay boyunca düzenli klinik izlemi yapılan danışanlar',
        kategori: 'Takip',
        icon: ShieldCheck,
      },
      {
        id: 'temiz_gun',
        gosterge: 'Taburculuk sonrası temiz gün sayısı',
        birim: 'Gün',
        sayi: 240,
        detay: 'Taburculuk sonrası ortalama kesintisiz bağımlılıktan uzak geçirilen gün',
        kategori: 'Başarı',
        icon: Award,
      },
      {
        id: 'hasta_yonlendirme',
        gosterge: 'Hasta yönlendirme takip',
        birim: 'Kişi',
        sayi: roundVal(460),
        detay: 'Diğer sağlık ve sosyal hizmet birimleriyle koordineli yönlendirme ve takip',
        kategori: 'Koordinasyon',
        icon: MapPin,
      },
      {
        id: 'sertifika_sayisi',
        gosterge: 'Sertifika sayısı',
        birim: 'Adet',
        sayi: roundVal(890),
        detay: 'Mesleki atölye, el sanatları, tarım ve bilgisayar eğitim sertifikaları',
        kategori: 'Eğitim',
        icon: Award,
      },
    ];
  }, [selectedCenter, randomVersion]);

  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) return rehabDataItems;
    const q = searchQuery.toLocaleLowerCase('tr-TR').trim();
    return rehabDataItems.filter(
      (item) =>
        item.gosterge.toLocaleLowerCase('tr-TR').includes(q) ||
        item.detay.toLocaleLowerCase('tr-TR').includes(q) ||
        item.kategori.toLocaleLowerCase('tr-TR').includes(q) ||
        item.birim.toLocaleLowerCase('tr-TR').includes(q)
    );
  }, [rehabDataItems, searchQuery]);

  const handleExportCSV = () => {
    const headers = 'Gösterge,Birim,Sayı,Kategori,Açıklama\n';
    const rows = rehabDataItems
      .map(
        (i) =>
          `"${i.gosterge}","${i.birim}",${i.sayi},"${i.kategori}","${i.detay.replace(
            /"/g,
            '""'
          )}"`
      )
      .join('\n');
    const blob = new Blob(['\uFEFF' + headers + rows], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Yesilay_REHAB_Veri_Kalemleri_${selectedCenter}_${selectedPeriod}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls Bar */}
      <div className="bg-gradient-to-br from-orange-50/90 via-white to-amber-50/70 rounded-2xl p-5 border border-orange-200/80 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-orange-100">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-orange-600 text-white flex items-center justify-center shadow-md shrink-0">
              <HeartPulse className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
                REHAB — Yataklı Bağımlılık Rehabilitasyon Merkezleri Veri Kalemleri
              </h3>
              <p className="text-xs text-slate-600 font-medium">
                Bursa, Diyarbakır ve Kayseri REHAB merkezlerinin 16 temel gösterge kalemi, kapasite ve taburculuk istatistikleri
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Center Filter */}
            <div className="flex items-center bg-white rounded-xl border border-slate-200 px-3 py-1.5 shadow-2xs">
              <Building className="w-4 h-4 text-orange-600 mr-2 shrink-0" />
              <select
                value={selectedCenter}
                onChange={(e) => setSelectedCenter(e.target.value)}
                className="text-xs font-bold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
                aria-label="Merkez seçimi"
              >
                <option value="all">Tüm Merkezler (3 Kampüs · 150 Yatak)</option>
                <option value="kayseri">Kayseri REHAB (50 Yatak)</option>
                <option value="diyarbakir">Diyarbakır REHAB (50 Yatak)</option>
                <option value="bursa">Bursa REHAB (50 Yatak)</option>
              </select>
            </div>

            {/* Period Filter */}
            <div className="flex items-center bg-white rounded-xl border border-slate-200 px-3 py-1.5 shadow-2xs">
              <Calendar className="w-4 h-4 text-orange-600 mr-2 shrink-0" />
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="text-xs font-bold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
                aria-label="Dönem seçimi"
              >
                <option value="2026">2026 Yılı (Ocak - Aralık)</option>
                <option value="2025">2025 Yılı Arşivi</option>
                <option value="2024">2024 Yılı Arşivi</option>
              </select>
            </div>

            {/* Export CSV Button */}
            <button
              onClick={handleExportCSV}
              className="px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
              title="Excel / CSV Formatında İndir"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Excel İndir</span>
            </button>
          </div>
        </div>

        {/* Search Bar for Filtering Items */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[260px]">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Gösterge adı, kategori veya açıklama ile ara..."
              className="w-full pl-10 pr-4 py-2 bg-white rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
            />
          </div>
          <div className="text-xs text-slate-500 font-bold">
            Toplam <strong className="text-slate-900">{filteredItems.length}</strong> gösterge kalemi listeleniyor
          </div>
        </div>
      </div>

      {/* 3 Campus Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { name: 'Kayseri REHAB Merkezi', city: 'İncesu / Kayseri', beds: '50 Yatak', rate: '%88', manager: 'Uzm. Psk. Canan Özkan' },
          { name: 'Diyarbakır REHAB Merkezi', city: 'Sur / Diyarbakır', beds: '50 Yatak', rate: '%86', manager: 'Doç. Dr. Serdar Demir' },
          { name: 'Bursa REHAB Merkezi', city: 'Nilüfer / Bursa', beds: '50 Yatak', rate: '%92', manager: 'Uzm. Dr. Melis Kaya' },
        ].map((camp, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedCenter(idx === 0 ? 'kayseri' : idx === 1 ? 'diyarbakir' : 'bursa')}
            className={`p-4 rounded-2xl border transition-all cursor-pointer ${
              selectedCenter === (idx === 0 ? 'kayseri' : idx === 1 ? 'diyarbakir' : 'bursa')
                ? 'bg-orange-50 border-orange-500 ring-2 ring-orange-200 shadow-sm'
                : 'bg-white border-slate-200/80 hover:border-orange-300 hover:bg-orange-50/30'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="px-2 py-0.5 rounded-md text-[10px] font-black bg-orange-100 text-orange-800">
                {camp.beds}
              </span>
              <span className="text-xs font-bold text-slate-500">{camp.city}</span>
            </div>
            <h4 className="text-sm font-black text-slate-900">{camp.name}</h4>
            <div className="mt-3 flex items-center justify-between text-xs text-slate-600 pt-2 border-t border-slate-100">
              <span>Doluluk: <strong className="text-orange-700 font-extrabold">{camp.rate}</strong></span>
              <span>Sorumlu: <strong className="text-slate-900">{camp.manager.split(' ')[2]}</strong></span>
            </div>
          </div>
        ))}
      </div>

      {/* Spreadsheet Table matching exact user request */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-orange-600" />
            <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider">
              Yataklı Bağımlılık Rehabilitasyon Veri Kalemleri Tablosu
            </h4>
          </div>
          <span className="text-[11px] font-bold text-slate-500">
            Dönem: {selectedPeriod} · Birim & Sayı Analizi
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#0f2c59] text-white text-xs font-black uppercase tracking-wider">
                <th className="py-3 px-4 w-12 text-center">#</th>
                <th className="py-3 px-4">Gösterge</th>
                <th className="py-3 px-4 w-28">Birim</th>
                <th className="py-3 px-4 w-36 text-right">Sayı / Değer</th>
                <th className="py-3 px-4">Açıklama / Kapsam</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredItems.map((item, idx) => {
                const ItemIcon = item.icon;
                return (
                  <tr key={item.id} className="hover:bg-orange-50/40 transition-colors group">
                    <td className="py-3 px-4 text-center font-bold text-slate-400">
                      {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                    </td>
                    <td className="py-3 px-4 font-black text-slate-900 flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-orange-100 text-orange-700 flex items-center justify-center shrink-0">
                        <ItemIcon className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <span>{item.gosterge}</span>
                        <span className="block text-[10px] text-slate-400 font-medium">
                          Kategori: {item.kategori}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-600">
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 text-[10px] font-bold">
                        {item.birim}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-black text-orange-700 text-sm tabular-nums">
                      {typeof item.sayi === 'number' ? item.sayi.toLocaleString('tr-TR') : item.sayi}
                    </td>
                    <td className="py-3 px-4 text-slate-600 font-medium">
                      {item.detay}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
