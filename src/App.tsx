/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { TurkeyMap } from './components/TurkeyMap';
import { StatCards } from './components/StatCards';
import { CategoryDetailPanel } from './components/CategoryDetailPanel';
import { GenelMerkezNav } from './components/GenelMerkez/GenelMerkezNav';
import { PersonelDashboard } from './components/GenelMerkez/PersonelDashboard';
import { CompanyDashboard } from './components/GenelMerkez/CompanyDashboard';
import { OrganizasyonSemasi } from './components/GenelMerkez/subviews/OrganizasyonSemasi';
import { EgitimGelisim } from './components/GenelMerkez/subviews/EgitimGelisim';
import { KurumsalOrtakliklar } from './components/GenelMerkez/subviews/KurumsalOrtakliklar';
import { HibeFonProjeleri } from './components/GenelMerkez/subviews/HibeFonProjeleri';
import { YesilayMarket } from './components/GenelMerkez/subviews/YesilayMarket';
import { SporDetay } from './components/GenelMerkez/subviews/SporDetay';
import { TeknolojiDetay } from './components/GenelMerkez/subviews/TeknolojiDetay';
import { YslyClubCafe1920 } from './components/GenelMerkez/subviews/YslyClubCafe1920';
import { YesilayAkademiView } from './components/GenelMerkez/subviews/YesilayAkademiView';
import { GonulluSubeView } from './components/GenelMerkez/subviews/GonulluSubeView';
import { IdariTeknikView } from './components/GenelMerkez/subviews/IdariTeknikView';
import { BagisSponsorlukView } from './components/GenelMerkez/subviews/BagisSponsorlukView';
import { ProvinceDetailModal } from './components/ProvinceDetailModal';
import { GencYesilayProvinceView } from './components/GencYesilayProvinceView';
import { KampMerkezleriModal } from './components/KampMerkezleriModal';
import { RaporlarDashboard } from './components/Raporlar/RaporlarDashboard';
import { LoginScreen } from './components/LoginScreen';
import { ScreensaverOverlay } from './components/ScreensaverOverlay';
import { MainNavCategory, GenelMerkezSection, ProvinceData } from './types';
import { TURKEY_PROVINCES } from './data/mockData';
import { GENC_YESILAY_TOTALS } from './data/gencYesilayData';
import { formatMillionsTL, getBagisNationalTotals } from './data/bagisSponsorlukData';
import { UYEF_COUNTRIES, UYEF_FULL_NAME, UYEF_LOGO_URL, UYEF_SHORT_NAME } from './data/uyefCountriesData';
import { Tent, Camera, GraduationCap, ArrowRight, HandCoins } from 'lucide-react';
import { RandomizerProvider, GlobalNumericRandomizerBoundary } from './context/RandomizerContext';
import { randomizeAllDataModules } from './utils/randomizeAllModules';

export default function App() {
  // Authentication State (direct password-free login, persists in session)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('yesilay_bis_auth') === 'true';
  });

  const handleLogin = () => {
    setIsAuthenticated(true);
    sessionStorage.setItem('yesilay_bis_auth', 'true');
  };

  const handleLogout = () => {
    setIsScreensaverActive(false);
    setIsAuthenticated(false);
    sessionStorage.removeItem('yesilay_bis_auth');
  };

  // Passwordless Idle Screensaver State (default 60 seconds, 0 = disabled)
  const [isScreensaverActive, setIsScreensaverActive] = useState(false);
  const [idleTimeoutSec, setIdleTimeoutSec] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('yesilay_bis_screensaver_sec');
      if (saved !== null) {
        const parsed = Number(saved);
        if ([0, 30, 60, 120, 300].includes(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return 60;
  });

  const handleChangeIdleTimeoutSec = (sec: number) => {
    setIdleTimeoutSec(sec);
    try {
      localStorage.setItem('yesilay_bis_screensaver_sec', String(sec));
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    if (idleTimeoutSec <= 0 || isScreensaverActive) return;

    let timerId: number | null = null;
    const scheduleScreensaver = () => {
      if (timerId !== null) {
        window.clearTimeout(timerId);
      }
      timerId = window.setTimeout(() => {
        setIsScreensaverActive(true);
      }, idleTimeoutSec * 1000);
    };

    const activityEvents: (keyof WindowEventMap)[] = [
      'mousemove',
      'mousedown',
      'keydown',
      'touchstart',
      'wheel',
      'scroll',
      'pointerdown',
    ];

    scheduleScreensaver();
    activityEvents.forEach((evt) =>
      window.addEventListener(evt, scheduleScreensaver, { passive: true })
    );

    return () => {
      if (timerId !== null) {
        window.clearTimeout(timerId);
      }
      activityEvents.forEach((evt) =>
        window.removeEventListener(evt, scheduleScreensaver)
      );
    };
  }, [idleTimeoutSec, isScreensaverActive]);

  // Navigation State
  const [activeCategory, setActiveCategory] = useState<MainNavCategory>('tumu');

  // Genel Merkez Submenu State
  const [genelMerkezSection, setGenelMerkezSection] =
    useState<GenelMerkezSection>('insan_kiymetleri');
  const [genelMerkezSubitem, setGenelMerkezSubitem] =
    useState<string>('egitim_gelisim');

  // Province interaction state
  const [selectedProvince, setSelectedProvince] = useState<ProvinceData | null>(
    TURKEY_PROVINCES.find((p) => p.id === 'istanbul') || null
  );
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isGencYesilayProvinceOpen, setIsGencYesilayProvinceOpen] = useState(false);
  const [isKampModalOpen, setIsKampModalOpen] = useState(false);
  const [selectedCampId, setSelectedCampId] = useState<string>('duzce_yaylagol');

  // Randomized Data State & Toast Notification
  const [provinces, setProvinces] = useState<ProvinceData[]>(TURKEY_PROVINCES);
  const [randomSeed, setRandomSeed] = useState<number>(0);
  const [randomVersion, setRandomVersion] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const handleRandomizeData = () => {
    const nextSeed = Math.floor(Date.now() % 1000000000) + Math.floor(Math.random() * 99999) + 1;
    const randomizedProvinces = randomizeAllDataModules(nextSeed);

    setProvinces(randomizedProvinces);
    setSelectedProvince((prev) =>
      prev ? randomizedProvinces.find((p) => p.id === prev.id) || prev : prev
    );
    setRandomSeed(nextSeed);
    setRandomVersion((v) => v + 1);

    setToastMessage('🎲 Projedeki tüm sayısal veriler rastgele değerlerle güncellendi!');
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Global search state
  const [searchTerm, setSearchTerm] = useState('');

  // Mobile navigation drawer state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Category statistics detail section expansion state
  const [isCategoryDetailExpanded, setIsCategoryDetailExpanded] = useState(false);
  const categoryDetailRef = useRef<HTMLDivElement>(null);
  const mapSectionRef = useRef<HTMLDivElement>(null);
  const [selectedUyefCountryId, setSelectedUyefCountryId] = useState<string | null>(null);
  const [selectedProvinceMapFocusId, setSelectedProvinceMapFocusId] = useState<string | null>(null);

  const handleCardSelectCategory = (cat: MainNavCategory) => {
    if (cat === activeCategory) {
      setIsCategoryDetailExpanded((prev) => !prev);
    } else {
      setActiveCategory(cat);
      setIsCategoryDetailExpanded(true);
    }
  };

  useEffect(() => {
    if (isCategoryDetailExpanded && categoryDetailRef.current) {
      setTimeout(() => {
        categoryDetailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 50);
    }
  }, [isCategoryDetailExpanded, activeCategory]);

  const handleSelectProvince = (prov: ProvinceData) => {
    setSelectedProvince(prov);
    if (activeCategory === 'genc_yesilay') {
      setIsDetailModalOpen(false);
      setIsGencYesilayProvinceOpen(true);
    } else {
      setIsGencYesilayProvinceOpen(false);
      setIsDetailModalOpen(true);
    }
  };

  const handleSelectUyefCountry = (countryId: string) => {
    setActiveCategory('uyef');
    setSelectedUyefCountryId(countryId);
    setTimeout(() => {
      mapSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const handleSelectProvinceFromSearch = (prov: ProvinceData) => {
    setIsDetailModalOpen(false);
    setIsGencYesilayProvinceOpen(false);
    if (activeCategory === 'uyef' || activeCategory === 'genel_merkez' || activeCategory === 'raporlar') {
      setActiveCategory('tumu');
    }
    setSelectedUyefCountryId(null);
    setSelectedProvince(prov);
    setSelectedProvinceMapFocusId(prov.id);
    setTimeout(() => {
      mapSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const handleOpenDetailModalForCategory = (cat: MainNavCategory) => {
    if (cat === 'uyef') {
      setActiveCategory('uyef');
      setIsCategoryDetailExpanded(true);
      return;
    }
    if (cat === 'kamp') {
      setIsKampModalOpen(true);
      return;
    }
    const targetProvince = selectedProvince || provinces.find((p) => p.id === 'istanbul') || provinces[0];
    if (!selectedProvince) {
      setSelectedProvince(targetProvince);
    }
    if (cat === 'genc_yesilay') {
      setIsDetailModalOpen(false);
      setIsGencYesilayProvinceOpen(true);
      return;
    }
    setIsGencYesilayProvinceOpen(false);
    setIsDetailModalOpen(true);
  };

  const handleSelectGenelMerkezSubitem = (
    section: GenelMerkezSection,
    subitemId: string
  ) => {
    setGenelMerkezSection(section);
    setGenelMerkezSubitem(subitemId);
  };

  // Render the selected Genel Merkez subcategory view
  const renderGenelMerkezContent = () => {
    // 1. İnsan Kıymetleri
    if (genelMerkezSection === 'insan_kiymetleri') {
      if (genelMerkezSubitem === 'personel_listesi') {
        return <PersonelDashboard />;
      }
      if (genelMerkezSubitem === 'organizasyon_yapisi') {
        return <OrganizasyonSemasi />;
      }
      if (genelMerkezSubitem === 'egitim_gelisim') {
        return <EgitimGelisim />;
      }
    }

    // 2. Paydaş İlişkiler ve Proje Yönetimi
    if (genelMerkezSection === 'paydas_iliskiler') {
      if (genelMerkezSubitem === 'protokol_listesi') {
        return (
          <CompanyDashboard
            section="paydas_iliskiler"
            subitemId="protokol_listesi"
          />
        );
      }
      if (genelMerkezSubitem === 'kurumsal_ortakliklar') {
        return <KurumsalOrtakliklar />;
      }
      if (genelMerkezSubitem === 'fon_projeleri') {
        return <HibeFonProjeleri />;
      }
    }

    // 3. Yeşilay Akademi
    if (genelMerkezSection === 'yesilay_akademi') {
      return (
        <YesilayAkademiView
          subitemId={genelMerkezSubitem}
          onSelectSubitem={(id) => setGenelMerkezSubitem(id)}
        />
      );
    }

    // 4. Gönüllü Yönetimi ve Şube Operasyonları
    if (genelMerkezSection === 'gonullu_sube') {
      return <GonulluSubeView subitemId={genelMerkezSubitem} />;
    }

    // 5. İdari ve Teknik İşler Direktörlüğü
    if (genelMerkezSection === 'idari_teknik') {
      return (
        <IdariTeknikView
          subitemId={genelMerkezSubitem}
          onSelectSubitem={(id) => setGenelMerkezSubitem(id)}
        />
      );
    }

    // 6. Bağış ve Sponsorluk
    if (genelMerkezSection === 'bagis_sponsorluk') {
      return (
        <BagisSponsorlukView
          subitemId={genelMerkezSubitem}
          onSelectSubitem={(id) => setGenelMerkezSubitem(id)}
          onNavigateToMap={() => {
            setActiveCategory('bagis');
            setIsCategoryDetailExpanded(true);
          }}
        />
      );
    }

    // 7. Yeşilay Danışmanlık Ve Pazarlama A.Ş.
    if (genelMerkezSection === 'danismanlik_pazarlama') {
      if (genelMerkezSubitem === 'sirket_ozeti_dp') {
        return (
          <CompanyDashboard
            section="danismanlik_pazarlama"
            subitemId="sirket_ozeti_dp"
          />
        );
      }
      if (genelMerkezSubitem === 'magazalar_ve_market') {
        return <YesilayMarket subitem="magazalar_ve_market" />;
      }
      if (genelMerkezSubitem === 'ysly_club') {
        return <YslyClubCafe1920 view="ysly_club" />;
      }
      if (genelMerkezSubitem === 'cafe_1920') {
        return <YslyClubCafe1920 view="cafe_1920" />;
      }
      if (genelMerkezSubitem === 'kadro_dp') {
        return <YesilayMarket subitem="kadro_dp" />;
      }
    }

    // 4. Yeşilay Spor A.Ş.
    if (genelMerkezSection === 'spor_as') {
      if (
        genelMerkezSubitem === 'spor_ozet' ||
        genelMerkezSubitem === 'sporcu_kadrosu' ||
        genelMerkezSubitem === 'etkinlik_takvimi'
      ) {
        return <SporDetay subitem={genelMerkezSubitem} />;
      }
    }

    // 5. Yeşilay Teknoloji A.Ş.
    if (genelMerkezSection === 'teknoloji_as') {
      if (
        genelMerkezSubitem === 'teknoloji_ozet' ||
        genelMerkezSubitem === 'arge_altyapi' ||
        genelMerkezSubitem === 'muhendislik_kadro'
      ) {
        return <TeknolojiDetay subitem={genelMerkezSubitem} />;
      }
    }

    // Default fallback
    return (
      <CompanyDashboard
        section={genelMerkezSection}
        subitemId={genelMerkezSubitem}
      />
    );
  };

  if (!isAuthenticated) {
    return (
      <>
        <LoginScreen onLogin={handleLogin} />
        <ScreensaverOverlay
          isOpen={isScreensaverActive}
          onDismiss={() => setIsScreensaverActive(false)}
        />
      </>
    );
  }

  return (
    <RandomizerProvider value={{ randomSeed, randomVersion, triggerRandomize: handleRandomizeData }}>
    <div className="print-reset-overflow flex h-[100dvh] w-full overflow-hidden bg-[#f4f7f5] text-slate-800">
      {/* 1. Vertical navigation sidebar (desktop) + bottom bar & drawer (mobile) */}
      <Sidebar
        activeCategory={activeCategory}
        isMobileMenuOpen={isMobileMenuOpen}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        onCloseMobileMenu={() => setIsMobileMenuOpen(false)}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          setIsDetailModalOpen(false);
          setIsGencYesilayProvinceOpen(false);
          if (cat !== 'genel_merkez' && cat !== 'raporlar') {
            setIsCategoryDetailExpanded(true);
          }
        }}
      />

      {/* Main Column */}
      <div className="print-reset-overflow flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Top Header */}
        <Header
          onSearch={(term) => setSearchTerm(term)}
          searchTerm={searchTerm}
          onLogout={handleLogout}
          onRandomize={handleRandomizeData}
          provinces={provinces}
          activeCategory={activeCategory}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          idleTimeoutSec={idleTimeoutSec}
          onChangeIdleTimeoutSec={handleChangeIdleTimeoutSec}
          onTriggerScreensaver={() => setIsScreensaverActive(true)}
          onSelectProvinceFromSearch={handleSelectProvinceFromSearch}
          onSelectCountryFromSearch={(country) => {
            setIsDetailModalOpen(false);
            setIsGencYesilayProvinceOpen(false);
            setSelectedProvinceMapFocusId(null);
            handleSelectUyefCountry(country.id);
          }}
        />

        {/* Dynamic Body Content wrapped with Global Numeric Randomizer */}
        <GlobalNumericRandomizerBoundary className="print-reset-overflow flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden">
        {isGencYesilayProvinceOpen && selectedProvince ? (
          <GencYesilayProvinceView
            province={selectedProvince}
            onClose={() => setIsGencYesilayProvinceOpen(false)}
            onSwitchToProvinceOverview={() => {
              setIsGencYesilayProvinceOpen(false);
              setIsDetailModalOpen(true);
            }}
          />
        ) : isDetailModalOpen ? (
          <ProvinceDetailModal
            province={selectedProvince}
            onClose={() => setIsDetailModalOpen(false)}
            initialTab={
              activeCategory === 'yedam'
                ? 'yedam'
                : activeCategory === 'rehap'
                ? 'rehap'
                : activeCategory === 'genclik'
                ? 'genclik'
                : activeCategory === 'tasinmaz'
                ? 'tasinmaz'
                : activeCategory === 'bagis'
                ? 'bagis'
                : 'subeler'
            }
          />
        ) : activeCategory === 'genel_merkez' ? (
          /* PAGE 2: GENEL MERKEZ DASHBOARD */
          <div className="flex-1 flex flex-col lg:flex-row min-w-0 h-[calc(100dvh-3.5rem)] sm:h-[calc(100dvh-4.5rem)] pb-14 md:pb-0 overflow-hidden">
            {/* Secondary Genel Merkez Navigation Bar */}
            <GenelMerkezNav
              activeSection={genelMerkezSection}
              activeSubitem={genelMerkezSubitem}
              onSelectSubitem={handleSelectGenelMerkezSubitem}
            />

            {/* Dynamic Genel Merkez Subcategory View */}
            <div className="flex-1 flex flex-col min-w-0 min-h-0 overflow-y-auto">
              {renderGenelMerkezContent()}
            </div>
          </div>
        ) : activeCategory === 'raporlar' ? (
          /* PAGE 3: RAPORLAR & ANALİTİK MERKEZİ */
          <RaporlarDashboard
            provinces={provinces}
            onSelectProvince={handleSelectProvince}
            onSelectUyefCountry={handleSelectUyefCountry}
          />
        ) : (
          /* PAGE 1: HARİTA VE TÜRKİYE GENELİ BAKIŞ */
          <main className="flex-1 p-3 sm:p-5 pb-20 md:pb-5 overflow-y-auto flex flex-col justify-between">
            {/* Kamp Merkezleri Spotlight Banner when 'kamp' is active */}
            {activeCategory === 'kamp' && (
              <div className="mb-3 bg-gradient-to-r from-teal-900 via-emerald-900 to-teal-950 text-white px-4 py-3 rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-md shrink-0 border border-teal-700/40 animate-in fade-in">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-teal-400/20 text-teal-300 flex items-center justify-center shrink-0 border border-teal-300/30">
                    <Tent className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-extrabold tracking-tight">
                      Yeşilay Kamp Merkezleri: Düzce Yaylagöl Uluslararası Kamp Merkezi & Osmaniye Kamp Merkezi
                    </h4>
                    <p className="text-[11px] text-teal-200/80">
                      Türkiye genelinde gençlere 4 mevsim sağlıklı yaşam, doğa sporları ve liderlik imkanı sunan 2 resmi kampüsü harita üzerinde ve istatistik panelinde inceleyebilirsiniz.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => {
                      setSelectedCampId('duzce_yaylagol');
                      setIsKampModalOpen(true);
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-white text-xs font-black transition-colors shadow-sm flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>Düzce Yaylagöl (3 Drone Fotoğrafı)</span>
                  </button>
                  <button
                    onClick={() => {
                      setSelectedCampId('osmaniye_kamp');
                      setIsKampModalOpen(true);
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition-colors border border-white/20 whitespace-nowrap"
                  >
                    Osmaniye Kampı Detayı
                  </button>
                </div>
              </div>
            )}

            {/* Genç Yeşilay Spotlight Banner when 'genc_yesilay' is active */}
            {activeCategory === 'genc_yesilay' && (
              <div className="mb-3 bg-gradient-to-r from-emerald-900 via-lime-900 to-teal-950 text-white px-4 py-3 rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-md shrink-0 border border-lime-500/30 animate-in fade-in">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-lime-400/20 text-lime-300 flex items-center justify-center shrink-0 border border-lime-300/30">
                    <GraduationCap className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-extrabold tracking-tight">
                      Genç Yeşilay Öğrenci Toplulukları: {GENC_YESILAY_TOTALS.uni.toLocaleString('tr-TR')} Üniversite Kulübü & {GENC_YESILAY_TOTALS.lise.toLocaleString('tr-TR')} Lise Temsilciliği
                    </h4>
                    <p className="text-[11px] text-lime-100/85">
                      81 ilde {GENC_YESILAY_TOTALS.aktifGenc.toLocaleString('tr-TR')}+ aktif Genç Yeşilaylı ve {GENC_YESILAY_TOTALS.akranEgitmeni.toLocaleString('tr-TR')} akran eğitimi formatörünün üniversite ve lise dağılımını harita üzerinde inceleyebilirsiniz.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setActiveCategory('genel_merkez');
                    setGenelMerkezSection('gonullu_sube');
                    setGenelMerkezSubitem('genc_yesilay');
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-lime-500 hover:bg-lime-400 text-slate-950 text-xs font-black transition-colors shadow-sm flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <span>Genç Yeşilay Yönetim Paneli</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Bağış ve Sponsorluk Spotlight Banner when 'bagis' is active */}
            {activeCategory === 'bagis' && (() => {
              const bagisTotals = getBagisNationalTotals();
              return (
                <div className="mb-3 bg-gradient-to-r from-[#00473e] via-emerald-900 to-amber-950 text-white px-4 py-3 rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-md shrink-0 border border-amber-400/30 animate-in fade-in">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0 border border-amber-300/30">
                      <HandCoins className="w-5 h-5 stroke-[2.2]" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-extrabold tracking-tight tabular-nums">
                        Bağış ve Sponsorluk: {formatMillionsTL(bagisTotals.toplamBagisM)} Toplam Kaynak · {bagisTotals.toplamBagisci.toLocaleString('tr-TR')} Bağışçı
                      </h4>
                      <p className="text-[11px] text-amber-100/85">
                        81 il ve KKTC genelinde bireysel bağışlar, kurumsal destekler ve sponsorluk istatistiklerini harita üzerinde ve bağış grafiğinde inceleyebilirsiniz.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('genel_merkez');
                      setGenelMerkezSection('bagis_sponsorluk');
                      setGenelMerkezSubitem('bagis_grafigi');
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black transition-colors shadow-sm flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <span>Bağış ve Sponsorluk Paneli</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })()}

            {/* UYEF Spotlight Banner when 'uyef' is active */}
            {activeCategory === 'uyef' && (
              <div className="mb-3 bg-gradient-to-r from-[#013d32] via-teal-900 to-cyan-950 text-white px-4 py-3 rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-md shrink-0 border border-cyan-500/30 animate-in fade-in">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 border border-emerald-200 shadow-sm">
                    <img
                      src={UYEF_LOGO_URL}
                      alt={UYEF_SHORT_NAME}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-extrabold tracking-tight flex items-center gap-2 flex-wrap">
                      <span
                        title={UYEF_FULL_NAME}
                        className="relative group/uyefbanner inline-flex items-center px-2 py-0.5 rounded-lg bg-cyan-400/25 border border-cyan-300/40 text-cyan-100 cursor-help"
                      >
                        {UYEF_SHORT_NAME}
                        <span className="hidden md:block pointer-events-none opacity-0 group-hover/uyefbanner:opacity-100 transition-opacity absolute left-0 top-full mt-1.5 z-50 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-[11px] font-extrabold whitespace-nowrap shadow-xl border border-slate-700">
                          {UYEF_FULL_NAME}
                        </span>
                      </span>
                      <span>
                        Kuruluşunu Tamamlamış {UYEF_COUNTRIES.length} Ülke ve Özerk Bölge Yeşilay Temsilciliği
                      </span>
                    </h4>
                    <p className="text-[11px] text-cyan-100/85 mt-0.5">
                      Harita üzerindeki herhangi bir Yeşilay temsilciliği ikonuna tıklayarak ilgili ülkeye yakınlaşabilir ve temsilcilik detaylarını inceleyebilirsiniz.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsCategoryDetailExpanded(true);
                      setTimeout(() => {
                        document
                          .getElementById('uyef-ozet-rapor')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }, 80);
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-black transition-colors shadow-sm cursor-pointer whitespace-nowrap"
                  >
                    Özet Raporlama Paneli
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveCategory('tumu')}
                    className="px-3.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition-colors border border-white/25 cursor-pointer whitespace-nowrap"
                  >
                    Türkiye Haritasına Dön
                  </button>
                </div>
              </div>
            )}

            {/* Top Interactive Turkey / UYEF World Map */}
            <div ref={mapSectionRef} className="flex-1 min-h-[420px] sm:min-h-[460px] flex flex-col">
              <TurkeyMap
                activeCategory={activeCategory}
                selectedProvince={selectedProvince}
                onSelectProvince={handleSelectProvince}
                onSelectCategory={(cat) => {
                  setActiveCategory(cat);
                  if (cat === 'uyef') {
                    setIsCategoryDetailExpanded(true);
                  } else {
                    setSelectedUyefCountryId(null);
                  }
                }}
                externalFocusedUyefId={selectedUyefCountryId}
                onFocusedUyefChange={setSelectedUyefCountryId}
                externalFocusedProvinceId={selectedProvinceMapFocusId}
                onFocusedProvinceChange={setSelectedProvinceMapFocusId}
                searchTerm={searchTerm}
                onSearchChange={(term) => setSearchTerm(term)}
                provinces={provinces}
              />
            </div>

            {/* Bottom Statistic Cards Row */}
            <div className="mt-2 shrink-0">
              <StatCards
                activeCategory={activeCategory}
                onSelectCategory={handleCardSelectCategory}
                onOpenDetailModal={handleOpenDetailModalForCategory}
                isDetailExpanded={isCategoryDetailExpanded}
              />
            </div>

            {/* Expandable Category Detailed Statistics & Inspection Section */}
            {isCategoryDetailExpanded && (
              <div ref={categoryDetailRef} className="shrink-0 pb-6 pt-1">
                <CategoryDetailPanel
                  category={activeCategory}
                  onClose={() => setIsCategoryDetailExpanded(false)}
                  onSelectProvince={handleSelectProvince}
                  onSelectUyefCountry={handleSelectUyefCountry}
                  onOpenKampModal={(campId) => {
                    setSelectedCampId(campId || 'duzce_yaylagol');
                    setIsKampModalOpen(true);
                  }}
                />
              </div>
            )}
          </main>
        )}

      {/* Kamp Merkezleri Detailed Modal */}
      <KampMerkezleriModal
        isOpen={isKampModalOpen}
        onClose={() => setIsKampModalOpen(false)}
        initialCampId={selectedCampId}
        onSelectOnMap={(provinceId) => {
          const prov = provinces.find((p) => p.id === provinceId);
          if (prov) {
            setSelectedProvince(prov);
            setIsDetailModalOpen(true);
          }
        }}
      />
        </GlobalNumericRandomizerBoundary>
      </div>

      {/* Toast Notification for Randomize */}
      {toastMessage && (
        <div className="fixed bottom-18 md:bottom-6 left-3 right-3 sm:left-auto sm:right-6 z-50 bg-slate-900 text-white px-4 sm:px-5 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="w-8 h-8 rounded-xl bg-purple-600 flex items-center justify-center text-white font-black text-sm shadow-inner shrink-0">
            🎲
          </div>
          <span className="text-xs sm:text-sm font-bold tracking-tight">{toastMessage}</span>
        </div>
      )}
      {/* Passwordless Idle Screensaver Overlay */}
      <ScreensaverOverlay
        isOpen={isScreensaverActive}
        onDismiss={() => setIsScreensaverActive(false)}
      />
    </div>
    </RandomizerProvider>
  );
}
