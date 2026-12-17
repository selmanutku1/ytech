import React, { useState } from 'react';
import {
  BookOpen,
  Download,
  FilePlus2,
  Table2,
  X,
} from 'lucide-react';

export interface Et11Indicator {
  id: string;
  gosterge: string;
  birim: 'Adet' | 'Dakika';
  sayi: number;
  formattedValue: string;
  aciklama: string;
}

export const ET11_INDICATORS: Et11Indicator[] = [
  {
    id: 'yeni_gelistirilen_egitim',
    gosterge: 'Yeni geliştirilen eğitim',
    birim: 'Adet',
    sayi: 11,
    formattedValue: '11',
    aciklama: 'ISG + Ücretli eğitimler + Rise videolarından içerik geliştirilmesi',
  },
  {
    id: 'guncellenen_egitim',
    gosterge: 'Güncellenen eğitim',
    birim: 'Adet',
    sayi: 1,
    formattedValue: '1',
    aciklama: 'Genel Bağımlılık',
  },
  {
    id: 'hazirlanan_egitim_videosu',
    gosterge: 'Hazırlanan eğitim videosu',
    birim: 'Adet',
    sayi: 5,
    formattedValue: '5',
    aciklama: 'Dönem içinde hazırlanan yeni eğitim videoları',
  },
  {
    id: 'uretilen_video_suresi',
    gosterge: 'Üretilen video süresi',
    birim: 'Dakika',
    sayi: 200,
    formattedValue: '200',
    aciklama: 'Hazırlanan eğitim videolarının toplam dakika süresi',
  },
  {
    id: 'hazirlanan_scorm_paketi',
    gosterge: 'Hazırlanan SCORM paketi',
    birim: 'Adet',
    sayi: 6,
    formattedValue: '6',
    aciklama: 'Üretilen SCORM / HTML5 e-öğrenme paketleri',
  },
  {
    id: 'hazirlanan_etkilesimli_icerik',
    gosterge: 'Hazırlanan etkileşimli içerik',
    birim: 'Adet',
    sayi: 5,
    formattedValue: '5',
    aciklama: 'Geliştirilen etkileşimli modül ve materyaller',
  },
  {
    id: 'hazirlanan_sinav_test',
    gosterge: 'Hazırlanan sınav / test',
    birim: 'Adet',
    sayi: 5,
    formattedValue: '5',
    aciklama: 'Oluşturulan değerlendirme sınavı ve soru bankaları',
  },
  {
    id: 'hazirlanan_anket',
    gosterge: 'Hazırlanan anket',
    birim: 'Adet',
    sayi: 5,
    formattedValue: '5',
    aciklama: 'Tasarlanan eğitim sonu memnuniyet ve geri bildirim anketleri',
  },
  {
    id: 'tamamlanan_icerik_projesi',
    gosterge: 'Tamamlanan içerik projesi',
    birim: 'Adet',
    sayi: 9,
    formattedValue: '9',
    aciklama: 'Başarıyla yayına alınan içerik geliştirme projesi',
  },
  {
    id: 'devam_eden_icerik_projesi',
    gosterge: 'Devam eden içerik projesi',
    birim: 'Adet',
    sayi: 3,
    formattedValue: '3',
    aciklama: 'Geliştirme süreci devam eden aktif içerik projeleri',
  },
];

export const AkademiLmsGelistirilenEgitimPanel: React.FC = () => {
  const [viewMode, setViewMode] = useState<'analitik' | 'tablo'>('analitik');

  const exportCsv = () => {
    const lines = [
      'Gösterge;Birim;Sayı;Açıklama',
      ...ET11_INDICATORS.map(
        (r) => `"${r.gosterge}";"${r.birim}";"${r.sayi}";"${r.aciklama}"`
      ),
    ];
    const blob = new Blob(['\uFEFF' + lines.join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = '11-gelistirilen-egitim-sayisi.csv';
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
              <span className="font-mono font-semibold text-slate-600">Bölüm 11</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight mt-1">
              11 Geliştirilen Eğitim Sayısı
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              11 yeni geliştirilen eğitim, 1 güncellenen eğitim, 200 dakika video süresi, 6 SCORM paketi ve 9 tamamlanan içerik projesi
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
                <span>Gösterge Listesi ({ET11_INDICATORS.length})</span>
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
                  <th className="py-3 px-4">Açıklama</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ET11_INDICATORS.map((row, idx) => (
                  <tr key={row.id}>
                    <td className="py-2.5 px-4 font-mono text-slate-400 tabular-nums">
                      {idx + 1}
                    </td>
                    <td className="py-2.5 px-4 font-semibold text-slate-900">{row.gosterge}</td>
                    <td className="py-2.5 px-4 text-slate-700">{row.birim}</td>
                    <td className="py-2.5 px-4 text-right font-extrabold text-[#00473e] tabular-nums whitespace-nowrap">
                      {row.formattedValue}
                    </td>
                    <td className="py-2.5 px-4 text-slate-500">{row.aciklama}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="space-y-5 mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {ET11_INDICATORS.map((ind) => (
                <div
                  key={ind.id}
                  className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/70 flex flex-col justify-between"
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

                    <p className="text-2xl font-extrabold text-[#00473e] mt-2 tabular-nums">
                      {ind.formattedValue}
                    </p>
                  </div>

                  <p className="text-[11px] text-slate-500 mt-2.5 pt-2.5 border-t border-slate-200/60 leading-snug">
                    {ind.aciklama}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-4 sm:p-5 rounded-xl border border-emerald-200/80 bg-emerald-50/50 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#00473e] text-white flex items-center justify-center shrink-0">
                  <FilePlus2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">İçerik Geliştirme Üretim Özeti</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    9 Tamamlanan · 3 Devam Eden İçerik Projesi ve 200 dakika video üretimi başarıyla tamamlanmıştır.
                  </p>
                </div>
              </div>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-emerald-200 text-[#00473e] font-black text-xs shrink-0">
                11 Yeni Eğitim
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
