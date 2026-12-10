export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type ChallengeDifficulty = 'Easy' | 'Medium' | 'Hard';
export type ProgrammingLanguage = 'python' | 'javascript' | 'typescript' | 'html' | 'sql';

export type CourseCategory =
  | 'Web Development'
  | 'Programming Fundamentals'
  | 'Frontend Development'
  | 'Backend Development'
  | 'Data Science'
  | 'Computer Science';

export interface KnowledgeCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TestCase {
  id: string;
  label: string;
  inputDescription: string;
  expectedOutput: string;
  validationType: 'stdout_includes' | 'stdout_exact' | 'code_includes' | 'js_eval';
  expectedValue: string;
  evalExpression?: string;
}

export interface LessonExercise {
  title: string;
  instructions: string;
  language: ProgrammingLanguage;
  starterCode: string;
  solutionCode: string;
  hint: string;
  simulatedOutput: string;
  testCases: TestCase[];
}

export interface LessonSection {
  heading: string;
  body: string;
  codeExample?: {
    language: ProgrammingLanguage;
    filename?: string;
    code: string;
  };
}

export interface Lesson {
  id: string;
  courseId: string;
  chapterId: string;
  title: string;
  durationMinutes: number;
  objectives: string[];
  summary: string;
  sections: LessonSection[];
  diagramType?: 'variables' | 'box-model' | 'component-tree' | 'sql-join' | 'event-loop' | 'git-flow';
  knowledgeCheck: KnowledgeCheck;
  exercise: LessonExercise;
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  category: CourseCategory;
  difficulty: Difficulty;
  instructor: {
    name: string;
    role: string;
  };
  estimatedHours: number;
  lessonsCount: number;
  popularityScore: number;
  publishedAt: string;
  coverImage?: string;
  coverTheme: 'indigo' | 'blue' | 'emerald' | 'slate' | 'violet' | 'amber';
  primaryLanguage: ProgrammingLanguage;
  objectives: string[];
  chapters: Chapter[];
}

export type ChallengeStatus = 'Completed' | 'In Progress' | 'Not Started';

export interface PracticeChallenge {
  id: string;
  title: string;
  difficulty: ChallengeDifficulty;
  category: string;
  languages: ProgrammingLanguage[];
  estimatedMinutes: number;
  description: string;
  examples: {
    input: string;
    output: string;
    explanation?: string;
  }[];
  starterCode: Partial<Record<ProgrammingLanguage, string>>;
  solutionCode: Partial<Record<ProgrammingLanguage, string>>;
  hint: string;
  testCases: TestCase[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  skills: string[];
  difficulty: Difficulty;
  estimatedHours: number;
  coverImage?: string;
  theme: 'indigo' | 'blue' | 'emerald' | 'slate' | 'amber' | 'violet';
  category: string;
  milestones: {
    id: string;
    title: string;
    detail: string;
  }[];
  starterRepoSummary: string;
}

export interface LearningGoal {
  id: string;
  title: string;
  dueLabel: string;
  completed: boolean;
  courseId?: string;
}

export interface CertificateItem {
  id: string;
  courseId: string;
  courseTitle: string;
  issuedDate: string;
  credentialCode: string;
}

export interface ActivityEntry {
  id: string;
  title: string;
  context: string;
  timestamp: string;
  type: 'lesson' | 'practice' | 'project' | 'enrollment';
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  timeAgo: string;
  read: boolean;
}

export interface ExecutionResult {
  success: boolean;
  stdout: string[];
  stderr: string | null;
  executionTimeMs: number;
  isSimulated: boolean;
  testResults: {
    id: string;
    label: string;
    passed: boolean;
    expected: string;
    actual: string;
  }[];
}
