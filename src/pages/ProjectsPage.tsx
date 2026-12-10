import React, { useMemo, useState } from 'react';
import { ArrowRight, Clock, FolderKanban } from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { CourseThumbnail } from '../components/CourseThumbnail';
import { DifficultyBadge } from '../components/DifficultyBadge';
import { EmptyState } from '../components/EmptyState';
import { FilterDropdown } from '../components/FilterDropdown';
import { ProgressBar } from '../components/ProgressBar';
import { SearchBar } from '../components/SearchBar';
import { useLearning } from '../context/LearningContext';
import { useRouter } from '../context/RouterContext';
import { filterAndSortProjects, type ProjectSortOption } from '../lib/filters';
import type { Difficulty, ProjectCategory, ProjectItem } from '../types/codelab';

const PROJECT_CATEGORIES: Array<ProjectCategory | 'All'> = [
  'All',
  'Web Development',
  'Frontend',
  'Backend',
  'Full Stack',
  'Data Science',
  'Mobile Development',
];

export function ProjectsPage() {
  const { navigate } = useRouter();
  const {
    projects,
    startedProjectIds,
    completedMilestoneIds,
    startProject,
  } = useLearning();

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'All'>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'All'>('All');
  const [sort, setSort] = useState<ProjectSortOption>('popular');

  const visibleProjects = useMemo(
    () =>
      filterAndSortProjects(projects, {
        query,
        category: selectedCategory,
        difficulty: selectedDifficulty,
        sort,
      }),
    [projects, query, selectedCategory, selectedDifficulty, sort]
  );

  const handleOpenProject = (project: ProjectItem) => {
    startProject(project.id, project.title);
    navigate(`/projects/${project.id}`);
  };

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('All');
    setSelectedDifficulty('All');
    setSort('popular');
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
              Build real-world portfolio applications with guided milestone checklists and starter templates.
            </p>
          </div>
          <span className="text-xs font-medium text-[#64748B] dark:text-slate-400 tabular-nums">
            Showing {visibleProjects.length} of {projects.length} projects
          </span>
        </div>

        {/* Search, Category, Difficulty & Sort */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search projects..."
            label="Search projects"
            className="sm:col-span-2 lg:col-span-5"
          />
          <FilterDropdown
            label="Filter by category"
            value={selectedCategory}
            onChange={(val) => setSelectedCategory(val as ProjectCategory | 'All')}
            options={PROJECT_CATEGORIES.map((c) => ({
              label: c === 'All' ? 'All Categories' : c,
              value: c,
            }))}
            className="lg:col-span-3"
          />
          <FilterDropdown
            label="Filter by difficulty"
            value={selectedDifficulty}
            onChange={(val) => setSelectedDifficulty(val as Difficulty | 'All')}
            options={[
              { label: 'All Levels', value: 'All' },
              { label: 'Beginner', value: 'Beginner' },
              { label: 'Intermediate', value: 'Intermediate' },
              { label: 'Advanced', value: 'Advanced' },
            ]}
            className="lg:col-span-2"
          />
          <FilterDropdown
            label="Sort projects"
            value={sort}
            onChange={(val) => setSort(val as ProjectSortOption)}
            options={[
              { label: 'Popular', value: 'popular' },
              { label: 'Newest', value: 'newest' },
              { label: 'Shortest Duration', value: 'duration' },
            ]}
            className="lg:col-span-2"
          />
        </div>

        {visibleProjects.length === 0 ? (
          <EmptyState
            title="No projects match your filters"
            description="Adjust your search term, category, or difficulty filter to explore all projects."
            actionLabel="Reset Filters"
            onAction={resetFilters}
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => {
              const isStarted = startedProjectIds.includes(project.id);
              const doneCount = project.milestones.filter((m) =>
                completedMilestoneIds.includes(m.id)
              ).length;
              const pct =
                project.milestones.length > 0
                  ? Math.round((doneCount / project.milestones.length) * 100)
                  : 0;

              return (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all duration-200 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => handleOpenProject(project)}
                    className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
                  >
                    <CourseThumbnail
                      title={project.title}
                      coverImage={project.coverImage}
                      theme={project.theme}
                      codeLabel={project.category}
                      className="h-44 w-full"
                    />
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#64748B] dark:text-slate-400">
                      <span className="truncate">{project.skills.join(' · ')}</span>
                      <DifficultyBadge level={project.difficulty} />
                    </div>

                    <h3 className="mt-2 font-display text-lg font-semibold text-[#172033] dark:text-slate-100">
                      <button
                        type="button"
                        onClick={() => handleOpenProject(project)}
                        className="text-left hover:text-[#635BFF] dark:hover:text-indigo-400 transition-colors"
                      >
                        {project.title}
                      </button>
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
        )}
      </div>
    </AppLayout>
  );
}
