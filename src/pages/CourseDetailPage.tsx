import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  User,
} from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { CourseCurriculum } from '../components/CourseCurriculum';
import { CourseThumbnail } from '../components/CourseThumbnail';
import { DifficultyBadge } from '../components/DifficultyBadge';
import { EmptyState } from '../components/EmptyState';
import { ProgressBar } from '../components/ProgressBar';
import { useLearning } from '../context/LearningContext';
import { useRouter } from '../context/RouterContext';
import { COURSES } from '../data/courses';
import { calculateCourseProgress, getCourseLessonsFlat } from '../lib/progress';

interface CourseDetailPageProps {
  courseId: string;
}

export function CourseDetailPage({ courseId }: CourseDetailPageProps) {
  const { navigate } = useRouter();
  const { enrolledCourseIds, completedLessonIds, enrollInCourse } = useLearning();

  const course = COURSES.find((c) => c.id === courseId);

  if (!course) {
    return (
      <AppLayout title="Course Not Found">
        <EmptyState
          title="Course not found"
          description="The course you are looking for may have moved or is no longer available."
          actionLabel="Back to Courses"
          onAction={() => navigate('/courses')}
        />
      </AppLayout>
    );
  }

  const isEnrolled = enrolledCourseIds.includes(course.id);
  const progress = calculateCourseProgress(course, completedLessonIds);
  const allLessons = getCourseLessonsFlat(course);
  const nextLesson =
    allLessons.find((l) => !completedLessonIds.includes(l.id)) ?? allLessons[0];

  const handlePrimaryCta = () => {
    if (!isEnrolled) {
      enrollInCourse(course.id, course.title);
    }
    if (nextLesson) {
      navigate(`/learn/${course.id}/${nextLesson.id}`);
    }
  };

  return (
    <AppLayout title={course.title}>
      <div className="space-y-8">
        <div>
          <button
            type="button"
            onClick={() => navigate('/courses')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-slate-400 hover:text-[#172033] dark:hover:text-slate-100"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Course Catalog</span>
          </button>
        </div>

        {/* Hero Overview Card */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B] dark:text-slate-400">
                  <span className="font-semibold text-[#635BFF] dark:text-indigo-400">
                    {course.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <DifficultyBadge level={course.difficulty} />
                </div>

                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#172033] dark:text-slate-100">
                  {course.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#64748B] dark:text-slate-400 leading-relaxed">
                  {course.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#64748B] dark:text-slate-400 tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <User className="h-4 w-4" aria-hidden="true" />
                    {course.instructor.name} ({course.instructor.role})
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    {allLessons.length} lessons
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    {course.estimatedHours} hours
                  </span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex-1 max-w-xs">
                  <ProgressBar
                    value={progress.percentage}
                    label={
                      isEnrolled
                        ? `${progress.completedCount} of ${progress.totalCount} lessons completed`
                        : 'Not enrolled yet'
                    }
                    showPercentage={isEnrolled}
                    size="md"
                  />
                </div>
                <div className="flex items-center gap-3">
                  {!isEnrolled && (
                    <button
                      type="button"
                      onClick={() => enrollInCourse(course.id, course.title)}
                      className="rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-[#172033] dark:text-slate-100 hover:border-[#635BFF] transition-colors whitespace-nowrap"
                    >
                      Enroll Free
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handlePrimaryCta}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#635BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5249F5] transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
                  >
                    <span>
                      {isEnrolled
                        ? progress.completedCount > 0
                          ? 'Continue Learning'
                          : 'Start First Lesson'
                        : 'Enroll & Start Learning'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800">
              <CourseThumbnail
                title={course.title}
                coverImage={course.coverImage}
                theme={course.coverTheme}
                codeLabel={course.primaryLanguage.toUpperCase()}
                className="h-56 lg:h-full w-full"
              />
            </div>
          </div>
        </section>

        {/* Objectives & Curriculum */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <section className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 self-start">
            <h3 className="font-display text-base font-semibold text-[#172033] dark:text-slate-100">
              What You Will Learn
            </h3>
            <ul className="mt-4 space-y-3">
              {course.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#64748B] dark:text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-[#16A34A] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="lg:col-span-8 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-[#172033] dark:text-slate-100">
                Course Curriculum
              </h3>
              <span className="text-xs text-[#64748B] dark:text-slate-400 tabular-nums">
                {course.chapters.length} chapters · {allLessons.length} lessons
              </span>
            </div>

            <CourseCurriculum
              chapters={course.chapters}
              completedLessonIds={completedLessonIds}
              onSelectLesson={(lesson) => {
                if (!isEnrolled) enrollInCourse(course.id, course.title);
                navigate(`/learn/${course.id}/${lesson.id}`);
              }}
            />
          </section>
        </div>
      </div>
    </AppLayout>
  );
}
