import { ProvinceData } from '../types';
import { jitterFloat, jitterInt } from '../utils/dataRandomizer';

let bagisRandomSeed = 0;

export function setBagisRandomSeed(seed: number): void {
  bagisRandomSeed = seed;
}

export function getBagisRandomSeed(): number {
  return bagisRandomSeed;
}

export interface MonthlyDonationPoint {
  month: string;
  shortMonth: string;
  bireyselM: number; // Milyon TL
  kurumsalM: number; // Milyon TL
  sponsorlukM: number; // Milyon TL
  toplamM: number; // Milyon TL
  oncekiYilM: number; // 2025 Milyon TL
  bagisciSayisi: number;
}

export interface DonationChannelRecord {
  id: string;
  name: string;
  category: 'Dijital' | 'Kurumsal' | 'Saha' | 'Düzenli';
  tutarM: number;
  bagisciSayisi: number;
  ortalamaBagisTL: number;
  payOrani: number;
  yillikArtis: number;
  color: string;
}

export interface SponsorshipRecord {
  id: string;
  kod: string;
  kurumAdi: string;
  sektor: string;
  paketTuru: 'Ana Sponsor' | 'Platin Sponsor' | 'Altın Sponsor' | 'Etkinlik Sponsoru';
  destekAlani: string;
  tutarM: number;
  sozlesmeDonemi: string;
  gerceklesmeOrani: number;
  durum: 'Aktif' | 'Yenilemede' | 'Tamamlandı';
  sorumluIl: string;
}

export interface DonationCampaignRecord {
  id: string;
  kod: string;
  ad: string;
  kategori: 'Eğitim & Burs' | 'Klinik & YEDAM' | 'Ramazan & Zekat' | 'Spor & Gençlik' | 'Altyapı & Kamp';
  hedefM: number;
  toplananM: number;
  bagisciSayisi: number;
  gerceklesmeOrani: number;
  durum: 'Aktif' | 'Hedef Aşıldı' | 'Tamamlandı';
}

export interface SmsKeywordCampaign {
  id: string;
  anahtarKelime: string;
  kisaKod: string;
  aciklama: string;
  birimTutarTL: number;
  gonderilenSms: number;
  basariliTahsilatOrani: number; // %
  toplamTutarTL: number;
  toplamTutarM: number;
  tekilNumara: number;
  aboneSayisi: number;
  yillikArtis: number; // %
  color: string;
}

export interface SmsOperatorStat {
  id: string;
  operator: string;
  gonderilenSms: number;
  toplamTutarTL: number;
  payOrani: number; // %
  tahsilatOrani: number; // %
  color: string;
}

export interface MonthlySmsPoint {
  month: string;
  shortMonth: string;
  gonderilenSms: number;
  toplamTutarTL: number;
  oncekiYilSms: number;
  aboneSms: number;
}

export interface ProvinceBagisStats {
  provinceId: string;
  provinceName: string;
  plate: number;
  region: string;
  toplamBagisM: number; // Milyon TL
  bireyselM: number;
  kurumsalM: number;
  sponsorlukM: number;
  bagisciSayisi: number;
  duzenliBagisci: number;
  kurumsalSponsorSayisi: number;
  smsAdedi: number;
  smsTutarTL: number;
  yillikArtis: number; // %
  tier: 'Lider' | 'Yüksek' | 'Orta' | 'Gelişen';
  aylikTrend: { label: string; tutarM: number }[];
  topKanal: string;
}

export const MAJOR_DONATION_HUBS = new Set<string>([
  'istanbul',
  'ankara',
  'izmir',
  'bursa',
  'kocaeli',
  'antalya',
  'konya',
  'gaziantep',
  'kayseri',
  'adana',
]);

const BASE_MONTHLY_DONATIONS: MonthlyDonationPoint[] = [
  { month: 'Ocak', shortMonth: 'Oca', bireyselM: 14.2, kurumsalM: 10.8, sponsorlukM: 7.4, toplamM: 32.4, oncekiYilM: 25.8, bagisciSayisi: 14250 },
  { month: 'Şubat', shortMonth: 'Şub', bireyselM: 15.6, kurumsalM: 11.4, sponsorlukM: 8.1, toplamM: 35.1, oncekiYilM: 28.1, bagisciSayisi: 15480 },
  { month: 'Mart', shortMonth: 'Mar', bireyselM: 28.4, kurumsalM: 18.6, sponsorlukM: 14.2, toplamM: 61.2, oncekiYilM: 47.5, bagisciSayisi: 29840 }, // Yeşilay Haftası + Ramazan
  { month: 'Nisan', shortMonth: 'Nis', bireyselM: 22.8, kurumsalM: 14.5, sponsorlukM: 11.3, toplamM: 48.6, oncekiYilM: 39.2, bagisciSayisi: 22610 },
  { month: 'Mayıs', shortMonth: 'May', bireyselM: 16.4, kurumsalM: 12.1, sponsorlukM: 13.8, toplamM: 42.3, oncekiYilM: 34.0, bagisciSayisi: 16920 }, // Bisiklet Turu sponsorlukları
  { month: 'Haziran', shortMonth: 'Haz', bireyselM: 18.9, kurumsalM: 13.2, sponsorlukM: 9.6, toplamM: 41.7, oncekiYilM: 33.4, bagisciSayisi: 18450 },
  { month: 'Temmuz', shortMonth: 'Tem', bireyselM: 14.8, kurumsalM: 10.6, sponsorlukM: 8.5, toplamM: 33.9, oncekiYilM: 27.9, bagisciSayisi: 13890 },
  { month: 'Ağustos', shortMonth: 'Ağu', bireyselM: 13.9, kurumsalM: 10.2, sponsorlukM: 8.2, toplamM: 32.3, oncekiYilM: 26.8, bagisciSayisi: 13120 },
  { month: 'Eylül', shortMonth: 'Eyl', bireyselM: 17.5, kurumsalM: 12.8, sponsorlukM: 10.4, toplamM: 40.7, oncekiYilM: 33.1, bagisciSayisi: 17640 },
  { month: 'Ekim', shortMonth: 'Eki', bireyselM: 16.8, kurumsalM: 12.4, sponsorlukM: 9.9, toplamM: 39.1, oncekiYilM: 31.6, bagisciSayisi: 16210 },
  { month: 'Kasım', shortMonth: 'Kas', bireyselM: 17.2, kurumsalM: 13.1, sponsorlukM: 9.4, toplamM: 39.7, oncekiYilM: 32.2, bagisciSayisi: 16590 },
  { month: 'Aralık', shortMonth: 'Ara', bireyselM: 19.8, kurumsalM: 15.2, sponsorlukM: 11.6, toplamM: 46.6, oncekiYilM: 37.8, bagisciSayisi: 19820 },
];

const BASE_CHANNELS: DonationChannelRecord[] = [
  {
    id: 'online_web',
    name: 'Online Bağış Platformu (Web & Mobil)',
    category: 'Dijital',
    tutarM: 142.8,
    bagisciSayisi: 84200,
    ortalamaBagisTL: 1696,
    payOrani: 28.9,
    yillikArtis: 26.4,
    color: '#059669',
  },
  {
    id: 'kurumsal_sponsorluk',
    name: 'Kurumsal Sponsorluk & Stratejik Destek',
    category: 'Kurumsal',
    tutarM: 122.4,
    bagisciSayisi: 148,
    ortalamaBagisTL: 827027,
    payOrani: 24.8,
    yillikArtis: 21.8,
    color: '#d97706',
  },
  {
    id: 'kurumsal_havale',
    name: 'Kurumsal Havale / EFT & Şartlı Bağış',
    category: 'Kurumsal',
    tutarM: 94.6,
    bagisciSayisi: 1420,
    ortalamaBagisTL: 66620,
    payOrani: 19.2,
    yillikArtis: 17.5,
    color: '#0284c7',
  },
  {
    id: 'zekat_fitre',
    name: 'Zekat, Fitre & Özel Gün Bağışları',
    category: 'Düzenli',
    tutarM: 68.4,
    bagisciSayisi: 38900,
    ortalamaBagisTL: 1758,
    payOrani: 13.9,
    yillikArtis: 23.1,
    color: '#7c3aed',
  },
  {
    id: 'sms_2423',
    name: 'SMS Bağış Hattı (2423) & Dijital Abonelik',
    category: 'Düzenli',
    tutarM: 36.2,
    bagisciSayisi: 54600,
    ortalamaBagisTL: 663,
    payOrani: 7.3,
    yillikArtis: 14.9,
    color: '#0d9488',
  },
  {
    id: 'sube_saha',
    name: '81 İl Şube & Saha Etkinlik Bağışları',
    category: 'Saha',
    tutarM: 29.2,
    bagisciSayisi: 15552,
    ortalamaBagisTL: 1878,
    payOrani: 5.9,
    yillikArtis: 12.2,
    color: '#e11d48',
  },
];

const BASE_SPONSORSHIPS: SponsorshipRecord[] = [
  {
    id: 'sp_1',
    kod: 'SPN-2026-01',
    kurumAdi: 'Ziraat Finans Grubu',
    sektor: 'Finans & Bankacılık',
    paketTuru: 'Ana Sponsor',
    destekAlani: 'YEDAM 81 İl Danışmanlık Ağı & Dijital Altyapı',
    tutarM: 24.5,
    sozlesmeDonemi: '2026–2028',
    gerceklesmeOrani: 100,
    durum: 'Aktif',
    sorumluIl: 'İstanbul',
  },
  {
    id: 'sp_2',
    kod: 'SPN-2026-02',
    kurumAdi: 'Türk Hava Yolları',
    sektor: 'Havacılık & Ulaşım',
    paketTuru: 'Ana Sponsor',
    destekAlani: 'UYEF Uluslararası Zirve & Geleneksel Bisiklet Turu',
    tutarM: 21.0,
    sozlesmeDonemi: '2026–2027',
    gerceklesmeOrani: 95,
    durum: 'Aktif',
    sorumluIl: 'İstanbul',
  },
  {
    id: 'sp_3',
    kod: 'SPN-2026-03',
    kurumAdi: 'Turkcell İletişim Hizmetleri',
    sektor: 'Telekomünikasyon',
    paketTuru: 'Platin Sponsor',
    destekAlani: '2423 SMS Altyapısı & Dijital Bağımlılıkla Mücadele',
    tutarM: 16.8,
    sozlesmeDonemi: '2026–2027',
    gerceklesmeOrani: 92,
    durum: 'Aktif',
    sorumluIl: 'İstanbul',
  },
  {
    id: 'sp_4',
    kod: 'SPN-2026-04',
    kurumAdi: 'Borsa İstanbul & Vakıf Katılım',
    sektor: 'Finans & Bankacılık',
    paketTuru: 'Platin Sponsor',
    destekAlani: 'Genç Yeşilay Üniversite Kulüpleri & Burs Fonu',
    tutarM: 13.4,
    sozlesmeDonemi: '2026',
    gerceklesmeOrani: 88,
    durum: 'Aktif',
    sorumluIl: 'İstanbul',
  },
  {
    id: 'sp_5',
    kod: 'SPN-2026-05',
    kurumAdi: 'Tüpraş & Enerji Ortaklığı',
    sektor: 'Enerji & Sanayi',
    paketTuru: 'Platin Sponsor',
    destekAlani: 'REHAB Rehabilitasyon Merkezi Donanım & GES Desteği',
    tutarM: 11.6,
    sozlesmeDonemi: '2026–2027',
    gerceklesmeOrani: 84,
    durum: 'Aktif',
    sorumluIl: 'Kocaeli',
  },
  {
    id: 'sp_6',
    kod: 'SPN-2026-06',
    kurumAdi: 'ASELSAN Teknoloji Destek Programı',
    sektor: 'Savunma & Teknoloji',
    paketTuru: 'Altın Sponsor',
    destekAlani: 'Gençlik Merkezleri STEM & Robotik Atölyeleri',
    tutarM: 8.9,
    sozlesmeDonemi: '2026',
    gerceklesmeOrani: 90,
    durum: 'Aktif',
    sorumluIl: 'Ankara',
  },
  {
    id: 'sp_7',
    kod: 'SPN-2026-07',
    kurumAdi: 'BİM & Perakende Sosyal Etki Fonu',
    sektor: 'Perakende',
    paketTuru: 'Altın Sponsor',
    destekAlani: '81 İl Okul TBM Eğitim Materyali Baskı & Dağıtım',
    tutarM: 7.8,
    sozlesmeDonemi: '2026',
    gerceklesmeOrani: 96,
    durum: 'Aktif',
    sorumluIl: 'İstanbul',
  },
  {
    id: 'sp_8',
    kod: 'SPN-2026-08',
    kurumAdi: 'Anadolu Sağlık & İlaç Birliği',
    sektor: 'Sağlık',
    paketTuru: 'Altın Sponsor',
    destekAlani: 'Klinik Araştırma Sempozyumu & Uzmanlık Eğitimleri',
    tutarM: 6.4,
    sozlesmeDonemi: '2025–2026',
    gerceklesmeOrani: 78,
    durum: 'Yenilemede',
    sorumluIl: 'Ankara',
  },
  {
    id: 'sp_9',
    kod: 'SPN-2026-09',
    kurumAdi: 'Bursa Otomotiv Sanayicileri Platformu',
    sektor: 'Otomotiv & Üretim',
    paketTuru: 'Etkinlik Sponsoru',
    destekAlani: 'Bursa & Marmara Sağlıklı Yaşam Spor Festivalleri',
    tutarM: 4.8,
    sozlesmeDonemi: '2026',
    gerceklesmeOrani: 100,
    durum: 'Tamamlandı',
    sorumluIl: 'Bursa',
  },
  {
    id: 'sp_10',
    kod: 'SPN-2026-10',
    kurumAdi: 'Ege İhracatçılar & Liman Ortaklığı',
    sektor: 'Lojistik & Ticaret',
    paketTuru: 'Etkinlik Sponsoru',
    destekAlani: 'İzmir YEDAM Aile Atölyeleri & Gençlik Kampı',
    tutarM: 4.1,
    sozlesmeDonemi: '2026',
    gerceklesmeOrani: 82,
    durum: 'Aktif',
    sorumluIl: 'İzmir',
  },
  {
    id: 'sp_11',
    kod: 'SPN-2026-11',
    kurumAdi: 'Akdeniz Turizm Yatırımcıları Birliği',
    sektor: 'Turizm & Hizmet',
    paketTuru: 'Etkinlik Sponsoru',
    destekAlani: 'Düzce & Osmaniye Kamp Merkezleri Yaz Dönemi Desteği',
    tutarM: 3.1,
    sozlesmeDonemi: '2026',
    gerceklesmeOrani: 74,
    durum: 'Yenilemede',
    sorumluIl: 'Antalya',
  },
];

const BASE_CAMPAIGNS: DonationCampaignRecord[] = [
  {
    id: 'cmp_1',
    kod: 'KMP-2026-01',
    ad: 'YEDAM Ücretsiz Danışmanlık Destek Fonu',
    kategori: 'Klinik & YEDAM',
    hedefM: 120.0,
    toplananM: 132.4,
    bagisciSayisi: 62400,
    gerceklesmeOrani: 110,
    durum: 'Hedef Aşıldı',
  },
  {
    id: 'cmp_2',
    kod: 'KMP-2026-02',
    ad: 'Ramazan Zekat, Fitre & İyilik Seferberliği',
    kategori: 'Ramazan & Zekat',
    hedefM: 85.0,
    toplananM: 94.8,
    bagisciSayisi: 51200,
    gerceklesmeOrani: 112,
    durum: 'Hedef Aşıldı',
  },
  {
    id: 'cmp_3',
    kod: 'KMP-2026-03',
    ad: 'Bağımsız Gelecek Gençlik & Burs Fonu',
    kategori: 'Eğitim & Burs',
    hedefM: 75.0,
    toplananM: 68.5,
    bagisciSayisi: 31800,
    gerceklesmeOrani: 91,
    durum: 'Aktif',
  },
  {
    id: 'cmp_4',
    kod: 'KMP-2026-04',
    ad: 'REHAB Rehabilitasyon Merkezi Donanım Kampanyası',
    kategori: 'Altyapı & Kamp',
    hedefM: 90.0,
    toplananM: 82.6,
    bagisciSayisi: 18900,
    gerceklesmeOrani: 92,
    durum: 'Aktif',
  },
  {
    id: 'cmp_5',
    kod: 'KMP-2026-05',
    ad: 'Geleneksel Yeşilay Bisiklet Turu & Spor Sponsorluğu',
    kategori: 'Spor & Gençlik',
    hedefM: 55.0,
    toplananM: 61.2,
    bagisciSayisi: 14300,
    gerceklesmeOrani: 111,
    durum: 'Tamamlandı',
  },
  {
    id: 'cmp_6',
    kod: 'KMP-2026-06',
    ad: 'Düzce & Osmaniye Gençlik Kampı Doğa Fonu',
    kategori: 'Altyapı & Kamp',
    hedefM: 60.0,
    toplananM: 54.1,
    bagisciSayisi: 16220,
    gerceklesmeOrani: 90,
    durum: 'Aktif',
  },
];

// 2423 Yeşilay SMS Bağış Hattı — Anahtar Kelime Bazlı İstatistikler (Toplam: 490.500 SMS · ₺36.200.000)
const BASE_SMS_KEYWORDS: SmsKeywordCampaign[] = [
  {
    id: 'sms_kw_bagis',
    anahtarKelime: 'BAĞIŞ',
    kisaKod: '2423',
    aciklama: 'Genel Yeşilay Bağımlılıkla Mücadele Destek SMS',
    birimTutarTL: 50,
    gonderilenSms: 248400,
    basariliTahsilatOrani: 96.8,
    toplamTutarTL: 12420000,
    toplamTutarM: 12.42,
    tekilNumara: 164200,
    aboneSayisi: 8420,
    yillikArtis: 16.4,
    color: '#0d9488',
  },
  {
    id: 'sms_kw_yedam',
    anahtarKelime: 'YEDAM',
    kisaKod: '2423',
    aciklama: 'YEDAM Ücretsiz Psikososyal Danışmanlık Fonu',
    birimTutarTL: 100,
    gonderilenSms: 118600,
    basariliTahsilatOrani: 97.2,
    toplamTutarTL: 11860000,
    toplamTutarM: 11.86,
    tekilNumara: 86400,
    aboneSayisi: 5890,
    yillikArtis: 21.3,
    color: '#7c3aed',
  },
  {
    id: 'sms_kw_ramazan',
    anahtarKelime: 'RAMAZAN',
    kisaKod: '2423',
    aciklama: 'Ramazan, Fitre & İyilik Seferberliği SMS Kampanyası',
    birimTutarTL: 150,
    gonderilenSms: 46200,
    basariliTahsilatOrani: 95.9,
    toplamTutarTL: 6930000,
    toplamTutarM: 6.93,
    tekilNumara: 39800,
    aboneSayisi: 1140,
    yillikArtis: 18.7,
    color: '#d97706',
  },
  {
    id: 'sms_kw_genclik',
    anahtarKelime: 'GENCLIK',
    kisaKod: '2423',
    aciklama: 'Genç Yeşilay Kulüpleri, Kamp & Spor Destek Fonu',
    birimTutarTL: 50,
    gonderilenSms: 54800,
    basariliTahsilatOrani: 96.1,
    toplamTutarTL: 2740000,
    toplamTutarM: 2.74,
    tekilNumara: 41200,
    aboneSayisi: 1950,
    yillikArtis: 12.8,
    color: '#059669',
  },
  {
    id: 'sms_kw_destek',
    anahtarKelime: 'DESTEK',
    kisaKod: '2423',
    aciklama: 'Aylık Düzenli SMS Bağış Aboneliği',
    birimTutarTL: 100,
    gonderilenSms: 22500,
    basariliTahsilatOrani: 98.1,
    toplamTutarTL: 2250000,
    toplamTutarM: 2.25,
    tekilNumara: 11250,
    aboneSayisi: 5100,
    yillikArtis: 24.5,
    color: '#0284c7',
  },
];

// GSM Operatör Bazlı SMS Bağış Dağılımı (Toplam: 490.500 SMS · ₺36.200.000)
const BASE_SMS_OPERATORS: SmsOperatorStat[] = [
  {
    id: 'op_turkcell',
    operator: 'Turkcell',
    gonderilenSms: 215820,
    toplamTutarTL: 16290000,
    payOrani: 44.0,
    tahsilatOrani: 97.4,
    color: '#f59e0b',
  },
  {
    id: 'op_tt',
    operator: 'Türk Telekom',
    gonderilenSms: 156960,
    toplamTutarTL: 11222000,
    payOrani: 32.0,
    tahsilatOrani: 96.2,
    color: '#0284c7',
  },
  {
    id: 'op_vodafone',
    operator: 'Vodafone',
    gonderilenSms: 117720,
    toplamTutarTL: 8688000,
    payOrani: 24.0,
    tahsilatOrani: 95.8,
    color: '#e11d48',
  },
];

// 2026 Aylık Gönderilen SMS ve TL Karşılığı (Toplam: 490.500 SMS · ₺36.200.000)
const BASE_MONTHLY_SMS: MonthlySmsPoint[] = [
  { month: 'Ocak', shortMonth: 'Oca', gonderilenSms: 31200, toplamTutarTL: 2240000, oncekiYilSms: 26800, aboneSms: 1850 },
  { month: 'Şubat', shortMonth: 'Şub', gonderilenSms: 33800, toplamTutarTL: 2420000, oncekiYilSms: 29100, aboneSms: 1920 },
  { month: 'Mart', shortMonth: 'Mar', gonderilenSms: 74600, toplamTutarTL: 5980000, oncekiYilSms: 61400, aboneSms: 2240 }, // Yeşilay Haftası + Ramazan
  { month: 'Nisan', shortMonth: 'Nis', gonderilenSms: 52400, toplamTutarTL: 4160000, oncekiYilSms: 44200, aboneSms: 2180 },
  { month: 'Mayıs', shortMonth: 'May', gonderilenSms: 38200, toplamTutarTL: 2740000, oncekiYilSms: 33500, aboneSms: 2040 },
  { month: 'Haziran', shortMonth: 'Haz', gonderilenSms: 41500, toplamTutarTL: 3040000, oncekiYilSms: 36200, aboneSms: 2090 },
  { month: 'Temmuz', shortMonth: 'Tem', gonderilenSms: 32900, toplamTutarTL: 2310000, oncekiYilSms: 28900, aboneSms: 1980 },
  { month: 'Ağustos', shortMonth: 'Ağu', gonderilenSms: 31600, toplamTutarTL: 2220000, oncekiYilSms: 27800, aboneSms: 1960 },
  { month: 'Eylül', shortMonth: 'Eyl', gonderilenSms: 38900, toplamTutarTL: 2820000, oncekiYilSms: 33900, aboneSms: 2120 },
  { month: 'Ekim', shortMonth: 'Eki', gonderilenSms: 36400, toplamTutarTL: 2610000, oncekiYilSms: 31800, aboneSms: 2150 },
  { month: 'Kasım', shortMonth: 'Kas', gonderilenSms: 37200, toplamTutarTL: 2680000, oncekiYilSms: 32400, aboneSms: 2210 },
  { month: 'Aralık', shortMonth: 'Ara', gonderilenSms: 41800, toplamTutarTL: 2980000, oncekiYilSms: 36100, aboneSms: 2360 },
];

// Realistic provincial economic & donor weighting (calibrated to sum cleanly ~493.6M TL nationwide)
const PROVINCE_DONATION_WEIGHTS: Record<string, number> = {
  istanbul: 138.4,
  ankara: 56.2,
  izmir: 38.6,
  bursa: 24.8,
  kocaeli: 19.4,
  antalya: 18.2,
  konya: 16.5,
  gaziantep: 14.2,
  kayseri: 12.8,
  adana: 11.9,
  mersin: 9.4,
  eskisehir: 8.6,
  sakarya: 8.2,
  samsun: 7.9,
  denizli: 7.4,
  trabzon: 6.8,
  tekirdag: 6.5,
  manisa: 6.2,
  balikesir: 5.9,
  diyarbakir: 5.7,
  sanliurfa: 5.4,
  kahramanmaras: 4.9,
  hatay: 4.7,
  malatya: 4.4,
  erzurum: 4.2,
  aydin: 4.1,
  mugla: 3.9,
  sivas: 3.6,
  afyonkarahisar: 3.4,
  duzce: 3.2,
  bolu: 2.9,
  elazig: 2.8,
  van: 2.7,
  kktc: 3.1,
};

function hashProvince(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function getMonthlyDonationSeries(): MonthlyDonationPoint[] {
  if (bagisRandomSeed === 0) return BASE_MONTHLY_DONATIONS;
  return BASE_MONTHLY_DONATIONS.map((pt, idx) => {
    const bireyselM = jitterFloat(pt.bireyselM, bagisRandomSeed, `bagis_m_bir_${idx}`, 0.82, 1.24, 1, 5);
    const kurumsalM = jitterFloat(pt.kurumsalM, bagisRandomSeed, `bagis_m_kur_${idx}`, 0.82, 1.24, 1, 4);
    const sponsorlukM = jitterFloat(pt.sponsorlukM, bagisRandomSeed, `bagis_m_spn_${idx}`, 0.82, 1.24, 1, 3);
    const toplamM = Number((bireyselM + kurumsalM + sponsorlukM).toFixed(1));
    const oncekiYilM = jitterFloat(pt.oncekiYilM, bagisRandomSeed, `bagis_m_prev_${idx}`, 0.85, 1.18, 1, 12);
    const bagisciSayisi = jitterInt(pt.bagisciSayisi, bagisRandomSeed, `bagis_m_don_${idx}`, 0.84, 1.22, 4000);
    return { ...pt, bireyselM, kurumsalM, sponsorlukM, toplamM, oncekiYilM, bagisciSayisi };
  });
}

export function getDonationChannels(): DonationChannelRecord[] {
  if (bagisRandomSeed === 0) return BASE_CHANNELS;
  const raw = BASE_CHANNELS.map((ch, idx) => {
    const tutarM = jitterFloat(ch.tutarM, bagisRandomSeed, `bagis_ch_t_${idx}`, 0.82, 1.24, 1, 10);
    const bagisciSayisi = jitterInt(ch.bagisciSayisi, bagisRandomSeed, `bagis_ch_d_${idx}`, 0.82, 1.24, 50);
    const yillikArtis = jitterFloat(ch.yillikArtis, bagisRandomSeed, `bagis_ch_g_${idx}`, 0.75, 1.32, 1, 4);
    return { ...ch, tutarM, bagisciSayisi, yillikArtis };
  });
  const totalM = raw.reduce((s, c) => s + c.tutarM, 0) || 1;
  return raw.map((c) => ({
    ...c,
    payOrani: Number(((c.tutarM / totalM) * 100).toFixed(1)),
    ortalamaBagisTL: Math.round((c.tutarM * 1_000_000) / Math.max(1, c.bagisciSayisi)),
  }));
}

export function getSponsorshipPortfolio(): SponsorshipRecord[] {
  if (bagisRandomSeed === 0) return BASE_SPONSORSHIPS;
  return BASE_SPONSORSHIPS.map((sp, idx) => ({
    ...sp,
    tutarM: jitterFloat(sp.tutarM, bagisRandomSeed, `bagis_sp_t_${idx}`, 0.82, 1.24, 1, 2),
    gerceklesmeOrani:
      sp.gerceklesmeOrani >= 100
        ? 100
        : Math.min(99, Math.max(60, jitterInt(sp.gerceklesmeOrani, bagisRandomSeed, `bagis_sp_g_${idx}`, 0.85, 1.15, 60))),
  }));
}

export function getDonationCampaigns(): DonationCampaignRecord[] {
  if (bagisRandomSeed === 0) return BASE_CAMPAIGNS;
  return BASE_CAMPAIGNS.map((cmp, idx) => {
    const toplananM = jitterFloat(cmp.toplananM, bagisRandomSeed, `bagis_cmp_t_${idx}`, 0.84, 1.22, 1, 20);
    const bagisciSayisi = jitterInt(cmp.bagisciSayisi, bagisRandomSeed, `bagis_cmp_d_${idx}`, 0.84, 1.22, 5000);
    const gerceklesmeOrani = Math.round((toplananM / cmp.hedefM) * 100);
    return {
      ...cmp,
      toplananM,
      bagisciSayisi,
      gerceklesmeOrani,
      durum: gerceklesmeOrani >= 100 ? 'Hedef Aşıldı' : cmp.durum,
    };
  });
}

export function getSmsKeywordCampaigns(): SmsKeywordCampaign[] {
  if (bagisRandomSeed === 0) return BASE_SMS_KEYWORDS;
  return BASE_SMS_KEYWORDS.map((kw, idx) => {
    const gonderilenSms = jitterInt(kw.gonderilenSms, bagisRandomSeed, `bagis_sms_kw_${idx}`, 0.82, 1.24, 5000);
    const toplamTutarTL = gonderilenSms * kw.birimTutarTL;
    const toplamTutarM = Number((toplamTutarTL / 1_000_000).toFixed(2));
    const tekilNumara = Math.min(gonderilenSms, jitterInt(kw.tekilNumara, bagisRandomSeed, `bagis_sms_u_${idx}`, 0.82, 1.24, 3000));
    const aboneSayisi = jitterInt(kw.aboneSayisi, bagisRandomSeed, `bagis_sms_sub_${idx}`, 0.82, 1.24, 400);
    const yillikArtis = jitterFloat(kw.yillikArtis, bagisRandomSeed, `bagis_sms_g_${idx}`, 0.75, 1.3, 1, 3);
    return {
      ...kw,
      gonderilenSms,
      toplamTutarTL,
      toplamTutarM,
      tekilNumara,
      aboneSayisi,
      yillikArtis,
    };
  });
}

export function getSmsOperatorStats(): SmsOperatorStat[] {
  const keywords = getSmsKeywordCampaigns();
  const totalSms = keywords.reduce((s, k) => s + k.gonderilenSms, 0);
  const totalTL = keywords.reduce((s, k) => s + k.toplamTutarTL, 0);

  if (bagisRandomSeed === 0) return BASE_SMS_OPERATORS;
  return BASE_SMS_OPERATORS.map((op) => ({
    ...op,
    gonderilenSms: Math.round((totalSms * op.payOrani) / 100),
    toplamTutarTL: Math.round((totalTL * op.payOrani) / 100),
  }));
}

export function getMonthlySmsSeries(): MonthlySmsPoint[] {
  if (bagisRandomSeed === 0) return BASE_MONTHLY_SMS;
  const keywords = getSmsKeywordCampaigns();
  const baseTotalSms = BASE_MONTHLY_SMS.reduce((s, m) => s + m.gonderilenSms, 0) || 1;
  const baseTotalTL = BASE_MONTHLY_SMS.reduce((s, m) => s + m.toplamTutarTL, 0) || 1;
  const currentSms = keywords.reduce((s, k) => s + k.gonderilenSms, 0);
  const currentTL = keywords.reduce((s, k) => s + k.toplamTutarTL, 0);
  const smsRatio = currentSms / baseTotalSms;
  const tlRatio = currentTL / baseTotalTL;

  return BASE_MONTHLY_SMS.map((pt, idx) => ({
    ...pt,
    gonderilenSms: Math.round(pt.gonderilenSms * smsRatio),
    toplamTutarTL: Math.round(pt.toplamTutarTL * tlRatio),
    oncekiYilSms: jitterInt(pt.oncekiYilSms, bagisRandomSeed, `bagis_sms_prev_${idx}`, 0.86, 1.16, 10000),
    aboneSms: Math.round(pt.aboneSms * smsRatio),
  }));
}

export function getBagisStatsForProvince(province: ProvinceData): ProvinceBagisStats {
  const h = hashProvince(province.id);
  const baseWeight =
    PROVINCE_DONATION_WEIGHTS[province.id] ??
    Number((0.75 + ((h % 190) / 100) + province.subeCount * 0.25 + province.yedamCount * 0.15).toFixed(1));

  const toplamBagisM =
    bagisRandomSeed === 0
      ? Number(baseWeight.toFixed(1))
      : jitterFloat(baseWeight, bagisRandomSeed, `prov_bagis_${province.id}`, 0.8, 1.26, 1, 0.5);

  const bireyselShare = 0.44 + ((h % 10) / 100);
  const sponsorShare = MAJOR_DONATION_HUBS.has(province.id) ? 0.28 : 0.16 + ((h % 7) / 100);
  const kurumsalShare = Math.max(0.15, 1 - bireyselShare - sponsorShare);

  const bireyselM = Number((toplamBagisM * bireyselShare).toFixed(2));
  const sponsorlukM = Number((toplamBagisM * sponsorShare).toFixed(2));
  const kurumsalM = Number(Math.max(0.1, toplamBagisM - bireyselM - sponsorlukM).toFixed(2));

  const bagisciSayisi = Math.max(
    180,
    Math.round(toplamBagisM * (360 + (h % 95)))
  );
  const duzenliBagisci = Math.max(
    45,
    Math.round(bagisciSayisi * (0.24 + ((h % 9) / 100)))
  );
  const kurumsalSponsorSayisi = MAJOR_DONATION_HUBS.has(province.id)
    ? Math.max(4, Math.round(toplamBagisM / 3.8))
    : Math.max(1, Math.round(toplamBagisM / 2.2));

  // SMS bağış istatistikleri (il bazlı 2423 gönderimi & TL karşılığı, ortalama ~74 TL/SMS)
  const smsShareOfTotal = 0.068 + ((h % 16) / 1000); // ~%6.8 - %8.3
  const avgSmsUnitTL = 68 + (h % 14); // 68 - 81 TL ortalama birim değer
  const smsAdedi = Math.max(
    320,
    Math.round(((toplamBagisM * 1_000_000) * smsShareOfTotal) / avgSmsUnitTL)
  );
  const smsTutarTL = Math.round((smsAdedi * avgSmsUnitTL) / 50) * 50;

  const yillikArtis = Number((11.4 + ((h % 185) / 10)).toFixed(1));

  const tier: ProvinceBagisStats['tier'] =
    toplamBagisM >= 15
      ? 'Lider'
      : toplamBagisM >= 5
      ? 'Yüksek'
      : toplamBagisM >= 2
      ? 'Orta'
      : 'Gelişen';

  const months = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz'];
  const monthMults = [0.76, 0.84, 1.48, 1.16, 0.96, 0.92];
  const monthlyAvg = toplamBagisM / 12;
  const aylikTrend = months.map((label, idx) => ({
    label,
    tutarM: Number((monthlyAvg * monthMults[idx]).toFixed(2)),
  }));

  const topKanal =
    sponsorlukM >= bireyselM * 0.65
      ? 'Kurumsal Sponsorluk'
      : h % 3 === 0
      ? 'Online Bağış Platformu'
      : h % 3 === 1
      ? 'SMS Bağış Hattı (2423)'
      : 'Zekat & Düzenli Bağış';

  return {
    provinceId: province.id,
    provinceName: province.name,
    plate: province.plate,
    region: province.region,
    toplamBagisM,
    bireyselM,
    kurumsalM,
    sponsorlukM,
    bagisciSayisi,
    duzenliBagisci,
    kurumsalSponsorSayisi,
    smsAdedi,
    smsTutarTL,
    yillikArtis,
    tier,
    aylikTrend,
    topKanal,
  };
}

export function getBagisNationalTotals() {
  const monthly = getMonthlyDonationSeries();
  const channels = getDonationChannels();
  const sponsors = getSponsorshipPortfolio();
  const campaigns = getDonationCampaigns();
  const smsKeywords = getSmsKeywordCampaigns();
  const smsMonthly = getMonthlySmsSeries();

  const toplamBagisM = Number(monthly.reduce((s, m) => s + m.toplamM, 0).toFixed(1));
  const oncekiYilToplamM = Number(monthly.reduce((s, m) => s + m.oncekiYilM, 0).toFixed(1));
  const bireyselToplamM = Number(monthly.reduce((s, m) => s + m.bireyselM, 0).toFixed(1));
  const kurumsalToplamM = Number(monthly.reduce((s, m) => s + m.kurumsalM, 0).toFixed(1));
  const sponsorlukToplamM = Number(monthly.reduce((s, m) => s + m.sponsorlukM, 0).toFixed(1));
  const toplamBagisci = channels.reduce((s, c) => s + c.bagisciSayisi, 0);
  const aktifSponsorSayisi = sponsors.filter((s) => s.durum === 'Aktif').length;
  const yillikBuyume = Number((((toplamBagisM - oncekiYilToplamM) / Math.max(1, oncekiYilToplamM)) * 100).toFixed(1));
  const hedefM = 520.0;
  const hedefOrani = Number(((toplamBagisM / hedefM) * 100).toFixed(1));

  // SMS Bağış (2423) ulusal toplamları
  const toplamSmsAdedi = smsKeywords.reduce((s, k) => s + k.gonderilenSms, 0);
  const toplamSmsTutarTL = smsKeywords.reduce((s, k) => s + k.toplamTutarTL, 0);
  const toplamSmsTutarM = Number((toplamSmsTutarTL / 1_000_000).toFixed(2));
  const ortalamaSmsTL = Math.round(toplamSmsTutarTL / Math.max(1, toplamSmsAdedi));
  const aktifSmsAbonesi = smsKeywords.reduce((s, k) => s + k.aboneSayisi, 0);
  const smsBasariOrani = Number(
    (
      smsKeywords.reduce((s, k) => s + k.basariliTahsilatOrani * k.gonderilenSms, 0) /
      Math.max(1, toplamSmsAdedi)
    ).toFixed(1)
  );
  const oncekiYilSms = smsMonthly.reduce((s, m) => s + m.oncekiYilSms, 0);
  const smsYillikArtis = Number(
    (((toplamSmsAdedi - oncekiYilSms) / Math.max(1, oncekiYilSms)) * 100).toFixed(1)
  );

  return {
    toplamBagisM,
    oncekiYilToplamM,
    bireyselToplamM,
    kurumsalToplamM,
    sponsorlukToplamM,
    toplamBagisci,
    duzenliBagisci: Math.round(toplamBagisci * 0.278),
    aktifSponsorSayisi,
    toplamSponsorKurum: sponsors.length,
    aktifKampanyaSayisi: campaigns.length,
    yillikBuyume,
    hedefM,
    hedefOrani,
    toplamSmsAdedi,
    toplamSmsTutarTL,
    toplamSmsTutarM,
    ortalamaSmsTL,
    aktifSmsAbonesi,
    smsBasariOrani,
    smsYillikArtis,
  };
}

export function formatMillionsTL(valueM: number): string {
  if (valueM >= 1) {
    return `₺${valueM.toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}M`;
  }
  return `₺${Math.round(valueM * 1000).toLocaleString('tr-TR')}B`;
}

export function formatCurrencyTL(valueTL: number): string {
  return `₺${Math.round(valueTL).toLocaleString('tr-TR')}`;
}
