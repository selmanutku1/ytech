import { YedamPeriodKey } from '../../data/yedamDanisanData';
import { UyefContinent } from '../../data/uyefCountriesData';

export type ReportScope =
  // 9 Saha & Harita Alanları
  | 'konsolide'
  | 'sube'
  | 'yedam'
  | 'rehap'
  | 'genclik'
  | 'genc_yesilay'
  | 'kamp'
  | 'tasinmaz'
  | 'uyef'
  | 'malzeme_harcama'
  // 8 Genel Merkez & İştirakler Alanları
  | 'insan_kiymetleri'
  | 'paydas_iliskiler'
  | 'yesilay_akademi'
  | 'gonullu_sube'
  | 'idari_teknik'
  | 'bagis_sponsorluk'
  | 'danismanlik_pazarlama'
  | 'spor_as'
  | 'teknoloji_as';

export type ReportScopeGroupId = 'saha' | 'genel_merkez';

export interface ReportScopeMeta {
  id: ReportScope;
  group: ReportScopeGroupId;
  label: string;
  shortLabel: string;
  description: string;
  defaultSortKey: string;
}

export interface ReportColumnDef {
  key: string;
  label: string;
  align: 'left' | 'right';
  defaultVisible: boolean;
  isStaticId?: boolean;
}

export type IdariTeknikSubReport =
  | 'tumu'
  | 'arac_raporu'
  | 'depo_raporu'
  | 'insai_projeler'
  | 'tasinmaz_raporu';

export type PaydasSubReport =
  | 'tumu'
  | 'paydaslar_raporu'
  | 'protokoller_raporu'
  | 'hibe_fon_raporu';

export type GencYesilaySubReport =
  | 'tumu'
  | 'universite_raporu'
  | 'lise_raporu';

export type BagisSubReport =
  | 'tumu'
  | 'sms_bagis_raporu'
  | 'il_bagis_raporu'
  | 'sponsorluk_raporu'
  | 'kampanya_kanal_raporu';

export type AkademiSubReport =
  | 'tumu'
  | 'egitim_teknolojileri_konsolide';

export type MalzemeSubReport =
  | 'tumu'
  | 'gida'
  | 'kirtasiye'
  | 'temizlik';

export type ReportSubScope =
  | IdariTeknikSubReport
  | PaydasSubReport
  | GencYesilaySubReport
  | BagisSubReport
  | AkademiSubReport
  | MalzemeSubReport;

export interface SubReportOption {
  id: ReportSubScope;
  label: string;
  title: string;
  description: string;
  defaultSortKey: string;
}

export const MALZEME_SUB_REPORTS: SubReportOption[] = [
  {
    id: 'tumu',
    label: 'Tüm Malzemeler (Gıda + Kırtasiye + Temizlik)',
    title: 'Şube, YEDAM, Gençlik, REHAB & Kamp · Konsolide Malzeme & Harcama Raporu',
    description: 'Tüm merkez türlerinde gıda, kırtasiye ve temizlik malzeme alımları, harcama tutarları ve stok takibi',
    defaultSortKey: 'toplamHarcamaTL',
  },
  {
    id: 'gida',
    label: 'Gıda Malzemeleri Raporu',
    title: 'Merkezler Bazlı · Gıda Malzemeleri Harcama & Stok Raporu',
    description: 'Kuru gıda, et/tavuk, sebze/meyve, süt ürünleri, catering ve içecek harcamaları',
    defaultSortKey: 'toplamHarcamaTL',
  },
  {
    id: 'kirtasiye',
    label: 'Kırtasiye Malzemeleri Raporu',
    title: 'Merkezler Bazlı · Kırtasiye & Ofis Sarf Malzemeleri Raporu',
    description: 'Ofis kağıdı, eğitim dokümanları, seminer kırtasiyesi ve büro sarf malzemeleri',
    defaultSortKey: 'toplamHarcamaTL',
  },
  {
    id: 'temizlik',
    label: 'Temizlik Malzemeleri Raporu',
    title: 'Merkezler Bazlı · Hijyen & Temizlik Malzemeleri Raporu',
    description: 'Dezenfektan, yüzey temizleyici, sıvı sabun, kağıt havlu ve çöp torbası sarfiyatı',
    defaultSortKey: 'toplamHarcamaTL',
  },
];

export const AKADEMI_SUB_REPORTS: SubReportOption[] = [
  {
    id: 'tumu',
    label: 'Genel Akademi Programları',
    title: 'Yeşilay Akademi · Genel Programlar Raporu',
    description: 'Kurumsal, bireysel, uzmanlık, aile akademisi ve webinar başvuru, tamamlama ve sertifika göstergeleri',
    defaultSortKey: 'basvuruSayisi',
  },
  {
    id: 'egitim_teknolojileri_konsolide',
    label: 'Eğitim Teknolojileri Tek Rapor (11 Alt Kategori)',
    title: 'Yeşilay Akademi · Eğitim Teknolojileri Konsolide Raporu (11 Alt Kategori)',
    description: '11 alt kategoriye ait (LMS Kullanıcı, Atama, Tamamlama, Ön/Son Test, Sınav, Anket, Belgelendirme, Kurumsal, İçerik, Sistem Performansı, Geliştirilen Eğitim) tüm göstergelerin birleşik tek raporu',
    defaultSortKey: 'kod',
  },
];

export const GENC_YESILAY_SUB_REPORTS: SubReportOption[] = [
  {
    id: 'tumu',
    label: 'Genel Özet (Üni + Lise)',
    title: 'Genç Yeşilay (Üniversite & Lise) Raporu',
    description: 'Üniversite kulüpleri, lise temsilcilikleri, aktif genç üye ve akran eğitmeni dağılımı',
    defaultSortKey: 'gencTotal',
  },
  {
    id: 'universite_raporu',
    label: 'Üniversite Raporu',
    title: 'Genç Yeşilay · Üniversite Kulüpleri Raporu',
    description: '81 il ve KKTC kampüslerindeki Genç Yeşilay üniversite kulüpleri, aktif üyeler, akran eğitmenleri ve etkinlik erişimi',
    defaultSortKey: 'aktifGenc',
  },
  {
    id: 'lise_raporu',
    label: 'Lise Raporu',
    title: 'Genç Yeşilay · Lise Temsilcilikleri Raporu',
    description: 'Anadolu, Fen, Mesleki/Teknik, İmam Hatip ve Özel liselerdeki Genç Yeşilay kolları, TBM seminerleri ve öğrenci erişimi',
    defaultSortKey: 'liseCount',
  },
];

export const IDARI_TEKNIK_SUB_REPORTS: SubReportOption[] = [
  {
    id: 'tumu',
    label: 'Genel Özet',
    title: 'İdari ve Teknik İşler Direktörlüğü Raporu',
    description: 'Filo yönetimi, güvenlik & İSG, tesis bakım, depo-stok ve 81 il lojistik sevkiyat performansı',
    defaultSortKey: 'aylikTalep',
  },
  {
    id: 'arac_raporu',
    label: 'Araç Raporu',
    title: 'İdari ve Teknik İşler · Araç & Filo Raporu',
    description: 'Kurumsal araç filosu kullanım kilometresi, tahsis birimleri, yakıt/bakım uyumu ve görev durumu',
    defaultSortKey: 'donemKm',
  },
  {
    id: 'depo_raporu',
    label: 'Depo Raporu',
    title: 'İdari ve Teknik İşler · Depo & Stok Raporu',
    description: '4 ana lojistik deposu, ürün stok miktarları, kritik eşik takibi ve 81 il dağıtım envanteri',
    defaultSortKey: 'mevcutStok',
  },
  {
    id: 'insai_projeler',
    label: 'Aktif İnşai Projeler Raporu',
    title: 'İdari ve Teknik İşler · Aktif İnşai Projeler Raporu',
    description: 'Devam eden inşaat, restorasyon, GES ve yeni YEDAM/kamp kurulum projeleri fiziki gerçekleşme ve bütçe takibi',
    defaultSortKey: 'ilerleme',
  },
  {
    id: 'tasinmaz_raporu',
    label: 'Taşınmaz Raporu',
    title: 'İdari ve Teknik İşler · Taşınmaz & Tesis Envanter Raporu',
    description: 'Genel Merkez, lojistik depolar, kampüsler ve ana hizmet binaları mülkiyet, kapalı alan ve teknik bakım durumu',
    defaultSortKey: 'kapaliAlanM2',
  },
];

export const PAYDAS_SUB_REPORTS: SubReportOption[] = [
  {
    id: 'tumu',
    label: 'Genel Özet',
    title: 'Paydaş İlişkiler ve Proje Yönetimi Raporu',
    description: 'Aktif kamu protokolleri, stratejik kurumsal ortaklıklar ile ulusal/uluslararası hibe projeleri',
    defaultSortKey: 'ilerleme',
  },
  {
    id: 'paydaslar_raporu',
    label: 'Paydaşlar Raporu',
    title: 'Paydaş İlişkiler · Kurumsal Paydaşlar & Ortaklıklar Raporu',
    description: 'Özel sektör, akademi ve medya stratejik ortaklıkları, işbirliği seviyesi ve erişim etkisi analizi',
    defaultSortKey: 'ilerleme',
  },
  {
    id: 'protokoller_raporu',
    label: 'Protokoller Raporu',
    title: 'Paydaş İlişkiler · Kamu Protokolleri Raporu',
    description: 'Bakanlıklar, yerel yönetimler ve kamu kurumları ile yürütülen aktif işbirliği protokolleri',
    defaultSortKey: 'ilerleme',
  },
  {
    id: 'hibe_fon_raporu',
    label: 'Hibe ve Fon Projeleri Raporu',
    title: 'Paydaş İlişkiler · Ulusal & Uluslararası Hibe ve Fon Raporu',
    description: 'AB Erasmus+, Horizon Europe, TÜBİTAK, İSTKA ve WHO destekli proje bütçeleri ve aşama takibi',
    defaultSortKey: 'ilerleme',
  },
];

export const BAGIS_SUB_REPORTS: SubReportOption[] = [
  {
    id: 'tumu',
    label: 'Bağış Grafiği & Genel Özet',
    title: 'Bağış ve Sponsorluk · Aylık Grafik & Genel Özet Raporu',
    description: '12 aylık bağış grafiği, bireysel-kurumsal-sponsorluk gelir dağılımı ve kanal performansı',
    defaultSortKey: 'toplamBagisM',
  },
  {
    id: 'sms_bagis_raporu',
    label: 'SMS Bağışları (2423) Raporu',
    title: 'Bağış ve Sponsorluk · 2423 SMS Bağışları & TL Karşılığı Raporu',
    description: 'Anahtar kelime bazlı gönderilen SMS sayıları, GSM operatör dağılımı, tahsilat oranı ve toplam TL karşılığı',
    defaultSortKey: 'toplamTutarTL',
  },
  {
    id: 'il_bagis_raporu',
    label: 'İl Bazlı Bağış Raporu',
    title: 'Bağış ve Sponsorluk · 81 İl & KKTC Bağış Dağılım Raporu',
    description: 'İl ve bölge bazlı toplam bağış hacmi, bireysel/kurumsal paylar, 2423 SMS bağışları ve sponsorluk',
    defaultSortKey: 'toplamBagisM',
  },
  {
    id: 'sponsorluk_raporu',
    label: 'Sponsorluk Portföyü Raporu',
    title: 'Bağış ve Sponsorluk · Kurumsal Sponsorluk Portföyü Raporu',
    description: 'Ana, Platin, Altın ve Etkinlik sponsorluk sözleşmeleri, sektör dağılımı ve gerçekleşme oranları',
    defaultSortKey: 'tutarM',
  },
  {
    id: 'kampanya_kanal_raporu',
    label: 'Kampanya & Kanallar Raporu',
    title: 'Bağış ve Sponsorluk · Kampanya Hedefleri & Kanallar Raporu',
    description: 'Aktif bağış kampanyaları hedef gerçekleşmeleri, online/SMS/havale kanalları ve bağışçı erişimi',
    defaultSortKey: 'toplananM',
  },
];

export function getSubReportOptions(scope: ReportScope): SubReportOption[] {
  if (scope === 'genc_yesilay') return GENC_YESILAY_SUB_REPORTS;
  if (scope === 'idari_teknik') return IDARI_TEKNIK_SUB_REPORTS;
  if (scope === 'paydas_iliskiler') return PAYDAS_SUB_REPORTS;
  if (scope === 'bagis_sponsorluk') return BAGIS_SUB_REPORTS;
  if (scope === 'yesilay_akademi') return AKADEMI_SUB_REPORTS;
  if (scope === 'malzeme_harcama') return MALZEME_SUB_REPORTS;
  return [];
}

export interface SavedReportConfig {
  id: string;
  title: string;
  description: string;
  scope: ReportScope;
  subReport?: ReportSubScope;
  period: YedamPeriodKey;
  regionFilter: string;
  provinceFilter?: string;
  districtFilter?: string;
  continentFilter: UyefContinent | 'all';
  selectedColumns: string[];
  createdAt: string;
  isBuiltIn?: boolean;
}

export const SAHA_SCOPES: ReportScope[] = [
  'konsolide',
  'sube',
  'yedam',
  'rehap',
  'genclik',
  'genc_yesilay',
  'kamp',
  'tasinmaz',
  'uyef',
  'malzeme_harcama',
];

export const GENEL_MERKEZ_SCOPES: ReportScope[] = [
  'insan_kiymetleri',
  'paydas_iliskiler',
  'yesilay_akademi',
  'gonullu_sube',
  'idari_teknik',
  'bagis_sponsorluk',
  'danismanlik_pazarlama',
  'spor_as',
  'teknoloji_as',
];

export const ALL_REPORT_SCOPES: ReportScope[] = [...SAHA_SCOPES, ...GENEL_MERKEZ_SCOPES];

export function isProvinceFilterableScope(scope: ReportScope): boolean {
  return (
    scope === 'konsolide' ||
    scope === 'sube' ||
    scope === 'yedam' ||
    scope === 'rehap' ||
    scope === 'genclik' ||
    scope === 'genc_yesilay' ||
    scope === 'tasinmaz' ||
    scope === 'bagis_sponsorluk' ||
    scope === 'malzeme_harcama'
  );
}

export const REPORT_SCOPE_META: Record<ReportScope, ReportScopeMeta> = {
  // --- 9 SAHA & HARİTA ALANLARI ---
  konsolide: {
    id: 'konsolide',
    group: 'saha',
    label: 'Tümü · Konsolide Sistem Raporu',
    shortLabel: 'Tümü',
    description: '81 İl, KKTC, UYEF ve Genel Merkez birimlerinin birleşik kurumsal özeti',
    defaultSortKey: 'toplamDanisan',
  },
  sube: {
    id: 'sube',
    group: 'saha',
    label: 'Şube Yapılanması Raporu',
    shortLabel: 'Şube',
    description: '81 il ve KKTC şube dağılımı, ilçe temsilcilikleri ve saha faaliyet performansı',
    defaultSortKey: 'subeCount',
  },
  yedam: {
    id: 'yedam',
    group: 'saha',
    label: 'YEDAM Klinik & Verimlilik Raporu',
    shortLabel: 'YEDAM',
    description: '5 bağımlılık türü, ilk kez başvuru oranları, klinik görüşme ve psikolog verimliliği',
    defaultSortKey: 'toplamDanisan',
  },
  rehap: {
    id: 'rehap',
    group: 'saha',
    label: 'REHAB Rehabilitasyon Merkezleri Raporu',
    shortLabel: 'REHAB',
    description: 'Yeşilay Rehabilitasyon Merkezleri yatak kapasitesi, doluluk ve taburcu takip verileri',
    defaultSortKey: 'kapasite',
  },
  genclik: {
    id: 'genclik',
    group: 'saha',
    label: 'Gençlik Merkezleri Raporu',
    shortLabel: 'Gençlik Merkezleri',
    description: 'Gençlik merkezleri aktif üye, atölye katılımı, spor-sanat faaliyetleri ve erişim analizi',
    defaultSortKey: 'gonulluSayisi',
  },
  genc_yesilay: {
    id: 'genc_yesilay',
    group: 'saha',
    label: 'Genç Yeşilay (Üniversite & Lise) Raporu',
    shortLabel: 'Genç Yeşilay',
    description: 'Üniversite kulüpleri, lise temsilcilikleri, aktif genç üye ve akran eğitmeni dağılımı',
    defaultSortKey: 'gencTotal',
  },
  kamp: {
    id: 'kamp',
    group: 'saha',
    label: 'Kamp Merkezleri Raporu',
    shortLabel: 'Kamp Merkezleri',
    description: 'Düzce Yaylagöl ve Osmaniye Aslantaş kamp tesisleri konaklama kapasitesi ve dönem takvimi',
    defaultSortKey: 'kontenjan',
  },
  tasinmaz: {
    id: 'tasinmaz',
    group: 'saha',
    label: 'Taşınmazlar & Mülk Portföyü Raporu',
    shortLabel: 'Taşınmazlar',
    description: 'İl bazlı mülkiyet, tahsis ve kiralama kapsamındaki Yeşilay taşınmaz envanteri',
    defaultSortKey: 'tasinmazCount',
  },
  uyef: {
    id: 'uyef',
    group: 'saha',
    label: 'UYEF · 70 Ülke Uluslararası Ağ Raporu',
    shortLabel: 'UYEF',
    description: '6 kıtada kuruluşunu tamamlamış 70 ülke Yeşilay temsilciliği faaliyet ve erişim analizi',
    defaultSortKey: 'annualActivityVolume',
  },
  malzeme_harcama: {
    id: 'malzeme_harcama',
    group: 'saha',
    label: 'Malzeme ve Harcama Takibi (Gıda, Kırtasiye, Temizlik)',
    shortLabel: 'Malzeme Harcama',
    description: 'Şube, YEDAM, Gençlik, REHAB ve Kamp merkezleri gıda, kırtasiye ve temizlik malzemeleri harcama ve stok takibi',
    defaultSortKey: 'toplamHarcamaTL',
  },

  // --- 8 GENEL MERKEZ & İŞTİRAKLER ---
  insan_kiymetleri: {
    id: 'insan_kiymetleri',
    group: 'genel_merkez',
    label: 'İnsan Kıymetleri Raporu',
    shortLabel: 'İnsan Kıymetleri',
    description: 'Kurum bazlı personel dağılımı, öğrenim durumu, organizasyon ve eğitim-gelişim saatleri',
    defaultSortKey: 'kadroSayisi',
  },
  paydas_iliskiler: {
    id: 'paydas_iliskiler',
    group: 'genel_merkez',
    label: 'Paydaş İlişkiler ve Proje Yönetimi Raporu',
    shortLabel: 'Paydaş İlişkiler ve Proje Yönetimi',
    description: 'Aktif kamu protokolleri, stratejik kurumsal ortaklıklar ile ulusal/uluslararası hibe projeleri',
    defaultSortKey: 'ilerleme',
  },
  yesilay_akademi: {
    id: 'yesilay_akademi',
    group: 'genel_merkez',
    label: 'Yeşilay Akademi Raporu',
    shortLabel: 'Yeşilay Akademi',
    description: 'Kurumsal, bireysel, uzmanlık, aile akademisi, webinar ve eğitim teknolojileri verileri',
    defaultSortKey: 'basvuruSayisi',
  },
  gonullu_sube: {
    id: 'gonullu_sube',
    group: 'genel_merkez',
    label: 'Gönüllü Yönetimi ve Şube Operasyonları Raporu',
    shortLabel: 'Gönüllü Yönetimi ve Şube Operasyonları',
    description: 'Yeşilay Gönüllüyüz CRM havuzu, şube hedef gerçekleşme oranları ve saha operasyonları',
    defaultSortKey: 'gonulluSayisi',
  },
  idari_teknik: {
    id: 'idari_teknik',
    group: 'genel_merkez',
    label: 'İdari ve Teknik İşler Direktörlüğü Raporu',
    shortLabel: 'İdari ve Teknik İşler Direktörlüğü',
    description: 'Filo yönetimi, güvenlik & İSG, tesis bakım, depo-stok ve 81 il lojistik sevkiyat performansı',
    defaultSortKey: 'aylikTalep',
  },
  bagis_sponsorluk: {
    id: 'bagis_sponsorluk',
    group: 'genel_merkez',
    label: 'Bağış ve Sponsorluk Raporu',
    shortLabel: 'Bağış ve Sponsorluk',
    description: 'Aylık bağış grafiği, bireysel ve kurumsal gelir kanalları, sponsorluk portföyü ve 81 il bağış dağılımı',
    defaultSortKey: 'toplamBagisM',
  },
  danismanlik_pazarlama: {
    id: 'danismanlik_pazarlama',
    group: 'genel_merkez',
    label: 'Yeşilay Danışmanlık Ve Pazarlama A.Ş. Raporu',
    shortLabel: 'Yeşilay Danışmanlık Ve Pazarlama A.Ş.',
    description: 'Yeşilay Market, YSLY Club, Cafe 1920, kurumsal danışmanlık ve iktisadi işletme göstergeleri',
    defaultSortKey: 'personel',
  },
  spor_as: {
    id: 'spor_as',
    group: 'genel_merkez',
    label: 'Yeşilay Spor A.Ş. Raporu',
    shortLabel: 'Yeşilay Spor A.Ş.',
    description: 'Yeşilay Spor Kulüpleri, Uluslararası Bisiklet Turu, lisanslı sporcular ve spor tesisleri',
    defaultSortKey: 'katilimci',
  },
  teknoloji_as: {
    id: 'teknoloji_as',
    group: 'genel_merkez',
    label: 'Yeşilay Teknoloji A.Ş. Raporu',
    shortLabel: 'Yeşilay Teknoloji A.Ş.',
    description: 'YEDAM 360, AI erken teşhis motoru, Yeşilay Mobil Süper App ve bilişim altyapısı metrikleri',
    defaultSortKey: 'ilerleme',
  },
};

export const SCOPE_COLUMNS: Record<ReportScope, ReportColumnDef[]> = {
  konsolide: [
    { key: 'plate', label: 'Plaka', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'name', label: 'İl / Bölge', align: 'left', defaultVisible: true },
    { key: 'region', label: 'Bölge', align: 'left', defaultVisible: true },
    { key: 'subeCount', label: 'Şube', align: 'right', defaultVisible: true },
    { key: 'yedamCount', label: 'YEDAM', align: 'right', defaultVisible: true },
    { key: 'toplamDanisan', label: 'YEDAM Danışan', align: 'right', defaultVisible: true },
    { key: 'gencTotal', label: 'Genç Yeşilay', align: 'right', defaultVisible: true },
    { key: 'tasinmazCount', label: 'Taşınmaz', align: 'right', defaultVisible: true },
    { key: 'totalUnits', label: 'Toplam Birim', align: 'right', defaultVisible: true },
  ],
  sube: [
    { key: 'plate', label: 'Plaka', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'name', label: 'İl', align: 'left', defaultVisible: true },
    { key: 'region', label: 'Bölge', align: 'left', defaultVisible: true },
    { key: 'subeCount', label: 'Şube Sayısı', align: 'right', defaultVisible: true },
    { key: 'aktifGonullu', label: 'Aktif Gönüllü', align: 'right', defaultVisible: true },
    { key: 'yillikEtkinlik', label: 'Dönem Etkinliği', align: 'right', defaultVisible: true },
    { key: 'yedamCount', label: 'Bağlı YEDAM', align: 'right', defaultVisible: true },
    { key: 'tasinmazCount', label: 'Taşınmaz', align: 'right', defaultVisible: true },
  ],
  yedam: [
    { key: 'plate', label: 'Plaka', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'name', label: 'İl', align: 'left', defaultVisible: true },
    { key: 'region', label: 'Bölge', align: 'left', defaultVisible: true },
    { key: 'yedamCount', label: 'Merkez', align: 'right', defaultVisible: true },
    { key: 'toplamDanisan', label: 'Toplam Danışan', align: 'right', defaultVisible: true },
    { key: 'ilkKezBasvuran', label: 'İlk Kez Başvuru', align: 'right', defaultVisible: true },
    { key: 'ilkKezOrani', label: 'İlk Kez %', align: 'right', defaultVisible: true },
    { key: 'toplamGorusme', label: 'Toplam Görüşme', align: 'right', defaultVisible: true },
    { key: 'gunlukOrt', label: 'Psikolog Günlük Ort.', align: 'right', defaultVisible: true },
    { key: 'tutun', label: 'Tütün', align: 'right', defaultVisible: false },
    { key: 'alkol', label: 'Alkol', align: 'right', defaultVisible: false },
    { key: 'madde', label: 'Madde', align: 'right', defaultVisible: false },
    { key: 'kumar', label: 'Kumar', align: 'right', defaultVisible: false },
    { key: 'internet', label: 'İnternet', align: 'right', defaultVisible: false },
  ],
  rehap: [
    { key: 'plate', label: 'Plaka', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'name', label: 'REHAB Merkezi', align: 'left', defaultVisible: true },
    { key: 'ilAdi', label: 'İl', align: 'left', defaultVisible: true },
    { key: 'region', label: 'Bölge', align: 'left', defaultVisible: true },
    { key: 'kapasite', label: 'Yatak Kapasitesi', align: 'right', defaultVisible: true },
    { key: 'dolulukOrani', label: 'Doluluk %', align: 'right', defaultVisible: true },
    { key: 'yillikDanisan', label: 'Tedavi Edilen', align: 'right', defaultVisible: true },
    { key: 'uzmanKadro', label: 'Klinik Kadro', align: 'right', defaultVisible: true },
  ],
  genclik: [
    { key: 'plate', label: 'Plaka', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'name', label: 'Gençlik Merkezi', align: 'left', defaultVisible: true },
    { key: 'ilAdi', label: 'İl', align: 'left', defaultVisible: true },
    { key: 'region', label: 'Bölge', align: 'left', defaultVisible: true },
    { key: 'gonulluSayisi', label: 'Aktif Genç Üye', align: 'right', defaultVisible: true },
    { key: 'atolyeSayisi', label: 'Atölye / Kulüp', align: 'right', defaultVisible: true },
    { key: 'aylikZiyaretci', label: 'Dönem Ziyaretçisi', align: 'right', defaultVisible: true },
    { key: 'durum', label: 'Durum', align: 'left', defaultVisible: true },
  ],
  genc_yesilay: [
    { key: 'plate', label: 'Plaka', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'name', label: 'İl', align: 'left', defaultVisible: true },
    { key: 'region', label: 'Bölge', align: 'left', defaultVisible: true },
    { key: 'uniCount', label: 'Üniversite Kulübü', align: 'right', defaultVisible: true },
    { key: 'liseCount', label: 'Lise Temsilciliği', align: 'right', defaultVisible: true },
    { key: 'gencTotal', label: 'Toplam Topluluk', align: 'right', defaultVisible: true },
    { key: 'aktifGenc', label: 'Aktif Genç', align: 'right', defaultVisible: true },
    { key: 'akranEgitmeni', label: 'Akran Eğitmeni', align: 'right', defaultVisible: true },
  ],
  kamp: [
    { key: 'plate', label: 'Plaka', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'name', label: 'Kamp Merkezi / Dönem', align: 'left', defaultVisible: true },
    { key: 'ilAdi', label: 'İl / Havza', align: 'left', defaultVisible: true },
    { key: 'tarih', label: 'Dönem Tarihi', align: 'left', defaultVisible: true },
    { key: 'kontenjan', label: 'Kontenjan', align: 'right', defaultVisible: true },
    { key: 'yatakKapasite', label: 'Yatak Kapasitesi', align: 'right', defaultVisible: true },
    { key: 'cadirKapasite', label: 'Bungalov Kapasitesi', align: 'right', defaultVisible: true },
    { key: 'durum', label: 'Durum', align: 'left', defaultVisible: true },
  ],
  tasinmaz: [
    { key: 'plate', label: 'Plaka', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'name', label: 'İl', align: 'left', defaultVisible: true },
    { key: 'region', label: 'Bölge', align: 'left', defaultVisible: true },
    { key: 'tasinmazCount', label: 'Toplam Taşınmaz', align: 'right', defaultVisible: true },
    { key: 'mulkiyetCount', label: 'Mülkiyet', align: 'right', defaultVisible: true },
    { key: 'tahsisCount', label: 'Kamu Tahsisi', align: 'right', defaultVisible: true },
    { key: 'kiralikCount', label: 'Kiralık', align: 'right', defaultVisible: true },
    { key: 'kapaliAlanM2', label: 'Toplam Alan (m²)', align: 'right', defaultVisible: true },
  ],
  uyef: [
    { key: 'name', label: 'Ülke / Bölge', align: 'left', defaultVisible: true },
    { key: 'continent', label: 'Kıta', align: 'left', defaultVisible: true },
    { key: 'capital', label: 'Başkent / Merkez', align: 'left', defaultVisible: true },
    { key: 'foundingYear', label: 'Kuruluş Yılı', align: 'right', defaultVisible: true, isStaticId: true },
    { key: 'representatives', label: 'Temsilci', align: 'right', defaultVisible: true },
    { key: 'localBranches', label: 'Yerel Şube', align: 'right', defaultVisible: true },
    { key: 'annualActivityVolume', label: 'Dönem Faaliyeti', align: 'right', defaultVisible: true },
    { key: 'volunteers', label: 'Gönüllü', align: 'right', defaultVisible: true },
    { key: 'annualReach', label: 'Dönem Erişimi', align: 'right', defaultVisible: true },
  ],
  malzeme_harcama: [
    { key: 'kod', label: 'Malzeme Kodu', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'merkezTuru', label: 'Merkez Türü', align: 'left', defaultVisible: true },
    { key: 'merkezAdi', label: 'Merkez / Tesis Adı', align: 'left', defaultVisible: true },
    { key: 'ilAdi', label: 'İl', align: 'left', defaultVisible: true },
    { key: 'kategori', label: 'Kategori', align: 'left', defaultVisible: true },
    { key: 'malzemeAdi', label: 'Malzeme / Kalem Adı', align: 'left', defaultVisible: true },
    { key: 'birim', label: 'Birim', align: 'left', defaultVisible: true },
    { key: 'miktar', label: 'Miktar', align: 'right', defaultVisible: true },
    { key: 'birimFiyatTL', label: 'Birim Fiyat (₺)', align: 'right', defaultVisible: true },
    { key: 'toplamHarcamaTL', label: 'Toplam Harcama (₺)', align: 'right', defaultVisible: true },
  ],

  // --- 8 GENEL MERKEZ & İŞTİRAKLER ---
  insan_kiymetleri: [
    { key: 'kurum', label: 'Kurum / İştirak', align: 'left', defaultVisible: true },
    { key: 'birimTuru', label: 'Yapı Türü', align: 'left', defaultVisible: true },
    { key: 'kadroSayisi', label: 'Personel Sayısı', align: 'right', defaultVisible: true },
    { key: 'kadinOrani', label: 'Kadın %', align: 'right', defaultVisible: true },
    { key: 'lisansUstuOrani', label: 'Lisans+ %', align: 'right', defaultVisible: true },
    { key: 'egitimSaati', label: 'Eğitim Saati', align: 'right', defaultVisible: true },
    { key: 'dolulukOrani', label: 'Kadro Doluluk %', align: 'right', defaultVisible: true },
  ],
  paydas_iliskiler: [
    { key: 'kod', label: 'Kod / Protokol No', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'kurum', label: 'Kurum / Proje Adı', align: 'left', defaultVisible: true },
    { key: 'kategori', label: 'Tür / Alan', align: 'left', defaultVisible: true },
    { key: 'kaynak', label: 'Bütçe / Etki', align: 'left', defaultVisible: true },
    { key: 'ilerleme', label: 'İlerleme %', align: 'right', defaultVisible: true },
    { key: 'durum', label: 'Durum', align: 'left', defaultVisible: true },
  ],
  yesilay_akademi: [
    { key: 'kod', label: 'Program Kodu', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'kurum', label: 'Eğitim / Program Adı', align: 'left', defaultVisible: true },
    { key: 'kategori', label: 'Akademi Kategorisi', align: 'left', defaultVisible: true },
    { key: 'basvuruSayisi', label: 'Başvuru', align: 'right', defaultVisible: true },
    { key: 'tamamlananSayisi', label: 'Tamamlayan', align: 'right', defaultVisible: true },
    { key: 'tamamlanmaOrani', label: 'Tamamlama %', align: 'right', defaultVisible: true },
    { key: 'sertifikaSayisi', label: 'Sertifika', align: 'right', defaultVisible: true },
  ],
  gonullu_sube: [
    { key: 'plate', label: 'Plaka', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'kurum', label: 'İl / Şube Operasyonu', align: 'left', defaultVisible: true },
    { key: 'region', label: 'Bölge', align: 'left', defaultVisible: true },
    { key: 'ilceSayisi', label: 'İlçe Sayısı', align: 'right', defaultVisible: true },
    { key: 'gonulluSayisi', label: 'Kayıtlı Gönüllü', align: 'right', defaultVisible: true },
    { key: 'faaliyetSayisi', label: 'Dönem Faaliyeti', align: 'right', defaultVisible: true },
    { key: 'hedefOrani', label: 'Hedef Gerç. %', align: 'right', defaultVisible: true },
    { key: 'gorevSaati', label: 'Gönüllülük Saati', align: 'right', defaultVisible: true },
  ],
  idari_teknik: [
    { key: 'kod', label: 'Hizmet Kodu', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'kurum', label: 'Hizmet / Teknik Operasyon', align: 'left', defaultVisible: true },
    { key: 'kategori', label: 'Birim / Kategori', align: 'left', defaultVisible: true },
    { key: 'lokasyon', label: 'Lokasyon', align: 'left', defaultVisible: true },
    { key: 'aylikTalep', label: 'Dönem Talebi', align: 'right', defaultVisible: true },
    { key: 'tamamlanmaOrani', label: 'SLA Tamamlama %', align: 'right', defaultVisible: true },
    { key: 'durum', label: 'Durum', align: 'left', defaultVisible: true },
  ],
  bagis_sponsorluk: [
    { key: 'kurum', label: 'Dönem / Ay', align: 'left', defaultVisible: true },
    { key: 'bireyselM', label: 'Bireysel (M ₺)', align: 'right', defaultVisible: true },
    { key: 'kurumsalM', label: 'Kurumsal (M ₺)', align: 'right', defaultVisible: true },
    { key: 'sponsorlukM', label: 'Sponsorluk (M ₺)', align: 'right', defaultVisible: true },
    { key: 'toplamBagisM', label: 'Toplam (M ₺)', align: 'right', defaultVisible: true },
    { key: 'bagisciSayisi', label: 'Bağışçı Sayısı', align: 'right', defaultVisible: true },
    { key: 'yillikArtis', label: '2025 Artış %', align: 'right', defaultVisible: true },
  ],
  danismanlik_pazarlama: [
    { key: 'kurum', label: 'İş Birimi / Proje', align: 'left', defaultVisible: true },
    { key: 'kategori', label: 'Faaliyet Alanı', align: 'left', defaultVisible: true },
    { key: 'personel', label: 'Kadro', align: 'right', defaultVisible: true },
    { key: 'hacimMilyon', label: 'Ciro / Hacim (M ₺)', align: 'right', defaultVisible: true },
    { key: 'ilerleme', label: 'Hedef %', align: 'right', defaultVisible: true },
    { key: 'durum', label: 'Durum', align: 'left', defaultVisible: true },
  ],
  spor_as: [
    { key: 'kurum', label: 'Program / Organizasyon / Birim', align: 'left', defaultVisible: true },
    { key: 'kategori', label: 'Branş / Alan', align: 'left', defaultVisible: true },
    { key: 'katilimci', label: 'Sporcu / Katılımcı', align: 'right', defaultVisible: true },
    { key: 'tesisSayisi', label: 'Tesis / Etkinlik', align: 'right', defaultVisible: true },
    { key: 'ilerleme', label: 'Gerçekleşme %', align: 'right', defaultVisible: true },
    { key: 'durum', label: 'Durum', align: 'left', defaultVisible: true },
  ],
  teknoloji_as: [
    { key: 'kurum', label: 'Platform / Ar-Ge Projesi / Ekip', align: 'left', defaultVisible: true },
    { key: 'kategori', label: 'Teknoloji Alanı', align: 'left', defaultVisible: true },
    { key: 'aktifKullanici', label: 'Aktif Kullanıcı / Talep', align: 'right', defaultVisible: true },
    { key: 'personel', label: 'Mühendis / Kadro', align: 'right', defaultVisible: true },
    { key: 'ilerleme', label: 'Tamamlanma %', align: 'right', defaultVisible: true },
    { key: 'durum', label: 'Sürüm / Durum', align: 'left', defaultVisible: true },
  ],
};

export const GONULLU_DISTRICT_COLUMNS: ReportColumnDef[] = [
  { key: 'kod', label: 'İlçe Kodu', align: 'left', defaultVisible: true, isStaticId: true },
  { key: 'ilce', label: 'İlçe', align: 'left', defaultVisible: true },
  { key: 'sehir', label: 'İl', align: 'left', defaultVisible: true },
  { key: 'gonulluSayisi', label: 'Kayıtlı Gönüllü', align: 'right', defaultVisible: true },
  { key: 'aktifUye', label: 'Aktif Saha Gönüllüsü', align: 'right', defaultVisible: true },
  { key: 'faaliyetSayisi', label: 'Dönem Faaliyeti', align: 'right', defaultVisible: true },
  { key: 'hedefOrani', label: 'Hedef Gerç. %', align: 'right', defaultVisible: true },
  { key: 'gorevSaati', label: 'Gönüllülük Saati', align: 'right', defaultVisible: true },
];

export const GONULLU_SINGLE_DISTRICT_COLUMNS: ReportColumnDef[] = [
  { key: 'kod', label: 'Ekip Kodu', align: 'left', defaultVisible: true, isStaticId: true },
  { key: 'kurum', label: 'İlçe Operasyon Grubu / Ekibi', align: 'left', defaultVisible: true },
  { key: 'sehir', label: 'İl / İlçe', align: 'left', defaultVisible: true },
  { key: 'gonulluSayisi', label: 'Gönüllü Sayısı', align: 'right', defaultVisible: true },
  { key: 'faaliyetSayisi', label: 'Dönem Faaliyeti', align: 'right', defaultVisible: true },
  { key: 'hedefOrani', label: 'Hedef Gerç. %', align: 'right', defaultVisible: true },
  { key: 'gorevSaati', label: 'Gönüllülük Saati', align: 'right', defaultVisible: true },
];

export const SUB_REPORT_COLUMNS: Partial<Record<ReportSubScope, ReportColumnDef[]>> = {
  // İdari ve Teknik İşler alt raporları
  arac_raporu: [
    { key: 'kod', label: 'Plaka / Filo Kodu', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'kurum', label: 'Araç Modeli & Tahsis Birimi', align: 'left', defaultVisible: true },
    { key: 'kategori', label: 'Araç Sınıfı', align: 'left', defaultVisible: true },
    { key: 'lokasyon', label: 'Görev Lokasyonu', align: 'left', defaultVisible: true },
    { key: 'donemKm', label: 'Dönem Km', align: 'right', defaultVisible: true },
    { key: 'bakimSkoru', label: 'Bakım / SLA %', align: 'right', defaultVisible: true },
    { key: 'durum', label: 'Durum', align: 'left', defaultVisible: true },
  ],
  depo_raporu: [
    { key: 'kod', label: 'Stok Kodu', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'kurum', label: 'Ürün / Materyal Adı', align: 'left', defaultVisible: true },
    { key: 'kategori', label: 'Kategori', align: 'left', defaultVisible: true },
    { key: 'lokasyon', label: 'Depo Lokasyonu', align: 'left', defaultVisible: true },
    { key: 'mevcutStok', label: 'Mevcut Stok', align: 'right', defaultVisible: true },
    { key: 'kritikEsik', label: 'Kritik Eşik', align: 'right', defaultVisible: true },
    { key: 'durum', label: 'Stok Durumu', align: 'left', defaultVisible: true },
  ],
  insai_projeler: [
    { key: 'kod', label: 'Proje Kodu', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'kurum', label: 'Aktif İnşai Proje Adı', align: 'left', defaultVisible: true },
    { key: 'kategori', label: 'Yapı / Proje Türü', align: 'left', defaultVisible: true },
    { key: 'lokasyon', label: 'Şantiye / İl', align: 'left', defaultVisible: true },
    { key: 'butceMilyon', label: 'Bütçe (M ₺)', align: 'right', defaultVisible: true },
    { key: 'ilerleme', label: 'Fiziki İlerleme %', align: 'right', defaultVisible: true },
    { key: 'durum', label: 'Durum', align: 'left', defaultVisible: true },
  ],
  tasinmaz_raporu: [
    { key: 'kod', label: 'Tesis Kodu', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'kurum', label: 'Taşınmaz / Tesis Adı', align: 'left', defaultVisible: true },
    { key: 'kategori', label: 'Mülkiyet Statüsü', align: 'left', defaultVisible: true },
    { key: 'lokasyon', label: 'İl / İlçe', align: 'left', defaultVisible: true },
    { key: 'kapaliAlanM2', label: 'Kapalı Alan (m²)', align: 'right', defaultVisible: true },
    { key: 'bakimSkoru', label: 'Teknik Bakım %', align: 'right', defaultVisible: true },
    { key: 'durum', label: 'Durum', align: 'left', defaultVisible: true },
  ],
  // Paydaş İlişkiler alt raporları
  paydaslar_raporu: [
    { key: 'kod', label: 'Paydaş Kodu', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'kurum', label: 'Paydaş Kurum', align: 'left', defaultVisible: true },
    { key: 'kategori', label: 'Sektör', align: 'left', defaultVisible: true },
    { key: 'seviye', label: 'Ortaklık Seviyesi', align: 'left', defaultVisible: true },
    { key: 'baslangicYili', label: 'Başlangıç', align: 'right', defaultVisible: true, isStaticId: true },
    { key: 'kaynak', label: 'Erişim / Etki', align: 'left', defaultVisible: true },
    { key: 'ilerleme', label: 'Hedef Uyumu %', align: 'right', defaultVisible: true },
    { key: 'durum', label: 'Durum', align: 'left', defaultVisible: true },
  ],
  protokoller_raporu: [
    { key: 'kod', label: 'Protokol No', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'kurum', label: 'Protokol Kurumu', align: 'left', defaultVisible: true },
    { key: 'kategori', label: 'Alan', align: 'left', defaultVisible: true },
    { key: 'koordinator', label: 'Koordinatör', align: 'left', defaultVisible: true },
    { key: 'kaynak', label: 'Geçerlilik Süresi', align: 'left', defaultVisible: true },
    { key: 'ilerleme', label: 'İlerleme %', align: 'right', defaultVisible: true },
    { key: 'durum', label: 'Durum', align: 'left', defaultVisible: true },
  ],
  hibe_fon_raporu: [
    { key: 'kod', label: 'Fon Kodu', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'kurum', label: 'Hibe / Fon Projesi', align: 'left', defaultVisible: true },
    { key: 'kategori', label: 'Fon Kuruluşu', align: 'left', defaultVisible: true },
    { key: 'kaynak', label: 'Toplam Bütçe', align: 'left', defaultVisible: true },
    { key: 'yesilayPayi', label: 'Yeşilay Payı', align: 'left', defaultVisible: true },
    { key: 'ilerleme', label: 'İlerleme %', align: 'right', defaultVisible: true },
    { key: 'durum', label: 'Aşama', align: 'left', defaultVisible: true },
  ],
  // Genç Yeşilay alt raporları (Üniversite & Lise ayrı ayrı)
  universite_raporu: [
    { key: 'kod', label: 'Kulüp Kodu', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'kurum', label: 'Üniversite / Topluluk', align: 'left', defaultVisible: true },
    { key: 'ilAdi', label: 'İl', align: 'left', defaultVisible: true },
    { key: 'region', label: 'Bölge', align: 'left', defaultVisible: true },
    { key: 'aktifGenc', label: 'Aktif Üye', align: 'right', defaultVisible: true },
    { key: 'akranEgitmeni', label: 'Akran Eğitmeni', align: 'right', defaultVisible: true },
    { key: 'etkinlikSayisi', label: 'Dönem Etkinliği', align: 'right', defaultVisible: true },
    { key: 'erisimSayisi', label: 'Ulaşılan Öğrenci', align: 'right', defaultVisible: true },
    { key: 'durum', label: 'Durum', align: 'left', defaultVisible: true },
  ],
  lise_raporu: [
    { key: 'plate', label: 'Plaka', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'name', label: 'İl', align: 'left', defaultVisible: true },
    { key: 'region', label: 'Bölge', align: 'left', defaultVisible: true },
    { key: 'liseCount', label: 'Toplam Lise', align: 'right', defaultVisible: true },
    { key: 'anadoluLise', label: 'Anadolu', align: 'right', defaultVisible: true },
    { key: 'meslekLise', label: 'Mesleki/Teknik', align: 'right', defaultVisible: true },
    { key: 'ihlLise', label: 'İmam Hatip', align: 'right', defaultVisible: true },
    { key: 'fenLise', label: 'Fen Lisesi', align: 'right', defaultVisible: true },
    { key: 'ozelLise', label: 'Özel/Kolej', align: 'right', defaultVisible: false },
    { key: 'tbmSeminer', label: 'TBM Semineri', align: 'right', defaultVisible: true },
    { key: 'erisimSayisi', label: 'Ulaşılan Öğrenci', align: 'right', defaultVisible: true },
  ],
  // Bağış ve Sponsorluk alt raporları
  sms_bagis_raporu: [
    { key: 'anahtarKelime', label: 'Anahtar Kelime (2423)', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'kurum', label: 'Kampanya / Fon', align: 'left', defaultVisible: true },
    { key: 'birimTutarTL', label: 'Birim (₺)', align: 'right', defaultVisible: true },
    { key: 'gonderilenSms', label: 'Gönderilen SMS', align: 'right', defaultVisible: true },
    { key: 'tekilNumara', label: 'Tekil Numara', align: 'right', defaultVisible: true },
    { key: 'aboneSayisi', label: 'Düzenli Abone', align: 'right', defaultVisible: true },
    { key: 'basariliTahsilatOrani', label: 'Tahsilat %', align: 'right', defaultVisible: true },
    { key: 'toplamTutarTL', label: 'Toplam TL Karşılığı (₺)', align: 'right', defaultVisible: true },
    { key: 'yillikArtis', label: 'Yıllık Artış %', align: 'right', defaultVisible: true },
  ],
  il_bagis_raporu: [
    { key: 'plate', label: 'Plaka', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'name', label: 'İl', align: 'left', defaultVisible: true },
    { key: 'region', label: 'Bölge', align: 'left', defaultVisible: true },
    { key: 'toplamBagisM', label: 'Toplam Bağış (M ₺)', align: 'right', defaultVisible: true },
    { key: 'bireyselM', label: 'Bireysel (M ₺)', align: 'right', defaultVisible: true },
    { key: 'kurumsalM', label: 'Kurumsal (M ₺)', align: 'right', defaultVisible: false },
    { key: 'sponsorlukM', label: 'Sponsorluk (M ₺)', align: 'right', defaultVisible: true },
    { key: 'smsAdedi', label: 'Gönderilen SMS', align: 'right', defaultVisible: true },
    { key: 'smsTutarTL', label: 'SMS TL Karşılığı (₺)', align: 'right', defaultVisible: true },
    { key: 'bagisciSayisi', label: 'Bağışçı', align: 'right', defaultVisible: true },
    { key: 'yillikArtis', label: 'Yıllık Artış %', align: 'right', defaultVisible: true },
  ],
  sponsorluk_raporu: [
    { key: 'kod', label: 'Sözleşme Kodu', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'kurum', label: 'Sponsor Kurum', align: 'left', defaultVisible: true },
    { key: 'kategori', label: 'Sektör', align: 'left', defaultVisible: true },
    { key: 'paketTuru', label: 'Paket Türü', align: 'left', defaultVisible: true },
    { key: 'destekAlani', label: 'Destek Alanı', align: 'left', defaultVisible: true },
    { key: 'tutarM', label: 'Katkı Tutarı (M ₺)', align: 'right', defaultVisible: true },
    { key: 'gerceklesmeOrani', label: 'Gerçekleşme %', align: 'right', defaultVisible: true },
    { key: 'durum', label: 'Durum', align: 'left', defaultVisible: true },
  ],
  kampanya_kanal_raporu: [
    { key: 'kod', label: 'Kampanya Kodu', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'kurum', label: 'Kampanya / Fon Adı', align: 'left', defaultVisible: true },
    { key: 'kategori', label: 'Kategori', align: 'left', defaultVisible: true },
    { key: 'hedefM', label: 'Hedef (M ₺)', align: 'right', defaultVisible: true },
    { key: 'toplananM', label: 'Toplanan (M ₺)', align: 'right', defaultVisible: true },
    { key: 'bagisciSayisi', label: 'Bağışçı Sayısı', align: 'right', defaultVisible: true },
    { key: 'gerceklesmeOrani', label: 'Gerçekleşme %', align: 'right', defaultVisible: true },
    { key: 'durum', label: 'Durum', align: 'left', defaultVisible: true },
  ],
  // Yeşilay Akademi Eğitim Teknolojileri (11 Alt Kategori Konsolide Tek Rapor)
  egitim_teknolojileri_konsolide: [
    { key: 'kod', label: 'Kod', align: 'left', defaultVisible: true, isStaticId: true },
    { key: 'altBaslik', label: 'Alt Kategori / Bölüm', align: 'left', defaultVisible: true },
    { key: 'gosterge', label: 'Gösterge Adı', align: 'left', defaultVisible: true },
    { key: 'birim', label: 'Birim', align: 'left', defaultVisible: true },
    { key: 'deger', label: 'Sayı / Değer', align: 'right', defaultVisible: true },
    { key: 'aciklama', label: 'Açıklama / Kapsam', align: 'left', defaultVisible: true },
  ],
};

export function getEffectiveColumns(
  scope: ReportScope,
  subReport: ReportSubScope = 'tumu',
  provinceFilter = 'all',
  districtFilter = 'all'
): ReportColumnDef[] {
  if (scope === 'gonullu_sube') {
    if (provinceFilter !== 'all' && districtFilter !== 'all') {
      return GONULLU_SINGLE_DISTRICT_COLUMNS;
    }
    if (provinceFilter !== 'all') {
      return GONULLU_DISTRICT_COLUMNS;
    }
    return SCOPE_COLUMNS.gonullu_sube;
  }
  if (subReport !== 'tumu' && SUB_REPORT_COLUMNS[subReport]) {
    return SUB_REPORT_COLUMNS[subReport]!;
  }
  return SCOPE_COLUMNS[scope];
}

export const TURKEY_REGIONS = [
  'Marmara',
  'İç Anadolu',
  'Ege',
  'Akdeniz',
  'Karadeniz',
  'Güneydoğu Anadolu',
  'Doğu Anadolu',
  'KKTC',
];

export const DEFAULT_SAVED_REPORTS: SavedReportConfig[] = [
  {
    id: 'saved_default_1',
    title: 'Marmara Bölgesi YEDAM Klinik Performans Raporu',
    description: 'Marmara illerinde 5 bağımlılık türü, ilk başvuru oranı ve psikolog günlük verimliliği',
    scope: 'yedam',
    period: 'son_6_ay',
    regionFilter: 'Marmara',
    continentFilter: 'all',
    selectedColumns: [
      'plate',
      'name',
      'yedamCount',
      'toplamDanisan',
      'ilkKezBasvuran',
      'ilkKezOrani',
      'toplamGorusme',
      'gunlukOrt',
    ],
    createdAt: '2026-07-01',
    isBuiltIn: true,
  },
  {
    id: 'saved_default_2',
    title: 'UYEF Avrupa Temsilcilik Faaliyet Özeti',
    description: 'Uluslararası Yeşilay Federasyonu temsilci, gönüllü ve yıllık erişim karşılaştırması',
    scope: 'uyef',
    period: '2026_all',
    regionFilter: 'all',
    continentFilter: 'Avrupa',
    selectedColumns: [
      'name',
      'continent',
      'foundingYear',
      'representatives',
      'annualActivityVolume',
      'volunteers',
      'annualReach',
    ],
    createdAt: '2026-07-05',
    isBuiltIn: true,
  },
  {
    id: 'saved_default_3',
    title: 'Yeşilay Akademi 2026 Eğitim ve Sertifikasyon Raporu',
    description: 'Kurumsal, bireysel, uzmanlık ve aile akademisi başvuru ve sertifika verileri',
    scope: 'yesilay_akademi',
    period: '2026_all',
    regionFilter: 'all',
    continentFilter: 'all',
    selectedColumns: [
      'kod',
      'kurum',
      'kategori',
      'basvuruSayisi',
      'tamamlananSayisi',
      'tamamlanmaOrani',
      'sertifikaSayisi',
    ],
    createdAt: '2026-07-08',
    isBuiltIn: true,
  },
  {
    id: 'saved_default_4',
    title: 'Yeşilay Akademi · Eğitim Teknolojileri Konsolide Raporu (11 Alt Kategori)',
    description: 'LMS Kullanıcı, Atama, Tamamlama, Sınav, Anket, Belge, Kurumsal, İçerik, Sistem Performansı ve Geliştirilen Eğitim tek raporda',
    scope: 'yesilay_akademi',
    subReport: 'egitim_teknolojileri_konsolide',
    period: '2026_all',
    regionFilter: 'all',
    continentFilter: 'all',
    selectedColumns: ['kod', 'altBaslik', 'gosterge', 'birim', 'deger', 'aciklama'],
    createdAt: '2026-07-10',
    isBuiltIn: true,
  },
];

export const SAVED_REPORTS_STORAGE_KEY = 'yesilay_bis_saved_reports_v2';

export function exportRowsToCsv(
  filenameBase: string,
  columns: { key: string; label: string }[],
  rows: Record<string, string | number>[]
): void {
  const escapeCell = (val: string | number | undefined | null): string => {
    const str = val === undefined || val === null ? '' : String(val);
    if (/[;"\n\r,]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  // Semicolon delimiter works seamlessly with Turkish Excel regional settings
  const headerLine = columns.map((c) => escapeCell(c.label)).join(';');
  const dataLines = rows.map((row) => columns.map((c) => escapeCell(row[c.key])).join(';'));
  const csvContent = '\uFEFF' + [headerLine, ...dataLines].join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeName = filenameBase
    .toLowerCase()
    .replace(/[^a-z0-9ğüşıöç_-]+/gi, '_')
    .replace(/^_+|_+$/g, '');
  const dateStamp = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.download = `yesilay_${safeName || 'rapor'}_${dateStamp}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
