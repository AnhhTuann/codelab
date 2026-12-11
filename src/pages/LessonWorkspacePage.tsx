import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Lightbulb,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { CodeEditor } from '../components/CodeEditor';
import { CourseCurriculum } from '../components/CourseCurriculum';
import { EmptyState } from '../components/EmptyState';
import { ExerciseCard } from '../components/ExerciseCard';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { LessonDiagram } from '../components/LessonDiagram';
import { ProgressBar } from '../components/ProgressBar';
import { TerminalPanel, type TerminalTab } from '../components/TerminalPanel';
import { useLearning } from '../context/LearningContext';
import { useToast } from '../context/ToastContext';
import { useRouter } from '../context/RouterContext';
import { useI18n } from '../i18n/useI18n';
import { executeCodeAsync } from '../lib/codeRunner';
import {
  calculateCourseProgress,
  getAdjacentLessons,
  getCourseLessonsFlat,
} from '../lib/progress';
import type { ExecutionResult, ProgrammingLanguage } from '../types/codelab';

interface LessonWorkspacePageProps {
  courseId: string;
  lessonId: string;
}

export function LessonWorkspacePage({
  courseId,
  lessonId,
}: LessonWorkspacePageProps) {
  const { navigate } = useRouter();
  const { showToast } = useToast();
  const { t, localizeCourse, localizeLesson } = useI18n();
  const {
    courses,
    completedLessonIds,
    savedLessonCode,
    saveLessonCode,
    setLastAccessedLesson,
    setLessonCompleted,
    toggleLessonCompleted,
    enrollInCourse,
    enrolledCourseIds,
    editorFontSize,
    resolvedTheme,
    toggleTheme,
  } = useLearning();

  const course = courses.find((c) => c.id === courseId);
  const allLessons = course ? getCourseLessonsFlat(course) : [];
  const lesson = lessonId
    ? allLessons.find((l) => l.id === lessonId)
    : allLessons[0];

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobilePane, setMobilePane] = useState<'lesson' | 'editor' | 'curriculum'>('lesson');
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState<ProgrammingLanguage>('python');
  const [revealedHintsCount, setRevealedHintsCount] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [terminalTab, setTerminalTab] = useState<TerminalTab>('console');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [submissionBanner, setSubmissionBanner] = useState<'passed' | 'failed' | null>(null);

  useEffect(() => {
    if (!course || !lesson) return;
    if (!enrolledCourseIds.includes(course.id)) {
      enrollInCourse(course.id, course.title);
    }
    setLastAccessedLesson(course.id, lesson.id);
    const stored = savedLessonCode[lesson.id];
    setCode(stored ?? lesson.exercise.starterCode);
    setLanguage(lesson.exercise.language);
    setRevealedHintsCount(0);
    setResult(null);
    setSubmissionBanner(null);
    setTerminalTab('console');
  }, [course?.id, lesson?.id]);

  if (!course || !lesson) {
    return (
      <div className="min-h-screen bg-[#F8F9FC] dark:bg-[#0B1120] p-8 flex items-center justify-center">
        <div className="max-w-lg w-full">
          <EmptyState
            title={!course ? t.errors.courseNotFoundTitle : t.errors.lessonNotFoundTitle}
            description={!course ? t.errors.courseNotFoundDesc : t.errors.lessonNotFoundDesc}
            actionLabel={t.actions.returnToCourses}
            onAction={() => navigate(course ? `/courses/${course.id}` : '/courses')}
          />
        </div>
      </div>
    );
  }

  const locCourse = localizeCourse(course);
  const locLesson = localizeLesson(lesson);
  const hintsList =
    lesson.exercise.hints && lesson.exercise.hints.length > 0
      ? lesson.exercise.hints
      : [lesson.exercise.hint];
  const hintVisible = revealedHintsCount > 0;

  const isCompleted = completedLessonIds.includes(lesson.id);
  const progress = calculateCourseProgress(course, completedLessonIds);
  const { previous, next, currentIndex, total } = getAdjacentLessons(course, lesson.id);

  const handleCodeChange = (nextCode: string) => {
    setCode(nextCode);
    saveLessonCode(lesson.id, nextCode);
  };

  const buildErrorFallbackResult = (err: unknown): ExecutionResult => {
    const message = err instanceof Error ? err.message : t.errors.unexpectedRunnerError;
    return {
      success: false,
      stdout: [],
      stderr: message,
      errorType: 'runtime',
      diagnostics: [{ line: 1, message, severity: 'error' }],
      executionTimeMs: 0,
      executionMode: 'validation-error',
      runtimeLabel: 'Execution Error',
      isSimulated: false,
      testResults: lesson.exercise.testCases.map((tc) => ({
        id: tc.id,
        label: tc.label,
        passed: false,
        expected: tc.expectedOutput,
        actual: message,
        error: message,
      })),
    };
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setSubmissionBanner(null);
    try {
      const execResult = await executeCodeAsync(
        code,
        language,
        lesson.exercise.testCases,
        lesson.exercise.simulatedOutput
      );
      setResult(execResult);
      setTerminalTab(execResult.htmlPreview ? 'preview' : 'console');
    } catch (err) {
      setResult(buildErrorFallbackResult(err));
      setTerminalTab('console');
      showToast(t.errors.unexpectedRunnerError, 'error');
    } finally {
      setIsRunning(false);
    }
  };

  const handleSubmitAnswer = async () => {
    setIsRunning(true);
    try {
      const execResult = await executeCodeAsync(
        code,
        language,
        lesson.exercise.testCases,
        lesson.exercise.simulatedOutput
      );
      setResult(execResult);
      setTerminalTab('tests');
      if (execResult.success) {
        setSubmissionBanner('passed');
        setLessonCompleted(lesson.id, true, lesson.title, course.title);
        showToast(`Passed "${lesson.title}"! Lesson completed.`, 'success');
      } else {
        setSubmissionBanner('failed');
      }
    } catch (err) {
      setResult(buildErrorFallbackResult(err));
      setSubmissionBanner('failed');
      setTerminalTab('tests');
      showToast(t.errors.unexpectedRunnerError, 'error');
    } finally {
      setIsRunning(false);
    }
  };

  const handleResetCode = () => {
    setCode(lesson.exercise.starterCode);
    saveLessonCode(lesson.id, lesson.exercise.starterCode);
    setResult(null);
    setSubmissionBanner(null);
  };

  const handleCopySnippet = (snippetKey: string, snippetCode: string) => {
    navigator.clipboard?.writeText(snippetCode).catch(() => {});
    setCopiedKey(snippetKey);
    window.setTimeout(() => setCopiedKey(null), 1600);
  };

  const availableLangs: ProgrammingLanguage[] = Array.from(
    new Set([lesson.exercise.language, 'javascript', 'python', 'typescript'])
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FC] dark:bg-[#0B1120] text-[#172033] dark:text-slate-100">
      {/* Top Workspace Navigation Bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 sm:px-5">
        <div className="flex items-center gap-3 min-w-0">
          <BrandLogo size="sm" onClick={() => navigate('/dashboard')} />
          <span className="hidden sm:inline text-slate-300 dark:text-slate-700">/</span>
          <button
            type="button"
            onClick={() => navigate(`/courses/${course.id}`)}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-slate-400 hover:text-[#172033] dark:hover:text-slate-100 truncate max-w-[200px]"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{locCourse.title}</span>
          </button>
        </div>

        {/* Center Progress Indicator */}
        <div className="hidden md:flex items-center gap-4 min-w-[220px]">
          <span className="text-xs font-medium text-[#64748B] dark:text-slate-400 whitespace-nowrap tabular-nums">
            {currentIndex + 1} / {total}
          </span>
          <div className="w-32">
            <ProgressBar value={progress.percentage} />
          </div>
          <span className="font-mono text-xs tabular-nums text-[#172033] dark:text-slate-200">
            {progress.percentage}%
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <LanguageSwitcher compact />

          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-label={sidebarOpen ? 'Hide curriculum sidebar' : 'Show curriculum sidebar'}
            className="hidden lg:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-medium text-[#64748B] dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            {sidebarOpen ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeftOpen className="h-4 w-4" />}
            <span>{t.workspace.syllabus}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="rounded-lg border border-slate-200 dark:border-slate-700 p-1.5 text-[#64748B] dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            {resolvedTheme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-[#172033] dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
          >
            {t.nav.dashboard}
          </button>
        </div>
      </header>

      {/* Mobile / Tablet Pane Switcher */}
      <div className="lg:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2">
        <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 p-1">
          <button
            type="button"
            onClick={() => setMobilePane('curriculum')}
            className={`rounded-md py-1.5 text-xs font-medium transition-colors ${
              mobilePane === 'curriculum'
                ? 'bg-white dark:bg-slate-900 text-[#172033] dark:text-white shadow-xs'
                : 'text-[#64748B] dark:text-slate-400'
            }`}
          >
            {t.workspace.syllabus}
          </button>
          <button
            type="button"
            onClick={() => setMobilePane('lesson')}
            className={`rounded-md py-1.5 text-xs font-medium transition-colors ${
              mobilePane === 'lesson'
                ? 'bg-white dark:bg-slate-900 text-[#172033] dark:text-white shadow-xs'
                : 'text-[#64748B] dark:text-slate-400'
            }`}
          >
            {t.workspace.lessonTab}
          </button>
          <button
            type="button"
            onClick={() => setMobilePane('editor')}
            className={`rounded-md py-1.5 text-xs font-medium transition-colors ${
              mobilePane === 'editor'
                ? 'bg-white dark:bg-slate-900 text-[#172033] dark:text-white shadow-xs'
                : 'text-[#64748B] dark:text-slate-400'
            }`}
          >
            {t.workspace.codeOutputTab}
          </button>
        </div>
      </div>

      {/* Main 3-Pane Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row lg:overflow-hidden lg:h-[calc(100vh-3.5rem)]">
        {/* Left Pane: Course Curriculum */}
        <aside
          className={`${
            mobilePane === 'curriculum' ? 'block' : 'hidden'
          } ${
            sidebarOpen ? 'lg:block lg:w-72 xl:w-80' : 'lg:hidden'
          } shrink-0 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 lg:overflow-y-auto custom-scrollbar`}
          aria-label={t.workspace.curriculumTitle}
        >
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-[#635BFF] dark:text-indigo-400">
                  {t.workspace.curriculumTitle}
                </p>
                <h2 className="mt-0.5 font-display text-sm font-bold text-[#172033] dark:text-slate-100">
                  {locCourse.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/courses/${course.id}`)}
                aria-label="Course overview"
                className="rounded p-1 text-xs text-[#64748B] hover:text-[#172033] dark:hover:text-white"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>

            <ProgressBar
              value={progress.percentage}
              label={`${progress.completedCount}/${progress.totalCount} ${t.actions.completed.toLowerCase()}`}
              showPercentage
            />

            <CourseCurriculum
              chapters={course.chapters}
              completedLessonIds={completedLessonIds}
              activeLessonId={lesson.id}
              compact
              onSelectLesson={(selected) => {
                navigate(`/learn/${course.id}/${selected.id}`);
                setMobilePane('lesson');
              }}
            />
          </div>
        </aside>

        {/* Center Pane: Lesson Content */}
        <section
          className={`${
            mobilePane === 'lesson' ? 'flex' : 'hidden'
          } lg:flex flex-1 flex-col min-w-0 lg:overflow-y-auto custom-scrollbar bg-[#F8F9FC] dark:bg-[#0B1120]`}
          aria-label="Lesson reading content"
        >
          <div className="flex-1 p-5 sm:p-7 space-y-6 max-w-3xl mx-auto w-full">
            <header className="space-y-3 border-b border-slate-200 dark:border-slate-800 pb-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] dark:text-slate-400">
                <span className="font-medium tabular-nums">
                  {currentIndex + 1} / {total} · {lesson.durationMinutes} {t.workspace.minRead}
                </span>
                {isCompleted && (
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#16A34A] dark:text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {t.actions.completed}
                  </span>
                )}
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#172033] dark:text-slate-100">
                {locLesson.title}
              </h1>

              <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 leading-relaxed">
                {locLesson.summary}
              </p>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 mt-3">
                <h2 className="font-display text-xs font-semibold text-[#64748B] dark:text-slate-400">
                  {t.workspace.learningObjectives}
                </h2>
                <ul className="mt-2.5 space-y-1.5">
                  {lesson.objectives.map((obj, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-[#172033] dark:text-slate-200"
                    >
                      <Check className="h-4 w-4 text-[#635BFF] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </header>

            <div className="space-y-6">
              {lesson.sections.map((section, idx) => {
                const key = `${lesson.id}-sec-${idx}`;
                return (
                  <article key={key} className="space-y-3">
                    <h2 className="font-display text-lg font-semibold text-[#172033] dark:text-slate-100">
                      {section.heading}
                    </h2>
                    <p className="text-sm sm:text-[15px] text-[#172033]/85 dark:text-slate-300 leading-relaxed">
                      {section.body}
                    </p>

                    {section.codeExample && (
                      <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A] text-slate-100">
                        <div className="flex items-center justify-between border-b border-slate-800 bg-[#131C31] px-3.5 py-2 text-xs">
                          <span className="font-mono text-slate-400">
                            {section.codeExample.filename || section.codeExample.language}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopySnippet(key, section.codeExample!.code)}
                            className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                          >
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{copiedKey === key ? t.actions.copied : t.actions.copy}</span>
                          </button>
                        </div>
                        <pre className="overflow-x-auto p-4 font-mono text-xs sm:text-[13px] leading-6 text-slate-100">
                          <code>{section.codeExample.code}</code>
                        </pre>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {lesson.diagramType && <LessonDiagram type={lesson.diagramType} />}

            {lesson.commonMistakes && lesson.commonMistakes.length > 0 && (
              <section className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/20 p-5">
                <h3 className="font-display text-sm font-semibold text-amber-950 dark:text-amber-200 flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
                  <span>{t.workspace.commonMistakes}</span>
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-sm text-amber-950/85 dark:text-amber-100/80">
                  {lesson.commonMistakes.map((mistake, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono text-xs mt-1 text-amber-600 dark:text-amber-400">•</span>
                      <span>{mistake}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <ExerciseCard
              exercise={{ ...lesson.exercise, instructions: locLesson.instructions }}
              knowledgeCheck={lesson.knowledgeCheck}
            />

            {lesson.keyTakeaways && lesson.keyTakeaways.length > 0 && (
              <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
                <h3 className="font-display text-sm font-semibold text-[#172033] dark:text-slate-100">
                  {t.workspace.keyTakeaways}
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-sm text-[#64748B] dark:text-slate-300">
                  {lesson.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#16A34A] mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <footer className="border-t border-slate-200 dark:border-slate-800 pt-5 pb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!previous}
                  onClick={() => previous && navigate(`/learn/${course.id}/${previous.id}`)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-semibold text-[#172033] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 transition-colors whitespace-nowrap"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{t.actions.previous}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleLessonCompleted(lesson.id, lesson.title, course.title)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    isCompleted
                      ? 'bg-[#16A34A]/10 text-[#16A34A] dark:bg-emerald-950/60 dark:text-emerald-400 border border-[#16A34A]/30'
                      : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#172033] dark:text-slate-200 hover:border-[#16A34A]'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>{isCompleted ? t.actions.completed : t.actions.markCompleted}</span>
                </button>
              </div>

              {next ? (
                <button
                  type="button"
                  onClick={() => navigate(`/learn/${course.id}/${next.id}`)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5249F5] transition-colors whitespace-nowrap"
                >
                  <span>{t.actions.nextLesson}</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => navigate(`/courses/${course.id}`)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#16A34A] px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors whitespace-nowrap"
                >
                  <span>{t.actions.finishCourse}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </footer>
          </div>
        </section>

        {/* Right Pane: Code Editor & Terminal Output */}
        <section
          className={`${
            mobilePane === 'editor' ? 'flex' : 'hidden'
          } lg:flex lg:w-[46%] xl:w-[44%] shrink-0 flex-col gap-3 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-[#080D1A] p-3 sm:p-4 lg:overflow-y-auto custom-scrollbar`}
          aria-label="Interactive code editor and terminal"
        >
          {hintVisible && (
            <div className="rounded-xl border border-amber-300/60 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-950/30 px-4 py-3 text-xs text-amber-950 dark:text-amber-200 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="font-semibold flex items-center gap-1.5">
                  <Lightbulb className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
                  <span>
                    {t.actions.hint} ({revealedHintsCount}/{hintsList.length})
                  </span>
                </p>
                {revealedHintsCount < hintsList.length && (
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedHintsCount((c) => Math.min(hintsList.length, c + 1))
                    }
                    className="font-semibold text-amber-800 dark:text-amber-300 hover:underline"
                  >
                    {t.actions.revealNextHint}
                  </button>
                )}
              </div>
              <ol className="space-y-1.5 pl-4 list-decimal">
                {hintsList.slice(0, revealedHintsCount).map((hintText, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {hintText}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {submissionBanner === 'passed' && (
            <div className="rounded-xl border border-emerald-300 dark:border-emerald-700/60 bg-emerald-50 dark:bg-emerald-950/40 px-4 py-3 text-xs text-emerald-950 dark:text-emerald-200 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" aria-hidden="true" />
                <span className="font-medium">{t.workspace.passedBanner}</span>
              </div>
              {next && (
                <button
                  type="button"
                  onClick={() => navigate(`/learn/${course.id}/${next.id}`)}
                  className="font-semibold text-[#16A34A] dark:text-emerald-300 hover:underline whitespace-nowrap"
                >
                  {t.actions.nextLesson} →
                </button>
              )}
            </div>
          )}

          {submissionBanner === 'failed' && (
            <div className="rounded-xl border border-amber-300 dark:border-amber-700/60 bg-amber-50 dark:bg-amber-950/30 px-4 py-2.5 text-xs text-amber-900 dark:text-amber-200">
              {t.workspace.failedBanner}
            </div>
          )}

          <CodeEditor
            code={code}
            onChange={handleCodeChange}
            language={language}
            availableLanguages={availableLangs}
            onLanguageChange={setLanguage}
            onRun={handleRunCode}
            onSubmit={handleSubmitAnswer}
            onReset={handleResetCode}
            onToggleHint={() =>
              setRevealedHintsCount((prev) => (prev > 0 ? 0 : 1))
            }
            hintVisible={hintVisible}
            isRunning={isRunning}
            fontSize={editorFontSize}
            submitLabel={t.actions.submitAnswer}
            diagnostics={result?.diagnostics}
            labels={{
              hint: t.actions.hint,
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

          <p className="flex items-start gap-1.5 text-[11px] text-[#64748B] dark:text-slate-400 px-1">
            <ShieldCheck className="h-3.5 w-3.5 text-[#635BFF] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{t.workspace.clientGradingNote}</span>
          </p>
        </section>
      </div>
    </div>
  );
}
