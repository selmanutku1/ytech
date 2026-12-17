import React, { useState } from 'react';
import {
  Activity,
  Award,
  BarChart3,
  BookOpen,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  GraduationCap,
  Layers,
  MessageSquare,
  Plus,
  Trash2,
  Users,
  X,
} from 'lucide-react';

export interface EtSubHeadingMeta {
  id: string;
  code: string;
  label: string;
  shortLabel: string;
  description: string;
  expectedColumns: string[];
  hasPreloadedData?: boolean;
}

export const EGITIM_TEKNOLOJILERI_ALT_BASLIKLAR: EtSubHeadingMeta[] = [
  {
    id: 'et_01_kullanici_erisim',
    code: '01',
    label: '01 Kullanıcı ve Erişim - LMS',
    shortLabel: 'Kullanıcı ve Erişim - LMS',
    description:
      'Kayıtlı ve aktif kullanıcı sayıları, giriş sıklığı, son 30 gün erişimleri, kurum bazlı (22), il bazlı (81), kullanıcı türü ve giriş yöntemi dağılımları',
    expectedColumns: ['Gösterge', 'Birim', 'Sayı'],
    hasPreloadedData: true,
  },
  {
    id: 'et_02_egitim_atama_erisim',
    code: '02',
    label: '02 Eğitim Atama ve Erişim - LMS',
    shortLabel: 'Eğitim Atama ve Erişim - LMS',
    description:
      'Toplam (2.416) ve aktif (110) eğitim sayıları, 735.189 toplam atama, format dağılımı ve 12 kurum bazlı atama göstergeleri',
    expectedColumns: ['Gösterge', 'Birim', 'Sayı'],
    hasPreloadedData: true,
  },
  {
    id: 'et_03_tamamlama_ilerleme',
    code: '03',
    label: '03 Tamamlama ve İlerleme - LMS',
    shortLabel: 'Tamamlama ve İlerleme - LMS',
    description:
      '45.315 eğitim tamamlayan tekil kullanıcı, 547.567 toplam tamamlama (%74), 187.678 devam eden ve 2.336 süresi dolan eğitim göstergeleri',
    expectedColumns: ['Gösterge', 'Birim', 'Sayı'],
    hasPreloadedData: true,
  },
  {
    id: 'et_04_on_test_son_test',
    code: '04',
    label: '04 Ön Test Son Test',
    shortLabel: 'Ön Test Son Test',
    description:
      '21 eğitimde 1.709 ön test ve 1.650 son test katılımı, %74 / %75 tamamlama ve 79,11% → 92,13% (+13,02 puan) kazanım metrikleri',
    expectedColumns: ['Gösterge', 'Birim', 'Sayı'],
    hasPreloadedData: true,
  },
  {
    id: 'et_05_sinav_basari',
    code: '05',
    label: '05 Sınav ve Başarı',
    shortLabel: 'Sınav ve Başarı',
    description:
      '20 sınav uygulanan eğitim, 1.290 sınava giren kullanıcı, 1.690 katılım, 86,39% ortalama puan ve %90 tamamlama oranı metrikleri',
    expectedColumns: ['Gösterge', 'Birim', 'Sayı'],
    hasPreloadedData: true,
  },
  {
    id: 'et_06_anket_degerlendirme',
    code: '06',
    label: '06 Anket ve Değerlendirme',
    shortLabel: 'Anket ve Değerlendirme',
    description:
      '21 yayınlanan anket, 1.659 anket tamamlayan (%83 katılım), 90,74% genel memnuniyet ve 91,07% içerik memnuniyet puanları',
    expectedColumns: ['Gösterge', 'Birim', 'Sayı'],
    hasPreloadedData: true,
  },
  {
    id: 'et_07_belgelendirme',
    code: '07',
    label: '07 Belgelendirme',
    shortLabel: 'Belgelendirme',
    description:
      '4 belge tanımlanan eğitim, 9.620 hak eden kullanıcı/dijital belge ve Diyanet (4.211), Münazara (2.407) kurum belge kırılımları',
    expectedColumns: ['Gösterge', 'Birim', 'Sayı'],
    hasPreloadedData: true,
  },
  {
    id: 'et_08_kurumsal_egitim',
    code: '08',
    label: '08 Kurumsal Eğitim',
    shortLabel: 'Kurumsal Eğitim',
    description:
      '1 satın alan, 3 demo, 8 ücretsiz kurum; 15 kayıtlı kullanıcı, 12 kurum atama kalemi ve CBİKO uzaktan eğitim istatistikleri',
    expectedColumns: ['Gösterge', 'Birim', 'Sayı'],
    hasPreloadedData: true,
  },
  {
    id: 'et_09_icerik_kullanimi',
    code: '09',
    label: '09 İçerik Kullanımı',
    shortLabel: 'İçerik Kullanımı',
    description:
      '459 video eğitim, 193 SCORM eğitim ve en çok erişilen ilk 3 eğitim (Bağımlılıkları Anlamak, Gönüllü Oryantasyon, Yeşilay Bağımlılık)',
    expectedColumns: ['Gösterge', 'Birim', 'Sayı'],
    hasPreloadedData: true,
  },
  {
    id: 'et_10_sistem_performansi',
    code: '10',
    label: '10 Sistem Performansı',
    shortLabel: 'Sistem Performansı',
    description:
      'LMS erişilebilirlik oranı, planlı/plansız kesinti süreleri, başarısız girişler, SCORM ve SSO hata logları ile yanıt süresi göstergeleri',
    expectedColumns: ['Gösterge', 'Birim', 'Sayı'],
    hasPreloadedData: true,
  },
  {
    id: 'et_11_gelistirilen_egitim_sayisi',
    code: '11',
    label: '11 Geliştirilen Eğitim Sayısı',
    shortLabel: 'Geliştirilen Eğitim Sayısı',
    description:
      '11 yeni geliştirilen, 1 güncellenen eğitim; 5 video (200 dk), 6 SCORM paketi, 5 etkileşimli içerik ve 9 tamamlanan proje',
    expectedColumns: ['Gösterge', 'Birim', 'Sayı', 'Açıklama'],
    hasPreloadedData: true,
  },
];

interface CustomIndicatorRow {
  id: string;
  gosterge: string;
  birim: string;
  sayi: string;
}

const getTopicIcon = (id: string) => {
  switch (id) {
    case 'et_01_kullanici_erisim':
      return Users;
    case 'et_02_egitim_atama_erisim':
      return BookOpen;
    case 'et_03_tamamlama_ilerleme':
      return CheckCircle2;
    case 'et_04_on_test_son_test':
      return BarChart3;
    case 'et_05_sinav_basari':
      return GraduationCap;
    case 'et_06_anket_degerlendirme':
      return MessageSquare;
    case 'et_07_belgelendirme':
      return Award;
    case 'et_08_kurumsal_egitim':
      return Building2;
    case 'et_09_icerik_kullanimi':
      return Layers;
    case 'et_10_sistem_performansi':
      return Activity;
    default:
      return ClipboardCheck;
  }
};

interface AkademiEtBaslikDetayPanelProps {
  topic: EtSubHeadingMeta;
}

export const AkademiEtBaslikDetayPanel: React.FC<AkademiEtBaslikDetayPanelProps> = ({
  topic,
}) => {
  const [rowsByTopic, setRowsByTopic] = useState<Record<string, CustomIndicatorRow[]>>({});
  const [showAddModal, setShowAddModal] = useState(false);
  const [gostergeInput, setGostergeInput] = useState('');
  const [birimInput, setBirimInput] = useState('Adet');
  const [sayiInput, setSayiInput] = useState('');

  const rows = rowsByTopic[topic.id] || [];
  const Icon = getTopicIcon(topic.id);

  const handleAddRow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gostergeInput.trim() || !sayiInput.trim()) return;
    const next: CustomIndicatorRow = {
      id: `${topic.id}-${Date.now()}`,
      gosterge: gostergeInput.trim(),
      birim: birimInput.trim() || 'Adet',
      sayi: sayiInput.trim(),
    };
    setRowsByTopic((prev) => ({
      ...prev,
      [topic.id]: [...(prev[topic.id] || []), next],
    }));
    setGostergeInput('');
    setBirimInput('Adet');
    setSayiInput('');
    setShowAddModal(false);
  };

  const handleRemoveRow = (rowId: string) => {
    setRowsByTopic((prev) => ({
      ...prev,
      [topic.id]: (prev[topic.id] || []).filter((r) => r.id !== rowId),
    }));
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/80 text-[#00473e] flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-bold text-emerald-700">Eğitim Teknolojileri</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono font-semibold text-slate-600">Bölüm {topic.code}</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mt-0.5">{topic.label}</h3>
            <p className="text-xs text-slate-500 mt-0.5 max-w-3xl">{topic.description}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="btn btn-outline-yesilay btn-sm px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Gösterge Satırı Ekle</span>
        </button>
      </div>

      {rows.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-8 text-center">
          <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 text-emerald-700 flex items-center justify-center mx-auto mb-3">
            <FileSpreadsheet className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-slate-900">
            {topic.label} — Veri Listesi Bekleniyor
          </h4>
          <p className="text-xs text-slate-600 mt-1 max-w-xl mx-auto leading-relaxed">
            Bu başlığa ait resmi gösterge ve sayı listesi paylaşıldığında veriler, dağılım grafikleri ve dışa aktarım tablosu bu alanda yapılandırılacaktır. İsterseniz yukarıdaki düğmeden manuel gösterge satırı ekleyebilirsiniz.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] text-slate-500">
            <span>Beklenen Sütunlar:</span>
            {topic.expectedColumns.map((col, idx) => (
              <React.Fragment key={col}>
                {idx > 0 && <span aria-hidden="true">·</span>}
                <strong className="text-slate-700">{col}</strong>
              </React.Fragment>
            ))}
          </div>
        </div>
      ) : (
        <div className="table-responsive rounded-xl border border-slate-200/80">
          <table className="table table-hover table-yesilay align-middle text-xs mb-0">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4 w-12">#</th>
                <th className="py-3 px-4">Gösterge</th>
                <th className="py-3 px-4">Birim</th>
                <th className="py-3 px-4 text-right">Sayı / Değer</th>
                <th className="py-3 px-4 text-right w-16">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r, i) => (
                <tr key={r.id}>
                  <td className="py-2.5 px-4 font-mono text-slate-400 tabular-nums">{i + 1}</td>
                  <td className="py-2.5 px-4 font-semibold text-slate-900">{r.gosterge}</td>
                  <td className="py-2.5 px-4 text-slate-600">{r.birim}</td>
                  <td className="py-2.5 px-4 text-right font-extrabold text-[#00473e] tabular-nums">
                    {r.sayi}
                  </td>
                  <td className="py-2.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleRemoveRow(r.id)}
                      title="Satırı kaldır"
                      className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h4 className="text-sm font-bold text-slate-900">Gösterge Satırı Ekle</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">{topic.label}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddRow} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="form-label font-bold text-slate-700 mb-1">Gösterge Adı*</label>
                <input
                  type="text"
                  required
                  value={gostergeInput}
                  onChange={(e) => setGostergeInput(e.target.value)}
                  placeholder="Örn: Atanan Toplam Eğitim Sayısı"
                  className="form-control form-control-sm form-control-yesilay"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="form-label font-bold text-slate-700 mb-1">Birim*</label>
                  <input
                    type="text"
                    required
                    value={birimInput}
                    onChange={(e) => setBirimInput(e.target.value)}
                    placeholder="Adet / Kişi / %"
                    className="form-control form-control-sm form-control-yesilay"
                  />
                </div>
                <div>
                  <label className="form-label font-bold text-slate-700 mb-1">Sayı / Değer*</label>
                  <input
                    type="text"
                    required
                    value={sayiInput}
                    onChange={(e) => setSayiInput(e.target.value)}
                    placeholder="Örn: 14.250"
                    className="form-control form-control-sm form-control-yesilay tabular-nums"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="btn btn-outline-yesilay btn-sm px-3.5 py-1.5 text-xs font-bold"
                >
                  Vazgeç
                </button>
                <button
                  type="submit"
                  className="btn btn-yesilay btn-sm px-4 py-1.5 text-xs font-bold"
                >
                  Ekle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
