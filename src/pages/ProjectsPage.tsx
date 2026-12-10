import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Circle, Clock, FolderKanban, X } from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { CourseThumbnail } from '../components/CourseThumbnail';
import { DifficultyBadge } from '../components/DifficultyBadge';
import { ProgressBar } from '../components/ProgressBar';
import { useLearning } from '../context/LearningContext';
import { PROJECTS } from '../data/projects';
import type { ProjectItem } from '../types/codelab';

export function ProjectsPage() {
  const {
    startedProjectIds,
    completedMilestoneIds,
    startProject,
    toggleProjectMilestone,
  } = useLearning();

  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');

  const visibleProjects = PROJECTS.filter(
    (p) => selectedDifficulty === 'All' || p.difficulty === selectedDifficulty
  );

  const handleOpenProject = (project: ProjectItem) => {
    startProject(project.id, project.title);
    setActiveProject(project);
  };

  return (
    <AppLayout title="Projects">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#172033] dark:text-slate-100">
              Practical Project Library
            </h2>
            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
              Build real-world portfolio applications with guided milestone checklists.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 p-1 self-start">
            {['All', 'Beginner', 'Intermediate', 'Advanced'].map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setSelectedDifficulty(level)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  selectedDifficulty === level
                    ? 'bg-white dark:bg-slate-900 text-[#172033] dark:text-white shadow-xs'
                    : 'text-[#64748B] dark:text-slate-400 hover:text-[#172033] dark:hover:text-white'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => {
            const isStarted = startedProjectIds.includes(project.id);
            const doneCount = project.milestones.filter((m) =>
              completedMilestoneIds.includes(m.id)
            ).length;
            const pct = Math.round((doneCount / project.milestones.length) * 100);

            return (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
              >
                <CourseThumbnail
                  title={project.title}
                  coverImage={project.coverImage}
                  theme={project.theme}
                  codeLabel={project.category}
                  className="h-44 w-full"
                />

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#64748B] dark:text-slate-400">
                    <span className="truncate">{project.skills.join(' · ')}</span>
                    <DifficultyBadge level={project.difficulty} />
                  </div>

                  <h3 className="mt-2 font-display text-lg font-semibold text-[#172033] dark:text-slate-100">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#64748B] dark:text-slate-400 leading-relaxed flex-1">
                    {project.description}
                  </p>

                  <div className="mt-4 flex items-center gap-4 text-xs text-[#64748B] dark:text-slate-400 tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {project.estimatedHours} hrs est.
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FolderKanban className="h-3.5 w-3.5" aria-hidden="true" />
                      {project.milestones.length} milestones
                    </span>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                    {isStarted && (
                      <ProgressBar
                        value={pct}
                        label={`${doneCount}/${project.milestones.length} milestones`}
                        showPercentage
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => handleOpenProject(project)}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                        isStarted
                          ? 'bg-[#635BFF]/10 text-[#635BFF] dark:bg-[#635BFF]/20 dark:text-indigo-300 hover:bg-[#635BFF] hover:text-white'
                          : 'bg-[#635BFF] text-white hover:bg-[#5249F5]'
                      }`}
                    >
                      <span>{isStarted ? 'Continue Project' : 'Start Project'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Project Milestones Drawer/Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="w-full max-w-xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 px-6 py-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#64748B] dark:text-slate-400">
                  <span>{activeProject.category}</span>
                  <span>·</span>
                  <DifficultyBadge level={activeProject.difficulty} />
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-xl font-bold text-[#172033] dark:text-slate-100"
                >
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project guide"
                className="rounded-lg p-1.5 text-[#64748B] hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-[#F8F9FC] dark:bg-slate-950 p-4 text-xs text-[#64748B] dark:text-slate-300">
                <p className="font-semibold text-[#172033] dark:text-slate-100">
                  Starter Specification
                </p>
                <p className="mt-1">{activeProject.starterRepoSummary}</p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-[#172033] dark:text-slate-100 mb-3">
                  Build Milestones
                </h4>
                <div className="space-y-2.5">
                  {activeProject.milestones.map((m) => {
                    const done = completedMilestoneIds.includes(m.id);
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => toggleProjectMilestone(m.id)}
                        className="w-full flex items-start gap-3 rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 text-left hover:border-[#635BFF] transition-colors"
                      >
                        {done ? (
                          <CheckCircle2 className="h-5 w-5 text-[#16A34A] shrink-0 mt-0.5" aria-hidden="true" />
                        ) : (
                          <Circle className="h-5 w-5 text-slate-300 dark:text-slate-600 shrink-0 mt-0.5" aria-hidden="true" />
                        )}
                        <div>
                          <p
                            className={`text-sm font-semibold ${
                              done
                                ? 'line-through text-[#64748B]'
                                : 'text-[#172033] dark:text-slate-100'
                            }`}
                          >
                            {m.title}
                          </p>
                          <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-400">
                            {m.detail}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-slate-200 dark:border-slate-800 px-6 py-4">
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="rounded-lg bg-[#635BFF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#5249F5]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
