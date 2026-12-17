import React, { useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronRight,
  Filter,
  TrendingUp,
} from 'lucide-react';
import { GenericReportRow } from './reportDatasets';

export interface EnrichedGroupBar {
  label: string;
  value: number;
  sub: string;
  deltaPct: number;
}

export interface TrendPointItem {
  label: string;
  value: number;
  deltaPct: number;
}

interface ReportChartsSectionProps {
  scopeLabel: string;
  periodLabel: string;
  groupChartTitle: string;
  groupBars: EnrichedGroupBar[];
  trendPoints: TrendPointItem[];
  topChartTitle: string;
  topRows: GenericReportRow[];
  topMax: number;
  topMetricKey: string;
  topLabelKey: string;
  canCrossFilterGroup: boolean;
  activeGroupFilterLabel?: string | null;
  onSelectGroupBar?: (label: string) => void;
  onOpenDetailTable: () => void;
  onSelectProvinceRow: (row: GenericReportRow) => void;
}

const DONUT_COLORS = [
  '#00473e',
  '#00a86b',
  '#0891b2',
  '#80305c',
  '#d97706',
  '#4f46e5',
  '#64748b',
];

export const ReportChartsSection: React.FC<ReportChartsSectionProps> = ({
  scopeLabel,
  periodLabel,
  groupChartTitle,
  groupBars,
  trendPoints,
  topChartTitle,
  topRows,
  topMax,
  topMetricKey,
  topLabelKey,
  canCrossFilterGroup,
  activeGroupFilterLabel,
  onSelectGroupBar,
  onOpenDetailTable,
  onSelectProvinceRow,
}) => {
  const [hoveredTrendIdx, setHoveredTrendIdx] = useState<number | null>(null);
  const [hoveredSliceIdx, setHoveredSliceIdx] = useState<number | null>(null);

  // Build interactive 6-month trend geometry
  const trendChart = useMemo(() => {
    const pts = trendPoints.length > 0 ? trendPoints : [{ label: 'Tem', value: 100, deltaPct: 0 }];
    const width = 560;
    const height = 210;
    const padL = 44;
    const padR = 20;
    const padT = 22;
    const padB = 30;
    const innerW = width - padL - padR;
    const innerH = height - padT - padB;

    const values = pts.map((p) => p.value);
    const maxVal = Math.max(...values, 1);
    const minVal = Math.min(...values, 0);
    const yMax = Math.ceil(maxVal * 1.12);
    const yMin = Math.max(0, Math.floor(minVal * 0.72));
    const ySpan = Math.max(yMax - yMin, 1);

    const coords = pts.map((p, idx) => {
      const x =
        pts.length === 1
          ? padL + innerW / 2
          : padL + (idx / (pts.length - 1)) * innerW;
      const y = padT + innerH - ((p.value - yMin) / ySpan) * innerH;
      return { ...p, x, y };
    });

    const linePath = coords
      .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(' ');

    const areaPath =
      coords.length > 1
        ? `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(padT + innerH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padT + innerH).toFixed(1)} Z`
        : '';

    const avgVal = Math.round(values.reduce((s, v) => s + v, 0) / values.length);
    const avgY = padT + innerH - ((avgVal - yMin) / ySpan) * innerH;

    const gridTicks = [0, 0.33, 0.66, 1].map((t) => {
      const val = Math.round(yMin + t * ySpan);
      const y = padT + innerH - t * innerH;
      return { val, y };
    });

    const totalGrowthPct =
      pts.length >= 2 && pts[0].value > 0
        ? Number((((pts[pts.length - 1].value - pts[0].value) / pts[0].value) * 100).toFixed(1))
        : 0;

    return { width, height, padL, padR, padT, padB, innerH, coords, linePath, areaPath, avgVal, avgY, gridTicks, totalGrowthPct };
  }, [trendPoints]);

  // Build interactive Donut distribution slices (top 5 + Diğer)
  const donutData = useMemo(() => {
    const sorted = [...groupBars]
      .filter((b) => b.value > 0)
      .sort((a, b) => b.value - a.value);
    const total = sorted.reduce((s, b) => s + b.value, 0) || 1;

    const slicesRaw =
      sorted.length > 6
        ? [
            ...sorted.slice(0, 5),
            {
              label: 'Diğer Gruplar',
              value: sorted.slice(5).reduce((s, b) => s + b.value, 0),
              sub: `${sorted.length - 5} grup`,
              deltaPct: 0,
            },
          ]
        : sorted;

    const radius = 64;
    const circumference = 2 * Math.PI * radius;
    let cumulative = 0;

    const slices = slicesRaw.map((item, idx) => {
      const share = item.value / total;
      const dashLen = Math.max(2, share * circumference);
      const dashOffset = -cumulative * circumference;
      cumulative += share;
      return {
        ...item,
        sharePct: Number((share * 100).toFixed(1)),
        color: DONUT_COLORS[idx % DONUT_COLORS.length],
        dashLen,
        dashOffset,
        isOther: item.label === 'Diğer Gruplar',
      };
    });

    return { total, radius, circumference, slices };
  }, [groupBars]);

  const maxGroupBar = Math.max(...groupBars.map((b) => b.value), 1);
  const activeTrendPoint =
    hoveredTrendIdx !== null
      ? trendChart.coords[hoveredTrendIdx]
      : trendChart.coords[trendChart.coords.length - 1];
  const activeSlice =
    hoveredSliceIdx !== null ? donutData.slices[hoveredSliceIdx] : null;

  return (
    <div className="space-y-4">
      {/* ROW 1: 6-Month Interactive Trend Chart + Interactive Donut Share Distribution */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left (7 cols): Interactive Area/Line Trend Chart */}
        <section className="card card-yesilay xl:col-span-7 bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
          <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">
                {scopeLabel} · 6 Aylık Performans Trendi
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {periodLabel} dönem içi aylık seyir ve dönem ortalaması kıyaslaması
              </p>
            </div>
            <div className="text-right tabular-nums">
              <div className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-800">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                <span>
                  {trendChart.totalGrowthPct >= 0 ? '+' : ''}
                  {trendChart.totalGrowthPct.toLocaleString('tr-TR', {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })}
                  % dönem sonu değişim
                </span>
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Dönem Ort.: <strong className="text-slate-800">{trendChart.avgVal.toLocaleString('tr-TR')}</strong>
              </div>
            </div>
          </div>

          {/* Interactive SVG Area + Line Chart */}
          <div className="mt-3 relative">
            <svg
              viewBox={`0 0 ${trendChart.width} ${trendChart.height}`}
              className="w-full h-52 overflow-visible select-none"
              role="img"
              aria-label={`${scopeLabel} 6 aylık performans trend grafiği`}
            >
              <defs>
                <linearGradient id="reportTrendAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00a86b" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#00a86b" stopOpacity="0.01" />
                </linearGradient>
              </defs>

              {/* Horizontal Gridlines & Y-Axis Labels */}
              {trendChart.gridTicks.map((tick, idx) => (
                <g key={idx}>
                  <line
                    x1={trendChart.padL}
                    x2={trendChart.width - trendChart.padR}
                    y1={tick.y}
                    y2={tick.y}
                    stroke="#e2e8f0"
                    strokeWidth="1"
                  />
                  <text
                    x={trendChart.padL - 8}
                    y={tick.y + 3.5}
                    textAnchor="end"
                    fontSize="10"
                    fill="#64748b"
                    className="tabular-nums font-medium"
                  >
                    {tick.val >= 1000
                      ? `${(tick.val / 1000).toLocaleString('tr-TR', { maximumFractionDigits: 1 })}B`
                      : tick.val.toLocaleString('tr-TR')}
                  </text>
                </g>
              ))}

              {/* Average Reference Dashed Line */}
              <line
                x1={trendChart.padL}
                x2={trendChart.width - trendChart.padR}
                y1={trendChart.avgY}
                y2={trendChart.avgY}
                stroke="#00473e"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                opacity="0.5"
              />

              {/* Area Fill */}
              {trendChart.areaPath && (
                <path d={trendChart.areaPath} fill="url(#reportTrendAreaGrad)" />
              )}

              {/* Main Line */}
              <path
                d={trendChart.linePath}
                fill="none"
                stroke="#00473e"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Active Hover Vertical Guide */}
              {activeTrendPoint && (
                <line
                  x1={activeTrendPoint.x}
                  x2={activeTrendPoint.x}
                  y1={trendChart.padT}
                  y2={trendChart.padT + trendChart.innerH}
                  stroke="#00a86b"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                  opacity="0.7"
                />
              )}

              {/* Interactive Data Points + Invisible Hit Columns */}
              {trendChart.coords.map((pt, idx) => {
                const isActive =
                  hoveredTrendIdx === idx ||
                  (hoveredTrendIdx === null && idx === trendChart.coords.length - 1);
                return (
                  <g
                    key={pt.label}
                    onMouseEnter={() => setHoveredTrendIdx(idx)}
                    onMouseLeave={() => setHoveredTrendIdx(null)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={pt.x - 36}
                      y={trendChart.padT - 8}
                      width={72}
                      height={trendChart.innerH + 34}
                      fill="transparent"
                    />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isActive ? 6 : 4}
                      fill={isActive ? '#00a86b' : '#ffffff'}
                      stroke="#00473e"
                      strokeWidth={isActive ? 2.5 : 2}
                    />
                    <text
                      x={pt.x}
                      y={trendChart.height - 8}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight={isActive ? '700' : '500'}
                      fill={isActive ? '#00473e' : '#64748b'}
                    >
                      {pt.label}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Clean Hover Readout Strip (Zero Overlay Collision) */}
            {activeTrendPoint && (
              <div className="mt-2 pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-slate-600">
                  <span className="font-bold text-slate-900">{activeTrendPoint.label} 2026</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Dönem Hacmi:{' '}
                    <strong className="text-[#00473e] tabular-nums">
                      {activeTrendPoint.value.toLocaleString('tr-TR')}
                    </strong>
                  </span>
                </div>
                <div
                  className={`inline-flex items-center gap-1 font-bold tabular-nums ${
                    activeTrendPoint.deltaPct >= 0 ? 'text-emerald-700' : 'text-rose-600'
                  }`}
                >
                  {activeTrendPoint.deltaPct >= 0 ? (
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  ) : (
                    <ArrowDownRight className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {activeTrendPoint.deltaPct >= 0 ? '+' : ''}
                    {activeTrendPoint.deltaPct.toLocaleString('tr-TR', {
                      minimumFractionDigits: 1,
                      maximumFractionDigits: 1,
                    })}
                    % önceki aya göre
                  </span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Right (5 cols): Interactive Donut Pay Dağılımı */}
        <section className="card card-yesilay xl:col-span-5 bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">Pay Dağılımı</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {canCrossFilterGroup
                  ? 'Dilime tıklayarak ilgili grubu filtreleyebilirsiniz'
                  : `${groupBars.length} grup içinde oransal dağılım`}
              </p>
            </div>
            {canCrossFilterGroup && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 shrink-0">
                <Filter className="w-3 h-3" />
                <span>Etkileşimli</span>
              </span>
            )}
          </div>

          <div className="mt-4 flex flex-col sm:flex-row items-center gap-5 flex-1">
            {/* Donut SVG */}
            <div className="relative w-40 h-40 shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r={donutData.radius}
                  fill="none"
                  stroke="#f1f5f9"
                  strokeWidth="18"
                />
                {donutData.slices.map((slice, idx) => {
                  const isHovered = hoveredSliceIdx === idx;
                  const isSelected = activeGroupFilterLabel === slice.label;
                  const clickable = canCrossFilterGroup && !slice.isOther && Boolean(onSelectGroupBar);
                  return (
                    <circle
                      key={slice.label}
                      cx="80"
                      cy="80"
                      r={donutData.radius}
                      fill="none"
                      stroke={slice.color}
                      strokeWidth={isHovered || isSelected ? 22 : 18}
                      strokeDasharray={`${Math.max(1, slice.dashLen - 2)} ${donutData.circumference}`}
                      strokeDashoffset={slice.dashOffset}
                      opacity={hoveredSliceIdx !== null && !isHovered ? 0.45 : 1}
                      onMouseEnter={() => setHoveredSliceIdx(idx)}
                      onMouseLeave={() => setHoveredSliceIdx(null)}
                      onClick={() => {
                        if (clickable) onSelectGroupBar?.(slice.label);
                      }}
                      className={`transition-opacity duration-150 ${
                        clickable ? 'cursor-pointer' : ''
                      }`}
                    />
                  );
                })}
              </svg>

              {/* Center Metric Readout */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
                <span className="text-[10px] font-semibold text-slate-500 truncate max-w-[92px]">
                  {activeSlice ? activeSlice.label : 'Toplam Hacim'}
                </span>
                <span className="text-base font-black text-slate-950 tabular-nums mt-0.5 leading-none">
                  {activeSlice
                    ? `%${activeSlice.sharePct.toLocaleString('tr-TR', {
                        minimumFractionDigits: 1,
                        maximumFractionDigits: 1,
                      })}`
                    : donutData.total.toLocaleString('tr-TR')}
                </span>
                {activeSlice && (
                  <span className="text-[10px] font-bold text-emerald-700 tabular-nums mt-1">
                    {activeSlice.value.toLocaleString('tr-TR')}
                  </span>
                )}
              </div>
            </div>

            {/* Interactive Legend List */}
            <div className="flex-1 w-full space-y-1.5 min-w-0">
              {donutData.slices.map((slice, idx) => {
                const isHovered = hoveredSliceIdx === idx;
                const isSelected = activeGroupFilterLabel === slice.label;
                const clickable = canCrossFilterGroup && !slice.isOther && Boolean(onSelectGroupBar);
                return (
                  <button
                    key={slice.label}
                    type="button"
                    disabled={!clickable}
                    onMouseEnter={() => setHoveredSliceIdx(idx)}
                    onMouseLeave={() => setHoveredSliceIdx(null)}
                    onClick={() => {
                      if (clickable) onSelectGroupBar?.(slice.label);
                    }}
                    className={`w-full px-2 py-1.5 rounded-lg flex items-center justify-between gap-2 text-left text-xs transition-colors ${
                      clickable ? 'cursor-pointer' : 'cursor-default'
                    } ${
                      isSelected
                        ? 'bg-emerald-50 text-emerald-950'
                        : isHovered
                        ? 'bg-slate-50 text-slate-950'
                        : 'text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-xs shrink-0"
                        style={{ backgroundColor: slice.color }}
                      />
                      <span className="font-semibold truncate">{slice.label}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 tabular-nums">
                      <span className="font-extrabold text-slate-900">
                        %{slice.sharePct.toLocaleString('tr-TR', {
                          minimumFractionDigits: 1,
                          maximumFractionDigits: 1,
                        })}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {slice.value.toLocaleString('tr-TR')}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* ROW 2: Detailed Group Comparison Bars + Top 10 Drill-down Ranking */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: Group Distribution with Previous-Period Delta */}
        <section className="card card-yesilay bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">{groupChartTitle}</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {periodLabel} dağılımı ve önceki dönem değişim oranları
              </p>
            </div>
            <span className="text-xs font-semibold text-slate-400 tabular-nums">
              {groupBars.length} grup
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {groupBars.map((bar) => {
              const widthPct = Math.max(4, Math.round((bar.value / maxGroupBar) * 100));
              const isSelected = activeGroupFilterLabel === bar.label;
              const clickable = canCrossFilterGroup && Boolean(onSelectGroupBar);
              return (
                <div
                  key={bar.label}
                  onClick={() => {
                    if (clickable) onSelectGroupBar?.(bar.label);
                  }}
                  className={`rounded-lg transition-colors ${
                    clickable ? 'cursor-pointer hover:bg-slate-50 -mx-2 px-2 py-1' : ''
                  } ${isSelected ? 'bg-emerald-50/70' : ''}`}
                >
                  <div className="flex items-baseline justify-between gap-2 text-xs mb-1">
                    <span className="font-bold text-slate-800 truncate">{bar.label}</span>
                    <div className="flex items-center gap-2.5 shrink-0 tabular-nums">
                      <span className="text-[11px] text-slate-400 hidden sm:inline">{bar.sub}</span>
                      <span
                        className={`inline-flex items-center text-[11px] font-bold ${
                          bar.deltaPct >= 0 ? 'text-emerald-700' : 'text-rose-600'
                        }`}
                      >
                        {bar.deltaPct >= 0 ? (
                          <ArrowUpRight className="w-3 h-3" />
                        ) : (
                          <ArrowDownRight className="w-3 h-3" />
                        )}
                        {bar.deltaPct >= 0 ? '+' : ''}
                        {bar.deltaPct.toLocaleString('tr-TR', {
                          minimumFractionDigits: 1,
                          maximumFractionDigits: 1,
                        })}
                        %
                      </span>
                      <span className="font-extrabold text-slate-950 min-w-[44px] text-right">
                        {bar.value.toLocaleString('tr-TR')}
                      </span>
                    </div>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        isSelected ? 'bg-[#00473e]' : 'bg-emerald-600'
                      }`}
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Right: Top 10 Ranking with Drill-Down */}
        <section className="card card-yesilay bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">{topChartTitle}</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                İl veya ülke satırına tıklayarak detay ekranına geçebilirsiniz
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenDetailTable}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-900 hover:underline inline-flex items-center gap-0.5 cursor-pointer whitespace-nowrap"
            >
              <span>Tüm Tablo</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="mt-3 divide-y divide-slate-100">
            {topRows.map((row, idx) => {
              const val = Number(row[topMetricKey] || 0);
              const pct = Math.max(6, Math.round((val / topMax) * 100));
              const clickable = row.rowType === 'province' || row.rowType === 'uyef';

              return (
                <div
                  key={row.id}
                  onClick={() => {
                    if (clickable) onSelectProvinceRow(row);
                  }}
                  className={`py-2 flex items-center gap-3 ${
                    clickable
                      ? 'hover:bg-emerald-50/60 -mx-2 px-2 rounded-lg cursor-pointer transition-colors'
                      : ''
                  }`}
                >
                  <span className="w-5 text-xs font-extrabold text-slate-400 tabular-nums shrink-0">
                    {idx + 1}.
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 text-xs mb-1">
                      <span className="font-bold text-slate-800 truncate">
                        {String(row[topLabelKey] || '')}
                      </span>
                      <span className="font-extrabold text-slate-900 tabular-nums shrink-0">
                        {val.toLocaleString('tr-TR')}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#00473e]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
