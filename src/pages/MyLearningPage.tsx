import React, { useMemo, useState } from 'react';
import { ArrowRight, Bookmark, BookOpen, CheckCircle2, Clock } from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { CourseThumbnail } from '../components/CourseThumbnail';
import { DifficultyBadge } from '../components/DifficultyBadge';
import { EmptyState } from '../components/EmptyState';
import { ProgressBar } from '../components/ProgressBar';
import { useLearning } from '../context/LearningContext';
import { useToast } from '../context/ToastContext';
import { useRouter } from '../context/RouterContext';
import { calculateCourseProgress, getCourseLessonsFlat } from '../lib/progress';

type LearningTab = 'in-progress' | 'completed' | 'saved';

export function MyLearningPage() {
  const { navigate } = useRouter();
  const { showToast } = useToast();
  const {
    courses,
    enrolledCourseIds,
    savedCourseIds,
    completedLessonIds,
    lastAccessedLessonByCourse,
    toggleSavedCourse,
    enrollInCourse,
  } = useLearning();

  const [tab, setTab] = useState<LearningTab>('in-progress');

  const { inProgressCourses, completedCourses, savedCourses } = useMemo(() => {
    const enrolled = courses.filter((c) => enrolledCourseIds.includes(c.id));
    const inProg = enrolled.filter((c) => calculateCourseProgress(c, completedLessonIds).percentage < 100);
    const done = enrolled.filter((c) => {
      const p = calculateCourseProgress(c, completedLessonIds);
      return p.totalCount > 0 && p.percentage === 100;
    });
    const saved = courses.filter((c) => savedCourseIds.includes(c.id));
    return { inProgressCourses: inProg, completedCourses: done, savedCourses: saved };
  }, [courses, enrolledCourseIds, savedCourseIds, completedLessonIds]);

  const activeList =
    tab === 'in-progress'
      ? inProgressCourses
      : tab === 'completed'
      ? completedCourses
      : savedCourses;

  return (
    <AppLayout title="My Learning">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#172033] dark:text-slate-100">
              My Learning Tracks
            </h2>
            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
              Resume active courses, review completed certificates, or manage saved courses.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 p-1 self-start" role="tablist" aria-label="My Learning tabs">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'in-progress'}
              onClick={() => setTab('in-progress')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                tab === 'in-progress'
                  ? 'bg-white dark:bg-slate-900 text-[#172033] dark:text-white shadow-xs'
                  : 'text-[#64748B] dark:text-slate-400 hover:text-[#172033]'
              }`}
            >
              In Progress ({inProgressCourses.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'completed'}
              onClick={() => setTab('completed')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                tab === 'completed'
                  ? 'bg-white dark:bg-slate-900 text-[#172033] dark:text-white shadow-xs'
                  : 'text-[#64748B] dark:text-slate-400 hover:text-[#172033]'
              }`}
            >
              Completed ({completedCourses.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'saved'}
              onClick={() => setTab('saved')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                tab === 'saved'
                  ? 'bg-white dark:bg-slate-900 text-[#172033] dark:text-white shadow-xs'
                  : 'text-[#64748B] dark:text-slate-400 hover:text-[#172033]'
              }`}
            >
              Saved ({savedCourses.length})
            </button>
          </div>
        </div>

        {activeList.length === 0 ? (
          <EmptyState
            title={
              tab === 'completed'
                ? 'No completed courses yet'
                : tab === 'saved'
                ? 'No saved courses yet'
                : 'No courses in progress'
            }
            description={
              tab === 'completed'
                ? 'Complete every interactive lesson in an enrolled course to see it listed here.'
                : tab === 'saved'
                ? 'Bookmark any course in the catalog to save it for later study.'
                : 'Browse our 15 structured courses to enroll and begin your first lesson.'
            }
            actionLabel="Explore Courses"
            onAction={() => navigate('/courses')}
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {activeList.map((course) => {
              const prog = calculateCourseProgress(course, completedLessonIds);
              const lessons = getCourseLessonsFlat(course);
              const lastId = lastAccessedLessonByCourse[course.id];
              const resumeLesson =
                lessons.find((l) => l.id === lastId) ??
                lessons.find((l) => !completedLessonIds.includes(l.id)) ??
                lessons[0];
              const isEnrolled = enrolledCourseIds.includes(course.id);
              const isSaved = savedCourseIds.includes(course.id);

              return (
                <article
                  key={course.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                >
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => navigate(`/courses/${course.id}`)}
                      className="block w-full text-left"
                    >
                      <CourseThumbnail
                        title={course.title}
                        coverImage={course.coverImage}
                        theme={course.coverTheme}
                        codeLabel={course.primaryLanguage.toUpperCase()}
                        className="h-40 w-full"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        toggleSavedCourse(course.id);
                        showToast(
                          isSaved ? 'Removed from Saved courses.' : 'Saved course.',
                          'info'
                        );
                      }}
                      aria-label={isSaved ? `Remove ${course.title} from saved` : `Save ${course.title}`}
                      className={`absolute top-2.5 right-2.5 rounded-lg p-1.5 border backdrop-blur-sm ${
                        isSaved
                          ? 'bg-[#635BFF] border-[#635BFF] text-white'
                          : 'bg-white/90 dark:bg-slate-900/90 border-slate-200 text-[#64748B]'
                      }`}
                    >
                      <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col p-5 space-y-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#64748B] dark:text-slate-400">
                        <span>{course.category}</span>
                        <DifficultyBadge level={course.difficulty} />
                      </div>
                      <h3 className="mt-1.5 font-display text-lg font-semibold text-[#172033] dark:text-slate-100">
                        <button
                          type="button"
                          onClick={() => navigate(`/courses/${course.id}`)}
                          className="text-left hover:text-[#635BFF]"
                        >
                          {course.title}
                        </button>
                      </h3>
                      <div className="mt-2 flex items-center gap-4 text-xs text-[#64748B] dark:text-slate-400 tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {course.estimatedHours}h
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <BookOpen className="h-3.5 w-3.5" />
                          {lessons.length} lessons
                        </span>
                      </div>
                      {resumeLesson && (
                        <p className="mt-2 text-xs text-[#64748B] dark:text-slate-400 truncate">
                          Last accessed: <span className="font-medium text-[#172033] dark:text-slate-200">{resumeLesson.title}</span>
                        </p>
                      )}
                    </div>

                    <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
                      {isEnrolled && (
                        <ProgressBar
                          value={prog.percentage}
                          label={`${prog.completedCount}/${prog.totalCount} lessons`}
                          showPercentage
                        />
                      )}

                      {tab === 'completed' ? (
                        <button
                          type="button"
                          onClick={() => navigate(`/courses/${course.id}`)}
                          className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 px-4 py-2 text-xs font-semibold text-[#16A34A] dark:text-emerald-400 hover:bg-emerald-100"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          <span>Review Course</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            if (!isEnrolled) enrollInCourse(course.id, course.title);
                            if (resumeLesson) {
                              navigate(`/learn/${course.id}/${resumeLesson.id}`);
                            } else {
                              navigate(`/courses/${course.id}`);
                            }
                          }}
                          className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5249F5] transition-colors"
                        >
                          <span>{isEnrolled ? 'Resume Lesson' : 'Enroll & Start'}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
