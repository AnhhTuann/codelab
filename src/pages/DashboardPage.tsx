import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Layers,
  Plus,
  Target,
} from 'lucide-react';
import { ActivityChart } from '../components/ActivityChart';
import { AppLayout } from '../components/AppLayout';
import { CourseCard } from '../components/CourseCard';
import { DifficultyBadge } from '../components/DifficultyBadge';
import { ProgressBar } from '../components/ProgressBar';
import { StatCard } from '../components/StatCard';
import { useLearning } from '../context/LearningContext';
import { useRouter } from '../context/RouterContext';
import { COURSES } from '../data/courses';
import { WEEKLY_ACTIVITY } from '../data/user';
import {
  calculateCourseProgress,
  calculateWeeklyGoalPercent,
  getCourseLessonsFlat,
} from '../lib/progress';

export function DashboardPage() {
  const { navigate } = useRouter();
  const {
    userName,
    enrolledCourseIds,
    completedLessonIds,
    hoursLearned,
    weeklyTargetHours,
    goals,
    toggleGoal,
    addGoal,
  } = useLearning();

  const [newGoalTitle, setNewGoalTitle] = useState('');

  const firstName = userName.split(' ')[0] || 'Alex';
  const enrolledCourses = COURSES.filter((c) => enrolledCourseIds.includes(c.id));
  const recommendedCourses = COURSES.filter((c) => !enrolledCourseIds.includes(c.id)).slice(0, 3);
  const weeklyGoalPct = calculateWeeklyGoalPercent(hoursLearned, weeklyTargetHours);

  // Determine the primary "Continue Learning" course & next incomplete lesson
  const primaryCourse = enrolledCourses[0] ?? COURSES[0];
  const primaryLessons = getCourseLessonsFlat(primaryCourse);
  const nextLesson =
    primaryLessons.find((l) => !completedLessonIds.includes(l.id)) ?? primaryLessons[0];
  const primaryProgress = calculateCourseProgress(primaryCourse, completedLessonIds);

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return;
    addGoal(newGoalTitle, 'This Week');
    setNewGoalTitle('');
  };

  return (
    <AppLayout title="Dashboard">
      <div className="space-y-8">
        {/* Welcome Banner */}
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#172033] dark:text-slate-100">
              Good morning, {firstName}!
            </h2>
            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
              Pick up where you left off or explore new programming modules.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/courses')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-sm font-medium text-[#172033] dark:text-slate-100 hover:border-[#635BFF] transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <span>Explore Catalog</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </section>

        {/* Overview KPI Grid */}
        <section aria-label="Learning statistics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Hours Learned"
            value={`${hoursLearned} hrs`}
            helper="Across active tracks"
            icon={Clock}
            accent="indigo"
          />
          <StatCard
            label="Lessons Completed"
            value={completedLessonIds.length}
            helper="Interactive exercises finished"
            icon={CheckCircle2}
            accent="emerald"
          />
          <StatCard
            label="Active Courses"
            value={enrolledCourses.length}
            helper="Currently enrolled"
            icon={Layers}
            accent="blue"
          />
          <StatCard
            label="Weekly Goal"
            value={`${weeklyGoalPct}%`}
            helper={`${hoursLearned} of ${weeklyTargetHours} hrs target`}
            icon={Target}
            accent="slate"
          />
        </section>

        {/* Continue Learning + Weekly Activity */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Continue Learning Focal Card */}
          <section className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#635BFF] dark:text-indigo-400">
                  Continue Learning
                </span>
                <DifficultyBadge level={primaryCourse.difficulty} />
              </div>

              <h3 className="mt-2 font-display text-xl font-bold text-[#172033] dark:text-slate-100">
                {primaryCourse.title}
              </h3>
              <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
                Next up: <span className="font-medium text-[#172033] dark:text-slate-200">{nextLesson.title}</span> · {nextLesson.durationMinutes} min
              </p>
              <p className="mt-3 text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                {nextLesson.summary}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 space-y-4">
              <ProgressBar
                value={primaryProgress.percentage}
                label={`${primaryProgress.completedCount} of ${primaryProgress.totalCount} lessons completed`}
                showPercentage
                size="md"
              />
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate(`/learn/${primaryCourse.id}/${nextLesson.id}`)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#635BFF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5249F5] transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
                >
                  <span>Resume Lesson</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate(`/courses/${primaryCourse.id}`)}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-sm font-medium text-[#172033] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                >
                  <span>Course Syllabus</span>
                </button>
              </div>
            </div>
          </section>

          {/* Weekly Learning Activity Chart */}
          <section className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="font-display text-base font-semibold text-[#172033] dark:text-slate-100">
                Weekly Learning Activity
              </h3>
              <span className="text-xs text-[#64748B] dark:text-slate-400 tabular-nums">
                Goal: {weeklyTargetHours}h
              </span>
            </div>
            <ActivityChart data={WEEKLY_ACTIVITY} />
          </section>
        </div>

        {/* Recently Accessed Courses + Upcoming Goals */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="lg:col-span-8 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-[#172033] dark:text-slate-100">
                Recently Accessed Courses
              </h3>
              <button
                type="button"
                onClick={() => navigate('/my-learning')}
                className="text-xs font-semibold text-[#635BFF] dark:text-indigo-400 hover:underline"
              >
                View all enrolled
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {enrolledCourses.slice(0, 4).map((course) => {
                const prog = calculateCourseProgress(course, completedLessonIds);
                const courseLessons = getCourseLessonsFlat(course);
                const resumeLesson =
                  courseLessons.find((l) => !completedLessonIds.includes(l.id)) ?? courseLessons[0];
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
                        {course.title}
                      </h4>
                      <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                        Next: {resumeLesson.title}
                      </p>
                    </div>
                    <div className="space-y-3">
                      <ProgressBar
                        value={prog.percentage}
                        label={`${prog.completedCount}/${prog.totalCount} lessons`}
                        showPercentage
                      />
                      <button
                        type="button"
                        onClick={() => navigate(`/learn/${course.id}/${resumeLesson.id}`)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#635BFF] dark:text-indigo-400 hover:underline"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Workspace</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Upcoming Learning Goals */}
          <section className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-base font-semibold text-[#172033] dark:text-slate-100">
                Upcoming Learning Goals
              </h3>
              <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                Track weekly milestones across courses and projects.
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
                Add learning goal
              </label>
              <input
                id="new-goal-input"
                type="text"
                value={newGoalTitle}
                onChange={(e) => setNewGoalTitle(e.target.value)}
                placeholder="Add a learning goal..."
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
        </div>

        {/* Recommended Courses */}
        {recommendedCourses.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-[#172033] dark:text-slate-100">
                Recommended for You
              </h3>
              <button
                type="button"
                onClick={() => navigate('/courses')}
                className="text-xs font-semibold text-[#635BFF] dark:text-indigo-400 hover:underline"
              >
                Browse full catalog
              </button>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {recommendedCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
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
