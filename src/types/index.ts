export type MainNavCategory = 
  | 'tumu'
  | 'sube'
  | 'yedam'
  | 'rehap'
  | 'genclik'
  | 'genc_yesilay'
  | 'kamp'
  | 'tasinmaz'
  | 'bagis'
  | 'uyef'
  | 'genel_merkez'
  | 'raporlar';

export type GenelMerkezSection =
  | 'insan_kiymetleri'
  | 'paydas_iliskiler'
  | 'yesilay_akademi'
  | 'gonullu_sube'
  | 'idari_teknik'
  | 'bagis_sponsorluk'
  | 'danismanlik_pazarlama'
  | 'spor_as'
  | 'teknoloji_as';

export interface CampCenter {
  id: string;
  name: string;
  fullName: string;
  city: string;
  district: string;
  provinceId: string;
  plate: number;
  capacity: number;
  tentCapacity?: number;
  totalArea: string;
  type: string;
  status: string;
  koordinator: string;
  iletisim: string;
  adres: string;
  aciklama: string;
  ozellikler: string[];
  etkinlikler: string[];
  donanimlar: { label: string; desc: string }[];
  donemler: { ad: string; tarih: string; kontenjan: number; durum: string }[];
  badge?: string;
  imageUrl?: string;
  photos?: string[];
}

export interface ProvinceData {
  id: string;
  name: string;
  plate: number;
  region: string;
  subeCount: number;
  yedamCount: number;
  rehapCount: number;
  genclikCount: number;
  kampCount?: number;
  tasinmazCount: number;
  total: number;
  coordinates: { x: number; y: number }; // For map marker/positioning
  subeler?: { 
    name: string; 
    address: string; 
    phone: string; 
    baskan: string;
    district?: string;
    imageUrl?: string;
    photos?: string[];
  }[];
  yedamlar?: { 
    name: string; 
    address: string; 
    uzmanSayisi: number; 
    basvuruSayisi: number;
    district?: string;
    imageUrl?: string;
    photos?: string[];
  }[];
  rehaplar?: { name: string; kapasite: number; doluluk: string }[];
  genclikler?: { name: string; gonulluSayisi: number }[];
  kamplar?: CampCenter[];
}

export interface ChartSegment {
  label: string;
  value: number;
  percentage?: number;
  color: string;
}

export interface PersonnelRecord {
  id: string;
  adSoyad: string;
  firma: string;
  ogrenim: string;
  cinsiyet: 'Kadın' | 'Erkek';
  medeniDurum: 'Evli' | 'Bekar' | 'Tanımsız';
  unvan: string;
  birim: string;
  girisTarihi: string;
  sehir: string;
}

export interface ProtocolRecord {
  id: string;
  protokolNo: string;
  kurumAdi: string;
  konu: string;
  kategori: string;
  baslangicTarihi: string;
  bitisTarihi: string;
  durum: 'Aktif' | 'Yenilemede' | 'Tamamlandı';
  koordinator: string;
}

export interface CompanyMetric {
  id: string;
  name: string;
  title: string;
  description: string;
  foundedYear: number;
  personelSayisi: number;
  ciro: string;
  aktifProjeler: number;
  yonetimKuruluBaskani: string;
  genelMudur?: string;
  ozet: string;
  departmanlar: { name: string; count: number }[];
  projeler: { name: string; status: string; progress: number; desc: string }[];
}
