import React, { useState, useEffect, useMemo } from 'react';
import {
  Briefcase,
  User,
  Star,
  Users,
  Video,
  BookOpen,
  Search,
  Calendar,
  Award,
  CheckCircle2,
  Download,
  BarChart3,
  TrendingUp,
  Filter,
  RotateCcw,
  Layers,
  Clock,
  Cpu,
  MapPin,
  FilePlus2,
  ClipboardCheck,
} from 'lucide-react';
import { AkademiEgitimTeknolojileriPanel } from './AkademiEgitimTeknolojileriPanel';
import { AkademiVeriYonetimiPanel } from './AkademiVeriYonetimiPanel';
import { AkademiFaaliyetGoruntulemePanel } from './AkademiFaaliyetGoruntulemePanel';
import { AkademiIcerikYonetimiPanel } from './AkademiIcerikYonetimiPanel';

interface CourseItem {
  id: string;
  title: string;
  category: string;
  egitmen: string;
  sure: string;
  basvuruSayisi: number;
  tamamlananSayisi: number;
  puan: number;
  seviye: string;
  aciklama: string;
  etiketler: string[];
}

interface CompletedSessionRecord {
  id: string;
  courseId: string;
  courseTitle: string;
  categoryKey: string;
  categoryLabel: string;
  date: string; // YYYY-MM-DD
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  basvuru: number;
  tamamlanan: number;
  sertifika: number;
}

const TURKISH_MONTHS: { value: number; label: string }[] = [
  { value: 1, label: 'Ocak' },
  { value: 2, label: 'Şubat' },
  { value: 3, label: 'Mart' },
  { value: 4, label: 'Nisan' },
  { value: 5, label: 'Mayıs' },
  { value: 6, label: 'Haziran' },
  { value: 7, label: 'Temmuz' },
  { value: 8, label: 'Ağustos' },
  { value: 9, label: 'Eylül' },
  { value: 10, label: 'Ekim' },
  { value: 11, label: 'Kasım' },
  { value: 12, label: 'Aralık' },
];

const getMonthName = (monthNum: number) =>
  TURKISH_MONTHS.find((m) => m.value === monthNum)?.label || '';

const formatDateTR = (dateStr: string) => {
  const [y, m, d] = dateStr.split('-').map(Number);
  return `${String(d).padStart(2, '0')} ${getMonthName(m)} ${y}`;
};

const COURSES_DATA: Record<string, CourseItem[]> = {
  kurumsal_egitimler: [
    {
      id: 'KRM-01',
      title: 'İş Yerinde Bağımlılıkla Mücadele & Yeşilay Dostu Kurum Programı',
      category: 'Kurumsal Eğitimler',
      egitmen: 'Doç. Dr. Mehmet DİNÇ & İK Danışma Kurulu',
      sure: '16 Saat (Modüler)',
      basvuruSayisi: 16840,
      tamamlananSayisi: 14200,
      puan: 4.9,
      seviye: 'Kurumsal / Tüm Kadro',
      aciklama: 'Çalışan sağlığını korumaya yönelik dumansız çalışma ortamı standartları, stres yönetimi ve erken farkındalık seminerleri.',
      etiketler: ['İş Sağlığı', 'Dumansız Ofis', 'Çalışan Refahı'],
    },
    {
      id: 'KRM-02',
      title: 'Yöneticiler İçin Çalışan Destek ve Kriz Müdahale Rehberliği',
      category: 'Kurumsal Eğitimler',
      egitmen: 'Doç. Dr. Mehmet DİNÇ',
      sure: '8 Saat',
      basvuruSayisi: 4520,
      tamamlananSayisi: 3800,
      puan: 4.8,
      seviye: 'Yönetici & İK Uzmanları',
      aciklama: 'İş yerinde performans kaybı ve bağımlılık riski gösteren personele yönelik yapıcı iletişim ve YEDAM yönlendirme protokolü.',
      etiketler: ['Liderlik', 'İK Yönetimi', 'Kriz İletişimi'],
    },
    {
      id: 'KRM-03',
      title: 'Vardiyalı Çalışma, Yorgunluk ve Bağımlılık Riski Önleme',
      category: 'Kurumsal Eğitimler',
      egitmen: 'Uzm. Dr. Selim Aktaş',
      sure: '6 Saat',
      basvuruSayisi: 7890,
      tamamlananSayisi: 6500,
      puan: 4.7,
      seviye: 'Sanayi & Üretim Kadrosu',
      aciklama: 'Fabrika ve vardiyalı sanayi tesislerinde enerji içeceği, tütün ve madde kullanım risklerinin önlenmesi eğitimi.',
      etiketler: ['İSG', 'Vardiya', 'Sanayi'],
    },
  ],
  bireysel_egitimler: [
    {
      id: 'BIR-01',
      title: 'Sigarasız Yaşama İlk Adım: 21 Günlük Özgürlük Rehberi',
      category: 'Bireysel Eğitimler',
      egitmen: 'Uzm. Klinik Psikolog Melike Şimşek',
      sure: '21 Günlük Mikro-Kurs',
      basvuruSayisi: 39450,
      tamamlananSayisi: 32400,
      puan: 4.9,
      seviye: 'Herkes İçin',
      aciklama: 'Bilişsel davranışçı tekniklerle nikotin yoksunluğuyla başa çıkma, tetikleyicileri tanıma ve sağlıklı alışkanlıklar kazanma.',
      etiketler: ['Sigarayı Bırak', 'Öz Kontrol', 'Sağlıklı Yaşam'],
    },
    {
      id: 'BIR-02',
      title: 'Dijital Çağda Ekran Detoksu ve Odaklanma Atölyesi',
      category: 'Bireysel Eğitimler',
      egitmen: 'Doç. Dr. Selin Doğan',
      sure: '4 Hafta (Self-Paced)',
      basvuruSayisi: 23180,
      tamamlananSayisi: 18900,
      puan: 4.8,
      seviye: 'Gençler & Yetişkinler',
      aciklama: 'Akıllı telefon ve sosyal medya bağımlılığını yönetme, dopamin detoksu ve derin odaklanma teknikleri.',
      etiketler: ['Ekran Süresi', 'Dopamin Detoksu', 'Üretkenlik'],
    },
    {
      id: 'BIR-03',
      title: 'Duygusal Yeme ve Bağımlılık Döngüsünü Kırma',
      category: 'Bireysel Eğitimler',
      egitmen: 'Uzm. Dyt. Zeynep Kaya & Klinik Ekip',
      sure: '12 Saat',
      basvuruSayisi: 17620,
      tamamlananSayisi: 14500,
      puan: 4.7,
      seviye: 'Herkes İçin',
      aciklama: 'Stres kaynaklı aşırı şeker ve gıda tüketimi döngüsünü anlayıp sağlıklı baş etme yöntemleri geliştirme.',
      etiketler: ['Duygusal Yeme', 'Bilinçli Farkındalık'],
    },
  ],
  uzmanlik_egitimleri: [
    {
      id: 'UZM-01',
      title: 'Klinik Bağımlılık Danışmanlığı Akreditasyon Programı (Süpervizyonlu)',
      category: 'Uzmanlık Eğitimleri',
      egitmen: 'Prof. Dr. Mücahit Öztürk & Süpervizör Heyeti',
      sure: '64 Saat + 20 Saat Vaka',
      basvuruSayisi: 1140,
      tamamlananSayisi: 850,
      puan: 5.0,
      seviye: 'Psikolog & PDR Mezunları',
      aciklama: 'Vaka analizi, motivasyonel görüşme, BDT uygulamaları ve nüks önleme stratejileriyle resmi uygulayıcı sertifikası.',
      etiketler: ['Klinik Akreditasyon', 'YEDAM Standartı', 'Süpervizyon'],
    },
    {
      id: 'UZM-02',
      title: 'Türkiye Bağımlılıkla Mücadele (TBM) Baş Formatör Eğitimi',
      category: 'Uzmanlık Eğitimleri',
      egitmen: 'Doç. Dr. Mehmet DİNÇ & MEB Eğitmenleri',
      sure: '40 Saat',
      basvuruSayisi: 1580,
      tamamlananSayisi: 1200,
      puan: 4.9,
      seviye: 'Rehber Öğretmenler',
      aciklama: 'Okullarda anaokulundan liseye bağımlılık önleme modüllerini uygulayacak ve öğretmen eğitecek formatör yetiştirme.',
      etiketler: ['TBM Formatör', 'MEB Akredite', 'Önleme'],
    },
    {
      id: 'UZM-03',
      title: 'Davranışsal Bağımlılıklar (Kumar ve Dijital Oyun) Müdahale Protokolü',
      category: 'Uzmanlık Eğitimleri',
      egitmen: 'Dr. Selim Aktaş',
      sure: '24 Saat',
      basvuruSayisi: 845,
      tamamlananSayisi: 620,
      puan: 4.8,
      seviye: 'Sağlık Profesyonelleri',
      aciklama: 'Online kumar, kripto ticareti ve dijital oyun bağımlılığı yaşayan danışanlara özgü değerlendirme ve terapi yaklaşımları.',
      etiketler: ['Kumar Bağımlılığı', 'Oyun Bozukluğu'],
    },
  ],
  aile_akademisi: [
    {
      id: 'AIL-01',
      title: 'Ergenlik Döneminde Ebeveyn Olmak ve Bağımsızlık Rehberi',
      category: 'Aile Akademisi',
      egitmen: 'Yeşilay Aile ve Gençlik Kurulu',
      sure: '8 Modül (Haftalık)',
      basvuruSayisi: 29400,
      tamamlananSayisi: 24500,
      puan: 4.9,
      seviye: 'Anne & Babalar',
      aciklama: 'Ergenlik dönemi çatışmalarını yönetme, güvenli sınırlar koyma ve riskli arkadaş çevrelerine karşı koruyucu iletişim.',
      etiketler: ['Ebeveynlik', 'Ergen Psikolojisi', 'Pozitif İletişim'],
    },
    {
      id: 'AIL-02',
      title: 'Çocuklarda Güvenli İnternet ve Ekran Bağımlılığı Önleme',
      category: 'Aile Akademisi',
      egitmen: 'Uzm. Psk. Melike Şimşek',
      sure: '6 Modül',
      basvuruSayisi: 36850,
      tamamlananSayisi: 31000,
      puan: 4.9,
      seviye: 'Tüm Ebeveynler',
      aciklama: 'Okul öncesi ve ilkokul çağında ekran maruziyeti, oyun seçimleri ve evde teknoloji kuralları belirleme rehberi.',
      etiketler: ['Ekran Sınırı', 'Güvenli İnternet', 'Çocuk Gelişimi'],
    },
    {
      id: 'AIL-03',
      title: 'Şüphe, Farkındalık ve Doğru Müdahale: Aile İçi Kriz Rehberi',
      category: 'Aile Akademisi',
      egitmen: 'YEDAM Aile Danışmanları',
      sure: '4 Modül',
      basvuruSayisi: 18920,
      tamamlananSayisi: 15400,
      puan: 4.8,
      seviye: 'Aileler',
      aciklama: 'Çocuğunda veya yakınında madde/tütün kullanım şüphesi duyan aileler için suçlayıcı olmadan doğru destek olma adımları.',
      etiketler: ['Erken Teşhis', 'YEDAM Destek', 'Kriz Yönetimi'],
    },
  ],
  webinarlar: [
    {
      id: 'WBN-01',
      title: 'Gençlerde Yeni Nesil Nikotin ve Elektronik Sigara Tehdidi',
      category: 'Webinarlar',
      egitmen: 'Doç. Dr. Mehmet DİNÇ & DSÖ Uzmanları',
      sure: 'Canlı Webinar (90 Dk)',
      basvuruSayisi: 5480,
      tamamlananSayisi: 4200,
      puan: 4.9,
      seviye: 'Açık Katılım',
      aciklama: 'Aromalı elektronik sigaraların akciğer ve beyin gelişimine etkileri ve küresel tütün pazarlamasına karşı gerçekler.',
      etiketler: ['Elektronik Sigara', 'Akciğer Sağlığı', 'Gençlik'],
    },
    {
      id: 'WBN-02',
      title: 'Yapay Zeka, Sosyal Medya Algoritmaları ve Bağımlılık Nörolojisi',
      category: 'Webinarlar',
      egitmen: 'Dr. Serhat Kaya & Doç. Dr. Selin Doğan',
      sure: 'Kayıt İzle (75 Dk)',
      basvuruSayisi: 10940,
      tamamlananSayisi: 8900,
      puan: 4.8,
      seviye: 'Açık Katılım',
      aciklama: 'Kısa video akışlarının beyin ödül merkezini nasıl hedeflediği ve dijital detoks yapmanın bilimsel yolları.',
      etiketler: ['Yapay Zeka', 'Beyin Kimyası', 'Sosyal Medya'],
    },
    {
      id: 'WBN-03',
      title: 'Soru - Cevap: YEDAM Uzmanları ile Bağımsız Yaşama Doğru',
      category: 'Webinarlar',
      egitmen: '115 YEDAM Klinik Danışman Kadrosu',
      sure: 'Aylık Canlı Yayın (60 Dk)',
      basvuruSayisi: 14820,
      tamamlananSayisi: 12500,
      puan: 5.0,
      seviye: 'Danışanlar & Aileler',
      aciklama: 'Canlı yayında anonim olarak iletilen soruların klinik uzmanlar tarafından cevaplandığı interaktif destek oturumu.',
      etiketler: ['Soru Cevap', 'YEDAM Canlı', 'Ücretsiz'],
    },
  ],
};

// Gün ve ay bazlı tamamlanan eğitim kayıtları (2026)
const COMPLETED_SESSIONS: CompletedSessionRecord[] = [
  // Kurumsal Eğitimler
  { id: 'LOG-01', courseId: 'KRM-01', courseTitle: 'İş Yerinde Bağımlılıkla Mücadele & Yeşilay Dostu Kurum Programı', categoryKey: 'kurumsal_egitimler', categoryLabel: 'Kurumsal Eğitimler', date: '2026-11-24', year: 2026, month: 11, day: 24, basvuru: 640, tamamlanan: 585, sertifika: 572 },
  { id: 'LOG-02', courseId: 'KRM-02', courseTitle: 'Yöneticiler İçin Çalışan Destek ve Kriz Müdahale Rehberliği', categoryKey: 'kurumsal_egitimler', categoryLabel: 'Kurumsal Eğitimler', date: '2026-11-18', year: 2026, month: 11, day: 18, basvuru: 245, tamamlanan: 218, sertifika: 215 },
  { id: 'LOG-03', courseId: 'KRM-03', courseTitle: 'Vardiyalı Çalışma, Yorgunluk ve Bağımlılık Riski Önleme', categoryKey: 'kurumsal_egitimler', categoryLabel: 'Kurumsal Eğitimler', date: '2026-11-09', year: 2026, month: 11, day: 9, basvuru: 410, tamamlanan: 362, sertifika: 355 },
  { id: 'LOG-04', courseId: 'KRM-01', courseTitle: 'İş Yerinde Bağımlılıkla Mücadele & Yeşilay Dostu Kurum Programı', categoryKey: 'kurumsal_egitimler', categoryLabel: 'Kurumsal Eğitimler', date: '2026-10-27', year: 2026, month: 10, day: 27, basvuru: 720, tamamlanan: 650, sertifika: 640 },
  { id: 'LOG-05', courseId: 'KRM-03', courseTitle: 'Vardiyalı Çalışma, Yorgunluk ve Bağımlılık Riski Önleme', categoryKey: 'kurumsal_egitimler', categoryLabel: 'Kurumsal Eğitimler', date: '2026-10-14', year: 2026, month: 10, day: 14, basvuru: 380, tamamlanan: 315, sertifika: 310 },
  { id: 'LOG-06', courseId: 'KRM-02', courseTitle: 'Yöneticiler İçin Çalışan Destek ve Kriz Müdahale Rehberliği', categoryKey: 'kurumsal_egitimler', categoryLabel: 'Kurumsal Eğitimler', date: '2026-09-22', year: 2026, month: 9, day: 22, basvuru: 310, tamamlanan: 278, sertifika: 275 },
  { id: 'LOG-07', courseId: 'KRM-01', courseTitle: 'İş Yerinde Bağımlılıkla Mücadele & Yeşilay Dostu Kurum Programı', categoryKey: 'kurumsal_egitimler', categoryLabel: 'Kurumsal Eğitimler', date: '2026-08-19', year: 2026, month: 8, day: 19, basvuru: 590, tamamlanan: 512, sertifika: 505 },

  // Bireysel Eğitimler
  { id: 'LOG-08', courseId: 'BIR-01', courseTitle: 'Sigarasız Yaşama İlk Adım: 21 Günlük Özgürlük Rehberi', categoryKey: 'bireysel_egitimler', categoryLabel: 'Bireysel Eğitimler', date: '2026-11-28', year: 2026, month: 11, day: 28, basvuru: 1420, tamamlanan: 1190, sertifika: 1165 },
  { id: 'LOG-09', courseId: 'BIR-02', courseTitle: 'Dijital Çağda Ekran Detoksu ve Odaklanma Atölyesi', categoryKey: 'bireysel_egitimler', categoryLabel: 'Bireysel Eğitimler', date: '2026-11-21', year: 2026, month: 11, day: 21, basvuru: 960, tamamlanan: 812, sertifika: 795 },
  { id: 'LOG-10', courseId: 'BIR-03', courseTitle: 'Duygusal Yeme ve Bağımlılık Döngüsünü Kırma', categoryKey: 'bireysel_egitimler', categoryLabel: 'Bireysel Eğitimler', date: '2026-11-12', year: 2026, month: 11, day: 12, basvuru: 740, tamamlanan: 615, sertifika: 604 },
  { id: 'LOG-11', courseId: 'BIR-01', courseTitle: 'Sigarasız Yaşama İlk Adım: 21 Günlük Özgürlük Rehberi', categoryKey: 'bireysel_egitimler', categoryLabel: 'Bireysel Eğitimler', date: '2026-10-29', year: 2026, month: 10, day: 29, basvuru: 1580, tamamlanan: 1320, sertifika: 1300 },
  { id: 'LOG-12', courseId: 'BIR-02', courseTitle: 'Dijital Çağda Ekran Detoksu ve Odaklanma Atölyesi', categoryKey: 'bireysel_egitimler', categoryLabel: 'Bireysel Eğitimler', date: '2026-10-16', year: 2026, month: 10, day: 16, basvuru: 890, tamamlanan: 740, sertifika: 728 },
  { id: 'LOG-13', courseId: 'BIR-03', courseTitle: 'Duygusal Yeme ve Bağımlılık Döngüsünü Kırma', categoryKey: 'bireysel_egitimler', categoryLabel: 'Bireysel Eğitimler', date: '2026-09-25', year: 2026, month: 9, day: 25, basvuru: 685, tamamlanan: 572, sertifika: 560 },
  { id: 'LOG-14', courseId: 'BIR-01', courseTitle: 'Sigarasız Yaşama İlk Adım: 21 Günlük Özgürlük Rehberi', categoryKey: 'bireysel_egitimler', categoryLabel: 'Bireysel Eğitimler', date: '2026-08-14', year: 2026, month: 8, day: 14, basvuru: 1290, tamamlanan: 1054, sertifika: 1030 },

  // Uzmanlık Eğitimleri
  { id: 'LOG-15', courseId: 'UZM-01', courseTitle: 'Klinik Bağımlılık Danışmanlığı Akreditasyon Programı (Süpervizyonlu)', categoryKey: 'uzmanlik_egitimleri', categoryLabel: 'Uzmanlık Eğitimleri', date: '2026-11-22', year: 2026, month: 11, day: 22, basvuru: 145, tamamlanan: 118, sertifika: 118 },
  { id: 'LOG-16', courseId: 'UZM-02', courseTitle: 'Türkiye Bağımlılıkla Mücadele (TBM) Baş Formatör Eğitimi', categoryKey: 'uzmanlik_egitimleri', categoryLabel: 'Uzmanlık Eğitimleri', date: '2026-11-11', year: 2026, month: 11, day: 11, basvuru: 210, tamamlanan: 174, sertifika: 174 },
  { id: 'LOG-17', courseId: 'UZM-03', courseTitle: 'Davranışsal Bağımlılıklar (Kumar ve Dijital Oyun) Müdahale Protokolü', categoryKey: 'uzmanlik_egitimleri', categoryLabel: 'Uzmanlık Eğitimleri', date: '2026-10-20', year: 2026, month: 10, day: 20, basvuru: 132, tamamlanan: 104, sertifika: 104 },
  { id: 'LOG-18', courseId: 'UZM-01', courseTitle: 'Klinik Bağımlılık Danışmanlığı Akreditasyon Programı (Süpervizyonlu)', categoryKey: 'uzmanlik_egitimleri', categoryLabel: 'Uzmanlık Eğitimleri', date: '2026-09-18', year: 2026, month: 9, day: 18, basvuru: 160, tamamlanan: 129, sertifika: 129 },
  { id: 'LOG-19', courseId: 'UZM-02', courseTitle: 'Türkiye Bağımlılıkla Mücadele (TBM) Baş Formatör Eğitimi', categoryKey: 'uzmanlik_egitimleri', categoryLabel: 'Uzmanlık Eğitimleri', date: '2026-08-26', year: 2026, month: 8, day: 26, basvuru: 195, tamamlanan: 158, sertifika: 158 },

  // Aile Akademisi
  { id: 'LOG-20', courseId: 'AIL-01', courseTitle: 'Ergenlik Döneminde Ebeveyn Olmak ve Bağımsızlık Rehberi', categoryKey: 'aile_akademisi', categoryLabel: 'Aile Akademisi', date: '2026-11-26', year: 2026, month: 11, day: 26, basvuru: 1180, tamamlanan: 1015, sertifika: 990 },
  { id: 'LOG-21', courseId: 'AIL-02', courseTitle: 'Çocuklarda Güvenli İnternet ve Ekran Bağımlılığı Önleme', categoryKey: 'aile_akademisi', categoryLabel: 'Aile Akademisi', date: '2026-11-15', year: 2026, month: 11, day: 15, basvuru: 1540, tamamlanan: 1310, sertifika: 1285 },
  { id: 'LOG-22', courseId: 'AIL-03', courseTitle: 'Şüphe, Farkındalık ve Doğru Müdahale: Aile İçi Kriz Rehberi', categoryKey: 'aile_akademisi', categoryLabel: 'Aile Akademisi', date: '2026-10-23', year: 2026, month: 10, day: 23, basvuru: 820, tamamlanan: 694, sertifika: 680 },
  { id: 'LOG-23', courseId: 'AIL-02', courseTitle: 'Çocuklarda Güvenli İnternet ve Ekran Bağımlılığı Önleme', categoryKey: 'aile_akademisi', categoryLabel: 'Aile Akademisi', date: '2026-09-19', year: 2026, month: 9, day: 19, basvuru: 1410, tamamlanan: 1192, sertifika: 1170 },
  { id: 'LOG-24', courseId: 'AIL-01', courseTitle: 'Ergenlik Döneminde Ebeveyn Olmak ve Bağımsızlık Rehberi', categoryKey: 'aile_akademisi', categoryLabel: 'Aile Akademisi', date: '2026-08-11', year: 2026, month: 8, day: 11, basvuru: 1090, tamamlanan: 924, sertifika: 910 },

  // Webinarlar
  { id: 'LOG-25', courseId: 'WBN-01', courseTitle: 'Gençlerde Yeni Nesil Nikotin ve Elektronik Sigara Tehdidi', categoryKey: 'webinarlar', categoryLabel: 'Webinarlar', date: '2026-11-25', year: 2026, month: 11, day: 25, basvuru: 920, tamamlanan: 765, sertifika: 740 },
  { id: 'LOG-26', courseId: 'WBN-02', courseTitle: 'Yapay Zeka, Sosyal Medya Algoritmaları ve Bağımlılık Nörolojisi', categoryKey: 'webinarlar', categoryLabel: 'Webinarlar', date: '2026-11-10', year: 2026, month: 11, day: 10, basvuru: 1340, tamamlanan: 1120, sertifika: 1085 },
  { id: 'LOG-27', courseId: 'WBN-03', courseTitle: 'Soru - Cevap: YEDAM Uzmanları ile Bağımsız Yaşama Doğru', categoryKey: 'webinarlar', categoryLabel: 'Webinarlar', date: '2026-10-28', year: 2026, month: 10, day: 28, basvuru: 1620, tamamlanan: 1410, sertifika: 1380 },
  { id: 'LOG-28', courseId: 'WBN-02', courseTitle: 'Yapay Zeka, Sosyal Medya Algoritmaları ve Bağımlılık Nörolojisi', categoryKey: 'webinarlar', categoryLabel: 'Webinarlar', date: '2026-09-17', year: 2026, month: 9, day: 17, basvuru: 1210, tamamlanan: 995, sertifika: 970 },
  { id: 'LOG-29', courseId: 'WBN-01', courseTitle: 'Gençlerde Yeni Nesil Nikotin ve Elektronik Sigara Tehdidi', categoryKey: 'webinarlar', categoryLabel: 'Webinarlar', date: '2026-08-21', year: 2026, month: 8, day: 21, basvuru: 840, tamamlanan: 688, sertifika: 670 },
];

export const YesilayAkademiView: React.FC<{ subitemId: string; onSelectSubitem: (id: string) => void }> = ({
  subitemId,
  onSelectSubitem,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showLibraryModal, setShowLibraryModal] = useState(false);

  // Completed trainings report filters
  const [reportScope, setReportScope] = useState<'category' | 'all'>('category');
  const [groupingMode, setGroupingMode] = useState<'gunluk' | 'aylik'>('gunluk');
  const [selectedMonth, setSelectedMonth] = useState<string>('all'); // 'all' or '1'-'12'
  const [selectedDay, setSelectedDay] = useState<string>('all'); // 'all' or '1'-'31'
  const [selectedCourseFilter, setSelectedCourseFilter] = useState<string>('all');

  const [akademiTypePreset, setAkademiTypePreset] = useState<string>('all');

  const navTabs = [
    { id: 'faaliyet_goruntuleme', label: 'Faaliyet Görüntüleme', icon: MapPin },
    { id: 'egitim_teknolojileri', label: 'Eğitim Teknolojileri', icon: Cpu },
    { id: 'icerik_gelistirme', label: 'İçerik Geliştirme', icon: FilePlus2 },
    { id: 'icerik_degerlendirme', label: 'İçerik Değerlendirme', icon: ClipboardCheck },
    { id: 'akademi_egitimleri', label: 'Akademi Eğitimleri', icon: Layers },
    { id: 'kurumsal_egitimler', label: 'Kurumsal Eğitimler', icon: Briefcase },
    { id: 'bireysel_egitimler', label: 'Bireysel Eğitimler', icon: User },
    { id: 'uzmanlik_egitimleri', label: 'Uzmanlık Eğitimleri', icon: Star },
    { id: 'aile_akademisi', label: 'Aile Akademisi', icon: Users },
    { id: 'webinarlar', label: 'Webinarlar', icon: Video },
  ];

  const isFaaliyetGoruntuleme = subitemId === 'faaliyet_goruntuleme';
  const isEgitimTeknolojileri =
    subitemId === 'egitim_teknolojileri' || subitemId.startsWith('et_');
  const isIcerikGelistirme = subitemId === 'icerik_gelistirme';
  const isIcerikDegerlendirme = subitemId === 'icerik_degerlendirme';
  const isAkademiEgitimleri = subitemId === 'akademi_egitimleri';
  const currentTab = isFaaliyetGoruntuleme
    ? 'faaliyet_goruntuleme'
    : isEgitimTeknolojileri
    ? 'egitim_teknolojileri'
    : isIcerikGelistirme
    ? 'icerik_gelistirme'
    : isIcerikDegerlendirme
    ? 'icerik_degerlendirme'
    : isAkademiEgitimleri
    ? 'akademi_egitimleri'
    : subitemId in COURSES_DATA
    ? subitemId
    : 'kurumsal_egitimler';
  const courses = COURSES_DATA[currentTab] || COURSES_DATA.kurumsal_egitimler;

  // Reset course filter when switching Akademi tab
  useEffect(() => {
    setSelectedCourseFilter('all');
  }, [currentTab]);

  // Reset day filter when month changes
  useEffect(() => {
    setSelectedDay('all');
  }, [selectedMonth]);

  const filteredCourses = courses.filter((c) => {
    return (
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.egitmen.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.etiketler.some((e) => e.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  });

  // Category-level KPI aggregates
  const categoryStats = useMemo(() => {
    const totalBasvuru = courses.reduce((acc, c) => acc + c.basvuruSayisi, 0);
    const totalTamamlanan = courses.reduce((acc, c) => acc + c.tamamlananSayisi, 0);
    const totalDevamEden = totalBasvuru - totalTamamlanan;
    const completionRate = totalBasvuru > 0 ? ((totalTamamlanan / totalBasvuru) * 100).toFixed(1) : '0.0';
    const maxBasvuru = Math.max(...courses.map((c) => c.basvuruSayisi), 1);
    return { totalBasvuru, totalTamamlanan, totalDevamEden, completionRate, maxBasvuru };
  }, [courses]);

  // Base sessions depending on scope ('category' vs 'all')
  const scopedSessions = useMemo(() => {
    return reportScope === 'category'
      ? COMPLETED_SESSIONS.filter((s) => s.categoryKey === currentTab)
      : COMPLETED_SESSIONS;
  }, [reportScope, currentTab]);

  // Available months in current scope
  const availableMonths = useMemo(() => {
    const monthSet = Array.from(new Set(scopedSessions.map((s) => s.month))).sort((a, b) => b - a);
    return monthSet;
  }, [scopedSessions]);

  // Available days in current scope + selected month
  const availableDays = useMemo(() => {
    const base =
      selectedMonth === 'all'
        ? scopedSessions
        : scopedSessions.filter((s) => s.month === Number(selectedMonth));
    return Array.from(new Set(base.map((s) => s.day))).sort((a, b) => a - b);
  }, [scopedSessions, selectedMonth]);

  // Available courses for filter dropdown
  const availableCoursesForReport = useMemo(() => {
    if (reportScope === 'category') return courses;
    return Object.values(COURSES_DATA).flat();
  }, [reportScope, courses]);

  // Filtered completed sessions
  const filteredSessions = useMemo(() => {
    return scopedSessions
      .filter((s) => {
        if (selectedMonth !== 'all' && s.month !== Number(selectedMonth)) return false;
        if (selectedDay !== 'all' && s.day !== Number(selectedDay)) return false;
        if (selectedCourseFilter !== 'all' && s.courseId !== selectedCourseFilter) return false;
        if (searchTerm.trim()) {
          const q = searchTerm.toLowerCase();
          if (
            !s.courseTitle.toLowerCase().includes(q) &&
            !s.courseId.toLowerCase().includes(q) &&
            !s.categoryLabel.toLowerCase().includes(q)
          ) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [scopedSessions, selectedMonth, selectedDay, selectedCourseFilter, searchTerm]);

  // Monthly aggregated rows when groupingMode === 'aylik'
  const monthlySummary = useMemo(() => {
    const map = new Map<
      string,
      { key: string; year: number; month: number; oturumSayisi: number; basvuru: number; tamamlanan: number; sertifika: number; egitimSayisi: Set<string> }
    >();

    for (const s of filteredSessions) {
      const key = `${s.year}-${String(s.month).padStart(2, '0')}`;
      const existing = map.get(key);
      if (existing) {
        existing.oturumSayisi += 1;
        existing.basvuru += s.basvuru;
        existing.tamamlanan += s.tamamlanan;
        existing.sertifika += s.sertifika;
        existing.egitimSayisi.add(s.courseId);
      } else {
        map.set(key, {
          key,
          year: s.year,
          month: s.month,
          oturumSayisi: 1,
          basvuru: s.basvuru,
          tamamlanan: s.tamamlanan,
          sertifika: s.sertifika,
          egitimSayisi: new Set([s.courseId]),
        });
      }
    }

    return Array.from(map.values()).sort((a, b) => b.key.localeCompare(a.key));
  }, [filteredSessions]);

  // Live totals for the filtered completed trainings report
  const filteredReportTotals = useMemo(() => {
    const basvuru = filteredSessions.reduce((acc, s) => acc + s.basvuru, 0);
    const tamamlanan = filteredSessions.reduce((acc, s) => acc + s.tamamlanan, 0);
    const sertifika = filteredSessions.reduce((acc, s) => acc + s.sertifika, 0);
    const oran = basvuru > 0 ? ((tamamlanan / basvuru) * 100).toFixed(1) : '0.0';
    return { basvuru, tamamlanan, sertifika, oran };
  }, [filteredSessions]);

  const hasActiveReportFilter =
    selectedMonth !== 'all' || selectedDay !== 'all' || selectedCourseFilter !== 'all' || reportScope !== 'category';

  const resetReportFilters = () => {
    setReportScope('category');
    setSelectedMonth('all');
    setSelectedDay('all');
    setSelectedCourseFilter('all');
  };

  return (
    <div className="flex-1 flex flex-col h-[calc(100vh-4.5rem)] overflow-hidden bg-[#f4f8f5]">
      {/* 1. Yeşilay Akademi Header Bar (Başvuru / Talep butonu kaldırıldı, istatistik özeti eklendi) */}
      <div className="bg-white border-b border-slate-200/80 px-6 py-3 flex items-center justify-between shrink-0 shadow-2xs">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-emerald-800 flex items-center justify-center p-1.5 shadow-xs">
              <svg viewBox="0 0 100 100" className="w-full h-full text-white fill-current">
                <path
                  d="M50 10 C 27.9 10 10 27.9 10 50 C 10 72.1 27.9 90 50 90 C 65 90 78 81.8 84.8 69.8 C 79.5 73.1 73.1 75 66.3 75 C 47.5 75 32.3 59.8 32.3 41 C 32.3 27.6 40.1 15.9 51.5 10.3 C 51 10.2 50.5 10 50 10 Z"
                  fill="#22c55e"
                />
              </svg>
            </div>

            <div>
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-extrabold text-[#00473e] text-lg tracking-tight">YEŞİLAY</span>
                <span className="text-slate-300 font-light text-base">|</span>
                <span className="font-extrabold text-[#00473e] text-base tracking-wider">AKADEMİ</span>
              </div>
              <span className="text-[10px] text-emerald-600 font-serif italic block mt-0.5">
                Eğitim İstatistikleri & Raporlama Paneli
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-5 text-xs font-bold text-[#3d2b4f] pl-4 border-l border-slate-200">
            <button
              onClick={() => onSelectSubitem('kurumsal_egitimler')}
              className="hover:text-emerald-700 transition-colors cursor-pointer"
            >
              Kurumsal
            </button>
            <span className="text-slate-300">|</span>
            <button
              onClick={() => setShowLibraryModal(true)}
              className="hover:text-emerald-700 transition-colors cursor-pointer"
            >
              Kütüphane
            </button>
          </div>
        </div>

        {/* Right Summary Metric */}
        <div className="flex items-center gap-2.5">
          <div className="px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-2 tabular-nums">
            <BarChart3 className="w-4 h-4 text-emerald-700" />
            <span>
              142.481 Kayıtlı Kullanıcı ·{' '}
              {Object.values(COURSES_DATA).flat().reduce((a, b) => a + b.basvuruSayisi, 0).toLocaleString('tr-TR')} Başvuru
            </span>
          </div>
        </div>
      </div>

      {/* 2. Subcategory Navigation Bar */}
      <div className="bg-[#eaf5ef] border-b border-emerald-900/10 px-6 py-2 flex items-center justify-start gap-1 overflow-x-auto shrink-0 select-none">
        {navTabs.map((tab) => {
          const isActive = currentTab === tab.id;
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              onClick={() => onSelectSubitem(tab.id)}
              className={`flex items-center gap-2.5 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-white text-[#00473e] shadow-xs ring-1 ring-emerald-300/80 font-extrabold'
                  : 'text-[#1e3a34] hover:bg-white/60 hover:text-[#00473e]'
              }`}
            >
              <div
                className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${
                  isActive ? 'bg-[#00473e] text-white' : 'bg-emerald-800/15 text-[#00473e]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </div>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 3. Main Content Area */}
      <div className="flex-1 p-6 overflow-y-auto space-y-6">
        {isFaaliyetGoruntuleme ? (
          <AkademiFaaliyetGoruntulemePanel />
        ) : isEgitimTeknolojileri ? (
          <AkademiEgitimTeknolojileriPanel
            activeSubTopicId={subitemId}
            onSelectSubTopic={onSelectSubitem}
          />
        ) : isIcerikGelistirme || isIcerikDegerlendirme ? (
          <AkademiIcerikYonetimiPanel
            initialSectionMode={
              isIcerikGelistirme ? 'icerik_gelistirme' : 'icerik_degerlendirme'
            }
          />
        ) : isAkademiEgitimleri ? (
          <AkademiVeriYonetimiPanel
            key={akademiTypePreset}
            mode="akademi_egitimleri"
            initialTrainingTypeFilter={akademiTypePreset}
          />
        ) : (
        <>
        {currentTab === 'webinarlar' && (
          <AkademiVeriYonetimiPanel mode="webinarlar" />
        )}
        {/* Subcategory Header & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 uppercase tracking-wide">
                Yeşilay Akademi Analitik
              </span>
              <span className="text-xs text-slate-400 font-semibold">MEB & Sağlık Bakanlığı Akrediteli</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight mt-1">
              {navTabs.find((t) => t.id === currentTab)?.label} — Başvuru & Tamamlanma İstatistikleri
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Eğitim bazlı toplam başvuru sayıları, tamamlanma oranları ve ay/gün bazlı dönem raporları
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {currentTab !== 'webinarlar' && (
              <button
                type="button"
                onClick={() => {
                  const presetMap: Record<string, string> = {
                    aile_akademisi: 'Aile Akademisi',
                    bireysel_egitimler: 'Bireysel Eğitimler',
                    kurumsal_egitimler: 'Bağımsız Yaşam Eğitimleri',
                    uzmanlik_egitimleri: 'Sertifika Programları',
                  };
                  setAkademiTypePreset(presetMap[currentTab] || 'all');
                  onSelectSubitem('akademi_egitimleri');
                }}
                className="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#00473e] border border-emerald-200 text-xs font-bold whitespace-nowrap cursor-pointer"
              >
                Akademi Eğitimleri Detay Kayıtları →
              </button>
            )}
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Eğitim, eğitmen veya konu ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-2xs"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>
          </div>
        </div>

        {/* Category KPI Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-semibold">Kategori Toplam Başvuru</span>
              <Users className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-extrabold text-[#00473e] mt-2">
              {categoryStats.totalBasvuru.toLocaleString('tr-TR')}
            </p>
            <span className="text-[10px] text-emerald-700 font-bold mt-1 block">
              {courses.length} aktif eğitim modülünde kayıtlı başvuru
            </span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-semibold">Tamamlanan Eğitim Sayısı</span>
              <CheckCircle2 className="w-4 h-4 text-teal-600" />
            </div>
            <p className="text-2xl font-extrabold text-teal-700 mt-2">
              {categoryStats.totalTamamlanan.toLocaleString('tr-TR')}
            </p>
            <span className="text-[10px] text-teal-600 font-semibold mt-1 block">
              Sertifikalandırılmış ve başarıyla bitirilen
            </span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-semibold">Devam Eden Katılımcı</span>
              <Clock className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-2xl font-extrabold text-blue-700 mt-2">
              {categoryStats.totalDevamEden.toLocaleString('tr-TR')}
            </p>
            <span className="text-[10px] text-blue-600 font-semibold mt-1 block">
              Aktif eğitim süreci devam eden başvurular
            </span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-semibold">Ortalama Tamamlanma Oranı</span>
              <TrendingUp className="w-4 h-4 text-amber-600" />
            </div>
            <p className="text-2xl font-extrabold text-amber-600 mt-2">%{categoryStats.completionRate}</p>
            <span className="text-[10px] text-slate-500 font-medium mt-1 block">
              Başvurudan mezuniyete dönüşüm başarısı
            </span>
          </div>
        </div>

        {/* Courses Grid with Application & Completion Statistics (No Registration Buttons) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCourses.map((course) => {
            const completionPct = Math.round((course.tamamlananSayisi / course.basvuruSayisi) * 100);
            const devamEden = course.basvuruSayisi - course.tamamlananSayisi;
            const sharePct = Math.round((course.basvuruSayisi / categoryStats.totalBasvuru) * 100);

            return (
              <div
                key={course.id}
                className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                        {course.id}
                      </span>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                        Kategori Payı: %{sharePct}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] font-extrabold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      <span>{course.puan}</span>
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 leading-snug">{course.title}</h3>
                  <p className="text-xs text-emerald-800 font-semibold mt-1">Eğitmen: {course.egitmen}</p>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">{course.aciklama}</p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {course.etiketler.map((tag, i) => (
                      <span key={i} className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Application & Completion Stats Block */}
                <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-emerald-50/70 rounded-xl p-2 border border-emerald-100">
                      <span className="text-[10px] font-semibold text-emerald-700 block">Başvuru</span>
                      <span className="text-xs sm:text-sm font-black text-[#00473e]">
                        {course.basvuruSayisi.toLocaleString('tr-TR')}
                      </span>
                    </div>
                    <div className="bg-teal-50/70 rounded-xl p-2 border border-teal-100">
                      <span className="text-[10px] font-semibold text-teal-700 block">Tamamlanan</span>
                      <span className="text-xs sm:text-sm font-black text-teal-800">
                        {course.tamamlananSayisi.toLocaleString('tr-TR')}
                      </span>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-2 border border-slate-200/70">
                      <span className="text-[10px] font-semibold text-slate-500 block">Devam Eden</span>
                      <span className="text-xs sm:text-sm font-black text-slate-700">
                        {devamEden.toLocaleString('tr-TR')}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className="text-slate-500 font-medium">{course.sure}</span>
                      <span className="font-extrabold text-emerald-700">Tamamlanma: %{completionPct}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#00473e] to-emerald-500 rounded-full transition-all duration-500"
                        style={{ width: `${completionPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Completed Trainings Filterable by Month & Day Report */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-700" />
                <h3 className="text-base font-extrabold text-slate-900">
                  Tamamlanan Eğitimler — Ay & Gün Bazlı Sayısal Rapor
                </h3>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Tamamlanan eğitimleri eğitim, ay ve gün bazında filtreleyerek başvuru, tamamlanma ve sertifika sayılarını listeleyin
              </p>
            </div>

            {/* Grouping Mode Toggle (Gün Bazlı / Ay Bazlı) + Scope Toggle */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200/70">
                <button
                  onClick={() => setGroupingMode('gunluk')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    groupingMode === 'gunluk'
                      ? 'bg-[#00473e] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Gün Bazlı Liste
                </button>
                <button
                  onClick={() => setGroupingMode('aylik')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    groupingMode === 'aylik'
                      ? 'bg-[#00473e] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Ay Bazlı Özet
                </button>
              </div>

              <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200/70">
                <button
                  onClick={() => {
                    setReportScope('category');
                    setSelectedCourseFilter('all');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    reportScope === 'category'
                      ? 'bg-white text-[#00473e] shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Bu Kategori
                </button>
                <button
                  onClick={() => {
                    setReportScope('all');
                    setSelectedCourseFilter('all');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    reportScope === 'all'
                      ? 'bg-white text-[#00473e] shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Tüm Akademi
                </button>
              </div>
            </div>
          </div>

          {/* Filter Controls Bar (Ay, Gün, Eğitim) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 py-4 border-b border-slate-100">
            {/* Month Filter */}
            <div>
              <label className="text-[11px] font-bold text-slate-600 mb-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                <span>Ay Filtresi (2026)</span>
              </label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800"
              >
                <option value="all">Tüm Aylar ({availableMonths.length} Ay)</option>
                {availableMonths.map((m) => (
                  <option key={m} value={String(m)}>
                    {getMonthName(m)} 2026
                  </option>
                ))}
              </select>
            </div>

            {/* Day Filter */}
            <div>
              <label className="text-[11px] font-bold text-slate-600 mb-1 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5 text-emerald-600" />
                <span>Gün Filtresi</span>
              </label>
              <select
                value={selectedDay}
                onChange={(e) => setSelectedDay(e.target.value)}
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800"
              >
                <option value="all">Tüm Günler ({availableDays.length} Farklı Gün)</option>
                {availableDays.map((d) => (
                  <option key={d} value={String(d)}>
                    {selectedMonth !== 'all'
                      ? `${String(d).padStart(2, '0')} ${getMonthName(Number(selectedMonth))} 2026`
                      : `Ayın ${d}. Günü`}
                  </option>
                ))}
              </select>
            </div>

            {/* Course Filter */}
            <div>
              <label className="text-[11px] font-bold text-slate-600 mb-1 flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-emerald-600" />
                <span>Eğitim Filtresi</span>
              </label>
              <select
                value={selectedCourseFilter}
                onChange={(e) => setSelectedCourseFilter(e.target.value)}
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800"
              >
                <option value="all">Tüm Eğitimler</option>
                {availableCoursesForReport.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.id} — {c.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Reset & Filtered Summary */}
            <div className="flex flex-col justify-end">
              <div className="flex items-center justify-between gap-2 bg-emerald-50/70 border border-emerald-200/80 rounded-xl px-3 py-2">
                <div>
                  <span className="text-[10px] font-bold text-emerald-700 block">Filtrelenen Tamamlanan</span>
                  <span className="text-sm font-black text-[#00473e]">
                    {filteredReportTotals.tamamlanan.toLocaleString('tr-TR')} Kişi
                  </span>
                </div>
                {hasActiveReportFilter && (
                  <button
                    onClick={resetReportFilters}
                    title="Filtreleri Temizle"
                    className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Sıfırla</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Filtered Live Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4">
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/60">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Listelenen Dönem / Oturum</span>
              <p className="text-lg font-black text-slate-900 mt-0.5">
                {groupingMode === 'gunluk'
                  ? `${filteredSessions.length} Günlük Kayıt`
                  : `${monthlySummary.length} Aylık Dönem`}
              </p>
            </div>
            <div className="bg-emerald-50/60 rounded-xl p-3 border border-emerald-200/60">
              <span className="text-[10px] font-bold text-emerald-700 uppercase">Dönem Başvuru Sayısı</span>
              <p className="text-lg font-black text-[#00473e] mt-0.5">
                {filteredReportTotals.basvuru.toLocaleString('tr-TR')}
              </p>
            </div>
            <div className="bg-teal-50/60 rounded-xl p-3 border border-teal-200/60">
              <span className="text-[10px] font-bold text-teal-700 uppercase">Dönem Tamamlanan</span>
              <p className="text-lg font-black text-teal-800 mt-0.5">
                {filteredReportTotals.tamamlanan.toLocaleString('tr-TR')}
              </p>
            </div>
            <div className="bg-amber-50/60 rounded-xl p-3 border border-amber-200/60">
              <span className="text-[10px] font-bold text-amber-700 uppercase">Sertifika & Başarı Oranı</span>
              <p className="text-lg font-black text-amber-700 mt-0.5">
                {filteredReportTotals.sertifika.toLocaleString('tr-TR')}{' '}
                <span className="text-xs font-bold text-amber-600">(%{filteredReportTotals.oran})</span>
              </p>
            </div>
          </div>

          {/* Table: Gün Bazlı Liste or Ay Bazlı Özet */}
          <div className="overflow-x-auto rounded-xl border border-slate-200/80">
            {groupingMode === 'gunluk' ? (
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 font-bold text-slate-600 border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Tamamlanma Tarihi (Gün/Ay)</th>
                    <th className="py-3 px-4">Eğitim Kodu</th>
                    <th className="py-3 px-4">Eğitim Adı</th>
                    {reportScope === 'all' && <th className="py-3 px-4">Kategori</th>}
                    <th className="py-3 px-4 text-right">Başvuru Sayısı</th>
                    <th className="py-3 px-4 text-right">Tamamlanan</th>
                    <th className="py-3 px-4 text-right">Sertifika</th>
                    <th className="py-3 px-4">Tamamlanma Oranı</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredSessions.length === 0 ? (
                    <tr>
                      <td colSpan={reportScope === 'all' ? 8 : 7} className="py-8 text-center text-slate-400 font-semibold">
                        Seçilen ay/gün filtresine uygun tamamlanmış eğitim kaydı bulunamadı.
                      </td>
                    </tr>
                  ) : (
                    filteredSessions.map((session) => {
                      const pct = Math.round((session.tamamlanan / session.basvuru) * 100);
                      return (
                        <tr key={session.id} className="hover:bg-slate-50/70 transition-colors">
                          <td className="py-3 px-4 font-bold text-slate-900 whitespace-nowrap">
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                              {formatDateTR(session.date)}
                            </span>
                          </td>
                          <td className="py-3 px-4 font-mono font-bold text-slate-500">{session.courseId}</td>
                          <td className="py-3 px-4 font-bold text-slate-800">{session.courseTitle}</td>
                          {reportScope === 'all' && (
                            <td className="py-3 px-4">
                              <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-slate-100 text-slate-700 whitespace-nowrap">
                                {session.categoryLabel}
                              </span>
                            </td>
                          )}
                          <td className="py-3 px-4 text-right font-bold text-slate-700">
                            {session.basvuru.toLocaleString('tr-TR')}
                          </td>
                          <td className="py-3 px-4 text-right font-extrabold text-[#00473e]">
                            {session.tamamlanan.toLocaleString('tr-TR')}
                          </td>
                          <td className="py-3 px-4 text-right font-bold text-teal-700">
                            <span className="inline-flex items-center gap-1">
                              <Award className="w-3.5 h-3.5 text-amber-500" />
                              {session.sertifika.toLocaleString('tr-TR')}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <div className="w-16 bg-slate-100 h-2 rounded-full overflow-hidden">
                                <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${pct}%` }} />
                              </div>
                              <span className="font-bold text-emerald-800">%{pct}</span>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
                {filteredSessions.length > 0 && (
                  <tfoot className="bg-emerald-50/70 border-t-2 border-emerald-200 font-black text-slate-900">
                    <tr>
                      <td colSpan={reportScope === 'all' ? 4 : 3} className="py-3 px-4 text-emerald-950">
                        GENEL TOPLAM ({filteredSessions.length} Günlük Tamamlanan Eğitim)
                      </td>
                      <td className="py-3 px-4 text-right text-slate-800">
                        {filteredReportTotals.basvuru.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-3 px-4 text-right text-[#00473e]">
                        {filteredReportTotals.tamamlanan.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-3 px-4 text-right text-teal-800">
                        {filteredReportTotals.sertifika.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-3 px-4 text-emerald-800">%{filteredReportTotals.oran}</td>
                    </tr>
                  </tfoot>
                )}
              </table>
            ) : (
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 font-bold text-slate-600 border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Dönem (Ay / Yıl)</th>
                    <th className="py-3 px-4 text-center">Tamamlanan Gün / Oturum</th>
                    <th className="py-3 px-4 text-center">Farklı Eğitim Modülü</th>
                    <th className="py-3 px-4 text-right">Aylık Başvuru</th>
                    <th className="py-3 px-4 text-right">Aylık Tamamlanan</th>
                    <th className="py-3 px-4 text-right">Verilen Sertifika</th>
                    <th className="py-3 px-4">Aylık Tamamlanma Oranı</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {monthlySummary.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-slate-400 font-semibold">
                        Seçilen filtrelere uygun aylık dönem verisi bulunamadı.
                      </td>
                    </tr>
                  ) : (
                    monthlySummary.map((row) => {
                      const pct = Math.round((row.tamamlanan / row.basvuru) * 100);
                      return (
                        <tr
                          key={row.key}
                          onClick={() => {
                            setSelectedMonth(String(row.month));
                            setGroupingMode('gunluk');
                          }}
                          title="Bu ayın gün bazlı detayını görmek için tıklayın"
                          className="hover:bg-emerald-50/50 transition-colors cursor-pointer"
                        >
                          <td className="py-3 px-4 font-extrabold text-slate-900">
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                              {getMonthName(row.month)} {row.year}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-center font-bold text-slate-700">{row.oturumSayisi} Oturum</td>
                          <td className="py-3 px-4 text-center font-bold text-blue-700">
                            {row.egitimSayisi.size} Eğitim
                          </td>
                          <td className="py-3 px-4 text-right font-bold text-slate-700">
                            {row.basvuru.toLocaleString('tr-TR')}
                          </td>
                          <td className="py-3 px-4 text-right font-extrabold text-[#00473e]">
                            {row.tamamlanan.toLocaleString('tr-TR')}
                          </td>
                          <td className="py-3 px-4 text-right font-bold text-teal-700">
                            {row.sertifika.toLocaleString('tr-TR')}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <div className="w-20 bg-slate-100 h-2 rounded-full overflow-hidden">
                                <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${pct}%` }} />
                              </div>
                              <span className="font-bold text-emerald-800">%{pct}</span>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
                {monthlySummary.length > 0 && (
                  <tfoot className="bg-emerald-50/70 border-t-2 border-emerald-200 font-black text-slate-900">
                    <tr>
                      <td colSpan={3} className="py-3 px-4 text-emerald-950">
                        TOPLAM ({monthlySummary.length} Ay)
                      </td>
                      <td className="py-3 px-4 text-right text-slate-800">
                        {filteredReportTotals.basvuru.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-3 px-4 text-right text-[#00473e]">
                        {filteredReportTotals.tamamlanan.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-3 px-4 text-right text-teal-800">
                        {filteredReportTotals.sertifika.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-3 px-4 text-emerald-800">%{filteredReportTotals.oran}</td>
                    </tr>
                  </tfoot>
                )}
              </table>
            )}
          </div>
          {groupingMode === 'aylik' && monthlySummary.length > 0 && (
            <p className="text-[11px] text-slate-400 mt-2.5">
              İpucu: Herhangi bir ay satırına tıklayarak o aya ait gün bazlı tamamlanan eğitim listesine doğrudan geçebilirsiniz.
            </p>
          )}
        </div>
        </>
        )}
      </div>

      {/* Kütüphane Modal */}
      {showLibraryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full p-6 border border-slate-100">
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-700" />
                <h3 className="text-base font-extrabold text-slate-900">Yeşilay Akademi Dijital Kütüphanesi</h3>
              </div>
              <button
                onClick={() => setShowLibraryModal(false)}
                className="text-slate-400 hover:text-slate-600 text-xs font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-900">TBM Öğretmen ve Formatör El Kitabı (2026 Baskı)</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">PDF · 128 Sayfa · Tüm Yaş Grupları Müfredatı</p>
                </div>
                <button className="px-3 py-1 bg-emerald-50 text-emerald-800 rounded-lg font-bold hover:bg-emerald-100 flex items-center gap-1 cursor-pointer">
                  <Download className="w-3.5 h-3.5" /> İndir
                </button>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-900">Bağımlılık Psikolojisi ve Aile Rehberliği</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">E-Kitap · Prof. Dr. Mücahit Öztürk</p>
                </div>
                <button className="px-3 py-1 bg-emerald-50 text-emerald-800 rounded-lg font-bold hover:bg-emerald-100 flex items-center gap-1 cursor-pointer">
                  <Download className="w-3.5 h-3.5" /> İndir
                </button>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-900">Kurumsal Dumansız İş Yeri Standartları Kılavuzu</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Yeşilay Dostu Kurum Uygulama Yönergesi</p>
                </div>
                <button className="px-3 py-1 bg-emerald-50 text-emerald-800 rounded-lg font-bold hover:bg-emerald-100 flex items-center gap-1 cursor-pointer">
                  <Download className="w-3.5 h-3.5" /> İndir
                </button>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 text-right">
              <button
                onClick={() => setShowLibraryModal(false)}
                className="px-4 py-1.5 bg-slate-800 text-white rounded-xl text-xs font-bold cursor-pointer"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
