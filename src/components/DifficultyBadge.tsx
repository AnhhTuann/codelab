import React from 'react';
import type { ChallengeDifficulty, Difficulty } from '../types/codelab';

interface DifficultyBadgeProps {
  level: Difficulty | ChallengeDifficulty;
}

const LEVEL_STYLES: Record<Difficulty | ChallengeDifficulty, { dot: string; text: string }> = {
  Beginner: { dot: 'bg-[#16A34A]', text: 'text-[#15803D] dark:text-emerald-400' },
  Easy: { dot: 'bg-[#16A34A]', text: 'text-[#15803D] dark:text-emerald-400' },
  Intermediate: { dot: 'bg-[#3B82F6]', text: 'text-[#2563EB] dark:text-blue-400' },
  Medium: { dot: 'bg-[#D97706]', text: 'text-[#B45309] dark:text-amber-400' },
  Advanced: { dot: 'bg-[#635BFF]', text: 'text-[#635BFF] dark:text-indigo-400' },
  Hard: { dot: 'bg-[#DC2626]', text: 'text-[#DC2626] dark:text-red-400' },
};

export function DifficultyBadge({ level }: DifficultyBadgeProps) {
  const style = LEVEL_STYLES[level];
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap ${style.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${style.dot}`} aria-hidden="true" />
      <span>{level}</span>
    </span>
  );
}
