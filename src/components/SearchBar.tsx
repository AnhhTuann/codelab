import React from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  className?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search...',
  label = 'Search',
  className = '',
}: SearchBarProps) {
  return (
    <div className={`relative ${className}`}>
      <label className="sr-only">{label}</label>
      <Search
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={label}
        className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 pl-9 pr-8 py-2 text-sm text-[#172033] dark:text-slate-100 placeholder:text-[#64748B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF] transition-colors"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-[#64748B] hover:text-[#172033] dark:hover:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
