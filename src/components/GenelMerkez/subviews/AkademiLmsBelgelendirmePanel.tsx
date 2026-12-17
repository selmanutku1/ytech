import React, { useMemo, useState } from 'react';
import {
  Award,
  Building2,
  Download,
  Table2,
  X,
} from 'lucide-react';

export interface Et07Indicator {
  id: string;
  gosterge: string;
  birim: 'Adet' | 'Kişi' | '%';
  sayi: number | null;
  formattedValue: string | null;
  aciklama: string;
}

export interface Et07KurumBelgeStat {
  kurum: string;
  sayi: number;
}

export const ET07_INDICATORS: Et07Indicator[] = [
  {
    id: 'belge_tanimlanan_egitim',
    gosterge: 'Belge tanımlanan eğitim',
    birim: 'Adet',
    sayi: 4,
    formattedValue: '4',
    aciklama: 'Otomatik dijital sertifika/belge tanımlanmış eğitim modülü sayısı',
  },
  {
    id: 'belge_hak_eden_kullanici',
    gosterge: 'Belge hak eden kullanıcı',
    birim: 'Kişi',
    sayi: 9620,
    formattedValue: '9.620',
    aciklama: 'Eğitimleri başarıyla tamamlayarak belge almaya hak kazanan tekil kişi',
  },
  {
    id: 'olusturulan_dijital_belge',
    gosterge: 'Oluşturulan dijital belge',
    birim: 'Adet',
    sayi: 9620,
    formattedValue: '9.620',
    aciklama: 'Sistem tarafından üretilen toplam dijital katılım/başarı belgesi adedi',
  },
  {
    id: 'belge_indiren_kullanici',
    gosterge: 'Belge indiren kullanıcı',
    birim: 'Kişi',
    sayi: null,
    formattedValue: null,
    aciklama: 'Sistemden belgesini PDF olarak indiren veya görüntüleyen tekil kişi',
  },
  {
    id: 'belge_hak_etme_orani',
    gosterge: 'Belge hak etme oranı',
    birim: '%',
    sayi: null,
    formattedValue: null,
    aciklama: 'Tamamlanan eğitimlerde belge hak etme yüzdesi',
  },
];

export const ET07_KURUM_BELGE: Et07KurumBelgeStat[] = [
  { kurum: 'Kurum bazlı belge - Münazara', sayi: 2407 },
  { kurum: 'Kurum bazlı belge - Diyanet İşleri Başkanlığı', sayi: 4211 },
  { kurum: 'Kurum bazlı belge - Sağlıklı Yaşam Savunucuları', sayi: 31 },
  { kurum: 'Kurum bazlı belge - Diğer', sayi: 2971 },
];

export const AkademiLmsBelgelendirmePanel: React.FC = () => {
  const [viewMode, setViewMode] = useState<'analitik' | 'tablo'>('analitik');
  const [customValues, setCustomValues] = useState<Record<string, string>>({});
  const [editingIndicator, setEditingIndicator] = useState<Et07Indicator | null>(null);
  const [editValueInput, setEditValueInput] = useState('');

  const resolvedIndicators = ET07_INDICATORS.map((ind) => {
    const override = customValues[ind.id];
    const displayValue = override ?? ind.formattedValue;
    return {
      ...ind,
      displayValue,
      isPending: displayValue === null,
    };
  });

  const kurumTotal = useMemo(
    () => ET07_KURUM_BELGE.reduce((sum, item) => sum + item.sayi, 0),
    []
  );

  const maxKurumCount = useMemo(
    () => Math.max(...ET07_KURUM_BELGE.map((k) => k.sayi), 1),
    []
  );

  const handleOpenEdit = (ind: Et07Indicator) => {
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
      ...ET07_KURUM_BELGE.map((k) => `"${k.kurum}";"Adet";"${k.sayi}"`),
    ];
    const blob = new Blob(['\uFEFF' + lines.join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = '07-belgelendirme.csv';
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
              <span className="font-mono font-semibold text-slate-600">Bölüm 07</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight mt-1">
              07 Belgelendirme
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              4 belge tanımlanan eğitim, 9.620 hak eden kullanıcı / dijital belge ve Diyanet, Münazara, Diğer kurum belge dağılımları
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
                <span>Gösterge Listesi ({resolvedIndicators.length + ET07_KURUM_BELGE.length})</span>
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
                {resolvedIndicators.map((row, idx) => (
                  <tr key={row.id} className={row.isPending ? 'bg-amber-50/60' : undefined}>
                    <td className="py-2.5 px-4 font-mono text-slate-400 tabular-nums">
                      {idx + 1}
                    </td>
                    <td className="py-2.5 px-4 font-semibold text-slate-900">{row.gosterge}</td>
                    <td className="py-2.5 px-4 text-slate-700">{row.birim}</td>
                    <td
                      className={`py-2.5 px-4 text-right font-extrabold tabular-nums whitespace-nowrap ${
                        row.isPending ? 'text-amber-700' : 'text-[#00473e]'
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
                ))}
                {ET07_KURUM_BELGE.map((k, kIdx) => (
                  <tr key={k.kurum}>
                    <td className="py-2.5 px-4 font-mono text-slate-400 tabular-nums">
                      {resolvedIndicators.length + kIdx + 1}
                    </td>
                    <td className="py-2.5 px-4 font-semibold text-slate-900">{k.kurum}</td>
                    <td className="py-2.5 px-4 text-slate-700">Adet</td>
                    <td className="py-2.5 px-4 text-right font-extrabold text-[#00473e] tabular-nums whitespace-nowrap">
                      {k.sayi.toLocaleString('tr-TR')}
                    </td>
                    <td className="py-2.5 px-4 text-right text-slate-300">—</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="space-y-5 mt-4">
            {/* Core Certification Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {resolvedIndicators.map((ind) => (
                <div
                  key={ind.id}
                  className={`p-4 rounded-xl border transition-colors ${
                    ind.isPending
                      ? 'bg-amber-50/40 border-amber-200/80'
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
                        <span>{ind.displayValue ? 'Düzenle' : 'Değer Gir'}</span>
                      </button>
                    )}
                  </div>

                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">{ind.aciklama}</p>
                </div>
              ))}
            </div>

            {/* Institution Certificate Breakdown Table */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-emerald-700" />
                    <span>Kurum Bazlı Belge Dağılımı ({ET07_KURUM_BELGE.length} Kalem)</span>
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                    Toplam {kurumTotal.toLocaleString('tr-TR')} adet kurum bazlı belge üretimi
                  </p>
                </div>
                <span className="px-3 py-1 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-black tabular-nums">
                  {kurumTotal.toLocaleString('tr-TR')} Belge
                </span>
              </div>

              <div className="table-responsive rounded-xl border border-slate-200/80 mt-4">
                <table className="table table-hover table-yesilay align-middle text-xs mb-0">
                  <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                    <tr>
                      <th className="py-2.5 px-3 w-10">#</th>
                      <th className="py-2.5 px-3">Kurum Belge Kalemi</th>
                      <th className="py-2.5 px-3 w-40">Dağılım</th>
                      <th className="py-2.5 px-3 text-right whitespace-nowrap">Sayı (Adet)</th>
                      <th className="py-2.5 px-3 text-right whitespace-nowrap">Pay</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {ET07_KURUM_BELGE.map((item, idx) => {
                      const sharePct = ((item.sayi / kurumTotal) * 100).toFixed(1);
                      const barWidth = Math.max(4, Math.round((item.sayi / maxKurumCount) * 100));
                      return (
                        <tr key={item.kurum}>
                          <td className="py-2 px-3 font-mono text-slate-400 tabular-nums">
                            {idx + 1}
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
                    })}
                  </tbody>
                  <tfoot className="bg-emerald-50/75 border-t-2 border-emerald-200 font-black text-slate-900">
                    <tr>
                      <td colSpan={3} className="py-2.5 px-3 text-emerald-950">
                        TOPLAM ({ET07_KURUM_BELGE.length} Kurum Kalemi)
                      </td>
                      <td className="py-2.5 px-3 text-right text-[#00473e] tabular-nums">
                        {kurumTotal.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-2.5 px-3 text-right text-slate-600 tabular-nums">%100.0</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Value Entry Modal */}
      {editingIndicator && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h4 className="text-sm font-bold text-slate-900">Gösterge Değeri Gir</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">07 Belgelendirme</p>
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
                  placeholder={`Örn: ${editingIndicator.birim === 'Kişi' ? '8.500' : '95%'}`}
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
