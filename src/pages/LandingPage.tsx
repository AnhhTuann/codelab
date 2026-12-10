import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  FolderKanban,
  Layers,
  Menu,
  Terminal,
  X,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { CourseCard } from '../components/CourseCard';
import { CourseThumbnail } from '../components/CourseThumbnail';
import { DifficultyBadge } from '../components/DifficultyBadge';
import { useRouter } from '../context/RouterContext';
import { COURSES } from '../data/courses';
import { PROJECTS } from '../data/projects';

export function LandingPage() {
  const { navigate } = useRouter();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const featuredCourses = COURSES.slice(0, 4);
  const featuredProjects = PROJECTS.slice(0, 3);

  const navLinks = [
    { label: 'Courses', path: '/courses' },
    { label: 'Practice', path: '/practice' },
    { label: 'Projects', path: '/projects' },
    { label: 'Workspace', path: '/learn/python-fundamentals/py-1-2' },
    { label: 'Dashboard', path: '/dashboard' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FC] text-[#172033]">
      {/* Top Navigation Bar — 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <BrandLogo onClick={() => navigate('/')} />

          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#64748B]"
            aria-label="Primary navigation"
          >
            {navLinks.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.path);
                }}
                className="hover:text-[#172033] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#635BFF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#5249F5] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF] focus-visible:ring-offset-2"
            >
              Start Learning
            </button>
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileNavOpen}
              className="md:hidden rounded-lg border border-slate-200 p-2 text-[#172033] hover:bg-slate-50"
            >
              {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
            {navLinks.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileNavOpen(false);
                  navigate(item.path);
                }}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-[#172033] hover:bg-slate-50"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileNavOpen(false);
                navigate('/dashboard');
              }}
              className="mt-2 w-full rounded-lg bg-[#635BFF] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Start Learning
            </button>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="border-b border-slate-200/80 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6 space-y-6">
                <p className="text-sm font-semibold tracking-tight text-[#635BFF]">
                  Interactive Programming Education
                </p>
                <h1
                  className="font-display font-bold tracking-tight text-[#172033] text-balance leading-[1.1]"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
                >
                  Learn to Code. Build Your Future.
                </h1>
                <p className="max-w-xl text-base sm:text-lg text-[#64748B] leading-relaxed">
                  Master modern software development through structured courses, live in-browser coding exercises, instant automated feedback, and real portfolio projects.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => navigate('/dashboard')}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#635BFF] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5249F5] transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF] focus-visible:ring-offset-2"
                  >
                    <span>Start Learning</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/courses')}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#172033] hover:border-slate-300 hover:bg-slate-50 transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
                  >
                    <span>Explore Courses</span>
                  </button>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-100 text-xs sm:text-sm text-[#64748B] tabular-nums">
                  <span>8 structured courses</span>
                  <span aria-hidden="true">·</span>
                  <span>In-browser code editor</span>
                  <span aria-hidden="true">·</span>
                  <span>6 portfolio projects</span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F8F9FC] shadow-sm">
                  {!heroImgFailed ? (
                    <img
                      src="/src/assets/images/hero_workspace_code_1796875875727.jpg"
                      alt="CodeLab structured interactive coding workspace"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  ) : (
                    <div className="aspect-[16/10] w-full bg-[#0F172A] p-6 flex flex-col justify-between text-slate-200 font-mono text-xs">
                      <div className="text-slate-400">workspace/python_intro.py</div>
                      <pre className="text-indigo-300 leading-relaxed">
{`def build_skills(lessons):
  for lesson in lessons:
    practice(lesson)
  return "Ready to build"`}
                      </pre>
                      <div className="text-emerald-400">All 3 automated checks passed</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Courses */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#172033]">
                Structured Programming Courses
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#64748B]">
                Clear learning paths from core syntax to full-stack web engineering.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/courses')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#635BFF] hover:underline whitespace-nowrap"
            >
              <span>Browse all 8 courses</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onOpenCourse={(id) => navigate(`/courses/${id}`)}
              />
            ))}
          </div>
        </section>

        {/* How CodeLab Works: Learn -> Practice -> Build */}
        <section className="border-y border-slate-200/80 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#172033]">
                How CodeLab Works
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#64748B]">
                Every concept moves immediately from explanation into executable code and practical implementation.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-[#F8F9FC] p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#635BFF]">01. Learn</span>
                  <BookOpen className="h-4 w-4 text-[#635BFF]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#172033]">
                  Focused Interactive Lessons
                </h3>
                <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
                  Read concise explanations paired with annotated syntax examples, visual diagrams, and quick knowledge checks.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#F8F9FC] p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#3B82F6]">02. Practice</span>
                  <Terminal className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#172033]">
                  In-Browser Coding & Feedback
                </h3>
                <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
                  Write solutions directly alongside each lesson and run automated test suites to verify edge cases in seconds.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#F8F9FC] p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#16A34A]">03. Build</span>
                  <FolderKanban className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#172033]">
                  Practical Guided Projects
                </h3>
                <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
                  Apply multiple skills together by shipping dashboards, calculators, APIs, and responsive web applications.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Platform Features — Asymmetric Workspace Preview */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#0F172A] p-6 sm:p-8 text-slate-100 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <span className="font-mono text-xs text-slate-400">
                    learn / python-fundamentals / variables
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    2/2 tests passed
                  </span>
                </div>
                <pre className="mt-5 overflow-x-auto font-mono text-xs sm:text-sm leading-6 text-slate-200">
{`language = "Python"
lessons = 12

print(f"Learning {language} with {lessons} lessons")`}
                </pre>
              </div>

              <div className="mt-6 rounded-lg border border-slate-800 bg-[#0B1120] p-4 font-mono text-xs">
                <div className="text-slate-400">Console Output</div>
                <div className="mt-1.5 text-emerald-300">
                  $ Learning Python with 12 lessons
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-5">
              <div className="rounded-xl border border-slate-200 bg-white p-6 flex-1">
                <Code2 className="h-5 w-5 text-[#635BFF]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-semibold text-[#172033]">
                  Zero-Setup Developer Workspace
                </h3>
                <p className="mt-1.5 text-sm text-[#64748B] leading-relaxed">
                  Every lesson opens directly into a three-pane layout with curriculum navigation, rich technical reading, and a dark-mode editor with integrated test output.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/learn/python-fundamentals/py-1-2')}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#635BFF] hover:underline"
                >
                  <span>Try the interactive workspace</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 flex-1">
                <Layers className="h-5 w-5 text-[#3B82F6]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-semibold text-[#172033]">
                  Targeted Coding Challenges
                </h3>
                <p className="mt-1.5 text-sm text-[#64748B] leading-relaxed">
                  Reinforce algorithms, string parsing, and data manipulation in the Practice Center with multi-language starter templates and instant verification.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/practice')}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] hover:underline"
                >
                  <span>Explore Practice Center</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Student Projects */}
        <section className="border-t border-slate-200/80 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#172033]">
                  Practical Portfolio Projects
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#64748B]">
                  Step-by-step project specifications designed to strengthen real engineering habits.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/projects')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#635BFF] hover:underline whitespace-nowrap"
              >
                <span>View all projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {featuredProjects.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#F8F9FC]"
                >
                  <CourseThumbnail
                    title={project.title}
                    coverImage={project.coverImage}
                    theme={project.theme}
                    codeLabel={project.category}
                    className="h-40 w-full"
                  />
                  <div className="flex flex-1 flex-col p-5 bg-white">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
                      <span>{project.skills.join(' · ')}</span>
                      <DifficultyBadge level={project.difficulty} />
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[#172033]">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#64748B] flex-1 leading-relaxed">
                      {project.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate('/projects')}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#635BFF] hover:underline"
                    >
                      <span>View Project Brief</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#172033] px-6 py-12 sm:px-12 sm:py-14 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                Build lasting fluency, one lesson at a time.
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                Jump into your personalized learning dashboard or launch directly into Python Fundamentals.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#635BFF] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5249F5] transition-colors whitespace-nowrap"
              >
                <span>Open Dashboard</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/courses')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/70 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap"
              >
                <span>Explore Courses</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-start sm:items-center justify-between gap-6 px-4 py-8 sm:px-6 lg:px-8">
          <div className="space-y-1">
            <BrandLogo size="sm" onClick={() => navigate('/')} />
            <p className="text-xs text-[#64748B]">
              Structured interactive programming education.
            </p>
          </div>
          <nav className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#64748B]" aria-label="Footer navigation">
            <a href="/courses" onClick={(e) => { e.preventDefault(); navigate('/courses'); }} className="hover:text-[#172033]">Courses</a>
            <a href="/practice" onClick={(e) => { e.preventDefault(); navigate('/practice'); }} className="hover:text-[#172033]">Practice</a>
            <a href="/projects" onClick={(e) => { e.preventDefault(); navigate('/projects'); }} className="hover:text-[#172033]">Projects</a>
            <a href="/dashboard" onClick={(e) => { e.preventDefault(); navigate('/dashboard'); }} className="hover:text-[#172033]">Dashboard</a>
          </nav>
          <p className="text-xs text-[#64748B]">
            © 2026 CodeLab. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
