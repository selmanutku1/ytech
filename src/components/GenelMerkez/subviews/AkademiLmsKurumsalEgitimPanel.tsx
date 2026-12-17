import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowUpDown,
  Building2,
  Download,
  Table2,
  X,
} from 'lucide-react';

export interface Et08CoreIndicator {
  id: string;
  gosterge: string;
  birim: 'Kurum' | 'Kişi' | 'Adet' | '%';
  sayi: number | null;
  formattedValue: string | null;
  aciklama: string;
  note?: string;
  sheetTone?: 'red';
}

export interface Et08KurumAtamaStat {
  kurum: string;
  sayi: number;
}

export interface Et08CbikoStat {
  egitim: string;
  atamaSayisi: number;
  tamamlamaOrani: string;
}

export const ET08_CORE_INDICATORS: Et08CoreIndicator[] = [
  {
    id: 'egitim_satin_alan_kurum',
    gosterge: 'Eğitim satın alan kurum',
    birim: 'Kurum',
    sayi: 1,
    formattedValue: '1',
    aciklama: 'Ücretli veya sözleşmeli olarak eğitim satın alan kurum sayısı',
  },
  {
    id: 'egitim_demo_paylasilan_kurum',
    gosterge: 'Eğitim demo olarak paylaşılan kurum',
    birim: 'Kurum',
    sayi: 3,
    formattedValue: '3',
    aciklama: 'Platform test ve demo amaçlı paylaşılan kurum sayısı',
  },
  {
    id: 'ucretsiz_egitim_tanimlanan_kurum',
    gosterge: 'Ücretsiz eğitim tanımlanan kurum',
    birim: 'Kurum',
    sayi: 8,
    formattedValue: '8',
    aciklama: 'Sosyal sorumluluk veya protokol kapsamında ücretsiz eğitim tanımlanan kurum',
  },
  {
    id: 'kurum_bazli_kayitli_kullanici',
    gosterge: 'Kurum bazlı kayıtlı kullanıcı',
    birim: 'Kişi',
    sayi: 15,
    formattedValue: '15',
    aciklama: 'Kurumsal hesaplarda kayıtlı bulunan toplam personel/kullanıcı',
  },
  {
    id: 'kurum_bazli_aktif_kullanici',
    gosterge: 'Kurum bazlı aktif kullanıcı',
    birim: 'Kişi',
    sayi: null,
    formattedValue: null,
    aciklama: 'Kurumsal portallarda aktif işlem yapan kullanıcı sayısı',
    note: 'Kurumlardan 1. ve 7. ayda istenmektedir.',
  },
  {
    id: 'kurum_bazli_tamamlama',
    gosterge: 'Kurum bazlı tamamlama',
    birim: 'Adet',
    sayi: null,
    formattedValue: null,
    aciklama: 'Kurumsal sınıflarda gerçekleştirilen toplam eğitim tamamlama adedi',
    note: 'Kurumlardan 1. ve 7. ayda istenmektedir.',
    sheetTone: 'red',
  },
  {
    id: 'kurum_bazli_tamamlama_orani',
    gosterge: 'Kurum bazlı tamamlama oranı',
    birim: '%',
    sayi: null,
    formattedValue: null,
    aciklama: 'Kurumsal eğitimlerdeki ortalama tamamlama yüzdesi',
    sheetTone: 'red',
  },
  {
    id: 'kurum_bazli_egitim_suresi',
    gosterge: 'Kurum bazlı eğitim süresi',
    birim: 'Adet', // Birim in image is Saat
    sayi: null,
    formattedValue: null,
    aciklama: 'Kurumsal katılımcıların toplam izleme/çalışma saati',
    sheetTone: 'red',
  },
  {
    id: 'kurum_bazli_sinav_basari_orani',
    gosterge: 'Kurum bazlı sınav başarı oranı',
    birim: '%',
    sayi: null,
    formattedValue: null,
    aciklama: 'Kurumsal sınıf sınavlarında elde edilen başarı yüzdesi',
    sheetTone: 'red',
  },
  {
    id: 'kurum_bazli_test_puan_degisimi',
    gosterge: 'Kurum bazlı test puan değişimi',
    birim: '%', // Birim in image is Puan
    sayi: null,
    formattedValue: null,
    aciklama: 'Kurumsal ön test / son test başarı farkı',
    sheetTone: 'red',
  },
  {
    id: 'kurum_bazli_belge_sayisi',
    gosterge: 'Kurum bazlı belge sayısı',
    birim: 'Adet',
    sayi: null,
    formattedValue: null,
    aciklama: 'Kurumsal katılımcılara üretilen toplam dijital belge adedi',
    sheetTone: 'red',
  },
];

export const ET08_KURUM_ATAMA_LISTESI: Et08KurumAtamaStat[] = [
  { kurum: 'Kurum bazlı atama - İETT', sayi: 6 },
  { kurum: 'Kurum bazlı atama - OGM', sayi: 1 },
  { kurum: 'Kurum bazlı atama - İÇ İŞLERİ BAKANLIĞI', sayi: 2 },
  { kurum: 'Kurum bazlı atama - METRO İSTANBUL', sayi: 7 },
  { kurum: 'Kurum bazlı atama - İDO', sayi: 1 },
  { kurum: 'Kurum bazlı atama - TFF', sayi: 1 },
  { kurum: 'Kurum bazlı atama - CBİKO', sayi: 8 },
  { kurum: 'Kurum bazlı atama - ANZERA', sayi: 6 },
  { kurum: 'Kurum bazlı atama - ŞİŞECAM', sayi: 1 },
  { kurum: 'Kurum bazlı atama - SOCAR', sayi: 1 },
  { kurum: 'Kurum bazlı atama - BEKO', sayi: 2 },
  { kurum: 'Kurum bazlı atama - EKOL LOJİSTİK', sayi: 1 },
];

export const ET08_CBIKO_LISTESI: Et08CbikoStat[] = [
  { egitim: 'Kurum bazlı atama - CBİKO - Tütün Bağımlılığı Eğitimi', atamaSayisi: 70412, tamamlamaOrani: '%79' },
  { egitim: 'Kurum bazlı atama - CBİKO - Alkol Kullanım Bozuklukları', atamaSayisi: 54755, tamamlamaOrani: '%86' },
  { egitim: 'Kurum bazlı atama - CBİKO - Kumar Bağımlılığı Eğitimi', atamaSayisi: 49073, tamamlamaOrani: '%89' },
  { egitim: 'Kurum bazlı atama - CBİKO - Dijital Bağımlılık', atamaSayisi: 55898, tamamlamaOrani: '%86' },
  { egitim: 'Kurum bazlı atama - CBİKO - Sigarayı Nasıl Bırakabilirsiniz?', atamaSayisi: 58056, tamamlamaOrani: '%84' },
  { egitim: 'Kurum bazlı atama - CBİKO - Bağımlılıkları Anlamak', atamaSayisi: 3871, tamamlamaOrani: '%71' },
  { egitim: 'Kurum bazlı atama - CBİKO - Dijital Bağımsızlık', atamaSayisi: 2932, tamamlamaOrani: '%79' },
  { egitim: 'Kurum bazlı atama - CBİKO - Dijital Bağımlılık (İşaret Dili Destekli)', atamaSayisi: 15921, tamamlamaOrani: '%85' },
  { egitim: 'Kurum bazlı tamamlama - OGM', atamaSayisi: 230, tamamlamaOrani: 'Tamamlandı' },
];

export const AkademiLmsKurumsalEgitimPanel: React.FC = () => {
  const [viewMode, setViewMode] = useState<'analitik' | 'tablo'>('analitik');
  const [kurumSearch, setKurumSearch] = useState('');
  const [kurumSort, setKurumSort] = useState<'sayi' | 'alfabetik'>('sayi');
  const [customValues, setCustomValues] = useState<Record<string, string>>({});
  const [editingIndicator, setEditingIndicator] = useState<Et08CoreIndicator | null>(null);
  const [editValueInput, setEditValueInput] = useState('');

  const resolvedIndicators = useMemo(
    () =>
      ET08_CORE_INDICATORS.map((ind) => {
        const override = customValues[ind.id];
        const displayValue = override ?? ind.formattedValue;
        return {
          ...ind,
          displayValue,
          isPending: displayValue === null,
        };
      }),
    [customValues]
  );

  const atamaTotal = useMemo(
    () => ET08_KURUM_ATAMA_LISTESI.reduce((s, item) => s + item.sayi, 0),
    []
  );

  const maxAtamaCount = useMemo(
    () => Math.max(...ET08_KURUM_ATAMA_LISTESI.map((k) => k.sayi), 1),
    []
  );

  const filteredAtamalar = useMemo(() => {
    const q = kurumSearch.trim().toLowerCase();
    const list = ET08_KURUM_ATAMA_LISTESI.filter((k) =>
      q ? k.kurum.toLowerCase().includes(q) : true
    );
    return [...list].sort((a, b) =>
      kurumSort === 'sayi'
        ? b.sayi - a.sayi || a.kurum.localeCompare(b.kurum, 'tr')
        : a.kurum.localeCompare(b.kurum, 'tr')
    );
  }, [kurumSearch, kurumSort]);

  const cbikoTotalAtama = useMemo(
    () => ET08_CBIKO_LISTESI.reduce((s, item) => s + item.atamaSayisi, 0),
    []
  );

  const handleOpenEdit = (ind: Et08CoreIndicator) => {
    setEditingIndicator(ind);
    setEditValueInput(customValues[ind.id] ?? ind.formattedValue ?? '');
  };

  const handleSaveCustomValue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingIndicator) return;
    const trimmed = editValueInput.trim();
    if (!trimmed) {
      setCustomValues((prev) => {
        const next = { ...prev };
        delete next[editingIndicator.id];
        return next;
      });
    } else {
      setCustomValues((prev) => ({
        ...prev,
        [editingIndicator.id]: trimmed,
      }));
    }
    setEditingIndicator(null);
    setEditValueInput('');
  };

  const exportCsv = () => {
    const lines = [
      'Gösterge;Birim;Sayı;Not',
      ...resolvedIndicators.map(
        (r) => `"${r.gosterge}";"${r.birim}";"${r.isPending ? '' : r.displayValue}";"${r.note || ''}"`
      ),
      ...ET08_KURUM_ATAMA_LISTESI.map((k) => `"${k.kurum}";"Adet";"${k.sayi}";""`),
      ...ET08_CBIKO_LISTESI.map((c) => `"${c.egitim}";"Kişi/Oran";"${c.atamaSayisi} (${c.tamamlamaOrani})";""`),
    ];
    const blob = new Blob(['\uFEFF' + lines.join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = '08-kurumsal-egitim.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {/* Main Header & View Switcher */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-bold text-emerald-700">Eğitim Teknolojileri</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono font-semibold text-slate-600">Bölüm 08</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight mt-1">
              08 Kurumsal Eğitim
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              1 satın alan, 3 demo, 8 ücretsiz tanımlanan kurum; 15 kayıtlı kullanıcı, 12 kurum atama kalemi ve CBİKO uzaktan eğitim istatistikleri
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
                <span>Gösterge Listesi ({resolvedIndicators.length + ET08_KURUM_ATAMA_LISTESI.length + ET08_CBIKO_LISTESI.length})</span>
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
          <div className="table-responsive rounded-xl border border-slate-200/80 mt-4 max-h-[600px]">
            <table className="table table-hover table-yesilay align-middle text-xs mb-0">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 sticky top-0 z-10">
                <tr>
                  <th className="py-3 px-4 w-10">#</th>
                  <th className="py-3 px-4">Gösterge</th>
                  <th className="py-3 px-4">Birim</th>
                  <th className="py-3 px-4 text-right">Sayı / Değer</th>
                  <th className="py-3 px-4">Not / Açıklama</th>
                  <th className="py-3 px-4 text-right w-20">İşlem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {resolvedIndicators.map((row, idx) => (
                  <tr
                    key={row.id}
                    className={
                      row.sheetTone === 'red'
                        ? 'bg-rose-50/70'
                        : row.isPending
                        ? 'bg-amber-50/60'
                        : undefined
                    }
                  >
                    <td className="py-2.5 px-4 font-mono text-slate-400 tabular-nums">
                      {idx + 1}
                    </td>
                    <td
                      className={`py-2.5 px-4 font-semibold ${
                        row.sheetTone === 'red' ? 'text-rose-900' : 'text-slate-900'
                      }`}
                    >
                      {row.gosterge}
                    </td>
                    <td className="py-2.5 px-4 text-slate-700">{row.birim}</td>
                    <td
                      className={`py-2.5 px-4 text-right font-extrabold tabular-nums whitespace-nowrap ${
                        row.sheetTone === 'red'
                          ? 'text-rose-700'
                          : row.isPending
                          ? 'text-amber-700'
                          : 'text-[#00473e]'
                      }`}
                    >
                      {row.displayValue ?? 'Veri bekleniyor'}
                    </td>
                    <td className="py-2.5 px-4 text-[11px] text-slate-500">
                      {row.note || '—'}
                    </td>
                    <td className="py-2.5 px-4 text-right whitespace-nowrap">
                      {row.sayi === null ? (
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(row)}
                          className="text-[11px] font-bold text-emerald-700 hover:text-[#00473e] cursor-pointer"
                        >
                          {row.isPending ? 'Gir' : 'Düzenle'}
                        </button>
                      ) : (
                        <span className="text-slate-300">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="space-y-5 mt-4">
            {/* Core Institutional Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {resolvedIndicators.map((ind) => (
                <div
                  key={ind.id}
                  className={`p-4 rounded-xl border transition-colors flex flex-col justify-between ${
                    ind.sheetTone === 'red'
                      ? 'bg-rose-50/60 border-rose-200/90'
                      : ind.isPending
                      ? 'bg-amber-50/40 border-amber-200/80'
                      : 'bg-slate-50/70 border-slate-200/80'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-bold text-slate-700 leading-snug">
                        {ind.gosterge}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 whitespace-nowrap shrink-0">
                        {ind.birim}
                      </span>
                    </div>

                    <div className="mt-2 flex items-baseline justify-between gap-2">
                      {ind.displayValue !== null ? (
                        <p
                          className={`text-2xl font-extrabold tabular-nums ${
                            ind.sheetTone === 'red' ? 'text-rose-700' : 'text-[#00473e]'
                          }`}
                        >
                          {ind.displayValue}
                        </p>
                      ) : (
                        <p className="text-sm font-bold text-amber-700">Veri bekleniyor</p>
                      )}

                      {ind.sayi === null && (
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(ind)}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 hover:text-[#00473e] cursor-pointer"
                        >
                          <span>{ind.displayValue ? 'Düzenle' : 'Değer Gir'}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-200/60 text-[11px] text-slate-500">
                    {ind.note ? (
                      <span className="font-semibold text-rose-800">{ind.note}</span>
                    ) : (
                      <span>{ind.aciklama}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Kurum Bazlı Atamalar & CBİKO Eğitimleri Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Kurum Bazlı Atama Listesi */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <h4 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-emerald-700" />
                <span>Kurum Bazlı Atamalar ({ET08_KURUM_ATAMA_LISTESI.length} Kurum)</span>
              </h4>
              <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                Toplam {atamaTotal} adet kurumsal atama kalemi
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

              <div className="relative w-36">
                <input
                  type="text"
                  value={kurumSearch}
                  onChange={(e) => setKurumSearch(e.target.value)}
                  placeholder="Kurum ara..."
                  className="form-control form-control-sm form-control-yesilay pl-7 text-xs"
                />
                <Building2 className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2" />
              </div>
            </div>
          </div>

          <div className="table-responsive rounded-xl border border-slate-200/80 mt-4 max-h-[380px]">
            <table className="table table-hover table-yesilay align-middle text-xs mb-0">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 sticky top-0 z-10">
                <tr>
                  <th className="py-2.5 px-3 w-10">#</th>
                  <th className="py-2.5 px-3">Kurum / Kuruluş</th>
                  <th className="py-2.5 px-3 text-right whitespace-nowrap">Atama (Adet)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAtamalar.map((item, idx) => {
                  const barWidth = Math.max(8, Math.round((item.sayi / maxAtamaCount) * 100));
                  return (
                    <tr key={item.kurum}>
                      <td className="py-2 px-3 font-mono text-slate-400 tabular-nums">
                        {idx + 1}
                      </td>
                      <td className="py-2 px-3 font-semibold text-slate-900">
                        {item.kurum}
                      </td>
                      <td className="py-2 px-3 text-right font-extrabold text-[#00473e] tabular-nums whitespace-nowrap">
                        {item.sayi} Adet
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot className="bg-emerald-50/75 border-t-2 border-emerald-200 font-black text-slate-900 sticky bottom-0">
                <tr>
                  <td colSpan={2} className="py-2.5 px-3 text-emerald-950">
                    TOPLAM ({filteredAtamalar.length} Kurum)
                  </td>
                  <td className="py-2.5 px-3 text-right text-[#00473e] tabular-nums">
                    {filteredAtamalar.reduce((s, r) => s + r.sayi, 0)} Adet
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Right: CBİKO Uzaktan Eğitim İstatistikleri */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h4 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-blue-700" />
                  <span>CBİKO Uzaktan Eğitim Portal Atamaları & Tamamlama Oranları</span>
                </h4>
                <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                  Toplam {cbikoTotalAtama.toLocaleString('tr-TR')} atama ve modül bazlı başarı oranları
                </p>
              </div>
              <span className="px-3 py-1 rounded-xl bg-blue-50 text-blue-800 text-xs font-black tabular-nums">
                {cbikoTotalAtama.toLocaleString('tr-TR')} Atama
              </span>
            </div>

            <div className="table-responsive rounded-xl border border-slate-200/80 mt-4 max-h-[380px]">
              <table className="table table-hover table-yesilay align-middle text-xs mb-0">
                <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 sticky top-0 z-10">
                  <tr>
                    <th className="py-2.5 px-3 w-10">#</th>
                    <th className="py-2.5 px-3">Eğitim / Modül Adı</th>
                    <th className="py-2.5 px-3 text-right whitespace-nowrap">Atama Sayısı</th>
                    <th className="py-2.5 px-3 text-right whitespace-nowrap">Tamamlama</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ET08_CBIKO_LISTESI.map((cbiko, idx) => (
                    <tr key={cbiko.egitim}>
                      <td className="py-2 px-3 font-mono text-slate-400 tabular-nums">
                        {idx + 1}
                      </td>
                      <td className="py-2 px-3 font-semibold text-slate-900">
                        {cbiko.egitim}
                      </td>
                      <td className="py-2 px-3 text-right font-extrabold text-[#00473e] tabular-nums whitespace-nowrap">
                        {cbiko.atamaSayisi.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-2 px-3 text-right font-bold text-teal-800 tabular-nums whitespace-nowrap">
                        {cbiko.tamamlamaOrani}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Value Entry Modal */}
      {editingIndicator && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h4 className="text-sm font-bold text-slate-900">Gösterge Değeri Gir</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">08 Kurumsal Eğitim</p>
              </div>
              <button
                type="button"
                onClick={() => setEditingIndicator(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveCustomValue} className="mt-4 space-y-3 text-xs">
              <div>
                <span className="text-[11px] font-bold text-slate-500 block">Gösterge</span>
                <p className="font-bold text-slate-900 mt-0.5">{editingIndicator.gosterge}</p>
              </div>

              <div>
                <label className="form-label font-bold text-slate-700 mb-1">
                  Değer ({editingIndicator.birim})
                </label>
                <input
                  type="text"
                  value={editValueInput}
                  onChange={(e) => setEditValueInput(e.target.value)}
                  placeholder={`Örn: ${editingIndicator.birim === '%' ? '%85' : '1.250'}`}
                  className="form-control form-control-sm form-control-yesilay tabular-nums"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingIndicator(null)}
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
