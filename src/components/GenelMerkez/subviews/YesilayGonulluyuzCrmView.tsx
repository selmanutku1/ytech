import React, { useState, useMemo } from 'react';
import {
  UsersRound,
  Calendar,
  Clock,
  CheckCircle2,
  TrendingUp,
  Smartphone,
  Filter,
  RotateCcw,
  Search,
  Layers,
  MapPin,
  Building2,
  UserCheck,
  BarChart3,
  Database,
  Download,
  Sparkles,
  Map as MapIcon,
} from 'lucide-react';
import {
  ALL_PROVINCE_LIST,
  getDistrictsForProvince,
  getDistrictsForProvinceName,
} from '../../../data/turkeyDistrictsData';

type ActivityCategory =
  | 'Farkındalık & Meydan Stantları'
  | 'Okul & Kampüs Akran Eğitimi'
  | 'Spor & Sağlıklı Yaşam'
  | 'Sosyal Sorumluluk & Ziyaret'
  | 'Kültür, Sanat & Atölye'
  | 'YEDAM Saha Desteği';

type ActivityOwner =
  | 'Genel Merkez'
  | 'Şube Başkanlığı'
  | 'Genç Yeşilay Kulübü'
  | 'YEDAM Koordinatörlüğü'
  | 'Kadın Komisyonu';

interface CrmVolunteerActivity {
  id: string;
  ad: string;
  kategori: ActivityCategory;
  faaliyetSahibi: ActivityOwner;
  il: string;
  ilce: string;
  sube: string;
  tarih: string; // YYYY-MM-DD
  sureSaat: number; // Faaliyet süresi (saat)
  kontenjan: number;
  basvuran: number;
  onaylanan: number;
  katilan: number;
  /** Deterministic volunteer ID pool offset & range for accurate unique volunteer calculation */
  volunteerBucketStart: number;
}

interface MonthlyAppDownload {
  month: string; // YYYY-MM
  date: string; // YYYY-MM-DD (mid-month anchor for date range filter)
  label: string;
  appStore: number;
  googlePlay: number;
}

const FEATURED_CRM_ACTIVITIES: CrmVolunteerActivity[] = [
  {
    id: 'CRM-2601',
    ad: '1-7 Mart Yeşilay Haftası Meydan Farkındalık Stantları',
    kategori: 'Farkındalık & Meydan Stantları',
    faaliyetSahibi: 'Şube Başkanlığı',
    il: 'İstanbul',
    ilce: 'Fatih',
    sube: 'İstanbul Fatih Şubesi',
    tarih: '2026-03-04',
    sureSaat: 6,
    kontenjan: 160,
    basvuran: 218,
    onaylanan: 156,
    katilan: 144,
    volunteerBucketStart: 1,
  },
  {
    id: 'CRM-2602',
    ad: 'Üniversite Kampüsleri Dumansız Hava Sahası Saha Çalışması',
    kategori: 'Okul & Kampüs Akran Eğitimi',
    faaliyetSahibi: 'Genç Yeşilay Kulübü',
    il: 'İstanbul',
    ilce: 'Kadıköy',
    sube: 'İstanbul Kadıköy Şubesi',
    tarih: '2026-04-12',
    sureSaat: 4,
    kontenjan: 120,
    basvuran: 154,
    onaylanan: 118,
    katilan: 109,
    volunteerBucketStart: 110,
  },
  {
    id: 'CRM-2603',
    ad: '12. Geleneksel Yeşilay Bisiklet Turu Parkur & Su İstasyonu',
    kategori: 'Spor & Sağlıklı Yaşam',
    faaliyetSahibi: 'Genel Merkez',
    il: 'İstanbul',
    ilce: 'Üsküdar',
    sube: 'İstanbul Fatih Şubesi',
    tarih: '2026-05-03',
    sureSaat: 8,
    kontenjan: 250,
    basvuran: 312,
    onaylanan: 245,
    katilan: 228,
    volunteerBucketStart: 180,
  },
  {
    id: 'CRM-2604',
    ad: 'Lise TBM Akran Liderliği ve Teknoloji Detoksu Atölyesi',
    kategori: 'Okul & Kampüs Akran Eğitimi',
    faaliyetSahibi: 'Genç Yeşilay Kulübü',
    il: 'Ankara',
    ilce: 'Yenimahalle',
    sube: 'Ankara Merkez Şube',
    tarih: '2026-05-19',
    sureSaat: 5,
    kontenjan: 90,
    basvuran: 118,
    onaylanan: 88,
    katilan: 82,
    volunteerBucketStart: 420,
  },
  {
    id: 'CRM-2605',
    ad: '31 Mayıs Dünya Tütünsüz Günü Kızılay Meydanı CO Ölçümü',
    kategori: 'Farkındalık & Meydan Stantları',
    faaliyetSahibi: 'Şube Başkanlığı',
    il: 'Ankara',
    ilce: 'Çankaya',
    sube: 'Ankara Çankaya Şubesi',
    tarih: '2026-05-31',
    sureSaat: 6,
    kontenjan: 140,
    basvuran: 165,
    onaylanan: 132,
    katilan: 119,
    volunteerBucketStart: 470,
  },
  {
    id: 'CRM-2606',
    ad: 'YEDAM 115 Danışma Hattı Aile & Esnaf Bilgilendirme Ziyareti',
    kategori: 'YEDAM Saha Desteği',
    faaliyetSahibi: 'YEDAM Koordinatörlüğü',
    il: 'İzmir',
    ilce: 'Konak',
    sube: 'İzmir Şube Başkanlığı',
    tarih: '2026-06-15',
    sureSaat: 4,
    kontenjan: 80,
    basvuran: 96,
    onaylanan: 76,
    katilan: 69,
    volunteerBucketStart: 620,
  },
  {
    id: 'CRM-2607',
    ad: 'Sağlıklı Yaşam Doğa Yürüyüşü ve Gençlik Buluşması',
    kategori: 'Spor & Sağlıklı Yaşam',
    faaliyetSahibi: 'Genç Yeşilay Kulübü',
    il: 'Bursa',
    ilce: 'Nilüfer',
    sube: 'Bursa Şube Başkanlığı',
    tarih: '2026-06-28',
    sureSaat: 7,
    kontenjan: 110,
    basvuran: 142,
    onaylanan: 106,
    katilan: 98,
    volunteerBucketStart: 720,
  },
  {
    id: 'CRM-2608',
    ad: 'Aile İçi İletişim & Sağlıklı Yaşam Kültür Sanat Atölyesi',
    kategori: 'Kültür, Sanat & Atölye',
    faaliyetSahibi: 'Kadın Komisyonu',
    il: 'Konya',
    ilce: 'Selçuklu',
    sube: 'Konya Şube Başkanlığı',
    tarih: '2026-07-14',
    sureSaat: 3,
    kontenjan: 75,
    basvuran: 88,
    onaylanan: 72,
    katilan: 66,
    volunteerBucketStart: 850,
  },
  {
    id: 'CRM-2609',
    ad: 'Yaz Gençlik Kampları Gönüllü Rehberlik & Lojistik Görevi',
    kategori: 'Sosyal Sorumluluk & Ziyaret',
    faaliyetSahibi: 'Genel Merkez',
    il: 'Antalya',
    ilce: 'Muratpaşa',
    sube: 'Antalya Şube Başkanlığı',
    tarih: '2026-08-08',
    sureSaat: 10,
    kontenjan: 95,
    basvuran: 134,
    onaylanan: 92,
    katilan: 87,
    volunteerBucketStart: 950,
  },
  {
    id: 'CRM-2610',
    ad: 'Huzurevi & Çocuk Evleri Gönüllü Moral Ziyareti',
    kategori: 'Sosyal Sorumluluk & Ziyaret',
    faaliyetSahibi: 'Kadın Komisyonu',
    il: 'Gaziantep',
    ilce: 'Şahinbey',
    sube: 'Gaziantep Şube Başkanlığı',
    tarih: '2026-08-24',
    sureSaat: 4,
    kontenjan: 60,
    basvuran: 79,
    onaylanan: 58,
    katilan: 53,
    volunteerBucketStart: 1080,
  },
  {
    id: 'CRM-2611',
    ad: 'Üniversite Oryantasyon Haftası Genç Yeşilay Tanıtım Standı',
    kategori: 'Okul & Kampüs Akran Eğitimi',
    faaliyetSahibi: 'Genç Yeşilay Kulübü',
    il: 'İzmir',
    ilce: 'Bornova',
    sube: 'İzmir Şube Başkanlığı',
    tarih: '2026-09-22',
    sureSaat: 6,
    kontenjan: 130,
    basvuran: 176,
    onaylanan: 126,
    katilan: 118,
    volunteerBucketStart: 660,
  },
  {
    id: 'CRM-2612',
    ad: 'YEDAM Atölye Ürünleri Farkındalık Sergisi ve Gönüllü Destek',
    kategori: 'Kültür, Sanat & Atölye',
    faaliyetSahibi: 'YEDAM Koordinatörlüğü',
    il: 'İstanbul',
    ilce: 'Beşiktaş',
    sube: 'İstanbul Kadıköy Şubesi',
    tarih: '2026-10-09',
    sureSaat: 5,
    kontenjan: 85,
    basvuran: 104,
    onaylanan: 82,
    katilan: 75,
    volunteerBucketStart: 250,
  },
  {
    id: 'CRM-2613',
    ad: 'Bağımsızlık Koşusu Saha Organizasyonu & Gönüllü Tim',
    kategori: 'Spor & Sağlıklı Yaşam',
    faaliyetSahibi: 'Şube Başkanlığı',
    il: 'Trabzon',
    ilce: 'Ortahisar',
    sube: 'Trabzon Şube Başkanlığı',
    tarih: '2026-10-18',
    sureSaat: 6,
    kontenjan: 100,
    basvuran: 128,
    onaylanan: 96,
    katilan: 89,
    volunteerBucketStart: 1160,
  },
  {
    id: 'CRM-2614',
    ad: 'Kütüphane ve Gençlik Merkezi Bağımsız Yaşam Söyleşileri',
    kategori: 'Kültür, Sanat & Atölye',
    faaliyetSahibi: 'Şube Başkanlığı',
    il: 'Bursa',
    ilce: 'Osmangazi',
    sube: 'Bursa Şube Başkanlığı',
    tarih: '2026-11-05',
    sureSaat: 3,
    kontenjan: 70,
    basvuran: 84,
    onaylanan: 66,
    katilan: 61,
    volunteerBucketStart: 780,
  },
  {
    id: 'CRM-2615',
    ad: 'YEDAM Toplum Temelli Sosyal Uyum ve Saha Yönlendirme Günü',
    kategori: 'YEDAM Saha Desteği',
    faaliyetSahibi: 'YEDAM Koordinatörlüğü',
    il: 'Ankara',
    ilce: 'Keçiören',
    sube: 'Ankara Merkez Şube',
    tarih: '2026-11-16',
    sureSaat: 5,
    kontenjan: 90,
    basvuran: 112,
    onaylanan: 86,
    katilan: 79,
    volunteerBucketStart: 520,
  },
  {
    id: 'CRM-2616',
    ad: 'AVM & Toplu Taşıma Noktaları Kış Dönemi Farkındalık Standı',
    kategori: 'Farkındalık & Meydan Stantları',
    faaliyetSahibi: 'Genel Merkez',
    il: 'İstanbul',
    ilce: 'Bakırköy',
    sube: 'İstanbul Fatih Şubesi',
    tarih: '2026-11-26',
    sureSaat: 6,
    kontenjan: 150,
    basvuran: 186,
    onaylanan: 145,
    katilan: 136,
    volunteerBucketStart: 60,
  },
  {
    id: 'CRM-2617',
    ad: 'Anadolu Liseleri Sağlıklı Yaşam & Akran Bilgilendirme Turu',
    kategori: 'Okul & Kampüs Akran Eğitimi',
    faaliyetSahibi: 'Şube Başkanlığı',
    il: 'Adana',
    ilce: 'Seyhan',
    sube: 'Adana Şube Başkanlığı',
    tarih: '2026-11-29',
    sureSaat: 4,
    kontenjan: 80,
    basvuran: 102,
    onaylanan: 78,
    katilan: 72,
    volunteerBucketStart: 1290,
  },
  {
    id: 'CRM-2618',
    ad: '2026 Kış Dönemi Gönüllü Koordinasyon & Sosyal Destek Dağıtımı',
    kategori: 'Sosyal Sorumluluk & Ziyaret',
    faaliyetSahibi: 'Kadın Komisyonu',
    il: 'Konya',
    ilce: 'Meram',
    sube: 'Konya Şube Başkanlığı',
    tarih: '2026-12-01',
    sureSaat: 5,
    kontenjan: 85,
    basvuran: 109,
    onaylanan: 82,
    katilan: 76,
    volunteerBucketStart: 880,
  },
];

const ACTIVITY_TEMPLATES: {
  kategori: ActivityCategory;
  faaliyetSahibi: ActivityOwner;
  titlePrefix: string;
  sureSaat: number;
}[] = [
  {
    kategori: 'Farkındalık & Meydan Stantları',
    faaliyetSahibi: 'Şube Başkanlığı',
    titlePrefix: 'Meydan Bağımsızlık & Sağlıklı Yaşam Farkındalık Standı',
    sureSaat: 5,
  },
  {
    kategori: 'Okul & Kampüs Akran Eğitimi',
    faaliyetSahibi: 'Genç Yeşilay Kulübü',
    titlePrefix: 'Lise & Üniversite TBM Akran Bilgilendirme Programı',
    sureSaat: 4,
  },
  {
    kategori: 'Spor & Sağlıklı Yaşam',
    faaliyetSahibi: 'Şube Başkanlığı',
    titlePrefix: 'Sağlıklı Yaşam Doğa Yürüyüşü ve Bisiklet Etkinliği',
    sureSaat: 6,
  },
  {
    kategori: 'YEDAM Saha Desteği',
    faaliyetSahibi: 'YEDAM Koordinatörlüğü',
    titlePrefix: 'YEDAM 115 Esnaf & Aile Saha Bilgilendirme Ziyareti',
    sureSaat: 4,
  },
  {
    kategori: 'Kültür, Sanat & Atölye',
    faaliyetSahibi: 'Kadın Komisyonu',
    titlePrefix: 'Aile İçi İletişim ve Teknoloji Detoksu Atölyesi',
    sureSaat: 3,
  },
  {
    kategori: 'Sosyal Sorumluluk & Ziyaret',
    faaliyetSahibi: 'Genel Merkez',
    titlePrefix: 'İlçe Temsilciliği Sosyal Dayanışma & Gönüllü Buluşması',
    sureSaat: 5,
  },
];

const CRM_DATES_2026 = [
  '2026-02-14',
  '2026-03-06',
  '2026-04-18',
  '2026-05-24',
  '2026-06-19',
  '2026-07-11',
  '2026-08-16',
  '2026-09-25',
  '2026-10-14',
  '2026-11-09',
  '2026-11-22',
  '2026-11-30',
];

function buildAllTurkeyCrmActivities(): CrmVolunteerActivity[] {
  const featuredKeys = new Set(
    FEATURED_CRM_ACTIVITIES.map((a) => `${a.il}::${a.ilce}`)
  );
  const generated: CrmVolunteerActivity[] = [...FEATURED_CRM_ACTIVITIES];
  let seq = 2619;
  let bucketCursor = 2000;

  for (const prov of ALL_PROVINCE_LIST) {
    const districts = getDistrictsForProvince(prov.id);
    districts.forEach((dist, idx) => {
      const key = `${prov.name}::${dist.name}`;
      if (featuredKeys.has(key)) return;

      const seed = (prov.plate * 29 + idx * 17 + dist.name.length * 11) % 97;
      const tmpl = ACTIVITY_TEMPLATES[(prov.plate + idx) % ACTIVITY_TEMPLATES.length];
      const kontenjan = Math.max(24, Math.min(110, Math.round(dist.gonulluSayisi * 0.42)));
      const basvuran = Math.round(kontenjan * (1.12 + (seed % 18) * 0.014));
      const onaylanan = Math.min(kontenjan, Math.max(18, Math.round(kontenjan * (0.86 + (seed % 10) * 0.012))));
      const katilan = Math.max(14, Math.round(onaylanan * (0.86 + (seed % 9) * 0.011)));

      generated.push({
        id: `CRM-${seq++}`,
        ad: `${dist.name} ${tmpl.titlePrefix}`,
        kategori: tmpl.kategori,
        faaliyetSahibi: tmpl.faaliyetSahibi,
        il: prov.name,
        ilce: dist.name,
        sube: dist.subeTemsilcilik,
        tarih: CRM_DATES_2026[(prov.plate + idx * 2) % CRM_DATES_2026.length],
        sureSaat: tmpl.sureSaat,
        kontenjan,
        basvuran,
        onaylanan,
        katilan,
        volunteerBucketStart: bucketCursor,
      });

      // Slight deterministic overlap within the same province to simulate returning volunteers
      bucketCursor += Math.max(12, Math.round(katilan * 0.82));
    });
  }

  return generated;
}

const CRM_ACTIVITIES: CrmVolunteerActivity[] = buildAllTurkeyCrmActivities();

// Monthly App Store & Google Play download logs for Yeşilay Gönüllüyüz app (2026)
const MONTHLY_APP_DOWNLOADS: MonthlyAppDownload[] = [
  { month: '2026-01', date: '2026-01-15', label: 'Ocak', appStore: 8240, googlePlay: 14680 },
  { month: '2026-02', date: '2026-02-15', label: 'Şubat', appStore: 9120, googlePlay: 15940 },
  { month: '2026-03', date: '2026-03-15', label: 'Mart', appStore: 16480, googlePlay: 28450 },
  { month: '2026-04', date: '2026-04-15', label: 'Nisan', appStore: 11250, googlePlay: 19320 },
  { month: '2026-05', date: '2026-05-15', label: 'Mayıs', appStore: 14820, googlePlay: 25640 },
  { month: '2026-06', date: '2026-06-15', label: 'Haziran', appStore: 10460, googlePlay: 18120 },
  { month: '2026-07', date: '2026-07-15', label: 'Temmuz', appStore: 9680, googlePlay: 16890 },
  { month: '2026-08', date: '2026-08-15', label: 'Ağustos', appStore: 10290, googlePlay: 17940 },
  { month: '2026-09', date: '2026-09-15', label: 'Eylül', appStore: 15640, googlePlay: 26850 },
  { month: '2026-10', date: '2026-10-15', label: 'Ekim', appStore: 13410, googlePlay: 22980 },
  { month: '2026-11', date: '2026-11-15', label: 'Kasım', appStore: 12180, googlePlay: 21140 },
  { month: '2026-12', date: '2026-12-02', label: 'Aralık', appStore: 4830, googlePlay: 8650 },
];

const CATEGORY_COLORS: Record<ActivityCategory, { bar: string; badge: string }> = {
  'Farkındalık & Meydan Stantları': { bar: 'bg-emerald-600', badge: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  'Okul & Kampüs Akran Eğitimi': { bar: 'bg-lime-600', badge: 'bg-lime-50 text-lime-800 border-lime-200' },
  'Spor & Sağlıklı Yaşam': { bar: 'bg-blue-600', badge: 'bg-blue-50 text-blue-800 border-blue-200' },
  'Sosyal Sorumluluk & Ziyaret': { bar: 'bg-purple-600', badge: 'bg-purple-50 text-purple-800 border-purple-200' },
  'Kültür, Sanat & Atölye': { bar: 'bg-amber-500', badge: 'bg-amber-50 text-amber-800 border-amber-200' },
  'YEDAM Saha Desteği': { bar: 'bg-teal-600', badge: 'bg-teal-50 text-teal-800 border-teal-200' },
};

const formatDateTR = (iso: string) => {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
};

export const YesilayGonulluyuzCrmView: React.FC = () => {
  const [ownerFilter, setOwnerFilter] = useState<string>('Tümü');
  const [provinceFilter, setProvinceFilter] = useState<string>('Tümü');
  const [districtFilter, setDistrictFilter] = useState<string>('Tümü');
  const [branchFilter, setBranchFilter] = useState<string>('Tümü');
  const [categoryFilter, setCategoryFilter] = useState<string>('Tümü');
  const [startDate, setStartDate] = useState<string>('2026-01-01');
  const [endDate, setEndDate] = useState<string>('2026-12-02');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAllRows, setShowAllRows] = useState<boolean>(false);

  const ownerOptions = useMemo(
    () => Array.from(new Set(CRM_ACTIVITIES.map((a) => a.faaliyetSahibi))),
    []
  );

  // All 81 provinces + KKTC (82 total)
  const provinceOptions = useMemo(
    () => ALL_PROVINCE_LIST.map((p) => p.name),
    []
  );

  const selectedProvinceDistricts = useMemo(() => {
    if (provinceFilter === 'Tümü') return [];
    return getDistrictsForProvinceName(provinceFilter);
  }, [provinceFilter]);

  const districtOptions = useMemo(() => {
    if (provinceFilter !== 'Tümü') {
      return selectedProvinceDistricts.map((d) => d.name);
    }
    return Array.from(new Set(CRM_ACTIVITIES.map((a) => a.ilce))).sort((a, b) =>
      a.localeCompare(b, 'tr')
    );
  }, [provinceFilter, selectedProvinceDistricts]);

  const branchOptions = useMemo(() => {
    const base = CRM_ACTIVITIES.filter((a) => {
      if (provinceFilter !== 'Tümü' && a.il !== provinceFilter) return false;
      if (districtFilter !== 'Tümü' && a.ilce !== districtFilter) return false;
      return true;
    });
    return Array.from(new Set(base.map((a) => a.sube))).sort((a, b) => a.localeCompare(b, 'tr'));
  }, [provinceFilter, districtFilter]);

  const handleProvinceChange = (val: string) => {
    setProvinceFilter(val);
    setDistrictFilter('Tümü');
    setBranchFilter('Tümü');
    setShowAllRows(false);
  };

  const handleDistrictChange = (val: string) => {
    setDistrictFilter(val);
    setBranchFilter('Tümü');
    setShowAllRows(false);
  };

  const applyDatePreset = (start: string, end: string) => {
    setStartDate(start);
    setEndDate(end);
  };

  const resetAllFilters = () => {
    setOwnerFilter('Tümü');
    setProvinceFilter('Tümü');
    setDistrictFilter('Tümü');
    setBranchFilter('Tümü');
    setCategoryFilter('Tümü');
    setStartDate('2026-01-01');
    setEndDate('2026-12-02');
    setSearchQuery('');
    setShowAllRows(false);
  };

  const hasActiveFilters =
    ownerFilter !== 'Tümü' ||
    provinceFilter !== 'Tümü' ||
    districtFilter !== 'Tümü' ||
    branchFilter !== 'Tümü' ||
    categoryFilter !== 'Tümü' ||
    startDate !== '2026-01-01' ||
    endDate !== '2026-12-02' ||
    searchQuery.trim() !== '';

  // Filtered CRM activities
  const filteredActivities = useMemo(() => {
    return CRM_ACTIVITIES.filter((a) => {
      if (ownerFilter !== 'Tümü' && a.faaliyetSahibi !== ownerFilter) return false;
      if (provinceFilter !== 'Tümü' && a.il !== provinceFilter) return false;
      if (districtFilter !== 'Tümü' && a.ilce !== districtFilter) return false;
      if (branchFilter !== 'Tümü' && a.sube !== branchFilter) return false;
      if (categoryFilter !== 'Tümü' && a.kategori !== categoryFilter) return false;
      if (startDate && a.tarih < startDate) return false;
      if (endDate && a.tarih > endDate) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLocaleLowerCase('tr-TR');
        if (
          !a.ad.toLocaleLowerCase('tr-TR').includes(q) &&
          !a.id.toLocaleLowerCase('tr-TR').includes(q) &&
          !a.sube.toLocaleLowerCase('tr-TR').includes(q) &&
          !a.il.toLocaleLowerCase('tr-TR').includes(q) &&
          !a.ilce.toLocaleLowerCase('tr-TR').includes(q)
        ) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => b.tarih.localeCompare(a.tarih));
  }, [ownerFilter, provinceFilter, districtFilter, branchFilter, categoryFilter, startDate, endDate, searchQuery]);

  const visibleActivities = useMemo(() => {
    if (showAllRows || filteredActivities.length <= 25) return filteredActivities;
    return filteredActivities.slice(0, 25);
  }, [filteredActivities, showAllRows]);

  // Core KPI Calculations
  const metrics = useMemo(() => {
    const toplamFaaliyet = filteredActivities.length;
    const toplamKontenjan = filteredActivities.reduce((acc, a) => acc + a.kontenjan, 0);
    const toplamBasvuran = filteredActivities.reduce((acc, a) => acc + a.basvuran, 0);
    const toplamOnaylanan = filteredActivities.reduce((acc, a) => acc + a.onaylanan, 0);
    const toplamKatilan = filteredActivities.reduce((acc, a) => acc + a.katilan, 0);
    const toplamGonullulukSaati = filteredActivities.reduce(
      (acc, a) => acc + a.katilan * a.sureSaat,
      0
    );

    const katilimOrani =
      toplamOnaylanan > 0 ? ((toplamKatilan / toplamOnaylanan) * 100).toFixed(1) : '0.0';
    const kontenjanDolulukOrani =
      toplamKontenjan > 0 ? ((toplamOnaylanan / toplamKontenjan) * 100).toFixed(1) : '0.0';

    // Exact unique volunteer count who participated in at least one activity during the selected period/filter
    const uniqueVolunteerIds = new Set<number>();
    for (const act of filteredActivities) {
      for (let i = 0; i < act.katilan; i++) {
        uniqueVolunteerIds.add(act.volunteerBucketStart + i);
      }
    }

    return {
      toplamFaaliyet,
      toplamKontenjan,
      toplamBasvuran,
      toplamOnaylanan,
      toplamKatilan,
      toplamGonullulukSaati,
      katilimOrani,
      kontenjanDolulukOrani,
      enAzBirFaaliyetKatilanTekilGonullu: uniqueVolunteerIds.size,
    };
  }, [filteredActivities]);

  // Activity Category Breakdown
  const categoryBreakdown = useMemo(() => {
    const map = new Map<
      ActivityCategory,
      {
        kategori: ActivityCategory;
        faaliyetSayisi: number;
        basvuran: number;
        onaylanan: number;
        katilan: number;
        saat: number;
      }
    >();

    for (const act of filteredActivities) {
      const existing = map.get(act.kategori);
      const actHours = act.katilan * act.sureSaat;
      if (existing) {
        existing.faaliyetSayisi += 1;
        existing.basvuran += act.basvuran;
        existing.onaylanan += act.onaylanan;
        existing.katilan += act.katilan;
        existing.saat += actHours;
      } else {
        map.set(act.kategori, {
          kategori: act.kategori,
          faaliyetSayisi: 1,
          basvuran: act.basvuran,
          onaylanan: act.onaylanan,
          katilan: act.katilan,
          saat: actHours,
        });
      }
    }

    return Array.from(map.values()).sort((a, b) => b.faaliyetSayisi - a.faaliyetSayisi || b.saat - a.saat);
  }, [filteredActivities]);

  // App Download Statistics (filtered by selected startDate - endDate period)
  const downloadStats = useMemo(() => {
    const startMonth = startDate ? startDate.slice(0, 7) : '2026-01';
    const endMonth = endDate ? endDate.slice(0, 7) : '2026-12';
    const scopedMonths = MONTHLY_APP_DOWNLOADS.filter(
      (m) => m.month >= startMonth && m.month <= endMonth
    );

    const appStore = scopedMonths.reduce((acc, m) => acc + m.appStore, 0);
    const googlePlay = scopedMonths.reduce((acc, m) => acc + m.googlePlay, 0);
    const total = appStore + googlePlay;
    const appStorePct = total > 0 ? ((appStore / total) * 100).toFixed(1) : '0.0';
    const googlePlayPct = total > 0 ? ((googlePlay / total) * 100).toFixed(1) : '0.0';

    return {
      scopedMonths,
      appStore,
      googlePlay,
      total,
      appStorePct,
      googlePlayPct,
    };
  }, [startDate, endDate]);

  return (
    <div className="flex-1 p-6 overflow-y-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#01352c] via-emerald-900 to-teal-900 rounded-3xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-60 h-60 rounded-full bg-emerald-400/10 blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-400/20 text-emerald-200 border border-emerald-300/30 flex items-center gap-1">
                <Database className="w-3 h-3" />
                CRM Entegrasyon Verileri
              </span>
              <span className="text-xs text-emerald-200/85 font-semibold">
                Gönüllü Yönetimi ve Şube Operasyonları
              </span>
            </div>
            <h2 className="text-2xl font-black tracking-tight flex items-center gap-2">
              <span>Yeşilay Gönüllüyüz (CRM’e Aktarılan Veriler)</span>
              <Sparkles className="w-5 h-5 text-emerald-300" />
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/85 mt-1 max-w-3xl">
              Faaliyet kategorisi bazlı gönüllülük operasyonları, başvuru/onay/katılım hunisi, toplam gönüllülük saatleri, dönem içi aktif tekil gönüllü sayısı ve mobil uygulama indirme verileri.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="px-4 py-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-right">
              <span className="text-[10px] font-bold text-emerald-200 uppercase block">Seçili Dönem</span>
              <span className="text-sm font-black text-white">
                {formatDateTR(startDate)} – {formatDateTR(endDate)}
              </span>
            </div>
            <div className="px-4 py-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-right">
              <span className="text-[10px] font-bold text-lime-200 uppercase block">Toplam Uygulama İndirme</span>
              <span className="text-lg font-black text-white">
                {downloadStats.total.toLocaleString('tr-TR')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* FILTER BAR: Faaliyet Sahibi, İl, Şube, Tarih Aralığı */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-xs space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-emerald-700" />
            <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
              CRM Veri Filtreleri (Faaliyet Sahibi · İl · İlçe · Şube · Tarih Aralığı)
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => applyDatePreset('2026-01-01', '2026-12-02')}
              className={`px-2.5 py-1 rounded-lg text-[10.5px] font-bold transition-colors cursor-pointer ${
                startDate === '2026-01-01' && endDate === '2026-12-02'
                  ? 'bg-[#00473e] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Tüm Yıl 2026
            </button>
            <button
              onClick={() => applyDatePreset('2026-09-01', '2026-12-02')}
              className={`px-2.5 py-1 rounded-lg text-[10.5px] font-bold transition-colors cursor-pointer ${
                startDate === '2026-09-01' && endDate === '2026-12-02'
                  ? 'bg-[#00473e] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Son 3 Ay
            </button>
            <button
              onClick={() => applyDatePreset('2026-11-01', '2026-12-02')}
              className={`px-2.5 py-1 rounded-lg text-[10.5px] font-bold transition-colors cursor-pointer ${
                startDate === '2026-11-01' && endDate === '2026-12-02'
                  ? 'bg-[#00473e] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Son 30 Gün
            </button>
            {hasActiveFilters && (
              <button
                onClick={resetAllFilters}
                className="px-2.5 py-1 rounded-lg text-[10.5px] font-bold bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Sıfırla</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
          {/* Faaliyet Sahibi */}
          <div>
            <label className="text-[11px] font-bold text-slate-500 mb-1 flex items-center gap-1">
              <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Faaliyet Sahibi</span>
            </label>
            <select
              value={ownerFilter}
              onChange={(e) => setOwnerFilter(e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
            >
              <option value="Tümü">Tüm Sahipler</option>
              {ownerOptions.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </div>

          {/* İl (Tüm 81 İl + KKTC) */}
          <div>
            <label className="text-[11px] font-bold text-slate-500 mb-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" />
              <span>İl</span>
            </label>
            <select
              value={provinceFilter}
              onChange={(e) => handleProvinceChange(e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
            >
              <option value="Tümü">Tüm İller ({provinceOptions.length} İl)</option>
              {provinceOptions.map((il) => (
                <option key={il} value={il}>{il}</option>
              ))}
            </select>
          </div>

          {/* İlçe (Seçili İle Göre Dinamik) */}
          <div>
            <label className="text-[11px] font-bold text-slate-500 mb-1 flex items-center gap-1">
              <MapIcon className="w-3.5 h-3.5 text-emerald-600" />
              <span>İlçe</span>
            </label>
            <select
              value={districtFilter}
              onChange={(e) => handleDistrictChange(e.target.value)}
              className={`w-full px-3 py-2 text-xs font-semibold border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 ${
                provinceFilter !== 'Tümü'
                  ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                  : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            >
              <option value="Tümü">
                {provinceFilter !== 'Tümü'
                  ? `${provinceFilter} — Tüm İlçeler (${districtOptions.length})`
                  : `Tüm İlçeler (${districtOptions.length} İlçe)`}
              </option>
              {districtOptions.map((ilce) => (
                <option key={ilce} value={ilce}>{ilce}</option>
              ))}
            </select>
          </div>

          {/* Şube */}
          <div>
            <label className="text-[11px] font-bold text-slate-500 mb-1 flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Şube / Temsilcilik</span>
            </label>
            <select
              value={branchFilter}
              onChange={(e) => setBranchFilter(e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
            >
              <option value="Tümü">Tüm Şubeler ({branchOptions.length})</option>
              {branchOptions.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Başlangıç Tarihi */}
          <div>
            <label className="text-[11px] font-bold text-slate-500 mb-1 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-emerald-600" />
              <span>İlk Tarih</span>
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
            />
          </div>

          {/* Bitiş Tarihi */}
          <div>
            <label className="text-[11px] font-bold text-slate-500 mb-1 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-emerald-600" />
              <span>Son Tarih</span>
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
            />
          </div>
        </div>

        {/* Seçili İl için Hızlı İlçe Seçim Şeridi */}
        {provinceFilter !== 'Tümü' && selectedProvinceDistricts.length > 0 && (
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
            <span className="text-[10.5px] font-extrabold text-emerald-800 uppercase tracking-wider mr-1 flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {provinceFilter} İlçeleri ({selectedProvinceDistricts.length}):
            </span>
            <button
              type="button"
              onClick={() => handleDistrictChange('Tümü')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                districtFilter === 'Tümü'
                  ? 'bg-[#00473e] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Tüm İlçeler
            </button>
            {selectedProvinceDistricts.map((dist) => (
              <button
                key={dist.id}
                type="button"
                onClick={() =>
                  handleDistrictChange(districtFilter === dist.name ? 'Tümü' : dist.name)
                }
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer border ${
                  districtFilter === dist.name
                    ? 'bg-emerald-600 text-white border-emerald-700 shadow-2xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400 hover:bg-emerald-50'
                }`}
              >
                {dist.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 5 PRIMARY CRM VOLUNTEER KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {/* 1. Faaliyet Sayısı */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500">Toplam Faaliyet Sayısı</span>
            <Layers className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-black text-[#00473e] mt-2">{metrics.toplamFaaliyet} Faaliyet</p>
          <span className="text-[10px] text-emerald-700 font-bold mt-1 block">
            {categoryBreakdown.length} farklı faaliyet kategorisinde
          </span>
        </div>

        {/* 2. Başvuran / Onaylanan / Katılan */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500">Başvuran / Onaylanan / Katılan</span>
            <UsersRound className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-lg sm:text-xl font-black text-slate-900 mt-2 tracking-tight">
            <span className="text-slate-600">{metrics.toplamBasvuran.toLocaleString('tr-TR')}</span>
            <span className="text-slate-300 mx-1">/</span>
            <span className="text-blue-700">{metrics.toplamOnaylanan.toLocaleString('tr-TR')}</span>
            <span className="text-slate-300 mx-1">/</span>
            <span className="text-emerald-700">{metrics.toplamKatilan.toLocaleString('tr-TR')}</span>
          </p>
          <span className="text-[10px] text-slate-500 font-semibold mt-1 block">
            Toplam Kontenjan: {metrics.toplamKontenjan.toLocaleString('tr-TR')} Kişi
          </span>
        </div>

        {/* 3. Katılım Oranı & Kontenjan Doluluk */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500">Katılım & Kontenjan Doluluk</span>
            <TrendingUp className="w-4 h-4 text-teal-600" />
          </div>
          <div className="flex items-baseline gap-2.5 mt-2">
            <span className="text-2xl font-black text-teal-800">%{metrics.katilimOrani}</span>
            <span className="text-xs font-extrabold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">
              Doluluk: %{metrics.kontenjanDolulukOrani}
            </span>
          </div>
          <span className="text-[10px] text-slate-500 font-medium mt-1 block">
            Katılım = Katılan / Onaylanan
          </span>
        </div>

        {/* 4. Toplam Gönüllülük Saati */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500">Toplam Gönüllülük Saati</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-2xl font-black text-amber-600 mt-2">
            {metrics.toplamGonullulukSaati.toLocaleString('tr-TR')} Saat
          </p>
          <span className="text-[10px] text-slate-500 font-semibold mt-1 block">
            Katılan gönüllü × faaliyet süresi
          </span>
        </div>

        {/* 5. Dönem İçi En Az Bir Faaliyete Katılan Tekil Gönüllü */}
        <div className="bg-white p-4 rounded-2xl border border-emerald-200 shadow-xs bg-emerald-50/20">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-emerald-800">Dönem Aktif Tekil Gönüllü</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
          </div>
          <p className="text-2xl font-black text-[#00473e] mt-2">
            {metrics.enAzBirFaaliyetKatilanTekilGonullu.toLocaleString('tr-TR')} Kişi
          </p>
          <span className="text-[10px] text-emerald-700 font-bold mt-1 block">
            Seçili tarih aralığında en az 1 faaliyet
          </span>
        </div>
      </div>

      {/* SECTION: UYGULAMA İNDİRME SAYILARI (App Store + Google Play + Toplam) & KATEGORİ BAZLI FAALİYETLER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Faaliyet Kategorisi Bazlı Faaliyet Sayısı */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-100">
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-emerald-700" />
                <span>Faaliyet Kategorisi Bazlı Dağılım ({metrics.toplamFaaliyet} Faaliyet)</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Kategoriye tıklayarak aşağıdaki faaliyet tablosunu doğrudan filtreleyebilirsiniz
              </p>
            </div>
            {categoryFilter !== 'Tümü' && (
              <button
                onClick={() => setCategoryFilter('Tümü')}
                className="text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer"
              >
                Tüm Kategoriler
              </button>
            )}
          </div>

          {categoryBreakdown.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-400">
              Seçilen filtrelere uygun faaliyet kaydı bulunamadı.
            </div>
          ) : (
            <div className="space-y-3">
              {categoryBreakdown.map((cat) => {
                const pct =
                  metrics.toplamFaaliyet > 0
                    ? Math.round((cat.faaliyetSayisi / metrics.toplamFaaliyet) * 100)
                    : 0;
                const katilimPct =
                  cat.onaylanan > 0 ? ((cat.katilan / cat.onaylanan) * 100).toFixed(1) : '0.0';
                const isSelected = categoryFilter === cat.kategori;
                const style = CATEGORY_COLORS[cat.kategori];

                return (
                  <div
                    key={cat.kategori}
                    onClick={() => setCategoryFilter(isSelected ? 'Tümü' : cat.kategori)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-emerald-600 ring-2 ring-emerald-500/20 bg-emerald-50/30'
                        : 'border-slate-100 bg-slate-50/60 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-1.5">
                      <span className="font-extrabold text-slate-900">{cat.kategori}</span>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`px-2 py-0.5 rounded-md border font-black text-[10.5px] ${style.badge}`}>
                          {cat.faaliyetSayisi} Faaliyet (%{pct})
                        </span>
                        <span className="text-[11px] font-bold text-slate-600">
                          {cat.katilan.toLocaleString('tr-TR')} Katılan · Katılım %{katilimPct}
                        </span>
                        <span className="text-[11px] font-extrabold text-amber-700">
                          {cat.saat.toLocaleString('tr-TR')} Saat
                        </span>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-slate-200/70 rounded-full overflow-hidden">
                      <div className={`h-full ${style.bar} rounded-full`} style={{ width: `${Math.max(8, pct)}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Yeşilay Gönüllüyüz Mobil Uygulama İndirme Sayıları */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-emerald-700" />
                  <span>Uygulama İndirme Sayıları</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Yeşilay Gönüllüyüz mobil uygulaması ({downloadStats.scopedMonths.length} aylık dönem)
                </p>
              </div>
              <Download className="w-4 h-4 text-emerald-600" />
            </div>

            {/* 3 Explicit Download Metric Cards */}
            <div className="space-y-3">
              {/* Toplam İndirme */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-[#00473e] to-emerald-700 text-white shadow-xs">
                <div className="flex items-center justify-between text-[11px] font-bold text-emerald-100">
                  <span>Toplam İndirme Sayısı (App Store + Google Play)</span>
                  <Download className="w-4 h-4 text-emerald-200" />
                </div>
                <p className="text-3xl font-black tracking-tight mt-1">
                  {downloadStats.total.toLocaleString('tr-TR')}
                </p>
                <p className="text-[10.5px] text-emerald-200 mt-1">
                  {formatDateTR(startDate)} – {formatDateTR(endDate)} tarih aralığı toplamı
                </p>
              </div>

              {/* App Store & Google Play split */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-extrabold text-slate-700">App Store (iOS)</span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 text-[10px] font-black">
                      %{downloadStats.appStorePct}
                    </span>
                  </div>
                  <p className="text-xl font-black text-slate-900 mt-1">
                    {downloadStats.appStore.toLocaleString('tr-TR')}
                  </p>
                  <span className="text-[10px] text-slate-500 font-medium block mt-0.5">iOS cihaz indirmeleri</span>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-extrabold text-emerald-900">Google Play Store</span>
                    <span className="px-1.5 py-0.5 rounded bg-emerald-200/80 text-emerald-900 text-[10px] font-black">
                      %{downloadStats.googlePlayPct}
                    </span>
                  </div>
                  <p className="text-xl font-black text-[#00473e] mt-1">
                    {downloadStats.googlePlay.toLocaleString('tr-TR')}
                  </p>
                  <span className="text-[10px] text-emerald-700 font-medium block mt-0.5">Android cihaz indirmeleri</span>
                </div>
              </div>

              {/* Combined visual ratio bar */}
              <div className="pt-1">
                <div className="flex items-center justify-between text-[10.5px] font-bold text-slate-600 mb-1.5">
                  <span>App Store (%{downloadStats.appStorePct})</span>
                  <span>Google Play Store (%{downloadStats.googlePlayPct})</span>
                </div>
                <div className="w-full h-3 rounded-full overflow-hidden flex bg-slate-100">
                  <div
                    className="bg-slate-800 h-full transition-all duration-300"
                    style={{ width: `${downloadStats.appStorePct}%` }}
                  />
                  <div
                    className="bg-emerald-600 h-full transition-all duration-300"
                    style={{ width: `${downloadStats.googlePlayPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Mini Monthly Trend Strip */}
          {downloadStats.scopedMonths.length > 0 && (
            <div className="mt-4 pt-3 border-t border-slate-100">
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-2">
                Dönem İçi Aylık İndirme Trendi
              </span>
              <div className="flex items-end gap-1.5 h-16">
                {downloadStats.scopedMonths.map((m) => {
                  const mTotal = m.appStore + m.googlePlay;
                  const maxM = Math.max(
                    ...downloadStats.scopedMonths.map((x) => x.appStore + x.googlePlay),
                    1
                  );
                  const hPct = Math.max(18, Math.round((mTotal / maxM) * 100));
                  return (
                    <div
                      key={m.month}
                      className="flex-1 flex flex-col items-center justify-end h-full group"
                      title={`${m.label} 2026: ${mTotal.toLocaleString('tr-TR')} (App Store: ${m.appStore.toLocaleString('tr-TR')} · Google Play: ${m.googlePlay.toLocaleString('tr-TR')})`}
                    >
                      <div
                        style={{ height: `${hPct}%` }}
                        className="w-full rounded-t-md bg-gradient-to-t from-emerald-700 to-lime-500 group-hover:from-emerald-600 group-hover:to-lime-400 transition-all"
                      />
                      <span className="text-[9px] font-bold text-slate-500 mt-1 truncate max-w-full">
                        {m.label.slice(0, 3)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* SECTION: FAALİYET BAZLI GÖNÜLLÜ BİLGİLERİ TABLOSU */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <UsersRound className="w-4 h-4 text-emerald-700" />
              <span>Faaliyet Bazlı CRM Gönüllü Katılım & Saat Dökümü ({filteredActivities.length} Faaliyet)</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Her faaliyet için başvuran, onaylanan, katılan sayıları, katılım/kontenjan doluluk oranları ve toplam gönüllülük saati
            </p>
          </div>

          <div className="relative w-full md:w-64">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Faaliyet, il, ilçe veya şube ara..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
          </div>
        </div>

        <div className="overflow-x-auto mt-4 rounded-xl border border-slate-200/80">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 font-bold text-slate-600 border-b border-slate-200">
              <tr>
                <th className="py-3 px-3.5">Tarih & Kod</th>
                <th className="py-3 px-3.5">Faaliyet Adı & Kategori</th>
                <th className="py-3 px-3.5">Faaliyet Sahibi</th>
                <th className="py-3 px-3.5">İl / İlçe / Şube</th>
                <th className="py-3 px-3.5 text-right">Kontenjan</th>
                <th className="py-3 px-3.5 text-right">Başvuran</th>
                <th className="py-3 px-3.5 text-right">Onaylanan</th>
                <th className="py-3 px-3.5 text-right">Katılan</th>
                <th className="py-3 px-3.5">Katılım Oranı</th>
                <th className="py-3 px-3.5">Kontenjan Doluluk</th>
                <th className="py-3 px-3.5 text-right">Gönüllülük Saati</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleActivities.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-10 text-center text-slate-400 font-semibold">
                    Seçili filtre kriterlerine uygun CRM faaliyet kaydı bulunamadı.
                  </td>
                </tr>
              ) : (
                visibleActivities.map((act) => {
                  const katilimPct =
                    act.onaylanan > 0 ? ((act.katilan / act.onaylanan) * 100).toFixed(1) : '0.0';
                  const dolulukPct =
                    act.kontenjan > 0 ? ((act.onaylanan / act.kontenjan) * 100).toFixed(1) : '0.0';
                  const totalHours = act.katilan * act.sureSaat;
                  const catStyle = CATEGORY_COLORS[act.kategori];

                  return (
                    <tr key={act.id} className="hover:bg-emerald-50/25 transition-colors">
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <div className="font-bold text-slate-900">{formatDateTR(act.tarih)}</div>
                        <div className="font-mono text-[10px] text-slate-400 font-bold">{act.id}</div>
                      </td>
                      <td className="py-3 px-3.5 min-w-[220px]">
                        <div className="font-bold text-slate-900 leading-snug">{act.ad}</div>
                        <span className={`inline-block mt-1 px-2 py-0.5 rounded-md border text-[9.5px] font-bold ${catStyle.badge}`}>
                          {act.kategori}
                        </span>
                      </td>
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 font-bold text-[10.5px]">
                          {act.faaliyetSahibi}
                        </span>
                      </td>
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <div className="font-bold text-slate-800 flex items-center gap-1">
                          <span>{act.il}</span>
                          <span className="text-slate-300">/</span>
                          <span className="text-emerald-700">{act.ilce}</span>
                        </div>
                        <div className="text-[10.5px] text-slate-500">{act.sube}</div>
                      </td>
                      <td className="py-3 px-3.5 text-right font-semibold text-slate-500 whitespace-nowrap">
                        {act.kontenjan}
                      </td>
                      <td className="py-3 px-3.5 text-right font-bold text-slate-700 whitespace-nowrap">
                        {act.basvuran}
                      </td>
                      <td className="py-3 px-3.5 text-right font-bold text-blue-700 whitespace-nowrap">
                        {act.onaylanan}
                      </td>
                      <td className="py-3 px-3.5 text-right font-black text-emerald-700 whitespace-nowrap">
                        {act.katilan}
                      </td>
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          <div className="w-12 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div
                              className="bg-emerald-600 h-full rounded-full"
                              style={{ width: `${Math.min(100, Number(katilimPct))}%` }}
                            />
                          </div>
                          <span className="font-extrabold text-emerald-800">%{katilimPct}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          <div className="w-12 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div
                              className="bg-blue-600 h-full rounded-full"
                              style={{ width: `${Math.min(100, Number(dolulukPct))}%` }}
                            />
                          </div>
                          <span className="font-extrabold text-blue-800">%{dolulukPct}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3.5 text-right whitespace-nowrap">
                        <div className="font-black text-amber-700">
                          {totalHours.toLocaleString('tr-TR')} Saat
                        </div>
                        <div className="text-[10px] text-slate-400 font-semibold">
                          {act.katilan} × {act.sureSaat} sa
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
            {filteredActivities.length > 0 && (
              <tfoot className="bg-emerald-50/70 border-t-2 border-emerald-200 font-black text-slate-900">
                <tr>
                  <td colSpan={4} className="py-3 px-3.5 text-emerald-950">
                    GENEL TOPLAM ({metrics.toplamFaaliyet} Faaliyet · {metrics.enAzBirFaaliyetKatilanTekilGonullu.toLocaleString('tr-TR')} Tekil Gönüllü)
                  </td>
                  <td className="py-3 px-3.5 text-right text-slate-600">
                    {metrics.toplamKontenjan.toLocaleString('tr-TR')}
                  </td>
                  <td className="py-3 px-3.5 text-right text-slate-800">
                    {metrics.toplamBasvuran.toLocaleString('tr-TR')}
                  </td>
                  <td className="py-3 px-3.5 text-right text-blue-800">
                    {metrics.toplamOnaylanan.toLocaleString('tr-TR')}
                  </td>
                  <td className="py-3 px-3.5 text-right text-emerald-800">
                    {metrics.toplamKatilan.toLocaleString('tr-TR')}
                  </td>
                  <td className="py-3 px-3.5 text-emerald-800">%{metrics.katilimOrani}</td>
                  <td className="py-3 px-3.5 text-blue-800">%{metrics.kontenjanDolulukOrani}</td>
                  <td className="py-3 px-3.5 text-right text-amber-800">
                    {metrics.toplamGonullulukSaati.toLocaleString('tr-TR')} Saat
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>

        {filteredActivities.length > 25 && (
          <div className="mt-3 flex items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              Gösterilen:{' '}
              <strong className="text-slate-800">{visibleActivities.length}</strong> /{' '}
              <strong className="text-slate-800">{filteredActivities.length}</strong> faaliyet
            </span>
            <button
              type="button"
              onClick={() => setShowAllRows((prev) => !prev)}
              className="px-3.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold transition-colors cursor-pointer"
            >
              {showAllRows
                ? 'İlk 25 Kaydı Göster'
                : `Tümünü Göster (+${filteredActivities.length - 25} Faaliyet)`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
