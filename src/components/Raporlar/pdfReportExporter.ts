import { jsPDF } from 'jspdf';

export interface PdfReportKpi {
  label: string;
  value: string;
  sub: string;
  tone?: 'emerald' | 'slate';
  deltaPct?: number;
}

export interface PdfReportBar {
  label: string;
  value: number;
  sub: string;
  deltaPct?: number;
}

export interface PdfReportTrendPoint {
  label: string;
  value: number;
  deltaPct: number;
}

export interface PdfReportHighlight {
  label: string;
  value: string;
  detail: string;
}

export interface PdfReportColumn {
  key: string;
  label: string;
  align: 'left' | 'right';
}

export interface PdfReportPayload {
  title: string;
  subtitle: string;
  scopeLabel: string;
  periodLabel: string;
  filterLabel: string;
  sectionChartTitle: string;
  secondarySectionTitle?: string;
  secondaryHighlights?: PdfReportHighlight[];
  trendChartTitle?: string;
  trendPoints?: PdfReportTrendPoint[];
  includeCharts: boolean;
  kpis: PdfReportKpi[];
  bars: PdfReportBar[];
  columns: PdfReportColumn[];
  rows: Record<string, string>[];
  totalsRow?: Record<string, string>;
}

// Standard A4 Portrait logical grid (210mm x 297mm => 1 : 1.41428)
const PAGE_W = 1240;
const PAGE_H = 1754;
const MARGIN_X = 64;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const FONT_FAMILY = "'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif";

// Corporate Branding
const BRAND_MAIN_TITLE = 'YEŞİLAY TEKNOLOJİ A.Ş.';
const BRAND_SUB_TITLE = 'BİLGİ YÖNETİM SİSTEMİ · KURUMSAL RAPORLAMA MERKEZİ';
const BRAND_FULL_TITLE = 'Yeşilay Teknoloji A.Ş. Bilgi Yönetim Sistemi';

// Palette
const COLOR_BRAND_DARK = '#01352c';
const COLOR_BRAND_MID = '#007a52';
const COLOR_BRAND_ACCENT = '#00a86b';
const COLOR_BRAND_SOFT = '#ecfdf5';
const COLOR_INK_950 = '#0f172a';
const COLOR_INK_700 = '#334155';
const COLOR_INK_500 = '#64748b';
const COLOR_BORDER = '#cbd5e1';
const COLOR_BORDER_LIGHT = '#e2e8f0';
const COLOR_SURFACE = '#f8fafc';

// Vibrant Executive Chart Palette
const CHART_COLORS = [
  '#059669', // Emerald
  '#0284c7', // Sky Blue
  '#7c3aed', // Violet
  '#d97706', // Amber
  '#0d9488', // Teal
  '#e11d48', // Rose
  '#4f46e5', // Indigo
  '#65a30d', // Lime
];

const COLOR_UP = '#059669';
const COLOR_UP_BG = '#dcfce7';
const COLOR_DOWN = '#dc2626';
const COLOR_DOWN_BG = '#fee2e2';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function fitText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (!text) return '';
  if (ctx.measureText(text).width <= maxWidth) return text;
  let trimmed = text;
  while (trimmed.length > 1 && ctx.measureText(`${trimmed}…`).width > maxWidth) {
    trimmed = trimmed.slice(0, -1);
  }
  return `${trimmed}…`;
}

function drawDeltaBadge(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  deltaPct: number,
  alignRight = false
) {
  const isPositive = deltaPct >= 0;
  const arrow = isPositive ? '▲' : '▼';
  const sign = isPositive ? '+' : '';
  const text = `${arrow} ${sign}%${Math.abs(deltaPct).toLocaleString('tr-TR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })}`;

  ctx.save();
  ctx.font = `800 11px ${FONT_FAMILY}`;
  const textW = ctx.measureText(text).width;
  const padX = 8;
  const badgeW = textW + padX * 2;
  const badgeH = 22;
  const drawX = alignRight ? x - badgeW : x;

  drawRoundedRect(ctx, drawX, y, badgeW, badgeH, 6);
  ctx.fillStyle = isPositive ? COLOR_UP_BG : COLOR_DOWN_BG;
  ctx.fill();

  ctx.fillStyle = isPositive ? COLOR_UP : COLOR_DOWN;
  ctx.textAlign = 'center';
  ctx.fillText(text, drawX + badgeW / 2, y + 15);
  ctx.restore();
}

/**
 * Vector-drawn Yeşilay Crescent Medallion (sharp at any DPI, zero CORS risk)
 */
function drawYesilayEmblem(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = COLOR_BRAND_DARK;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, radius - 3, 0, Math.PI * 2);
  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const rOuter = radius * 0.56;
  const rInner = radius * 0.45;
  ctx.beginPath();
  ctx.arc(cx - radius * 0.04, cy, rOuter, 0.35 * Math.PI, 1.65 * Math.PI, false);
  ctx.arc(cx + radius * 0.16, cy - radius * 0.02, rInner, 1.52 * Math.PI, 0.48 * Math.PI, true);
  ctx.closePath();
  ctx.fillStyle = '#34d399';
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  const dots = [
    { dx: 0.25, dy: -0.18, r: 0.06 },
    { dx: 0.36, dy: 0.0, r: 0.07 },
    { dx: 0.27, dy: 0.18, r: 0.06 },
  ];
  for (const d of dots) {
    ctx.beginPath();
    ctx.arc(cx + radius * d.dx, cy + radius * d.dy, radius * d.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function createA4Canvas(): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const scale = 1.75;
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(PAGE_W * scale);
  canvas.height = Math.round(PAGE_H * scale);
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('PDF oluşturma için 2D canvas bağlamı başlatılamadı.');
  }
  ctx.scale(scale, scale);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, PAGE_W, PAGE_H);
  return { canvas, ctx };
}

function drawSectionHeading(
  ctx: CanvasRenderingContext2D,
  numberLabel: string,
  title: string,
  rightNote: string | undefined,
  y: number
): number {
  ctx.fillStyle = COLOR_BRAND_ACCENT;
  drawRoundedRect(ctx, MARGIN_X, y + 3, 6, 20, 2);
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.fillStyle = COLOR_BRAND_MID;
  ctx.font = `800 13px ${FONT_FAMILY}`;
  ctx.fillText(numberLabel, MARGIN_X + 16, y + 18);

  const numW = ctx.measureText(numberLabel).width;
  ctx.fillStyle = COLOR_INK_950;
  ctx.font = `800 16.5px ${FONT_FAMILY}`;
  ctx.fillText(title, MARGIN_X + 26 + numW, y + 19);

  if (rightNote) {
    ctx.textAlign = 'right';
    ctx.fillStyle = COLOR_INK_500;
    ctx.font = `600 12px ${FONT_FAMILY}`;
    ctx.fillText(rightNote, MARGIN_X + CONTENT_W, y + 18);
  }

  ctx.strokeStyle = COLOR_BORDER_LIGHT;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(MARGIN_X, y + 30);
  ctx.lineTo(MARGIN_X + CONTENT_W, y + 30);
  ctx.stroke();

  return y + 44;
}

function drawPageFooter(
  ctx: CanvasRenderingContext2D,
  pageNum: number,
  totalPages: number,
  reportCode: string,
  dateStr: string
) {
  const footerLineY = PAGE_H - 62;
  ctx.strokeStyle = COLOR_BORDER;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(MARGIN_X, footerLineY);
  ctx.lineTo(MARGIN_X + CONTENT_W, footerLineY);
  ctx.stroke();

  ctx.fillStyle = COLOR_BRAND_DARK;
  ctx.fillRect(0, PAGE_H - 10, PAGE_W, 10);

  const textY = footerLineY + 26;
  ctx.textAlign = 'left';
  ctx.fillStyle = COLOR_INK_500;
  ctx.font = `600 11.5px ${FONT_FAMILY}`;
  ctx.fillText(`${BRAND_FULL_TITLE} · ${reportCode}`, MARGIN_X, textY);

  ctx.textAlign = 'center';
  ctx.fillStyle = COLOR_INK_500;
  ctx.font = `500 11.5px ${FONT_FAMILY}`;
  ctx.fillText(`Kurumsal Yönetici Raporu · ${dateStr}`, PAGE_W / 2, textY);

  ctx.textAlign = 'right';
  ctx.fillStyle = COLOR_INK_950;
  ctx.font = `800 12px ${FONT_FAMILY}`;
  ctx.fillText(`Sayfa ${pageNum} / ${totalPages}`, MARGIN_X + CONTENT_W, textY);
}

function drawRunningHeader(
  ctx: CanvasRenderingContext2D,
  title: string,
  periodLabel: string,
  filterLabel: string,
  reportCode: string
): number {
  ctx.fillStyle = COLOR_BRAND_DARK;
  ctx.fillRect(0, 0, PAGE_W, 12);
  ctx.fillStyle = COLOR_BRAND_ACCENT;
  ctx.fillRect(0, 12, PAGE_W, 3);

  drawYesilayEmblem(ctx, MARGIN_X + 20, 56, 20);

  ctx.textAlign = 'left';
  ctx.fillStyle = COLOR_BRAND_MID;
  ctx.font = `800 11px ${FONT_FAMILY}`;
  ctx.fillText(`${BRAND_MAIN_TITLE} BİLGİ YÖNETİM SİSTEMİ`, MARGIN_X + 52, 47);

  ctx.fillStyle = COLOR_INK_950;
  ctx.font = `800 16.5px ${FONT_FAMILY}`;
  ctx.fillText(fitText(ctx, title, 640), MARGIN_X + 52, 70);

  ctx.textAlign = 'right';
  ctx.fillStyle = COLOR_INK_700;
  ctx.font = `700 12px ${FONT_FAMILY}`;
  ctx.fillText(`${periodLabel} · ${filterLabel}`, MARGIN_X + CONTENT_W, 50);

  ctx.fillStyle = COLOR_INK_500;
  ctx.font = `600 11.5px ${FONT_FAMILY}`;
  ctx.fillText(`Belge No: ${reportCode}`, MARGIN_X + CONTENT_W, 70);

  ctx.strokeStyle = COLOR_BORDER;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(MARGIN_X, 92);
  ctx.lineTo(MARGIN_X + CONTENT_W, 92);
  ctx.stroke();

  return 114;
}

/**
 * Colorful 6-Month Column + Trendline Chart with Green (▲) / Red (▼) Increase/Decrease Labels
 */
function drawTrendColumnChart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  title: string,
  points: PdfReportTrendPoint[]
) {
  drawRoundedRect(ctx, x, y, w, h, 10);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = COLOR_BORDER;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Header
  ctx.textAlign = 'left';
  ctx.fillStyle = COLOR_INK_950;
  ctx.font = `800 13.5px ${FONT_FAMILY}`;
  ctx.fillText(fitText(ctx, title, w - 180), x + 18, y + 28);

  // Legend: Artış (Green) / Azalış (Red)
  ctx.textAlign = 'right';
  ctx.font = `700 10.5px ${FONT_FAMILY}`;
  ctx.fillStyle = COLOR_DOWN;
  ctx.fillText('▼ Azalış', x + w - 18, y + 27);
  ctx.fillStyle = COLOR_UP;
  ctx.fillText('▲ Artış   ', x + w - 74, y + 27);

  if (points.length === 0) return;

  const plotX = x + 28;
  const plotY = y + 66;
  const plotW = w - 56;
  const plotH = h - 114;

  const maxVal = Math.max(...points.map((p) => p.value), 1) * 1.15;

  // Horizontal dashed gridlines
  for (let i = 0; i <= 3; i++) {
    const gy = plotY + (plotH / 3) * i;
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.setLineDash(i === 3 ? [] : [4, 4]);
    ctx.beginPath();
    ctx.moveTo(plotX, gy);
    ctx.lineTo(plotX + plotW, gy);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  const step = plotW / points.length;
  const barW = Math.min(44, step * 0.5);
  const centers: { cx: number; cy: number; delta: number }[] = [];

  points.forEach((pt, idx) => {
    const cx = plotX + step * idx + step / 2;
    const barH = Math.max(12, (pt.value / maxVal) * plotH);
    const bx = cx - barW / 2;
    const by = plotY + plotH - barH;
    const isUp = pt.deltaPct >= 0;

    // Bar with subtle vertical gradient (emerald for increase, coral/rose for decrease)
    const grad = ctx.createLinearGradient(0, by, 0, plotY + plotH);
    if (isUp) {
      grad.addColorStop(0, '#059669');
      grad.addColorStop(1, '#6ee7b7');
    } else {
      grad.addColorStop(0, '#e11d48');
      grad.addColorStop(1, '#fda4af');
    }

    drawRoundedRect(ctx, bx, by, barW, barH, 6);
    ctx.fillStyle = grad;
    ctx.fill();

    // Colored increase/decrease tag right above bar
    ctx.textAlign = 'center';
    ctx.font = `800 10px ${FONT_FAMILY}`;
    ctx.fillStyle = isUp ? COLOR_UP : COLOR_DOWN;
    const deltaStr = `${isUp ? '▲+' : '▼-'}${Math.abs(pt.deltaPct).toFixed(1)}%`;
    ctx.fillText(deltaStr, cx, by - 16);

    // Compact formatted numeric value
    ctx.font = `700 10px ${FONT_FAMILY}`;
    ctx.fillStyle = COLOR_INK_700;
    const compactVal =
      pt.value >= 1000000
        ? `${(pt.value / 1000000).toFixed(1)}M`
        : pt.value >= 10000
        ? `${(pt.value / 1000).toFixed(0)}B`
        : pt.value.toLocaleString('tr-TR');
    ctx.fillText(compactVal, cx, by - 4);

    // X-axis month label
    ctx.fillStyle = COLOR_INK_700;
    ctx.font = `700 11.5px ${FONT_FAMILY}`;
    ctx.fillText(pt.label, cx, plotY + plotH + 22);

    centers.push({ cx, cy: by + 6, delta: pt.deltaPct });
  });

  // Smooth connecting trendline overlay
  if (centers.length > 1) {
    ctx.save();
    ctx.strokeStyle = COLOR_BRAND_DARK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    centers.forEach((pt, idx) => {
      if (idx === 0) ctx.moveTo(pt.cx, pt.cy);
      else ctx.lineTo(pt.cx, pt.cy);
    });
    ctx.stroke();

    centers.forEach((pt) => {
      ctx.beginPath();
      ctx.arc(pt.cx, pt.cy, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = pt.delta >= 0 ? COLOR_UP : COLOR_DOWN;
      ctx.lineWidth = 2.2;
      ctx.stroke();
    });
    ctx.restore();
  }
}

/**
 * Multi-Color Executive Donut Distribution Chart + Clean Right-Side Legend
 */
function drawDonutChartCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  title: string,
  bars: PdfReportBar[]
) {
  drawRoundedRect(ctx, x, y, w, h, 10);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = COLOR_BORDER;
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = COLOR_INK_950;
  ctx.font = `800 13.5px ${FONT_FAMILY}`;
  ctx.fillText(fitText(ctx, title, w - 36), x + 18, y + 28);

  const topSlices = bars.slice(0, 6);
  const total = topSlices.reduce((s, b) => s + Math.max(0, b.value), 0) || 1;

  const cx = x + 112;
  const cy = y + h / 2 + 12;
  const outerR = 76;
  const innerR = 44;

  let startAngle = -Math.PI / 2;
  topSlices.forEach((slice, idx) => {
    const angle = (Math.max(0, slice.value) / total) * Math.PI * 2;
    const endAngle = startAngle + angle;
    ctx.beginPath();
    ctx.arc(cx, cy, outerR, startAngle, endAngle);
    ctx.arc(cx, cy, innerR, endAngle, startAngle, true);
    ctx.closePath();
    ctx.fillStyle = CHART_COLORS[idx % CHART_COLORS.length];
    ctx.fill();

    // Subtle white separator
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();

    startAngle = endAngle;
  });

  // Center Total Callout
  ctx.textAlign = 'center';
  ctx.fillStyle = COLOR_INK_500;
  ctx.font = `700 10px ${FONT_FAMILY}`;
  ctx.fillText('TOPLAM', cx, cy - 4);
  ctx.fillStyle = COLOR_INK_950;
  ctx.font = `900 14px ${FONT_FAMILY}`;
  const centerLabel =
    total >= 1000000
      ? `${(total / 1000000).toFixed(1)}M`
      : total >= 100000
      ? `${Math.round(total / 1000)}B`
      : total.toLocaleString('tr-TR');
  ctx.fillText(centerLabel, cx, cy + 14);

  // Right-side Legend List
  const legendX = x + 208;
  const legendW = w - 224;
  const startY = y + 58;
  const stepY = 34;

  topSlices.forEach((slice, idx) => {
    const ly = startY + idx * stepY;
    const pct = ((slice.value / total) * 100).toFixed(1);

    drawRoundedRect(ctx, legendX, ly, 12, 12, 3);
    ctx.fillStyle = CHART_COLORS[idx % CHART_COLORS.length];
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = COLOR_INK_950;
    ctx.font = `700 11.5px ${FONT_FAMILY}`;
    ctx.fillText(fitText(ctx, slice.label, legendW - 76), legendX + 18, ly + 10);

    ctx.textAlign = 'right';
    ctx.fillStyle = COLOR_BRAND_DARK;
    ctx.font = `800 11.5px ${FONT_FAMILY}`;
    ctx.fillText(`%${pct}`, legendX + legendW, ly + 10);

    ctx.textAlign = 'left';
    ctx.fillStyle = COLOR_INK_500;
    ctx.font = `500 10px ${FONT_FAMILY}`;
    ctx.fillText(
      fitText(ctx, `${slice.value.toLocaleString('tr-TR')} · ${slice.sub}`, legendW - 18),
      legendX + 18,
      ly + 24
    );
  });
}

function computePortraitColWidths(columns: PdfReportColumn[], totalWidth: number): number[] {
  const weights = columns.map((col, idx) => {
    if (col.key === 'plate') return 0.58;
    if (col.key === 'foundingYear') return 0.78;
    if (col.key === 'name' || col.key === 'kurum') return 2.1;
    if (col.key === 'region' || col.key === 'continent' || col.key === 'capital' || col.key === 'tur') {
      return 1.35;
    }
    if (col.key === 'durum' || col.key === 'hacim') return 1.3;
    if (idx === 0) return 1.1;
    return 0.95;
  });
  const totalWeight = weights.reduce((a, b) => a + b, 0) || 1;
  return weights.map((w) => (w / totalWeight) * totalWidth);
}

function drawCorporateTableHeader(
  ctx: CanvasRenderingContext2D,
  columns: PdfReportColumn[],
  colWidths: number[],
  startY: number
): number {
  const headerH = 38;
  drawRoundedRect(ctx, MARGIN_X, startY, CONTENT_W, headerH, 6);
  ctx.fillStyle = COLOR_BRAND_DARK;
  ctx.fill();

  const fontSize = columns.length >= 9 ? 10.5 : 11.5;
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 ${fontSize}px ${FONT_FAMILY}`;

  let curX = MARGIN_X;
  columns.forEach((col, i) => {
    const w = colWidths[i];
    const pad = columns.length >= 9 ? 7 : 10;
    ctx.textAlign = col.align;
    const textX = col.align === 'right' ? curX + w - pad : curX + pad;
    ctx.fillText(fitText(ctx, col.label.toUpperCase(), w - pad * 2), textX, startY + 23);
    curX += w;
  });

  return startY + headerH;
}

function drawCorporateTableRow(
  ctx: CanvasRenderingContext2D,
  columns: PdfReportColumn[],
  colWidths: number[],
  row: Record<string, string>,
  rowIndex: number,
  y: number,
  rowH: number,
  isTotalsRow = false
) {
  if (isTotalsRow) {
    ctx.fillStyle = COLOR_BRAND_SOFT;
    ctx.fillRect(MARGIN_X, y, CONTENT_W, rowH);
    ctx.strokeStyle = COLOR_BRAND_DARK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(MARGIN_X, y);
    ctx.lineTo(MARGIN_X + CONTENT_W, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(MARGIN_X, y + rowH);
    ctx.lineTo(MARGIN_X + CONTENT_W, y + rowH);
    ctx.stroke();
  } else {
    if (rowIndex % 2 === 1) {
      ctx.fillStyle = COLOR_SURFACE;
      ctx.fillRect(MARGIN_X, y, CONTENT_W, rowH);
    }
    ctx.strokeStyle = COLOR_BORDER_LIGHT;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(MARGIN_X, y + rowH);
    ctx.lineTo(MARGIN_X + CONTENT_W, y + rowH);
    ctx.stroke();
  }

  const fontSize = columns.length >= 9 ? 11.2 : 12.2;
  let curX = MARGIN_X;
  columns.forEach((col, i) => {
    const w = colWidths[i];
    const pad = columns.length >= 9 ? 7 : 10;
    const val = row[col.key] ?? '—';
    const isStrong =
      isTotalsRow || col.key === 'name' || col.key === 'kurum' || col.align === 'right';
    ctx.fillStyle = isTotalsRow
      ? COLOR_BRAND_DARK
      : isStrong
      ? COLOR_INK_950
      : COLOR_INK_700;
    ctx.font = `${isTotalsRow ? '800' : isStrong ? '700' : '500'} ${fontSize}px ${FONT_FAMILY}`;
    ctx.textAlign = col.align;
    const textX = col.align === 'right' ? curX + w - pad : curX + pad;
    ctx.fillText(fitText(ctx, val, w - pad * 2), textX, y + rowH / 2 + 4);
    curX += w;
  });
}

function drawApprovalSignatureBlock(ctx: CanvasRenderingContext2D, startY: number) {
  const boxH = 108;
  drawRoundedRect(ctx, MARGIN_X, startY, CONTENT_W, boxH, 10);
  ctx.fillStyle = COLOR_SURFACE;
  ctx.fill();
  ctx.strokeStyle = COLOR_BORDER;
  ctx.lineWidth = 1;
  ctx.stroke();

  const cols = [
    { role: 'HAZIRLAYAN BİRİM', sub: 'Yeşilay Teknoloji A.Ş. · BİS Ekibi' },
    { role: 'İNCELEYEN', sub: 'İlgili Direktörlük / Koordinatörlük' },
    { role: 'ONAYLAYAN', sub: 'Genel Müdürlük / Yönetim Kurulu' },
  ];
  const colW = CONTENT_W / 3;

  cols.forEach((c, idx) => {
    const cx = MARGIN_X + idx * colW;
    if (idx > 0) {
      ctx.strokeStyle = COLOR_BORDER_LIGHT;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, startY + 14);
      ctx.lineTo(cx, startY + boxH - 14);
      ctx.stroke();
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = COLOR_BRAND_DARK;
    ctx.font = `800 11px ${FONT_FAMILY}`;
    ctx.fillText(c.role, cx + colW / 2, startY + 26);

    ctx.fillStyle = COLOR_INK_500;
    ctx.font = `500 11px ${FONT_FAMILY}`;
    ctx.fillText(c.sub, cx + colW / 2, startY + 44);

    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx + 46, startY + 82);
    ctx.lineTo(cx + colW - 46, startY + 82);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#94a3b8';
    ctx.font = `600 10px ${FONT_FAMILY}`;
    ctx.fillText('İmza / Tarih', cx + colW / 2, startY + 97);
  });
}

function drawPage1LetterheadAndHero(
  ctx: CanvasRenderingContext2D,
  payload: PdfReportPayload,
  reportCode: string,
  dateStr: string
): number {
  // Top corporate ribbon
  ctx.fillStyle = COLOR_BRAND_DARK;
  ctx.fillRect(0, 0, PAGE_W, 18);
  ctx.fillStyle = COLOR_BRAND_ACCENT;
  ctx.fillRect(0, 18, PAGE_W, 4);

  // Official Letterhead: Yeşilay Teknoloji A.Ş. Bilgi Yönetim Sistemi
  drawYesilayEmblem(ctx, MARGIN_X + 34, 84, 34);

  ctx.textAlign = 'left';
  ctx.fillStyle = COLOR_BRAND_DARK;
  ctx.font = `900 22px ${FONT_FAMILY}`;
  ctx.fillText(BRAND_MAIN_TITLE, MARGIN_X + 84, 76);

  ctx.fillStyle = COLOR_BRAND_MID;
  ctx.font = `800 12.5px ${FONT_FAMILY}`;
  ctx.fillText(BRAND_SUB_TITLE, MARGIN_X + 84, 100);

  // Right-side Official Document Metadata Card
  const metaW = 344;
  const metaX = MARGIN_X + CONTENT_W - metaW;
  drawRoundedRect(ctx, metaX, 44, metaW, 82, 8);
  ctx.fillStyle = COLOR_SURFACE;
  ctx.fill();
  ctx.strokeStyle = COLOR_BORDER;
  ctx.lineWidth = 1;
  ctx.stroke();

  const metaLines = [
    { k: 'Belge No:', v: reportCode },
    { k: 'Düzenleme Tarihi:', v: dateStr },
    { k: 'Rapor Formatı:', v: payload.includeCharts ? 'Grafikli Yönetici Özeti' : 'Tablo Odaklı (Grafiksiz)' },
  ];
  metaLines.forEach((m, idx) => {
    const my = 66 + idx * 22;
    ctx.textAlign = 'left';
    ctx.fillStyle = COLOR_INK_500;
    ctx.font = `700 11.5px ${FONT_FAMILY}`;
    ctx.fillText(m.k, metaX + 14, my);

    ctx.textAlign = 'right';
    ctx.fillStyle = COLOR_INK_950;
    ctx.font = `800 11.5px ${FONT_FAMILY}`;
    ctx.fillText(m.v, metaX + metaW - 14, my);
  });

  // Main Report Title Hero Band
  const heroY = 148;
  drawRoundedRect(ctx, MARGIN_X, heroY, CONTENT_W, 128, 12);
  ctx.fillStyle = COLOR_BRAND_DARK;
  ctx.fill();

  drawRoundedRect(ctx, MARGIN_X, heroY, 10, 128, 4);
  ctx.fillStyle = COLOR_BRAND_ACCENT;
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#6ee7b7';
  ctx.font = `800 11.5px ${FONT_FAMILY}`;
  ctx.fillText(payload.scopeLabel.toUpperCase(), MARGIN_X + 32, heroY + 32);

  ctx.fillStyle = '#ffffff';
  ctx.font = `900 28px ${FONT_FAMILY}`;
  ctx.fillText(fitText(ctx, payload.title, CONTENT_W - 64), MARGIN_X + 32, heroY + 70);

  ctx.fillStyle = '#d1fae5';
  ctx.font = `500 13px ${FONT_FAMILY}`;
  ctx.fillText(fitText(ctx, payload.subtitle, CONTENT_W - 64), MARGIN_X + 32, heroY + 95);

  ctx.fillStyle = '#a7f3d0';
  ctx.font = `700 12px ${FONT_FAMILY}`;
  ctx.fillText(
    `Dönem: ${payload.periodLabel}   ·   Kapsam: ${payload.filterLabel}   ·   Toplam Kayıt: ${payload.rows.length.toLocaleString('tr-TR')}`,
    MARGIN_X + 32,
    heroY + 117
  );

  return heroY + 154;
}

export interface RenderedPdfReport {
  pages: string[];
  fileName: string;
  reportCode: string;
  pageCount: number;
}

export function renderExecutiveReportPages(payload: PdfReportPayload): RenderedPdfReport {
  const now = new Date();
  const dateStr = now.toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
  const reportCode = `YTAS-${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}-${String(now.getHours()).padStart(2, '0')}${String(
    now.getMinutes()
  ).padStart(2, '0')}`;

  const colWidths = computePortraitColWidths(payload.columns, CONTENT_W);
  const rowH = 35;
  const tableHeaderH = 38;
  const footerReserved = 88;
  const signatureSpace = 132;

  const allRowsWithOptionalTotal = payload.totalsRow
    ? [...payload.rows, { ...payload.totalsRow, __isTotals: '1' }]
    : [...payload.rows];

  const renderedPages: string[] = [];

  const safeName = payload.title
    .toLowerCase()
    .replace(/[^a-z0-9ğüşıöç_-]+/gi, '_')
    .replace(/^_+|_+$/g, '');
  const isoDate = now.toISOString().slice(0, 10);

  // =========================================================================
  // MODE A: COMPACT TABULAR REPORT (includeCharts === false)
  // =========================================================================
  if (!payload.includeCharts) {
    const p1StartAfterHero = 302;
    const kpiStripH = 92;
    const p1TableSectionY = p1StartAfterHero + 44 + kpiStripH + 26;
    const p1TableStartY = p1TableSectionY + 44;

    const p1MaxRows = Math.max(
      1,
      Math.floor((PAGE_H - footerReserved - (p1TableStartY + tableHeaderH)) / rowH)
    );
    const nextMaxRows = Math.max(
      1,
      Math.floor((PAGE_H - footerReserved - (114 + tableHeaderH)) / rowH)
    );

    const p1Slice = allRowsWithOptionalTotal.slice(0, p1MaxRows);
    const restSlices: Record<string, string>[][] = [];
    let offset = p1MaxRows;
    while (offset < allRowsWithOptionalTotal.length) {
      restSlices.push(allRowsWithOptionalTotal.slice(offset, offset + nextMaxRows));
      offset += nextMaxRows;
    }

    const lastSlice = restSlices.length > 0 ? restSlices[restSlices.length - 1] : p1Slice;
    const lastStartY = restSlices.length > 0 ? 114 : p1TableStartY;
    const lastBottomY = lastStartY + tableHeaderH + lastSlice.length * rowH;
    const sigExtraPage = lastBottomY + signatureSpace > PAGE_H - footerReserved;
    const totalPages = 1 + restSlices.length + (sigExtraPage ? 1 : 0);

    // Draw Page 1
    const p1 = createA4Canvas();
    const { ctx } = p1;
    let cursorY = drawPage1LetterheadAndHero(ctx, payload, reportCode, dateStr);
    cursorY = drawSectionHeading(ctx, '01', 'Özet Göstergeler', payload.periodLabel, cursorY);

    const kGap = 14;
    const kW = (CONTENT_W - kGap * 3) / 4;
    payload.kpis.slice(0, 4).forEach((kpi, idx) => {
      const kx = MARGIN_X + idx * (kW + kGap);
      const isPrimary = idx === 0;
      drawRoundedRect(ctx, kx, cursorY, kW, kpiStripH, 8);
      ctx.fillStyle = isPrimary ? COLOR_BRAND_SOFT : COLOR_SURFACE;
      ctx.fill();
      ctx.strokeStyle = isPrimary ? COLOR_BRAND_ACCENT : COLOR_BORDER;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = isPrimary ? COLOR_BRAND_MID : COLOR_INK_500;
      ctx.font = `800 10.5px ${FONT_FAMILY}`;
      ctx.fillText(fitText(ctx, kpi.label.toUpperCase(), kW - 22), kx + 12, cursorY + 24);

      ctx.fillStyle = isPrimary ? COLOR_BRAND_DARK : COLOR_INK_950;
      ctx.font = `900 22px ${FONT_FAMILY}`;
      ctx.fillText(fitText(ctx, kpi.value, kW - 22), kx + 12, cursorY + 56);

      ctx.fillStyle = COLOR_INK_500;
      ctx.font = `600 10.5px ${FONT_FAMILY}`;
      ctx.fillText(fitText(ctx, kpi.sub, kW - 22), kx + 12, cursorY + 78);
    });

    cursorY = p1TableSectionY;
    cursorY = drawSectionHeading(
      ctx,
      '02',
      'Detaylı Veri Tablosu',
      `${payload.rows.length.toLocaleString('tr-TR')} kayıt · ${payload.columns.length} sütun`,
      cursorY
    );
    let ty = drawCorporateTableHeader(ctx, payload.columns, colWidths, cursorY);
    let rowIdxCounter = 0;
    p1Slice.forEach((row) => {
      const isTotal = row.__isTotals === '1';
      drawCorporateTableRow(ctx, payload.columns, colWidths, row, rowIdxCounter, ty, rowH, isTotal);
      ty += rowH;
      if (!isTotal) rowIdxCounter += 1;
    });

    if (restSlices.length === 0 && !sigExtraPage) {
      drawApprovalSignatureBlock(ctx, Math.max(ty + 24, PAGE_H - footerReserved - 116));
    }

    drawPageFooter(ctx, 1, totalPages, reportCode, dateStr);
    renderedPages.push(p1.canvas.toDataURL('image/jpeg', 0.94));

    // Draw remaining pages
    restSlices.forEach((slice, sIdx) => {
      const pageNum = sIdx + 2;
      const pageObj = createA4Canvas();
      const pCtx = pageObj.ctx;
      let y = drawRunningHeader(pCtx, payload.title, payload.periodLabel, payload.filterLabel, reportCode);
      y = drawCorporateTableHeader(pCtx, payload.columns, colWidths, y);
      slice.forEach((row) => {
        const isTotal = row.__isTotals === '1';
        drawCorporateTableRow(pCtx, payload.columns, colWidths, row, rowIdxCounter, y, rowH, isTotal);
        y += rowH;
        if (!isTotal) rowIdxCounter += 1;
      });
      if (sIdx === restSlices.length - 1 && !sigExtraPage) {
        drawApprovalSignatureBlock(pCtx, Math.max(y + 24, PAGE_H - footerReserved - 116));
      }
      drawPageFooter(pCtx, pageNum, totalPages, reportCode, dateStr);
      renderedPages.push(pageObj.canvas.toDataURL('image/jpeg', 0.94));
    });

    if (sigExtraPage) {
      const pageObj = createA4Canvas();
      const pCtx = pageObj.ctx;
      let y = drawRunningHeader(pCtx, payload.title, payload.periodLabel, payload.filterLabel, reportCode);
      y = drawSectionHeading(pCtx, '03', 'Rapor Onay ve Doğrulama', dateStr, y);
      drawApprovalSignatureBlock(pCtx, y + 12);
      drawPageFooter(pCtx, totalPages, totalPages, reportCode, dateStr);
      renderedPages.push(pageObj.canvas.toDataURL('image/jpeg', 0.94));
    }

    return {
      pages: renderedPages,
      fileName: `yesilay_teknoloji_${safeName || 'rapor'}_A4_tablo_${isoDate}.pdf`,
      reportCode,
      pageCount: renderedPages.length,
    };
  }

  // =========================================================================
  // MODE B: FULL GRAPHICAL EXECUTIVE A4 PORTRAIT REPORT (includeCharts === true)
  // =========================================================================
  const page2FirstTableY = 114 + 44;
  const subsequentTableY = 114;

  const page2MaxRows = Math.max(
    1,
    Math.floor((PAGE_H - footerReserved - (page2FirstTableY + tableHeaderH)) / rowH)
  );
  const nextPagesMaxRows = Math.max(
    1,
    Math.floor((PAGE_H - footerReserved - (subsequentTableY + tableHeaderH)) / rowH)
  );

  const tablePageSlices: Record<string, string>[][] = [];
  if (allRowsWithOptionalTotal.length > 0) {
    tablePageSlices.push(allRowsWithOptionalTotal.slice(0, page2MaxRows));
    let offset = page2MaxRows;
    while (offset < allRowsWithOptionalTotal.length) {
      tablePageSlices.push(allRowsWithOptionalTotal.slice(offset, offset + nextPagesMaxRows));
      offset += nextPagesMaxRows;
    }
  }

  let signatureNeedsExtraPage = false;
  if (tablePageSlices.length > 0) {
    const lastIdx = tablePageSlices.length - 1;
    const lastStartY = lastIdx === 0 ? page2FirstTableY : subsequentTableY;
    const lastTableBottomY = lastStartY + tableHeaderH + tablePageSlices[lastIdx].length * rowH;
    if (lastTableBottomY + signatureSpace > PAGE_H - footerReserved) {
      signatureNeedsExtraPage = true;
    }
  }

  const totalPages = 1 + tablePageSlices.length + (signatureNeedsExtraPage ? 1 : 0);

  // PAGE 1: Official Letterhead + KPI Grid (with ▲/▼ deltas) + Colorful Trend & Donut Charts + Ranked Bars
  const p1 = createA4Canvas();
  const { ctx } = p1;

  let cursorY = drawPage1LetterheadAndHero(ctx, payload, reportCode, dateStr);

  // SECTION 01: TEMEL PERFORMANS GÖSTERGELERİ (2x2 with Colored ▲ / ▼ Badges)
  cursorY = drawSectionHeading(
    ctx,
    '01',
    'Temel Performans Göstergeleri & Dönem Değişimi',
    payload.periodLabel,
    cursorY
  );

  const kpiGap = 16;
  const kpiCardW = (CONTENT_W - kpiGap) / 2;
  const kpiCardH = 112;

  payload.kpis.slice(0, 4).forEach((kpi, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = MARGIN_X + col * (kpiCardW + kpiGap);
    const y = cursorY + row * (kpiCardH + kpiGap);
    const isPrimary = idx === 0;

    drawRoundedRect(ctx, x, y, kpiCardW, kpiCardH, 10);
    ctx.fillStyle = isPrimary ? COLOR_BRAND_SOFT : '#ffffff';
    ctx.fill();
    ctx.strokeStyle = isPrimary ? COLOR_BRAND_ACCENT : COLOR_BORDER;
    ctx.lineWidth = isPrimary ? 1.5 : 1.1;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = isPrimary ? COLOR_BRAND_MID : COLOR_INK_500;
    ctx.font = `800 11.5px ${FONT_FAMILY}`;
    ctx.fillText(fitText(ctx, kpi.label.toUpperCase(), kpiCardW - 126), x + 20, y + 28);

    if (kpi.deltaPct !== undefined) {
      drawDeltaBadge(ctx, x + kpiCardW - 16, y + 12, kpi.deltaPct, true);
    }

    ctx.fillStyle = isPrimary ? COLOR_BRAND_DARK : COLOR_INK_950;
    ctx.font = `900 32px ${FONT_FAMILY}`;
    ctx.fillText(fitText(ctx, kpi.value, kpiCardW - 40), x + 20, y + 70);

    ctx.fillStyle = COLOR_INK_700;
    ctx.font = `600 12px ${FONT_FAMILY}`;
    ctx.fillText(fitText(ctx, kpi.sub, kpiCardW - 40), x + 20, y + 96);
  });

  cursorY += 2 * (kpiCardH + kpiGap) + 12;

  // SECTION 02: GÖRSEL ANALİTİK — 6-MONTH TREND (LEFT) + COLORFUL DONUT (RIGHT)
  cursorY = drawSectionHeading(
    ctx,
    '02',
    'Görsel Trend & Oransal Dağılım Grafikleri',
    'Renkli artış / azalış analizi',
    cursorY
  );

  const chartsH = 292;
  const chartGap = 18;
  const leftChartW = Math.round(CONTENT_W * 0.54);
  const rightChartW = CONTENT_W - leftChartW - chartGap;

  drawTrendColumnChart(
    ctx,
    MARGIN_X,
    cursorY,
    leftChartW,
    chartsH,
    payload.trendChartTitle || '6 Aylık Dönem Trendi (Artış / Azalış)',
    payload.trendPoints || []
  );

  drawDonutChartCard(
    ctx,
    MARGIN_X + leftChartW + chartGap,
    cursorY,
    rightChartW,
    chartsH,
    'Kategori / Bölge Payı',
    payload.bars
  );

  cursorY += chartsH + 26;

  // SECTION 03: RENKLİ DAĞILIM ÇUBUKLARI & DÖNEM DEĞİŞİMİ
  if (payload.bars.length > 0) {
    const maxBars = Math.min(payload.bars.length, 8);
    const barsToShow = payload.bars.slice(0, maxBars);
    const totalBarSum = payload.bars.reduce((s, b) => s + b.value, 0) || 1;
    const maxBarVal = Math.max(...barsToShow.map((b) => b.value), 1);

    cursorY = drawSectionHeading(
      ctx,
      '03',
      payload.sectionChartTitle,
      `${barsToShow.length} ana grup`,
      cursorY
    );

    const rowSpacing = 44;
    const boxH = barsToShow.length * rowSpacing + 24;
    if (cursorY + boxH < PAGE_H - 76) {
      drawRoundedRect(ctx, MARGIN_X, cursorY, CONTENT_W, boxH, 10);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = COLOR_BORDER;
      ctx.lineWidth = 1;
      ctx.stroke();

      barsToShow.forEach((bar, idx) => {
        const by = cursorY + 16 + idx * rowSpacing;
        const sharePct = ((bar.value / totalBarSum) * 100).toFixed(1);
        const color = CHART_COLORS[idx % CHART_COLORS.length];

        drawRoundedRect(ctx, MARGIN_X + 18, by + 3, 20, 18, 5);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffffff';
        ctx.font = `800 10.5px ${FONT_FAMILY}`;
        ctx.fillText(String(idx + 1), MARGIN_X + 28, by + 16);

        ctx.textAlign = 'left';
        ctx.fillStyle = COLOR_INK_950;
        ctx.font = `700 13px ${FONT_FAMILY}`;
        ctx.fillText(fitText(ctx, bar.label, 420), MARGIN_X + 48, by + 16);

        if (bar.deltaPct !== undefined) {
          drawDeltaBadge(ctx, MARGIN_X + CONTENT_W - 18, by + 1, bar.deltaPct, true);
        }

        const valRightX = bar.deltaPct !== undefined ? MARGIN_X + CONTENT_W - 108 : MARGIN_X + CONTENT_W - 18;
        ctx.textAlign = 'right';
        ctx.fillStyle = COLOR_INK_500;
        ctx.font = `600 11.5px ${FONT_FAMILY}`;
        ctx.fillText(`${bar.sub} · %${sharePct}`, valRightX - 96, by + 16);

        ctx.fillStyle = COLOR_INK_950;
        ctx.font = `900 13.5px ${FONT_FAMILY}`;
        ctx.fillText(bar.value.toLocaleString('tr-TR'), valRightX, by + 16);

        const trackX = MARGIN_X + 48;
        const trackW = CONTENT_W - 66;
        drawRoundedRect(ctx, trackX, by + 24, trackW, 9, 4.5);
        ctx.fillStyle = '#e2e8f0';
        ctx.fill();

        const fillW = Math.max(12, (bar.value / maxBarVal) * trackW);
        drawRoundedRect(ctx, trackX, by + 24, fillW, 9, 4.5);
        ctx.fillStyle = color;
        ctx.fill();
      });
    }
  }

  drawPageFooter(ctx, 1, totalPages, reportCode, dateStr);
  renderedPages.push(p1.canvas.toDataURL('image/jpeg', 0.94));

  // PAGES 2..N: DEDICATED A4 PORTRAIT DATA TABLE PAGES
  let globalRowIdx = 0;
  tablePageSlices.forEach((slice, sliceIdx) => {
    const pageNum = sliceIdx + 2;
    const pageObj = createA4Canvas();
    const pCtx = pageObj.ctx;

    let y = drawRunningHeader(
      pCtx,
      payload.title,
      payload.periodLabel,
      payload.filterLabel,
      reportCode
    );

    if (sliceIdx === 0) {
      y = drawSectionHeading(
        pCtx,
        '04',
        'Detaylı Veri Tablosu',
        `${payload.rows.length.toLocaleString('tr-TR')} kayıt · ${payload.columns.length} sütun`,
        y
      );
    }

    y = drawCorporateTableHeader(pCtx, payload.columns, colWidths, y);

    slice.forEach((row) => {
      const isTotal = row.__isTotals === '1';
      drawCorporateTableRow(pCtx, payload.columns, colWidths, row, globalRowIdx, y, rowH, isTotal);
      y += rowH;
      if (!isTotal) globalRowIdx += 1;
    });

    if (sliceIdx === tablePageSlices.length - 1 && !signatureNeedsExtraPage) {
      const sigY = Math.max(y + 24, PAGE_H - footerReserved - 116);
      drawApprovalSignatureBlock(pCtx, sigY);
    }

    drawPageFooter(pCtx, pageNum, totalPages, reportCode, dateStr);
    renderedPages.push(pageObj.canvas.toDataURL('image/jpeg', 0.94));
  });

  if (signatureNeedsExtraPage) {
    const pageObj = createA4Canvas();
    const pCtx = pageObj.ctx;
    let y = drawRunningHeader(
      pCtx,
      payload.title,
      payload.periodLabel,
      payload.filterLabel,
      reportCode
    );
    y = drawSectionHeading(pCtx, '05', 'Rapor Onay ve Doğrulama', dateStr, y);
    drawApprovalSignatureBlock(pCtx, y + 12);
    drawPageFooter(pCtx, totalPages, totalPages, reportCode, dateStr);
    renderedPages.push(pageObj.canvas.toDataURL('image/jpeg', 0.94));
  }

  return {
    pages: renderedPages,
    fileName: `yesilay_teknoloji_${safeName || 'rapor'}_A4_${isoDate}.pdf`,
    reportCode,
    pageCount: renderedPages.length,
  };
}

export function downloadRenderedPdf(rendered: RenderedPdfReport): void {
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  rendered.pages.forEach((dataUrl, idx) => {
    if (idx > 0) pdf.addPage('a4', 'portrait');
    pdf.addImage(dataUrl, 'JPEG', 0, 0, 210, 297);
  });

  pdf.save(rendered.fileName);
}

export function exportExecutiveReportToPdf(payload: PdfReportPayload): void {
  const rendered = renderExecutiveReportPages(payload);
  downloadRenderedPdf(rendered);
}
