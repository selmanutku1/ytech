import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  Edit3,
  Hourglass,
  Table2,
  TrendingUp,
  X,
} from 'lucide-react';

export interface Et03Indicator {
  id: string;
  gosterge: string;
  birim: 'Kişi' | 'Adet' | '%' | 'Eğitim Bazında' | 'Dakika' | 'Saat';
  sayi: number | null;
  formattedValue: string | null;
  aciklama: string;
  vurgulu?: boolean;
  sheetTone?: 'red' | 'yellow' | 'blue';
}

export const ET03_INDICATORS: Et03Indicator[] = [
  {
    id: 'egitim_tamamlayan_tekil',
    gosterge: 'Eğitim tamamlayan tekil kullanıcı',
    birim: 'Kişi',
    sayi: 45315,
    formattedValue: '45.315',
    aciklama: 'En az bir eğitimi başarıyla tamamlayan tekil kişi sayısı',
    vurgulu: true,
  },
  {
    id: 'toplam_egitim_tamamlama',
    gosterge: 'Toplam eğitim tamamlama',
    birim: 'Adet',
    sayi: 547567,
    formattedValue: '547.567',
    aciklama: 'Sistem genelinde gerçekleştirilen toplam eğitim tamamlama adedi',
    vurgulu: true,
  },
  {
    id: 'egitim_tamamlama_orani',
    gosterge: 'Eğitim tamamlama oranı',
    birim: '%',
    sayi: 74,
    formattedValue: '%74',
    aciklama: 'Atanan ve yürütülen eğitimlerde ulaşılan genel tamamlama yüzdesi',
    vurgulu: true,
  },
  {
    id: 'egitimi_devam_eden',
    gosterge: 'Eğitimi devam eden kullanıcı',
    birim: 'Eğitim Bazında',
    sayi: 187678,
    formattedValue: '187.678',
    aciklama: 'Eğitim bazında süreci devam etmekte olan aktif kullanıcı kaydı',
  },
  {
    id: 'yarim_birakan_kullanici',
    gosterge: 'Yarım bırakan kullanıcı',
    birim: 'Kişi',
    sayi: null,
    formattedValue: null,
    aciklama: 'Eğitime başlayıp tamamlamadan bırakan tekil kullanıcı sayısı',
    sheetTone: 'red',
  },
  {
    id: 'ortalama_ilerleme_orani',
    gosterge: 'Ortalama ilerleme oranı',
    birim: '%',
    sayi: null,
    formattedValue: null,
    aciklama: 'Devam eden eğitimlerdeki ortalama modül ilerleme yüzdesi',
    sheetTone: 'red',
  },
  {
    id: 'ortalama_tamamlama_suresi',
    gosterge: 'Ortalama tamamlama süresi',
    birim: 'Dakika',
    sayi: null,
    formattedValue: null,
    aciklama: 'Bir eğitimin başlangıçtan bitişe kadar ortalama tamamlanma süresi',
    sheetTone: 'red',
  },
  {
    id: 'toplam_egitim_suresi',
    gosterge: 'Toplam eğitim süresi',
    birim: 'Saat',
    sayi: null,
    formattedValue: null,
    aciklama: 'Tüm katılımcılar tarafından platformda geçirilen toplam eğitim saati',
    sheetTone: 'red',
  },
  {
    id: 'kullanici_basina_sure',
    gosterge: 'Kullanıcı başına eğitim süresi',
    birim: 'Dakika',
    sayi: null,
    formattedValue: null,
    aciklama: 'Katılımcı başına düşen ortalama eğitim izleme/çalışma süresi',
    sheetTone: 'blue',
  },
  {
    id: 'suresi_dolan_tamamlanmamis',
    gosterge: 'Süresi dolan tamamlanmamış eğitim',
    birim: 'Adet',
    sayi: 2336,
    formattedValue: '2.336',
    aciklama: 'Tanımlanan erişim süresi dolduğu halde tamamlanmayan eğitim kaydı',
  },
  {
    id: 'egitim_bazli_tamamlama_orani',
    gosterge: 'Eğitim bazlı tamamlama oranı',
    birim: '%',
    sayi: null,
    formattedValue: null,
    aciklama: 'Her bir eğitim özelindeki tamamlama oranları dağılımı',
    sheetTone: 'yellow',
  },
];

export const AkademiLmsTamamlamaPanel: React.FC = () => {
  const [viewMode, setViewMode] = useState<'analitik' | 'tablo'>('analitik');
  const [customValues, setCustomValues] = useState<Record<string, string>>({});
  const [editingIndicator, setEditingIndicator] = useState<Et03Indicator | null>(null);
  const [editValueInput, setEditValueInput] = useState('');

  const resolvedIndicators = useMemo(
    () =>
      ET03_INDICATORS.map((ind) => {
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

  const populatedIndicators = useMemo(
    () => resolvedIndicators.filter((i) => !i.isPending),
    [resolvedIndicators]
  );

  const pendingIndicators = useMemo(
    () => resolvedIndicators.filter((i) => i.isPending),
    [resolvedIndicators]
  );

  const handleOpenEdit = (ind: Et03Indicator) => {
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
      ...resolvedIndicators.map(
        (r) => `"${r.gosterge}";"${r.birim}";"${r.isPending ? '' : r.displayValue}"`
      ),
    ];
    const blob = new Blob(['\uFEFF' + lines.join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = '03-tamamlama-ve-ilerleme-lms.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const toplamTamamlama = 547567;
  const devamEden = 187678;
  const suresiDolan = 2336;
  const toplamHacim = toplamTamamlama + devamEden + suresiDolan;
  const tamamlananPct = ((toplamTamamlama / toplamHacim) * 100).toFixed(1);
  const devamPct = ((devamEden / toplamHacim) * 100).toFixed(1);
  const suresiDolanPct = ((suresiDolan / toplamHacim) * 100).toFixed(2);

  return (
    <div className="space-y-5">
      {/* Main Header & View Switcher */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-bold text-emerald-700">Eğitim Teknolojileri</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono font-semibold text-slate-600">Bölüm 03</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight mt-1">
              03 Tamamlama ve İlerleme - LMS
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              45.315 eğitim tamamlayan tekil kullanıcı, 547.567 toplam tamamlama (%74 oran), 187.678 devam eden ve 2.336 süresi dolan eğitim göstergeleri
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
                <span>Gösterge Listesi ({resolvedIndicators.length})</span>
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
          <div className="table-responsive rounded-xl border border-slate-200/80 mt-4">
            <table className="table table-hover table-yesilay align-middle text-xs mb-0">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4 w-10">#</th>
                  <th className="py-3 px-4">Gösterge</th>
                  <th className="py-3 px-4">Birim</th>
                  <th className="py-3 px-4 text-right">Sayı</th>
                  <th className="py-3 px-4 text-right w-20">İşlem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {resolvedIndicators.map((row, idx) => {
                  const rowBg = row.isPending
                    ? row.sheetTone === 'red'
                      ? 'bg-rose-50/65'
                      : row.sheetTone === 'yellow'
                      ? 'bg-amber-50/70'
                      : 'bg-sky-50/50'
                    : undefined;
                  return (
                    <tr key={row.id} className={rowBg}>
                      <td className="py-2.5 px-4 font-mono text-slate-400 tabular-nums">
                        {idx + 1}
                      </td>
                      <td className="py-2.5 px-4 font-semibold text-slate-900">
                        {row.gosterge}
                      </td>
                      <td className="py-2.5 px-4 text-slate-700">{row.birim}</td>
                      <td
                        className={`py-2.5 px-4 text-right font-extrabold tabular-nums whitespace-nowrap ${
                          row.isPending
                            ? row.sheetTone === 'red'
                              ? 'text-rose-700'
                              : 'text-amber-700'
                            : 'text-[#00473e]'
                        }`}
                      >
                        {row.displayValue ?? 'Veri bekleniyor'}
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
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="space-y-5 mt-4">
            {/* Populated Indicators Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5">
              {populatedIndicators.map((ind) => (
                <div
                  key={ind.id}
                  className={`p-4 rounded-xl border transition-colors ${
                    ind.vurgulu
                      ? 'bg-emerald-50/45 border-emerald-200/80'
                      : 'bg-slate-50/70 border-slate-200/80'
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
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <p className="text-2xl font-extrabold text-[#00473e] tabular-nums">
                      {ind.displayValue}
                    </p>
                    {ind.sayi === null && (
                      <button
                        type="button"
                        onClick={() => handleOpenEdit(ind)}
                        className="text-[11px] font-bold text-emerald-700 hover:text-[#00473e] cursor-pointer"
                      >
                        Düzenle
                      </button>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">{ind.aciklama}</p>
                </div>
              ))}
            </div>

            {/* Completion Status Distribution Visual */}
            <div className="p-4 sm:p-5 rounded-xl border border-slate-200/80 bg-slate-50/60 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-700" />
                    <span>Eğitim Tamamlama & Süreç Dağılımı</span>
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Tamamlanan (547.567), devam eden (187.678) ve süresi dolan (2.336) kayıtların karşılaştırması
                  </p>
                </div>
                <div className="text-xs font-extrabold text-[#00473e] tabular-nums">
                  Genel Tamamlama Oranı: %74
                </div>
              </div>

              <div className="w-full h-3 bg-slate-200/80 rounded-full overflow-hidden flex">
                <div
                  className="bg-[#00473e] h-full"
                  style={{ width: `${tamamlananPct}%` }}
                  title={`Tamamlanan: 547.567 (%${tamamlananPct})`}
                />
                <div
                  className="bg-teal-500 h-full"
                  style={{ width: `${devamPct}%` }}
                  title={`Devam Eden: 187.678 (%${devamPct})`}
                />
                <div
                  className="bg-rose-500 h-full"
                  style={{ width: `${suresiDolanPct}%` }}
                  title={`Süresi Dolan: 2.336 (%${suresiDolanPct})`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-white border border-slate-200/80 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-semibold text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#00473e]" />
                    <span>Toplam Eğitim Tamamlama</span>
                  </span>
                  <strong className="text-[#00473e] tabular-nums">
                    547.567 (%{tamamlananPct})
                  </strong>
                </div>
                <div className="p-3 rounded-lg bg-white border border-slate-200/80 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-semibold text-slate-700">
                    <Hourglass className="w-4 h-4 text-teal-600" />
                    <span>Eğitimi Devam Eden</span>
                  </span>
                  <strong className="text-teal-700 tabular-nums">
                    187.678 (%{devamPct})
                  </strong>
                </div>
                <div className="p-3 rounded-lg bg-white border border-slate-200/80 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-semibold text-slate-700">
                    <Clock className="w-4 h-4 text-rose-600" />
                    <span>Süresi Dolan Tamamlanmamış</span>
                  </span>
                  <strong className="text-rose-700 tabular-nums">
                    2.336 (%{suresiDolanPct})
                  </strong>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Pending / Awaiting Data Section (Matching red/blue/yellow empty rows from Excel) */}
      {viewMode === 'analitik' && pendingIndicators.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600" />
                <span>Veri Beklenen Süre & İlerleme Göstergeleri ({pendingIndicators.length})</span>
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Paylaşılan tabloda henüz boş bırakılan süre, yarım bırakma ve eğitim bazlı oran alanları (tahmini değer atanmadı)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {pendingIndicators.map((ind) => {
              const toneClass =
                ind.sheetTone === 'red'
                  ? 'border-rose-200 bg-rose-50/45'
                  : ind.sheetTone === 'yellow'
                  ? 'border-amber-200 bg-amber-50/50'
                  : 'border-sky-200 bg-sky-50/40';
              const valueColor =
                ind.sheetTone === 'red'
                  ? 'text-rose-700'
                  : ind.sheetTone === 'yellow'
                  ? 'text-amber-700'
                  : 'text-sky-800';

              return (
                <div key={ind.id} className={`p-4 rounded-xl border ${toneClass}`}>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-slate-800 leading-snug">
                      {ind.gosterge}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-600 whitespace-nowrap shrink-0">
                      {ind.birim}
                    </span>
                  </div>

                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className={`text-xs font-bold ${valueColor}`}>Veri bekleniyor</span>
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(ind)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 hover:text-[#00473e] cursor-pointer"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>Değer Gir</span>
                    </button>
                  </div>

                  <p className="text-[11px] text-slate-500 mt-1.5 leading-snug">{ind.aciklama}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Value Entry Modal */}
      {editingIndicator && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h4 className="text-sm font-bold text-slate-900">Gösterge Değeri Gir</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  03 Tamamlama ve İlerleme - LMS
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
                  placeholder={`Örn: ${
                    editingIndicator.birim === '%'
                      ? '%68'
                      : editingIndicator.birim === 'Saat'
                      ? '124.500'
                      : '45'
                  }`}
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
