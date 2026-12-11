import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Code2,
  FolderKanban,
  Info,
  Layers,
  Plus,
  Trash2,
} from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { StatCard } from '../components/StatCard';
import { useLearning } from '../context/LearningContext';
import { useToast } from '../context/ToastContext';
import { useI18n } from '../i18n/useI18n';
import type {
  ChallengeDifficulty,
  ChallengeTopic,
  Course,
  CourseCategory,
  Difficulty,
  Lesson,
  PracticeChallenge,
  ProgrammingLanguage,
  ProjectCategory,
  ProjectItem,
} from '../types/codelab';

type AdminTab = 'courses' | 'lessons' | 'challenges' | 'projects';

interface PendingDelete {
  kind: 'course' | 'lesson' | 'challenge' | 'project';
  id: string;
  parentId?: string;
  label: string;
}

export function AdminPage() {
  const { showToast } = useToast();
  const { t } = useI18n();
  const {
    courses,
    challenges,
    projects,
    addCourse,
    deleteCourse,
    addLessonToCourse,
    deleteLessonFromCourse,
    addChallenge,
    deleteChallenge,
    addProject,
    deleteProject,
  } = useLearning();

  const [tab, setTab] = useState<AdminTab>('courses');
  const [pendingDelete, setPendingDelete] = useState<PendingDelete | null>(null);

  // Course creation state
  const [courseTitle, setCourseTitle] = useState('');
  const [courseDesc, setCourseDesc] = useState('');
  const [courseCategory, setCourseCategory] = useState<CourseCategory>('Programming Fundamentals');
  const [courseDifficulty, setCourseDifficulty] = useState<Difficulty>('Beginner');
  const [courseLang, setCourseLang] = useState<ProgrammingLanguage>('python');

  // Lesson creation state
  const [lessonCourseId, setLessonCourseId] = useState(courses[0]?.id ?? 'python-fundamentals');
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonSummary, setLessonSummary] = useState('');
  const [lessonMinutes, setLessonMinutes] = useState(15);

  // Challenge creation state
  const [chalTitle, setChalTitle] = useState('');
  const [chalDesc, setChalDesc] = useState('');
  const [chalDifficulty, setChalDifficulty] = useState<ChallengeDifficulty>('Easy');
  const [chalTopic, setChalTopic] = useState<ChallengeTopic>('Functions');

  // Project creation state
  const [projTitle, setProjTitle] = useState('');
  const [projDesc, setProjDesc] = useState('');
  const [projCategory, setProjCategory] = useState<ProjectCategory>('Web Development');
  const [projDifficulty, setProjDifficulty] = useState<Difficulty>('Beginner');

  const totalLessons = useMemo(
    () => courses.reduce((sum, c) => sum + c.chapters.reduce((s, ch) => s + ch.lessons.length, 0), 0),
    [courses]
  );

  const selectedCourse = courses.find((c) => c.id === lessonCourseId) ?? courses[0];

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseTitle.trim() || !courseDesc.trim()) return;
    const id = `${courseTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;
    const newCourse: Course = {
      id,
      title: courseTitle.trim(),
      shortDescription: courseDesc.trim(),
      description: courseDesc.trim(),
      category: courseCategory,
      difficulty: courseDifficulty,
      instructor: { name: 'CodeLab Curriculum Team', role: 'Author' },
      estimatedHours: 6,
      lessonsCount: 1,
      enrollmentCount: 100,
      popularityScore: 80,
      publishedAt: new Date().toISOString().slice(0, 10),
      coverTheme: 'indigo',
      primaryLanguage: courseLang,
      objectives: ['Master core concepts through hands-on coding exercises.'],
      prerequisites: ['No prior prerequisites required.'],
      skillsGained: [courseCategory, courseLang.toUpperCase()],
      chapters: [
        {
          id: `${id}-ch-1`,
          moduleTitle: 'Module 1: Foundations',
          title: 'Chapter 1: Getting Started',
          description: 'Core introductory concepts and interactive exercise.',
          lessons: [
            {
              id: `${id}-l-1`,
              courseId: id,
              chapterId: `${id}-ch-1`,
              title: 'Introduction & First Program',
              kind: 'lesson',
              durationMinutes: 15,
              objectives: ['Write and execute your first program in this track.'],
              summary: courseDesc.trim(),
              sections: [
                {
                  heading: 'Overview',
                  body: 'Explore the starter template in the editor on the right and run your first check.',
                },
              ],
              knowledgeCheck: {
                question: 'Where do you inspect console output in CodeLab?',
                options: ['Terminal Console tab', 'Browser bookmarks', 'Course header', 'Sidebar footer'],
                correctIndex: 0,
                explanation: 'The Terminal panel displays Console Output, Preview, and Test Results.',
              },
              exercise: {
                title: 'Run Starter Code',
                instructions: 'Print "CodeLab Ready" to the console.',
                language: courseLang,
                starterCode: courseLang === 'python' ? 'print("CodeLab Ready")\n' : 'console.log("CodeLab Ready");\n',
                solutionCode: courseLang === 'python' ? 'print("CodeLab Ready")\n' : 'console.log("CodeLab Ready");\n',
                hint: 'Click Run Code to verify output.',
                simulatedOutput: 'CodeLab Ready',
                testCases: [
                  {
                    id: `${id}-tc-1`,
                    label: 'Outputs greeting',
                    inputDescription: 'stdout',
                    expectedOutput: 'CodeLab Ready',
                    validationType: 'stdout_includes',
                    expectedValue: 'CodeLab Ready',
                  },
                ],
              },
            },
          ],
        },
      ],
    };
    addCourse(newCourse);
    setCourseTitle('');
    setCourseDesc('');
    showToast(`Added course "${newCourse.title}".`, 'success');
  };

  const handleCreateLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourse || !lessonTitle.trim()) return;
    const chapter = selectedCourse.chapters[0];
    if (!chapter) return;
    const id = `${selectedCourse.id}-custom-${Date.now().toString().slice(-4)}`;
    const newLesson: Lesson = {
      id,
      courseId: selectedCourse.id,
      chapterId: chapter.id,
      title: lessonTitle.trim(),
      kind: 'lesson',
      durationMinutes: Math.max(5, lessonMinutes),
      objectives: [`Understand and apply ${lessonTitle.trim()}.`],
      summary: lessonSummary.trim() || `Interactive module covering ${lessonTitle.trim()}.`,
      sections: [
        {
          heading: lessonTitle.trim(),
          body: lessonSummary.trim() || 'Practice implementing the pattern inside the workspace editor.',
        },
      ],
      knowledgeCheck: {
        question: `Ready to practice ${lessonTitle.trim()}?`,
        options: ['Yes, run in workspace', 'Skip check', 'Review later', 'Reset code'],
        correctIndex: 0,
        explanation: 'Every lesson pairs concise reading with hands-on code verification.',
      },
      exercise: {
        title: lessonTitle.trim(),
        instructions: 'Run or edit the starter snippet and verify output.',
        language: selectedCourse.primaryLanguage,
        starterCode:
          selectedCourse.primaryLanguage === 'python'
            ? 'print("Lesson complete")\n'
            : 'console.log("Lesson complete");\n',
        solutionCode:
          selectedCourse.primaryLanguage === 'python'
            ? 'print("Lesson complete")\n'
            : 'console.log("Lesson complete");\n',
        hint: 'Ensure console output prints "Lesson complete".',
        simulatedOutput: 'Lesson complete',
        testCases: [
          {
            id: `${id}-t1`,
            label: 'Prints completion message',
            inputDescription: 'stdout',
            expectedOutput: 'Lesson complete',
            validationType: 'stdout_includes',
            expectedValue: 'Lesson complete',
          },
        ],
      },
    };
    addLessonToCourse(selectedCourse.id, chapter.id, newLesson);
    setLessonTitle('');
    setLessonSummary('');
    showToast(`Added lesson "${newLesson.title}" to ${selectedCourse.title}.`, 'success');
  };

  const handleCreateChallenge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chalTitle.trim() || !chalDesc.trim()) return;
    const id = `${chalTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;
    const newChallenge: PracticeChallenge = {
      id,
      title: chalTitle.trim(),
      difficulty: chalDifficulty,
      topic: chalTopic,
      category: chalTopic,
      languages: ['javascript', 'python'],
      estimatedMinutes: 12,
      description: chalDesc.trim(),
      inputFormat: 'Standard console output or function arguments.',
      outputFormat: 'Return or print expected result.',
      constraints: ['Keep solution readable and under 100 lines.'],
      examples: [{ input: 'sample', output: 'expected' }],
      starterCode: {
        javascript: 'console.log("Ready");\n',
        python: 'print("Ready")\n',
      },
      solutionCode: {
        javascript: 'console.log("Ready");\n',
        python: 'print("Ready")\n',
      },
      hint: 'Verify output matches expected format.',
      testCases: [
        {
          id: `${id}-t1`,
          label: 'Prints output',
          inputDescription: 'stdout',
          expectedOutput: 'Ready',
          validationType: 'stdout_includes',
          expectedValue: 'Ready',
        },
      ],
    };
    addChallenge(newChallenge);
    setChalTitle('');
    setChalDesc('');
    showToast(`Added challenge "${newChallenge.title}".`, 'success');
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitle.trim() || !projDesc.trim()) return;
    const id = `${projTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;
    const newProject: ProjectItem = {
      id,
      title: projTitle.trim(),
      description: projDesc.trim(),
      overview: projDesc.trim(),
      skills: ['Architecture', 'Testing'],
      difficulty: projDifficulty,
      estimatedHours: 6,
      theme: 'indigo',
      category: projCategory,
      popularityScore: 80,
      publishedAt: new Date().toISOString().slice(0, 10),
      objectives: ['Complete all guided build milestones cleanly.'],
      prerequisites: ['Basic programming fundamentals'],
      requirements: ['Clean modular implementation and documentation.'],
      deliverables: ['Source code', 'README overview'],
      resources: [{ label: 'Course Catalog', courseId: 'python-fundamentals', note: 'Review fundamentals' }],
      starterCodeLanguage: 'html',
      starterCode: `<main style="font-family:system-ui;padding:20px">\n  <h1>${projTitle.trim()}</h1>\n  <p>${projDesc.trim()}</p>\n</main>\n`,
      milestones: [
        {
          id: `${id}-m1`,
          title: 'Initial Setup & Core Layout',
          detail: 'Create base structure and primary component skeleton.',
          subtasks: ['Create entry file', 'Verify starter output'],
        },
      ],
      starterRepoSummary: 'Starter project scaffold ready for milestone tracking.',
    };
    addProject(newProject);
    setProjTitle('');
    setProjDesc('');
    showToast(`Added project "${newProject.title}".`, 'success');
  };

  const confirmDelete = () => {
    if (!pendingDelete) return;
    if (pendingDelete.kind === 'course') {
      deleteCourse(pendingDelete.id);
    } else if (pendingDelete.kind === 'lesson' && pendingDelete.parentId) {
      deleteLessonFromCourse(pendingDelete.parentId, pendingDelete.id);
    } else if (pendingDelete.kind === 'challenge') {
      deleteChallenge(pendingDelete.id);
    } else if (pendingDelete.kind === 'project') {
      deleteProject(pendingDelete.id);
    }
    showToast(`Deleted "${pendingDelete.label}".`, 'info');
    setPendingDelete(null);
  };

  return (
    <AppLayout title={t.admin.title}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#172033] dark:text-slate-100">
              Curriculum & Content Management
            </h2>
            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
              Create or remove courses, lessons, coding challenges, and guided portfolio projects.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/70 dark:bg-indigo-950/30 px-4 py-3 text-xs text-indigo-950 dark:text-indigo-200 flex items-start gap-2.5">
          <Info className="h-4 w-4 text-[#635BFF] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{t.admin.localNotice}</span>
        </div>

        {/* Summary Metrics */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total Courses" value={courses.length} icon={BookOpen} accent="indigo" />
          <StatCard label="Total Lessons" value={totalLessons} icon={Layers} accent="emerald" />
          <StatCard label="Practice Challenges" value={challenges.length} icon={Code2} accent="blue" />
          <StatCard label="Portfolio Projects" value={projects.length} icon={FolderKanban} accent="slate" />
        </section>

        {/* Admin Tabs */}
        <div className="inline-flex flex-wrap gap-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 p-1">
          {(
            [
              { id: 'courses', label: 'Courses' },
              { id: 'lessons', label: 'Lessons' },
              { id: 'challenges', label: 'Challenges' },
              { id: 'projects', label: 'Projects' },
            ] as { id: AdminTab; label: string }[]
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                tab === t.id
                  ? 'bg-white dark:bg-slate-900 text-[#172033] dark:text-white shadow-xs'
                  : 'text-[#64748B] dark:text-slate-400'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {tab === 'courses' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <form
              onSubmit={handleCreateCourse}
              className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4"
            >
              <h3 className="font-display text-base font-semibold text-[#172033] dark:text-slate-100 flex items-center gap-2">
                <Plus className="h-4 w-4 text-[#635BFF]" />
                <span>Add New Course</span>
              </h3>
              <div>
                <label htmlFor="admin-course-title" className="block text-xs font-medium text-[#64748B] mb-1">
                  Course Title
                </label>
                <input
                  id="admin-course-title"
                  type="text"
                  required
                  value={courseTitle}
                  onChange={(e) => setCourseTitle(e.target.value)}
                  placeholder="e.g. Go Concurrency Patterns"
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-3 py-2 text-sm text-[#172033] dark:text-slate-100"
                />
              </div>
              <div>
                <label htmlFor="admin-course-desc" className="block text-xs font-medium text-[#64748B] mb-1">
                  Short Description
                </label>
                <textarea
                  id="admin-course-desc"
                  required
                  rows={2}
                  value={courseDesc}
                  onChange={(e) => setCourseDesc(e.target.value)}
                  placeholder="Structured summary of course outcomes..."
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-3 py-2 text-sm text-[#172033] dark:text-slate-100"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <select
                  aria-label="Course category"
                  value={courseCategory}
                  onChange={(e) => setCourseCategory(e.target.value as CourseCategory)}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-2.5 py-2 text-xs text-[#172033] dark:text-slate-100"
                >
                  <option value="Programming Fundamentals">Fundamentals</option>
                  <option value="Web Development">Web Dev</option>
                  <option value="Frontend Development">Frontend</option>
                  <option value="Backend Development">Backend</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Computer Science">CS</option>
                </select>
                <select
                  aria-label="Course difficulty"
                  value={courseDifficulty}
                  onChange={(e) => setCourseDifficulty(e.target.value as Difficulty)}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-2.5 py-2 text-xs text-[#172033] dark:text-slate-100"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
                <select
                  aria-label="Primary language"
                  value={courseLang}
                  onChange={(e) => setCourseLang(e.target.value as ProgrammingLanguage)}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-2.5 py-2 text-xs text-[#172033] dark:text-slate-100"
                >
                  <option value="python">Python</option>
                  <option value="javascript">JavaScript</option>
                  <option value="typescript">TypeScript</option>
                  <option value="sql">SQL</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-[#635BFF] py-2 text-xs font-semibold text-white hover:bg-[#5249F5]"
              >
                Create Course
              </button>
            </form>

            <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
              {courses.map((c) => (
                <div key={c.id} className="px-4 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#172033] dark:text-slate-100 truncate">
                      {c.title}
                    </p>
                    <p className="text-xs text-[#64748B] dark:text-slate-400">
                      {c.category} · {c.difficulty} · {c.chapters.reduce((s, ch) => s + ch.lessons.length, 0)} lessons
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPendingDelete({ kind: 'course', id: c.id, label: c.title })}
                    aria-label={`Delete course ${c.title}`}
                    className="rounded-lg p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'lessons' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <form
              onSubmit={handleCreateLesson}
              className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4"
            >
              <h3 className="font-display text-base font-semibold text-[#172033] dark:text-slate-100 flex items-center gap-2">
                <Plus className="h-4 w-4 text-[#635BFF]" />
                <span>Add Lesson to Course</span>
              </h3>
              <div>
                <label htmlFor="admin-lesson-course" className="block text-xs font-medium text-[#64748B] mb-1">
                  Target Course
                </label>
                <select
                  id="admin-lesson-course"
                  value={selectedCourse?.id ?? ''}
                  onChange={(e) => setLessonCourseId(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-3 py-2 text-sm text-[#172033] dark:text-slate-100"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="admin-lesson-title" className="block text-xs font-medium text-[#64748B] mb-1">
                  Lesson Title
                </label>
                <input
                  id="admin-lesson-title"
                  type="text"
                  required
                  value={lessonTitle}
                  onChange={(e) => setLessonTitle(e.target.value)}
                  placeholder="e.g. List Comprehensions"
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-3 py-2 text-sm text-[#172033] dark:text-slate-100"
                />
              </div>
              <div>
                <label htmlFor="admin-lesson-summary" className="block text-xs font-medium text-[#64748B] mb-1">
                  Summary
                </label>
                <textarea
                  id="admin-lesson-summary"
                  rows={2}
                  value={lessonSummary}
                  onChange={(e) => setLessonSummary(e.target.value)}
                  placeholder="Brief lesson explanation..."
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-3 py-2 text-sm text-[#172033] dark:text-slate-100"
                />
              </div>
              <div>
                <label htmlFor="admin-lesson-min" className="block text-xs font-medium text-[#64748B] mb-1">
                  Duration (minutes)
                </label>
                <input
                  id="admin-lesson-min"
                  type="number"
                  min={5}
                  max={90}
                  value={lessonMinutes}
                  onChange={(e) => setLessonMinutes(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-3 py-2 text-sm text-[#172033] dark:text-slate-100"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-[#635BFF] py-2 text-xs font-semibold text-white hover:bg-[#5249F5]"
              >
                Add Lesson
              </button>
            </form>

            <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
              {selectedCourse?.chapters.flatMap((ch) =>
                ch.lessons.map((l) => (
                  <div key={l.id} className="px-4 py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#172033] dark:text-slate-100 truncate">
                        {l.title}
                      </p>
                      <p className="text-xs text-[#64748B] dark:text-slate-400">
                        {ch.title} · {l.durationMinutes} min
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setPendingDelete({
                          kind: 'lesson',
                          id: l.id,
                          parentId: selectedCourse.id,
                          label: l.title,
                        })
                      }
                      aria-label={`Delete lesson ${l.title}`}
                      className="rounded-lg p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {tab === 'challenges' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <form
              onSubmit={handleCreateChallenge}
              className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4"
            >
              <h3 className="font-display text-base font-semibold text-[#172033] dark:text-slate-100 flex items-center gap-2">
                <Plus className="h-4 w-4 text-[#635BFF]" />
                <span>Add Practice Challenge</span>
              </h3>
              <div>
                <label htmlFor="admin-chal-title" className="block text-xs font-medium text-[#64748B] mb-1">
                  Challenge Title
                </label>
                <input
                  id="admin-chal-title"
                  type="text"
                  required
                  value={chalTitle}
                  onChange={(e) => setChalTitle(e.target.value)}
                  placeholder="e.g. Valid Parentheses"
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-3 py-2 text-sm text-[#172033] dark:text-slate-100"
                />
              </div>
              <div>
                <label htmlFor="admin-chal-desc" className="block text-xs font-medium text-[#64748B] mb-1">
                  Problem Prompt
                </label>
                <textarea
                  id="admin-chal-desc"
                  required
                  rows={2}
                  value={chalDesc}
                  onChange={(e) => setChalDesc(e.target.value)}
                  placeholder="Describe inputs and expected behavior..."
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-3 py-2 text-sm text-[#172033] dark:text-slate-100"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select
                  aria-label="Challenge difficulty"
                  value={chalDifficulty}
                  onChange={(e) => setChalDifficulty(e.target.value as ChallengeDifficulty)}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-2.5 py-2 text-xs text-[#172033] dark:text-slate-100"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
                <select
                  aria-label="Challenge topic"
                  value={chalTopic}
                  onChange={(e) => setChalTopic(e.target.value as ChallengeTopic)}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-2.5 py-2 text-xs text-[#172033] dark:text-slate-100"
                >
                  <option value="Functions">Functions</option>
                  <option value="Arrays">Arrays</option>
                  <option value="Strings">Strings</option>
                  <option value="Algorithms">Algorithms</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-[#635BFF] py-2 text-xs font-semibold text-white hover:bg-[#5249F5]"
              >
                Create Challenge
              </button>
            </form>

            <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
              {challenges.map((ch) => (
                <div key={ch.id} className="px-4 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#172033] dark:text-slate-100 truncate">
                      {ch.title}
                    </p>
                    <p className="text-xs text-[#64748B] dark:text-slate-400">
                      {ch.topic} · {ch.difficulty}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPendingDelete({ kind: 'challenge', id: ch.id, label: ch.title })}
                    aria-label={`Delete challenge ${ch.title}`}
                    className="rounded-lg p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'projects' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <form
              onSubmit={handleCreateProject}
              className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4"
            >
              <h3 className="font-display text-base font-semibold text-[#172033] dark:text-slate-100 flex items-center gap-2">
                <Plus className="h-4 w-4 text-[#635BFF]" />
                <span>Add Guided Project</span>
              </h3>
              <div>
                <label htmlFor="admin-proj-title" className="block text-xs font-medium text-[#64748B] mb-1">
                  Project Title
                </label>
                <input
                  id="admin-proj-title"
                  type="text"
                  required
                  value={projTitle}
                  onChange={(e) => setProjTitle(e.target.value)}
                  placeholder="e.g. Markdown Note Workspace"
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-3 py-2 text-sm text-[#172033] dark:text-slate-100"
                />
              </div>
              <div>
                <label htmlFor="admin-proj-desc" className="block text-xs font-medium text-[#64748B] mb-1">
                  Overview
                </label>
                <textarea
                  id="admin-proj-desc"
                  required
                  rows={2}
                  value={projDesc}
                  onChange={(e) => setProjDesc(e.target.value)}
                  placeholder="Summarize architecture and deliverables..."
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-3 py-2 text-sm text-[#172033] dark:text-slate-100"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select
                  aria-label="Project category"
                  value={projCategory}
                  onChange={(e) => setProjCategory(e.target.value as ProjectCategory)}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-2.5 py-2 text-xs text-[#172033] dark:text-slate-100"
                >
                  <option value="Web Development">Web Development</option>
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="Full Stack">Full Stack</option>
                  <option value="Data Science">Data Science</option>
                </select>
                <select
                  aria-label="Project difficulty"
                  value={projDifficulty}
                  onChange={(e) => setProjDifficulty(e.target.value as Difficulty)}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-2.5 py-2 text-xs text-[#172033] dark:text-slate-100"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-[#635BFF] py-2 text-xs font-semibold text-white hover:bg-[#5249F5]"
              >
                Create Project
              </button>
            </form>

            <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
              {projects.map((p) => (
                <div key={p.id} className="px-4 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#172033] dark:text-slate-100 truncate">
                      {p.title}
                    </p>
                    <p className="text-xs text-[#64748B] dark:text-slate-400">
                      {p.category} · {p.difficulty}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPendingDelete({ kind: 'project', id: p.id, label: p.title })}
                    aria-label={`Delete project ${p.title}`}
                    className="rounded-lg p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Confirmation Dialog */}
      {pendingDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-delete-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
        >
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xl space-y-4">
            <h3 id="confirm-delete-title" className="font-display text-lg font-bold text-[#172033] dark:text-slate-100">
              Confirm Deletion
            </h3>
            <p className="text-sm text-[#64748B] dark:text-slate-400">
              Remove <strong>{pendingDelete.label}</strong> from the local curriculum catalog? You can restore defaults anytime in Settings.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPendingDelete(null)}
                className="rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-[#172033] dark:text-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="rounded-lg bg-red-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
