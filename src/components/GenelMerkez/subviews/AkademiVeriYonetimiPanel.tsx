import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Clock,
  Plus,
  RotateCcw,
  Search,
  ThumbsUp,
  Users,
  X,
  ListChecks,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { TURKEY_PROVINCES } from '../../../data/mockData';

// ============================================================================
// EXACT TAXONOMY & FIELD DEFINITIONS (WEBİNARLAR & AKADEMİ EĞİTİMLERİ)
// ============================================================================

export const WEBINAR_DATE_MODE = 'TEK GÜN' as const;

export const WEBINAR_TRAINER_OPTIONS = [
  'Tek eğitmen',
  'Birden Fazla Eğitmen',
] as const;
export type WebinarTrainerType = (typeof WEBINAR_TRAINER_OPTIONS)[number];

export const AKADEMI_EGITIM_TURLERI = [
  'Bağımsız Yaşam Eğitimleri',
  'Aile Akademisi',
  'Bireysel Eğitimler',
  'Asenkron Eğitimler',
  'Sertifika Programları',
] as const;
export type AkademiEgitimTuru = (typeof AKADEMI_EGITIM_TURLERI)[number];

export const AKADEMI_TARIH_TURLERI = [
  'TEK GÜN',
  'Haftalık Periyot',
  'Aylık Periyot',
  'Baş-Bitiş Tarihi',
] as const;
export type AkademiTarihTuru = (typeof AKADEMI_TARIH_TURLERI)[number];

export const AKADEMI_EGITIM_METOTLARI = [
  'Yüz Yüze Eğitim',
  'Çevrim İçi Eğitim',
  'Hibrit Eğitim',
] as const;
export type AkademiEgitimMetodu = (typeof AKADEMI_EGITIM_METOTLARI)[number];

export const AKADEMI_KITLE_TURLERI = ['Kurum', 'Kişi'] as const;
export type AkademiKitleTuru = (typeof AKADEMI_KITLE_TURLERI)[number];

export const AKADEMI_ISBIRLIGI_KURUMLARI = [
  'İstanbul Ünv. SEM',
  'İst Tic. Ünv. SEM',
  'YTÜ SEM',
] as const;
export type AkademiIsbirligiKurumu = (typeof AKADEMI_ISBIRLIGI_KURUMLARI)[number];

export const AKADEMI_KATILIMCI_PROFILLERI = [
  'Ruh Sağlığı Uzmanı',
  'Genel Katılımcı',
  'Ebeveyn/Veli',
  'Üniversite Öğrencisi',
  'Kurumsal Firma Personeli',
] as const;
export type AkademiKatilimciProfili = (typeof AKADEMI_KATILIMCI_PROFILLERI)[number];

export const AKADEMI_DEZAVANTAJLI_GRUPLAR = [
  'Verilmemiştir',
  'Bağımlılar',
  'Bağımlı Aileleri',
  'Bakım Hizmeti Alan Çocuklar',
  'Cezaevi Hükümlü ve Tutukluları',
  'Denetimli Serbestlik Kapsamındaki Kişiler',
  'Engelliler (işitme, görme, zihinsel...)',
  'Huzurevlerinde Kalan Bireyler',
  'Mülteciler / Göçmenler',
  'Suça Sürüklenen Çocuklar',
] as const;
export type AkademiDezavantajliGrup = (typeof AKADEMI_DEZAVANTAJLI_GRUPLAR)[number];

export const AKADEMI_ULKELER = [
  'Türkiye',
  'KKTC',
  'Azerbaycan',
  'Almanya',
  'Bosna Hersek',
  'Kazakistan',
  'Özbekistan',
] as const;

export interface WebinarRecord {
  id: string;
  baslik: string;
  webinarTarihi: string; // TEK GÜN (YYYY-MM-DD)
  tarihTipi: typeof WEBINAR_DATE_MODE;
  egitmen: WebinarTrainerType;
  egitmenAdi: string;
  basvuruSayisi: number;
  katilimciSayisi: number;
  memnuniyetOrani: number; // 0 - 100
}

export interface AkademiEgitimRecord {
  id: string;
  egitimTuru: AkademiEgitimTuru;
  egitimTarihiTipi: AkademiTarihTuru;
  egitimTarihiDetay: string;
  egitimMetodu: AkademiEgitimMetodu;
  ulke: string;
  il: string;
  ilce: string;
  kitle: AkademiKitleTuru;
  egitimVerilenKurum: string;
  isBirligiKurumu: AkademiIsbirligiKurumu;
  egitimAdi: string;
  katilimciProfili: AkademiKatilimciProfili;
  katilimciSayisi: number;
  egitimSuresiSaat: number; // 1 - 64 saat
  memnuniyetOrani: number; // 0 - 100
  dezavantajliGrup: AkademiDezavantajliGrup;
}

const INITIAL_WEBINAR_RECORDS: WebinarRecord[] = [
  {
    id: 'WBN-2026-01',
    baslik: 'Gençlerde Yeni Nesil Nikotin ve Elektronik Sigara Tehdidi',
    webinarTarihi: '2026-11-25',
    tarihTipi: 'TEK GÜN',
    egitmen: 'Birden Fazla Eğitmen',
    egitmenAdi: 'Doç. Dr. Mehmet DİNÇ & DSÖ Uzmanları',
    basvuruSayisi: 5480,
    katilimciSayisi: 4210,
    memnuniyetOrani: 96,
  },
  {
    id: 'WBN-2026-02',
    baslik: 'Yapay Zeka, Sosyal Medya Algoritmaları ve Bağımlılık Nörolojisi',
    webinarTarihi: '2026-11-10',
    tarihTipi: 'TEK GÜN',
    egitmen: 'Birden Fazla Eğitmen',
    egitmenAdi: 'Dr. Serhat Kaya & Doç. Dr. Selin Doğan',
    basvuruSayisi: 10940,
    katilimciSayisi: 8920,
    memnuniyetOrani: 95,
  },
  {
    id: 'WBN-2026-03',
    baslik: 'Aile İçi İletişimde Sağlıklı Sınırlar ve Teknoloji Dengesi',
    webinarTarihi: '2026-10-28',
    tarihTipi: 'TEK GÜN',
    egitmen: 'Tek eğitmen',
    egitmenAdi: 'Uzm. Psk. Melike Şimşek',
    basvuruSayisi: 7650,
    katilimciSayisi: 6340,
    memnuniyetOrani: 97,
  },
  {
    id: 'WBN-2026-04',
    baslik: 'Çevrim İçi Kumar ve Şans Oyunları Riskine Karşı Erken Müdahale',
    webinarTarihi: '2026-10-14',
    tarihTipi: 'TEK GÜN',
    egitmen: 'Tek eğitmen',
    egitmenAdi: 'Uzm. Dr. Selim Aktaş',
    basvuruSayisi: 6180,
    katilimciSayisi: 5110,
    memnuniyetOrani: 94,
  },
  {
    id: 'WBN-2026-05',
    baslik: 'YEDAM Klinik Ekibi ile Bağımsız Yaşama Doğru Soru-Cevap',
    webinarTarihi: '2026-09-22',
    tarihTipi: 'TEK GÜN',
    egitmen: 'Birden Fazla Eğitmen',
    egitmenAdi: 'YEDAM Klinik Süpervizyon Ekibi',
    basvuruSayisi: 14820,
    katilimciSayisi: 12560,
    memnuniyetOrani: 98,
  },
  {
    id: 'WBN-2026-06',
    baslik: 'Üniversite Kampüslerinde Akran Dayanışması ve Gönüllü Liderliği',
    webinarTarihi: '2026-09-08',
    tarihTipi: 'TEK GÜN',
    egitmen: 'Tek eğitmen',
    egitmenAdi: 'Öğr. Gör. Burak Yılmaz',
    basvuruSayisi: 4920,
    katilimciSayisi: 4085,
    memnuniyetOrani: 93,
  },
];

const INITIAL_AKADEMI_RECORDS: AkademiEgitimRecord[] = [
  {
    id: 'AKD-01',
    egitimTuru: 'Bağımsız Yaşam Eğitimleri',
    egitimTarihiTipi: 'TEK GÜN',
    egitimTarihiDetay: '19.11.2026',
    egitimMetodu: 'Yüz Yüze Eğitim',
    ulke: 'Türkiye',
    il: 'İstanbul',
    ilce: 'Fatih',
    kitle: 'Kurum',
    egitimVerilenKurum: 'Türk Hava Yolları Genel Müdürlüğü',
    isBirligiKurumu: 'İstanbul Ünv. SEM',
    egitimAdi: 'İş Yerinde Bağımlılıkla Mücadele & Dumansız Ofis Programı',
    katilimciProfili: 'Kurumsal Firma Personeli',
    katilimciSayisi: 420,
    egitimSuresiSaat: 8,
    memnuniyetOrani: 97,
    dezavantajliGrup: 'Verilmemiştir',
  },
  {
    id: 'AKD-02',
    egitimTuru: 'Aile Akademisi',
    egitimTarihiTipi: 'Haftalık Periyot',
    egitimTarihiDetay: '2026 · 46. Hafta',
    egitimMetodu: 'Hibrit Eğitim',
    ulke: 'Türkiye',
    il: 'Ankara',
    ilce: 'Çankaya',
    kitle: 'Kişi',
    egitimVerilenKurum: 'Ankara İl Milli Eğitim Veli Ağı',
    isBirligiKurumu: 'İst Tic. Ünv. SEM',
    egitimAdi: 'Ergenlik Döneminde Ebeveyn Olmak ve Ekran Dengesi',
    katilimciProfili: 'Ebeveyn/Veli',
    katilimciSayisi: 1180,
    egitimSuresiSaat: 12,
    memnuniyetOrani: 96,
    dezavantajliGrup: 'Bağımlı Aileleri',
  },
  {
    id: 'AKD-03',
    egitimTuru: 'Sertifika Programları',
    egitimTarihiTipi: 'Baş-Bitiş Tarihi',
    egitimTarihiDetay: '02.11.2026 – 27.11.2026',
    egitimMetodu: 'Hibrit Eğitim',
    ulke: 'Türkiye',
    il: 'İstanbul',
    ilce: 'Beşiktaş',
    kitle: 'Kişi',
    egitimVerilenKurum: 'YEDAM & Sahada Görevli Klinik Adayları',
    isBirligiKurumu: 'İstanbul Ünv. SEM',
    egitimAdi: 'Klinik Bağımlılık Danışmanlığı Süpervizyonlu Sertifika Programı',
    katilimciProfili: 'Ruh Sağlığı Uzmanı',
    katilimciSayisi: 165,
    egitimSuresiSaat: 64,
    memnuniyetOrani: 99,
    dezavantajliGrup: 'Bağımlılar',
  },
  {
    id: 'AKD-04',
    egitimTuru: 'Bireysel Eğitimler',
    egitimTarihiTipi: 'Aylık Periyot',
    egitimTarihiDetay: 'Kasım 2026',
    egitimMetodu: 'Çevrim İçi Eğitim',
    ulke: 'Türkiye',
    il: 'İzmir',
    ilce: 'Bornova',
    kitle: 'Kişi',
    egitimVerilenKurum: 'Ege Bölgesi Genç Yeşilay Gönüllüleri',
    isBirligiKurumu: 'YTÜ SEM',
    egitimAdi: 'Kampüslerde Akran Farkındalığı ve Davranışsal Bağımlılıklar',
    katilimciProfili: 'Üniversite Öğrencisi',
    katilimciSayisi: 890,
    egitimSuresiSaat: 6,
    memnuniyetOrani: 95,
    dezavantajliGrup: 'Verilmemiştir',
  },
  {
    id: 'AKD-05',
    egitimTuru: 'Asenkron Eğitimler',
    egitimTarihiTipi: 'Aylık Periyot',
    egitimTarihiDetay: 'Ekim 2026',
    egitimMetodu: 'Çevrim İçi Eğitim',
    ulke: 'Türkiye',
    il: 'Bursa',
    ilce: 'Nilüfer',
    kitle: 'Kişi',
    egitimVerilenKurum: 'Yeşilay Akademi LMS Açık Katılım Portalı',
    isBirligiKurumu: 'YTÜ SEM',
    egitimAdi: 'Sigarasız Yaşama İlk Adım: Bireysel Öz Kontrol Modülü',
    katilimciProfili: 'Genel Katılımcı',
    katilimciSayisi: 3420,
    egitimSuresiSaat: 4,
    memnuniyetOrani: 94,
    dezavantajliGrup: 'Verilmemiştir',
  },
  {
    id: 'AKD-06',
    egitimTuru: 'Bağımsız Yaşam Eğitimleri',
    egitimTarihiTipi: 'TEK GÜN',
    egitimTarihiDetay: '14.10.2026',
    egitimMetodu: 'Yüz Yüze Eğitim',
    ulke: 'Türkiye',
    il: 'Kayseri',
    ilce: 'Melikgazi',
    kitle: 'Kurum',
    egitimVerilenKurum: 'Kayseri Denetimli Serbestlik Müdürlüğü',
    isBirligiKurumu: 'İst Tic. Ünv. SEM',
    egitimAdi: 'Denetimli Serbestlik Kapsamında Bağımsız Yaşam ve Sosyal Uyum',
    katilimciProfili: 'Genel Katılımcı',
    katilimciSayisi: 145,
    egitimSuresiSaat: 3,
    memnuniyetOrani: 92,
    dezavantajliGrup: 'Denetimli Serbestlik Kapsamındaki Kişiler',
  },
  {
    id: 'AKD-07',
    egitimTuru: 'Bağımsız Yaşam Eğitimleri',
    egitimTarihiTipi: 'Haftalık Periyot',
    egitimTarihiDetay: '2026 · 42. Hafta',
    egitimMetodu: 'Yüz Yüze Eğitim',
    ulke: 'Türkiye',
    il: 'Diyarbakır',
    ilce: 'Kayapınar',
    kitle: 'Kurum',
    egitimVerilenKurum: 'Aile ve Sosyal Hizmetler İl Çocuk Evleri',
    isBirligiKurumu: 'İstanbul Ünv. SEM',
    egitimAdi: 'Koruma Altındaki Çocuklar İçin Sağlıklı Alışkanlıklar Atölyesi',
    katilimciProfili: 'Ruh Sağlığı Uzmanı',
    katilimciSayisi: 88,
    egitimSuresiSaat: 16,
    memnuniyetOrani: 98,
    dezavantajliGrup: 'Bakım Hizmeti Alan Çocuklar',
  },
  {
    id: 'AKD-08',
    egitimTuru: 'Aile Akademisi',
    egitimTarihiTipi: 'TEK GÜN',
    egitimTarihiDetay: '06.10.2026',
    egitimMetodu: 'Yüz Yüze Eğitim',
    ulke: 'Türkiye',
    il: 'Gaziantep',
    ilce: 'Şahinbey',
    kitle: 'Kurum',
    egitimVerilenKurum: 'Gaziantep Toplum ve Uyum Merkezi',
    isBirligiKurumu: 'İst Tic. Ünv. SEM',
    egitimAdi: 'Aile İçi Psikososyal Dayanıklılık ve Koruyucu Ebeveynlik',
    katilimciProfili: 'Ebeveyn/Veli',
    katilimciSayisi: 210,
    egitimSuresiSaat: 4,
    memnuniyetOrani: 95,
    dezavantajliGrup: 'Mülteciler / Göçmenler',
  },
  {
    id: 'AKD-09',
    egitimTuru: 'Sertifika Programları',
    egitimTarihiTipi: 'Baş-Bitiş Tarihi',
    egitimTarihiDetay: '07.09.2026 – 25.09.2026',
    egitimMetodu: 'Hibrit Eğitim',
    ulke: 'Türkiye',
    il: 'Konya',
    ilce: 'Selçuklu',
    kitle: 'Kurum',
    egitimVerilenKurum: 'Adalet Bakanlığı Ceza İnfaz Kurumları Eğitim Merkezi',
    isBirligiKurumu: 'İstanbul Ünv. SEM',
    egitimAdi: 'Hükümlü ve Tutuklulara Yönelik Bağımlılık Önleme Uygulayıcı Eğitimi',
    katilimciProfili: 'Ruh Sağlığı Uzmanı',
    katilimciSayisi: 112,
    egitimSuresiSaat: 40,
    memnuniyetOrani: 96,
    dezavantajliGrup: 'Cezaevi Hükümlü ve Tutukluları',
  },
  {
    id: 'AKD-10',
    egitimTuru: 'Bireysel Eğitimler',
    egitimTarihiTipi: 'TEK GÜN',
    egitimTarihiDetay: '18.09.2026',
    egitimMetodu: 'Yüz Yüze Eğitim',
    ulke: 'Türkiye',
    il: 'Antalya',
    ilce: 'Muratpaşa',
    kitle: 'Kurum',
    egitimVerilenKurum: 'Antalya İşitme ve Görme Engelliler Derneği',
    isBirligiKurumu: 'YTÜ SEM',
    egitimAdi: 'Erişilebilir Bağımsız Yaşam ve Dijital Güvenlik Semineri',
    katilimciProfili: 'Genel Katılımcı',
    katilimciSayisi: 95,
    egitimSuresiSaat: 2,
    memnuniyetOrani: 99,
    dezavantajliGrup: 'Engelliler (işitme, görme, zihinsel...)',
  },
  {
    id: 'AKD-11',
    egitimTuru: 'Bağımsız Yaşam Eğitimleri',
    egitimTarihiTipi: 'TEK GÜN',
    egitimTarihiDetay: '09.09.2026',
    egitimMetodu: 'Yüz Yüze Eğitim',
    ulke: 'Türkiye',
    il: 'Eskişehir',
    ilce: 'Odunpazarı',
    kitle: 'Kurum',
    egitimVerilenKurum: 'Odunpazarı Huzurevi Yaşlı Bakım ve Rehabilitasyon Merkezi',
    isBirligiKurumu: 'İst Tic. Ünv. SEM',
    egitimAdi: 'İleri Yaşta Sağlıklı Yaşam, Tütün Bırakma ve Aktif Sosyal Katılım',
    katilimciProfili: 'Genel Katılımcı',
    katilimciSayisi: 64,
    egitimSuresiSaat: 1,
    memnuniyetOrani: 97,
    dezavantajliGrup: 'Huzurevlerinde Kalan Bireyler',
  },
  {
    id: 'AKD-12',
    egitimTuru: 'Asenkron Eğitimler',
    egitimTarihiTipi: 'Aylık Periyot',
    egitimTarihiDetay: 'Ağustos 2026',
    egitimMetodu: 'Çevrim İçi Eğitim',
    ulke: 'KKTC',
    il: 'Lefkoşa',
    ilce: 'Merkez',
    kitle: 'Kurum',
    egitimVerilenKurum: 'Kıbrıs Türk Yeşilay Teşkilatı & Üniversiteler',
    isBirligiKurumu: 'YTÜ SEM',
    egitimAdi: 'Gençler İçin Bağımsızlık ve Dijital Odaklanma E-Modülü',
    katilimciProfili: 'Üniversite Öğrencisi',
    katilimciSayisi: 540,
    egitimSuresiSaat: 6,
    memnuniyetOrani: 93,
    dezavantajliGrup: 'Suça Sürüklenen Çocuklar',
  },
];

const formatDateTR = (isoDate: string) => {
  if (!isoDate || !isoDate.includes('-')) return isoDate;
  const [y, m, d] = isoDate.split('-');
  return `${d}.${m}.${y}`;
};

interface AkademiVeriYonetimiPanelProps {
  mode: 'webinarlar' | 'akademi_egitimleri';
  initialTrainingTypeFilter?: string;
}

export const AkademiVeriYonetimiPanel: React.FC<AkademiVeriYonetimiPanelProps> = ({
  mode,
  initialTrainingTypeFilter = 'all',
}) => {
  // ---------------- STATE: WEBINARS ----------------
  const [webinarRecords, setWebinarRecords] = useState<WebinarRecord[]>(INITIAL_WEBINAR_RECORDS);
  const [webinarSearch, setWebinarSearch] = useState('');
  const [webinarTrainerFilter, setWebinarTrainerFilter] = useState<string>('all');
  const [showAddWebinarModal, setShowAddWebinarModal] = useState(false);
  const [newWebinar, setNewWebinar] = useState({
    baslik: '',
    webinarTarihi: '2026-12-15',
    egitmen: 'Tek eğitmen' as WebinarTrainerType,
    egitmenAdi: '',
    basvuruSayisi: '1500',
    katilimciSayisi: '1250',
    memnuniyetOrani: '95',
  });

  // ---------------- STATE: AKADEMİ EĞİTİMLERİ ----------------
  const [akademiRecords, setAkademiRecords] = useState<AkademiEgitimRecord[]>(INITIAL_AKADEMI_RECORDS);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>(initialTrainingTypeFilter);
  const [dateModeFilter, setDateModeFilter] = useState<string>('all');
  const [methodFilter, setMethodFilter] = useState<string>('all');
  const [kitleFilter, setKitleFilter] = useState<string>('all');
  const [isbirligiFilter, setIsbirligiFilter] = useState<string>('all');
  const [profileFilter, setProfileFilter] = useState<string>('all');
  const [disadvantagedFilter, setDisadvantagedFilter] = useState<string>('all');
  const [showSchemaReference, setShowSchemaReference] = useState(false);
  const [showAddAkademiModal, setShowAddAkademiModal] = useState(false);

  const [newAkademi, setNewAkademi] = useState({
    egitimTuru: 'Bağımsız Yaşam Eğitimleri' as AkademiEgitimTuru,
    egitimTarihiTipi: 'TEK GÜN' as AkademiTarihTuru,
    singleDate: '2026-12-15',
    periodValue: '2026 · 50. Hafta',
    startDate: '2026-12-01',
    endDate: '2026-12-15',
    egitimMetodu: 'Yüz Yüze Eğitim' as AkademiEgitimMetodu,
    ulke: 'Türkiye',
    il: 'İstanbul',
    ilce: 'Fatih',
    kitle: 'Kurum' as AkademiKitleTuru,
    egitimVerilenKurum: '',
    isBirligiKurumu: 'İstanbul Ünv. SEM' as AkademiIsbirligiKurumu,
    egitimAdi: '',
    katilimciProfili: 'Kurumsal Firma Personeli' as AkademiKatilimciProfili,
    katilimciSayisi: '120',
    egitimSuresiSaat: '8',
    memnuniyetOrani: '95',
    dezavantajliGrup: 'Verilmemiştir' as AkademiDezavantajliGrup,
  });

  const sortedProvinceNames = useMemo(
    () => TURKEY_PROVINCES.map((p) => p.name).sort((a, b) => a.localeCompare(b, 'tr')),
    []
  );

  // ---------------- WEBINAR DERIVATIONS ----------------
  const filteredWebinars = useMemo(() => {
    return webinarRecords
      .filter((w) => {
        if (webinarTrainerFilter !== 'all' && w.egitmen !== webinarTrainerFilter) return false;
        if (webinarSearch.trim()) {
          const q = webinarSearch.toLowerCase();
          if (
            !w.baslik.toLowerCase().includes(q) &&
            !w.egitmenAdi.toLowerCase().includes(q) &&
            !w.id.toLowerCase().includes(q)
          ) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => b.webinarTarihi.localeCompare(a.webinarTarihi));
  }, [webinarRecords, webinarTrainerFilter, webinarSearch]);

  const webinarTotals = useMemo(() => {
    const basvuru = filteredWebinars.reduce((s, r) => s + r.basvuruSayisi, 0);
    const katilimci = filteredWebinars.reduce((s, r) => s + r.katilimciSayisi, 0);
    const avgMemnuniyet =
      filteredWebinars.length > 0
        ? (
            filteredWebinars.reduce((s, r) => s + r.memnuniyetOrani, 0) /
            filteredWebinars.length
          ).toFixed(1)
        : '0.0';
    const tekCount = filteredWebinars.filter((w) => w.egitmen === 'Tek eğitmen').length;
    const multiCount = filteredWebinars.filter((w) => w.egitmen === 'Birden Fazla Eğitmen').length;
    const katilimOrani = basvuru > 0 ? ((katilimci / basvuru) * 100).toFixed(1) : '0.0';
    return { basvuru, katilimci, avgMemnuniyet, tekCount, multiCount, katilimOrani };
  }, [filteredWebinars]);

  const handleAddWebinar = (e: React.FormEvent) => {
    e.preventDefault();
    const basvuru = Math.max(0, Number(newWebinar.basvuruSayisi) || 0);
    const katilimci = Math.max(0, Number(newWebinar.katilimciSayisi) || 0);
    const memnuniyet = Math.min(100, Math.max(0, Number(newWebinar.memnuniyetOrani) || 0));

    const item: WebinarRecord = {
      id: `WBN-2026-${String(webinarRecords.length + 1).padStart(2, '0')}`,
      baslik: newWebinar.baslik.trim() || 'Yeşilay Akademi Canlı Webinar Oturumu',
      webinarTarihi: newWebinar.webinarTarihi || '2026-12-15',
      tarihTipi: 'TEK GÜN',
      egitmen: newWebinar.egitmen,
      egitmenAdi: newWebinar.egitmenAdi.trim() || 'Akademi Eğitmen Kurulu',
      basvuruSayisi: basvuru,
      katilimciSayisi: katilimci,
      memnuniyetOrani: memnuniyet,
    };
    setWebinarRecords((prev) => [item, ...prev]);
    setShowAddWebinarModal(false);
    setNewWebinar({
      baslik: '',
      webinarTarihi: '2026-12-15',
      egitmen: 'Tek eğitmen',
      egitmenAdi: '',
      basvuruSayisi: '1500',
      katilimciSayisi: '1250',
      memnuniyetOrani: '95',
    });
  };

  // ---------------- AKADEMİ EĞİTİMLERİ DERIVATIONS ----------------
  const filteredAkademi = useMemo(() => {
    return akademiRecords.filter((r) => {
      if (typeFilter !== 'all' && r.egitimTuru !== typeFilter) return false;
      if (dateModeFilter !== 'all' && r.egitimTarihiTipi !== dateModeFilter) return false;
      if (methodFilter !== 'all' && r.egitimMetodu !== methodFilter) return false;
      if (kitleFilter !== 'all' && r.kitle !== kitleFilter) return false;
      if (isbirligiFilter !== 'all' && r.isBirligiKurumu !== isbirligiFilter) return false;
      if (profileFilter !== 'all' && r.katilimciProfili !== profileFilter) return false;
      if (disadvantagedFilter !== 'all' && r.dezavantajliGrup !== disadvantagedFilter) return false;
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        if (
          !r.egitimAdi.toLowerCase().includes(q) &&
          !r.egitimVerilenKurum.toLowerCase().includes(q) &&
          !r.il.toLowerCase().includes(q) &&
          !r.ilce.toLowerCase().includes(q) &&
          !r.ulke.toLowerCase().includes(q) &&
          !r.id.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [
    akademiRecords,
    typeFilter,
    dateModeFilter,
    methodFilter,
    kitleFilter,
    isbirligiFilter,
    profileFilter,
    disadvantagedFilter,
    searchTerm,
  ]);

  const akademiTotals = useMemo(() => {
    const katilimci = filteredAkademi.reduce((s, r) => s + r.katilimciSayisi, 0);
    const toplamSaat = filteredAkademi.reduce((s, r) => s + r.egitimSuresiSaat, 0);
    const ortSaat =
      filteredAkademi.length > 0 ? (toplamSaat / filteredAkademi.length).toFixed(1) : '0.0';
    const avgMemnuniyet =
      filteredAkademi.length > 0
        ? (
            filteredAkademi.reduce((s, r) => s + r.memnuniyetOrani, 0) /
            filteredAkademi.length
          ).toFixed(1)
        : '0.0';
    const dezavantajliOturum = filteredAkademi.filter(
      (r) => r.dezavantajliGrup !== 'Verilmemiştir'
    ).length;
    const kurumKitle = filteredAkademi.filter((r) => r.kitle === 'Kurum').length;
    const kisiKitle = filteredAkademi.filter((r) => r.kitle === 'Kişi').length;
    return {
      katilimci,
      toplamSaat,
      ortSaat,
      avgMemnuniyet,
      dezavantajliOturum,
      kurumKitle,
      kisiKitle,
    };
  }, [filteredAkademi]);

  const hasAkademiFilters =
    typeFilter !== 'all' ||
    dateModeFilter !== 'all' ||
    methodFilter !== 'all' ||
    kitleFilter !== 'all' ||
    isbirligiFilter !== 'all' ||
    profileFilter !== 'all' ||
    disadvantagedFilter !== 'all' ||
    searchTerm.trim() !== '';

  const resetAkademiFilters = () => {
    setTypeFilter('all');
    setDateModeFilter('all');
    setMethodFilter('all');
    setKitleFilter('all');
    setIsbirligiFilter('all');
    setProfileFilter('all');
    setDisadvantagedFilter('all');
    setSearchTerm('');
  };

  const handleAddAkademi = (e: React.FormEvent) => {
    e.preventDefault();
    let dateDetail = formatDateTR(newAkademi.singleDate);
    if (newAkademi.egitimTarihiTipi === 'Haftalık Periyot' || newAkademi.egitimTarihiTipi === 'Aylık Periyot') {
      dateDetail = newAkademi.periodValue.trim() || newAkademi.egitimTarihiTipi;
    } else if (newAkademi.egitimTarihiTipi === 'Baş-Bitiş Tarihi') {
      dateDetail = `${formatDateTR(newAkademi.startDate)} – ${formatDateTR(newAkademi.endDate)}`;
    }

    const duration = Math.min(64, Math.max(1, Number(newAkademi.egitimSuresiSaat) || 1));
    const satisfaction = Math.min(100, Math.max(0, Number(newAkademi.memnuniyetOrani) || 0));
    const participants = Math.max(1, Number(newAkademi.katilimciSayisi) || 1);

    const record: AkademiEgitimRecord = {
      id: `AKD-${String(akademiRecords.length + 1).padStart(2, '0')}`,
      egitimTuru: newAkademi.egitimTuru,
      egitimTarihiTipi: newAkademi.egitimTarihiTipi,
      egitimTarihiDetay: dateDetail,
      egitimMetodu: newAkademi.egitimMetodu,
      ulke: newAkademi.ulke.trim() || 'Türkiye',
      il: newAkademi.il.trim() || 'İstanbul',
      ilce: newAkademi.ilce.trim() || 'Merkez',
      kitle: newAkademi.kitle,
      egitimVerilenKurum:
        newAkademi.egitimVerilenKurum.trim() ||
        (newAkademi.kitle === 'Kurum' ? 'Kurumsal Paydaş' : 'Bireysel Katılım'),
      isBirligiKurumu: newAkademi.isBirligiKurumu,
      egitimAdi: newAkademi.egitimAdi.trim() || 'Yeşilay Akademi Eğitim Programı',
      katilimciProfili: newAkademi.katilimciProfili,
      katilimciSayisi: participants,
      egitimSuresiSaat: duration,
      memnuniyetOrani: satisfaction,
      dezavantajliGrup: newAkademi.dezavantajliGrup,
    };

    setAkademiRecords((prev) => [record, ...prev]);
    setShowAddAkademiModal(false);
    setNewAkademi((prev) => ({
      ...prev,
      egitimAdi: '',
      egitimVerilenKurum: '',
    }));
  };

  // ============================================================================
  // RENDER MODE 1: WEBİNARLAR
  // ============================================================================
  if (mode === 'webinarlar') {
    return (
      <div className="space-y-5">
        {/* Section Header + Schema Summary */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2 text-xs text-emerald-700 font-semibold">
                <span>WEBİNARLAR</span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-500">Tek Günlük Canlı Yayın Kayıt & Memnuniyet Takibi</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mt-1">
                Webinarlar — Tarih, Eğitmen Yapısı, Başvuru, Katılımcı & Memnuniyet Yönetimi
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Tek gün tarih esası, tek veya çoklu eğitmen dağılımı, serbest başvuru/katılımcı girişi ve %0–%100 memnuniyet oranı takibi
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setShowAddWebinarModal(true)}
                className="btn btn-yesilay btn-sm px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Yeni Webinar Kaydı</span>
              </button>
            </div>
          </div>

          {/* Exact Field Criteria Reference Strip (5 columns from spreadsheet) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 py-4 border-b border-slate-100 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
              <div className="text-[11px] font-bold text-slate-500">Webinar Tarihi</div>
              <div className="font-bold text-slate-900 mt-1">TEK GÜN</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
              <div className="text-[11px] font-bold text-slate-500">Eğitmen</div>
              <div className="font-semibold text-slate-800 mt-1">Tek eğitmen · Birden Fazla Eğitmen</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
              <div className="text-[11px] font-bold text-slate-500">Başvuru Sayısı*</div>
              <div className="font-bold text-slate-900 mt-1">Serbest (Sayısal Giriş)</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
              <div className="text-[11px] font-bold text-slate-500">Katılımcı Sayısı*</div>
              <div className="font-bold text-slate-900 mt-1">Serbest (Sayısal Giriş)</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
              <div className="text-[11px] font-bold text-slate-500">Memnuniyet Oranı</div>
              <div className="font-bold text-emerald-700 mt-1 tabular-nums">%0 – %100 Aralığı</div>
            </div>
          </div>

          {/* KPI Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 py-4 border-b border-slate-100">
            <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white">
              <span className="text-[11px] font-semibold text-slate-500">Listelenen Webinar</span>
              <p className="text-xl font-extrabold text-slate-900 mt-1 tabular-nums">
                {filteredWebinars.length} Oturum
              </p>
              <span className="text-[11px] text-slate-500">
                {webinarTotals.tekCount} Tek · {webinarTotals.multiCount} Birden Fazla Eğitmen
              </span>
            </div>
            <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white">
              <span className="text-[11px] font-semibold text-slate-500">Başvuru Sayısı*</span>
              <p className="text-xl font-extrabold text-[#00473e] mt-1 tabular-nums">
                {webinarTotals.basvuru.toLocaleString('tr-TR')}
              </p>
              <span className="text-[11px] text-emerald-700 font-medium">Serbest kayıt toplamı</span>
            </div>
            <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white">
              <span className="text-[11px] font-semibold text-slate-500">Katılımcı Sayısı*</span>
              <p className="text-xl font-extrabold text-teal-800 mt-1 tabular-nums">
                {webinarTotals.katilimci.toLocaleString('tr-TR')}
              </p>
              <span className="text-[11px] text-teal-700 font-medium tabular-nums">
                Katılım dönüşümü: %{webinarTotals.katilimOrani}
              </span>
            </div>
            <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white">
              <span className="text-[11px] font-semibold text-slate-500">Ortalama Memnuniyet Oranı</span>
              <p className="text-xl font-extrabold text-emerald-700 mt-1 tabular-nums">
                %{webinarTotals.avgMemnuniyet}
              </p>
              <span className="text-[11px] text-slate-500">%0 – %100 katılımcı değerlendirmesi</span>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 py-4">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200/70">
                {(['all', ...WEBINAR_TRAINER_OPTIONS] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setWebinarTrainerFilter(opt)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      webinarTrainerFilter === opt
                        ? 'bg-white text-[#00473e] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt === 'all' ? 'Tüm Eğitmenler' : opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative w-full sm:w-72">
              <input
                type="text"
                value={webinarSearch}
                onChange={(e) => setWebinarSearch(e.target.value)}
                placeholder="Webinar adı veya eğitmen ara..."
                className="form-control form-control-sm form-control-yesilay pl-8 text-xs"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            </div>
          </div>

          {/* Table */}
          <div className="table-responsive rounded-xl border border-slate-200/80">
            <table className="table table-hover table-yesilay align-middle text-xs mb-0">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4 whitespace-nowrap">Webinar Adı / Kodu</th>
                  <th className="py-3 px-4 whitespace-nowrap">Webinar Tarihi (TEK GÜN)</th>
                  <th className="py-3 px-4 whitespace-nowrap">Eğitmen</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">Başvuru Sayısı*</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">Katılımcı Sayısı*</th>
                  <th className="py-3 px-4 whitespace-nowrap">Memnuniyet Oranı</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredWebinars.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-400 font-semibold">
                      Seçilen filtrelere uygun webinar kaydı bulunamadı.
                    </td>
                  </tr>
                ) : (
                  filteredWebinars.map((w) => (
                    <tr key={w.id}>
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900">{w.baslik}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          <span className="font-mono">{w.id}</span>
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          <span>{w.egitmenAdi}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap font-semibold text-slate-800 tabular-nums">
                        <div>{formatDateTR(w.webinarTarihi)}</div>
                        <div className="text-[10px] text-slate-400 font-medium">{w.tarihTipi}</div>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap font-semibold text-slate-700">
                        {w.egitmen}
                      </td>
                      <td className="py-3 px-4 text-right font-bold text-slate-700 tabular-nums">
                        {w.basvuruSayisi.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-3 px-4 text-right font-extrabold text-[#00473e] tabular-nums">
                        {w.katilimciSayisi.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div
                              className="bg-emerald-600 h-full rounded-full"
                              style={{ width: `${w.memnuniyetOrani}%` }}
                            />
                          </div>
                          <span className="font-bold text-emerald-800 tabular-nums">
                            %{w.memnuniyetOrani}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
              {filteredWebinars.length > 0 && (
                <tfoot className="bg-emerald-50/70 border-t-2 border-emerald-200 font-black text-slate-900">
                  <tr>
                    <td colSpan={3} className="py-3 px-4 text-emerald-950">
                      TOPLAM / ORTALAMA ({filteredWebinars.length} Webinar)
                    </td>
                    <td className="py-3 px-4 text-right tabular-nums">
                      {webinarTotals.basvuru.toLocaleString('tr-TR')}
                    </td>
                    <td className="py-3 px-4 text-right text-[#00473e] tabular-nums">
                      {webinarTotals.katilimci.toLocaleString('tr-TR')}
                    </td>
                    <td className="py-3 px-4 text-emerald-800 tabular-nums">
                      Ort. %{webinarTotals.avgMemnuniyet}
                    </td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>

        {/* Modal: Add Webinar */}
        {showAddWebinarModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-xs">
            <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-6 border border-slate-200">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h4 className="text-base font-bold text-slate-900">Yeni Webinar Kaydı Ekle</h4>
                  <p className="text-xs text-slate-500 mt-0.5">WEBİNARLAR veri giriş alanları</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddWebinarModal(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleAddWebinar} className="mt-4 space-y-3.5 text-xs">
                <div>
                  <label className="form-label font-bold text-slate-700 mb-1">Webinar Konusu / Başlığı*</label>
                  <input
                    type="text"
                    required
                    value={newWebinar.baslik}
                    onChange={(e) => setNewWebinar((p) => ({ ...p, baslik: e.target.value }))}
                    placeholder="Örn: Dijital Denge ve Sağlıklı Yaşam Semineri"
                    className="form-control form-control-sm form-control-yesilay"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="form-label font-bold text-slate-700 mb-1">
                      Webinar Tarihi (TEK GÜN)*
                    </label>
                    <input
                      type="date"
                      required
                      value={newWebinar.webinarTarihi}
                      onChange={(e) => setNewWebinar((p) => ({ ...p, webinarTarihi: e.target.value }))}
                      className="form-control form-control-sm form-control-yesilay"
                    />
                  </div>
                  <div>
                    <label className="form-label font-bold text-slate-700 mb-1">Eğitmen*</label>
                    <select
                      value={newWebinar.egitmen}
                      onChange={(e) =>
                        setNewWebinar((p) => ({ ...p, egitmen: e.target.value as WebinarTrainerType }))
                      }
                      className="form-select form-select-sm form-select-yesilay"
                    >
                      {WEBINAR_TRAINER_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="form-label font-bold text-slate-700 mb-1">Eğitmen Adı / Ekibi</label>
                  <input
                    type="text"
                    value={newWebinar.egitmenAdi}
                    onChange={(e) => setNewWebinar((p) => ({ ...p, egitmenAdi: e.target.value }))}
                    placeholder="Örn: Doç. Dr. Mehmet Dinç"
                    className="form-control form-control-sm form-control-yesilay"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="form-label font-bold text-slate-700 mb-1">Başvuru Sayısı* (Serbest)</label>
                    <input
                      type="number"
                      min={0}
                      required
                      value={newWebinar.basvuruSayisi}
                      onChange={(e) => setNewWebinar((p) => ({ ...p, basvuruSayisi: e.target.value }))}
                      className="form-control form-control-sm form-control-yesilay tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="form-label font-bold text-slate-700 mb-1">Katılımcı Sayısı* (Serbest)</label>
                    <input
                      type="number"
                      min={0}
                      required
                      value={newWebinar.katilimciSayisi}
                      onChange={(e) => setNewWebinar((p) => ({ ...p, katilimciSayisi: e.target.value }))}
                      className="form-control form-control-sm form-control-yesilay tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="form-label font-bold text-slate-700 mb-1">Memnuniyet Oranı (0%–100%)</label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      required
                      value={newWebinar.memnuniyetOrani}
                      onChange={(e) => setNewWebinar((p) => ({ ...p, memnuniyetOrani: e.target.value }))}
                      className="form-control form-control-sm form-control-yesilay tabular-nums"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setShowAddWebinarModal(false)}
                    className="btn btn-outline-yesilay btn-sm px-4 py-1.5 text-xs font-bold"
                  >
                    Vazgeç
                  </button>
                  <button
                    type="submit"
                    className="btn btn-yesilay btn-sm px-4 py-1.5 text-xs font-bold"
                  >
                    Webinar Kaydet
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // RENDER MODE 2: AKADEMİ EĞİTİMLERİ (ALL 15 HEADERS & EXACT OPTIONS)
  // ============================================================================
  return (
    <div className="space-y-6">
      {/* Header & Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-bold text-emerald-700">Yeşilay Akademi</span>
            <span aria-hidden="true">·</span>
            <span>AKADEMİ EĞİTİMLERİ</span>
            <span aria-hidden="true">·</span>
            <span>15 Standart Veri Alanı & Takip Modülü</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight mt-1">
            Akademi Eğitimleri — Operasyonel Kayıt, İş Birliği & Erişim Analizi
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Eğitim türü, tarih periyodu, metot, ülke/il/ilçe dağılımı, kitle, SEM iş birlikleri, katılımcı profili, süre (1–64 saat) ve dezavantajlı grup takibi
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowSchemaReference((p) => !p)}
            className="btn btn-outline-yesilay btn-sm px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <ListChecks className="w-3.5 h-3.5" />
            <span>Alan & Seçenek Sözlüğü</span>
            {showSchemaReference ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setShowAddAkademiModal(true)}
            className="btn btn-yesilay btn-sm px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Yeni Akademi Eğitimi Ekle</span>
          </button>
        </div>
      </div>

      {/* Collapsible Full Reference Dictionary matching every exact header & option */}
      {showSchemaReference && (
        <div className="bg-white rounded-2xl border border-emerald-200/80 p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Yeşilay Akademi Veri Başlıkları ve Tanımlı Seçenek Listesi
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                WEBİNARLAR ve AKADEMİ EĞİTİMLERİ bölümleri için tanımlı tüm standart başlıklar ve alt içerikler
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowSchemaReference(false)}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              Gizle
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
              <div className="font-bold text-[#00473e] mb-1.5">1. Eğitim Türü</div>
              <ul className="space-y-1 text-slate-700">
                {AKADEMI_EGITIM_TURLERI.map((x) => (
                  <li key={x}>· {x}</li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
              <div className="font-bold text-[#00473e] mb-1.5">2. Eğitim Tarihi* & 3. Eğitim Metodu*</div>
              <div className="text-[11px] font-semibold text-slate-500">Eğitim Tarihi*</div>
              <ul className="space-y-0.5 text-slate-700 mb-2">
                {AKADEMI_TARIH_TURLERI.map((x) => (
                  <li key={x}>· {x}</li>
                ))}
              </ul>
              <div className="text-[11px] font-semibold text-slate-500">Eğitim Metodu*</div>
              <ul className="space-y-0.5 text-slate-700">
                {AKADEMI_EGITIM_METOTLARI.map((x) => (
                  <li key={x}>· {x}</li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
              <div className="font-bold text-[#00473e] mb-1.5">4–9. Lokasyon, Kitle & Kurum Bilgileri</div>
              <ul className="space-y-1 text-slate-700">
                <li>· <strong>Eğitim Verilen Ülke*</strong></li>
                <li>· <strong>Eğitim Verilen İl*</strong></li>
                <li>· <strong>Eğitim Verilen İlçe*</strong></li>
                <li>· <strong>Eğitim Verilen Kitle*:</strong> Kurum, Kişi</li>
                <li>· <strong>Eğitim Verilen Kurum*:</strong> Serbest</li>
                <li>
                  · <strong>İş Birliği Yapılan Kurum*:</strong> {AKADEMI_ISBIRLIGI_KURUMLARI.join(', ')}
                </li>
              </ul>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
              <div className="font-bold text-[#00473e] mb-1.5">10–14. Eğitim İçeriği, Profil, Süre & Memnuniyet</div>
              <ul className="space-y-1 text-slate-700">
                <li>· <strong>Eğitim Adı*:</strong> Serbest</li>
                <li>
                  · <strong>Katılımcı Profili*:</strong> {AKADEMI_KATILIMCI_PROFILLERI.join(', ')}
                </li>
                <li>· <strong>Katılımcı Sayısı*:</strong> Serbest</li>
                <li>· <strong>Eğitimin Süresi*:</strong> 1 saat – 64 saat</li>
                <li>· <strong>Memnuniyet Oranı:</strong> %100 – %0</li>
              </ul>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 md:col-span-2">
              <div className="font-bold text-[#00473e] mb-1.5">
                15. Eğitim Dezavantajlı Gruplara Verildi Mi?*
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-slate-700">
                {AKADEMI_DEZAVANTAJLI_GRUPLAR.map((x) => (
                  <div key={x}>· {x}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4 KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[11px] font-semibold">Toplam Eğitim Kaydı</span>
            <BookOpen className="w-4 h-4 text-emerald-700" />
          </div>
          <p className="text-2xl font-extrabold text-[#00473e] mt-2 tabular-nums">
            {filteredAkademi.length} Oturum
          </p>
          <span className="text-[11px] text-slate-500 mt-1 block">
            {akademiTotals.kurumKitle} Kurum · {akademiTotals.kisiKitle} Kişi kitlesi
          </span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[11px] font-semibold">Katılımcı Sayısı*</span>
            <Users className="w-4 h-4 text-teal-700" />
          </div>
          <p className="text-2xl font-extrabold text-teal-800 mt-2 tabular-nums">
            {akademiTotals.katilimci.toLocaleString('tr-TR')}
          </p>
          <span className="text-[11px] text-teal-700 font-medium mt-1 block">
            5 farklı katılımcı profilinde erişim
          </span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[11px] font-semibold">Eğitim Süresi* (1–64 Saat)</span>
            <Clock className="w-4 h-4 text-blue-700" />
          </div>
          <p className="text-2xl font-extrabold text-blue-800 mt-2 tabular-nums">
            {akademiTotals.toplamSaat.toLocaleString('tr-TR')} Saat
          </p>
          <span className="text-[11px] text-slate-500 mt-1 block tabular-nums">
            Oturum ortalaması: {akademiTotals.ortSaat} saat
          </span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[11px] font-semibold">Memnuniyet & Dezavantajlı Grup</span>
            <ThumbsUp className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-700 mt-2 tabular-nums">
            %{akademiTotals.avgMemnuniyet}
          </p>
          <span className="text-[11px] text-slate-600 font-medium mt-1 block tabular-nums">
            {akademiTotals.dezavantajliOturum} oturum dezavantajlı gruplara yönelik
          </span>
        </div>
      </div>

      {/* Interactive Analytics Breakdown Strip (3 clean panels) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* 1. Eğitim Türü Dağılımı */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-xs font-bold text-slate-900">Eğitim Türü Dağılımı</h3>
            <span className="text-[11px] text-slate-500">Tıklayarak filtrele</span>
          </div>
          <div className="mt-3 space-y-2.5">
            {AKADEMI_EGITIM_TURLERI.map((tur) => {
              const items = akademiRecords.filter((r) => r.egitimTuru === tur);
              const count = items.reduce((s, r) => s + r.katilimciSayisi, 0);
              const isSelected = typeFilter === tur;
              return (
                <button
                  key={tur}
                  type="button"
                  onClick={() => setTypeFilter(isSelected ? 'all' : tur)}
                  className={`w-full text-left px-3 py-2 rounded-xl border text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-50 border-emerald-300 text-[#00473e] font-bold'
                      : 'bg-slate-50/70 border-slate-200/70 text-slate-700 hover:bg-slate-100/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate">{tur}</span>
                    <span className="tabular-nums font-bold shrink-0">
                      {items.length} oturum · {count.toLocaleString('tr-TR')} kişi
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Eğitim Metodu & SEM İş Birliği */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-xs font-bold text-slate-900">Eğitim Metodu* & İş Birliği (SEM)</h3>
            <span className="text-[11px] text-slate-500">3 Metot · 3 SEM</span>
          </div>
          <div className="mt-3 space-y-3 text-xs">
            <div>
              <div className="text-[11px] font-semibold text-slate-500 mb-1.5">Eğitim Metodu*</div>
              <div className="space-y-1.5">
                {AKADEMI_EGITIM_METOTLARI.map((m) => {
                  const cnt = akademiRecords.filter((r) => r.egitimMetodu === m).length;
                  const active = methodFilter === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMethodFilter(active ? 'all' : m)}
                      className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg border cursor-pointer ${
                        active
                          ? 'bg-emerald-50 border-emerald-300 text-[#00473e] font-bold'
                          : 'bg-slate-50/70 border-slate-200/70 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span>{m}</span>
                      <span className="tabular-nums font-bold">{cnt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <div className="text-[11px] font-semibold text-slate-500 mb-1.5">İş Birliği Yapılan Kurum*</div>
              <div className="space-y-1.5">
                {AKADEMI_ISBIRLIGI_KURUMLARI.map((k) => {
                  const cnt = akademiRecords.filter((r) => r.isBirligiKurumu === k).length;
                  const active = isbirligiFilter === k;
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setIsbirligiFilter(active ? 'all' : k)}
                      className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg border cursor-pointer ${
                        active
                          ? 'bg-emerald-50 border-emerald-300 text-[#00473e] font-bold'
                          : 'bg-slate-50/70 border-slate-200/70 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span>{k}</span>
                      <span className="tabular-nums font-bold">{cnt} eğitim</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 3. Katılımcı Profili & Dezavantajlı Gruplar */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-xs font-bold text-slate-900">Katılımcı Profili* & Dezavantajlı Gruplar</h3>
            <span className="text-[11px] text-slate-500">5 Profil · 10 Grup</span>
          </div>
          <div className="mt-3 space-y-1.5 text-xs">
            {AKADEMI_KATILIMCI_PROFILLERI.map((p) => {
              const items = akademiRecords.filter((r) => r.katilimciProfili === p);
              const kat = items.reduce((s, r) => s + r.katilimciSayisi, 0);
              const active = profileFilter === p;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setProfileFilter(active ? 'all' : p)}
                  className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg border cursor-pointer ${
                    active
                      ? 'bg-emerald-50 border-emerald-300 text-[#00473e] font-bold'
                      : 'bg-slate-50/70 border-slate-200/70 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="truncate">{p}</span>
                  <span className="tabular-nums font-bold shrink-0">
                    {kat.toLocaleString('tr-TR')} kişi
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600">
            <span>Dezavantajlı Grup Kapsamı</span>
            <span className="font-bold text-emerald-700 tabular-nums">
              {akademiRecords.filter((r) => r.dezavantajliGrup !== 'Verilmemiştir').length} / {akademiRecords.length} Oturum
            </span>
          </div>
        </div>
      </div>

      {/* Multi-Filter Controls + Data Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Akademi Eğitimleri Detay Kayıt Listesi ({filteredAkademi.length} Kayıt)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Tüm 15 başlık kriterine göre süzülebilir eğitim operasyon tablosu
            </p>
          </div>
          {hasAkademiFilters && (
            <button
              type="button"
              onClick={resetAkademiFilters}
              className="btn btn-outline-yesilay btn-sm px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 self-start sm:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Filtreleri Sıfırla</span>
            </button>
          )}
        </div>

        {/* 8 Filters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 py-4 border-b border-slate-100 text-xs">
          <div>
            <label className="text-[11px] font-bold text-slate-600 mb-1 block">Arama (Eğitim Adı* / Kurum* / İl)</label>
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Ara..."
                className="form-control form-control-sm form-control-yesilay pl-8 text-xs"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 mb-1 block">Eğitim Türü</label>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="form-select form-select-sm form-select-yesilay text-xs"
            >
              <option value="all">Tüm Eğitim Türleri (5)</option>
              {AKADEMI_EGITIM_TURLERI.map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 mb-1 block">Eğitim Tarihi*</label>
            <select
              value={dateModeFilter}
              onChange={(e) => setDateModeFilter(e.target.value)}
              className="form-select form-select-sm form-select-yesilay text-xs"
            >
              <option value="all">Tüm Tarih Periyotları (4)</option>
              {AKADEMI_TARIH_TURLERI.map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 mb-1 block">Eğitim Metodu*</label>
            <select
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
              className="form-select form-select-sm form-select-yesilay text-xs"
            >
              <option value="all">Tüm Metotlar (3)</option>
              {AKADEMI_EGITIM_METOTLARI.map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 mb-1 block">Eğitim Verilen Kitle*</label>
            <select
              value={kitleFilter}
              onChange={(e) => setKitleFilter(e.target.value)}
              className="form-select form-select-sm form-select-yesilay text-xs"
            >
              <option value="all">Kurum & Kişi (Tümü)</option>
              {AKADEMI_KITLE_TURLERI.map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 mb-1 block">İş Birliği Yapılan Kurum*</label>
            <select
              value={isbirligiFilter}
              onChange={(e) => setIsbirligiFilter(e.target.value)}
              className="form-select form-select-sm form-select-yesilay text-xs"
            >
              <option value="all">Tüm İş Birlikleri (3)</option>
              {AKADEMI_ISBIRLIGI_KURUMLARI.map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 mb-1 block">Katılımcı Profili*</label>
            <select
              value={profileFilter}
              onChange={(e) => setProfileFilter(e.target.value)}
              className="form-select form-select-sm form-select-yesilay text-xs"
            >
              <option value="all">Tüm Profiller (5)</option>
              {AKADEMI_KATILIMCI_PROFILLERI.map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 mb-1 block">
              Eğitim Dezavantajlı Gruplara Verildi Mi?*
            </label>
            <select
              value={disadvantagedFilter}
              onChange={(e) => setDisadvantagedFilter(e.target.value)}
              className="form-select form-select-sm form-select-yesilay text-xs"
            >
              <option value="all">Tüm Gruplar (10)</option>
              {AKADEMI_DEZAVANTAJLI_GRUPLAR.map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Full 15-Field Data Table */}
        <div className="table-responsive rounded-xl border border-slate-200/80 mt-4 max-h-[560px]">
          <table className="table table-hover table-yesilay align-middle text-xs mb-0">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 sticky top-0 z-10">
              <tr>
                <th className="py-3 px-3 whitespace-nowrap">Eğitim Adı*</th>
                <th className="py-3 px-3 whitespace-nowrap">Eğitim Türü</th>
                <th className="py-3 px-3 whitespace-nowrap">Eğitim Tarihi*</th>
                <th className="py-3 px-3 whitespace-nowrap">Eğitim Metodu*</th>
                <th className="py-3 px-3 whitespace-nowrap">Eğitim Verilen Ülke*</th>
                <th className="py-3 px-3 whitespace-nowrap">Eğitim Verilen İl*</th>
                <th className="py-3 px-3 whitespace-nowrap">Eğitim Verilen İlçe*</th>
                <th className="py-3 px-3 whitespace-nowrap">Eğitim Verilen Kitle*</th>
                <th className="py-3 px-3 whitespace-nowrap">Eğitim Verilen Kurum*</th>
                <th className="py-3 px-3 whitespace-nowrap">İş Birliği Yapılan Kurum*</th>
                <th className="py-3 px-3 whitespace-nowrap">Katılımcı Profili*</th>
                <th className="py-3 px-3 text-right whitespace-nowrap">Katılımcı Sayısı*</th>
                <th className="py-3 px-3 text-right whitespace-nowrap">Eğitimin Süresi*</th>
                <th className="py-3 px-3 text-right whitespace-nowrap">Memnuniyet Oranı</th>
                <th className="py-3 px-3 whitespace-nowrap">Eğitim Dezavantajlı Gruplara Verildi Mi?*</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAkademi.length === 0 ? (
                <tr>
                  <td colSpan={15} className="py-10 text-center text-slate-400 font-semibold">
                    Seçilen filtrelere uygun eğitim kaydı bulunamadı.
                  </td>
                </tr>
              ) : (
                filteredAkademi.map((row) => (
                  <tr key={row.id}>
                    <td className="py-3 px-3 min-w-[230px]">
                      <div className="font-bold text-slate-900 leading-snug">{row.egitimAdi}</div>
                      <div className="text-[10.5px] font-mono text-slate-400 mt-0.5">{row.id}</div>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap font-semibold text-[#00473e]">
                      {row.egitimTuru}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap tabular-nums">
                      <div className="font-semibold text-slate-800">{row.egitimTarihiTipi}</div>
                      <div className="text-[11px] text-slate-500">{row.egitimTarihiDetay}</div>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap text-slate-700 font-medium">
                      {row.egitimMetodu}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap text-slate-700">
                      {row.ulke}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap font-semibold text-slate-900">
                      {row.il}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap text-slate-700">
                      {row.ilce}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap font-semibold text-slate-700">
                      {row.kitle}
                    </td>
                    <td className="py-3 px-3 min-w-[180px] text-slate-700">
                      {row.egitimVerilenKurum}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap font-semibold text-slate-800">
                      {row.isBirligiKurumu}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap text-slate-700">
                      {row.katilimciProfili}
                    </td>
                    <td className="py-3 px-3 text-right font-extrabold text-[#00473e] tabular-nums whitespace-nowrap">
                      {row.katilimciSayisi.toLocaleString('tr-TR')}
                    </td>
                    <td className="py-3 px-3 text-right font-semibold text-slate-800 tabular-nums whitespace-nowrap">
                      {row.egitimSuresiSaat} saat
                    </td>
                    <td className="py-3 px-3 text-right font-bold text-emerald-700 tabular-nums whitespace-nowrap">
                      %{row.memnuniyetOrani}
                    </td>
                    <td className="py-3 px-3 min-w-[210px]">
                      <span
                        className={
                          row.dezavantajliGrup === 'Verilmemiştir'
                            ? 'text-slate-500'
                            : 'font-semibold text-amber-800'
                        }
                      >
                        {row.dezavantajliGrup}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            {filteredAkademi.length > 0 && (
              <tfoot className="bg-emerald-50/75 border-t-2 border-emerald-200 font-black text-slate-900 sticky bottom-0">
                <tr>
                  <td colSpan={11} className="py-3 px-3 text-emerald-950">
                    TOPLAM / ORTALAMA ({filteredAkademi.length} Akademi Eğitimi)
                  </td>
                  <td className="py-3 px-3 text-right text-[#00473e] tabular-nums">
                    {akademiTotals.katilimci.toLocaleString('tr-TR')}
                  </td>
                  <td className="py-3 px-3 text-right tabular-nums">
                    {akademiTotals.toplamSaat.toLocaleString('tr-TR')} saat
                  </td>
                  <td className="py-3 px-3 text-right text-emerald-800 tabular-nums">
                    Ort. %{akademiTotals.avgMemnuniyet}
                  </td>
                  <td className="py-3 px-3 text-amber-800 tabular-nums">
                    {akademiTotals.dezavantajliOturum} Özel Grup Oturumu
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>

      {/* Modal: Add Akademi Training Record with ALL 15 Fields */}
      {showAddAkademiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90dvh] flex flex-col border border-slate-200">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0">
              <div>
                <h4 className="text-base font-bold text-slate-900">
                  Yeni Akademi Eğitimi Kaydı Ekle
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  AKADEMİ EĞİTİMLERİ standart veri giriş formu (* işaretli alanlar zorunludur)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddAkademiModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddAkademi} className="p-6 overflow-y-auto space-y-5 text-xs">
              {/* Block 1: Eğitim Türü, Eğitim Tarihi*, Eğitim Metodu* */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                <div>
                  <label className="form-label font-bold text-slate-700 mb-1">Eğitim Türü</label>
                  <select
                    value={newAkademi.egitimTuru}
                    onChange={(e) =>
                      setNewAkademi((p) => ({ ...p, egitimTuru: e.target.value as AkademiEgitimTuru }))
                    }
                    className="form-select form-select-sm form-select-yesilay"
                  >
                    {AKADEMI_EGITIM_TURLERI.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label font-bold text-slate-700 mb-1">Eğitim Tarihi*</label>
                  <select
                    value={newAkademi.egitimTarihiTipi}
                    onChange={(e) =>
                      setNewAkademi((p) => ({
                        ...p,
                        egitimTarihiTipi: e.target.value as AkademiTarihTuru,
                      }))
                    }
                    className="form-select form-select-sm form-select-yesilay"
                  >
                    {AKADEMI_TARIH_TURLERI.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label font-bold text-slate-700 mb-1">Eğitim Metodu*</label>
                  <select
                    value={newAkademi.egitimMetodu}
                    onChange={(e) =>
                      setNewAkademi((p) => ({
                        ...p,
                        egitimMetodu: e.target.value as AkademiEgitimMetodu,
                      }))
                    }
                    className="form-select form-select-sm form-select-yesilay"
                  >
                    {AKADEMI_EGITIM_METOTLARI.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Dynamic Date Detail Input based on Eğitim Tarihi* */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                {newAkademi.egitimTarihiTipi === 'TEK GÜN' && (
                  <div className="max-w-xs">
                    <label className="form-label font-bold text-slate-700 mb-1">
                      Tarih Seçimi (TEK GÜN)*
                    </label>
                    <input
                      type="date"
                      required
                      value={newAkademi.singleDate}
                      onChange={(e) => setNewAkademi((p) => ({ ...p, singleDate: e.target.value }))}
                      className="form-control form-control-sm form-control-yesilay"
                    />
                  </div>
                )}

                {(newAkademi.egitimTarihiTipi === 'Haftalık Periyot' ||
                  newAkademi.egitimTarihiTipi === 'Aylık Periyot') && (
                  <div className="max-w-sm">
                    <label className="form-label font-bold text-slate-700 mb-1">
                      {newAkademi.egitimTarihiTipi} Bilgisi*
                    </label>
                    <input
                      type="text"
                      required
                      value={newAkademi.periodValue}
                      onChange={(e) => setNewAkademi((p) => ({ ...p, periodValue: e.target.value }))}
                      placeholder={
                        newAkademi.egitimTarihiTipi === 'Haftalık Periyot'
                          ? 'Örn: 2026 · 50. Hafta'
                          : 'Örn: Aralık 2026'
                      }
                      className="form-control form-control-sm form-control-yesilay"
                    />
                  </div>
                )}

                {newAkademi.egitimTarihiTipi === 'Baş-Bitiş Tarihi' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
                    <div>
                      <label className="form-label font-bold text-slate-700 mb-1">Başlangıç Tarihi*</label>
                      <input
                        type="date"
                        required
                        value={newAkademi.startDate}
                        onChange={(e) => setNewAkademi((p) => ({ ...p, startDate: e.target.value }))}
                        className="form-control form-control-sm form-control-yesilay"
                      />
                    </div>
                    <div>
                      <label className="form-label font-bold text-slate-700 mb-1">Bitiş Tarihi*</label>
                      <input
                        type="date"
                        required
                        value={newAkademi.endDate}
                        onChange={(e) => setNewAkademi((p) => ({ ...p, endDate: e.target.value }))}
                        className="form-control form-control-sm form-control-yesilay"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Block 2: Ülke, İl, İlçe, Kitle, Eğitim Verilen Kurum, İş Birliği Yapılan Kurum */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                <div>
                  <label className="form-label font-bold text-slate-700 mb-1">Eğitim Verilen Ülke*</label>
                  <select
                    value={newAkademi.ulke}
                    onChange={(e) => setNewAkademi((p) => ({ ...p, ulke: e.target.value }))}
                    className="form-select form-select-sm form-select-yesilay"
                  >
                    {AKADEMI_ULKELER.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label font-bold text-slate-700 mb-1">Eğitim Verilen İl*</label>
                  {newAkademi.ulke === 'Türkiye' ? (
                    <select
                      value={newAkademi.il}
                      onChange={(e) => setNewAkademi((p) => ({ ...p, il: e.target.value }))}
                      className="form-select form-select-sm form-select-yesilay"
                    >
                      {sortedProvinceNames.map((il) => (
                        <option key={il} value={il}>
                          {il}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      required
                      value={newAkademi.il}
                      onChange={(e) => setNewAkademi((p) => ({ ...p, il: e.target.value }))}
                      placeholder="Şehir / Bölge giriniz"
                      className="form-control form-control-sm form-control-yesilay"
                    />
                  )}
                </div>

                <div>
                  <label className="form-label font-bold text-slate-700 mb-1">Eğitim Verilen İlçe*</label>
                  <input
                    type="text"
                    required
                    value={newAkademi.ilce}
                    onChange={(e) => setNewAkademi((p) => ({ ...p, ilce: e.target.value }))}
                    placeholder="Örn: Fatih"
                    className="form-control form-control-sm form-control-yesilay"
                  />
                </div>

                <div>
                  <label className="form-label font-bold text-slate-700 mb-1">Eğitim Verilen Kitle*</label>
                  <select
                    value={newAkademi.kitle}
                    onChange={(e) =>
                      setNewAkademi((p) => ({ ...p, kitle: e.target.value as AkademiKitleTuru }))
                    }
                    className="form-select form-select-sm form-select-yesilay"
                  >
                    {AKADEMI_KITLE_TURLERI.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label font-bold text-slate-700 mb-1">
                    Eğitim Verilen Kurum* (Serbest)
                  </label>
                  <input
                    type="text"
                    required
                    value={newAkademi.egitimVerilenKurum}
                    onChange={(e) =>
                      setNewAkademi((p) => ({ ...p, egitimVerilenKurum: e.target.value }))
                    }
                    placeholder="Kurum veya hedef grup adı"
                    className="form-control form-control-sm form-control-yesilay"
                  />
                </div>

                <div>
                  <label className="form-label font-bold text-slate-700 mb-1">
                    İş Birliği Yapılan Kurum*
                  </label>
                  <select
                    value={newAkademi.isBirligiKurumu}
                    onChange={(e) =>
                      setNewAkademi((p) => ({
                        ...p,
                        isBirligiKurumu: e.target.value as AkademiIsbirligiKurumu,
                      }))
                    }
                    className="form-select form-select-sm form-select-yesilay"
                  >
                    {AKADEMI_ISBIRLIGI_KURUMLARI.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Block 3: Eğitim Adı*, Katılımcı Profili*, Katılımcı Sayısı*, Eğitim Süresi*, Memnuniyet Oranı, Dezavantajlı Grup* */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                <div className="lg:col-span-2">
                  <label className="form-label font-bold text-slate-700 mb-1">
                    Eğitim Adı* (Serbest)
                  </label>
                  <input
                    type="text"
                    required
                    value={newAkademi.egitimAdi}
                    onChange={(e) => setNewAkademi((p) => ({ ...p, egitimAdi: e.target.value }))}
                    placeholder="Eğitim programının tam adını yazınız..."
                    className="form-control form-control-sm form-control-yesilay"
                  />
                </div>

                <div>
                  <label className="form-label font-bold text-slate-700 mb-1">Katılımcı Profili*</label>
                  <select
                    value={newAkademi.katilimciProfili}
                    onChange={(e) =>
                      setNewAkademi((p) => ({
                        ...p,
                        katilimciProfili: e.target.value as AkademiKatilimciProfili,
                      }))
                    }
                    className="form-select form-select-sm form-select-yesilay"
                  >
                    {AKADEMI_KATILIMCI_PROFILLERI.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label font-bold text-slate-700 mb-1">
                    Katılımcı Sayısı* (Serbest)
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={newAkademi.katilimciSayisi}
                    onChange={(e) => setNewAkademi((p) => ({ ...p, katilimciSayisi: e.target.value }))}
                    className="form-control form-control-sm form-control-yesilay tabular-nums"
                  />
                </div>

                <div>
                  <label className="form-label font-bold text-slate-700 mb-1">
                    Eğitimin Süresi* (1 saat – 64 saat)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={64}
                    required
                    value={newAkademi.egitimSuresiSaat}
                    onChange={(e) =>
                      setNewAkademi((p) => ({ ...p, egitimSuresiSaat: e.target.value }))
                    }
                    className="form-control form-control-sm form-control-yesilay tabular-nums"
                  />
                </div>

                <div>
                  <label className="form-label font-bold text-slate-700 mb-1">
                    Memnuniyet Oranı (0% – 100%)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    required
                    value={newAkademi.memnuniyetOrani}
                    onChange={(e) =>
                      setNewAkademi((p) => ({ ...p, memnuniyetOrani: e.target.value }))
                    }
                    className="form-control form-control-sm form-control-yesilay tabular-nums"
                  />
                </div>

                <div className="sm:col-span-2 lg:col-span-3">
                  <label className="form-label font-bold text-slate-700 mb-1">
                    Eğitim Dezavantajlı Gruplara Verildi Mi?*
                  </label>
                  <select
                    value={newAkademi.dezavantajliGrup}
                    onChange={(e) =>
                      setNewAkademi((p) => ({
                        ...p,
                        dezavantajliGrup: e.target.value as AkademiDezavantajliGrup,
                      }))
                    }
                    className="form-select form-select-sm form-select-yesilay"
                  >
                    {AKADEMI_DEZAVANTAJLI_GRUPLAR.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddAkademiModal(false)}
                  className="btn btn-outline-yesilay btn-sm px-4 py-1.5 text-xs font-bold"
                >
                  Vazgeç
                </button>
                <button
                  type="submit"
                  className="btn btn-yesilay btn-sm px-4 py-1.5 text-xs font-bold"
                >
                  Akademi Eğitimi Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
