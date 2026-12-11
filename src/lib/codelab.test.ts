import test from 'node:test';
import assert from 'node:assert/strict';
import {
  compileTypeScript,
  executeCodeAsync,
  MAX_SOURCE_CODE_BYTES,
} from './codeRunner';
import { buildSafeHtmlPreviewDocument, evaluateHtmlCssTests } from './htmlDomEvaluator';
import { runSqlInWasm } from './sqlRunner';
import { computeAchievements, computePracticeStats } from './achievements';
import {
  calculateCourseProgress,
  calculateWeeklyGoalPercent,
  getAdjacentLessons,
  getCourseLessonsFlat,
  toggleLessonCompletion,
} from './progress';
import {
  filterAndSortCourses,
  filterAndSortProjects,
  filterChallenges,
} from './filters';
import {
  LEGACY_STORAGE_KEY_V2,
  loadPersistedState,
  saveStateSafely,
  sanitizeStateForStorage,
  STORAGE_KEY,
  STORAGE_SCHEMA_VERSION,
  type PersistedState,
  type StorageLike,
} from './storage';
import { COURSE_TRANSLATIONS_VI, UI_DICTIONARY } from '../i18n/translations';
import { COURSES } from '../data/courses';
import { PRACTICE_CHALLENGES } from '../data/practice';
import { PROJECTS } from '../data/projects';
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
import type { Course, ExerciseSubmission } from '../types/codelab';

function makeDefaultPersistedState(): PersistedState {
  return {
    schemaVersion: STORAGE_SCHEMA_VERSION,
    language: 'en',
    courses: COURSES,
    projects: PROJECTS,
    challenges: PRACTICE_CHALLENGES,
    enrolledCourseIds: INITIAL_ENROLLED_COURSE_IDS,
    savedCourseIds: INITIAL_SAVED_COURSE_IDS,
    completedLessonIds: INITIAL_COMPLETED_LESSON_IDS,
    lastAccessedLessonByCourse: {},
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
}

test('1. seed dataset meets catalog targets and expanded core course lesson counts', () => {
  assert.equal(COURSES.length, 15);
  assert.equal(PRACTICE_CHALLENGES.length, 20);
  assert.equal(PROJECTS.length, 12);

  for (const course of COURSES) {
    const flat = getCourseLessonsFlat(course);
    assert.equal(
      course.lessonsCount,
      flat.length,
      `Course ${course.id} lessonsCount (${course.lessonsCount}) must match flat lessons (${flat.length})`
    );
    for (const lesson of flat) {
      assert.ok(lesson.exercise.testCases.length >= 1, `Lesson ${lesson.id} must include test cases`);
    }
  }

  const py = COURSES.find((c) => c.id === 'python-fundamentals');
  const hc = COURSES.find((c) => c.id === 'html-css-essentials');
  const jsf = COURSES.find((c) => c.id === 'javascript-fundamentals');
  assert.ok(py && getCourseLessonsFlat(py).length >= 15);
  assert.ok(hc && getCourseLessonsFlat(hc).length >= 12);
  assert.ok(jsf && getCourseLessonsFlat(jsf).length >= 15);

  for (const coreCourse of [py, hc, jsf]) {
    for (const lesson of getCourseLessonsFlat(coreCourse!)) {
      assert.ok((lesson.commonMistakes?.length ?? 0) >= 2, `Core lesson ${lesson.id} missing commonMistakes`);
      assert.ok((lesson.exercise.hints?.length ?? 0) >= 2, `Core lesson ${lesson.id} missing progressive hints`);
      assert.ok(lesson.exercise.testCases.length >= 3, `Core lesson ${lesson.id} needs >=3 test cases`);
    }
  }
});

test('2. TypeScript compilation with Sucrase preserves logic and emits diagnostics on syntax error', () => {
  const valid = compileTypeScript(`
    interface Learner { name: string; score: number; }
    function formatLearner(l: Learner): string { return l.name + ":" + l.score; }
  `);
  assert.equal(valid.ok, true);
  assert.ok(!valid.code.includes('interface Learner'));
  assert.ok(valid.code.includes('function formatLearner(l)'));

  const invalid = compileTypeScript('function broken(: string { return 1; }');
  assert.equal(invalid.ok, false);
  assert.ok(invalid.error?.includes('CompilationError'));
  assert.ok((invalid.diagnostics?.length ?? 0) >= 1);
});

test('3. executeCodeAsync executes JavaScript and TypeScript with function_call edge cases and error handling', async () => {
  const jsCode = `
function sumPositive(nums) {
  let total = 0;
  for (const n of nums) {
    if (n > 0) total += n;
  }
  return total;
}
console.log(sumPositive([1, -2, 3]));
`;
  const jsTests = [
    {
      id: 't1',
      label: 'Standard array',
      inputDescription: '[1, -2, 3]',
      expectedOutput: '4',
      validationType: 'function_call' as const,
      expectedValue: '4',
      functionName: 'sumPositive',
      args: [[1, -2, 3]],
      expectedJson: 4,
    },
    {
      id: 't2',
      label: 'Empty array edge case',
      inputDescription: '[]',
      expectedOutput: '0',
      validationType: 'function_call' as const,
      expectedValue: '0',
      functionName: 'sumPositive',
      args: [[]],
      expectedJson: 0,
    },
    {
      id: 't3',
      label: 'All negative edge case',
      inputDescription: '[-5, -1]',
      expectedOutput: '0',
      validationType: 'function_call' as const,
      expectedValue: '0',
      functionName: 'sumPositive',
      args: [[-5, -1]],
      expectedJson: 0,
    },
  ];
  const res = await executeCodeAsync(jsCode, 'javascript', jsTests);
  assert.equal(res.success, true);
  assert.equal(res.isSimulated, false);
  assert.deepEqual(res.stdout, ['4']);

  const tsRes = await executeCodeAsync(
    `const greet = (name: string): string => "Hi " + name;\nconsole.log(greet("Alex"));`,
    'typescript',
    [
      {
        id: 'ts1',
        label: 'Prints greeting',
        inputDescription: 'stdout',
        expectedOutput: 'Hi Alex',
        validationType: 'stdout_exact',
        expectedValue: 'Hi Alex',
      },
    ]
  );
  assert.equal(tsRes.success, true);
  assert.deepEqual(tsRes.stdout, ['Hi Alex']);

  const runtimeErr = await executeCodeAsync('throw new Error("boom");', 'javascript', []);
  assert.equal(runtimeErr.success, false);
  assert.equal(runtimeErr.errorType, 'runtime');
  assert.ok(runtimeErr.stderr?.includes('boom'));
});

test('4. executeCodeAsync guards empty submissions, source size limits, and infinite loop timeouts', async () => {
  const emptyRes = await executeCodeAsync('   \n  ', 'javascript', []);
  assert.equal(emptyRes.success, false);
  assert.equal(emptyRes.errorType, 'validation');

  const oversized = 'a'.repeat(MAX_SOURCE_CODE_BYTES + 10);
  const sizeRes = await executeCodeAsync(oversized, 'javascript', []);
  assert.equal(sizeRes.success, false);
  assert.equal(sizeRes.errorType, 'validation');
  assert.ok(sizeRes.stderr?.includes('exceeds'));

  const loopRes = await executeCodeAsync('while (true) {}', 'javascript', [], undefined, {
    timeoutMs: 120,
  });
  assert.equal(loopRes.success, false);
  assert.equal(loopRes.errorType, 'timeout');
  assert.ok(loopRes.stderr?.includes('TimeoutError'));
});

test('5. executeCodeAsync runs real Python 3 via Pyodide WebAssembly including edge cases and errors', async () => {
  const pyCode = `
def summarize_scores(scores):
    if not scores:
        return {"count": 0, "average": 0}
    return {"count": len(scores), "average": round(sum(scores) / len(scores), 1)}

print(summarize_scores([80, 90, 100])["average"])
`;
  const pyRes = await executeCodeAsync(pyCode, 'python', [
    {
      id: 'p1',
      label: 'Non-empty average',
      inputDescription: '[80, 90, 100]',
      expectedOutput: '{"count":3,"average":90.0}',
      validationType: 'function_call',
      expectedValue: '{"count":3,"average":90.0}',
      functionName: 'summarize_scores',
      args: [[80, 90, 100]],
    },
    {
      id: 'p2',
      label: 'Empty list edge case',
      inputDescription: '[]',
      expectedOutput: '{"count":0,"average":0}',
      validationType: 'function_call',
      expectedValue: '{"count":0,"average":0}',
      functionName: 'summarize_scores',
      args: [[]],
    },
    {
      id: 'p3',
      label: 'Prints average',
      inputDescription: 'stdout',
      expectedOutput: '90.0',
      validationType: 'stdout_exact',
      expectedValue: '90.0',
    },
  ]);
  assert.equal(pyRes.success, true);
  assert.equal(pyRes.executionMode, 'pyodide-worker');
  assert.deepEqual(pyRes.stdout, ['90.0']);

  const pySyntaxErr = await executeCodeAsync('def broken(:\n  pass', 'python', []);
  assert.equal(pySyntaxErr.success, false);
  assert.equal(pySyntaxErr.errorType, 'compilation');
  assert.ok(pySyntaxErr.stderr?.includes('SyntaxError'));

  const pyDivZero = await executeCodeAsync('print(1 / 0)', 'python', []);
  assert.equal(pyDivZero.success, false);
  assert.equal(pyDivZero.errorType, 'runtime');
  assert.ok(pyDivZero.stderr?.includes('ZeroDivisionError'));
});

test('6. runSqlInWasm executes real SQLite queries against seeded tables and catches SQLError', async () => {
  const sqlCourse = COURSES.find((c) => c.id === 'sql-fundamentals')!;
  const lesson1 = getCourseLessonsFlat(sqlCourse).find((l) => l.id === 'sql-1-1')!;
  const lesson2 = getCourseLessonsFlat(sqlCourse).find((l) => l.id === 'sql-1-2')!;

  const res1 = await runSqlInWasm(lesson1.exercise.solutionCode, lesson1.exercise.testCases);
  assert.equal(res1.success, true);
  assert.equal(res1.executionMode, 'sql-wasm');
  assert.ok((res1.sqlResult?.rows.length ?? 0) >= 4);

  const res2 = await runSqlInWasm(lesson2.exercise.solutionCode, lesson2.exercise.testCases);
  assert.equal(res2.success, true);
  assert.ok(res2.sqlResult?.columns.includes('title'));

  const badSql = await runSqlInWasm('SELEC * FROM missing_table;', []);
  assert.equal(badSql.success, false);
  assert.ok(badSql.stderr?.includes('SQLError'));
});

test('7. HTML/CSS preview strips inline scripts/handlers and evaluates DOM & CSS rules cleanly', async () => {
  const unsafeHtml = `<header><h1>Title</h1></header><script>alert(1)</script><img src=x onerror="steal()">`;
  const preview = buildSafeHtmlPreviewDocument(unsafeHtml, 'html');
  assert.ok(preview.includes("script-src 'none'"));
  assert.ok(!preview.includes('<script>alert(1)</script>'));
  assert.ok(!preview.includes('onerror='));

  const hcCourse = COURSES.find((c) => c.id === 'html-css-essentials')!;
  const hc1 = getCourseLessonsFlat(hcCourse).find((l) => l.id === 'hc-1-1')!;
  const domResults = evaluateHtmlCssTests(hc1.exercise.solutionCode, 'html', hc1.exercise.testCases);
  assert.equal(domResults.every((r) => r.passed), true);

  const hcFinal = getCourseLessonsFlat(hcCourse).find((l) => l.id === 'hc-2-4')!;
  const finalRes = await executeCodeAsync(hcFinal.exercise.solutionCode, 'html', hcFinal.exercise.testCases);
  assert.equal(finalRes.success, true);
  assert.equal(finalRes.executionMode, 'sandboxed-iframe-preview');
});

test('8. remote-only languages (C, C++, Java) report honest remote-runtime-required state', async () => {
  for (const lang of ['c', 'cpp', 'java'] as const) {
    const res = await executeCodeAsync('int main() { return 0; }', lang, []);
    assert.equal(res.success, false);
    assert.equal(res.isSimulated, false);
    assert.equal(res.executionMode, 'remote-runtime-required');
    assert.equal(res.errorType, 'unavailable');
  }
});

test('9. storage layer handles v2->v3 migration, corruption recovery, password stripping, and QuotaExceeded pruning', () => {
  const store = new Map<string, string>();
  const mockStorage: StorageLike = {
    getItem: (k) => store.get(k) ?? null,
    setItem: (k, v) => {
      store.set(k, v);
    },
    removeItem: (k) => {
      store.delete(k);
    },
  };

  // Corrupted JSON recovery
  store.set(STORAGE_KEY, '{not-valid-json');
  const defaults = makeDefaultPersistedState();
  const recovered = loadPersistedState(mockStorage, defaults, COURSES, PROJECTS, PRACTICE_CHALLENGES);
  assert.equal(recovered.recoveredFromCorruption, true);
  assert.equal(recovered.state.courses.length, 15);

  // V2 -> V3 migration preserves user completed lessons & custom courses while upgrading built-in tracks
  store.clear();
  store.set(
    LEGACY_STORAGE_KEY_V2,
    JSON.stringify({
      schemaVersion: 2,
      completedLessonIds: ['py-1-0', 'py-1-1', 'custom-l1'],
      enrolledCourseIds: ['python-fundamentals'],
      courses: [{ id: 'custom-course', title: 'Custom Course', chapters: [] }],
      password: 'should-never-persist',
    })
  );
  const migrated = loadPersistedState(mockStorage, defaults, COURSES, PROJECTS, PRACTICE_CHALLENGES);
  assert.equal(migrated.migratedFromVersion, 2);
  assert.ok(migrated.state.completedLessonIds.includes('custom-l1'));
  assert.ok(migrated.state.courses.some((c) => c.id === 'custom-course'));
  const upgradedPy = migrated.state.courses.find((c) => c.id === 'python-fundamentals')!;
  assert.ok(getCourseLessonsFlat(upgradedPy).length >= 15);

  // Sensitive key stripping
  const sanitized = sanitizeStateForStorage({ userEmail: 'a@b.com', password: '123', authToken: 'xyz' });
  assert.equal('password' in sanitized, false);
  assert.equal('authToken' in sanitized, false);
  assert.equal(sanitized.userEmail, 'a@b.com');

  // QuotaExceededError recovery & pruning
  let writeAttempts = 0;
  const quotaStorage: StorageLike = {
    getItem: () => null,
    setItem: (_k, v) => {
      writeAttempts += 1;
      if (writeAttempts === 1) {
        const err = new Error('Quota exceeded');
        err.name = 'QuotaExceededError';
        throw err;
      }
      store.set(STORAGE_KEY, v);
    },
  };
  const largeState: PersistedState = {
    ...defaults,
    savedLessonCode: { big: 'x'.repeat(5000) },
  };
  const saveOutcome = saveStateSafely(quotaStorage, largeState);
  assert.equal(saveOutcome.ok, true);
  assert.equal(saveOutcome.warning, 'quota_exceeded');
  assert.equal(writeAttempts, 2);
});

test('10. progress, filters, achievements, and EN/VI i18n dictionaries stay consistent', () => {
  const mockCourse = {
    id: 'c1',
    chapters: [
      {
        id: 'ch1',
        title: 'Intro',
        description: '',
        lessons: [
          { id: 'l1', title: 'Lesson 1' },
          { id: 'l2', title: 'Lesson 2' },
        ],
      },
      {
        id: 'ch2',
        title: 'Next',
        description: '',
        lessons: [{ id: 'l3', title: 'Lesson 3' }],
      },
    ],
  } as unknown as Course;

  const progress = calculateCourseProgress(mockCourse, ['l1', 'l3']);
  assert.equal(progress.completedCount, 2);
  assert.equal(progress.totalCount, 3);
  assert.equal(progress.percentage, 67);

  const adj = getAdjacentLessons(mockCourse, 'l2');
  assert.equal(adj.previous?.id, 'l1');
  assert.equal(adj.next?.id, 'l3');
  assert.equal(adj.currentIndex, 1);

  assert.deepEqual(toggleLessonCompletion(['l1'], 'l2', true), ['l1', 'l2']);
  assert.deepEqual(toggleLessonCompletion(['l1', 'l2'], 'l2', false), ['l1']);
  assert.equal(calculateWeeklyGoalPercent(12, 16), 75);

  const filteredCourses = filterAndSortCourses(COURSES, {
    query: 'python',
    category: 'All',
    difficulty: 'Beginner',
    language: 'python',
    duration: 'All',
    sort: 'popular',
  });
  assert.equal(filteredCourses.some((c) => c.id === 'python-fundamentals'), true);

  const filteredChals = filterChallenges(
    PRACTICE_CHALLENGES,
    { 'hello-world': 'Completed' } as Record<string, 'Completed'>,
    { query: 'fizz', difficulty: 'All', language: 'python', topic: 'All', status: 'Unsolved' }
  );
  assert.equal(filteredChals.some((ch) => ch.id === 'fizzbuzz'), true);

  const filteredProjs = filterAndSortProjects(PROJECTS, {
    query: '',
    category: 'All',
    difficulty: 'Beginner',
    sort: 'popular',
  });
  assert.ok(filteredProjs.length >= 1);

  const achievements = computeAchievements({
    completedLessonIds: ['py-1-1', 'py-1-2', 'py-2-1'],
    challengeStatuses: { 'hello-world': 'Completed' },
    completedMilestoneIds: ['pp-1', 'pp-2', 'pp-3', 'pp-4'],
    courses: COURSES,
    projects: PROJECTS,
    streakDays: 7,
  });
  assert.equal(achievements.find((a) => a.id === 'ach-first-lesson')?.unlocked, true);

  const stats = computePracticeStats(
    { a: 'Completed', b: 'In Progress' },
    [
      { id: '1', challengeId: 'a', language: 'python', code: '', passed: true, passedCount: 1, totalCount: 1, executionTimeMs: 5, submittedAt: '' },
      { id: '2', challengeId: 'b', language: 'python', code: '', passed: false, passedCount: 0, totalCount: 1, executionTimeMs: 5, submittedAt: '' },
    ] as ExerciseSubmission[],
    6
  );
  assert.equal(stats.solvedCount, 1);
  assert.equal(stats.successRate, 50);

  // i18n EN/VI dictionary parity and full 15-course coverage
  assert.deepEqual(Object.keys(UI_DICTIONARY.en), Object.keys(UI_DICTIONARY.vi));
  for (const section of Object.keys(UI_DICTIONARY.en) as Array<keyof typeof UI_DICTIONARY.en>) {
    assert.deepEqual(
      Object.keys(UI_DICTIONARY.en[section]),
      Object.keys(UI_DICTIONARY.vi[section]),
      `Missing translation key in section "${section}"`
    );
  }
  for (const c of COURSES) {
    assert.ok(COURSE_TRANSLATIONS_VI[c.id], `Missing Vietnamese translation for course "${c.id}"`);
  }
});
