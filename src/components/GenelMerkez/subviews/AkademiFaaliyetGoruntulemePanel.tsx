import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Map as GoogleMap,
  AdvancedMarker,
  useMap,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import {
  Activity,
  Building2,
  ChevronDown,
  ChevronUp,
  Compass,
  Filter,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { TURKEY_PROVINCES } from '../../../data/mockData';
import {
  PROVINCE_GEO_COORDS,
  TURKEY_DEFAULT_CENTER,
  TURKEY_DEFAULT_ZOOM,
} from '../../../data/turkeyGeoCoords';
import { PROVINCE_DISTRICTS_MAP } from '../../../data/turkeyDistrictsData';
import { hasGoogleMapsApiKey } from '../../GoogleMapsProvider';
import {
  AKADEMI_DEZAVANTAJLI_GRUPLAR,
  AKADEMI_EGITIM_TURLERI,
  AKADEMI_KATILIMCI_PROFILLERI,
  type AkademiDezavantajliGrup,
  type AkademiEgitimTuru,
  type AkademiKatilimciProfili,
} from './AkademiVeriYonetimiPanel';

export interface AkademiFaaliyetRecord {
  id: string;
  ulke: string;
  il: string;
  ilId: string; // matches TURKEY_PROVINCES id when Türkiye/KKTC
  ilce: string;
  egitimTarihi: string; // YYYY-MM-DD
  anaKategori:
    | 'Önleme & Farkındalık'
    | 'Aile & Toplum'
    | 'Mesleki & Klinik Gelişim'
    | 'Dijital Öğrenme';
  altKategori:
    | 'Tütünle Mücadele'
    | 'Teknoloji & Ekran Bağımlılığı'
    | 'Madde & Alkol Önleme'
    | 'Kumar & Davranışsal Bağımlılık'
    | 'Sağlıklı Yaşam & Psikososyal Destek';
  egitimTuru: AkademiEgitimTuru;
  egitimProgrami: string;
  egitimKonusu: string;
  kurumAdi: string;
  katilimciProfili: AkademiKatilimciProfili;
  katilimciYasGrubu:
    | '06-12 Yaş (İlkokul)'
    | '13-17 Yaş (Ergen)'
    | '18-24 Yaş (Genç)'
    | '25-44 Yaş (Yetişkin)'
    | '45-64 Yaş (Orta Yaş)'
    | '65+ Yaş (İleri Yaş)'
    | 'Karma Yaş Grubu';
  dezavantajliGrup: AkademiDezavantajliGrup;
  egitimSayisi: number;
  ulasilanKisiSayisi: number;
  egitimSuresiSaat: number;
  memnuniyetOrani: number;
  suregenFaaliyet: boolean;
  baslangicYili: number;
  faaliyetAciklamasi: string;
}

const AKADEMI_FAALIYET_RECORDS: AkademiFaaliyetRecord[] = [
  {
    id: 'FAAL-2026-01',
    ulke: 'Türkiye',
    il: 'İstanbul',
    ilId: 'istanbul',
    ilce: 'Fatih',
    egitimTarihi: '2026-11-18',
    anaKategori: 'Önleme & Farkındalık',
    altKategori: 'Tütünle Mücadele',
    egitimTuru: 'Bağımsız Yaşam Eğitimleri',
    egitimProgrami: 'Yeşilay Dostu Kurum Programı',
    egitimKonusu: 'Dumansız İş Yeri ve Yeni Nesil Nikotin Farkındalığı',
    kurumAdi: 'Türk Hava Yolları Genel Müdürlüğü',
    katilimciProfili: 'Kurumsal Firma Personeli',
    katilimciYasGrubu: '25-44 Yaş (Yetişkin)',
    dezavantajliGrup: 'Verilmemiştir',
    egitimSayisi: 14,
    ulasilanKisiSayisi: 1840,
    egitimSuresiSaat: 16,
    memnuniyetOrani: 97,
    suregenFaaliyet: true,
    baslangicYili: 2024,
    faaliyetAciklamasi:
      'Uçuş ve yer hizmetleri ekiplerine yönelik tütün bırakma danışmanlığı, stres yönetimi ve YEDAM yönlendirme protokolleri uygulamalı modüllerle yürütülmektedir.',
  },
  {
    id: 'FAAL-2026-02',
    ulke: 'Türkiye',
    il: 'İstanbul',
    ilId: 'istanbul',
    ilce: 'Beşiktaş',
    egitimTarihi: '2026-10-24',
    anaKategori: 'Mesleki & Klinik Gelişim',
    altKategori: 'Madde & Alkol Önleme',
    egitimTuru: 'Sertifika Programları',
    egitimProgrami: 'Klinik Bağımlılık Danışmanlığı Akreditasyonu',
    egitimKonusu: 'Motivasyonel Görüşme ve Bilişsel Davranışçı Terapi Protokolleri',
    kurumAdi: 'İstanbul Üniversitesi Sürekli Eğitim Merkezi (SEM)',
    katilimciProfili: 'Ruh Sağlığı Uzmanı',
    katilimciYasGrubu: '25-44 Yaş (Yetişkin)',
    dezavantajliGrup: 'Bağımlılar',
    egitimSayisi: 8,
    ulasilanKisiSayisi: 410,
    egitimSuresiSaat: 64,
    memnuniyetOrani: 99,
    suregenFaaliyet: true,
    baslangicYili: 2022,
    faaliyetAciklamasi:
      'Psikolog ve PDR uzmanlarına yönelik 64 saatlik vaka süpervizyonlu sertifika programı kapsamında klinik müdahale standartları kazandırılmaktadır.',
  },
  {
    id: 'FAAL-2026-03',
    ulke: 'Türkiye',
    il: 'Ankara',
    ilId: 'ankara',
    ilce: 'Çankaya',
    egitimTarihi: '2026-11-05',
    anaKategori: 'Aile & Toplum',
    altKategori: 'Teknoloji & Ekran Bağımlılığı',
    egitimTuru: 'Aile Akademisi',
    egitimProgrami: 'TBM Aile Akademisi Gelişim Programı',
    egitimKonusu: 'Ergenlik Döneminde Sağlıklı İnternet ve Sosyal Medya Sınırları',
    kurumAdi: 'Ankara İl Milli Eğitim Müdürlüğü Veli Akademisi',
    katilimciProfili: 'Ebeveyn/Veli',
    katilimciYasGrubu: '25-44 Yaş (Yetişkin)',
    dezavantajliGrup: 'Bağımlı Aileleri',
    egitimSayisi: 18,
    ulasilanKisiSayisi: 2650,
    egitimSuresiSaat: 8,
    memnuniyetOrani: 96,
    suregenFaaliyet: true,
    baslangicYili: 2023,
    faaliyetAciklamasi:
      'Çankaya ve Yenimahalle okullarındaki velilere yönelik ergen iletişim becerileri, dijital güvenlik ve ekran süresi planlama atölyeleri gerçekleştirildi.',
  },
  {
    id: 'FAAL-2026-04',
    ulke: 'Türkiye',
    il: 'İzmir',
    ilId: 'izmir',
    ilce: 'Bornova',
    egitimTarihi: '2026-10-12',
    anaKategori: 'Önleme & Farkındalık',
    altKategori: 'Kumar & Davranışsal Bağımlılık',
    egitimTuru: 'Bireysel Eğitimler',
    egitimProgrami: 'Genç Yeşilay Kampüs Önleme Programı',
    egitimKonusu: 'Çevrim İçi Bahis, Oyun Bağımlılığı ve Akran Dayanışması',
    kurumAdi: 'Ege Üniversitesi Öğrenci Toplulukları Koordinatörlüğü',
    katilimciProfili: 'Üniversite Öğrencisi',
    katilimciYasGrubu: '18-24 Yaş (Genç)',
    dezavantajliGrup: 'Verilmemiştir',
    egitimSayisi: 11,
    ulasilanKisiSayisi: 1580,
    egitimSuresiSaat: 6,
    memnuniyetOrani: 95,
    suregenFaaliyet: true,
    baslangicYili: 2025,
    faaliyetAciklamasi:
      'Üniversite kampüslerinde sanal bahis ve dijital oyun bağımlılığı riskine karşı akran liderliği ve sağlıklı yaşam kulübü seminerleri düzenlendi.',
  },
  {
    id: 'FAAL-2026-05',
    ulke: 'Türkiye',
    il: 'Bursa',
    ilId: 'bursa',
    ilce: 'Nilüfer',
    egitimTarihi: '2026-09-28',
    anaKategori: 'Dijital Öğrenme',
    altKategori: 'Tütünle Mücadele',
    egitimTuru: 'Asenkron Eğitimler',
    egitimProgrami: 'Yeşilay Akademi LMS Uzaktan Öğrenme',
    egitimKonusu: 'Sigarasız Yaşama İlk Adım: 21 Günlük Öz Kontrol Modülü',
    kurumAdi: 'Bursa Organize Sanayi Bölgesi İşletmeleri',
    katilimciProfili: 'Kurumsal Firma Personeli',
    katilimciYasGrubu: '25-44 Yaş (Yetişkin)',
    dezavantajliGrup: 'Verilmemiştir',
    egitimSayisi: 22,
    ulasilanKisiSayisi: 4120,
    egitimSuresiSaat: 4,
    memnuniyetOrani: 94,
    suregenFaaliyet: true,
    baslangicYili: 2021,
    faaliyetAciklamasi:
      'Sanayi çalışanlarının vardiya saatlerinden bağımsız şekilde LMS üzerinden tamamladığı etkileşimli nikotin bırakma ve sağlıklı nefes eğitimleri.',
  },
  {
    id: 'FAAL-2026-06',
    ulke: 'Türkiye',
    il: 'Kayseri',
    ilId: 'kayseri',
    ilce: 'Melikgazi',
    egitimTarihi: '2026-10-14',
    anaKategori: 'Önleme & Farkındalık',
    altKategori: 'Sağlıklı Yaşam & Psikososyal Destek',
    egitimTuru: 'Bağımsız Yaşam Eğitimleri',
    egitimProgrami: 'Toplumsal Uyum ve İkinci Şans Programı',
    egitimKonusu: 'Denetimli Serbestlik Sürecinde Bağımsız Yaşam Becerileri',
    kurumAdi: 'Kayseri Denetimli Serbestlik Müdürlüğü',
    katilimciProfili: 'Genel Katılımcı',
    katilimciYasGrubu: '25-44 Yaş (Yetişkin)',
    dezavantajliGrup: 'Denetimli Serbestlik Kapsamındaki Kişiler',
    egitimSayisi: 9,
    ulasilanKisiSayisi: 620,
    egitimSuresiSaat: 12,
    memnuniyetOrani: 93,
    suregenFaaliyet: true,
    baslangicYili: 2023,
    faaliyetAciklamasi:
      'Kayseri REHAB ve YEDAM koordinasyonuyla denetimli serbestlik yükümlülerine nüks önleme, öfke kontrolü ve mesleki adaptasyon eğitimi verildi.',
  },
  {
    id: 'FAAL-2026-07',
    ulke: 'Türkiye',
    il: 'Diyarbakır',
    ilId: 'diyarbakir',
    ilce: 'Kayapınar',
    egitimTarihi: '2026-10-08',
    anaKategori: 'Aile & Toplum',
    altKategori: 'Sağlıklı Yaşam & Psikososyal Destek',
    egitimTuru: 'Bağımsız Yaşam Eğitimleri',
    egitimProgrami: 'Koruyucu Çocuk ve Gençlik Dayanıklılık Programı',
    egitimKonusu: 'Bakım Altındaki Çocuklar İçin Sağlıklı Yaşam ve Akran Becerileri',
    kurumAdi: 'Diyarbakır Aile ve Sosyal Hizmetler İl Müdürlüğü',
    katilimciProfili: 'Ruh Sağlığı Uzmanı',
    katilimciYasGrubu: '06-12 Yaş (İlkokul)',
    dezavantajliGrup: 'Bakım Hizmeti Alan Çocuklar',
    egitimSayisi: 7,
    ulasilanKisiSayisi: 340,
    egitimSuresiSaat: 16,
    memnuniyetOrani: 98,
    suregenFaaliyet: true,
    baslangicYili: 2024,
    faaliyetAciklamasi:
      'Çocuk evleri sitelerinde görev yapan sosyal çalışmacılar ve koruma altındaki çocuklar için oyun tabanlı önleme ve duygusal dayanıklılık oturumları.',
  },
  {
    id: 'FAAL-2026-08',
    ulke: 'Türkiye',
    il: 'Gaziantep',
    ilId: 'gaziantep',
    ilce: 'Şahinbey',
    egitimTarihi: '2026-09-16',
    anaKategori: 'Aile & Toplum',
    altKategori: 'Madde & Alkol Önleme',
    egitimTuru: 'Aile Akademisi',
    egitimProgrami: 'Sosyal Uyum ve Aile Güçlendirme Programı',
    egitimKonusu: 'Çok Kültürlü Ailelerde Koruyucu Ebeveynlik ve YEDAM Erişimi',
    kurumAdi: 'Gaziantep Toplum ve Uyum Destek Merkezi',
    katilimciProfili: 'Ebeveyn/Veli',
    katilimciYasGrubu: '25-44 Yaş (Yetişkin)',
    dezavantajliGrup: 'Mülteciler / Göçmenler',
    egitimSayisi: 12,
    ulasilanKisiSayisi: 980,
    egitimSuresiSaat: 8,
    memnuniyetOrani: 95,
    suregenFaaliyet: true,
    baslangicYili: 2022,
    faaliyetAciklamasi:
      'Arapça ve Türkçe eş zamanlı tercüme desteğiyle ailelere ergen risk faktörleri ve ücretsiz YEDAM destek kanalları aktarıldı.',
  },
  {
    id: 'FAAL-2026-09',
    ulke: 'Türkiye',
    il: 'Konya',
    ilId: 'konya',
    ilce: 'Selçuklu',
    egitimTarihi: '2026-08-22',
    anaKategori: 'Mesleki & Klinik Gelişim',
    altKategori: 'Madde & Alkol Önleme',
    egitimTuru: 'Sertifika Programları',
    egitimProgrami: 'Adalet Personeli Bağımlılık Önleme Akreditasyonu',
    egitimKonusu: 'Ceza İnfaz Kurumlarında Risk Değerlendirme ve Rehabilitasyon',
    kurumAdi: 'Konya Ceza İnfaz Kurumları Eğitim Merkezi',
    katilimciProfili: 'Ruh Sağlığı Uzmanı',
    katilimciYasGrubu: '25-44 Yaş (Yetişkin)',
    dezavantajliGrup: 'Cezaevi Hükümlü ve Tutukluları',
    egitimSayisi: 6,
    ulasilanKisiSayisi: 290,
    egitimSuresiSaat: 40,
    memnuniyetOrani: 96,
    suregenFaaliyet: false,
    baslangicYili: 2026,
    faaliyetAciklamasi:
      'Cezaevi psikososyal servis ekiplerine yönelik 40 saatlik yapılandırılmış grup müdahale ve tahliye sonrası YEDAM yönlendirme eğitimi.',
  },
  {
    id: 'FAAL-2025-10',
    ulke: 'Türkiye',
    il: 'Antalya',
    ilId: 'antalya',
    ilce: 'Muratpaşa',
    egitimTarihi: '2025-11-19',
    anaKategori: 'Önleme & Farkındalık',
    altKategori: 'Teknoloji & Ekran Bağımlılığı',
    egitimTuru: 'Bireysel Eğitimler',
    egitimProgrami: 'Erişilebilir Yeşilay Akademi Programı',
    egitimKonusu: 'İşaret Dili ve Sesli Betimlemeli Dijital Güvenlik Eğitimleri',
    kurumAdi: 'Antalya Engelsiz Yaşam ve Dayanışma Derneği',
    katilimciProfili: 'Genel Katılımcı',
    katilimciYasGrubu: 'Karma Yaş Grubu',
    dezavantajliGrup: 'Engelliler (işitme, görme, zihinsel...)',
    egitimSayisi: 5,
    ulasilanKisiSayisi: 315,
    egitimSuresiSaat: 4,
    memnuniyetOrani: 99,
    suregenFaaliyet: true,
    baslangicYili: 2025,
    faaliyetAciklamasi:
      'Görme ve işitme engelli bireyler için özel erişilebilir materyallerle güvenli dijital alışkanlıklar ve bağımsız yaşam seminerleri sunuldu.',
  },
  {
    id: 'FAAL-2025-11',
    ulke: 'Türkiye',
    il: 'Eskişehir',
    ilId: 'eskisehir',
    ilce: 'Odunpazarı',
    egitimTarihi: '2025-09-10',
    anaKategori: 'Aile & Toplum',
    altKategori: 'Tütünle Mücadele',
    egitimTuru: 'Bağımsız Yaşam Eğitimleri',
    egitimProgrami: 'İleri Yaş Sağlıklı Yaşam Programı',
    egitimKonusu: '65+ Yaş Grubunda Tütün Bırakma ve Aktif Sosyal Katılım',
    kurumAdi: 'Odunpazarı Huzurevi Yaşlı Bakım ve Rehabilitasyon Merkezi',
    katilimciProfili: 'Genel Katılımcı',
    katilimciYasGrubu: '65+ Yaş (İleri Yaş)',
    dezavantajliGrup: 'Huzurevlerinde Kalan Bireyler',
    egitimSayisi: 4,
    ulasilanKisiSayisi: 185,
    egitimSuresiSaat: 2,
    memnuniyetOrani: 97,
    suregenFaaliyet: false,
    baslangicYili: 2025,
    faaliyetAciklamasi:
      'Huzurevi sakinlerine yönelik nefes egzersizleri, pasif içicilikten korunma ve nesiller arası sosyal etkinlikler düzenlendi.',
  },
  {
    id: 'FAAL-2025-12',
    ulke: 'Türkiye',
    il: 'Trabzon',
    ilId: 'trabzon',
    ilce: 'Ortahisar',
    egitimTarihi: '2025-05-14',
    anaKategori: 'Önleme & Farkındalık',
    altKategori: 'Kumar & Davranışsal Bağımlılık',
    egitimTuru: 'Bireysel Eğitimler',
    egitimProgrami: 'Karadeniz Gençlik Farkındalık Seferberliği',
    egitimKonusu: 'Lise ve Üniversitelerde Ekran Bağımlılığı ile Mücadele',
    kurumAdi: 'Karadeniz Teknik Üniversitesi & Trabzon İl MEM',
    katilimciProfili: 'Üniversite Öğrencisi',
    katilimciYasGrubu: '13-17 Yaş (Ergen)',
    dezavantajliGrup: 'Suça Sürüklenen Çocuklar',
    egitimSayisi: 15,
    ulasilanKisiSayisi: 1940,
    egitimSuresiSaat: 6,
    memnuniyetOrani: 94,
    suregenFaaliyet: true,
    baslangicYili: 2022,
    faaliyetAciklamasi:
      'Risk grubundaki ergenler ve lise öğrencileri için sportif alternatifler, dijital detoks kampları ve rehberlik atölyeleri gerçekleştirildi.',
  },
  {
    id: 'FAAL-2024-13',
    ulke: 'Türkiye',
    il: 'Adana',
    ilId: 'adana',
    ilce: 'Seyhan',
    egitimTarihi: '2024-10-18',
    anaKategori: 'Aile & Toplum',
    altKategori: 'Madde & Alkol Önleme',
    egitimTuru: 'Aile Akademisi',
    egitimProgrami: 'Çukurova Aile Akademisi Saha Programı',
    egitimKonusu: 'Aile İçi Kriz Yönetimi ve Erken Farkındalık Adımları',
    kurumAdi: 'Adana Büyükşehir Belediyesi Aile Danışma Merkezi',
    katilimciProfili: 'Ebeveyn/Veli',
    katilimciYasGrubu: '45-64 Yaş (Orta Yaş)',
    dezavantajliGrup: 'Bağımlı Aileleri',
    egitimSayisi: 16,
    ulasilanKisiSayisi: 2150,
    egitimSuresiSaat: 10,
    memnuniyetOrani: 95,
    suregenFaaliyet: true,
    baslangicYili: 2021,
    faaliyetAciklamasi:
      'Çukurova bölgesinde anneler ve babalar için yargılayıcı olmayan iletişim yöntemleri ve YEDAM aile destek süreçleri paylaşıldı.',
  },
  {
    id: 'FAAL-2024-14',
    ulke: 'Türkiye',
    il: 'Samsun',
    ilId: 'samsun',
    ilce: 'Atakum',
    egitimTarihi: '2024-04-21',
    anaKategori: 'Mesleki & Klinik Gelişim',
    altKategori: 'Teknoloji & Ekran Bağımlılığı',
    egitimTuru: 'Sertifika Programları',
    egitimProgrami: 'TBM Baş Formatör Yetkinlik Programı',
    egitimKonusu: 'Okul Öncesi ve İlkokul Modülleri Uygulayıcı Yetiştirme',
    kurumAdi: 'Ondokuz Mayıs Üniversitesi Eğitim Fakültesi',
    katilimciProfili: 'Ruh Sağlığı Uzmanı',
    katilimciYasGrubu: '25-44 Yaş (Yetişkin)',
    dezavantajliGrup: 'Verilmemiştir',
    egitimSayisi: 10,
    ulasilanKisiSayisi: 680,
    egitimSuresiSaat: 32,
    memnuniyetOrani: 98,
    suregenFaaliyet: false,
    baslangicYili: 2024,
    faaliyetAciklamasi:
      'Karadeniz illerinden katılan rehber öğretmenlere TBM okul müfredatı anlatım teknikleri ve ölçme-değerlendirme sertifikası verildi.',
  },
  {
    id: 'FAAL-2023-15',
    ulke: 'Türkiye',
    il: 'Erzurum',
    ilId: 'erzurum',
    ilce: 'Yakutiye',
    egitimTarihi: '2023-11-11',
    anaKategori: 'Önleme & Farkındalık',
    altKategori: 'Tütünle Mücadele',
    egitimTuru: 'Bağımsız Yaşam Eğitimleri',
    egitimProgrami: 'Doğu Anadolu Kış Kampüsü Önleme Programı',
    egitimKonusu: 'Soğuk İklim İllerinde Tütün Kullanımıyla Mücadele ve Spor',
    kurumAdi: 'Atatürk Üniversitesi Sağlık Kültür ve Spor Daire Başkanlığı',
    katilimciProfili: 'Üniversite Öğrencisi',
    katilimciYasGrubu: '18-24 Yaş (Genç)',
    dezavantajliGrup: 'Verilmemiştir',
    egitimSayisi: 13,
    ulasilanKisiSayisi: 1720,
    egitimSuresiSaat: 6,
    memnuniyetOrani: 94,
    suregenFaaliyet: true,
    baslangicYili: 2021,
    faaliyetAciklamasi:
      'Üniversite yurtlarında dumansız kampüs elçiliği eğitimleri ve kış sporlarına yönlendirme etkinlikleri yürütüldü.',
  },
  {
    id: 'FAAL-2022-16',
    ulke: 'Türkiye',
    il: 'Kocaeli',
    ilId: 'kocaeli',
    ilce: 'İzmit',
    egitimTarihi: '2022-06-15',
    anaKategori: 'Dijital Öğrenme',
    altKategori: 'Sağlıklı Yaşam & Psikososyal Destek',
    egitimTuru: 'Asenkron Eğitimler',
    egitimProgrami: 'Marmara Sanayi Çalışan Sağlığı LMS Programı',
    egitimKonusu: 'Vardiyalı Çalışmada Uyku Hijyeni ve Bağımlılıktan Korunma',
    kurumAdi: 'Kocaeli Sanayi Odası Üye İşletmeleri',
    katilimciProfili: 'Kurumsal Firma Personeli',
    katilimciYasGrubu: '25-44 Yaş (Yetişkin)',
    dezavantajliGrup: 'Verilmemiştir',
    egitimSayisi: 19,
    ulasilanKisiSayisi: 3280,
    egitimSuresiSaat: 4,
    memnuniyetOrani: 92,
    suregenFaaliyet: true,
    baslangicYili: 2022,
    faaliyetAciklamasi:
      'Otomotiv ve kimya sanayi çalışanlarına dijital öğrenme portalı üzerinden enerji içeceği ve tütün riskleri üzerine modüler içerikler sunuldu.',
  },
  {
    id: 'FAAL-2021-17',
    ulke: 'Türkiye',
    il: 'Van',
    ilId: 'van',
    ilce: 'İpekyolu',
    egitimTarihi: '2021-10-05',
    anaKategori: 'Aile & Toplum',
    altKategori: 'Teknoloji & Ekran Bağımlılığı',
    egitimTuru: 'Aile Akademisi',
    egitimProgrami: 'TBM Doğu Anadolu Veli Buluşmaları',
    egitimKonusu: 'İlkokul Çağında Bilinçli Teknoloji Kullanımı',
    kurumAdi: 'Van İl Milli Eğitim & Halk Eğitim Merkezi',
    katilimciProfili: 'Ebeveyn/Veli',
    katilimciYasGrubu: '25-44 Yaş (Yetişkin)',
    dezavantajliGrup: 'Verilmemiştir',
    egitimSayisi: 11,
    ulasilanKisiSayisi: 1460,
    egitimSuresiSaat: 4,
    memnuniyetOrani: 93,
    suregenFaaliyet: false,
    baslangicYili: 2021,
    faaliyetAciklamasi:
      'İl genelindeki ilkokul velilerine güvenli internet kullanımı, ebeveyn kontrol araçları ve aile içi dijital sözleşme anlatıldı.',
  },
  {
    id: 'FAAL-2026-18',
    ulke: 'KKTC',
    il: 'Lefkoşa',
    ilId: 'kktc',
    ilce: 'Merkez',
    egitimTarihi: '2026-09-04',
    anaKategori: 'Dijital Öğrenme',
    altKategori: 'Kumar & Davranışsal Bağımlılık',
    egitimTuru: 'Asenkron Eğitimler',
    egitimProgrami: 'UYEF & Yeşilay Akademi Ortak Öğrenme Programı',
    egitimKonusu: 'Gençler İçin Bağımsızlık ve Dijital Odaklanma Modülleri',
    kurumAdi: 'Kıbrıs Türk Yeşilay Teşkilatı & Yakın Doğu Üniversitesi',
    katilimciProfili: 'Üniversite Öğrencisi',
    katilimciYasGrubu: '18-24 Yaş (Genç)',
    dezavantajliGrup: 'Verilmemiştir',
    egitimSayisi: 7,
    ulasilanKisiSayisi: 840,
    egitimSuresiSaat: 6,
    memnuniyetOrani: 95,
    suregenFaaliyet: true,
    baslangicYili: 2023,
    faaliyetAciklamasi:
      'KKTC üniversite öğrencilerine yönelik çevrim içi davranışsal bağımlılık önleme ve sağlıklı yaşam sertifika modülleri yürütüldü.',
  },
];

const ALL_YEARS = [2026, 2025, 2024, 2023, 2022, 2021];

const ANA_KATEGORILER = [
  'Önleme & Farkındalık',
  'Aile & Toplum',
  'Mesleki & Klinik Gelişim',
  'Dijital Öğrenme',
] as const;

const ALT_KATEGORILER = [
  'Tütünle Mücadele',
  'Teknoloji & Ekran Bağımlılığı',
  'Madde & Alkol Önleme',
  'Kumar & Davranışsal Bağımlılık',
  'Sağlıklı Yaşam & Psikososyal Destek',
] as const;

const YAS_GRUPLARI = [
  '06-12 Yaş (İlkokul)',
  '13-17 Yaş (Ergen)',
  '18-24 Yaş (Genç)',
  '25-44 Yaş (Yetişkin)',
  '45-64 Yaş (Orta Yaş)',
  '65+ Yaş (İleri Yaş)',
  'Karma Yaş Grubu',
] as const;

interface AkademiMapCameraProps {
  selectedProvinceId: string | null;
  resetSignal: number;
}

const AkademiMapCameraController: React.FC<AkademiMapCameraProps> = ({
  selectedProvinceId,
  resetSignal,
}) => {
  const map = useMap('akademi-faaliyet-turkey-map');
  const prevProvinceRef = useRef<string | null>(null);

  useEffect(() => {
    if (!map) return;
    if (selectedProvinceId && PROVINCE_GEO_COORDS[selectedProvinceId]) {
      const coords = PROVINCE_GEO_COORDS[selectedProvinceId];
      map.panTo(coords);
      map.setZoom(selectedProvinceId === 'istanbul' ? 10 : 9);
      prevProvinceRef.current = selectedProvinceId;
    } else if (prevProvinceRef.current !== null || resetSignal > 0) {
      map.panTo(TURKEY_DEFAULT_CENTER);
      map.setZoom(TURKEY_DEFAULT_ZOOM);
      prevProvinceRef.current = null;
    }
  }, [map, selectedProvinceId, resetSignal]);

  return null;
};

export const AkademiFaaliyetGoruntulemePanel: React.FC = () => {
  // All 20 filter states from the specification
  const [ulke, setUlke] = useState<string>('all');
  const [il, setIl] = useState<string>('all');
  const [ilce, setIlce] = useState<string>('all');
  const [egitimTarihi, setEgitimTarihi] = useState<string>('');
  const [anaKategori, setAnaKategori] = useState<string>('all');
  const [altKategori, setAltKategori] = useState<string>('all');
  const [egitimTuru, setEgitimTuru] = useState<string>('all');
  const [egitimProgrami, setEgitimProgrami] = useState<string>('all');
  const [egitimKonusu, setEgitimKonusu] = useState<string>('');
  const [kurumAdi, setKurumAdi] = useState<string>('');
  const [katilimciProfili, setKatilimciProfili] = useState<string>('all');
  const [katilimciYasGrubu, setKatilimciYasGrubu] = useState<string>('all');
  const [dezavantajliGrup, setDezavantajliGrup] = useState<string>('all');
  const [minEgitimSayisi, setMinEgitimSayisi] = useState<string>('all');
  const [minUlasilanKisi, setMinUlasilanKisi] = useState<string>('all');
  const [egitimSuresiBand, setEgitimSuresiBand] = useState<string>('all');
  const [minMemnuniyet, setMinMemnuniyet] = useState<string>('all');
  const [suregenFaaliyet, setSuregenFaaliyet] = useState<string>('all');
  const [baslangicYili, setBaslangicYili] = useState<string>('all');
  const [faaliyetAciklamasi, setFaaliyetAciklamasi] = useState<string>('');

  const [showAllFilters, setShowAllFilters] = useState(false);
  const [mapResetSignal, setMapResetSignal] = useState(0);
  const [hoveredProvId, setHoveredProvId] = useState<string | null>(null);
  const [selectedActivity, setSelectedActivity] = useState<AkademiFaaliyetRecord | null>(null);

  const apiStatus = useApiLoadingStatus();
  const mapAvailable =
    hasGoogleMapsApiKey() &&
    apiStatus !== APILoadingStatus.FAILED &&
    apiStatus !== APILoadingStatus.AUTH_FAILURE;

  const uniqueCountries = useMemo(
    () => Array.from(new Set(AKADEMI_FAALIYET_RECORDS.map((r) => r.ulke))),
    []
  );

  const uniqueProvinces = useMemo(() => {
    const names = new Set(TURKEY_PROVINCES.map((p) => p.name));
    AKADEMI_FAALIYET_RECORDS.forEach((r) => names.add(r.il));
    return Array.from(names).sort((a, b) => a.localeCompare(b, 'tr'));
  }, []);

  const availableDistricts = useMemo(() => {
    if (il !== 'all') {
      const provObj = TURKEY_PROVINCES.find((p) => p.name === il);
      const fromMap = provObj ? PROVINCE_DISTRICTS_MAP[provObj.id] || [] : [];
      const fromRecords = AKADEMI_FAALIYET_RECORDS.filter((r) => r.il === il).map((r) => r.ilce);
      return Array.from(new Set([...fromMap, ...fromRecords])).sort((a, b) =>
        a.localeCompare(b, 'tr')
      );
    }
    return Array.from(new Set(AKADEMI_FAALIYET_RECORDS.map((r) => r.ilce))).sort((a, b) =>
      a.localeCompare(b, 'tr')
    );
  }, [il]);

  const uniquePrograms = useMemo(
    () => Array.from(new Set(AKADEMI_FAALIYET_RECORDS.map((r) => r.egitimProgrami))),
    []
  );

  // Reset ilçe when il changes if current ilçe is not in list
  useEffect(() => {
    if (ilce !== 'all' && !availableDistricts.includes(ilce)) {
      setIlce('all');
    }
  }, [il, ilce, availableDistricts]);

  // Filtered records across all 20 filters
  const filteredRecords = useMemo(() => {
    return AKADEMI_FAALIYET_RECORDS.filter((r) => {
      if (ulke !== 'all' && r.ulke !== ulke) return false;
      if (il !== 'all' && r.il !== il) return false;
      if (ilce !== 'all' && r.ilce !== ilce) return false;
      if (egitimTarihi && !r.egitimTarihi.startsWith(egitimTarihi)) return false;
      if (anaKategori !== 'all' && r.anaKategori !== anaKategori) return false;
      if (altKategori !== 'all' && r.altKategori !== altKategori) return false;
      if (egitimTuru !== 'all' && r.egitimTuru !== egitimTuru) return false;
      if (egitimProgrami !== 'all' && r.egitimProgrami !== egitimProgrami) return false;
      if (
        egitimKonusu.trim() &&
        !r.egitimKonusu.toLowerCase().includes(egitimKonusu.trim().toLowerCase())
      ) {
        return false;
      }
      if (
        kurumAdi.trim() &&
        !r.kurumAdi.toLowerCase().includes(kurumAdi.trim().toLowerCase())
      ) {
        return false;
      }
      if (katilimciProfili !== 'all' && r.katilimciProfili !== katilimciProfili) return false;
      if (katilimciYasGrubu !== 'all' && r.katilimciYasGrubu !== katilimciYasGrubu) return false;
      if (dezavantajliGrup !== 'all' && r.dezavantajliGrup !== dezavantajliGrup) return false;
      if (minEgitimSayisi !== 'all' && r.egitimSayisi < Number(minEgitimSayisi)) return false;
      if (minUlasilanKisi !== 'all' && r.ulasilanKisiSayisi < Number(minUlasilanKisi)) return false;
      if (egitimSuresiBand === '1-4' && r.egitimSuresiSaat > 4) return false;
      if (egitimSuresiBand === '5-16' && (r.egitimSuresiSaat < 5 || r.egitimSuresiSaat > 16))
        return false;
      if (egitimSuresiBand === '17-64' && r.egitimSuresiSaat < 17) return false;
      if (minMemnuniyet !== 'all' && r.memnuniyetOrani < Number(minMemnuniyet)) return false;
      if (suregenFaaliyet === 'evet' && !r.suregenFaaliyet) return false;
      if (suregenFaaliyet === 'hayir' && r.suregenFaaliyet) return false;
      if (baslangicYili !== 'all' && r.baslangicYili !== Number(baslangicYili)) return false;
      if (
        faaliyetAciklamasi.trim() &&
        !r.faaliyetAciklamasi.toLowerCase().includes(faaliyetAciklamasi.trim().toLowerCase()) &&
        !r.egitimKonusu.toLowerCase().includes(faaliyetAciklamasi.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [
    ulke,
    il,
    ilce,
    egitimTarihi,
    anaKategori,
    altKategori,
    egitimTuru,
    egitimProgrami,
    egitimKonusu,
    kurumAdi,
    katilimciProfili,
    katilimciYasGrubu,
    dezavantajliGrup,
    minEgitimSayisi,
    minUlasilanKisi,
    egitimSuresiBand,
    minMemnuniyet,
    suregenFaaliyet,
    baslangicYili,
    faaliyetAciklamasi,
  ]);

  // Core KPI Aggregates matching rows 2, 3, 4 in image_8f77edb1.png
  const kpiMetrics = useMemo(() => {
    const toplamFaaliyet = filteredRecords.reduce((s, r) => s + r.egitimSayisi, 0);
    const ulasilanKisi = filteredRecords.reduce((s, r) => s + r.ulasilanKisiSayisi, 0);
    const benzersizKurum = new Set(filteredRecords.map((r) => r.kurumAdi)).size;
    const ilSayisi = new Set(filteredRecords.map((r) => r.il)).size;
    return {
      toplamFaaliyet,
      kayitSayisi: filteredRecords.length,
      ulasilanKisi,
      benzersizKurum,
      ilSayisi,
    };
  }, [filteredRecords]);

  // Row 5: Yıllara Göre Geçmiş (Her yıl için eğitim sayısı ve ulaşılan kişi sayısı)
  const yearlyHistory = useMemo(() => {
    const map = new Map<number, { year: number; egitimSayisi: number; ulasilanKisi: number; kurumSayisi: Set<string> }>();
    ALL_YEARS.forEach((y) =>
      map.set(y, { year: y, egitimSayisi: 0, ulasilanKisi: 0, kurumSayisi: new Set() })
    );
    for (const r of filteredRecords) {
      const y = r.baslangicYili;
      const entry = map.get(y) || {
        year: y,
        egitimSayisi: 0,
        ulasilanKisi: 0,
        kurumSayisi: new Set<string>(),
      };
      entry.egitimSayisi += r.egitimSayisi;
      entry.ulasilanKisi += r.ulasilanKisiSayisi;
      entry.kurumSayisi.add(r.kurumAdi);
      map.set(y, entry);
    }
    const rows = Array.from(map.values()).sort((a, b) => b.year - a.year);
    const maxKisi = Math.max(...rows.map((r) => r.ulasilanKisi), 1);
    const maxEgitim = Math.max(...rows.map((r) => r.egitimSayisi), 1);
    return { rows, maxKisi, maxEgitim };
  }, [filteredRecords]);

  // Map aggregation per province
  const mapProvinceSummaries = useMemo(() => {
    const map = new Map<
      string,
      {
        ilId: string;
        ilName: string;
        x: number;
        y: number;
        faaliyetSayisi: number;
        ulasilanKisi: number;
        kurumSayisi: number;
        records: AkademiFaaliyetRecord[];
      }
    >();

    for (const r of filteredRecords) {
      const provObj = TURKEY_PROVINCES.find((p) => p.id === r.ilId || p.name === r.il);
      const existing = map.get(r.ilId);
      if (existing) {
        existing.faaliyetSayisi += r.egitimSayisi;
        existing.ulasilanKisi += r.ulasilanKisiSayisi;
        existing.records.push(r);
        existing.kurumSayisi = new Set(existing.records.map((x) => x.kurumAdi)).size;
      } else {
        map.set(r.ilId, {
          ilId: r.ilId,
          ilName: r.il,
          x: provObj?.coordinates.x ?? 50,
          y: provObj?.coordinates.y ?? 50,
          faaliyetSayisi: r.egitimSayisi,
          ulasilanKisi: r.ulasilanKisiSayisi,
          kurumSayisi: 1,
          records: [r],
        });
      }
    }
    return Array.from(map.values());
  }, [filteredRecords]);

  const selectedProvinceId = useMemo(() => {
    if (il === 'all') return null;
    const match = TURKEY_PROVINCES.find((p) => p.name === il);
    return match ? match.id : null;
  }, [il]);

  const activeFilterCount = useMemo(() => {
    let c = 0;
    if (ulke !== 'all') c++;
    if (il !== 'all') c++;
    if (ilce !== 'all') c++;
    if (egitimTarihi) c++;
    if (anaKategori !== 'all') c++;
    if (altKategori !== 'all') c++;
    if (egitimTuru !== 'all') c++;
    if (egitimProgrami !== 'all') c++;
    if (egitimKonusu.trim()) c++;
    if (kurumAdi.trim()) c++;
    if (katilimciProfili !== 'all') c++;
    if (katilimciYasGrubu !== 'all') c++;
    if (dezavantajliGrup !== 'all') c++;
    if (minEgitimSayisi !== 'all') c++;
    if (minUlasilanKisi !== 'all') c++;
    if (egitimSuresiBand !== 'all') c++;
    if (minMemnuniyet !== 'all') c++;
    if (suregenFaaliyet !== 'all') c++;
    if (baslangicYili !== 'all') c++;
    if (faaliyetAciklamasi.trim()) c++;
    return c;
  }, [
    ulke,
    il,
    ilce,
    egitimTarihi,
    anaKategori,
    altKategori,
    egitimTuru,
    egitimProgrami,
    egitimKonusu,
    kurumAdi,
    katilimciProfili,
    katilimciYasGrubu,
    dezavantajliGrup,
    minEgitimSayisi,
    minUlasilanKisi,
    egitimSuresiBand,
    minMemnuniyet,
    suregenFaaliyet,
    baslangicYili,
    faaliyetAciklamasi,
  ]);

  const resetAllFilters = () => {
    setUlke('all');
    setIl('all');
    setIlce('all');
    setEgitimTarihi('');
    setAnaKategori('all');
    setAltKategori('all');
    setEgitimTuru('all');
    setEgitimProgrami('all');
    setEgitimKonusu('');
    setKurumAdi('');
    setKatilimciProfili('all');
    setKatilimciYasGrubu('all');
    setDezavantajliGrup('all');
    setMinEgitimSayisi('all');
    setMinUlasilanKisi('all');
    setEgitimSuresiBand('all');
    setMinMemnuniyet('all');
    setSuregenFaaliyet('all');
    setBaslangicYili('all');
    setFaaliyetAciklamasi('');
    setMapResetSignal((s) => s + 1);
  };

  const hoveredSummary = hoveredProvId
    ? mapProvinceSummaries.find((p) => p.ilId === hoveredProvId) || null
    : null;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-bold text-emerald-700">Yeşilay Akademi</span>
            <span aria-hidden="true">·</span>
            <span>Faaliyet Görüntüleme</span>
            <span aria-hidden="true">·</span>
            <span>Türkiye Haritası & 20 Kriterli Analiz</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight mt-1">
            Akademi Faaliyet Görüntüleme — Türkiye Haritası & Yıllara Göre Etki
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Harita üzerinden il seçerek veya 20 kapsamlı faaliyet filtresini kullanarak toplam faaliyet, ulaşılan kişi, benzersiz kurum ve yıllık geçmiş verilerini inceleyin
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {il !== 'all' && (
            <button
              type="button"
              onClick={() => {
                setIl('all');
                setIlce('all');
                setMapResetSignal((s) => s + 1);
              }}
              className="btn btn-outline-yesilay btn-sm px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Türkiye Haritasına Dön</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowAllFilters((p) => !p)}
            className="btn btn-yesilay btn-sm px-3.5 py-1.5 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Tüm Filtreler (20 Alan)</span>
            {activeFilterCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 rounded bg-white/20 text-white text-[10px] tabular-nums">
                {activeFilterCount}
              </span>
            )}
            {showAllFilters ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* 1. FİLTRELER PANELİ (20 exact fields) */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-emerald-700" />
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">
              Faaliyet Filtreleri
            </h3>
            <span className="text-[11px] text-slate-500">
              (20 standart faaliyet görüntüleme kriteri)
            </span>
          </div>
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-xs font-bold text-rose-700 hover:text-rose-800 inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Tümünü Temizle ({activeFilterCount})</span>
            </button>
          )}
        </div>

        {/* Always-Visible Primary Filters (8 core fields) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3.5 text-xs">
          <div>
            <label className="text-[11px] font-bold text-slate-600 mb-1 block">Ülke</label>
            <select
              value={ulke}
              onChange={(e) => setUlke(e.target.value)}
              className="form-select form-select-sm form-select-yesilay text-xs"
            >
              <option value="all">Tüm Ülkeler ({uniqueCountries.length})</option>
              {uniqueCountries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 mb-1 block">İl</label>
            <select
              value={il}
              onChange={(e) => setIl(e.target.value)}
              className="form-select form-select-sm form-select-yesilay text-xs"
            >
              <option value="all">Tüm İller (81 İl + KKTC)</option>
              {uniqueProvinces.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 mb-1 block">İlçe</label>
            <select
              value={ilce}
              onChange={(e) => setIlce(e.target.value)}
              className="form-select form-select-sm form-select-yesilay text-xs"
            >
              <option value="all">Tüm İlçeler ({availableDistricts.length})</option>
              {availableDistricts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 mb-1 block">Eğitim Türü</label>
            <select
              value={egitimTuru}
              onChange={(e) => setEgitimTuru(e.target.value)}
              className="form-select form-select-sm form-select-yesilay text-xs"
            >
              <option value="all">Tüm Eğitim Türleri (5)</option>
              {AKADEMI_EGITIM_TURLERI.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 mb-1 block">Ana Kategori</label>
            <select
              value={anaKategori}
              onChange={(e) => setAnaKategori(e.target.value)}
              className="form-select form-select-sm form-select-yesilay text-xs"
            >
              <option value="all">Tüm Ana Kategoriler</option>
              {ANA_KATEGORILER.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 mb-1 block">
              Faaliyet Başlangıç Yılı
            </label>
            <select
              value={baslangicYili}
              onChange={(e) => setBaslangicYili(e.target.value)}
              className="form-select form-select-sm form-select-yesilay text-xs"
            >
              <option value="all">Tüm Yıllar (2021–2026)</option>
              {ALL_YEARS.map((y) => (
                <option key={y} value={String(y)}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 mb-1 block">Kurum Adı</label>
            <div className="relative">
              <input
                type="text"
                value={kurumAdi}
                onChange={(e) => setKurumAdi(e.target.value)}
                placeholder="Kurum adı ile ara..."
                className="form-control form-control-sm form-control-yesilay pl-8 text-xs"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 mb-1 block">
              Faaliyet Açıklaması
            </label>
            <div className="relative">
              <input
                type="text"
                value={faaliyetAciklamasi}
                onChange={(e) => setFaaliyetAciklamasi(e.target.value)}
                placeholder="Açıklama içeriğinde ara..."
                className="form-control form-control-sm form-control-yesilay pl-8 text-xs"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
            </div>
          </div>
        </div>

        {/* Remaining 12 Filters (Expandable so all 20 filters are interactive) */}
        {showAllFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3.5 mt-3.5 border-t border-slate-100 text-xs">
            <div>
              <label className="text-[11px] font-bold text-slate-600 mb-1 block">Eğitim Tarihi</label>
              <input
                type="month"
                value={egitimTarihi}
                onChange={(e) => setEgitimTarihi(e.target.value)}
                className="form-control form-control-sm form-control-yesilay text-xs"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 mb-1 block">Alt Kategori</label>
              <select
                value={altKategori}
                onChange={(e) => setAltKategori(e.target.value)}
                className="form-select form-select-sm form-select-yesilay text-xs"
              >
                <option value="all">Tüm Alt Kategoriler</option>
                {ALT_KATEGORILER.map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 mb-1 block">Eğitim Programı</label>
              <select
                value={egitimProgrami}
                onChange={(e) => setEgitimProgrami(e.target.value)}
                className="form-select form-select-sm form-select-yesilay text-xs"
              >
                <option value="all">Tüm Programlar ({uniquePrograms.length})</option>
                {uniquePrograms.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 mb-1 block">Eğitim Konusu</label>
              <input
                type="text"
                value={egitimKonusu}
                onChange={(e) => setEgitimKonusu(e.target.value)}
                placeholder="Eğitim konusu ara..."
                className="form-control form-control-sm form-control-yesilay text-xs"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 mb-1 block">
                Katılımcı Profili
              </label>
              <select
                value={katilimciProfili}
                onChange={(e) => setKatilimciProfili(e.target.value)}
                className="form-select form-select-sm form-select-yesilay text-xs"
              >
                <option value="all">Tüm Profiller (5)</option>
                {AKADEMI_KATILIMCI_PROFILLERI.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 mb-1 block">
                Katılımcı Yaş Grubu
              </label>
              <select
                value={katilimciYasGrubu}
                onChange={(e) => setKatilimciYasGrubu(e.target.value)}
                className="form-select form-select-sm form-select-yesilay text-xs"
              >
                <option value="all">Tüm Yaş Grupları</option>
                {YAS_GRUPLARI.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 mb-1 block">
                Eğitim Dezavantajlı Gruplara Verildi mi?
              </label>
              <select
                value={dezavantajliGrup}
                onChange={(e) => setDezavantajliGrup(e.target.value)}
                className="form-select form-select-sm form-select-yesilay text-xs"
              >
                <option value="all">Tümü (10 Seçenek)</option>
                {AKADEMI_DEZAVANTAJLI_GRUPLAR.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 mb-1 block">Eğitim Sayısı</label>
              <select
                value={minEgitimSayisi}
                onChange={(e) => setMinEgitimSayisi(e.target.value)}
                className="form-select form-select-sm form-select-yesilay text-xs"
              >
                <option value="all">Tümü</option>
                <option value="5">5+ Eğitim</option>
                <option value="10">10+ Eğitim</option>
                <option value="15">15+ Eğitim</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 mb-1 block">
                Ulaşılan Kişi Sayısı
              </label>
              <select
                value={minUlasilanKisi}
                onChange={(e) => setMinUlasilanKisi(e.target.value)}
                className="form-select form-select-sm form-select-yesilay text-xs"
              >
                <option value="all">Tümü</option>
                <option value="300">300+ Kişi</option>
                <option value="1000">1.000+ Kişi</option>
                <option value="2000">2.000+ Kişi</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 mb-1 block">Eğitim Süresi</label>
              <select
                value={egitimSuresiBand}
                onChange={(e) => setEgitimSuresiBand(e.target.value)}
                className="form-select form-select-sm form-select-yesilay text-xs"
              >
                <option value="all">Tüm Süreler (1–64 saat)</option>
                <option value="1-4">1 – 4 saat</option>
                <option value="5-16">5 – 16 saat</option>
                <option value="17-64">17 – 64 saat</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 mb-1 block">
                Eğitim Memnuniyet Oranı
              </label>
              <select
                value={minMemnuniyet}
                onChange={(e) => setMinMemnuniyet(e.target.value)}
                className="form-select form-select-sm form-select-yesilay text-xs"
              >
                <option value="all">Tümü (%0 – %100)</option>
                <option value="90">%90 ve üzeri</option>
                <option value="95">%95 ve üzeri</option>
                <option value="98">%98 ve üzeri</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 mb-1 block">
                Süreğen Faaliyet
              </label>
              <select
                value={suregenFaaliyet}
                onChange={(e) => setSuregenFaaliyet(e.target.value)}
                className="form-select form-select-sm form-select-yesilay text-xs"
              >
                <option value="all">Tümü</option>
                <option value="evet">Evet (Süreğen Faaliyet)</option>
                <option value="hayir">Hayır (Tekil Dönem)</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* 2, 3, 4. KPI CARDS: Toplam Faaliyet, Ulaşılan Kişi, Çalışılan Benzersiz Kurum */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold text-slate-600">Toplam Faaliyet</span>
            <Activity className="w-4 h-4 text-emerald-700" />
          </div>
          <p className="text-3xl font-extrabold text-[#00473e] mt-2 tabular-nums">
            {kpiMetrics.toplamFaaliyet.toLocaleString('tr-TR')}
          </p>
          <span className="text-xs text-slate-500 mt-1 block">
            Seçili filtrelerdeki toplam faaliyet sayısı ({kpiMetrics.kayitSayisi} program kaydı)
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold text-slate-600">Ulaşılan Kişi</span>
            <Users className="w-4 h-4 text-teal-700" />
          </div>
          <p className="text-3xl font-extrabold text-teal-800 mt-2 tabular-nums">
            {kpiMetrics.ulasilanKisi.toLocaleString('tr-TR')}
          </p>
          <span className="text-xs text-slate-500 mt-1 block">
            Seçili filtrelerdeki katılım toplamı
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold text-slate-600">Çalışılan Benzersiz Kurum</span>
            <Building2 className="w-4 h-4 text-blue-700" />
          </div>
          <p className="text-3xl font-extrabold text-blue-800 mt-2 tabular-nums">
            {kpiMetrics.benzersizKurum.toLocaleString('tr-TR')}
          </p>
          <span className="text-xs text-slate-500 mt-1 block">
            Seçili filtrelerdeki farklı kurum sayısı ({kpiMetrics.ilSayisi} ilde)
          </span>
        </div>
      </div>

      {/* TURKEY MAP + 5. YILLARA GÖRE GEÇMİŞ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left 8 Cols: Interactive Turkey Map */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-700" />
              <h3 className="text-sm font-bold text-slate-900">
                Türkiye Geneli Akademi Faaliyet Haritası
              </h3>
              <span className="text-xs text-slate-400">·</span>
              <span className="text-xs text-slate-600 font-medium tabular-nums">
                {mapProvinceSummaries.length} aktif yerleşke noktası
              </span>
            </div>

            {il !== 'all' && (
              <div className="flex items-center gap-2 text-xs">
                <span className="font-bold text-[#00473e]">Odaklı İl: {il}</span>
                <button
                  type="button"
                  onClick={() => {
                    setIl('all');
                    setIlce('all');
                    setMapResetSignal((s) => s + 1);
                  }}
                  className="text-slate-500 hover:text-slate-900 underline cursor-pointer"
                >
                  Tüm Türkiye
                </button>
              </div>
            )}
          </div>

          <div className="relative w-full h-[430px] bg-slate-100">
            {mapAvailable ? (
              <GoogleMap
                id="akademi-faaliyet-turkey-map"
                mapId="0123456789abcdef"
                defaultCenter={TURKEY_DEFAULT_CENTER}
                defaultZoom={TURKEY_DEFAULT_ZOOM}
                minZoom={4}
                maxZoom={14}
                gestureHandling="greedy"
                disableDefaultUI={false}
                mapTypeControl={false}
                streetViewControl={false}
                clickableIcons={false}
                style={{ width: '100%', height: '100%' }}
              >
                <AkademiMapCameraController
                  selectedProvinceId={selectedProvinceId}
                  resetSignal={mapResetSignal}
                />

                {mapProvinceSummaries.map((prov) => {
                  const coords = PROVINCE_GEO_COORDS[prov.ilId];
                  if (!coords) return null;
                  const isSelected = il === prov.ilName;
                  const isHovered = hoveredProvId === prov.ilId;

                  return (
                    <AdvancedMarker
                      key={prov.ilId}
                      position={coords}
                    >
                      <div
                        onMouseEnter={() => setHoveredProvId(prov.ilId)}
                        onMouseLeave={() => setHoveredProvId(null)}
                        onClick={() => {
                          setIl(isSelected ? 'all' : prov.ilName);
                          if (isSelected) setMapResetSignal((s) => s + 1);
                        }}
                        style={{ transform: 'translate(-50%, -50%)' }}
                        className="flex flex-col items-center cursor-pointer select-none"
                        title={`${prov.ilName}: ${prov.faaliyetSayisi} faaliyet, ${prov.ulasilanKisi.toLocaleString('tr-TR')} kişi`}
                      >
                        <div
                          className={`px-2 py-1 rounded-full border-2 font-bold text-[11px] tabular-nums shadow-md transition-transform ${
                            isSelected
                              ? 'bg-[#00473e] text-white border-amber-300 scale-110'
                              : isHovered
                              ? 'bg-emerald-700 text-white border-white scale-105'
                              : 'bg-white text-[#00473e] border-emerald-600'
                          }`}
                        >
                          {prov.ilName} · {prov.faaliyetSayisi}
                        </div>
                      </div>
                    </AdvancedMarker>
                  );
                })}
              </GoogleMap>
            ) : (
              /* Interactive Coordinate Map Fallback if Maps API key is missing */
              <div className="relative w-full h-full bg-[#edf5f0] overflow-hidden select-none p-4">
                <div className="text-xs font-semibold text-slate-600 mb-2 flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-emerald-700" />
                  <span>Türkiye İl Bazlı Akademi Faaliyet Dağılımı</span>
                </div>
                {mapProvinceSummaries.map((prov) => {
                  const isSelected = il === prov.ilName;
                  return (
                    <button
                      key={prov.ilId}
                      type="button"
                      onClick={() => setIl(isSelected ? 'all' : prov.ilName)}
                      onMouseEnter={() => setHoveredProvId(prov.ilId)}
                      onMouseLeave={() => setHoveredProvId(null)}
                      style={{ left: `${prov.x}%`, top: `${prov.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 px-2 py-1 rounded-full text-[10.5px] font-bold border shadow-xs transition-transform cursor-pointer whitespace-nowrap tabular-nums ${
                        isSelected
                          ? 'bg-[#00473e] text-white border-amber-300 z-20 scale-110'
                          : 'bg-white text-[#00473e] border-emerald-500 hover:bg-emerald-50 z-10'
                      }`}
                    >
                      {prov.ilName} ({prov.faaliyetSayisi})
                    </button>
                  );
                })}
              </div>
            )}

            {/* Floating Hover Summary Card */}
            {hoveredSummary && (
              <div className="hidden sm:block absolute bottom-3 left-3 z-20 bg-white/95 backdrop-blur-md rounded-xl border border-slate-200 shadow-lg p-3.5 text-xs min-w-[240px] pointer-events-none">
                <div className="font-bold text-slate-900">{hoveredSummary.ilName}</div>
                <div className="mt-1.5 space-y-1 text-[11px] text-slate-600">
                  <div className="flex justify-between gap-4">
                    <span>Toplam Faaliyet:</span>
                    <strong className="text-[#00473e] tabular-nums">
                      {hoveredSummary.faaliyetSayisi.toLocaleString('tr-TR')}
                    </strong>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Ulaşılan Kişi:</span>
                    <strong className="text-teal-800 tabular-nums">
                      {hoveredSummary.ulasilanKisi.toLocaleString('tr-TR')}
                    </strong>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Benzersiz Kurum:</span>
                    <strong className="text-blue-800 tabular-nums">
                      {hoveredSummary.kurumSayisi}
                    </strong>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right 4 Cols: 5. Yıllara Göre Geçmiş */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-emerald-700" />
                  <span>Yıllara Göre Geçmiş</span>
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Her yıl için eğitim sayısı ve ulaşılan kişi sayısı (filtrelemek için yıla tıklayın)
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {yearlyHistory.rows.map((row) => {
                const isYearSelected = baslangicYili === String(row.year);
                const kisiWidth = Math.round((row.ulasilanKisi / yearlyHistory.maxKisi) * 100);
                const egitimWidth = Math.round((row.egitimSayisi / yearlyHistory.maxEgitim) * 100);

                return (
                  <button
                    key={row.year}
                    type="button"
                    onClick={() =>
                      setBaslangicYili(isYearSelected ? 'all' : String(row.year))
                    }
                    className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                      isYearSelected
                        ? 'bg-emerald-50 border-emerald-400'
                        : 'bg-slate-50/70 border-slate-200/70 hover:bg-slate-100/80'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-extrabold text-slate-900 tabular-nums">
                        {row.year}
                      </span>
                      <div className="flex items-center gap-3 tabular-nums">
                        <span className="font-bold text-[#00473e]">
                          {row.egitimSayisi.toLocaleString('tr-TR')} eğitim
                        </span>
                        <span className="font-bold text-teal-700">
                          {row.ulasilanKisi.toLocaleString('tr-TR')} kişi
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="w-full h-1.5 bg-slate-200/70 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#00473e] rounded-full"
                          style={{ width: `${egitimWidth}%` }}
                        />
                      </div>
                      <div className="w-full h-1.5 bg-slate-200/70 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-teal-500 rounded-full"
                          style={{ width: `${kisiWidth}%` }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-1.5 rounded-full bg-[#00473e] inline-block" />
              Eğitim Sayısı
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-1.5 rounded-full bg-teal-500 inline-block" />
              Ulaşılan Kişi Sayısı
            </span>
          </div>
        </div>
      </div>

      {/* Filtered Activity Details Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Filtrelenen Akademi Faaliyetleri ({filteredRecords.length} Kayıt)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Faaliyet açıklamasını ve tüm kırılımları görüntülemek için satıra tıklayın
            </p>
          </div>
        </div>

        <div className="table-responsive rounded-xl border border-slate-200/80 mt-4 max-h-[500px]">
          <table className="table table-hover table-yesilay align-middle text-xs mb-0">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 sticky top-0 z-10">
              <tr>
                <th className="py-3 px-3 whitespace-nowrap">Ülke / İl / İlçe</th>
                <th className="py-3 px-3 whitespace-nowrap">Eğitim Tarihi</th>
                <th className="py-3 px-3 whitespace-nowrap">Ana / Alt Kategori</th>
                <th className="py-3 px-3 whitespace-nowrap">Eğitim Türü & Programı</th>
                <th className="py-3 px-3 whitespace-nowrap">Eğitim Konusu</th>
                <th className="py-3 px-3 whitespace-nowrap">Kurum Adı</th>
                <th className="py-3 px-3 whitespace-nowrap">Katılımcı Profili / Yaş Grubu</th>
                <th className="py-3 px-3 whitespace-nowrap">Dezavantajlı Grup</th>
                <th className="py-3 px-3 text-right whitespace-nowrap">Eğitim Sayısı</th>
                <th className="py-3 px-3 text-right whitespace-nowrap">Ulaşılan Kişi</th>
                <th className="py-3 px-3 text-right whitespace-nowrap">Süre / Memnuniyet</th>
                <th className="py-3 px-3 whitespace-nowrap">Süreğen / Başlangıç</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={12} className="py-10 text-center text-slate-400 font-semibold">
                    Seçili filtrelere uygun Akademi faaliyeti bulunamadı.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((r) => (
                  <tr
                    key={r.id}
                    onClick={() => setSelectedActivity(r)}
                    className="cursor-pointer"
                  >
                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="font-bold text-slate-900">
                        {r.il} / {r.ilce}
                      </div>
                      <div className="text-[10.5px] text-slate-500">{r.ulke}</div>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap tabular-nums text-slate-700">
                      {r.egitimTarihi.split('-').reverse().join('.')}
                    </td>
                    <td className="py-3 px-3 min-w-[170px]">
                      <div className="font-semibold text-slate-800">{r.anaKategori}</div>
                      <div className="text-[11px] text-slate-500">{r.altKategori}</div>
                    </td>
                    <td className="py-3 px-3 min-w-[190px]">
                      <div className="font-semibold text-[#00473e]">{r.egitimTuru}</div>
                      <div className="text-[11px] text-slate-500">{r.egitimProgrami}</div>
                    </td>
                    <td className="py-3 px-3 min-w-[200px]">
                      <div className="font-semibold text-slate-900 leading-snug">
                        {r.egitimKonusu}
                      </div>
                    </td>
                    <td className="py-3 px-3 min-w-[180px] text-slate-700 font-medium">
                      {r.kurumAdi}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="font-medium text-slate-800">{r.katilimciProfili}</div>
                      <div className="text-[11px] text-slate-500">{r.katilimciYasGrubu}</div>
                    </td>
                    <td className="py-3 px-3 min-w-[170px]">
                      <span
                        className={
                          r.dezavantajliGrup === 'Verilmemiştir'
                            ? 'text-slate-500'
                            : 'font-semibold text-amber-800'
                        }
                      >
                        {r.dezavantajliGrup}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right font-extrabold text-[#00473e] tabular-nums whitespace-nowrap">
                      {r.egitimSayisi.toLocaleString('tr-TR')}
                    </td>
                    <td className="py-3 px-3 text-right font-extrabold text-teal-800 tabular-nums whitespace-nowrap">
                      {r.ulasilanKisiSayisi.toLocaleString('tr-TR')}
                    </td>
                    <td className="py-3 px-3 text-right whitespace-nowrap tabular-nums">
                      <div className="font-semibold text-slate-800">{r.egitimSuresiSaat} saat</div>
                      <div className="text-[11px] font-bold text-emerald-700">
                        %{r.memnuniyetOrani}
                      </div>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="font-semibold text-slate-800">
                        {r.suregenFaaliyet ? 'Süreğen' : 'Tekil'}
                      </div>
                      <div className="text-[11px] text-slate-500 tabular-nums">
                        Başlangıç: {r.baslangicYili}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            {filteredRecords.length > 0 && (
              <tfoot className="bg-emerald-50/75 border-t-2 border-emerald-200 font-black text-slate-900 sticky bottom-0">
                <tr>
                  <td colSpan={8} className="py-3 px-3 text-emerald-950">
                    TOPLAM ({kpiMetrics.benzersizKurum} Benzersiz Kurum · {filteredRecords.length} Faaliyet Kaydı)
                  </td>
                  <td className="py-3 px-3 text-right text-[#00473e] tabular-nums">
                    {kpiMetrics.toplamFaaliyet.toLocaleString('tr-TR')}
                  </td>
                  <td className="py-3 px-3 text-right text-teal-800 tabular-nums">
                    {kpiMetrics.ulasilanKisi.toLocaleString('tr-TR')}
                  </td>
                  <td colSpan={2} className="py-3 px-3 text-right text-slate-600 font-semibold">
                    Detay için satıra tıklayın
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>

      {/* Activity Detail Modal (Full 20 attributes + Faaliyet Açıklaması) */}
      {selectedActivity && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full p-6 border border-slate-200 max-h-[90dvh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <div className="text-xs font-mono text-slate-500">{selectedActivity.id}</div>
                <h4 className="text-base font-bold text-slate-900 mt-0.5">
                  {selectedActivity.egitimKonusu}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedActivity(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="font-bold text-slate-700 mb-1">Faaliyet Açıklaması</div>
                <p className="text-slate-700 leading-relaxed">
                  {selectedActivity.faaliyetAciklamasi}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-xl border border-slate-200/70 space-y-1.5">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Ülke / İl / İlçe:</span>
                    <strong className="text-slate-900 text-right">
                      {selectedActivity.ulke} · {selectedActivity.il} / {selectedActivity.ilce}
                    </strong>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Eğitim Tarihi:</span>
                    <strong className="tabular-nums">
                      {selectedActivity.egitimTarihi.split('-').reverse().join('.')}
                    </strong>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Ana Kategori:</span>
                    <strong>{selectedActivity.anaKategori}</strong>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Alt Kategori:</span>
                    <strong>{selectedActivity.altKategori}</strong>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Eğitim Türü:</span>
                    <strong>{selectedActivity.egitimTuru}</strong>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Eğitim Programı:</span>
                    <strong className="text-right">{selectedActivity.egitimProgrami}</strong>
                  </div>
                </div>

                <div className="p-3 rounded-xl border border-slate-200/70 space-y-1.5">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Kurum Adı:</span>
                    <strong className="text-right">{selectedActivity.kurumAdi}</strong>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Katılımcı Profili:</span>
                    <strong>{selectedActivity.katilimciProfili}</strong>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Katılımcı Yaş Grubu:</span>
                    <strong>{selectedActivity.katilimciYasGrubu}</strong>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Dezavantajlı Grup:</span>
                    <strong className="text-right">{selectedActivity.dezavantajliGrup}</strong>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Eğitim Sayısı / Kişi:</span>
                    <strong className="tabular-nums text-[#00473e]">
                      {selectedActivity.egitimSayisi} eğitim ·{' '}
                      {selectedActivity.ulasilanKisiSayisi.toLocaleString('tr-TR')} kişi
                    </strong>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Süre / Memnuniyet / Süreğen:</span>
                    <strong className="tabular-nums">
                      {selectedActivity.egitimSuresiSaat} saat · %{selectedActivity.memnuniyetOrani} ·{' '}
                      {selectedActivity.suregenFaaliyet ? 'Süreğen' : 'Tekil'} ({selectedActivity.baslangicYili})
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 text-right">
              <button
                type="button"
                onClick={() => setSelectedActivity(null)}
                className="btn btn-yesilay btn-sm px-4 py-1.5 text-xs font-bold"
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
