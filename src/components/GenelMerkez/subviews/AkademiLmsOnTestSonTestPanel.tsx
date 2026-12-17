import React, { useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Download,
  Table2,
  TrendingUp,
  Users,
} from 'lucide-react';

export interface Et04Indicator {
  id: string;
  gosterge: string;
  birim: 'Adet' | 'Kişi' | '%' | 'Puan';
  formattedValue: string;
  aciklama: string;
}

export const ET04_INDICATORS: Et04Indicator[] = [
  {
    id: 'on_test_egitim',
    gosterge: 'Ön test uygulanan eğitim',
    birim: 'Adet',
    formattedValue: '21',
    aciklama: 'Eğitim başlangıcında ön test ölçümü uygulanan eğitim sayısı',
  },
  {
    id: 'son_test_egitim',
    gosterge: 'Son test uygulanan eğitim',
    birim: 'Adet',
    formattedValue: '21',
    aciklama: 'Eğitim sonunda son test ölçümü uygulanan eğitim sayısı',
  },
  {
    id: 'on_test_katilan',
    gosterge: 'Ön teste katılan',
    birim: 'Kişi',
    formattedValue: '1.709',
    aciklama: 'Ön test değerlendirmesine katılım sağlayan kişi sayısı',
  },
  {
    id: 'son_test_katilan',
    gosterge: 'Son teste katılan',
    birim: 'Kişi',
    formattedValue: '1.650',
    aciklama: 'Son test değerlendirmesine katılım sağlayan kişi sayısı',
  },
  {
    id: 'on_test_tamamlama',
    gosterge: 'Ön test tamamlama oranı',
    birim: '%',
    formattedValue: '74',
    aciklama: 'Ön test oturumunu eksiksiz tamamlayan katılımcı oranı',
  },
  {
    id: 'son_test_tamamlama',
    gosterge: 'Son test tamamlama oranı',
    birim: '%',
    formattedValue: '75',
    aciklama: 'Son test oturumunu eksiksiz tamamlayan katılımcı oranı',
  },
  {
    id: 'on_test_ortalama',
    gosterge: 'Ön test ortalama puanı',
    birim: 'Puan',
    formattedValue: '79,11%',
    aciklama: 'Eğitim öncesi katılımcıların aldığı ortalama ön test puanı',
  },
  {
    id: 'son_test_ortalama',
    gosterge: 'Son test ortalama puanı',
    birim: 'Puan',
    formattedValue: '92,13%',
    aciklama: 'Eğitim sonrası katılımcıların aldığı ortalama son test puanı',
  },
  {
    id: 'puan_farki',
    gosterge: 'Ön test son test puan farkı',
    birim: 'Puan',
    formattedValue: '13,02',
    aciklama: 'Eğitim süreci sonunda elde edilen ortalama başarı artışı (+13,02 puan)',
  },
];

export const AkademiLmsOnTestSonTestPanel: React.FC = () => {
  const [viewMode, setViewMode] = useState<'analitik' | 'tablo'>('analitik');

  const exportCsv = () => {
    const lines = [
      'Gösterge;Birim;Sayı',
      ...ET04_INDICATORS.map((r) => `"${r.gosterge}";"${r.birim}";"${r.formattedValue}"`),
    ];
    const blob = new Blob(['\uFEFF' + lines.join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = '04-on-test-son-test.csv';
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
              <span className="font-mono font-semibold text-slate-600">Bölüm 04</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight mt-1">
              04 Ön Test Son Test
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              21 eğitimde uygulanan ön test (79,11%) ve son test (92,13%) ölçümleriyle +13,02 puanlık öğrenme kazanımı analizi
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
                <span>Gösterge Listesi ({ET04_INDICATORS.length})</span>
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
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ET04_INDICATORS.map((row, idx) => (
                  <tr key={row.id}>
                    <td className="py-2.5 px-4 font-mono text-slate-400 tabular-nums">
                      {idx + 1}
                    </td>
                    <td className="py-2.5 px-4 font-semibold text-slate-900">{row.gosterge}</td>
                    <td className="py-2.5 px-4 text-slate-700">{row.birim}</td>
                    <td className="py-2.5 px-4 text-right font-extrabold text-[#00473e] tabular-nums whitespace-nowrap">
                      {row.formattedValue}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="space-y-5 mt-4">
            {/* 4 Paired Highlight Summary Cards + Learning Gain */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/70">
                <div className="flex items-center justify-between text-xs text-slate-500 font-bold">
                  <span>Uygulanan Eğitim</span>
                  <BookOpen className="w-4 h-4 text-emerald-700" />
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2 tabular-nums">
                  <div className="p-2 rounded-lg bg-white border border-slate-200/70">
                    <span className="text-[10px] font-semibold text-slate-500 block">Ön Test</span>
                    <strong className="text-lg font-extrabold text-slate-900">21</strong>
                    <span className="text-[10px] text-slate-500 ml-1">Adet</span>
                  </div>
                  <div className="p-2 rounded-lg bg-white border border-slate-200/70">
                    <span className="text-[10px] font-semibold text-slate-500 block">Son Test</span>
                    <strong className="text-lg font-extrabold text-[#00473e]">21</strong>
                    <span className="text-[10px] text-slate-500 ml-1">Adet</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/70">
                <div className="flex items-center justify-between text-xs text-slate-500 font-bold">
                  <span>Katılımcı Sayısı</span>
                  <Users className="w-4 h-4 text-teal-700" />
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2 tabular-nums">
                  <div className="p-2 rounded-lg bg-white border border-slate-200/70">
                    <span className="text-[10px] font-semibold text-slate-500 block">Ön Test</span>
                    <strong className="text-lg font-extrabold text-slate-900">1.709</strong>
                    <span className="text-[10px] text-slate-500 ml-1">Kişi</span>
                  </div>
                  <div className="p-2 rounded-lg bg-white border border-slate-200/70">
                    <span className="text-[10px] font-semibold text-slate-500 block">Son Test</span>
                    <strong className="text-lg font-extrabold text-[#00473e]">1.650</strong>
                    <span className="text-[10px] text-slate-500 ml-1">Kişi</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/70">
                <div className="flex items-center justify-between text-xs text-slate-500 font-bold">
                  <span>Tamamlama Oranı</span>
                  <CheckCircle2 className="w-4 h-4 text-blue-700" />
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2 tabular-nums">
                  <div className="p-2 rounded-lg bg-white border border-slate-200/70">
                    <span className="text-[10px] font-semibold text-slate-500 block">Ön Test</span>
                    <strong className="text-lg font-extrabold text-slate-900">%74</strong>
                  </div>
                  <div className="p-2 rounded-lg bg-white border border-slate-200/70">
                    <span className="text-[10px] font-semibold text-slate-500 block">Son Test</span>
                    <strong className="text-lg font-extrabold text-[#00473e]">%75</strong>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-emerald-200/90 bg-emerald-50/60">
                <div className="flex items-center justify-between text-xs text-emerald-900 font-bold">
                  <span>Öğrenme Puan Farkı</span>
                  <TrendingUp className="w-4 h-4 text-[#00473e]" />
                </div>
                <div className="mt-2 flex items-baseline gap-1.5 tabular-nums">
                  <span className="text-3xl font-extrabold text-[#00473e]">+13,02</span>
                  <span className="text-xs font-bold text-emerald-800">Puan</span>
                </div>
                <p className="text-[11px] text-emerald-800 mt-1 tabular-nums">
                  79,11% ön test → 92,13% son test ortalaması
                </p>
              </div>
            </div>

            {/* Detailed Side-by-Side Comparison Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Score Gain Comparison */}
              <div className="p-4 sm:p-5 rounded-xl border border-slate-200/80 bg-white space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-emerald-700" />
                      <span>Ortalama Puan Gelişimi</span>
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Eğitim öncesi ve sonrası başarı puanı karşılaştırması
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#00473e] tabular-nums">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    <span>+13,02 Puan</span>
                  </span>
                </div>

                <div className="space-y-3.5 text-xs">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between tabular-nums">
                      <span className="font-semibold text-slate-700">Ön test ortalama puanı</span>
                      <strong className="text-slate-900">79,11%</strong>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-slate-500 rounded-full"
                        style={{ width: '79.11%' }}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between tabular-nums">
                      <span className="font-semibold text-slate-900">Son test ortalama puanı</span>
                      <strong className="text-[#00473e]">92,13%</strong>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#00473e] rounded-full"
                        style={{ width: '92.13%' }}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600 tabular-nums">
                  <span>Ölçülen net bilgi/başarı artışı</span>
                  <strong className="text-[#00473e]">13,02 Puan</strong>
                </div>
              </div>

              {/* Participation & Completion Comparison */}
              <div className="p-4 sm:p-5 rounded-xl border border-slate-200/80 bg-white space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-700" />
                      <span>Katılım & Tamamlama Oranı Karşılaştırması</span>
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Ön test ve son test katılım sayıları ile tamamlama yüzdeleri
                    </p>
                  </div>
                  <span className="text-xs font-bold text-teal-800 tabular-nums">
                    21 Eğitim Modülü
                  </span>
                </div>

                <div className="space-y-3.5 text-xs">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between tabular-nums">
                      <span className="font-semibold text-slate-700">
                        Ön test tamamlama oranı (1.709 kişi)
                      </span>
                      <strong className="text-slate-900">%74</strong>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-teal-600 rounded-full" style={{ width: '74%' }} />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between tabular-nums">
                      <span className="font-semibold text-slate-900">
                        Son test tamamlama oranı (1.650 kişi)
                      </span>
                      <strong className="text-[#00473e]">%75</strong>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[#00473e] rounded-full" style={{ width: '75%' }} />
                    </div>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600 tabular-nums">
                  <span>Ön test → Son test katılım devamlılığı</span>
                  <strong className="text-teal-800">
                    %96,5 ({(1650).toLocaleString('tr-TR')} / {(1709).toLocaleString('tr-TR')} kişi)
                  </strong>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
