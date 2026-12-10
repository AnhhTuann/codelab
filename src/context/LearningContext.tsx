import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { COURSES as SEED_COURSES } from '../data/courses';
import { PRACTICE_CHALLENGES as SEED_CHALLENGES } from '../data/practice';
import { PROJECTS as SEED_PROJECTS } from '../data/projects';
import {
  INITIAL_ACTIVITIES,
  INITIAL_CERTIFICATES,
  INITIAL_CHALLENGE_STATUSES,
  INITIAL_COMPLETED_LESSON_IDS,
  INITIAL_ENROLLED_COURSE_IDS,
  INITIAL_GOALS,
  INITIAL_NOTIFICATIONS,
  INITIAL_SAVED_COURSE_IDS,
  INITIAL_SUBMISSIONS,
  INITIAL_USER,
} from '../data/user';
import { toggleLessonCompletion } from '../lib/progress';
import type {
  ActivityEntry,
  CertificateItem,
  ChallengeStatus,
  Course,
  ExerciseSubmission,
  LearningGoal,
  Lesson,
  NotificationItem,
  PracticeChallenge,
  ProgrammingLanguage,
  ProjectItem,
} from '../types/codelab';

export type ThemePreference = 'light' | 'dark' | 'system';

export interface NotificationSettings {
  dailyReminders: boolean;
  achievementAlerts: boolean;
  weeklySummary: boolean;
}

export interface PrivacySettings {
  publicProfile: boolean;
  showActivityFeed: boolean;
  showCompletedProjects: boolean;
}

interface PersistedState {
  courses: Course[];
  projects: ProjectItem[];
  challenges: PracticeChallenge[];
  enrolledCourseIds: string[];
  savedCourseIds: string[];
  completedLessonIds: string[];
  lastAccessedLessonByCourse: Record<string, string>;
  challengeStatuses: Record<string, ChallengeStatus>;
  submissions: ExerciseSubmission[];
  savedLessonCode: Record<string, string>;
  savedChallengeCode: Record<string, string>;
  savedProjectCode: Record<string, string>;
  startedProjectIds: string[];
  completedMilestoneIds: string[];
  goals: LearningGoal[];
  activities: ActivityEntry[];
  notifications: NotificationItem[];
  certificates: CertificateItem[];
  theme: ThemePreference;
  editorFontSize: number;
  weeklyTargetHours: number;
  dailyMinutesTarget: number;
  streakDays: number;
  isAuthenticated: boolean;
  userName: string;
  userRole: string;
  userEmail: string;
  userBio: string;
  userAvatarUrl: string;
  learningInterests: string[];
  preferredLanguages: ProgrammingLanguage[];
  notificationSettings: NotificationSettings;
  privacySettings: PrivacySettings;
}

const STORAGE_KEY = 'codelab_prototype_state_v2';

const DEFAULT_STATE: PersistedState = {
  courses: SEED_COURSES,
  projects: SEED_PROJECTS,
  challenges: SEED_CHALLENGES,
  enrolledCourseIds: INITIAL_ENROLLED_COURSE_IDS,
  savedCourseIds: INITIAL_SAVED_COURSE_IDS,
  completedLessonIds: INITIAL_COMPLETED_LESSON_IDS,
  lastAccessedLessonByCourse: {
    'python-fundamentals': 'py-1-2',
    'html-css-essentials': 'hc-1-1',
    'javascript-advanced': 'js-1-1',
    'sql-fundamentals': 'sql-1-1',
  },
  challengeStatuses: INITIAL_CHALLENGE_STATUSES,
  submissions: INITIAL_SUBMISSIONS,
  savedLessonCode: {},
  savedChallengeCode: {},
  savedProjectCode: {},
  startedProjectIds: ['personal-portfolio'],
  completedMilestoneIds: ['pp-1'],
  goals: INITIAL_GOALS,
  activities: INITIAL_ACTIVITIES,
  notifications: INITIAL_NOTIFICATIONS,
  certificates: INITIAL_CERTIFICATES,
  theme: 'light',
  editorFontSize: 14,
  weeklyTargetHours: INITIAL_USER.weeklyTargetHours,
  dailyMinutesTarget: INITIAL_USER.dailyMinutesTarget,
  streakDays: INITIAL_USER.streakDays,
  isAuthenticated: true,
  userName: INITIAL_USER.name,
  userRole: INITIAL_USER.role,
  userEmail: INITIAL_USER.email,
  userBio: INITIAL_USER.bio,
  userAvatarUrl: INITIAL_USER.avatarUrl,
  learningInterests: INITIAL_USER.learningInterests,
  preferredLanguages: INITIAL_USER.preferredLanguages,
  notificationSettings: {
    dailyReminders: true,
    achievementAlerts: true,
    weeklySummary: true,
  },
  privacySettings: {
    publicProfile: true,
    showActivityFeed: true,
    showCompletedProjects: true,
  },
};

function mergeById<T extends { id: string }>(seed: T[], stored?: T[]): T[] {
  if (!Array.isArray(stored) || stored.length === 0) return seed;
  const storedMap = new Map(stored.map((item) => [item.id, item]));
  const merged = seed.map((item) => storedMap.get(item.id) ?? item);
  const seedIds = new Set(seed.map((item) => item.id));
  const custom = stored.filter((item) => !seedIds.has(item.id));
  return [...merged, ...custom];
}

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      courses: mergeById(SEED_COURSES, parsed.courses),
      projects: mergeById(SEED_PROJECTS, parsed.projects),
      challenges: mergeById(SEED_CHALLENGES, parsed.challenges),
      notificationSettings: {
        ...DEFAULT_STATE.notificationSettings,
        ...(parsed.notificationSettings ?? {}),
      },
      privacySettings: {
        ...DEFAULT_STATE.privacySettings,
        ...(parsed.privacySettings ?? {}),
      },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export interface ProfileUpdatePayload {
  userName?: string;
  userRole?: string;
  userEmail?: string;
  userBio?: string;
  userAvatarUrl?: string;
  learningInterests?: string[];
  preferredLanguages?: ProgrammingLanguage[];
}

interface LearningContextValue extends PersistedState {
  resolvedTheme: 'light' | 'dark';
  enrollInCourse: (courseId: string, courseTitle?: string) => void;
  toggleSavedCourse: (courseId: string) => void;
  setLastAccessedLesson: (courseId: string, lessonId: string) => void;
  setLessonCompleted: (lessonId: string, completed: boolean, lessonTitle?: string, courseTitle?: string) => void;
  toggleLessonCompleted: (lessonId: string, lessonTitle?: string, courseTitle?: string) => void;
  saveLessonCode: (lessonId: string, code: string) => void;
  saveChallengeCode: (key: string, code: string) => void;
  saveProjectCode: (projectId: string, code: string) => void;
  updateChallengeStatus: (challengeId: string, status: ChallengeStatus, title?: string) => void;
  recordSubmission: (submission: Omit<ExerciseSubmission, 'id' | 'submittedAt'>) => void;
  startProject: (projectId: string, title?: string) => void;
  toggleProjectMilestone: (milestoneId: string) => void;
  toggleGoal: (goalId: string) => void;
  addGoal: (title: string, dueLabel: string) => void;
  markAllNotificationsRead: () => void;
  toggleTheme: () => void;
  setTheme: (theme: ThemePreference) => void;
  setEditorFontSize: (size: number) => void;
  setWeeklyTargetHours: (hours: number) => void;
  setDailyMinutesTarget: (minutes: number) => void;
  updateProfile: (payload: ProfileUpdatePayload) => void;
  updateNotificationSettings: (patch: Partial<NotificationSettings>) => void;
  updatePrivacySettings: (patch: Partial<PrivacySettings>) => void;
  signInDemo: (email: string) => void;
  registerDemo: (name: string, email: string) => void;
  signOutDemo: () => void;
  addCourse: (course: Course) => void;
  updateCourse: (course: Course) => void;
  deleteCourse: (courseId: string) => void;
  addLessonToCourse: (courseId: string, chapterId: string, lesson: Lesson) => void;
  deleteLessonFromCourse: (courseId: string, lessonId: string) => void;
  addChallenge: (challenge: PracticeChallenge) => void;
  deleteChallenge: (challengeId: string) => void;
  addProject: (project: ProjectItem) => void;
  deleteProject: (projectId: string) => void;
  resetDemoProgress: () => void;
  hoursLearned: number;
}

const LearningContext = createContext<LearningContextValue | null>(null);

export function LearningProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [systemDark, setSystemDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (!window.matchMedia) return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  const resolvedTheme: 'light' | 'dark' =
    state.theme === 'system' ? (systemDark ? 'dark' : 'light') : state.theme;

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (resolvedTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [resolvedTheme]);

  const enrollInCourse = useCallback((courseId: string, courseTitle?: string) => {
    setState((prev) => {
      if (prev.enrolledCourseIds.includes(courseId)) return prev;
      const nextActivity: ActivityEntry = {
        id: `act-${Date.now()}`,
        title: `Enrolled in ${courseTitle || courseId}`,
        context: 'Course Catalog',
        timestamp: 'Just now',
        type: 'enrollment',
      };
      return {
        ...prev,
        enrolledCourseIds: [...prev.enrolledCourseIds, courseId],
        activities: [nextActivity, ...prev.activities].slice(0, 15),
      };
    });
  }, []);

  const toggleSavedCourse = useCallback((courseId: string) => {
    setState((prev) => {
      const exists = prev.savedCourseIds.includes(courseId);
      return {
        ...prev,
        savedCourseIds: exists
          ? prev.savedCourseIds.filter((id) => id !== courseId)
          : [...prev.savedCourseIds, courseId],
      };
    });
  }, []);

  const setLastAccessedLesson = useCallback((courseId: string, lessonId: string) => {
    setState((prev) => ({
      ...prev,
      lastAccessedLessonByCourse: {
        ...prev.lastAccessedLessonByCourse,
        [courseId]: lessonId,
      },
    }));
  }, []);

  const setLessonCompleted = useCallback(
    (lessonId: string, completed: boolean, lessonTitle?: string, courseTitle?: string) => {
      setState((prev) => {
        const wasCompleted = prev.completedLessonIds.includes(lessonId);
        const nextIds = toggleLessonCompletion(prev.completedLessonIds, lessonId, completed);
        let nextActivities = prev.activities;
        if (completed && !wasCompleted && lessonTitle) {
          nextActivities = [
            {
              id: `act-${Date.now()}`,
              title: `Completed "${lessonTitle}"`,
              context: courseTitle || 'Lesson Workspace',
              timestamp: 'Just now',
              type: 'lesson' as const,
            },
            ...prev.activities,
          ].slice(0, 15);
        }
        return {
          ...prev,
          completedLessonIds: nextIds,
          activities: nextActivities,
        };
      });
    },
    []
  );

  const toggleLessonCompleted = useCallback(
    (lessonId: string, lessonTitle?: string, courseTitle?: string) => {
      setState((prev) => {
        const wasCompleted = prev.completedLessonIds.includes(lessonId);
        const nextIds = toggleLessonCompletion(prev.completedLessonIds, lessonId);
        let nextActivities = prev.activities;
        if (!wasCompleted && lessonTitle) {
          nextActivities = [
            {
              id: `act-${Date.now()}`,
              title: `Completed "${lessonTitle}"`,
              context: courseTitle || 'Lesson Workspace',
              timestamp: 'Just now',
              type: 'lesson' as const,
            },
            ...prev.activities,
          ].slice(0, 15);
        }
        return {
          ...prev,
          completedLessonIds: nextIds,
          activities: nextActivities,
        };
      });
    },
    []
  );

  const saveLessonCode = useCallback((lessonId: string, code: string) => {
    setState((prev) => ({
      ...prev,
      savedLessonCode: { ...prev.savedLessonCode, [lessonId]: code },
    }));
  }, []);

  const saveChallengeCode = useCallback((key: string, code: string) => {
    setState((prev) => ({
      ...prev,
      savedChallengeCode: { ...prev.savedChallengeCode, [key]: code },
    }));
  }, []);

  const saveProjectCode = useCallback((projectId: string, code: string) => {
    setState((prev) => ({
      ...prev,
      savedProjectCode: { ...prev.savedProjectCode, [projectId]: code },
    }));
  }, []);

  const updateChallengeStatus = useCallback(
    (challengeId: string, status: ChallengeStatus, title?: string) => {
      setState((prev) => {
        const prevStatus = prev.challengeStatuses[challengeId];
        let nextActivities = prev.activities;
        if (status === 'Completed' && prevStatus !== 'Completed' && title) {
          nextActivities = [
            {
              id: `act-${Date.now()}`,
              title: `Solved "${title}"`,
              context: 'Practice Center',
              timestamp: 'Just now',
              type: 'practice' as const,
            },
            ...prev.activities,
          ].slice(0, 15);
        }
        return {
          ...prev,
          challengeStatuses: { ...prev.challengeStatuses, [challengeId]: status },
          activities: nextActivities,
        };
      });
    },
    []
  );

  const recordSubmission = useCallback(
    (submission: Omit<ExerciseSubmission, 'id' | 'submittedAt'>) => {
      const now = new Date();
      const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const entry: ExerciseSubmission = {
        ...submission,
        id: `sub-${Date.now()}`,
        submittedAt: `Today, ${formattedTime}`,
      };
      setState((prev) => ({
        ...prev,
        submissions: [entry, ...prev.submissions].slice(0, 50),
      }));
    },
    []
  );

  const startProject = useCallback((projectId: string, title?: string) => {
    setState((prev) => {
      if (prev.startedProjectIds.includes(projectId)) return prev;
      const nextActivities: ActivityEntry[] = title
        ? [
            {
              id: `act-${Date.now()}`,
              title: `Started project "${title}"`,
              context: 'Projects',
              timestamp: 'Just now',
              type: 'project' as const,
            },
            ...prev.activities,
          ].slice(0, 15)
        : prev.activities;
      return {
        ...prev,
        startedProjectIds: [...prev.startedProjectIds, projectId],
        activities: nextActivities,
      };
    });
  }, []);

  const toggleProjectMilestone = useCallback((milestoneId: string) => {
    setState((prev) => {
      const exists = prev.completedMilestoneIds.includes(milestoneId);
      return {
        ...prev,
        completedMilestoneIds: exists
          ? prev.completedMilestoneIds.filter((id) => id !== milestoneId)
          : [...prev.completedMilestoneIds, milestoneId],
      };
    });
  }, []);

  const toggleGoal = useCallback((goalId: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) =>
        g.id === goalId ? { ...g, completed: !g.completed } : g
      ),
    }));
  }, []);

  const addGoal = useCallback((title: string, dueLabel: string) => {
    const clean = title.trim();
    if (!clean) return;
    setState((prev) => ({
      ...prev,
      goals: [
        {
          id: `g-${Date.now()}`,
          title: clean,
          dueLabel: dueLabel.trim() || 'This Week',
          completed: false,
        },
        ...prev.goals,
      ],
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => {
      const current = prev.theme === 'system' ? (systemDark ? 'dark' : 'light') : prev.theme;
      return {
        ...prev,
        theme: current === 'light' ? 'dark' : 'light',
      };
    });
  }, [systemDark]);

  const setTheme = useCallback((theme: ThemePreference) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const setEditorFontSize = useCallback((editorFontSize: number) => {
    setState((prev) => ({ ...prev, editorFontSize }));
  }, []);

  const setWeeklyTargetHours = useCallback((weeklyTargetHours: number) => {
    setState((prev) => ({ ...prev, weeklyTargetHours }));
  }, []);

  const setDailyMinutesTarget = useCallback((dailyMinutesTarget: number) => {
    setState((prev) => ({ ...prev, dailyMinutesTarget }));
  }, []);

  const updateProfile = useCallback((payload: ProfileUpdatePayload) => {
    setState((prev) => ({
      ...prev,
      userName: payload.userName !== undefined ? payload.userName.trim() || prev.userName : prev.userName,
      userRole: payload.userRole !== undefined ? payload.userRole.trim() || prev.userRole : prev.userRole,
      userEmail: payload.userEmail !== undefined ? payload.userEmail.trim() || prev.userEmail : prev.userEmail,
      userBio: payload.userBio !== undefined ? payload.userBio.trim() : prev.userBio,
      userAvatarUrl: payload.userAvatarUrl ?? prev.userAvatarUrl,
      learningInterests: payload.learningInterests ?? prev.learningInterests,
      preferredLanguages: payload.preferredLanguages ?? prev.preferredLanguages,
    }));
  }, []);

  const updateNotificationSettings = useCallback((patch: Partial<NotificationSettings>) => {
    setState((prev) => ({
      ...prev,
      notificationSettings: { ...prev.notificationSettings, ...patch },
    }));
  }, []);

  const updatePrivacySettings = useCallback((patch: Partial<PrivacySettings>) => {
    setState((prev) => ({
      ...prev,
      privacySettings: { ...prev.privacySettings, ...patch },
    }));
  }, []);

  const signInDemo = useCallback((email: string) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      userEmail: email.trim() || prev.userEmail,
    }));
  }, []);

  const registerDemo = useCallback((name: string, email: string) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      userName: name.trim() || prev.userName,
      userEmail: email.trim() || prev.userEmail,
    }));
  }, []);

  const signOutDemo = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: false,
    }));
  }, []);

  // Admin CRUD actions
  const addCourse = useCallback((course: Course) => {
    setState((prev) => ({
      ...prev,
      courses: [course, ...prev.courses],
    }));
  }, []);

  const updateCourse = useCallback((course: Course) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.map((c) => (c.id === course.id ? course : c)),
    }));
  }, []);

  const deleteCourse = useCallback((courseId: string) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.filter((c) => c.id !== courseId),
      enrolledCourseIds: prev.enrolledCourseIds.filter((id) => id !== courseId),
      savedCourseIds: prev.savedCourseIds.filter((id) => id !== courseId),
    }));
  }, []);

  const addLessonToCourse = useCallback((courseId: string, chapterId: string, lesson: Lesson) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.map((course) => {
        if (course.id !== courseId) return course;
        const nextChapters = course.chapters.map((ch) =>
          ch.id === chapterId ? { ...ch, lessons: [...ch.lessons, lesson] } : ch
        );
        const total = nextChapters.reduce((sum, ch) => sum + ch.lessons.length, 0);
        return { ...course, chapters: nextChapters, lessonsCount: total };
      }),
    }));
  }, []);

  const deleteLessonFromCourse = useCallback((courseId: string, lessonId: string) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.map((course) => {
        if (course.id !== courseId) return course;
        const nextChapters = course.chapters.map((ch) => ({
          ...ch,
          lessons: ch.lessons.filter((l) => l.id !== lessonId),
        }));
        const total = nextChapters.reduce((sum, ch) => sum + ch.lessons.length, 0);
        return { ...course, chapters: nextChapters, lessonsCount: total };
      }),
      completedLessonIds: prev.completedLessonIds.filter((id) => id !== lessonId),
    }));
  }, []);

  const addChallenge = useCallback((challenge: PracticeChallenge) => {
    setState((prev) => ({
      ...prev,
      challenges: [challenge, ...prev.challenges],
    }));
  }, []);

  const deleteChallenge = useCallback((challengeId: string) => {
    setState((prev) => ({
      ...prev,
      challenges: prev.challenges.filter((ch) => ch.id !== challengeId),
    }));
  }, []);

  const addProject = useCallback((project: ProjectItem) => {
    setState((prev) => ({
      ...prev,
      projects: [project, ...prev.projects],
    }));
  }, []);

  const deleteProject = useCallback((projectId: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== projectId),
    }));
  }, []);

  const resetDemoProgress = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  const deltaLessons = Math.max(
    0,
    state.completedLessonIds.length - INITIAL_COMPLETED_LESSON_IDS.length
  );
  const hoursLearned = Number((INITIAL_USER.hoursLearnedBase + deltaLessons * 0.5).toFixed(1));

  return (
    <LearningContext.Provider
      value={{
        ...state,
        resolvedTheme,
        enrollInCourse,
        toggleSavedCourse,
        setLastAccessedLesson,
        setLessonCompleted,
        toggleLessonCompleted,
        saveLessonCode,
        saveChallengeCode,
        saveProjectCode,
        updateChallengeStatus,
        recordSubmission,
        startProject,
        toggleProjectMilestone,
        toggleGoal,
        addGoal,
        markAllNotificationsRead,
        toggleTheme,
        setTheme,
        setEditorFontSize,
        setWeeklyTargetHours,
        setDailyMinutesTarget,
        updateProfile,
        updateNotificationSettings,
        updatePrivacySettings,
        signInDemo,
        registerDemo,
        signOutDemo,
        addCourse,
        updateCourse,
        deleteCourse,
        addLessonToCourse,
        deleteLessonFromCourse,
        addChallenge,
        deleteChallenge,
        addProject,
        deleteProject,
        resetDemoProgress,
        hoursLearned,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
}

export function useLearning() {
  const ctx = useContext(LearningContext);
  if (!ctx) throw new Error('useLearning must be used within LearningProvider');
  return ctx;
}
