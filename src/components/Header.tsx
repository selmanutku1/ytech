import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
  Bell,
  User,
  X,
  CheckCircle2,
  AlertCircle,
  FileText,
  Maximize,
  Minimize,
  ShieldCheck,
  MapPin,
  Globe,
  Menu,
  Monitor,
} from 'lucide-react';

import { YesilayDigitalLogo } from './LoginScreen';
import { SecurityModal } from './SecurityModal';
import { MainNavCategory, ProvinceData } from '../types';
import { TURKEY_PROVINCES } from '../data/mockData';
import { UYEF_LOGO_URL, UYEF_SHORT_NAME, UyefCountry } from '../data/uyefCountriesData';
import { searchCitiesAndCountries } from '../utils/mapSearch';

interface HeaderProps {
  onSearch?: (term: string) => void;
  searchTerm?: string;
  onLogout?: () => void;
  onRandomize?: () => void;
  provinces?: ProvinceData[];
  activeCategory?: MainNavCategory;
  onSelectProvinceFromSearch?: (prov: ProvinceData) => void;
  onSelectCountryFromSearch?: (country: UyefCountry) => void;
  onOpenMobileMenu?: () => void;
  idleTimeoutSec?: number;
  onChangeIdleTimeoutSec?: (sec: number) => void;
  onTriggerScreensaver?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onSearch,
  searchTerm = '',
  onLogout,
  onRandomize,
  provinces = TURKEY_PROVINCES,
  activeCategory = 'tumu',
  onSelectProvinceFromSearch,
  onSelectCountryFromSearch,
  onOpenMobileMenu,
  idleTimeoutSec = 60,
  onChangeIdleTimeoutSec,
  onTriggerScreensaver,
}) => {
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [isSearchDropdownOpen, setIsSearchDropdownOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showScreensaverMenu, setShowScreensaverMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showSecurityModal, setShowSecurityModal] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const screensaverMenuRef = useRef<HTMLDivElement>(null);

  const searchResults = useMemo(
    () => searchCitiesAndCountries(searchTerm, provinces),
    [searchTerm, provinces]
  );

  useEffect(() => {
    if (searchTerm.trim().length > 0) {
      setShowSearchInput(true);
    }
  }, [searchTerm]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setIsSearchDropdownOpen(false);
      }
      if (screensaverMenuRef.current && !screensaverMenuRef.current.contains(e.target as Node)) {
        setShowScreensaverMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.warn('Tam ekran isteği başarısız oldu:', err);
    }
  };

  const notifications = [
    {
      id: 1,
      title: '2026/07 Personel Verileri Güncellendi',
      desc: 'İnsan Kıymetleri Genel Müdürlüğü tarafından kadro verileri aktarıldı.',
      time: '12 dakika önce',
      type: 'info',
    },
    {
      id: 2,
      title: 'Yeni YEDAM Açılışı: Fatih/İstanbul',
      desc: '115. YEDAM merkezi protokol onayıyla faaliyete geçti.',
      time: '2 saat önce',
      type: 'success',
    },
    {
      id: 3,
      title: 'Yeşilay Teknoloji A.Ş. Proje Onayı',
      desc: 'YEDAM 360 AI Bağımlılık Erken Uyarı Motoru pilot test aşamasında.',
      time: 'Dün',
      type: 'alert',
    },
  ];

  const isUyefActive = activeCategory === 'uyef';
  const hasMatches = searchResults.cities.length > 0 || searchResults.countries.length > 0;

  return (
    <header className="navbar navbar-light no-print h-14 sm:h-18 bg-white border-b border-slate-100 px-3 sm:px-6 flex items-center justify-between gap-2 z-40 sticky top-0 shadow-xs shrink-0 flex-nowrap">
      {/* Left: Mobile Drawer Toggle + Yeşilay Logo & Title */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        {onOpenMobileMenu && (
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="md:hidden w-9 h-9 rounded-xl border border-slate-200 bg-slate-50 hover:bg-emerald-50 flex items-center justify-center text-[#0f3d32] shrink-0 cursor-pointer"
            aria-label="Menüyü Aç"
          >
            <Menu className="w-4.5 h-4.5" />
          </button>
        )}

        <YesilayDigitalLogo className="w-8 h-8 sm:w-10 sm:h-10 shrink-0 drop-shadow-xs" />

        <div className="min-w-0">
          <h1 className="text-base sm:text-xl font-black tracking-tight text-[#0f3d32] leading-none truncate">
            YEŞİLAY
          </h1>
          <p className="text-[8.5px] sm:text-[10px] font-extrabold tracking-[0.12em] sm:tracking-[0.2em] text-[#2d6a4f] uppercase mt-0.5 sm:mt-1 truncate">
            BİLGİ YÖNETİM SİSTEMİ
          </p>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
        {/* Quick search with live letter-by-letter City & UYEF Country suggestions */}
        <div ref={searchBoxRef} className="relative">
          {showSearchInput ? (
            <>
              {/* Mobile Search Trigger Icon (stays in header row) */}
              <button
                type="button"
                onClick={() => {
                  setShowSearchInput(false);
                  setIsSearchDropdownOpen(false);
                }}
                className="sm:hidden w-8 h-8 rounded-full border border-emerald-400 bg-emerald-50 flex items-center justify-center text-emerald-700 cursor-pointer"
                title="Aramayı Kapat"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Responsive Search Input: Floating full-width bar on mobile, inline pill on sm+ */}
              <div className="fixed inset-x-3 top-15 z-50 sm:static sm:inset-auto bg-white sm:bg-transparent p-1.5 sm:p-0 rounded-2xl sm:rounded-none shadow-xl sm:shadow-none border border-emerald-200 sm:border-none">
                <div className="relative flex items-center">
                  <input
                    type="text"
                    autoFocus
                    placeholder="Şehir (il/ilçe) veya UYEF ülkesi ara..."
                    value={searchTerm}
                    onFocus={() => setIsSearchDropdownOpen(true)}
                    onChange={(e) => {
                      onSearch?.(e.target.value);
                      setIsSearchDropdownOpen(true);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') {
                        setIsSearchDropdownOpen(false);
                      } else if (e.key === 'Enter' && searchTerm.trim()) {
                        if (isUyefActive && searchResults.countries.length > 0) {
                          onSelectCountryFromSearch?.(searchResults.countries[0].country);
                          setIsSearchDropdownOpen(false);
                        } else if (!isUyefActive && searchResults.cities.length > 0) {
                          onSelectProvinceFromSearch?.(searchResults.cities[0].province);
                          setIsSearchDropdownOpen(false);
                        } else if (searchResults.countries.length > 0) {
                          onSelectCountryFromSearch?.(searchResults.countries[0].country);
                          setIsSearchDropdownOpen(false);
                        } else if (searchResults.cities.length > 0) {
                          onSelectProvinceFromSearch?.(searchResults.cities[0].province);
                          setIsSearchDropdownOpen(false);
                        }
                      }
                    }}
                    className="form-control form-control-yesilay w-full sm:w-72 md:w-80 pl-9 pr-8 py-2 sm:py-1.5 text-xs bg-slate-50 border border-emerald-300 rounded-xl sm:rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 font-semibold"
                  />
                  <Search className="w-4 h-4 text-emerald-600 absolute left-3" />
                  <button
                    type="button"
                    onClick={() => {
                      setShowSearchInput(false);
                      setIsSearchDropdownOpen(false);
                      onSearch?.('');
                    }}
                    className="p-1 text-slate-400 hover:text-slate-600 absolute right-2 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Live Letter-by-Letter Autocomplete Popover */}
                {isSearchDropdownOpen && searchTerm.trim().length > 0 && (
                  <div className="card card-yesilay mt-2 sm:absolute sm:right-0 sm:w-96 w-full bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                    {!hasMatches ? (
                      <div className="p-4 text-center text-xs text-slate-500 font-medium">
                        &ldquo;{searchTerm}&rdquo; ile eşleşen şehir veya ülke bulunamadı.
                      </div>
                    ) : (
                      <div className="max-h-72 sm:max-h-96 overflow-y-auto divide-y divide-slate-100">
                        {(isUyefActive
                          ? (['countries', 'cities'] as const)
                          : (['cities', 'countries'] as const)
                        ).map((section) => {
                          if (section === 'cities' && searchResults.cities.length > 0) {
                            return (
                              <div key="cities" className="p-2">
                                <div className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-emerald-700 flex items-center justify-between">
                                  <span className="flex items-center gap-1">
                                    <MapPin className="w-3 h-3" />
                                    <span>Şehirler · Türkiye</span>
                                  </span>
                                  <span className="text-slate-400">{searchResults.cities.length} sonuç</span>
                                </div>
                                <div className="space-y-0.5 mt-1">
                                  {searchResults.cities.slice(0, 6).map(({ province, matchedDistrict, isPrefix }) => (
                                    <button
                                      key={province.id}
                                      type="button"
                                      onClick={() => {
                                        onSelectProvinceFromSearch?.(province);
                                        setIsSearchDropdownOpen(false);
                                      }}
                                      className="w-full px-2.5 py-2 rounded-xl hover:bg-emerald-50 flex items-center justify-between gap-2 text-left transition-colors cursor-pointer group"
                                    >
                                      <div className="flex items-center gap-2 min-w-0">
                                        <span
                                          data-no-randomize="true"
                                          className={`w-6 h-6 rounded-lg text-[10px] font-black flex items-center justify-center shrink-0 ${
                                            isPrefix
                                              ? 'bg-emerald-600 text-white'
                                              : 'bg-slate-100 text-slate-700'
                                          }`}
                                        >
                                          {province.plate || 'KT'}
                                        </span>
                                        <div className="min-w-0">
                                          <div className="text-xs font-extrabold text-slate-900 group-hover:text-emerald-800 truncate">
                                            {province.name}
                                            {matchedDistrict && (
                                              <span className="ml-1.5 text-[10.5px] font-semibold text-emerald-600">
                                                ({matchedDistrict})
                                              </span>
                                            )}
                                          </div>
                                          <div className="text-[10px] text-slate-500 truncate">
                                            {province.region} · {province.subeCount} Şube · {province.yedamCount} YEDAM
                                          </div>
                                        </div>
                                      </div>
                                      {isPrefix && (
                                        <span className="px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[9.5px] font-black shrink-0">
                                          Öne Çıkan
                                        </span>
                                      )}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            );
                          }

                          if (section === 'countries' && searchResults.countries.length > 0) {
                            return (
                              <div key="countries" className="p-2">
                                <div className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-cyan-700 flex items-center justify-between">
                                  <span className="flex items-center gap-1">
                                    <Globe className="w-3 h-3" />
                                    <span>Ülkeler · {UYEF_SHORT_NAME}</span>
                                  </span>
                                  <span className="text-slate-400">{searchResults.countries.length} sonuç</span>
                                </div>
                                <div className="space-y-0.5 mt-1">
                                  {searchResults.countries.slice(0, 6).map(({ country, isPrefix }) => (
                                    <button
                                      key={country.id}
                                      type="button"
                                      onClick={() => {
                                        onSelectCountryFromSearch?.(country);
                                        setIsSearchDropdownOpen(false);
                                      }}
                                      className="w-full px-2.5 py-2 rounded-xl hover:bg-cyan-50 flex items-center justify-between gap-2 text-left transition-colors cursor-pointer group"
                                    >
                                      <div className="flex items-center gap-2 min-w-0">
                                        <span className="w-6 h-6 rounded-full bg-white border border-emerald-200 p-0.5 flex items-center justify-center shrink-0">
                                          <img
                                            src={UYEF_LOGO_URL}
                                            alt={UYEF_SHORT_NAME}
                                            className="w-full h-full object-contain"
                                          />
                                        </span>
                                        <div className="min-w-0">
                                          <div className="text-xs font-extrabold text-slate-900 group-hover:text-cyan-800 truncate">
                                            {country.name}
                                          </div>
                                          <div className="text-[10px] text-slate-500 truncate">
                                            {country.capital} · {country.continent}
                                          </div>
                                        </div>
                                      </div>
                                      {isPrefix && (
                                        <span className="px-1.5 py-0.5 rounded-md bg-cyan-100 text-cyan-800 text-[9.5px] font-black shrink-0">
                                          Öne Çıkan
                                        </span>
                                      )}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            );
                          }

                          return null;
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                setShowSearchInput(true);
                setIsSearchDropdownOpen(true);
              }}
              title="Şehir ve Ülke Ara"
              className="w-8 h-8 sm:w-auto sm:px-3 sm:h-9 rounded-full border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/50 flex items-center justify-center sm:gap-1.5 text-slate-600 transition-colors text-xs font-semibold cursor-pointer"
            >
              <Search className="w-4 h-4 text-emerald-700" />
              <span className="hidden md:inline text-slate-500">Şehir / Ülke Ara</span>
            </button>
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            title="Bildirimler"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/50 flex items-center justify-center text-slate-600 transition-colors relative cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white"></span>
          </button>

          {showNotifications && (
            <div className="card card-yesilay fixed inset-x-3 top-15 sm:absolute sm:inset-auto sm:right-0 sm:mt-2 sm:w-80 bg-white rounded-xl shadow-xl border border-slate-100 py-3 z-50">
              <div className="px-4 pb-2 border-b border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">Bildirimler (3)</span>
                <span className="text-[10px] text-emerald-600 font-semibold cursor-pointer hover:underline">
                  Tümünü Okundu Say
                </span>
              </div>
              <div className="divide-y divide-slate-50 max-h-72 overflow-y-auto">
                {notifications.map((n) => (
                  <div key={n.id} className="p-3 hover:bg-slate-50 transition-colors flex gap-2.5">
                    {n.type === 'info' && <FileText className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />}
                    {n.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />}
                    {n.type === 'alert' && <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />}
                    <div>
                      <h4 className="text-xs font-semibold text-slate-800">{n.title}</h4>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{n.desc}</p>
                      <span className="text-[9px] text-slate-400 mt-1 block">{n.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Screensaver Control Button & Timeout Menu */}
        {onTriggerScreensaver && (
          <div ref={screensaverMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setShowScreensaverMenu((prev) => !prev)}
              title="Ekran Koruyucu"
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                showScreensaverMenu
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                  : 'border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/50 text-slate-600'
              }`}
            >
              <Monitor className="w-4 h-4" />
            </button>

            {showScreensaverMenu && (
              <div className="card card-yesilay absolute right-0 mt-2 w-60 bg-white rounded-xl shadow-xl border border-slate-100 p-3 z-50 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-xs font-bold text-slate-800">Ekran Koruyucu</span>
                  <span className="text-[11px] font-medium text-slate-400">Şifresiz</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setShowScreensaverMenu(false);
                    onTriggerScreensaver();
                  }}
                  className="btn btn-yesilay w-full py-2 px-3 rounded-lg bg-[#00473e] hover:bg-[#00362f] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Şimdi Başlat
                </button>

                {onChangeIdleTimeoutSec && (
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-semibold text-slate-500 block">
                      Otomatik Başlatma Süresi
                    </span>
                    <div className="grid grid-cols-5 gap-1 p-1 bg-slate-100 rounded-lg">
                      {[
                        { sec: 30, label: '30sn' },
                        { sec: 60, label: '1dk' },
                        { sec: 120, label: '2dk' },
                        { sec: 300, label: '5dk' },
                        { sec: 0, label: 'Kapalı' },
                      ].map((opt) => (
                        <button
                          key={opt.sec}
                          type="button"
                          onClick={() => onChangeIdleTimeoutSec(opt.sec)}
                          className={`py-1 rounded-md text-[10.5px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                            idleTimeoutSec === opt.sec
                              ? 'bg-white text-[#00473e] shadow-2xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Fullscreen Button (hidden on very narrow mobile, available sm+) */}
        <button
          onClick={toggleFullscreen}
          title={isFullscreen ? 'Tam Ekrandan Çık' : 'Tam Ekran Yap'}
          className="hidden sm:flex w-9 h-9 rounded-full border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/50 items-center justify-center text-slate-600 transition-colors cursor-pointer"
        >
          {isFullscreen ? (
            <Minimize className="w-4 h-4 text-emerald-700" />
          ) : (
            <Maximize className="w-4 h-4 text-slate-600" />
          )}
        </button>

        {/* Security Shield Button */}
        <button
          onClick={() => setShowSecurityModal(true)}
          title="Sistem Güvenlik & Uyum Durumu"
          className="w-8 h-8 sm:w-auto sm:px-3 sm:h-9 rounded-full border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100 flex items-center justify-center sm:gap-1.5 text-emerald-800 transition-colors text-xs font-bold cursor-pointer"
        >
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="hidden lg:inline">Güvenli (TLS 1.3)</span>
        </button>

        {/* Randomize Data Button */}
        <button
          onClick={onRandomize}
          title="Tüm Verileri Rastgeleleştir"
          className="w-8 h-8 sm:w-auto sm:px-3 sm:h-9 rounded-full border border-purple-200 bg-purple-50/70 hover:bg-purple-100 flex items-center justify-center sm:gap-1.5 text-purple-800 transition-colors text-xs font-bold cursor-pointer"
        >
          <span className="text-sm leading-none">🎲</span>
          <span className="hidden md:inline">Rastgele Veri</span>
        </button>

        <SecurityModal isOpen={showSecurityModal} onClose={() => setShowSecurityModal(false)} />

        {/* User Profile */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            title="Kullanıcı Profili"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/50 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
          >
            <User className="w-4 h-4" />
          </button>

          {showUserMenu && (
            <div className="card card-yesilay absolute right-0 mt-2 w-56 max-w-[calc(100vw-24px)] bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50">
              <div className="px-4 py-2 border-b border-slate-100">
                <p className="text-xs font-bold text-slate-800">Selman Utku Marmara</p>
                <p className="text-[11px] text-slate-500">Sistem Yöneticisi</p>
                <span className="badge inline-block mt-1 px-2 py-0.5 text-[9px] font-semibold bg-emerald-100 text-emerald-800 rounded-full">
                  Genel Merkez Yetkilisi
                </span>
              </div>
              <div className="py-1 text-xs text-slate-600">
                <a href="#profil" className="block px-4 py-1.5 hover:bg-slate-50">Kullanıcı Ayarları</a>
                <button
                  type="button"
                  onClick={() => {
                    setShowUserMenu(false);
                    onLogout?.();
                  }}
                  className="w-full text-left px-4 py-1.5 text-rose-600 hover:bg-rose-50 transition-colors font-semibold cursor-pointer"
                >
                  Çıkış Yap
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
