import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  FolderKanban,
  Layers,
  User,
  Users,
} from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { CourseCard } from '../components/CourseCard';
import { CourseCurriculum } from '../components/CourseCurriculum';
import { CourseThumbnail } from '../components/CourseThumbnail';
import { DifficultyBadge } from '../components/DifficultyBadge';
import { EmptyState } from '../components/EmptyState';
import { ProgressBar } from '../components/ProgressBar';
import { useLearning } from '../context/LearningContext';
import { useToast } from '../context/ToastContext';
import { useRouter } from '../context/RouterContext';
import { useI18n } from '../i18n/useI18n';
import { calculateCourseProgress, getCourseLessonsFlat } from '../lib/progress';

interface CourseDetailPageProps {
  courseId: string;
}

export function CourseDetailPage({ courseId }: CourseDetailPageProps) {
  const { navigate } = useRouter();
  const { showToast } = useToast();
  const { t, localizeCourse } = useI18n();
  const {
    courses,
    projects,
    enrolledCourseIds,
    savedCourseIds,
    completedLessonIds,
    enrollInCourse,
    toggleSavedCourse,
  } = useLearning();

  const course = courses.find((c) => c.id === courseId);

  if (!course) {
    return (
      <AppLayout title={t.errors.courseNotFoundTitle}>
        <EmptyState
          title={t.errors.courseNotFoundTitle}
          description={t.errors.courseNotFoundDesc}
          actionLabel={t.actions.returnToCourses}
          onAction={() => navigate('/courses')}
        />
      </AppLayout>
    );
  }

  const locCourse = localizeCourse(course);
  const isEnrolled = enrolledCourseIds.includes(course.id);
  const isSaved = savedCourseIds.includes(course.id);
  const progress = calculateCourseProgress(course, completedLessonIds);
  const allLessons = getCourseLessonsFlat(course);
  const nextLesson =
    allLessons.find((l) => !completedLessonIds.includes(l.id)) ?? allLessons[0];

  const courseProjects = projects.filter((p) => course.projectIds?.includes(p.id));
  const relatedCourses = courses.filter(
    (c) => c.id !== course.id && (course.relatedCourseIds?.includes(c.id) || c.category === course.category)
  ).slice(0, 3);

  const handlePrimaryCta = () => {
    if (!isEnrolled) {
      enrollInCourse(course.id, course.title);
      showToast(`Enrolled in ${course.title}.`, 'success');
    }
    if (nextLesson) {
      navigate(`/learn/${course.id}/${nextLesson.id}`);
    }
  };

  return (
    <AppLayout title={locCourse.title}>
      <div className="space-y-8">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/courses')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-slate-400 hover:text-[#172033] dark:hover:text-slate-100"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.actions.returnToCourses}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              toggleSavedCourse(course.id);
              showToast(
                isSaved ? 'Removed from Saved courses.' : 'Saved course for later.',
                'info'
              );
            }}
            aria-pressed={isSaved}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-medium text-[#172033] dark:text-slate-200 hover:border-[#635BFF] transition-colors"
          >
            <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-[#635BFF] text-[#635BFF]' : ''}`} />
            <span>{isSaved ? 'Saved' : 'Save Course'}</span>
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
                  <span className="font-mono uppercase">{course.primaryLanguage}</span>
                  <span aria-hidden="true">·</span>
                  <DifficultyBadge level={course.difficulty} />
                </div>

                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#172033] dark:text-slate-100">
                  {locCourse.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#64748B] dark:text-slate-400 leading-relaxed">
                  {locCourse.shortDescription}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#64748B] dark:text-slate-400 tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <User className="h-4 w-4" aria-hidden="true" />
                    {course.instructor.name} ({course.instructor.role})
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    {allLessons.length} {t.courses.lessonsLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    {course.estimatedHours} hours
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-4 w-4" aria-hidden="true" />
                    {course.enrollmentCount.toLocaleString()} learners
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
                      onClick={() => {
                        enrollInCourse(course.id, course.title);
                        showToast(`Enrolled in ${course.title}.`, 'success');
                      }}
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
                        ? t.courses.continueCourse
                        : t.courses.enrollNow}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800">
              <CourseThumbnail
                title={locCourse.title}
                coverImage={course.coverImage}
                theme={course.coverTheme}
                codeLabel={course.primaryLanguage.toUpperCase()}
                className="h-56 lg:h-full w-full"
              />
            </div>
          </div>
        </section>

        {/* Objectives, Prerequisites, Skills & Curriculum */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5 self-start">
            <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
              <h3 className="font-display text-base font-semibold text-[#172033] dark:text-slate-100">
                {t.courses.objectives}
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

            <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
              <div>
                <h3 className="font-display text-sm font-semibold text-[#172033] dark:text-slate-100">
                  {t.courses.prerequisites}
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs text-[#64748B] dark:text-slate-400">
                  {course.prerequisites.map((pre, idx) => (
                    <li key={idx}>· {pre}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <h3 className="font-display text-sm font-semibold text-[#172033] dark:text-slate-100 flex items-center gap-1.5">
                  <Layers className="h-4 w-4 text-[#635BFF]" />
                  <span>{t.courses.skillsGained}</span>
                </h3>
                <p className="mt-2 text-xs text-[#64748B] dark:text-slate-300 leading-relaxed">
                  {course.skillsGained.join(' · ')}
                </p>
              </div>
            </section>
          </div>

          <section className="lg:col-span-8 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-[#172033] dark:text-slate-100">
                {t.courses.curriculum}
              </h3>
              <span className="text-xs text-[#64748B] dark:text-slate-400 tabular-nums">
                {course.chapters.length} modules · {allLessons.length} {t.courses.lessonsLabel}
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

        {/* Course Projects */}
        {courseProjects.length > 0 && (
          <section className="space-y-4">
            <h3 className="font-display text-lg font-semibold text-[#172033] dark:text-slate-100">
              Guided Course Projects
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {courseProjects.map((project) => (
                <div
                  key={project.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-[#64748B] dark:text-slate-400">
                      <FolderKanban className="h-3.5 w-3.5 text-[#635BFF]" />
                      <span>{project.category}</span>
                      <span>·</span>
                      <span>{project.estimatedHours}h</span>
                    </div>
                    <h4 className="font-display text-base font-semibold text-[#172033] dark:text-slate-100">
                      {project.title}
                    </h4>
                    <p className="text-xs text-[#64748B] dark:text-slate-400">
                      {project.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/projects/${project.id}`)}
                    className="rounded-lg bg-[#635BFF]/10 text-[#635BFF] dark:text-indigo-300 px-3 py-1.5 text-xs font-semibold hover:bg-[#635BFF] hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    Open Project
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Courses */}
        {relatedCourses.length > 0 && (
          <section className="space-y-4">
            <h3 className="font-display text-lg font-semibold text-[#172033] dark:text-slate-100">
              Related Courses
            </h3>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedCourses.map((rc) => (
                <CourseCard
                  key={rc.id}
                  course={rc}
                  enrolled={enrolledCourseIds.includes(rc.id)}
                  isSaved={savedCourseIds.includes(rc.id)}
                  onToggleSave={toggleSavedCourse}
                  onOpenCourse={(id) => navigate(`/courses/${id}`)}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </AppLayout>
  );
}
