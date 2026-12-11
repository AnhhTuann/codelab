import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  History,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { CodeEditor } from '../components/CodeEditor';
import { DifficultyBadge } from '../components/DifficultyBadge';
import { EmptyState } from '../components/EmptyState';
import { TerminalPanel, type TerminalTab } from '../components/TerminalPanel';
import { useLearning } from '../context/LearningContext';
import { useToast } from '../context/ToastContext';
import { useRouter } from '../context/RouterContext';
import { useI18n } from '../i18n/useI18n';
import { executeCodeAsync } from '../lib/codeRunner';
import type { ExecutionResult, ProgrammingLanguage } from '../types/codelab';

interface PracticeChallengePageProps {
  challengeId: string;
}

export function PracticeChallengePage({ challengeId }: PracticeChallengePageProps) {
  const { navigate } = useRouter();
  const { showToast } = useToast();
  const { t } = useI18n();
  const {
    challenges,
    challengeStatuses,
    submissions,
    savedChallengeCode,
    saveChallengeCode,
    updateChallengeStatus,
    recordSubmission,
    editorFontSize,
  } = useLearning();

  const challenge = challenges.find((ch) => ch.id === challengeId);

  const [activeLang, setActiveLang] = useState<ProgrammingLanguage>(
    challenge?.languages[0] ?? 'python'
  );
  const [code, setCode] = useState('');
  const [hintVisible, setHintVisible] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [terminalTab, setTerminalTab] = useState<TerminalTab>('console');
  const [leftTab, setLeftTab] = useState<'description' | 'submissions'>('description');

  useEffect(() => {
    if (!challenge) return;
    const preferred = challenge.languages.includes(activeLang)
      ? activeLang
      : challenge.languages[0];
    setActiveLang(preferred);
    const key = `${challenge.id}:${preferred}`;
    setCode(savedChallengeCode[key] ?? challenge.starterCode[preferred] ?? '');
    setHintVisible(false);
    setResult(null);
    setTerminalTab('console');
  }, [challenge?.id]);

  if (!challenge) {
    return (
      <AppLayout title={t.errors.challengeNotFoundTitle}>
        <EmptyState
          title={t.errors.challengeNotFoundTitle}
          description={t.errors.challengeNotFoundDesc}
          actionLabel={t.actions.backToPractice}
          onAction={() => navigate('/practice')}
        />
      </AppLayout>
    );
  }

  const status = challengeStatuses[challenge.id] ?? 'Not Started';
  const challengeSubmissions = submissions.filter((s) => s.challengeId === challenge.id);

  const handleLanguageChange = (nextLang: ProgrammingLanguage) => {
    setActiveLang(nextLang);
    const key = `${challenge.id}:${nextLang}`;
    setCode(savedChallengeCode[key] ?? challenge.starterCode[nextLang] ?? '');
    setResult(null);
  };

  const handleCodeChange = (nextCode: string) => {
    setCode(nextCode);
    saveChallengeCode(`${challenge.id}:${activeLang}`, nextCode);
  };

  const buildErrorFallback = (err: unknown): ExecutionResult => {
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
      testResults: challenge.testCases.map((tc) => ({
        id: tc.id,
        label: tc.label,
        passed: false,
        expected: tc.expectedOutput,
        actual: message,
        error: message,
      })),
    };
  };

  const handleRun = async () => {
    setIsRunning(true);
    try {
      const res = await executeCodeAsync(code, activeLang, challenge.testCases);
      setResult(res);
      setTerminalTab(res.htmlPreview ? 'preview' : 'console');
      if (status === 'Not Started') {
        updateChallengeStatus(challenge.id, 'In Progress');
      }
    } catch (err) {
      setResult(buildErrorFallback(err));
      setTerminalTab('console');
      showToast(t.errors.unexpectedRunnerError, 'error');
    } finally {
      setIsRunning(false);
    }
  };

  const handleSubmit = async () => {
    setIsRunning(true);
    try {
      const res = await executeCodeAsync(code, activeLang, challenge.testCases);
      setResult(res);
      setTerminalTab('tests');

      const passedCount = res.testResults.filter((tc) => tc.passed).length;
      recordSubmission({
        challengeId: challenge.id,
        language: activeLang,
        code,
        passed: res.success,
        passedCount,
        totalCount: res.testResults.length,
        executionTimeMs: res.executionTimeMs,
      });

      if (res.success) {
        updateChallengeStatus(challenge.id, 'Completed', challenge.title);
        showToast(`All checks passed for "${challenge.title}"!`, 'success');
      } else {
        updateChallengeStatus(challenge.id, 'In Progress');
        showToast(`${passedCount}/${res.testResults.length} tests passed. Keep iterating!`, 'warning');
      }
    } catch (err) {
      setResult(buildErrorFallback(err));
      setTerminalTab('tests');
      showToast(t.errors.unexpectedRunnerError, 'error');
    } finally {
      setIsRunning(false);
    }
  };

  const handleReset = () => {
    const starter = challenge.starterCode[activeLang] ?? '';
    setCode(starter);
    saveChallengeCode(`${challenge.id}:${activeLang}`, starter);
    setResult(null);
  };

  return (
    <AppLayout title={challenge.title}>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('/practice')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-slate-400 hover:text-[#172033] dark:hover:text-slate-100"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.actions.backToPractice}</span>
          </button>

          <div className="flex items-center gap-3 text-xs">
            <span className="text-[#64748B] dark:text-slate-400">
              {challenge.topic} · ~{challenge.estimatedMinutes} min
            </span>
            <DifficultyBadge level={challenge.difficulty} />
            {status === 'Completed' && (
              <span className="inline-flex items-center gap-1 font-semibold text-[#16A34A] dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Solved
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          {/* Left Pane: Problem Description & Submission History */}
          <section className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <div className="flex border-b border-slate-200 dark:border-slate-800 px-4 pt-3 gap-4">
              <button
                type="button"
                onClick={() => setLeftTab('description')}
                className={`pb-2.5 text-xs font-semibold border-b-2 transition-colors ${
                  leftTab === 'description'
                    ? 'border-[#635BFF] text-[#635BFF] dark:text-indigo-400'
                    : 'border-transparent text-[#64748B] hover:text-[#172033]'
                }`}
              >
                Problem Description
              </button>
              <button
                type="button"
                onClick={() => setLeftTab('submissions')}
                className={`pb-2.5 inline-flex items-center gap-1.5 text-xs font-semibold border-b-2 transition-colors ${
                  leftTab === 'submissions'
                    ? 'border-[#635BFF] text-[#635BFF] dark:text-indigo-400'
                    : 'border-transparent text-[#64748B] hover:text-[#172033]'
                }`}
              >
                <History className="h-3.5 w-3.5" />
                <span>Submissions ({challengeSubmissions.length})</span>
              </button>
            </div>

            {leftTab === 'description' ? (
              <div className="p-5 space-y-5">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#172033] dark:text-slate-100">
                    {challenge.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
                    {challenge.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-[#F8F9FC] dark:bg-slate-950 p-3.5 text-xs">
                  <div>
                    <span className="font-semibold text-[#172033] dark:text-slate-200">Input Format: </span>
                    <span className="text-[#64748B] dark:text-slate-400">{challenge.inputFormat}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#172033] dark:text-slate-200">Output Format: </span>
                    <span className="text-[#64748B] dark:text-slate-400">{challenge.outputFormat}</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
                    Examples
                  </h3>
                  {challenge.examples.map((ex, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-slate-200 dark:border-slate-800 bg-[#F8F9FC] dark:bg-slate-950 p-3 font-mono text-xs space-y-1"
                    >
                      <div>
                        <span className="text-[#64748B]">Input: </span>
                        <span className="text-[#172033] dark:text-slate-200">{ex.input}</span>
                      </div>
                      <div>
                        <span className="text-[#64748B]">Output: </span>
                        <span className="text-[#16A34A] dark:text-emerald-400">{ex.output}</span>
                      </div>
                      {ex.explanation && (
                        <p className="font-sans text-[11px] text-[#64748B] pt-1">{ex.explanation}</p>
                      )}
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-2">
                    Constraints
                  </h3>
                  <ul className="space-y-1 text-xs text-[#64748B] dark:text-slate-400">
                    {challenge.constraints.map((c, idx) => (
                      <li key={idx}>· {c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="p-5">
                {challengeSubmissions.length === 0 ? (
                  <p className="text-xs text-[#64748B] dark:text-slate-400">
                    No submissions yet for this challenge. Click Submit Solution to record your first attempt.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {challengeSubmissions.map((sub) => (
                      <div key={sub.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                        <div className="flex items-start gap-2.5 min-w-0">
                          {sub.passed ? (
                            <CheckCircle2 className="h-4 w-4 text-[#16A34A] mt-0.5 shrink-0" />
                          ) : (
                            <XCircle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                          )}
                          <div>
                            <p className="text-xs font-semibold text-[#172033] dark:text-slate-100">
                              {sub.passed ? 'Accepted' : 'Needs Review'} · {sub.passedCount}/{sub.totalCount} tests
                            </p>
                            <p className="text-[11px] text-[#64748B] dark:text-slate-400 font-mono">
                              {sub.language} · {sub.executionTimeMs}ms · {sub.submittedAt}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveLang(sub.language);
                            setCode(sub.code);
                            showToast('Loaded code from submission history.', 'info');
                          }}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[11px] font-medium text-[#172033] dark:text-slate-200 hover:border-[#635BFF]"
                        >
                          <RotateCcw className="h-3 w-3" />
                          <span>Restore</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Right Pane: Code Editor & Terminal */}
          <section className="lg:col-span-7 space-y-3">
            {hintVisible && (
              <div className="rounded-xl border border-amber-300/60 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-950/30 px-4 py-3 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2.5">
                <Lightbulb className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Hint</p>
                  <p className="mt-0.5 leading-relaxed">{challenge.hint}</p>
                </div>
              </div>
            )}

            <CodeEditor
              code={code}
              onChange={handleCodeChange}
              language={activeLang}
              availableLanguages={challenge.languages}
              onLanguageChange={handleLanguageChange}
              onRun={handleRun}
              onSubmit={handleSubmit}
              onReset={handleReset}
              onToggleHint={() => setHintVisible((p) => !p)}
              hintVisible={hintVisible}
              isRunning={isRunning}
              fontSize={editorFontSize}
              submitLabel={t.actions.submitSolution}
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
    </AppLayout>
  );
}
