import React, { useState, useMemo } from 'react';
import {
  Building2,
  MonitorPlay,
  GraduationCap,
  Handshake,
  Clapperboard,
  Clock,
  ThumbsUp,
  Search,
  Layers,
  Video,
  FileText,
  Headphones,
  Sparkles,
  CheckCircle2,
  BarChart3,
  Award,
  Globe,
  BookOpen,
  Cpu,
} from 'lucide-react';
import { AkademiLmsKullaniciPanel } from './AkademiLmsKullaniciPanel';
import { AkademiLmsEgitimAtamaPanel } from './AkademiLmsEgitimAtamaPanel';
import { AkademiLmsTamamlamaPanel } from './AkademiLmsTamamlamaPanel';
import { AkademiLmsOnTestSonTestPanel } from './AkademiLmsOnTestSonTestPanel';
import { AkademiLmsSinavBasariPanel } from './AkademiLmsSinavBasariPanel';
import { AkademiLmsAnketPanel } from './AkademiLmsAnketPanel';
import { AkademiLmsBelgelendirmePanel } from './AkademiLmsBelgelendirmePanel';
import { AkademiLmsKurumsalEgitimPanel } from './AkademiLmsKurumsalEgitimPanel';
import { AkademiLmsIcerikKullanimiPanel } from './AkademiLmsIcerikKullanimiPanel';
import { AkademiLmsSistemPerformansiPanel } from './AkademiLmsSistemPerformansiPanel';
import { AkademiLmsGelistirilenEgitimPanel } from './AkademiLmsGelistirilenEgitimPanel';
import {
  AkademiEtBaslikDetayPanel,
  EGITIM_TEKNOLOJILERI_ALT_BASLIKLAR,
} from './AkademiEtBaslikDetayPanel';

interface TrainingTypeStat {
  id: string;
  tur: string;
  kanal: 'Online' | 'Yüz Yüze / Hibrit' | 'Hibrit';
  egitimSayisi: number;
  onlineSayisi: number;
  toplamSureSaat: number;
  ortSureLabel: string;
  memnuniyetOrani: number;
  puan: number;
  katilimci: number;
}

interface ContentProductionItem {
  id: string;
  tur: string;
  format: string;
  uretimSayisi: number;
  yillikHedef: number;
  toplamSureVeyaHacim: string;
  platform: string;
  color: string;
  bgLight: string;
  textColor: string;
  iconKey: 'scorm' | 'video' | 'animasyon' | 'infografik' | 'ekitap' | 'podcast' | 'simulasyon';
}

interface InstitutionSectorStat {
  sektor: string;
  kurumSayisi: number;
  egitimSayisi: number;
  katilimci: number;
  ornekKurumlar: string;
  color: string;
}

interface StakeholderGroupStat {
  grup: string;
  paydasSayisi: number;
  aktifProje: number;
  ornekPaydaslar: string;
  badgeColor: string;
}

const TRAINING_TYPE_STATS: TrainingTypeStat[] = [
  {
    id: 'TUR-01',
    tur: 'Kurumsal Eğitimler',
    kanal: 'Hibrit',
    egitimSayisi: 412,
    onlineSayisi: 268,
    toplamSureSaat: 4944,
    ortSureLabel: '12 Saat',
    memnuniyetOrani: 96.4,
    puan: 4.8,
    katilimci: 52400,
  },
  {
    id: 'TUR-02',
    tur: 'Bireysel Online Eğitimler',
    kanal: 'Online',
    egitimSayisi: 620,
    onlineSayisi: 620,
    toplamSureSaat: 3720,
    ortSureLabel: '6 Saat',
    memnuniyetOrani: 95.2,
    puan: 4.8,
    katilimci: 84600,
  },
  {
    id: 'TUR-03',
    tur: 'Uzmanlık & Akreditasyon Eğitimleri',
    kanal: 'Hibrit',
    egitimSayisi: 186,
    onlineSayisi: 94,
    toplamSureSaat: 7812,
    ortSureLabel: '42 Saat',
    memnuniyetOrani: 98.1,
    puan: 4.9,
    katilimci: 6420,
  },
  {
    id: 'TUR-04',
    tur: 'Aile Akademisi Eğitimleri',
    kanal: 'Hibrit',
    egitimSayisi: 488,
    onlineSayisi: 312,
    toplamSureSaat: 2928,
    ortSureLabel: '6 Saat',
    memnuniyetOrani: 96.8,
    puan: 4.9,
    katilimci: 71800,
  },
  {
    id: 'TUR-05',
    tur: 'Canlı Webinar & E-Seminerler',
    kanal: 'Online',
    egitimSayisi: 314,
    onlineSayisi: 314,
    toplamSureSaat: 471,
    ortSureLabel: '1.5 Saat',
    memnuniyetOrani: 94.6,
    puan: 4.7,
    katilimci: 38900,
  },
  {
    id: 'TUR-06',
    tur: 'TBM Formatör & Rehberlik Eğitimleri',
    kanal: 'Yüz Yüze / Hibrit',
    egitimSayisi: 120,
    onlineSayisi: 52,
    toplamSureSaat: 3840,
    ortSureLabel: '32 Saat',
    memnuniyetOrani: 97.9,
    puan: 4.9,
    katilimci: 8450,
  },
];

const CONTENT_PRODUCTION: ContentProductionItem[] = [
  {
    id: 'CNT-01',
    tur: 'Eğitim Videosu & Stüdyo Çekimi',
    format: '4K MP4 · Altyazılı & İşaret Dilli',
    uretimSayisi: 462,
    yillikHedef: 500,
    toplamSureVeyaHacim: '184 Saat Video',
    platform: 'Akademi LMS & YouTube',
    color: 'bg-emerald-600',
    bgLight: 'bg-emerald-50 border-emerald-200',
    textColor: 'text-emerald-800',
    iconKey: 'video',
  },
  {
    id: 'CNT-02',
    tur: 'İnfografik & Dijital Eğitim Posteri',
    format: 'Vektörel / İnteraktif Web',
    uretimSayisi: 318,
    yillikHedef: 320,
    toplamSureVeyaHacim: '318 Görsel Set',
    platform: 'LMS, Mobil & Sosyal Medya',
    color: 'bg-blue-600',
    bgLight: 'bg-blue-50 border-blue-200',
    textColor: 'text-blue-800',
    iconKey: 'infografik',
  },
  {
    id: 'CNT-03',
    tur: 'Ölçme-Değerlendirme & Vaka Simülasyonu',
    format: 'Sınav Bankası & Senaryo Tabanlı',
    uretimSayisi: 215,
    yillikHedef: 220,
    toplamSureVeyaHacim: '3.400+ Soru',
    platform: 'Yeşilay Akademi LMS',
    color: 'bg-purple-600',
    bgLight: 'bg-purple-50 border-purple-200',
    textColor: 'text-purple-800',
    iconKey: 'simulasyon',
  },
  {
    id: 'CNT-04',
    tur: 'SCORM / Etkileşimli E-Öğrenme Modülü',
    format: 'SCORM 1.2 / xAPI · HTML5',
    uretimSayisi: 148,
    yillikHedef: 160,
    toplamSureVeyaHacim: '148 İnteraktif Paket',
    platform: 'Akademi LMS & Kurum LMS',
    color: 'bg-teal-600',
    bgLight: 'bg-teal-50 border-teal-200',
    textColor: 'text-teal-800',
    iconKey: 'scorm',
  },
  {
    id: 'CNT-05',
    tur: '2D / 3D Animasyon & Hareketli Grafik',
    format: 'Motion Graphics · Mikro-Öğrenme',
    uretimSayisi: 124,
    yillikHedef: 140,
    toplamSureVeyaHacim: '28 Saat Animasyon',
    platform: 'TBM Okul & Aile Akademisi',
    color: 'bg-amber-500',
    bgLight: 'bg-amber-50 border-amber-200',
    textColor: 'text-amber-800',
    iconKey: 'animasyon',
  },
  {
    id: 'CNT-06',
    tur: 'E-Kitap, Rehber & PDF Kılavuz',
    format: 'EPUB / Erişilebilir PDF',
    uretimSayisi: 94,
    yillikHedef: 100,
    toplamSureVeyaHacim: '6.820 Sayfa',
    platform: 'Dijital Kütüphane',
    color: 'bg-indigo-600',
    bgLight: 'bg-indigo-50 border-indigo-200',
    textColor: 'text-indigo-800',
    iconKey: 'ekitap',
  },
  {
    id: 'CNT-07',
    tur: 'Podcast & Sesli Eğitim Serisi',
    format: 'Sesli Modül · Mobil Dinleme',
    uretimSayisi: 76,
    yillikHedef: 80,
    toplamSureVeyaHacim: '42 Saat Ses Kaydı',
    platform: 'Akademi Mobil & Podcast',
    color: 'bg-rose-600',
    bgLight: 'bg-rose-50 border-rose-200',
    textColor: 'text-rose-800',
    iconKey: 'podcast',
  },
];

const INSTITUTION_SECTORS: InstitutionSectorStat[] = [
  {
    sektor: 'Özel Sektör & Sanayi Kuruluşları',
    kurumSayisi: 186,
    egitimSayisi: 418,
    katilimci: 62400,
    ornekKurumlar: 'THY, Arçelik, TUSAŞ, Borsa İstanbul, Turkcell',
    color: 'bg-emerald-600',
  },
  {
    sektor: 'Kamu Kurumları & Bakanlık Teşkilatları',
    kurumSayisi: 112,
    egitimSayisi: 364,
    katilimci: 54800,
    ornekKurumlar: 'MEB, Sağlık Bakanlığı, Aile ve Sosyal Hizmetler, EGM',
    color: 'bg-blue-600',
  },
  {
    sektor: 'Üniversiteler & Eğitim Kurumları',
    kurumSayisi: 78,
    egitimSayisi: 245,
    katilimci: 38200,
    ornekKurumlar: 'İstanbul Üni., ODTÜ, İTÜ, Ege Üni., Uludağ Üni.',
    color: 'bg-purple-600',
  },
  {
    sektor: 'Belediyeler & Sivil Toplum Kuruluşları',
    kurumSayisi: 52,
    egitimSayisi: 148,
    katilimci: 21500,
    ornekKurumlar: 'İl/İlçe Belediyeleri, Kızılay, Spor Federasyonları',
    color: 'bg-teal-600',
  },
];

const STAKEHOLDER_GROUPS: StakeholderGroupStat[] = [
  {
    grup: 'Üniversite & Akademik Paydaşlar',
    paydasSayisi: 34,
    aktifProje: 22,
    ornekPaydaslar: 'YÖK, Sürekli Eğitim Merkezleri (SEM), Tıp & Psikoloji Fakülteleri',
    badgeColor: 'bg-purple-100 text-purple-800',
  },
  {
    grup: 'Yerel Yönetimler & Belediyeler',
    paydasSayisi: 19,
    aktifProje: 14,
    ornekPaydaslar: 'Büyükşehir Belediyeleri, Gençlik & Kültür Müdürlükleri',
    badgeColor: 'bg-teal-100 text-teal-800',
  },
  {
    grup: 'Bakanlıklar & Kamu Paydaşları',
    paydasSayisi: 18,
    aktifProje: 16,
    ornekPaydaslar: 'MEB EBA, Sağlık Bakanlığı, CBİKO Uzaktan Eğitim Kapısı, GSB',
    badgeColor: 'bg-blue-100 text-blue-800',
  },
  {
    grup: 'Uluslararası Kuruluşlar & Teknoloji Paydaşları',
    paydasSayisi: 15,
    aktifProje: 11,
    ornekPaydaslar: 'DSÖ (WHO), UNICEF, Ülke Yeşilayları, EdTech Çözüm Ortakları',
    badgeColor: 'bg-emerald-100 text-emerald-800',
  },
];

const renderContentIcon = (key: ContentProductionItem['iconKey']) => {
  switch (key) {
    case 'video':
      return <Video className="w-4 h-4" />;
    case 'scorm':
      return <Cpu className="w-4 h-4" />;
    case 'animasyon':
      return <Clapperboard className="w-4 h-4" />;
    case 'infografik':
      return <Layers className="w-4 h-4" />;
    case 'ekitap':
      return <BookOpen className="w-4 h-4" />;
    case 'podcast':
      return <Headphones className="w-4 h-4" />;
    default:
      return <FileText className="w-4 h-4" />;
  }
};

interface AkademiEgitimTeknolojileriPanelProps {
  activeSubTopicId?: string;
  onSelectSubTopic?: (id: string) => void;
}

export const AkademiEgitimTeknolojileriPanel: React.FC<AkademiEgitimTeknolojileriPanelProps> = ({
  activeSubTopicId = 'egitim_teknolojileri',
  onSelectSubTopic,
}) => {
  const [localSheetId, setLocalSheetId] = useState<string>('genel_ozet');
  const [sectionFocus, setSectionFocus] = useState<
    | 'tumu'
    | 'lms'
    | 'atama'
    | 'tamamlama'
    | 'on_son_test'
    | 'sinav_basari'
    | 'anket'
    | 'belgelendirme'
    | 'kurumsal_egitim'
    | 'icerik_kullanimi'
    | 'sistem_performansi'
    | 'gelistirilen_egitim'
    | 'egitim_icerik'
  >('tumu');
  const [channelFilter, setChannelFilter] = useState<'Tümü' | 'Online' | 'Hibrit' | 'Yüz Yüze / Hibrit'>('Tümü');
  const [searchQuery, setSearchQuery] = useState('');

  const selectedSheetId =
    activeSubTopicId && activeSubTopicId.startsWith('et_')
      ? activeSubTopicId
      : activeSubTopicId === 'egitim_teknolojileri'
      ? 'genel_ozet'
      : localSheetId;

  const handleSelectSheet = (sheetId: string) => {
    setLocalSheetId(sheetId);
    if (onSelectSubTopic) {
      onSelectSubTopic(sheetId === 'genel_ozet' ? 'egitim_teknolojileri' : sheetId);
    }
  };

  const activeTopicMeta = EGITIM_TEKNOLOJILERI_ALT_BASLIKLAR.find(
    (item) => item.id === selectedSheetId
  );

  const totals = useMemo(() => {
    const totalAkademiEgitim = TRAINING_TYPE_STATS.reduce((a, b) => a + b.egitimSayisi, 0);
    const totalOnlineEgitim = TRAINING_TYPE_STATS.reduce((a, b) => a + b.onlineSayisi, 0);
    const totalSureSaat = TRAINING_TYPE_STATS.reduce((a, b) => a + b.toplamSureSaat, 0);
    const weightedSatisfaction =
      TRAINING_TYPE_STATS.reduce((a, b) => a + b.memnuniyetOrani * b.egitimSayisi, 0) /
      totalAkademiEgitim;
    const totalKurum = INSTITUTION_SECTORS.reduce((a, b) => a + b.kurumSayisi, 0);
    const totalPaydas = STAKEHOLDER_GROUPS.reduce((a, b) => a + b.paydasSayisi, 0);
    const totalIcerik = CONTENT_PRODUCTION.reduce((a, b) => a + b.uretimSayisi, 0);

    return {
      totalAkademiEgitim,
      totalOnlineEgitim,
      totalYuzYuze: totalAkademiEgitim - totalOnlineEgitim,
      onlineRatio: ((totalOnlineEgitim / totalAkademiEgitim) * 100).toFixed(1),
      totalSureSaat,
      avgSatisfaction: weightedSatisfaction.toFixed(1),
      totalKurum,
      totalPaydas,
      totalIcerik,
    };
  }, []);

  const filteredTrainingTypes = useMemo(() => {
    return TRAINING_TYPE_STATS.filter((item) => {
      if (channelFilter !== 'Tümü' && item.kanal !== channelFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        if (!item.tur.toLowerCase().includes(q) && !item.kanal.toLowerCase().includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [channelFilter, searchQuery]);

  const maxContentCount = Math.max(...CONTENT_PRODUCTION.map((c) => c.uretimSayisi));

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#01352c] via-emerald-900 to-teal-900 rounded-3xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-64 h-64 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-400/20 text-emerald-200 border border-emerald-300/30">
                Yeşilay Akademi · Dijital Öğrenme & LMS
              </span>
              <span className="text-xs text-emerald-200/80 font-semibold">
                2026 Yılı Konsolide Performans Göstergeleri
              </span>
            </div>
            <h2 className="text-2xl font-black tracking-tight flex items-center gap-2.5">
              <span>Akademi Eğitim Teknolojileri</span>
              <Sparkles className="w-5 h-5 text-emerald-300" />
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/85 mt-1 max-w-3xl">
              Eğitim verilen kurumlar, çevrim içi ve akademi eğitim hacimleri, eğitim türlerine göre süre/memnuniyet analizleri, aktif paydaş ağı ve dijital içerik üretim istatistikleri.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="px-4 py-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-right">
              <span className="text-[10px] font-bold text-emerald-200 uppercase block">Dijital Eğitim Oranı</span>
              <span className="text-xl font-black text-white">%{totals.onlineRatio} Online</span>
            </div>
            <div className="px-4 py-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-right">
              <span className="text-[10px] font-bold text-amber-200 uppercase block">Genel Memnuniyet</span>
              <span className="text-xl font-black text-white">%{totals.avgSatisfaction}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 11 Alt Başlık Sekme Şeridi (Excel Sayfa Yapısı ile Uyumlu) */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-2 shadow-xs">
        <div className="flex items-center justify-between px-2 pb-1.5 mb-1.5 border-b border-slate-100 text-[11px] text-slate-500">
          <span className="font-bold text-slate-700">
            Eğitim Teknolojileri Alt Başlıkları (11 Modül)
          </span>
          <span className="tabular-nums">
            {activeTopicMeta
              ? `Seçili Bölüm: ${activeTopicMeta.label}`
              : 'Seçili Bölüm: Konsolide Genel Özet'}
          </span>
        </div>
        <div className="flex items-center gap-1 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => handleSelectSheet('genel_ozet')}
            className={`px-3 py-2 text-xs font-bold whitespace-nowrap shrink-0 rounded-lg border transition-colors cursor-pointer ${
              selectedSheetId === 'genel_ozet'
                ? 'bg-[#00473e] text-white border-[#00473e]'
                : 'bg-slate-50 text-slate-600 border-slate-200/70 hover:bg-emerald-50 hover:text-[#00473e]'
            }`}
          >
            Genel Özet
          </button>
          {EGITIM_TEKNOLOJILERI_ALT_BASLIKLAR.map((topic) => {
            const isTabActive = selectedSheetId === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => handleSelectSheet(topic.id)}
                className={`px-3 py-2 text-xs font-bold whitespace-nowrap shrink-0 rounded-lg border-b-2 transition-colors flex items-center gap-1.5 cursor-pointer ${
                  isTabActive
                    ? 'bg-emerald-50/90 text-[#00473e] border-b-[#00473e] border-t border-x border-t-emerald-200 border-x-emerald-200'
                    : 'bg-white text-slate-600 border-b-transparent border border-slate-200/70 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                    topic.hasPreloadedData ? 'bg-emerald-500' : 'bg-slate-300'
                  }`}
                />
                <span>{topic.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {selectedSheetId === 'et_01_kullanici_erisim' ? (
        <AkademiLmsKullaniciPanel />
      ) : selectedSheetId === 'et_02_egitim_atama_erisim' ? (
        <AkademiLmsEgitimAtamaPanel />
      ) : selectedSheetId === 'et_03_tamamlama_ilerleme' ? (
        <AkademiLmsTamamlamaPanel />
      ) : selectedSheetId === 'et_04_on_test_son_test' ? (
        <AkademiLmsOnTestSonTestPanel />
      ) : selectedSheetId === 'et_05_sinav_basari' ? (
        <AkademiLmsSinavBasariPanel />
      ) : selectedSheetId === 'et_06_anket_degerlendirme' ? (
        <AkademiLmsAnketPanel />
      ) : selectedSheetId === 'et_07_belgelendirme' ? (
        <AkademiLmsBelgelendirmePanel />
      ) : selectedSheetId === 'et_08_kurumsal_egitim' ? (
        <AkademiLmsKurumsalEgitimPanel />
      ) : selectedSheetId === 'et_09_icerik_kullanimi' ? (
        <AkademiLmsIcerikKullanimiPanel />
      ) : selectedSheetId === 'et_10_sistem_performansi' ? (
        <AkademiLmsSistemPerformansiPanel />
      ) : selectedSheetId === 'et_11_gelistirilen_egitim_sayisi' ? (
        <AkademiLmsGelistirilenEgitimPanel />
      ) : activeTopicMeta ? (
        <AkademiEtBaslikDetayPanel topic={activeTopicMeta} />
      ) : (
      <>
      {/* 6 Core KPI Cards Matching Every User Metric */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
        {/* 1. Kaç farklı kuruma eğitim verildi */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs hover:border-emerald-300 transition-colors">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-bold text-slate-500">Eğitim Verilen Kurum</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Building2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-[#00473e] mt-2">{totals.totalKurum} Kurum</p>
          <span className="text-[10px] text-emerald-700 font-bold mt-1 block">
            Kamu, özel sektör, üniversite & belediye
          </span>
        </div>

        {/* 2. Online eğitim sayıları */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs hover:border-blue-300 transition-colors">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-bold text-slate-500">Online Eğitim Sayısı</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <MonitorPlay className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-blue-700 mt-2">
            {totals.totalOnlineEgitim.toLocaleString('tr-TR')}
          </p>
          <span className="text-[10px] text-blue-600 font-bold mt-1 block">
            LMS, sanal sınıf & canlı webinar
          </span>
        </div>

        {/* 3. Akademi eğitim sayıları */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs hover:border-teal-300 transition-colors">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-bold text-slate-500">Akademi Eğitim Sayısı</span>
            <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-teal-800 mt-2">
            {totals.totalAkademiEgitim.toLocaleString('tr-TR')}
          </p>
          <span className="text-[10px] text-teal-700 font-bold mt-1 block">
            {totals.totalOnlineEgitim.toLocaleString('tr-TR')} Online · {totals.totalYuzYuze} Yüz Yüze
          </span>
        </div>

        {/* 4. Eğitim Süresi & Memnuniyet */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs hover:border-amber-300 transition-colors">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-bold text-slate-500">Toplam Süre & Memnuniyet</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <ThumbsUp className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-amber-600 mt-2">%{totals.avgSatisfaction}</p>
          <span className="text-[10px] text-slate-600 font-bold mt-1 block">
            {totals.totalSureSaat.toLocaleString('tr-TR')} saat toplam eğitim süresi
          </span>
        </div>

        {/* 5. Paydaş sayısı */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs hover:border-purple-300 transition-colors">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-bold text-slate-500">Aktif Paydaş Sayısı</span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Handshake className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-purple-700 mt-2">{totals.totalPaydas} Paydaş</p>
          <span className="text-[10px] text-purple-600 font-bold mt-1 block">
            Protokollü ulusal & uluslararası ağ
          </span>
        </div>

        {/* 6. İçerik türüne göre üretim sayısı */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs hover:border-indigo-300 transition-colors">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-bold text-slate-500">Dijital İçerik Üretimi</span>
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Clapperboard className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-indigo-700 mt-2">
            {totals.totalIcerik.toLocaleString('tr-TR')} İçerik
          </p>
          <span className="text-[10px] text-indigo-600 font-bold mt-1 block">
            7 farklı dijital içerik formatında
          </span>
        </div>
      </div>

      {/* Section Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex bg-white p-1 rounded-xl border border-slate-200/80 overflow-x-auto max-w-full">
          {(
            [
              { id: 'tumu', label: 'Tüm Göstergeler' },
              { id: 'lms', label: '01 Kullanıcı & Erişim' },
              { id: 'atama', label: '02 Eğitim Atama' },
              { id: 'tamamlama', label: '03 Tamamlama' },
              { id: 'on_son_test', label: '04 Ön/Son Test' },
              { id: 'sinav_basari', label: '05 Sınav & Başarı' },
              { id: 'anket', label: '06 Anket' },
              { id: 'belgelendirme', label: '07 Belge' },
              { id: 'kurumsal_egitim', label: '08 Kurumsal' },
              { id: 'icerik_kullanimi', label: '09 İçerik' },
              { id: 'sistem_performansi', label: '10 Performans' },
              { id: 'egitim_icerik', label: 'Eğitim Türleri & İçerik' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSectionFocus(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                sectionFocus === tab.id
                  ? 'bg-[#00473e] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <span className="text-xs text-slate-500 font-medium tabular-nums">
          LMS Erişilebilirlik · Kesintiler · Hata Logları & Yanıt Süresi
        </span>
      </div>

      {/* 01 LMS Kullanıcı, Giriş, Kurum, Rol & Kanal Dağılımları */}
      {(sectionFocus === 'tumu' || sectionFocus === 'lms') && <AkademiLmsKullaniciPanel />}

      {/* 02 LMS Eğitim Atama & Erişim Göstergeleri */}
      {(sectionFocus === 'tumu' || sectionFocus === 'atama') && <AkademiLmsEgitimAtamaPanel />}

      {/* 03 LMS Tamamlama & İlerleme Göstergeleri */}
      {(sectionFocus === 'tumu' || sectionFocus === 'tamamlama') && <AkademiLmsTamamlamaPanel />}

      {/* 04 Ön Test Son Test Göstergeleri */}
      {(sectionFocus === 'tumu' || sectionFocus === 'on_son_test') && <AkademiLmsOnTestSonTestPanel />}

      {/* 05 Sınav ve Başarı Göstergeleri */}
      {(sectionFocus === 'tumu' || sectionFocus === 'sinav_basari') && <AkademiLmsSinavBasariPanel />}

      {/* 06 Anket ve Değerlendirme Göstergeleri */}
      {(sectionFocus === 'tumu' || sectionFocus === 'anket') && <AkademiLmsAnketPanel />}

      {/* 07 Belgelendirme Göstergeleri */}
      {(sectionFocus === 'tumu' || sectionFocus === 'belgelendirme') && <AkademiLmsBelgelendirmePanel />}

      {/* 08 Kurumsal Eğitim Göstergeleri */}
      {(sectionFocus === 'tumu' || sectionFocus === 'kurumsal_egitim') && <AkademiLmsKurumsalEgitimPanel />}

      {/* 09 İçerik Kullanımı Göstergeleri */}
      {(sectionFocus === 'tumu' || sectionFocus === 'icerik_kullanimi') && <AkademiLmsIcerikKullanimiPanel />}

      {/* 10 Sistem Performansı Göstergeleri */}
      {(sectionFocus === 'tumu' || sectionFocus === 'sistem_performansi') && <AkademiLmsSistemPerformansiPanel />}

      {/* SECTION 1: Eğitim Türleri (Sayı + Süre + Memnuniyet Oranı) */}
      {(sectionFocus === 'tumu' || sectionFocus === 'egitim_icerik') && (
      <>
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-emerald-700" />
              <span>Eğitim Türleri Analizi (Sayı + Süre + Memnuniyet Oranı)</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Akademi ve çevrim içi eğitim türlerine göre oturum sayıları, toplam/ortalama süreler ve katılımcı memnuniyet oranları
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['Tümü', 'Online', 'Hibrit', 'Yüz Yüze / Hibrit'] as const).map((ch) => (
              <button
                key={ch}
                onClick={() => setChannelFilter(ch)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-colors cursor-pointer ${
                  channelFilter === ch
                    ? 'bg-[#00473e] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {ch}
              </button>
            ))}

            <div className="relative w-full sm:w-52">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Eğitim türü ara..."
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto mt-4 rounded-xl border border-slate-200/80">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 font-bold text-slate-600 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Eğitim Türü</th>
                <th className="py-3 px-4">Uygulama Kanalı</th>
                <th className="py-3 px-4 text-right">Akademi Eğitim Sayısı</th>
                <th className="py-3 px-4 text-right">Online Eğitim</th>
                <th className="py-3 px-4 text-right">Ort. Süre</th>
                <th className="py-3 px-4 text-right">Toplam Süre (Saat)</th>
                <th className="py-3 px-4 text-right">Katılımcı</th>
                <th className="py-3 px-4">Memnuniyet Oranı</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTrainingTypes.map((row) => (
                <tr key={row.id} className="hover:bg-emerald-50/30 transition-colors">
                  <td className="py-3.5 px-4 font-extrabold text-slate-900">{row.tur}</td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        row.kanal === 'Online'
                          ? 'bg-blue-100 text-blue-800'
                          : row.kanal === 'Hibrit'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-purple-100 text-purple-800'
                      }`}
                    >
                      {row.kanal}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right font-black text-[#00473e] whitespace-nowrap">
                    {row.egitimSayisi.toLocaleString('tr-TR')} Eğitim
                  </td>
                  <td className="py-3.5 px-4 text-right font-bold text-blue-700 whitespace-nowrap">
                    {row.onlineSayisi.toLocaleString('tr-TR')} Online
                  </td>
                  <td className="py-3.5 px-4 text-right text-slate-600 font-semibold whitespace-nowrap">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {row.ortSureLabel}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right font-extrabold text-slate-800 whitespace-nowrap">
                    {row.toplamSureSaat.toLocaleString('tr-TR')} Saat
                  </td>
                  <td className="py-3.5 px-4 text-right font-semibold text-slate-600 whitespace-nowrap">
                    {row.katilimci.toLocaleString('tr-TR')}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-20 bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-emerald-600 to-lime-500 h-full rounded-full"
                          style={{ width: `${row.memnuniyetOrani}%` }}
                        />
                      </div>
                      <span className="font-black text-emerald-800">%{row.memnuniyetOrani}</span>
                      <span className="text-[10px] font-bold text-amber-600">({row.puan}/5)</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-emerald-50/70 border-t-2 border-emerald-200 font-black text-slate-900">
              <tr>
                <td colSpan={2} className="py-3 px-4 text-emerald-950">
                  TOPLAM ({filteredTrainingTypes.length} Eğitim Türü)
                </td>
                <td className="py-3 px-4 text-right text-[#00473e]">
                  {filteredTrainingTypes.reduce((a, b) => a + b.egitimSayisi, 0).toLocaleString('tr-TR')} Eğitim
                </td>
                <td className="py-3 px-4 text-right text-blue-800">
                  {filteredTrainingTypes.reduce((a, b) => a + b.onlineSayisi, 0).toLocaleString('tr-TR')} Online
                </td>
                <td className="py-3 px-4 text-right text-slate-600">—</td>
                <td className="py-3 px-4 text-right text-slate-900">
                  {filteredTrainingTypes.reduce((a, b) => a + b.toplamSureSaat, 0).toLocaleString('tr-TR')} Saat
                </td>
                <td className="py-3 px-4 text-right text-slate-800">
                  {filteredTrainingTypes.reduce((a, b) => a + b.katilimci, 0).toLocaleString('tr-TR')}
                </td>
                <td className="py-3 px-4 text-emerald-800">Ort. %{totals.avgSatisfaction}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* SECTION 2: İçerik Türüne Göre Üretim Sayısı */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Clapperboard className="w-4 h-4 text-indigo-600" />
              <span>İçerik Türüne Göre Dijital Üretim Sayısı ({totals.totalIcerik.toLocaleString('tr-TR')} İçerik)</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Eğitim Teknolojileri stüdyo ve tasarım ekibi tarafından üretilen etkileşimli modül, video, animasyon ve kılavuz sayıları
            </p>
          </div>
          <span className="px-3 py-1 rounded-xl bg-indigo-50 text-indigo-800 border border-indigo-200 text-xs font-extrabold">
            Yıllık Hedef Gerçekleşme: %94.5
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mt-4">
          {CONTENT_PRODUCTION.map((item) => {
            const targetPct = Math.min(100, Math.round((item.uretimSayisi / item.yillikHedef) * 100));
            const sharePct = ((item.uretimSayisi / totals.totalIcerik) * 100).toFixed(1);
            const relWidth = Math.round((item.uretimSayisi / maxContentCount) * 100);

            return (
              <div
                key={item.id}
                className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/40 hover:bg-white hover:shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2.5">
                    <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${item.bgLight} ${item.textColor}`}>
                      {renderContentIcon(item.iconKey)}
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-white border border-slate-200 text-slate-600">
                      Pay: %{sharePct}
                    </span>
                  </div>
                  <h4 className="text-xs font-extrabold text-slate-900 leading-snug">{item.tur}</h4>
                  <p className="text-[10.5px] text-slate-500 mt-0.5">{item.format}</p>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-200/70 space-y-2">
                  <div className="flex items-end justify-between">
                    <div>
                      <span className="text-xl font-black text-slate-900">{item.uretimSayisi}</span>
                      <span className="text-[10px] font-bold text-slate-500 ml-1">Adet</span>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-700">
                      Hedef: {item.yillikHedef} (%{targetPct})
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-200/70 rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} rounded-full`} style={{ width: `${relWidth}%` }} />
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-500">
                    <span className="font-semibold">{item.toplamSureVeyaHacim}</span>
                    <span className="truncate max-w-[130px]">{item.platform}</span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Summary Total Card filling 8th slot in 4-col grid */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-[#00473e] to-emerald-800 text-white flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-200">
                  Toplam Üretim Özeti
                </span>
                <Award className="w-4 h-4 text-amber-300" />
              </div>
              <p className="text-3xl font-black tracking-tight mt-1">
                {totals.totalIcerik.toLocaleString('tr-TR')}
              </p>
              <p className="text-xs text-emerald-100 mt-0.5 font-semibold">
                Yayında Olan Dijital Öğrenme İçeriği
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/15 space-y-1.5 text-[11px] text-emerald-100">
              <div className="flex items-center justify-between">
                <span>Erişilebilirlik (Altyazı / İşaret Dili)</span>
                <strong className="text-white">%100</strong>
              </div>
              <div className="flex items-center justify-between">
                <span>LMS Aktif Kullanım Oranı</span>
                <strong className="text-white">%96.2</strong>
              </div>
              <div className="flex items-center justify-between">
                <span>Çoklu Dil (TR / EN / AR)</span>
                <strong className="text-white">3 Dil</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: Eğitim Verilen Kurumlar (428 Kurum) & Paydaş Sayısı (86 Paydaş) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Eğitim Verilen Kurumlar Breakdown */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-emerald-700" />
                <span>Eğitim Verilen Kurum Dağılımı ({totals.totalKurum} Farklı Kurum)</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Kurumsal, çevrim içi ve hibrit eğitim programı uygulanan farklı kurumların sektör dağılımı
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-black">
              81 İl Erişimi
            </span>
          </div>

          <div className="space-y-3.5">
            {INSTITUTION_SECTORS.map((sec) => {
              const pct = Math.round((sec.kurumSayisi / totals.totalKurum) * 100);
              return (
                <div
                  key={sec.sektor}
                  className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-extrabold text-slate-900">{sec.sektor}</span>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 font-black text-[#00473e]">
                        {sec.kurumSayisi} Kurum (%{pct})
                      </span>
                      <span className="text-[11px] font-bold text-slate-500">
                        {sec.egitimSayisi} Eğitim · {sec.katilimci.toLocaleString('tr-TR')} Kişi
                      </span>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-slate-200/70 rounded-full overflow-hidden">
                    <div className={`h-full ${sec.color} rounded-full`} style={{ width: `${pct}%` }} />
                  </div>
                  <p className="text-[10.5px] text-slate-500">
                    <strong className="text-slate-600">Örnek Kurumlar:</strong> {sec.ornekKurumlar}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Paydaş Sayısı & İş Birliği Ağı */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <Handshake className="w-4 h-4 text-purple-600" />
                  <span>Akademi Paydaş Ağı ({totals.totalPaydas} Paydaş)</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  İçerik geliştirme, akreditasyon ve dijital dağıtım paydaşları
                </p>
              </div>
              <Globe className="w-4 h-4 text-purple-500" />
            </div>

            <div className="space-y-3">
              {STAKEHOLDER_GROUPS.map((grp) => (
                <div
                  key={grp.grup}
                  className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100 hover:border-purple-200 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-extrabold text-slate-900">{grp.grup}</h4>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${grp.badgeColor}`}>
                      {grp.paydasSayisi} Paydaş
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{grp.ornekPaydaslar}</p>
                  <div className="mt-2 flex items-center gap-1.5 text-[10px] font-bold text-emerald-700">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{grp.aktifProje} aktif ortak eğitim & içerik protokolü</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs bg-purple-50/60 px-3.5 py-2.5 rounded-xl border border-purple-100">
            <span className="font-bold text-purple-900">Toplam Aktif Ortak Proje</span>
            <span className="font-black text-purple-800">
              {STAKEHOLDER_GROUPS.reduce((a, b) => a + b.aktifProje, 0)} Protokol / Proje
            </span>
          </div>
        </div>
      </div>
      </>
      )}
      </>
      )}
    </div>
  );
};
