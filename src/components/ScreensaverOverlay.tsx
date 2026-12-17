import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROJECT_LOGO_URL } from './LoginScreen';

interface ScreensaverOverlayProps {
  isOpen: boolean;
  onDismiss: () => void;
}

export const ScreensaverOverlay: React.FC<ScreensaverOverlayProps> = ({ isOpen, onDismiss }) => {
  const [now, setNow] = useState<Date>(() => new Date());
  const openedAtRef = useRef<number>(0);
  const startPointerRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    openedAtRef.current = Date.now();
    startPointerRef.current = null;
    setNow(new Date());

    const clockInterval = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    const canWake = () => Date.now() - openedAtRef.current > 450;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!canWake()) return;
      e.preventDefault();
      onDismiss();
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!canWake()) return;
      if (!startPointerRef.current) {
        startPointerRef.current = { x: e.clientX, y: e.clientY };
        return;
      }
      const dx = e.clientX - startPointerRef.current.x;
      const dy = e.clientY - startPointerRef.current.y;
      if (Math.hypot(dx, dy) > 22) {
        onDismiss();
      }
    };

    const handleWheel = () => {
      if (canWake()) onDismiss();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: true });

    return () => {
      window.clearInterval(clockInterval);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('wheel', handleWheel);
    };
  }, [isOpen, onDismiss]);

  if (!isOpen) return null;

  const formattedTime = now.toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const formattedDate = now.toLocaleDateString('tr-TR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const handleSurfaceWake = () => {
    if (Date.now() - openedAtRef.current > 350) {
      onDismiss();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Yeşilay Teknoloji A.Ş Bilgi Yönetim Sistemi Ekran Koruyucu"
      data-no-randomize="true"
      onClick={handleSurfaceWake}
      onTouchStart={handleSurfaceWake}
      className="no-print fixed inset-0 z-[120] flex flex-col justify-between bg-[#031915] text-white select-none overflow-hidden screensaver-fade-in cursor-pointer"
    >
      {/* Subtle Architectural Background Layers */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Soft Atmospheric Radial Glows */}
        <div className="absolute -top-[20%] -left-[10%] w-[58vw] h-[58vw] max-w-[760px] max-h-[760px] rounded-full bg-emerald-700/18 blur-[120px] screensaver-orb-slow" />
        <div className="absolute -bottom-[24%] -right-[12%] w-[54vw] h-[54vw] max-w-[700px] max-h-[700px] rounded-full bg-teal-600/14 blur-[130px] screensaver-orb-reverse" />

        {/* Subtle Architectural Grid */}
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />

        {/* Delicate Concentric Radar Arcs */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.09]"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="720" cy="450" r="240" stroke="#34d399" strokeWidth="1" strokeDasharray="4 8" />
          <circle cx="720" cy="450" r="380" stroke="#6ee7b7" strokeWidth="0.75" />
          <circle cx="720" cy="450" r="540" stroke="#34d399" strokeWidth="0.6" strokeDasharray="2 10" />
          <line x1="0" y1="450" x2="1440" y2="450" stroke="#6ee7b7" strokeWidth="0.4" strokeOpacity="0.45" />
          <line x1="720" y1="0" x2="720" y2="900" stroke="#6ee7b7" strokeWidth="0.4" strokeOpacity="0.45" />
        </svg>
      </div>

      {/* Top Subtle Corporate Header Row */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-12 pt-8 sm:pt-10 flex items-center justify-between text-xs sm:text-sm text-emerald-100/65 font-medium tracking-wide">
        <span>Türkiye Yeşilay Cemiyeti</span>
        <span className="tabular-nums">{now.getFullYear()}</span>
      </div>

      {/* Central Focal Anchor with Gentle Ambient Drift */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-6">
        <div className="screensaver-drift flex flex-col items-center text-center max-w-3xl">
          {/* Emblem (Transparent, no background box) */}
          <div className="mb-7 sm:mb-9">
            <img
              src={PROJECT_LOGO_URL}
              alt="Yeşilay Teknoloji A.Ş Bilgi Yönetim Sistemi"
              draggable={false}
              className="w-32 h-28 sm:w-40 sm:h-32 object-contain select-none drop-shadow-[0_0_28px_rgba(52,211,153,0.28)]"
            />
          </div>

          {/* Primary Corporate Title */}
          <h1
            className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.14]"
            style={{ textWrap: 'balance' }}
          >
            Yeşilay Teknoloji A.Ş
          </h1>
          <p className="mt-3 sm:mt-4 text-lg sm:text-2xl lg:text-[26px] font-semibold tracking-[0.04em] text-emerald-300/95">
            Bilgi Yönetim Sistemi
          </p>

          {/* Hairline Separator */}
          <div className="w-20 h-px bg-emerald-400/35 my-7 sm:my-9" />

          {/* Date & Crisp Tabular Digital Clock (HH:MM) */}
          <div className="flex flex-col items-center">
            <div className="text-sm sm:text-base font-medium tracking-[0.06em] text-emerald-200/80 capitalize tabular-nums mb-2.5">
              {formattedDate}
            </div>
            <div className="font-mono tabular-nums text-5xl sm:text-6xl font-semibold tracking-wider text-white/95 leading-none">
              {formattedTime}
            </div>
          </div>

          {/* Passwordless Direct Return Action */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDismiss();
            }}
            className="mt-9 sm:mt-11 inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-300/30 text-sm font-semibold text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 cursor-pointer whitespace-nowrap"
          >
            <span>Sisteme Dön</span>
            <ArrowRight className="w-4 h-4 text-emerald-300" />
          </button>
        </div>
      </div>

      {/* Bottom Quiet Guidance Footer */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-12 pb-8 sm:pb-10 flex items-center justify-center text-center text-xs text-emerald-100/55">
        <span>Devam etmek için ekrana tıklayın, dokunun veya herhangi bir tuşa basın</span>
      </div>
    </div>
  );
};
