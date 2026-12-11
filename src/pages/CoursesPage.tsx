import { useEffect, useMemo, useState } from 'react';
import { AppLayout } from '../components/AppLayout';
import { CourseCard } from '../components/CourseCard';
import { EmptyState } from '../components/EmptyState';
import { FilterDropdown } from '../components/FilterDropdown';
import { SearchBar } from '../components/SearchBar';
import { useLearning } from '../context/LearningContext';
import { useToast } from '../context/ToastContext';
import { useRouter } from '../context/RouterContext';
import { useI18n } from '../i18n/useI18n';
import {
  filterAndSortCourses,
  type CourseSortOption,
  type DurationFilterOption,
} from '../lib/filters';
import { calculateCourseProgress, getCourseLessonsFlat } from '../lib/progress';
import type { CourseCategory, Difficulty, ProgrammingLanguage } from '../types/codelab';

interface CoursesPageProps {
  enrolledOnly?: boolean;
}

const CATEGORIES: Array<CourseCategory | 'All'> = [
  'All',
  'Programming Fundamentals',
  'Web Development',
  'Frontend Development',
  'Backend Development',
  'Data Science',
  'Computer Science',
  'Developer Tools',
];

const DIFFICULTIES: Array<Difficulty | 'All'> = [
  'All',
  'Beginner',
  'Intermediate',
  'Advanced',
];

const LANGUAGES: Array<{ label: string; value: ProgrammingLanguage | 'All' }> = [
  { label: 'All Languages', value: 'All' },
  { label: 'Python', value: 'python' },
  { label: 'JavaScript', value: 'javascript' },
  { label: 'TypeScript', value: 'typescript' },
  { label: 'HTML / CSS', value: 'html' },
  { label: 'SQL', value: 'sql' },
  { label: 'C', value: 'c' },
  { label: 'C++', value: 'cpp' },
  { label: 'Java', value: 'java' },
];

export function CoursesPage({ enrolledOnly = false }: CoursesPageProps) {
  const { navigate } = useRouter();
  const { showToast } = useToast();
  const { t } = useI18n();
  const {
    courses,
    enrolledCourseIds,
    savedCourseIds,
    toggleSavedCourse,
    completedLessonIds,
  } = useLearning();

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CourseCategory | 'All'>('All');
  const [difficulty, setDifficulty] = useState<Difficulty | 'All'>('All');
  const [language, setLanguage] = useState<ProgrammingLanguage | 'All'>('All');
  const [duration, setDuration] = useState<DurationFilterOption>('All');
  const [sort, setSort] = useState<CourseSortOption>('popular');

  useEffect(() => {
    const pendingSearch = window.sessionStorage.getItem('codelab_global_search');
    if (pendingSearch) {
      setQuery(pendingSearch);
      window.sessionStorage.removeItem('codelab_global_search');
    }
  }, []);

  const baseCourses = useMemo(() => {
    if (!enrolledOnly) return courses;
    return courses.filter((c) => enrolledCourseIds.includes(c.id));
  }, [courses, enrolledOnly, enrolledCourseIds]);

  const filteredCourses = useMemo(
    () =>
      filterAndSortCourses(baseCourses, {
        query,
        category,
        difficulty,
        language,
        duration,
        sort,
        completedLessonIds,
      }),
    [baseCourses, query, category, difficulty, language, duration, sort, completedLessonIds]
  );

  const resetFilters = () => {
    setQuery('');
    setCategory('All');
    setDifficulty('All');
    setLanguage('All');
    setDuration('All');
    setSort('popular');
  };

  const handleToggleBookmark = (courseId: string) => {
    const wasSaved = savedCourseIds.includes(courseId);
    toggleSavedCourse(courseId);
    showToast(
      wasSaved ? 'Removed course from Saved list.' : 'Saved course to My Learning.',
      'info'
    );
  };

  return (
    <AppLayout title={enrolledOnly ? t.nav.myLearning : t.courses.title}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#172033] dark:text-slate-100">
              {enrolledOnly ? t.nav.myLearning : t.courses.title}
            </h2>
            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
              {t.courses.subtitle}
            </p>
          </div>

          <span className="text-xs font-medium text-[#64748B] dark:text-slate-400 tabular-nums">
            {filteredCourses.length} / {baseCourses.length}
          </span>
        </div>

        {/* Search & Filter Controls */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder={t.courses.searchPlaceholder}
            label="Search courses"
            className="sm:col-span-2 lg:col-span-4"
          />
          <FilterDropdown
            label="Filter by category"
            value={category}
            onChange={(val) => setCategory(val as CourseCategory | 'All')}
            options={CATEGORIES.map((c) => ({
              label: c === 'All' ? t.courses.allCategories : c,
              value: c,
            }))}
            className="lg:col-span-2"
          />
          <FilterDropdown
            label="Filter by language"
            value={language}
            onChange={(val) => setLanguage(val as ProgrammingLanguage | 'All')}
            options={LANGUAGES.map((l) => ({
              label: l.value === 'All' ? t.courses.allLanguages : l.label,
              value: l.value,
            }))}
            className="lg:col-span-2"
          />
          <FilterDropdown
            label="Filter by difficulty"
            value={difficulty}
            onChange={(val) => setDifficulty(val as Difficulty | 'All')}
            options={DIFFICULTIES.map((d) => ({
              label: d === 'All' ? t.courses.allDifficulties : d,
              value: d,
            }))}
            className="lg:col-span-1"
          />
          <FilterDropdown
            label="Filter by duration"
            value={duration}
            onChange={(val) => setDuration(val as DurationFilterOption)}
            options={[
              { label: 'Any Length', value: 'All' },
              { label: 'Under 5h', value: 'short' },
              { label: '5–8 hours', value: 'medium' },
              { label: '8+ hours', value: 'long' },
            ]}
            className="lg:col-span-1"
          />
          <FilterDropdown
            label="Sort courses"
            value={sort}
            onChange={(val) => setSort(val as CourseSortOption)}
            options={[
              { label: 'Popular', value: 'popular' },
              { label: 'Newest', value: 'newest' },
              { label: 'Shortest', value: 'duration' },
              { label: 'Progress', value: 'progress' },
            ]}
            className="lg:col-span-2"
          />
        </div>

        {/* Results Grid */}
        {filteredCourses.length === 0 ? (
          <EmptyState
            title="No matching courses found"
            description="Try adjusting your search keywords or clearing category, language, and duration filters."
            actionLabel="Reset Filters"
            onAction={resetFilters}
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => {
              const isEnrolled = enrolledCourseIds.includes(course.id);
              const isSaved = savedCourseIds.includes(course.id);
              const prog = calculateCourseProgress(course, completedLessonIds);
              const lessons = getCourseLessonsFlat(course);
              const nextLesson =
                lessons.find((l) => !completedLessonIds.includes(l.id)) ?? lessons[0];

              return (
                <CourseCard
                  key={course.id}
                  course={course}
                  enrolled={isEnrolled}
                  isSaved={isSaved}
                  onToggleSave={handleToggleBookmark}
                  progressPercent={prog.percentage}
                  completedLessons={prog.completedCount}
                  onOpenCourse={(id) => navigate(`/courses/${id}`)}
                  onPrimaryAction={(c) => {
                    if (isEnrolled && nextLesson) {
                      navigate(`/learn/${c.id}/${nextLesson.id}`);
                    } else {
                      navigate(`/courses/${c.id}`);
                    }
                  }}
                />
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
