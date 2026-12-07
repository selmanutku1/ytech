import React, { useMemo, useState } from 'react';
import { MapPin } from 'lucide-react';
import { useDataRandomizer } from '../../../context/RandomizerContext';
import { jitterInt, jitterPercentages } from '../../../utils/dataRandomizer';

interface RegionNotificationItem {
  id: string;
  region: string;
  percent: number;
  count: number;
  color: string;
}

const REGION_NOTIFICATIONS: RegionNotificationItem[] = [
  { id: 'akdeniz', region: 'Akdeniz', percent: 10.8, count: 200880, color: '#2563eb' },
  { id: 'ege', region: 'Ege', percent: 15.9, count: 295740, color: '#22c55e' },
  { id: 'marmara', region: 'Marmara', percent: 38.8, count: 721680, color: '#f97316' },
  { id: 'karadeniz', region: 'Karadeniz', percent: 5.1, count: 94860, color: '#06b6d4' },
  { id: 'ic_anadolu', region: 'İç Anadolu', percent: 23.4, count: 435240, color: '#8b5cf6' },
  { id: 'dogu_anadolu', region: 'Doğu Anadolu', percent: 2.4, count: 44640, color: '#f59e0b' },
  { id: 'guneydogu', region: 'Güneydoğu Anadolu', percent: 3.6, count: 66960, color: '#ef4444' },
];

const TOTAL_NOTIFICATIONS = REGION_NOTIFICATIONS.reduce((sum, item) => sum + item.count, 0);

function polarToCartesian(cx: number, cy: number, radius: number, angleInDegrees: number) {
  const angleInRadians = (angleInDegrees * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(angleInRadians),
    y: cy + radius * Math.sin(angleInRadians),
  };
}

function describeDonutSlice(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  startAngle: number,
  endAngle: number
) {
  const outerStart = polarToCartesian(cx, cy, outerR, startAngle);
  const outerEnd = polarToCartesian(cx, cy, outerR, endAngle);
  const innerEnd = polarToCartesian(cx, cy, innerR, endAngle);
  const innerStart = polarToCartesian(cx, cy, innerR, startAngle);
  const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;

  return [
    `M ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${largeArcFlag} 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
    `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${largeArcFlag} 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export const YesilDedektorRegionChart: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { randomSeed } = useDataRandomizer();

  const { regionNotifications, totalNotifications } = useMemo(() => {
    if (!randomSeed) {
      return {
        regionNotifications: REGION_NOTIFICATIONS,
        totalNotifications: TOTAL_NOTIFICATIONS,
      };
    }
    const nextTotal = jitterInt(TOTAL_NOTIFICATIONS, randomSeed, 'yd_total_notif', 0.72, 1.38, 500000);
    const nextPercents = jitterPercentages(
      REGION_NOTIFICATIONS.map((r) => r.percent),
      randomSeed,
      'yd_region_pct',
      1
    );
    const items = REGION_NOTIFICATIONS.map((item, idx) => ({
      ...item,
      percent: nextPercents[idx],
      count: Math.round((nextTotal * nextPercents[idx]) / 100),
    }));
    const exactSum = items.reduce((s, r) => s + r.count, 0);
    return {
      regionNotifications: items,
      totalNotifications: exactSum,
    };
  }, [randomSeed]);

  const cx = 170;
  const cy = 170;
  const baseOuterR = 142;
  const innerR = 68;

  const slices = regionNotifications.reduce<
    Array<
      RegionNotificationItem & {
        startAngle: number;
        endAngle: number;
        midAngle: number;
      }
    >
  >((acc, item) => {
    const prevEnd = acc.length > 0 ? acc[acc.length - 1].endAngle : -90;
    const sweep = (item.percent / 100) * 360;
    const endAngle = prevEnd + sweep;
    acc.push({
      ...item,
      startAngle: prevEnd,
      endAngle,
      midAngle: prevEnd + sweep / 2,
    });
    return acc;
  }, []);

  const activeItem = hoveredId
    ? regionNotifications.find((r) => r.id === hoveredId) || null
    : null;

  return (
    <div data-native-randomized="true" className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-black text-slate-900 tracking-tight flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-600" />
            <span>Bölgelere Göre Başarılı İhbar Bildirimleri</span>
          </h4>
          <p className="text-[11px] text-slate-500 font-medium mt-0.5">
            Konum doğrulamalı ve denetim birimlerine iletilen ihbarların 7 coğrafi bölgeye göre dağılımı
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-xl bg-emerald-50 text-emerald-800 text-[11px] font-extrabold border border-emerald-200 tabular-nums">
          {totalNotifications.toLocaleString('tr-TR')} İhbar
        </span>
      </div>

      {/* Donut Chart SVG */}
      <div className="flex flex-col items-center">
        <div className="relative w-full max-w-[330px] aspect-square flex items-center justify-center">
          <svg
            viewBox="0 0 340 340"
            className="w-full h-full overflow-visible select-none"
            role="img"
            aria-label="Bölgelere göre başarılı ihbar bildirimleri halka grafiği"
          >
            {slices.map((slice) => {
              const isHovered = hoveredId === slice.id;
              const isDimmed = hoveredId !== null && !isHovered;
              const outerR = isHovered ? baseOuterR + 6 : baseOuterR;
              const pathD = describeDonutSlice(
                cx,
                cy,
                outerR,
                innerR,
                slice.startAngle,
                slice.endAngle
              );

              // Place percentage labels cleanly along each slice; slightly stagger the two narrowest slices
              const labelRadius =
                slice.id === 'dogu_anadolu'
                  ? innerR + (baseOuterR - innerR) * 0.66
                  : slice.id === 'guneydogu'
                  ? innerR + (baseOuterR - innerR) * 0.44
                  : innerR + (baseOuterR - innerR) * 0.52;

              const labelPos = polarToCartesian(cx, cy, labelRadius, slice.midAngle);

              return (
                <g
                  key={slice.id}
                  onMouseEnter={() => setHoveredId(slice.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="cursor-pointer transition-opacity duration-200"
                  style={{ opacity: isDimmed ? 0.55 : 1 }}
                >
                  <path
                    d={pathD}
                    fill={slice.color}
                    stroke="#ffffff"
                    strokeWidth={isHovered ? 2 : 0.8}
                    className="transition-all duration-200"
                  />
                  <text
                    x={labelPos.x}
                    y={labelPos.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="pointer-events-none font-bold fill-slate-950"
                    style={{
                      fontSize: slice.percent < 4 ? '10px' : '11.5px',
                    }}
                  >
                    {slice.percent.toFixed(1)}%
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Center Readout inside the Donut Hole */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-16">
            {activeItem ? (
              <>
                <span
                  className="w-2.5 h-2.5 rounded-full mb-1"
                  style={{ backgroundColor: activeItem.color }}
                />
                <span className="text-[11px] font-extrabold text-slate-700 leading-tight">
                  {activeItem.region}
                </span>
                <span className="text-base font-black text-slate-900 tabular-nums mt-0.5">
                  {activeItem.count.toLocaleString('tr-TR')}
                </span>
                <span className="text-[10px] font-bold text-emerald-700">
                  %{activeItem.percent.toFixed(1)} pay
                </span>
              </>
            ) : (
              <>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Toplam İhbar
                </span>
                <span className="text-lg font-black text-slate-900 tabular-nums mt-0.5">
                  1.860.000
                </span>
                <span className="text-[10px] font-semibold text-emerald-700">
                  7 Bölge · %100
                </span>
              </>
            )}
          </div>
        </div>

        {/* Bottom Legend matching Screenshot Layout */}
        <div className="mt-2 w-full flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          {regionNotifications.map((item) => {
            const isHovered = hoveredId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setHoveredId((prev) => (prev === item.id ? null : item.id))}
                className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs transition-all cursor-pointer ${
                  isHovered
                    ? 'bg-slate-100 text-slate-950 font-extrabold ring-1 ring-slate-300'
                    : 'text-slate-600 hover:bg-slate-50 font-medium'
                }`}
              >
                <span
                  className="w-5 h-2.5 rounded-[2px] shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span>{item.region}</span>
                <span className="text-[10px] font-bold text-slate-400 tabular-nums">
                  (%{item.percent.toFixed(1)})
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
