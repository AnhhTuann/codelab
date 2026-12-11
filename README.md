# CodeLab V0.2 — Interactive Programming Learning Platform

CodeLab is a structured, interactive programming education workspace inspired by modern developer-first learning platforms. Learners progress through sequenced courses, read concise technical explanations with common pitfalls, write code inside a CodeMirror 6 workspace, execute real browser-hosted runtimes, verify solutions against automated test suites, and build portfolio projects.

---

## 1. Overview & Architecture

- **Frontend Stack**: React 19, TypeScript (`strict: true`), Vite 8, Tailwind CSS v4, Lucide icons.
- **Code Editor**: CodeMirror 6 (`@codemirror/*`) with syntax highlighting across 9 languages, bracket matching/auto-close, Find (`Ctrl/Cmd+F`), Format, Reset, Copy, line/column compiler & runtime diagnostics, and `Ctrl/Cmd+Enter` run shortcut.
- **Curriculum**: 15 structured courses (including expanded 15-lesson Python Fundamentals, 12-lesson HTML & CSS Essentials, and 15-lesson JavaScript Fundamentals), 20 algorithmic practice challenges, and 12 guided portfolio projects.
- **Bilingual Support**: Full English (`en`) and Vietnamese (`vi`) UI, navigation, settings, course overviews, and core lesson translations persisted in `localStorage`.

---

## 2. Tech Stack

| Layer | Technology |
| :--- | :--- |
| UI & Routing | React 19, TypeScript 7 (`strict`), Client History Router |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Editor | CodeMirror 6 (`@codemirror/view`, `state`, `language`, `lint`, `search`, `autocomplete`) |
| TypeScript Transpiler | `sucrase` (AST-based TypeScript compilation) |
| Python Runtime | `pyodide` WebAssembly executed inside a dedicated Web Worker |
| SQL Runtime | `sql.js` (SQLite WebAssembly) seeded in-memory per run |
| Testing | Node.js built-in test runner (`node:test`) + `tsx` + Playwright browser verification |

---

## 3. Local Installation

```bash
npm install
```

*(CI environments use `npm ci` against `package-lock.json`.)*

---

## 4. Running the Development Server

```bash
npm run dev
```

Vite serves the application on `http://localhost:3000` and automatically serves Pyodide and `sql.js` WebAssembly assets under `/runtimes/pyodide/` and `/runtimes/sql/`.

---

## 5. Production Build

```bash
npm run build
```

This generates the production bundle in `dist/`, copying required Pyodide and SQLite WASM runtime files into `dist/runtimes/`.

---

## 6. Running Tests & Typecheck

```bash
# Strict TypeScript typechecking
npm run lint

# Automated unit & integration suite (node:test via tsx)
npm test
```

---

## 7. Project Structure

```text
src/
├── components/         # AppLayout, Sidebar, CodeEditor (CodeMirror 6), TerminalPanel, LanguageSwitcher
├── context/            # LearningContext, RouterContext, ToastContext
├── data/
│   ├── courses/        # Expanded Python, HTML/CSS, JS modules + lessonBuilder helpers
│   ├── courses.ts      # 15-course catalog
│   ├── practice.ts     # 20 practice challenges
│   └── projects.ts     # 12 guided portfolio projects
├── i18n/               # EN/VI dictionaries, course/lesson translations, useI18n hook
├── lib/
│   ├── codeRunner.ts   # Execution dispatcher, Sucrase TS compiler, sandboxed JS iframe, Node VM
│   ├── pyodideWorker.ts# Dedicated WebAssembly Worker for Python 3
│   ├── sqlRunner.ts    # SQLite WASM runner with seeded courses/learners/enrollments tables
│   ├── htmlDomEvaluator.ts # Script-disabled HTML/CSS sanitizer and DOM/CSS assertion checks
│   ├── remoteCompiler.ts   # RemoteCompilerAdapter interface for C/C++/Java
│   ├── storage.ts      # Schema v3 localStorage persistence, v2->v3 migration, quota & corruption recovery
│   ├── dataService.ts  # Typed storage/repository abstraction for future backend migration
│   └── codelab.test.ts # Automated test suite
└── pages/              # LandingPage, Dashboard, Courses, LessonWorkspace, Practice, Projects, Settings, Admin, 404
```

---

## 8. Supported Execution Runtimes & Sandbox Limits

| Language | Runtime / Isolation Mechanism | Limits & Safeguards |
| :--- | :--- | :--- |
| **JavaScript** | Ephemeral `<iframe sandbox="allow-scripts">` (opaque `null` origin, **no** `allow-same-origin`) | Strict CSP (`connect-src 'none'`), shadowed `fetch`/`XHR`/`WebSocket`, nonce-verified `postMessage`, 2.5s timeout, 64KB source limit, 500-line / 32KB stdout cap |
| **TypeScript** | Compiled via Sucrase AST transpiler, then run in opaque-origin sandboxed iframe | Line/column `CompilationError` diagnostics surfaced directly in CodeMirror gutter |
| **Python 3** | Dedicated Pyodide WebAssembly Web Worker (`/runtimes/pyodide/`) | Off-main-thread execution, 15s timeout with `worker.terminate()` recovery on infinite loops |
| **SQL** | In-memory SQLite WebAssembly (`sql.js`) per execution | Fresh seeded tables (`courses`, `learners`, `enrollments`) every run; no shared mutation |
| **HTML / CSS** | `<iframe sandbox="">` with `script-src 'none'` CSP + `DOMParser` & CSS checks | Strips `<script>` tags and `on*` inline handlers; preview scripts completely blocked |
| **C / C++ / Java** | `RemoteCompilerAdapter` (Judge0 / container runner interface) | Honestly returns `Remote Compiler Required` when no remote grading backend is attached; never fakes execution |

---

## 9. Known Prototype Limitations

- **Client-Side Persistence Only**: Course progress, challenge submissions, settings, and Content Admin edits are persisted in browser `localStorage` (`codelab_state_v3`). Demo authentication never persists passwords.
- **Browser Sandbox Boundary**: Sandboxed iframes and WebAssembly Workers protect the learning workspace UI from user code in single-user sessions, but client-side grading cannot enforce tamper-proof integrity for graded exams or hide hidden test suites.
- **C / C++ / Java Execution**: Requires wiring an isolated remote execution service (e.g., Judge0 or Docker/Firecracker workers) behind `/api/execute`.

---

## 10. Future Production Architecture (PostgreSQL + Isolated Containers)

To evolve CodeLab V0.2 into a multi-tenant production platform:

1. **Authentication & Accounts**: Replace local demo auth with HTTP-only session cookies or OAuth + JWT backed by a dedicated auth service.
2. **Database Persistence**: Replace `localStorage` calls behind `src/lib/dataService.ts` with REST/tRPC endpoints backed by **PostgreSQL** (`users`, `courses`, `lessons`, `enrollments`, `submissions`, `certificates`).
3. **Server-Side Container Grading**: Route `POST /api/submissions` to ephemeral, network-disabled Linux containers (Docker with `--network=none`, `--read-only`, CPU/RAM cgroups, or Firecracker microVMs / Judge0) running hidden test cases server-side before recording verified completions.
