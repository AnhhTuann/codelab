import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Circle, Clock, Lightbulb } from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { CodeEditor } from '../components/CodeEditor';
import { DifficultyBadge } from '../components/DifficultyBadge';
import { EmptyState } from '../components/EmptyState';
import { FilterDropdown } from '../components/FilterDropdown';
import { SearchBar } from '../components/SearchBar';
import { TerminalPanel } from '../components/TerminalPanel';
import { useLearning } from '../context/LearningContext';
import { PRACTICE_CHALLENGES } from '../data/practice';
import { simulateCodeExecution } from '../lib/codeRunner';
import { filterChallenges } from '../lib/filters';
import type {
  ChallengeDifficulty,
  ChallengeStatus,
  ExecutionResult,
  ProgrammingLanguage,
} from '../types/codelab';

export function PracticePage() {
  const {
    challengeStatuses,
    savedChallengeCode,
    saveChallengeCode,
    updateChallengeStatus,
    editorFontSize,
  } = useLearning();

  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState<ChallengeDifficulty | 'All'>('All');
  const [languageFilter, setLanguageFilter] = useState<ProgrammingLanguage | 'All'>('All');
  const [statusFilter, setStatusFilter] = useState<ChallengeStatus | 'All'>('All');

  const filtered = useMemo(
    () =>
      filterChallenges(PRACTICE_CHALLENGES, challengeStatuses, {
        query,
        difficulty,
        language: languageFilter,
        status: statusFilter,
      }),
    [challengeStatuses, query, difficulty, languageFilter, statusFilter]
  );

  const [selectedId, setSelectedId] = useState<string>(PRACTICE_CHALLENGES[0].id);

  const activeChallenge =
    filtered.find((c) => c.id === selectedId) ??
    PRACTICE_CHALLENGES.find((c) => c.id === selectedId) ??
    PRACTICE_CHALLENGES[0];

  const [activeLang, setActiveLang] = useState<ProgrammingLanguage>(
    activeChallenge.languages[0]
  );
  const [code, setCode] = useState('');
  const [hintVisible, setHintVisible] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [terminalTab, setTerminalTab] = useState<'console' | 'tests'>('console');

  useEffect(() => {
    const preferred = activeChallenge.languages.includes(activeLang)
      ? activeLang
      : activeChallenge.languages[0];
    setActiveLang(preferred);
    const key = `${activeChallenge.id}:${preferred}`;
    setCode(
      savedChallengeCode[key] ??
        activeChallenge.starterCode[preferred] ??
        ''
    );
    setHintVisible(false);
    setResult(null);
    setTerminalTab('console');
  }, [activeChallenge.id]);

  const handleLanguageChange = (nextLang: ProgrammingLanguage) => {
    setActiveLang(nextLang);
    const key = `${activeChallenge.id}:${nextLang}`;
    setCode(
      savedChallengeCode[key] ??
        activeChallenge.starterCode[nextLang] ??
        ''
    );
    setResult(null);
  };

  const handleCodeChange = (nextCode: string) => {
    setCode(nextCode);
    saveChallengeCode(`${activeChallenge.id}:${activeLang}`, nextCode);
  };

  const handleRun = () => {
    const res = simulateCodeExecution(code, activeLang, activeChallenge.testCases);
    setResult(res);
    setTerminalTab('console');
    if ((challengeStatuses[activeChallenge.id] ?? 'Not Started') === 'Not Started') {
      updateChallengeStatus(activeChallenge.id, 'In Progress');
    }
  };

  const handleSubmit = () => {
    const res = simulateCodeExecution(code, activeLang, activeChallenge.testCases);
    setResult(res);
    setTerminalTab('tests');
    if (res.success) {
      updateChallengeStatus(activeChallenge.id, 'Completed', activeChallenge.title);
    } else {
      updateChallengeStatus(activeChallenge.id, 'In Progress');
    }
  };

  const handleReset = () => {
    const starter = activeChallenge.starterCode[activeLang] ?? '';
    setCode(starter);
    saveChallengeCode(`${activeChallenge.id}:${activeLang}`, starter);
    setResult(null);
  };

  const resetFilters = () => {
    setQuery('');
    setDifficulty('All');
    setLanguageFilter('All');
    setStatusFilter('All');
  };

  const solvedCount = Object.values(challengeStatuses).filter(
    (s) => s === 'Completed'
  ).length;

  return (
    <AppLayout title="Practice Center">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#172033] dark:text-slate-100">
              Coding Challenges
            </h2>
            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
              Sharpen algorithmic thinking with targeted problems and automated test suites.
            </p>
          </div>
          <span className="text-xs font-medium text-[#64748B] dark:text-slate-400 tabular-nums">
            {solvedCount} of {PRACTICE_CHALLENGES.length} challenges completed
          </span>
        </div>

        {/* Filters Row */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search challenges..."
            label="Search challenges"
            className="md:col-span-4"
          />
          <FilterDropdown
            label="Filter by difficulty"
            value={difficulty}
            onChange={(v) => setDifficulty(v as ChallengeDifficulty | 'All')}
            options={[
              { label: 'All Difficulties', value: 'All' },
              { label: 'Easy', value: 'Easy' },
              { label: 'Medium', value: 'Medium' },
              { label: 'Hard', value: 'Hard' },
            ]}
            className="md:col-span-3"
          />
          <FilterDropdown
            label="Filter by language"
            value={languageFilter}
            onChange={(v) => setLanguageFilter(v as ProgrammingLanguage | 'All')}
            options={[
              { label: 'All Languages', value: 'All' },
              { label: 'JavaScript', value: 'javascript' },
              { label: 'TypeScript', value: 'typescript' },
              { label: 'Python', value: 'python' },
            ]}
            className="md:col-span-3"
          />
          <FilterDropdown
            label="Filter by status"
            value={statusFilter}
            onChange={(v) => setStatusFilter(v as ChallengeStatus | 'All')}
            options={[
              { label: 'All Statuses', value: 'All' },
              { label: 'Completed', value: 'Completed' },
              { label: 'In Progress', value: 'In Progress' },
              { label: 'Not Started', value: 'Not Started' },
            ]}
            className="md:col-span-2"
          />
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="No challenges match your filters"
            description="Clear your search or filter selections to view all available practice problems."
            actionLabel="Reset Filters"
            onAction={resetFilters}
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            {/* Problem List & Active Brief */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
                {filtered.map((item) => {
                  const status = challengeStatuses[item.id] ?? 'Not Started';
                  const isActive = item.id === activeChallenge.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#635BFF] ${
                        isActive
                          ? 'bg-[#635BFF]/10 dark:bg-[#635BFF]/20'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {status === 'Completed' ? (
                          <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" aria-label="Completed" />
                        ) : status === 'In Progress' ? (
                          <Clock className="h-4 w-4 text-amber-500 shrink-0" aria-label="In Progress" />
                        ) : (
                          <Circle className="h-4 w-4 text-slate-300 dark:text-slate-600 shrink-0" aria-label="Not Started" />
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#172033] dark:text-slate-100 truncate">
                            {item.title}
                          </p>
                          <p className="text-xs text-[#64748B] dark:text-slate-400">
                            {item.category} · {status}
                          </p>
                        </div>
                      </div>
                      <DifficultyBadge level={item.difficulty} />
                    </button>
                  );
                })}
              </div>

              {/* Active Problem Statement */}
              <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#64748B] dark:text-slate-400">
                    {activeChallenge.category} · ~{activeChallenge.estimatedMinutes} min
                  </span>
                  <DifficultyBadge level={activeChallenge.difficulty} />
                </div>

                <h3 className="font-display text-lg font-bold text-[#172033] dark:text-slate-100">
                  {activeChallenge.title}
                </h3>

                <p className="text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
                  {activeChallenge.description}
                </p>

                <div className="space-y-2.5 pt-2">
                  <h4 className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
                    Examples
                  </h4>
                  {activeChallenge.examples.map((ex, i) => (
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
                        <p className="font-sans text-[11px] text-[#64748B] pt-1">
                          {ex.explanation}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Editor & Terminal */}
            <div className="lg:col-span-7 space-y-3">
              {hintVisible && (
                <div className="rounded-xl border border-amber-300/60 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-950/30 px-4 py-3 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2.5">
                  <Lightbulb className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Hint</p>
                    <p className="mt-0.5 leading-relaxed">{activeChallenge.hint}</p>
                  </div>
                </div>
              )}

              <CodeEditor
                code={code}
                onChange={handleCodeChange}
                language={activeLang}
                availableLanguages={activeChallenge.languages}
                onLanguageChange={handleLanguageChange}
                onRun={handleRun}
                onSubmit={handleSubmit}
                onReset={handleReset}
                onToggleHint={() => setHintVisible((p) => !p)}
                hintVisible={hintVisible}
                fontSize={editorFontSize}
                submitLabel="Submit Solution"
              />

              <TerminalPanel
                result={result}
                activeTab={terminalTab}
                onTabChange={setTerminalTab}
              />
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
