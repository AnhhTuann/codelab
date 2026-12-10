import test from 'node:test';
import assert from 'node:assert/strict';
import { simulateCodeExecution } from './codeRunner';
import {
  calculateCourseProgress,
  calculateWeeklyGoalPercent,
  getAdjacentLessons,
  toggleLessonCompletion,
} from './progress';
import { filterAndSortCourses, filterChallenges } from './filters';
import type { Course, PracticeChallenge } from '../types/codelab';

test('simulateCodeExecution runs JavaScript console output and test assertions', () => {
  const code = `
function sum(a, b) {
  return a + b;
}
console.log(sum(2, 3));
`;
  const result = simulateCodeExecution(code, 'javascript', [
    {
      id: 't1',
      label: 'sum(2, 3) returns 5',
      inputDescription: '2, 3',
      expectedOutput: '5',
      validationType: 'js_eval',
      expectedValue: '5',
      evalExpression: 'sum(2, 3)',
    },
  ]);
  assert.equal(result.success, true);
  assert.equal(result.isSimulated, true);
  assert.deepEqual(result.stdout, ['5']);
  assert.equal(result.testResults[0].passed, true);
});

test('simulateCodeExecution catches empty code and syntax errors cleanly', () => {
  const emptyResult = simulateCodeExecution('   ', 'python', []);
  assert.equal(emptyResult.success, false);
  assert.ok(emptyResult.stderr?.includes('empty'));

  const syntaxErr = simulateCodeExecution('print("unclosed)', 'python', []);
  assert.equal(syntaxErr.success, false);
  assert.ok(syntaxErr.stderr?.includes('SyntaxError'));
});

test('simulateCodeExecution evaluates Python f-strings and print statements', () => {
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

test('filterAndSortCourses and filterChallenges filter accurately', () => {
  const courses = [
    {
      id: 'py',
      title: 'Python Fundamentals',
      shortDescription: 'Learn Python basics',
      category: 'Programming Fundamentals',
      difficulty: 'Beginner',
      instructor: { name: 'Maya Chen', role: 'Lead' },
      estimatedHours: 6,
      popularityScore: 98,
      publishedAt: '2026-09-01',
    },
    {
      id: 'next',
      title: 'Next.js Full Stack',
      shortDescription: 'Full stack React apps',
      category: 'Backend Development',
      difficulty: 'Advanced',
      instructor: { name: 'Liam Brooks', role: 'Staff' },
      estimatedHours: 9,
      popularityScore: 90,
      publishedAt: '2026-11-15',
    },
  ] as unknown as Course[];

  const pyOnly = filterAndSortCourses(courses, {
    query: 'python',
    category: 'All',
    difficulty: 'All',
    sort: 'popular',
  });
  assert.equal(pyOnly.length, 1);
  assert.equal(pyOnly[0].id, 'py');

  const newestFirst = filterAndSortCourses(courses, {
    query: '',
    category: 'All',
    difficulty: 'All',
    sort: 'newest',
  });
  assert.equal(newestFirst[0].id, 'next');

  const challenges = [
    {
      id: 'hello',
      title: 'Hello World',
      difficulty: 'Easy',
      category: 'Basics',
      languages: ['python', 'javascript'],
      description: 'Print greeting',
    },
    {
      id: 'fizz',
      title: 'FizzBuzz',
      difficulty: 'Medium',
      category: 'Logic',
      languages: ['javascript'],
      description: 'Modulo loops',
    },
  ] as unknown as PracticeChallenge[];

  const filtered = filterChallenges(
    challenges,
    { hello: 'Completed', fizz: 'In Progress' },
    { query: '', difficulty: 'Medium', language: 'javascript', status: 'In Progress' }
  );
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].id, 'fizz');
});
