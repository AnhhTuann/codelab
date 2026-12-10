import React from 'react';

interface ProgressBarProps {
  value: number;
  label?: string;
  showPercentage?: boolean;
  size?: 'sm' | 'md';
  accentClass?: string;
}

export function ProgressBar({
  value,
  label,
  showPercentage = false,
  size = 'sm',
  accentClass = 'bg-[#635BFF]',
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const height = size === 'sm' ? 'h-1.5' : 'h-2.5';

  return (
    <div className="w-full">
      {(label || showPercentage) && (
        <div className="flex items-center justify-between gap-2 mb-1.5 text-xs">
          {label ? (
            <span className="text-[#64748B] dark:text-slate-400 font-medium truncate">
              {label}
            </span>
          ) : (
            <span />
          )}
          {showPercentage && (
            <span className="font-mono tabular-nums font-medium text-[#172033] dark:text-slate-200 shrink-0">
              {clamped}%
            </span>
          )}
        </div>
      )}
      <div
        className={`w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800 ${height}`}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || 'Progress'}
      >
        <div
          className={`${height} rounded-full transition-all duration-300 ${
            clamped === 100 ? 'bg-[#16A34A]' : accentClass
          }`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
