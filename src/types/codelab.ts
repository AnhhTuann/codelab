export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type ChallengeDifficulty = 'Easy' | 'Medium' | 'Hard';
export type UiLanguage = 'en' | 'vi';

export type ProgrammingLanguage =
  | 'python'
  | 'javascript'
  | 'typescript'
  | 'html'
  | 'css'
  | 'sql'
  | 'c'
  | 'cpp'
  | 'java';

export type CourseCategory =
  | 'Programming Fundamentals'
  | 'Web Development'
  | 'Frontend Development'
  | 'Backend Development'
  | 'Data Science'
  | 'Computer Science'
  | 'Developer Tools';

export type ProjectCategory =
  | 'Web Development'
  | 'Frontend'
  | 'Backend'
  | 'Full Stack'
  | 'Data Science'
  | 'Mobile Development';

export type ChallengeTopic =
  | 'Variables'
  | 'Data Types'
  | 'Conditions'
  | 'Loops'
  | 'Functions'
  | 'Arrays'
  | 'Strings'
  | 'Objects'
  | 'Algorithms'
  | 'Data Structures';

export type LessonItemKind = 'lesson' | 'exercise' | 'quiz' | 'challenge';

export interface KnowledgeCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DomCheckSpec {
  selector: string;
  minCount?: number;
  attribute?: string;
  expectedAttrIncludes?: string;
  cssProperty?: string;
  cssValueIncludes?: string;
  textIncludes?: string;
}

export interface SqlCheckSpec {
  minRows?: number;
  maxRows?: number;
  requiredColumns?: string[];
  expectedCell?: {
    row: number;
    col: string;
    value: string | number;
  };
}

export type TestValidationType =
  | 'function_call'
  | 'stdout_exact'
  | 'stdout_includes'
  | 'dom_query'
  | 'sql_query'
  | 'js_eval'
  | 'code_includes';

export interface TestCase {
  id: string;
  label: string;
  inputDescription: string;
  expectedOutput: string;
  validationType: TestValidationType;
  expectedValue: string;
  evalExpression?: string;
  functionName?: string;
  args?: unknown[];
  expectedJson?: unknown;
  stdinLines?: string[];
  domCheck?: DomCheckSpec;
  sqlCheck?: SqlCheckSpec;
}

export interface LessonExercise {
  title: string;
  instructions: string;
  language: ProgrammingLanguage;
  starterCode: string;
  solutionCode: string;
  hint: string;
  hints?: string[];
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
  kind?: LessonItemKind;
  durationMinutes: number;
  objectives: string[];
  summary: string;
  keyTakeaways?: string[];
  commonMistakes?: string[];
  sections: LessonSection[];
  diagramType?: 'variables' | 'box-model' | 'component-tree' | 'sql-join' | 'event-loop' | 'git-flow';
  knowledgeCheck: KnowledgeCheck;
  exercise: LessonExercise;
}

export interface Chapter {
  id: string;
  title: string;
  moduleTitle?: string;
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
  enrollmentCount: number;
  popularityScore: number;
  publishedAt: string;
  coverImage?: string;
  coverTheme: 'indigo' | 'blue' | 'emerald' | 'slate' | 'violet' | 'amber';
  primaryLanguage: ProgrammingLanguage;
  objectives: string[];
  prerequisites: string[];
  skillsGained: string[];
  relatedCourseIds?: string[];
  projectIds?: string[];
  chapters: Chapter[];
}

export type ChallengeStatus = 'Completed' | 'In Progress' | 'Not Started';

export interface PracticeChallenge {
  id: string;
  title: string;
  difficulty: ChallengeDifficulty;
  topic: ChallengeTopic;
  category: string;
  languages: ProgrammingLanguage[];
  estimatedMinutes: number;
  description: string;
  inputFormat: string;
  outputFormat: string;
  constraints: string[];
  examples: {
    input: string;
    output: string;
    explanation?: string;
  }[];
  starterCode: Partial<Record<ProgrammingLanguage, string>>;
  solutionCode: Partial<Record<ProgrammingLanguage, string>>;
  hint: string;
  hints?: string[];
  testCases: TestCase[];
}

export interface ExerciseSubmission {
  id: string;
  challengeId: string;
  language: ProgrammingLanguage;
  code: string;
  passed: boolean;
  passedCount: number;
  totalCount: number;
  executionTimeMs: number;
  submittedAt: string;
}

export interface ProjectMilestone {
  id: string;
  title: string;
  detail: string;
  subtasks: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  overview: string;
  skills: string[];
  difficulty: Difficulty;
  estimatedHours: number;
  coverImage?: string;
  theme: 'indigo' | 'blue' | 'emerald' | 'slate' | 'amber' | 'violet';
  category: ProjectCategory;
  popularityScore: number;
  publishedAt: string;
  objectives: string[];
  prerequisites: string[];
  requirements: string[];
  deliverables: string[];
  resources: { label: string; courseId?: string; note: string }[];
  starterCodeLanguage: ProgrammingLanguage;
  starterCode: string;
  milestones: ProjectMilestone[];
  starterRepoSummary: string;
}

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  category: 'Courses' | 'Practice' | 'Projects' | 'Consistency';
  targetValue: number;
  iconName: 'book' | 'code' | 'award' | 'flame' | 'folder' | 'check' | 'terminal' | 'layers';
}

export interface ComputedAchievement extends AchievementDefinition {
  currentValue: number;
  unlocked: boolean;
  progressPercent: number;
  unlockedAt?: string;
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

export type ExecutionMode =
  | 'sandboxed-iframe-js'
  | 'pyodide-worker'
  | 'sql-wasm'
  | 'sandboxed-iframe-preview'
  | 'remote-runtime-required'
  | 'validation-error';

export type ExecutionErrorType =
  | 'compilation'
  | 'runtime'
  | 'timeout'
  | 'validation'
  | 'unavailable';

export interface CodeDiagnostic {
  line?: number;
  column?: number;
  message: string;
  severity: 'error' | 'warning';
}

export interface TestCaseResult {
  id: string;
  label: string;
  passed: boolean;
  expected: string;
  actual: string;
  error?: string;
}

export interface ExecutionResult {
  success: boolean;
  stdout: string[];
  stderr: string | null;
  errorType?: ExecutionErrorType;
  diagnostics?: CodeDiagnostic[];
  executionTimeMs: number;
  executionMode: ExecutionMode;
  runtimeLabel: string;
  isSimulated: boolean;
  truncated?: boolean;
  htmlPreview?: string;
  sqlResult?: {
    columns: string[];
    rows: (string | number | null)[][];
  };
  testResults: TestCaseResult[];
}
