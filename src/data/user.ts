import type {
  ActivityEntry,
  CertificateItem,
  ChallengeStatus,
  ExerciseSubmission,
  LearningGoal,
  NotificationItem,
  ProgrammingLanguage,
} from '../types/codelab';

export interface WeeklyActivityPoint {
  day: string;
  hours: number;
  lessons: number;
}

export const INITIAL_USER = {
  name: 'Alex Rivera',
  firstName: 'Alex',
  role: 'Full-Stack Learner',
  bio: 'Learning software engineering systematically—focused on Python, TypeScript, and building clean full-stack web products.',
  learningInterests: ['Python', 'TypeScript', 'React', 'SQL', 'Algorithms'],
  preferredLanguages: ['python', 'javascript', 'typescript'] as ProgrammingLanguage[],
  email: 'alex.rivera@codelab.edu',
  location: 'Seattle, WA',
  joinedDate: 'September 2026',
  avatarUrl: '/src/assets/images/avatar_alex_profile_1796875877455.jpg',
  hoursLearnedBase: 12,
  weeklyTargetHours: 16,
  dailyMinutesTarget: 45,
  currentWeekHours: 12,
  streakDays: 6,
};

export const INITIAL_ENROLLED_COURSE_IDS: string[] = [
  'python-fundamentals',
  'html-css-essentials',
  'javascript-advanced',
  'sql-fundamentals',
];

export const INITIAL_SAVED_COURSE_IDS: string[] = [
  'typescript-fundamentals',
  'data-structures',
];

export const INITIAL_COMPLETED_LESSON_IDS: string[] = [
  'py-1-1',
  'py-2-1',
  'hc-1-1',
  'hc-1-2',
  'js-1-1',
  'js-1-2',
  'sql-1-1',
  'git-1-1',
];

export const INITIAL_CHALLENGE_STATUSES: Record<string, ChallengeStatus> = {
  'hello-world': 'Completed',
  'sum-two-numbers': 'Completed',
  'find-maximum': 'Completed',
  'reverse-string': 'In Progress',
};

export const INITIAL_SUBMISSIONS: ExerciseSubmission[] = [
  {
    id: 'sub-1',
    challengeId: 'sum-two-numbers',
    language: 'javascript',
    code: 'function sumTwo(a, b) {\n  return a + b;\n}',
    passed: true,
    passedCount: 2,
    totalCount: 2,
    executionTimeMs: 7,
    submittedAt: 'Yesterday, 6:40 PM',
  },
  {
    id: 'sub-2',
    challengeId: 'hello-world',
    language: 'python',
    code: 'print("Hello, World!")',
    passed: true,
    passedCount: 1,
    totalCount: 1,
    executionTimeMs: 9,
    submittedAt: '2 days ago',
  },
  {
    id: 'sub-3',
    challengeId: 'reverse-string',
    language: 'javascript',
    code: 'function reverseString(str) {\n  return str;\n}',
    passed: false,
    passedCount: 0,
    totalCount: 2,
    executionTimeMs: 6,
    submittedAt: '2 days ago',
  },
];

export const WEEKLY_ACTIVITY: WeeklyActivityPoint[] = [
  { day: 'Mon', hours: 1.5, lessons: 1 },
  { day: 'Tue', hours: 2.2, lessons: 2 },
  { day: 'Wed', hours: 1.0, lessons: 1 },
  { day: 'Thu', hours: 2.5, lessons: 2 },
  { day: 'Fri', hours: 1.8, lessons: 1 },
  { day: 'Sat', hours: 2.0, lessons: 1 },
  { day: 'Sun', hours: 1.0, lessons: 0 },
];

export const INITIAL_GOALS: LearningGoal[] = [
  {
    id: 'g-1',
    title: 'Complete Python Fundamentals Chapter 1',
    dueLabel: 'Due Thursday',
    completed: false,
    courseId: 'python-fundamentals',
  },
  {
    id: 'g-2',
    title: 'Solve 3 Array & String Practice Challenges',
    dueLabel: 'Due Saturday',
    completed: false,
  },
  {
    id: 'g-3',
    title: 'Start Weather Dashboard Project',
    dueLabel: 'Next Week',
    completed: false,
  },
];

export const INITIAL_CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-1',
    courseId: 'html-css-essentials',
    courseTitle: 'Responsive Layout Foundations',
    issuedDate: 'November 18, 2026',
    credentialCode: 'CL-2026-8419',
  },
  {
    id: 'cert-2',
    courseId: 'git-github',
    courseTitle: 'Version Control Essentials',
    issuedDate: 'October 29, 2026',
    credentialCode: 'CL-2026-7104',
  },
];

export const INITIAL_ACTIVITIES: ActivityEntry[] = [
  {
    id: 'act-1',
    title: 'Completed "Aggregating with reduce()"',
    context: 'JavaScript Advanced',
    timestamp: '2 hours ago',
    type: 'lesson',
  },
  {
    id: 'act-2',
    title: 'Passed all tests on "Sum Two Numbers"',
    context: 'Practice Center',
    timestamp: 'Yesterday',
    type: 'practice',
  },
  {
    id: 'act-3',
    title: 'Completed "Mastering the CSS Box Model"',
    context: 'HTML & CSS Essentials',
    timestamp: '2 days ago',
    type: 'lesson',
  },
  {
    id: 'act-4',
    title: 'Started project "Personal Portfolio Website"',
    context: 'Project Library',
    timestamp: '3 days ago',
    type: 'project',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Weekly Goal at 75%',
    detail: '4 more hours of practice will reach your 16h weekly target.',
    timeAgo: '1h ago',
    read: false,
  },
  {
    id: 'notif-2',
    title: 'New Lesson Ready',
    detail: 'Variables and Data Types is ready in Python Fundamentals.',
    timeAgo: '5h ago',
    read: false,
  },
  {
    id: 'notif-3',
    title: 'Challenge Feedback Ready',
    detail: 'Your solution for Sum Two Numbers passed all test cases.',
    timeAgo: '1d ago',
    read: true,
  },
];
