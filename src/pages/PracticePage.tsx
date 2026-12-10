import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  Code2,
  Flame,
  Send,
  TrendingUp,
} from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { DifficultyBadge } from '../components/DifficultyBadge';
import { EmptyState } from '../components/EmptyState';
import { FilterDropdown } from '../components/FilterDropdown';
import { SearchBar } from '../components/SearchBar';
import { StatCard } from '../components/StatCard';
import { useLearning } from '../context/LearningContext';
import { useRouter } from '../context/RouterContext';
import { computePracticeStats } from '../lib/achievements';
import { filterChallenges } from '../lib/filters';
import type {
  ChallengeDifficulty,
  ChallengeStatus,
  ChallengeTopic,
  ProgrammingLanguage,
} from '../types/codelab';

const TOPICS: Array<ChallengeTopic | 'All'> = [
  'All',
  'Variables',
  'Data Types',
  'Conditions',
  'Loops',
  'Functions',
  'Arrays',
  'Strings',
  'Objects',
  'Algorithms',
  'Data Structures',
];

export function PracticePage() {
  const { navigate } = useRouter();
  const { challenges, challengeStatuses, submissions, streakDays } = useLearning();

  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState<ChallengeDifficulty | 'All'>('All');
  const [languageFilter, setLanguageFilter] = useState<ProgrammingLanguage | 'All'>('All');
  const [topicFilter, setTopicFilter] = useState<ChallengeTopic | 'All'>('All');
  const [statusFilter, setStatusFilter] = useState<ChallengeStatus | 'All' | 'Unsolved'>('All');

  const stats = useMemo(
    () => computePracticeStats(challengeStatuses, submissions, streakDays),
    [challengeStatuses, submissions, streakDays]
  );

  const filtered = useMemo(
    () =>
      filterChallenges(challenges, challengeStatuses, {
        query,
        difficulty,
        language: languageFilter,
        topic: topicFilter,
        status: statusFilter,
      }),
    [challenges, challengeStatuses, query, difficulty, languageFilter, topicFilter, statusFilter]
  );

  const resetFilters = () => {
    setQuery('');
    setDifficulty('All');
    setLanguageFilter('All');
    setTopicFilter('All');
    setStatusFilter('All');
  };

  return (
    <AppLayout title="Practice Center">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#172033] dark:text-slate-100">
              Practice makes progress.
            </h2>
            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
              Solve targeted programming challenges with automated test verification and submission history.
            </p>
          </div>
          <span className="text-xs font-medium text-[#64748B] dark:text-slate-400 tabular-nums">
            Showing {filtered.length} of {challenges.length} challenges
          </span>
        </div>

        {/* 4 Practice Stats Cards */}
        <section aria-label="Practice statistics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Problems Solved"
            value={stats.solvedCount}
            helper={`Of ${challenges.length} total challenges`}
            icon={Code2}
            accent="indigo"
          />
          <StatCard
            label="Current Streak"
            value={`${stats.streakDays} days`}
            helper="Active practice days"
            icon={Flame}
            accent="emerald"
          />
          <StatCard
            label="Success Rate"
            value={`${stats.successRate}%`}
            helper="Passing test runs"
            icon={TrendingUp}
            accent="blue"
          />
          <StatCard
            label="Total Submissions"
            value={stats.totalSubmissions}
            helper="Recorded code evaluations"
            icon={Send}
            accent="slate"
          />
        </section>

        {/* Filters Row */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search challenges or topics..."
            label="Search challenges"
            className="sm:col-span-2 lg:col-span-4"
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
            className="lg:col-span-2"
          />
          <FilterDropdown
            label="Filter by language"
            value={languageFilter}
            onChange={(v) => setLanguageFilter(v as ProgrammingLanguage | 'All')}
            options={[
              { label: 'All Languages', value: 'All' },
              { label: 'Python', value: 'python' },
              { label: 'JavaScript', value: 'javascript' },
              { label: 'TypeScript', value: 'typescript' },
            ]}
            className="lg:col-span-2"
          />
          <FilterDropdown
            label="Filter by topic"
            value={topicFilter}
            onChange={(v) => setTopicFilter(v as ChallengeTopic | 'All')}
            options={TOPICS.map((t) => ({
              label: t === 'All' ? 'All Topics' : t,
              value: t,
            }))}
            className="lg:col-span-2"
          />
          <FilterDropdown
            label="Filter by completion"
            value={statusFilter}
            onChange={(v) => setStatusFilter(v as ChallengeStatus | 'All' | 'Unsolved')}
            options={[
              { label: 'All Statuses', value: 'All' },
              { label: 'Completed', value: 'Completed' },
              { label: 'Unsolved', value: 'Unsolved' },
              { label: 'In Progress', value: 'In Progress' },
            ]}
            className="lg:col-span-2"
          />
        </div>

        {/* Challenge List Table */}
        {filtered.length === 0 ? (
          <EmptyState
            title="No challenges match your filters"
            description="Clear your search or filter selections to view all available practice problems."
            actionLabel="Reset Filters"
            onAction={resetFilters}
          />
        ) : (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <div className="hidden md:grid grid-cols-12 gap-4 border-b border-slate-200 dark:border-slate-800 bg-[#F8F9FC] dark:bg-slate-950/60 px-5 py-3 text-xs font-semibold text-[#64748B] dark:text-slate-400">
              <div className="col-span-5">Challenge</div>
              <div className="col-span-2">Topic</div>
              <div className="col-span-2">Languages</div>
              <div className="col-span-1">Level</div>
              <div className="col-span-2 text-right">Action</div>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map((item) => {
                const status = challengeStatuses[item.id] ?? 'Not Started';
                return (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center px-5 py-4 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <div className="md:col-span-5 flex items-start gap-3 min-w-0">
                      {status === 'Completed' ? (
                        <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0 mt-0.5" aria-label="Completed" />
                      ) : status === 'In Progress' ? (
                        <Clock className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" aria-label="In Progress" />
                      ) : (
                        <Circle className="h-4 w-4 text-slate-300 dark:text-slate-600 shrink-0 mt-0.5" aria-label="Not Started" />
                      )}
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => navigate(`/practice/${item.id}`)}
                          className="font-display text-sm font-semibold text-[#172033] dark:text-slate-100 hover:text-[#635BFF] dark:hover:text-indigo-400 text-left"
                        >
                          {item.title}
                        </button>
                        <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-400 line-clamp-1">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="md:col-span-2 text-xs text-[#64748B] dark:text-slate-400">
                      {item.topic} · {item.estimatedMinutes}m
                    </div>

                    <div className="md:col-span-2 font-mono text-[11px] uppercase text-[#64748B] dark:text-slate-400">
                      {item.languages.join(' · ')}
                    </div>

                    <div className="md:col-span-1">
                      <DifficultyBadge level={item.difficulty} />
                    </div>

                    <div className="md:col-span-2 flex md:justify-end">
                      <button
                        type="button"
                        onClick={() => navigate(`/practice/${item.id}`)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                          status === 'Completed'
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-[#16A34A] dark:text-emerald-400 hover:bg-emerald-100'
                            : 'bg-[#635BFF]/10 text-[#635BFF] dark:bg-[#635BFF]/20 dark:text-indigo-300 hover:bg-[#635BFF] hover:text-white'
                        }`}
                      >
                        <span>{status === 'Completed' ? 'Review' : 'Solve'}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
