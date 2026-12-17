import React from 'react';
import { Home, MapPin, HeartHandshake, HeartPulse, Gamepad2, GraduationCap, Tent, Building2, HandCoins, Globe, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { MainNavCategory } from '../types';
import { SUMMARY_STATS } from '../data/mockData';
import { GENC_YESILAY_TOTALS } from '../data/gencYesilayData';
import { formatMillionsTL, getBagisNationalTotals } from '../data/bagisSponsorlukData';
import { UYEF_COUNTRIES, UYEF_FULL_NAME, UYEF_LOGO_URL, UYEF_SHORT_NAME } from '../data/uyefCountriesData';
import { useDataRandomizer } from '../context/RandomizerContext';

interface StatCardsProps {
  activeCategory: MainNavCategory;
  onSelectCategory: (category: MainNavCategory) => void;
  onOpenDetailModal?: (category: MainNavCategory) => void;
  isDetailExpanded?: boolean;
}

export const StatCards: React.FC<StatCardsProps> = ({
  activeCategory,
  onSelectCategory,
  onOpenDetailModal,
  isDetailExpanded = false,
}) => {
  // Subscribe to global randomizer updates so StatCards re-render with live totals
  const { randomVersion } = useDataRandomizer();
  void randomVersion;
  const bagisTotals = getBagisNationalTotals();

  const cards: {
    id: MainNavCategory;
    title: string;
    tooltipTitle?: string;
    count: number | string;
    subCount?: string;
    icon: React.ComponentType<{ className?: string }>;
    iconBg: string;
    sparkline: React.ReactNode;
  }[] = [
    {
      id: 'tumu' as MainNavCategory,
      title: 'Tümü',
      tooltipTitle: 'Konsolide Tesis & Hizmet Noktaları (245 Tesis)',
      count: SUMMARY_STATS.tumu.count,
      icon: Home,
      iconBg: 'bg-emerald-50 text-emerald-600',
      sparkline: (
        <svg viewBox="0 0 100 30" className="w-10 sm:w-12 h-5 overflow-visible">
          <defs>
            <linearGradient id="tumuGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 25 C 20 22, 40 18, 60 14 C 80 12, 90 8, 100 5 L 100 30 L 0 30 Z"
            fill="url(#tumuGrad)"
          />
          <path
            d="M 0 25 C 20 22, 40 18, 60 14 C 80 12, 90 8, 100 5"
            fill="none"
            stroke="#10b981"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      id: 'sube' as MainNavCategory,
      title: 'Şube',
      tooltipTitle: 'Yeşilay Şube Teşkilatı (120 Şube Binası)',
      count: SUMMARY_STATS.sube.count,
      icon: MapPin,
      iconBg: 'bg-[#FBEAF2] text-[#80305C]',
      sparkline: (
        <svg viewBox="0 0 100 30" className="w-10 sm:w-12 h-5 overflow-visible">
          <defs>
            <linearGradient id="subeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C481A2" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FADAE9" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 24 Q 25 15, 50 20 T 100 8 L 100 30 L 0 30 Z"
            fill="url(#subeGrad)"
          />
          <path
            d="M 0 24 Q 25 15, 50 20 T 100 8"
            fill="none"
            stroke="#80305C"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="20" cy="21" r="2.5" fill="#80305C" />
          <circle cx="50" cy="20" r="2.5" fill="#80305C" />
          <circle cx="80" cy="12" r="2.5" fill="#80305C" />
          <circle cx="100" cy="8" r="3" fill="#80305C" />
        </svg>
      ),
    },
    {
      id: 'yedam' as MainNavCategory,
      title: 'YEDAM',
      tooltipTitle: 'YEDAM Danışmanlık Merkezleri (114 Merkez)',
      count: SUMMARY_STATS.yedam.count,
      icon: HeartHandshake,
      iconBg: 'bg-purple-50 text-purple-600',
      sparkline: (
        <svg viewBox="0 0 100 30" className="w-10 sm:w-12 h-5 overflow-visible">
          <defs>
            <linearGradient id="yedamGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 20 L 20 18 L 40 22 L 60 15 L 80 15 L 100 12 L 100 30 L 0 30 Z"
            fill="url(#yedamGrad)"
          />
          <path
            d="M 0 20 L 20 18 L 40 22 L 60 15 L 80 15 L 100 12"
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="2.5"
            strokeDasharray="4 3"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      id: 'rehap' as MainNavCategory,
      title: 'REHAB',
      tooltipTitle: 'Yataklı Rehabilitasyon Merkezleri (Bursa, Diyarbakır, Kayseri)',
      count: SUMMARY_STATS.rehab.count,
      icon: HeartPulse,
      iconBg: 'bg-orange-50 text-orange-600',
      sparkline: (
        <svg viewBox="0 0 100 30" className="w-10 sm:w-12 h-5 overflow-visible">
          <defs>
            <linearGradient id="rehabGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ea580c" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#ea580c" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 26 L 30 26 L 45 22 L 70 18 L 100 16 L 100 30 L 0 30 Z"
            fill="url(#rehabGrad)"
          />
          <path
            d="M 0 26 L 30 26 L 45 22 L 70 18 L 100 16"
            fill="none"
            stroke="#ea580c"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      id: 'genclik' as MainNavCategory,
      title: 'Gençlik',
      tooltipTitle: 'Yeşilay Gençlik Merkezleri (6 Merkez)',
      count: SUMMARY_STATS.genclik.count,
      icon: Gamepad2,
      iconBg: 'bg-indigo-50 text-indigo-600',
      sparkline: (
        <svg viewBox="0 0 100 30" className="w-10 sm:w-12 h-5 overflow-visible">
          <path
            d="M 0 28 L 25 24 L 50 20 L 75 14 L 100 10"
            fill="none"
            stroke="#6366f1"
            strokeWidth="2"
            strokeDasharray="2 3"
            strokeLinecap="round"
          />
          <circle cx="10" cy="26" r="2" fill="#6366f1" />
          <circle cx="45" cy="21" r="2" fill="#6366f1" />
          <circle cx="85" cy="12" r="2" fill="#6366f1" />
        </svg>
      ),
    },
    {
      id: 'genc_yesilay' as MainNavCategory,
      title: 'Genç Yeşilay',
      tooltipTitle: 'Genç Yeşilay Kulüp & Toplulukları (134 Üniversite · 2.450 Lise)',
      count: GENC_YESILAY_TOTALS.total.toLocaleString('tr-TR'),
      subCount: `${GENC_YESILAY_TOTALS.uni} Üni · ${GENC_YESILAY_TOTALS.lise.toLocaleString('tr-TR')} Lise`,
      icon: GraduationCap,
      iconBg: 'bg-lime-50 text-lime-700',
      sparkline: (
        <svg viewBox="0 0 100 30" className="w-10 sm:w-12 h-5 overflow-visible">
          <defs>
            <linearGradient id="gencYesilayGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#65a30d" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#65a30d" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 26 C 20 24, 38 16, 62 12 C 80 9, 90 6, 100 4 L 100 30 L 0 30 Z"
            fill="url(#gencYesilayGrad)"
          />
          <path
            d="M 0 26 C 20 24, 38 16, 62 12 C 80 9, 90 6, 100 4"
            fill="none"
            stroke="#65a30d"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="62" cy="12" r="2.5" fill="#65a30d" />
          <circle cx="100" cy="4" r="3" fill="#65a30d" />
        </svg>
      ),
    },
    {
      id: 'kamp' as MainNavCategory,
      title: 'Kamp',
      tooltipTitle: 'Yeşilay Uluslararası Kamp Merkezleri (Düzce & Osmaniye)',
      count: SUMMARY_STATS.kamp.count,
      icon: Tent,
      iconBg: 'bg-teal-50 text-teal-600',
      sparkline: (
        <svg viewBox="0 0 100 30" className="w-10 sm:w-12 h-5 overflow-visible">
          <defs>
            <linearGradient id="kampGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0d9488" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#0d9488" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 26 Q 30 14, 55 22 T 100 10 L 100 30 L 0 30 Z"
            fill="url(#kampGrad)"
          />
          <path
            d="M 0 26 Q 30 14, 55 22 T 100 10"
            fill="none"
            stroke="#0d9488"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="55" cy="22" r="2.5" fill="#0d9488" />
          <circle cx="100" cy="10" r="3" fill="#0d9488" />
        </svg>
      ),
    },
    {
      id: 'tasinmaz' as MainNavCategory,
      title: 'Taşınmaz',
      tooltipTitle: 'Yeşilay Taşınmaz Portföyü (243 Taşınmaz)',
      count: SUMMARY_STATS.tasinmaz.count,
      icon: Building2,
      iconBg: 'bg-blue-50 text-blue-600',
      sparkline: (
        <svg viewBox="0 0 100 30" className="w-10 sm:w-12 h-5 overflow-visible">
          <defs>
            <linearGradient id="tasinmazGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 28 C 30 25, 60 18, 100 8 L 100 30 L 0 30 Z"
            fill="url(#tasinmazGrad)"
          />
          <path
            d="M 0 28 C 30 25, 60 18, 100 8"
            fill="none"
            stroke="#2563eb"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      id: 'bagis' as MainNavCategory,
      title: 'Bağış',
      tooltipTitle: 'Bağış ve Sponsorluk İstatistikleri',
      count: formatMillionsTL(bagisTotals.toplamBagisM),
      subCount: `${Math.round(bagisTotals.toplamBagisci / 1000)}B Bağışçı`,
      icon: HandCoins,
      iconBg: 'bg-amber-50 text-amber-600',
      sparkline: (
        <svg viewBox="0 0 100 30" className="w-10 sm:w-12 h-5 overflow-visible">
          <defs>
            <linearGradient id="bagisGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d97706" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#d97706" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 26 C 18 22, 34 8, 52 14 C 72 19, 86 11, 100 5 L 100 30 L 0 30 Z"
            fill="url(#bagisGrad)"
          />
          <path
            d="M 0 26 C 18 22, 34 8, 52 14 C 72 19, 86 11, 100 5"
            fill="none"
            stroke="#d97706"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="34" cy="12" r="2.5" fill="#d97706" />
          <circle cx="100" cy="5" r="3" fill="#d97706" />
        </svg>
      ),
    },
    {
      id: 'uyef' as MainNavCategory,
      title: UYEF_SHORT_NAME,
      tooltipTitle: `${UYEF_SHORT_NAME} · ${UYEF_FULL_NAME}`,
      count: UYEF_COUNTRIES.length,
      subCount: '70 Ülke',
      icon: Globe,
      iconBg: 'bg-cyan-50 text-cyan-700',
      sparkline: (
        <svg viewBox="0 0 100 30" className="w-10 sm:w-12 h-5 overflow-visible">
          <defs>
            <linearGradient id="uyefGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0891b2" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#0891b2" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 26 C 22 23, 44 16, 68 11 C 84 8, 92 6, 100 4 L 100 30 L 0 30 Z"
            fill="url(#uyefGrad)"
          />
          <path
            d="M 0 26 C 22 23, 44 16, 68 11 C 84 8, 92 6, 100 4"
            fill="none"
            stroke="#0891b2"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="68" cy="11" r="2.5" fill="#0891b2" />
          <circle cx="100" cy="4" r="3" fill="#0891b2" />
        </svg>
      ),
    },
  ];

  return (
    <div data-native-randomized="true" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-5 2xl:grid-cols-10 gap-2 sm:gap-2.5 mt-2">
      {cards.map((card) => {
        const isSelected = activeCategory === card.id;
        const isSubeCard = card.id === 'sube';
        const Icon = card.icon;

        return (
          <div
            key={card.id}
            onClick={() => onSelectCategory(card.id)}
            title={card.tooltipTitle || card.title}
            className={`card card-yesilay group bg-white rounded-2xl p-2 sm:p-2.5 2xl:p-3 cursor-pointer transition-all duration-200 border relative flex flex-col justify-between overflow-hidden ${
              isSelected && isSubeCard
                ? 'border-[#80305C] ring-2 ring-[#C481A2]/35 bg-[#FBEAF2]/40 shadow-md'
                : isSelected
                ? 'border-emerald-600 ring-2 ring-emerald-500/20 bg-emerald-50/10 shadow-md'
                : 'border-slate-100 hover:border-slate-300 shadow-xs hover:shadow-sm'
            }`}
          >
            {/* Hover full-name tooltip for abbreviated labels */}
            {card.tooltipTitle && (
              <div className="hidden md:block pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 z-40 px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[10px] font-bold whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                {card.tooltipTitle}
                <div className="w-2 h-2 bg-slate-900 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
              </div>
            )}

            {/* Top row: Icon & Status Indicator */}
            <div className="flex items-center justify-between">
              {card.id === 'uyef' ? (
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border border-emerald-200 p-0.5 flex items-center justify-center shadow-2xs shrink-0">
                  <img
                    src={UYEF_LOGO_URL}
                    alt={UYEF_SHORT_NAME}
                    className="w-full h-full object-contain"
                  />
                </div>
              ) : (
                <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 ${card.iconBg}`}>
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
              )}

              {isSelected && isDetailExpanded ? (
                <span
                  className={`badge px-1.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider text-white flex items-center gap-0.5 shadow-xs shrink-0 ${
                    isSubeCard ? 'bg-[#80305C]' : 'bg-emerald-600'
                  }`}
                >
                  Açık <ChevronUp className="w-2.5 h-2.5" />
                </span>
              ) : isSelected ? (
                <span
                  className={`badge px-1.5 py-0.5 rounded-full text-[9px] font-bold flex items-center gap-0.5 shrink-0 ${
                    isSubeCard ? 'text-[#80305C] bg-[#FADAE9]' : 'text-emerald-700 bg-emerald-100/80'
                  }`}
                >
                  Seçili <ChevronDown className="w-2.5 h-2.5" />
                </span>
              ) : null}
            </div>

            {/* Middle: Title, Count & Sparkline */}
            <div className="mt-2 min-w-0">
              <p className="text-[10.5px] sm:text-[11px] font-bold text-slate-500 truncate" title={card.tooltipTitle || card.title}>
                {card.title}
              </p>
              <div className="mt-1 flex items-baseline justify-between gap-1 overflow-hidden">
                <span
                  className={`font-black text-slate-900 tracking-tight leading-none tabular-nums whitespace-nowrap shrink-0 ${
                    card.id === 'bagis'
                      ? 'text-sm sm:text-base xl:text-sm 2xl:text-base'
                      : card.id === 'genc_yesilay'
                      ? 'text-base sm:text-lg 2xl:text-xl'
                      : 'text-lg sm:text-xl 2xl:text-2xl'
                  }`}
                >
                  {card.count}
                </span>
                <div className="shrink-0 opacity-80 group-hover:opacity-100 transition-opacity">
                  {card.sparkline}
                </div>
              </div>
              {card.subCount && (
                <p className="text-[9px] font-bold text-emerald-700 mt-1 truncate whitespace-nowrap">
                  {card.subCount}
                </p>
              )}
            </div>

            {/* Bottom: Detay & Modal links */}
            <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between gap-1">
              <span className={`text-[10px] font-bold flex items-center gap-0.5 transition-colors whitespace-nowrap truncate ${
                isSelected && isDetailExpanded ? 'text-emerald-700' : 'text-slate-500 group-hover:text-emerald-700'
              }`}>
                <span>{isSelected && isDetailExpanded ? 'Kapat' : 'Detay'}</span>
                {isSelected && isDetailExpanded ? (
                  <ChevronUp className="w-3 h-3 shrink-0" />
                ) : (
                  <ChevronDown className="w-3 h-3 shrink-0 group-hover:translate-y-0.5 transition-transform" />
                )}
              </span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectCategory(card.id);
                  onOpenDetailModal?.(card.id);
                }}
                className="text-[9px] font-extrabold text-slate-400 hover:text-emerald-700 flex items-center gap-0.5 px-1 py-0.5 rounded hover:bg-slate-100 transition-colors shrink-0"
                title="Pencerede Tam Ekran İncele"
              >
                <span>Modal</span>
                <ArrowRight className="w-2.5 h-2.5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
