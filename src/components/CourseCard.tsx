import React from 'react';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import type { Course } from '../types/codelab';
import { CourseThumbnail } from './CourseThumbnail';
import { DifficultyBadge } from './DifficultyBadge';
import { ProgressBar } from './ProgressBar';

interface CourseCardProps {
  course: Course;
  enrolled?: boolean;
  progressPercent?: number;
  completedLessons?: number;
  onOpenCourse: (courseId: string) => void;
  onPrimaryAction?: (course: Course) => void;
}

export function CourseCard({
  course,
  enrolled = false,
  progressPercent = 0,
  completedLessons = 0,
  onOpenCourse,
  onPrimaryAction,
}: CourseCardProps) {
  const totalLessons = course.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all duration-200 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-sm">
      <button
        type="button"
        onClick={() => onOpenCourse(course.id)}
        className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
      >
        <CourseThumbnail
          title={course.title}
          coverImage={course.coverImage}
          theme={course.coverTheme}
          codeLabel={course.primaryLanguage.toUpperCase()}
          className="h-44 w-full"
        />
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#64748B] dark:text-slate-400">
          <span className="truncate font-medium">{course.category}</span>
          <DifficultyBadge level={course.difficulty} />
        </div>

        <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-[#172033] dark:text-slate-100">
          <button
            type="button"
            onClick={() => onOpenCourse(course.id)}
            className="text-left hover:text-[#635BFF] dark:hover:text-indigo-400 transition-colors focus:outline-none focus-visible:underline"
          >
            {course.title}
          </button>
        </h3>

        <p className="mt-1.5 text-sm text-[#64748B] dark:text-slate-400 line-clamp-2 leading-relaxed">
          {course.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#64748B] dark:text-slate-400 tabular-nums">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            {totalLessons} lessons
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {course.estimatedHours}h est.
          </span>
          <span>By {course.instructor.name}</span>
        </div>

        <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800/80">
          {enrolled ? (
            <div className="space-y-3">
              <ProgressBar
                value={progressPercent}
                label={`${completedLessons}/${totalLessons} lessons completed`}
                showPercentage
              />
              <button
                type="button"
                onClick={() => (onPrimaryAction ? onPrimaryAction(course) : onOpenCourse(course.id))}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#635BFF]/10 dark:bg-[#635BFF]/20 px-4 py-2 text-sm font-semibold text-[#635BFF] dark:text-indigo-300 hover:bg-[#635BFF] hover:text-white transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
              >
                <span>{progressPercent > 0 ? 'Continue Learning' : 'Start Course'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => (onPrimaryAction ? onPrimaryAction(course) : onOpenCourse(course.id))}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-sm font-semibold text-[#172033] dark:text-slate-100 hover:border-[#635BFF] hover:text-[#635BFF] dark:hover:text-indigo-400 transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
            >
              <span>View Curriculum</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
