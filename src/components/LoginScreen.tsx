import React, { useState } from 'react';
import { 
  FileText, 
  Database, 
  Users, 
  PieChart, 
  ShieldCheck, 
  RefreshCw, 
  MonitorSmartphone, 
  KeyRound, 
  User, 
  Lock, 
  Eye, 
  EyeOff,
  ArrowRight,
  Check
} from 'lucide-react';

interface LoginScreenProps {
  onLogin: () => void;
}

export const PROJECT_LOGO_URL = '/assets/aistudio/bysy-Photoroom_420df196.png';

// Official Yeşilay Digital Circuit Crescent Project Logo
export const YesilayDigitalLogo: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <img
    src={PROJECT_LOGO_URL}
    alt="Yeşilay Teknoloji A.Ş Bilgi Yönetim Sistemi"
    draggable={false}
    className={`${className} object-contain select-none`}
  />
);

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('selman.utku@yesilay.org.tr');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    setIsSubmitting(true);
    // Instant, smooth password-free transition directly to dashboard
    setTimeout(() => {
      onLogin();
    }, 250);
  };

  return (
    <div className="min-h-screen w-full bg-[#f8faf9] text-slate-800 flex flex-col justify-between relative overflow-hidden select-none font-sans">
      {/* Background World Map Vector with Turkey Highlight & Radar Target */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 flex items-center justify-center opacity-90">
        {/* Subtle Wave lines in the background */}
        <svg 
          className="absolute -right-32 top-0 h-full w-[65%] text-emerald-900/[0.04] stroke-current" 
          viewBox="0 0 800 900" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M100 0 C 300 200, 100 500, 500 900" strokeWidth="1.5" />
          <path d="M200 0 C 400 250, 200 600, 600 900" strokeWidth="1.5" />
          <path d="M300 0 C 500 300, 300 700, 700 900" strokeWidth="1.5" />
          <path d="M400 0 C 600 350, 400 800, 800 900" strokeWidth="1.5" />
        </svg>

        {/* World Map Center Silhouette */}
        <div className="absolute left-[26%] top-[14%] w-[460px] h-[280px] hidden lg:block">
          <svg viewBox="0 0 600 350" className="w-full h-full text-slate-300/70 fill-current">
            {/* North America */}
            <path d="M50 80 Q70 60 110 70 T150 110 T130 160 T80 140 Z" opacity="0.35" />
            {/* South America */}
            <path d="M120 180 Q150 190 140 240 T110 300 T90 230 Z" opacity="0.3" />
            {/* Europe */}
            <path d="M240 70 Q280 60 310 90 T290 130 T250 110 Z" opacity="0.4" />
            {/* Africa */}
            <path d="M250 140 Q300 150 310 220 T270 290 T230 200 Z" opacity="0.3" />
            {/* Asia */}
            <path d="M330 60 Q420 50 490 100 T470 180 T370 150 Z" opacity="0.38" />
            {/* Australia */}
            <path d="M450 230 Q490 220 500 260 T460 280 Z" opacity="0.25" />
            
            {/* Target Radar Focus Ring on Turkey */}
            <g transform="translate(300, 125)">
              {/* Outer Radar Rings */}
              <circle cx="0" cy="0" r="42" fill="none" stroke="#22c55e" strokeWidth="1" strokeDasharray="3 3" opacity="0.65" />
              <circle cx="0" cy="0" r="32" fill="#22c55e" fillOpacity="0.06" stroke="#16a34a" strokeWidth="1.2" opacity="0.8" />
              <circle cx="0" cy="0" r="18" fill="none" stroke="#16a34a" strokeWidth="0.8" opacity="0.5" />
              {/* Pulsing Center Dot */}
              <circle cx="0" cy="0" r="3" fill="#15803d" />

              {/* Realistic Stylized Turkey Silhouette */}
              <path 
                d="M-22 -4 C -18 -8, -10 -9, -2 -7 C 6 -9, 16 -8, 22 -4 C 24 2, 20 8, 14 7 C 6 6, -2 8, -10 6 C -18 7, -22 2, -22 -4 Z" 
                fill="#15803d" 
                filter="drop-shadow(0 2px 3px rgba(22, 163, 74, 0.35))"
              />
            </g>
          </svg>
        </div>
      </div>

      {/* Main Container */}
      <div className="container-fluid relative z-10 max-w-[1520px] w-full mx-auto px-6 sm:px-10 py-6 sm:py-8 flex-1 flex flex-col justify-between">
        {/* Top Header: Logo & Branding */}
        <div className="flex items-center gap-3">
          <YesilayDigitalLogo className="w-11 h-11 shrink-0 drop-shadow-xs" />
          <div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#0f3d32] leading-none">
              YEŞİLAY
            </h1>
            <p className="text-[10px] sm:text-[11px] font-extrabold tracking-[0.2em] text-[#2d6a4f] uppercase mt-1">
              BİLGİ YÖNETİM SİSTEMİ
            </p>
          </div>
        </div>

        {/* Central Content Area: Left Showcase + Right Login Card */}
        <div className="my-auto py-6 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Column (7 cols): Hero Title + Info Cards + Feature Bar */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-7 sm:space-y-9">
            {/* Main Headline */}
            <div className="space-y-3 max-w-2xl">
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 leading-[1.18] tracking-tight">
                Veriye dayalı kararlar, geleceğe <br />
                <span className="text-[#16a34a] font-black">sağlam adımlar.</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-500 font-medium leading-relaxed max-w-xl">
                Tüm verilerinizi tek noktadan yönetin, anlamlı bilgilere dönüştürerek fark yaratın.
              </p>
            </div>

            {/* 4 Feature Boxes (Top Row) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {/* Card 1: Dijital Raporlar */}
              <div className="card card-yesilay bg-white rounded-2xl p-4 sm:p-4.5 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-md transition-shadow">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                  <FileText className="w-5 h-5 stroke-[2]" />
                </div>
                <h4 className="text-xs sm:text-[13px] font-black text-[#0284c7] mb-1">
                  Dijital Raporlar
                </h4>
                <p className="text-[11px] text-slate-500 leading-normal">
                  Tüm raporlarınıza hızlıca erişin, analiz edin.
                </p>
              </div>

              {/* Card 2: Varlık Bilgileri */}
              <div className="card card-yesilay bg-white rounded-2xl p-4 sm:p-4.5 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-md transition-shadow">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
                  <Database className="w-5 h-5 stroke-[2]" />
                </div>
                <h4 className="text-xs sm:text-[13px] font-black text-[#0d9488] mb-1">
                  Varlık Bilgileri
                </h4>
                <p className="text-[11px] text-slate-500 leading-normal">
                  Varlıklarınızı takip edin, durumlarını yönetin.
                </p>
              </div>

              {/* Card 3: Personel Bilgileri */}
              <div className="card card-yesilay bg-white rounded-2xl p-4 sm:p-4.5 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-md transition-shadow">
                <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center mb-3">
                  <Users className="w-5 h-5 stroke-[2]" />
                </div>
                <h4 className="text-xs sm:text-[13px] font-black text-[#ea580c] mb-1">
                  Personel Bilgileri
                </h4>
                <p className="text-[11px] text-slate-500 leading-normal">
                  Personel verilerinizi yönetin ve analiz edin.
                </p>
              </div>

              {/* Card 4: İstatistikler */}
              <div className="card card-yesilay bg-white rounded-2xl p-4 sm:p-4.5 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-md transition-shadow">
                <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-3">
                  <PieChart className="w-5 h-5 stroke-[2]" />
                </div>
                <h4 className="text-xs sm:text-[13px] font-black text-[#7e22ce] mb-1">
                  İstatistikler
                </h4>
                <p className="text-[11px] text-slate-500 leading-normal">
                  Güncel istatistiklerle doğru kararlar alın.
                </p>
              </div>
            </div>

            {/* Bottom 4 Feature Strip Bar */}
            <div className="card card-yesilay bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
              {/* Item 1 */}
              <div className="flex items-start gap-3 pt-2 sm:pt-0 sm:first:pt-0">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 stroke-[2.2]" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-900 leading-tight">Güvenli Erişim</h5>
                  <p className="text-[10px] text-slate-500 leading-snug mt-0.5">
                    Verileriniz en üst düzey güvenlik önlemleriyle korunur.
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex items-start gap-3 pt-2 sm:pt-0 sm:pl-3">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <RefreshCw className="w-4 h-4 stroke-[2.2]" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-900 leading-tight">Gerçek Zamanlı</h5>
                  <p className="text-[10px] text-slate-500 leading-snug mt-0.5">
                    Anlık veri senkronizasyonu ile her zaman güncel bilgiler.
                  </p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="flex items-start gap-3 pt-2 sm:pt-0 sm:pl-3">
                <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                  <MonitorSmartphone className="w-4 h-4 stroke-[2.2]" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-900 leading-tight">Tüm Cihazlarda</h5>
                  <p className="text-[10px] text-slate-500 leading-snug mt-0.5">
                    Masaüstü, tablet ve mobil cihazlarda kesintisiz erişim.
                  </p>
                </div>
              </div>

              {/* Item 4 */}
              <div className="flex items-start gap-3 pt-2 sm:pt-0 sm:pl-3">
                <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                  <KeyRound className="w-4 h-4 stroke-[2.2]" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-900 leading-tight">Yetkilendirme</h5>
                  <p className="text-[10px] text-slate-500 leading-snug mt-0.5">
                    Rol bazlı yetkilendirme ile doğru kişiye doğru erişim.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Floating Login Card */}
          <div className="lg:col-span-5 xl:col-span-4 max-w-md w-full mx-auto">
            <div className="card bg-white rounded-[28px] p-7 sm:p-9 shadow-[0_12px_45px_-8px_rgba(0,0,0,0.12)] border border-slate-100 flex flex-col justify-between relative">
              {/* Card Header with Emblem */}
              <div className="text-center mb-6">
                <div className="flex justify-center mb-2">
                  <YesilayDigitalLogo className="w-12 h-12" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Hoş Geldiniz!
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Devam etmek için lütfen giriş yapın.
                </p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Username Input */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-700 block">
                    Kullanıcı Adı
                  </label>
                  <div className="relative">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="ad.soyad@yesilay.org.tr"
                      className="form-control form-control-yesilay w-full pl-10 pr-4 py-2.5 bg-[#f0f9ff]/40 border-2 border-[#16a34a] rounded-xl text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-3 focus:ring-emerald-500/20 transition-all shadow-2xs"
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="space-y-1.5 text-left">
                  <label className="form-label text-xs font-bold text-slate-700 block mb-0">
                    Şifre
                  </label>
                  <div className="relative">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="form-control form-control-yesilay w-full pl-10 pr-10 py-2.5 bg-[#f0f9ff]/40 border border-slate-200 focus:border-[#16a34a] rounded-xl text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-3 focus:ring-emerald-500/20 transition-all shadow-2xs tracking-wider"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                      title={showPassword ? 'Şifreyi Gizle' : 'Şifreyi Göster'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Options: Remember Me & Forgot Password */}
                <div className="flex items-center justify-between text-xs pt-0.5">
                  <label className="flex items-center gap-2 cursor-pointer text-slate-600 select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="form-check-input mt-0 w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer accent-[#16a34a]"
                    />
                    <span className="font-medium text-[11px] sm:text-xs">Beni Hatırla</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => handleSubmit()}
                    className="text-[11px] sm:text-xs font-bold text-[#16a34a] hover:text-emerald-800 transition-colors"
                  >
                    Şifremi Unuttum
                  </button>
                </div>

                {/* Submit Button (Direct transition without password barrier) */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-success w-full mt-2 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl bg-gradient-to-r from-[#15803d] to-[#16a34a] hover:from-[#166534] hover:to-[#15803d] border-0 text-white font-black text-sm tracking-wide shadow-md hover:shadow-lg transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Giriş Yapılıyor...</span>
                    </>
                  ) : (
                    <span>Giriş Yap</span>
                  )}
                </button>
              </form>
            </div>

            {/* Copyright Note below the card */}
            <p className="text-[10px] sm:text-[11px] text-slate-400 font-medium text-center mt-5">
              © 2026 Yeşilay Bilgi Teknolojileri Direktörlüğü. Tüm hakları saklıdır.
            </p>
          </div>
        </div>

        {/* Minimal Footer Spacer */}
        <div className="h-2" />
      </div>
    </div>
  );
};
