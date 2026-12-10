import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  INITIAL_ACTIVITIES,
  INITIAL_CERTIFICATES,
  INITIAL_CHALLENGE_STATUSES,
  INITIAL_COMPLETED_LESSON_IDS,
  INITIAL_ENROLLED_COURSE_IDS,
  INITIAL_GOALS,
  INITIAL_NOTIFICATIONS,
  INITIAL_USER,
} from '../data/user';
import { toggleLessonCompletion } from '../lib/progress';
import type {
  ActivityEntry,
  CertificateItem,
  ChallengeStatus,
  LearningGoal,
  NotificationItem,
} from '../types/codelab';

interface PersistedState {
  enrolledCourseIds: string[];
  completedLessonIds: string[];
  challengeStatuses: Record<string, ChallengeStatus>;
  savedLessonCode: Record<string, string>;
  savedChallengeCode: Record<string, string>;
  startedProjectIds: string[];
  completedMilestoneIds: string[];
  goals: LearningGoal[];
  activities: ActivityEntry[];
  notifications: NotificationItem[];
  certificates: CertificateItem[];
  theme: 'light' | 'dark';
  editorFontSize: number;
  weeklyTargetHours: number;
  userName: string;
  userRole: string;
}

const STORAGE_KEY = 'codelab_prototype_state_v1';

const DEFAULT_STATE: PersistedState = {
  enrolledCourseIds: INITIAL_ENROLLED_COURSE_IDS,
  completedLessonIds: INITIAL_COMPLETED_LESSON_IDS,
  challengeStatuses: INITIAL_CHALLENGE_STATUSES,
  savedLessonCode: {},
  savedChallengeCode: {},
  startedProjectIds: ['personal-portfolio'],
  completedMilestoneIds: ['pp-1'],
  goals: INITIAL_GOALS,
  activities: INITIAL_ACTIVITIES,
  notifications: INITIAL_NOTIFICATIONS,
  certificates: INITIAL_CERTIFICATES,
  theme: 'light',
  editorFontSize: 14,
  weeklyTargetHours: INITIAL_USER.weeklyTargetHours,
  userName: INITIAL_USER.name,
  userRole: INITIAL_USER.role,
};

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

interface LearningContextValue extends PersistedState {
  enrollInCourse: (courseId: string, courseTitle?: string) => void;
  setLessonCompleted: (lessonId: string, completed: boolean, lessonTitle?: string, courseTitle?: string) => void;
  toggleLessonCompleted: (lessonId: string, lessonTitle?: string, courseTitle?: string) => void;
  saveLessonCode: (lessonId: string, code: string) => void;
  saveChallengeCode: (key: string, code: string) => void;
  updateChallengeStatus: (challengeId: string, status: ChallengeStatus, title?: string) => void;
  startProject: (projectId: string, title?: string) => void;
  toggleProjectMilestone: (milestoneId: string) => void;
  toggleGoal: (goalId: string) => void;
  addGoal: (title: string, dueLabel: string) => void;
  markAllNotificationsRead: () => void;
  toggleTheme: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  setEditorFontSize: (size: number) => void;
  setWeeklyTargetHours: (hours: number) => void;
  updateProfile: (name: string, role: string) => void;
  resetDemoProgress: () => void;
  hoursLearned: number;
}

const LearningContext = createContext<LearningContextValue | null>(null);

export function LearningProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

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
        activities: [nextActivity, ...prev.activities].slice(0, 10),
      };
    });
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
          ].slice(0, 10);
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
          ].slice(0, 10);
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
          ].slice(0, 10);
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
          ].slice(0, 10)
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
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  }, []);

  const setTheme = useCallback((theme: 'light' | 'dark') => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const setEditorFontSize = useCallback((editorFontSize: number) => {
    setState((prev) => ({ ...prev, editorFontSize }));
  }, []);

  const setWeeklyTargetHours = useCallback((weeklyTargetHours: number) => {
    setState((prev) => ({ ...prev, weeklyTargetHours }));
  }, []);

  const updateProfile = useCallback((userName: string, userRole: string) => {
    setState((prev) => ({
      ...prev,
      userName: userName.trim() || prev.userName,
      userRole: userRole.trim() || prev.userRole,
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
        enrollInCourse,
        setLessonCompleted,
        toggleLessonCompleted,
        saveLessonCode,
        saveChallengeCode,
        updateChallengeStatus,
        startProject,
        toggleProjectMilestone,
        toggleGoal,
        addGoal,
        markAllNotificationsRead,
        toggleTheme,
        setTheme,
        setEditorFontSize,
        setWeeklyTargetHours,
        updateProfile,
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
