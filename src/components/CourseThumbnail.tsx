import React, { useId, useState } from 'react';
import type { Course } from '../types/codelab';

interface CourseThumbnailProps {
  title: string;
  coverImage?: string;
  theme: Course['coverTheme'];
  codeLabel?: string;
  className?: string;
}

const THEME_STYLES: Record<
  Course['coverTheme'],
  { bg: string; grid: string; accent: string; secondary: string }
> = {
  indigo: {
    bg: 'bg-[#172033]',
    grid: 'stroke-[#635BFF]/25',
    accent: 'text-[#A5B4FC]',
    secondary: 'fill-[#635BFF]',
  },
  blue: {
    bg: 'bg-[#0F172A]',
    grid: 'stroke-[#3B82F6]/25',
    accent: 'text-[#93C5FD]',
    secondary: 'fill-[#3B82F6]',
  },
  emerald: {
    bg: 'bg-[#0F241D]',
    grid: 'stroke-[#16A34A]/25',
    accent: 'text-[#86EFAC]',
    secondary: 'fill-[#16A34A]',
  },
  slate: {
    bg: 'bg-[#1E293B]',
    grid: 'stroke-slate-400/20',
    accent: 'text-slate-200',
    secondary: 'fill-slate-400',
  },
  violet: {
    bg: 'bg-[#1E1B4B]',
    grid: 'stroke-[#8B5CF6]/25',
    accent: 'text-[#C4B5FD]',
    secondary: 'fill-[#8B5CF6]',
  },
  amber: {
    bg: 'bg-[#1C1917]',
    grid: 'stroke-[#F59E0B]/25',
    accent: 'text-[#FCD34D]',
    secondary: 'fill-[#F59E0B]',
  },
};

export function CourseThumbnail({
  title,
  coverImage,
  theme,
  codeLabel,
  className = 'h-40 w-full',
}: CourseThumbnailProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const patternId = useId();
  const style = THEME_STYLES[theme] ?? THEME_STYLES.indigo;

  if (coverImage && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-slate-100 dark:bg-slate-800 ${className}`}>
        <img
          src={coverImage}
          alt={title}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${style.bg} ${className} flex items-center justify-center`}
      aria-label={title}
    >
      <svg
        viewBox="0 0 320 180"
        className="absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id={patternId} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" className={style.grid} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="320" height="180" fill={`url(#${patternId})`} />
        <rect
          x="52"
          y="36"
          width="216"
          height="108"
          rx="10"
          className="stroke-white/15 fill-white/[0.04]"
          strokeWidth="1.2"
        />
        <circle cx="72" cy="54" r="4" className={style.secondary} opacity="0.85" />
        <circle cx="86" cy="54" r="4" className="fill-white/25" />
        <circle cx="100" cy="54" r="4" className="fill-white/25" />
        <rect x="72" y="74" width="94" height="8" rx="4" className={style.secondary} opacity="0.7" />
        <rect x="72" y="92" width="142" height="6" rx="3" className="fill-white/20" />
        <rect x="72" y="108" width="114" height="6" rx="3" className="fill-white/15" />
      </svg>
      {codeLabel && (
        <span
          className={`relative z-10 font-mono text-xs font-semibold tracking-wider uppercase px-2.5 py-1 rounded-md bg-black/35 border border-white/10 ${style.accent}`}
        >
          {codeLabel}
        </span>
      )}
    </div>
  );
}
