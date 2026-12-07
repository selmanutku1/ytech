import React from 'react';
import { ShieldCheck, Lock, KeyRound, Server, CheckCircle2, X } from 'lucide-react';

interface SecurityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SecurityModal: React.FC<SecurityModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200 select-none">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 flex flex-col max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
              <ShieldCheck className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900 tracking-tight">
                Kurumsal Güvenlik ve Uyum Merkezi
              </h3>
              <p className="text-xs text-emerald-700 font-semibold mt-0.5">
                Yeşilay Bilgi Teknolojileri ve Siber Güvenlik Direktörlüğü
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="py-6 space-y-6">
          {/* Status banner */}
          <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-2xl p-4 flex items-center gap-3.5 text-emerald-900">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-extrabold">Sistem Güvenlik Durumu: %100 Güvende</h4>
              <p className="text-[11px] text-emerald-700 mt-0.5">
                Tüm veri iletimleri TLS 1.3 şifreleme ve AES-256 tabanlı güvenli protokollerle korunmaktadır.
              </p>
            </div>
          </div>

          {/* Grid of Security Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/60 flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                <KeyRound className="w-4 h-4" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-slate-900">Rol Bazlı Erişim (RBAC)</h5>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                  Yetkilendirilmiş personel dışında hassas verilere erişim kapalıdır.
                </p>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/60 flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 mt-0.5">
                <Server className="w-4 h-4" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-slate-900">Güvenli Veritabanı & KVKK</h5>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                  Kişisel veriler KVKK standartlarına uygun olarak maskelenir ve şifrelenir.
                </p>
              </div>
            </div>
          </div>

          {/* Security Audit logs list */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Son Güvenlik Denetimleri</h5>
            <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200/60 divide-y divide-slate-100 text-xs">
              <div className="py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span className="font-semibold text-slate-800">Güvenlik Duvarı (WAF) Taraması</span>
                </div>
                <span className="text-[11px] text-slate-400 font-medium">0 Tehdit · Az önce</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span className="font-semibold text-slate-800">SSL Sertifika Doğrulaması (TLS 1.3)</span>
                </div>
                <span className="text-[11px] text-slate-400 font-medium">Geçerli · 2026-2027</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span className="font-semibold text-slate-800">Oturum Zaman Aşımı Koruma Kontrolü</span>
                </div>
                <span className="text-[11px] text-slate-400 font-medium">Aktif</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs transition-colors shadow-sm cursor-pointer"
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
};
