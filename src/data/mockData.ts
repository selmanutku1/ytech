import { ChartSegment, CompanyMetric, PersonnelRecord, ProtocolRecord, ProvinceData, CampCenter } from '../types';

export const SUMMARY_STATS = {
  tumu: { count: 245, label: 'Tümü', change: '+12%', color: '#10b981' },
  sube: { count: 120, label: 'Şube', change: '+4%', color: '#d946ef' },
  yedam: { count: 114, label: 'YEDAM', change: '+8%', color: '#8b5cf6' },
  rehab: { count: 3, label: 'REHAB', change: 'Sabit', color: '#f97316' },
  genclik: { count: 6, label: 'Gençlik Merkezleri', change: '+2', color: '#6366f1' },
  kamp: { count: 2, label: 'Kamp Merkezleri', change: '2 Tesis', color: '#0d9488' },
  tasinmaz: { count: 243, label: 'Taşınmazlar', change: '+15', color: '#3b82f6' },
};

// Donut chart datasets matching Screenshot 2
export const FIRMA_DAGILIMI: ChartSegment[] = [
  { label: 'TÜRKİYE YEŞİLAY VAKFI', value: 848, color: '#475569' },
  { label: 'TÜRKİYE YEŞİLAY CEMİYETİ', value: 249, color: '#a855f7' },
  { label: 'YEŞİLAY DANIŞMANLIK VE PAZARLAMA A.Ş.', value: 112, color: '#8b5cf6' },
  { label: 'YEŞİLAY SPOR A.Ş.', value: 78, color: '#0284c7' },
  { label: 'YEŞİLAY TEKNOLOJİ A.Ş.', value: 69, color: '#10b981' },
];

export const OGRENIM_DURUMU: ChartSegment[] = [
  { label: 'Tanımsız', value: 704, color: '#9333ea' },
  { label: 'LİSANS', value: 183, color: '#db2777' },
  { label: 'YÜKSEK LİSANS', value: 180, color: '#6366f1' },
  { label: 'ÖN LİSANS', value: 95, color: '#06b6d4' },
  { label: 'AÖF LİSANS', value: 74, color: '#10b981' },
  { label: 'DOKTORA', value: 20, color: '#f97316' },
];

export const CINSIYET_DAGILIMI: ChartSegment[] = [
  { label: 'Kadın', value: 782, color: '#ec4899' },
  { label: 'Erkek', value: 574, color: '#3b82f6' },
];

export const MEDENI_DURUM: ChartSegment[] = [
  { label: 'Tanımsız', value: 522, color: '#3b82f6' },
  { label: 'Evli', value: 498, color: '#10b981' },
  { label: 'Bekar', value: 336, color: '#f59e0b' },
];

// Detaylı Kamp Merkezleri Verisi (Düzce Yaylagöl Uluslararası Kamp Merkezi & Osmaniye Kamp Merkezi)
export const CAMP_CENTERS: CampCenter[] = [
  {
    id: 'duzce_yaylagol',
    name: 'Düzce Yaylagöl Kamp Merkezi',
    fullName: 'Yeşilay Düzce Yaylagöl Uluslararası Kamp Merkezi',
    city: 'Düzce',
    district: 'Gölyaka / Yaylagöl Havzası',
    provinceId: 'duzce',
    plate: 81,
    capacity: 250,
    tentCapacity: 400,
    totalArea: '120.000 m² (120 Dönüm Orman & Tabiat Alanı)',
    type: 'Uluslararası Gençlik & Liderlik Kampı',
    status: 'Uluslararası Akrediteli · 4 Mevsim Aktif',
    koordinator: 'Ahmet Eren Yılmaz',
    iletisim: '0380 524 19 20 · yaylagol@yesilay.org.tr',
    adres: 'Yaylagöl Tabiat Alanı Mevkii, Gölyaka / DÜZCE',
    aciklama: 'Yeşilay’ın ulusal ve uluslararası ölçekte gençlik hareketine ev sahipliği yapan Düzce Yaylagöl Uluslararası Kamp Merkezi; 120 dönümlük doğal orman ve göl ekosistemi içinde kurulmuştur. Bağımlılıklardan arındırılmış sağlıklı yaşam bilincini güçlendirmek, gençlere doğa sporları, liderlik, takım ruhu, psikososyal dayanıklılık ve kültürlerarası diyalog becerileri kazandırmak amacıyla yılın dört mevsimi hizmet vermektedir.',
    badge: 'Uluslararası Akreditasyon',
    imageUrl: '/assets/aistudio/DJI_20260606185541_0187_D_f3f008ad.JPG',
    photos: [
      '/assets/aistudio/DJI_20260606185541_0187_D_f3f008ad.JPG',
      '/assets/aistudio/DJI_20260606204245_0195_D_3d51bb5c.JPG',
      '/assets/aistudio/DJI_20260606211919_0211_D_3ca35260.JPG'
    ],
    ozellikler: [
      '250 yataklı kış koşullarına dayanıklı akıllı ahşap konaklama tesisleri',
      '400 kişi kapasiteli gölgelikli çadır kamp platformu',
      'Göl kıyısı macera parkuru, zipline ve profesyonel tırmanma kulesi',
      'Uluslararası standartlarda oryantiring ve izcilik parkurları',
      'Geleneksel Türk okçuluğu poligonu ve açık hava amfi tiyatrosu (600 kişi)',
      'Kapalı atölyeler, STEM/Robotik istasyonu ve psikososyal sanat çadırı',
      'Tam teşekküllü revir, 7/24 hekim, paramedik ve ambulans noktası',
      'Organik tarım bahçesi, sera ve çevre-ekoloji öğrenme istasyonu'
    ],
    etkinlikler: [
      'Uluslararası Yeşilay Gençlik Liderliği Zirvesi',
      'Genç Yeşilay Üniversite Kulüpleri Gelişim Kampları',
      'Teknoloji ve Dijital Ekran Detoksu Doğa Kampları',
      'Trekking, Doğa Yürüyüşü ve Gece Oryantiring Yarışmaları',
      'Kişisel Gelişim, Münazara ve Akran Eğitimi Çalıştayları',
      'Geleneksel Kamp Ateşi, Müzik Dinletileri ve Açık Hava Sineması'
    ],
    donanimlar: [
      { label: 'Konaklama', desc: '250 Yataklı Modern Ahşap Bungalovlar + 400 Kişilik Çadır Kampüsü' },
      { label: 'Yemekhane & Kafe', desc: '600 Kişilik Cafe 1920 Konseptli Teraslı Doğa Yemekhanesi' },
      { label: 'Sağlık & Güvenlik', desc: '7/24 Doktor, Paramedik, Revir ve Akıllı Çevre Güvenlik Sistemi' },
      { label: 'Macera & Spor', desc: 'Zipline, Macera Parkı, Okçuluk, Voleybol ve Basketbol Sahaları' },
      { label: 'Eğitim Salonları', desc: '4 Adet 80 Kişilik Akıllı Etkileşimli Atölye ve Seminer Salonu' },
      { label: 'Amfi Tiyatro', desc: '600 Kişilik Doğal Taş Açık Hava Etkinlik ve Sahne Alanı' }
    ],
    donemler: [
      { ad: '2026 Bahar Genç Yeşilay Liderlik Kampı', tarih: '18-24 Mayıs 2026', kontenjan: 220, durum: 'Kayıtlar Açık' },
      { ad: 'Uluslararası Balkan & Kafkasya Gençlik Kampı', tarih: '08-15 Temmuz 2026', kontenjan: 250, durum: 'Kontenjan Dolmak Üzere' },
      { ad: 'TBM Lise Akran Eğitimi Doğa Kampı', tarih: '03-09 Ağustos 2026', kontenjan: 240, durum: 'Planlandı' },
      { ad: 'Güz Dönemi Teknoloji Detoksu Kampı', tarih: '14-20 Eylül 2026', kontenjan: 180, durum: 'Taslak' }
    ]
  },
  {
    id: 'osmaniye_kamp',
    name: 'Osmaniye Kamp Merkezi',
    fullName: 'Yeşilay Osmaniye Aslantaş Doğa ve Gençlik Kamp Merkezi',
    city: 'Osmaniye',
    district: 'Kadirli / Aslantaş Barajı & Milli Park Havzası',
    provinceId: 'osmaniye',
    plate: 80,
    capacity: 180,
    tentCapacity: 250,
    totalArea: '85.000 m² (Milli Park & Baraj Gölü Kıyısı)',
    type: 'Doğa Sporları, Su Sporları ve İzcilik Kampı',
    status: 'Dönemsel Kamplar Aktif',
    koordinator: 'Mehmet Ali Bozkurt',
    iletisim: '0328 814 19 20 · osmaniyekamp@yesilay.org.tr',
    adres: 'Aslantaş Milli Park Yolu, Kadirli / OSMANİYE',
    aciklama: 'Osmaniye Kadirli’de, Karatepe-Aslantaş Milli Parkı ile baraj gölünün kesiştiği doğa harikası bir vadi platosunda yer alan merkez; Çukurova ve Güneydoğu Anadolu başta olmak üzere tüm Türkiye’den gençlere doğa sporları, izcilik, kano ve durgun su eğitimleri, karakter inşası ve bağımsız yaşam felsefesi kazandırmaktadır.',
    badge: 'Milli Park & Su Sporları',
    ozellikler: [
      '180 yatak kapasiteli iklimlendirmeli konforlu gençlik konaklama blokları',
      '250 kişilik gölgelikli çadır kurma ve izci kamp platformları',
      'Aslantaş Baraj Gölü durgun su kano, kürek ve cankurtaran eğitim iskelesi',
      'Geleneksel okçuluk poligonu, bocce, dart ve tırmanış ağı sahaları',
      'Çok amaçlı sentetik çim futbol, voleybol ve basketbol sahaları',
      'Açık hava cep sineması ve gökyüzü astronomi gözlem tepesi',
      'Akdeniz maki ve orman bitki örtüsü botanik rotası ve çevre laboratuvarı',
      'Psikolojik danışmanlık, akran mentörlüğü ve grup terapi odaları'
    ],
    etkinlikler: [
      'Çukurova Bölgesel Gençlik ve Doğa Kampı',
      'İzcilik Temel Becerileri ve Hayatta Kalma (Survival) Atölyesi',
      'Kano ve Durgun Su Sporları Başlangıç Eğitimleri',
      'Yeşil Sahne Açık Hava Sanat, Tiyatro ve Şiir Akşamları',
      'Sağlıklı Beslenme, Spor ve Bağımsızlık Çalıştayları',
      'Karatepe-Aslantaş Tarih, Arkeoloji ve Doğa Keşif Yürüyüşleri'
    ],
    donanimlar: [
      { label: 'Konaklama', desc: '180 Yataklı Modern Odalar + 250 Kişilik Çadır Kamp Alanı' },
      { label: 'Su Sporları İskelesi', desc: 'Baraj Gölü Üzerinde 20 Kano ve Güvenlik Zodyak Botu İskelesi' },
      { label: 'Yemek ve Sosyal Alan', desc: '300 Kişilik Yemekhane ve Açık Doğa Kafe Alanı' },
      { label: 'Spor Tesisleri', desc: 'Sentetik Saha, Voleybol Kortu, Geleneksel Okçuluk Alanı' },
      { label: 'Atölye Çadırları', desc: '3 Adet Klimalı Grup Çalışma, Sanat ve Seminer Çadırı' },
      { label: 'Sağlık İstasyonu', desc: 'Sürekli İlk Yardım ve Sağlık Personeli Nöbet Birimi' }
    ],
    donemler: [
      { ad: 'Bahar Üniversite Gençlik Doğa & Kano Kampı', tarih: '22-27 Mayıs 2026', kontenjan: 160, durum: 'Kayıtlar Açık' },
      { ad: 'Çukurova Bölgesi Gençlik Spor Kampı', tarih: '12-17 Temmuz 2026', kontenjan: 180, durum: 'Planlandı' },
      { ad: 'Yeşilay İzcilik ve Doğa Yaz Kampı', tarih: '18-24 Ağustos 2026', kontenjan: 175, durum: 'Planlandı' },
      { ad: 'Gençlik Güz Kampı & Doğa Atölyesi', tarih: '20-25 Ekim 2026', kontenjan: 150, durum: 'Taslak' }
    ]
  }
];

// 81 Provinces data + coordinates for the Turkey SVG map
export const TURKEY_PROVINCES: ProvinceData[] = [
  {
    "id": "adana",
    "name": "Adana",
    "plate": 1,
    "region": "Akdeniz",
    "subeCount": 3,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 3,
    "total": 7,
    "coordinates": {
      "x": 49.5,
      "y": 66.5
    },
    "subeler": [
      {
        "name": "Adana Çukurova Şube Başkanlığı",
        "district": "Çukurova",
        "address": "Çukurova İlçe Merkezi, Adana",
        "phone": "0207 527 01 00",
        "baskan": "Çukurova Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Adana_Cukurova_Sube_1_e0261ecb.jpeg",
        "photos": [
          "/assets/aistudio/Adana_Cukurova_Sube_1_e0261ecb.jpeg"
        ]
      },
      {
        "name": "Adana Seyhan Şube Başkanlığı",
        "district": "Seyhan",
        "address": "Seyhan İlçe Merkezi, Adana",
        "phone": "0207 527 01 00",
        "baskan": "Seyhan Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Adana_Seyhan_Sube_1_d6a2e9a8.jpg",
        "photos": [
          "/assets/aistudio/Adana_Seyhan_Sube_1_d6a2e9a8.jpg"
        ]
      },
      {
        "name": "Adana Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Adana",
        "phone": "0207 527 01 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Adana_Sube_1_0a2315db.png",
        "photos": [
          "/assets/aistudio/Adana_Sube_1_0a2315db.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Adana YEDAM",
        "address": "İnönü Mah. Sağlık Cad. Adana",
        "uzmanSayisi": 4,
        "basvuruSayisi": 325
      }
    ]
  },
  {
    "id": "adiyaman",
    "name": "Adıyaman",
    "plate": 2,
    "region": "Güneydoğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 4,
    "total": 6,
    "coordinates": {
      "x": 63.5,
      "y": 60
    },
    "subeler": [
      {
        "name": "Adıyaman Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Adıyaman",
        "phone": "0214 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Adıyaman YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Adıyaman",
        "uzmanSayisi": 3,
        "basvuruSayisi": 256,
        "imageUrl": "/assets/aistudio/Adiyaman_YEDAM_1_a3c37b9b.png",
        "photos": [
          "/assets/aistudio/Adiyaman_YEDAM_1_a3c37b9b.png",
          "/assets/aistudio/Adiyaman_YEDAM_1_cf8b2ab1.jpeg"
        ]
      }
    ]
  },
  {
    "id": "afyonkarahisar",
    "name": "Afyonkarahisar",
    "plate": 3,
    "region": "Ege",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 5,
    "total": 7,
    "coordinates": {
      "x": 28,
      "y": 50
    },
    "subeler": [
      {
        "name": "Afyonkarahisar Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Afyonkarahisar",
        "phone": "0221 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Afyonkarahisar YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Afyonkarahisar",
        "uzmanSayisi": 3,
        "basvuruSayisi": 264,
        "imageUrl": "/assets/aistudio/Afyonkarahisar_YEDAM_1_f2a777d6.jpeg",
        "photos": [
          "/assets/aistudio/Afyonkarahisar_YEDAM_1_f2a777d6.jpeg"
        ]
      }
    ]
  },
  {
    "id": "agri",
    "name": "Ağrı",
    "plate": 4,
    "region": "Doğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 6,
    "total": 8,
    "coordinates": {
      "x": 86,
      "y": 37
    },
    "subeler": [
      {
        "name": "Ağrı Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Ağrı",
        "phone": "0228 527 04 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Agri_Sube_1_11a0cd2a.png",
        "photos": [
          "/assets/aistudio/Agri_Sube_1_11a0cd2a.png",
          "/assets/aistudio/Agri_Sube_1_19a978eb.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Ağrı YEDAM",
        "address": "İnönü Mah. Sağlık Cad. Ağrı",
        "uzmanSayisi": 4,
        "basvuruSayisi": 340
      }
    ]
  },
  {
    "id": "amasya",
    "name": "Amasya",
    "plate": 5,
    "region": "Karadeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 7,
    "total": 9,
    "coordinates": {
      "x": 52,
      "y": 27
    },
    "subeler": [
      {
        "name": "Amasya Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Amasya",
        "phone": "0235 527 05 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Amasya_Sube_1_0d219e54.jpeg",
        "photos": [
          "/assets/aistudio/Amasya_Sube_1_0d219e54.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Amasya YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Amasya",
        "uzmanSayisi": 3,
        "basvuruSayisi": 280,
        "imageUrl": "/assets/aistudio/Amasya_YEDAM_1_ff8ecff3.png",
        "photos": [
          "/assets/aistudio/Amasya_YEDAM_1_ff8ecff3.png"
        ]
      }
    ]
  },
  {
    "id": "ankara",
    "name": "Ankara",
    "plate": 6,
    "region": "İç Anadolu",
    "subeCount": 4,
    "yedamCount": 5,
    "rehapCount": 1,
    "genclikCount": 1,
    "tasinmazCount": 18,
    "total": 29,
    "coordinates": {
      "x": 38,
      "y": 37
    },
    "subeler": [
      {
        "name": "Ankara Altındağ Şube Başkanlığı",
        "district": "Altındağ",
        "address": "Altındağ İlçe Merkezi, Ankara",
        "phone": "0242 527 06 00",
        "baskan": "Altındağ Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Ankara_Altindag_Sube_1_13c1d7c5.png",
        "photos": [
          "/assets/aistudio/Ankara_Altindag_Sube_1_13c1d7c5.png",
          "/assets/aistudio/Ankara_Altindag_Sube_1_15ce08b8.jpeg"
        ]
      },
      {
        "name": "Ankara Çankaya Şube Başkanlığı",
        "district": "Çankaya",
        "address": "Çankaya İlçe Merkezi, Ankara",
        "phone": "0242 527 06 00",
        "baskan": "Çankaya Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Ankara_Cankaya_Sube_1_df55f255.png",
        "photos": [
          "/assets/aistudio/Ankara_Cankaya_Sube_1_df55f255.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Ankara Keçiören YEDAM",
        "district": "Keçiören",
        "address": "Keçiören Mah. Sağlık Sok. No:10, Ankara",
        "uzmanSayisi": 3,
        "basvuruSayisi": 288,
        "imageUrl": "/assets/aistudio/Ankara_Kecioren_YEDAM_1_e508afce.png",
        "photos": [
          "/assets/aistudio/Ankara_Kecioren_YEDAM_1_e508afce.png"
        ]
      },
      {
        "name": "Ankara Sincan YEDAM",
        "district": "Sincan",
        "address": "Sincan Mah. Sağlık Sok. No:15, Ankara",
        "uzmanSayisi": 4,
        "basvuruSayisi": 348,
        "imageUrl": "/assets/aistudio/Ankara_Sincan_YEDAM_1_2c58816d.png",
        "photos": [
          "/assets/aistudio/Ankara_Sincan_YEDAM_1_2c58816d.png"
        ]
      },
      {
        "name": "Ankara Yenimahalle YEDAM",
        "district": "Yenimahalle",
        "address": "Yenimahalle Mah. Sağlık Sok. No:20, Ankara",
        "uzmanSayisi": 5,
        "basvuruSayisi": 408,
        "imageUrl": "/assets/aistudio/Ankara_Yenimahalle_YEDAM_1_ae132e4d.png",
        "photos": [
          "/assets/aistudio/Ankara_Yenimahalle_YEDAM_1_ae132e4d.png"
        ]
      }
    ],
    "rehaplar": [
      {
        "name": "Ankara Yataklı Bağımlılık Rehabilitasyon Merkezi (REHAB)",
        "kapasite": 50,
        "doluluk": "%88"
      }
    ],
    "genclikler": [
      {
        "name": "Ankara Yeşilay Gençlik Merkezi",
        "gonulluSayisi": 340
      }
    ]
  },
  {
    "id": "antalya",
    "name": "Antalya",
    "plate": 7,
    "region": "Akdeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 2,
    "total": 4,
    "coordinates": {
      "x": 28.5,
      "y": 69
    },
    "subeler": [
      {
        "name": "Antalya Muratpaşa Şube Başkanlığı",
        "district": "Muratpaşa",
        "address": "Muratpaşa İlçe Merkezi, Antalya",
        "phone": "0249 527 07 00",
        "baskan": "Muratpaşa Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Antalya_Muratpasa_Sube_1_b346f4d0.jpeg",
        "photos": [
          "/assets/aistudio/Antalya_Muratpasa_Sube_1_b346f4d0.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Antalya YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Antalya",
        "uzmanSayisi": 3,
        "basvuruSayisi": 296,
        "imageUrl": "/assets/aistudio/Antalya_YEDAM_1_76835935.png",
        "photos": [
          "/assets/aistudio/Antalya_YEDAM_1_76835935.png"
        ]
      }
    ]
  },
  {
    "id": "artvin",
    "name": "Artvin",
    "plate": 8,
    "region": "Karadeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 3,
    "total": 5,
    "coordinates": {
      "x": 78,
      "y": 22
    },
    "subeler": [
      {
        "name": "Artvin Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Artvin",
        "phone": "0256 527 08 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Artvin_Sube_1_f3ac69fa.png",
        "photos": [
          "/assets/aistudio/Artvin_Sube_1_f3ac69fa.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Artvin YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Artvin",
        "uzmanSayisi": 3,
        "basvuruSayisi": 304,
        "imageUrl": "/assets/aistudio/Artvin_YEDAM_1_317dae5f.png",
        "photos": [
          "/assets/aistudio/Artvin_YEDAM_1_317dae5f.png"
        ]
      }
    ]
  },
  {
    "id": "aydin",
    "name": "Aydın",
    "plate": 9,
    "region": "Ege",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 4,
    "total": 6,
    "coordinates": {
      "x": 16.5,
      "y": 60
    },
    "subeler": [
      {
        "name": "Aydın Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Aydın",
        "phone": "0263 527 09 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Aydin_Sube_1_07b4b618.jpeg",
        "photos": [
          "/assets/aistudio/Aydin_Sube_1_07b4b618.jpeg",
          "/assets/aistudio/Aydin_Sube_1_0858e423.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Aydın YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Aydın",
        "uzmanSayisi": 3,
        "basvuruSayisi": 312,
        "imageUrl": "/assets/aistudio/Aydin_YEDAM_1_aca7079a.jpeg",
        "photos": [
          "/assets/aistudio/Aydin_YEDAM_1_aca7079a.jpeg"
        ]
      }
    ]
  },
  {
    "id": "balikesir",
    "name": "Balıkesir",
    "plate": 10,
    "region": "Marmara",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 5,
    "total": 7,
    "coordinates": {
      "x": 17.5,
      "y": 37
    },
    "subeler": [
      {
        "name": "Balıkesir Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Balıkesir",
        "phone": "0270 527 10 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Balikesir_Sube_1_7ddae8dd.png",
        "photos": [
          "/assets/aistudio/Balikesir_Sube_1_7ddae8dd.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Balıkesir YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Balıkesir",
        "uzmanSayisi": 3,
        "basvuruSayisi": 320,
        "imageUrl": "/assets/aistudio/Balikesir_YEDAM_1_1d3d6f6c.png",
        "photos": [
          "/assets/aistudio/Balikesir_YEDAM_1_1d3d6f6c.png"
        ]
      }
    ]
  },
  {
    "id": "bilecik",
    "name": "Bilecik",
    "plate": 11,
    "region": "Marmara",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 6,
    "total": 8,
    "coordinates": {
      "x": 25.5,
      "y": 34
    },
    "subeler": [
      {
        "name": "Bilecik Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Bilecik",
        "phone": "0277 527 11 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Bilecik_Sube_1_a8c6ce97.png",
        "photos": [
          "/assets/aistudio/Bilecik_Sube_1_a8c6ce97.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Bilecik YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Bilecik",
        "uzmanSayisi": 3,
        "basvuruSayisi": 328,
        "imageUrl": "/assets/aistudio/Bilecik_YEDAM_1_6d4ff6ca.png",
        "photos": [
          "/assets/aistudio/Bilecik_YEDAM_1_6d4ff6ca.png"
        ]
      }
    ]
  },
  {
    "id": "bingol",
    "name": "Bingöl",
    "plate": 12,
    "region": "Doğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 7,
    "total": 9,
    "coordinates": {
      "x": 74,
      "y": 43
    },
    "subeler": [
      {
        "name": "Bingöl Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Bingöl",
        "phone": "0284 527 12 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Bingol_Sube_1_49470b76.jpeg",
        "photos": [
          "/assets/aistudio/Bingol_Sube_1_49470b76.jpeg",
          "/assets/aistudio/Bingol_Sube_1_f9492ba5.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Bingöl YEDAM",
        "address": "İnönü Mah. Sağlık Cad. Bingöl",
        "uzmanSayisi": 4,
        "basvuruSayisi": 380
      }
    ]
  },
  {
    "id": "bitlis",
    "name": "Bitlis",
    "plate": 13,
    "region": "Doğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 8,
    "total": 10,
    "coordinates": {
      "x": 81.5,
      "y": 48
    },
    "subeler": [
      {
        "name": "Bitlis Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Bitlis",
        "phone": "0291 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Bitlis YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Bitlis",
        "uzmanSayisi": 3,
        "basvuruSayisi": 344,
        "imageUrl": "/assets/aistudio/Bitlis_YEDAM_1_0082f0d8.jpeg",
        "photos": [
          "/assets/aistudio/Bitlis_YEDAM_1_0082f0d8.jpeg",
          "/assets/aistudio/Bitlis_YEDAM_1_198bc428.png"
        ]
      }
    ]
  },
  {
    "id": "bolu",
    "name": "Bolu",
    "plate": 14,
    "region": "Karadeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 2,
    "total": 4,
    "coordinates": {
      "x": 33,
      "y": 31
    },
    "subeler": [
      {
        "name": "Bolu Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Bolu",
        "phone": "0298 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Bolu YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Bolu",
        "uzmanSayisi": 3,
        "basvuruSayisi": 352,
        "imageUrl": "/assets/aistudio/Bolu_YEDAM_1_2_a914304c.png",
        "photos": [
          "/assets/aistudio/Bolu_YEDAM_1_2_a914304c.png",
          "/assets/aistudio/Bolu_YEDAM_1_613f6908.png"
        ]
      }
    ]
  },
  {
    "id": "burdur",
    "name": "Burdur",
    "plate": 15,
    "region": "Akdeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 3,
    "total": 5,
    "coordinates": {
      "x": 25,
      "y": 62.5
    },
    "subeler": [
      {
        "name": "Burdur Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Burdur",
        "phone": "0305 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Burdur YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Burdur",
        "uzmanSayisi": 3,
        "basvuruSayisi": 360,
        "imageUrl": "/assets/aistudio/Burdur_YEDAM_1_2_a0f20f39.png",
        "photos": [
          "/assets/aistudio/Burdur_YEDAM_1_2_a0f20f39.png",
          "/assets/aistudio/Burdur_YEDAM_1_998b35ab.png"
        ]
      }
    ]
  },
  {
    "id": "bursa",
    "name": "Bursa",
    "plate": 16,
    "region": "Marmara",
    "subeCount": 2,
    "yedamCount": 1,
    "rehapCount": 1,
    "genclikCount": 1,
    "tasinmazCount": 4,
    "total": 9,
    "coordinates": {
      "x": 22.5,
      "y": 36.5
    },
    "subeler": [
      {
        "name": "Bursa Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Bursa",
        "phone": "0312 527 16 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Bursa_Sube_1_9605ecfa.png",
        "photos": [
          "/assets/aistudio/Bursa_Sube_1_9605ecfa.png"
        ]
      },
      {
        "name": "Bursa Yıldırım Şube Başkanlığı",
        "district": "Yıldırım",
        "address": "Yıldırım İlçe Merkezi, Bursa",
        "phone": "0312 527 16 00",
        "baskan": "Yıldırım Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Bursa_Yildirim_Sube_1_8a9071f7.png",
        "photos": [
          "/assets/aistudio/Bursa_Yildirim_Sube_1_8a9071f7.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Bursa YEDAM",
        "address": "İnönü Mah. Sağlık Cad. Bursa",
        "uzmanSayisi": 4,
        "basvuruSayisi": 400
      }
    ],
    "rehaplar": [
      {
        "name": "Bursa Yataklı Bağımlılık Rehabilitasyon Merkezi (REHAB)",
        "kapasite": 50,
        "doluluk": "%88"
      }
    ],
    "genclikler": [
      {
        "name": "Bursa Yeşilay Gençlik Merkezi",
        "gonulluSayisi": 340
      }
    ]
  },
  {
    "id": "canakkale",
    "name": "Çanakkale",
    "plate": 17,
    "region": "Marmara",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 5,
    "total": 7,
    "coordinates": {
      "x": 12,
      "y": 32
    },
    "subeler": [
      {
        "name": "Çanakkale Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Çanakkale",
        "phone": "0319 527 17 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Canakkale_Sube_1_7617c29e.png",
        "photos": [
          "/assets/aistudio/Canakkale_Sube_1_7617c29e.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Çanakkale YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Çanakkale",
        "uzmanSayisi": 3,
        "basvuruSayisi": 376,
        "imageUrl": "/assets/aistudio/Canakkale_YEDAM_1_a7aeb892.png",
        "photos": [
          "/assets/aistudio/Canakkale_YEDAM_1_a7aeb892.png"
        ]
      }
    ]
  },
  {
    "id": "cankiri",
    "name": "Çankırı",
    "plate": 18,
    "region": "İç Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 6,
    "total": 8,
    "coordinates": {
      "x": 40,
      "y": 30
    },
    "subeler": [
      {
        "name": "Çankırı Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Çankırı",
        "phone": "0326 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Çankırı YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Çankırı",
        "uzmanSayisi": 3,
        "basvuruSayisi": 384,
        "imageUrl": "/assets/aistudio/Cankiri_YEDAM_1_7a5ead31.jpeg",
        "photos": [
          "/assets/aistudio/Cankiri_YEDAM_1_7a5ead31.jpeg",
          "/assets/aistudio/Cankiri_YEDAM_1_d0ce34ce.png"
        ]
      }
    ]
  },
  {
    "id": "corum",
    "name": "Çorum",
    "plate": 19,
    "region": "Karadeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 7,
    "total": 9,
    "coordinates": {
      "x": 47,
      "y": 28
    },
    "subeler": [
      {
        "name": "Çorum Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Çorum",
        "phone": "0333 527 19 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Corum_Sube_1_5cb47c1f.jpeg",
        "photos": [
          "/assets/aistudio/Corum_Sube_1_5cb47c1f.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Çorum YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Çorum",
        "uzmanSayisi": 3,
        "basvuruSayisi": 392,
        "imageUrl": "/assets/aistudio/Corum_YEDAM_1_59a18660.jpeg",
        "photos": [
          "/assets/aistudio/Corum_YEDAM_1_59a18660.jpeg"
        ]
      }
    ]
  },
  {
    "id": "denizli",
    "name": "Denizli",
    "plate": 20,
    "region": "Ege",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 8,
    "total": 10,
    "coordinates": {
      "x": 21.5,
      "y": 59
    },
    "subeler": [
      {
        "name": "Denizli Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Denizli",
        "phone": "0340 527 20 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Denizli_Sube_1_fe8dc0ab.png",
        "photos": [
          "/assets/aistudio/Denizli_Sube_1_fe8dc0ab.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Denizli YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Denizli",
        "uzmanSayisi": 3,
        "basvuruSayisi": 400,
        "imageUrl": "/assets/aistudio/Denizli_YEDAM_1_172f05ef.png",
        "photos": [
          "/assets/aistudio/Denizli_YEDAM_1_172f05ef.png",
          "/assets/aistudio/Denizli_YEDAM_1_9e9b429b.jpeg",
          "/assets/aistudio/Denizli_YEDAM_2_b6c362ab.png"
        ]
      }
    ]
  },
  {
    "id": "diyarbakir",
    "name": "Diyarbakır",
    "plate": 21,
    "region": "Güneydoğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 2,
    "total": 4,
    "coordinates": {
      "x": 72,
      "y": 54
    },
    "subeler": [
      {
        "name": "Diyarbakır Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Diyarbakır",
        "phone": "0347 527 21 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Diyarbakir_Sube_1_78fc60c0.png",
        "photos": [
          "/assets/aistudio/Diyarbakir_Sube_1_78fc60c0.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Diyarbakır Kayapınar YEDAM",
        "district": "Kayapınar",
        "address": "Kayapınar Mah. Sağlık Sok. No:10, Diyarbakır",
        "uzmanSayisi": 3,
        "basvuruSayisi": 408,
        "imageUrl": "/assets/aistudio/Diyarbakir_Kayapinar_YEDAM_1_eb431e4d.png",
        "photos": [
          "/assets/aistudio/Diyarbakir_Kayapinar_YEDAM_1_eb431e4d.png"
        ]
      }
    ]
  },
  {
    "id": "edirne",
    "name": "Edirne",
    "plate": 22,
    "region": "Marmara",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 3,
    "total": 5,
    "coordinates": {
      "x": 13,
      "y": 16
    },
    "subeler": [
      {
        "name": "Edirne Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Edirne",
        "phone": "0354 527 22 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Edirne_Sube_1_b5e9d3eb.png",
        "photos": [
          "/assets/aistudio/Edirne_Sube_1_b5e9d3eb.png",
          "/assets/aistudio/Edirne_Sube_1_cea05109.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Edirne YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Edirne",
        "uzmanSayisi": 3,
        "basvuruSayisi": 416,
        "imageUrl": "/assets/aistudio/Edirne_YEDAM_1_1251623d.png",
        "photos": [
          "/assets/aistudio/Edirne_YEDAM_1_1251623d.png",
          "/assets/aistudio/Edirne_YEDAM_1_2_60ba2bd8.png"
        ]
      }
    ]
  },
  {
    "id": "elazig",
    "name": "Elazığ",
    "plate": 23,
    "region": "Doğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 4,
    "total": 6,
    "coordinates": {
      "x": 68,
      "y": 47
    },
    "subeler": [
      {
        "name": "Elazığ Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Elazığ",
        "phone": "0361 527 23 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Elazig_Sube_1_a6ddd824.jpeg",
        "photos": [
          "/assets/aistudio/Elazig_Sube_1_a6ddd824.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Elazığ YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Elazığ",
        "uzmanSayisi": 3,
        "basvuruSayisi": 424,
        "imageUrl": "/assets/aistudio/Elazig_YEDAM_1_a5567d8d.png",
        "photos": [
          "/assets/aistudio/Elazig_YEDAM_1_a5567d8d.png"
        ]
      }
    ]
  },
  {
    "id": "erzincan",
    "name": "Erzincan",
    "plate": 24,
    "region": "Doğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 5,
    "total": 7,
    "coordinates": {
      "x": 69,
      "y": 36
    },
    "subeler": [
      {
        "name": "Erzincan Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Erzincan",
        "phone": "0368 527 24 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Erzincan_Sube_1_bcd25d2d.jpeg",
        "photos": [
          "/assets/aistudio/Erzincan_Sube_1_bcd25d2d.jpeg",
          "/assets/aistudio/Erzincan_Sube_1_ff13d0e8.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Erzincan YEDAM",
        "address": "İnönü Mah. Sağlık Cad. Erzincan",
        "uzmanSayisi": 4,
        "basvuruSayisi": 440
      }
    ]
  },
  {
    "id": "erzurum",
    "name": "Erzurum",
    "plate": 25,
    "region": "Doğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 6,
    "total": 8,
    "coordinates": {
      "x": 78.5,
      "y": 33.5
    },
    "subeler": [
      {
        "name": "Erzurum Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Erzurum",
        "phone": "0375 527 25 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Erzurum_Sube_1_d979eb7d.jpeg",
        "photos": [
          "/assets/aistudio/Erzurum_Sube_1_d979eb7d.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Erzurum YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Erzurum",
        "uzmanSayisi": 3,
        "basvuruSayisi": 440,
        "imageUrl": "/assets/aistudio/Erzurum_YEDAM_1_791a967c.png",
        "photos": [
          "/assets/aistudio/Erzurum_YEDAM_1_791a967c.png"
        ]
      }
    ]
  },
  {
    "id": "eskisehir",
    "name": "Eskişehir",
    "plate": 26,
    "region": "İç Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 7,
    "total": 9,
    "coordinates": {
      "x": 28.5,
      "y": 39.5
    },
    "subeler": [
      {
        "name": "Eskişehir Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Eskişehir",
        "phone": "0382 527 26 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Eskisehir_Sube_1_bfb0529d.jpeg",
        "photos": [
          "/assets/aistudio/Eskisehir_Sube_1_bfb0529d.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Eskişehir YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Eskişehir",
        "uzmanSayisi": 3,
        "basvuruSayisi": 448,
        "imageUrl": "/assets/aistudio/Eskisehir_YEDAM_1_3cfa92e3.png",
        "photos": [
          "/assets/aistudio/Eskisehir_YEDAM_1_3cfa92e3.png"
        ]
      }
    ]
  },
  {
    "id": "gaziantep",
    "name": "Gaziantep",
    "plate": 27,
    "region": "Güneydoğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 8,
    "total": 10,
    "coordinates": {
      "x": 58,
      "y": 66
    },
    "subeler": [
      {
        "name": "Gaziantep Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Gaziantep",
        "phone": "0389 527 27 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Gaziantep_Sube_1_1a31eb60.png",
        "photos": [
          "/assets/aistudio/Gaziantep_Sube_1_1a31eb60.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Gaziantep Şahinbey YEDAM",
        "district": "Şahinbey",
        "address": "Şahinbey Mah. Sağlık Sok. No:10, Gaziantep",
        "uzmanSayisi": 3,
        "basvuruSayisi": 456,
        "imageUrl": "/assets/aistudio/Gaziantep_Sahinbey_YEDAM_1_d1a4ceca.png",
        "photos": [
          "/assets/aistudio/Gaziantep_Sahinbey_YEDAM_1_d1a4ceca.png"
        ]
      }
    ]
  },
  {
    "id": "giresun",
    "name": "Giresun",
    "plate": 28,
    "region": "Karadeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 2,
    "total": 4,
    "coordinates": {
      "x": 64,
      "y": 25
    },
    "subeler": [
      {
        "name": "Giresun Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Giresun",
        "phone": "0396 527 28 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Giresun_Sube_1_e3f39c97.png",
        "photos": [
          "/assets/aistudio/Giresun_Sube_1_e3f39c97.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Giresun YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Giresun",
        "uzmanSayisi": 3,
        "basvuruSayisi": 464,
        "imageUrl": "/assets/aistudio/Giresun_YEDAM_1_c1ccece6.png",
        "photos": [
          "/assets/aistudio/Giresun_YEDAM_1_c1ccece6.png"
        ]
      }
    ]
  },
  {
    "id": "gumushane",
    "name": "Gümüşhane",
    "plate": 29,
    "region": "Karadeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 3,
    "total": 5,
    "coordinates": {
      "x": 66,
      "y": 31
    },
    "subeler": [
      {
        "name": "Gümüşhane Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Gümüşhane",
        "phone": "0403 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Gümüşhane YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Gümüşhane",
        "uzmanSayisi": 3,
        "basvuruSayisi": 472,
        "imageUrl": "/assets/aistudio/Gumushane_YEDAM_1_2_c60cfb24.png",
        "photos": [
          "/assets/aistudio/Gumushane_YEDAM_1_2_c60cfb24.png",
          "/assets/aistudio/Gumushane_YEDAM_1_b550813d.png"
        ]
      }
    ]
  },
  {
    "id": "hakkari",
    "name": "Hakkari",
    "plate": 30,
    "region": "Doğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 4,
    "total": 6,
    "coordinates": {
      "x": 88.5,
      "y": 61
    },
    "subeler": [
      {
        "name": "Hakkari Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Hakkari",
        "phone": "0410 527 30 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Hakkari_Sube_1_41dd3399.png",
        "photos": [
          "/assets/aistudio/Hakkari_Sube_1_41dd3399.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Hakkari YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Hakkari",
        "uzmanSayisi": 3,
        "basvuruSayisi": 480,
        "imageUrl": "/assets/aistudio/Hakkari_YEDAM_1_bab35758.png",
        "photos": [
          "/assets/aistudio/Hakkari_YEDAM_1_bab35758.png"
        ]
      }
    ]
  },
  {
    "id": "hatay",
    "name": "Hatay",
    "plate": 31,
    "region": "Akdeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 5,
    "total": 7,
    "coordinates": {
      "x": 54,
      "y": 75
    },
    "subeler": [
      {
        "name": "Hatay Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Hatay",
        "phone": "0417 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Hatay YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Hatay",
        "uzmanSayisi": 3,
        "basvuruSayisi": 488,
        "imageUrl": "/assets/aistudio/Hatay_YEDAM_1_2_bbc999fb.png",
        "photos": [
          "/assets/aistudio/Hatay_YEDAM_1_2_bbc999fb.png",
          "/assets/aistudio/Hatay_YEDAM_1_3_0e34c26e.png",
          "/assets/aistudio/Hatay_YEDAM_1_ae97ac05.png"
        ]
      }
    ]
  },
  {
    "id": "isparta",
    "name": "Isparta",
    "plate": 32,
    "region": "Akdeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 6,
    "total": 8,
    "coordinates": {
      "x": 28,
      "y": 60
    },
    "subeler": [
      {
        "name": "Isparta Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Isparta",
        "phone": "0424 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Isparta YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Isparta",
        "uzmanSayisi": 3,
        "basvuruSayisi": 496,
        "imageUrl": "/assets/aistudio/Isparta_YEDAM_1_88cbd8a5.jpeg",
        "photos": [
          "/assets/aistudio/Isparta_YEDAM_1_88cbd8a5.jpeg",
          "/assets/aistudio/Isparta_YEDAM_1_fd525c5b.png"
        ]
      }
    ]
  },
  {
    "id": "mersin",
    "name": "Mersin",
    "plate": 33,
    "region": "Akdeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 7,
    "total": 9,
    "coordinates": {
      "x": 44.5,
      "y": 71
    },
    "subeler": [
      {
        "name": "Mersin Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Mersin",
        "phone": "0431 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Mersin YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Mersin",
        "uzmanSayisi": 3,
        "basvuruSayisi": 504,
        "imageUrl": "/assets/aistudio/Mersin_YEDAM_1_0f625683.png",
        "photos": [
          "/assets/aistudio/Mersin_YEDAM_1_0f625683.png",
          "/assets/aistudio/Mersin_YEDAM_1_2e788371.jpeg"
        ]
      }
    ]
  },
  {
    "id": "istanbul",
    "name": "İstanbul",
    "plate": 34,
    "region": "Marmara",
    "subeCount": 15,
    "yedamCount": 12,
    "rehapCount": 1,
    "genclikCount": 2,
    "tasinmazCount": 42,
    "total": 72,
    "coordinates": {
      "x": 19.5,
      "y": 24.5
    },
    "subeler": [
      {
        "name": "İstanbul Arnavutköy Şube Başkanlığı",
        "district": "Arnavutköy",
        "address": "Arnavutköy İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Arnavutköy Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Arnavutkoy_Sube_1_a04edaa7.jpeg",
        "photos": [
          "/assets/aistudio/Istanbul_Arnavutkoy_Sube_1_a04edaa7.jpeg"
        ]
      },
      {
        "name": "İstanbul Avcılar Şube Başkanlığı",
        "district": "Avcılar",
        "address": "Avcılar İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Avcılar Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Avcilar_Sube_1_bde9b24f.png",
        "photos": [
          "/assets/aistudio/Istanbul_Avcilar_Sube_1_bde9b24f.png"
        ]
      },
      {
        "name": "İstanbul Bağcılar Şube Başkanlığı",
        "district": "Bağcılar",
        "address": "Bağcılar İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Bağcılar Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Bagcilar_Sube_1_0ba4a34d.png",
        "photos": [
          "/assets/aistudio/Istanbul_Bagcilar_Sube_1_0ba4a34d.png"
        ]
      },
      {
        "name": "İstanbul Bahçelievler Şube Başkanlığı",
        "district": "Bahçelievler",
        "address": "Bahçelievler İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Bahçelievler Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Bahcelievler_Sube_1_805161a9.jpeg",
        "photos": [
          "/assets/aistudio/Istanbul_Bahcelievler_Sube_1_805161a9.jpeg"
        ]
      },
      {
        "name": "İstanbul Bayrampaşa Şube Başkanlığı",
        "district": "Bayrampaşa",
        "address": "Bayrampaşa İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Bayrampaşa Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Bayrampasa_Sube_1_ef3a95c0.png",
        "photos": [
          "/assets/aistudio/Istanbul_Bayrampasa_Sube_1_ef3a95c0.png"
        ]
      },
      {
        "name": "İstanbul Beyoğlu Şube Başkanlığı",
        "district": "Beyoğlu",
        "address": "Beyoğlu İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Beyoğlu Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Beyoglu_Sube_1_8c1cf82b.jpeg",
        "photos": [
          "/assets/aistudio/Istanbul_Beyoglu_Sube_1_8c1cf82b.jpeg"
        ]
      },
      {
        "name": "İstanbul Büyükçekmece Şube Başkanlığı",
        "district": "Büyükçekmece",
        "address": "Büyükçekmece İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Büyükçekmece Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Buyukcekmece_Sube_1_c158e94e.jpeg",
        "photos": [
          "/assets/aistudio/Istanbul_Buyukcekmece_Sube_1_c158e94e.jpeg"
        ]
      },
      {
        "name": "İstanbul Çekmeköy Şube Başkanlığı",
        "district": "Çekmeköy",
        "address": "Çekmeköy İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Çekmeköy Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Cekmekoy_Sube_1_eac04ddc.png",
        "photos": [
          "/assets/aistudio/Istanbul_Cekmekoy_Sube_1_eac04ddc.png"
        ]
      },
      {
        "name": "İstanbul Esenler Şube Başkanlığı",
        "district": "Esenler",
        "address": "Esenler İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Esenler Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Esenler_Sube_1_2f83d8d8.jpeg",
        "photos": [
          "/assets/aistudio/Istanbul_Esenler_Sube_1_2f83d8d8.jpeg"
        ]
      },
      {
        "name": "İstanbul Fatih Şube Başkanlığı",
        "district": "Fatih",
        "address": "Fatih İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Fatih Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Fatih_Sube_1_4d0d3bea.png",
        "photos": [
          "/assets/aistudio/Istanbul_Fatih_Sube_1_4d0d3bea.png"
        ]
      },
      {
        "name": "İstanbul Güngören Şube Başkanlığı",
        "district": "Güngören",
        "address": "Güngören İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Güngören Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Gungoren_Sube_1_d2feb67b.jpeg",
        "photos": [
          "/assets/aistudio/Istanbul_Gungoren_Sube_1_d2feb67b.jpeg"
        ]
      },
      {
        "name": "İstanbul Kadıköy Şube Başkanlığı",
        "district": "Kadıköy",
        "address": "Kadıköy İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Kadıköy Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Kadikoy_Sube_1_50df7425.png",
        "photos": [
          "/assets/aistudio/Istanbul_Kadikoy_Sube_1_50df7425.png"
        ]
      },
      {
        "name": "İstanbul Kartal Şube Başkanlığı",
        "district": "Kartal",
        "address": "Kartal İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Kartal Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Kartal_Sube_1_1c9eba67.jpeg",
        "photos": [
          "/assets/aistudio/Istanbul_Kartal_Sube_1_1c9eba67.jpeg"
        ]
      },
      {
        "name": "İstanbul Maltepe Şube Başkanlığı",
        "district": "Maltepe",
        "address": "Maltepe İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Maltepe Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Maltepe_Sube_1_bf298dc6.png",
        "photos": [
          "/assets/aistudio/Istanbul_Maltepe_Sube_1_bf298dc6.png"
        ]
      },
      {
        "name": "İstanbul Pendik Şube Başkanlığı",
        "district": "Pendik",
        "address": "Pendik İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Pendik Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Pendik_Sube_1_39fc09c7.png",
        "photos": [
          "/assets/aistudio/Istanbul_Pendik_Sube_1_39fc09c7.png"
        ]
      },
      {
        "name": "İstanbul Sancaktepe Şube Başkanlığı",
        "district": "Sancaktepe",
        "address": "Sancaktepe İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Sancaktepe Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Sancaktepe_Sube_1_68b529d2.jpeg",
        "photos": [
          "/assets/aistudio/Istanbul_Sancaktepe_Sube_1_68b529d2.jpeg"
        ]
      },
      {
        "name": "İstanbul Silivri Şube Başkanlığı",
        "district": "Silivri",
        "address": "Silivri İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Silivri Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Silivri_Sube_1_7f15995e.jpeg",
        "photos": [
          "/assets/aistudio/Istanbul_Silivri_Sube_1_7f15995e.jpeg"
        ]
      },
      {
        "name": "İstanbul Sultanbeyli Şube Başkanlığı",
        "district": "Sultanbeyli",
        "address": "Sultanbeyli İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Sultanbeyli Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Sultanbeyli_Sube_1_1508daf8.png",
        "photos": [
          "/assets/aistudio/Istanbul_Sultanbeyli_Sube_1_1508daf8.png"
        ]
      },
      {
        "name": "İstanbul Tuzla Şube Başkanlığı",
        "district": "Tuzla",
        "address": "Tuzla İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Tuzla Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Tuzla_Sube_1_850e54fa.jpeg",
        "photos": [
          "/assets/aistudio/Istanbul_Tuzla_Sube_1_850e54fa.jpeg"
        ]
      },
      {
        "name": "İstanbul Ümraniye Şube Başkanlığı",
        "district": "Ümraniye",
        "address": "Ümraniye İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Ümraniye Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Umraniye_Sube_1_b4ac6423.jpeg",
        "photos": [
          "/assets/aistudio/Istanbul_Umraniye_Sube_1_b4ac6423.jpeg"
        ]
      },
      {
        "name": "İstanbul Üsküdar Şube Başkanlığı",
        "district": "Üsküdar",
        "address": "Üsküdar İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Üsküdar Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Uskudar_Sube_1_55417dd6.png",
        "photos": [
          "/assets/aistudio/Istanbul_Uskudar_Sube_1_55417dd6.png"
        ]
      },
      {
        "name": "İstanbul Zeytinburnu Şube Başkanlığı",
        "district": "Zeytinburnu",
        "address": "Zeytinburnu İlçe Merkezi, İstanbul",
        "phone": "0438 527 34 00",
        "baskan": "Zeytinburnu Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Istanbul_Zeytinburnu_Sube_1_facf42e4.png",
        "photos": [
          "/assets/aistudio/Istanbul_Zeytinburnu_Sube_1_facf42e4.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "İstanbul Ataşehir YEDAM",
        "district": "Ataşehir",
        "address": "Ataşehir Mah. Sağlık Sok. No:10, İstanbul",
        "uzmanSayisi": 3,
        "basvuruSayisi": 512,
        "imageUrl": "/assets/aistudio/Istanbul_Atasehir_YEDAM_1_d37ff0ff.png",
        "photos": [
          "/assets/aistudio/Istanbul_Atasehir_YEDAM_1_d37ff0ff.png"
        ]
      },
      {
        "name": "İstanbul Avcılar YEDAM",
        "district": "Avcılar",
        "address": "Avcılar Mah. Sağlık Sok. No:15, İstanbul",
        "uzmanSayisi": 4,
        "basvuruSayisi": 572,
        "imageUrl": "/assets/aistudio/Istanbul_Avcilar_YEDAM_1_2c97c269.png",
        "photos": [
          "/assets/aistudio/Istanbul_Avcilar_YEDAM_1_2c97c269.png"
        ]
      },
      {
        "name": "İstanbul Bağcılar YEDAM",
        "district": "Bağcılar",
        "address": "Bağcılar Mah. Sağlık Sok. No:20, İstanbul",
        "uzmanSayisi": 5,
        "basvuruSayisi": 632,
        "imageUrl": "/assets/aistudio/Istanbul_Bagcilar_YEDAM_1_390a121b.png",
        "photos": [
          "/assets/aistudio/Istanbul_Bagcilar_YEDAM_1_390a121b.png"
        ]
      },
      {
        "name": "İstanbul Bahçelievler YEDAM",
        "district": "Bahçelievler",
        "address": "Bahçelievler Mah. Sağlık Sok. No:25, İstanbul",
        "uzmanSayisi": 6,
        "basvuruSayisi": 692,
        "imageUrl": "/assets/aistudio/Istanbul_Bahcelievler_YEDAM_1_ddde2922.png",
        "photos": [
          "/assets/aistudio/Istanbul_Bahcelievler_YEDAM_1_ddde2922.png"
        ]
      },
      {
        "name": "İstanbul Bakırköy YEDAM",
        "district": "Bakırköy",
        "address": "Bakırköy Mah. Sağlık Sok. No:30, İstanbul",
        "uzmanSayisi": 3,
        "basvuruSayisi": 752,
        "imageUrl": "/assets/aistudio/Istanbul_Bakirkoy_YEDAM_1_783cfd0a.jpeg",
        "photos": [
          "/assets/aistudio/Istanbul_Bakirkoy_YEDAM_1_783cfd0a.jpeg"
        ]
      },
      {
        "name": "İstanbul Başakşehir YEDAM",
        "district": "Başakşehir",
        "address": "Başakşehir Mah. Sağlık Sok. No:35, İstanbul",
        "uzmanSayisi": 4,
        "basvuruSayisi": 812,
        "imageUrl": "/assets/aistudio/Istanbul_Basaksehir_YEDAM_1_42545069.png",
        "photos": [
          "/assets/aistudio/Istanbul_Basaksehir_YEDAM_1_42545069.png"
        ]
      },
      {
        "name": "İstanbul Beykoz YEDAM",
        "district": "Beykoz",
        "address": "Beykoz Mah. Sağlık Sok. No:40, İstanbul",
        "uzmanSayisi": 5,
        "basvuruSayisi": 872,
        "imageUrl": "/assets/aistudio/Istanbul_Beykoz_YEDAM_1_2_0035ac4a.png",
        "photos": [
          "/assets/aistudio/Istanbul_Beykoz_YEDAM_1_2_0035ac4a.png",
          "/assets/aistudio/Istanbul_Beykoz_YEDAM_1_71bb74d1.png"
        ]
      },
      {
        "name": "İstanbul Beylikdüzü YEDAM",
        "district": "Beylikdüzü",
        "address": "Beylikdüzü Mah. Sağlık Sok. No:45, İstanbul",
        "uzmanSayisi": 6,
        "basvuruSayisi": 932,
        "imageUrl": "/assets/aistudio/Istanbul_Beylikduzu_YEDAM_1_a0c3614c.jpeg",
        "photos": [
          "/assets/aistudio/Istanbul_Beylikduzu_YEDAM_1_a0c3614c.jpeg"
        ]
      },
      {
        "name": "İstanbul Esenyurt YEDAM",
        "district": "Esenyurt",
        "address": "Esenyurt Mah. Sağlık Sok. No:50, İstanbul",
        "uzmanSayisi": 3,
        "basvuruSayisi": 992,
        "imageUrl": "/assets/aistudio/Istanbul_Esenyurt_YEDAM_1_861c61c8.png",
        "photos": [
          "/assets/aistudio/Istanbul_Esenyurt_YEDAM_1_861c61c8.png"
        ]
      },
      {
        "name": "İstanbul Eyüpsultan YEDAM",
        "district": "Eyüpsultan",
        "address": "Eyüpsultan Mah. Sağlık Sok. No:55, İstanbul",
        "uzmanSayisi": 4,
        "basvuruSayisi": 1052,
        "imageUrl": "/assets/aistudio/Istanbul_Eyupsultan_YEDAM_1_f072c11b.png",
        "photos": [
          "/assets/aistudio/Istanbul_Eyupsultan_YEDAM_1_f072c11b.png"
        ]
      },
      {
        "name": "İstanbul Fatih YEDAM",
        "district": "Fatih",
        "address": "Fatih Mah. Sağlık Sok. No:60, İstanbul",
        "uzmanSayisi": 5,
        "basvuruSayisi": 1112,
        "imageUrl": "/assets/aistudio/Istanbul_Fatih_YEDAM_1_870025f5.png",
        "photos": [
          "/assets/aistudio/Istanbul_Fatih_YEDAM_1_870025f5.png"
        ]
      },
      {
        "name": "İstanbul Gaziosmanpaşa YEDAM",
        "district": "Gaziosmanpaşa",
        "address": "Gaziosmanpaşa Mah. Sağlık Sok. No:65, İstanbul",
        "uzmanSayisi": 6,
        "basvuruSayisi": 1172,
        "imageUrl": "/assets/aistudio/Istanbul_Gaziosmanpasa_YEDAM_1_b855da84.png",
        "photos": [
          "/assets/aistudio/Istanbul_Gaziosmanpasa_YEDAM_1_b855da84.png"
        ]
      },
      {
        "name": "İstanbul Kadıköy YEDAM",
        "district": "Kadıköy",
        "address": "Kadıköy Mah. Sağlık Sok. No:70, İstanbul",
        "uzmanSayisi": 3,
        "basvuruSayisi": 1232,
        "imageUrl": "/assets/aistudio/Istanbul_Kadikoy_YEDAM_1_4e7903cb.jpeg",
        "photos": [
          "/assets/aistudio/Istanbul_Kadikoy_YEDAM_1_4e7903cb.jpeg"
        ]
      },
      {
        "name": "İstanbul Kağıthane YEDAM",
        "district": "Kağıthane",
        "address": "Kağıthane Mah. Sağlık Sok. No:75, İstanbul",
        "uzmanSayisi": 4,
        "basvuruSayisi": 1292,
        "imageUrl": "/assets/aistudio/Istanbul_Kagithane_YEDAM_1_e726f3fd.png",
        "photos": [
          "/assets/aistudio/Istanbul_Kagithane_YEDAM_1_e726f3fd.png"
        ]
      },
      {
        "name": "İstanbul Küçükçekmece YEDAM",
        "district": "Küçükçekmece",
        "address": "Küçükçekmece Mah. Sağlık Sok. No:80, İstanbul",
        "uzmanSayisi": 5,
        "basvuruSayisi": 1352,
        "imageUrl": "/assets/aistudio/Istanbul_Kucukcekmece_YEDAM_1_b4e2a0c6.png",
        "photos": [
          "/assets/aistudio/Istanbul_Kucukcekmece_YEDAM_1_b4e2a0c6.png"
        ]
      },
      {
        "name": "İstanbul Maltepe YEDAM",
        "district": "Maltepe",
        "address": "Maltepe Mah. Sağlık Sok. No:85, İstanbul",
        "uzmanSayisi": 6,
        "basvuruSayisi": 1412,
        "imageUrl": "/assets/aistudio/Istanbul_Maltepe_YEDAM_1_f4675cf5.png",
        "photos": [
          "/assets/aistudio/Istanbul_Maltepe_YEDAM_1_f4675cf5.png"
        ]
      },
      {
        "name": "İstanbul Şile YEDAM",
        "district": "Şile",
        "address": "Şile Mah. Sağlık Sok. No:90, İstanbul",
        "uzmanSayisi": 3,
        "basvuruSayisi": 1472,
        "imageUrl": "/assets/aistudio/Istanbul_Sile_YEDAM_1_2112fed8.jpeg",
        "photos": [
          "/assets/aistudio/Istanbul_Sile_YEDAM_1_2112fed8.jpeg"
        ]
      },
      {
        "name": "İstanbul Silivri YEDAM",
        "district": "Silivri",
        "address": "Silivri Mah. Sağlık Sok. No:95, İstanbul",
        "uzmanSayisi": 4,
        "basvuruSayisi": 1532,
        "imageUrl": "/assets/aistudio/Istanbul_Silivri_YEDAM_1_f75c7503.png",
        "photos": [
          "/assets/aistudio/Istanbul_Silivri_YEDAM_1_f75c7503.png"
        ]
      },
      {
        "name": "İstanbul Sultangazi YEDAM",
        "district": "Sultangazi",
        "address": "Sultangazi Mah. Sağlık Sok. No:100, İstanbul",
        "uzmanSayisi": 5,
        "basvuruSayisi": 1592,
        "imageUrl": "/assets/aistudio/Istanbul_Sultangazi_YEDAM_1_90d20a17.png",
        "photos": [
          "/assets/aistudio/Istanbul_Sultangazi_YEDAM_1_90d20a17.png"
        ]
      },
      {
        "name": "İstanbul Tuzla YEDAM",
        "district": "Tuzla",
        "address": "Tuzla Mah. Sağlık Sok. No:105, İstanbul",
        "uzmanSayisi": 6,
        "basvuruSayisi": 1652,
        "imageUrl": "/assets/aistudio/Istanbul_Tuzla_YEDAM_1_6b5388ea.png",
        "photos": [
          "/assets/aistudio/Istanbul_Tuzla_YEDAM_1_6b5388ea.png"
        ]
      },
      {
        "name": "İstanbul Ümraniye YEDAM",
        "district": "Ümraniye",
        "address": "Ümraniye Mah. Sağlık Sok. No:110, İstanbul",
        "uzmanSayisi": 3,
        "basvuruSayisi": 1712,
        "imageUrl": "/assets/aistudio/Istanbul_Umraniye_YEDAM_1_cc300b6f.png",
        "photos": [
          "/assets/aistudio/Istanbul_Umraniye_YEDAM_1_cc300b6f.png"
        ]
      },
      {
        "name": "İstanbul Üsküdar YEDAM",
        "district": "Üsküdar",
        "address": "Üsküdar Mah. Sağlık Sok. No:115, İstanbul",
        "uzmanSayisi": 4,
        "basvuruSayisi": 1772,
        "imageUrl": "/assets/aistudio/Istanbul_Uskudar_YEDAM_1_e827a53c.png",
        "photos": [
          "/assets/aistudio/Istanbul_Uskudar_YEDAM_1_e827a53c.png"
        ]
      },
      {
        "name": "İstanbul Zeytinburnu YEDAM",
        "district": "Zeytinburnu",
        "address": "Zeytinburnu Mah. Sağlık Sok. No:120, İstanbul",
        "uzmanSayisi": 5,
        "basvuruSayisi": 1832,
        "imageUrl": "/assets/aistudio/Istanbul_Zeytinburnu_YEDAM_1_91c1ae3d.png",
        "photos": [
          "/assets/aistudio/Istanbul_Zeytinburnu_YEDAM_1_91c1ae3d.png"
        ]
      }
    ],
    "rehaplar": [
      {
        "name": "İstanbul Yataklı Bağımlılık Rehabilitasyon Merkezi (REHAB)",
        "kapasite": 50,
        "doluluk": "%88"
      }
    ],
    "genclikler": [
      {
        "name": "İstanbul Yeşilay Gençlik Merkezi",
        "gonulluSayisi": 340
      }
    ]
  },
  {
    "id": "izmir",
    "name": "İzmir",
    "plate": 35,
    "region": "Ege",
    "subeCount": 3,
    "yedamCount": 4,
    "rehapCount": 0,
    "genclikCount": 1,
    "tasinmazCount": 14,
    "total": 22,
    "coordinates": {
      "x": 14.5,
      "y": 52
    },
    "subeler": [
      {
        "name": "İzmir Buca Şube Başkanlığı",
        "district": "Buca",
        "address": "Buca İlçe Merkezi, İzmir",
        "phone": "0445 527 35 00",
        "baskan": "Buca Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Izmir_Buca_Sube_1_83a0f12b.png",
        "photos": [
          "/assets/aistudio/Izmir_Buca_Sube_1_83a0f12b.png"
        ]
      },
      {
        "name": "İzmir Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, İzmir",
        "phone": "0445 527 35 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Izmir_Sube_1_77f5b7e5.png",
        "photos": [
          "/assets/aistudio/Izmir_Sube_1_77f5b7e5.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "İzmir Bornova YEDAM",
        "district": "Bornova",
        "address": "Bornova Mah. Sağlık Sok. No:10, İzmir",
        "uzmanSayisi": 3,
        "basvuruSayisi": 520,
        "imageUrl": "/assets/aistudio/Izmir_Bornova_YEDAM_1_c45bdace.png",
        "photos": [
          "/assets/aistudio/Izmir_Bornova_YEDAM_1_c45bdace.png"
        ]
      },
      {
        "name": "İzmir Buca YEDAM",
        "district": "Buca",
        "address": "Buca Mah. Sağlık Sok. No:15, İzmir",
        "uzmanSayisi": 4,
        "basvuruSayisi": 580,
        "imageUrl": "/assets/aistudio/Izmir_Buca_YEDAM_1_54813dff.png",
        "photos": [
          "/assets/aistudio/Izmir_Buca_YEDAM_1_54813dff.png"
        ]
      },
      {
        "name": "İzmir Karabağlar YEDAM",
        "district": "Karabağlar",
        "address": "Karabağlar Mah. Sağlık Sok. No:20, İzmir",
        "uzmanSayisi": 5,
        "basvuruSayisi": 640,
        "imageUrl": "/assets/aistudio/Izmir_Karabaglar_YEDAM_1_1f8d619a.jpeg",
        "photos": [
          "/assets/aistudio/Izmir_Karabaglar_YEDAM_1_1f8d619a.jpeg"
        ]
      },
      {
        "name": "İzmir Konak YEDAM",
        "district": "Konak",
        "address": "Konak Mah. Sağlık Sok. No:25, İzmir",
        "uzmanSayisi": 6,
        "basvuruSayisi": 700,
        "imageUrl": "/assets/aistudio/Izmir_Konak_YEDAM_1_19577345.png",
        "photos": [
          "/assets/aistudio/Izmir_Konak_YEDAM_1_19577345.png"
        ]
      },
      {
        "name": "İzmir YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:30, İzmir",
        "uzmanSayisi": 3,
        "basvuruSayisi": 760,
        "imageUrl": "/assets/aistudio/Izmir_YEDAM_1_3db3ba82.jpg",
        "photos": [
          "/assets/aistudio/Izmir_YEDAM_1_3db3ba82.jpg"
        ]
      }
    ],
    "genclikler": [
      {
        "name": "İzmir Yeşilay Gençlik Merkezi",
        "gonulluSayisi": 340
      }
    ]
  },
  {
    "id": "kars",
    "name": "Kars",
    "plate": 36,
    "region": "Doğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 3,
    "total": 5,
    "coordinates": {
      "x": 84,
      "y": 27
    },
    "subeler": [
      {
        "name": "Kars Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Kars",
        "phone": "0452 527 36 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Kars_Sube_1_d25623f3.jpeg",
        "photos": [
          "/assets/aistudio/Kars_Sube_1_d25623f3.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Kars YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Kars",
        "uzmanSayisi": 3,
        "basvuruSayisi": 528,
        "imageUrl": "/assets/aistudio/Kars_YEDAM_1_1319805b.png",
        "photos": [
          "/assets/aistudio/Kars_YEDAM_1_1319805b.png"
        ]
      }
    ]
  },
  {
    "id": "kastamonu",
    "name": "Kastamonu",
    "plate": 37,
    "region": "Karadeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 4,
    "total": 6,
    "coordinates": {
      "x": 42,
      "y": 22
    },
    "subeler": [
      {
        "name": "Kastamonu Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Kastamonu",
        "phone": "0459 527 37 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Kastamonu_Sube_1_0baa9b94.png",
        "photos": [
          "/assets/aistudio/Kastamonu_Sube_1_0baa9b94.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Kastamonu YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Kastamonu",
        "uzmanSayisi": 3,
        "basvuruSayisi": 536,
        "imageUrl": "/assets/aistudio/Kastamonu_YEDAM_1_e3d904c1.png",
        "photos": [
          "/assets/aistudio/Kastamonu_YEDAM_1_e3d904c1.png"
        ]
      }
    ]
  },
  {
    "id": "kayseri",
    "name": "Kayseri",
    "plate": 38,
    "region": "İç Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 5,
    "total": 7,
    "coordinates": {
      "x": 50.5,
      "y": 49
    },
    "subeler": [
      {
        "name": "Kayseri Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Kayseri",
        "phone": "0466 527 38 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Kayseri_Sube_1_9043e760.jpeg",
        "photos": [
          "/assets/aistudio/Kayseri_Sube_1_9043e760.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Kayseri YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Kayseri",
        "uzmanSayisi": 3,
        "basvuruSayisi": 544,
        "imageUrl": "/assets/aistudio/Kayseri_YEDAM_1_2_a0a3404a.png",
        "photos": [
          "/assets/aistudio/Kayseri_YEDAM_1_2_a0a3404a.png",
          "/assets/aistudio/Kayseri_YEDAM_1_e6a39691.png"
        ]
      }
    ]
  },
  {
    "id": "kirklareli",
    "name": "Kırklareli",
    "plate": 39,
    "region": "Marmara",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 6,
    "total": 8,
    "coordinates": {
      "x": 16,
      "y": 14
    },
    "subeler": [
      {
        "name": "Kırklareli Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Kırklareli",
        "phone": "0473 527 39 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Kirklareli_Sube_1_2997f258.jpeg",
        "photos": [
          "/assets/aistudio/Kirklareli_Sube_1_2997f258.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Kırklareli YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Kırklareli",
        "uzmanSayisi": 3,
        "basvuruSayisi": 552,
        "imageUrl": "/assets/aistudio/Kirklareli_YEDAM_1_e41da030.png",
        "photos": [
          "/assets/aistudio/Kirklareli_YEDAM_1_e41da030.png"
        ]
      }
    ]
  },
  {
    "id": "kirsehir",
    "name": "Kırşehir",
    "plate": 40,
    "region": "İç Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 7,
    "total": 9,
    "coordinates": {
      "x": 45,
      "y": 43
    },
    "subeler": [
      {
        "name": "Kırşehir Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Kırşehir",
        "phone": "0480 527 40 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Kirsehir_Sube_1_30beba9d.jpeg",
        "photos": [
          "/assets/aistudio/Kirsehir_Sube_1_30beba9d.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Kırşehir YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Kırşehir",
        "uzmanSayisi": 3,
        "basvuruSayisi": 560,
        "imageUrl": "/assets/aistudio/Kirsehir_YEDAM_1_8933c38b.png",
        "photos": [
          "/assets/aistudio/Kirsehir_YEDAM_1_8933c38b.png"
        ]
      }
    ]
  },
  {
    "id": "kocaeli",
    "name": "Kocaeli",
    "plate": 41,
    "region": "Marmara",
    "subeCount": 1,
    "yedamCount": 2,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 8,
    "total": 11,
    "coordinates": {
      "x": 24.5,
      "y": 28
    },
    "subeler": [
      {
        "name": "Kocaeli Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Kocaeli",
        "phone": "0487 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Kocaeli Çayırova YEDAM",
        "district": "Çayırova",
        "address": "Çayırova Mah. Sağlık Sok. No:10, Kocaeli",
        "uzmanSayisi": 3,
        "basvuruSayisi": 568,
        "imageUrl": "/assets/aistudio/Kocaeli_Cayirova_YEDAM_1_fbc41725.png",
        "photos": [
          "/assets/aistudio/Kocaeli_Cayirova_YEDAM_1_fbc41725.png"
        ]
      },
      {
        "name": "Kocaeli İzmit YEDAM",
        "district": "İzmit",
        "address": "İzmit Mah. Sağlık Sok. No:15, Kocaeli",
        "uzmanSayisi": 4,
        "basvuruSayisi": 628,
        "imageUrl": "/assets/aistudio/Kocaeli_Izmit_YEDAM_1_15f21a85.png",
        "photos": [
          "/assets/aistudio/Kocaeli_Izmit_YEDAM_1_15f21a85.png",
          "/assets/aistudio/Kocaeli_Izmit_YEDAM_1_2_82cdb4e3.png"
        ]
      }
    ]
  },
  {
    "id": "konya",
    "name": "Konya",
    "plate": 42,
    "region": "İç Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 2,
    "total": 4,
    "coordinates": {
      "x": 37,
      "y": 58.5
    },
    "subeler": [
      {
        "name": "Konya Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Konya",
        "phone": "0494 527 42 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Konya_Sube_1_625f28b2.png",
        "photos": [
          "/assets/aistudio/Konya_Sube_1_625f28b2.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Konya YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Konya",
        "uzmanSayisi": 3,
        "basvuruSayisi": 576,
        "imageUrl": "/assets/aistudio/Konya_YEDAM_1_1f0577fa.png",
        "photos": [
          "/assets/aistudio/Konya_YEDAM_1_1f0577fa.png",
          "/assets/aistudio/Konya_YEDAM_1_2_dea21a65.png"
        ]
      }
    ]
  },
  {
    "id": "kutahya",
    "name": "Kütahya",
    "plate": 43,
    "region": "Ege",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 3,
    "total": 5,
    "coordinates": {
      "x": 24.5,
      "y": 42
    },
    "subeler": [
      {
        "name": "Kütahya Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Kütahya",
        "phone": "0501 527 43 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Kutahya_Sube_1_2a8fb126.png",
        "photos": [
          "/assets/aistudio/Kutahya_Sube_1_2a8fb126.png",
          "/assets/aistudio/Kutahya_Sube_1_c8ed6b93.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Kütahya YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Kütahya",
        "uzmanSayisi": 3,
        "basvuruSayisi": 584,
        "imageUrl": "/assets/aistudio/Kutahya_YEDAM_1_dc2fba01.png",
        "photos": [
          "/assets/aistudio/Kutahya_YEDAM_1_dc2fba01.png"
        ]
      }
    ]
  },
  {
    "id": "malatya",
    "name": "Malatya",
    "plate": 44,
    "region": "Doğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 4,
    "total": 6,
    "coordinates": {
      "x": 63.5,
      "y": 51.5
    },
    "subeler": [
      {
        "name": "Malatya Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Malatya",
        "phone": "0508 527 44 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Malatya_Sube_1_3625cfd0.png",
        "photos": [
          "/assets/aistudio/Malatya_Sube_1_3625cfd0.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Malatya YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Malatya",
        "uzmanSayisi": 3,
        "basvuruSayisi": 592,
        "imageUrl": "/assets/aistudio/Malatya_YEDAM_1_a00c42fa.jpeg",
        "photos": [
          "/assets/aistudio/Malatya_YEDAM_1_a00c42fa.jpeg"
        ]
      }
    ]
  },
  {
    "id": "manisa",
    "name": "Manisa",
    "plate": 45,
    "region": "Ege",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 5,
    "total": 7,
    "coordinates": {
      "x": 16.5,
      "y": 48
    },
    "subeler": [
      {
        "name": "Manisa Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Manisa",
        "phone": "0515 527 45 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Manisa_Sube_1_517bc022.jpeg",
        "photos": [
          "/assets/aistudio/Manisa_Sube_1_517bc022.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Manisa YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Manisa",
        "uzmanSayisi": 3,
        "basvuruSayisi": 600,
        "imageUrl": "/assets/aistudio/Manisa_YEDAM_1_5cde5507.png",
        "photos": [
          "/assets/aistudio/Manisa_YEDAM_1_5cde5507.png"
        ]
      }
    ]
  },
  {
    "id": "kahramanmaras",
    "name": "Kahramanmaraş",
    "plate": 46,
    "region": "Akdeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 6,
    "total": 8,
    "coordinates": {
      "x": 57.5,
      "y": 58.5
    },
    "subeler": [
      {
        "name": "Kahramanmaraş Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Kahramanmaraş",
        "phone": "0522 527 46 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Kahramanmaras_Sube_1_8a0b9762.png",
        "photos": [
          "/assets/aistudio/Kahramanmaras_Sube_1_8a0b9762.png",
          "/assets/aistudio/Kahramanmaras_Sube_1_e1e3422e.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Kahramanmaraş YEDAM",
        "address": "İnönü Mah. Sağlık Cad. Kahramanmaraş",
        "uzmanSayisi": 4,
        "basvuruSayisi": 550
      }
    ]
  },
  {
    "id": "mardin",
    "name": "Mardin",
    "plate": 47,
    "region": "Güneydoğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 7,
    "total": 9,
    "coordinates": {
      "x": 74,
      "y": 63
    },
    "subeler": [
      {
        "name": "Mardin Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Mardin",
        "phone": "0529 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Mardin YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Mardin",
        "uzmanSayisi": 3,
        "basvuruSayisi": 616,
        "imageUrl": "/assets/aistudio/Mardin_YEDAM_1_2_3a304a2b.png",
        "photos": [
          "/assets/aistudio/Mardin_YEDAM_1_2_3a304a2b.png",
          "/assets/aistudio/Mardin_YEDAM_1_69798aa8.png"
        ]
      }
    ]
  },
  {
    "id": "mugla",
    "name": "Muğla",
    "plate": 48,
    "region": "Ege",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 8,
    "total": 10,
    "coordinates": {
      "x": 18.5,
      "y": 70
    },
    "subeler": [
      {
        "name": "Muğla Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Muğla",
        "phone": "0536 527 48 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Mugla_Sube_1_b68b4b99.png",
        "photos": [
          "/assets/aistudio/Mugla_Sube_1_b68b4b99.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Muğla YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Muğla",
        "uzmanSayisi": 3,
        "basvuruSayisi": 624,
        "imageUrl": "/assets/aistudio/Mugla_YEDAM_1_1ed55ac9.png",
        "photos": [
          "/assets/aistudio/Mugla_YEDAM_1_1ed55ac9.png"
        ]
      }
    ]
  },
  {
    "id": "mus",
    "name": "Muş",
    "plate": 49,
    "region": "Doğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 2,
    "total": 4,
    "coordinates": {
      "x": 78.5,
      "y": 44
    },
    "subeler": [
      {
        "name": "Muş Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Muş",
        "phone": "0543 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Muş YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Muş",
        "uzmanSayisi": 3,
        "basvuruSayisi": 632,
        "imageUrl": "/assets/aistudio/Mus_YEDAM_1_01cffc18.jpeg",
        "photos": [
          "/assets/aistudio/Mus_YEDAM_1_01cffc18.jpeg",
          "/assets/aistudio/Mus_YEDAM_1_fbeecde2.png"
        ]
      }
    ]
  },
  {
    "id": "nevsehir",
    "name": "Nevşehir",
    "plate": 50,
    "region": "İç Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 3,
    "total": 5,
    "coordinates": {
      "x": 46.5,
      "y": 48
    },
    "subeler": [
      {
        "name": "Nevşehir Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Nevşehir",
        "phone": "0550 527 50 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Nevsehir_Sube_1_4c4a4268.jpeg",
        "photos": [
          "/assets/aistudio/Nevsehir_Sube_1_4c4a4268.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Nevşehir YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Nevşehir",
        "uzmanSayisi": 3,
        "basvuruSayisi": 640,
        "imageUrl": "/assets/aistudio/Nevsehir_YEDAM_1_e500c25f.png",
        "photos": [
          "/assets/aistudio/Nevsehir_YEDAM_1_e500c25f.png"
        ]
      }
    ]
  },
  {
    "id": "nigde",
    "name": "Niğde",
    "plate": 51,
    "region": "İç Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 4,
    "total": 6,
    "coordinates": {
      "x": 46.5,
      "y": 58
    },
    "subeler": [
      {
        "name": "Niğde Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Niğde",
        "phone": "0557 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Niğde YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Niğde",
        "uzmanSayisi": 3,
        "basvuruSayisi": 648,
        "imageUrl": "/assets/aistudio/Nigde_YEDAM_1_2c83a292.jpeg",
        "photos": [
          "/assets/aistudio/Nigde_YEDAM_1_2c83a292.jpeg",
          "/assets/aistudio/Nigde_YEDAM_1_dbccbd30.png"
        ]
      }
    ]
  },
  {
    "id": "ordu",
    "name": "Ordu",
    "plate": 52,
    "region": "Karadeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 5,
    "total": 7,
    "coordinates": {
      "x": 60,
      "y": 24
    },
    "subeler": [
      {
        "name": "Ordu Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Ordu",
        "phone": "0564 527 52 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Ordu_Sube_1_28ba6760.jpeg",
        "photos": [
          "/assets/aistudio/Ordu_Sube_1_28ba6760.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Ordu YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Ordu",
        "uzmanSayisi": 3,
        "basvuruSayisi": 656,
        "imageUrl": "/assets/aistudio/Ordu_YEDAM_1_7aaf3528.png",
        "photos": [
          "/assets/aistudio/Ordu_YEDAM_1_7aaf3528.png"
        ]
      }
    ]
  },
  {
    "id": "rize",
    "name": "Rize",
    "plate": 53,
    "region": "Karadeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 6,
    "total": 8,
    "coordinates": {
      "x": 74,
      "y": 24
    },
    "subeler": [
      {
        "name": "Rize Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Rize",
        "phone": "0571 527 53 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Rize_Sube_1_fd174ac3.png",
        "photos": [
          "/assets/aistudio/Rize_Sube_1_fd174ac3.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Rize YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Rize",
        "uzmanSayisi": 3,
        "basvuruSayisi": 664,
        "imageUrl": "/assets/aistudio/Rize_YEDAM_1_948cc346.png",
        "photos": [
          "/assets/aistudio/Rize_YEDAM_1_948cc346.png"
        ]
      }
    ]
  },
  {
    "id": "sakarya",
    "name": "Sakarya",
    "plate": 54,
    "region": "Marmara",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 7,
    "total": 9,
    "coordinates": {
      "x": 27,
      "y": 29
    },
    "subeler": [
      {
        "name": "Sakarya Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Sakarya",
        "phone": "0578 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Sakarya YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Sakarya",
        "uzmanSayisi": 3,
        "basvuruSayisi": 672,
        "imageUrl": "/assets/aistudio/Sakarya_YEDAM_1_2_1d7c78d3.png",
        "photos": [
          "/assets/aistudio/Sakarya_YEDAM_1_2_1d7c78d3.png",
          "/assets/aistudio/Sakarya_YEDAM_1_cdf63a1d.png"
        ]
      }
    ]
  },
  {
    "id": "samsun",
    "name": "Samsun",
    "plate": 55,
    "region": "Karadeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 8,
    "total": 10,
    "coordinates": {
      "x": 53,
      "y": 21
    },
    "subeler": [
      {
        "name": "Samsun Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Samsun",
        "phone": "0585 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Samsun YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Samsun",
        "uzmanSayisi": 3,
        "basvuruSayisi": 680,
        "imageUrl": "/assets/aistudio/Samsun_YEDAM_1_a4800771.png",
        "photos": [
          "/assets/aistudio/Samsun_YEDAM_1_a4800771.png",
          "/assets/aistudio/Samsun_YEDAM_1_f5e3393e.jpeg"
        ]
      }
    ]
  },
  {
    "id": "siirt",
    "name": "Siirt",
    "plate": 56,
    "region": "Güneydoğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 2,
    "total": 4,
    "coordinates": {
      "x": 80.5,
      "y": 54
    },
    "subeler": [
      {
        "name": "Siirt Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Siirt",
        "phone": "0592 527 56 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Siirt_Sube_1_48ac7a9d.png",
        "photos": [
          "/assets/aistudio/Siirt_Sube_1_48ac7a9d.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Siirt YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Siirt",
        "uzmanSayisi": 3,
        "basvuruSayisi": 688,
        "imageUrl": "/assets/aistudio/Siirt_YEDAM_1_051889e6.png",
        "photos": [
          "/assets/aistudio/Siirt_YEDAM_1_051889e6.png"
        ]
      }
    ]
  },
  {
    "id": "sinop",
    "name": "Sinop",
    "plate": 57,
    "region": "Karadeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 3,
    "total": 5,
    "coordinates": {
      "x": 49,
      "y": 15
    },
    "subeler": [
      {
        "name": "Sinop Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Sinop",
        "phone": "0599 527 57 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Sinop_Sube_1_2f462869.png",
        "photos": [
          "/assets/aistudio/Sinop_Sube_1_2f462869.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Sinop YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Sinop",
        "uzmanSayisi": 3,
        "basvuruSayisi": 696,
        "imageUrl": "/assets/aistudio/Sinop_YEDAM_1_78614d5e.jpeg",
        "photos": [
          "/assets/aistudio/Sinop_YEDAM_1_78614d5e.jpeg"
        ]
      }
    ]
  },
  {
    "id": "sivas",
    "name": "Sivas",
    "plate": 58,
    "region": "İç Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 4,
    "total": 6,
    "coordinates": {
      "x": 60.5,
      "y": 38.5
    },
    "subeler": [
      {
        "name": "Sivas Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Sivas",
        "phone": "0606 527 58 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Sivas_Sube_1_2_7e0fb7e8.png",
        "photos": [
          "/assets/aistudio/Sivas_Sube_1_2_7e0fb7e8.png",
          "/assets/aistudio/Sivas_Sube_1_c8009336.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Sivas YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Sivas",
        "uzmanSayisi": 3,
        "basvuruSayisi": 704,
        "imageUrl": "/assets/aistudio/Sivas_YEDAM_1_c6d63c24.png",
        "photos": [
          "/assets/aistudio/Sivas_YEDAM_1_c6d63c24.png"
        ]
      }
    ]
  },
  {
    "id": "tekirdag",
    "name": "Tekirdağ",
    "plate": 59,
    "region": "Marmara",
    "subeCount": 1,
    "yedamCount": 2,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 5,
    "total": 8,
    "coordinates": {
      "x": 16.5,
      "y": 22
    },
    "subeler": [
      {
        "name": "Tekirdağ Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Tekirdağ",
        "phone": "0613 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Tekirdağ Çorlu YEDAM",
        "district": "Çorlu",
        "address": "Çorlu Mah. Sağlık Sok. No:10, Tekirdağ",
        "uzmanSayisi": 3,
        "basvuruSayisi": 712,
        "imageUrl": "/assets/aistudio/Tekirdag_Corlu_YEDAM_1_6c1b6e0c.png",
        "photos": [
          "/assets/aistudio/Tekirdag_Corlu_YEDAM_1_6c1b6e0c.png"
        ]
      },
      {
        "name": "Tekirdağ YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:15, Tekirdağ",
        "uzmanSayisi": 4,
        "basvuruSayisi": 772,
        "imageUrl": "/assets/aistudio/Tekirdag_YEDAM_1_2_2cf5304c.png",
        "photos": [
          "/assets/aistudio/Tekirdag_YEDAM_1_2_2cf5304c.png",
          "/assets/aistudio/Tekirdag_YEDAM_1_d79f4918.png"
        ]
      }
    ]
  },
  {
    "id": "tokat",
    "name": "Tokat",
    "plate": 60,
    "region": "Karadeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 6,
    "total": 8,
    "coordinates": {
      "x": 55,
      "y": 31
    },
    "subeler": [
      {
        "name": "Tokat Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Tokat",
        "phone": "0620 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Tokat YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Tokat",
        "uzmanSayisi": 3,
        "basvuruSayisi": 720,
        "imageUrl": "/assets/aistudio/Tokat_YEDAM_1_2_43a8802c.png",
        "photos": [
          "/assets/aistudio/Tokat_YEDAM_1_2_43a8802c.png",
          "/assets/aistudio/Tokat_YEDAM_1_b84dd64d.png"
        ]
      }
    ]
  },
  {
    "id": "trabzon",
    "name": "Trabzon",
    "plate": 61,
    "region": "Karadeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 7,
    "total": 9,
    "coordinates": {
      "x": 70,
      "y": 26
    },
    "subeler": [
      {
        "name": "Trabzon Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Trabzon",
        "phone": "0627 527 61 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Trabzon_Sube_1_f8888d2f.png",
        "photos": [
          "/assets/aistudio/Trabzon_Sube_1_f8888d2f.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Trabzon YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Trabzon",
        "uzmanSayisi": 3,
        "basvuruSayisi": 728,
        "imageUrl": "/assets/aistudio/Trabzon_YEDAM_1_9b009165.png",
        "photos": [
          "/assets/aistudio/Trabzon_YEDAM_1_9b009165.png"
        ]
      }
    ]
  },
  {
    "id": "tunceli",
    "name": "Tunceli",
    "plate": 62,
    "region": "Doğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 8,
    "total": 10,
    "coordinates": {
      "x": 70,
      "y": 41
    },
    "subeler": [
      {
        "name": "Tunceli Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Tunceli",
        "phone": "0634 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Tunceli YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Tunceli",
        "uzmanSayisi": 3,
        "basvuruSayisi": 736,
        "imageUrl": "/assets/aistudio/Tunceli_YEDAM_1_1c98fc6a.png",
        "photos": [
          "/assets/aistudio/Tunceli_YEDAM_1_1c98fc6a.png",
          "/assets/aistudio/Tunceli_YEDAM_1_9e317330.jpeg"
        ]
      }
    ]
  },
  {
    "id": "sanliurfa",
    "name": "Şanlıurfa",
    "plate": 63,
    "region": "Güneydoğu Anadolu",
    "subeCount": 2,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 2,
    "total": 5,
    "coordinates": {
      "x": 65.5,
      "y": 67.5
    },
    "subeler": [
      {
        "name": "Şanlıurfa Haliliye Şube Başkanlığı",
        "district": "Haliliye",
        "address": "Haliliye İlçe Merkezi, Şanlıurfa",
        "phone": "0641 527 63 00",
        "baskan": "Haliliye Temsilcilik Başkanı",
        "imageUrl": "/assets/aistudio/Sanliurfa_Haliliye_Sube_1_10aafae2.jpeg",
        "photos": [
          "/assets/aistudio/Sanliurfa_Haliliye_Sube_1_10aafae2.jpeg"
        ]
      },
      {
        "name": "Şanlıurfa Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Şanlıurfa",
        "phone": "0641 527 63 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Sanliurfa_Sube_1_d048f085.png",
        "photos": [
          "/assets/aistudio/Sanliurfa_Sube_1_d048f085.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Şanlıurfa YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Şanlıurfa",
        "uzmanSayisi": 3,
        "basvuruSayisi": 744,
        "imageUrl": "/assets/aistudio/Sanliurfa_YEDAM_1_570ea339.png",
        "photos": [
          "/assets/aistudio/Sanliurfa_YEDAM_1_570ea339.png"
        ]
      }
    ]
  },
  {
    "id": "usak",
    "name": "Uşak",
    "plate": 64,
    "region": "Ege",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 3,
    "total": 5,
    "coordinates": {
      "x": 22.5,
      "y": 49
    },
    "subeler": [
      {
        "name": "Uşak Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Uşak",
        "phone": "0648 527 64 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Usak_Sube_1_0f27b53c.jpeg",
        "photos": [
          "/assets/aistudio/Usak_Sube_1_0f27b53c.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Uşak YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Uşak",
        "uzmanSayisi": 3,
        "basvuruSayisi": 752,
        "imageUrl": "/assets/aistudio/Usak_YEDAM_1_6140da5c.png",
        "photos": [
          "/assets/aistudio/Usak_YEDAM_1_6140da5c.png"
        ]
      }
    ]
  },
  {
    "id": "van",
    "name": "Van",
    "plate": 65,
    "region": "Doğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 4,
    "total": 6,
    "coordinates": {
      "x": 87,
      "y": 49.5
    },
    "subeler": [
      {
        "name": "Van Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Van",
        "phone": "0655 527 65 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Van_Sube_1_5013b842.png",
        "photos": [
          "/assets/aistudio/Van_Sube_1_5013b842.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Van YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Van",
        "uzmanSayisi": 3,
        "basvuruSayisi": 760,
        "imageUrl": "/assets/aistudio/Van_YEDAM_1_74b0b16e.png",
        "photos": [
          "/assets/aistudio/Van_YEDAM_1_74b0b16e.png",
          "/assets/aistudio/Van_YEDAM_1_78e18482.jpeg"
        ]
      }
    ]
  },
  {
    "id": "yozgat",
    "name": "Yozgat",
    "plate": 66,
    "region": "İç Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 5,
    "total": 7,
    "coordinates": {
      "x": 48,
      "y": 38
    },
    "subeler": [
      {
        "name": "Yozgat Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Yozgat",
        "phone": "0662 527 66 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Yozgat_Sube_1_9f188f69.jpeg",
        "photos": [
          "/assets/aistudio/Yozgat_Sube_1_9f188f69.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Yozgat YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Yozgat",
        "uzmanSayisi": 3,
        "basvuruSayisi": 768,
        "imageUrl": "/assets/aistudio/Yozgat_YEDAM_1_8fe549a9.png",
        "photos": [
          "/assets/aistudio/Yozgat_YEDAM_1_8fe549a9.png"
        ]
      }
    ]
  },
  {
    "id": "zonguldak",
    "name": "Zonguldak",
    "plate": 67,
    "region": "Karadeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 6,
    "total": 8,
    "coordinates": {
      "x": 33.5,
      "y": 22
    },
    "subeler": [
      {
        "name": "Zonguldak Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Zonguldak",
        "phone": "0669 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Zonguldak YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Zonguldak",
        "uzmanSayisi": 3,
        "basvuruSayisi": 776,
        "imageUrl": "/assets/aistudio/Zonguldak_YEDAM_1_2_5710a4eb.png",
        "photos": [
          "/assets/aistudio/Zonguldak_YEDAM_1_2_5710a4eb.png",
          "/assets/aistudio/Zonguldak_YEDAM_1_f6ad21d1.png"
        ]
      }
    ]
  },
  {
    "id": "aksaray",
    "name": "Aksaray",
    "plate": 68,
    "region": "İç Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 7,
    "total": 9,
    "coordinates": {
      "x": 43.5,
      "y": 52.5
    },
    "subeler": [
      {
        "name": "Aksaray Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Aksaray",
        "phone": "0676 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Aksaray YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Aksaray",
        "uzmanSayisi": 3,
        "basvuruSayisi": 784,
        "imageUrl": "/assets/aistudio/Aksaray_YEDAM_1_5c31e321.png",
        "photos": [
          "/assets/aistudio/Aksaray_YEDAM_1_5c31e321.png",
          "/assets/aistudio/Aksaray_YEDAM_1_5fa27225.jpeg"
        ]
      }
    ]
  },
  {
    "id": "bayburt",
    "name": "Bayburt",
    "plate": 69,
    "region": "Karadeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 8,
    "total": 10,
    "coordinates": {
      "x": 70,
      "y": 31
    },
    "subeler": [
      {
        "name": "Bayburt Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Bayburt",
        "phone": "0683 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Bayburt YEDAM",
        "address": "İnönü Mah. Sağlık Cad. Bayburt",
        "uzmanSayisi": 4,
        "basvuruSayisi": 665
      }
    ]
  },
  {
    "id": "karaman",
    "name": "Karaman",
    "plate": 70,
    "region": "İç Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 2,
    "total": 4,
    "coordinates": {
      "x": 39.5,
      "y": 67.5
    },
    "subeler": [
      {
        "name": "Karaman Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Karaman",
        "phone": "0690 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Karaman YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Karaman",
        "uzmanSayisi": 3,
        "basvuruSayisi": 800,
        "imageUrl": "/assets/aistudio/Karaman_YEDAM_1_3b538470.png",
        "photos": [
          "/assets/aistudio/Karaman_YEDAM_1_3b538470.png",
          "/assets/aistudio/Karaman_YEDAM_1_aaf9df7f.jpeg"
        ]
      }
    ]
  },
  {
    "id": "kirikkale",
    "name": "Kırıkkale",
    "plate": 71,
    "region": "İç Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 3,
    "total": 5,
    "coordinates": {
      "x": 42,
      "y": 37.5
    },
    "subeler": [
      {
        "name": "Kırıkkale Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Kırıkkale",
        "phone": "0697 527 71 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Kirikkale_Sube_1_48b4d208.jpeg",
        "photos": [
          "/assets/aistudio/Kirikkale_Sube_1_48b4d208.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Kırıkkale YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Kırıkkale",
        "uzmanSayisi": 3,
        "basvuruSayisi": 808,
        "imageUrl": "/assets/aistudio/Kirikkale_YEDAM_1_3a346586.png",
        "photos": [
          "/assets/aistudio/Kirikkale_YEDAM_1_3a346586.png"
        ]
      }
    ]
  },
  {
    "id": "batman",
    "name": "Batman",
    "plate": 72,
    "region": "Güneydoğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 4,
    "total": 6,
    "coordinates": {
      "x": 76,
      "y": 53
    },
    "subeler": [
      {
        "name": "Batman Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Batman",
        "phone": "0704 527 72 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Batman_Sube_1_dc7b5d99.png",
        "photos": [
          "/assets/aistudio/Batman_Sube_1_dc7b5d99.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Batman YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Batman",
        "uzmanSayisi": 3,
        "basvuruSayisi": 816,
        "imageUrl": "/assets/aistudio/Batman_YEDAM_1_1cdca669.png",
        "photos": [
          "/assets/aistudio/Batman_YEDAM_1_1cdca669.png"
        ]
      }
    ]
  },
  {
    "id": "sirnak",
    "name": "Şırnak",
    "plate": 73,
    "region": "Güneydoğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 5,
    "total": 7,
    "coordinates": {
      "x": 82.5,
      "y": 61
    },
    "subeler": [
      {
        "name": "Şırnak Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Şırnak",
        "phone": "0711 527 73 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Sirnak_Sube_1_cac28514.png",
        "photos": [
          "/assets/aistudio/Sirnak_Sube_1_cac28514.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Şırnak YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Şırnak",
        "uzmanSayisi": 3,
        "basvuruSayisi": 824,
        "imageUrl": "/assets/aistudio/Sirnak_YEDAM_1_2_87cabddc.png",
        "photos": [
          "/assets/aistudio/Sirnak_YEDAM_1_2_87cabddc.png",
          "/assets/aistudio/Sirnak_YEDAM_1_a1c6df10.png"
        ]
      }
    ]
  },
  {
    "id": "bartin",
    "name": "Bartın",
    "plate": 74,
    "region": "Karadeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 6,
    "total": 8,
    "coordinates": {
      "x": 35.5,
      "y": 20
    },
    "subeler": [
      {
        "name": "Bartın Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Bartın",
        "phone": "0718 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Bartın YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Bartın",
        "uzmanSayisi": 3,
        "basvuruSayisi": 832,
        "imageUrl": "/assets/aistudio/Bartin_YEDAM_1_2_321c52bd.png",
        "photos": [
          "/assets/aistudio/Bartin_YEDAM_1_2_321c52bd.png",
          "/assets/aistudio/Bartin_YEDAM_1_a5b7fcdf.png"
        ]
      }
    ]
  },
  {
    "id": "ardahan",
    "name": "Ardahan",
    "plate": 75,
    "region": "Doğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 7,
    "total": 9,
    "coordinates": {
      "x": 82,
      "y": 21
    },
    "subeler": [
      {
        "name": "Ardahan Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Ardahan",
        "phone": "0725 527 75 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Ardahan_Sube_1_846f3b98.png",
        "photos": [
          "/assets/aistudio/Ardahan_Sube_1_846f3b98.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Ardahan YEDAM",
        "address": "İnönü Mah. Sağlık Cad. Ardahan",
        "uzmanSayisi": 4,
        "basvuruSayisi": 695
      }
    ]
  },
  {
    "id": "igdir",
    "name": "Iğdır",
    "plate": 76,
    "region": "Doğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 8,
    "total": 10,
    "coordinates": {
      "x": 89,
      "y": 33
    },
    "subeler": [
      {
        "name": "Iğdır Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Iğdır",
        "phone": "0732 527 76 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Igdir_Sube_1_9aaf8649.jpeg",
        "photos": [
          "/assets/aistudio/Igdir_Sube_1_9aaf8649.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Iğdır YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Iğdır",
        "uzmanSayisi": 3,
        "basvuruSayisi": 848,
        "imageUrl": "/assets/aistudio/Igdir_YEDAM_1_2454296a.png",
        "photos": [
          "/assets/aistudio/Igdir_YEDAM_1_2454296a.png"
        ]
      }
    ]
  },
  {
    "id": "yalova",
    "name": "Yalova",
    "plate": 77,
    "region": "Marmara",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 2,
    "total": 4,
    "coordinates": {
      "x": 22,
      "y": 29.5
    },
    "subeler": [
      {
        "name": "Yalova Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Yalova",
        "phone": "0739 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Yalova YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Yalova",
        "uzmanSayisi": 3,
        "basvuruSayisi": 856,
        "imageUrl": "/assets/aistudio/Yalova_YEDAM_1_16db44b2.png",
        "photos": [
          "/assets/aistudio/Yalova_YEDAM_1_16db44b2.png",
          "/assets/aistudio/Yalova_YEDAM_1_2_8ca6bdb9.png"
        ]
      }
    ]
  },
  {
    "id": "karabuk",
    "name": "Karabük",
    "plate": 78,
    "region": "Karadeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 3,
    "total": 5,
    "coordinates": {
      "x": 36,
      "y": 24.5
    },
    "subeler": [
      {
        "name": "Karabük Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Karabük",
        "phone": "0746 527 78 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Karabuk_Sube_1_327e09e3.png",
        "photos": [
          "/assets/aistudio/Karabuk_Sube_1_327e09e3.png",
          "/assets/aistudio/Karabuk_Sube_1_fefcbf95.jpeg"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Karabük YEDAM",
        "address": "İnönü Mah. Sağlık Cad. Karabük",
        "uzmanSayisi": 4,
        "basvuruSayisi": 710
      }
    ]
  },
  {
    "id": "kilis",
    "name": "Kilis",
    "plate": 79,
    "region": "Güneydoğu Anadolu",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 4,
    "total": 6,
    "coordinates": {
      "x": 57.5,
      "y": 71.5
    },
    "subeler": [
      {
        "name": "Kilis Şube Başkanlığı",
        "address": "Cumhuriyet Mah. Atatürk Cad. Kilis",
        "phone": "0753 527 19 20",
        "baskan": "Şube Yönetim Kurulu Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Kilis YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Kilis",
        "uzmanSayisi": 3,
        "basvuruSayisi": 872,
        "imageUrl": "/assets/aistudio/Kilis_YEDAM_1_2_6ad0f4bf.png",
        "photos": [
          "/assets/aistudio/Kilis_YEDAM_1_2_6ad0f4bf.png",
          "/assets/aistudio/Kilis_YEDAM_1_ae5ca412.png"
        ]
      }
    ]
  },
  {
    "id": "osmaniye",
    "name": "Osmaniye",
    "plate": 80,
    "region": "Akdeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 1,
    "kampCount": 1,
    "tasinmazCount": 5,
    "total": 9,
    "coordinates": {
      "x": 53.5,
      "y": 64.5
    },
    "subeler": [
      {
        "name": "Osmaniye Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Osmaniye",
        "phone": "0760 527 80 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Osmaniye_Sube_1_2_1fca44e9.png",
        "photos": [
          "/assets/aistudio/Osmaniye_Sube_1_2_1fca44e9.png",
          "/assets/aistudio/Osmaniye_Sube_1_5a97b348.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Osmaniye YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Osmaniye",
        "uzmanSayisi": 3,
        "basvuruSayisi": 880,
        "imageUrl": "/assets/aistudio/Osmaniye_YEDAM_1_dc313dc4.png",
        "photos": [
          "/assets/aistudio/Osmaniye_YEDAM_1_dc313dc4.png"
        ]
      }
    ],
    "genclikler": [
      {
        "name": "Osmaniye Yeşilay Gençlik Merkezi",
        "gonulluSayisi": 340
      }
    ],
    "kamplar": [
      CAMP_CENTERS[1]
    ]
  },
  {
    "id": "duzce",
    "name": "Düzce",
    "plate": 81,
    "region": "Karadeniz",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 1,
    "kampCount": 1,
    "tasinmazCount": 6,
    "total": 10,
    "coordinates": {
      "x": 31,
      "y": 28
    },
    "subeler": [
      {
        "name": "Düzce Şube Başkanlığı",
        "district": "",
        "address": "Merkez İlçe Merkezi, Düzce",
        "phone": "0767 527 81 00",
        "baskan": "Şube Yönetim Kurulu Başkanı",
        "imageUrl": "/assets/aistudio/Duzce_Sube_1_b062c0d3.png",
        "photos": [
          "/assets/aistudio/Duzce_Sube_1_b062c0d3.png"
        ]
      }
    ],
    "yedamlar": [
      {
        "name": "Düzce YEDAM",
        "district": "",
        "address": "Merkez Mah. Sağlık Sok. No:10, Düzce",
        "uzmanSayisi": 3,
        "basvuruSayisi": 888,
        "imageUrl": "/assets/aistudio/Duzce_YEDAM_1_5a13df44.png",
        "photos": [
          "/assets/aistudio/Duzce_YEDAM_1_5a13df44.png"
        ]
      }
    ],
    "genclikler": [
      {
        "name": "Düzce Yeşilay Gençlik Merkezi",
        "gonulluSayisi": 340
      }
    ],
    "kamplar": [
      CAMP_CENTERS[0]
    ]
  },
  {
    "id": "kktc",
    "name": "Kuzey Kıbrıs (KKTC)",
    "plate": 0,
    "region": "Kıbrıs",
    "subeCount": 1,
    "yedamCount": 1,
    "rehapCount": 0,
    "genclikCount": 0,
    "tasinmazCount": 2,
    "total": 4,
    "coordinates": {
      "x": 41.5,
      "y": 91.5
    },
    "subeler": [
      {
        "name": "KKTC Yeşilay Temsilciliği",
        "address": "Lefkoşa",
        "phone": "0392 228 19 20",
        "baskan": "Temsilcilik Başkanı"
      }
    ],
    "yedamlar": [
      {
        "name": "Lefkoşa YEDAM",
        "address": "Lefkoşa",
        "uzmanSayisi": 3,
        "basvuruSayisi": 180
      }
    ]
  }
];

export const PERSONNEL_LIST: PersonnelRecord[] = [
  {
    id: 'PER-001',
    adSoyad: 'Ahmet Faruk Yılmaz',
    firma: 'TÜRKİYE YEŞİLAY VAKFI',
    ogrenim: 'YÜKSEK LİSANS',
    cinsiyet: 'Erkek',
    medeniDurum: 'Evli',
    unvan: 'Genel Sekreter Yardımcısı',
    birim: 'Yönetim Hizmetleri',
    girisTarihi: '14.03.2019',
    sehir: 'İstanbul'
  },
  {
    id: 'PER-002',
    adSoyad: 'Zeynep Ayşe Demir',
    firma: 'TÜRKİYE YEŞİLAY VAKFI',
    ogrenim: 'LİSANS',
    cinsiyet: 'Kadın',
    medeniDurum: 'Evli',
    unvan: 'Kıdemli Klinik Psikolog',
    birim: 'YEDAM Koordinatörlüğü',
    girisTarihi: '02.09.2020',
    sehir: 'İstanbul'
  },
  {
    id: 'PER-003',
    adSoyad: 'Emre Çetinkaya',
    firma: 'YEŞİLAY TEKNOLOJİ A.Ş.',
    ogrenim: 'LİSANS',
    cinsiyet: 'Erkek',
    medeniDurum: 'Bekar',
    unvan: 'Yazılım Mimarı & Takım Lideri',
    birim: 'Yazılım Geliştirme',
    girisTarihi: '11.01.2023',
    sehir: 'İstanbul'
  },
  {
    id: 'PER-004',
    adSoyad: 'Büşra Elif Korkmaz',
    firma: 'TÜRKİYE YEŞİLAY CEMİYETİ',
    ogrenim: 'YÜKSEK LİSANS',
    cinsiyet: 'Kadın',
    medeniDurum: 'Bekar',
    unvan: 'Gençlik ve Gönüllülük Uzmanı',
    birim: 'Gönüllü Yönetimi',
    girisTarihi: '18.06.2021',
    sehir: 'Ankara'
  },
  {
    id: 'PER-005',
    adSoyad: 'Mustafa Kaan Şahin',
    firma: 'YEŞİLAY SPOR A.Ş.',
    ogrenim: 'LİSANS',
    cinsiyet: 'Erkek',
    medeniDurum: 'Evli',
    unvan: 'Spor Faaliyetleri Koordinatörü',
    birim: 'Kulüp Yönetimi',
    girisTarihi: '05.04.2022',
    sehir: 'İstanbul'
  },
  {
    id: 'PER-006',
    adSoyad: 'Merve Nur Aydın',
    firma: 'YEŞİLAY DANIŞMANLIK VE PAZARLAMA A.Ş.',
    ogrenim: 'LİSANS',
    cinsiyet: 'Kadın',
    medeniDurum: 'Evli',
    unvan: 'Pazarlama ve Marka Müdürü',
    birim: 'Ticari Operasyonlar',
    girisTarihi: '15.08.2021',
    sehir: 'İstanbul'
  },
  {
    id: 'PER-007',
    adSoyad: 'Selin Doğan',
    firma: 'YEŞİLAY TEKNOLOJİ A.Ş.',
    ogrenim: 'YÜKSEK LİSANS',
    cinsiyet: 'Kadın',
    medeniDurum: 'Bekar',
    unvan: 'Veri Bilimci & AI Araştırmacısı',
    birim: 'Ar-Ge Laboratuvarı',
    girisTarihi: '03.02.2024',
    sehir: 'İstanbul'
  },
  {
    id: 'PER-008',
    adSoyad: 'Burak Serdar Can',
    firma: 'TÜRKİYE YEŞİLAY VAKFI',
    ogrenim: 'DOKTORA',
    cinsiyet: 'Erkek',
    medeniDurum: 'Evli',
    unvan: 'Bağımlılık Araştırmaları Direktörü',
    birim: 'Enstitü & Bilim Kurulu',
    girisTarihi: '10.10.2017',
    sehir: 'İstanbul'
  },
  {
    id: 'PER-009',
    adSoyad: 'Esra Hilal Özdemir',
    firma: 'TÜRKİYE YEŞİLAY CEMİYETİ',
    ogrenim: 'Tanımsız',
    cinsiyet: 'Kadın',
    medeniDurum: 'Tanımsız',
    unvan: 'Proje Uzman Yardımcısı',
    birim: 'Paydaş İlişkileri',
    girisTarihi: '19.11.2023',
    sehir: 'İzmir'
  },
  {
    id: 'PER-010',
    adSoyad: 'Oğuzhan Polat',
    firma: 'TÜRKİYE YEŞİLAY VAKFI',
    ogrenim: 'ÖN LİSANS',
    cinsiyet: 'Erkek',
    medeniDurum: 'Evli',
    unvan: 'Tesis ve Taşınmaz Sorumlusu',
    birim: 'Destek Hizmetleri',
    girisTarihi: '22.04.2018',
    sehir: 'Bursa'
  },
  {
    id: 'PER-011',
    adSoyad: 'Dilek Karaca',
    firma: 'TÜRKİYE YEŞİLAY VAKFI',
    ogrenim: 'Tanımsız',
    cinsiyet: 'Kadın',
    medeniDurum: 'Tanımsız',
    unvan: 'Sosyal Hizmet Uzmanı',
    birim: 'YEDAM Saha Destek',
    girisTarihi: '01.07.2022',
    sehir: 'Antalya'
  },
  {
    id: 'PER-012',
    adSoyad: 'Kemal Aksoy',
    firma: 'YEŞİLAY DANIŞMANLIK VE PAZARLAMA A.Ş.',
    ogrenim: 'AÖF LİSANS',
    cinsiyet: 'Erkek',
    medeniDurum: 'Evli',
    unvan: 'Lojistik & Dağıtım Sorumlusu',
    birim: 'Tedarik Zinciri',
    girisTarihi: '09.05.2021',
    sehir: 'İstanbul'
  }
];

// Protocol list
export const PROTOCOLS_LIST: ProtocolRecord[] = [
  {
    id: 'PRT-2024-01',
    protokolNo: 'PRT-MEB-089',
    kurumAdi: 'T.C. Millî Eğitim Bakanlığı',
    konu: 'Türkiye Bağımlılıkla Mücadele (TBM) Eğitim Programı Kapsamında Okul Uygulamaları',
    kategori: 'Eğitim & Önleme',
    baslangicTarihi: '15.01.2023',
    bitisTarihi: '15.01.2027',
    durum: 'Aktif',
    koordinator: 'Dr. Mehmet Dinç'
  },
  {
    id: 'PRT-2024-02',
    protokolNo: 'PRT-SB-044',
    kurumAdi: 'T.C. Sağlık Bakanlığı',
    konu: 'YEDAM ve AMATEM Entegrasyonu ile Hasta Yönlendirme ve Sosyal Uyum İşbirliği',
    kategori: 'Sağlık & Rehabilitasyon',
    baslangicTarihi: '10.06.2022',
    bitisTarihi: '10.06.2026',
    durum: 'Aktif',
    koordinator: 'Prof. Dr. Peyami Çelikcan'
  },
  {
    id: 'PRT-2024-03',
    protokolNo: 'PRT-GSB-019',
    kurumAdi: 'T.C. Gençlik ve Spor Bakanlığı',
    konu: 'KYK Yurtlarında ve Gençlik Merkezlerinde Bağımsız Yaşam ve Spor Atölyeleri',
    kategori: 'Gençlik & Spor',
    baslangicTarihi: '01.09.2021',
    bitisTarihi: '01.09.2025',
    durum: 'Yenilemede',
    koordinator: 'Murat Erkan'
  },
  {
    id: 'PRT-2024-04',
    protokolNo: 'PRT-DIB-012',
    kurumAdi: 'Diyanet İşleri Başkanlığı',
    konu: 'Din Görevlilerine Yönelik Bağımlılık Farkındalık Seminerleri',
    kategori: 'Toplumsal Farkındalık',
    baslangicTarihi: '01.03.2020',
    bitisTarihi: '01.03.2025',
    durum: 'Aktif',
    koordinator: 'Ayşe Güler'
  },
  {
    id: 'PRT-2024-05',
    protokolNo: 'PRT-İBB-008',
    kurumAdi: 'İstanbul Büyükşehir Belediyesi',
    konu: 'Sosyal Destek ve YEDAM Danışanlarına İstihdam ve Mesleki Eğitim Desteği',
    kategori: 'Yerel Yönetimler',
    baslangicTarihi: '12.11.2022',
    bitisTarihi: '12.11.2026',
    durum: 'Aktif',
    koordinator: 'Hakan Şentürk'
  }
];

// Details for the 3 companies requested by user:
// 1. Yeşilay Danışmanlık Ve Pazarlama A.Ş
// 2. Yeşilay Spor A.Ş
// 3. Yeşilay Teknoloji A.Ş
export const COMPANIES_DATA: Record<string, CompanyMetric> = {
  danismanlik_pazarlama: {
    id: 'danismanlik_pazarlama',
    name: 'Yeşilay Danışmanlık ve Pazarlama A.Ş.',
    title: 'Ticari İktisadi İşletmeler ve Yeşilay Market Yönetimi',
    description: 'Yeşilay lisanslı ürünlerinin tasarımı, üretimi, satışı, kurumsal danışmanlık hizmetleri ve e-ticaret ekosistemini yönetir.',
    foundedYear: 2018,
    personelSayisi: 112,
    ciro: '148.5 Milyon ₺',
    aktifProjeler: 16,
    yonetimKuruluBaskani: 'Doç. Dr. Mehmet DİNÇ',
    genelMudur: 'Maya Cüneyt',
    ozet: 'Yeşilay Mağazaları, online alışveriş portalları ve kurumsal iş sağlığı danışmanlık operasyonlarını yürütür. Elde edilen gelirler cemiyetin bağımlılıkla mücadele faaliyetlerine aktarılır.',
    departmanlar: [
      { name: 'E-Ticaret & Yeşilay Market', count: 34 },
      { name: 'Kurumsal Danışmanlık & Eğitim', count: 28 },
      { name: 'Tedarik Zinciri & Lojistik', count: 26 },
      { name: 'Pazarlama ve Marka İletişimi', count: 24 }
    ],
    projeler: [
      { name: 'Yeşilay Market 2.0 B2B Platformu', status: 'Tamamlandı', progress: 100, desc: 'Kurumlar için kurumsal hediyelik ve eğitim materyalleri portali.' },
      { name: 'Kurumsal Bağımlılık Önleme Danışmanlığı', status: 'Devam Ediyor', progress: 75, desc: 'Büyük ölçekli 45 sanayi kuruluşunda iş sağlığı rehberliği.' },
      { name: 'Sıfır Atık Lisanslı Tekstil Koleksiyonu', status: 'Üretimde', progress: 60, desc: 'Geri dönüştürülmüş malzemelerle Yeşilay Spor giyim serisi.' }
    ]
  },
  spor_as: {
    id: 'spor_as',
    name: 'Yeşilay Spor A.Ş.',
    title: 'Bağımsız Yaşam İçin Spor, Kulüpler ve Tesisler',
    description: 'Sporu bağımlılıkların en güçlü panzehiri olarak konumlandıran, 81 ilde spor kulüpleri, bisiklet turları ve gençlik turnuvaları organize eden iştirak.',
    foundedYear: 2020,
    personelSayisi: 78,
    ciro: '42.3 Milyon ₺',
    aktifProjeler: 12,
    yonetimKuruluBaskani: 'Doç. Dr. Mehmet DİNÇ',
    genelMudur: 'Kemalettin Yılmaz',
    ozet: 'Geleneksel Yeşilay Bisiklet Turu, doğa yürüyüşleri, okçuluk ve amatör branşlarda 1,420 lisanslı sporcu ve 18 aktif spor tesisini yönetmektedir.',
    departmanlar: [
      { name: 'Spor Kulüpleri Koordinatörlüğü', count: 24 },
      { name: 'Etkinlik ve Turnuva Yönetimi', count: 20 },
      { name: 'Tesis & Saha İşletmeleri', count: 18 },
      { name: 'Antrenörlük & Sporcu Gelişimi', count: 16 }
    ],
    projeler: [
      { name: '12. Uluslararası Yeşilay Bisiklet Turu', status: 'Hazırlık Aşamasında', progress: 85, desc: '81 ilde eş zamanlı 60.000 katılımcı hedefi.' },
      { name: 'Yeşilay Spor Akademisi & Okçuluk', status: 'Aktif', progress: 95, desc: '14 gençlik merkezinde geleneksel okçuluk ve koşu kulüpleri.' },
      { name: 'Adım Adım Bağımsızlığa Maratonu', status: 'Planlamada', progress: 40, desc: 'Avrasya Maratonu Yeşilay yardımseverlik koşusu organizasyonu.' }
    ]
  },
  teknoloji_as: {
    id: 'teknoloji_as',
    name: 'Yeşilay Teknoloji A.Ş.',
    title: 'Dijital Sağlık, Yapay Zeka ve Bilişim Altyapısı',
    description: 'Yeşilay Bilgi Yönetim Sistemi, YEDAM vaka takip platformu, mobil uygulamalar ve yapay zeka destekli bağımlılık analitiği geliştiren teknoloji şirketi.',
    foundedYear: 2022,
    personelSayisi: 69,
    ciro: '86.2 Milyon ₺',
    aktifProjeler: 14,
    yonetimKuruluBaskani: 'Doç. Dr. Mehmet DİNÇ',
    genelMudur: 'Abdulkadir BOLAT',
    ozet: 'Yeşilay’ın tüm dijital dönüşüm süreçlerini ve sağlık bilişimi çözümlerini üretir. 115 YEDAM merkezinin uçtan uca KVKK uyumlu vaka takip yazılımlarını sağlar.',
    departmanlar: [
      { name: 'Yazılım Geliştirme (Full-Stack & Mobil)', count: 26 },
      { name: 'Veri Bilimi & Yapay Zeka Ar-Ge', count: 16 },
      { name: 'Siber Güvenlik, DevOps & Bulut', count: 14 },
      { name: 'Ürün Yönetimi ve UI/UX Tasarım', count: 13 }
    ],
    projeler: [
      { name: 'YEDAM 360 Klinik Takip Platformu', status: 'Canlıda', progress: 100, desc: '114 merkezde psikolog ve sosyal hizmet uzmanları tarafından kullanılan yapay zeka destekli vaka takip sistemi.' },
      { name: 'Bağımlılık Riski Erken Teşhis AI Motoru', status: 'Pilot Testte', progress: 70, desc: 'Anonim anket analizleriyle gençlerde erken risk tespiti modeli.' },
      { name: 'Yeşilay Mobil Süper App', status: 'Sürüm 2.4', progress: 90, desc: '1.2 milyon aktif kullanıcı, sigara bırakma takipçisi ve online uzman randevusu.' }
    ]
  }
};
