import React, { useState, useEffect } from 'react';
import {
  Building2,
  Car,
  ShieldCheck,
  ClipboardCheck,
  Search,
  Wrench,
  Zap,
  Thermometer,
  HardHat,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Truck,
  FileText,
  Sparkles,
  Activity,
  Warehouse,
  Package,
  ArrowDownLeft,
  ArrowUpRight,
  Boxes,
  MapPin,
} from 'lucide-react';

interface IdariOperasyonRecord {
  id: string;
  hizmetAlani: string;
  kategori: 'Filo & Ulaşım' | 'Güvenlik & İSG' | 'Tesis & Destek' | 'Lojistik & Evrak';
  sorumlu: string;
  lokasyon: string;
  aylikTalep: number;
  tamamlanmaOrani: number;
  durum: 'Aktif' | 'Planlı Kontrol' | 'Yoğun';
}

const IDARI_OPERASYONLAR: IdariOperasyonRecord[] = [
  {
    id: 'IDR-101',
    hizmetAlani: 'Kurumsal Araç Filo & Görevlendirme Yönetimi',
    kategori: 'Filo & Ulaşım',
    sorumlu: 'Murat Kaya',
    lokasyon: 'Genel Merkez (Sepetçiler Kasrı)',
    aylikTalep: 184,
    tamamlanmaOrani: 98,
    durum: 'Aktif',
  },
  {
    id: 'IDR-102',
    hizmetAlani: '7/24 Fiziki Güvenlik & Ziyaretçi Kabul Sistemi',
    kategori: 'Güvenlik & İSG',
    sorumlu: 'Hakan Demir',
    lokasyon: 'Genel Merkez & Ek Hizmet Binaları',
    aylikTalep: 92,
    tamamlanmaOrani: 100,
    durum: 'Aktif',
  },
  {
    id: 'IDR-103',
    hizmetAlani: 'Temizlik, Hijyen ve Çevre Düzenleme Hizmetleri',
    kategori: 'Tesis & Destek',
    sorumlu: 'Ayşe Şahin',
    lokasyon: 'İstanbul Kampüs & YEDAM Merkezleri',
    aylikTalep: 146,
    tamamlanmaOrani: 96,
    durum: 'Aktif',
  },
  {
    id: 'IDR-104',
    hizmetAlani: 'Yemekhane, Protokol İkram ve Etkinlik Lojistiği',
    kategori: 'Tesis & Destek',
    sorumlu: 'Selin Arslan',
    lokasyon: 'Sepetçiler Kasrı & Konferans Salonu',
    aylikTalep: 118,
    tamamlanmaOrani: 95,
    durum: 'Yoğun',
  },
  {
    id: 'IDR-105',
    hizmetAlani: '81 İl Şube Materyal Dağıtım & Kargo Sevkiyatı',
    kategori: 'Lojistik & Evrak',
    sorumlu: 'Kemal Özdemir',
    lokasyon: 'Merkez Lojistik Deposu',
    aylikTalep: 235,
    tamamlanmaOrani: 94,
    durum: 'Yoğun',
  },
  {
    id: 'IDR-106',
    hizmetAlani: 'İş Sağlığı ve Güvenliği (İSG) Periyodik Denetimleri',
    kategori: 'Güvenlik & İSG',
    sorumlu: 'Dr. Zeynep Aydın',
    lokasyon: 'Tüm Merkez ve İştirak Binaları',
    aylikTalep: 42,
    tamamlanmaOrani: 91,
    durum: 'Planlı Kontrol',
  },
];

interface TeknikIsRecord {
  id: string;
  isTanimi: string;
  kategori: 'Elektrik & Enerji' | 'HVAC & Mekanik' | 'Tadilat & Kurulum' | 'Yangın & Otomasyon';
  lokasyon: string;
  sorumluEkip: string;
  oncelik: 'Yüksek' | 'Normal' | 'Planlı';
  ilerleme: number;
  durum: 'Tamamlandı' | 'Devam Ediyor' | 'Planlandı';
}

const TEKNIK_ISLER: TeknikIsRecord[] = [
  {
    id: 'TKN-201',
    isTanimi: 'Sepetçiler Kasrı Tarihi Yapı Aydınlatma & Pano Revizyonu',
    kategori: 'Elektrik & Enerji',
    lokasyon: 'İstanbul / Fatih (Genel Merkez)',
    sorumluEkip: 'Elektrik & Otomasyon Ekibi',
    oncelik: 'Yüksek',
    ilerleme: 92,
    durum: 'Devam Ediyor',
  },
  {
    id: 'TKN-202',
    isTanimi: 'Yeni Açılacak YEDAM Merkezleri Standart Tadilat & Kurulumu',
    kategori: 'Tadilat & Kurulum',
    lokasyon: 'İstanbul (Fatih) & İzmir (Bornova)',
    sorumluEkip: 'Yapı & Mimari Teknik Ekip',
    oncelik: 'Yüksek',
    ilerleme: 78,
    durum: 'Devam Ediyor',
  },
  {
    id: 'TKN-203',
    isTanimi: 'VRF İklimlendirme ve Havalandırma Periyodik Kış Bakımı',
    kategori: 'HVAC & Mekanik',
    lokasyon: 'Genel Merkez & Ek Binalar',
    sorumluEkip: 'Mekanik Tesisat Ekibi',
    oncelik: 'Planlı',
    ilerleme: 100,
    durum: 'Tamamlandı',
  },
  {
    id: 'TKN-204',
    isTanimi: 'Düzce Yaylagöl Kamp Merkezi Jeneratör & Su Arıtma Kontrolü',
    kategori: 'Elektrik & Enerji',
    lokasyon: 'Düzce / Gölyaka Kampüsü',
    sorumluEkip: 'Saha Teknik Müdahale Ekibi',
    oncelik: 'Normal',
    ilerleme: 100,
    durum: 'Tamamlandı',
  },
  {
    id: 'TKN-205',
    isTanimi: 'Yangın Algılama, Sprinkler ve Acil Yönlendirme Testleri',
    kategori: 'Yangın & Otomasyon',
    lokasyon: 'REHAB & Gençlik Merkezleri',
    sorumluEkip: 'Bina Otomasyon & Güvenlik Ekibi',
    oncelik: 'Yüksek',
    ilerleme: 85,
    durum: 'Devam Ediyor',
  },
  {
    id: 'TKN-206',
    isTanimi: 'Çatı Tipi Güneş Enerjisi (GES) Verimlilik ve İzleme Entegrasyonu',
    kategori: 'Elektrik & Enerji',
    lokasyon: 'Bursa & Düzce REHAB/Kamp Tesisleri',
    sorumluEkip: 'Enerji Yönetimi Birimi',
    oncelik: 'Planlı',
    ilerleme: 45,
    durum: 'Planlandı',
  },
];

interface WarehouseLocation {
  id: string;
  name: string;
  city: string;
  areaM2: number;
  occupancy: number;
  skuCount: number;
  totalUnits: number;
  manager: string;
  status: 'Normal' | 'Yüksek Doluluk';
}

interface InventoryItem {
  code: string;
  name: string;
  category:
    | 'Eğitim & TBM Materyali'
    | 'Kurumsal Yayın & Promosyon'
    | 'Demirbaş & Ofis'
    | 'Kamp & Saha Ekipmanı'
    | 'Sarf & Hijyen';
  warehouseId: string;
  warehouseName: string;
  currentStock: number;
  unit: string;
  minThreshold: number;
  lastMovement: string;
  status: 'Yeterli' | 'Kritik Stok' | 'Sevkiyatta';
}

interface WarehouseMovement {
  id: string;
  date: string;
  type: 'Giriş' | 'Çıkış';
  item: string;
  quantity: string;
  target: string;
  warehouse: string;
}

const WAREHOUSE_LOCATIONS: WarehouseLocation[] = [
  {
    id: 'merkez_tuzla',
    name: 'İstanbul Merkez Lojistik Deposu',
    city: 'İstanbul / Tuzla',
    areaM2: 3200,
    occupancy: 84,
    skuCount: 742,
    totalUnits: 294500,
    manager: 'Kemal Özdemir',
    status: 'Yüksek Doluluk',
  },
  {
    id: 'sepetciler_sarf',
    name: 'Sepetçiler Kasrı Arşiv & Hızlı Sarf Deposu',
    city: 'İstanbul / Fatih',
    areaM2: 850,
    occupancy: 71,
    skuCount: 214,
    totalUnits: 48200,
    manager: 'Emre Yılmaz',
    status: 'Normal',
  },
  {
    id: 'ankara_bolge',
    name: 'Ankara İç Anadolu Bölge Dağıtım Deposu',
    city: 'Ankara / Yenimahalle',
    areaM2: 1400,
    occupancy: 76,
    skuCount: 198,
    totalUnits: 102400,
    manager: 'Burak Karahan',
    status: 'Normal',
  },
  {
    id: 'duzce_kamp',
    name: 'Düzce Kamp & Saha Ekipman Deposu',
    city: 'Düzce / Gölyaka',
    areaM2: 1000,
    occupancy: 68,
    skuCount: 130,
    totalUnits: 41400,
    manager: 'Serkan Aktaş',
    status: 'Normal',
  },
];

const INVENTORY_ITEMS: InventoryItem[] = [
  {
    code: 'DEP-1001',
    name: 'TBM Lise & Üniversite Eğitim Kitapçığı Seti (2026 Baskı)',
    category: 'Eğitim & TBM Materyali',
    warehouseId: 'merkez_tuzla',
    warehouseName: 'İstanbul Merkez Lojistik Deposu',
    currentStock: 84500,
    unit: 'Set',
    minThreshold: 20000,
    lastMovement: '01.12.2026 · -3.200 Set (Ege Şubeleri)',
    status: 'Yeterli',
  },
  {
    code: 'DEP-1002',
    name: 'Yeşilay Çocuk & Gençlik Farkındalık Dergisi Paketi',
    category: 'Kurumsal Yayın & Promosyon',
    warehouseId: 'merkez_tuzla',
    warehouseName: 'İstanbul Merkez Lojistik Deposu',
    currentStock: 62000,
    unit: 'Adet',
    minThreshold: 15000,
    lastMovement: '30.11.2026 · +25.000 Adet (Matbaa Teslimi)',
    status: 'Yeterli',
  },
  {
    code: 'DEP-1003',
    name: 'Genç Yeşilay Gönüllü Yeleği & Sırt Çantası Kiti',
    category: 'Kurumsal Yayın & Promosyon',
    warehouseId: 'merkez_tuzla',
    warehouseName: 'İstanbul Merkez Lojistik Deposu',
    currentStock: 1850,
    unit: 'Kit',
    minThreshold: 2500,
    lastMovement: '01.12.2026 · -950 Kit (Üniversite Kulüpleri)',
    status: 'Kritik Stok',
  },
  {
    code: 'DEP-1004',
    name: 'YEDAM 115 Kurumsal Roll-Up & Tanıtım Standı',
    category: 'Kurumsal Yayın & Promosyon',
    warehouseId: 'ankara_bolge',
    warehouseName: 'Ankara İç Anadolu Bölge Dağıtım Deposu',
    currentStock: 145,
    unit: 'Takım',
    minThreshold: 200,
    lastMovement: '29.11.2026 · -40 Takım (İç Anadolu YEDAM)',
    status: 'Kritik Stok',
  },
  {
    code: 'DEP-1005',
    name: '4 Mevsim Doğa Kamp Çadırı & Uyku Tulumu Seti',
    category: 'Kamp & Saha Ekipmanı',
    warehouseId: 'duzce_kamp',
    warehouseName: 'Düzce Kamp & Saha Ekipman Deposu',
    currentStock: 420,
    unit: 'Set',
    minThreshold: 150,
    lastMovement: '28.11.2026 · +120 Set (Yeni Alım Girişi)',
    status: 'Yeterli',
  },
  {
    code: 'DEP-1006',
    name: 'YEDAM Klinik Görüşme Odası Mobilya & Demirbaş Paketi',
    category: 'Demirbaş & Ofis',
    warehouseId: 'merkez_tuzla',
    warehouseName: 'İstanbul Merkez Lojistik Deposu',
    currentStock: 26,
    unit: 'Oda Seti',
    minThreshold: 10,
    lastMovement: '27.11.2026 · -4 Oda Seti (Bornova YEDAM)',
    status: 'Sevkiyatta',
  },
  {
    code: 'DEP-1007',
    name: 'Saha Etkinlikleri Taşınabilir Ses Sistemi & Çadır Tente',
    category: 'Kamp & Saha Ekipmanı',
    warehouseId: 'ankara_bolge',
    warehouseName: 'Ankara İç Anadolu Bölge Dağıtım Deposu',
    currentStock: 34,
    unit: 'Takım',
    minThreshold: 15,
    lastMovement: '26.11.2026 · -6 Takım (Konya & Kayseri)',
    status: 'Yeterli',
  },
  {
    code: 'DEP-1008',
    name: 'İlköğretim Bağımsızlık Atölyesi Uygulama Kutusu',
    category: 'Eğitim & TBM Materyali',
    warehouseId: 'ankara_bolge',
    warehouseName: 'Ankara İç Anadolu Bölge Dağıtım Deposu',
    currentStock: 920,
    unit: 'Kutu',
    minThreshold: 1200,
    lastMovement: '01.12.2026 · -480 Kutu (MEB Okul Dağıtımı)',
    status: 'Kritik Stok',
  },
  {
    code: 'DEP-1009',
    name: 'Genel Merkez Ofis Kırtasiye, Toner & Arşiv Sarf Paketi',
    category: 'Sarf & Hijyen',
    warehouseId: 'sepetciler_sarf',
    warehouseName: 'Sepetçiler Kasrı Arşiv & Hızlı Sarf Deposu',
    currentStock: 1420,
    unit: 'Koli',
    minThreshold: 400,
    lastMovement: '02.12.2026 · -38 Koli (Direktörlük Talepleri)',
    status: 'Yeterli',
  },
  {
    code: 'DEP-1010',
    name: 'İSG İlk Yardım Çantası & Acil Durum Müdahale Kiti',
    category: 'Sarf & Hijyen',
    warehouseId: 'sepetciler_sarf',
    warehouseName: 'Sepetçiler Kasrı Arşiv & Hızlı Sarf Deposu',
    currentStock: 68,
    unit: 'Adet',
    minThreshold: 100,
    lastMovement: '25.11.2026 · -25 Adet (Şube Yenileme)',
    status: 'Kritik Stok',
  },
];

const RECENT_MOVEMENTS: WarehouseMovement[] = [
  {
    id: 'HRK-901',
    date: '02.12.2026 · 09:40',
    type: 'Çıkış',
    item: 'Genel Merkez Ofis Kırtasiye & Sarf Paketi',
    quantity: '38 Koli',
    target: 'Genel Merkez Direktörlükleri',
    warehouse: 'Sepetçiler Kasrı Deposu',
  },
  {
    id: 'HRK-902',
    date: '01.12.2026 · 16:15',
    type: 'Çıkış',
    item: 'TBM Lise & Üniversite Eğitim Kitapçığı Seti',
    quantity: '3.200 Set',
    target: 'İzmir, Manisa & Aydın Şubeleri',
    warehouse: 'İstanbul Merkez Deposu',
  },
  {
    id: 'HRK-903',
    date: '01.12.2026 · 13:20',
    type: 'Çıkış',
    item: 'Genç Yeşilay Gönüllü Yeleği & Çanta Kiti',
    quantity: '950 Kit',
    target: 'Ankara & Konya Üniversite Kulüpleri',
    warehouse: 'İstanbul Merkez Deposu',
  },
  {
    id: 'HRK-904',
    date: '30.11.2026 · 15:05',
    type: 'Giriş',
    item: 'Yeşilay Çocuk & Gençlik Farkındalık Dergisi',
    quantity: '25.000 Adet',
    target: 'Resmi Matbaa Teslimatı',
    warehouse: 'İstanbul Merkez Deposu',
  },
  {
    id: 'HRK-905',
    date: '28.11.2026 · 11:30',
    type: 'Giriş',
    item: '4 Mevsim Doğa Kamp Çadırı & Uyku Tulumu',
    quantity: '120 Set',
    target: 'Düzce Yaylagöl Kamp Hazırlığı',
    warehouse: 'Düzce Kamp Deposu',
  },
];

interface IdariTeknikViewProps {
  subitemId: string;
  onSelectSubitem?: (subitemId: string) => void;
}

export const IdariTeknikView: React.FC<IdariTeknikViewProps> = ({
  subitemId,
  onSelectSubitem,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('Tümü');
  const [selectedWarehouseId, setSelectedWarehouseId] = useState<string>('all');

  useEffect(() => {
    setSearchTerm('');
    setCategoryFilter('Tümü');
    setSelectedWarehouseId('all');
  }, [subitemId]);

  // 1B. İDARİ İŞLER BİRİMİ -> DEPO & STOK VERİLERİ
  if (subitemId === 'idari_depo_verileri') {
    const stockCategories = [
      'Tümü',
      'Eğitim & TBM Materyali',
      'Kurumsal Yayın & Promosyon',
      'Demirbaş & Ofis',
      'Kamp & Saha Ekipmanı',
      'Sarf & Hijyen',
    ];

    const filteredInventory = INVENTORY_ITEMS.filter((item) => {
      const matchesWarehouse =
        selectedWarehouseId === 'all' || item.warehouseId === selectedWarehouseId;
      const matchesCat = categoryFilter === 'Tümü' || item.category === categoryFilter;
      const q = searchTerm.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.warehouseName.toLowerCase().includes(q);
      return matchesWarehouse && matchesCat && matchesSearch;
    });

    const criticalCount = INVENTORY_ITEMS.filter((i) => i.status === 'Kritik Stok').length;

    return (
      <div className="flex-1 p-6 overflow-y-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 uppercase tracking-wide">
                İdari ve Teknik İşler Direktörlüğü
              </span>
              <span className="text-xs text-slate-400">İdari İşler Birimi · Alt Kategori</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-1 flex items-center gap-2">
              <span>Depo & Stok Verileri</span>
              <Warehouse className="w-5 h-5 text-emerald-600" />
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Merkez ve Bölge Depoları Doluluk Oranları, Envanter Takibi, Kritik Stok Uyarıları ve Sevkiyat Hareketleri
            </p>
          </div>

          <div className="flex items-center gap-2">
            {onSelectSubitem && (
              <div className="inline-flex bg-white p-1 rounded-xl border border-slate-200 shadow-2xs">
                <button
                  onClick={() => onSelectSubitem('idari_isler_birimi')}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Genel Operasyonlar
                </button>
                <button
                  onClick={() => onSelectSubitem('idari_depo_verileri')}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#00473e] text-white shadow-xs cursor-pointer"
                >
                  Depo & Stok Verileri
                </button>
              </div>
            )}
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-semibold">Toplam Depo Kapasitesi</span>
              <Warehouse className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-extrabold text-[#00473e] mt-2">6.450 m²</p>
            <span className="text-[10px] text-emerald-600 font-bold mt-1 block">4 aktif depo · Ort. %78.4 doluluk</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-semibold">Kayıtlı Stok Kalemi (SKU)</span>
              <Boxes className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-2xl font-extrabold text-blue-700 mt-2">1.284 Kalem</p>
            <span className="text-[10px] text-blue-600 font-semibold mt-1 block">486.500+ toplam birim ürün</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-semibold">Aylık Sevkiyat & Dağıtım</span>
              <Truck className="w-4 h-4 text-purple-600" />
            </div>
            <p className="text-2xl font-extrabold text-purple-700 mt-2">312 Sevkiyat</p>
            <span className="text-[10px] text-purple-600 font-semibold mt-1 block">81 il şube & YEDAM zamanında teslim: %97.2</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-rose-100 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-semibold">Kritik Stok Uyarısı</span>
              <AlertTriangle className="w-4 h-4 text-rose-600" />
            </div>
            <p className="text-2xl font-extrabold text-rose-600 mt-2">{criticalCount} Kalem</p>
            <span className="text-[10px] text-rose-600 font-semibold mt-1 block">Asgari stok eşiği altında · tedarik planlandı</span>
          </div>
        </div>

        {/* Warehouse Locations Grid (Clickable filter) */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" />
              <span>Depo Lokasyonları & Anlık Doluluk Oranları</span>
            </h3>
            {selectedWarehouseId !== 'all' && (
              <button
                onClick={() => setSelectedWarehouseId('all')}
                className="text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer"
              >
                Tüm Depoları Göster
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {WAREHOUSE_LOCATIONS.map((wh) => {
              const isSelected = selectedWarehouseId === wh.id;
              return (
                <div
                  key={wh.id}
                  onClick={() => setSelectedWarehouseId(isSelected ? 'all' : wh.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer bg-white ${
                    isSelected
                      ? 'border-emerald-600 ring-2 ring-emerald-500/20 shadow-md'
                      : 'border-slate-100 hover:border-emerald-300 shadow-xs'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-900 leading-snug">{wh.name}</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">{wh.city} · {wh.areaM2.toLocaleString('tr-TR')} m²</p>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[9.5px] font-extrabold shrink-0 ${
                        wh.status === 'Yüksek Doluluk'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      %{wh.occupancy} Dolu
                    </span>
                  </div>

                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden my-2.5">
                    <div
                      className={`h-full rounded-full ${
                        wh.occupancy >= 80 ? 'bg-amber-500' : 'bg-emerald-600'
                      }`}
                      style={{ width: `${wh.occupancy}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-50">
                    <span>
                      <strong className="text-slate-800">{wh.skuCount}</strong> SKU ·{' '}
                      <strong className="text-slate-800">{wh.totalUnits.toLocaleString('tr-TR')}</strong> adet
                    </span>
                    <span className="font-semibold text-slate-600 truncate max-w-[100px]">{wh.manager}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Inventory Table */}
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Package className="w-4 h-4 text-emerald-600" />
                <span>Güncel Depo Envanter & Stok Listesi</span>
              </h3>
              <p className="text-xs text-slate-500">
                Kategori, depo lokasyonu veya ürün adına göre anlık stok miktarları ve eşik kontrolleri
              </p>
            </div>
            <div className="relative w-full md:w-64">
              <input
                type="text"
                placeholder="Stok kodu, ürün veya depo ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-2 mb-4">
            {stockCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1 rounded-xl text-[11px] font-bold transition-colors cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-[#00473e] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 font-bold text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Stok Kodu</th>
                  <th className="py-3 px-4">Ürün / Malzeme Adı</th>
                  <th className="py-3 px-4">Kategori</th>
                  <th className="py-3 px-4">Depo</th>
                  <th className="py-3 px-4 text-right">Mevcut Stok</th>
                  <th className="py-3 px-4 text-right">Min. Eşik</th>
                  <th className="py-3 px-4">Son Hareket</th>
                  <th className="py-3 px-4">Durum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredInventory.map((item) => (
                  <tr key={item.code} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-400 whitespace-nowrap">{item.code}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{item.name}</td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-slate-100 text-slate-700">
                        {item.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-600 whitespace-nowrap">{item.warehouseName}</td>
                    <td className="py-3 px-4 text-right font-extrabold text-[#00473e] whitespace-nowrap">
                      {item.currentStock.toLocaleString('tr-TR')} {item.unit}
                    </td>
                    <td className="py-3 px-4 text-right text-slate-500 font-semibold whitespace-nowrap">
                      {item.minThreshold.toLocaleString('tr-TR')} {item.unit}
                    </td>
                    <td className="py-3 px-4 text-[11px] text-slate-600">{item.lastMovement}</td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          item.status === 'Yeterli'
                            ? 'bg-emerald-100 text-emerald-800'
                            : item.status === 'Kritik Stok'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {item.status === 'Kritik Stok' && <AlertTriangle className="w-3 h-3" />}
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredInventory.length === 0 && (
            <div className="text-center py-8 text-xs text-slate-400">
              Seçili filtreye uygun stok kaydı bulunamadı.
            </div>
          )}
        </div>

        {/* Bottom 2 Columns: Recent Warehouse Movements & Category Share */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Recent Movements */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-100 p-5 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Truck className="w-4 h-4 text-emerald-600" />
              <span>Son Depo Giriş / Çıkış & Sevkiyat Hareketleri</span>
            </h3>
            <div className="space-y-2.5">
              {RECENT_MOVEMENTS.map((mv) => (
                <div
                  key={mv.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50/70 border border-slate-100 text-xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                        mv.type === 'Giriş'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {mv.type === 'Giriş' ? (
                        <ArrowDownLeft className="w-4 h-4" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-slate-900 truncate">{mv.item}</p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {mv.target} · <span className="text-slate-400">{mv.warehouse}</span>
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span
                      className={`font-extrabold block ${
                        mv.type === 'Giriş' ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {mv.type === 'Giriş' ? '+' : '-'}{mv.quantity}
                    </span>
                    <span className="text-[10px] text-slate-400">{mv.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Category Stock Breakdown */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-100 p-5 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Boxes className="w-4 h-4 text-blue-600" />
              <span>Kategori Bazlı Depo Hacim Dağılımı</span>
            </h3>
            <div className="space-y-3.5 pt-1">
              {[
                { label: 'Eğitim & TBM Materyalleri', percent: 38, sku: '412 Kalem', color: 'bg-emerald-600' },
                { label: 'Kurumsal Yayın & Promosyon', percent: 27, sku: '348 Kalem', color: 'bg-blue-600' },
                { label: 'Demirbaş & YEDAM Ofis Kurulum', percent: 16, sku: '214 Kalem', color: 'bg-purple-600' },
                { label: 'Kamp & Saha Etkinlik Ekipmanı', percent: 11, sku: '165 Kalem', color: 'bg-teal-600' },
                { label: 'Sarf, Kırtasiye & İSG Malzemesi', percent: 8, sku: '145 Kalem', color: 'bg-amber-500' },
              ].map((cat) => (
                <div key={cat.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-700">{cat.label}</span>
                    <span className="font-extrabold text-slate-900">
                      %{cat.percent} <span className="text-slate-400 font-semibold">({cat.sku})</span>
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${cat.color} rounded-full`} style={{ width: `${cat.percent}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 1. İDARİ İŞLER BİRİMİ
  if (subitemId === 'idari_isler_birimi') {
    const categories = ['Tümü', 'Filo & Ulaşım', 'Güvenlik & İSG', 'Tesis & Destek', 'Lojistik & Evrak'];
    const filteredRecords = IDARI_OPERASYONLAR.filter((item) => {
      const matchesCat = categoryFilter === 'Tümü' || item.kategori === categoryFilter;
      const matchesSearch =
        item.hizmetAlani.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.sorumlu.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.lokasyon.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCat && matchesSearch;
    });

    return (
      <div className="flex-1 p-6 overflow-y-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 uppercase tracking-wide">
                İdari ve Teknik İşler Direktörlüğü
              </span>
              <span className="text-xs text-slate-400">Kurumsal Hizmetler & Destek Operasyonları</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-1 flex items-center gap-2">
              <span>İdari İşler Birimi</span>
              <Sparkles className="w-5 h-5 text-emerald-600 fill-emerald-600" />
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Filo Yönetimi, Fiziki Güvenlik, Tesis Destek Hizmetleri, Lojistik, Depo ve İSG Süreçleri
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {onSelectSubitem && (
              <div className="inline-flex bg-white p-1 rounded-xl border border-slate-200 shadow-2xs">
                <button
                  onClick={() => onSelectSubitem('idari_isler_birimi')}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#00473e] text-white shadow-xs cursor-pointer"
                >
                  Genel Operasyonlar
                </button>
                <button
                  onClick={() => onSelectSubitem('idari_depo_verileri')}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:bg-emerald-50 hover:text-emerald-800 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Warehouse className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Depo & Stok Verileri</span>
                </button>
              </div>
            )}
            <span className="px-3.5 py-1.5 bg-[#00473e] text-white rounded-xl text-xs font-bold shadow-xs">
              Hizmet SLA Başarısı: %96.4
            </span>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-semibold">Kurumsal Araç Filosu</span>
              <Car className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-extrabold text-[#00473e] mt-2">48 Araç</p>
            <span className="text-[10px] text-emerald-600 font-bold mt-1 block">44 aktif görevde · %100 takip</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-semibold">Yönetilen Hizmet Binası</span>
              <Building2 className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-2xl font-extrabold text-blue-700 mt-2">7 Yerleşke</p>
            <span className="text-[10px] text-blue-600 font-semibold mt-1 block">Sepetçiler Kasrı + 6 Ek Bina</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-semibold">Güvenlik & İSG Kadrosu</span>
              <ShieldCheck className="w-4 h-4 text-purple-600" />
            </div>
            <p className="text-2xl font-extrabold text-purple-700 mt-2">64 Personel</p>
            <span className="text-[10px] text-purple-600 font-semibold mt-1 block">7/24 vardiya ve kamera izleme</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-semibold">Aylık Lojistik & Destek</span>
              <ClipboardCheck className="w-4 h-4 text-amber-600" />
            </div>
            <p className="text-2xl font-extrabold text-amber-600 mt-2">817 Talep</p>
            <span className="text-[10px] text-slate-500 font-medium mt-1 block">Ort. çözüm süresi: 4.2 saat</span>
          </div>
        </div>

        {/* Operations Table */}
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">İdari İşler Operasyon ve Hizmet Takibi</h3>
              <p className="text-xs text-slate-500">Birim bazlı aktif hizmet kalemleri, talep hacmi ve gerçekleşme oranları</p>
            </div>
            <div className="relative w-full md:w-64">
              <input
                type="text"
                placeholder="Hizmet, sorumlu veya lokasyon ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1 rounded-xl text-[11px] font-bold transition-colors cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-[#00473e] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 font-bold text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Kod</th>
                  <th className="py-3 px-4">Hizmet Alanı</th>
                  <th className="py-3 px-4">Kategori</th>
                  <th className="py-3 px-4">Sorumlu</th>
                  <th className="py-3 px-4">Lokasyon</th>
                  <th className="py-3 px-4">Aylık Talep</th>
                  <th className="py-3 px-4">SLA / Başarı</th>
                  <th className="py-3 px-4">Durum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRecords.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-400">{item.id}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{item.hizmetAlani}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-slate-100 text-slate-700">
                        {item.kategori}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-700 font-medium">{item.sorumlu}</td>
                    <td className="py-3 px-4 text-slate-600">{item.lokasyon}</td>
                    <td className="py-3 px-4 font-extrabold text-[#00473e]">{item.aylikTalep}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div
                            className="bg-emerald-600 h-full rounded-full"
                            style={{ width: `${item.tamamlanmaOrani}%` }}
                          />
                        </div>
                        <span className="font-bold text-emerald-800">%{item.tamamlanmaOrani}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          item.durum === 'Aktif'
                            ? 'bg-emerald-100 text-emerald-800'
                            : item.durum === 'Yoğun'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {item.durum}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom 3 Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
            <div className="flex items-center gap-2 mb-1.5">
              <Truck className="w-4 h-4 text-emerald-700" />
              <h4 className="text-xs font-bold text-emerald-950">Filo & Sevkiyat Koordinasyonu</h4>
            </div>
            <p className="text-[11px] text-emerald-800 leading-relaxed">
              81 ildeki şube ve YEDAM merkezlerine eğitim materyali, demirbaş ve kurumsal yayın sevkiyatları merkezi lojistik planıyla yürütülür.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-200">
            <div className="flex items-center gap-2 mb-1.5">
              <ShieldCheck className="w-4 h-4 text-purple-700" />
              <h4 className="text-xs font-bold text-purple-950">Fiziki Güvenlik & İSG Uyumluluğu</h4>
            </div>
            <p className="text-[11px] text-purple-800 leading-relaxed">
              Genel Merkez ve bağlı tüm tesislerde 6331 sayılı İSG kanunu kapsamında acil durum tatbikatları, risk analizleri ve güvenlik protokolleri uygulanır.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200">
            <div className="flex items-center gap-2 mb-1.5">
              <FileText className="w-4 h-4 text-blue-700" />
              <h4 className="text-xs font-bold text-blue-950">Tesis & Destek Hizmetleri</h4>
            </div>
            <p className="text-[11px] text-blue-800 leading-relaxed">
              Resepsiyon, yemekhane, arşiv, toplantı organizasyonu ve personel servis hizmetleri tek merkezden SLA standartlarına göre denetlenir.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 2. TEKNİK İŞLER BİRİMİ
  const techCategories = ['Tümü', 'Elektrik & Enerji', 'HVAC & Mekanik', 'Tadilat & Kurulum', 'Yangın & Otomasyon'];
  const filteredTech = TEKNIK_ISLER.filter((item) => {
    const matchesCat = categoryFilter === 'Tümü' || item.kategori === categoryFilter;
    const matchesSearch =
      item.isTanimi.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.lokasyon.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sorumluEkip.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="flex-1 p-6 overflow-y-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-teal-100 text-teal-800 uppercase tracking-wide">
              İdari ve Teknik İşler Direktörlüğü
            </span>
            <span className="text-xs text-slate-400">Altyapı, Bakım-Onarım & Yapım İşleri</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-1 flex items-center gap-2">
            <span>Teknik İşler Birimi</span>
            <Wrench className="w-5 h-5 text-teal-600" />
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Elektrik-Mekanik Altyapı, Periyodik Bakım, YEDAM/Şube Tadilatları ve Enerji Verimliliği Yönetimi
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3.5 py-1.5 bg-[#00473e] text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-emerald-300" />
            <span>Sistem Sürekliliği: %99.7</span>
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold">Aktif Teknik İş Emri</span>
            <Wrench className="w-4 h-4 text-teal-600" />
          </div>
          <p className="text-2xl font-extrabold text-[#00473e] mt-2">34 İş Emri</p>
          <span className="text-[10px] text-emerald-600 font-bold mt-1 block">28 tamamlandı · 6 devam ediyor</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold">Devam Eden Tadilat & Kurulum</span>
            <HardHat className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-2xl font-extrabold text-amber-600 mt-2">11 Proje</p>
          <span className="text-[10px] text-amber-700 font-semibold mt-1 block">Yeni YEDAM, Şube ve Kampüs</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold">Periyodik Bakım Uyumluluğu</span>
            <Thermometer className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-extrabold text-blue-700 mt-2">%98.5</p>
          <span className="text-[10px] text-blue-600 font-semibold mt-1 block">HVAC, Asansör, Jeneratör & UPS</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold">Yıllık Enerji Tasarrufu</span>
            <Zap className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-700 mt-2">%18.4</p>
          <span className="text-[10px] text-emerald-600 font-semibold mt-1 block">LED dönüşüm ve akıllı otomasyon</span>
        </div>
      </div>

      {/* Technical Works Table */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Teknik Bakım, Arıza ve Yapım İşleri Listesi</h3>
            <p className="text-xs text-slate-500">Genel Merkez ve saha tesislerindeki aktif mühendislik, bakım ve kurulum operasyonları</p>
          </div>
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Proje, lokasyon veya ekip ara..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-teal-500"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-2 mb-4">
          {techCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1 rounded-xl text-[11px] font-bold transition-colors cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-[#00473e] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 font-bold text-slate-600 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">İş Kodu</th>
                <th className="py-3 px-4">Teknik İş / Proje Tanımı</th>
                <th className="py-3 px-4">Alan</th>
                <th className="py-3 px-4">Lokasyon</th>
                <th className="py-3 px-4">Sorumlu Ekip</th>
                <th className="py-3 px-4">Öncelik</th>
                <th className="py-3 px-4">İlerleme</th>
                <th className="py-3 px-4">Durum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTech.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-slate-400">{t.id}</td>
                  <td className="py-3 px-4 font-bold text-slate-900">{t.isTanimi}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-slate-100 text-slate-700">
                      {t.kategori}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-600">{t.lokasyon}</td>
                  <td className="py-3 px-4 text-slate-700 font-medium">{t.sorumluEkip}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        t.oncelik === 'Yüksek'
                          ? 'bg-rose-100 text-rose-800'
                          : t.oncelik === 'Normal'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {t.oncelik === 'Yüksek' && <AlertTriangle className="w-3 h-3" />}
                      {t.oncelik}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-teal-600 h-full rounded-full"
                          style={{ width: `${t.ilerleme}%` }}
                        />
                      </div>
                      <span className="font-bold text-teal-800">%{t.ilerleme}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        t.durum === 'Tamamlandı'
                          ? 'bg-emerald-100 text-emerald-800'
                          : t.durum === 'Devam Ediyor'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {t.durum === 'Tamamlandı' ? (
                        <CheckCircle2 className="w-3 h-3" />
                      ) : (
                        <Clock className="w-3 h-3" />
                      )}
                      {t.durum}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom 3 Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-200">
          <div className="flex items-center gap-2 mb-1.5">
            <Wrench className="w-4 h-4 text-teal-700" />
            <h4 className="text-xs font-bold text-teal-950">Koruyucu & Periyodik Bakım</h4>
          </div>
          <p className="text-[11px] text-teal-800 leading-relaxed">
            Jeneratör, kesintisiz güç kaynağı (UPS), iklimlendirme ve yangın algılama sistemleri aylık periyodik kontrol takvimine göre test edilir.
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200">
          <div className="flex items-center gap-2 mb-1.5">
            <HardHat className="w-4 h-4 text-amber-700" />
            <h4 className="text-xs font-bold text-amber-950">Kurumsal Mimari & YEDAM Kurulumları</h4>
          </div>
          <p className="text-[11px] text-amber-800 leading-relaxed">
            Yeni açılan YEDAM, Şube, REHAB ve Gençlik Merkezlerinin mimari projelendirme, keşif, ihale teknik şartname ve kabul süreçleri yönetilir.
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
          <div className="flex items-center gap-2 mb-1.5">
            <Zap className="w-4 h-4 text-emerald-700" />
            <h4 className="text-xs font-bold text-emerald-950">Enerji Verimliliği & Yeşil Tesis</h4>
          </div>
          <p className="text-[11px] text-emerald-800 leading-relaxed">
            Akıllı bina otomasyonu, güneş enerjisi (GES) yatırımları ve karbon ayak izi takibi ile sürdürülebilir kampüs standartları sağlanır.
          </p>
        </div>
      </div>
    </div>
  );
};
