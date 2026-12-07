import React, { useState, useEffect } from 'react';
import { X, Check, SlidersHorizontal, Save } from 'lucide-react';
import {
  GENEL_MERKEZ_SCOPES,
  REPORT_SCOPE_META,
  ReportScope,
  SAHA_SCOPES,
  SCOPE_COLUMNS,
  SavedReportConfig,
  TURKEY_REGIONS,
  isProvinceFilterableScope,
} from './reportTypes';
import { YEDAM_PERIOD_OPTIONS, YedamPeriodKey } from '../../data/yedamDanisanData';
import { UYEF_CONTINENT_ORDER, UyefContinent } from '../../data/uyefCountriesData';

interface OzelRaporModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialScope: ReportScope;
  initialPeriod: YedamPeriodKey;
  initialRegion: string;
  initialContinent: UyefContinent | 'all';
  onSaveReport: (config: SavedReportConfig) => void;
}

export const OzelRaporModal: React.FC<OzelRaporModalProps> = ({
  isOpen,
  onClose,
  initialScope,
  initialPeriod,
  initialRegion,
  initialContinent,
  onSaveReport,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [scope, setScope] = useState<ReportScope>(initialScope);
  const [period, setPeriod] = useState<YedamPeriodKey>(initialPeriod);
  const [regionFilter, setRegionFilter] = useState<string>(initialRegion);
  const [continentFilter, setContinentFilter] = useState<UyefContinent | 'all'>(initialContinent);
  const [selectedColumns, setSelectedColumns] = useState<string[]>(() =>
    SCOPE_COLUMNS[initialScope].filter((c) => c.defaultVisible).map((c) => c.key)
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setScope(initialScope);
      setPeriod(initialPeriod);
      setRegionFilter(initialRegion);
      setContinentFilter(initialContinent);
      setSelectedColumns(
        SCOPE_COLUMNS[initialScope].filter((c) => c.defaultVisible).map((c) => c.key)
      );
      setTitle('');
      setDescription('');
      setError(null);
    }
  }, [isOpen, initialScope, initialPeriod, initialRegion, initialContinent]);

  if (!isOpen) return null;

  const availableColumns = SCOPE_COLUMNS[scope];
  const provinceFilterable = isProvinceFilterableScope(scope);

  const handleScopeChange = (nextScope: ReportScope) => {
    setScope(nextScope);
    setSelectedColumns(SCOPE_COLUMNS[nextScope].filter((c) => c.defaultVisible).map((c) => c.key));
    if (!isProvinceFilterableScope(nextScope)) {
      setRegionFilter('all');
    }
    if (nextScope !== 'uyef') {
      setContinentFilter('all');
    }
  };

  const toggleColumn = (key: string) => {
    setSelectedColumns((prev) => {
      if (prev.includes(key)) {
        if (prev.length <= 2) return prev;
        return prev.filter((k) => k !== key);
      }
      return [...prev, key];
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError('Lütfen raporunuz için açıklayıcı bir başlık girin.');
      return;
    }

    const newConfig: SavedReportConfig = {
      id: `custom_${Date.now()}`,
      title: trimmed,
      description:
        description.trim() ||
        `${REPORT_SCOPE_META[scope].shortLabel} · ${
          YEDAM_PERIOD_OPTIONS.find((p) => p.id === period)?.label || '2026'
        }`,
      scope,
      period,
      regionFilter: provinceFilterable ? regionFilter : 'all',
      continentFilter: scope === 'uyef' ? continentFilter : 'all',
      selectedColumns,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    onSaveReport(newConfig);
    onClose();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ozel-rapor-modal-title"
    >
      <div className="bg-white w-full max-w-2xl max-h-[92dvh] rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50/70">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#01352c] text-emerald-300 flex items-center justify-center shrink-0">
              <SlidersHorizontal className="w-4.5 h-4.5" />
            </div>
            <div className="min-w-0">
              <h2
                id="ozel-rapor-modal-title"
                className="text-sm sm:text-base font-extrabold text-slate-900 truncate"
              >
                Özel Rapor Oluşturucu
              </h2>
              <p className="text-[11px] text-slate-500 truncate">
                17 kurumsal alandan istediğinizi seçerek kendi rapor şablonunuzu kaydedin
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-500 flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Kapat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Title & Description */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Rapor Başlığı <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Örn: Yeşilay Akademi 2026 Eğitim ve Sertifika Özeti"
                className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 text-slate-900 font-medium"
              />
              {error && <p className="mt-1 text-[11px] font-semibold text-rose-600">{error}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Kısa Açıklama (İsteğe Bağlı)
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Yönetim kurulu sunumu için özet not..."
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600 text-slate-800"
              />
            </div>
          </div>

          {/* 17-Area Scope Selector */}
          <div className="space-y-3">
            <div>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                Saha & Harita Alanları ({SAHA_SCOPES.length})
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {SAHA_SCOPES.map((key) => {
                  const isSelected = scope === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleScopeChange(key)}
                      className={`px-2.5 py-2 rounded-lg border text-left text-xs font-bold transition-colors cursor-pointer truncate ${
                        isSelected
                          ? 'bg-[#01352c] border-[#01352c] text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400 hover:bg-emerald-50/40'
                      }`}
                    >
                      {REPORT_SCOPE_META[key].shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                Genel Merkez & İştirakler ({GENEL_MERKEZ_SCOPES.length})
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {GENEL_MERKEZ_SCOPES.map((key) => {
                  const isSelected = scope === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleScopeChange(key)}
                      className={`px-2.5 py-2 rounded-lg border text-left text-xs font-bold transition-colors cursor-pointer truncate ${
                        isSelected
                          ? 'bg-[#01352c] border-[#01352c] text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400 hover:bg-emerald-50/40'
                      }`}
                    >
                      {REPORT_SCOPE_META[key].shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Period & Geographic Filter */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Dönem</label>
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value as YedamPeriodKey)}
                className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                {YEDAM_PERIOD_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {scope === 'uyef' ? (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Kıta Filtresi</label>
                <select
                  value={continentFilter}
                  onChange={(e) => setContinentFilter(e.target.value as UyefContinent | 'all')}
                  className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  <option value="all">Tüm Kıtalar (70 Ülke)</option>
                  {UYEF_CONTINENT_ORDER.map((cont) => (
                    <option key={cont} value={cont}>
                      {cont}
                    </option>
                  ))}
                </select>
              </div>
            ) : provinceFilterable ? (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Bölge Filtresi
                </label>
                <select
                  value={regionFilter}
                  onChange={(e) => setRegionFilter(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  <option value="all">Tüm Türkiye (81 İl + KKTC)</option>
                  {TURKEY_REGIONS.map((reg) => (
                    <option key={reg} value={reg}>
                      {reg}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Kapsam</label>
                <div className="px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-slate-50 text-slate-500 truncate">
                  {REPORT_SCOPE_META[scope].shortLabel} (Genel Merkez)
                </div>
              </div>
            )}
          </div>

          {/* Column Picker */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-slate-700">
                Raporda Görünecek Sütunlar ({selectedColumns.length}/{availableColumns.length})
              </label>
              <button
                type="button"
                onClick={() => setSelectedColumns(availableColumns.map((c) => c.key))}
                className="text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer"
              >
                Tümünü Seç
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {availableColumns.map((col) => {
                const checked = selectedColumns.includes(col.key);
                return (
                  <button
                    key={col.key}
                    type="button"
                    onClick={() => toggleColumn(col.key)}
                    className={`px-2.5 py-2 rounded-lg border text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer ${
                      checked
                        ? 'bg-emerald-50/80 border-emerald-500 text-emerald-950'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                        checked
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <span className="truncate">{col.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Footer actions */}
          <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer whitespace-nowrap"
            >
              Vazgeç
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#01352c] hover:bg-[#024a3e] text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Raporu Kaydet ve Uygula</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
