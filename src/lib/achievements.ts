import type {
  AchievementDefinition,
  ChallengeStatus,
  ComputedAchievement,
  Course,
  ExerciseSubmission,
  ProjectItem,
} from '../types/codelab';

export const ACHIEVEMENT_DEFINITIONS: AchievementDefinition[] = [
  {
    id: 'ach-first-lesson',
    title: 'First Lesson',
    description: 'Complete your first interactive lesson in any course.',
    category: 'Courses',
    targetValue: 1,
    iconName: 'book',
  },
  {
    id: 'ach-first-exercise',
    title: 'First Exercise',
    description: 'Pass all automated checks on a practice challenge.',
    category: 'Practice',
    targetValue: 1,
    iconName: 'code',
  },
  {
    id: 'ach-python-beginner',
    title: 'Python Beginner',
    description: 'Complete at least 3 lessons in Python Fundamentals.',
    category: 'Courses',
    targetValue: 3,
    iconName: 'terminal',
  },
  {
    id: 'ach-js-explorer',
    title: 'JavaScript Explorer',
    description: 'Complete lessons across JavaScript Fundamentals or Advanced.',
    category: 'Courses',
    targetValue: 2,
    iconName: 'layers',
  },
  {
    id: 'ach-10-lessons',
    title: '10 Lessons Completed',
    description: 'Reach 10 completed interactive lessons across your tracks.',
    category: 'Courses',
    targetValue: 10,
    iconName: 'check',
  },
  {
    id: 'ach-20-problems',
    title: 'Problem Solver',
    description: 'Solve 10 coding challenges in the Practice Center.',
    category: 'Practice',
    targetValue: 10,
    iconName: 'award',
  },
  {
    id: 'ach-first-project',
    title: 'First Project Completed',
    description: 'Finish every milestone in a guided portfolio project.',
    category: 'Projects',
    targetValue: 1,
    iconName: 'folder',
  },
  {
    id: 'ach-7-day-streak',
    title: '7-Day Learning Streak',
    description: 'Maintain consistent daily coding sessions for 7 consecutive days.',
    category: 'Consistency',
    targetValue: 7,
    iconName: 'flame',
  },
];

export interface AchievementMetricsInput {
  completedLessonIds: string[];
  challengeStatuses: Record<string, ChallengeStatus>;
  completedMilestoneIds: string[];
  courses: Course[];
  projects: ProjectItem[];
  streakDays: number;
}

export function computeAchievements(
  input: AchievementMetricsInput
): ComputedAchievement[] {
  const solvedProblems = Object.values(input.challengeStatuses).filter(
    (s) => s === 'Completed'
  ).length;

  const pythonCourse = input.courses.find((c) => c.id === 'python-fundamentals');
  const pythonCompleted = pythonCourse
    ? pythonCourse.chapters
        .flatMap((ch) => ch.lessons)
        .filter((l) => input.completedLessonIds.includes(l.id)).length
    : 0;

  const jsCompleted = input.courses
    .filter((c) => c.primaryLanguage === 'javascript')
    .flatMap((c) => c.chapters.flatMap((ch) => ch.lessons))
    .filter((l) => input.completedLessonIds.includes(l.id)).length;

  const completedProjectsCount = input.projects.filter(
    (p) =>
      p.milestones.length > 0 &&
      p.milestones.every((m) => input.completedMilestoneIds.includes(m.id))
  ).length;

  const metricById: Record<string, number> = {
    'ach-first-lesson': input.completedLessonIds.length,
    'ach-first-exercise': solvedProblems,
    'ach-python-beginner': pythonCompleted,
    'ach-js-explorer': jsCompleted,
    'ach-10-lessons': input.completedLessonIds.length,
    'ach-20-problems': solvedProblems,
    'ach-first-project': completedProjectsCount,
    'ach-7-day-streak': input.streakDays,
  };

  return ACHIEVEMENT_DEFINITIONS.map((def) => {
    const currentValue = Math.min(def.targetValue, metricById[def.id] ?? 0);
    const unlocked = currentValue >= def.targetValue;
    const progressPercent = Math.round((currentValue / def.targetValue) * 100);
    return {
      ...def,
      currentValue,
      unlocked,
      progressPercent,
      unlockedAt: unlocked ? 'December 2026' : undefined,
    };
  });
}

export function computePracticeStats(
  challengeStatuses: Record<string, ChallengeStatus>,
  submissions: ExerciseSubmission[],
  streakDays: number
) {
  const solvedCount = Object.values(challengeStatuses).filter(
    (s) => s === 'Completed'
  ).length;
  const totalSubmissions = submissions.length;
  const passedSubmissions = submissions.filter((s) => s.passed).length;
  const successRate =
    totalSubmissions === 0
      ? 100
      : Math.round((passedSubmissions / totalSubmissions) * 100);

  return {
    solvedCount,
    streakDays,
    successRate,
    totalSubmissions,
  };
}
