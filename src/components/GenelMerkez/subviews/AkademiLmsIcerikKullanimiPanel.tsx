import React, { useState } from 'react';
import {
  Download,
  Layers,
  Table2,
  Video,
  X,
} from 'lucide-react';

export interface Et09Indicator {
  id: string;
  gosterge: string;
  birim: 'Adet' | '%' | 'Sıralama 1' | 'Sıralama 2' | 'Sıralama 3' | 'Sıralama' | 'Dakika';
  sayi: number | null;
  formattedValue: string | null;
  aciklama: string;
  sheetTone?: 'red';
}

export const ET09_INDICATORS: Et09Indicator[] = [
  {
    id: 'video_egitim_sayisi',
    gosterge: 'Video eğitim sayısı',
    birim: 'Adet',
    sayi: 459,
    formattedValue: '459',
    aciklama: 'Platformda aktif bulunan video tabanlı eğitim modülü sayısı',
  },
  {
    id: 'scorm_egitim_sayisi',
    gosterge: 'SCORM eğitim sayısı',
    birim: 'Adet',
    sayi: 193,
    formattedValue: '193',
    aciklama: 'SCORM paket formatında sunulan e-öğrenme modülü sayısı',
  },
  {
    id: 'etkilesimli_egitim_sayisi',
    gosterge: 'Etkileşimli eğitim sayısı',
    birim: 'Adet',
    sayi: null,
    formattedValue: null,
    aciklama: 'Etkileşimli simülasyon ve senaryo tabanlı eğitim modülü sayısı',
    sheetTone: 'red',
  },
  {
    id: 'icerik_acilma_sayisi',
    gosterge: 'İçerik açılma sayısı',
    birim: 'Adet',
    sayi: null,
    formattedValue: null,
    aciklama: 'Kullanıcılar tarafından içeriklerin toplam görüntülenme/açılma adedi',
    sheetTone: 'red',
  },
  {
    id: 'video_izlenme_sayisi',
    gosterge: 'Video izlenme sayısı',
    birim: 'Adet',
    sayi: null,
    formattedValue: null,
    aciklama: 'Video içeriklerinin toplam oynatılma adedi',
    sheetTone: 'red',
  },
  {
    id: 'scorm_tamamlama_orani',
    gosterge: 'SCORM tamamlama oranı',
    birim: '%',
    sayi: null,
    formattedValue: null,
    aciklama: 'SCORM paketlerinde ortalama tamamlama yüzdesi',
    sheetTone: 'red',
  },
  {
    id: 'icerik_bazli_ilerleme',
    gosterge: 'İçerik bazlı ilerleme',
    birim: '%',
    sayi: null,
    formattedValue: null,
    aciklama: 'Modül ve içerik bazında ortalama ilerleme durumu',
    sheetTone: 'red',
  },
  {
    id: 'en_cok_erisilen_1',
    gosterge: 'En çok erişilen eğitimler (Sıralama 1)',
    birim: 'Sıralama 1',
    sayi: 1,
    formattedValue: 'Bağımlılıkları Anlamak Eğitimi',
    aciklama: 'En yüksek erişim/görüntülenme alan 1. eğitim modülü',
  },
  {
    id: 'en_cok_erisilen_2',
    gosterge: 'En çok erişilen eğitimler (Sıralama 2)',
    birim: 'Sıralama 2',
    sayi: 2,
    formattedValue: 'Yeşilay Gönüllü Oryantasyon Programı',
    aciklama: 'En yüksek erişim alan 2. eğitim modülü',
  },
  {
    id: 'en_cok_erisilen_3',
    gosterge: 'En çok erişilen eğitimler (Sıralama 3)',
    birim: 'Sıralama 3',
    sayi: 3,
    formattedValue: 'Yeşilay Bağımlılık Eğitimleri',
    aciklama: 'En yüksek erişim alan 3. eğitim modülü',
  },
  {
    id: 'en_cok_tamamlanan',
    gosterge: 'En çok tamamlanan eğitimler',
    birim: 'Sıralama',
    sayi: null,
    formattedValue: null,
    aciklama: 'En çok başarıyla tamamlanan eğitim sıralaması',
  },
  {
    id: 'icerik_bazli_egitim_suresi',
    gosterge: 'İçerik bazlı eğitim süresi',
    birim: 'Dakika',
    sayi: null,
    formattedValue: null,
    aciklama: 'Materyal bazında harcanan toplam eğitim süresi',
  },
];

export const AkademiLmsIcerikKullanimiPanel: React.FC = () => {
  const [viewMode, setViewMode] = useState<'analitik' | 'tablo'>('analitik');
  const [customValues, setCustomValues] = useState<Record<string, string>>({});
  const [editingIndicator, setEditingIndicator] = useState<Et09Indicator | null>(null);
  const [editValueInput, setEditValueInput] = useState('');

  const resolvedIndicators = ET09_INDICATORS.map((ind) => {
    const override = customValues[ind.id];
    const displayValue = override ?? ind.formattedValue;
    return {
      ...ind,
      displayValue,
      isPending: displayValue === null,
    };
  });

  const handleOpenEdit = (ind: Et09Indicator) => {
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
    link.download = '09-icerik-kullanimi.csv';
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
              <span className="font-mono font-semibold text-slate-600">Bölüm 09</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight mt-1">
              09 İçerik Kullanımı
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              459 video eğitim, 193 SCORM eğitim, en çok erişilen ilk 3 eğitim ve içerik kullanım metrikleri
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
                  <th className="py-3 px-4 text-right">Sayı / Değer</th>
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
            {/* Top Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              <div className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/70">
                <div className="flex items-center justify-between text-xs text-slate-500 font-bold">
                  <span>Video Eğitim Sayısı</span>
                  <Video className="w-4 h-4 text-emerald-700" />
                </div>
                <p className="text-3xl font-black text-[#00473e] mt-2 tabular-nums">459</p>
                <span className="text-[11px] text-slate-500 mt-1 block">
                  Stüdyo ve uzman video modülleri
                </span>
              </div>

              <div className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/70">
                <div className="flex items-center justify-between text-xs text-slate-500 font-bold">
                  <span>SCORM Eğitim Sayısı</span>
                  <Layers className="w-4 h-4 text-blue-700" />
                </div>
                <p className="text-3xl font-black text-blue-800 mt-2 tabular-nums">193</p>
                <span className="text-[11px] text-slate-500 mt-1 block">
                  Etkileşimli SCORM/HTML5 paketleri
                </span>
              </div>

              <div className="p-4 rounded-xl border border-emerald-200/90 bg-emerald-50/50">
                <div className="flex items-center justify-between text-xs text-emerald-900 font-bold">
                  <span>Toplam Dijital İçerik Hacmi</span>
                  <Layers className="w-4 h-4 text-emerald-700" />
                </div>
                <p className="text-3xl font-black text-[#00473e] mt-2 tabular-nums">652</p>
                <span className="text-[11px] text-emerald-800 mt-1 block">
                  Video + SCORM birleşik katalog
                </span>
              </div>
            </div>

            {/* En Çok Erişilen Eğitimler Podu */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-emerald-700" />
                    <span>En Çok Erişilen İlk 3 Eğitim Modülü</span>
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Platform genelinde en yüksek görüntülenme ve erişim alan içerikler
                  </p>
                </div>
                <span className="px-3 py-1 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-black">
                  LMS Popüler Katalog
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mt-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between">
                  <div>
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono text-[10px] font-black">
                      Sıralama 1
                    </span>
                    <h5 className="text-sm font-bold text-slate-900 mt-2">
                      Bağımlılıkları Anlamak Eğitimi
                    </h5>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 mt-3 block">
                    En Yüksek Erişim
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between">
                  <div>
                    <span className="px-2 py-0.5 rounded bg-teal-100 text-teal-800 font-mono text-[10px] font-black">
                      Sıralama 2
                    </span>
                    <h5 className="text-sm font-bold text-slate-900 mt-2">
                      Yeşilay Gönüllü Oryantasyon Programı
                    </h5>
                  </div>
                  <span className="text-xs font-bold text-teal-700 mt-3 block">
                    Yoğun Katılım
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between">
                  <div>
                    <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-mono text-[10px] font-black">
                      Sıralama 3
                    </span>
                    <h5 className="text-sm font-bold text-slate-900 mt-2">
                      Yeşilay Bağımlılık Eğitimleri
                    </h5>
                  </div>
                  <span className="text-xs font-bold text-blue-700 mt-3 block">
                    Popüler Modül
                  </span>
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
                <p className="text-[11px] text-slate-500 mt-0.5">09 İçerik Kullanımı</p>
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
                  placeholder="Değer giriniz..."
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
