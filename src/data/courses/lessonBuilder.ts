import type { Lesson, LessonSection, ProgrammingLanguage, TestCase } from '../../types/codelab';

export interface StructuredLessonParams {
  id: string;
  courseId: string;
  chapterId: string;
  title: string;
  kind?: Lesson['kind'];
  durationMinutes: number;
  objectives: string[];
  summary: string;
  keyTakeaways: string[];
  commonMistakes: string[];
  diagramType?: Lesson['diagramType'];
  sections: LessonSection[];
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  exerciseTitle: string;
  instructions: string;
  language: ProgrammingLanguage;
  starterCode: string;
  solutionCode: string;
  hints: string[];
  simulatedOutput: string;
  testCases: TestCase[];
}

export function createStructuredLesson(p: StructuredLessonParams): Lesson {
  return {
    id: p.id,
    courseId: p.courseId,
    chapterId: p.chapterId,
    title: p.title,
    kind: p.kind ?? 'lesson',
    durationMinutes: p.durationMinutes,
    objectives: p.objectives,
    summary: p.summary,
    keyTakeaways: p.keyTakeaways,
    commonMistakes: p.commonMistakes,
    diagramType: p.diagramType,
    sections: p.sections,
    knowledgeCheck: {
      question: p.question,
      options: p.options,
      correctIndex: p.correctIndex,
      explanation: p.explanation,
    },
    exercise: {
      title: p.exerciseTitle,
      instructions: p.instructions,
      language: p.language,
      starterCode: p.starterCode,
      solutionCode: p.solutionCode,
      hint: p.hints[0] ?? '',
      hints: p.hints,
      simulatedOutput: p.simulatedOutput,
      testCases: p.testCases,
    },
  };
}
