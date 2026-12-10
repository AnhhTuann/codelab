import React, { useMemo } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Code2,
  ExternalLink,
  Flame,
  FolderKanban,
  Layers,
  Lock,
  Terminal,
} from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { ProgressBar } from '../components/ProgressBar';
import { useLearning } from '../context/LearningContext';
import { useRouter } from '../context/RouterContext';
import { computeAchievements } from '../lib/achievements';
import type { AchievementDefinition } from '../types/codelab';

const ICON_MAP: Record<AchievementDefinition['iconName'], React.ComponentType<{ className?: string }>> = {
  book: BookOpen,
  code: Code2,
  award: Award,
  flame: Flame,
  folder: FolderKanban,
  check: CheckCircle2,
  terminal: Terminal,
  layers: Layers,
};

export function AchievementsPage() {
  const { navigate } = useRouter();
  const {
    courses,
    projects,
    completedLessonIds,
    challengeStatuses,
    completedMilestoneIds,
    streakDays,
    certificates,
  } = useLearning();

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

  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <AppLayout title="Achievements">
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#172033] dark:text-slate-100">
              Learning Milestones & Certificates
            </h2>
            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
              Track verified programming milestones earned through completed lessons, challenges, and projects.
            </p>
          </div>
          <span className="text-xs font-semibold text-[#635BFF] dark:text-indigo-400 tabular-nums">
            {unlockedCount} of {achievements.length} milestones unlocked
          </span>
        </div>

        {/* Achievement Grid */}
        <section aria-label="Educational achievements" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((ach) => {
            const Icon = ICON_MAP[ach.iconName] ?? Award;
            return (
              <article
                key={ach.id}
                className={`rounded-xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                  ach.unlocked
                    ? 'border-emerald-200 dark:border-emerald-800/60 bg-white dark:bg-slate-900'
                    : 'border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 opacity-90'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${
                        ach.unlocked
                          ? 'bg-emerald-50 dark:bg-emerald-950/50 text-[#16A34A] dark:text-emerald-400'
                          : 'bg-slate-100 dark:bg-slate-800 text-[#64748B]'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {ach.unlocked ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#16A34A] dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Unlocked
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B]">
                        <Lock className="h-3 w-3" />
                        In Progress
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-sm font-semibold text-[#172033] dark:text-slate-100">
                    {ach.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                    {ach.description}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <ProgressBar
                    value={ach.progressPercent}
                    label={`${ach.currentValue}/${ach.targetValue}`}
                    showPercentage
                  />
                  {ach.unlocked && ach.unlockedAt && (
                    <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                      Achieved {ach.unlockedAt}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </section>

        {/* Certificates Section */}
        <section className="space-y-4">
          <h3 className="font-display text-lg font-semibold text-[#172033] dark:text-slate-100">
            Verified Course Certificates ({certificates.length})
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#635BFF]/10 text-[#635BFF] shrink-0">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h4 className="font-display text-sm font-semibold text-[#172033] dark:text-slate-100">
                      {cert.courseTitle}
                    </h4>
                    <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-400">
                      Issued {cert.issuedDate} · Credential{' '}
                      <span className="font-mono">{cert.credentialCode}</span>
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
    </AppLayout>
  );
}
