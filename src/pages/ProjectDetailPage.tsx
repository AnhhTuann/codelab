import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  FolderKanban,
  ListChecks,
} from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { CodeEditor } from '../components/CodeEditor';
import { DifficultyBadge } from '../components/DifficultyBadge';
import { EmptyState } from '../components/EmptyState';
import { ProgressBar } from '../components/ProgressBar';
import { TerminalPanel, type TerminalTab } from '../components/TerminalPanel';
import { useLearning } from '../context/LearningContext';
import { useToast } from '../context/ToastContext';
import { useRouter } from '../context/RouterContext';
import { useI18n } from '../i18n/useI18n';
import { executeCodeAsync } from '../lib/codeRunner';
import type { ExecutionResult } from '../types/codelab';

interface ProjectDetailPageProps {
  projectId: string;
}

export function ProjectDetailPage({ projectId }: ProjectDetailPageProps) {
  const { navigate } = useRouter();
  const { showToast } = useToast();
  const { t } = useI18n();
  const {
    projects,
    startedProjectIds,
    completedMilestoneIds,
    savedProjectCode,
    saveProjectCode,
    startProject,
    toggleProjectMilestone,
    editorFontSize,
  } = useLearning();

  const project = projects.find((p) => p.id === projectId);

  const [code, setCode] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [terminalTab, setTerminalTab] = useState<TerminalTab>('console');

  useEffect(() => {
    if (!project) return;
    if (!startedProjectIds.includes(project.id)) {
      startProject(project.id, project.title);
    }
    setCode(savedProjectCode[project.id] ?? project.starterCode);
    setResult(null);
    setTerminalTab(project.starterCodeLanguage === 'html' || project.starterCodeLanguage === 'css' ? 'preview' : 'console');
  }, [project?.id]);

  if (!project) {
    return (
      <AppLayout title={t.errors.projectNotFoundTitle}>
        <EmptyState
          title={t.errors.projectNotFoundTitle}
          description={t.errors.projectNotFoundDesc}
          actionLabel={t.actions.backToProjects}
          onAction={() => navigate('/projects')}
        />
      </AppLayout>
    );
  }

  const doneCount = project.milestones.filter((m) => completedMilestoneIds.includes(m.id)).length;
  const pct =
    project.milestones.length > 0
      ? Math.round((doneCount / project.milestones.length) * 100)
      : 0;

  const handleRunStarter = async () => {
    setIsRunning(true);
    try {
      const res = await executeCodeAsync(code, project.starterCodeLanguage, []);
      setResult(res);
      setTerminalTab(res.htmlPreview ? 'preview' : 'console');
    } catch (err) {
      const message = err instanceof Error ? err.message : t.errors.unexpectedRunnerError;
      setResult({
        success: false,
        stdout: [],
        stderr: message,
        errorType: 'runtime',
        diagnostics: [{ line: 1, message, severity: 'error' }],
        executionTimeMs: 0,
        executionMode: 'validation-error',
        runtimeLabel: 'Execution Error',
        isSimulated: false,
        testResults: [],
      });
      setTerminalTab('console');
      showToast(t.errors.unexpectedRunnerError, 'error');
    } finally {
      setIsRunning(false);
    }
  };

  const handleReset = () => {
    setCode(project.starterCode);
    saveProjectCode(project.id, project.starterCode);
    setResult(null);
  };

  return (
    <AppLayout title={project.title}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('/projects')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-slate-400 hover:text-[#172033] dark:hover:text-slate-100"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.actions.backToProjects}</span>
          </button>

          <div className="flex items-center gap-3 text-xs text-[#64748B] dark:text-slate-400">
            <span>{project.category}</span>
            <span>·</span>
            <DifficultyBadge level={project.difficulty} />
            <span>·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock className="h-3.5 w-3.5" />
              {project.estimatedHours} hrs
            </span>
          </div>
        </div>

        {/* Project Hero Summary */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#635BFF] dark:text-indigo-400">
                Guided Portfolio Project · {project.skills.join(' · ')}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#172033] dark:text-slate-100">
                {project.title}
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 leading-relaxed">
                {project.overview}
              </p>
            </div>

            <div className="lg:w-72 shrink-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8F9FC] dark:bg-slate-950 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-[#172033] dark:text-slate-100">
                <span className="inline-flex items-center gap-1.5">
                  <FolderKanban className="h-4 w-4 text-[#635BFF]" />
                  Build Progress
                </span>
                <span className="font-mono">{pct}%</span>
              </div>
              <ProgressBar
                value={pct}
                label={`${doneCount} of ${project.milestones.length} milestones`}
              />
              <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                {project.starterRepoSummary}
              </p>
            </div>
          </div>
        </section>

        {/* Two-column Builder Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          {/* Left: Objectives, Requirements, Milestones, Resources */}
          <div className="lg:col-span-6 space-y-6">
            <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
              <div>
                <h3 className="font-display text-base font-semibold text-[#172033] dark:text-slate-100">
                  Learning Objectives
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-[#64748B] dark:text-slate-300">
                  {project.objectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#16A34A] mt-0.5 shrink-0" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-semibold text-[#172033] dark:text-slate-100">
                    Prerequisites
                  </h4>
                  <ul className="mt-2 space-y-1 text-xs text-[#64748B] dark:text-slate-400">
                    {project.prerequisites.map((pre, i) => (
                      <li key={i}>· {pre}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-[#172033] dark:text-slate-100">
                    Deliverables
                  </h4>
                  <ul className="mt-2 space-y-1 text-xs text-[#64748B] dark:text-slate-400">
                    {project.deliverables.map((del, i) => (
                      <li key={i}>· {del}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-xs font-semibold text-[#172033] dark:text-slate-100">
                  Technical Requirements
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs text-[#64748B] dark:text-slate-300">
                  {project.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <ListChecks className="h-3.5 w-3.5 text-[#635BFF] mt-0.5 shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Interactive Milestones Checklist */}
            <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-semibold text-[#172033] dark:text-slate-100">
                  Build Milestones
                </h3>
                <span className="text-xs font-mono text-[#64748B]">
                  {doneCount}/{project.milestones.length} completed
                </span>
              </div>

              <div className="space-y-3">
                {project.milestones.map((m, idx) => {
                  const done = completedMilestoneIds.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        toggleProjectMilestone(m.id);
                        showToast(
                          done ? `Reopened milestone "${m.title}".` : `Completed "${m.title}"!`,
                          done ? 'info' : 'success'
                        );
                      }}
                      className={`w-full flex items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                        done
                          ? 'border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/40 dark:bg-emerald-950/20'
                          : 'border-slate-200 dark:border-slate-800 hover:border-[#635BFF]'
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="h-5 w-5 text-[#16A34A] shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <Circle className="h-5 w-5 text-slate-300 dark:text-slate-600 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-sm font-semibold ${
                            done ? 'line-through text-[#64748B]' : 'text-[#172033] dark:text-slate-100'
                          }`}
                        >
                          {idx + 1}. {m.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-400">
                          {m.detail}
                        </p>
                        {m.subtasks.length > 0 && (
                          <ul className="mt-2 space-y-1 text-[11px] text-[#64748B] dark:text-slate-400">
                            {m.subtasks.map((sub, sIdx) => (
                              <li key={sIdx}>· {sub}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Linked Resources */}
            {project.resources.length > 0 && (
              <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
                <h3 className="font-display text-sm font-semibold text-[#172033] dark:text-slate-100">
                  Recommended Review Resources
                </h3>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {project.resources.map((res, idx) => (
                    <div key={idx} className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <BookOpen className="h-4 w-4 text-[#635BFF] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#172033] dark:text-slate-100 truncate">
                            {res.label}
                          </p>
                          <p className="text-[11px] text-[#64748B] dark:text-slate-400 truncate">
                            {res.note}
                          </p>
                        </div>
                      </div>
                      {res.courseId && (
                        <button
                          type="button"
                          onClick={() => navigate(`/courses/${res.courseId}`)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#635BFF] dark:text-indigo-400 hover:underline whitespace-nowrap"
                        >
                          <span>Course</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right: Starter Code Sandbox & Preview */}
          <div className="lg:col-span-6 space-y-3">
            <CodeEditor
              code={code}
              onChange={(next) => {
                setCode(next);
                saveProjectCode(project.id, next);
              }}
              language={project.starterCodeLanguage}
              onRun={handleRunStarter}
              onReset={handleReset}
              isRunning={isRunning}
              fontSize={editorFontSize}
              diagnostics={result?.diagnostics}
              labels={{
                copy: t.actions.copy,
                copied: t.actions.copied,
                reset: t.actions.reset,
                runCode: t.actions.runCode,
              }}
            />
            <TerminalPanel
              result={result}
              activeTab={terminalTab}
              onTabChange={setTerminalTab}
            />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
