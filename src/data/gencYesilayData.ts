export interface ProvinceGencYesilayStats {
  uniCount: number;
  liseCount: number;
  total: number;
  aktifGenc: number;
  akranEgitmeni: number;
  featuredUniversities: string[];
}

export interface UniversityClubDetail {
  id: string;
  code: string;
  universityName: string;
  clubName: string;
  campus: string;
  president: string;
  advisor: string;
  activeMembers: number;
  peerEducators: number;
  activeProjects: number;
  annualEvents: number;
  studentsReached: number;
  status: 'Aktif' | 'Yüksek Performans';
  highlights: string[];
}

export interface HighSchoolRepDetail {
  id: string;
  code: string;
  schoolName: string;
  schoolType: 'Anadolu Lisesi' | 'Fen Lisesi' | 'Mesleki ve Teknik Anadolu Lisesi' | 'Anadolu İmam Hatip Lisesi' | 'Özel Lise & Kolej';
  district: string;
  counselor: string;
  repCount: number;
  tbmSeminars: number;
  studentsReached: number;
  status: 'Aktif';
}

export interface SchoolTypeStat {
  type: HighSchoolRepDetail['schoolType'];
  count: number;
  percentage: number;
  color: string;
  bgLight: string;
  textColor: string;
}

export interface ProvinceGencYesilayFullDetail {
  stats: ProvinceGencYesilayStats;
  totalEvents: number;
  totalStudentsReached: number;
  totalProjects: number;
  universities: UniversityClubDetail[];
  highSchools: HighSchoolRepDetail[];
  schoolTypeBreakdown: SchoolTypeStat[];
  monthlyActivity: { month: string; uniKatilim: number; liseKatilim: number }[];
  seminarTopics: { topic: string; percent: number; count: number; color: string }[];
}

export const GENC_YESILAY_TOTALS = {
  uni: 134,
  lise: 2450,
  total: 2584,
  aktifGenc: 45000,
  akranEgitmeni: 3850,
};

interface RawGencYesilayEntry {
  uni: number;
  lise: number;
  featuredUniversities?: string[];
  featuredHighSchools?: {
    name: string;
    type: HighSchoolRepDetail['schoolType'];
    district: string;
  }[];
}

// Deterministic per-province distribution across 81 Turkish provinces + KKTC
// Exact sum: 134 Üniversite Kulübü + 2.450 Lise Temsilciliği = 2.584 Öğrenci Topluluğu & Kolu
const PROVINCE_GENC_YESILAY_RAW: Record<string, RawGencYesilayEntry> = {
  istanbul: {
    uni: 20,
    lise: 315,
    featuredUniversities: [
      'İstanbul Üniversitesi',
      'İstanbul Teknik Üniversitesi (İTÜ)',
      'Boğaziçi Üniversitesi',
      'Marmara Üniversitesi',
      'Yıldız Teknik Üniversitesi',
      'İstanbul Üniversitesi-Cerrahpaşa',
      'Sağlık Bilimleri Üniversitesi',
      'İstanbul Medeniyet Üniversitesi',
      'Mimar Sinan Güzel Sanatlar Üniversitesi',
      'Türk-Alman Üniversitesi',
      'Galatasaray Üniversitesi',
      'İstanbul Medipol Üniversitesi',
      'İbn Haldun Üniversitesi',
      'Sabahattin Zaim Üniversitesi',
      'Fatih Sultan Mehmet Vakıf Üniversitesi',
      'Bezmiâlem Vakıf Üniversitesi',
      'İstanbul Ticaret Üniversitesi',
      'Yeditepe Üniversitesi',
      'Bahçeşehir Üniversitesi',
      'Üsküdar Üniversitesi',
    ],
    featuredHighSchools: [
      { name: 'İstanbul Erkek Lisesi', type: 'Anadolu Lisesi', district: 'Fatih' },
      { name: 'Kabataş Erkek Lisesi', type: 'Anadolu Lisesi', district: 'Beşiktaş' },
      { name: 'İstanbul Atatürk Fen Lisesi', type: 'Fen Lisesi', district: 'Kadıköy' },
      { name: 'Cağaloğlu Anadolu Lisesi', type: 'Anadolu Lisesi', district: 'Fatih' },
      { name: 'Kartal Anadolu İmam Hatip Lisesi', type: 'Anadolu İmam Hatip Lisesi', district: 'Kartal' },
      { name: 'Haydarpaşa Mesleki ve Teknik Anadolu Lisesi', type: 'Mesleki ve Teknik Anadolu Lisesi', district: 'Üsküdar' },
      { name: 'Vefa Lisesi', type: 'Anadolu Lisesi', district: 'Fatih' },
      { name: 'Çapa Fen Lisesi', type: 'Fen Lisesi', district: 'Fatih' },
      { name: 'Kadıköy Anadolu Lisesi', type: 'Anadolu Lisesi', district: 'Kadıköy' },
      { name: 'Üsküdar Fen ve Teknoloji Koleji', type: 'Özel Lise & Kolej', district: 'Üsküdar' },
    ],
  },
  ankara: {
    uni: 12,
    lise: 170,
    featuredUniversities: [
      'Orta Doğu Teknik Üniversitesi (ODTÜ)',
      'Ankara Üniversitesi',
      'Hacettepe Üniversitesi',
      'Gazi Üniversitesi',
      'Ankara Yıldırım Beyazıt Üniversitesi',
      'Ankara Hacı Bayram Veli Üniversitesi',
      'Ankara Sosyal Bilimler Üniversitesi',
      'Ankara Müzik ve Güzel Sanatlar Üniversitesi',
      'TOBB Ekonomi ve Teknoloji Üniversitesi',
      'Bilkent Üniversitesi',
      'Başkent Üniversitesi',
      'TED Üniversitesi',
    ],
    featuredHighSchools: [
      { name: 'Ankara Fen Lisesi', type: 'Fen Lisesi', district: 'Çankaya' },
      { name: 'Ankara Atatürk Lisesi', type: 'Anadolu Lisesi', district: 'Çankaya' },
      { name: 'Gazi Anadolu Lisesi', type: 'Anadolu Lisesi', district: 'Yenimahalle' },
      { name: 'Pursaklar Fen Lisesi', type: 'Fen Lisesi', district: 'Pursaklar' },
      { name: 'Tevfik İleri Anadolu İmam Hatip Lisesi', type: 'Anadolu İmam Hatip Lisesi', district: 'Yenimahalle' },
      { name: 'Ankara Atatürk Mesleki ve Teknik Anadolu Lisesi', type: 'Mesleki ve Teknik Anadolu Lisesi', district: 'Altındağ' },
      { name: 'Çankaya Anadolu Lisesi', type: 'Anadolu Lisesi', district: 'Çankaya' },
      { name: 'TED Ankara Koleji Vakfı Özel Lisesi', type: 'Özel Lise & Kolej', district: 'Gölbaşı' },
    ],
  },
  izmir: {
    uni: 7,
    lise: 124,
    featuredUniversities: [
      'Ege Üniversitesi',
      'Dokuz Eylül Üniversitesi',
      'İzmir Yüksek Teknoloji Enstitüsü (İYTE)',
      'İzmir Kâtip Çelebi Üniversitesi',
      'İzmir Bakırçay Üniversitesi',
      'İzmir Demokrasi Üniversitesi',
      'İzmir Ekonomi Üniversitesi',
    ],
    featuredHighSchools: [
      { name: 'İzmir Fen Lisesi', type: 'Fen Lisesi', district: 'Bornova' },
      { name: 'İzmir Atatürk Lisesi', type: 'Anadolu Lisesi', district: 'Konak' },
      { name: 'Bornova Anadolu Lisesi', type: 'Anadolu Lisesi', district: 'Bornova' },
      { name: 'Buca İnci-Özer Tırnaklı Fen Lisesi', type: 'Fen Lisesi', district: 'Buca' },
      { name: 'İzmir Anadolu İmam Hatip Lisesi', type: 'Anadolu İmam Hatip Lisesi', district: 'Konak' },
      { name: 'Mithatpaşa Mesleki ve Teknik Anadolu Lisesi', type: 'Mesleki ve Teknik Anadolu Lisesi', district: 'Konak' },
      { name: 'Karşıyaka Özel Fen Lisesi', type: 'Özel Lise & Kolej', district: 'Karşıyaka' },
    ],
  },
  bursa: {
    uni: 2,
    lise: 86,
    featuredUniversities: [
      'Bursa Uludağ Üniversitesi',
      'Bursa Teknik Üniversitesi',
    ],
    featuredHighSchools: [
      { name: 'Tofaş Fen Lisesi', type: 'Fen Lisesi', district: 'Nilüfer' },
      { name: 'Bursa Erkek Lisesi', type: 'Anadolu Lisesi', district: 'Osmangazi' },
      { name: 'Bursa Anadolu Lisesi', type: 'Anadolu Lisesi', district: 'Osmangazi' },
      { name: 'Nilüfer Anadolu İmam Hatip Lisesi', type: 'Anadolu İmam Hatip Lisesi', district: 'Nilüfer' },
      { name: 'Tophane Mesleki ve Teknik Anadolu Lisesi', type: 'Mesleki ve Teknik Anadolu Lisesi', district: 'Osmangazi' },
      { name: 'Bursa Özel Bilim Koleji', type: 'Özel Lise & Kolej', district: 'Nilüfer' },
    ],
  },
  antalya: {
    uni: 3,
    lise: 74,
    featuredUniversities: [
      'Akdeniz Üniversitesi',
      'Alanya Alaaddin Keykubat Üniversitesi',
      'Antalya Bilim Üniversitesi',
    ],
    featuredHighSchools: [
      { name: 'Yusuf Ziya Öner Fen Lisesi', type: 'Fen Lisesi', district: 'Döşemealtı' },
      { name: 'Antalya Anadolu Lisesi', type: 'Anadolu Lisesi', district: 'Muratpaşa' },
      { name: 'Adem Tolunay Anadolu Lisesi', type: 'Anadolu Lisesi', district: 'Muratpaşa' },
      { name: 'Antalya Anadolu İmam Hatip Lisesi', type: 'Anadolu İmam Hatip Lisesi', district: 'Kepez' },
      { name: 'Antalya Mesleki ve Teknik Anadolu Lisesi', type: 'Mesleki ve Teknik Anadolu Lisesi', district: 'Muratpaşa' },
      { name: 'Antalya Özel Akdeniz Koleji', type: 'Özel Lise & Kolej', district: 'Konyaaltı' },
    ],
  },
  konya: {
    uni: 4,
    lise: 76,
    featuredUniversities: [
      'Selçuk Üniversitesi',
      'Necmettin Erbakan Üniversitesi',
      'Konya Teknik Üniversitesi',
      'KTO Karatay Üniversitesi',
    ],
    featuredHighSchools: [
      { name: 'Meram Fen Lisesi', type: 'Fen Lisesi', district: 'Meram' },
      { name: 'Konya Lisesi (Gazi)', type: 'Anadolu Lisesi', district: 'Meram' },
      { name: 'Selçuklu Anadolu Lisesi', type: 'Anadolu Lisesi', district: 'Selçuklu' },
      { name: 'Mahmut Sami Ramazanoğlu AİHL', type: 'Anadolu İmam Hatip Lisesi', district: 'Selçuklu' },
      { name: 'Konya Mesleki ve Teknik Anadolu Lisesi', type: 'Mesleki ve Teknik Anadolu Lisesi', district: 'Karatay' },
      { name: 'Konya Özel Selçuklu Fen Lisesi', type: 'Özel Lise & Kolej', district: 'Selçuklu' },
    ],
  },
  adana: {
    uni: 1,
    lise: 65,
    featuredUniversities: ['Çukurova Üniversitesi'],
    featuredHighSchools: [
      { name: 'Adana Fen Lisesi', type: 'Fen Lisesi', district: 'Seyhan' },
      { name: 'Adana Anadolu Lisesi', type: 'Anadolu Lisesi', district: 'Seyhan' },
      { name: 'Seyhan Borsa İstanbul Fen Lisesi', type: 'Fen Lisesi', district: 'Seyhan' },
      { name: 'Adana Anadolu İmam Hatip Lisesi', type: 'Anadolu İmam Hatip Lisesi', district: 'Çukurova' },
      { name: 'Adana Mesleki ve Teknik Anadolu Lisesi', type: 'Mesleki ve Teknik Anadolu Lisesi', district: 'Yüreğir' },
    ],
  },
  gaziantep: {
    uni: 2,
    lise: 60,
    featuredUniversities: ['Gaziantep Üniversitesi', 'Hasan Kalyoncu Üniversitesi'],
    featuredHighSchools: [
      { name: 'Vehbi Dinçerler Fen Lisesi', type: 'Fen Lisesi', district: 'Şehitkamil' },
      { name: 'Gaziantep Anadolu Lisesi', type: 'Anadolu Lisesi', district: 'Şahinbey' },
      { name: 'TOBB Fen Lisesi', type: 'Fen Lisesi', district: 'Şehitkamil' },
      { name: 'Gaziantep Anadolu İmam Hatip Lisesi', type: 'Anadolu İmam Hatip Lisesi', district: 'Şahinbey' },
      { name: 'Gaziantep MTAL', type: 'Mesleki ve Teknik Anadolu Lisesi', district: 'Şehitkamil' },
    ],
  },
  kayseri: {
    uni: 3,
    lise: 46,
    featuredUniversities: [
      'Erciyes Üniversitesi',
      'Abdullah Gül Üniversitesi',
      'Kayseri Üniversitesi',
    ],
    featuredHighSchools: [
      { name: 'Osman Ulubaş Kayseri Fen Lisesi', type: 'Fen Lisesi', district: 'Melikgazi' },
      { name: 'Kayseri Lisesi', type: 'Anadolu Lisesi', district: 'Melikgazi' },
      { name: 'Sümer Fen Lisesi', type: 'Fen Lisesi', district: 'Kocasinan' },
      { name: 'Kayseri Uluslararası Şehit Ömer Halisdemir AİHL', type: 'Anadolu İmam Hatip Lisesi', district: 'Talas' },
      { name: 'Merkez Mesleki ve Teknik Anadolu Lisesi', type: 'Mesleki ve Teknik Anadolu Lisesi', district: 'Kocasinan' },
    ],
  },
  kocaeli: {
    uni: 2,
    lise: 58,
    featuredUniversities: ['Kocaeli Üniversitesi', 'Gebze Teknik Üniversitesi'],
  },
  mersin: {
    uni: 2,
    lise: 48,
    featuredUniversities: ['Mersin Üniversitesi', 'Tarsus Üniversitesi'],
  },
  diyarbakir: {
    uni: 1,
    lise: 46,
    featuredUniversities: ['Dicle Üniversitesi'],
  },
  sanliurfa: {
    uni: 1,
    lise: 48,
    featuredUniversities: ['Harran Üniversitesi'],
  },
  hatay: {
    uni: 1,
    lise: 42,
    featuredUniversities: ['Hatay Mustafa Kemal Üniversitesi'],
  },
  eskisehir: {
    uni: 3,
    lise: 32,
    featuredUniversities: [
      'Anadolu Üniversitesi',
      'Eskişehir Osmangazi Üniversitesi',
      'Eskişehir Teknik Üniversitesi',
    ],
  },
  samsun: {
    uni: 2,
    lise: 40,
    featuredUniversities: ['Ondokuz Mayıs Üniversitesi', 'Samsun Üniversitesi'],
  },
  trabzon: {
    uni: 2,
    lise: 32,
    featuredUniversities: ['Karadeniz Teknik Üniversitesi (KTÜ)', 'Trabzon Üniversitesi'],
  },
  manisa: { uni: 1, lise: 38, featuredUniversities: ['Manisa Celal Bayar Üniversitesi'] },
  balikesir: { uni: 1, lise: 36, featuredUniversities: ['Balıkesir Üniversitesi'] },
  denizli: { uni: 1, lise: 34, featuredUniversities: ['Pamukkale Üniversitesi'] },
  sakarya: { uni: 1, lise: 34, featuredUniversities: ['Sakarya Üniversitesi'] },
  tekirdag: { uni: 1, lise: 32, featuredUniversities: ['Tekirdağ Namık Kemal Üniversitesi'] },
  aydin: { uni: 1, lise: 32, featuredUniversities: ['Aydın Adnan Menderes Üniversitesi'] },
  mugla: { uni: 1, lise: 30, featuredUniversities: ['Muğla Sıtkı Koçman Üniversitesi'] },
  kahramanmaras: { uni: 1, lise: 34, featuredUniversities: ['Kahramanmaraş Sütçü İmam Üniversitesi'] },
  van: { uni: 1, lise: 30, featuredUniversities: ['Van Yüzüncü Yıl Üniversitesi'] },
  erzurum: { uni: 2, lise: 28, featuredUniversities: ['Atatürk Üniversitesi', 'Erzurum Teknik Üniversitesi'] },
  malatya: { uni: 1, lise: 28, featuredUniversities: ['İnönü Üniversitesi'] },
  sivas: { uni: 1, lise: 24, featuredUniversities: ['Sivas Cumhuriyet Üniversitesi'] },
  afyonkarahisar: { uni: 1, lise: 24, featuredUniversities: ['Afyon Kocatepe Üniversitesi'] },
  kutahya: { uni: 1, lise: 20, featuredUniversities: ['Kütahya Dumlupınar Üniversitesi'] },
  isparta: { uni: 1, lise: 18, featuredUniversities: ['Süleyman Demirel Üniversitesi'] },
  elazig: { uni: 1, lise: 20, featuredUniversities: ['Fırat Üniversitesi'] },
  ordu: { uni: 1, lise: 22, featuredUniversities: ['Ordu Üniversitesi'] },
  mardin: { uni: 1, lise: 22, featuredUniversities: ['Mardin Artuklu Üniversitesi'] },
  tokat: { uni: 1, lise: 20, featuredUniversities: ['Tokat Gaziosmanpaşa Üniversitesi'] },
  corum: { uni: 1, lise: 18, featuredUniversities: ['Hitit Üniversitesi'] },
  zonguldak: { uni: 1, lise: 20, featuredUniversities: ['Zonguldak Bülent Ecevit Üniversitesi'] },
  canakkale: { uni: 1, lise: 18, featuredUniversities: ['Çanakkale Onsekiz Mart Üniversitesi'] },
  edirne: { uni: 1, lise: 16, featuredUniversities: ['Trakya Üniversitesi'] },
  bolu: { uni: 1, lise: 14, featuredUniversities: ['Bolu Abant İzzet Baysal Üniversitesi'] },
  duzce: { uni: 1, lise: 15, featuredUniversities: ['Düzce Üniversitesi'] },
  rize: { uni: 1, lise: 14, featuredUniversities: ['Recep Tayyip Erdoğan Üniversitesi'] },
  giresun: { uni: 1, lise: 15, featuredUniversities: ['Giresun Üniversitesi'] },
  kastamonu: { uni: 1, lise: 14, featuredUniversities: ['Kastamonu Üniversitesi'] },
  yozgat: { uni: 1, lise: 15, featuredUniversities: ['Yozgat Bozok Üniversitesi'] },
  adiyaman: { uni: 1, lise: 18, featuredUniversities: ['Adıyaman Üniversitesi'] },
  batman: { uni: 1, lise: 18, featuredUniversities: ['Batman Üniversitesi'] },
  aksaray: { uni: 1, lise: 15, featuredUniversities: ['Aksaray Üniversitesi'] },
  nevsehir: { uni: 1, lise: 12, featuredUniversities: ['Nevşehir Hacı Bektaş Veli Üniversitesi'] },
  nigde: { uni: 1, lise: 14, featuredUniversities: ['Niğde Ömer Halisdemir Üniversitesi'] },
  usak: { uni: 1, lise: 14, featuredUniversities: ['Uşak Üniversitesi'] },
  amasya: { uni: 1, lise: 13, featuredUniversities: ['Amasya Üniversitesi'] },
  osmaniye: { uni: 1, lise: 16, featuredUniversities: ['Osmaniye Korkut Ata Üniversitesi'] },
  kirikkale: { uni: 1, lise: 12, featuredUniversities: ['Kırıkkale Üniversitesi'] },
  kirsehir: { uni: 1, lise: 11, featuredUniversities: ['Kırşehir Ahi Evran Üniversitesi'] },
  karabuk: { uni: 1, lise: 11, featuredUniversities: ['Karabük Üniversitesi'] },
  yalova: { uni: 1, lise: 12, featuredUniversities: ['Yalova Üniversitesi'] },
  kirklareli: { uni: 1, lise: 12, featuredUniversities: ['Kırklareli Üniversitesi'] },
  burdur: { uni: 1, lise: 11, featuredUniversities: ['Burdur Mehmet Akif Ersoy Üniversitesi'] },
  bilecik: { uni: 1, lise: 10, featuredUniversities: ['Bilecik Şeyh Edebali Üniversitesi'] },
  karaman: { uni: 1, lise: 11, featuredUniversities: ['Karamanoğlu Mehmetbey Üniversitesi'] },
  cankiri: { uni: 1, lise: 9, featuredUniversities: ['Çankırı Karatekin Üniversitesi'] },
  sinop: { uni: 1, lise: 9, featuredUniversities: ['Sinop Üniversitesi'] },
  bartin: { uni: 1, lise: 9, featuredUniversities: ['Bartın Üniversitesi'] },
  erzincan: { uni: 1, lise: 11, featuredUniversities: ['Erzincan Binali Yıldırım Üniversitesi'] },
  kars: { uni: 1, lise: 11, featuredUniversities: ['Kafkas Üniversitesi'] },
  agri: { uni: 1, lise: 14, featuredUniversities: ['Ağrı İbrahim Çeçen Üniversitesi'] },
  mus: { uni: 1, lise: 12, featuredUniversities: ['Muş Alparslan Üniversitesi'] },
  bitlis: { uni: 1, lise: 12, featuredUniversities: ['Bitlis Eren Üniversitesi'] },
  siirt: { uni: 1, lise: 12, featuredUniversities: ['Siirt Üniversitesi'] },
  bingol: { uni: 1, lise: 11, featuredUniversities: ['Bingöl Üniversitesi'] },
  sirnak: { uni: 1, lise: 13, featuredUniversities: ['Şırnak Üniversitesi'] },
  hakkari: { uni: 1, lise: 10, featuredUniversities: ['Hakkari Üniversitesi'] },
  artvin: { uni: 1, lise: 9, featuredUniversities: ['Artvin Çoruh Üniversitesi'] },
  gumushane: { uni: 1, lise: 8, featuredUniversities: ['Gümüşhane Üniversitesi'] },
  bayburt: { uni: 1, lise: 6, featuredUniversities: ['Bayburt Üniversitesi'] },
  ardahan: { uni: 1, lise: 6, featuredUniversities: ['Ardahan Üniversitesi'] },
  igdir: { uni: 1, lise: 8, featuredUniversities: ['Iğdır Üniversitesi'] },
  tunceli: { uni: 1, lise: 6, featuredUniversities: ['Munzur Üniversitesi'] },
  kilis: { uni: 1, lise: 7, featuredUniversities: ['Kilis 7 Aralık Üniversitesi'] },
  kktc: { uni: 1, lise: 10, featuredUniversities: ['Doğu Akdeniz Üniversitesi'] },
};

export const MAJOR_UNIVERSITY_HUBS = new Set([
  'istanbul',
  'ankara',
  'izmir',
  'konya',
  'antalya',
  'bursa',
  'eskisehir',
  'kayseri',
  'gaziantep',
  'trabzon',
  'samsun',
  'erzurum',
]);

const STUDENT_PRESIDENTS = [
  'Mehmet Ali Kaya',
  'Ayşe Zeynep Çelik',
  'Burak Demir',
  'Fatma Nur Şahin',
  'Hakan Öztürk',
  'Elif Sude Arslan',
  'Yusuf Emre Yılmaz',
  'Merve Aydın',
  'Kerem Can Koç',
  'Büşra Yıldırım',
  'Ömer Faruk Aksoy',
  'Sena Nur Doğan',
  'Emirhan Korkmaz',
  'Zehra Betül Kılıç',
  'Taha Eren Polat',
  'İrem Naz Özkan',
  'Ahmet Eren Karaca',
  'Ece Nur Çetin',
  'Furkan Berk Acar',
  'Esra Gül Güneş',
];

const ACADEMIC_ADVISORS = [
  'Prof. Dr. Ahmet Yılmaz',
  'Doç. Dr. Selin Kaya',
  'Dr. Öğr. Üyesi Murat Demir',
  'Doç. Dr. Hatice Aydın',
  'Prof. Dr. Kemal Öztürk',
  'Dr. Öğr. Üyesi Esra Şahin',
  'Doç. Dr. İbrahim Arslan',
  'Prof. Dr. Zehra Çelik',
  'Dr. Öğr. Üyesi Oğuzhan Aktaş',
  'Doç. Dr. Ayşegül Koç',
];

const COUNSELOR_TEACHERS = [
  'Uzm. Psk. Dan. Sibel Kara',
  'Psk. Dan. Gökhan Çiftçi',
  'Psk. Dan. Derya Yalçın',
  'Uzm. Psk. Dan. Hasan Hüseyin Kurt',
  'Psk. Dan. Nihan Taş',
  'Psk. Dan. Serkan Bulut',
  'Uzm. Psk. Dan. Melike Özdemir',
  'Psk. Dan. Cemre Erdoğan',
  'Psk. Dan. Kadir Şimşek',
  'Psk. Dan. Tuğba Keskin',
];

const CLUB_HIGHLIGHTS = [
  ['Kampüs Dumansız Hava Sahası', 'Akran Danışmanlığı Atölyesi', 'Bağımsız Yaşam Söyleşileri'],
  ['Teknoloji Detoks Haftası', 'Yeşilay Bisiklet Turu', 'Fakülte Tanıtım Standı'],
  ['Sağlıklı Yaşam Koşusu', 'YEDAM Farkındalık Semineri', 'Kütüphane Kitap & Çay Buluşması'],
  ['Lise Kardeş Okul Ziyaretleri', 'Doğa Yürüyüşü & Kamp', 'Sosyal Sorumluluk Projesi'],
];

function hashSeed(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) % 100000;
  }
  return h;
}

let activeGencSeed = 0;

function getEffectiveEntry(provinceId: string): RawGencYesilayEntry {
  const base = PROVINCE_GENC_YESILAY_RAW[provinceId] || { uni: 1, lise: 10 };
  if (!activeGencSeed) return base;
  const h = hashSeed(`${provinceId}::${activeGencSeed}`);
  const uniMult = 0.75 + ((h % 55) / 100);
  const liseMult = 0.68 + (((h >> 3) % 68) / 100);
  return {
    ...base,
    uni: Math.max(1, Math.round(base.uni * uniMult)),
    lise: Math.max(4, Math.round(base.lise * liseMult)),
  };
}

export function setGencYesilayRandomSeed(seed: number): void {
  activeGencSeed = seed;
  let totalUni = 0;
  let totalLise = 0;
  let totalAktif = 0;
  let totalAkran = 0;

  for (const provId of Object.keys(PROVINCE_GENC_YESILAY_RAW)) {
    const stats = getGencYesilayForProvince(provId);
    totalUni += stats.uniCount;
    totalLise += stats.liseCount;
    totalAktif += stats.aktifGenc;
    totalAkran += stats.akranEgitmeni;
  }

  GENC_YESILAY_TOTALS.uni = totalUni;
  GENC_YESILAY_TOTALS.lise = totalLise;
  GENC_YESILAY_TOTALS.total = totalUni + totalLise;
  GENC_YESILAY_TOTALS.aktifGenc = totalAktif;
  GENC_YESILAY_TOTALS.akranEgitmeni = totalAkran;
}

export function getGencYesilayForProvince(provinceId: string): ProvinceGencYesilayStats {
  const entry = getEffectiveEntry(provinceId);
  const total = entry.uni + entry.lise;
  const aktifGenc = entry.uni * 185 + entry.lise * 8;
  const akranEgitmeni = Math.max(8, Math.round(entry.uni * 14 + entry.lise * 0.8));

  return {
    uniCount: entry.uni,
    liseCount: entry.lise,
    total,
    aktifGenc,
    akranEgitmeni,
    featuredUniversities: (entry.featuredUniversities || []).map((u) => `${u} Genç Yeşilay Kulübü`),
  };
}

export function getProvinceGencYesilayDetails(
  provinceId: string,
  provinceName: string,
  plate: number
): ProvinceGencYesilayFullDetail {
  const entry = getEffectiveEntry(provinceId);
  const stats = getGencYesilayForProvince(provinceId);
  const seed = hashSeed(`${provinceId}::${activeGencSeed}`);
  const plateStr = plate ? (plate < 10 ? `0${plate}` : `${plate}`) : 'KK';

  // 1. Build exact `uniCount` university club records
  const uniNames = entry.featuredUniversities || [`${provinceName} Üniversitesi`];
  const universities: UniversityClubDetail[] = Array.from({ length: entry.uni }, (_, idx) => {
    const uName = uniNames[idx] || `${provinceName} ${idx + 1}. Üniversitesi`;
    const itemSeed = seed + idx * 17;
    const activeMembers = Math.max(85, Math.round(160 + (itemSeed % 340) + (idx === 0 ? 180 : 0)));
    const peerEducators = Math.max(6, Math.round(activeMembers * 0.08));
    const activeProjects = 2 + (itemSeed % 5);
    const annualEvents = 6 + (itemSeed % 12);
    const studentsReached = activeMembers * 4 + annualEvents * 85;

    return {
      id: `${provinceId}-uni-${idx + 1}`,
      code: `GK-${plateStr}-${idx + 1 < 10 ? `0${idx + 1}` : idx + 1}`,
      universityName: uName,
      clubName: `${uName} Genç Yeşilay Topluluğu`,
      campus: idx === 0 ? `${provinceName} Merkez Kampüs` : `${provinceName} Kampüs Yerleşkesi`,
      president: STUDENT_PRESIDENTS[(itemSeed + idx) % STUDENT_PRESIDENTS.length],
      advisor: ACADEMIC_ADVISORS[(itemSeed + idx * 3) % ACADEMIC_ADVISORS.length],
      activeMembers,
      peerEducators,
      activeProjects,
      annualEvents,
      studentsReached,
      status: activeMembers >= 320 ? 'Yüksek Performans' : 'Aktif',
      highlights: CLUB_HIGHLIGHTS[(itemSeed + idx) % CLUB_HIGHLIGHTS.length],
    };
  });

  // 2. Build school type breakdown summing EXACTLY to entry.lise
  const anadoluCount = Math.max(1, Math.round(entry.lise * 0.42));
  const meslekCount = Math.max(1, Math.round(entry.lise * 0.24));
  const ihlCount = Math.max(1, Math.round(entry.lise * 0.16));
  const fenCount = Math.max(1, Math.round(entry.lise * 0.1));
  const ozelCount = Math.max(0, entry.lise - (anadoluCount + meslekCount + ihlCount + fenCount));
  // Re-adjust anadoluCount if rounding exceeded total
  const adjustedAnadolu =
    anadoluCount + meslekCount + ihlCount + fenCount + ozelCount === entry.lise
      ? anadoluCount
      : Math.max(1, entry.lise - (meslekCount + ihlCount + fenCount + ozelCount));

  const rawSchoolTypes: SchoolTypeStat[] = [
    {
      type: 'Anadolu Lisesi',
      count: adjustedAnadolu,
      percentage: Math.round((adjustedAnadolu / entry.lise) * 100),
      color: 'bg-emerald-600',
      bgLight: 'bg-emerald-50 border-emerald-200',
      textColor: 'text-emerald-700',
    },
    {
      type: 'Mesleki ve Teknik Anadolu Lisesi',
      count: meslekCount,
      percentage: Math.round((meslekCount / entry.lise) * 100),
      color: 'bg-blue-600',
      bgLight: 'bg-blue-50 border-blue-200',
      textColor: 'text-blue-700',
    },
    {
      type: 'Anadolu İmam Hatip Lisesi',
      count: ihlCount,
      percentage: Math.round((ihlCount / entry.lise) * 100),
      color: 'bg-purple-600',
      bgLight: 'bg-purple-50 border-purple-200',
      textColor: 'text-purple-700',
    },
    {
      type: 'Fen Lisesi',
      count: fenCount,
      percentage: Math.round((fenCount / entry.lise) * 100),
      color: 'bg-lime-600',
      bgLight: 'bg-lime-50 border-lime-200',
      textColor: 'text-lime-700',
    },
    {
      type: 'Özel Lise & Kolej',
      count: ozelCount,
      percentage: Math.round((ozelCount / entry.lise) * 100),
      color: 'bg-amber-500',
      bgLight: 'bg-amber-50 border-amber-200',
      textColor: 'text-amber-700',
    },
  ];
  const schoolTypeBreakdown: SchoolTypeStat[] = rawSchoolTypes.filter((s) => s.count > 0);

  // 3. Build detailed representative high schools list (6-10 prominent schools per city)
  const defaultSchools: { name: string; type: HighSchoolRepDetail['schoolType']; district: string }[] = [
    { name: `${provinceName} Fen Lisesi`, type: 'Fen Lisesi', district: 'Merkez' },
    { name: `${provinceName} Anadolu Lisesi`, type: 'Anadolu Lisesi', district: 'Merkez' },
    { name: `${provinceName} Atatürk Anadolu Lisesi`, type: 'Anadolu Lisesi', district: 'Merkez' },
    { name: `${provinceName} Anadolu İmam Hatip Lisesi`, type: 'Anadolu İmam Hatip Lisesi', district: 'Merkez' },
    { name: `${provinceName} Mesleki ve Teknik Anadolu Lisesi`, type: 'Mesleki ve Teknik Anadolu Lisesi', district: 'Merkez' },
    { name: `${provinceName} Sosyal Bilimler ve Fen Koleji`, type: 'Özel Lise & Kolej', district: 'Merkez' },
  ];

  const sourceSchools = entry.featuredHighSchools || defaultSchools;
  const highSchools: HighSchoolRepDetail[] = sourceSchools.map((s, idx) => {
    const sSeed = seed + idx * 23;
    const repCount = 12 + (sSeed % 28);
    const tbmSeminars = 4 + (sSeed % 9);
    const studentsReached = 240 + (sSeed % 520);
    return {
      id: `${provinceId}-lise-${idx + 1}`,
      code: `LK-${plateStr}-${idx + 1 < 10 ? `0${idx + 1}` : idx + 1}`,
      schoolName: s.name,
      schoolType: s.type,
      district: s.district,
      counselor: COUNSELOR_TEACHERS[(sSeed + idx) % COUNSELOR_TEACHERS.length],
      repCount,
      tbmSeminars,
      studentsReached,
      status: 'Aktif',
    };
  });

  // 4. Aggregate stats & monthly chart
  const totalProjects = universities.reduce((acc, u) => acc + u.activeProjects, 0);
  const totalEvents =
    universities.reduce((acc, u) => acc + u.annualEvents, 0) + Math.round(entry.lise * 3.4);
  const totalStudentsReached =
    universities.reduce((acc, u) => acc + u.studentsReached, 0) + entry.lise * 185;

  const baseUni = Math.max(80, entry.uni * 95);
  const baseLise = Math.max(140, entry.lise * 14);
  const monthlyActivity = [
    { month: 'May', uniKatilim: Math.round(baseUni * 0.92), liseKatilim: Math.round(baseLise * 0.88) },
    { month: 'Haz', uniKatilim: Math.round(baseUni * 0.64), liseKatilim: Math.round(baseLise * 0.72) },
    { month: 'Tem', uniKatilim: Math.round(baseUni * 0.45), liseKatilim: Math.round(baseLise * 0.35) },
    { month: 'Ağu', uniKatilim: Math.round(baseUni * 0.52), liseKatilim: Math.round(baseLise * 0.40) },
    { month: 'Eyl', uniKatilim: Math.round(baseUni * 1.05), liseKatilim: Math.round(baseLise * 1.12) },
    { month: 'Eki', uniKatilim: Math.round(baseUni * 1.24), liseKatilim: Math.round(baseLise * 1.28) },
  ];

  const totalSeminars = Math.max(24, Math.round(entry.lise * 2.2 + entry.uni * 8));
  const seminarTopics = [
    { topic: 'Teknoloji & Ekran Bağımlılığı (TBM)', percent: 36, count: Math.round(totalSeminars * 0.36), color: 'bg-blue-600' },
    { topic: 'Tütün & Elektronik Sigara Önleme', percent: 31, count: Math.round(totalSeminars * 0.31), color: 'bg-emerald-600' },
    { topic: 'Sağlıklı Yaşam & Akran Liderliği', percent: 18, count: Math.round(totalSeminars * 0.18), color: 'bg-lime-600' },
    { topic: 'Madde & Alkol Bağımlılığı Farkındalık', percent: 10, count: Math.round(totalSeminars * 0.10), color: 'bg-purple-600' },
    { topic: 'Dijital Kumar & Bahis Önleme', percent: 5, count: Math.max(1, Math.round(totalSeminars * 0.05)), color: 'bg-amber-500' },
  ];

  return {
    stats,
    totalEvents,
    totalStudentsReached,
    totalProjects,
    universities,
    highSchools,
    schoolTypeBreakdown,
    monthlyActivity,
    seminarTopics,
  };
}
