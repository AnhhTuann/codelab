import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md';
  onClick?: () => void;
}

export function BrandLogo({ size = 'md', onClick }: BrandLogoProps) {
  const iconSize = size === 'sm' ? 'h-7 w-7' : 'h-8 w-8';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <a
      href="/"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF] rounded-lg"
    >
      <span
        className={`${iconSize} inline-flex items-center justify-center rounded-lg bg-[#635BFF] text-white shrink-0`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M8 9l-3 3 3 3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 9l3 3-3 3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13 6l-2 12" strokeLinecap="round" />
        </svg>
      </span>
      <span className={`${textSize} font-display font-bold tracking-tight text-[#172033] dark:text-slate-100`}>
        CodeLab
      </span>
    </a>
  );
}
