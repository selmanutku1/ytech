import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  GraduationCap,
  Table2,
  TrendingUp,
  X,
} from 'lucide-react';

export interface Et05Indicator {
  id: string;
  gosterge: string;
  birim: 'Adet' | 'Kişi' | '%' | 'Puan';
  sayi: number | null;
  formattedValue: string | null;
  aciklama: string;
}

export const ET05_INDICATORS: Et05Indicator[] = [
  {
    id: 'sinav_uygulanan_egitim',
    gosterge: 'Sınav uygulanan eğitim',
    birim: 'Adet',
    sayi: 20,
    formattedValue: '20',
    aciklama: 'Değerlendirme sınavı gerçekleştirilen toplam eğitim modülü',
  },
  {
    id: 'sinava_giren_kullanici',
    gosterge: 'Sınava giren kullanıcı',
    birim: 'Kişi',
    sayi: 1290,
    formattedValue: '1.290',
    aciklama: 'Sınav oturumlarına katılım sağlayan tekil kişi sayısı',
  },
  {
    id: 'sinav_katilimlari',
    gosterge: 'Sınav katılım sayısı',
    birim: 'Adet',
    sayi: 1690,
    formattedValue: '1.690',
    aciklama: 'Gerçekleştirilen toplam sınav deneme/oturum adedi',
  },
  {
    id: 'sinav_ortalama_puani',
    gosterge: 'Sınav ortalama puanı',
    birim: 'Puan',
    formattedValue: '86,39%',
    sayi: null,
    aciklama: 'Tüm sınav katılımcılarının genel ortalama başarı puanı',
  },
  {
    id: 'sinav_tamamlama_orani',
    gosterge: 'Sınav tamamlama oranı',
    birim: '%',
    formattedValue: '%90',
    sayi: 90,
    aciklama: 'Sınavı başarıyla tamamlayan kullanıcıların katılanlara oranı',
  },
  {
    id: 'sinav_basari_orani',
    gosterge: 'Sınav başarı oranı',
    birim: '%',
    formattedValue: null,
    sayi: null,
    aciklama: 'Geçme notunu aşarak sınavı geçen katılımcı yüzdesi',
  },
];

export const AkademiLmsSinavBasariPanel: React.FC = () => {
  const [viewMode, setViewMode] = useState<'analitik' | 'tablo'>('analitik');
  const [customValues, setCustomValues] = useState<Record<string, string>>({});
  const [editingIndicator, setEditingIndicator] = useState<Et05Indicator | null>(null);
  const [editValueInput, setEditValueInput] = useState('');

  const resolvedIndicators = ET05_INDICATORS.map((ind) => {
    const override = customValues[ind.id];
    const displayValue = override ?? ind.formattedValue;
    return {
      ...ind,
      displayValue,
      isPending: displayValue === null,
    };
  });

  const handleOpenEdit = (ind: Et05Indicator) => {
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
    link.download = '05-sinav-ve-basari.csv';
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
              <span className="font-mono font-semibold text-slate-600">Bölüm 05</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight mt-1">
              05 Sınav ve Başarı
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              20 sınav uygulanan eğitim, 1.290 sınava giren kullanıcı, 1.690 sınav katılımı, 86,39% ortalama puan ve %90 tamamlama oranı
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
              </tbody>
            </table>
          </div>
        ) : (
          <div className="space-y-5 mt-4">
            {/* 6 Core Exam & Success Indicator Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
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

            {/* Success Performance Visual Card */}
            <div className="p-4 sm:p-5 rounded-xl border border-slate-200/80 bg-white space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-emerald-700" />
                    <span>Sınav Başarı & Katılım Performansı</span>
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Sınav başı ortalama katılım (1.690 / 1.290 ≈ 1.31 deneme/kişi) ve 86,39% başarı göstergesi
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-black">
                  %90 Tamamlama
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                  <span className="text-[11px] font-semibold text-slate-500 block">Sınav Ortalama Puanı</span>
                  <div className="flex items-baseline gap-2 mt-1 tabular-nums">
                    <span className="text-2xl font-black text-[#00473e]">86,39%</span>
                    <span className="text-[10px] font-bold text-emerald-700">Başarılı</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                  <span className="text-[11px] font-semibold text-slate-500 block">Sınav Tamamlama Oranı</span>
                  <div className="flex items-baseline gap-2 mt-1 tabular-nums">
                    <span className="text-2xl font-black text-teal-800">%90</span>
                    <span className="text-[10px] font-bold text-teal-700">Yüksek Katılım</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                  <span className="text-[11px] font-semibold text-slate-500 block">Deneme / Katılımcı Oranı</span>
                  <div className="flex items-baseline gap-2 mt-1 tabular-nums">
                    <span className="text-2xl font-black text-slate-900">1.31</span>
                    <span className="text-[10px] font-bold text-slate-600">Tekrar Ortalaması</span>
                  </div>
                </div>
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
                <p className="text-[11px] text-slate-500 mt-0.5">05 Sınav ve Başarı</p>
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
                  placeholder={`Örn: ${editingIndicator.birim === '%' ? '%85' : '88,5%'}`}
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
