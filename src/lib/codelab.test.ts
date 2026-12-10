import test from 'node:test';
import assert from 'node:assert/strict';
import { executeCodeAsync, simulateCodeExecution } from './codeRunner';
import { computeAchievements, computePracticeStats } from './achievements';
import {
  calculateCourseProgress,
  calculateWeeklyGoalPercent,
  getAdjacentLessons,
  toggleLessonCompletion,
} from './progress';
import {
  filterAndSortCourses,
  filterAndSortProjects,
  filterChallenges,
} from './filters';
import { COURSES } from '../data/courses';
import { PRACTICE_CHALLENGES } from '../data/practice';
import { PROJECTS } from '../data/projects';
import type { Course, ExerciseSubmission, PracticeChallenge, ProjectItem } from '../types/codelab';

test('seed dataset meets platform catalog targets (15 courses, 20 challenges, 12 projects)', () => {
  assert.equal(COURSES.length, 15);
  assert.equal(PRACTICE_CHALLENGES.length, 20);
  assert.equal(PROJECTS.length, 12);
});

test('simulateCodeExecution and executeCodeAsync run JavaScript assertions accurately', async () => {
  const code = `
function sum(a, b) {
  return a + b;
}
console.log(sum(2, 3));
`;
  const testCases = [
    {
      id: 't1',
      label: 'sum(2, 3) returns 5',
      inputDescription: '2, 3',
      expectedOutput: '5',
      validationType: 'js_eval' as const,
      expectedValue: '5',
      evalExpression: 'sum(2, 3)',
    },
  ];
  const syncResult = simulateCodeExecution(code, 'javascript', testCases);
  assert.equal(syncResult.success, true);
  assert.equal(syncResult.isSimulated, false);
  assert.deepEqual(syncResult.stdout, ['5']);
  assert.equal(syncResult.testResults[0].passed, true);

  const asyncResult = await executeCodeAsync(code, 'javascript', testCases);
  assert.equal(asyncResult.success, true);
  assert.equal(asyncResult.executionMode, 'web-worker-js');
});

test('executeCodeAsync produces sandboxed HTML preview and honest notice for C/C++/Java', async () => {
  const htmlResult = await executeCodeAsync('<h1>Hello CodeLab</h1>', 'html', [
    {
      id: 'h1',
      label: 'Contains <h1> heading',
      inputDescription: 'HTML',
      expectedOutput: '<h1>',
      validationType: 'code_includes',
      expectedValue: '<h1>',
    },
  ]);
  assert.equal(htmlResult.success, true);
  assert.equal(htmlResult.executionMode, 'sandboxed-iframe-preview');
  assert.ok(htmlResult.htmlPreview?.includes('<h1>Hello CodeLab</h1>'));

  const cppResult = await executeCodeAsync('#include <iostream>\nint main() { return 0; }', 'cpp', []);
  assert.equal(cppResult.success, false);
  assert.equal(cppResult.executionMode, 'remote-runtime-required');
  assert.ok(cppResult.stderr?.includes('Judge0'));
});

test('simulateCodeExecution catches empty code, syntax errors, and evaluates Python f-strings', () => {
  const emptyResult = simulateCodeExecution('   ', 'python', []);
  assert.equal(emptyResult.success, false);
  assert.ok(emptyResult.stderr?.includes('empty'));

  const syntaxErr = simulateCodeExecution('print("unclosed)', 'python', []);
  assert.equal(syntaxErr.success, false);
  assert.ok(syntaxErr.stderr?.includes('SyntaxError'));

  const pyCode = `
name = "CodeLab"
lessons = 12
print(f"Welcome to {name}")
print(lessons + 3)
`;
  const result = simulateCodeExecution(pyCode, 'python', [
    {
      id: 'py1',
      label: 'Prints welcome message',
      inputDescription: 'stdout',
      expectedOutput: 'Welcome to CodeLab',
      validationType: 'stdout_includes',
      expectedValue: 'Welcome to CodeLab',
    },
  ]);
  assert.equal(result.success, true);
  assert.deepEqual(result.stdout, ['Welcome to CodeLab', '15']);
});

test('progress helpers compute percentages and adjacent lessons accurately', () => {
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
});

test('filter helpers filter courses, challenges, and projects accurately', () => {
  const courses = [
    {
      id: 'py',
      title: 'Python Fundamentals',
      shortDescription: 'Learn Python basics',
      category: 'Programming Fundamentals',
      difficulty: 'Beginner',
      primaryLanguage: 'python',
      instructor: { name: 'Maya Chen', role: 'Lead' },
      estimatedHours: 4,
      popularityScore: 98,
      publishedAt: '2026-09-01',
      chapters: [{ id: 'c1', title: 'C1', description: '', lessons: [{ id: 'p1' }] }],
    },
    {
      id: 'next',
      title: 'Next.js Full Stack',
      shortDescription: 'Full stack React apps',
      category: 'Backend Development',
      difficulty: 'Advanced',
      primaryLanguage: 'typescript',
      instructor: { name: 'Liam Brooks', role: 'Staff' },
      estimatedHours: 9,
      popularityScore: 90,
      publishedAt: '2026-11-15',
      chapters: [{ id: 'c2', title: 'C2', description: '', lessons: [{ id: 'n1' }] }],
    },
  ] as unknown as Course[];

  const pyOnly = filterAndSortCourses(courses, {
    query: 'python',
    category: 'All',
    difficulty: 'All',
    language: 'python',
    duration: 'short',
    sort: 'popular',
  });
  assert.equal(pyOnly.length, 1);
  assert.equal(pyOnly[0].id, 'py');

  const sortedByProgress = filterAndSortCourses(courses, {
    query: '',
    category: 'All',
    difficulty: 'All',
    sort: 'progress',
    completedLessonIds: ['n1'],
  });
  assert.equal(sortedByProgress[0].id, 'next');

  const challenges = [
    {
      id: 'hello',
      title: 'Hello World',
      difficulty: 'Easy',
      topic: 'Variables',
      category: 'Basics',
      languages: ['python', 'javascript'],
      description: 'Print greeting',
    },
    {
      id: 'fizz',
      title: 'FizzBuzz',
      difficulty: 'Medium',
      topic: 'Loops',
      category: 'Logic',
      languages: ['javascript'],
      description: 'Modulo loops',
    },
  ] as unknown as PracticeChallenge[];

  const unsolvedLoops = filterChallenges(
    challenges,
    { hello: 'Completed', fizz: 'In Progress' },
    { query: '', difficulty: 'All', language: 'javascript', topic: 'Loops', status: 'Unsolved' }
  );
  assert.equal(unsolvedLoops.length, 1);
  assert.equal(unsolvedLoops[0].id, 'fizz');

  const filteredProjects = filterAndSortProjects(
    [
      {
        id: 'p1',
        title: 'Portfolio',
        description: 'Responsive site',
        skills: ['HTML5'],
        category: 'Web Development',
        difficulty: 'Beginner',
        estimatedHours: 4,
        popularityScore: 95,
        publishedAt: '2026-08-01',
      },
      {
        id: 'p2',
        title: 'API Server',
        description: 'REST API',
        skills: ['Node.js'],
        category: 'Backend',
        difficulty: 'Intermediate',
        estimatedHours: 8,
        popularityScore: 88,
        publishedAt: '2026-10-01',
      },
    ] as unknown as ProjectItem[],
    { query: '', category: 'Backend', difficulty: 'All', sort: 'newest' }
  );
  assert.equal(filteredProjects.length, 1);
  assert.equal(filteredProjects[0].id, 'p2');
});

test('achievements and practice stats compute unlock thresholds cleanly', () => {
  const achievements = computeAchievements({
    completedLessonIds: ['py-1-1', 'py-1-2', 'py-2-1'],
    challengeStatuses: { 'hello-world': 'Completed' },
    completedMilestoneIds: ['pp-1', 'pp-2', 'pp-3', 'pp-4'],
    courses: COURSES,
    projects: PROJECTS,
    streakDays: 7,
  });

  const firstLesson = achievements.find((a) => a.id === 'ach-first-lesson');
  const pythonBeginner = achievements.find((a) => a.id === 'ach-python-beginner');
  const firstProject = achievements.find((a) => a.id === 'ach-first-project');
  const streak7 = achievements.find((a) => a.id === 'ach-7-day-streak');

  assert.equal(firstLesson?.unlocked, true);
  assert.equal(pythonBeginner?.unlocked, true);
  assert.equal(firstProject?.unlocked, true);
  assert.equal(streak7?.unlocked, true);

  const stats = computePracticeStats(
    { a: 'Completed', b: 'In Progress' },
    [
      { id: '1', challengeId: 'a', language: 'python', code: '', passed: true, passedCount: 1, totalCount: 1, executionTimeMs: 5, submittedAt: '' },
      { id: '2', challengeId: 'b', language: 'python', code: '', passed: false, passedCount: 0, totalCount: 1, executionTimeMs: 5, submittedAt: '' },
    ] as ExerciseSubmission[],
    6
  );
  assert.equal(stats.solvedCount, 1);
  assert.equal(stats.totalSubmissions, 2);
  assert.equal(stats.successRate, 50);
  assert.equal(stats.streakDays, 6);
});
