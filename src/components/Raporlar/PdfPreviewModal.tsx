import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileDown,
  FileText,
  Loader2,
  PieChart,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  PdfReportPayload,
  RenderedPdfReport,
  downloadRenderedPdf,
  renderExecutiveReportPages,
} from './pdfReportExporter';

interface PdfPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  payload: PdfReportPayload | null;
  includeCharts: boolean;
  onToggleCharts: () => void;
  onDownloadCsv?: () => void;
  onDownloaded?: (fileName: string) => void;
}

const ZOOM_LEVELS = [75, 100, 125] as const;

export const PdfPreviewModal: React.FC<PdfPreviewModalProps> = ({
  isOpen,
  onClose,
  payload,
  includeCharts,
  onToggleCharts,
  onDownloadCsv,
  onDownloaded,
}) => {
  const [rendered, setRendered] = useState<RenderedPdfReport | null>(null);
  const [isRendering, setIsRendering] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState<number>(100);
  const [viewMode, setViewMode] = useState<'single' | 'all'>('single');

  // Re-render A4 pages live whenever modal opens, payload changes, or includeCharts toggles
  useEffect(() => {
    if (!isOpen || !payload) {
      return;
    }
    setIsRendering(true);
    const timer = window.setTimeout(() => {
      try {
        const res = renderExecutiveReportPages({
          ...payload,
          includeCharts,
        });
        setRendered(res);
        setCurrentPage((prev) => Math.min(prev, Math.max(1, res.pageCount)));
      } catch (err) {
        console.error('PDF önizleme oluşturma hatası:', err);
        setRendered(null);
      } finally {
        setIsRendering(false);
      }
    }, 25);

    return () => window.clearTimeout(timer);
  }, [isOpen, payload, includeCharts]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (viewMode === 'single' && rendered) {
        if (e.key === 'ArrowRight') {
          setCurrentPage((p) => Math.min(rendered.pageCount, p + 1));
        } else if (e.key === 'ArrowLeft') {
          setCurrentPage((p) => Math.max(1, p - 1));
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose, viewMode, rendered]);

  if (!isOpen || !payload) return null;

  const handleDownloadPdf = () => {
    if (!rendered) return;
    downloadRenderedPdf(rendered);
    onDownloaded?.(rendered.fileName);
  };

  const pageWidthPx = Math.round((680 * zoom) / 100);

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-preview-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl h-[92vh] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Top Modal Header */}
        <div className="px-4 sm:px-5 py-3 bg-[#01352c] text-white flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4 text-emerald-300" />
            </span>
            <div className="min-w-0">
              <h3 id="pdf-preview-title" className="text-sm font-extrabold truncate">
                A4 PDF Rapor Önizleme · {payload.title}
              </h3>
              <p className="text-[11px] text-emerald-200/90 truncate">
                {payload.periodLabel} · {payload.filterLabel}
                {rendered ? ` · Belge No: ${rendered.reportCode} · ${rendered.pageCount} Sayfa` : ''}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* Live Chart Toggle inside Preview */}
            <button
              type="button"
              onClick={onToggleCharts}
              aria-pressed={includeCharts}
              className={`px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                includeCharts
                  ? 'bg-emerald-500/25 border-emerald-400/60 text-emerald-100 hover:bg-emerald-500/35'
                  : 'bg-white/10 border-white/20 text-slate-200 hover:bg-white/20'
              }`}
            >
              <PieChart className="w-3.5 h-3.5" />
              <span>Grafik: {includeCharts ? 'Dahil' : 'Hariç'}</span>
            </button>

            {onDownloadCsv && (
              <button
                type="button"
                onClick={onDownloadCsv}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-emerald-300" />
                <span className="hidden sm:inline">Excel (CSV)</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={!rendered || isRendering}
              className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>A4 PDF İndir</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Önizlemeyi Kapat"
              className="p-1.5 rounded-lg text-emerald-100 hover:bg-white/15 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Viewer Controls Bar */}
        <div className="px-4 sm:px-5 py-2 bg-slate-100 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
          {/* Page Navigation */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <div className="flex items-center bg-white border border-slate-200 rounded-lg p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('single')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer transition-colors ${
                  viewMode === 'single'
                    ? 'bg-[#01352c] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Tek Sayfa
              </button>
              <button
                type="button"
                onClick={() => setViewMode('all')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer transition-colors ${
                  viewMode === 'all'
                    ? 'bg-[#01352c] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Tüm Sayfalar ({rendered?.pageCount ?? 0})
              </button>
            </div>

            {viewMode === 'single' && rendered && rendered.pageCount > 1 && (
              <div className="flex items-center gap-1 ml-1">
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage <= 1}
                  className="p-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                  aria-label="Önceki Sayfa"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-extrabold text-slate-700 tabular-nums px-1.5">
                  Sayfa {currentPage} / {rendered.pageCount}
                </span>
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.min(rendered.pageCount, p + 1))}
                  disabled={currentPage >= rendered.pageCount}
                  className="p-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                  aria-label="Sonraki Sayfa"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Zoom Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(75, z - 25))}
              disabled={zoom <= 75}
              className="p-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              aria-label="Uzaklaştır"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <div className="flex items-center bg-white border border-slate-200 rounded-lg p-0.5">
              {ZOOM_LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setZoom(lvl)}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-bold tabular-nums cursor-pointer ${
                    zoom === lvl
                      ? 'bg-emerald-700 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  %{lvl}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(125, z + 25))}
              disabled={zoom >= 125}
              className="p-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              aria-label="Yakınlaştır"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* A4 Page Canvas Viewport */}
        <div className="flex-1 overflow-auto bg-slate-200/80 p-4 sm:p-6">
          {isRendering || !rendered ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-600 gap-2.5">
              <Loader2 className="w-7 h-7 text-emerald-700 animate-spin" />
              <p className="text-xs font-bold">Kurumsal A4 PDF sayfaları hazırlanıyor...</p>
            </div>
          ) : viewMode === 'single' ? (
            <div className="flex flex-col items-center gap-3">
              <div
                className="bg-white shadow-xl border border-slate-300/80 rounded-xs overflow-hidden transition-all duration-150"
                style={{ width: `${pageWidthPx}px`, maxWidth: '100%' }}
              >
                <img
                  src={rendered.pages[currentPage - 1]}
                  alt={`A4 PDF Sayfa ${currentPage}`}
                  className="w-full h-auto block select-none"
                />
              </div>
              {rendered.pageCount > 1 && (
                <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
                  {rendered.pages.map((_, idx) => {
                    const pNum = idx + 1;
                    return (
                      <button
                        key={pNum}
                        type="button"
                        onClick={() => setCurrentPage(pNum)}
                        className={`w-7 h-7 rounded-lg text-xs font-extrabold tabular-nums cursor-pointer transition-colors ${
                          currentPage === pNum
                            ? 'bg-[#01352c] text-white'
                            : 'bg-white border border-slate-300 text-slate-700 hover:bg-emerald-50'
                        }`}
                      >
                        {pNum}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-6">
              {rendered.pages.map((src, idx) => (
                <div key={idx} className="flex flex-col items-center gap-1.5 max-w-full">
                  <span className="text-[11px] font-extrabold text-slate-600 uppercase tracking-wider">
                    Sayfa {idx + 1} / {rendered.pageCount}
                  </span>
                  <div
                    className="bg-white shadow-xl border border-slate-300/80 rounded-xs overflow-hidden"
                    style={{ width: `${pageWidthPx}px`, maxWidth: '100%' }}
                  >
                    <img
                      src={src}
                      alt={`A4 PDF Sayfa ${idx + 1}`}
                      className="w-full h-auto block select-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
