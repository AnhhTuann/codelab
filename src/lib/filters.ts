import type {
  ChallengeDifficulty,
  ChallengeStatus,
  Course,
  CourseCategory,
  Difficulty,
  PracticeChallenge,
  ProgrammingLanguage,
} from '../types/codelab';

export type CourseSortOption = 'popular' | 'newest' | 'duration';

export interface CourseFilterParams {
  query: string;
  category: CourseCategory | 'All';
  difficulty: Difficulty | 'All';
  sort: CourseSortOption;
}

export function filterAndSortCourses(
  courses: Course[],
  params: CourseFilterParams
): Course[] {
  const normalizedQuery = params.query.trim().toLowerCase();

  const filtered = courses.filter((course) => {
    const matchesQuery =
      !normalizedQuery ||
      course.title.toLowerCase().includes(normalizedQuery) ||
      course.shortDescription.toLowerCase().includes(normalizedQuery) ||
      course.category.toLowerCase().includes(normalizedQuery) ||
      course.instructor.name.toLowerCase().includes(normalizedQuery);

    const matchesCategory =
      params.category === 'All' || course.category === params.category;

    const matchesDifficulty =
      params.difficulty === 'All' || course.difficulty === params.difficulty;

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

export interface PracticeFilterParams {
  query: string;
  difficulty: ChallengeDifficulty | 'All';
  language: ProgrammingLanguage | 'All';
  status: ChallengeStatus | 'All';
}

export function filterChallenges(
  challenges: PracticeChallenge[],
  statuses: Record<string, ChallengeStatus>,
  params: PracticeFilterParams
): PracticeChallenge[] {
  const normalizedQuery = params.query.trim().toLowerCase();

  return challenges.filter((challenge) => {
    const status = statuses[challenge.id] ?? 'Not Started';
    const matchesQuery =
      !normalizedQuery ||
      challenge.title.toLowerCase().includes(normalizedQuery) ||
      challenge.description.toLowerCase().includes(normalizedQuery) ||
      challenge.category.toLowerCase().includes(normalizedQuery);

    const matchesDifficulty =
      params.difficulty === 'All' || challenge.difficulty === params.difficulty;

    const matchesLanguage =
      params.language === 'All' || challenge.languages.includes(params.language);

    const matchesStatus =
      params.status === 'All' || status === params.status;

    return matchesQuery && matchesDifficulty && matchesLanguage && matchesStatus;
  });
}
