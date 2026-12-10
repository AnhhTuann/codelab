import type { Course, Lesson } from '../types/codelab';

export function calculateCourseProgress(
  course: Course,
  completedLessonIds: string[]
): { completedCount: number; totalCount: number; percentage: number } {
  const lessons = course.chapters.flatMap((ch) => ch.lessons);
  const totalCount = lessons.length;
  if (totalCount === 0) {
    return { completedCount: 0, totalCount: 0, percentage: 0 };
  }
  const completedSet = new Set(completedLessonIds);
  const completedCount = lessons.filter((l) => completedSet.has(l.id)).length;
  const percentage = Math.round((completedCount / totalCount) * 100);
  return { completedCount, totalCount, percentage };
}

export function toggleLessonCompletion(
  completedLessonIds: string[],
  lessonId: string,
  forceCompleted?: boolean
): string[] {
  const exists = completedLessonIds.includes(lessonId);
  if (forceCompleted === true) {
    return exists ? completedLessonIds : [...completedLessonIds, lessonId];
  }
  if (forceCompleted === false) {
    return exists ? completedLessonIds.filter((id) => id !== lessonId) : completedLessonIds;
  }
  return exists
    ? completedLessonIds.filter((id) => id !== lessonId)
    : [...completedLessonIds, lessonId];
}

export function getCourseLessonsFlat(course: Course): Lesson[] {
  return course.chapters.flatMap((ch) => ch.lessons);
}

export function getAdjacentLessons(
  course: Course,
  currentLessonId: string
): { previous: Lesson | null; next: Lesson | null; currentIndex: number; total: number } {
  const lessons = getCourseLessonsFlat(course);
  const index = lessons.findIndex((l) => l.id === currentLessonId);
  if (index === -1) {
    return { previous: null, next: null, currentIndex: -1, total: lessons.length };
  }
  return {
    previous: index > 0 ? lessons[index - 1] : null,
    next: index < lessons.length - 1 ? lessons[index + 1] : null,
    currentIndex: index,
    total: lessons.length,
  };
}

export function calculateWeeklyGoalPercent(
  hoursThisWeek: number,
  weeklyTargetHours: number
): number {
  if (weeklyTargetHours <= 0) return 0;
  return Math.min(100, Math.round((hoursThisWeek / weeklyTargetHours) * 100));
}
