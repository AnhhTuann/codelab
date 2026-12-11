import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Code2,
  Flame,
  Layers,
  Plus,
  Terminal,
} from 'lucide-react';
import { ActivityChart } from '../components/ActivityChart';
import { AppLayout } from '../components/AppLayout';
import { CourseCard } from '../components/CourseCard';
import { DifficultyBadge } from '../components/DifficultyBadge';
import { ProgressBar } from '../components/ProgressBar';
import { StatCard } from '../components/StatCard';
import { useLearning } from '../context/LearningContext';
import { useRouter } from '../context/RouterContext';
import { useI18n } from '../i18n/useI18n';
import { WEEKLY_ACTIVITY } from '../data/user';
import {
  calculateCourseProgress,
  calculateWeeklyGoalPercent,
  getCourseLessonsFlat,
} from '../lib/progress';

export function DashboardPage() {
  const { navigate } = useRouter();
  const { language, t, localizeCourse, localizeLesson } = useI18n();
  const {
    courses,
    challenges,
    userName,
    enrolledCourseIds,
    savedCourseIds,
    toggleSavedCourse,
    completedLessonIds,
    lastAccessedLessonByCourse,
    challengeStatuses,
    activities,
    hoursLearned,
    weeklyTargetHours,
    dailyMinutesTarget,
    streakDays,
    goals,
    toggleGoal,
    addGoal,
  } = useLearning();

  const [newGoalTitle, setNewGoalTitle] = useState('');

  const firstName = userName.split(' ')[0] || 'Alex';
  const todayLabel = new Date().toLocaleDateString(language === 'vi' ? 'vi-VN' : 'en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const enrolledCourses = courses.filter((c) => enrolledCourseIds.includes(c.id));
  const recommendedCourses = courses.filter((c) => !enrolledCourseIds.includes(c.id)).slice(0, 3);
  const weeklyGoalPct = calculateWeeklyGoalPercent(hoursLearned, weeklyTargetHours);
  const solvedCount = Object.values(challengeStatuses).filter((s) => s === 'Completed').length;

  const primaryCourse = enrolledCourses[0] ?? courses[0];
  const primaryLessons = primaryCourse ? getCourseLessonsFlat(primaryCourse) : [];
  const lastAccessedId = primaryCourse ? lastAccessedLessonByCourse[primaryCourse.id] : undefined;
  const nextLesson =
    primaryLessons.find((l) => l.id === lastAccessedId) ??
    primaryLessons.find((l) => !completedLessonIds.includes(l.id)) ??
    primaryLessons[0];
  const primaryProgress = primaryCourse
    ? calculateCourseProgress(primaryCourse, completedLessonIds)
    : { completedCount: 0, totalCount: 0, percentage: 0 };

  const dailyChallenge =
    challenges.find((ch) => (challengeStatuses[ch.id] ?? 'Not Started') !== 'Completed') ??
    challenges[0];

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return;
    addGoal(newGoalTitle, 'This Week');
    setNewGoalTitle('');
  };

  const locPrimaryCourse = primaryCourse ? localizeCourse(primaryCourse) : null;
  const locNextLesson = nextLesson ? localizeLesson(nextLesson) : null;

  return (
    <AppLayout title={t.dashboard.title}>
      <div className="space-y-8">
        {/* Welcome Banner */}
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-slate-400">
              <Calendar className="h-3.5 w-3.5 text-[#635BFF]" aria-hidden="true" />
              <span>{todayLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{t.dashboard.dailyGoalLabel}: {dailyMinutesTarget} min</span>
            </div>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#172033] dark:text-slate-100">
              {t.dashboard.greeting}, {firstName}!
            </h2>
            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
              {t.dashboard.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/courses')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-sm font-medium text-[#172033] dark:text-slate-100 hover:border-[#635BFF] transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <span>{t.actions.exploreCatalog}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </section>

        {/* Overview KPI Grid — 5 Cards */}
        <section aria-label="Learning statistics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <StatCard
            label={t.dashboard.learningHours}
            value={`${hoursLearned} hrs`}
            helper={`${t.dashboard.weeklyGoalPrefix}: ${weeklyGoalPct}%`}
            icon={Clock}
            accent="indigo"
          />
          <StatCard
            label={t.dashboard.lessonsCompleted}
            value={completedLessonIds.length}
            helper={t.dashboard.acrossEnrolled}
            icon={CheckCircle2}
            accent="emerald"
          />
          <StatCard
            label={t.dashboard.activeCourses}
            value={enrolledCourses.length}
            helper={t.dashboard.inProgress}
            icon={Layers}
            accent="blue"
          />
          <StatCard
            label={t.dashboard.challengesSolved}
            value={solvedCount}
            helper={`${challenges.length} ${t.dashboard.availableSuffix}`}
            icon={Code2}
            accent="slate"
          />
          <StatCard
            label={t.dashboard.currentStreak}
            value={`${streakDays} days`}
            helper={t.dashboard.consistentStudy}
            icon={Flame}
            accent="indigo"
          />
        </section>

        {/* Continue Learning + Weekly Activity */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {primaryCourse && nextLesson && locPrimaryCourse && locNextLesson && (
            <section className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#635BFF] dark:text-indigo-400">
                    {t.dashboard.continueLearning}
                  </span>
                  <DifficultyBadge level={primaryCourse.difficulty} />
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-[#172033] dark:text-slate-100">
                  {locPrimaryCourse.title}
                </h3>
                <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
                  {t.dashboard.nextUp}: <span className="font-medium text-[#172033] dark:text-slate-200">{locNextLesson.title}</span> · {nextLesson.durationMinutes} min
                </p>
                <p className="mt-3 text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                  {locNextLesson.summary}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 space-y-4">
                <ProgressBar
                  value={primaryProgress.percentage}
                  label={`${primaryProgress.completedCount} / ${primaryProgress.totalCount} ${t.courses.lessonsLabel}`}
                  showPercentage
                  size="md"
                />
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate(`/learn/${primaryCourse.id}/${nextLesson.id}`)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#635BFF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5249F5] transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
                  >
                    <span>{t.actions.resumeLesson}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate(`/courses/${primaryCourse.id}`)}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-sm font-medium text-[#172033] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                  >
                    <span>{t.actions.courseSyllabus}</span>
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* Weekly Learning Activity Chart */}
          <section className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="font-display text-base font-semibold text-[#172033] dark:text-slate-100">
                {t.dashboard.weeklyActivity}
              </h3>
              <span className="text-xs text-[#64748B] dark:text-slate-400 tabular-nums">
                {t.dashboard.weeklyGoalPrefix}: {weeklyTargetHours}h
              </span>
            </div>
            <ActivityChart data={WEEKLY_ACTIVITY} />
          </section>
        </div>

        {/* Daily Challenge + Upcoming Goals + Recent Activity */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Enrolled Courses */}
          <section className="lg:col-span-8 space-y-6">
            {dailyChallenge && (
              <div className="rounded-xl border border-[#635BFF]/30 bg-white dark:bg-slate-900 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs">
                    <Terminal className="h-4 w-4 text-[#635BFF]" aria-hidden="true" />
                    <span className="font-semibold text-[#635BFF] dark:text-indigo-400">
                      {t.dashboard.dailyChallenge}
                    </span>
                    <span aria-hidden="true">·</span>
                    <DifficultyBadge level={dailyChallenge.difficulty} />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#172033] dark:text-slate-100">
                    {dailyChallenge.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 line-clamp-2">
                    {dailyChallenge.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(`/practice/${dailyChallenge.id}`)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#635BFF] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#5249F5] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                >
                  <span>{t.actions.solveChallenge}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-[#172033] dark:text-slate-100">
                  {t.dashboard.recentCourses}
                </h3>
                <button
                  type="button"
                  onClick={() => navigate('/my-learning')}
                  className="text-xs font-semibold text-[#635BFF] dark:text-indigo-400 hover:underline"
                >
                  {t.actions.viewMyLearning}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {enrolledCourses.slice(0, 4).map((course) => {
                  const prog = calculateCourseProgress(course, completedLessonIds);
                  const courseLessons = getCourseLessonsFlat(course);
                  const resumeLesson =
                    courseLessons.find((l) => !completedLessonIds.includes(l.id)) ?? courseLessons[0];
                  const locCourse = localizeCourse(course);
                  return (
                    <div
                      key={course.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-[#64748B] dark:text-slate-400">
                          <span>{course.category}</span>
                          <DifficultyBadge level={course.difficulty} />
                        </div>
                        <h4 className="mt-1.5 font-display text-base font-semibold text-[#172033] dark:text-slate-100">
                          {locCourse.title}
                        </h4>
                        {resumeLesson && (
                          <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                            {t.dashboard.nextUp}: {localizeLesson(resumeLesson).title}
                          </p>
                        )}
                      </div>
                      <div className="space-y-3">
                        <ProgressBar
                          value={prog.percentage}
                          label={`${prog.completedCount}/${prog.totalCount} ${t.courses.lessonsLabel}`}
                          showPercentage
                        />
                        {resumeLesson && (
                          <button
                            type="button"
                            onClick={() => navigate(`/learn/${course.id}/${resumeLesson.id}`)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#635BFF] dark:text-indigo-400 hover:underline"
                          >
                            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t.actions.openWorkspace}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Right Column: Goals + Recent Activity */}
          <div className="lg:col-span-4 space-y-6">
            <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-base font-semibold text-[#172033] dark:text-slate-100">
                  {t.dashboard.upcomingGoals}
                </h3>
                <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                  {t.dashboard.goalsSubtitle}
                </p>

                <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
                  {goals.map((goal) => (
                    <li key={goal.id} className="py-2.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => toggleGoal(goal.id)}
                        className="w-full flex items-start gap-2.5 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF] rounded"
                      >
                        {goal.completed ? (
                          <CheckCircle2 className="h-4 w-4 text-[#16A34A] mt-0.5 shrink-0" aria-hidden="true" />
                        ) : (
                          <Circle className="h-4 w-4 text-slate-300 dark:text-slate-600 group-hover:text-[#635BFF] mt-0.5 shrink-0" aria-hidden="true" />
                        )}
                        <div className="min-w-0">
                          <p
                            className={`text-sm font-medium leading-snug ${
                              goal.completed
                                ? 'line-through text-[#64748B] dark:text-slate-500'
                                : 'text-[#172033] dark:text-slate-200'
                            }`}
                          >
                            {goal.title}
                          </p>
                          <span className="text-[11px] text-[#64748B] dark:text-slate-400">
                            {goal.dueLabel}
                          </span>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <form onSubmit={handleAddGoal} className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                <label htmlFor="new-goal-input" className="sr-only">
                  {t.dashboard.addGoalPlaceholder}
                </label>
                <input
                  id="new-goal-input"
                  type="text"
                  value={newGoalTitle}
                  onChange={(e) => setNewGoalTitle(e.target.value)}
                  placeholder={t.dashboard.addGoalPlaceholder}
                  className="flex-1 min-w-0 rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-3 py-1.5 text-xs text-[#172033] dark:text-slate-100 placeholder:text-[#64748B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
                />
                <button
                  type="submit"
                  aria-label="Add goal"
                  className="inline-flex items-center justify-center rounded-lg bg-[#635BFF] p-2 text-white hover:bg-[#5249F5] transition-colors shrink-0"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </form>
            </section>

            {/* Recent Activity Feed */}
            <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
              <h3 className="font-display text-base font-semibold text-[#172033] dark:text-slate-100">
                {t.dashboard.recentActivity}
              </h3>
              <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
                {activities.slice(0, 4).map((act) => (
                  <li key={act.id} className="py-2.5 first:pt-0 last:pb-0 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#172033] dark:text-slate-200 truncate">
                        {act.title}
                      </p>
                      <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                        {act.context}
                      </p>
                    </div>
                    <span className="text-[11px] text-[#64748B] whitespace-nowrap">
                      {act.timestamp}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* Recommended Courses */}
        {recommendedCourses.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-[#172033] dark:text-slate-100">
                {t.dashboard.recommended}
              </h3>
              <button
                type="button"
                onClick={() => navigate('/courses')}
                className="text-xs font-semibold text-[#635BFF] dark:text-indigo-400 hover:underline"
              >
                {t.actions.browseAllCourses} ({courses.length})
              </button>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {recommendedCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  isSaved={savedCourseIds.includes(course.id)}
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
