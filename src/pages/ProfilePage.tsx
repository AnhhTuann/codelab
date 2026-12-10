import React, { useMemo } from 'react';
import { Award, BookOpen, CheckCircle2, Clock, Code2, ExternalLink, FolderKanban } from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { ProgressBar } from '../components/ProgressBar';
import { StatCard } from '../components/StatCard';
import { useLearning } from '../context/LearningContext';
import { useRouter } from '../context/RouterContext';
import { INITIAL_USER } from '../data/user';
import { computeAchievements } from '../lib/achievements';
import { calculateCourseProgress, getCourseLessonsFlat } from '../lib/progress';

interface ProfilePageProps {
  focusSection?: 'profile' | 'achievements';
}

export function ProfilePage({ focusSection = 'profile' }: ProfilePageProps) {
  const { navigate } = useRouter();
  const {
    courses,
    projects,
    userName,
    userRole,
    userEmail,
    userBio,
    userAvatarUrl,
    learningInterests,
    enrolledCourseIds,
    completedLessonIds,
    completedMilestoneIds,
    challengeStatuses,
    streakDays,
    certificates,
    activities,
    hoursLearned,
    privacySettings,
  } = useLearning();

  const enrolledCourses = courses.filter((c) => enrolledCourseIds.includes(c.id));
  const allLessons = courses.flatMap((c) =>
    getCourseLessonsFlat(c).map((l) => ({ ...l, courseTitle: c.title }))
  );
  const completedLessonDetails = allLessons.filter((l) =>
    completedLessonIds.includes(l.id)
  );
  const solvedChallenges = Object.values(challengeStatuses).filter(
    (s) => s === 'Completed'
  ).length;

  const achievements = useMemo(
    () =>
      computeAchievements({
        completedLessonIds,
        challengeStatuses,
        completedMilestoneIds,
        courses,
        projects,
        streakDays,
      }),
    [completedLessonIds, challengeStatuses, completedMilestoneIds, courses, projects, streakDays]
  );

  const unlockedAchievements = achievements.filter((a) => a.unlocked);

  return (
    <AppLayout title={focusSection === 'achievements' ? 'Achievements & Profile' : 'Profile'}>
      <div className="space-y-8">
        {/* Profile Header Card */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <img
              src={userAvatarUrl}
              alt={userName}
              referrerPolicy="no-referrer"
              className="h-16 w-16 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
            />
            <div className="space-y-1.5">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#172033] dark:text-slate-100">
                {userName}
              </h2>
              <p className="text-sm text-[#64748B] dark:text-slate-400">
                {userRole} · {INITIAL_USER.location}
              </p>
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                Member since {INITIAL_USER.joinedDate} · {userEmail}
              </p>
              {userBio && (
                <p className="max-w-2xl pt-1 text-sm text-[#172033]/85 dark:text-slate-300 leading-relaxed">
                  {userBio}
                </p>
              )}
              {learningInterests.length > 0 && (
                <p className="pt-1 text-xs text-[#635BFF] dark:text-indigo-400 font-medium">
                  Focus areas: {learningInterests.join(' · ')}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/settings')}
            className="rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#172033] dark:text-slate-200 hover:border-[#635BFF] transition-colors self-start whitespace-nowrap"
          >
            Edit Profile & Settings
          </button>
        </section>

        {/* Stats Summary */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total Hours Learned"
            value={`${hoursLearned} hrs`}
            icon={Clock}
            accent="indigo"
          />
          <StatCard
            label="Lessons Completed"
            value={completedLessonIds.length}
            icon={CheckCircle2}
            accent="emerald"
          />
          <StatCard
            label="Challenges Solved"
            value={solvedChallenges}
            icon={Code2}
            accent="blue"
          />
          <StatCard
            label="Achievements Unlocked"
            value={unlockedAchievements.length}
            icon={Award}
            accent="slate"
          />
        </section>

        {/* Achievement Showcase + Certificates */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-[#172033] dark:text-slate-100">
                Achievement Showcase
              </h3>
              <button
                type="button"
                onClick={() => navigate('/achievements')}
                className="text-xs font-semibold text-[#635BFF] dark:text-indigo-400 hover:underline"
              >
                View all
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {unlockedAchievements.slice(0, 4).map((ach) => (
                <div
                  key={ach.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#16A34A] dark:text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{ach.title}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                    {ach.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-6 space-y-4">
            <h3 className="font-display text-lg font-semibold text-[#172033] dark:text-slate-100">
              Certificates
            </h3>
            <div className="space-y-3">
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#635BFF]/10 text-[#635BFF] shrink-0">
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="font-display text-sm font-semibold text-[#172033] dark:text-slate-100">
                        {cert.courseTitle}
                      </h4>
                      <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-400">
                        Issued {cert.issuedDate} · <span className="font-mono">{cert.credentialCode}</span>
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/courses/${cert.courseId}`)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#635BFF] dark:text-indigo-400 hover:underline whitespace-nowrap"
                  >
                    <span>Course</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Enrolled Courses + Recent Activity */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="lg:col-span-6 space-y-4">
            <h3 className="font-display text-lg font-semibold text-[#172033] dark:text-slate-100">
              Enrolled Courses ({enrolledCourses.length})
            </h3>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
              {enrolledCourses.map((course) => {
                const prog = calculateCourseProgress(course, completedLessonIds);
                return (
                  <div key={course.id} className="p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => navigate(`/courses/${course.id}`)}
                        className="font-display text-sm font-semibold text-[#172033] dark:text-slate-100 hover:text-[#635BFF] text-left"
                      >
                        {course.title}
                      </button>
                      <span className="text-xs font-mono tabular-nums text-[#64748B] dark:text-slate-400">
                        {prog.completedCount}/{prog.totalCount}
                      </span>
                    </div>
                    <ProgressBar value={prog.percentage} showPercentage />
                  </div>
                );
              })}
            </div>
          </section>

          <section className="lg:col-span-6 space-y-4">
            <h3 className="font-display text-lg font-semibold text-[#172033] dark:text-slate-100">
              Completed Lessons ({completedLessonDetails.length})
            </h3>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800 max-h-80 overflow-y-auto">
              {completedLessonDetails.map((lesson) => (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => navigate(`/learn/${lesson.courseId}/${lesson.id}`)}
                  className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#172033] dark:text-slate-100 truncate">
                        {lesson.title}
                      </p>
                      <p className="text-xs text-[#64748B] dark:text-slate-400 truncate">
                        {lesson.courseTitle}
                      </p>
                    </div>
                  </div>
                  <BookOpen className="h-3.5 w-3.5 text-[#64748B] shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>
          </section>
        </div>

        {privacySettings.showActivityFeed && (
          <section className="space-y-4">
            <h3 className="font-display text-lg font-semibold text-[#172033] dark:text-slate-100 flex items-center gap-2">
              <FolderKanban className="h-4 w-4 text-[#635BFF]" />
              <span>Recent Activity</span>
            </h3>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
              {activities.slice(0, 6).map((act) => (
                <div key={act.id} className="px-4 py-3 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-[#172033] dark:text-slate-100">
                      {act.title}
                    </p>
                    <p className="text-xs text-[#64748B] dark:text-slate-400">
                      {act.context}
                    </p>
                  </div>
                  <span className="text-xs text-[#64748B] dark:text-slate-400 whitespace-nowrap">
                    {act.timestamp}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </AppLayout>
  );
}
