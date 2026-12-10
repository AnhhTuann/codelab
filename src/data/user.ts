import type {
  ActivityEntry,
  CertificateItem,
  ChallengeStatus,
  LearningGoal,
  NotificationItem,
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
  email: 'alex.rivera@codelab.edu',
  location: 'Seattle, WA',
  joinedDate: 'September 2026',
  avatarUrl: '/src/assets/images/avatar_alex_profile_1796875877455.jpg',
  hoursLearnedBase: 12,
  weeklyTargetHours: 16,
  currentWeekHours: 12,
};

export const INITIAL_ENROLLED_COURSE_IDS: string[] = [
  'python-fundamentals',
  'html-css-essentials',
  'javascript-mastery',
  'sql-fundamentals',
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
  'reverse-string': 'In Progress',
  'find-maximum': 'Not Started',
  fizzbuzz: 'Not Started',
  'palindrome-checker': 'Not Started',
};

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
    context: 'JavaScript Mastery',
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
    title: 'Enrolled in SQL Fundamentals',
    context: 'Course Catalog',
    timestamp: '4 days ago',
    type: 'enrollment',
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
    title: 'New Lesson Unlocked',
    detail: 'Variables & String Formatting is ready in Python Fundamentals.',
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
