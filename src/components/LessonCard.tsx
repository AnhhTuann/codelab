import React from 'react';
import { CheckCircle2, Circle, Play } from 'lucide-react';
import type { Lesson } from '../types/codelab';

interface LessonCardProps {
  lesson: Lesson;
  completed: boolean;
  active?: boolean;
  indexNumber?: number;
  onOpen: (lesson: Lesson) => void;
}

const KIND_LABELS: Record<string, string> = {
  lesson: 'Lesson',
  exercise: 'Exercise',
  quiz: 'Quiz',
  challenge: 'Challenge',
};

export function LessonCard({
  lesson,
  completed,
  active = false,
  indexNumber,
  onOpen,
}: LessonCardProps) {
  const kindLabel = KIND_LABELS[lesson.kind ?? 'lesson'] ?? 'Lesson';

  return (
    <button
      type="button"
      onClick={() => onOpen(lesson)}
      className={`w-full flex items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF] ${
        active
          ? 'bg-[#635BFF]/10 text-[#635BFF] dark:bg-[#635BFF]/20 dark:text-indigo-300'
          : 'hover:bg-slate-50 dark:hover:bg-slate-800/60 text-[#172033] dark:text-slate-200'
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        {completed ? (
          <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" aria-label="Completed" />
        ) : (
          <Circle className="h-4 w-4 text-slate-300 dark:text-slate-600 shrink-0" aria-label="Not completed" />
        )}
        <div className="min-w-0">
          <p className="text-sm font-medium truncate">
            {indexNumber !== undefined ? `${indexNumber}. ` : ''}
            {lesson.title}
          </p>
          <p className="text-xs text-[#64748B] dark:text-slate-400 tabular-nums">
            {kindLabel} · {lesson.durationMinutes} min
          </p>
        </div>
      </div>
      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#635BFF] dark:text-indigo-400 shrink-0">
        <Play className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">{active ? 'Active' : completed ? 'Review' : 'Start'}</span>
      </span>
    </button>
  );
}
