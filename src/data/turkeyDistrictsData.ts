import { TURKEY_PROVINCES } from './mockData';

export interface DistrictStats {
  id: string;
  name: string;
  provinceId: string;
  provinceName: string;
  plate: number;
  region: string;
  isMerkez: boolean;
  subeTemsilcilik: string;
  koordinator: string;
  gonulluSayisi: number;
  uyeSayisi: number;
  faaliyetSayisi: number;
  egitimSayisi: number;
  yedamDanisan: number;
  gencYesilayOkul: number;
  ulasilanKisi: number;
  bagimlilikBasvuru: {
    tutun: number;
    alkol: number;
    madde: number;
    kumar: number;
    internet: number;
  };
  aylikFaaliyet: { ay: string; sayi: number }[];
}

/**
 * Authentic Turkish districts for all 81 provinces + KKTC (82 total)
 */
export const PROVINCE_DISTRICTS_MAP: Record<string, string[]> = {
  adana: ['Seyhan', 'Çukurova', 'Yüreğir', 'Sarıçam', 'Ceyhan', 'Kozan', 'İmamoğlu', 'Pozantı'],
  adiyaman: ['Merkez', 'Kahta', 'Besni', 'Gölbaşı', 'Gerger', 'Sincik'],
  afyonkarahisar: ['Merkez', 'Sandıklı', 'Dinar', 'Bolvadin', 'Emirdağ', 'Şuhut', 'Çay'],
  agri: ['Merkez', 'Patnos', 'Doğubayazıt', 'Diyadin', 'Eleşkirt', 'Tutak'],
  amasya: ['Merkez', 'Merzifon', 'Suluova', 'Taşova', 'Gümüşhacıköy', 'Göynücek'],
  ankara: ['Çankaya', 'Keçiören', 'Yenimahalle', 'Mamak', 'Etimesgut', 'Sincan', 'Altındağ', 'Gölbaşı', 'Pursaklar', 'Polatlı'],
  antalya: ['Muratpaşa', 'Kepez', 'Konyaaltı', 'Alanya', 'Manavgat', 'Serik', 'Döşemealtı', 'Aksu', 'Kemer', 'Kaş'],
  artvin: ['Merkez', 'Hopa', 'Arhavi', 'Borçka', 'Yusufeli', 'Şavşat'],
  aydin: ['Efeler', 'Nazilli', 'Söke', 'Kuşadası', 'Didim', 'İncirliova', 'Çine'],
  balikesir: ['Karesi', 'Altıeylül', 'Bandırma', 'Edremit', 'Gönen', 'Ayvalık', 'Burhaniye', 'Susurluk'],
  bilecik: ['Merkez', 'Bozüyük', 'Osmaneli', 'Söğüt', 'Gölpazarı', 'Pazaryeri'],
  bingol: ['Merkez', 'Genç', 'Solhan', 'Karlıova', 'Adaklı', 'Kiğı'],
  bitlis: ['Merkez', 'Tatvan', 'Ahlat', 'Güroymak', 'Hizan', 'Adilcevaz'],
  bolu: ['Merkez', 'Gerede', 'Mudurnu', 'Göynük', 'Mengen', 'Yeniçağa'],
  burdur: ['Merkez', 'Bucak', 'Gölhisar', 'Yeşilova', 'Tefenni', 'Ağlasun'],
  bursa: ['Osmangazi', 'Nilüfer', 'Yıldırım', 'İnegöl', 'Gemlik', 'Mudanya', 'Mustafakemalpaşa', 'Gürsu', 'Kestel'],
  canakkale: ['Merkez', 'Biga', 'Çan', 'Gelibolu', 'Ayvacık', 'Ezine', 'Lapseki'],
  cankiri: ['Merkez', 'Çerkeş', 'Ilgaz', 'Kurşunlu', 'Şabanözü', 'Orta'],
  corum: ['Merkez', 'Sungurlu', 'Osmancık', 'İskilip', 'Alaca', 'Kargı'],
  denizli: ['Pamukkale', 'Merkezefendi', 'Çivril', 'Acıpayam', 'Tavas', 'Sarayköy', 'Honaz'],
  diyarbakir: ['Bağlar', 'Kayapınar', 'Yenişehir', 'Sur', 'Ergani', 'Bismil', 'Silvan', 'Çınar'],
  edirne: ['Merkez', 'Keşan', 'Uzunköprü', 'İpsala', 'Havsa', 'Enez'],
  elazig: ['Merkez', 'Kovancılar', 'Karakoçan', 'Palu', 'Baskil', 'Maden'],
  erzincan: ['Merkez', 'Tercan', 'Üzümlü', 'Refahiye', 'Çayırlı', 'İliç'],
  erzurum: ['Yakutiye', 'Palandöken', 'Aziziye', 'Horasan', 'Oltu', 'Pasinler', 'Aşkale'],
  eskisehir: ['Odunpazarı', 'Tepebaşı', 'Sivrihisar', 'Çifteler', 'Seyitgazi', 'Alpu'],
  gaziantep: ['Şahinbey', 'Şehitkamil', 'Nizip', 'İslahiye', 'Nurdağı', 'Oğuzeli', 'Araban'],
  giresun: ['Merkez', 'Bulancak', 'Espiye', 'Görele', 'Tirebolu', 'Şebinkarahisar'],
  gumushane: ['Merkez', 'Kelkit', 'Şiran', 'Kürtün', 'Torul', 'Köse'],
  hakkari: ['Merkez', 'Yüksekova', 'Şemdinli', 'Çukurca', 'Derecik'],
  hatay: ['Antakya', 'İskenderun', 'Defne', 'Dörtyol', 'Samandağ', 'Kırıkhan', 'Reyhanlı', 'Arsuz'],
  isparta: ['Merkez', 'Yalvaç', 'Eğirdir', 'Şarkikaraağaç', 'Gelendost', 'Keçiborlu'],
  mersin: ['Yenişehir', 'Mezitli', 'Toroslar', 'Akdeniz', 'Tarsus', 'Erdemli', 'Silifke', 'Anamur'],
  istanbul: ['Fatih', 'Kadıköy', 'Üsküdar', 'Beşiktaş', 'Bakırköy', 'Şişli', 'Başakşehir', 'Pendik', 'Bağcılar', 'Maltepe', 'Beykoz', 'Esenyurt'],
  izmir: ['Konak', 'Karşıyaka', 'Bornova', 'Buca', 'Bayraklı', 'Çiğli', 'Gaziemir', 'Torbalı', 'Urla', 'Menemen'],
  kars: ['Merkez', 'Kağızman', 'Sarıkamış', 'Selim', 'Digor', 'Arpaçay'],
  kastamonu: ['Merkez', 'Tosya', 'Taşköprü', 'Cide', 'İnebolu', 'Araç'],
  kayseri: ['Melikgazi', 'Kocasinan', 'Talas', 'Develi', 'Yahyalı', 'Bünyan', 'İncesu'],
  kirklareli: ['Merkez', 'Lüleburgaz', 'Babaeski', 'Vize', 'Pınarhisar', 'Demirköy'],
  kirsehir: ['Merkez', 'Kaman', 'Mucur', 'Çiçekdağı', 'Akpınar', 'Boztepe'],
  kocaeli: ['İzmit', 'Gebze', 'Darıca', 'Gölcük', 'Körfez', 'Derince', 'Başiskele', 'Kartepe', 'Çayırova'],
  konya: ['Selçuklu', 'Meram', 'Karatay', 'Ereğli', 'Akşehir', 'Beyşehir', 'Çumra', 'Seydişehir'],
  kutahya: ['Merkez', 'Tavşanlı', 'Simav', 'Gediz', 'Emet', 'Domaniç'],
  malatya: ['Battalgazi', 'Yeşilyurt', 'Doğanşehir', 'Akçadağ', 'Darende', 'Hekimhan'],
  manisa: ['Yunusemre', 'Şehzadeler', 'Akhisar', 'Turgutlu', 'Salihli', 'Soma', 'Alaşehir', 'Saruhanlı'],
  kahramanmaras: ['Onikişubat', 'Dulkadiroğlu', 'Elbistan', 'Afşin', 'Türkoğlu', 'Pazarcık', 'Göksun'],
  mardin: ['Artuklu', 'Kızıltepe', 'Midyat', 'Nusaybin', 'Derik', 'Mazıdağı', 'Savur'],
  mugla: ['Menteşe', 'Bodrum', 'Fethiye', 'Milas', 'Marmaris', 'Ortaca', 'Dalaman', 'Datça'],
  mus: ['Merkez', 'Bulanık', 'Malazgirt', 'Varto', 'Hasköy', 'Korkut'],
  nevsehir: ['Merkez', 'Ürgüp', 'Avanos', 'Gülşehir', 'Derinkuyu', 'Kozaklı'],
  nigde: ['Merkez', 'Bor', 'Çiftlik', 'Ulukışla', 'Altunhisar', 'Çamardı'],
  ordu: ['Altınordu', 'Ünye', 'Fatsa', 'Perşembe', 'Kumru', 'Korgan', 'Gölköy'],
  rize: ['Merkez', 'Çayeli', 'Ardeşen', 'Pazar', 'Fındıklı', 'Güneysu'],
  sakarya: ['Adapazarı', 'Serdivan', 'Akyazı', 'Erenler', 'Hendek', 'Karasu', 'Sapanca', 'Arifiye'],
  samsun: ['İlkadım', 'Atakum', 'Bafra', 'Çarşamba', 'Canik', 'Vezirköprü', 'Terme', 'Tekkeköy'],
  siirt: ['Merkez', 'Kurtalan', 'Pervari', 'Baykan', 'Şirvan', 'Eruh'],
  sinop: ['Merkez', 'Boyabat', 'Gerze', 'Ayancık', 'Durağan', 'Türkeli'],
  sivas: ['Merkez', 'Şarkışla', 'Yıldızeli', 'Suşehri', 'Gemerek', 'Zara', 'Kangal'],
  tekirdag: ['Süleymanpaşa', 'Çorlu', 'Çerkezköy', 'Kapaklı', 'Ergene', 'Malkara', 'Saray', 'Şarköy'],
  tokat: ['Merkez', 'Erbaa', 'Turhal', 'Niksar', 'Zile', 'Reşadiye'],
  trabzon: ['Ortahisar', 'Akçaabat', 'Araklı', 'Of', 'Yomra', 'Vakfıkebir', 'Sürmene', 'Maçka'],
  tunceli: ['Merkez', 'Pertek', 'Mazgirt', 'Çemişgezek', 'Hozat', 'Ovacık'],
  sanliurfa: ['Haliliye', 'Eyyübiye', 'Karaköprü', 'Siverek', 'Viranşehir', 'Suruç', 'Akçakale', 'Birecik'],
  usak: ['Merkez', 'Banaz', 'Eşme', 'Sivaslı', 'Ulubey', 'Karahallı'],
  van: ['İpekyolu', 'Tuşba', 'Edremit', 'Erciş', 'Özalp', 'Çaldıran', 'Başkale', 'Gevaş'],
  yozgat: ['Merkez', 'Sorgun', 'Akdağmadeni', 'Yerköy', 'Sarıkaya', 'Boğazlıyan'],
  zonguldak: ['Merkez', 'Ereğli', 'Çaycuma', 'Devrek', 'Kozlu', 'Kilimli', 'Alaplı'],
  aksaray: ['Merkez', 'Ortaköy', 'Eskil', 'Gülağaç', 'Güzelyurt', 'Ağaçören'],
  bayburt: ['Merkez', 'Demirözü', 'Aydıntepe'],
  karaman: ['Merkez', 'Ermenek', 'Sarıveliler', 'Ayrancı', 'Kazımkarabekir', 'Başyayla'],
  kirikkale: ['Merkez', 'Yahşihan', 'Keskin', 'Delice', 'Sulakyurt', 'Bahşılı'],
  batman: ['Merkez', 'Kozluk', 'Sason', 'Beşiri', 'Gercüş', 'Hasankeyf'],
  sirnak: ['Merkez', 'Cizre', 'Silopi', 'İdil', 'Uludere', 'Beytüşşebap'],
  bartin: ['Merkez', 'Ulus', 'Amasra', 'Kurucaşile'],
  ardahan: ['Merkez', 'Göle', 'Çıldır', 'Hanak', 'Posof', 'Damal'],
  igdir: ['Merkez', 'Tuzluca', 'Aralık', 'Karakoyunlu'],
  yalova: ['Merkez', 'Çiftlikköy', 'Çınarcık', 'Altınova', 'Armutlu', 'Termal'],
  karabuk: ['Merkez', 'Safranbolu', 'Yenice', 'Eskipazar', 'Eflani', 'Ovacık'],
  kilis: ['Merkez', 'Musabeyli', 'Elbeyli', 'Polateli'],
  osmaniye: ['Merkez', 'Kadirli', 'Düziçi', 'Bahçe', 'Toprakkale', 'Sumbas', 'Hasanbeyli'],
  duzce: ['Merkez', 'Akçakoca', 'Gölyaka', 'Kaynaşlı', 'Çilimli', 'Gümüşova', 'Cumayeri', 'Yığılca'],
  kktc: ['Lefkoşa', 'Gazimağusa', 'Girne', 'Güzelyurt', 'İskele', 'Lefke'],
};

const COORDINATOR_NAMES = [
  'Ahmet Yılmaz',
  'Zeynep Karaca',
  'Mehmet Demir',
  'Elif Kaya',
  'Mustafa Şahin',
  'Ayşe Çelik',
  'Emre Arslan',
  'Fatma Aydın',
  'Burak Özkan',
  'Merve Yıldız',
  'Hakan Koç',
  'Seda Aksoy',
  'Oğuzhan Bulut',
  'Büşra Polat',
  'Yusuf Korkmaz',
  'Esra Güneş',
  'Kerem Doğan',
  'Kübra Erdoğan',
  'İbrahim Çetin',
  'Selin Yalçın',
];

const MONTHS = ['Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas'];

let activeDistrictsSeed = 0;

function buildDistrictsForProvince(provinceId: string): DistrictStats[] {
  const province = TURKEY_PROVINCES.find((p) => p.id === provinceId);
  if (!province) return [];

  const names = PROVINCE_DISTRICTS_MAP[provinceId] || ['Merkez', 'Kuzey İlçe', 'Güney İlçe', 'Doğu İlçe'];
  const metroScale =
    provinceId === 'istanbul'
      ? 2.4
      : provinceId === 'ankara' || provinceId === 'izmir'
      ? 1.9
      : province.subeCount >= 2 || province.yedamCount >= 2
      ? 1.35
      : 1;

  return names.map((distName, idx) => {
    const seedOffset = activeDistrictsSeed > 0 ? ((activeDistrictsSeed * (idx + 7) + province.plate * 13) % 97) : 0;
    const randMult = activeDistrictsSeed > 0 ? 0.68 + (((activeDistrictsSeed * 37 + province.plate * 19 + idx * 29) % 70) / 100) : 1;
    const seed = (province.plate * 31 + idx * 17 + distName.length * 7 + seedOffset) % 100;
    const isCentral = idx === 0 || (idx === 1 && metroScale > 1.5);
    const weight = isCentral ? 1.55 : Math.max(0.45, 1.15 - idx * 0.085);

    const gonulluSayisi = Math.max(8, Math.round((48 + (seed % 42)) * weight * metroScale * randMult));
    const uyeSayisi = Math.round(gonulluSayisi * (2.6 + (seed % 9) * 0.14));
    const faaliyetSayisi = Math.max(6, Math.round((12 + (seed % 14)) * weight * Math.min(1.6, metroScale) * randMult));
    const egitimSayisi = Math.max(4, Math.round((9 + ((seed + 11) % 12)) * weight * Math.min(1.5, metroScale) * randMult));
    const yedamDanisan = Math.max(
      18,
      Math.round((55 + ((seed + 23) % 65)) * weight * metroScale * (province.yedamCount > 0 ? 1 : 0.4) * randMult)
    );
    const gencYesilayOkul = Math.max(2, Math.round((6 + (seed % 9)) * weight * Math.min(1.7, metroScale) * (0.8 + (randMult - 0.68) * 0.6)));
    const ulasilanKisi = Math.round((faaliyetSayisi * 165 + egitimSayisi * 120 + gonulluSayisi * 9));

    // Exact 5 addiction breakdown summing to yedamDanisan
    const alkol = Math.round(yedamDanisan * (0.20 + (seed % 5) * 0.01));
    const madde = Math.round(yedamDanisan * (0.17 + ((seed + 2) % 5) * 0.01));
    const kumar = Math.round(yedamDanisan * (0.12 + ((seed + 4) % 5) * 0.01));
    const internet = Math.round(yedamDanisan * (0.08 + ((seed + 1) % 4) * 0.01));
    const tutun = Math.max(0, yedamDanisan - alkol - madde - kumar - internet);

    // 6-month trend summing cleanly near faaliyetSayisi
    const monthWeights = [0.14, 0.16, 0.15, 0.18, 0.19, 0.18];
    const aylikFaaliyet = MONTHS.map((ay, mIdx) => ({
      ay,
      sayi: Math.max(1, Math.round(faaliyetSayisi * monthWeights[mIdx] * (0.85 + ((seed + mIdx * 7 + seedOffset) % 7) * 0.06))),
    }));

    const koordinator = COORDINATOR_NAMES[(province.plate + idx * 3) % COORDINATOR_NAMES.length];
    const subeTemsilcilik =
      idx === 0
        ? `${province.name} Şube Merkezi`
        : idx < Math.max(1, province.subeCount)
        ? `${distName} Şube Başkanlığı`
        : `${distName} İlçe Temsilciliği`;

    return {
      id: `${provinceId}_${idx}`,
      name: distName,
      provinceId,
      provinceName: province.name,
      plate: province.plate,
      region: province.region,
      isMerkez: idx === 0,
      subeTemsilcilik,
      koordinator,
      gonulluSayisi,
      uyeSayisi,
      faaliyetSayisi,
      egitimSayisi,
      yedamDanisan,
      gencYesilayOkul,
      ulasilanKisi,
      bagimlilikBasvuru: { tutun, alkol, madde, kumar, internet },
      aylikFaaliyet,
    };
  });
}

const DISTRICTS_CACHE: Record<string, DistrictStats[]> = {};

export function setDistrictsRandomSeed(seed: number): void {
  activeDistrictsSeed = seed;
  for (const key of Object.keys(DISTRICTS_CACHE)) {
    delete DISTRICTS_CACHE[key];
  }
}

export function getDistrictsForProvince(provinceId: string): DistrictStats[] {
  if (!DISTRICTS_CACHE[provinceId]) {
    DISTRICTS_CACHE[provinceId] = buildDistrictsForProvince(provinceId);
  }
  return DISTRICTS_CACHE[provinceId];
}

export function getDistrictsForProvinceName(provinceName: string): DistrictStats[] {
  const found = TURKEY_PROVINCES.find(
    (p) => p.name.toLocaleLowerCase('tr-TR') === provinceName.toLocaleLowerCase('tr-TR')
  );
  if (!found) return [];
  return getDistrictsForProvince(found.id);
}

export const ALL_PROVINCE_LIST = [...TURKEY_PROVINCES].sort((a, b) =>
  a.name.localeCompare(b.name, 'tr')
);

export const ALL_PROVINCE_NAMES: string[] = ALL_PROVINCE_LIST.map((p) => p.name);
