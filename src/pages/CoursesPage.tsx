import React, { useEffect, useMemo, useState } from 'react';
import { AppLayout } from '../components/AppLayout';
import { CourseCard } from '../components/CourseCard';
import { EmptyState } from '../components/EmptyState';
import { FilterDropdown } from '../components/FilterDropdown';
import { SearchBar } from '../components/SearchBar';
import { useLearning } from '../context/LearningContext';
import { useRouter } from '../context/RouterContext';
import { COURSES } from '../data/courses';
import { filterAndSortCourses, type CourseSortOption } from '../lib/filters';
import { calculateCourseProgress, getCourseLessonsFlat } from '../lib/progress';
import type { CourseCategory, Difficulty } from '../types/codelab';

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
];

const DIFFICULTIES: Array<Difficulty | 'All'> = [
  'All',
  'Beginner',
  'Intermediate',
  'Advanced',
];

export function CoursesPage({ enrolledOnly = false }: CoursesPageProps) {
  const { navigate } = useRouter();
  const { enrolledCourseIds, completedLessonIds } = useLearning();

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CourseCategory | 'All'>('All');
  const [difficulty, setDifficulty] = useState<Difficulty | 'All'>('All');
  const [sort, setSort] = useState<CourseSortOption>('popular');

  useEffect(() => {
    const pendingSearch = window.sessionStorage.getItem('codelab_global_search');
    if (pendingSearch) {
      setQuery(pendingSearch);
      window.sessionStorage.removeItem('codelab_global_search');
    }
  }, []);

  const baseCourses = useMemo(() => {
    if (!enrolledOnly) return COURSES;
    return COURSES.filter((c) => enrolledCourseIds.includes(c.id));
  }, [enrolledOnly, enrolledCourseIds]);

  const filteredCourses = useMemo(
    () =>
      filterAndSortCourses(baseCourses, {
        query,
        category,
        difficulty,
        sort,
      }),
    [baseCourses, query, category, difficulty, sort]
  );

  const resetFilters = () => {
    setQuery('');
    setCategory('All');
    setDifficulty('All');
    setSort('popular');
  };

  return (
    <AppLayout title={enrolledOnly ? 'My Learning' : 'Explore Courses'}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#172033] dark:text-slate-100">
              {enrolledOnly ? 'My Enrolled Courses' : 'Course Catalog'}
            </h2>
            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
              {enrolledOnly
                ? 'Resume active tracks or jump straight into your next lesson.'
                : 'Structured programming curricula built around hands-on coding exercises.'}
            </p>
          </div>

          <span className="text-xs font-medium text-[#64748B] dark:text-slate-400 tabular-nums">
            Showing {filteredCourses.length} of {baseCourses.length} courses
          </span>
        </div>

        {/* Search & Filter Controls */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search courses, topics, or instructors..."
            label="Search courses"
            className="md:col-span-5"
          />
          <FilterDropdown
            label="Filter by category"
            value={category}
            onChange={(val) => setCategory(val as CourseCategory | 'All')}
            options={CATEGORIES.map((c) => ({
              label: c === 'All' ? 'All Categories' : c,
              value: c,
            }))}
            className="md:col-span-3"
          />
          <FilterDropdown
            label="Filter by difficulty"
            value={difficulty}
            onChange={(val) => setDifficulty(val as Difficulty | 'All')}
            options={DIFFICULTIES.map((d) => ({
              label: d === 'All' ? 'All Levels' : d,
              value: d,
            }))}
            className="md:col-span-2"
          />
          <FilterDropdown
            label="Sort courses"
            value={sort}
            onChange={(val) => setSort(val as CourseSortOption)}
            options={[
              { label: 'Most Popular', value: 'popular' },
              { label: 'Newest First', value: 'newest' },
              { label: 'Shortest First', value: 'duration' },
            ]}
            className="md:col-span-2"
          />
        </div>

        {/* Results Grid */}
        {filteredCourses.length === 0 ? (
          <EmptyState
            title="No matching courses found"
            description="Try adjusting your search keywords or clearing category and difficulty filters."
            actionLabel="Reset Filters"
            onAction={resetFilters}
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => {
              const isEnrolled = enrolledCourseIds.includes(course.id);
              const prog = calculateCourseProgress(course, completedLessonIds);
              const lessons = getCourseLessonsFlat(course);
              const nextLesson =
                lessons.find((l) => !completedLessonIds.includes(l.id)) ?? lessons[0];

              return (
                <CourseCard
                  key={course.id}
                  course={course}
                  enrolled={isEnrolled}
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
