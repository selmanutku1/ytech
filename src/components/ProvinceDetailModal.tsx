import React, { useState, useMemo, useEffect } from 'react';
import { 
  X, 
  MapPin, 
  Phone, 
  User, 
  HeartHandshake, 
  Building, 
  Activity, 
  Sparkles, 
  Tent, 
  Trees, 
  Calendar, 
  CheckCircle2, 
  Award,
  Camera,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Info,
  ArrowLeft,
  Search,
  Filter,
  BarChart3,
  Layers,
  ShieldCheck,
  Database,
  Users,
  PieChart,
  GraduationCap,
  HandCoins,
  MessageSquareText,
  Map as MapIcon,
  Package
} from 'lucide-react';
import { ProvinceData } from '../types';
import { 
  getImagesForProvince, 
  findLocationImage, 
  LocationImageItem 
} from '../data/locationImages';
import { getGencYesilayForProvince } from '../data/gencYesilayData';
import { ADDICTION_TYPES, getYedamStatsForProvince } from '../data/yedamDanisanData';
import { formatCurrencyTL, formatMillionsTL, getBagisStatsForProvince } from '../data/bagisSponsorlukData';
import { getDistrictsForProvince } from '../data/turkeyDistrictsData';
import { GencYesilayProvinceView } from './GencYesilayProvinceView';
import { ProvinceDistrictMapView } from './ProvinceDistrictMapView';
import { useDataRandomizer } from '../context/RandomizerContext';

type ProvinceModalTab = 'subeler' | 'yedam' | 'rehap' | 'genclik' | 'genc_yesilay' | 'tasinmaz' | 'bagis' | 'malzeme_harcama';

interface ProvinceDetailModalProps {
  province: ProvinceData | null;
  onClose: () => void;
  initialTab?: ProvinceModalTab;
}

export const ProvinceDetailModal: React.FC<ProvinceDetailModalProps> = ({
  province,
  onClose,
  initialTab = 'subeler',
}) => {
  const { randomVersion } = useDataRandomizer();
  void randomVersion;
  const [activeTab, setActiveTab] = useState<ProvinceModalTab>(initialTab);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [subeFilter, setSubeFilter] = useState<string>('all');
  const [districtFilter, setDistrictFilter] = useState<string>('all');
  const [chartType, setChartType] = useState<string>('1');
  const [isDistrictMapOpen, setIsDistrictMapOpen] = useState<boolean>(false);
  const [selectedDistrictForMap, setSelectedDistrictForMap] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
    setDistrictFilter('all');
    setSubeFilter('all');
    setIsDistrictMapOpen(false);
    setSelectedDistrictForMap(null);
  }, [province?.id, initialTab]);

  if (!province) return null;

  const hasCamp = (province.kampCount || 0) > 0;
  const gencStats = getGencYesilayForProvince(province.id);
  const yedamStats = getYedamStatsForProvince(province);
  const bagisStats = getBagisStatsForProvince(province);
  const maxBar = Math.max(...bagisStats.aylikTrend.map((m) => m.tutarM), 0.1);
  const totalSum = Math.max(0.1, bagisStats.toplamBagisM);
  const bagisBreakdown = [
    { label: 'Bireysel Bağışlar', val: bagisStats.bireyselM, color: 'bg-emerald-600' },
    { label: 'Kurumsal Bağış & Havale', val: bagisStats.kurumsalM, color: 'bg-sky-600' },
    { label: 'Kurumsal Sponsorluklar', val: bagisStats.sponsorlukM, color: 'bg-amber-500' },
  ];
  const districts = getDistrictsForProvince(province.id);

  const provinceMaterials = useMemo(() => {
    const materials = [];
    if (province.subeler && province.subeler.length > 0) {
      province.subeler.forEach((sub, idx) => {
        const branchName = sub.name || `${sub.district || province.name} Şubesi`;
        materials.push(
          { kod: `MLZ-S1-${idx}`, merkezTuru: branchName, merkezAdi: branchName, kategori: 'Gıda', malzemeAdi: 'Kuru Gıda & İçecek Paketi', birim: 'Koli', miktar: 30 + (idx * 14) % 45, birimFiyat: 850 },
          { kod: `MLZ-S2-${idx}`, merkezTuru: branchName, merkezAdi: branchName, kategori: 'Kırtasiye', malzemeAdi: 'Ofis Kağıdı A4 & Dosya', birim: 'Paket', miktar: 45 + (idx * 12) % 40, birimFiyat: 140 },
          { kod: `MLZ-S3-${idx}`, merkezTuru: branchName, merkezAdi: branchName, kategori: 'Temizlik', malzemeAdi: 'Yüzey Temizleyici & Dezenfektan', birim: 'Litre', miktar: 35 + (idx * 10) % 35, birimFiyat: 95 }
        );
      });
    } else {
      materials.push(
        { kod: 'MLZ-S1', merkezTuru: `${province.name} Şubesi`, merkezAdi: `${province.name} Şubesi`, kategori: 'Gıda', malzemeAdi: 'Kuru Gıda & İçecek Paketi', birim: 'Koli', miktar: 60, birimFiyat: 850 },
        { kod: 'MLZ-S2', merkezTuru: `${province.name} Şubesi`, merkezAdi: `${province.name} Şubesi`, kategori: 'Kırtasiye', malzemeAdi: 'Ofis Kağıdı A4 & Dosya', birim: 'Paket', miktar: 120, birimFiyat: 140 },
        { kod: 'MLZ-S3', merkezTuru: `${province.name} Şubesi`, merkezAdi: `${province.name} Şubesi`, kategori: 'Temizlik', malzemeAdi: 'Yüzey Temizleyici & Dezenfektan', birim: 'Litre', miktar: 90, birimFiyat: 95 }
      );
    }
    if (province.yedamCount > 0) {
      materials.push(
        { kod: 'MLZ-Y1', merkezTuru: `${province.name} YEDAM`, merkezAdi: `${province.name} YEDAM`, kategori: 'Kırtasiye', malzemeAdi: 'Danışmanlık Form & Dosya Seti', birim: 'Adet', miktar: 250, birimFiyat: 45 },
        { kod: 'MLZ-Y2', merkezTuru: `${province.name} YEDAM`, merkezAdi: `${province.name} YEDAM`, kategori: 'Temizlik', malzemeAdi: 'Hijyen & Dezenfeksiyon Seti', birim: 'Set', miktar: 25, birimFiyat: 620 }
      );
    }
    if (province.rehapCount > 0) {
      materials.push(
        { kod: 'MLZ-R1', merkezTuru: `${province.name} REHAB`, merkezAdi: `${province.name} REHAB`, kategori: 'Gıda', malzemeAdi: 'Yatılı Hasta Kuru Gıda & Et/Tavuk', birim: 'Kg', miktar: 950, birimFiyat: 185 },
        { kod: 'MLZ-R2', merkezTuru: `${province.name} REHAB`, merkezAdi: `${province.name} REHAB`, kategori: 'Temizlik', malzemeAdi: 'Yatakhane Dezenfektan & Çamaşır Deterjanı', birim: 'Litre', miktar: 400, birimFiyat: 120 }
      );
    }
    if (province.genclikCount > 0) {
      materials.push(
        { kod: 'MLZ-G1', merkezTuru: `${province.name} Gençlik Merkezi`, merkezAdi: `${province.name} Gençlik Merkezi`, kategori: 'Gıda', malzemeAdi: 'Atölye İkramlık & İçecek', birim: 'Koli', miktar: 80, birimFiyat: 650 },
        { kod: 'MLZ-G2', merkezTuru: `${province.name} Gençlik Merkezi`, merkezAdi: `${province.name} Gençlik Merkezi`, kategori: 'Kırtasiye', malzemeAdi: 'Atölye Boya & Sanat Seti', birim: 'Set', miktar: 45, birimFiyat: 320 }
      );
    }
    if ((province.kampCount || 0) > 0) {
      materials.push(
        { kod: 'MLZ-K1', merkezTuru: `${province.name} Kamp Merkezi`, merkezAdi: `${province.name} Kamp Merkezi`, kategori: 'Gıda', malzemeAdi: 'Kamp Yemekhane Kuru Gıda & Kahvaltılık', birim: 'Koli', miktar: 220, birimFiyat: 920 },
        { kod: 'MLZ-K2', merkezTuru: `${province.name} Kamp Merkezi`, merkezAdi: `${province.name} Kamp Merkezi`, kategori: 'Temizlik', malzemeAdi: 'Çadır & Tesis Hijyen Malzemeleri', birim: 'Litre', miktar: 180, birimFiyat: 130 }
      );
    }
    const totalM = materials.reduce((s, m) => s + m.miktar * m.birimFiyat, 0);
    return { materials, totalM };
  }, [province]);

  // Retrieve all location photos for this province
  const provinceImages = useMemo(() => {
    return getImagesForProvince(province.id);
  }, [province.id]);

  const subeImages = useMemo(() => {
    return provinceImages.filter((img) => img.type === 'sube');
  }, [provinceImages]);

  const yedamImages = useMemo(() => {
    return provinceImages.filter((img) => img.type === 'yedam');
  }, [provinceImages]);

  const kampImages = useMemo(() => {
    return provinceImages.filter((img) => img.type === 'kamp');
  }, [provinceImages]);

  const featuredImage = useMemo(() => {
    if (provinceImages.length > 0) {
      const subeOrYedam = provinceImages.find(img => img.type === 'sube' || img.type === 'yedam');
      return subeOrYedam || provinceImages[0];
    }
    return {
      imageUrl: '/assets/aistudio/Adana_Cukurova_Sube_1_e0261ecb.jpeg',
      title: `${province.name} Yeşilay Merkezi`,
      type: 'sube' as const,
      district: province.name
    };
  }, [provinceImages, province]);

  // Current image in Lightbox
  const currentLightboxImage = lightboxIndex !== null ? provinceImages[lightboxIndex] : null;

  const handleOpenLightbox = (imageUrl: string) => {
    const idx = provinceImages.findIndex((img) => img.imageUrl === imageUrl);
    if (idx !== -1) {
      setLightboxIndex(idx);
    } else {
      setLightboxIndex(0);
    }
  };

  const handleNextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null && provinceImages.length > 0) {
      setLightboxIndex((prev) => (prev! + 1) % provinceImages.length);
    }
  };

  const handlePrevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null && provinceImages.length > 0) {
      setLightboxIndex((prev) => (prev! - 1 + provinceImages.length) % provinceImages.length);
    }
  };

  // Monthly data scaled to province or selected district
  const activeDistrictObj =
    districtFilter !== 'all' ? districts.find((d) => d.name === districtFilter) || null : null;
  const baseCount = activeDistrictObj
    ? Math.max(120, activeDistrictObj.uyeSayisi + activeDistrictObj.gonulluSayisi)
    : Math.max(1500, province.subeCount * 2500 + province.yedamCount * 1200);
  const monthlyData = [
    { month: 'May', uye: Math.round(baseCount * 0.15), gonullu: Math.round(baseCount * 0.85) },
    { month: 'Haz', uye: Math.round(baseCount * 0.18), gonullu: Math.round(baseCount * 0.88) },
    { month: 'Tem', uye: Math.round(baseCount * 0.22), gonullu: Math.round(baseCount * 0.92) },
    { month: 'Ağu', uye: Math.round(baseCount * 0.25), gonullu: Math.round(baseCount * 0.95) },
    { month: 'Eyl', uye: Math.round(baseCount * 0.28), gonullu: Math.round(baseCount * 0.98) },
    { month: 'Eki', uye: Math.round(baseCount * 0.32), gonullu: Math.round(baseCount * 1.02) },
  ];

  const openDistrictMap = (districtName?: string) => {
    setSelectedDistrictForMap(districtName || null);
    setIsDistrictMapOpen(true);
  };

  if (isDistrictMapOpen) {
    return (
      <ProvinceDistrictMapView
        province={province}
        initialDistrictName={selectedDistrictForMap}
        onBackToProvince={() => setIsDistrictMapOpen(false)}
        onBackToTurkeyMap={onClose}
      />
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-[#f4f7f5] text-slate-800 flex flex-col h-full animate-in fade-in duration-200">
      {/* Top Breadcrumb & Return Bar */}
      <div className="bg-white border-b border-slate-200/80 px-3.5 sm:px-6 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-2 shadow-2xs sticky top-0 z-30">
        <div className="flex items-center gap-1.5 sm:gap-2 text-xs font-bold text-slate-500 min-w-0">
          <span className="text-emerald-700 font-extrabold shrink-0">Tümü</span>
          <span>-</span>
          <span className="text-slate-800 font-black truncate">İl Detayı ({province.name})</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openDistrictMap()}
            className="px-3 sm:px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer whitespace-nowrap"
          >
            <MapIcon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">İl Haritası Detayını Gör ({districts.length} İlçe)</span>
            <span className="sm:hidden">İl Haritası ({districts.length})</span>
          </button>

          <button
            onClick={onClose}
            className="px-3 sm:px-4 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-emerald-700" />
            <span>Haritaya Dön</span>
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-[1600px] w-full mx-auto p-3 sm:p-6 pb-20 md:pb-6 space-y-4 sm:space-y-6 flex-1">
        
        {/* HERO BANNER SECTION */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-7 border border-slate-200/90 shadow-sm relative overflow-hidden flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-5 sm:gap-6">
          <div className="relative z-10 space-y-4 sm:space-y-5 flex-1 min-w-0 w-full">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-1.5">
                  <span data-no-randomize="true" className="px-2.5 sm:px-3 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-black text-[11px] sm:text-xs uppercase tracking-wider">
                    Plaka: {province.plate ? (province.plate < 10 ? `0${province.plate}` : province.plate) : 'KKTC'} · {province.region}
                  </span>
                  <span className="text-xs font-bold text-slate-400">
                    {province.total} Toplam Birim · {districts.length} İlçe
                  </span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight uppercase">
                  {province.name}
                </h1>
                <p className="text-xs font-bold text-slate-500 mt-1 tracking-wide uppercase">
                  Sayısal Genel Bakış & Bölgesel Rapor
                </p>
              </div>

              <button
                type="button"
                onClick={() => openDistrictMap()}
                className="px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl bg-gradient-to-r from-[#00473e] to-emerald-700 hover:from-emerald-800 hover:to-emerald-600 text-white text-xs font-extrabold shadow-sm transition-all flex items-center gap-2 cursor-pointer shrink-0 whitespace-nowrap"
              >
                <MapIcon className="w-4 h-4 text-emerald-200" />
                <span>İl Haritası Detayını Gör</span>
                <span className="px-2 py-0.5 rounded-lg bg-white/15 text-[10px] font-black">
                  {districts.length} İlçe
                </span>
              </button>
            </div>

            {/* 6 Metric Summary Cards — Spacious & Non-Wrapping */}
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3">
              {/* DURUM */}
              <div className="bg-slate-50/90 p-3.5 rounded-2xl border border-slate-200/80 flex flex-col justify-between gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider whitespace-nowrap">
                    DURUM
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-emerald-100/80 text-emerald-600 flex items-center justify-center shrink-0">
                    <Activity className="w-3.5 h-3.5 stroke-[2.3]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <span className="font-black text-slate-900 text-base leading-none whitespace-nowrap">
                      Aktif
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-semibold mt-1 block whitespace-nowrap">
                    Teşkilat Ağı
                  </span>
                </div>
              </div>

              {/* ŞUBE */}
              <button
                type="button"
                onClick={() => setActiveTab('subeler')}
                className={`text-left p-3.5 rounded-2xl border transition-all flex flex-col justify-between gap-2.5 cursor-pointer ${
                  activeTab === 'subeler'
                    ? 'bg-[#FBEAF2]/80 border-[#B5658C] ring-1 ring-[#D69AB7] shadow-2xs'
                    : 'bg-slate-50/90 border-slate-200/80 hover:border-[#D69AB7] hover:bg-[#FBEAF2]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider whitespace-nowrap">
                    ŞUBE
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-[#FBEAF2] text-[#80305C] flex items-center justify-center shrink-0">
                    <MapPin className="w-3.5 h-3.5 stroke-[2.3]" />
                  </div>
                </div>
                <div>
                  <span className="font-black text-slate-900 text-xl leading-none tabular-nums block">
                    {province.subeCount}
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold mt-1 block whitespace-nowrap">
                    Şube Binası
                  </span>
                </div>
              </button>

              {/* YEDAM */}
              <button
                type="button"
                onClick={() => setActiveTab('yedam')}
                className={`text-left p-3.5 rounded-2xl border transition-all flex flex-col justify-between gap-2.5 cursor-pointer ${
                  activeTab === 'yedam'
                    ? 'bg-purple-50/70 border-purple-300 ring-1 ring-purple-200 shadow-2xs'
                    : 'bg-slate-50/90 border-slate-200/80 hover:border-purple-200 hover:bg-purple-50/30'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider whitespace-nowrap">
                    YEDAM
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-purple-100/80 text-purple-600 flex items-center justify-center shrink-0">
                    <HeartHandshake className="w-3.5 h-3.5 stroke-[2.3]" />
                  </div>
                </div>
                <div>
                  <span className="font-black text-purple-700 text-xl leading-none tabular-nums block">
                    {province.yedamCount}
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold mt-1 block whitespace-nowrap">
                    Danışmanlık
                  </span>
                </div>
              </button>

              {/* KAMP MERKEZİ */}
              <div className="bg-slate-50/90 p-3.5 rounded-2xl border border-slate-200/80 flex flex-col justify-between gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider whitespace-nowrap">
                    KAMP
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-teal-100/80 text-teal-700 flex items-center justify-center shrink-0">
                    <Tent className="w-3.5 h-3.5 stroke-[2.3]" />
                  </div>
                </div>
                <div>
                  <span className="font-black text-teal-700 text-xl leading-none tabular-nums block">
                    {province.kampCount || (hasCamp ? 1 : 0)}
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold mt-1 block whitespace-nowrap">
                    Kamp Merkezi
                  </span>
                </div>
              </div>

              {/* REHAB */}
              <button
                type="button"
                onClick={() => setActiveTab('rehap')}
                className={`text-left p-3.5 rounded-2xl border transition-all flex flex-col justify-between gap-2.5 cursor-pointer ${
                  activeTab === 'rehap'
                    ? 'bg-amber-50/70 border-amber-300 ring-1 ring-amber-200 shadow-2xs'
                    : 'bg-slate-50/90 border-slate-200/80 hover:border-amber-200 hover:bg-amber-50/30'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider whitespace-nowrap">
                    REHAB
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-amber-100/80 text-amber-600 flex items-center justify-center shrink-0">
                    <Building className="w-3.5 h-3.5 stroke-[2.3]" />
                  </div>
                </div>
                <div>
                  <span className="font-black text-amber-700 text-xl leading-none tabular-nums block">
                    {province.rehapCount}
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold mt-1 block whitespace-nowrap">
                    Yataklı Merkez
                  </span>
                </div>
              </button>

              {/* GENÇLİK MERKEZİ */}
              <button
                type="button"
                onClick={() => setActiveTab('genclik')}
                className={`text-left p-3.5 rounded-2xl border transition-all flex flex-col justify-between gap-2.5 cursor-pointer ${
                  activeTab === 'genclik'
                    ? 'bg-indigo-50/70 border-indigo-300 ring-1 ring-indigo-200 shadow-2xs'
                    : 'bg-slate-50/90 border-slate-200/80 hover:border-indigo-200 hover:bg-indigo-50/30'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider whitespace-nowrap">
                    GENÇLİK
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-indigo-100/80 text-indigo-600 flex items-center justify-center shrink-0">
                    <Users className="w-3.5 h-3.5 stroke-[2.3]" />
                  </div>
                </div>
                <div>
                  <span className="font-black text-indigo-700 text-xl leading-none tabular-nums block">
                    {province.genclikCount}
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold mt-1 block whitespace-nowrap">
                    Gençlik Merkezi
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* Right Side Featured Photo Card (Sube or Yedam image) */}
          <div className="relative z-10 w-full lg:w-[380px] shrink-0">
            <div 
              onClick={() => handleOpenLightbox(featuredImage.imageUrl)}
              className="group relative rounded-2xl overflow-hidden border-2 border-slate-200/80 shadow-md bg-slate-900 cursor-pointer h-48 sm:h-52 flex flex-col justify-end"
            >
              <img 
                src={featuredImage.imageUrl} 
                alt={featuredImage.title || province.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className={`text-[10px] font-black px-2.5 py-1 rounded-lg text-white shadow-sm flex items-center gap-1 ${
                  featuredImage.type === 'sube' ? 'bg-[#80305C]' : featuredImage.type === 'yedam' ? 'bg-purple-600' : 'bg-teal-600'
                }`}>
                  <Camera className="w-3 h-3" />
                  <span>{featuredImage.type === 'sube' ? 'Şube Görseli' : featuredImage.type === 'yedam' ? 'YEDAM Görseli' : 'Kamp Görseli'}</span>
                </span>
              </div>

              <div className="absolute top-3 right-3 w-8 h-8 rounded-xl bg-black/40 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>

              <div className="relative p-3.5 text-white">
                <h4 className="text-xs sm:text-sm font-black tracking-tight line-clamp-1 drop-shadow-sm">
                  {featuredImage.title || `${province.name} Yeşilay Tesisleri`}
                </h4>
                <p className="text-[11px] text-slate-200 font-medium flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>{featuredImage.district || province.name} · {province.name}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* İLÇE BAZLI HIZLI ERİŞİM ŞERİDİ */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-5 border border-slate-200/90 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{province.name} İlçeleri ({districts.length} İlçe) — İlçe Detay İstatistikleri</span>
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Herhangi bir ilçeye tıklayarak ilçe haritasını ve o ilçenin tüm istatistiklerini açabilirsiniz.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openDistrictMap()}
              className="text-xs font-extrabold text-emerald-700 hover:text-emerald-900 flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <span>Tüm İlçeleri Haritada Aç</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {districts.map((dist) => (
              <button
                key={dist.id}
                type="button"
                onClick={() => openDistrictMap(dist.name)}
                className="px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-xs font-bold text-slate-700 hover:text-emerald-900 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>{dist.name}</span>
                <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-100/70 px-1.5 py-0.5 rounded-md tabular-nums">
                  {dist.gonulluSayisi} Gönüllü
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ANALYTICS & CHART SECTION (Matching screenshot layout) */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200/90 shadow-sm space-y-5 sm:space-y-6">
          {/* Top Controls Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 pb-5 border-b border-slate-100">
            {/* İlçe Seçiniz */}
            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                İLÇE SEÇİNİZ
              </label>
              <select
                value={districtFilter}
                onChange={(e) => setDistrictFilter(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              >
                <option value="all">Tüm İlçeler ({districts.length} İlçe)</option>
                {districts.map((d) => (
                  <option key={d.id} value={d.name}>{d.name}</option>
                ))}
              </select>
            </div>

            {/* Şube Seçiniz */}
            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                ŞUBE SEÇİNİZ
              </label>
              <select
                value={subeFilter}
                onChange={(e) => setSubeFilter(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              >
                <option value="all">Tüm Şubeler ({province.subeCount})</option>
                {province.subeler?.map((s, i) => (
                  <option key={i} value={s.name}>{s.name}</option>
                ))}
              </select>
            </div>

            {/* Grafik Türü */}
            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                GRAFİK TÜRÜ SEÇİNİZ
              </label>
              <select
                value={chartType}
                onChange={(e) => setChartType(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              >
                <option value="1">1 - Sayısal Veriler (Üye & Gönüllü)</option>
                <option value="2">2 - Faaliyet ve Başvuru Dağılımı</option>
              </select>
            </div>

            {/* Başlangıç Tarihi */}
            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                BAŞLANGIÇ TARİHİ
              </label>
              <input
                type="text"
                readOnly
                value="01.05.2026"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
              />
            </div>

            {/* Bitiş Tarihi */}
            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                BİTİŞ TARİHİ
              </label>
              <input
                type="text"
                readOnly
                value="20.10.2026"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
              />
            </div>
          </div>

          {/* Chart Header & Legend */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-black text-slate-900">
                1 - Sayısal Veriler (May 2026 – Eki 2026)
              </h3>
              <p className="text-xs text-slate-500">
                {activeDistrictObj
                  ? `${province.name} / ${activeDistrictObj.name} ilçesi aylık üye ve gönüllü katılım istatistikleri`
                  : `${province.name} genelinde aylık üye ve gönüllü katılım istatistikleri`}
              </p>
            </div>

            <div className="flex items-center gap-4 text-xs font-bold">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-blue-500 inline-block"></span>
                <span className="text-slate-600">Üye Sayısı</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-amber-400 inline-block"></span>
                <span className="text-slate-600">Gönüllü Sayısı</span>
              </div>
            </div>
          </div>

          {/* Visual Bar Chart Simulator */}
          <div className="pt-4 pb-2 overflow-x-auto">
            <div className="h-56 sm:h-64 min-w-[360px] w-full flex items-end justify-between gap-3 sm:gap-4 border-b border-slate-200 px-3 sm:px-4 relative">
              {/* Horizontal grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-40">
                {[50000, 40000, 30000, 20000, 10000, 0].map((val, i) => (
                  <div key={i} className="border-b border-slate-100 w-full flex items-center text-[10px] text-slate-400">
                    <span className="absolute left-1">{val.toLocaleString()}</span>
                  </div>
                ))}
              </div>

              {/* Monthly Bars */}
              {monthlyData.map((m, idx) => {
                const maxVal = 50000;
                const uyeHeight = Math.min(100, Math.max(12, (m.uye / maxVal) * 100));
                const gonulluHeight = Math.min(100, Math.max(25, (m.gonullu / maxVal) * 100));

                return (
                  <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end relative z-10 group">
                    <div className="w-full flex items-end justify-center gap-1.5 sm:gap-2 h-full">
                      {/* Üye bar */}
                      <div className="flex flex-col items-center">
                        <span className="text-[9px] font-bold text-blue-600 mb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {m.uye.toLocaleString()}
                        </span>
                        <div 
                          style={{ height: `${uyeHeight}%` }}
                          className="w-4 sm:w-7 bg-blue-500 rounded-t-lg shadow-xs transition-all group-hover:bg-blue-600"
                        />
                      </div>

                      {/* Gönüllü bar */}
                      <div className="flex flex-col items-center">
                        <span className="text-[9px] font-bold text-amber-600 mb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {m.gonullu.toLocaleString()}
                        </span>
                        <div 
                          style={{ height: `${gonulluHeight}%` }}
                          className="w-4 sm:w-7 bg-amber-400 rounded-t-lg shadow-xs transition-all group-hover:bg-amber-500"
                        />
                      </div>
                    </div>
                    
                    <span className="text-xs font-extrabold text-slate-700 mt-2">
                      {m.month}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* CATEGORY TABS BAR */}
        <div className="flex items-center sm:justify-center gap-2 sm:gap-3 py-2 overflow-x-auto max-w-full">
          <button
            onClick={() => setActiveTab('subeler')}
            className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-2xl text-xs font-black transition-all flex items-center gap-2 border whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'subeler'
                ? 'bg-[#80305C] text-white border-[#80305C] shadow-md'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-[#FBEAF2]/60'
            }`}
          >
            <MapPin className={`w-4 h-4 ${activeTab === 'subeler' ? 'text-[#FADAE9]' : 'text-[#80305C]'}`} />
            <span>Şubeler ({province.subeCount})</span>
          </button>

          <button
            onClick={() => setActiveTab('yedam')}
            className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-2xl text-xs font-black transition-all flex items-center gap-2 border whitespace-nowrap shrink-0 ${
              activeTab === 'yedam'
                ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <HeartHandshake className="w-4 h-4 text-purple-500" />
            <span>YEDAM ({province.yedamCount})</span>
          </button>

          <button
            onClick={() => setActiveTab('rehap')}
            className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-2xl text-xs font-black transition-all flex items-center gap-2 border whitespace-nowrap shrink-0 ${
              activeTab === 'rehap'
                ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Building className="w-4 h-4 text-amber-500" />
            <span>REHAB ({province.rehapCount})</span>
          </button>

          <button
            onClick={() => setActiveTab('genclik')}
            className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-2xl text-xs font-black transition-all flex items-center gap-2 border cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'genclik'
                ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Users className="w-4 h-4 text-indigo-500" />
            <span>Gençlik Merkezleri ({province.genclikCount})</span>
          </button>

          <button
            onClick={() => setActiveTab('genc_yesilay')}
            className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-2xl text-xs font-black transition-all flex items-center gap-2 border cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'genc_yesilay'
                ? 'bg-lime-700 text-white border-lime-700 shadow-md'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-lime-50'
            }`}
          >
            <GraduationCap className={`w-4 h-4 ${activeTab === 'genc_yesilay' ? 'text-lime-200' : 'text-lime-600'}`} />
            <span>Genç Yeşilay ({gencStats.uniCount} Üni · {gencStats.liseCount} Lise)</span>
          </button>

          <button
            onClick={() => setActiveTab('tasinmaz')}
            className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-2xl text-xs font-black transition-all flex items-center gap-2 border cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'tasinmaz'
                ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Building className="w-4 h-4 text-blue-500" />
            <span>Taşınmazlar ({province.tasinmazCount})</span>
          </button>

          <button
            onClick={() => setActiveTab('bagis')}
            className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-2xl text-xs font-black transition-all flex items-center gap-2 border cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
              activeTab === 'bagis'
                ? 'bg-amber-600 text-white border-amber-600 shadow-md'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-amber-50'
            }`}
          >
            <HandCoins className={`w-4 h-4 ${activeTab === 'bagis' ? 'text-amber-100' : 'text-amber-600'}`} />
            <span>Bağış & Sponsorluk ({formatMillionsTL(bagisStats.toplamBagisM)})</span>
          </button>

          <button
            onClick={() => setActiveTab('malzeme_harcama')}
            className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-2xl text-xs font-black transition-all flex items-center gap-2 border cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'malzeme_harcama'
                ? 'bg-emerald-700 text-white border-emerald-700 shadow-md'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-emerald-50'
            }`}
          >
            <Package className="w-4 h-4 text-emerald-600" />
            <span>Malzeme & Harcama (Gıda, Kırtasiye, Temizlik)</span>
          </button>
        </div>

        {/* TAB CONTENT: FULL GENÇ YEŞİLAY VIEW OR TABLES & PHOTOS */}
        {activeTab === 'genc_yesilay' ? (
          <GencYesilayProvinceView province={province} embedded />
        ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* Left Table / Content (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200/90 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                {activeTab === 'subeler' && <MapPin className="w-4 h-4 text-[#80305C]" />}
                {activeTab === 'yedam' && <HeartHandshake className="w-4 h-4 text-purple-600" />}
                {activeTab === 'rehap' && <Building className="w-4 h-4 text-amber-600" />}
                {activeTab === 'genclik' && <Users className="w-4 h-4 text-indigo-600" />}
                {activeTab === 'tasinmaz' && <Building className="w-4 h-4 text-blue-600" />}
                {activeTab === 'bagis' && <HandCoins className="w-4 h-4 text-amber-600" />}
                {activeTab === 'malzeme_harcama' && <Package className="w-4 h-4 text-emerald-600" />}
                <span>
                  {activeTab === 'subeler' && 'Şube Başkanlıkları Listesi'}
                  {activeTab === 'yedam' && 'YEDAM Danışmanlık Merkezleri'}
                  {activeTab === 'rehap' && 'Yataklı Rehabilitasyon (REHAB)'}
                  {activeTab === 'genclik' && 'Yeşilay Gençlik Merkezleri'}
                  {activeTab === 'tasinmaz' && 'Kurumsal Taşınmaz Varlıkları'}
                  {activeTab === 'bagis' && `${province.name} Bağış ve Sponsorluk İstatistikleri`}
                  {activeTab === 'malzeme_harcama' && `${province.name} Malzeme ve Harcama Takibi (Gıda, Kırtasiye, Temizlik)`}
                </span>
              </h3>
              <span className="text-xs font-bold text-slate-400 tabular-nums">
                {activeTab === 'subeler' && `${province.subeler?.length || province.subeCount} Kayıt`}
                {activeTab === 'yedam' && `${province.yedamlar?.length || province.yedamCount} Merkez`}
                {activeTab === 'rehap' && `${province.rehaplar?.length || province.rehapCount} Tesis`}
                {activeTab === 'genclik' && `${province.genclikler?.length || province.genclikCount} Merkez`}
                {activeTab === 'tasinmaz' && `${province.tasinmazCount} Adet`}
                {activeTab === 'bagis' && `${formatMillionsTL(bagisStats.toplamBagisM)} · +%${bagisStats.yillikArtis}`}
                {activeTab === 'malzeme_harcama' && 'Gıda, Kırtasiye & Temizlik'}
              </span>
            </div>

            {/* Render items based on active tab */}
            {activeTab === 'subeler' && (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px]">
                      <th className="pb-3 font-bold">ŞUBE ADI</th>
                      <th className="pb-3 font-bold">İLÇE</th>
                      <th className="pb-3 font-bold">ŞUBE BAŞKANI</th>
                      <th className="pb-3 font-bold text-right">ÜYE / GÖNÜLLÜ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {province.subeler && province.subeler.length > 0 ? (
                      province.subeler.map((sub, idx) => {
                        const matchedImg = sub.imageUrl 
                          ? { imageUrl: sub.imageUrl } 
                          : findLocationImage(province.id, 'sube', sub.name);

                        return (
                          <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                            <td className="py-3 font-extrabold text-slate-900 flex items-center gap-2.5">
                              {matchedImg && (
                                <img 
                                  src={matchedImg.imageUrl} 
                                  alt="" 
                                  onClick={() => handleOpenLightbox(matchedImg.imageUrl)}
                                  className="w-8 h-8 rounded-lg object-cover cursor-pointer border border-slate-200 shrink-0" 
                                />
                              )}
                              <span>{sub.name}</span>
                            </td>
                            <td className="py-3 text-slate-600 font-medium">{sub.district || 'Merkez'}</td>
                            <td className="py-3 text-slate-600 font-semibold">{sub.baskan || 'Şube Başkanı'}</td>
                            <td className="py-3 text-right font-extrabold text-blue-600">1.250 / 85</td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={4} className="py-8 text-center text-slate-400">
                          Bu ilde kayıtlı şube başkanlığı bulunmamaktadır.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'yedam' && (
              <div className="space-y-4">
                {/* İl Bazlı Başvuru ve Danışan Verileri */}
                {province.yedamCount > 0 && yedamStats.toplamDanisan > 0 && (
                  <div className="rounded-2xl bg-gradient-to-br from-purple-50/90 via-white to-indigo-50/70 border border-purple-200/80 p-4 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-xs font-black text-purple-950 uppercase tracking-wider flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-purple-600" />
                        <span>{province.name} YEDAM Başvuru ve Danışan Verileri</span>
                      </h4>
                      <span className="text-[10px] font-bold text-purple-700 bg-purple-100/80 px-2 py-0.5 rounded-lg">
                        2026 Yılı Konsolide
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      <div className="bg-white rounded-xl p-3 border border-purple-200/70">
                        <div className="text-[10px] font-bold text-slate-500 uppercase">Toplam Danışan</div>
                        <div className="text-lg font-black text-slate-900 tabular-nums mt-0.5">
                          {yedamStats.toplamDanisan.toLocaleString('tr-TR')}
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-3 border border-emerald-200/70">
                        <div className="text-[10px] font-bold text-emerald-700 uppercase">İlk Kez Başvuran</div>
                        <div className="flex items-baseline gap-1.5 mt-0.5">
                          <span className="text-lg font-black text-emerald-700 tabular-nums">
                            {yedamStats.ilkKezBasvuran.toLocaleString('tr-TR')}
                          </span>
                          <span className="text-[10px] font-bold text-emerald-600">
                            (%{((yedamStats.ilkKezBasvuran / yedamStats.toplamDanisan) * 100).toFixed(1)})
                          </span>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-3 border border-indigo-200/70 col-span-2 sm:col-span-1">
                        <div className="text-[10px] font-bold text-indigo-700 uppercase">Tekrar / Takip</div>
                        <div className="text-lg font-black text-indigo-700 tabular-nums mt-0.5">
                          {yedamStats.tekrarBasvuran.toLocaleString('tr-TR')}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 pt-1">
                      <div className="text-[10px] font-extrabold text-slate-600 uppercase tracking-wider">
                        Bağımlılık Türüne Göre Başvuru Sayıları
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {ADDICTION_TYPES.map((type) => {
                          const bucket = yedamStats.bagimliliklar[type.key];
                          const share = (bucket.toplam / yedamStats.toplamDanisan) * 100;
                          return (
                            <div
                              key={type.key}
                              className="bg-white rounded-xl p-2.5 border border-slate-200/70"
                            >
                              <div className="flex items-center justify-between text-[11px] mb-1">
                                <span className="font-extrabold text-slate-800">{type.shortLabel}</span>
                                <span className="font-black text-slate-900 tabular-nums">
                                  {bucket.toplam.toLocaleString('tr-TR')}{' '}
                                  <span className="text-slate-400 font-semibold">(%{share.toFixed(1)})</span>
                                </span>
                              </div>
                              <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                                <div
                                  className={`${type.barBg} h-full rounded-full`}
                                  style={{ width: `${Math.min(100, share * 2.2)}%` }}
                                />
                              </div>
                              <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500">
                                <span>İlk Kez: <strong className={type.textClass}>{bucket.ilkKez.toLocaleString('tr-TR')}</strong></span>
                                <span>Tekrar: <strong className="text-slate-700">{bucket.tekrar.toLocaleString('tr-TR')}</strong></span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Görüşme ve Verimlilik Verileri */}
                    <div className="pt-2 border-t border-purple-100 space-y-2">
                      <div className="text-[10px] font-extrabold text-indigo-800 uppercase tracking-wider">
                        Görüşme ve Verimlilik Verileri
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <div className="bg-white rounded-xl p-2.5 border border-indigo-200/70">
                          <div className="text-[9px] font-bold text-slate-500 uppercase">Toplam Görüşme</div>
                          <div className="text-sm font-black text-slate-900 tabular-nums mt-0.5">
                            {yedamStats.operasyon.toplamGorusmeSayisi.toLocaleString('tr-TR')}
                          </div>
                        </div>
                        <div className="bg-white rounded-xl p-2.5 border border-purple-200/70">
                          <div className="text-[9px] font-bold text-purple-700 uppercase">Aile Görüşmesi</div>
                          <div className="text-sm font-black text-purple-800 tabular-nums mt-0.5">
                            {yedamStats.operasyon.aileGorusmeSayisi.toLocaleString('tr-TR')}
                          </div>
                        </div>
                        <div className="bg-white rounded-xl p-2.5 border border-teal-200/70">
                          <div className="text-[9px] font-bold text-teal-700 uppercase">Sosyal Hizmet</div>
                          <div className="text-sm font-black text-teal-800 tabular-nums mt-0.5">
                            {yedamStats.operasyon.sosyalHizmetGorusmeSayisi.toLocaleString('tr-TR')}
                          </div>
                        </div>
                        <div className="bg-purple-700 text-white rounded-xl p-2.5">
                          <div className="text-[9px] font-bold text-purple-200 uppercase">Psikolog Ort./Gün</div>
                          <div className="text-sm font-black tabular-nums mt-0.5">
                            {yedamStats.operasyon.psikologGunlukOrtDanisan.toLocaleString('tr-TR', {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Tanıtım & İş Birliği + Atölye & Etkinlik */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      <div className="bg-amber-50/70 rounded-xl p-3 border border-amber-200/70 space-y-1.5">
                        <div className="text-[10px] font-extrabold text-amber-900 uppercase tracking-wider">
                          Tanıtım ve İş Birliği Verileri
                        </div>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-slate-600 font-medium">YEDAM Tanıtım Sayısı</span>
                          <strong className="text-slate-900 tabular-nums">
                            {yedamStats.operasyon.yedamTanitimSayisi.toLocaleString('tr-TR')}
                          </strong>
                        </div>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-slate-600 font-medium">Kurum İş Birliği Ziyareti</span>
                          <strong className="text-amber-800 tabular-nums">
                            {yedamStats.operasyon.kurumIsbirligiZiyareti.toLocaleString('tr-TR')}
                          </strong>
                        </div>
                      </div>

                      <div className="bg-emerald-50/70 rounded-xl p-3 border border-emerald-200/70 space-y-1.5">
                        <div className="text-[10px] font-extrabold text-emerald-900 uppercase tracking-wider">
                          Atölye ve Etkinlik Verileri
                        </div>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-slate-600 font-medium">Atölye Çalışması Sayısı</span>
                          <strong className="text-slate-900 tabular-nums">
                            {yedamStats.operasyon.atolyeCalismasiSayisi.toLocaleString('tr-TR')}
                          </strong>
                        </div>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-slate-600 font-medium">Yeni Yaşam Etkinliği</span>
                          <strong className="text-emerald-800 tabular-nums">
                            {yedamStats.operasyon.yeniYasamEtkinligiSayisi.toLocaleString('tr-TR')}
                          </strong>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {province.yedamlar && province.yedamlar.length > 0 ? (
                  province.yedamlar.map((yed, idx) => {
                    const matchedImg = findLocationImage(province.id, 'yedam', yed.name);
                    return (
                      <div key={idx} className="p-4 rounded-2xl bg-purple-50/40 border border-purple-100 flex items-start gap-4">
                        {matchedImg && (
                          <img 
                            src={matchedImg.imageUrl} 
                            alt="" 
                            onClick={() => handleOpenLightbox(matchedImg.imageUrl)}
                            className="w-20 h-16 rounded-xl object-cover cursor-pointer border border-purple-200 shrink-0 shadow-2xs" 
                          />
                        )}
                        <div className="flex-1">
                          <h4 className="font-extrabold text-slate-900 text-xs sm:text-sm">{yed.name}</h4>
                          <p className="text-[11px] text-slate-600 mt-0.5">{yed.address}</p>
                          <div className="mt-2 flex items-center gap-4 text-[11px] font-bold text-purple-800">
                            <span>Uzman Sayısı: {yed.uzmanSayisi || 3} Psikolog/Sosyal Çalışmacı</span>
                            <span>Başvuru: {yed.basvuruSayisi || 420} Danışan</span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-xs text-slate-400 py-6 text-center">Bu ilde aktif YEDAM merkezi bulunmamaktadır.</p>
                )}
              </div>
            )}

            {activeTab === 'rehap' && (
              <div className="space-y-3">
                {province.rehapCount > 0 ? (
                  <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-extrabold text-slate-900 text-sm">
                        {province.id === 'bursa'
                          ? 'Bursa Nilüfer Yataklı Bağımlılık Rehabilitasyon Merkezi (REHAB)'
                          : province.id === 'diyarbakir'
                          ? 'Diyarbakır Sur Yataklı Bağımlılık Rehabilitasyon Merkezi (REHAB)'
                          : 'Kayseri İncesu Yataklı Bağımlılık Rehabilitasyon Merkezi (REHAB)'}
                      </h4>
                      <span className="px-2.5 py-0.5 rounded-full bg-orange-600 text-white text-[10px] font-black">
                        50 Yatak
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      {province.id === 'bursa'
                        ? 'Nilüfer yerleşkesinde yatılı tedavi, arınma ve psikososyal rehabilitasyon birimi aktiftir.'
                        : province.id === 'diyarbakir'
                        ? 'Sur yerleşkesinde yatılı tedavi, arınma ve psikososyal rehabilitasyon birimi aktiftir.'
                        : 'İncesu yerleşkesinde yatılı tedavi, arınma ve psikososyal rehabilitasyon birimi aktiftir.'}
                    </p>
                    <div className="mt-3 flex items-center justify-between text-xs font-bold text-amber-900">
                      <span>Konum: {province.id === 'bursa' ? 'Nilüfer / Bursa' : province.id === 'diyarbakir' ? 'Sur / Diyarbakır' : 'İncesu / Kayseri'}</span>
                      <span className="text-orange-700 font-extrabold">%92 Doluluk</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 py-6 text-center">Bu ilde yataklı REHAB merkezi bulunmamaktadır (Bölgesel merkezlerden hizmet verilmektedir).</p>
                )}
              </div>
            )}

            {activeTab === 'genclik' && (
              <div className="space-y-3">
                {province.genclikCount > 0 ? (
                  <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-200">
                    <h4 className="font-extrabold text-slate-900 text-sm">Yeşilay Gençlik Merkezi</h4>
                    <p className="text-xs text-slate-600 mt-1">Gençlerin sosyal, kültürel ve sportif faaliyetler yürüttüğü akran merkezi.</p>
                    <div className="mt-3 flex items-center justify-between text-xs font-bold text-indigo-900">
                      <span>Aktif Gönüllü Genç: 840+</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-[10px]">Haftada 7 Gün Açık</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 py-6 text-center">Bu ilde gençlik merkezi bulunmamaktadır.</p>
                )}
              </div>
            )}

            {activeTab === 'tasinmaz' && (
              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-200 text-xs text-slate-700">
                  <h4 className="font-extrabold text-slate-900 text-sm mb-1">Kurumsal Taşınmaz Varlıkları ({province.tasinmazCount} Adet)</h4>
                  <p className="text-slate-600">İl genelinde Yeşilay mülkiyetinde bulunan hizmet binaları, lojmanlar ve arsa varlıkları.</p>
                </div>
              </div>
            )}

            {activeTab === 'bagis' && (
                <div className="space-y-4">
                  {/* 4 KPI Strip */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
                    <div className="p-3 rounded-xl bg-[#00473e] text-white">
                      <div className="text-[10px] font-semibold text-emerald-200">Toplam Bağış</div>
                      <div className="text-lg font-extrabold mt-0.5">{formatMillionsTL(bagisStats.toplamBagisM)}</div>
                      <div className="text-[10px] text-amber-300 mt-0.5">+%{bagisStats.yillikArtis} yıllık</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                      <div className="text-[10px] font-semibold text-slate-500">Bağışçı Sayısı</div>
                      <div className="text-lg font-extrabold text-slate-900 mt-0.5">{bagisStats.bagisciSayisi.toLocaleString('tr-TR')}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">{bagisStats.duzenliBagisci.toLocaleString('tr-TR')} düzenli</div>
                    </div>
                    <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/80">
                      <div className="text-[10px] font-semibold text-amber-800">Sponsorluk</div>
                      <div className="text-lg font-extrabold text-amber-900 mt-0.5">{formatMillionsTL(bagisStats.sponsorlukM)}</div>
                      <div className="text-[10px] text-amber-700 mt-0.5">{bagisStats.kurumsalSponsorSayisi} aktif kurum</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                      <div className="text-[10px] font-semibold text-slate-500">Öncü Kanal</div>
                      <div className="text-xs font-extrabold text-slate-900 mt-1.5 leading-snug">{bagisStats.topKanal}</div>
                      <div className="text-[10px] text-emerald-700 font-semibold mt-0.5">Seviye: {bagisStats.tier}</div>
                    </div>
                  </div>

                  {/* 2423 SMS Bağış Özeti */}
                  <div className="p-3.5 rounded-2xl bg-teal-50/75 border border-teal-200/80 flex flex-wrap items-center justify-between gap-3 tabular-nums">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0">
                        <MessageSquareText className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-[11px] font-extrabold text-teal-950">2423 SMS Bağış Hattı ({province.name})</div>
                        <div className="text-[11px] text-teal-800/80">
                          Gönderilen SMS adedi ve toplam TL karşılığı
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-[10px] font-semibold text-teal-700">Gönderilen SMS</div>
                        <div className="text-sm font-black text-teal-950">{bagisStats.smsAdedi.toLocaleString('tr-TR')} SMS</div>
                      </div>
                      <div className="h-7 w-px bg-teal-200" />
                      <div className="text-right">
                        <div className="text-[10px] font-semibold text-teal-700">Toplam TL Karşılığı</div>
                        <div className="text-sm font-black text-[#00473e]">{formatCurrencyTL(bagisStats.smsTutarTL)}</div>
                      </div>
                    </div>
                  </div>

                  {/* 6-Month Provincial Bağış Grafiği */}
                  <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                        <BarChart3 className="w-4 h-4 text-amber-600" />
                        <span>{province.name} 6 Aylık Bağış Grafiği</span>
                      </h4>
                      <span className="text-[11px] font-semibold text-slate-500">2026 İlk Yarı</span>
                    </div>
                    <div className="h-32 flex items-end gap-3 border-b border-slate-200 pb-1 px-2">
                      {bagisStats.aylikTrend.map((m) => (
                        <div key={m.label} className="flex-1 flex flex-col items-center justify-end h-full">
                          <span className="text-[10px] font-bold text-slate-700 tabular-nums mb-1">
                            {formatMillionsTL(m.tutarM)}
                          </span>
                          <div
                            className="w-full max-w-[38px] rounded-t-lg bg-gradient-to-t from-[#00473e] to-emerald-500"
                            style={{ height: `${Math.max(14, (m.tutarM / maxBar) * 78)}%` }}
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 px-2 pt-1.5">
                      {bagisStats.aylikTrend.map((m) => (
                        <div key={m.label} className="flex-1 text-center text-[11px] font-bold text-slate-500">
                          {m.label}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Kaynak Bileşimi */}
                  <div className="p-4 rounded-2xl bg-white border border-slate-200/80 space-y-2.5">
                    <h4 className="text-xs font-extrabold text-slate-800">Gelir Kaynağı Dağılımı</h4>
                    {bagisBreakdown.map((item) => {
                      const pct = Math.round((item.val / totalSum) * 100);
                      return (
                        <div key={item.label} className="space-y-1">
                          <div className="flex items-center justify-between text-xs tabular-nums">
                            <span className="font-semibold text-slate-700">{item.label}</span>
                            <span className="font-extrabold text-slate-900">
                              {formatMillionsTL(item.val)} <span className="text-slate-400 font-normal">(%{pct})</span>
                            </span>
                          </div>
                          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${item.color}`} style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
            )}

            {activeTab === 'malzeme_harcama' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                      <span className="text-[10px] font-bold text-emerald-800 uppercase block">Toplam Harcama</span>
                      <span className="text-base font-black text-emerald-950">{formatCurrencyTL(provinceMaterials.totalM)}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-blue-50 border border-blue-200">
                      <span className="text-[10px] font-bold text-blue-800 uppercase block">Malzeme Kalemi</span>
                      <span className="text-base font-black text-blue-950">{provinceMaterials.materials.length} Kalem</span>
                    </div>
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                      <span className="text-[10px] font-bold text-amber-800 uppercase block">Kapsanan Merkezler</span>
                      <span className="text-base font-black text-amber-950">Şube, YEDAM, REHAB</span>
                    </div>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                        <tr>
                          <th className="py-2.5 px-3">Merkez Türü</th>
                          <th className="py-2.5 px-3">Kategori</th>
                          <th className="py-2.5 px-3">Malzeme Adı</th>
                          <th className="py-2.5 px-3 text-right">Miktar / Birim</th>
                          <th className="py-2.5 px-3 text-right">Toplam (₺)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {provinceMaterials.materials.map((m, i) => (
                          <tr key={i} className="hover:bg-slate-50/60">
                            <td className="py-2.5 px-3 font-semibold text-slate-800">{m.merkezTuru}</td>
                            <td className="py-2.5 px-3">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-black ${
                                m.kategori === 'Gıda' ? 'bg-emerald-100 text-emerald-800' :
                                m.kategori === 'Kırtasiye' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                              }`}>
                                {m.kategori}
                              </span>
                            </td>
                            <td className="py-2.5 px-3 font-bold text-slate-900">{m.malzemeAdi}</td>
                            <td className="py-2.5 px-3 text-right font-semibold text-slate-700 tabular-nums">{m.miktar.toLocaleString('tr-TR')} {m.birim}</td>
                            <td className="py-2.5 px-3 text-right font-black text-emerald-800 tabular-nums">{formatCurrencyTL(m.miktar * m.birimFiyat)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
            )}
          </div>

          {/* Right Map / Photo Gallery Preview (5 cols) */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            {/* Şubeler Haritası / Yerleşke Görselleri */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200/90 shadow-sm space-y-4">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                {province.name} Yerleşke & Bina Görselleri ({provinceImages.length})
              </h3>

              {provinceImages.length > 0 ? (
                <div className="grid grid-cols-2 gap-3">
                  {provinceImages.slice(0, 4).map((img, idx) => (
                    <div
                      key={idx}
                      onClick={() => handleOpenLightbox(img.imageUrl)}
                      className="relative h-28 rounded-2xl overflow-hidden cursor-pointer group border border-slate-200 shadow-2xs"
                    >
                      <img
                        src={img.imageUrl}
                        alt={img.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-2">
                        <span className="text-[10px] text-white font-bold truncate">
                          {img.district || img.cityName}
                        </span>
                      </div>
                      <div className="absolute top-1.5 right-1.5 p-1 bg-black/60 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-xs text-slate-400">
                  Bu il için yüklenmiş özel bina görseli bulunmuyor.
                </div>
              )}
            </div>
          </div>
        </div>
        )}

      </div>

      {/* Lightbox Modal for Fullscreen Photos */}
      {lightboxIndex !== null && provinceImages.length > 0 && (
        <div 
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-60 bg-black/95 backdrop-blur-md flex flex-col items-center justify-between p-4 sm:p-6 animate-in fade-in duration-200"
        >
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="w-full max-w-5xl flex items-center justify-between text-white py-2"
          >
            <div>
              <h4 className="font-extrabold text-sm sm:text-base">
                {provinceImages[lightboxIndex]?.title || province.name}
              </h4>
              <p className="text-xs text-emerald-300">
                {provinceImages[lightboxIndex]?.district || province.name} Şube / YEDAM Yerleşkesi
              </p>
            </div>
            <button
              onClick={() => setLightboxIndex(null)}
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div 
            onClick={(e) => e.stopPropagation()} 
            className="relative flex-1 max-w-5xl w-full flex items-center justify-center py-2"
          >
            <img
              src={provinceImages[lightboxIndex]?.imageUrl}
              alt=""
              className="max-h-[75vh] max-w-full object-contain rounded-2xl shadow-2xl border border-white/10"
            />

            {provinceImages.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center border border-white/20 transition-all shadow-lg"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center border border-white/20 transition-all shadow-lg"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          <div 
            onClick={(e) => e.stopPropagation()} 
            className="w-full max-w-5xl flex items-center justify-center gap-2.5 pt-2 overflow-x-auto pb-2"
          >
            {provinceImages.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setLightboxIndex(idx)}
                className={`w-16 h-12 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                  idx === lightboxIndex
                    ? 'border-emerald-400 scale-105 shadow-lg'
                    : 'border-white/30 opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img.imageUrl} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
