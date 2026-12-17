import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  ArrowUpDown,
  Building2,
  Download,
  Laptop,
  MapPin,
  Plus,
  Search,
  Smartphone,
  Table2,
  UserCheck,
  X,
} from 'lucide-react';
import { TURKEY_PROVINCES } from '../../../data/mockData';
import { TURKEY_REGIONS } from '../../Raporlar/reportTypes';

export interface LmsCoreIndicator {
  id: string;
  gosterge: string;
  birim: 'Kişi' | 'Tekil kişi' | 'Adet' | 'Adet/kişi';
  sayi: number;
  formattedValue: string;
  aciklama: string;
  vurgulu?: boolean;
}

export interface LmsKurumUserStat {
  kurum: string;
  sayi: number;
}

export interface LmsKullaniciTuruStat {
  tur: 'Admin' | 'Yönetici' | 'Eğitimciler' | 'Katılımcılar';
  sayi: number;
}

export interface LmsGirisYontemiStat {
  yontem: 'Mobil' | 'PC';
  sayi: number;
}

export const LMS_CORE_INDICATORS: LmsCoreIndicator[] = [
  {
    id: 'toplam_kayitli',
    gosterge: 'Toplam kayıtlı kullanıcı',
    birim: 'Kişi',
    sayi: 142481,
    formattedValue: '142.481',
    aciklama: 'Yeşilay Akademi sistemine kayıtlı toplam kullanıcı hesabı',
    vurgulu: true,
  },
  {
    id: 'aktif_kullanici',
    gosterge: 'Aktif kullanıcı',
    birim: 'Tekil kişi',
    sayi: 104859,
    formattedValue: '104.859',
    aciklama: 'Kayıtlı kullanıcıların %73,6’sını oluşturan aktif tekil kişi sayısı',
    vurgulu: true,
  },
  {
    id: 'kayit_2026',
    gosterge: '2026 kayıt olan kullanıcı',
    birim: 'Kişi',
    sayi: 29286,
    formattedValue: '29.286',
    aciklama: '2026 yılı içerisinde sisteme yeni kaydı oluşturulan kullanıcılar',
  },
  {
    id: 'ilk_kez_giris',
    gosterge: 'İlk kez giriş yapan kullanıcı',
    birim: 'Kişi',
    sayi: 18356,
    formattedValue: '18.356',
    aciklama: 'İlk oturum aktivasyonunu tamamlayarak platforma giriş yapan kullanıcılar',
  },
  {
    id: 'toplam_giris',
    gosterge: 'Toplam sistem giriş sayısı',
    birim: 'Adet',
    sayi: 127992,
    formattedValue: '127.992',
    aciklama: 'Mobil ve PC kanalları üzerinden gerçekleşen toplam oturum açma adedi',
    vurgulu: true,
  },
  {
    id: 'ortalama_giris',
    gosterge: 'Ortalama giriş sayısı',
    birim: 'Adet/kişi',
    sayi: 6.15,
    formattedValue: '6,15',
    aciklama: 'Kullanıcı başına düşen ortalama sistem giriş sıklığı',
  },
  {
    id: 'giris_yapmayan_2026',
    gosterge: 'Giriş yapmayan kayıtlı kullanıcı (2026 yılı)',
    birim: 'Kişi',
    sayi: 86515,
    formattedValue: '86.515',
    aciklama: '2026 döneminde henüz oturum açmamış kayıtlı hesap sayısı',
  },
  {
    id: 'son_30_aktif',
    gosterge: 'Son 30 gün aktif kullanıcı',
    birim: 'Kişi',
    sayi: 11878,
    formattedValue: '11.878',
    aciklama: 'Son 30 günde eğitim ve portal erişimi sağlayan tekil kullanıcı',
  },
  {
    id: 'son_30_giris',
    gosterge: 'Son 30 gün aktif kullanıcı - Toplam Giriş Sayısı',
    birim: 'Adet',
    sayi: 68442,
    formattedValue: '68.442',
    aciklama: 'Son 30 günlük aktif kullanıcıların oluşturduğu toplam giriş adedi',
  },
];

export const LMS_KURUM_DAGILIMI: LmsKurumUserStat[] = [
  { kurum: 'Adalet Bakanlığı', sayi: 5 },
  { kurum: 'Aile ve Sosyal Hizmetler Bakanlığı', sayi: 138 },
  { kurum: 'Çalışma ve Sosyal Güvenlik Bakanlığı', sayi: 4 },
  { kurum: 'Diğer', sayi: 382 },
  { kurum: 'Diyanet İşleri Başkanlığı', sayi: 9820 },
  { kurum: 'Gençlik ve Spor Bakanlığı', sayi: 12 },
  { kurum: 'Genel', sayi: 77761 },
  { kurum: 'İçişleri Bakanlığı', sayi: 6 },
  { kurum: 'İstanbul Şubesi', sayi: 39 },
  { kurum: 'Kültür ve Turizm Bakanlığı', sayi: 2 },
  { kurum: 'Milli Eğitim Bakanlığı', sayi: 124 },
  { kurum: 'Milli Savunma Bakanlığı', sayi: 172 },
  { kurum: 'Sağlık Bakanlığı', sayi: 82 },
  { kurum: 'Süleyman Demirel Üniversitesi', sayi: 1 },
  { kurum: 'Teknofest', sayi: 1669 },
  { kurum: 'Türk Kızılay', sayi: 138 },
  { kurum: 'Türkiye İş Kurumu (İŞKUR)', sayi: 17 },
  { kurum: 'Yeşilay / Gönüllü', sayi: 11320 },
  { kurum: 'Yeşilay / Münazara ve Hitabet', sayi: 2222 },
  { kurum: 'Yeşilay Cemiyeti', sayi: 2042 },
  { kurum: 'Yeşilay Hekimleri', sayi: 31 },
  { kurum: 'Yükseköğretim Kurulu Başkanlığı (YÖK)', sayi: 195 },
];

export const LMS_KULLANICI_TURU_DAGILIMI: LmsKullaniciTuruStat[] = [
  { tur: 'Admin', sayi: 6 },
  { tur: 'Yönetici', sayi: 5 },
  { tur: 'Eğitimciler', sayi: 5 },
  { tur: 'Katılımcılar', sayi: 104843 },
];

export const LMS_GIRIS_YONTEMI_DAGILIMI: LmsGirisYontemiStat[] = [
  { yontem: 'Mobil', sayi: 55729 },
  { yontem: 'PC', sayi: 72632 },
];

interface BaseProvinceShell {
  id: string;
  plate: number;
  il: string;
  region: string;
}

const BASE_PROVINCES: BaseProvinceShell[] = [...TURKEY_PROVINCES]
  .sort((a, b) => a.plate - b.plate)
  .map((p) => ({
    id: p.id,
    plate: p.plate,
    il: p.name,
    region: p.region,
  }));

export const AkademiLmsKullaniciPanel: React.FC = () => {
  const [viewMode, setViewMode] = useState<'analitik' | 'tablo'>('analitik');
  const [kurumSearch, setKurumSearch] = useState('');
  const [kurumSort, setKurumSort] = useState<'sayi' | 'alfabetik'>('sayi');
  const [ilSearch, setIlSearch] = useState('');
  const [ilRegion, setIlRegion] = useState<string>('all');
  const [provinceCounts, setProvinceCounts] = useState<Record<string, number>>({});
  const [showProvinceModal, setShowProvinceModal] = useState(false);
  const [selectedProvinceId, setSelectedProvinceId] = useState<string>(
    BASE_PROVINCES[0]?.id || 'adana'
  );
  const [provinceCountInput, setProvinceCountInput] = useState('');

  const kurumTotal = useMemo(
    () => LMS_KURUM_DAGILIMI.reduce((s, item) => s + item.sayi, 0),
    []
  );

  const filteredKurumlar = useMemo(() => {
    const q = kurumSearch.trim().toLowerCase();
    const list = LMS_KURUM_DAGILIMI.filter((k) =>
      q ? k.kurum.toLowerCase().includes(q) : true
    );
    return [...list].sort((a, b) =>
      kurumSort === 'sayi'
        ? b.sayi - a.sayi || a.kurum.localeCompare(b.kurum, 'tr')
        : a.kurum.localeCompare(b.kurum, 'tr')
    );
  }, [kurumSearch, kurumSort]);

  const maxKurumCount = useMemo(
    () => Math.max(...LMS_KURUM_DAGILIMI.map((k) => k.sayi), 1),
    []
  );

  const kullaniciTuruTotal = useMemo(
    () => LMS_KULLANICI_TURU_DAGILIMI.reduce((s, item) => s + item.sayi, 0),
    []
  );

  const girisYontemiTotal = useMemo(
    () => LMS_GIRIS_YONTEMI_DAGILIMI.reduce((s, item) => s + item.sayi, 0),
    []
  );

  const provinceRowsWithValues = useMemo(
    () =>
      BASE_PROVINCES.map((prov) => ({
        ...prov,
        kullaniciSayisi:
          typeof provinceCounts[prov.id] === 'number' ? provinceCounts[prov.id] : null,
      })),
    [provinceCounts]
  );

  const enteredProvinceSum = useMemo(
    () => Object.values(provinceCounts).reduce((sum, val) => sum + val, 0),
    [provinceCounts]
  );

  const enteredProvinceCount = Object.keys(provinceCounts).length;

  const filteredProvinces = useMemo(() => {
    const q = ilSearch.trim().toLowerCase();
    return provinceRowsWithValues
      .filter((row) => {
        if (ilRegion !== 'all' && row.region !== ilRegion) return false;
        if (q) {
          return (
            row.il.toLowerCase().includes(q) ||
            String(row.plate).includes(q) ||
            row.region.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        const av = a.kullaniciSayisi ?? -1;
        const bv = b.kullaniciSayisi ?? -1;
        if (av !== bv) return bv - av;
        return a.plate - b.plate;
      });
  }, [provinceRowsWithValues, ilSearch, ilRegion]);

  const filteredProvinceTotal = useMemo(
    () => filteredProvinces.reduce((s, r) => s + (r.kullaniciSayisi ?? 0), 0),
    [filteredProvinces]
  );

  const handleSaveProvinceCount = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number(provinceCountInput.replace(/\D/g, ''));
    if (!Number.isFinite(parsed) || parsed < 0 || !provinceCountInput.trim()) return;
    setProvinceCounts((prev) => ({
      ...prev,
      [selectedProvinceId]: parsed,
    }));
    setProvinceCountInput('');
    setShowProvinceModal(false);
  };

  const fullIndicatorTableRows = useMemo(() => {
    const rows: {
      kategori: string;
      gosterge: string;
      birim: string;
      sayi: string;
      isPending?: boolean;
    }[] = [
      ...LMS_CORE_INDICATORS.map((item) => ({
        kategori: 'Genel Sistem & Erişim',
        gosterge: item.gosterge,
        birim: item.birim,
        sayi: item.formattedValue,
      })),
      ...LMS_KURUM_DAGILIMI.map((k) => ({
        kategori: 'Kurum Bazlı Dağılım',
        gosterge: 'Kurum bazlı kullanıcı dağılımı',
        birim: k.kurum,
        sayi: k.sayi.toLocaleString('tr-TR'),
      })),
      {
        kategori: 'İl Bazlı Dağılım',
        gosterge: 'İl bazlı kullanıcı dağılımı',
        birim: 'Kişi',
        sayi:
          enteredProvinceCount > 0
            ? enteredProvinceSum.toLocaleString('tr-TR')
            : 'Veri bekleniyor',
        isPending: enteredProvinceCount === 0,
      },
      ...LMS_KULLANICI_TURU_DAGILIMI.map((u) => ({
        kategori: 'Kullanıcı Türü',
        gosterge: 'Kullanıcı türü dağılımı',
        birim: u.tur,
        sayi: u.sayi.toLocaleString('tr-TR'),
      })),
      ...LMS_GIRIS_YONTEMI_DAGILIMI.map((g) => ({
        kategori: 'Giriş Yöntemi',
        gosterge: 'Giriş yöntemi dağılımı',
        birim: g.yontem,
        sayi: g.sayi.toLocaleString('tr-TR'),
      })),
    ];
    return rows;
  }, [enteredProvinceCount, enteredProvinceSum]);

  const exportCsv = () => {
    const lines = [
      'Gösterge;Birim;Sayı',
      ...fullIndicatorTableRows.map(
        (r) => `"${r.gosterge}";"${r.birim}";"${r.sayi}"`
      ),
    ];
    const blob = new Blob(['\uFEFF' + lines.join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'yesilay-akademi-lms-gostergeleri.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {/* Header & View Toggle */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-bold text-emerald-700">Eğitim Teknolojileri</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono font-semibold text-slate-600">Bölüm 01</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight mt-1">
              01 Kullanıcı ve Erişim - LMS
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Kayıtlı ve aktif tekil kullanıcı sayıları, sistem giriş sıklığı, kullanıcı türü, giriş yöntemi, kurum (22) ve il bazlı dağılımlar
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200/70">
              <button
                type="button"
                onClick={() => setViewMode('analitik')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  viewMode === 'analitik'
                    ? 'bg-white text-[#00473e] shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Analitik Görünüm
              </button>
              <button
                type="button"
                onClick={() => setViewMode('tablo')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'tablo'
                    ? 'bg-white text-[#00473e] shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Table2 className="w-3.5 h-3.5" />
                <span>Gösterge Listesi ({fullIndicatorTableRows.length})</span>
              </button>
            </div>

            <button
              type="button"
              onClick={exportCsv}
              className="btn btn-outline-yesilay btn-sm px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>CSV İndir</span>
            </button>
          </div>
        </div>

        {viewMode === 'tablo' ? (
          /* Exact Spreadsheet View: Gösterge | Birim | Sayı */
          <div className="table-responsive rounded-xl border border-slate-200/80 mt-4 max-h-[600px]">
            <table className="table table-hover table-yesilay align-middle text-xs mb-0">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 sticky top-0 z-10">
                <tr>
                  <th className="py-3 px-4 whitespace-nowrap">Grup</th>
                  <th className="py-3 px-4 whitespace-nowrap">Gösterge</th>
                  <th className="py-3 px-4 whitespace-nowrap">Birim</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">Sayı</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {fullIndicatorTableRows.map((row, idx) => (
                  <tr
                    key={`${row.gosterge}-${row.birim}-${idx}`}
                    className={row.isPending ? 'bg-rose-50/70' : undefined}
                  >
                    <td className="py-2.5 px-4 text-slate-500 font-medium whitespace-nowrap">
                      {row.kategori}
                    </td>
                    <td
                      className={`py-2.5 px-4 font-semibold ${
                        row.isPending ? 'text-rose-900' : 'text-slate-900'
                      }`}
                    >
                      {row.gosterge}
                    </td>
                    <td className="py-2.5 px-4 text-slate-700">{row.birim}</td>
                    <td
                      className={`py-2.5 px-4 text-right font-extrabold tabular-nums whitespace-nowrap ${
                        row.isPending ? 'text-rose-700' : 'text-[#00473e]'
                      }`}
                    >
                      {row.sayi}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* Analytic View */
          <div className="space-y-5 mt-4">
            {/* 9 Core System Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {LMS_CORE_INDICATORS.map((ind) => (
                <div
                  key={ind.id}
                  className={`p-4 rounded-xl border transition-colors ${
                    ind.vurgulu
                      ? 'bg-emerald-50/40 border-emerald-200/80'
                      : 'bg-slate-50/60 border-slate-200/80'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-slate-700 leading-snug">
                      {ind.gosterge}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 whitespace-nowrap shrink-0">
                      {ind.birim}
                    </span>
                  </div>
                  <p className="text-2xl font-extrabold text-[#00473e] mt-1.5 tabular-nums">
                    {ind.formattedValue}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                    {ind.aciklama}
                  </p>
                </div>
              ))}
            </div>

            {/* Kullanıcı Türü Dağılımı + Giriş Yöntemi Dağılımı */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
              {/* Kullanıcı Türü Dağılımı */}
              <div className="p-4 rounded-xl border border-slate-200/80 bg-white">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <UserCheck className="w-4 h-4 text-emerald-700" />
                      <span>Kullanıcı Türü Dağılımı</span>
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Aktif tekil kullanıcıların rol bazlı dağılımı
                    </p>
                  </div>
                  <span className="text-xs font-extrabold text-[#00473e] tabular-nums">
                    {kullaniciTuruTotal.toLocaleString('tr-TR')} Tekil Kişi
                  </span>
                </div>

                <div className="mt-3 space-y-2.5">
                  {LMS_KULLANICI_TURU_DAGILIMI.map((item) => {
                    const pct = ((item.sayi / kullaniciTuruTotal) * 100).toFixed(2);
                    const barWidth = Math.max(1.5, (item.sayi / kullaniciTuruTotal) * 100);
                    return (
                      <div key={item.tur} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-slate-800">{item.tur}</span>
                          <div className="flex items-center gap-2 tabular-nums">
                            <span className="text-[11px] text-slate-500">%{pct}</span>
                            <strong className="text-slate-900">
                              {item.sayi.toLocaleString('tr-TR')}
                            </strong>
                          </div>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#00473e] rounded-full"
                            style={{ width: `${barWidth}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Giriş Yöntemi Dağılımı */}
              <div className="p-4 rounded-xl border border-slate-200/80 bg-white flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                        <Activity className="w-4 h-4 text-teal-700" />
                        <span>Giriş Yöntemi Dağılımı</span>
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        PC ve Mobil cihaz kanallarına göre toplam oturum girişleri
                      </p>
                    </div>
                    <span className="text-xs font-extrabold text-teal-800 tabular-nums">
                      {girisYontemiTotal.toLocaleString('tr-TR')} Giriş
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3.5">
                    {LMS_GIRIS_YONTEMI_DAGILIMI.map((item) => {
                      const pct = ((item.sayi / girisYontemiTotal) * 100).toFixed(1);
                      const isMobile = item.yontem === 'Mobil';
                      return (
                        <div
                          key={item.yontem}
                          className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70"
                        >
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800">
                              {isMobile ? (
                                <Smartphone className="w-4 h-4 text-emerald-700" />
                              ) : (
                                <Laptop className="w-4 h-4 text-blue-700" />
                              )}
                              <span>{item.yontem}</span>
                            </span>
                            <span className="text-xs font-extrabold text-slate-600 tabular-nums">
                              %{pct}
                            </span>
                          </div>
                          <p className="text-xl font-extrabold text-slate-900 mt-1.5 tabular-nums">
                            {item.sayi.toLocaleString('tr-TR')}
                          </p>
                          <div className="w-full h-1.5 bg-slate-200/80 rounded-full overflow-hidden mt-2">
                            <div
                              className={`h-full rounded-full ${
                                isMobile ? 'bg-emerald-600' : 'bg-blue-600'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 tabular-nums">
                  <span>Son 30 Gün Aktif Kullanıcı: 11.878 kişi</span>
                  <span>30 Günlük Giriş: 68.442 adet</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Kurum Bazlı & İl Bazlı Kullanıcı Dağılımı */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Kurum Bazlı Kullanıcı Dağılımı (22 exact institutions) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <h4 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-emerald-700" />
                <span>
                  Kurum Bazlı Kullanıcı Dağılımı ({LMS_KURUM_DAGILIMI.length} Kurum / Grup)
                </span>
              </h4>
              <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                Toplam {kurumTotal.toLocaleString('tr-TR')} kullanıcı kaydının kurum ve teşkilat kırılımı
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setKurumSort((s) => (s === 'sayi' ? 'alfabetik' : 'sayi'))}
                className="btn btn-outline-yesilay btn-sm px-2.5 py-1.5 text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap"
              >
                <ArrowUpDown className="w-3 h-3" />
                <span>{kurumSort === 'sayi' ? 'Sayıya Göre' : 'Alfabetik'}</span>
              </button>

              <div className="relative w-44 sm:w-52">
                <input
                  type="text"
                  value={kurumSearch}
                  onChange={(e) => setKurumSearch(e.target.value)}
                  placeholder="Kurum ara..."
                  className="form-control form-control-sm form-control-yesilay pl-7 text-xs"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2" />
              </div>
            </div>
          </div>

          <div className="table-responsive rounded-xl border border-slate-200/80 mt-4 max-h-[430px]">
            <table className="table table-hover table-yesilay align-middle text-xs mb-0">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 sticky top-0 z-10">
                <tr>
                  <th className="py-2.5 px-3 w-10">#</th>
                  <th className="py-2.5 px-3">Kurum / Grup Adı</th>
                  <th className="py-2.5 px-3 w-40">Oransal Yoğunluk</th>
                  <th className="py-2.5 px-3 text-right whitespace-nowrap">Kullanıcı (Kişi)</th>
                  <th className="py-2.5 px-3 text-right whitespace-nowrap">Pay</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredKurumlar.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-400 font-semibold">
                      Aramaya uygun kurum bulunamadı.
                    </td>
                  </tr>
                ) : (
                  filteredKurumlar.map((item, index) => {
                    const sharePct = ((item.sayi / kurumTotal) * 100).toFixed(2);
                    const barWidth = Math.max(1.5, Math.round((item.sayi / maxKurumCount) * 100));
                    return (
                      <tr key={item.kurum}>
                        <td className="py-2 px-3 text-slate-400 font-mono tabular-nums">
                          {index + 1}
                        </td>
                        <td className="py-2 px-3 font-semibold text-slate-900">
                          {item.kurum}
                        </td>
                        <td className="py-2 px-3">
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-emerald-600 rounded-full"
                              style={{ width: `${barWidth}%` }}
                            />
                          </div>
                        </td>
                        <td className="py-2 px-3 text-right font-extrabold text-[#00473e] tabular-nums whitespace-nowrap">
                          {item.sayi.toLocaleString('tr-TR')}
                        </td>
                        <td className="py-2 px-3 text-right text-slate-500 tabular-nums whitespace-nowrap">
                          %{sharePct}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
              <tfoot className="bg-emerald-50/75 border-t-2 border-emerald-200 font-black text-slate-900 sticky bottom-0">
                <tr>
                  <td colSpan={3} className="py-2.5 px-3 text-emerald-950">
                    TOPLAM ({filteredKurumlar.length} Kurum / Grup)
                  </td>
                  <td className="py-2.5 px-3 text-right text-[#00473e] tabular-nums">
                    {filteredKurumlar.reduce((s, r) => s + r.sayi, 0).toLocaleString('tr-TR')}
                  </td>
                  <td className="py-2.5 px-3 text-right text-slate-600 tabular-nums">
                    %
                    {(
                      (filteredKurumlar.reduce((s, r) => s + r.sayi, 0) / kurumTotal) *
                      100
                    ).toFixed(1)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* İl Bazlı Kullanıcı Dağılımı (Kişi — Excel kırmızı satır / veri bekleniyor + manuel giriş) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 flex flex-col">
          <div className="flex flex-col gap-3 pb-4 border-b border-slate-100">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-700" />
                  <span>İl Bazlı Kullanıcı Dağılımı</span>
                </h4>
                <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                  {enteredProvinceCount > 0
                    ? `${enteredProvinceCount}/81 il için toplam ${enteredProvinceSum.toLocaleString('tr-TR')} kişi girildi`
                    : 'Birim: Kişi · Resmi LMS il kırılımı bekleniyor'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowProvinceModal(true)}
                className="btn btn-outline-yesilay btn-sm px-2.5 py-1.5 text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0"
              >
                <Plus className="w-3 h-3" />
                <span>İl Verisi Ekle</span>
              </button>
            </div>

            {enteredProvinceCount === 0 && (
              <div className="p-3 rounded-xl border border-rose-200 bg-rose-50/70 text-rose-900 flex items-start gap-2.5 text-xs">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">İl Bazlı Sayılar Bekleniyor (Birim: Kişi)</p>
                  <p className="text-[11px] text-rose-800/90 mt-0.5 leading-relaxed">
                    Paylaşılan tabloda bu alan henüz boş bırakıldığı için tahmini değer atanmadı. Veriler paylaşıldığında veya yukarıdaki düğmeden il bazlı giriş yapıldığında tablo otomatik güncellenir.
                  </p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <select
                value={ilRegion}
                onChange={(e) => setIlRegion(e.target.value)}
                className="form-select form-select-sm form-select-yesilay text-xs"
              >
                <option value="all">Tüm Bölgeler (7 Bölge)</option>
                {TURKEY_REGIONS.map((reg) => (
                  <option key={reg} value={reg}>
                    {reg}
                  </option>
                ))}
              </select>

              <div className="relative">
                <input
                  type="text"
                  value={ilSearch}
                  onChange={(e) => setIlSearch(e.target.value)}
                  placeholder="İl veya plaka ara..."
                  className="form-control form-control-sm form-control-yesilay pl-7 text-xs"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2" />
              </div>
            </div>
          </div>

          <div className="table-responsive rounded-xl border border-slate-200/80 mt-4 max-h-[340px]">
            <table className="table table-hover table-yesilay align-middle text-xs mb-0">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 sticky top-0 z-10">
                <tr>
                  <th className="py-2.5 px-3 whitespace-nowrap">İl</th>
                  <th className="py-2.5 px-3 text-right whitespace-nowrap">Kullanıcı (Kişi)</th>
                  <th className="py-2.5 px-3 text-right whitespace-nowrap">İşlem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredProvinces.map((row) => (
                  <tr key={row.id}>
                    <td className="py-2 px-3">
                      <div className="font-semibold text-slate-900">
                        <span className="font-mono text-[11px] text-slate-400 mr-1.5">
                          {String(row.plate).padStart(2, '0')}
                        </span>
                        {row.il}
                      </div>
                      <div className="text-[10.5px] text-slate-500">{row.region}</div>
                    </td>
                    <td className="py-2 px-3 text-right font-extrabold tabular-nums whitespace-nowrap">
                      {row.kullaniciSayisi !== null ? (
                        <span className="text-[#00473e]">
                          {row.kullaniciSayisi.toLocaleString('tr-TR')}
                        </span>
                      ) : (
                        <span className="text-slate-400 font-medium">—</span>
                      )}
                    </td>
                    <td className="py-2 px-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedProvinceId(row.id);
                          setProvinceCountInput(
                            row.kullaniciSayisi !== null ? String(row.kullaniciSayisi) : ''
                          );
                          setShowProvinceModal(true);
                        }}
                        className="text-[11px] font-bold text-emerald-700 hover:text-[#00473e] cursor-pointer"
                      >
                        {row.kullaniciSayisi !== null ? 'Düzenle' : 'Gir'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-emerald-50/75 border-t-2 border-emerald-200 font-black text-slate-900 sticky bottom-0">
                <tr>
                  <td className="py-2.5 px-3 text-emerald-950">
                    TOPLAM ({filteredProvinces.length} İl)
                  </td>
                  <td className="py-2.5 px-3 text-right text-[#00473e] tabular-nums">
                    {enteredProvinceCount > 0
                      ? filteredProvinceTotal.toLocaleString('tr-TR')
                      : 'Veri bekleniyor'}
                  </td>
                  <td className="py-2.5 px-3 text-right text-slate-500 text-[11px]">Kişi</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>

      {showProvinceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h4 className="text-sm font-bold text-slate-900">İl Bazlı Kullanıcı Sayısı Gir</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">01 Kullanıcı ve Erişim - LMS</p>
              </div>
              <button
                type="button"
                onClick={() => setShowProvinceModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProvinceCount} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="form-label font-bold text-slate-700 mb-1">İl Seçimi*</label>
                <select
                  value={selectedProvinceId}
                  onChange={(e) => setSelectedProvinceId(e.target.value)}
                  className="form-select form-select-sm form-select-yesilay"
                >
                  {BASE_PROVINCES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {String(p.plate).padStart(2, '0')} · {p.il}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="form-label font-bold text-slate-700 mb-1">
                  Kullanıcı Sayısı (Kişi)*
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  required
                  value={provinceCountInput}
                  onChange={(e) => setProvinceCountInput(e.target.value)}
                  placeholder="Örn: 12450"
                  className="form-control form-control-sm form-control-yesilay tabular-nums"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowProvinceModal(false)}
                  className="btn btn-outline-yesilay btn-sm px-3.5 py-1.5 text-xs font-bold"
                >
                  Vazgeç
                </button>
                <button
                  type="submit"
                  className="btn btn-yesilay btn-sm px-4 py-1.5 text-xs font-bold"
                >
                  Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
