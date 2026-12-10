import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  helper?: string;
  icon: LucideIcon;
  accent?: 'indigo' | 'blue' | 'emerald' | 'slate';
}

const ICON_ACCENT: Record<NonNullable<StatCardProps['accent']>, string> = {
  indigo: 'text-[#635BFF] bg-[#635BFF]/10',
  blue: 'text-[#3B82F6] bg-[#3B82F6]/10',
  emerald: 'text-[#16A34A] bg-[#16A34A]/10',
  slate: 'text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800',
};

export function StatCard({
  label,
  value,
  helper,
  icon: Icon,
  accent = 'indigo',
}: StatCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#64748B] dark:text-slate-400">
            {label}
          </p>
          <p className="mt-2 font-display text-2xl font-bold tracking-tight tabular-nums text-[#172033] dark:text-slate-100">
            {value}
          </p>
          {helper && (
            <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
              {helper}
            </p>
          )}
        </div>
        <span
          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${ICON_ACCENT[accent]}`}
          aria-hidden="true"
        >
          <Icon className="h-5 w-5" />
        </span>
      </div>
    </div>
  );
}
