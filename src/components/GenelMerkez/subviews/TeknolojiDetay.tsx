import React, { useState, useMemo, useEffect } from 'react';
import {
  Server,
  Smartphone,
  ShieldCheck,
  Users,
  Activity,
  Sparkles,
  Download,
  Globe,
  Star,
  ArrowUpRight,
  ArrowLeft,
  Search,
  TrendingUp,
  CheckCircle2,
  MapPin,
  HeartHandshake,
  Tent,
  BarChart3,
  CigaretteOff,
  Compass,
  FolderKanban,
  Headphones,
} from 'lucide-react';
import { YesilDedektorRegionChart } from './YesilDedektorRegionChart';

interface PlatformDownload {
  platform: 'App Store' | 'Google Play' | 'AppGallery' | 'Web Portal' | 'yesildedektor.org';
  count: number;
  label?: string;
}

interface DigitalProduct {
  id: string;
  name: string;
  category: 'Mobil Uygulamalar' | 'Dijital Platformlar' | 'Kurumsal Entegrasyon' | 'Veri & Güvenlik';
  year: number;
  surum: string;
  durum: 'Canlıda' | 'Aktif & Güncel';
  aciklama: string;
  toplamIndirme: number;
  aylikAktif: number;
  gunlukAktif: number;
  aylikBuyume: string;
  puan: number;
  degerlendirmeSayisi: number;
  uptime: string;
  crashFree: string;
  ozelMetrikLabel: string;
  ozelMetrikDeger: string;
  platformlar: PlatformDownload[];
  ozellikler: string[];
  aylikTrend: { ay: string; indirme: number }[];
  bannerStyle: 'dedektor' | 'gonullu' | 'birakabilirsin' | 'kys' | 'bys' | 'yanimda';
}

const PRODUCTS: DigitalProduct[] = [
  {
    id: 'PRD-01',
    name: 'Yeşil Dedektör',
    category: 'Mobil Uygulamalar',
    year: 2025,
    surum: 'v4.2.0',
    durum: 'Canlıda',
    aciklama:
      'Kapalı alanlarda tütün ürünü kullanım ihlallerinin konum doğrulamalı olarak hızlıca bildirilmesini sağlayan, Sağlık Bakanlığı sistemleriyle entegre mobil uygulama.',
    toplamIndirme: 2450000,
    aylikAktif: 412000,
    gunlukAktif: 68400,
    aylikBuyume: '+14.2%',
    puan: 4.7,
    degerlendirmeSayisi: 48200,
    uptime: '%99.96',
    crashFree: '%99.8',
    ozelMetrikLabel: 'İşlenen İhlal Bildirimi',
    ozelMetrikDeger: '1.860.000+',
    platformlar: [
      { platform: 'yesildedektor.org', count: 145000 },
      { platform: 'App Store', count: 895000 },
      { platform: 'Google Play', count: 1280000 },
      { platform: 'AppGallery', count: 130000 },
    ],
    ozellikler: [
      'GPS konum doğrulamalı anlık kapalı alan ihlal bildirimi',
      'T.C. Sağlık Bakanlığı denetim ekipleriyle gerçek zamanlı API entegrasyonu',
      'Anonim ihbar güvencesi ve bildirim durum takibi',
      '81 ilde dumansız hava sahası yoğunluk haritası',
    ],
    aylikTrend: [
      { ay: 'Haz', indirme: 36500 },
      { ay: 'Tem', indirme: 41200 },
      { ay: 'Ağu', indirme: 44800 },
      { ay: 'Eyl', indirme: 48900 },
      { ay: 'Eki', indirme: 53400 },
      { ay: 'Kas', indirme: 61200 },
    ],
    bannerStyle: 'dedektor',
  },
  {
    id: 'PRD-02',
    name: 'Yeşilay Gönüllüyüz',
    category: 'Dijital Platformlar',
    year: 2025,
    surum: 'v3.1.4',
    durum: 'Canlıda',
    aciklama:
      "Türkiye'nin dört bir yanındaki Yeşilay gönüllülerini tek dijital çatıda buluşturan; eğitim, şube etkinlikleri, görev takibi ve gönüllülük gelişim süreçlerini yöneten platform.",
    toplamIndirme: 324500,
    aylikAktif: 128400,
    gunlukAktif: 24600,
    aylikBuyume: '+18.6%',
    puan: 4.8,
    degerlendirmeSayisi: 19400,
    uptime: '%99.95',
    crashFree: '%99.7',
    ozelMetrikLabel: 'Tamamlanan Saha Görevi',
    ozelMetrikDeger: '84.200',
    platformlar: [
      { platform: 'App Store', count: 118500 },
      { platform: 'Google Play', count: 162000 },
      { platform: 'Web Portal', count: 44000 },
    ],
    ozellikler: [
      '81 il ve 120 şube etkinlik takvimi ve tek tıkla gönüllü görevi alma',
      'Dijital oryantasyon eğitimi ve gönüllü gelişim karnesi',
      'QR kodlu saha katılım doğrulaması ve faaliyet saat takibi',
      'Genç Yeşilay üniversite kulübü koordinasyon modülü',
    ],
    aylikTrend: [
      { ay: 'Haz', indirme: 8200 },
      { ay: 'Tem', indirme: 9400 },
      { ay: 'Ağu', indirme: 10800 },
      { ay: 'Eyl', indirme: 14200 },
      { ay: 'Eki', indirme: 16900 },
      { ay: 'Kas', indirme: 19500 },
    ],
    bannerStyle: 'gonullu',
  },
  {
    id: 'PRD-03',
    name: 'Bırakabilirsin',
    category: 'Mobil Uygulamalar',
    year: 2025,
    surum: 'v2.9.2',
    durum: 'Canlıda',
    aciklama:
      'Tütün bağımlılığından kurtulmak isteyen bireyler için bilimsel temelli bırakma planı, kriz anı destek egzersizleri, sağlık ve maddi kazanım takibi sunan mobil sağlık uygulaması.',
    toplamIndirme: 685000,
    aylikAktif: 164500,
    gunlukAktif: 49200,
    aylikBuyume: '+21.4%',
    puan: 4.9,
    degerlendirmeSayisi: 34600,
    uptime: '%99.97',
    crashFree: '%99.9',
    ozelMetrikLabel: 'Sigarayı Bırakma Başarısı',
    ozelMetrikDeger: '%42.6',
    platformlar: [
      { platform: 'App Store', count: 265000 },
      { platform: 'Google Play', count: 382000 },
      { platform: 'AppGallery', count: 38000 },
    ],
    ozellikler: [
      'Kişiselleştirilmiş 21 günlük bilimsel bırakma planı ve günlük motivasyon',
      'Kriz anı nefes egzersizleri ve bilişsel dikkat yönlendirme araçları',
      'Anlık sağlık iyileşme göstergeleri ve maddi tasarruf sayacı',
      '115 YEDAM Danışma Hattı tek dokunuşla uzman bağlantısı',
    ],
    aylikTrend: [
      { ay: 'Haz', indirme: 18400 },
      { ay: 'Tem', indirme: 20100 },
      { ay: 'Ağu', indirme: 22900 },
      { ay: 'Eyl', indirme: 25600 },
      { ay: 'Eki', indirme: 29400 },
      { ay: 'Kas', indirme: 34800 },
    ],
    bannerStyle: 'birakabilirsin',
  },
  {
    id: 'PRD-04',
    name: 'Kamp Yönetim Sistemi (KYS)',
    category: 'Kurumsal Entegrasyon',
    year: 2024,
    surum: 'v2.4.1',
    durum: 'Canlıda',
    aciklama:
      'Yeşilay gençlik, spor ve gönüllü kamplarının başvuru kabul, değerlendirme, konaklama yerleşimi, etkinlik takvimi ve yoklama süreçlerini uçtan uca yöneten kurumsal sistem.',
    toplamIndirme: 78500,
    aylikAktif: 19200,
    gunlukAktif: 4850,
    aylikBuyume: '+11.8%',
    puan: 4.8,
    degerlendirmeSayisi: 4120,
    uptime: '%99.98',
    crashFree: '%99.8',
    ozelMetrikLabel: 'Yönetilen Kamp Dönemi',
    ozelMetrikDeger: '48 Dönem',
    platformlar: [
      { platform: 'App Store', count: 24500 },
      { platform: 'Google Play', count: 36000 },
      { platform: 'Web Portal', count: 18000 },
    ],
    ozellikler: [
      'Düzce Yaylagöl ve Osmaniye kampüsleri için uçtan uca dönem ve kontenjan yönetimi',
      'Bungalov, çadır yerleşim planı ve dijital QR yoklama kontrolü',
      'Kamp liderleri için günlük atölye, yemekhane ve sağlık/revir takip paneli',
      'Otomatik katılım belgesi ve geri bildirim anketi üretimi',
    ],
    aylikTrend: [
      { ay: 'Haz', indirme: 3900 },
      { ay: 'Tem', indirme: 5800 },
      { ay: 'Ağu', indirme: 6400 },
      { ay: 'Eyl', indirme: 4100 },
      { ay: 'Eki', indirme: 3600 },
      { ay: 'Kas', indirme: 4450 },
    ],
    bannerStyle: 'kys',
  },
  {
    id: 'PRD-05',
    name: 'Bilgi Yönetim Sistemi (BYS)',
    category: 'Veri & Güvenlik',
    year: 2025,
    surum: 'v5.0.2',
    durum: 'Canlıda',
    aciklama:
      'Yeşilay ekosistemindeki şube, birim ve proje operasyonlarını tek veri mimarisinde toplayan; iş akışı, doküman, performans izleme ve üst yönetim raporlama sistemi.',
    toplamIndirme: 46200,
    aylikAktif: 16800,
    gunlukAktif: 6420,
    aylikBuyume: '+9.4%',
    puan: 4.9,
    degerlendirmeSayisi: 2840,
    uptime: '%99.99',
    crashFree: '%99.95',
    ozelMetrikLabel: 'Entegre Birim & Şube',
    ozelMetrikDeger: '245 Merkez',
    platformlar: [
      { platform: 'App Store', count: 14200 },
      { platform: 'Google Play', count: 19500 },
      { platform: 'Web Portal', count: 12500 },
    ],
    ozellikler: [
      '81 il ve KKTC tesislerinin harita tabanlı canlı performans izlemesi',
      'İnsan Kıymetleri, Protokol, Akademi ve İştirak şirketlerinin tek çatı raporlaması',
      'TLS 1.3, AES-256 ve rol bazlı yetkilendirme (RBAC) güvenlik mimarisi',
      'Üst yönetim karar destek göstergeleri ve anlık denetim kayıtları',
    ],
    aylikTrend: [
      { ay: 'Haz', indirme: 1450 },
      { ay: 'Tem', indirme: 1620 },
      { ay: 'Ağu', indirme: 1780 },
      { ay: 'Eyl', indirme: 1940 },
      { ay: 'Eki', indirme: 2150 },
      { ay: 'Kas', indirme: 2480 },
    ],
    bannerStyle: 'bys',
  },
  {
    id: 'PRD-06',
    name: 'Yeşilay Yanımda',
    category: 'Dijital Platformlar',
    year: 2025,
    surum: 'v2.3.0',
    durum: 'Canlıda',
    aciklama:
      'Bağımlılıkla mücadelede bireylerin ve yakınlarının YEDAM uzmanlarına, bilgilendirici içeriklere ve destek adımlarına gizlilik içinde hızla ulaşmasını sağlayan dijital destek platformu.',
    toplamIndirme: 540000,
    aylikAktif: 132000,
    gunlukAktif: 31800,
    aylikBuyume: '+24.5%',
    puan: 4.9,
    degerlendirmeSayisi: 22900,
    uptime: '%99.98',
    crashFree: '%99.85',
    ozelMetrikLabel: 'Gizli Destek Oturumu',
    ozelMetrikDeger: '295.000+',
    platformlar: [
      { platform: 'App Store', count: 198000 },
      { platform: 'Google Play', count: 284000 },
      { platform: 'Web Portal', count: 58000 },
    ],
    ozellikler: [
      'Tam gizlilik ve KVKK korumalı YEDAM uzman ön değerlendirme ve yönlendirme',
      'Danışan yakınları için rehber kütüphane ve kriz anı destek modülleri',
      'En yakın 114 YEDAM merkezi randevu ve konum erişimi',
      '5 bağımlılık türünde (tütün, alkol, madde, kumar, teknoloji) öz değerlendirme testleri',
    ],
    aylikTrend: [
      { ay: 'Haz', indirme: 15200 },
      { ay: 'Tem', indirme: 17900 },
      { ay: 'Ağu', indirme: 21400 },
      { ay: 'Eyl', indirme: 24800 },
      { ay: 'Eki', indirme: 28900 },
      { ay: 'Kas', indirme: 35600 },
    ],
    bannerStyle: 'yanimda',
  },
];

const ENGINEERS = [
  { id: 'ENG-01', name: 'Emre Çetinkaya', role: 'Yazılım Mimarı & Takım Lideri', stack: 'Go, Node.js, Kubernetes', team: 'Backend & Cloud' },
  { id: 'ENG-02', name: 'Selin Doğan', role: 'Kıdemli Veri Bilimci', stack: 'Python, PyTorch, Scikit-Learn', team: 'Ar-Ge & AI Laboratuvarı' },
  { id: 'ENG-03', name: 'Onur Karahan', role: 'Mobil Uygulama Lideri', stack: 'React Native, Swift, Kotlin', team: 'Mobil Geliştirme' },
  { id: 'ENG-04', name: 'Büşra Aytekin', role: 'UI/UX Tasarım Lideri', stack: 'Figma, Design Systems', team: 'Ürün & Tasarım' },
  { id: 'ENG-05', name: 'Mert Aksoy', role: 'Siber Güvenlik & DevSecOps', stack: 'Vault, Docker, Terraform', team: 'Altyapı & Güvenlik' },
];

const formatCompact = (n: number) => {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2).replace('.', ',')}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace('.0', '').replace('.', ',')}B`;
  return n.toLocaleString('tr-TR');
};

const ProductCardBanner: React.FC<{ style: DigitalProduct['bannerStyle']; title: string }> = ({ style, title }) => {
  if (style === 'dedektor') {
    return (
      <div className="relative h-40 w-full bg-gradient-to-br from-[#066839] via-[#0e8c4c] to-[#044729] overflow-hidden flex items-center justify-center p-4">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_25%_30%,#4ade80_0%,transparent_55%)]" />
        <div className="relative flex items-center gap-3">
          <div className="w-16 h-28 rounded-xl bg-[#04361f] border-2 border-emerald-300/40 shadow-lg flex flex-col items-center justify-center p-2 -rotate-6">
            <MapPin className="w-6 h-6 text-emerald-300 mb-1" />
            <div className="w-8 h-1 bg-emerald-400/60 rounded-full" />
            <div className="w-5 h-1 bg-emerald-400/30 rounded-full mt-1" />
          </div>
          <div className="w-20 h-32 rounded-xl bg-white shadow-xl border-2 border-emerald-200 flex flex-col items-center justify-between p-2.5 z-10">
            <div className="w-8 h-1 bg-slate-200 rounded-full" />
            <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-sm">
              <Compass className="w-5 h-5" />
            </div>
            <div className="w-full py-1 bg-emerald-600 text-white text-[8px] font-black text-center rounded-md">
              İHBAR ET
            </div>
          </div>
          <div className="w-16 h-28 rounded-xl bg-[#04361f] border-2 border-emerald-300/40 shadow-lg flex flex-col items-center justify-center p-2 rotate-6">
            <ShieldCheck className="w-6 h-6 text-emerald-300 mb-1" />
            <div className="w-8 h-1 bg-emerald-400/60 rounded-full" />
            <div className="w-6 h-1 bg-emerald-400/30 rounded-full mt-1" />
          </div>
        </div>
      </div>
    );
  }

  if (style === 'gonullu') {
    return (
      <div className="relative h-40 w-full bg-gradient-to-br from-[#022c22] via-[#064e3b] to-[#011f18] overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 360 150" className="absolute inset-0 w-full h-full opacity-40">
          <path
            d="M35 72 Q85 45 145 55 T255 52 Q305 55 330 78 Q312 105 260 104 T150 108 Q85 112 45 94 Z"
            fill="#10b981"
            fillOpacity="0.25"
            stroke="#34d399"
            strokeWidth="1.5"
          />
          <line x1="75" y1="68" x2="180" y2="75" stroke="#34d399" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="285" y1="72" x2="180" y2="75" stroke="#34d399" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="140" y1="95" x2="180" y2="75" stroke="#34d399" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="75" cy="68" r="3" fill="#6ee7b7" />
          <circle cx="285" cy="72" r="3" fill="#6ee7b7" />
          <circle cx="140" cy="95" r="3" fill="#6ee7b7" />
          <circle cx="235" cy="62" r="3" fill="#6ee7b7" />
        </svg>
        <div className="relative z-10 w-24 h-24 rounded-2xl bg-[#043b2c]/95 border border-emerald-400/50 shadow-[0_0_25px_rgba(16,185,129,0.45)] flex flex-col items-center justify-center text-white px-2 text-center">
          <HeartHandshake className="w-6 h-6 text-emerald-300 mb-1" />
          <span className="text-[11px] font-black leading-tight tracking-tight">Gönül<br />lüyüz</span>
        </div>
      </div>
    );
  }

  if (style === 'birakabilirsin') {
    return (
      <div className="relative h-40 w-full bg-gradient-to-r from-[#f8fafc] via-white to-[#ecfdf5] overflow-hidden flex items-center justify-between px-5 border-b border-slate-100">
        <div className="z-10 max-w-[60%]">
          <p className="text-base font-black tracking-tight text-[#064e3b] leading-tight">
            HAYATIN
            <br />
            DUMAN OLMASIN!
          </p>
          <span className="inline-flex items-center gap-1 mt-2 text-[10px] font-extrabold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full">
            <CigaretteOff className="w-3 h-3" /> YEŞİLAY
          </span>
        </div>
        <div className="relative w-20 h-32 rounded-2xl bg-[#022c22] border-2 border-emerald-500/60 shadow-lg flex flex-col items-center justify-center p-2 text-center">
          <span className="text-[7px] font-black text-emerald-300 tracking-wider uppercase">BIRAKABİLİRSİN</span>
          <div className="w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center my-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-300" />
          </div>
          <span className="text-[8px] font-bold text-white/90">21 Gün Planı</span>
        </div>
      </div>
    );
  }

  if (style === 'kys') {
    return (
      <div className="relative h-40 w-full bg-slate-900 overflow-hidden">
        <img
          src="/assets/aistudio/DJI_20260606185541_0187_D_f3f008ad.JPG"
          alt={title}
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/35 to-emerald-950/75" />
        <div className="absolute inset-0 p-4 flex items-center justify-between">
          <div className="text-white max-w-[55%]">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/90 text-[9px] font-black uppercase">
              <Tent className="w-3 h-3" /> KYS Portal
            </span>
            <p className="text-xs font-extrabold mt-1.5 leading-snug drop-shadow-xs">
              Sağlıklı bir gelecek için doğada buluşuyoruz.
            </p>
          </div>
          <div className="w-24 h-28 rounded-xl bg-white/95 shadow-xl p-2.5 flex flex-col justify-between text-center">
            <div className="w-6 h-6 rounded-full bg-emerald-700 text-white mx-auto flex items-center justify-center text-[10px] font-black">
              Y
            </div>
            <div className="space-y-1">
              <div className="h-1.5 bg-slate-200 rounded-full" />
              <div className="h-1.5 bg-slate-200 rounded-full w-4/5 mx-auto" />
            </div>
            <div className="py-1 rounded-md bg-[#00473e] text-white text-[8px] font-bold">KYS Giriş</div>
          </div>
        </div>
      </div>
    );
  }

  if (style === 'bys') {
    return (
      <div className="relative h-40 w-full bg-gradient-to-br from-[#022c22] via-[#043d2e] to-[#011c16] overflow-hidden flex items-center justify-center p-4">
        <svg viewBox="0 0 360 150" className="w-full h-full">
          <path
            d="M28 70 Q75 40 135 48 T245 46 Q298 48 332 72 Q318 106 262 108 T155 112 Q85 115 42 94 Z"
            fill="#065f46"
            stroke="#10b981"
            strokeWidth="1.4"
          />
          <path d="M80 62 Q145 48 205 72 T290 66" fill="none" stroke="#6ee7b7" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="80" cy="62" r="4" fill="#34d399" />
          <circle cx="145" cy="65" r="3" fill="#a7f3d0" />
          <circle cx="205" cy="72" r="3.5" fill="#34d399" />
          <circle cx="290" cy="66" r="3" fill="#6ee7b7" />
        </svg>
        <div className="absolute bottom-2.5 left-3 px-2.5 py-1 rounded-lg bg-emerald-950/85 border border-emerald-400/30 text-emerald-200 text-[10px] font-extrabold flex items-center gap-1.5">
          <BarChart3 className="w-3.5 h-3.5 text-emerald-400" />
          <span>81 İl Canlı Veri Ağı</span>
        </div>
      </div>
    );
  }

  // yanimda
  return (
    <div className="relative h-40 w-full bg-gradient-to-br from-white via-[#f3fbf7] to-[#e6f7ee] overflow-hidden flex items-center justify-center border-b border-slate-100">
      <div className="relative flex items-center gap-2">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#059669] to-[#047857] shadow-lg flex items-center justify-center text-white relative">
          <HeartHandshake className="w-10 h-10 stroke-[1.8]" />
          <span className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-white border-2 border-emerald-500 flex items-center justify-center">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          </span>
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-1">
            <span className="w-5 h-0.5 bg-emerald-600 rounded-full" />
            <span className="w-2 h-2 rounded-full border-2 border-emerald-600 bg-white" />
          </div>
          <div className="flex items-center gap-1">
            <span className="w-7 h-0.5 bg-emerald-500 rounded-full" />
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
          </div>
          <div className="flex items-center gap-1">
            <span className="w-4 h-0.5 bg-emerald-600 rounded-full" />
            <span className="w-2 h-2 rounded-full border-2 border-emerald-600 bg-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

const ACTIVE_PROJECTS = [
  { name: 'BYS v5.0 Üst Yönetim Analitik & Harita Modülü', unit: 'Kurumsal Yazılım', progress: 92, status: 'Canlı Geçiş' },
  { name: 'YEDAM 360 Klinik Vaka & Randevu Otomasyonu', unit: 'Sağlık Bilişimi', progress: 86, status: 'Devam Ediyor' },
  { name: 'PreAddict AI Erken Risk Tahmin Motoru', unit: 'Ar-Ge & AI', progress: 74, status: 'Pilot Test' },
  { name: 'Yeşil Dedektör v4.5 Konum Doğrulama Güncellemesi', unit: 'Mobil Uygulama', progress: 68, status: 'Geliştirme' },
  { name: 'KYS 2026 Düzce & Osmaniye Kamp Dijitalleşme', unit: 'Kurumsal Entegrasyon', progress: 95, status: 'Tamamlanmak Üzere' },
];

const MANAGED_WEBSITES = [
  { domain: 'yesilay.org.tr', title: 'Kurumsal Ana Portal', monthlyVisits: '1.42M', uptime: '%99.99' },
  { domain: 'yedam.org.tr', title: 'YEDAM Danışmanlık Portalı', monthlyVisits: '680B', uptime: '%99.98' },
  { domain: 'akademi.yesilay.org.tr', title: 'Yeşilay Akademi LMS', monthlyVisits: '540B', uptime: '%99.97' },
  { domain: 'tbm.org.tr', title: 'Türkiye Bağımlılıkla Mücadele', monthlyVisits: '890B', uptime: '%99.99' },
  { domain: 'yesildedektor.org', title: 'Yeşil Dedektör Web Portal', monthlyVisits: '310B', uptime: '%99.96' },
  { domain: 'yesilaymarket.com', title: 'Yeşilay Market E-Ticaret', monthlyVisits: '245B', uptime: '%99.95' },
];

const REQUEST_CATEGORIES = [
  { category: 'BT Yardım Masası & Teknik Destek', fulfilled: 2140, total: 2180, sla: 98.2 },
  { category: 'Yazılım Geliştirme & Yeni Özellik', fulfilled: 1120, total: 1165, sla: 96.1 },
  { category: 'Sistem, Sunucu & Yetkilendirme', fulfilled: 985, total: 1005, sla: 98.0 },
  { category: 'Web İçerik & Portal Güncellemeleri', fulfilled: 615, total: 638, sla: 96.4 },
];

const TeknolojiKurumsalKpiBar: React.FC = () => (
  <div className="bg-gradient-to-r from-[#01352c] via-[#044c3f] to-[#023c31] rounded-2xl p-4 sm:p-5 text-white shadow-sm border border-emerald-800/60">
    <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
      <div className="flex items-center gap-2">
        <span className="px-2.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 text-[10px] font-extrabold uppercase tracking-wider border border-emerald-300/30">
          Yeşilay Teknoloji A.Ş. · Kurumsal Özet
        </span>
        <span className="text-[11px] text-emerald-100/75 font-medium">2026 Canlı Operasyon Göstergeleri</span>
      </div>
      <span className="text-[11px] font-bold text-emerald-300">SLA Başarı Oranı: %97.4</span>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {/* Personel Sayısı */}
      <div className="bg-white/10 backdrop-blur-xs rounded-xl p-3.5 border border-white/15">
        <div className="flex items-center justify-between text-emerald-200">
          <span className="text-[11px] font-bold">Personel Sayısı</span>
          <Users className="w-4 h-4 text-emerald-300" />
        </div>
        <p className="text-2xl font-black text-white mt-1.5">69 Personel</p>
        <span className="text-[10px] text-emerald-100/80 block mt-1">
          26 Yazılım · 16 AI · 14 DevOps · 13 UX
        </span>
      </div>

      {/* Aktif Proje Sayısı */}
      <div className="bg-white/10 backdrop-blur-xs rounded-xl p-3.5 border border-white/15">
        <div className="flex items-center justify-between text-emerald-200">
          <span className="text-[11px] font-bold">Aktif Proje Sayısı</span>
          <FolderKanban className="w-4 h-4 text-amber-300" />
        </div>
        <p className="text-2xl font-black text-white mt-1.5">18 Aktif Proje</p>
        <span className="text-[10px] text-emerald-100/80 block mt-1">
          11 Kurumsal · 4 Mobil · 3 Ar-Ge & AI
        </span>
      </div>

      {/* Web Sitesi Sayısı */}
      <div className="bg-white/10 backdrop-blur-xs rounded-xl p-3.5 border border-white/15">
        <div className="flex items-center justify-between text-emerald-200">
          <span className="text-[11px] font-bold">Web Sitesi Sayısı</span>
          <Globe className="w-4 h-4 text-sky-300" />
        </div>
        <p className="text-2xl font-black text-white mt-1.5">24 Web Sitesi</p>
        <span className="text-[10px] text-emerald-100/80 block mt-1">
          Aylık 4.8M+ ziyaret · %99.98 Uptime
        </span>
      </div>

      {/* Karşılanan Talep Sayısı */}
      <div className="bg-white/10 backdrop-blur-xs rounded-xl p-3.5 border border-white/15">
        <div className="flex items-center justify-between text-emerald-200">
          <span className="text-[11px] font-bold">Karşılanan Talep Sayısı</span>
          <Headphones className="w-4 h-4 text-emerald-300" />
        </div>
        <p className="text-2xl font-black text-white mt-1.5">4.860 Talep</p>
        <span className="text-[10px] text-emerald-100/80 block mt-1">
          %97.4 SLA · Ort. çözüm süresi 3.1 saat
        </span>
      </div>
    </div>
  </div>
);

export const TeknolojiDetay: React.FC<{ subitem: string }> = ({ subitem }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('Tümü');
  const [selectedProduct, setSelectedProduct] = useState<DigitalProduct | null>(null);

  useEffect(() => {
    setSelectedProduct(null);
  }, [subitem]);

  const summaryStats = useMemo(() => {
    const totalDownloads = PRODUCTS.reduce((acc, p) => acc + p.toplamIndirme, 0);
    const totalMAU = PRODUCTS.reduce((acc, p) => acc + p.aylikAktif, 0);
    const totalReviews = PRODUCTS.reduce((acc, p) => acc + p.degerlendirmeSayisi, 0);
    const avgRating = (PRODUCTS.reduce((acc, p) => acc + p.puan, 0) / PRODUCTS.length).toFixed(2);
    return { totalDownloads, totalMAU, totalReviews, avgRating };
  }, []);

  if (subitem === 'muhendislik_kadro') {
    return (
      <div className="flex-1 p-3.5 sm:p-6 overflow-y-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
              Mühendislik & Teknoloji Kadrosu
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Yeşilay Teknoloji A.Ş. · 69 Kişilik Çevik Yazılım ve Ar-Ge Ekibi
            </p>
          </div>
          <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-xl border border-emerald-200 self-start sm:self-auto">
            69 Mühendis & Araştırmacı
          </span>
        </div>

        <div className="mb-5 sm:mb-6">
          <TeknolojiKurumsalKpiBar />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-5 sm:mb-6">
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <span className="text-[11px] font-semibold text-slate-400">Full-Stack & Mobil</span>
            <p className="text-2xl font-extrabold text-[#00473e] mt-1">26 Mühendis</p>
            <span className="text-[10px] text-slate-500 mt-1 block">Web ve Mobil Çözümler</span>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <span className="text-[11px] font-semibold text-slate-400">Veri Bilimi & AI</span>
            <p className="text-2xl font-extrabold text-purple-700 mt-1">16 Araştırmacı</p>
            <span className="text-[10px] text-purple-600 font-semibold mt-1 block">Büyük Veri & Tahmin</span>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <span className="text-[11px] font-semibold text-slate-400">DevOps & Siber Güvenlik</span>
            <p className="text-2xl font-extrabold text-blue-700 mt-1">14 Uzman</p>
            <span className="text-[10px] text-blue-600 font-semibold mt-1 block">7/24 SOC & Bulut</span>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <span className="text-[11px] font-semibold text-slate-400">Ürün & UI/UX</span>
            <p className="text-2xl font-extrabold text-amber-600 mt-1">13 Tasarımcı</p>
            <span className="text-[10px] text-slate-500 font-medium mt-1 block">Kullanıcı Deneyimi</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs">
          <h3 className="text-sm font-bold text-slate-800 mb-3">Mühendislik Liderleri ve Çekirdek Kadro</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 font-bold text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Sicil</th>
                  <th className="py-3 px-4">Ad Soyad</th>
                  <th className="py-3 px-4">Unvan & Rol</th>
                  <th className="py-3 px-4">Takım</th>
                  <th className="py-3 px-4">Teknoloji Yığını</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ENGINEERS.map((e) => (
                  <tr key={e.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 font-mono text-slate-500 font-bold">{e.id}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{e.name}</td>
                    <td className="py-3 px-4 text-slate-700">{e.role}</td>
                    <td className="py-3 px-4 text-emerald-800 font-semibold">{e.team}</td>
                    <td className="py-3 px-4 font-mono text-slate-500 text-[11px]">{e.stack}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (subitem === 'arge_altyapi') {
    return (
      <div className="flex-1 p-3.5 sm:p-6 overflow-y-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Ar-Ge ve Bilişim Altyapısı
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Yeşilay Teknoloji A.Ş. · Sağlık Bilişimi, Yapay Zeka ve Siber Güvenlik Mimarisi
            </p>
          </div>
          <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-xl border border-emerald-200">
            Tier-3 Sağlık Bulut Altyapısı
          </span>
        </div>

        <div className="mb-6">
          <TeknolojiKurumsalKpiBar />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs">
            <Sparkles className="w-6 h-6 text-purple-600 mb-2" />
            <h3 className="text-sm font-bold text-slate-900">Yapay Zeka Erken Teşhis Modeli</h3>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              TÜBİTAK onaylı doğal dil işleme ve risk sınıflandırma algoritmaları ile anonim danışan kayıtları üzerinde erken bağımlılık belirtilerini %89.2 doğrulukla analiz eder.
            </p>
            <span className="mt-4 inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">
              Patent Başvurusu: TR2026/04112
            </span>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs">
            <ShieldCheck className="w-6 h-6 text-emerald-600 mb-2" />
            <h3 className="text-sm font-bold text-slate-900">KVKK & Sağlık Verisi Uyum Kalkanı</h3>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Uçtan uca AES-256 şifreli veri tabanı, maskelenmiş kimlik yönetimi ve Sağlık Bakanlığı standartlarında güvenli veri transfer protokolleri.
            </p>
            <span className="mt-4 inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              ISO 27001 & ISO 27701 Belgeli
            </span>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs">
            <Server className="w-6 h-6 text-blue-600 mb-2" />
            <h3 className="text-sm font-bold text-slate-900">Yüksek Erişilebilirlik & Bulut Mimari</h3>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Türkiye Veri Merkezlerinde konumlu hibrit bulut kümesi, Kubernetes orkestrasyonu, anlık 50.000 eşzamanlı oturum kapasitesi ve 7/24 izleme merkezi.
            </p>
            <span className="mt-4 inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
              %99.98 Hizmet Sürekliliği (SLA)
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Yazılım ve Dijital Ürünler (6 Official Yeşilay Products + Download & Usage Statistics)
  const categories = ['Tümü', 'Mobil Uygulamalar', 'Dijital Platformlar', 'Kurumsal Entegrasyon', 'Veri & Güvenlik'];
  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCat = categoryFilter === 'Tümü' || p.category === categoryFilter;
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.aciklama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const getPlatformCount = (p: DigitalProduct, name: PlatformDownload['platform']) =>
    p.platformlar.find((pl) => pl.platform === name)?.count || 0;

  // Full-page product detail view (instead of popup modal)
  if (selectedProduct) {
    const maxTrendVal = Math.max(...selectedProduct.aylikTrend.map((t) => t.indirme), 1);

    return (
      <div className="flex-1 p-3.5 sm:p-6 overflow-y-auto space-y-5 sm:space-y-6 animate-in fade-in duration-200">
        {/* Top Back Bar & Quick Product Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50 text-slate-800 text-xs font-extrabold shadow-2xs transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-emerald-700" />
              <span>Yazılım ve Dijital Ürünlere Dön</span>
            </button>
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 font-semibold">
              <span>Yeşilay Teknoloji A.Ş.</span>
              <span>/</span>
              <span>Yazılım ve Dijital Ürünler</span>
              <span>/</span>
              <span className="text-slate-800 font-extrabold">{selectedProduct.name}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {PRODUCTS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedProduct(p)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                  p.id === selectedProduct.id
                    ? 'bg-[#00473e] text-white shadow-2xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-emerald-300'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        {/* Product Hero Banner & Summary Card */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-4 flex flex-col justify-center">
              <div className="h-full [&>div]:h-full [&>div]:min-h-[190px]">
                <ProductCardBanner style={selectedProduct.bannerStyle} title={selectedProduct.name} />
              </div>
            </div>
            <div className="lg:col-span-8 p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span className="text-emerald-700">{selectedProduct.category}</span>
                      <span className="text-slate-300">·</span>
                      <span className="text-slate-500">{selectedProduct.year}</span>
                      <span className="text-slate-300">·</span>
                      <span className="font-mono text-slate-500">{selectedProduct.surum}</span>
                    </div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-1">
                      {selectedProduct.name}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                      {selectedProduct.durum} · SLA {selectedProduct.uptime}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
                      Crash-Free {selectedProduct.crashFree}
                    </span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2.5">
                  {selectedProduct.aciklama}
                </p>
              </div>

              {/* Key Performance Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-emerald-50/70 rounded-2xl p-3.5 border border-emerald-100">
                  <span className="text-[10px] font-bold text-emerald-700 block uppercase">Toplam İndirme</span>
                  <span className="text-lg font-black text-[#00473e] tabular-nums mt-0.5 block">
                    {selectedProduct.toplamIndirme.toLocaleString('tr-TR')}
                  </span>
                </div>
                <div className="bg-blue-50/70 rounded-2xl p-3.5 border border-blue-100">
                  <span className="text-[10px] font-bold text-blue-700 block uppercase">Aylık Aktif (MAU)</span>
                  <span className="text-lg font-black text-blue-800 tabular-nums mt-0.5 block">
                    {selectedProduct.aylikAktif.toLocaleString('tr-TR')}
                  </span>
                </div>
                <div className="bg-purple-50/70 rounded-2xl p-3.5 border border-purple-100">
                  <span className="text-[10px] font-bold text-purple-700 block uppercase">Günlük Aktif (DAU)</span>
                  <span className="text-lg font-black text-purple-800 tabular-nums mt-0.5 block">
                    {selectedProduct.gunlukAktif.toLocaleString('tr-TR')}
                  </span>
                </div>
                <div className="bg-amber-50/70 rounded-2xl p-3.5 border border-amber-100">
                  <span className="text-[10px] font-bold text-amber-700 block uppercase">Mağaza Puanı</span>
                  <span className="text-lg font-black text-amber-700 tabular-nums mt-0.5 block">
                    {selectedProduct.puan} ★ ({formatCompact(selectedProduct.degerlendirmeSayisi)})
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Analytics Grid: Regional Chart (for Yeşil Dedektör) + Platform & Trend Analytics */}
        {selectedProduct.bannerStyle === 'dedektor' ? (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            {/* Left: Regional Notifications Donut Chart (6 cols) */}
            <div className="xl:col-span-6">
              <YesilDedektorRegionChart />
            </div>

            {/* Right: Platform Distribution & 6-Month Download Trend (6 cols) */}
            <div className="xl:col-span-6 space-y-5">
              {/* Platform Breakdown Bars */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wide">
                    Platform Bazlı İndirme & Erişim Dağılımı
                  </h4>
                  <span className="text-[11px] font-bold text-emerald-700">
                    {selectedProduct.ozelMetrikLabel}: {selectedProduct.ozelMetrikDeger}
                  </span>
                </div>
                {selectedProduct.platformlar.map((pl) => {
                  const pct = Math.round((pl.count / selectedProduct.toplamIndirme) * 100);
                  return (
                    <div key={pl.platform} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-700">{pl.platform}</span>
                        <span className="font-extrabold text-[#00473e] tabular-nums">
                          {pl.count.toLocaleString('tr-TR')}{' '}
                          <span className="text-slate-400 font-semibold">(%{pct})</span>
                        </span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Last 6 Months Download Trend */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wide flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-emerald-600" />
                    <span>Son 6 Ay Yeni İndirme Trendi</span>
                  </h4>
                  <span className="text-xs font-extrabold text-emerald-700">{selectedProduct.aylikBuyume}</span>
                </div>
                <div className="grid grid-cols-6 gap-2.5 items-end h-36 pt-2">
                  {selectedProduct.aylikTrend.map((t) => {
                    const heightPct = Math.max(18, Math.round((t.indirme / maxTrendVal) * 100));
                    return (
                      <div key={t.ay} className="flex flex-col items-center h-full justify-end gap-1">
                        <span className="text-[10px] font-bold text-slate-600 tabular-nums">
                          {formatCompact(t.indirme)}
                        </span>
                        <div
                          className="w-full max-w-[40px] rounded-t-lg bg-gradient-to-t from-[#00473e] to-emerald-500 transition-all"
                          style={{ height: `${heightPct}%` }}
                        />
                        <span className="text-[10px] font-bold text-slate-400">{t.ay}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Platform Breakdown Bars */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wide">
                  Platform Bazlı İndirme & Erişim Dağılımı
                </h4>
                <span className="text-[11px] font-bold text-emerald-700">
                  {selectedProduct.ozelMetrikLabel}: {selectedProduct.ozelMetrikDeger}
                </span>
              </div>
              {selectedProduct.platformlar.map((pl) => {
                const pct = Math.round((pl.count / selectedProduct.toplamIndirme) * 100);
                return (
                  <div key={pl.platform} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-700">{pl.platform}</span>
                      <span className="font-extrabold text-[#00473e] tabular-nums">
                        {pl.count.toLocaleString('tr-TR')}{' '}
                        <span className="text-slate-400 font-semibold">(%{pct})</span>
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Last 6 Months Download Trend */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wide flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                  <span>Son 6 Ay Yeni İndirme Trendi</span>
                </h4>
                <span className="text-xs font-extrabold text-emerald-700">{selectedProduct.aylikBuyume}</span>
              </div>
              <div className="grid grid-cols-6 gap-2.5 items-end h-36 pt-2">
                {selectedProduct.aylikTrend.map((t) => {
                  const heightPct = Math.max(18, Math.round((t.indirme / maxTrendVal) * 100));
                  return (
                    <div key={t.ay} className="flex flex-col items-center h-full justify-end gap-1">
                      <span className="text-[10px] font-bold text-slate-600 tabular-nums">
                        {formatCompact(t.indirme)}
                      </span>
                      <div
                        className="w-full max-w-[40px] rounded-t-lg bg-gradient-to-t from-[#00473e] to-emerald-500 transition-all"
                        style={{ height: `${heightPct}%` }}
                      />
                      <span className="text-[10px] font-bold text-slate-400">{t.ay}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Features List */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs">
          <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wide mb-3">
            Öne Çıkan Özellikler ve Teknik Kabiliyetler
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {selectedProduct.ozellikler.map((oz, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{oz}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-3.5 sm:p-6 overflow-y-auto space-y-5 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 uppercase tracking-wide">
              Yeşilay Teknoloji A.Ş.
            </span>
            <span className="text-xs text-slate-400 font-semibold">Dijital Ürün Portföyü & Kullanım Analitiği</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-1">
            Yazılım ve Dijital Ürünler
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Mobil uygulamalar, dijital destek platformları ve kurumsal yönetim sistemlerinin indirme ve aktif kullanım istatistikleri
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <input
            type="text"
            placeholder="Ürün veya kategori ara..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-2xs"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        </div>
      </div>

      {/* Yeşilay Teknoloji A.Ş. Corporate KPI Bar (Personel, Aktif Proje, Web Sitesi, Karşılanan Talep) */}
      <TeknolojiKurumsalKpiBar />

      {/* Top 4 Product Analytics KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold">Toplam İndirme & Erişim</span>
            <Download className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-[#00473e] mt-2">
            {summaryStats.totalDownloads.toLocaleString('tr-TR')}+
          </p>
          <span className="text-[10px] text-emerald-700 font-bold mt-1 block">
            6 resmi dijital ürün · Tüm platformlar
          </span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold">Aylık Aktif Kullanıcı (MAU)</span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-extrabold text-blue-700 mt-2">
            {summaryStats.totalMAU.toLocaleString('tr-TR')}
          </p>
          <span className="text-[10px] text-blue-600 font-semibold mt-1 block">
            Son 30 günde ortalama +%16.7 büyüme
          </span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold">Ortalama Mağaza Puanı</span>
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
          </div>
          <p className="text-2xl font-extrabold text-amber-600 mt-2">{summaryStats.avgRating} / 5.0</p>
          <span className="text-[10px] text-slate-500 font-medium mt-1 block">
            {summaryStats.totalReviews.toLocaleString('tr-TR')} doğrulanmış kullanıcı oyu
          </span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold">Ortalama Sistem Sürekliliği</span>
            <Activity className="w-4 h-4 text-teal-600" />
          </div>
          <p className="text-2xl font-extrabold text-teal-700 mt-2">%99.97</p>
          <span className="text-[10px] text-teal-600 font-semibold mt-1 block">
            7/24 izlenen yüksek erişilebilir altyapı
          </span>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              categoryFilter === cat
                ? 'bg-[#00473e] text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-emerald-300 hover:text-emerald-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 6 Products Grid (Matching Screenshot Layout + Stats) */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredProducts.map((prod) => (
          <div
            key={prod.id}
            role="button"
            tabIndex={0}
            onClick={() => setSelectedProduct(prod)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedProduct(prod);
              }
            }}
            className="group bg-white rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-lg hover:border-emerald-400 hover:-translate-y-0.5 transition-all overflow-hidden flex flex-col justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <div>
              {/* Visual Product Banner */}
              <ProductCardBanner style={prod.bannerStyle} title={prod.name} />

              <div className="p-5">
                {/* Category & Year Row */}
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold">
                    <span className="text-emerald-700">{prod.category}</span>
                    <span className="text-slate-300">·</span>
                    <span className="text-slate-400">{prod.year}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-extrabold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                    <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                    <span>{prod.puan}</span>
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="text-base font-black text-slate-900 group-hover:text-emerald-800 transition-colors tracking-tight">
                  {prod.name}
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{prod.aciklama}</p>

                {/* Download & Active User Mini Stats Grid */}
                <div className="grid grid-cols-3 gap-2 mt-4">
                  <div className="bg-emerald-50/70 border border-emerald-100 rounded-xl p-2 text-center">
                    <span className="text-[9px] font-bold text-emerald-700 uppercase block">İndirme</span>
                    <span className="text-xs font-black text-[#00473e] mt-0.5 block">
                      {formatCompact(prod.toplamIndirme)}
                    </span>
                  </div>
                  <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-2 text-center">
                    <span className="text-[9px] font-bold text-blue-700 uppercase block">Aylık Aktif</span>
                    <span className="text-xs font-black text-blue-800 mt-0.5 block">
                      {formatCompact(prod.aylikAktif)}
                    </span>
                  </div>
                  <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-2 text-center">
                    <span className="text-[9px] font-bold text-slate-500 uppercase block">Büyüme</span>
                    <span className="text-xs font-black text-emerald-700 mt-0.5 block">{prod.aylikBuyume}</span>
                  </div>
                </div>

                {/* Platforms / Access Links Section */}
                <div className="mt-4 pt-3.5 border-t border-slate-100">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-2">
                    UYGULAMA VE ERİŞİM BAĞLANTILARI
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {prod.platformlar.map((pl) => (
                      <span
                        key={pl.platform}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-semibold text-slate-700"
                      >
                        {pl.platform === 'Web Portal' || pl.platform === 'yesildedektor.org' ? (
                          <Globe className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <Smartphone className="w-3 h-3 text-emerald-700" />
                        )}
                        <span>{pl.platform}</span>
                        <span className="text-[10px] font-extrabold text-emerald-700">
                          ({formatCompact(pl.count)})
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Action */}
            <div className="px-5 pb-4 pt-1 flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-semibold">
                {prod.ozelMetrikLabel}: <strong className="text-slate-700">{prod.ozelMetrikDeger}</strong>
              </span>
              <span className="text-xs font-extrabold text-emerald-700 group-hover:text-emerald-900 inline-flex items-center gap-1 transition-colors">
                <span>Ürün Detayını İncele</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Comparative Platform Downloads & Metrics Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-emerald-700" />
              <span>Platform Bazlı İndirme ve Kullanım İstatistikleri Tablosu</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Tüm dijital ürünlerin App Store, Google Play, AppGallery ve Web Portal dağılımları
            </p>
          </div>
          <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-xl border border-emerald-200">
            Canlı Analitik Özeti
          </span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200/70">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 font-bold text-slate-600 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Ürün Adı</th>
                <th className="py-3 px-4">Kategori</th>
                <th className="py-3 px-4 text-right">App Store</th>
                <th className="py-3 px-4 text-right">Google Play</th>
                <th className="py-3 px-4 text-right">AppGallery / Web</th>
                <th className="py-3 px-4 text-right">Toplam İndirme</th>
                <th className="py-3 px-4 text-right">Aylık Aktif (MAU)</th>
                <th className="py-3 px-4 text-center">Puan</th>
                <th className="py-3 px-4 text-right">Aylık Büyüme</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.map((p) => {
                const ios = getPlatformCount(p, 'App Store');
                const android = getPlatformCount(p, 'Google Play');
                const other =
                  getPlatformCount(p, 'AppGallery') +
                  getPlatformCount(p, 'Web Portal') +
                  getPlatformCount(p, 'yesildedektor.org');
                return (
                  <tr
                    key={p.id}
                    onClick={() => setSelectedProduct(p)}
                    className="hover:bg-emerald-50/40 transition-colors cursor-pointer"
                  >
                    <td className="py-3 px-4 font-extrabold text-slate-900">{p.name}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-slate-100 text-slate-700">
                        {p.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-700">{ios.toLocaleString('tr-TR')}</td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-700">{android.toLocaleString('tr-TR')}</td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-600">{other.toLocaleString('tr-TR')}</td>
                    <td className="py-3 px-4 text-right font-black text-[#00473e]">
                      {p.toplamIndirme.toLocaleString('tr-TR')}
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-blue-700">
                      {p.aylikAktif.toLocaleString('tr-TR')}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-flex items-center gap-0.5 font-extrabold text-amber-600">
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                        {p.puan}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-extrabold text-emerald-700">{p.aylikBuyume}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="bg-emerald-50/70 border-t-2 border-emerald-200 font-black text-slate-900">
              <tr>
                <td colSpan={2} className="py-3 px-4 text-emerald-950">
                  GENEL TOPLAM ({filteredProducts.length} Ürün)
                </td>
                <td className="py-3 px-4 text-right">
                  {filteredProducts.reduce((a, p) => a + getPlatformCount(p, 'App Store'), 0).toLocaleString('tr-TR')}
                </td>
                <td className="py-3 px-4 text-right">
                  {filteredProducts.reduce((a, p) => a + getPlatformCount(p, 'Google Play'), 0).toLocaleString('tr-TR')}
                </td>
                <td className="py-3 px-4 text-right">
                  {filteredProducts
                    .reduce(
                      (a, p) =>
                        a +
                        getPlatformCount(p, 'AppGallery') +
                        getPlatformCount(p, 'Web Portal') +
                        getPlatformCount(p, 'yesildedektor.org'),
                      0
                    )
                    .toLocaleString('tr-TR')}
                </td>
                <td className="py-3 px-4 text-right text-[#00473e]">
                  {filteredProducts.reduce((a, p) => a + p.toplamIndirme, 0).toLocaleString('tr-TR')}
                </td>
                <td className="py-3 px-4 text-right text-blue-800">
                  {filteredProducts.reduce((a, p) => a + p.aylikAktif, 0).toLocaleString('tr-TR')}
                </td>
                <td className="py-3 px-4 text-center text-amber-700">{summaryStats.avgRating}</td>
                <td className="py-3 px-4 text-right text-emerald-800">+16.7%</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Corporate Operations Breakdown: Aktif Projeler, Web Siteleri & Karşılanan Talepler */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* 1. Aktif Projeler */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3.5">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <FolderKanban className="w-4 h-4 text-amber-600" />
                <span>Aktif Projeler</span>
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-extrabold border border-amber-200">
                18 Aktif Proje
              </span>
            </div>
            <div className="space-y-3">
              {ACTIVE_PROJECTS.map((proj, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-slate-800 truncate">{proj.name}</span>
                    <span className="font-extrabold text-[#00473e] shrink-0">%{proj.progress}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span>{proj.unit}</span>
                    <span className="font-semibold text-emerald-700">{proj.status}</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${proj.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="text-[10px] text-slate-400 mt-4 pt-2.5 border-t border-slate-100 font-medium">
            +13 devam eden alt entegrasyon ve mikroservis projesi
          </p>
        </div>

        {/* 2. Yönetilen Web Siteleri */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3.5">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <Globe className="w-4 h-4 text-sky-600" />
                <span>Yönetilen Web Siteleri</span>
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-800 text-[10px] font-extrabold border border-sky-200">
                24 Aktif Portal
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {MANAGED_WEBSITES.map((site) => (
                <div key={site.domain} className="py-2 flex items-center justify-between gap-2 text-xs">
                  <div className="min-w-0">
                    <p className="font-extrabold text-slate-800 truncate">{site.domain}</p>
                    <p className="text-[10px] text-slate-400 truncate">{site.title}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-extrabold text-[#00473e] block">{site.monthlyVisits}/ay</span>
                    <span className="text-[10px] font-bold text-emerald-600">{site.uptime}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="text-[10px] text-slate-400 mt-3 pt-2.5 border-t border-slate-100 font-medium">
            +18 kampanya, etkinlik ve şube mikro web sitesi aktif yayında
          </p>
        </div>

        {/* 3. Karşılanan Talep İstatistikleri */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3.5">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <Headphones className="w-4 h-4 text-emerald-600" />
                <span>Karşılanan Talepler</span>
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-extrabold border border-emerald-200">
                4.860 / 4.988
              </span>
            </div>
            <div className="space-y-3.5">
              {REQUEST_CATEGORIES.map((req) => (
                <div key={req.category} className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                  <div className="flex items-center justify-between gap-2 text-xs mb-1">
                    <span className="font-bold text-slate-800">{req.category}</span>
                    <span className="font-black text-emerald-700">%{req.sla}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1.5">
                    <span>
                      Karşılanan: <strong className="text-slate-800">{req.fulfilled.toLocaleString('tr-TR')}</strong>
                    </span>
                    <span>Toplam: {req.total.toLocaleString('tr-TR')}</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-teal-600 rounded-full" style={{ width: `${req.sla}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="text-[10px] text-slate-400 mt-3 pt-2.5 border-t border-slate-100 font-medium">
            2026 yılı toplam talep karşılama oranı: %97.4 · Ort. yanıt: 24 dk
          </p>
        </div>
      </div>
    </div>
  );
};
