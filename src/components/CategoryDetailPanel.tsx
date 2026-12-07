import React, { useState, useMemo } from 'react';
import { 
  Home, 
  MapPin, 
  HeartHandshake, 
  HeartPulse, 
  Gamepad2, 
  GraduationCap,
  Tent, 
  Building2, 
  X, 
  Search, 
  ExternalLink, 
  ChevronRight, 
  Activity, 
  Users, 
  CheckCircle2, 
  Calendar, 
  Award, 
  TrendingUp, 
  Phone, 
  Building, 
  ArrowUpRight,
  Filter,
  BarChart3,
  Layers,
  Sparkles,
  Camera,
  Maximize2,
  ChevronLeft,
  Eye,
  Globe,
  HandCoins,
  MessageSquareText,
} from 'lucide-react';
import { MainNavCategory, ProvinceData } from '../types';
import { TURKEY_PROVINCES, CAMP_CENTERS } from '../data/mockData';
import { getGencYesilayForProvince } from '../data/gencYesilayData';
import { getAggregatedYedamStats } from '../data/yedamDanisanData';
import { getDistrictsForProvince } from '../data/turkeyDistrictsData';
import {
  formatCurrencyTL,
  formatMillionsTL,
  getBagisNationalTotals,
  getBagisStatsForProvince,
  getDonationCampaigns,
  getDonationChannels,
  getMonthlyDonationSeries,
  getSmsKeywordCampaigns,
} from '../data/bagisSponsorlukData';
import {
  UYEF_COUNTRIES,
  UYEF_CONTINENT_ORDER,
  UYEF_FULL_NAME,
  UYEF_LOGO_URL,
  UYEF_SHORT_NAME,
  UyefContinent,
  getUyefCountryStats,
} from '../data/uyefCountriesData';
import { YedamDanisanVerileriPanel } from './YedamDanisanVerileriPanel';
import { KampIstatistikleriPanel } from './KampIstatistikleriPanel';
import { UyefOzetRaporPanel } from './UyefOzetRaporPanel';
import { 
  LOCATION_IMAGES, 
  PROVINCE_IMAGE_COUNTS, 
  filterLocationImages, 
  findLocationImage, 
  LocationImageItem 
} from '../data/locationImages';
import { useDataRandomizer } from '../context/RandomizerContext';

interface CategoryDetailPanelProps {
  category: MainNavCategory;
  onClose: () => void;
  onSelectProvince: (province: ProvinceData) => void;
  onOpenKampModal: (campId?: string) => void;
  onSelectUyefCountry?: (countryId: string) => void;
}

export const CategoryDetailPanel: React.FC<CategoryDetailPanelProps> = ({
  category,
  onClose,
  onSelectProvince,
  onOpenKampModal,
  onSelectUyefCountry,
}) => {
  const { randomSeed, randomVersion } = useDataRandomizer();
  const [activeTab, setActiveTab] = useState<'stats' | 'gallery' | 'list' | 'operations'>('stats');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegionFilter, setSelectedRegionFilter] = useState<string>('all');
  const [uyefSearch, setUyefSearch] = useState('');
  const [uyefContinent, setUyefContinent] = useState<UyefContinent | 'all'>('all');
  const [gallerySearch, setGallerySearch] = useState('');
  const [galleryRegionFilter, setGalleryRegionFilter] = useState<string>('all');
  const [galleryTypeFilter, setGalleryTypeFilter] = useState<'all' | 'sube' | 'yedam' | 'kamp'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  React.useEffect(() => {
    if (category === 'uyef' && (activeTab === 'gallery' || activeTab === 'list')) {
      setActiveTab('stats');
    }
  }, [category, activeTab]);

  // Metadata for the 7 categories
  const categoryConfig = useMemo(() => {
    switch (category) {
      case 'sube':
        return {
          title: 'Yeşilay Şube Teşkilatı ve Operasyonları',
          subtitle: 'Türkiye genelinde 81 ilde 120 şube ile saha çalışmaları, önleme eğitimleri ve gönüllü hareketleri.',
          icon: MapPin,
          themeColor: 'from-[#80305C] via-[#963E6D] to-[#682349]',
          badgeBg: 'bg-[#FBEAF2] text-[#80305C] border-[#D69AB7]',
          accentColor: '#80305C',
          countLabel: '120 Şube Binası',
          kpis: [
            { label: 'Kapsanan İl', value: '81 / 81', sub: 'Tüm Türkiye kapsama', icon: MapPin, trend: '%100' },
            { label: 'Aktif Şube', value: '120', sub: 'Bölge ve il şubeleri', icon: Building, trend: '+4 Yıllık' },
            { label: 'Kayıtlı Gönüllü', value: '2.850+', sub: 'Şube saha gönüllüleri', icon: Users, trend: '+18%' },
            { label: 'Faaliyet Başarısı', value: '%98.4', sub: 'Yıllık hedef gerçekleştirme', icon: Award, trend: 'Yüksek' },
          ],
        };
      case 'yedam': {
        const yedamNational = getAggregatedYedamStats();
        return {
          title: 'YEDAM - Yeşilay Danışmanlık Merkezleri',
          subtitle: 'Bağımlılara ve yakınlarına ücretsiz psikososyal destek, klinik terapi ve 115 Danışma Hattı hizmeti.',
          icon: HeartHandshake,
          themeColor: 'from-purple-600 to-indigo-700',
          badgeBg: 'bg-purple-100 text-purple-700 border-purple-200',
          accentColor: '#8b5cf6',
          countLabel: '114 Danışmanlık Merkezi',
          kpis: [
            {
              label: 'Toplam Danışan Sayısı',
              value: yedamNational.toplamDanisan.toLocaleString('tr-TR'),
              sub: '5 bağımlılık türü toplamı',
              icon: Users,
              trend: `${yedamNational.merkezSayisi} Merkez`,
            },
            {
              label: 'İlk Kez Başvuran',
              value: yedamNational.ilkKezBasvuran.toLocaleString('tr-TR'),
              sub: 'Yeni kayıtlı danışan',
              icon: Activity,
              trend: `%${yedamNational.ilkKezOrani.toFixed(1)}`,
            },
            { label: '115 Danışma Hattı', value: '145.000+', sub: 'Yıllık çağrı karşılama', icon: Phone, trend: '7/24 Ücretsiz' },
            { label: 'İyileşme Oranı', value: '%84.2', sub: 'Tedavi sonrası takip başarısı', icon: CheckCircle2, trend: 'Klinik Başarı' },
          ],
        };
      }
      case 'rehap':
        return {
          title: 'REHAB - Yataklı Bağımlılık Rehabilitasyon Merkezleri',
          subtitle: 'Arınma sonrası uzun dönemli yataklı psikososyal rehabilitasyon, mesleki atölyeler ve hayata dönüş.',
          icon: HeartPulse,
          themeColor: 'from-orange-600 to-amber-700',
          badgeBg: 'bg-orange-100 text-orange-700 border-orange-200',
          accentColor: '#ea580c',
          countLabel: '3 Yataklı Merkez (150 Yatak)',
          kpis: [
            { label: 'Yataklı Merkez', value: '3 Kampüs', sub: 'Bursa, İstanbul, Ankara', icon: Building, trend: '3 İlde' },
            { label: 'Toplam Yatak', value: '150 Yatak', sub: 'Tam teşekküllü konaklama', icon: Users, trend: 'Kapasite' },
            { label: 'Doluluk Oranı', value: '%88.5', sub: 'Yıl geneli ortalama', icon: TrendingUp, trend: 'Dinamik' },
            { label: 'Program Süresi', value: '6 - 9 Ay', sub: 'Kişiye özel iyileşme planı', icon: Calendar, trend: 'Kapsamlı' },
          ],
        };
      case 'genclik':
        return {
          title: 'Yeşilay Gençlik Merkezleri',
          subtitle: 'Gençlerin serbest zamanlarını verimli geçirdiği, teknoloji, sanat ve spor odaklı sağlıklı yaşam üsleri.',
          icon: Gamepad2,
          themeColor: 'from-indigo-600 to-blue-700',
          badgeBg: 'bg-indigo-100 text-indigo-700 border-indigo-200',
          accentColor: '#6366f1',
          countLabel: '6 Gençlik Merkezi',
          kpis: [
            { label: 'Gençlik Merkezi', value: '6 Merkez', sub: 'Metropol ve stratejik iller', icon: Gamepad2, trend: '+2 Yeni' },
            { label: 'Yıllık Ziyaretçi', value: '64.000+', sub: 'Genç ve üniversiteli', icon: Users, trend: '+28%' },
            { label: 'Atölye & Kulüp', value: '1.420+', sub: 'Akıl oyunları, robotik, sanat', icon: Sparkles, trend: 'Haftalık' },
            { label: 'Sosyal Alanlar', value: '12+ Alan', sub: 'Podcast, kütüphane, e-spor', icon: Layers, trend: 'Modern' },
          ],
        };
      case 'genc_yesilay':
        return {
          title: 'Genç Yeşilay — Üniversite Kulüpleri & Lise Temsilcilikleri',
          subtitle: '81 ilde 134 üniversite öğrenci topluluğu ve 2.450 lise Yeşilay kulübü ile kampüslerde ve okullarda bağımsız yaşam hareketi.',
          icon: GraduationCap,
          themeColor: 'from-lime-600 via-emerald-700 to-teal-800',
          badgeBg: 'bg-lime-100 text-lime-800 border-lime-200',
          accentColor: '#65a30d',
          countLabel: '2.584 Öğrenci Topluluğu & Kolu',
          kpis: [
            { label: 'Üniversite Kulüpleri', value: '134 Üniversite', sub: 'Aktif öğrenci topluluğu', icon: GraduationCap, trend: '81 İl' },
            { label: 'Lise Temsilcilikleri', value: '2.450 Lise', sub: 'Yeşilay Kulübü & Kolu', icon: Building, trend: '%100 Kapsama' },
            { label: 'Aktif Genç Yeşilaylı', value: '45.000+', sub: 'Üniversite & lise gönüllüsü', icon: Users, trend: '+24% Yıllık' },
            { label: 'Akran Eğitimi Formatörü', value: '3.850 Genç', sub: 'Sertifikalı akran eğitmeni', icon: Award, trend: 'Akredite' },
          ],
        };
      case 'kamp':
        return {
          title: 'Yeşilay Kamp Merkezleri',
          subtitle: 'Düzce Yaylagöl Uluslararası Kamp Merkezi ve Osmaniye Kamp Merkezi ile doğa, liderlik ve izcilik eğitimleri.',
          icon: Tent,
          themeColor: 'from-teal-600 to-emerald-800',
          badgeBg: 'bg-teal-100 text-teal-800 border-teal-200',
          accentColor: '#0d9488',
          countLabel: '2 Uluslararası Kampüs',
          kpis: [
            { label: 'Kamp Merkezi', value: '2 Uluslararası', sub: 'Düzce Yaylagöl & Osmaniye', icon: Tent, trend: '4 Mevsim' },
            { label: 'Konaklama Kapasitesi', value: '480 Yatak / 650 Çadır', sub: 'Eşzamanlı ağırlama', icon: Users, trend: 'Yüksek Kapasite' },
            { label: 'Yıllık Kampçı', value: '12.500+', sub: 'Genç, izci ve aileler', icon: Activity, trend: '+22%' },
            { label: 'Eğitim Modülleri', value: '24 Tematik Modül', sub: 'Detoks, survival, liderlik', icon: Award, trend: 'Akredite' },
          ],
        };
      case 'tasinmaz':
        return {
          title: 'Yeşilay Taşınmaz Varlıkları & Gayrimenkul Portföyü',
          subtitle: 'Türkiye genelinde Yeşilay faaliyetlerine tahsis edilmiş bina, arsa, tarihi konak ve operasyonel varlıklar.',
          icon: Building2,
          themeColor: 'from-blue-600 to-slate-800',
          badgeBg: 'bg-blue-100 text-blue-700 border-blue-200',
          accentColor: '#2563eb',
          countLabel: '243 Taşınmaz Varlık',
          kpis: [
            { label: 'Kayıtlı Taşınmaz', value: '243 Varlık', sub: 'Türkiye geneli portföy', icon: Building2, trend: '+15 Bu Yıl' },
            { label: 'Aktif Kullanım', value: '%94.2', sub: 'Hizmet ve merkez binası', icon: CheckCircle2, trend: 'Yüksek Verim' },
            { label: 'Tahsisli Mülkler', value: '112 Adet', sub: 'Kamu ve vakıf tahsisleri', icon: Layers, trend: 'Sözleşmeli' },
            { label: 'Vakıf Mülkiyeti', value: '84 Adet', sub: 'Doğrudan Yeşilay mülkü', icon: Award, trend: 'Öz Varlık' },
          ],
        };
      case 'bagis': {
        const bTotals = getBagisNationalTotals();
        return {
          title: 'Bağış ve Sponsorluk — Türkiye Geneli Kaynak & Grafik Analizi',
          subtitle: '81 il ve KKTC genelinde bireysel bağışlar, kurumsal destekler, stratejik sponsorluklar ve aylık bağış grafiği.',
          icon: HandCoins,
          themeColor: 'from-[#00473e] via-emerald-800 to-amber-700',
          badgeBg: 'bg-amber-100 text-amber-800 border-amber-200',
          accentColor: '#d97706',
          countLabel: `${formatMillionsTL(bTotals.toplamBagisM)} Toplam Kaynak`,
          kpis: [
            { label: 'Toplam Bağış & Sponsorluk', value: formatMillionsTL(bTotals.toplamBagisM), sub: '2026 toplam gelir hacmi', icon: HandCoins, trend: `+%${bTotals.yillikBuyume} Yıllık` },
            { label: 'Toplam Bağışçı', value: bTotals.toplamBagisci.toLocaleString('tr-TR'), sub: `${bTotals.duzenliBagisci.toLocaleString('tr-TR')} düzenli bağışçı`, icon: Users, trend: '81 İl + KKTC' },
            { label: 'Kurumsal Sponsorluk', value: formatMillionsTL(bTotals.sponsorlukToplamM), sub: `${bTotals.aktifSponsorSayisi} aktif stratejik sponsor`, icon: Award, trend: 'Sözleşmeli' },
            { label: 'Yıllık Hedef Gerçekleşme', value: `%${bTotals.hedefOrani}`, sub: `Hedef: ${formatMillionsTL(bTotals.hedefM)}`, icon: TrendingUp, trend: 'Güçlü Trend' },
          ],
        };
      }
      case 'uyef': {
        const totals = UYEF_COUNTRIES.reduce(
          (acc, c) => {
            const st = getUyefCountryStats(c, randomSeed);
            acc.representatives += st.representatives;
            acc.annualActivityVolume += st.annualActivityVolume;
            acc.volunteers += st.volunteers;
            acc.programs += st.programs;
            acc.annualReach += st.annualReach;
            return acc;
          },
          {
            representatives: 0,
            annualActivityVolume: 0,
            volunteers: 0,
            programs: 0,
            annualReach: 0,
          }
        );
        return {
          title: `${UYEF_SHORT_NAME} — ${UYEF_FULL_NAME}`,
          subtitle:
            '6 kıtada Yeşilay kuruluşunu tamamlamış 70 ülke ve özerk bölge temsilciliği ile küresel bağımlılıkla mücadele ağı.',
          icon: Globe,
          themeColor: 'from-[#013d32] via-teal-700 to-cyan-800',
          badgeBg: 'bg-cyan-100 text-cyan-800 border-cyan-200',
          accentColor: '#0891b2',
          countLabel: `${UYEF_COUNTRIES.length} Ülke / Bölge Temsilciliği`,
          kpis: [
            {
              label: 'Kuruluşu Tamamlanan',
              value: `${UYEF_COUNTRIES.length} Ülke`,
              sub: 'Kuruluş aralığı: 1920–2024',
              icon: Globe,
              trend: '6 Kıta',
            },
            {
              label: 'Toplam Temsilci Sayısı',
              value: totals.representatives.toLocaleString('tr-TR'),
              sub: 'Resmi ülke temsilcisi & delege',
              icon: Users,
              trend: `${UYEF_SHORT_NAME} Kadro`,
            },
            {
              label: 'Yıllık Faaliyet Hacmi',
              value: totals.annualActivityVolume.toLocaleString('tr-TR'),
              sub: 'Yıllık saha, eğitim & program',
              icon: Activity,
              trend: 'Faaliyet / Yıl',
            },
            {
              label: 'Yıllık Küresel Erişim',
              value: totals.annualReach.toLocaleString('tr-TR'),
              sub: `${totals.volunteers.toLocaleString('tr-TR')} gönüllü ağı`,
              icon: Award,
              trend: `${totals.programs} Program`,
            },
          ],
        };
      }
      default: // 'tumu'
        return {
          title: 'Yeşilay Türkiye Geneli Konsolide Tesis ve Hizmet Noktaları',
          subtitle: '81 ilde 120 Şube, 114 YEDAM, 3 REHAB Merkezi, 6 Gençlik Merkezi, 2 Kampüs ve 243 Taşınmaz Varlık.',
          icon: Home,
          themeColor: 'from-emerald-600 to-teal-800',
          badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          accentColor: '#10b981',
          countLabel: '245 Hizmet Noktası',
          kpis: [
            { label: 'Toplam Hizmet Noktası', value: '245 Tesis', sub: '81 il genelinde aktif', icon: Building, trend: '+12% Yıllık' },
            { label: 'Kapsanan İller', value: '81 / 81', sub: 'Tüm Türkiye coğrafyası', icon: MapPin, trend: '%100' },
            { label: 'Yıllık Doğrudan Temas', value: '380.000+', sub: 'Danışan, üye ve gönüllü', icon: Users, trend: '+16%' },
            { label: 'Toplumsal Erişim', value: '1.200.000+', sub: 'Eğitim ve farkındalık', icon: TrendingUp, trend: 'Sürekli' },
          ],
        };
    }
  }, [category, randomSeed]);

  // Filtered UYEF countries for directory grid
  const filteredUyefDirectory = useMemo(() => {
    const q = uyefSearch.trim().toLocaleLowerCase('tr-TR');
    return UYEF_COUNTRIES.filter((c) => {
      if (uyefContinent !== 'all' && c.continent !== uyefContinent) return false;
      if (q) {
        return (
          c.name.toLocaleLowerCase('tr-TR').includes(q) ||
          c.capital.toLocaleLowerCase('tr-TR').includes(q) ||
          c.continent.toLocaleLowerCase('tr-TR').includes(q)
        );
      }
      return true;
    });
  }, [uyefSearch, uyefContinent]);

  // Filter provinces list based on category and search query
  const filteredProvinces = useMemo(() => {
    let list = TURKEY_PROVINCES;

    // Filter by category type
    if (category === 'sube') {
      list = list.filter((p) => p.subeCount > 0);
    } else if (category === 'yedam') {
      list = list.filter((p) => p.yedamCount > 0);
    } else if (category === 'rehap') {
      list = list.filter((p) => p.rehapCount > 0);
    } else if (category === 'genclik') {
      list = list.filter((p) => p.genclikCount > 0);
    } else if (category === 'genc_yesilay') {
      list = [...list]
        .filter((p) => getGencYesilayForProvince(p.id).total > 0)
        .sort((a, b) => getGencYesilayForProvince(b.id).total - getGencYesilayForProvince(a.id).total);
    } else if (category === 'kamp') {
      list = list.filter((p) => (p.kampCount || 0) > 0);
    } else if (category === 'tasinmaz') {
      list = list.filter((p) => p.tasinmazCount > 0);
    } else if (category === 'bagis') {
      list = [...list].sort(
        (a, b) => getBagisStatsForProvince(b).toplamBagisM - getBagisStatsForProvince(a).toplamBagisM
      );
    }

    // Filter by Region
    if (selectedRegionFilter !== 'all') {
      list = list.filter((p) => p.region === selectedRegionFilter);
    }

    // Search query filter (matches province, region, plate, or any district name)
    if (searchQuery.trim()) {
      const q = searchQuery.toLocaleLowerCase('tr-TR').trim();
      list = list.filter((p) => {
        if (
          p.name.toLocaleLowerCase('tr-TR').includes(q) ||
          p.region.toLocaleLowerCase('tr-TR').includes(q) ||
          p.plate.toString().includes(q)
        ) {
          return true;
        }
        return getDistrictsForProvince(p.id).some((d) =>
          d.name.toLocaleLowerCase('tr-TR').includes(q)
        );
      });
    }

    void randomVersion;
    return list;
  }, [category, searchQuery, selectedRegionFilter, randomVersion]);

  // Unique regions
  const regions = useMemo(() => {
    const set = new Set(TURKEY_PROVINCES.map((p) => p.region));
    return Array.from(set);
  }, []);

  // Location images filtered for the gallery
  const galleryImages = useMemo(() => {
    let targetType: 'sube' | 'yedam' | 'kamp' | undefined = undefined;
    if (category === 'sube') {
      targetType = 'sube';
    } else if (category === 'yedam') {
      targetType = 'yedam';
    } else if (category === 'kamp') {
      targetType = 'kamp';
    } else if (galleryTypeFilter !== 'all') {
      targetType = galleryTypeFilter;
    }

    return filterLocationImages({
      type: targetType,
      region: galleryRegionFilter,
      search: gallerySearch
    });
  }, [category, galleryTypeFilter, galleryRegionFilter, gallerySearch]);

  const subeImagesCount = useMemo(() => LOCATION_IMAGES.filter((i) => i.type === 'sube').length, []);
  const yedamImagesCount = useMemo(() => LOCATION_IMAGES.filter((i) => i.type === 'yedam').length, []);
  const kampImagesCount = useMemo(() => LOCATION_IMAGES.filter((i) => i.type === 'kamp').length, []);
  const allImagesCount = LOCATION_IMAGES.length;

  const currentLightboxImage = lightboxIndex !== null && galleryImages[lightboxIndex] 
    ? galleryImages[lightboxIndex] 
    : null;

  const IconComponent = categoryConfig.icon;

  return (
    <div className="mt-4 bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Top Banner Header */}
      <div className={`bg-gradient-to-r ${categoryConfig.themeColor} text-white px-4 py-4 sm:px-6 sm:py-5 relative overflow-hidden`}>
        {/* Decorative background elements */}
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute right-40 bottom-0 w-32 h-32 bg-emerald-400/10 rounded-full blur-xl pointer-events-none" />

        <div className="relative z-10 flex items-start sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3 sm:gap-3.5 min-w-0">
            {category === 'uyef' ? (
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white p-1.5 flex items-center justify-center border border-emerald-200 shadow-md shrink-0">
                <img
                  src={UYEF_LOGO_URL}
                  alt={UYEF_SHORT_NAME}
                  className="w-full h-full object-contain"
                />
              </div>
            ) : (
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 shadow-inner shrink-0">
                <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
              </div>
            )}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-black uppercase tracking-wider bg-white/20 border border-white/25 whitespace-nowrap">
                  {categoryConfig.countLabel}
                </span>
                <span className="text-white/70 text-[11px] sm:text-xs font-medium">· Detaylı İstatistik Paneli</span>
              </div>
              <h3 className="text-base sm:text-xl font-extrabold tracking-tight text-white mt-1 leading-snug">
                {categoryConfig.title}
              </h3>
              <p className="text-xs sm:text-sm text-white/85 max-w-2xl mt-0.5 line-clamp-2 sm:line-clamp-none">
                {categoryConfig.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-black/20 hover:bg-black/35 text-white/90 hover:text-white transition-colors"
              title="Detay panelini gizle"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick KPI Metric Cards Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mt-4 sm:mt-5 relative z-10">
          {categoryConfig.kpis.map((kpi, idx) => {
            const KpiIcon = kpi.icon;
            return (
              <div
                key={idx}
                className="bg-white/12 backdrop-blur-md border border-white/20 rounded-2xl p-3 sm:p-3.5 hover:bg-white/18 transition-colors"
              >
                <div className="flex items-center justify-between mb-1.5 gap-1">
                  <span className="text-[10.5px] sm:text-[11px] font-semibold text-white/80 truncate">{kpi.label}</span>
                  <div className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center text-white shrink-0">
                    <KpiIcon className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="text-lg sm:text-xl font-black text-white tracking-tight tabular-nums">{kpi.value}</div>
                <div className="flex items-center justify-between text-[10px] text-white/70 mt-1">
                  <span className="truncate">{kpi.sub}</span>
                  <span className="font-bold text-white/90 shrink-0 ml-1">{kpi.trend}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="px-3.5 py-2.5 sm:px-6 sm:py-3 border-b border-slate-100 bg-slate-50/70 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto max-w-full pb-0.5 sm:pb-0">
          <button
            onClick={() => setActiveTab('stats')}
            className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'stats'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>
              {category === 'uyef' ? `Özet Rapor & 70 Ülke Grafikleri` : 'İstatistikler & Dağılımlar'}
            </span>
          </button>

          {category !== 'uyef' && (
            <>
              <button
                onClick={() => setActiveTab('gallery')}
                className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  activeTab === 'gallery'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <Camera className="w-3.5 h-3.5 text-amber-500" />
                <span>
                  {category === 'sube' 
                    ? `Şube Binaları (${subeImagesCount})` 
                    : category === 'yedam'
                    ? `YEDAM Merkezleri (${yedamImagesCount})`
                    : `Yerleşke Galerisi (${allImagesCount})`}
                </span>
              </button>

              <button
                onClick={() => setActiveTab('list')}
                className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  activeTab === 'list'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Tesis & İl Listesi ({filteredProvinces.length})</span>
              </button>
            </>
          )}

          <button
            onClick={() => setActiveTab('operations')}
            className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'operations'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Faaliyet & Hizmet Modeli</span>
          </button>
        </div>

        <div className="text-[11px] sm:text-xs text-slate-500 font-medium">
          {category === 'uyef' ? (
            <>
              Toplam <strong className="text-slate-800">{UYEF_COUNTRIES.length}</strong> ülke / özerk bölge temsilciliği aktiftir.
            </>
          ) : (
            <>
              Toplam <strong className="text-slate-800">{filteredProvinces.length}</strong> il bu kategori kapsamındadır.
            </>
          )}
        </div>
      </div>

      {/* Tab 1: İstatistikler & Dağılımlar */}
      {activeTab === 'stats' && (
        <div className="p-3.5 sm:p-6 space-y-5 sm:space-y-6">
          {category === 'yedam' && (
            <div className="space-y-5">
              {/* Comprehensive Başvuru ve Danışan Verileri */}
              <YedamDanisanVerileriPanel onSelectProvince={onSelectProvince} />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Staff and Team Breakdown */}
                <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/80">
                  <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Users className="w-4 h-4 text-purple-600" />
                    <span>YEDAM Klinik & Saha Kadrosu</span>
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200/60">
                      <span className="text-xs font-bold text-slate-700">Klinik Psikolog & Psikolojik Danışman</span>
                      <span className="text-xs font-extrabold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-lg border border-purple-200">
                        320+ Uzman
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200/60">
                      <span className="text-xs font-bold text-slate-700">Sosyal Hizmet Uzmanı</span>
                      <span className="text-xs font-extrabold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-lg border border-purple-200">
                        190+ Uzman
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200/60">
                      <span className="text-xs font-bold text-slate-700">115 Çağrı Karşılama Temsilcisi</span>
                      <span className="text-xs font-extrabold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-lg border border-purple-200">
                        65 Operatör
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200/60">
                      <span className="text-xs font-bold text-slate-700">Atölye ve Uğraşı Eğitmeni</span>
                      <span className="text-xs font-extrabold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-lg border border-purple-200">
                        85 Eğitmen
                      </span>
                    </div>
                  </div>
                </div>

                {/* Patient Satisfaction & Outcomes */}
                <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/80">
                  <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Award className="w-4 h-4 text-purple-600" />
                    <span>Klinik Başarı ve Memnuniyet</span>
                  </h4>
                  <div className="space-y-4">
                    <div className="text-center p-3 rounded-2xl bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200/60">
                      <div className="text-3xl font-black text-purple-800">%84.2</div>
                      <div className="text-xs font-bold text-purple-900 mt-0.5">Tedaviye Uyum ve İyileşme Başarısı</div>
                      <div className="text-[11px] text-purple-700/80 mt-1">12 aylık izlem protokolü sonrası remisyon</div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-center">
                      <div className="p-2.5 rounded-xl bg-white border border-slate-200/60">
                        <div className="text-base font-extrabold text-slate-800">%96.8</div>
                        <div className="text-[10px] text-slate-500 font-semibold">Danışan Memnuniyeti</div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white border border-slate-200/60">
                        <div className="text-base font-extrabold text-slate-800 tabular-nums">
                          {getAggregatedYedamStats().operasyon.aileGorusmeSayisi.toLocaleString('tr-TR')}
                        </div>
                        <div className="text-[10px] text-slate-500 font-semibold">Aile Görüşmesi (2026)</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {category === 'rehap' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-orange-50/60 rounded-2xl p-5 border border-orange-200/60">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-extrabold text-slate-800">Bursa REHAB Merkezi</h4>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-orange-100 text-orange-800">40 Yatak</span>
                </div>
                <p className="text-xs text-slate-600 mb-3">Doğal tarım ve sera alanları, spor salonu, ahşap atölyesi ve bireysel/grup terapi salonları ile donatılmıştır.</p>
                <div className="text-xs space-y-1.5 text-slate-700">
                  <div className="flex justify-between"><span>Yerleşke:</span><strong className="text-slate-900">Nilüfer / Bursa</strong></div>
                  <div className="flex justify-between"><span>Doluluk Oranı:</span><strong className="text-orange-700 font-extrabold">%92</strong></div>
                  <div className="flex justify-between"><span>Klinik Sorumlu:</span><strong className="text-slate-900">Uzm. Dr. Melis Kaya</strong></div>
                </div>
              </div>

              <div className="bg-orange-50/60 rounded-2xl p-5 border border-orange-200/60">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-extrabold text-slate-800">İstanbul REHAB Merkezi</h4>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-orange-100 text-orange-800">60 Yatak</span>
                </div>
                <p className="text-xs text-slate-600 mb-3">Orman içi geniş yerleşkesi, müzik ve resim atölyeleri, kütüphane ve iş edindirme birimleriyle en yüksek kapasiteli merkezdir.</p>
                <div className="text-xs space-y-1.5 text-slate-700">
                  <div className="flex justify-between"><span>Yerleşke:</span><strong className="text-slate-900">Beykoz / İstanbul</strong></div>
                  <div className="flex justify-between"><span>Doluluk Oranı:</span><strong className="text-orange-700 font-extrabold">%88</strong></div>
                  <div className="flex justify-between"><span>Klinik Sorumlu:</span><strong className="text-slate-900">Doç. Dr. Serdar Demir</strong></div>
                </div>
              </div>

              <div className="bg-orange-50/60 rounded-2xl p-5 border border-orange-200/60">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-extrabold text-slate-800">Ankara REHAB Merkezi</h4>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-orange-100 text-orange-800">50 Yatak</span>
                </div>
                <p className="text-xs text-slate-600 mb-3">İç Anadolu ve çevre illere hizmet veren hidroterapi, fitoterapi bahçesi ve mesleki sertifikasyon sınıflarına sahip kampüs.</p>
                <div className="text-xs space-y-1.5 text-slate-700">
                  <div className="flex justify-between"><span>Yerleşke:</span><strong className="text-slate-900">Gölbaşı / Ankara</strong></div>
                  <div className="flex justify-between"><span>Doluluk Oranı:</span><strong className="text-orange-700 font-extrabold">%85</strong></div>
                  <div className="flex justify-between"><span>Klinik Sorumlu:</span><strong className="text-slate-900">Uzm. Psk. Canan Özkan</strong></div>
                </div>
              </div>
            </div>
          )}

          {category === 'kamp' && (
            <div className="space-y-6">
              {/* Detaylı Kamp İstatistikleri ve Dağılımlar */}
              <KampIstatistikleriPanel onOpenKampModal={onOpenKampModal} />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {CAMP_CENTERS.map((camp) => (
                <div key={camp.id} className="bg-teal-50/50 rounded-2xl p-5 border border-teal-200/70 hover:border-teal-300 transition-colors">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <span data-no-randomize="true" className="text-[10px] font-black uppercase tracking-wider text-teal-800 bg-teal-100/80 px-2 py-0.5 rounded-md border border-teal-200">
                        {camp.city} · Plaka: {camp.plate}
                      </span>
                      <h4 className="text-base font-extrabold text-slate-900 mt-1">{camp.fullName}</h4>
                    </div>
                    <button
                      onClick={() => onOpenKampModal(camp.id)}
                      className="px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shrink-0 transition-colors"
                    >
                      Detaylı İncele
                    </button>
                  </div>

                  {/* Drone / Yerleşke Fotoğrafı Banner (Düzce Kampı için) */}
                  {camp.photos && camp.photos.length > 0 && (
                    <div 
                      onClick={() => onOpenKampModal(camp.id)}
                      className="relative h-44 rounded-xl overflow-hidden mb-3.5 group cursor-pointer border border-teal-200/80 shadow-2xs"
                    >
                      <img
                        src={camp.imageUrl || camp.photos[0]}
                        alt={camp.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                        <span className="px-2.5 py-0.5 rounded-full bg-teal-600/90 text-white text-[10px] font-black tracking-wide flex items-center gap-1 shadow-sm">
                          <Camera className="w-3 h-3" /> {camp.photos.length} Drone / Doğa Görseli
                        </span>
                      </div>
                      <div className="absolute top-2.5 right-2.5 p-1 bg-black/50 text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </div>
                      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white">
                        <span className="text-[11px] font-bold line-clamp-1">
                          DJI Drone Kuşbakışı Çekimi · Yaylagöl Havzası
                        </span>
                        <span className="text-[10px] text-teal-200 font-bold underline decoration-teal-400">
                          Galeriyi İncele
                        </span>
                      </div>
                    </div>
                  )}

                  <p className="text-xs text-slate-600 line-clamp-2 mb-3">{camp.aciklama}</p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs mb-3">
                    <div className="p-2 rounded-xl bg-white border border-teal-100">
                      <span className="text-[10px] text-slate-500 font-semibold block">Yataklı Konaklama</span>
                      <strong className="text-slate-900 font-black">{camp.capacity} Kişi</strong>
                    </div>
                    <div className="p-2 rounded-xl bg-white border border-teal-100">
                      <span className="text-[10px] text-slate-500 font-semibold block">Çadırlı Alan</span>
                      <strong className="text-slate-900 font-black">{camp.tentCapacity} Çadır</strong>
                    </div>
                    <div className="p-2 rounded-xl bg-white border border-teal-100 col-span-2 sm:col-span-1">
                      <span className="text-[10px] text-slate-500 font-semibold block">Toplam Alan</span>
                      <strong className="text-slate-900 font-bold truncate block">{camp.totalArea.split('(')[0]}</strong>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-600 flex items-center justify-between border-t border-teal-100 pt-2">
                    <span><strong>Koordinatör:</strong> {camp.koordinator}</span>
                    <span><strong>İletişim:</strong> {camp.iletisim.split('·')[0]}</span>
                  </div>
                </div>
              ))}
              </div>
            </div>
          )}

          {category === 'genclik' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: 'İstanbul Fatih Gençlik Merkezi', city: 'İstanbul', visits: '18.400+', clubs: 'Robotik, E-spor, Kitap Kafe, Podcast Stüdyosu' },
                { name: 'Ankara Kızılay Gençlik Merkezi', city: 'Ankara', visits: '14.200+', clubs: 'Akıl Oyunları, Girişimcilik, Münazara Kulübü' },
                { name: 'İzmir Alsancak Gençlik Merkezi', city: 'İzmir', visits: '11.800+', clubs: 'Doğa Sporları Kulübü, Müzik & Ritim Atölyesi' },
                { name: 'Bursa Yıldırım Gençlik Merkezi', city: 'Bursa', visits: '8.600+', clubs: 'Geleneksel Okçuluk, Sağlıklı Beslenme Atölyesi' },
                { name: 'Konya Selçuklu Gençlik Merkezi', city: 'Konya', visits: '6.400+', clubs: 'Genç Gönüllülük Akademisi, Kodlama Atölyesi' },
                { name: 'Diyarbakır Sur Gençlik Merkezi', city: 'Diyarbakır', visits: '5.100+', clubs: 'Satranç, Tiyatro ve Kültür Kulübü' },
              ].map((g, i) => (
                <div key={i} className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100 hover:border-indigo-300 transition-colors">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-black uppercase text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-md">
                      {g.city}
                    </span>
                    <span className="text-[11px] font-bold text-indigo-900">{g.visits} Ziyaretçi</span>
                  </div>
                  <h5 className="text-xs font-black text-slate-900">{g.name}</h5>
                  <p className="text-[11px] text-slate-600 mt-2"><strong>Aktif Kulüpler:</strong> {g.clubs}</p>
                </div>
              ))}
            </div>
          )}

          {category === 'genc_yesilay' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Öne Çıkan Üniversite Genç Yeşilay Kulüpleri */}
                <div className="bg-lime-50/50 rounded-2xl p-5 border border-lime-200/70">
                  <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-lime-700" />
                    <span>Öne Çıkan Üniversite Genç Yeşilay Toplulukları (134 Üniversite)</span>
                  </h4>
                  <div className="space-y-2 text-xs">
                    {[
                      { code: 'GK-01', name: 'İstanbul Üniversitesi Genç Yeşilay Kulübü', city: 'İstanbul', members: '840 Üye', projects: '6 Proje' },
                      { code: 'GK-02', name: 'ODTÜ Genç Yeşilay Topluluğu', city: 'Ankara', members: '620 Üye', projects: '4 Proje' },
                      { code: 'GK-03', name: 'Ege Üniversitesi Genç Yeşilay Kulübü', city: 'İzmir', members: '540 Üye', projects: '5 Proje' },
                      { code: 'GK-04', name: 'Uludağ Üniversitesi Genç Yeşilay Kulübü', city: 'Bursa', members: '480 Üye', projects: '3 Proje' },
                      { code: 'GK-05', name: 'Selçuk Üniversitesi Genç Yeşilay Kulübü', city: 'Konya', members: '510 Üye', projects: '4 Proje' },
                    ].map((club) => (
                      <div key={club.code} className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-lime-100">
                        <div className="min-w-0 pr-2">
                          <span className="text-[10px] font-bold text-slate-400 mr-1.5">{club.code}</span>
                          <span className="font-bold text-slate-900">{club.name}</span>
                          <span className="text-[10px] text-slate-500 ml-1.5">· {club.city}</span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-extrabold text-emerald-700">{club.members}</span>
                          <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-bold text-[10px]">{club.projects}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bölgesel Üniversite & Lise Temsilcilik Dağılımı */}
                <div className="bg-purple-50/40 rounded-2xl p-5 border border-purple-100">
                  <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Building className="w-4 h-4 text-purple-600" />
                    <span>En Yüksek Yoğunluklu İller (Üniversite & Lise Kolu)</span>
                  </h4>
                  <div className="space-y-2.5">
                    {TURKEY_PROVINCES
                      .map((p) => ({ prov: p, stats: getGencYesilayForProvince(p.id) }))
                      .sort((a, b) => b.stats.total - a.stats.total)
                      .slice(0, 6)
                      .map(({ prov, stats }) => (
                        <div
                          key={prov.id}
                          onClick={() => onSelectProvince(prov)}
                          className="p-2.5 rounded-xl bg-white border border-purple-100 hover:border-lime-500 cursor-pointer transition-colors"
                        >
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="font-extrabold text-slate-900">{prov.name}</span>
                            <div className="flex items-center gap-2">
                              <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-extrabold text-[10px]">
                                {stats.uniCount} Üniversite
                              </span>
                              <span className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 font-extrabold text-[10px]">
                                {stats.liseCount} Lise
                              </span>
                            </div>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-lime-500 to-emerald-600 rounded-full"
                              style={{ width: `${Math.min(100, Math.round((stats.total / 335) * 100))}%` }}
                            />
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {category === 'sube' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-[#FBEAF2]/70 rounded-2xl p-5 border border-[#E6C0D3]">
                <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#80305C]" />
                  <span>Bölge Koordinatörlükleri</span>
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between p-2 rounded-xl bg-white border border-[#E6C0D3]">
                    <span>Marmara Bölge Koordinatörlüğü</span>
                    <strong className="text-[#80305C] font-extrabold">34 Şube</strong>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-white border border-[#E6C0D3]">
                    <span>İç Anadolu Bölge Koordinatörlüğü</span>
                    <strong className="text-[#80305C] font-extrabold">21 Şube</strong>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-white border border-[#E6C0D3]">
                    <span>Ege Bölge Koordinatörlüğü</span>
                    <strong className="text-[#80305C] font-extrabold">18 Şube</strong>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-white border border-[#E6C0D3]">
                    <span>Akdeniz & Karadeniz Koordinatörlükleri</span>
                    <strong className="text-[#80305C] font-extrabold">29 Şube</strong>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-white border border-[#E6C0D3]">
                    <span>Doğu & Güneydoğu Anadolu</span>
                    <strong className="text-[#80305C] font-extrabold">18 Şube</strong>
                  </div>
                </div>
              </div>

              <div className="bg-[#FBEAF2]/70 rounded-2xl p-5 border border-[#E6C0D3]">
                <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#80305C]" />
                  <span>Saha Gönüllü Temsilcilikleri</span>
                </h4>
                <p className="text-xs text-slate-600 mb-3">Şubelerimiz bünyesinde mahalle, üniversite kulüpleri ve ilçe temsilcilikleri aracılığıyla 2.850 aktif saha gönüllüsü görev yapmaktadır.</p>
                <div className="grid grid-cols-2 gap-2 text-center text-xs">
                  <div className="p-2.5 rounded-xl bg-white border border-[#E6C0D3]">
                    <div className="text-lg font-black text-[#80305C]">142</div>
                    <div className="text-[10px] text-slate-500 font-semibold">Üniversite Kulübü</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-[#E6C0D3]">
                    <div className="text-lg font-black text-[#80305C]">480+</div>
                    <div className="text-[10px] text-slate-500 font-semibold">İlçe & Mahalle Temsilciliği</div>
                  </div>
                </div>
              </div>

              <div className="bg-[#FBEAF2]/70 rounded-2xl p-5 border border-[#E6C0D3]">
                <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#80305C]" />
                  <span>Yıllık Saha Faaliyetleri</span>
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-[#E6C0D3]">
                    <span>Okul Ziyareti ve Akran Eğitimi:</span>
                    <strong className="text-slate-800">4.120 Okul</strong>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#E6C0D3]">
                    <span>Yeşilay Haftası Etkinlikleri:</span>
                    <strong className="text-slate-800">81 İl Eşzamanlı</strong>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#E6C0D3]">
                    <span>Sağlıklı Yaşam Yürüyüşleri:</span>
                    <strong className="text-slate-800">125+ Etkinlik</strong>
                  </div>
                  <div className="flex justify-between py-1">
                    <span>Esnaf & Kurum Ziyaretleri:</span>
                    <strong className="text-slate-800">18.500+ Ziyaret</strong>
                  </div>
                </div>
              </div>
            </div>
          )}

          {category === 'tasinmaz' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-blue-50/50 rounded-2xl p-5 border border-blue-100">
                <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-blue-600" />
                  <span>Kullanım Türüne Göre Dağılım</span>
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between p-2 rounded-xl bg-white border border-blue-100">
                    <span>Şube Hizmet Binaları</span>
                    <strong className="text-blue-700 font-bold">120 Bina (%49)</strong>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-white border border-blue-100">
                    <span>YEDAM Tesisleri</span>
                    <strong className="text-blue-700 font-bold">68 Tesis (%28)</strong>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-white border border-blue-100">
                    <span>Gençlik ve Eğitim Alanları</span>
                    <strong className="text-blue-700 font-bold">36 Alan (%15)</strong>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-white border border-blue-100">
                    <span>İdari & Sosyal Tesisler</span>
                    <strong className="text-blue-700 font-bold">19 Mülk (%8)</strong>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50/50 rounded-2xl p-5 border border-blue-100">
                <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-blue-600" />
                  <span>Hukuki Mülkiyet Durumu</span>
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-white border border-blue-100">
                    <div className="flex justify-between font-bold text-slate-800 mb-0.5">
                      <span>Tahsisli Kamu Mülkleri</span>
                      <span className="text-blue-700 font-extrabold">112 Mülk</span>
                    </div>
                    <p className="text-[11px] text-slate-500">Milli Emlak, Belediyeler ve Vakıflar Genel Müdürlüğü tahsisleri.</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-blue-100">
                    <div className="flex justify-between font-bold text-slate-800 mb-0.5">
                      <span>Vakıf Öz Mülkiyeti</span>
                      <span className="text-blue-700 font-extrabold">84 Mülk</span>
                    </div>
                    <p className="text-[11px] text-slate-500">Tapusu Türkiye Yeşilay Vakfı ve Cemiyeti üzerine tescilli varlıklar.</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-blue-100">
                    <div className="flex justify-between font-bold text-slate-800 mb-0.5">
                      <span>Şartlı Bağış ve İntifa</span>
                      <span className="text-blue-700 font-extrabold">47 Mülk</span>
                    </div>
                    <p className="text-[11px] text-slate-500">Hayırsever bağışçıların şartlı kullanımına sunduğu yapılar.</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50/50 rounded-2xl p-5 border border-blue-100">
                <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Award className="w-4 h-4 text-blue-600" />
                  <span>Tarihi ve Tescilli Konaklar</span>
                </h4>
                <p className="text-xs text-slate-600 mb-3">Yeşilay portföyünde yer alan 18 tarihi tescilli konak ve kültür varlığı, aslına uygun restore edilerek YEDAM ve Gençlik Merkezi olarak yaşatılmaktadır.</p>
                <div className="p-3 rounded-xl bg-gradient-to-br from-blue-100/60 to-indigo-100/60 border border-blue-200">
                  <div className="text-xs font-bold text-blue-900">Sepetçiler Kasrı (Genel Merkez)</div>
                  <div className="text-[11px] text-blue-700 mt-0.5">Sarayburnu / Tarihi Yarımada · 1643 yılında inşa edilmiş Osmanlı mirası.</div>
                </div>
              </div>
            </div>
          )}

          {category === 'bagis' && (() => {
            const monthly = getMonthlyDonationSeries();
            const channels = getDonationChannels();
            const campaigns = getDonationCampaigns();
            const smsKeywords = getSmsKeywordCampaigns();
            const bagisTotals = getBagisNationalTotals();
            const maxVal = Math.max(...monthly.map((m) => m.toplamM), 10);

            return (
              <div className="space-y-5">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  {/* 12-Month Bağış Grafiği */}
                  <div className="lg:col-span-7 bg-slate-50/70 rounded-2xl p-5 border border-slate-200/80">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div>
                        <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
                          <BarChart3 className="w-4 h-4 text-amber-600" />
                          <span>2026 Aylık Bağış ve Sponsorluk Grafiği (Milyon ₺)</span>
                        </h4>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Bireysel, kurumsal bağış ve sponsorluk toplamlarının aylık dağılımı
                        </p>
                      </div>
                      <div className="flex items-center gap-3 text-[10.5px] font-semibold text-slate-600">
                        <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-emerald-600 inline-block" /> Bireysel</span>
                        <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-sky-600 inline-block" /> Kurumsal</span>
                        <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-amber-500 inline-block" /> Sponsorluk</span>
                      </div>
                    </div>

                    <div className="h-44 flex items-end gap-1.5 sm:gap-2 border-b border-slate-200 pb-1 px-1">
                      {monthly.map((pt) => {
                        const barH = Math.max(8, (pt.toplamM / maxVal) * 100);
                        const bPct = (pt.bireyselM / Math.max(0.1, pt.toplamM)) * 100;
                        const kPct = (pt.kurumsalM / Math.max(0.1, pt.toplamM)) * 100;
                        const sPct = Math.max(0, 100 - bPct - kPct);
                        return (
                          <div key={pt.month} className="flex-1 flex flex-col items-center justify-end h-full group">
                            <span className="text-[9.5px] font-bold text-slate-600 tabular-nums mb-1">
                              {pt.toplamM.toFixed(0)}
                            </span>
                            <div
                              style={{ height: `${barH * 0.82}%` }}
                              className="w-full max-w-[26px] rounded-t-md overflow-hidden flex flex-col justify-end shadow-2xs"
                              title={`${pt.month}: ${formatMillionsTL(pt.toplamM)} (Bireysel ${pt.bireyselM}M · Kurumsal ${pt.kurumsalM}M · Sponsorluk ${pt.sponsorlukM}M)`}
                            >
                              <div style={{ height: `${sPct}%` }} className="bg-amber-500 w-full" />
                              <div style={{ height: `${kPct}%` }} className="bg-sky-600 w-full" />
                              <div style={{ height: `${bPct}%` }} className="bg-emerald-600 w-full" />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2 px-1 pt-1.5">
                      {monthly.map((pt) => (
                        <div key={pt.month} className="flex-1 text-center text-[10px] font-bold text-slate-500">
                          {pt.shortMonth}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bağış Kanalları */}
                  <div className="lg:col-span-5 bg-amber-50/40 rounded-2xl p-5 border border-amber-200/70">
                    <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-2">
                      <HandCoins className="w-4 h-4 text-amber-600" />
                      <span>Bağış Kanalları Pay Dağılımı</span>
                    </h4>
                    <div className="space-y-2.5">
                      {channels.map((ch) => (
                        <div key={ch.id} className="space-y-1">
                          <div className="flex items-center justify-between text-[11px] gap-2">
                            <span className="font-semibold text-slate-700 truncate">{ch.name}</span>
                            <span className="font-extrabold text-slate-900 tabular-nums shrink-0">
                              {formatMillionsTL(ch.tutarM)} <span className="text-slate-400 font-normal">(%{ch.payOrani})</span>
                            </span>
                          </div>
                          <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-amber-100">
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${Math.min(100, ch.payOrani * 3.1)}%`, backgroundColor: ch.color }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 2423 SMS Bağış İstatistikleri & Toplam TL Karşılığı */}
                <div className="bg-teal-50/50 rounded-2xl p-4 sm:p-5 border border-teal-200/80 space-y-3.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-xs font-black text-teal-950 uppercase tracking-wider flex items-center gap-2">
                        <MessageSquareText className="w-4 h-4 text-teal-700" />
                        <span>2423 SMS Bağış İstatistikleri ve TL Karşılığı</span>
                      </h4>
                      <p className="text-[11px] text-teal-800/80 mt-0.5">
                        Anahtar kelimelere göre gönderilen SMS adetleri, tahsilat oranı ve toplam bağış tutarı
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 tabular-nums">
                      <span className="px-2.5 py-1 rounded-lg bg-white border border-teal-200 text-xs font-extrabold text-teal-900">
                        {bagisTotals.toplamSmsAdedi.toLocaleString('tr-TR')} Gönderilen SMS
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-[#00473e] text-white text-xs font-extrabold">
                        Toplam {formatCurrencyTL(bagisTotals.toplamSmsTutarTL)}
                      </span>
                      <span className="px-2 py-1 rounded-lg bg-teal-100 text-teal-900 text-[11px] font-bold">
                        Ort. ₺{bagisTotals.ortalamaSmsTL} · Tahsilat %{bagisTotals.smsBasariOrani}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 tabular-nums">
                    {smsKeywords.map((kw) => (
                      <div key={kw.id} className="bg-white rounded-xl p-3 border border-teal-100 flex flex-col justify-between gap-1.5">
                        <div className="flex items-center justify-between text-[10.5px]">
                          <span data-no-randomize="true" className="font-mono font-black text-slate-900 flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: kw.color }} />
                            {kw.anahtarKelime}
                          </span>
                          <span className="font-bold text-slate-500">₺{kw.birimTutarTL}/SMS</span>
                        </div>
                        <div className="text-sm font-black text-teal-800">
                          {kw.gonderilenSms.toLocaleString('tr-TR')} <span className="text-[10px] font-bold text-slate-500">SMS</span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-100">
                          <strong className="text-[#00473e]">{formatCurrencyTL(kw.toplamTutarTL)}</strong>
                          <span className="text-emerald-700 font-bold">+%{kw.yillikArtis}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Aktif Kampanya Özetleri */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {campaigns.slice(0, 6).map((cmp) => (
                    <div key={cmp.id} className="bg-white rounded-xl p-3.5 border border-slate-200/80 flex flex-col justify-between gap-2">
                      <div className="flex items-center justify-between gap-2 text-[10.5px]">
                        <span className="font-semibold text-slate-500">{cmp.kategori}</span>
                        <span className="font-bold text-emerald-700 tabular-nums">%{cmp.gerceklesmeOrani}</span>
                      </div>
                      <div className="text-xs font-extrabold text-slate-900 leading-snug">{cmp.ad}</div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${cmp.gerceklesmeOrani >= 100 ? 'bg-emerald-600' : 'bg-amber-500'}`}
                          style={{ width: `${Math.min(100, cmp.gerceklesmeOrani)}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 tabular-nums">
                        <strong className="text-[#00473e]">{formatMillionsTL(cmp.toplananM)}</strong>
                        <span>Hedef {formatMillionsTL(cmp.hedefM)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          {category === 'uyef' && (
            <div className="space-y-6">
              {/* Comprehensive UYEF Summary Graphical Reporting Panel */}
              <UyefOzetRaporPanel
                onSelectUyefCountry={onSelectUyefCountry}
                selectedContinent={uyefContinent}
                onContinentChange={setUyefContinent}
              />

              {/* Continent Distribution Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {UYEF_CONTINENT_ORDER.map((cont) => {
                  const count = UYEF_COUNTRIES.filter((c) => c.continent === cont).length;
                  const pct = Math.round((count / UYEF_COUNTRIES.length) * 100);
                  const isActiveCont = uyefContinent === cont;
                  return (
                    <button
                      key={cont}
                      type="button"
                      onClick={() => setUyefContinent(isActiveCont ? 'all' : cont)}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        isActiveCont
                          ? 'bg-cyan-700 text-white border-cyan-800 shadow-md'
                          : 'bg-cyan-50/50 hover:bg-cyan-50 text-slate-800 border-cyan-200/70'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span
                          className={`text-[10.5px] font-extrabold uppercase tracking-wider ${
                            isActiveCont ? 'text-cyan-100' : 'text-cyan-700'
                          }`}
                        >
                          {cont}
                        </span>
                        <span
                          className={`text-[10px] font-black px-1.5 py-0.5 rounded-md tabular-nums ${
                            isActiveCont ? 'bg-white/20 text-white' : 'bg-white text-cyan-800'
                          }`}
                        >
                          %{pct}
                        </span>
                      </div>
                      <div className="text-2xl font-black tabular-nums">{count}</div>
                      <div
                        className={`text-[10px] font-semibold mt-0.5 ${
                          isActiveCont ? 'text-cyan-100/90' : 'text-slate-500'
                        }`}
                      >
                        Ülke / Bölge
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Search & Filter Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-3 sm:p-3.5 rounded-2xl border border-slate-200/80">
                <div className="relative w-full sm:flex-1 sm:min-w-[220px]">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={uyefSearch}
                    onChange={(e) => setUyefSearch(e.target.value)}
                    placeholder="70 ülke içinde ara (ülke, başkent, kıta)..."
                    className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/25 focus:border-cyan-600"
                  />
                  {uyefSearch && (
                    <button
                      type="button"
                      onClick={() => setUyefSearch('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setUyefContinent('all')}
                    className={`px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold transition-colors cursor-pointer ${
                      uyefContinent === 'all'
                        ? 'bg-[#00473e] text-white'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Tüm Ülkeler ({UYEF_COUNTRIES.length})
                  </button>
                  <span
                    title={UYEF_FULL_NAME}
                    className="text-[11px] font-bold text-slate-500 px-2 cursor-help"
                  >
                    Gösterilen: <strong className="text-slate-900">{filteredUyefDirectory.length}</strong> · Haritada görmek için ülkeye tıklayın
                  </span>
                </div>
              </div>

              {/* 70-Country Directory Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-h-[460px] overflow-y-auto pr-1">
                {filteredUyefDirectory.map((country) => {
                  const st = getUyefCountryStats(country, randomSeed);
                  return (
                    <button
                      key={country.id}
                      type="button"
                      onClick={() => onSelectUyefCountry?.(country.id)}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer group flex flex-col justify-between ${
                        country.isHeadquarters
                          ? 'bg-gradient-to-br from-emerald-50 to-amber-50/70 border-amber-300 hover:border-emerald-600 shadow-xs'
                          : 'bg-white hover:bg-cyan-50/50 border-slate-200 hover:border-cyan-500 shadow-2xs'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`w-7 h-7 rounded-full bg-white p-0.5 flex items-center justify-center shrink-0 border ${
                              country.isHeadquarters
                                ? 'border-amber-400 ring-1 ring-[#00473e]'
                                : 'border-emerald-200 group-hover:border-emerald-500 transition-colors'
                            }`}
                          >
                            <img
                              src={UYEF_LOGO_URL}
                              alt={UYEF_SHORT_NAME}
                              className="w-full h-full object-contain"
                            />
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-black text-slate-900 group-hover:text-cyan-800 truncate">
                              {country.name}
                            </div>
                            <div className="text-[10px] font-semibold text-slate-500 truncate">
                              {country.capital} · {country.continent}
                            </div>
                          </div>
                        </div>
                        <span
                          data-no-randomize="true"
                          className="text-[10px] font-extrabold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded tabular-nums shrink-0"
                        >
                          {st.foundingYear}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 text-[10px] py-1.5 border-t border-slate-100 tabular-nums">
                        <div className="text-slate-600 font-semibold">
                          Temsilci:{' '}
                          <strong className="text-cyan-800 font-extrabold">
                            {st.representatives}
                          </strong>
                        </div>
                        <div className="text-slate-600 font-semibold text-right">
                          Faaliyet:{' '}
                          <strong className="text-emerald-800 font-extrabold">
                            {st.annualActivityVolume.toLocaleString('tr-TR')}/yıl
                          </strong>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[10.5px] pt-1.5 border-t border-slate-100">
                        <span className="font-bold text-slate-500 tabular-nums">
                          {st.volunteers.toLocaleString('tr-TR')} Gönüllü
                        </span>
                        <span className="font-extrabold text-cyan-700 flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                          <span>Haritada Gör</span>
                          <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {category === 'tumu' && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100">
                <div className="text-2xl font-black text-emerald-800">120</div>
                <div className="text-xs font-bold text-slate-800 mt-0.5">Şube Binası</div>
                <div className="text-[11px] text-slate-500 mt-1">81 ilde teşkilat ve temsilcilik ağı</div>
              </div>
              <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100">
                <div className="text-2xl font-black text-purple-800">114</div>
                <div className="text-xs font-bold text-slate-800 mt-0.5">YEDAM Merkezi</div>
                <div className="text-[11px] text-slate-500 mt-1">Ücretsiz psikososyal terapi</div>
              </div>
              <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-100">
                <div className="text-2xl font-black text-orange-800">3</div>
                <div className="text-xs font-bold text-slate-800 mt-0.5">REHAB Kampüsü</div>
                <div className="text-[11px] text-slate-500 mt-1">150 yataklı arınma ve iyileşme</div>
              </div>
              <div className="p-4 rounded-2xl bg-teal-50/60 border border-teal-100">
                <div className="text-2xl font-black text-teal-800">2</div>
                <div className="text-xs font-bold text-slate-800 mt-0.5">Uluslararası Kampüs</div>
                <div className="text-[11px] text-slate-500 mt-1">Düzce Yaylagöl & Osmaniye</div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab: Fotoğraf Galerisi & Yerleşkeler */}
      {activeTab === 'gallery' && (
        <div className="p-3.5 sm:p-6 space-y-4 sm:space-y-5 animate-in fade-in duration-200">
          {/* Top Filter & Search Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-3 sm:p-4 rounded-2xl border border-slate-200/80">
            <div className="relative w-full sm:flex-1 sm:min-w-[240px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="İl, ilçe veya bina adına göre fotoğraf ara..."
                value={gallerySearch}
                onChange={(e) => setGallerySearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium text-slate-800 placeholder-slate-400 shadow-2xs"
              />
              {gallerySearch && (
                <button
                  onClick={() => setGallerySearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Type selector if viewing general or all */}
            {category === 'tumu' && (
              <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200 text-xs shadow-2xs overflow-x-auto max-w-full">
                <button
                  onClick={() => setGalleryTypeFilter('all')}
                  className={`px-3 py-1 rounded-lg font-bold transition-colors whitespace-nowrap shrink-0 ${
                    galleryTypeFilter === 'all'
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Tümü ({allImagesCount})
                </button>
                <button
                  onClick={() => setGalleryTypeFilter('sube')}
                  className={`px-3 py-1 rounded-lg font-bold transition-colors ${
                    galleryTypeFilter === 'sube'
                      ? 'bg-[#80305C] text-white'
                      : 'text-slate-600 hover:bg-[#FBEAF2]/70 hover:text-[#80305C]'
                  }`}
                >
                  Şube ({subeImagesCount})
                </button>
                <button
                  onClick={() => setGalleryTypeFilter('yedam')}
                  className={`px-3 py-1 rounded-lg font-bold transition-colors ${
                    galleryTypeFilter === 'yedam'
                      ? 'bg-purple-600 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  YEDAM ({yedamImagesCount})
                </button>
                <button
                  onClick={() => setGalleryTypeFilter('kamp')}
                  className={`px-3 py-1 rounded-lg font-bold transition-colors ${
                    galleryTypeFilter === 'kamp'
                      ? 'bg-teal-600 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Kamp ({kampImagesCount})
                </button>
              </div>
            )}

            {/* Region Filter Buttons */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
              <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1 shrink-0 mr-1">
                <Filter className="w-3 h-3" /> Bölge:
              </span>
              <button
                onClick={() => setGalleryRegionFilter('all')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold shrink-0 transition-colors ${
                  galleryRegionFilter === 'all'
                    ? 'bg-emerald-700 text-white'
                    : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                Tümü
              </button>
              {regions.map((reg) => (
                <button
                  key={reg}
                  onClick={() => setGalleryRegionFilter(reg)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold shrink-0 transition-colors ${
                    galleryRegionFilter === reg
                      ? 'bg-emerald-700 text-white'
                      : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>

          {/* Results Summary Bar */}
          <div className="flex items-center justify-between text-xs text-slate-500 px-1">
            <span>
              Listelenen: <strong className="text-slate-800">{galleryImages.length}</strong> Yerleşke ve Merkez Fotoğrafı
            </span>
            <span className="text-slate-400 font-medium">
              Büyütmek için fotoğrafın üzerine tıklayın
            </span>
          </div>

          {/* Gallery Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-h-[560px] overflow-y-auto pr-1">
            {galleryImages.map((img, idx) => {
              const prov = TURKEY_PROVINCES.find((p) => p.id === img.cityId);

              return (
                <div
                  key={img.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div>
                    {/* Image Area with hover overlay and zoom */}
                    <div 
                      onClick={() => setLightboxIndex(idx)}
                      className="relative h-44 w-full bg-slate-100 overflow-hidden cursor-pointer"
                    >
                      <img
                        src={img.imageUrl}
                        alt={img.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-black/60 rounded-xl text-white shadow-md">
                          <Maximize2 className="w-4 h-4" />
                        </span>
                      </div>

                      {/* Top Badges */}
                      <div className="absolute top-2 left-2 flex items-center gap-1.5">
                        <span data-no-randomize="true" className="px-2 py-0.5 rounded-md bg-slate-900/80 text-white text-[10px] font-black backdrop-blur-xs">
                          {img.plate ? (img.plate < 10 ? `0${img.plate}` : img.plate) : 'TR'}
                        </span>
                        <span className={`px-2 py-0.5 rounded-md text-white text-[10px] font-bold shadow-2xs backdrop-blur-xs ${
                          img.type === 'sube' ? 'bg-[#80305C]/90' : img.type === 'kamp' ? 'bg-teal-600/90' : 'bg-purple-600/90'
                        }`}>
                          {img.type === 'sube' ? 'Şube Binası' : img.type === 'kamp' ? 'Kamp Merkezi' : 'YEDAM'}
                        </span>
                      </div>

                      {img.district && (
                        <span className="absolute bottom-2 left-2 text-[10px] font-extrabold bg-white/90 text-slate-800 px-2 py-0.5 rounded shadow-2xs backdrop-blur-xs">
                          {img.district}
                        </span>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="p-3.5">
                      <div className="flex items-center justify-between text-[11px] text-slate-400 font-semibold mb-1">
                        <span>{img.cityName}</span>
                        <span>{img.region}</span>
                      </div>
                      <h4 className="font-extrabold text-slate-900 text-xs line-clamp-2 leading-tight">
                        {img.title}
                      </h4>
                    </div>
                  </div>

                  {/* Bottom Action Buttons */}
                  <div className="p-3.5 pt-0 flex items-center justify-between gap-2 border-t border-slate-50">
                    <button
                      onClick={() => setLightboxIndex(idx)}
                      className="text-[11px] font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1 transition-colors"
                    >
                      <Eye className="w-3 h-3 text-slate-400" /> Büyüt
                    </button>

                    {prov && (
                      <button
                        onClick={() => onSelectProvince(prov)}
                        className="text-[11px] font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1 transition-colors ml-auto"
                      >
                        <span>İl Detayı</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {galleryImages.length === 0 && (
            <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
              <Camera className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="text-xs text-slate-500 font-medium">Arama kriterlerine uygun yerleşke görseli bulunamadı.</p>
              <button
                onClick={() => {
                  setGallerySearch('');
                  setGalleryRegionFilter('all');
                  setGalleryTypeFilter('all');
                }}
                className="mt-2 text-xs font-bold text-emerald-600 hover:underline"
              >
                Filtreleri Temizle
              </button>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Tesis & İl Listesi */}
      {activeTab === 'list' && (
        <div className="p-3.5 sm:p-6">
          {/* Search & Region Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="relative w-full sm:flex-1 sm:min-w-[240px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="İl, ilçe, plaka veya bölge ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium text-slate-800 placeholder-slate-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
              <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1 shrink-0 mr-1">
                <Filter className="w-3 h-3" /> Bölge:
              </span>
              <button
                onClick={() => setSelectedRegionFilter('all')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold shrink-0 transition-colors ${
                  selectedRegionFilter === 'all'
                    ? 'bg-slate-800 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Tümü
              </button>
              {regions.map((reg) => (
                <button
                  key={reg}
                  onClick={() => setSelectedRegionFilter(reg)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold shrink-0 transition-colors ${
                    selectedRegionFilter === reg
                      ? 'bg-slate-800 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>

          {/* Provinces Interactive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 max-h-[460px] overflow-y-auto pr-1">
            {filteredProvinces.map((province) => {
              const gencStats = getGencYesilayForProvince(province.id);
              const bagisStats = getBagisStatsForProvince(province);
              const isSelectedCategoryHighlighted =
                (category === 'sube' && province.subeCount > 0) ||
                (category === 'yedam' && province.yedamCount > 0) ||
                (category === 'rehap' && province.rehapCount > 0) ||
                (category === 'genclik' && province.genclikCount > 0) ||
                (category === 'genc_yesilay' && gencStats.total > 0) ||
                (category === 'kamp' && (province.kampCount || 0) > 0) ||
                (category === 'tasinmaz' && province.tasinmazCount > 0) ||
                category === 'bagis';

              const imgCount = PROVINCE_IMAGE_COUNTS[province.id]?.total || 0;
              const previewImg = findLocationImage(province.id, category === 'sube' ? 'sube' : 'yedam') || 
                                 findLocationImage(province.id, 'sube') || 
                                 findLocationImage(province.id, 'yedam');

              return (
                <div
                  key={province.id}
                  onClick={() => onSelectProvince(province)}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between hover:shadow-md group ${
                    isSelectedCategoryHighlighted
                      ? 'bg-white border-slate-200/90 hover:border-emerald-500'
                      : 'bg-slate-50/50 border-slate-100 hover:border-slate-300'
                  }`}
                >
                  <div>
                    {/* Thumbnail building photo if available */}
                    {previewImg && (
                      <div className="relative w-full h-24 rounded-xl overflow-hidden mb-2 bg-slate-100 border border-slate-100">
                        <img 
                          src={previewImg.imageUrl} 
                          alt={province.name} 
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                        />
                        <span className="absolute bottom-1 right-1 bg-black/70 text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded flex items-center gap-1 backdrop-blur-xs">
                          <Camera className="w-2.5 h-2.5" /> {imgCount} Görsel
                        </span>
                        <span className="absolute top-1 left-1 text-[8px] font-black uppercase px-1 py-0.5 rounded text-white bg-slate-900/70 backdrop-blur-xs">
                          {previewImg.type === 'sube' ? 'Şube' : 'YEDAM'}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-1.5">
                        <span data-no-randomize="true" className="w-5 h-5 rounded-md bg-slate-800 text-white text-[10px] font-black flex items-center justify-center shrink-0">
                          {province.plate || 'TR'}
                        </span>
                        <h5 className="text-xs font-black text-slate-900 truncate">{province.name}</h5>
                      </div>
                      <span className="text-[10px] text-slate-400 font-semibold">{province.region}</span>
                    </div>

                    {/* Breakdown badges */}
                    <div className="flex flex-wrap items-center gap-1 mt-2 text-[10px]">
                      {category === 'bagis' ? (
                        <>
                          <span className="px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-800 font-extrabold border border-amber-200 tabular-nums">
                            {formatMillionsTL(bagisStats.toplamBagisM)}
                          </span>
                          <span className="px-1.5 py-0.5 rounded-md bg-teal-50 text-teal-800 font-bold border border-teal-200 tabular-nums">
                            {bagisStats.smsAdedi.toLocaleString('tr-TR')} SMS · {formatCurrencyTL(bagisStats.smsTutarTL)}
                          </span>
                          <span className="px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-bold border border-emerald-100 tabular-nums">
                            +%{bagisStats.yillikArtis}
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 font-extrabold border border-emerald-200/80">
                            {getDistrictsForProvince(province.id).length} İlçe
                          </span>
                          {category === 'genc_yesilay' ? (
                            <>
                              <span className="px-1.5 py-0.5 rounded-md bg-lime-50 text-lime-800 font-extrabold border border-lime-200 flex items-center gap-0.5">
                                <GraduationCap className="w-2.5 h-2.5" /> {gencStats.uniCount} Üni Kulübü
                              </span>
                              <span className="px-1.5 py-0.5 rounded-md bg-purple-50 text-purple-700 font-extrabold border border-purple-100">
                                {gencStats.liseCount} Lise Kolu
                              </span>
                              <span className="px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-bold border border-emerald-100">
                                {gencStats.aktifGenc.toLocaleString('tr-TR')} Genç
                              </span>
                            </>
                          ) : (
                            <>
                              {province.subeCount > 0 && (
                                <span className="px-1.5 py-0.5 rounded-md bg-[#FBEAF2] text-[#80305C] font-bold border border-[#E6C0D3]">
                                  Şube: {province.subeCount}
                                </span>
                              )}
                              {province.yedamCount > 0 && (
                                <span className="px-1.5 py-0.5 rounded-md bg-purple-50 text-purple-700 font-bold border border-purple-100">
                                  YEDAM: {province.yedamCount}
                                </span>
                              )}
                              {province.rehapCount > 0 && (
                                <span className="px-1.5 py-0.5 rounded-md bg-orange-50 text-orange-700 font-extrabold border border-orange-200">
                                  REHAB
                                </span>
                              )}
                              {province.genclikCount > 0 && (
                                <span className="px-1.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-bold border border-indigo-100">
                                  Gençlik M.
                                </span>
                              )}
                              {(province.kampCount || 0) > 0 && (
                                <span className="px-1.5 py-0.5 rounded-md bg-teal-100 text-teal-800 font-extrabold border border-teal-200 flex items-center gap-0.5">
                                  <Tent className="w-2.5 h-2.5" /> Kamp
                                </span>
                              )}
                            </>
                          )}
                        </>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-emerald-700 font-bold">
                    <span>İl Detayını İncele</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              );
            })}
          </div>

          {filteredProvinces.length === 0 && (
            <div className="text-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
              <p className="text-xs text-slate-500 font-medium">Arama kriterlerine uygun il veya tesis bulunamadı.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedRegionFilter('all');
                }}
                className="mt-2 text-xs font-bold text-emerald-600 hover:underline"
              >
                Filtreleri Temizle
              </button>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Faaliyet & Hizmet Modeli */}
      {activeTab === 'operations' && (
        <div className="p-3.5 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/70">
              <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Hizmet Standartları ve Kalite İlkeleri</span>
              </h4>
              <div className="space-y-2.5 text-xs text-slate-600">
                <div className="p-3 rounded-xl bg-white border border-slate-200/60">
                  <strong className="text-slate-800 block mb-0.5">Gizlilik ve Koşulsuz Kabul</strong>
                  Tüm YEDAM ve danışmanlık hizmetlerinde adli bildirim zorunluluğu olmaksızın %100 gizlilik esastır.
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200/60">
                  <strong className="text-slate-800 block mb-0.5">Kanıta Dayalı Müdahale Protokolleri</strong>
                  Bilişsel Davranışçı Terapi (BDT), Motivasyonel Görüşme ve Kabul ve Kararlılık Terapisi (ACT) standartları uygulanır.
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200/60">
                  <strong className="text-slate-800 block mb-0.5">Bütüncül Rehabilitasyon</strong>
                  Tıbbi tedavi tamamlandıktan sonra danışanın aile, iş ve sosyal hayata adaptasyonu izlenir.
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/70">
              <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-600" />
                <span>2026 Stratejik Hedefleri & Büyüme</span>
              </h4>
              <div className="space-y-2 text-xs text-slate-700">
                <div className="flex items-center justify-between p-2 rounded-xl bg-white border border-slate-200/60">
                  <span>Yeni YEDAM Açılış Hedefi</span>
                  <span className="font-extrabold text-emerald-700">+10 Yeni Merkez</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-xl bg-white border border-slate-200/60">
                  <span>Gençlik Merkezi Yaygınlaştırma</span>
                  <span className="font-extrabold text-indigo-700">+4 Metropol Şube</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-xl bg-white border border-slate-200/60">
                  <span>Kampüs Kapasite Artışı</span>
                  <span className="font-extrabold text-teal-700">Düzce & Osmaniye +%30</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-xl bg-white border border-slate-200/60">
                  <span>115 Çağrı Merkezi Hızlı Erişim</span>
                  <span className="font-extrabold text-purple-700">&lt; 15 Saniye Yanıt</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox Modal for Category Gallery */}
      {currentLightboxImage && (
        <div 
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-60 bg-black/90 backdrop-blur-md flex flex-col items-center justify-between p-4 sm:p-6 animate-in fade-in duration-200"
        >
          {/* Top Bar */}
          <div className="w-full flex items-center justify-between text-white max-w-5xl">
            <div className="flex items-center gap-3">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-black uppercase ${
                currentLightboxImage.type === 'sube' ? 'bg-[#80305C]' : 'bg-purple-600'
              }`}>
                {currentLightboxImage.type === 'sube' ? 'Şube Hizmet Binası' : 'YEDAM Danışmanlık Merkezi'}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {currentLightboxImage.title}
              </h3>
            </div>
            <button
              onClick={() => setLightboxIndex(null)}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Image Container */}
          <div className="relative max-w-5xl w-full flex-1 flex items-center justify-center my-4">
            <img
              src={currentLightboxImage.imageUrl}
              alt={currentLightboxImage.title}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[75vh] max-w-full object-contain rounded-2xl shadow-2xl border border-white/10"
            />

            {/* Navigation Arrows */}
            {galleryImages.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev! - 1 + galleryImages.length) % galleryImages.length);
                  }}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors border border-white/20 shadow-lg"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev! + 1) % galleryImages.length);
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors border border-white/20 shadow-lg"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {/* Bottom Caption and Thumbnail Navigation */}
          <div className="w-full max-w-5xl flex flex-wrap items-center justify-between text-white/80 text-xs border-t border-white/15 pt-3">
            <div>
              <span className="font-bold text-white">{currentLightboxImage.cityName}</span>
              {currentLightboxImage.district && <span> · {currentLightboxImage.district}</span>}
              <span className="text-white/50 ml-2">({lightboxIndex! + 1} / {galleryImages.length})</span>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto max-w-xs sm:max-w-md py-1">
              {galleryImages.slice(Math.max(0, lightboxIndex! - 4), Math.min(galleryImages.length, lightboxIndex! + 5)).map((img) => (
                <button
                  key={img.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    const i = galleryImages.findIndex((g) => g.id === img.id);
                    if (i !== -1) setLightboxIndex(i);
                  }}
                  className={`w-9 h-7 rounded-lg overflow-hidden border transition-all shrink-0 ${
                    img.id === currentLightboxImage.id 
                      ? 'border-white scale-110 shadow-md ring-2 ring-emerald-500' 
                      : 'border-white/20 opacity-50 hover:opacity-80'
                  }`}
                >
                  <img src={img.imageUrl} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
