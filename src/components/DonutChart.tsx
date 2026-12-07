import React, { useState } from 'react';
import { ChartSegment } from '../types';

interface DonutChartProps {
  data: ChartSegment[];
  size?: number;
  strokeWidth?: number;
  showLabelsOnSlices?: boolean;
}

export const DonutChart: React.FC<DonutChartProps> = ({
  data,
  size = 220,
  strokeWidth = 42,
  showLabelsOnSlices = true,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const total = data.reduce((acc, curr) => acc + curr.value, 0);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  // Compute slice angles & arcs
  let accumulatedAngle = 0;
  const slices = data.map((item, index) => {
    const fraction = total > 0 ? item.value / total : 0;
    const strokeDasharray = `${fraction * circumference} ${circumference}`;
    const strokeDashoffset = -accumulatedAngle * circumference;
    const startAngle = accumulatedAngle * 360;
    const angleSpan = fraction * 360;
    const midAngle = startAngle + angleSpan / 2;
    accumulatedAngle += fraction;

    // Calculate position for slice label if large enough
    const midRad = ((midAngle - 90) * Math.PI) / 180;
    const labelRadius = radius;
    const labelX = size / 2 + labelRadius * Math.cos(midRad);
    const labelY = size / 2 + labelRadius * Math.sin(midRad);

    return {
      ...item,
      fraction,
      strokeDasharray,
      strokeDashoffset,
      midAngle,
      labelX,
      labelY,
      index,
    };
  });

  return (
    <div data-native-randomized="true" className="flex flex-col items-center w-full">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="transform -rotate-90"
        >
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="#f1f5f9"
            strokeWidth={strokeWidth}
          />
          {slices.map((slice) => {
            const isHovered = hoveredIndex === slice.index;
            return (
              <circle
                key={slice.index}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="transparent"
                stroke={slice.color}
                strokeWidth={isHovered ? strokeWidth + 6 : strokeWidth}
                strokeDasharray={slice.strokeDasharray}
                strokeDashoffset={slice.strokeDashoffset}
                className="transition-all duration-200 cursor-pointer"
                onMouseEnter={() => setHoveredIndex(slice.index)}
                onMouseLeave={() => setHoveredIndex(null)}
              />
            );
          })}
        </svg>

        {/* Labels on top of slices if value is significant */}
        {showLabelsOnSlices && (
          <div className="absolute inset-0 pointer-events-none">
            {slices.map((slice) => {
              if (slice.fraction < 0.12) return null;
              return (
                <div
                  key={`label-${slice.index}`}
                  className="absolute text-[11px] font-bold text-white transition-opacity select-none"
                  style={{
                    left: `${slice.labelX}px`,
                    top: `${slice.labelY}px`,
                    transform: 'translate(-50%, -50%)',
                    textShadow: '0 1px 2px rgba(0,0,0,0.6)',
                  }}
                >
                  {slice.value}
                </div>
              );
            })}
          </div>
        )}

        {/* Center hole info when hovered */}
        {hoveredIndex !== null && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-4">
            <span className="text-[11px] font-medium text-slate-500 truncate max-w-[110px]">
              {data[hoveredIndex].label}
            </span>
            <span className="text-base font-bold text-slate-800">
              {data[hoveredIndex].value}
            </span>
            <span className="text-[10px] text-emerald-600 font-semibold">
              %{((data[hoveredIndex].value / total) * 100).toFixed(1)}
            </span>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 text-[11px] text-slate-600">
        {data.map((item, idx) => (
          <div
            key={idx}
            className={`flex items-center gap-1.5 cursor-pointer transition-opacity ${
              hoveredIndex !== null && hoveredIndex !== idx ? 'opacity-40' : 'opacity-100'
            }`}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <span
              className="w-2.5 h-2.5 rounded-sm shrink-0"
              style={{ backgroundColor: item.color }}
            />
            <span className="truncate max-w-[150px] font-medium">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
