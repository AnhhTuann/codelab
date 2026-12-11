import type {
  Course,
  ExerciseSubmission,
  PracticeChallenge,
  ProjectItem,
} from '../types/codelab';
import type { PersistedState } from './storage';

/**
 * Typed data-access contract separating UI state from storage backend.
 * Currently backed by localStorage (`LocalStorageDataService`).
 * Future production deployments can swap in `HttpApiDataService` backed by
 * PostgreSQL + isolated server-side container grading without changing UI pages.
 */
export interface LearningDataService {
  readonly mode: 'local-prototype' | 'remote-api';
  listCourses(state: PersistedState): Course[];
  listChallenges(state: PersistedState): PracticeChallenge[];
  listProjects(state: PersistedState): ProjectItem[];
  listSubmissions(state: PersistedState, challengeId?: string): ExerciseSubmission[];
}

export const localLearningDataService: LearningDataService = {
  mode: 'local-prototype',
  listCourses(state) {
    return state.courses;
  },
  listChallenges(state) {
    return state.challenges;
  },
  listProjects(state) {
    return state.projects;
  },
  listSubmissions(state, challengeId) {
    return challengeId
      ? state.submissions.filter((s) => s.challengeId === challengeId)
      : state.submissions;
  },
};
