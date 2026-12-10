import type {
  ChallengeDifficulty,
  ChallengeStatus,
  ChallengeTopic,
  Course,
  CourseCategory,
  Difficulty,
  PracticeChallenge,
  ProgrammingLanguage,
  ProjectCategory,
  ProjectItem,
} from '../types/codelab';
import { calculateCourseProgress } from './progress';

export type CourseSortOption = 'popular' | 'newest' | 'duration' | 'progress';
export type DurationFilterOption = 'All' | 'short' | 'medium' | 'long';

export interface CourseFilterParams {
  query: string;
  category: CourseCategory | 'All';
  difficulty: Difficulty | 'All';
  language?: ProgrammingLanguage | 'All';
  duration?: DurationFilterOption;
  sort: CourseSortOption;
  completedLessonIds?: string[];
}

export function filterAndSortCourses(
  courses: Course[],
  params: CourseFilterParams
): Course[] {
  const normalizedQuery = params.query.trim().toLowerCase();
  const langFilter = params.language ?? 'All';
  const durFilter = params.duration ?? 'All';

  const filtered = courses.filter((course) => {
    const matchesQuery =
      !normalizedQuery ||
      course.title.toLowerCase().includes(normalizedQuery) ||
      course.shortDescription.toLowerCase().includes(normalizedQuery) ||
      course.category.toLowerCase().includes(normalizedQuery) ||
      course.primaryLanguage.toLowerCase().includes(normalizedQuery) ||
      course.instructor.name.toLowerCase().includes(normalizedQuery);

    const matchesCategory =
      params.category === 'All' || course.category === params.category;

    const matchesDifficulty =
      params.difficulty === 'All' || course.difficulty === params.difficulty;

    const matchesLanguage =
      langFilter === 'All' || course.primaryLanguage === langFilter;

    const matchesDuration =
      durFilter === 'All' ||
      (durFilter === 'short' && course.estimatedHours < 5) ||
      (durFilter === 'medium' && course.estimatedHours >= 5 && course.estimatedHours <= 8) ||
      (durFilter === 'long' && course.estimatedHours > 8);

    return (
      matchesQuery &&
      matchesCategory &&
      matchesDifficulty &&
      matchesLanguage &&
      matchesDuration
    );
  });

  return [...filtered].sort((a, b) => {
    if (params.sort === 'newest') {
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    }
    if (params.sort === 'duration') {
      return a.estimatedHours - b.estimatedHours;
    }
    if (params.sort === 'progress') {
      const doneIds = params.completedLessonIds ?? [];
      const progA = calculateCourseProgress(a, doneIds).percentage;
      const progB = calculateCourseProgress(b, doneIds).percentage;
      return progB - progA;
    }
    return b.popularityScore - a.popularityScore;
  });
}

export interface PracticeFilterParams {
  query: string;
  difficulty: ChallengeDifficulty | 'All';
  language: ProgrammingLanguage | 'All';
  topic?: ChallengeTopic | 'All';
  status: ChallengeStatus | 'All' | 'Unsolved';
}

export function filterChallenges(
  challenges: PracticeChallenge[],
  statuses: Record<string, ChallengeStatus>,
  params: PracticeFilterParams
): PracticeChallenge[] {
  const normalizedQuery = params.query.trim().toLowerCase();
  const topicFilter = params.topic ?? 'All';

  return challenges.filter((challenge) => {
    const status = statuses[challenge.id] ?? 'Not Started';
    const matchesQuery =
      !normalizedQuery ||
      challenge.title.toLowerCase().includes(normalizedQuery) ||
      challenge.description.toLowerCase().includes(normalizedQuery) ||
      challenge.topic.toLowerCase().includes(normalizedQuery) ||
      challenge.category.toLowerCase().includes(normalizedQuery);

    const matchesDifficulty =
      params.difficulty === 'All' || challenge.difficulty === params.difficulty;

    const matchesLanguage =
      params.language === 'All' || challenge.languages.includes(params.language);

    const matchesTopic =
      topicFilter === 'All' || challenge.topic === topicFilter;

    const matchesStatus =
      params.status === 'All' ||
      (params.status === 'Unsolved' ? status !== 'Completed' : status === params.status);

    return (
      matchesQuery &&
      matchesDifficulty &&
      matchesLanguage &&
      matchesTopic &&
      matchesStatus
    );
  });
}

export type ProjectSortOption = 'popular' | 'newest' | 'duration';

export interface ProjectFilterParams {
  query: string;
  category: ProjectCategory | 'All';
  difficulty: Difficulty | 'All';
  sort: ProjectSortOption;
}

export function filterAndSortProjects(
  projects: ProjectItem[],
  params: ProjectFilterParams
): ProjectItem[] {
  const normalizedQuery = params.query.trim().toLowerCase();

  const filtered = projects.filter((project) => {
    const matchesQuery =
      !normalizedQuery ||
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.description.toLowerCase().includes(normalizedQuery) ||
      project.skills.some((s) => s.toLowerCase().includes(normalizedQuery));

    const matchesCategory =
      params.category === 'All' || project.category === params.category;

    const matchesDifficulty =
      params.difficulty === 'All' || project.difficulty === params.difficulty;

    return matchesQuery && matchesCategory && matchesDifficulty;
  });

  return [...filtered].sort((a, b) => {
    if (params.sort === 'newest') {
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    }
    if (params.sort === 'duration') {
      return a.estimatedHours - b.estimatedHours;
    }
    return b.popularityScore - a.popularityScore;
  });
}
