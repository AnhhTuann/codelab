import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import type { Chapter, Lesson } from '../types/codelab';
import { LessonCard } from './LessonCard';

interface CourseCurriculumProps {
  chapters: Chapter[];
  completedLessonIds: string[];
  activeLessonId?: string;
  compact?: boolean;
  onSelectLesson: (lesson: Lesson) => void;
}

export function CourseCurriculum({
  chapters,
  completedLessonIds,
  activeLessonId,
  compact = false,
  onSelectLesson,
}: CourseCurriculumProps) {
  const [expandedIds, setExpandedIds] = useState<string[]>(() =>
    chapters.map((ch) => ch.id)
  );

  const toggleChapter = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  let runningIndex = 0;

  return (
    <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      {chapters.map((chapter) => {
        const isExpanded = expandedIds.includes(chapter.id);
        const chapterDone = chapter.lessons.filter((l) =>
          completedLessonIds.includes(l.id)
        ).length;

        return (
          <div key={chapter.id}>
            <button
              type="button"
              onClick={() => toggleChapter(chapter.id)}
              aria-expanded={isExpanded}
              className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#635BFF]"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {isExpanded ? (
                  <ChevronDown className="h-4 w-4 text-[#64748B] shrink-0" aria-hidden="true" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-[#64748B] shrink-0" aria-hidden="true" />
                )}
                <div className="min-w-0">
                  <p className={`font-display font-semibold text-[#172033] dark:text-slate-100 truncate ${compact ? 'text-xs' : 'text-sm'}`}>
                    {chapter.title}
                  </p>
                  {!compact && (
                    <p className="text-xs text-[#64748B] dark:text-slate-400 truncate mt-0.5">
                      {chapter.description}
                    </p>
                  )}
                </div>
              </div>
              <span className="font-mono text-xs tabular-nums text-[#64748B] dark:text-slate-400 shrink-0">
                {chapterDone}/{chapter.lessons.length}
              </span>
            </button>

            {isExpanded && (
              <div className="px-2 pb-2.5 pt-1 space-y-1 bg-slate-50/40 dark:bg-slate-950/30">
                {chapter.lessons.map((lesson) => {
                  runningIndex += 1;
                  return (
                    <LessonCard
                      key={lesson.id}
                      lesson={lesson}
                      indexNumber={runningIndex}
                      completed={completedLessonIds.includes(lesson.id)}
                      active={lesson.id === activeLessonId}
                      onOpen={onSelectLesson}
                    />
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
