import React, { useState } from 'react';
import {
  Users,
  Handshake,
  Briefcase,
  Trophy,
  Cpu,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  UsersRound,
  Wrench,
  HandCoins,
  Menu,
  X,
} from 'lucide-react';
import { GenelMerkezSection } from '../../types';
import { EGITIM_TEKNOLOJILERI_ALT_BASLIKLAR } from './subviews/AkademiEtBaslikDetayPanel';

interface GenelMerkezNavProps {
  activeSection: GenelMerkezSection;
  activeSubitem: string;
  onSelectSubitem: (section: GenelMerkezSection, subitemId: string) => void;
}

interface SubMenuItem {
  id: string;
  label: string;
  children?: { id: string; label: string }[];
}

interface MenuItem {
  id: GenelMerkezSection;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  subitems: SubMenuItem[];
}

export const GenelMerkezNav: React.FC<GenelMerkezNavProps> = ({
  activeSection,
  activeSubitem,
  onSelectSubitem,
}) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Manage accordion open/closed states
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    insan_kiymetleri: true,
    paydas_iliskiler: false,
    yesilay_akademi: false,
    gonullu_sube: false,
    idari_teknik: false,
    bagis_sponsorluk: false,
    danismanlik_pazarlama: false,
    spor_as: false,
    teknoloji_as: false,
  });

  const toggleSection = (id: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const menuItems: MenuItem[] = [
    {
      id: 'insan_kiymetleri',
      title: 'İnsan Kıymetleri',
      icon: Users,
      subitems: [
        { id: 'personel_listesi', label: 'Personel Listesi' },
        { id: 'organizasyon_yapisi', label: 'Organizasyon Şeması' },
        { id: 'egitim_gelisim', label: 'Eğitim & Gelişim' },
      ],
    },
    {
      id: 'paydas_iliskiler',
      title: 'Paydaş İlişkiler ve Proje Yönetimi',
      icon: Handshake,
      subitems: [
        { id: 'protokol_listesi', label: 'Protokol Listesi' },
        { id: 'kurumsal_ortakliklar', label: 'Kurumsal Ortaklıklar' },
        { id: 'fon_projeleri', label: 'Hibe ve Fon Projeleri' },
      ],
    },
    {
      id: 'yesilay_akademi',
      title: 'Yeşilay Akademi',
      icon: GraduationCap,
      subitems: [
        { id: 'faaliyet_goruntuleme', label: 'Faaliyet Görüntüleme' },
        {
          id: 'egitim_teknolojileri',
          label: 'Eğitim Teknolojileri',
          children: EGITIM_TEKNOLOJILERI_ALT_BASLIKLAR.map(({ id, label }) => ({
            id,
            label,
          })),
        },
        { id: 'icerik_gelistirme', label: 'İçerik Geliştirme' },
        { id: 'icerik_degerlendirme', label: 'İçerik Değerlendirme' },
        { id: 'akademi_egitimleri', label: 'Akademi Eğitimleri' },
        { id: 'kurumsal_egitimler', label: 'Kurumsal Eğitimler' },
        { id: 'bireysel_egitimler', label: 'Bireysel Eğitimler' },
        { id: 'uzmanlik_egitimleri', label: 'Uzmanlık Eğitimleri' },
        { id: 'aile_akademisi', label: 'Aile Akademisi' },
        { id: 'webinarlar', label: 'Webinarlar' },
      ],
    },
    {
      id: 'gonullu_sube',
      title: 'Gönüllü Yönetimi ve Şube Operasyonları',
      icon: UsersRound,
      subitems: [
        { id: 'yesilay_gonulluyuz_crm', label: 'Yeşilay Gönüllüyüz (CRM)' },
        { id: 'genc_yesilay', label: 'Genç Yeşilay' },
        { id: 'gonullu_havuzu', label: 'Gönüllü Veritabanı & Başvuru' },
        { id: 'sube_operasyonlari', label: 'Şube Performans & Operasyon' },
        { id: 'saha_gorevleri', label: 'Saha Görevleri & Etkinlikler' },
      ],
    },
    {
      id: 'idari_teknik',
      title: 'İdari ve Teknik İşler Direktörlüğü',
      icon: Wrench,
      subitems: [
        {
          id: 'idari_isler_birimi',
          label: 'İdari İşler Birimi',
          children: [
            { id: 'idari_depo_verileri', label: 'Depo & Stok Verileri' },
          ],
        },
        { id: 'teknik_isler_birimi', label: 'Teknik İşler Birimi' },
      ],
    },
    {
      id: 'bagis_sponsorluk',
      title: 'Bağış ve Sponsorluk',
      icon: HandCoins,
      subitems: [
        { id: 'bagis_grafigi', label: 'Bağış Grafiği & Analiz' },
        { id: 'sms_bagis', label: 'SMS Bağışları (2423)' },
        { id: 'bagis_kanallari', label: 'Kanallar & Kampanyalar' },
        { id: 'sponsorluk_portfoyu', label: 'Sponsorluk Portföyü' },
        { id: 'il_bazli_bagis', label: '81 İl Bağış Dağılımı' },
      ],
    },
    {
      id: 'danismanlik_pazarlama',
      title: 'Yeşilay Danışmanlık Ve Pazarlama A.Ş.',
      icon: Briefcase,
      subitems: [
        { id: 'sirket_ozeti_dp', label: 'Şirket Özeti & Faaliyetler' },
        { id: 'magazalar_ve_market', label: 'Yeşilay Market & E-Ticaret' },
        { id: 'ysly_club', label: 'YSLY CLUB' },
        { id: 'cafe_1920', label: 'Cafe1920' },
        { id: 'kadro_dp', label: 'Personel & Ticari Kadro' },
      ],
    },
    {
      id: 'spor_as',
      title: 'Yeşilay Spor A.Ş.',
      icon: Trophy,
      subitems: [
        { id: 'spor_ozet', label: 'Kulüp ve Tesis Yönetimi' },
        { id: 'sporcu_kadrosu', label: 'Sporcu & Antrenör Dağılımı' },
        { id: 'etkinlik_takvimi', label: 'Turnuva ve Etkinlikler' },
      ],
    },
    {
      id: 'teknoloji_as',
      title: 'Yeşilay Teknoloji A.Ş.',
      icon: Cpu,
      subitems: [
        { id: 'teknoloji_ozet', label: 'Yazılım ve Dijital Ürünler' },
        { id: 'arge_altyapi', label: 'Ar-Ge ve Bilişim Altyapısı' },
        { id: 'muhendislik_kadro', label: 'Mühendislik & Teknoloji Kadrosu' },
      ],
    },
  ];

  // Resolve current section & subitem labels for the mobile compact switcher bar
  const currentMenu = menuItems.find((m) => m.id === activeSection) || menuItems[0];
  let currentSubLabel = currentMenu.subitems[0]?.label || '';
  for (const sub of currentMenu.subitems) {
    if (sub.id === activeSubitem) {
      currentSubLabel = sub.label;
      break;
    }
    const childMatch = sub.children?.find((c) => c.id === activeSubitem);
    if (childMatch) {
      currentSubLabel = `${sub.label} · ${childMatch.label}`;
      break;
    }
  }

  const handleSelectSubitem = (section: GenelMerkezSection, subitemId: string) => {
    onSelectSubitem(section, subitemId);
    setIsMobileOpen(false);
  };

  const renderTreeItems = () => (
    <div className="flex flex-col gap-3">
      {menuItems.map((item) => {
        const isOpen = openSections[item.id];
        const isSectionActive = activeSection === item.id;
        const Icon = item.icon;

        return (
          <div key={item.id} className="flex flex-col">
            <button
              onClick={() => {
                toggleSection(item.id);
                if (!isSectionActive) {
                  handleSelectSubitem(item.id, item.subitems[0].id);
                }
              }}
              className={`w-full flex items-center justify-between p-3 rounded-2xl text-left transition-all cursor-pointer ${
                isSectionActive
                  ? 'bg-[#eef8f2] text-[#00473e] border border-emerald-300/80 shadow-xs'
                  : 'bg-[#f4faf6] text-slate-700 hover:bg-[#eaf5ef] border border-transparent'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0 pr-2">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isSectionActive
                      ? 'bg-[#00895a] text-white shadow-xs'
                      : 'bg-[#d8f1e3] text-[#085a42]'
                  }`}
                >
                  <Icon className="w-4 h-4 stroke-[2.2]" />
                </div>
                <span className="text-xs font-bold leading-snug line-clamp-2 text-[#08483b]">
                  {item.title}
                </span>
              </div>
              <div className="text-slate-400 shrink-0">
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-emerald-700" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </div>
            </button>

            {isOpen && (
              <div className="relative pl-8 pt-3 pb-2 ml-5 flex flex-col gap-2">
                <div className="absolute left-[7px] top-0 bottom-2 w-[2px] bg-[#34d399]" />

                {item.subitems.map((sub) => {
                  const isSubActive = isSectionActive && activeSubitem === sub.id;
                  const isChildActive =
                    isSectionActive &&
                    Boolean(sub.children?.some((c) => c.id === activeSubitem));

                  return (
                    <div key={sub.id} className="flex flex-col">
                      <button
                        onClick={() => handleSelectSubitem(item.id, sub.id)}
                        className={`group relative flex items-center text-left py-1.5 px-3 rounded-xl text-xs transition-all cursor-pointer ${
                          isSubActive
                            ? 'font-bold text-[#064e3b] bg-[#e3f7ec] shadow-2xs'
                            : isChildActive
                            ? 'font-bold text-[#064e3b] bg-[#f1faf5]'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50/80 font-medium'
                        }`}
                      >
                        {isSubActive || isChildActive ? (
                          <span className="absolute -left-[27px] w-4 h-4 rounded-full border-2 border-[#00a86b] bg-white flex items-center justify-center shadow-xs">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00a86b]" />
                          </span>
                        ) : (
                          <span className="absolute -left-[23px] w-2 h-2 rounded-full bg-[#cbd5e1] group-hover:bg-[#34d399] transition-colors" />
                        )}

                        <span className="truncate">{sub.label}</span>
                      </button>

                      {sub.children && sub.children.length > 0 && (
                        <div className="relative pl-5 pt-1.5 pb-1 ml-3 flex flex-col gap-1.5">
                          <div className="absolute left-[5px] top-0 bottom-2 w-[1.5px] bg-emerald-200" />
                          {sub.children.map((child) => {
                            const isNestedActive =
                              isSectionActive && activeSubitem === child.id;
                            return (
                              <button
                                key={child.id}
                                onClick={() => handleSelectSubitem(item.id, child.id)}
                                className={`group relative flex items-center text-left py-1.5 px-2.5 rounded-lg text-[11px] transition-all cursor-pointer ${
                                  isNestedActive
                                    ? 'font-bold text-[#064e3b] bg-[#e3f7ec] shadow-2xs'
                                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50 font-medium'
                                }`}
                              >
                                <span
                                  className={`absolute -left-[18px] rounded-full transition-colors ${
                                    isNestedActive
                                      ? 'w-2.5 h-2.5 bg-[#00a86b] ring-2 ring-emerald-200'
                                      : 'w-1.5 h-1.5 bg-slate-300 group-hover:bg-emerald-400'
                                  }`}
                                />
                                <span className="truncate">{child.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <>
      {/* MOBILE & TABLET COMPACT HEADER BAR + DROPDOWN DRAWER (< lg) */}
      <div className="lg:hidden bg-white border-b border-slate-200 px-3 py-2.5 shrink-0 z-20">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#00895a] text-white flex items-center justify-center shrink-0">
              <currentMenu.icon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider truncate">
                Genel Merkez · {currentMenu.title}
              </div>
              <div className="text-xs font-extrabold text-[#00473e] truncate">
                {currentSubLabel}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            className="px-3 py-1.5 rounded-xl bg-[#eef8f2] hover:bg-[#d8f1e3] text-[#00473e] border border-emerald-200 text-xs font-extrabold flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            {isMobileOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
            <span>{isMobileOpen ? 'Kapat' : 'Birimler'}</span>
          </button>
        </div>

        {isMobileOpen && (
          <div className="mt-3 pt-3 border-t border-slate-100 max-h-[65dvh] overflow-y-auto pr-1 animate-in fade-in slide-in-from-top-2 duration-150">
            {renderTreeItems()}
          </div>
        )}
      </div>

      {/* DESKTOP SIDEBAR (lg and up) */}
      <div className="hidden lg:flex w-80 bg-white border-r border-slate-100 p-4 shrink-0 flex-col h-[calc(100dvh-4.5rem)] overflow-y-auto select-none">
        <div className="mb-3 px-2">
          <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
            GENEL MERKEZ
          </h3>
        </div>
        {renderTreeItems()}
      </div>
    </>
  );
};
