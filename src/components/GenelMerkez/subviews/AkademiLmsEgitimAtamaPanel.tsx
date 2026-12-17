import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowUpDown,
  BookOpen,
  Building2,
  Download,
  Edit3,
  Layers,
  Search,
  Table2,
  X,
} from 'lucide-react';

export interface Et02CoreIndicator {
  id: string;
  gosterge: string;
  birim: 'Adet' | 'Kişi' | '%';
  sayi: number | null;
  formattedValue: string | null;
  aciklama: string;
  vurgulu?: boolean;
}

export interface Et02FormatStat {
  tur: string;
  birim: 'Adet';
  sayi: number;
  colorClass: string;
}

export interface Et02KurumAtamaStat {
  kurum: string;
  tamGosterge: string;
  birim: 'Adet';
  sayi: number;
}

export const ET02_CORE_INDICATORS: Et02CoreIndicator[] = [
  {
    id: 'toplam_egitim_sayisi',
    gosterge: 'Toplam eğitim sayısı',
    birim: 'Adet',
    sayi: 2416,
    formattedValue: '2.416',
    aciklama: 'LMS kataloğunda yer alan toplam eğitim adedi',
    vurgulu: true,
  },
  {
    id: 'aktif_egitim_sayisi',
    gosterge: 'Aktif eğitim sayısı',
    birim: 'Adet',
    sayi: 110,
    formattedValue: '110',
    aciklama: 'Halihazırda atama ve erişime açık aktif eğitim sayısı',
    vurgulu: true,
  },
  {
    id: 'yeni_yayinlanan_egitim',
    gosterge: 'Yeni yayınlanan eğitim',
    birim: 'Adet',
    sayi: 39,
    formattedValue: '39',
    aciklama: 'Dönem içerisinde yayına alınan yeni eğitim adedi',
  },
  {
    id: 'egitim_atanan_tekil',
    gosterge: 'Eğitim atanan tekil kullanıcı',
    birim: 'Kişi',
    sayi: null,
    formattedValue: null,
    aciklama: 'Kendisine en az bir eğitim ataması yapılan tekil kullanıcı sayısı',
  },
  {
    id: 'toplam_egitim_atamasi',
    gosterge: 'Toplam eğitim ataması',
    birim: 'Adet',
    sayi: 735189,
    formattedValue: '735.189',
    aciklama: 'Kullanıcılara gerçekleştirilen toplam eğitim atama adedi',
    vurgulu: true,
  },
  {
    id: 'egitime_baslayan',
    gosterge: 'Eğitime başlayan kullanıcı',
    birim: 'Kişi',
    sayi: null,
    formattedValue: null,
    aciklama: 'Atanan eğitimine en az bir kez erişim sağlayıp başlayan kişi sayısı',
  },
  {
    id: 'egitime_baslamayan',
    gosterge: 'Eğitime başlamayan kullanıcı',
    birim: 'Kişi',
    sayi: null,
    formattedValue: null,
    aciklama: 'Eğitim ataması yapıldığı halde henüz başlamamış kişi sayısı',
  },
  {
    id: 'egitime_baslama_orani',
    gosterge: 'Eğitime başlama oranı',
    birim: '%',
    sayi: null,
    formattedValue: null,
    aciklama: 'Eğitime başlayan kullanıcıların eğitim atanan kullanıcılara oranı',
  },
  {
    id: 'kullanici_basina_egitim',
    gosterge: 'Kullanıcı başına eğitim',
    birim: 'Adet',
    sayi: 7,
    formattedValue: '7',
    aciklama: 'Kullanıcı başına düşen ortalama atanan eğitim adedi',
  },
];

export const ET02_FORMAT_DAGILIMI: Et02FormatStat[] = [
  { tur: 'Eğitim Programı', birim: 'Adet', sayi: 2326, colorClass: 'bg-[#00473e]' },
  { tur: 'Video Eğitimi', birim: 'Adet', sayi: 53, colorClass: 'bg-teal-600' },
  { tur: 'Scorm Eğitimi', birim: 'Adet', sayi: 24, colorClass: 'bg-blue-600' },
  { tur: 'Sınıf Eğitimi', birim: 'Adet', sayi: 13, colorClass: 'bg-amber-500' },
];

export const ET02_KURUM_ATAMA_DAGILIMI: Et02KurumAtamaStat[] = [
  { kurum: 'MEB', tamGosterge: 'Kurum bazlı atama - MEB', birim: 'Adet', sayi: 19 },
  { kurum: 'Diyanet', tamGosterge: 'Kurum bazlı atama - Diyanet', birim: 'Adet', sayi: 9 },
  {
    kurum: 'Sağlık Bakanlığı',
    tamGosterge: 'Kurum bazlı atama - Sağlık Bakanlığı',
    birim: 'Adet',
    sayi: 6,
  },
  { kurum: 'YÖK', tamGosterge: 'Kurum bazlı atama - YÖK', birim: 'Adet', sayi: 1 },
  { kurum: 'ÇSGB', tamGosterge: 'Kurum bazlı atama - ÇSGB', birim: 'Adet', sayi: 1 },
  { kurum: 'İçişleri', tamGosterge: 'Kurum bazlı atama - İçişleri', birim: 'Adet', sayi: 1 },
  { kurum: 'GSB', tamGosterge: 'Kurum bazlı atama - GSB', birim: 'Adet', sayi: 3 },
  { kurum: 'MSB', tamGosterge: 'Kurum bazlı atama - MSB', birim: 'Adet', sayi: 4 },
  { kurum: 'ASHB', tamGosterge: 'Kurum bazlı atama - ASHB', birim: 'Adet', sayi: 1 },
  {
    kurum: 'Kültür ve Turizm Bakanlığı',
    tamGosterge: 'Kurum bazlı atama - Kültür ve Turizm Bakanlığı',
    birim: 'Adet',
    sayi: 1,
  },
  {
    kurum: 'Teknofest',
    tamGosterge: 'Kurum bazlı atama - Teknofest',
    birim: 'Adet',
    sayi: 1,
  },
  {
    kurum: 'Münazara ve Hitabet',
    tamGosterge: 'Kurum bazlı atama - Münazara ve Hitabet',
    birim: 'Adet',
    sayi: 25,
  },
];

export const AkademiLmsEgitimAtamaPanel: React.FC = () => {
  const [viewMode, setViewMode] = useState<'analitik' | 'tablo'>('analitik');
  const [kurumSearch, setKurumSearch] = useState('');
  const [kurumSort, setKurumSort] = useState<'orijinal' | 'sayi' | 'alfabetik'>('sayi');
  const [customValues, setCustomValues] = useState<Record<string, string>>({});
  const [editingIndicator, setEditingIndicator] = useState<Et02CoreIndicator | null>(null);
  const [editValueInput, setEditValueInput] = useState('');

  const formatTotal = useMemo(
    () => ET02_FORMAT_DAGILIMI.reduce((sum, item) => sum + item.sayi, 0),
    []
  );

  const kurumTotal = useMemo(
    () => ET02_KURUM_ATAMA_DAGILIMI.reduce((sum, item) => sum + item.sayi, 0),
    []
  );

  const maxKurumCount = useMemo(
    () => Math.max(...ET02_KURUM_ATAMA_DAGILIMI.map((k) => k.sayi), 1),
    []
  );

  const filteredKurumlar = useMemo(() => {
    const q = kurumSearch.trim().toLowerCase();
    const list = ET02_KURUM_ATAMA_DAGILIMI.filter((k) =>
      q ? k.kurum.toLowerCase().includes(q) : true
    );
    if (kurumSort === 'orijinal') return list;
    return [...list].sort((a, b) =>
      kurumSort === 'sayi'
        ? b.sayi - a.sayi || a.kurum.localeCompare(b.kurum, 'tr')
        : a.kurum.localeCompare(b.kurum, 'tr')
    );
  }, [kurumSearch, kurumSort]);

  const resolvedCoreIndicators = useMemo(
    () =>
      ET02_CORE_INDICATORS.map((ind) => {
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

  const fullIndicatorTableRows = useMemo(() => {
    const rows: {
      kategori: string;
      gosterge: string;
      birim: string;
      sayi: string;
      isPending?: boolean;
      rawIndicator?: Et02CoreIndicator;
    }[] = [
      ...resolvedCoreIndicators.map((ind) => ({
        kategori: 'Temel Eğitim & Atama',
        gosterge: ind.gosterge,
        birim: ind.birim,
        sayi: ind.displayValue ?? 'Veri bekleniyor',
        isPending: ind.isPending,
        rawIndicator: ind,
      })),
      ...ET02_FORMAT_DAGILIMI.map((f) => ({
        kategori: 'Eğitim Türü Dağılımı',
        gosterge: f.tur,
        birim: f.birim,
        sayi: f.sayi.toLocaleString('tr-TR'),
      })),
      ...ET02_KURUM_ATAMA_DAGILIMI.map((k) => ({
        kategori: 'Kurum Bazlı Atama',
        gosterge: k.tamGosterge,
        birim: k.birim,
        sayi: k.sayi.toLocaleString('tr-TR'),
      })),
    ];
    return rows;
  }, [resolvedCoreIndicators]);

  const handleOpenEdit = (ind: Et02CoreIndicator) => {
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
      'Gösterge;Birim;Sayı',
      ...fullIndicatorTableRows.map(
        (r) => `"${r.gosterge}";"${r.birim}";"${r.isPending ? '' : r.sayi}"`
      ),
    ];
    const blob = new Blob(['\uFEFF' + lines.join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = '02-egitim-atama-ve-erisim-lms.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const pendingCount = resolvedCoreIndicators.filter((i) => i.isPending).length;

  return (
    <div className="space-y-5">
      {/* Main Header & View Switcher */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-bold text-emerald-700">Eğitim Teknolojileri</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono font-semibold text-slate-600">Bölüm 02</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight mt-1">
              02 Eğitim Atama ve Erişim - LMS
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Toplam ve aktif eğitim sayıları, 735.189 eğitim ataması, format kırılımı (Eğitim Programı, Video, Scorm, Sınıf) ve 12 kurum bazlı atama göstergeleri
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
          <div className="table-responsive rounded-xl border border-slate-200/80 mt-4 max-h-[600px]">
            <table className="table table-hover table-yesilay align-middle text-xs mb-0">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 sticky top-0 z-10">
                <tr>
                  <th className="py-3 px-4 whitespace-nowrap">Grup</th>
                  <th className="py-3 px-4 whitespace-nowrap">Gösterge</th>
                  <th className="py-3 px-4 whitespace-nowrap">Birim</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">Sayı</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap w-20">Düzenle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {fullIndicatorTableRows.map((row, idx) => (
                  <tr
                    key={`${row.gosterge}-${idx}`}
                    className={row.isPending ? 'bg-amber-50/60' : undefined}
                  >
                    <td className="py-2.5 px-4 text-slate-500 font-medium whitespace-nowrap">
                      {row.kategori}
                    </td>
                    <td className="py-2.5 px-4 font-semibold text-slate-900">{row.gosterge}</td>
                    <td className="py-2.5 px-4 text-slate-700">{row.birim}</td>
                    <td
                      className={`py-2.5 px-4 text-right font-extrabold tabular-nums whitespace-nowrap ${
                        row.isPending ? 'text-amber-700' : 'text-[#00473e]'
                      }`}
                    >
                      {row.sayi}
                    </td>
                    <td className="py-2.5 px-4 text-right whitespace-nowrap">
                      {row.rawIndicator && row.rawIndicator.sayi === null ? (
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(row.rawIndicator!)}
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
          <div className="space-y-4 mt-4">
            {pendingCount > 0 && (
              <div className="p-3 rounded-xl border border-amber-200/90 bg-amber-50/70 text-amber-900 flex items-start gap-2.5 text-xs">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">
                    {pendingCount} Gösterge İçin Sayı Bekleniyor
                  </p>
                  <p className="text-[11px] text-amber-800/90 mt-0.5">
                    Paylaşılan listede boş bırakılan kullanıcı başlama/atanan kullanıcı alanlarına tahmini değer eklenmedi; ilgili kartlardan doğrudan değer girebilirsiniz.
                  </p>
                </div>
              </div>
            )}

            {/* 9 Core Assignment & Access Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {resolvedCoreIndicators.map((ind) => (
                <div
                  key={ind.id}
                  className={`p-4 rounded-xl border transition-colors ${
                    ind.isPending
                      ? 'bg-amber-50/40 border-amber-200/80'
                      : ind.vurgulu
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

                  <div className="mt-1.5 flex items-baseline justify-between gap-2">
                    {ind.displayValue !== null ? (
                      <p className="text-2xl font-extrabold text-[#00473e] tabular-nums">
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
                        <Edit3 className="w-3 h-3" />
                        <span>{ind.displayValue ? 'Düzenle' : 'Değer Gir'}</span>
                      </button>
                    )}
                  </div>

                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">{ind.aciklama}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Format Distribution & Institution Assignments */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Eğitim Türü / Format Dağılımı */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h4 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-700" />
                  <span>Eğitim Formatı Dağılımı</span>
                </h4>
                <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                  Toplam {formatTotal.toLocaleString('tr-TR')} eğitimin içerik türü dağılımı
                </p>
              </div>
              <span className="text-xs font-extrabold text-[#00473e] tabular-nums">
                {formatTotal.toLocaleString('tr-TR')} Adet
              </span>
            </div>

            <div className="mt-4 space-y-3.5">
              {ET02_FORMAT_DAGILIMI.map((item) => {
                const pct = ((item.sayi / formatTotal) * 100).toFixed(2);
                const barWidth = Math.max(2, (item.sayi / formatTotal) * 100);
                return (
                  <div
                    key={item.tur}
                    className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/70 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900 flex items-center gap-2">
                        <BookOpen className="w-3.5 h-3.5 text-emerald-700" />
                        <span>{item.tur}</span>
                      </span>
                      <div className="flex items-center gap-2 tabular-nums">
                        <span className="text-[11px] text-slate-500">%{pct}</span>
                        <strong className="text-sm font-extrabold text-[#00473e]">
                          {item.sayi.toLocaleString('tr-TR')} {item.birim}
                        </strong>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-slate-200/80 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${item.colorClass}`}
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 tabular-nums">
            <span>Aktif Eğitim / Toplam Eğitim</span>
            <strong className="text-[#00473e]">
              110 / {formatTotal.toLocaleString('tr-TR')} Adet (%
              {((110 / formatTotal) * 100).toFixed(1)})
            </strong>
          </div>
        </div>

        {/* Right: Kurum Bazlı Atama Dağılımı (12 Kurum) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <h4 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-emerald-700" />
                <span>
                  Kurum Bazlı Atama Dağılımı ({ET02_KURUM_ATAMA_DAGILIMI.length} Kurum)
                </span>
              </h4>
              <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                Kurum bazlı atama kalemlerinin dağılımı (Toplam {kurumTotal} Adet)
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setKurumSort((s) =>
                    s === 'sayi' ? 'alfabetik' : s === 'alfabetik' ? 'orijinal' : 'sayi'
                  )
                }
                className="btn btn-outline-yesilay btn-sm px-2.5 py-1.5 text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap"
              >
                <ArrowUpDown className="w-3 h-3" />
                <span>
                  {kurumSort === 'sayi'
                    ? 'Sayıya Göre'
                    : kurumSort === 'alfabetik'
                    ? 'Alfabetik'
                    : 'Liste Sırası'}
                </span>
              </button>

              <div className="relative w-44 sm:w-48">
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

          <div className="table-responsive rounded-xl border border-slate-200/80 mt-4 max-h-[380px]">
            <table className="table table-hover table-yesilay align-middle text-xs mb-0">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 sticky top-0 z-10">
                <tr>
                  <th className="py-2.5 px-3 w-10">#</th>
                  <th className="py-2.5 px-3">Kurum</th>
                  <th className="py-2.5 px-3 w-36">Dağılım</th>
                  <th className="py-2.5 px-3 text-right whitespace-nowrap">Sayı (Adet)</th>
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
                  filteredKurumlar.map((item, idx) => {
                    const sharePct = ((item.sayi / kurumTotal) * 100).toFixed(1);
                    const barWidth = Math.max(4, Math.round((item.sayi / maxKurumCount) * 100));
                    return (
                      <tr key={item.kurum}>
                        <td className="py-2 px-3 font-mono text-slate-400 tabular-nums">
                          {idx + 1}
                        </td>
                        <td className="py-2 px-3 font-semibold text-slate-900">{item.kurum}</td>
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
                    TOPLAM ({filteredKurumlar.length} Kurum)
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
      </div>

      {/* Modal for entering missing values on the 4 pending indicators */}
      {editingIndicator && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h4 className="text-sm font-bold text-slate-900">Gösterge Değeri Gir</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  02 Eğitim Atama ve Erişim - LMS
                </p>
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
                  placeholder={`Örn: ${editingIndicator.birim === '%' ? '68,4' : '84.120'}`}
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
