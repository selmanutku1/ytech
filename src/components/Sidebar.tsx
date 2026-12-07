import React from 'react';
import {
  Home,
  MapPin,
  HeartHandshake,
  HeartPulse,
  Gamepad2,
  GraduationCap,
  Tent,
  Building2,
  HandCoins,
  Globe,
  Landmark,
  FileBarChart2,
  Menu,
  X,
} from 'lucide-react';
import { MainNavCategory } from '../types';
import { formatMillionsTL, getBagisNationalTotals } from '../data/bagisSponsorlukData';
import { PROJECT_LOGO_URL } from './LoginScreen';
import { UYEF_COUNTRIES, UYEF_FULL_NAME, UYEF_LOGO_URL, UYEF_SHORT_NAME } from '../data/uyefCountriesData';

interface SidebarProps {
  activeCategory: MainNavCategory;
  onSelectCategory: (cat: MainNavCategory) => void;
  isMobileMenuOpen?: boolean;
  onCloseMobileMenu?: () => void;
  onOpenMobileMenu?: () => void;
}

interface NavItem {
  id: MainNavCategory;
  label: string;
  shortLabel?: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number | string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeCategory,
  onSelectCategory,
  isMobileMenuOpen = false,
  onCloseMobileMenu,
  onOpenMobileMenu,
}) => {
  const navItems: NavItem[] = [
    { id: 'tumu', label: 'Tümü', icon: Home },
    { id: 'sube', label: 'Şube', icon: MapPin, badge: 120 },
    { id: 'yedam', label: 'YEDAM', icon: HeartHandshake, badge: 114 },
    { id: 'rehap', label: 'REHAB', icon: HeartPulse, badge: 3 },
    { id: 'genclik', label: 'Gençlik Merkezi', icon: Gamepad2, badge: 6 },
    { id: 'genc_yesilay', label: 'Genç Yeşilay (Üni & Lise)', icon: GraduationCap, badge: '2.584' },
    { id: 'kamp', label: 'Kamp Merkezleri', icon: Tent, badge: 2 },
    { id: 'tasinmaz', label: 'Taşınmazlar', icon: Building2, badge: 243 },
    { id: 'bagis', label: 'Bağış ve Sponsorluk', shortLabel: 'Bağış', icon: HandCoins, badge: formatMillionsTL(getBagisNationalTotals().toplamBagisM) },
    { id: 'uyef', label: `UYEF · ${UYEF_FULL_NAME}`, shortLabel: UYEF_SHORT_NAME, icon: Globe, badge: UYEF_COUNTRIES.length },
    { id: 'genel_merkez', label: 'Genel Merkez', icon: Landmark },
    { id: 'raporlar', label: 'Raporlar & Analitik Merkezi', shortLabel: 'Raporlar', icon: FileBarChart2, badge: '18 Alan' },
  ];

  const mobileQuickItems: { id: MainNavCategory; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'tumu', label: 'Harita', icon: Home },
    { id: 'yedam', label: 'YEDAM', icon: HeartHandshake },
    { id: 'uyef', label: UYEF_SHORT_NAME, icon: Globe },
    { id: 'raporlar', label: 'Raporlar', icon: FileBarChart2 },
    { id: 'genel_merkez', label: 'Merkez', icon: Landmark },
  ];

  const handleMobileSelect = (cat: MainNavCategory) => {
    onSelectCategory(cat);
    onCloseMobileMenu?.();
  };

  return (
    <>
      {/* DESKTOP & TABLET VERTICAL RAIL (md and up) */}
      <aside className="no-print hidden md:flex w-18 bg-[#01352c] flex-col items-center py-5 shrink-0 z-30 select-none shadow-lg">
        {/* Yeşilay Project Logo at the top of the sidebar */}
        <div
          onClick={() => onSelectCategory('tumu')}
          className="w-12 h-12 rounded-xl hover:bg-white/10 flex items-center justify-center p-1 mb-6 cursor-pointer transition-colors"
          title="Ana Sayfa"
        >
          <img
            src={PROJECT_LOGO_URL}
            alt="Yeşilay BİS"
            draggable={false}
            className="w-full h-full object-contain select-none drop-shadow-[0_0_10px_rgba(52,211,153,0.25)]"
          />
        </div>

        {/* Main navigation icons */}
        <nav className="flex flex-col gap-3.5 items-center w-full px-2.5 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = activeCategory === item.id;
            const Icon = item.icon;

            return (
              <div key={item.id} className="relative group w-full flex justify-center">
                <button
                  onClick={() => onSelectCategory(item.id)}
                  className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 relative cursor-pointer ${
                    isActive && item.id === 'sube'
                      ? 'bg-[#80305C] text-white shadow-md shadow-[#80305C]/40 scale-105'
                      : isActive
                      ? 'bg-[#00a86b] text-white shadow-md shadow-emerald-950/40 scale-105'
                      : 'text-emerald-100/70 hover:text-white hover:bg-white/10'
                  }`}
                  aria-label={item.label}
                >
                  {item.id === 'uyef' ? (
                    <span
                      className={`w-7 h-7 rounded-full bg-white p-0.5 flex items-center justify-center shadow-xs transition-transform ${
                        isActive ? 'ring-2 ring-white/80 scale-105' : 'opacity-90 group-hover:opacity-100'
                      }`}
                    >
                      <img
                        src={UYEF_LOGO_URL}
                        alt="UYEF"
                        className="w-full h-full object-contain"
                      />
                    </span>
                  ) : (
                    <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.2]' : 'stroke-[1.8]'}`} />
                  )}
                </button>

                {/* Flyout tooltip on hover */}
                <div className="absolute left-full ml-3 px-3 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-lg shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity z-50 whitespace-nowrap flex items-center gap-1.5">
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span className="text-[10px] px-1.5 py-0.2 bg-emerald-700 rounded-full font-bold">
                      {item.badge}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </nav>
      </aside>

      {/* MOBILE BOTTOM NAVIGATION BAR (< md) */}
      <nav
        aria-label="Mobil Alt Menü"
        className="no-print md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#01352c] border-t border-emerald-900/90 flex items-center justify-around px-1 shadow-[0_-4px_20px_rgba(0,0,0,0.18)] select-none"
      >
        {mobileQuickItems.map((item) => {
          const isActive = activeCategory === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleMobileSelect(item.id)}
              className={`flex-1 h-full flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors cursor-pointer ${
                isActive ? 'text-emerald-300' : 'text-emerald-100/75 hover:text-white'
              }`}
            >
              {item.id === 'uyef' ? (
                <span
                  className={`w-5 h-5 rounded-full bg-white p-0.5 flex items-center justify-center ${
                    isActive ? 'ring-2 ring-emerald-300' : ''
                  }`}
                >
                  <img src={UYEF_LOGO_URL} alt="UYEF" className="w-full h-full object-contain" />
                </span>
              ) : (
                <Icon className={`w-4.5 h-4.5 ${isActive ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
              )}
              <span className="truncate max-w-[60px] leading-none">{item.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="flex-1 h-full flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold text-emerald-100/80 hover:text-white cursor-pointer"
          aria-label="Tüm Kategoriler Menüsü"
        >
          <Menu className="w-4.5 h-4.5 stroke-[2]" />
          <span className="leading-none">Tümü</span>
        </button>
      </nav>

      {/* MOBILE SLIDE-OVER NAVIGATION DRAWER (< md) */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            onClick={onCloseMobileMenu}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150"
          />
          <aside className="relative z-10 w-76 max-w-[84vw] h-full bg-[#01352c] text-white flex flex-col shadow-2xl animate-in slide-in-from-left duration-200">
            <div className="px-4 py-3.5 border-b border-emerald-900/80 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 flex items-center justify-center shrink-0">
                  <img
                    src={PROJECT_LOGO_URL}
                    alt="Yeşilay BİS"
                    draggable={false}
                    className="w-full h-full object-contain select-none drop-shadow-[0_0_8px_rgba(52,211,153,0.25)]"
                  />
                </div>
                <div>
                  <div className="text-sm font-black tracking-tight">YEŞİLAY BİS</div>
                  <div className="text-[10px] text-emerald-200/80 font-semibold">
                    Kategori & Modül Seçimi
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onCloseMobileMenu}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                aria-label="Menüyü Kapat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-3 space-y-1.5">
              {navItems.map((item) => {
                const isActive = activeCategory === item.id;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleMobileSelect(item.id)}
                    className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                      isActive && item.id === 'sube'
                        ? 'bg-[#80305C] text-white shadow-sm'
                        : isActive
                        ? 'bg-[#00a86b] text-white shadow-sm'
                        : 'text-emerald-100/85 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {item.id === 'uyef' ? (
                        <span className="w-7 h-7 rounded-full bg-white p-0.5 flex items-center justify-center shrink-0">
                          <img src={UYEF_LOGO_URL} alt="UYEF" className="w-full h-full object-contain" />
                        </span>
                      ) : (
                        <span className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </span>
                      )}
                      <span className="text-xs font-bold truncate">{item.label}</span>
                    </div>
                    {item.badge !== undefined && (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-black tabular-nums shrink-0 ${
                          isActive ? 'bg-white/20 text-white' : 'bg-emerald-900 text-emerald-200'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}
    </>
  );
};
