import type {
  ActivityEntry,
  CertificateItem,
  ChallengeStatus,
  Course,
  ExerciseSubmission,
  LearningGoal,
  NotificationItem,
  PracticeChallenge,
  ProgrammingLanguage,
  ProjectItem,
  UiLanguage,
} from '../types/codelab';

export const STORAGE_SCHEMA_VERSION = 3;
export const STORAGE_KEY = 'codelab_state_v3';
export const LEGACY_STORAGE_KEY_V2 = 'codelab_prototype_state_v2';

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

export interface PersistedState {
  schemaVersion: number;
  language: UiLanguage;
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

export interface StorageLike {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  removeItem?: (key: string) => void;
}

export interface LoadStateResult {
  state: PersistedState;
  recoveredFromCorruption: boolean;
  migratedFromVersion?: number;
}

export interface SaveStateResult {
  ok: boolean;
  warning?: 'quota_exceeded' | 'write_failed';
}

const SENSITIVE_KEYS = new Set([
  'password',
  'passwordHash',
  'passcode',
  'secret',
  'authToken',
  'accessToken',
  'refreshToken',
]);

export function sanitizeStateForStorage(raw: Record<string, unknown>): Record<string, unknown> {
  const sanitized: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(raw)) {
    if (SENSITIVE_KEYS.has(key)) continue;
    sanitized[key] = val;
  }
  return sanitized;
}

function mergeWithFreshSeed<T extends { id: string }>(
  seed: T[],
  stored: unknown,
  preserveExistingBuiltins: boolean
): T[] {
  if (!Array.isArray(stored) || stored.length === 0) return seed;
  const validStored = stored.filter(
    (item): item is T => Boolean(item && typeof item === 'object' && typeof (item as { id?: unknown }).id === 'string')
  );
  const seedIds = new Set(seed.map((s) => s.id));
  const storedMap = new Map(validStored.map((item) => [item.id, item]));

  const base = preserveExistingBuiltins
    ? seed.map((item) => storedMap.get(item.id) ?? item)
    : seed;

  const customItems = validStored.filter((item) => !seedIds.has(item.id));
  return [...base, ...customItems];
}

function normalizeLanguage(lang: unknown, fallback: UiLanguage): UiLanguage {
  return lang === 'vi' || lang === 'en' ? lang : fallback;
}

function normalizeStringArray(val: unknown, fallback: string[]): string[] {
  if (!Array.isArray(val)) return fallback;
  return val.filter((v): v is string => typeof v === 'string');
}

export function migrateAndValidateState(
  parsed: unknown,
  defaultState: PersistedState,
  seedCourses: Course[],
  seedProjects: ProjectItem[],
  seedChallenges: PracticeChallenge[]
): { state: PersistedState; migratedFromVersion?: number } {
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { state: defaultState };
  }

  const raw = sanitizeStateForStorage(parsed as Record<string, unknown>);
  const incomingVersion = typeof raw.schemaVersion === 'number' ? raw.schemaVersion : 2;
  const isV3OrNewer = incomingVersion >= STORAGE_SCHEMA_VERSION;

  const nextState: PersistedState = {
    ...defaultState,
    ...(raw as Partial<PersistedState>),
    schemaVersion: STORAGE_SCHEMA_VERSION,
    language: normalizeLanguage(raw.language, defaultState.language),
    // On V2 -> V3 migration, refresh built-in courses/projects/challenges so new lessons apply, while preserving custom admin items.
    courses: mergeWithFreshSeed(seedCourses, raw.courses, isV3OrNewer),
    projects: mergeWithFreshSeed(seedProjects, raw.projects, isV3OrNewer),
    challenges: mergeWithFreshSeed(seedChallenges, raw.challenges, isV3OrNewer),
    enrolledCourseIds: normalizeStringArray(raw.enrolledCourseIds, defaultState.enrolledCourseIds),
    savedCourseIds: normalizeStringArray(raw.savedCourseIds, defaultState.savedCourseIds),
    completedLessonIds: normalizeStringArray(raw.completedLessonIds, defaultState.completedLessonIds),
    startedProjectIds: normalizeStringArray(raw.startedProjectIds, defaultState.startedProjectIds),
    completedMilestoneIds: normalizeStringArray(raw.completedMilestoneIds, defaultState.completedMilestoneIds),
    submissions: Array.isArray(raw.submissions) ? (raw.submissions as ExerciseSubmission[]).slice(0, 50) : defaultState.submissions,
    activities: Array.isArray(raw.activities) ? (raw.activities as ActivityEntry[]).slice(0, 20) : defaultState.activities,
    goals: Array.isArray(raw.goals) ? (raw.goals as LearningGoal[]) : defaultState.goals,
    notifications: Array.isArray(raw.notifications) ? (raw.notifications as NotificationItem[]) : defaultState.notifications,
    certificates: Array.isArray(raw.certificates) ? (raw.certificates as CertificateItem[]) : defaultState.certificates,
    editorFontSize:
      typeof raw.editorFontSize === 'number' && raw.editorFontSize >= 12 && raw.editorFontSize <= 22
        ? raw.editorFontSize
        : defaultState.editorFontSize,
    weeklyTargetHours:
      typeof raw.weeklyTargetHours === 'number' && raw.weeklyTargetHours >= 1
        ? raw.weeklyTargetHours
        : defaultState.weeklyTargetHours,
    dailyMinutesTarget:
      typeof raw.dailyMinutesTarget === 'number' && raw.dailyMinutesTarget >= 5
        ? raw.dailyMinutesTarget
        : defaultState.dailyMinutesTarget,
    notificationSettings: {
      ...defaultState.notificationSettings,
      ...(typeof raw.notificationSettings === 'object' && raw.notificationSettings ? (raw.notificationSettings as Partial<NotificationSettings>) : {}),
    },
    privacySettings: {
      ...defaultState.privacySettings,
      ...(typeof raw.privacySettings === 'object' && raw.privacySettings ? (raw.privacySettings as Partial<PrivacySettings>) : {}),
    },
  };

  return {
    state: nextState,
    migratedFromVersion: incomingVersion < STORAGE_SCHEMA_VERSION ? incomingVersion : undefined,
  };
}

export function loadPersistedState(
  storage: StorageLike | null | undefined,
  defaultState: PersistedState,
  seedCourses: Course[],
  seedProjects: ProjectItem[],
  seedChallenges: PracticeChallenge[]
): LoadStateResult {
  if (!storage) {
    return { state: defaultState, recoveredFromCorruption: false };
  }

  const rawV3 = storage.getItem(STORAGE_KEY);
  const rawLegacyV2 = !rawV3 ? storage.getItem(LEGACY_STORAGE_KEY_V2) : null;
  const raw = rawV3 ?? rawLegacyV2;

  if (!raw) {
    return { state: defaultState, recoveredFromCorruption: false };
  }

  try {
    const parsed = JSON.parse(raw);
    const { state, migratedFromVersion } = migrateAndValidateState(
      parsed,
      defaultState,
      seedCourses,
      seedProjects,
      seedChallenges
    );

    if (rawLegacyV2 && !rawV3) {
      saveStateSafely(storage, state);
    }

    return {
      state,
      recoveredFromCorruption: false,
      migratedFromVersion: rawLegacyV2 && !rawV3 ? migratedFromVersion ?? 2 : migratedFromVersion,
    };
  } catch {
    return {
      state: defaultState,
      recoveredFromCorruption: true,
    };
  }
}

export function saveStateSafely(
  storage: StorageLike | null | undefined,
  state: PersistedState
): SaveStateResult {
  if (!storage) return { ok: false, warning: 'write_failed' };

  const clean = sanitizeStateForStorage({
    ...state,
    schemaVersion: STORAGE_SCHEMA_VERSION,
  } as unknown as Record<string, unknown>);

  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(clean));
    return { ok: true };
  } catch (err) {
    const isQuota =
      err instanceof Error &&
      (err.name === 'QuotaExceededError' ||
        err.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
        /quota/i.test(err.message));

    if (isQuota) {
      // Prune verbose history before retrying once
      const compactState: PersistedState = {
        ...state,
        schemaVersion: STORAGE_SCHEMA_VERSION,
        submissions: state.submissions.slice(0, 10),
        activities: state.activities.slice(0, 5),
        savedLessonCode: {},
        savedChallengeCode: {},
        savedProjectCode: {},
      };
      try {
        storage.setItem(STORAGE_KEY, JSON.stringify(sanitizeStateForStorage(compactState as unknown as Record<string, unknown>)));
        return { ok: true, warning: 'quota_exceeded' };
      } catch {
        return { ok: false, warning: 'quota_exceeded' };
      }
    }

    return { ok: false, warning: 'write_failed' };
  }
}
