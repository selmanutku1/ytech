import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ClipboardCheck,
  Download,
  FilePlus2,
  Filter,
  Handshake,
  Layers,
  Plus,
  RotateCcw,
  Search,
  Tag,
  X,
} from 'lucide-react';

// ============================================================================
// EXACT FIELD TAXONOMIES FROM SPECIFICATION
// ============================================================================

export const ICERIK_AKSIYONLAR = [
  'İçerik Geliştirme',
  'İçerik Değerlendirme',
] as const;
export type IcerikAksiyon = (typeof ICERIK_AKSIYONLAR)[number];

export const ICERIK_TURLERI = [
  'Sunum',
  'Dergi Yazısı',
  'Etkinlik',
  'Proje',
  'Bilgi Notu',
  'Eğitim Programı',
  'Rapor',
  'Eğitim Materyali',
  'Kılavuz',
  'Ölçme-Değerlendirme',
  'Kitap',
  'Kitapçık',
  'Tiyatro',
  'Diğer',
] as const;
export type IcerikTuru = (typeof ICERIK_TURLERI)[number];

export const ICERIK_KONULARI = [
  'Genel Bağımlılık',
  'Yeşilay Çalışmaları',
  'Dijital Bağımlılıklar',
  'Kumar Bağımlılığı',
  'Madde Bağımlılıklar',
  'Tütün Bağımlılığı',
  'Alkol Bağımlılıklar',
  'Porno Bağımlılığı',
  'Ebeveynlik',
  'Dezavantajlı Gruplar',
  'Sivil Toplum Kuruluşları',
  'Gelişim Psikolojisi',
  'İntihar',
  'Siber Zorbalık',
  'Yaşam Becerileri',
  'Diğer',
] as const;
export type IcerikKonusu = (typeof ICERIK_KONULARI)[number];

export const ICERIK_PAYDASLAR = [
  'Millî Eğitim Bakanlığı',
  'Aile ve Sosyal Hizmetler Bakanlığı',
  'Kültür ve Turizm Bakanlığı',
  'Gençlik ve Spor Bakanlığı',
  'Adalet Bakanlığı',
  'Sağlık Bakanlığı',
  'Diğer Sivil Toplum Kuruluşları',
  'Diyanet İşleri Başkanlığı',
  'Yeşilay İç Paydaş',
  'Özel Sektör/Kurumsal Firma',
  'Diğer',
] as const;
export type IcerikPaydas = (typeof ICERIK_PAYDASLAR)[number];

export const ICERIK_ADET_MODLARI = [
  'Geliştirilen içerik sayısı',
  'Değerlendirilen içerik sayısı',
  'Toplam Sayı',
] as const;
export type IcerikAdetModu = (typeof ICERIK_ADET_MODLARI)[number];

export interface IcerikCalismaRecord {
  id: string;
  baslik: string;
  aksiyon: IcerikAksiyon;
  yil: number;
  turler: IcerikTuru[]; // çoklu seçim, ZORUNLU
  konular: IcerikKonusu[]; // çoklu seçim, ZORUNLU
  paydaslar: IcerikPaydas[]; // çoklu seçim, ZORUNLU DEĞİL (boş olabilir)
  adet: number; // ZORUNLU
}

const INITIAL_ICERIK_RECORDS: IcerikCalismaRecord[] = [
  {
    id: 'ICK-2026-01',
    baslik: 'TBM Okul Öncesi ve İlkokul Modülleri Güncel Öğretmen Kılavuzu & Sunum Seti',
    aksiyon: 'İçerik Geliştirme',
    yil: 2026,
    turler: ['Eğitim Programı', 'Kılavuz', 'Sunum'],
    konular: ['Genel Bağımlılık', 'Yaşam Becerileri', 'Gelişim Psikolojisi'],
    paydaslar: ['Millî Eğitim Bakanlığı', 'Yeşilay İç Paydaş'],
    adet: 42,
  },
  {
    id: 'ICK-2026-02',
    baslik: 'Çevrim İçi Kumar ve Sanal Bahis Riski Önleme Eğitim Materyali Paketi',
    aksiyon: 'İçerik Geliştirme',
    yil: 2026,
    turler: ['Eğitim Materyali', 'Bilgi Notu', 'Sunum'],
    konular: ['Kumar Bağımlılığı', 'Dijital Bağımlılıklar'],
    paydaslar: ['Gençlik ve Spor Bakanlığı', 'Adalet Bakanlığı'],
    adet: 28,
  },
  {
    id: 'ICK-2026-03',
    baslik: 'Aile Akademisi Ergenlik & Sağlıklı İnternet Ebeveyn Kitapçığı',
    aksiyon: 'İçerik Geliştirme',
    yil: 2026,
    turler: ['Kitapçık', 'Eğitim Materyali'],
    konular: ['Ebeveynlik', 'Dijital Bağımlılıklar', 'Siber Zorbalık'],
    paydaslar: ['Aile ve Sosyal Hizmetler Bakanlığı', 'Diyanet İşleri Başkanlığı'],
    adet: 34,
  },
  {
    id: 'ICK-2026-04',
    baslik: 'Yeni Nesil Nikotin Ürünleri (E-Sigara / Puff) Teknik Bilgi Notları ve Raporu',
    aksiyon: 'İçerik Geliştirme',
    yil: 2026,
    turler: ['Bilgi Notu', 'Rapor', 'Dergi Yazısı'],
    konular: ['Tütün Bağımlılığı', 'Yeşilay Çalışmaları'],
    paydaslar: ['Sağlık Bakanlığı', 'Yeşilay İç Paydaş'],
    adet: 19,
  },
  {
    id: 'ICK-2026-05',
    baslik: 'Dezavantajlı Gruplar ve Koruma Altındaki Gençler İçin Tiyatro & Etkinlik Rehberi',
    aksiyon: 'İçerik Geliştirme',
    yil: 2026,
    turler: ['Tiyatro', 'Etkinlik', 'Kılavuz'],
    konular: ['Dezavantajlı Gruplar', 'Yaşam Becerileri'],
    paydaslar: ['Kültür ve Turizm Bakanlığı', 'Aile ve Sosyal Hizmetler Bakanlığı'],
    adet: 16,
  },
  {
    id: 'ICK-2026-06',
    baslik: 'İş Yerinde Bağımlılıkla Mücadele & Kurumsal Refah Eğitim Programı',
    aksiyon: 'İçerik Geliştirme',
    yil: 2026,
    turler: ['Eğitim Programı', 'Sunum', 'Ölçme-Değerlendirme'],
    konular: ['Genel Bağımlılık', 'Tütün Bağımlılığı', 'Alkol Bağımlılıklar'],
    paydaslar: ['Özel Sektör/Kurumsal Firma', 'Yeşilay İç Paydaş'],
    adet: 24,
  },
  {
    id: 'ICK-2026-07',
    baslik: 'İntihar Riskini Önleme ve Krize Müdahale Uzmanlık Başvuru Kitabı',
    aksiyon: 'İçerik Geliştirme',
    yil: 2025,
    turler: ['Kitap', 'Kılavuz', 'Ölçme-Değerlendirme'],
    konular: ['İntihar', 'Gelişim Psikolojisi'],
    paydaslar: ['Sağlık Bakanlığı', 'Millî Eğitim Bakanlığı'],
    adet: 11,
  },
  {
    id: 'ICK-2025-08',
    baslik: 'Porno Bağımlılığı ve Davranışsal Tetikleyiciler Üzerine Klinik Bilgilendirme Dosyası',
    aksiyon: 'İçerik Geliştirme',
    yil: 2025,
    turler: ['Bilgi Notu', 'Eğitim Materyali', 'Rapor'],
    konular: ['Porno Bağımlılığı', 'Dijital Bağımlılıklar', 'Gelişim Psikolojisi'],
    paydaslar: [], // Paydaş zorunlu değil — iç uzmanlık çalışması
    adet: 14,
  },
  {
    id: 'ICK-2025-09',
    baslik: 'Sivil Toplum Kapasite Geliştirme ve Gönüllülük Ortak Proje Dosyaları',
    aksiyon: 'İçerik Geliştirme',
    yil: 2025,
    turler: ['Proje', 'Rapor', 'Etkinlik'],
    konular: ['Sivil Toplum Kuruluşları', 'Yeşilay Çalışmaları'],
    paydaslar: ['Diğer Sivil Toplum Kuruluşları', 'Diğer'],
    adet: 22,
  },
  {
    id: 'ICK-2024-10',
    baslik: 'Madde ve Alkol Bağımlılıkları Önleme 2024 Müfredat Revizyon Seti',
    aksiyon: 'İçerik Geliştirme',
    yil: 2024,
    turler: ['Eğitim Programı', 'Kitapçık', 'Diğer'],
    konular: ['Madde Bağımlılıklar', 'Alkol Bağımlılıklar', 'Diğer'],
    paydaslar: ['Adalet Bakanlığı', 'Sağlık Bakanlığı'],
    adet: 31,
  },
  {
    id: 'ICK-2026-11',
    baslik: 'MEB Ortaöğretim Dijital Güvenlik ve Siber Zorbalık Modüllerinin Bilimsel İncelemesi',
    aksiyon: 'İçerik Değerlendirme',
    yil: 2026,
    turler: ['Eğitim Programı', 'Eğitim Materyali', 'Ölçme-Değerlendirme'],
    konular: ['Siber Zorbalık', 'Dijital Bağımlılıklar', 'Yaşam Becerileri'],
    paydaslar: ['Millî Eğitim Bakanlığı', 'Yeşilay İç Paydaş'],
    adet: 36,
  },
  {
    id: 'ICK-2026-12',
    baslik: 'Gençlik ve Spor Kampları Etkinlik ve Tiyatro Senaryoları Uygunluk Değerlendirmesi',
    aksiyon: 'İçerik Değerlendirme',
    yil: 2026,
    turler: ['Etkinlik', 'Tiyatro', 'Kılavuz'],
    konular: ['Yeşilay Çalışmaları', 'Yaşam Becerileri'],
    paydaslar: ['Gençlik ve Spor Bakanlığı', 'Kültür ve Turizm Bakanlığı'],
    adet: 21,
  },
  {
    id: 'ICK-2026-13',
    baslik: 'Kurumsal İş Birliği Protokolü Kapsamında Gelen Sunum ve Bilgi Notu İncelemeleri',
    aksiyon: 'İçerik Değerlendirme',
    yil: 2026,
    turler: ['Sunum', 'Bilgi Notu', 'Dergi Yazısı'],
    konular: ['Tütün Bağımlılığı', 'Genel Bağımlılık'],
    paydaslar: ['Özel Sektör/Kurumsal Firma', 'Diğer Sivil Toplum Kuruluşları'],
    adet: 29,
  },
  {
    id: 'ICK-2026-14',
    baslik: 'Ceza İnfaz ve Denetimli Serbestlik Rehabilitasyon Kitapçıkları Akademik Değerlendirmesi',
    aksiyon: 'İçerik Değerlendirme',
    yil: 2026,
    turler: ['Kitapçık', 'Kitap', 'Rapor'],
    konular: ['Madde Bağımlılıklar', 'Alkol Bağımlılıklar', 'Dezavantajlı Gruplar'],
    paydaslar: ['Adalet Bakanlığı', 'Sağlık Bakanlığı'],
    adet: 18,
  },
  {
    id: 'ICK-2025-15',
    baslik: 'Diyanet ve Aile Danışma Merkezleri Ebeveynlik İçerikleri Etki Değerlendirmesi',
    aksiyon: 'İçerik Değerlendirme',
    yil: 2025,
    turler: ['Eğitim Materyali', 'Proje', 'Ölçme-Değerlendirme'],
    konular: ['Ebeveynlik', 'Kumar Bağımlılığı', 'Porno Bağımlılığı'],
    paydaslar: ['Diyanet İşleri Başkanlığı', 'Aile ve Sosyal Hizmetler Bakanlığı'],
    adet: 25,
  },
  {
    id: 'ICK-2025-16',
    baslik: 'Bağımsız İç Yayın ve Akademik Dergi Makaleleri Hakem Değerlendirmesi',
    aksiyon: 'İçerik Değerlendirme',
    yil: 2025,
    turler: ['Dergi Yazısı', 'Rapor', 'Diğer'],
    konular: ['İntihar', 'Gelişim Psikolojisi', 'Diğer'],
    paydaslar: [], // Paydaş zorunlu değil
    adet: 17,
  },
  {
    id: 'ICK-2024-17',
    baslik: 'Sivil Toplum Hibe Projeleri ve Çok Paydaşlı Önleme Materyalleri Ön İncelemesi',
    aksiyon: 'İçerik Değerlendirme',
    yil: 2024,
    turler: ['Proje', 'Bilgi Notu', 'Eğitim Materyali'],
    konular: ['Sivil Toplum Kuruluşları', 'Genel Bağımlılık'],
    paydaslar: ['Diğer Sivil Toplum Kuruluşları', 'Diğer'],
    adet: 23,
  },
];

// ============================================================================
// REUSABLE MULTI-SELECT DROPDOWN (Açılır liste, çoklu seçim)
// ============================================================================

interface MultiSelectDropdownProps<T extends string> {
  label: string;
  requiredNote?: string;
  placeholder: string;
  options: readonly T[];
  selected: T[];
  onChange: (next: T[]) => void;
  extraTopOption?: {
    label: string;
    checked: boolean;
    onToggle: () => void;
  };
}

function MultiSelectDropdown<T extends string>({
  label,
  requiredNote,
  placeholder,
  options,
  selected,
  onChange,
  extraTopOption,
}: MultiSelectDropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [open]);

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? options.filter((opt) => opt.toLowerCase().includes(q)) : options;
  }, [options, query]);

  const toggleItem = (opt: T) => {
    if (selected.includes(opt)) {
      onChange(selected.filter((x) => x !== opt));
    } else {
      onChange([...selected, opt]);
    }
  };

  const summaryText = useMemo(() => {
    const extraCount = extraTopOption?.checked ? 1 : 0;
    const total = selected.length + extraCount;
    if (total === 0) return placeholder;
    if (selected.length === 1 && !extraTopOption?.checked) return selected[0];
    if (selected.length === 0 && extraTopOption?.checked) return extraTopOption.label;
    return `${total} seçenek seçili`;
  }, [selected, placeholder, extraTopOption]);

  return (
    <div ref={containerRef} className="relative">
      <div className="flex items-center justify-between gap-2 mb-1">
        <label className="text-[11px] font-bold text-slate-600 block">{label}</label>
        {requiredNote && (
          <span
            className={`text-[10px] font-semibold ${
              requiredNote.includes('ZORUNLU DEĞİL') ? 'text-slate-400' : 'text-emerald-700'
            }`}
          >
            {requiredNote}
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="w-full flex items-center justify-between gap-2 px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg hover:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-left cursor-pointer"
      >
        <span
          className={`truncate ${
            selected.length > 0 || extraTopOption?.checked
              ? 'font-semibold text-slate-900'
              : 'text-slate-500'
          }`}
        >
          {summaryText}
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
      </button>

      {open && (
        <div className="absolute left-0 right-0 mt-1.5 z-40 bg-white rounded-xl border border-slate-200 shadow-lg p-2.5">
          <div className="relative mb-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Liste içinde ara..."
              className="form-control form-control-sm form-control-yesilay pl-7 text-xs"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2" />
          </div>

          <div className="flex items-center justify-between text-[10.5px] pb-1.5 mb-1.5 border-b border-slate-100">
            <button
              type="button"
              onClick={() => onChange([...options])}
              className="font-bold text-emerald-700 hover:text-emerald-900 cursor-pointer"
            >
              Tümünü Seç ({options.length})
            </button>
            <button
              type="button"
              onClick={() => {
                onChange([]);
                if (extraTopOption?.checked) extraTopOption.onToggle();
              }}
              className="font-bold text-slate-500 hover:text-rose-700 cursor-pointer"
            >
              Temizle
            </button>
          </div>

          <div className="max-h-52 overflow-y-auto space-y-0.5 pr-1">
            {extraTopOption && (
              <button
                type="button"
                onClick={extraTopOption.onToggle}
                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs text-left transition-colors cursor-pointer ${
                  extraTopOption.checked
                    ? 'bg-amber-50 text-amber-900 font-semibold'
                    : 'hover:bg-slate-50 text-slate-600'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                    extraTopOption.checked
                      ? 'bg-amber-600 border-amber-600 text-white'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {extraTopOption.checked && <Check className="w-3 h-3" />}
                </span>
                <span className="truncate">{extraTopOption.label}</span>
              </button>
            )}

            {filteredOptions.length === 0 ? (
              <div className="py-3 text-center text-[11px] text-slate-400">
                Eşleşen seçenek yok
              </div>
            ) : (
              filteredOptions.map((opt) => {
                const isChecked = selected.includes(opt);
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => toggleItem(opt)}
                    className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs text-left transition-colors cursor-pointer ${
                      isChecked
                        ? 'bg-emerald-50 text-[#00473e] font-semibold'
                        : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                        isChecked
                          ? 'bg-[#00473e] border-[#00473e] text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isChecked && <Check className="w-3 h-3" />}
                    </span>
                    <span className="truncate">{opt}</span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

interface AkademiIcerikYonetimiPanelProps {
  initialSectionMode: 'icerik_gelistirme' | 'icerik_degerlendirme';
}

export const AkademiIcerikYonetimiPanel: React.FC<AkademiIcerikYonetimiPanelProps> = ({
  initialSectionMode,
}) => {
  const [records, setRecords] = useState<IcerikCalismaRecord[]>(INITIAL_ICERIK_RECORDS);

  // Filters matching every column of the spec
  const [aksiyonFilter, setAksiyonFilter] = useState<'Tümü' | IcerikAksiyon>(
    initialSectionMode === 'icerik_gelistirme'
      ? 'İçerik Geliştirme'
      : 'İçerik Değerlendirme'
  );
  const [yilFilter, setYilFilter] = useState<string>('all');
  const [selectedTurler, setSelectedTurler] = useState<IcerikTuru[]>([]);
  const [selectedKonular, setSelectedKonular] = useState<IcerikKonusu[]>([]);
  const [selectedPaydaslar, setSelectedPaydaslar] = useState<IcerikPaydas[]>([]);
  const [includeNoPaydasOnly, setIncludeNoPaydasOnly] = useState(false);
  const [adetModu, setAdetModu] = useState<IcerikAdetModu>(
    initialSectionMode === 'icerik_gelistirme'
      ? 'Geliştirilen içerik sayısı'
      : 'Değerlendirilen içerik sayısı'
  );
  const [searchTerm, setSearchTerm] = useState('');
  const [breakdownTab, setBreakdownTab] = useState<'tumu' | 'paydas' | 'konu' | 'tur'>('tumu');

  // Add Record Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [newAksiyon, setNewAksiyon] = useState<IcerikAksiyon>(
    initialSectionMode === 'icerik_gelistirme'
      ? 'İçerik Geliştirme'
      : 'İçerik Değerlendirme'
  );
  const [newBaslik, setNewBaslik] = useState('');
  const [newYil, setNewYil] = useState('2026');
  const [newTurler, setNewTurler] = useState<IcerikTuru[]>([]);
  const [newKonular, setNewKonular] = useState<IcerikKonusu[]>([]);
  const [newPaydaslar, setNewPaydaslar] = useState<IcerikPaydas[]>([]);
  const [newAdet, setNewAdet] = useState('1');

  // Sync defaults when user switches between İçerik Geliştirme and İçerik Değerlendirme tabs
  useEffect(() => {
    if (initialSectionMode === 'icerik_gelistirme') {
      setAksiyonFilter('İçerik Geliştirme');
      setAdetModu('Geliştirilen içerik sayısı');
      setNewAksiyon('İçerik Geliştirme');
    } else {
      setAksiyonFilter('İçerik Değerlendirme');
      setAdetModu('Değerlendirilen içerik sayısı');
      setNewAksiyon('İçerik Değerlendirme');
    }
  }, [initialSectionMode]);

  const availableYears = useMemo(
    () =>
      Array.from(new Set(records.map((r) => r.yil))).sort((a, b) => b - a),
    [records]
  );

  // Base filtered by Yıl, Tür, Konu, Paydaş, and Search (for cross-action KPIs + Toplam Sayı)
  const recordsMatchingDimensionFilters = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return records.filter((r) => {
      if (yilFilter !== 'all' && r.yil !== Number(yilFilter)) return false;
      if (
        selectedTurler.length > 0 &&
        !selectedTurler.some((t) => r.turler.includes(t))
      ) {
        return false;
      }
      if (
        selectedKonular.length > 0 &&
        !selectedKonular.some((k) => r.konular.includes(k))
      ) {
        return false;
      }
      if (includeNoPaydasOnly) {
        if (r.paydaslar.length > 0) return false;
      } else if (
        selectedPaydaslar.length > 0 &&
        !selectedPaydaslar.some((p) => r.paydaslar.includes(p))
      ) {
        return false;
      }
      if (q) {
        const hit =
          r.baslik.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q) ||
          r.turler.some((t) => t.toLowerCase().includes(q)) ||
          r.konular.some((k) => k.toLowerCase().includes(q)) ||
          r.paydaslar.some((p) => p.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [
    records,
    yilFilter,
    selectedTurler,
    selectedKonular,
    selectedPaydaslar,
    includeNoPaydasOnly,
    searchTerm,
  ]);

  // Filtered with Aksiyon filter applied for the table
  const filteredRecords = useMemo(() => {
    return recordsMatchingDimensionFilters
      .filter((r) =>
        aksiyonFilter === 'Tümü' ? true : r.aksiyon === aksiyonFilter
      )
      .sort((a, b) => b.yil - a.yil || b.id.localeCompare(a.id));
  }, [recordsMatchingDimensionFilters, aksiyonFilter]);

  // Core Adet Aggregates (Geliştirilen / Değerlendirilen / Toplam)
  const adetMetrics = useMemo(() => {
    const gelistirilenSayi = recordsMatchingDimensionFilters
      .filter((r) => r.aksiyon === 'İçerik Geliştirme')
      .reduce((s, r) => s + r.adet, 0);
    const degerlendirilenSayi = recordsMatchingDimensionFilters
      .filter((r) => r.aksiyon === 'İçerik Değerlendirme')
      .reduce((s, r) => s + r.adet, 0);
    const toplamSayi = gelistirilenSayi + degerlendirilenSayi;

    const aktifSeciliSayi =
      adetModu === 'Geliştirilen içerik sayısı'
        ? gelistirilenSayi
        : adetModu === 'Değerlendirilen içerik sayısı'
        ? degerlendirilenSayi
        : toplamSayi;

    return {
      gelistirilenSayi,
      degerlendirilenSayi,
      toplamSayi,
      aktifSeciliSayi,
    };
  }, [recordsMatchingDimensionFilters, adetModu]);

  // Breakdown aggregations: Tür, Konu, Paydaş (computed dynamically from matching records)
  const breakdowns = useMemo(() => {
    const pickActiveValue = (gel: number, deg: number) =>
      adetModu === 'Geliştirilen içerik sayısı'
        ? gel
        : adetModu === 'Değerlendirilen içerik sayısı'
        ? deg
        : gel + deg;

    const turRows = ICERIK_TURLERI.map((tur) => {
      const matching = recordsMatchingDimensionFilters.filter((r) =>
        r.turler.includes(tur)
      );
      const gelistirilen = matching
        .filter((r) => r.aksiyon === 'İçerik Geliştirme')
        .reduce((s, r) => s + r.adet, 0);
      const degerlendirilen = matching
        .filter((r) => r.aksiyon === 'İçerik Değerlendirme')
        .reduce((s, r) => s + r.adet, 0);
      return {
        label: tur,
        gelistirilen,
        degerlendirilen,
        toplam: gelistirilen + degerlendirilen,
        aktifDeger: pickActiveValue(gelistirilen, degerlendirilen),
        kayitSayisi: matching.length,
      };
    }).sort((a, b) => b.aktifDeger - a.aktifDeger || b.toplam - a.toplam);

    const konuRows = ICERIK_KONULARI.map((konu) => {
      const matching = recordsMatchingDimensionFilters.filter((r) =>
        r.konular.includes(konu)
      );
      const gelistirilen = matching
        .filter((r) => r.aksiyon === 'İçerik Geliştirme')
        .reduce((s, r) => s + r.adet, 0);
      const degerlendirilen = matching
        .filter((r) => r.aksiyon === 'İçerik Değerlendirme')
        .reduce((s, r) => s + r.adet, 0);
      return {
        label: konu,
        gelistirilen,
        degerlendirilen,
        toplam: gelistirilen + degerlendirilen,
        aktifDeger: pickActiveValue(gelistirilen, degerlendirilen),
        kayitSayisi: matching.length,
      };
    }).sort((a, b) => b.aktifDeger - a.aktifDeger || b.toplam - a.toplam);

    const paydasRows = ICERIK_PAYDASLAR.map((paydas) => {
      const matching = recordsMatchingDimensionFilters.filter((r) =>
        r.paydaslar.includes(paydas)
      );
      const gelistirilen = matching
        .filter((r) => r.aksiyon === 'İçerik Geliştirme')
        .reduce((s, r) => s + r.adet, 0);
      const degerlendirilen = matching
        .filter((r) => r.aksiyon === 'İçerik Değerlendirme')
        .reduce((s, r) => s + r.adet, 0);
      return {
        label: paydas,
        gelistirilen,
        degerlendirilen,
        toplam: gelistirilen + degerlendirilen,
        aktifDeger: pickActiveValue(gelistirilen, degerlendirilen),
        kayitSayisi: matching.length,
      };
    }).sort((a, b) => b.aktifDeger - a.aktifDeger || b.toplam - a.toplam);

    const noPaydasRecords = recordsMatchingDimensionFilters.filter(
      (r) => r.paydaslar.length === 0
    );
    const noPaydasSummary = {
      gelistirilen: noPaydasRecords
        .filter((r) => r.aksiyon === 'İçerik Geliştirme')
        .reduce((s, r) => s + r.adet, 0),
      degerlendirilen: noPaydasRecords
        .filter((r) => r.aksiyon === 'İçerik Değerlendirme')
        .reduce((s, r) => s + r.adet, 0),
      kayitSayisi: noPaydasRecords.length,
    };

    return { turRows, konuRows, paydasRows, noPaydasSummary };
  }, [recordsMatchingDimensionFilters, adetModu]);

  const hasFilters =
    yilFilter !== 'all' ||
    selectedTurler.length > 0 ||
    selectedKonular.length > 0 ||
    selectedPaydaslar.length > 0 ||
    includeNoPaydasOnly ||
    searchTerm.trim() !== '';

  const resetFilters = () => {
    setYilFilter('all');
    setSelectedTurler([]);
    setSelectedKonular([]);
    setSelectedPaydaslar([]);
    setIncludeNoPaydasOnly(false);
    setSearchTerm('');
  };

  const handleCreateRecord = (e: React.FormEvent) => {
    e.preventDefault();
    const yilNum = Number(newYil);
    const adetNum = Number(newAdet);

    if (!Number.isInteger(yilNum) || yilNum < 1920 || yilNum > 2050) {
      setFormError('Yıl alanı geçerli bir sayı olmalıdır (Örn: 2026).');
      return;
    }
    if (newTurler.length === 0) {
      setFormError('Tür alanı zorunludur; en az bir içerik türü seçiniz.');
      return;
    }
    if (newKonular.length === 0) {
      setFormError('Konu alanı zorunludur; en az bir konu seçiniz.');
      return;
    }
    if (!Number.isFinite(adetNum) || adetNum < 1) {
      setFormError('Adet alanı en az 1 olmalıdır.');
      return;
    }

    const nextRecord: IcerikCalismaRecord = {
      id: `ICK-${yilNum}-${String(records.length + 1).padStart(2, '0')}`,
      baslik:
        newBaslik.trim() ||
        `${newKonular[0]} — ${newTurler.join(', ')} (${newAksiyon})`,
      aksiyon: newAksiyon,
      yil: yilNum,
      turler: newTurler,
      konular: newKonular,
      paydaslar: newPaydaslar, // optional
      adet: Math.round(adetNum),
    };

    setRecords((prev) => [nextRecord, ...prev]);
    setFormError(null);
    setShowAddModal(false);
    setNewBaslik('');
    setNewTurler([]);
    setNewKonular([]);
    setNewPaydaslar([]);
    setNewAdet('1');
  };

  const exportCsv = () => {
    const lines = [
      'Kod;Aksiyon;Yıl;Çalışma Başlığı;Tür;Konu;Paydaş;Adet',
      ...filteredRecords.map(
        (r) =>
          `"${r.id}";"${r.aksiyon}";${r.yil};"${r.baslik.replace(/"/g, '""')}";"${r.turler.join(', ')}";"${r.konular.join(', ')}";"${r.paydaslar.length > 0 ? r.paydaslar.join(', ') : 'Belirtilmedi'}";${r.adet}`
      ),
    ];
    const blob = new Blob(['\uFEFF' + lines.join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `yesilay-akademi-${initialSectionMode}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const maxTurValue = Math.max(...breakdowns.turRows.map((x) => x.aktifDeger), 1);
  const maxKonuValue = Math.max(...breakdowns.konuRows.map((x) => x.aktifDeger), 1);
  const maxPaydasValue = Math.max(...breakdowns.paydasRows.map((x) => x.aktifDeger), 1);

  return (
    <div className="space-y-5">
      {/* Header Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-bold text-emerald-700">Yeşilay Akademi</span>
            <span aria-hidden="true">·</span>
            <span>
              {initialSectionMode === 'icerik_gelistirme'
                ? 'İçerik Geliştirme'
                : 'İçerik Değerlendirme'}
            </span>
            <span aria-hidden="true">·</span>
            <span>Paydaş, Konu, Tür & Adet Analizi</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight mt-1">
            {initialSectionMode === 'icerik_gelistirme'
              ? 'Akademi İçerik Geliştirme — Çalışma, Tür, Konu & Paydaş Yönetimi'
              : 'Akademi İçerik Değerlendirme — İnceleme, Tür, Konu & Paydaş Yönetimi'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Aksiyon, yıl, çoklu seçimli tür (14), konu (16) ve isteğe bağlı paydaş (11) kriterlerine göre geliştirilen ve değerlendirilen içerik adetlerini inceleyin
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={exportCsv}
            className="btn btn-outline-yesilay btn-sm px-3 py-2 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV İndir</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setFormError(null);
              setShowAddModal(true);
            }}
            className="btn btn-yesilay btn-sm px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Yeni İçerik Kaydı Ekle</span>
          </button>
        </div>
      </div>

      {/* Adet Seçimi (ZORUNLU SEÇİM) + 3 Core KPI Cards */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3.5 border-b border-slate-100">
          <div>
            <span className="text-xs font-bold text-slate-900">
              Adet Hesaplama Seçimi (Seçildiğinde Toplam Sayıyı Verir)
            </span>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Aşağıdaki seçeneklerden birini seçerek aktif toplam adet görünümünü ve kırılım grafiklerini güncelleyin
            </p>
          </div>

          <div className="inline-flex flex-wrap bg-slate-100 p-1 rounded-xl border border-slate-200/70">
            {ICERIK_ADET_MODLARI.map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => {
                  setAdetModu(mode);
                  if (mode === 'Geliştirilen içerik sayısı') {
                    setAksiyonFilter('İçerik Geliştirme');
                  } else if (mode === 'Değerlendirilen içerik sayısı') {
                    setAksiyonFilter('İçerik Değerlendirme');
                  } else {
                    setAksiyonFilter('Tümü');
                  }
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  adetModu === mode
                    ? 'bg-[#00473e] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50">
            <div className="flex items-center justify-between text-emerald-800">
              <span className="text-xs font-bold">Seçili Adet Toplamı</span>
              <Layers className="w-4 h-4 text-emerald-700" />
            </div>
            <p className="text-3xl font-extrabold text-[#00473e] mt-1.5 tabular-nums">
              {adetMetrics.aktifSeciliSayi.toLocaleString('tr-TR')}
            </p>
            <span className="text-[11px] text-emerald-800 font-medium block mt-0.5">
              {adetModu}
            </span>
          </div>

          <div
            onClick={() => {
              setAdetModu('Geliştirilen içerik sayısı');
              setAksiyonFilter('İçerik Geliştirme');
            }}
            className={`p-4 rounded-xl border transition-colors cursor-pointer ${
              adetModu === 'Geliştirilen içerik sayısı'
                ? 'border-emerald-400 bg-white'
                : 'border-slate-200/80 bg-slate-50/60 hover:bg-white'
            }`}
          >
            <div className="flex items-center justify-between text-slate-600">
              <span className="text-xs font-bold">Geliştirilen içerik sayısı</span>
              <FilePlus2 className="w-4 h-4 text-emerald-700" />
            </div>
            <p className="text-2xl font-extrabold text-slate-900 mt-1.5 tabular-nums">
              {adetMetrics.gelistirilenSayi.toLocaleString('tr-TR')}
            </p>
            <span className="text-[11px] text-slate-500 block mt-0.5">
              İçerik Geliştirme aksiyonu toplamı
            </span>
          </div>

          <div
            onClick={() => {
              setAdetModu('Değerlendirilen içerik sayısı');
              setAksiyonFilter('İçerik Değerlendirme');
            }}
            className={`p-4 rounded-xl border transition-colors cursor-pointer ${
              adetModu === 'Değerlendirilen içerik sayısı'
                ? 'border-teal-400 bg-white'
                : 'border-slate-200/80 bg-slate-50/60 hover:bg-white'
            }`}
          >
            <div className="flex items-center justify-between text-slate-600">
              <span className="text-xs font-bold">Değerlendirilen içerik sayısı</span>
              <ClipboardCheck className="w-4 h-4 text-teal-700" />
            </div>
            <p className="text-2xl font-extrabold text-teal-800 mt-1.5 tabular-nums">
              {adetMetrics.degerlendirilenSayi.toLocaleString('tr-TR')}
            </p>
            <span className="text-[11px] text-slate-500 block mt-0.5">
              İçerik Değerlendirme aksiyonu toplamı
            </span>
          </div>

          <div
            onClick={() => {
              setAdetModu('Toplam Sayı');
              setAksiyonFilter('Tümü');
            }}
            className={`p-4 rounded-xl border transition-colors cursor-pointer ${
              adetModu === 'Toplam Sayı'
                ? 'border-blue-400 bg-white'
                : 'border-slate-200/80 bg-slate-50/60 hover:bg-white'
            }`}
          >
            <div className="flex items-center justify-between text-slate-600">
              <span className="text-xs font-bold">Toplam Sayı</span>
              <BookOpen className="w-4 h-4 text-blue-700" />
            </div>
            <p className="text-2xl font-extrabold text-blue-800 mt-1.5 tabular-nums">
              {adetMetrics.toplamSayi.toLocaleString('tr-TR')}
            </p>
            <span className="text-[11px] text-slate-500 block mt-0.5">
              Geliştirilen + Değerlendirilen birleşik toplam
            </span>
          </div>
        </div>
      </div>

      {/* Filters Panel (Exact Giriş Şekli / Değerler) */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-emerald-700" />
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">
              Aksiyon, Yıl, Tür, Konu & Paydaş Filtreleri
            </h3>
          </div>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-bold text-rose-700 hover:text-rose-800 inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Filtreleri Temizle</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 pt-3.5 text-xs">
          {/* Aksiyon (Açılır liste - Parametreler) */}
          <div>
            <label className="text-[11px] font-bold text-slate-600 mb-1 block">
              Aksiyon
            </label>
            <select
              value={aksiyonFilter}
              onChange={(e) => {
                const val = e.target.value as 'Tümü' | IcerikAksiyon;
                setAksiyonFilter(val);
                if (val === 'İçerik Geliştirme') setAdetModu('Geliştirilen içerik sayısı');
                else if (val === 'İçerik Değerlendirme') setAdetModu('Değerlendirilen içerik sayısı');
                else setAdetModu('Toplam Sayı');
              }}
              className="form-select form-select-sm form-select-yesilay text-xs"
            >
              <option value="Tümü">Tüm Aksiyonlar</option>
              {ICERIK_AKSIYONLAR.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>

          {/* Yıl (Sayı) */}
          <div>
            <label className="text-[11px] font-bold text-slate-600 mb-1 block">Yıl</label>
            <select
              value={yilFilter}
              onChange={(e) => setYilFilter(e.target.value)}
              className="form-select form-select-sm form-select-yesilay text-xs"
            >
              <option value="all">Tüm Yıllar</option>
              {availableYears.map((y) => (
                <option key={y} value={String(y)}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          {/* Tür (Açılır liste, çoklu seçim) */}
          <MultiSelectDropdown
            label="Tür"
            placeholder="Tüm Türler (14)"
            options={ICERIK_TURLERI}
            selected={selectedTurler}
            onChange={setSelectedTurler}
          />

          {/* Konu (Açılır liste, çoklu seçim) */}
          <MultiSelectDropdown
            label="Konu"
            placeholder="Tüm Konular (16)"
            options={ICERIK_KONULARI}
            selected={selectedKonular}
            onChange={setSelectedKonular}
          />

          {/* Paydaş (Açılır liste, çoklu seçim — ZORUNLU DEĞİL) */}
          <MultiSelectDropdown
            label="Paydaş"
            placeholder="Tüm Paydaşlar (11)"
            options={ICERIK_PAYDASLAR}
            selected={selectedPaydaslar}
            onChange={(next) => {
              setIncludeNoPaydasOnly(false);
              setSelectedPaydaslar(next);
            }}
            extraTopOption={{
              label: 'Paydaş Belirtilmemiş',
              checked: includeNoPaydasOnly,
              onToggle: () => {
                setSelectedPaydaslar([]);
                setIncludeNoPaydasOnly((p) => !p);
              },
            }}
          />

          {/* Başlık / Arama */}
          <div>
            <label className="text-[11px] font-bold text-slate-600 mb-1 block">
              Çalışma Ara
            </label>
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Başlık, konu, paydaş..."
                className="form-control form-control-sm form-control-yesilay pl-7 text-xs"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2" />
            </div>
          </div>
        </div>
      </div>

      {/* Breakdown Section: Paydaş, Konu, Tür & Adet Görünümü */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-slate-100">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900">
              Paydaş, Konu, Tür ve Adet Bazlı Dağılım Analizi
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Aktif seçim: <strong>{adetModu}</strong> — Herhangi bir türe, konuya veya paydaşa tıklayarak tabloyu filtreleyebilirsiniz
            </p>
          </div>

          <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200/70">
            {(
              [
                { id: 'tumu', label: '3’lü Kırılım' },
                { id: 'paydas', label: 'Paydaş (11)' },
                { id: 'konu', label: 'Konu (16)' },
                { id: 'tur', label: 'Tür (14)' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setBreakdownTab(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  breakdownTab === t.id
                    ? 'bg-white text-[#00473e] shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`grid gap-5 ${
            breakdownTab === 'tumu' ? 'grid-cols-1 lg:grid-cols-3' : 'grid-cols-1'
          }`}
        >
          {/* 1. Paydaş Dağılımı */}
          {(breakdownTab === 'tumu' || breakdownTab === 'paydas') && (
            <div className="rounded-xl border border-slate-200/80 p-4 flex flex-col">
              <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <Handshake className="w-4 h-4 text-emerald-700" />
                  <span>Paydaş Bazlı Adet (11 Paydaş)</span>
                </h4>
                <span className="text-[11px] text-slate-500">Zorunlu Değil</span>
              </div>

              <div className="mt-3 space-y-2 max-h-80 overflow-y-auto pr-1">
                {breakdowns.paydasRows.map((row) => {
                  const isSelected = selectedPaydaslar.includes(row.label as IcerikPaydas);
                  const w = Math.round((row.aktifDeger / maxPaydasValue) * 100);
                  return (
                    <button
                      key={row.label}
                      type="button"
                      onClick={() => {
                        setIncludeNoPaydasOnly(false);
                        setSelectedPaydaslar((prev) =>
                          prev.includes(row.label as IcerikPaydas)
                            ? prev.filter((x) => x !== row.label)
                            : [...prev, row.label as IcerikPaydas]
                        );
                      }}
                      className={`w-full text-left p-2 rounded-lg border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-50 border-emerald-400'
                          : 'bg-slate-50/70 border-slate-200/60 hover:bg-slate-100/70'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-slate-800 truncate">
                          {row.label}
                        </span>
                        <span className="font-extrabold text-[#00473e] tabular-nums whitespace-nowrap">
                          {row.aktifDeger} Adet
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200/70 rounded-full overflow-hidden mt-1.5">
                        <div
                          className="h-full bg-emerald-600 rounded-full"
                          style={{ width: `${w}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[10.5px] text-slate-500 mt-1 tabular-nums">
                        <span>Geliştirilen: {row.gelistirilen}</span>
                        <span>Değerlendirilen: {row.degerlendirilen}</span>
                      </div>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => {
                    setSelectedPaydaslar([]);
                    setIncludeNoPaydasOnly((p) => !p);
                  }}
                  className={`w-full text-left p-2 rounded-lg border transition-colors cursor-pointer ${
                    includeNoPaydasOnly
                      ? 'bg-amber-50 border-amber-400'
                      : 'bg-slate-50/40 border-dashed border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-600">
                      Paydaş Belirtilmemiş (İç Çalışma)
                    </span>
                    <span className="font-bold text-slate-700 tabular-nums">
                      {(adetModu === 'Geliştirilen içerik sayısı'
                        ? breakdowns.noPaydasSummary.gelistirilen
                        : adetModu === 'Değerlendirilen içerik sayısı'
                        ? breakdowns.noPaydasSummary.degerlendirilen
                        : breakdowns.noPaydasSummary.gelistirilen +
                          breakdowns.noPaydasSummary.degerlendirilen
                      ).toLocaleString('tr-TR')}{' '}
                      Adet
                    </span>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* 2. Konu Dağılımı */}
          {(breakdownTab === 'tumu' || breakdownTab === 'konu') && (
            <div className="rounded-xl border border-slate-200/80 p-4 flex flex-col">
              <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <Tag className="w-4 h-4 text-teal-700" />
                  <span>Konu Bazlı Adet (16 Konu)</span>
                </h4>
                <span className="text-[11px] text-emerald-700 font-semibold">Zorunlu</span>
              </div>

              <div className="mt-3 space-y-2 max-h-80 overflow-y-auto pr-1">
                {breakdowns.konuRows.map((row) => {
                  const isSelected = selectedKonular.includes(row.label as IcerikKonusu);
                  const w = Math.round((row.aktifDeger / maxKonuValue) * 100);
                  return (
                    <button
                      key={row.label}
                      type="button"
                      onClick={() =>
                        setSelectedKonular((prev) =>
                          prev.includes(row.label as IcerikKonusu)
                            ? prev.filter((x) => x !== row.label)
                            : [...prev, row.label as IcerikKonusu]
                        )
                      }
                      className={`w-full text-left p-2 rounded-lg border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-teal-50 border-teal-400'
                          : 'bg-slate-50/70 border-slate-200/60 hover:bg-slate-100/70'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-slate-800 truncate">
                          {row.label}
                        </span>
                        <span className="font-extrabold text-teal-800 tabular-nums whitespace-nowrap">
                          {row.aktifDeger} Adet
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200/70 rounded-full overflow-hidden mt-1.5">
                        <div
                          className="h-full bg-teal-600 rounded-full"
                          style={{ width: `${w}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[10.5px] text-slate-500 mt-1 tabular-nums">
                        <span>Geliştirilen: {row.gelistirilen}</span>
                        <span>Değerlendirilen: {row.degerlendirilen}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3. Tür Dağılımı */}
          {(breakdownTab === 'tumu' || breakdownTab === 'tur') && (
            <div className="rounded-xl border border-slate-200/80 p-4 flex flex-col">
              <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-blue-700" />
                  <span>Tür Bazlı Adet (14 Tür)</span>
                </h4>
                <span className="text-[11px] text-emerald-700 font-semibold">Zorunlu</span>
              </div>

              <div className="mt-3 space-y-2 max-h-80 overflow-y-auto pr-1">
                {breakdowns.turRows.map((row) => {
                  const isSelected = selectedTurler.includes(row.label as IcerikTuru);
                  const w = Math.round((row.aktifDeger / maxTurValue) * 100);
                  return (
                    <button
                      key={row.label}
                      type="button"
                      onClick={() =>
                        setSelectedTurler((prev) =>
                          prev.includes(row.label as IcerikTuru)
                            ? prev.filter((x) => x !== row.label)
                            : [...prev, row.label as IcerikTuru]
                        )
                      }
                      className={`w-full text-left p-2 rounded-lg border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50 border-blue-400'
                          : 'bg-slate-50/70 border-slate-200/60 hover:bg-slate-100/70'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-slate-800 truncate">
                          {row.label}
                        </span>
                        <span className="font-extrabold text-blue-800 tabular-nums whitespace-nowrap">
                          {row.aktifDeger} Adet
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200/70 rounded-full overflow-hidden mt-1.5">
                        <div
                          className="h-full bg-blue-600 rounded-full"
                          style={{ width: `${w}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[10.5px] text-slate-500 mt-1 tabular-nums">
                        <span>Geliştirilen: {row.gelistirilen}</span>
                        <span>Değerlendirilen: {row.degerlendirilen}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Records Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              İçerik Çalışma Kayıtları ({filteredRecords.length} Kayıt)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Aksiyon, yıl, çoklu tür, çoklu konu, paydaş ve adet kırılım tablosu
            </p>
          </div>
          <span className="text-xs font-bold text-[#00473e] tabular-nums">
            Listelenen Adet Toplamı:{' '}
            {filteredRecords.reduce((s, r) => s + r.adet, 0).toLocaleString('tr-TR')}
          </span>
        </div>

        <div className="table-responsive rounded-xl border border-slate-200/80 mt-4 max-h-[500px]">
          <table className="table table-hover table-yesilay align-middle text-xs mb-0">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 sticky top-0 z-10">
              <tr>
                <th className="py-3 px-3 whitespace-nowrap">Kod / Yıl</th>
                <th className="py-3 px-3 whitespace-nowrap">Aksiyon</th>
                <th className="py-3 px-3">Çalışma Başlığı</th>
                <th className="py-3 px-3">Tür (Çoklu Seçim)</th>
                <th className="py-3 px-3">Konu (Çoklu Seçim)</th>
                <th className="py-3 px-3">Paydaş (İsteğe Bağlı)</th>
                <th className="py-3 px-3 text-right whitespace-nowrap">Adet</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-slate-400 font-semibold">
                    Seçilen kriterlere uygun içerik çalışması bulunamadı.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((r) => (
                  <tr key={r.id}>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="font-mono text-[11px] font-bold text-slate-600">
                        {r.id}
                      </div>
                      <div className="text-xs font-extrabold text-slate-900 tabular-nums">
                        {r.yil}
                      </div>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap font-bold">
                      <span
                        className={
                          r.aksiyon === 'İçerik Geliştirme'
                            ? 'text-[#00473e]'
                            : 'text-teal-800'
                        }
                      >
                        {r.aksiyon}
                      </span>
                    </td>
                    <td className="py-3 px-3 min-w-[220px] font-semibold text-slate-900 leading-snug">
                      {r.baslik}
                    </td>
                    <td className="py-3 px-3 min-w-[170px] text-slate-700">
                      {r.turler.join(' · ')}
                    </td>
                    <td className="py-3 px-3 min-w-[190px] text-slate-700">
                      {r.konular.join(' · ')}
                    </td>
                    <td className="py-3 px-3 min-w-[170px]">
                      {r.paydaslar.length > 0 ? (
                        <span className="text-slate-700 font-medium">
                          {r.paydaslar.join(' · ')}
                        </span>
                      ) : (
                        <span className="text-slate-400 italic">Belirtilmedi</span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-right font-extrabold text-[#00473e] tabular-nums whitespace-nowrap">
                      {r.adet.toLocaleString('tr-TR')}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            {filteredRecords.length > 0 && (
              <tfoot className="bg-emerald-50/75 border-t-2 border-emerald-200 font-black text-slate-900 sticky bottom-0">
                <tr>
                  <td colSpan={6} className="py-3 px-3 text-emerald-950">
                    TOPLAM ({filteredRecords.length} Kayıt)
                  </td>
                  <td className="py-3 px-3 text-right text-[#00473e] tabular-nums">
                    {filteredRecords.reduce((s, r) => s + r.adet, 0).toLocaleString('tr-TR')}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>

      {/* Modal: Yeni İçerik Kaydı Ekle */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full p-6 border border-slate-200 max-h-[90dvh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h4 className="text-base font-bold text-slate-900">
                  Yeni İçerik Geliştirme / Değerlendirme Kaydı
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Aksiyon, Yıl, Tür, Konu ve Adet zorunlu; Paydaş seçimi isteğe bağlıdır
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateRecord} className="mt-4 space-y-3.5 text-xs">
              {formError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 font-semibold">
                  {formError}
                </div>
              )}

              <div>
                <label className="form-label font-bold text-slate-700 mb-1">
                  Çalışma Başlığı / Açıklama
                </label>
                <input
                  type="text"
                  value={newBaslik}
                  onChange={(e) => setNewBaslik(e.target.value)}
                  placeholder="Örn: Ortaöğretim Siber Zorbalık Önleme Sunum & Kılavuz Seti"
                  className="form-control form-control-sm form-control-yesilay"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="form-label font-bold text-slate-700 mb-1">
                    Aksiyon* (Zorunlu)
                  </label>
                  <select
                    value={newAksiyon}
                    onChange={(e) => setNewAksiyon(e.target.value as IcerikAksiyon)}
                    className="form-select form-select-sm form-select-yesilay"
                  >
                    {ICERIK_AKSIYONLAR.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label font-bold text-slate-700 mb-1">
                    Yıl* (Sayı, Zorunlu)
                  </label>
                  <input
                    type="number"
                    min={1920}
                    max={2050}
                    required
                    value={newYil}
                    onChange={(e) => setNewYil(e.target.value)}
                    className="form-control form-control-sm form-control-yesilay tabular-nums"
                  />
                </div>

                <div>
                  <label className="form-label font-bold text-slate-700 mb-1">
                    {newAksiyon === 'İçerik Geliştirme'
                      ? 'Geliştirilen içerik sayısı*'
                      : 'Değerlendirilen içerik sayısı*'}
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={newAdet}
                    onChange={(e) => setNewAdet(e.target.value)}
                    className="form-control form-control-sm form-control-yesilay tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <MultiSelectDropdown
                  label="Tür*"
                  requiredNote="ZORUNLU SEÇİM (Çoklu)"
                  placeholder="Tür seçiniz..."
                  options={ICERIK_TURLERI}
                  selected={newTurler}
                  onChange={setNewTurler}
                />

                <MultiSelectDropdown
                  label="Konu*"
                  requiredNote="ZORUNLU SEÇİM (Çoklu)"
                  placeholder="Konu seçiniz..."
                  options={ICERIK_KONULARI}
                  selected={newKonular}
                  onChange={setNewKonular}
                />
              </div>

              <div>
                <MultiSelectDropdown
                  label="Paydaş"
                  requiredNote="ZORUNLU DEĞİL (Çoklu)"
                  placeholder="Paydaş seçebilirsiniz (isteğe bağlı)..."
                  options={ICERIK_PAYDASLAR}
                  selected={newPaydaslar}
                  onChange={setNewPaydaslar}
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="btn btn-outline-yesilay btn-sm px-4 py-1.5 text-xs font-bold"
                >
                  Vazgeç
                </button>
                <button
                  type="submit"
                  className="btn btn-yesilay btn-sm px-4 py-1.5 text-xs font-bold"
                >
                  Kaydı Ekle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
