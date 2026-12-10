import React, { useState } from 'react';
import type { WeeklyActivityPoint } from '../data/user';

interface ActivityChartProps {
  data: WeeklyActivityPoint[];
}

export function ActivityChart({ data }: ActivityChartProps) {
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);
  const maxHours = Math.max(...data.map((d) => d.hours), 3);

  return (
    <div className="w-full">
      <div className="flex items-end justify-between gap-3 h-44 pt-6 pb-2">
        {data.map((point) => {
          const heightPct = Math.max(8, Math.round((point.hours / maxHours) * 100));
          const isHovered = hoveredDay === point.day;

          return (
            <div
              key={point.day}
              className="group relative flex-1 flex flex-col items-center h-full justify-end"
              onMouseEnter={() => setHoveredDay(point.day)}
              onMouseLeave={() => setHoveredDay(null)}
            >
              {isHovered && (
                <div className="absolute -top-2 z-10 whitespace-nowrap rounded-md bg-[#172033] dark:bg-slate-800 px-2 py-1 text-[11px] font-medium text-white shadow-sm tabular-nums">
                  {point.hours}h · {point.lessons} lessons
                </div>
              )}
              <div className="w-full max-w-[36px] flex-1 flex items-end">
                <div
                  className={`w-full rounded-t-md transition-colors duration-150 ${
                    isHovered
                      ? 'bg-[#635BFF]'
                      : 'bg-[#635BFF]/80 dark:bg-[#635BFF]/75'
                  }`}
                  style={{ height: `${heightPct}%` }}
                  aria-label={`${point.day}: ${point.hours} hours`}
                />
              </div>
              <span className="mt-2.5 text-xs font-medium text-[#64748B] dark:text-slate-400">
                {point.day}
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-3 text-xs text-[#64748B] dark:text-slate-400">
        <span>Daily study hours (Mon–Sun)</span>
        <span className="font-mono tabular-nums font-medium text-[#172033] dark:text-slate-200">
          {data.reduce((sum, d) => sum + d.hours, 0).toFixed(1)} hrs total
        </span>
      </div>
    </div>
  );
}
