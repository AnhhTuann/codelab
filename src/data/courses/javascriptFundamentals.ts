import type { Course } from '../../types/codelab';
import { createStructuredLesson } from './lessonBuilder';

export const JAVASCRIPT_FUNDAMENTALS_COURSE: Course = {
  id: 'javascript-fundamentals',
  title: 'JavaScript Fundamentals',
  shortDescription:
    'Learn modern ES6+ JavaScript from first statements through variables, data types, operators, conditionals, loops, functions, arrays, objects, DOM logic, events, async promises, and a capstone app.',
  description:
    'Build real programming fluency in modern ES6+ JavaScript. Every lesson runs inside an isolated opaque-origin sandboxed iframe with automated unit tests covering boundary and edge cases.',
  category: 'Frontend Development',
  difficulty: 'Beginner',
  instructor: { name: 'David Park', role: 'Senior Frontend Engineer' },
  estimatedHours: 10,
  lessonsCount: 15,
  enrollmentCount: 16840,
  popularityScore: 98,
  publishedAt: '2026-08-28',
  coverTheme: 'amber',
  primaryLanguage: 'javascript',
  objectives: [
    'Use const, let, primitive types, operators, and strict equality (===) reliably.',
    'Control flow with if/else statements, loops, functions, and arrow functions.',
    'Transform arrays and objects cleanly with filter, map, reduce, and destructuring.',
    'Model DOM updates, event dispatchers, async/await promises, and ship a task manager capstone.',
  ],
  prerequisites: ['Basic HTML & CSS familiarity is helpful.'],
  skillsGained: ['ES6+ JavaScript', 'Functions & Arrays', 'Objects & Events', 'Async / Await'],
  relatedCourseIds: ['javascript-advanced', 'typescript-fundamentals', 'react-development'],
  projectIds: ['todo-list-app', 'calculator-app'],
  chapters: [
    {
      id: 'jsf-ch-1',
      moduleTitle: 'Module 1: Core Language Syntax',
      title: 'Chapter 1: Intro, Variables, Types & Operators',
      description: 'Write clean, predictable JavaScript expressions with modern ES6 bindings.',
      lessons: [
        createStructuredLesson({
          id: 'jsf-1-0',
          courseId: 'javascript-fundamentals',
          chapterId: 'jsf-ch-1',
          title: 'Introduction to JavaScript',
          kind: 'lesson',
          durationMinutes: 12,
          objectives: [
            'Print structured output using console.log().',
            'Understand statements, comments, and top-to-bottom script execution.',
          ],
          summary:
            'JavaScript brings logic and interactivity to web browsers and server runtimes using clear statements and console output.',
          keyTakeaways: [
            'Use // for single-line comments to document intent.',
            'console.log() outputs one or more values during execution.',
          ],
          commonMistakes: [
            'Using Python print() instead of console.log() in JavaScript.',
            'Leaving strings unclosed without matching quotes.',
          ],
          sections: [
            {
              heading: 'Running Your First Script',
              body: 'JavaScript executes statements sequentially. Inside CodeLab, console.log() prints directly to the sandboxed output terminal.',
              codeExample: {
                language: 'javascript',
                filename: 'intro.js',
                code: '// Print a greeting and numeric expression\nconsole.log("JavaScript Ready");\nconsole.log(7 * 6);',
              },
            },
          ],
          question: 'Which built-in method writes messages to the JavaScript console?',
          options: ['console.log()', 'print()', 'System.out.println()', 'echo()'],
          correctIndex: 0,
          explanation: 'console.log() prints values to standard output in browsers and Node.',
          exerciseTitle: 'Log Startup Status',
          instructions:
            'Use console.log() twice to output "JavaScript 101" on the first line and 24 (from 4 * 6) on the second line.',
          language: 'javascript',
          starterCode: '// Print "JavaScript 101" and 4 * 6\nconsole.log("");\n',
          solutionCode: 'console.log("JavaScript 101");\nconsole.log(4 * 6);\n',
          hints: [
            'Pass "JavaScript 101" to the first console.log() call.',
            'Pass 4 * 6 to the second console.log() call.',
            'Exact solution:\nconsole.log("JavaScript 101");\nconsole.log(4 * 6);',
          ],
          simulatedOutput: 'JavaScript 101\n24',
          testCases: [
            { id: 'jsf-1-0-t1', label: 'Outputs "JavaScript 101"', inputDescription: 'stdout', expectedOutput: 'JavaScript 101', validationType: 'stdout_includes', expectedValue: 'JavaScript 101' },
            { id: 'jsf-1-0-t2', label: 'Outputs 24', inputDescription: 'stdout', expectedOutput: '24', validationType: 'stdout_includes', expectedValue: '24' },
            { id: 'jsf-1-0-t3', label: 'Matches full two-line stdout', inputDescription: 'stdout exact', expectedOutput: 'JavaScript 101\\n24', validationType: 'stdout_exact', expectedValue: 'JavaScript 101\n24' },
          ],
        }),
        createStructuredLesson({
          id: 'jsf-1-1',
          courseId: 'javascript-fundamentals',
          chapterId: 'jsf-ch-1',
          title: 'Variables & Constants (const, let)',
          kind: 'lesson',
          durationMinutes: 15,
          objectives: [
            'Choose const by default and let when reassignment is required.',
            'Interpolate values cleanly with backtick template literals `${...}`.',
          ],
          summary:
            'Prefer const by default to prevent accidental reassignment, and use template literals for clear string formatting.',
          keyTakeaways: [
            'const bindings cannot be reassigned; let allows controlled updates.',
            'Template literals use backticks `...` rather than single or double quotes.',
          ],
          commonMistakes: [
            'Using single quotes around `${course}` instead of backticks `...`.',
            'Reassigning a const variable, triggering a TypeError.',
          ],
          sections: [
            {
              heading: 'Modern Variable Declarations',
              body: 'Modern JavaScript avoids var because of function-scoping quirks. Use const for fixed bindings and let for mutable counters.',
              codeExample: {
                language: 'javascript',
                filename: 'bindings.js',
                code: 'const platform = "CodeLab";\nlet completed = 4;\nconsole.log(`${platform}: ${completed} lessons`);',
              },
            },
          ],
          question: 'Which declaration prevents variable reassignment?',
          options: ['const', 'let', 'var', 'mut'],
          correctIndex: 0,
          explanation: 'const creates a read-only binding that cannot be reassigned.',
          exerciseTitle: 'Format Course Welcome',
          instructions: 'Implement welcome(course) returning "Welcome to <course>!". Handle empty strings by returning "Welcome!".',
          language: 'javascript',
          starterCode: 'function welcome(course) {\n  return course;\n}\n\nconsole.log(welcome("JavaScript"));\n',
          solutionCode: 'function welcome(course) {\n  if (!course || !course.trim()) return "Welcome!";\n  return `Welcome to ${course.trim()}!`;\n}\n\nconsole.log(welcome("JavaScript"));\n',
          hints: [
            'Use template literal syntax `Welcome to ${course}!`.',
            'Handle empty or whitespace strings cleanly by returning "Welcome!".',
            'Check both welcome("JavaScript") and welcome("").',
          ],
          simulatedOutput: 'Welcome to JavaScript!',
          testCases: [
            { id: 'jsf-1-1-t1', label: 'welcome("JavaScript") -> "Welcome to JavaScript!"', inputDescription: '"JavaScript"', expectedOutput: 'Welcome to JavaScript!', validationType: 'function_call', functionName: 'welcome', args: ['JavaScript'], expectedValue: 'Welcome to JavaScript!' },
            { id: 'jsf-1-1-t2', label: 'welcome("TypeScript") -> "Welcome to TypeScript!"', inputDescription: '"TypeScript"', expectedOutput: 'Welcome to TypeScript!', validationType: 'function_call', functionName: 'welcome', args: ['TypeScript'], expectedValue: 'Welcome to TypeScript!' },
            { id: 'jsf-1-1-t3', label: 'Handles empty string edge case', inputDescription: '""', expectedOutput: 'Welcome!', validationType: 'function_call', functionName: 'welcome', args: [''], expectedValue: 'Welcome!' },
          ],
        }),
        createStructuredLesson({
          id: 'jsf-1-1b',
          courseId: 'javascript-fundamentals',
          chapterId: 'jsf-ch-1',
          title: 'JavaScript Data Types',
          kind: 'exercise',
          durationMinutes: 15,
          objectives: [
            'Inspect values using typeof and Array.isArray().',
            'Handle JavaScript’s null vs object typeof quirk cleanly.',
          ],
          summary:
            'JavaScript distinguishes primitives (string, number, boolean, undefined, null) from reference types (arrays, objects, functions).',
          keyTakeaways: [
            'typeof null returns "object" historically, so always check val === null first.',
            'Use Array.isArray(val) to distinguish arrays from plain objects.',
          ],
          commonMistakes: [
            'Checking typeof arr === "array"—arrays report "object" unless checked with Array.isArray().',
            'Forgetting NaN has typeof "number"; validate with Number.isFinite().',
          ],
          sections: [
            {
              heading: 'Safe Type Detection',
              body: 'Always guard null and Array.isArray() before falling back to typeof when inspecting dynamic values.',
              codeExample: {
                language: 'javascript',
                filename: 'types.js',
                code: 'console.log(typeof "hi");       // "string"\nconsole.log(Array.isArray([1])); // true',
              },
            },
          ],
          question: 'What is the cleanest way to verify whether a value is an array?',
          options: ['Array.isArray(value)', 'typeof value === "array"', 'value.isArray()', 'typeof value === "list"'],
          correctIndex: 0,
          explanation: 'Array.isArray() accurately returns true only for actual arrays.',
          exerciseTitle: 'Build Accurate describeType Helper',
          instructions:
            'Implement describeType(val) returning "null" for null, "array" for arrays, and typeof val otherwise.',
          language: 'javascript',
          starterCode: 'function describeType(val) {\n  return typeof val;\n}\n\nconsole.log(describeType([1, 2]));\n',
          solutionCode: 'function describeType(val) {\n  if (val === null) return "null";\n  if (Array.isArray(val)) return "array";\n  return typeof val;\n}\n\nconsole.log(describeType([1, 2]));\n',
          hints: [
            'Check if (val === null) return "null"; first.',
            'Next check if (Array.isArray(val)) return "array";.',
            'Otherwise return typeof val.',
          ],
          simulatedOutput: 'array',
          testCases: [
            { id: 'jsf-1-1b-t1', label: 'Identifies null accurately', inputDescription: 'null', expectedOutput: 'null', validationType: 'function_call', functionName: 'describeType', args: [null], expectedValue: 'null' },
            { id: 'jsf-1-1b-t2', label: 'Identifies arrays accurately', inputDescription: '[1, 2]', expectedOutput: 'array', validationType: 'function_call', functionName: 'describeType', args: [[1, 2]], expectedValue: 'array' },
            { id: 'jsf-1-1b-t3', label: 'Identifies numbers and objects', inputDescription: '42', expectedOutput: 'number', validationType: 'function_call', functionName: 'describeType', args: [42], expectedValue: 'number' },
          ],
        }),
        createStructuredLesson({
          id: 'jsf-1-1c',
          courseId: 'javascript-fundamentals',
          chapterId: 'jsf-ch-1',
          title: 'Operators & Strict Equality',
          kind: 'exercise',
          durationMinutes: 15,
          objectives: [
            'Apply arithmetic, modulo (%), and logical operators (&&, ||, !).',
            'Prefer strict equality === and !== to prevent implicit type coercion bugs.',
          ],
          summary:
            'Operators compute arithmetic, compare values strictly with ===, and combine boolean conditions cleanly.',
          keyTakeaways: [
            '=== checks both value and data type without coercive surprises.',
            'n % 2 === 0 checks whether any integer—even negative—is divisible by 2.',
          ],
          commonMistakes: [
            'Using == which treats "5" == 5 or "" == 0 as true.',
            'Writing n % 2 === 1 to test odd numbers (fails on negative odd numbers like -3 % 2 === -1!).',
          ],
          sections: [
            {
              heading: 'Remainder & Strict Equality',
              body: 'Notice how negative odd integers produce -1 with %. Checking n % 2 !== 0 or Math.abs(n % 2) === 1 avoids subtle sign bugs.',
              codeExample: {
                language: 'javascript',
                filename: 'operators.js',
                code: 'const isEven = (n) => n % 2 === 0;\nconsole.log(isEven(-4)); // true',
              },
            },
          ],
          question: 'Which operator compares both value and type in JavaScript?',
          options: ['===', '==', '=', '!='],
          correctIndex: 0,
          explanation: '=== performs strict equality comparison without implicit conversion.',
          exerciseTitle: 'Compute Discounted Price Safely',
          instructions:
            'Implement finalPrice(price, discountPct) returning price * (1 - discountPct / 100), clamped to at least 0 if discountPct >= 100 or price <= 0.',
          language: 'javascript',
          starterCode: 'function finalPrice(price, discountPct) {\n  return price;\n}\n\nconsole.log(finalPrice(100, 20));\n',
          solutionCode: 'function finalPrice(price, discountPct) {\n  if (price <= 0) return 0;\n  const clamped = Math.min(100, Math.max(0, discountPct));\n  return Math.round(price * (1 - clamped / 100) * 100) / 100;\n}\n\nconsole.log(finalPrice(100, 20));\n',
          hints: [
            'Return 0 immediately if price <= 0.',
            'Clamp discountPct between 0 and 100 using Math.min/Math.max.',
            'Multiply price * (1 - clamped / 100).',
          ],
          simulatedOutput: '80',
          testCases: [
            { id: 'jsf-1-1c-t1', label: 'finalPrice(100, 20) === 80', inputDescription: '100, 20', expectedOutput: '80', validationType: 'function_call', functionName: 'finalPrice', args: [100, 20], expectedValue: '80' },
            { id: 'jsf-1-1c-t2', label: 'Clamps discount over 100% to 0', inputDescription: '50, 120', expectedOutput: '0', validationType: 'function_call', functionName: 'finalPrice', args: [50, 120], expectedValue: '0' },
            { id: 'jsf-1-1c-t3', label: 'Handles negative price safely', inputDescription: '-10, 10', expectedOutput: '0', validationType: 'function_call', functionName: 'finalPrice', args: [-10, 10], expectedValue: '0' },
          ],
        }),
      ],
    },
    {
      id: 'jsf-ch-2',
      moduleTitle: 'Module 2: Control Flow & Functions',
      title: 'Chapter 2: Conditions, Loops & Functions',
      description: 'Guide program flow cleanly and package logic into reusable pure functions.',
      lessons: [
        createStructuredLesson({
          id: 'jsf-1-2',
          courseId: 'javascript-fundamentals',
          chapterId: 'jsf-ch-2',
          title: 'Conditional Branching (if / else)',
          kind: 'exercise',
          durationMinutes: 16,
          objectives: [
            'Write ordered if / else if / else chains and ternary expressions.',
            'Return early from guard clauses to keep functions readable.',
          ],
          summary:
            'Conditionals evaluate boolean expressions from top to bottom and run the first matching branch.',
          keyTakeaways: [
            'Order threshold checks from highest to lowest (e.g., >= 90 before >= 70).',
            'Guard invalid inputs at the top of the function.',
          ],
          commonMistakes: [
            'Writing >= 70 before >= 90, causing scores of 95 to stop at the 70 branch.',
            'Using assignment = instead of >= or === inside if(...).',
          ],
          sections: [
            {
              heading: 'Multi-Branch Grading',
              body: 'Ordered guard clauses cleanly handle boundaries like 0, 70, and 100 without deeply nested braces.',
              codeExample: {
                language: 'javascript',
                filename: 'grade.js',
                code: 'function getStatus(score) {\n  if (score >= 90) return "Distinction";\n  if (score >= 70) return "Passed";\n  return "Review";\n}',
              },
            },
          ],
          question: 'Which condition order prevents 95 from matching >= 70 first?',
          options: ['Check >= 90 before >= 70', 'Check >= 70 before >= 90', 'Use == instead of >=', 'Wrap in a for loop'],
          correctIndex: 0,
          explanation: 'Checking stricter thresholds first ensures high values hit their specific branch.',
          exerciseTitle: 'Check Passing Score',
          instructions:
            'Implement getStatus(score) returning "Passed" when score >= 70, "Review" when 0 <= score < 70, and "Invalid" when score < 0 or score > 100.',
          language: 'javascript',
          starterCode: 'function getStatus(score) {\n  return "";\n}\n\nconsole.log(getStatus(82));\n',
          solutionCode: 'function getStatus(score) {\n  if (score < 0 || score > 100) return "Invalid";\n  return score >= 70 ? "Passed" : "Review";\n}\n\nconsole.log(getStatus(82));\n',
          hints: [
            'Guard out-of-range scores: if (score < 0 || score > 100) return "Invalid";.',
            'Return score >= 70 ? "Passed" : "Review";.',
            'Test boundary score 70 and negative score -5.',
          ],
          simulatedOutput: 'Passed',
          testCases: [
            { id: 'jsf-1-2-t1', label: 'getStatus(82) -> "Passed"', inputDescription: '82', expectedOutput: 'Passed', validationType: 'function_call', functionName: 'getStatus', args: [82], expectedValue: 'Passed' },
            { id: 'jsf-1-2-t2', label: 'Boundary getStatus(70) -> "Passed"', inputDescription: '70', expectedOutput: 'Passed', validationType: 'function_call', functionName: 'getStatus', args: [70], expectedValue: 'Passed' },
            { id: 'jsf-1-2-t3', label: 'getStatus(55) -> "Review"', inputDescription: '55', expectedOutput: 'Review', validationType: 'function_call', functionName: 'getStatus', args: [55], expectedValue: 'Review' },
            { id: 'jsf-1-2-t4', label: 'Out-of-range getStatus(-5) -> "Invalid"', inputDescription: '-5', expectedOutput: 'Invalid', validationType: 'function_call', functionName: 'getStatus', args: [-5], expectedValue: 'Invalid' },
          ],
        }),
        createStructuredLesson({
          id: 'jsf-1-3',
          courseId: 'javascript-fundamentals',
          chapterId: 'jsf-ch-2',
          title: 'Loops (for, while & for...of)',
          kind: 'exercise',
          durationMinutes: 18,
          objectives: [
            'Iterate cleanly over arrays with for...of and counters with for.',
            'Avoid off-by-one errors and empty-input crashes.',
          ],
          summary:
            'Loops repeat logic across ranges or collections, with for...of offering clean index-free iteration over arrays.',
          keyTakeaways: [
            'for...of visits every item in an array or characters in a string directly.',
            'Initialize accumulators (like count = 0) before entering the loop.',
          ],
          commonMistakes: [
            'Confusing for...in (keys/indices as strings) with for...of (values).',
            'Writing <= arr.length in index loops, accessing undefined on the last step.',
          ],
          sections: [
            {
              heading: 'Iterating Collections Cleanly',
              body: 'for...of reads each item directly without manual index bookkeeping, making loops concise and bug-resistant.',
              codeExample: {
                language: 'javascript',
                filename: 'loops.js',
                code: 'const nums = [2, 4, 6];\nlet total = 0;\nfor (const n of nums) total += n;',
              },
            },
          ],
          question: 'Which loop iterates directly over array values?',
          options: ['for...of', 'for...in', 'switch', 'do'],
          correctIndex: 0,
          explanation: 'for...of iterates over iterable values such as arrays and strings.',
          exerciseTitle: 'Count Positive Numbers',
          instructions:
            'Implement countPositives(nums) returning how many numbers in nums are strictly greater than 0 (ignoring 0 and negatives).',
          language: 'javascript',
          starterCode: 'function countPositives(nums) {\n  return 0;\n}\n\nconsole.log(countPositives([-2, 5, 0, 9]));\n',
          solutionCode: 'function countPositives(nums) {\n  let count = 0;\n  for (const n of nums) {\n    if (n > 0) count += 1;\n  }\n  return count;\n}\n\nconsole.log(countPositives([-2, 5, 0, 9]));\n',
          hints: [
            'Initialize let count = 0; before a for (const n of nums) loop.',
            'Increment count only when n > 0.',
            'Handle empty arrays [] by returning 0.',
          ],
          simulatedOutput: '2',
          testCases: [
            { id: 'jsf-1-3-t1', label: 'countPositives([-2, 5, 0, 9]) === 2', inputDescription: '[-2, 5, 0, 9]', expectedOutput: '2', validationType: 'function_call', functionName: 'countPositives', args: [[-2, 5, 0, 9]], expectedValue: '2' },
            { id: 'jsf-1-3-t2', label: 'All negatives & zero return 0', inputDescription: '[-5, -1, 0]', expectedOutput: '0', validationType: 'function_call', functionName: 'countPositives', args: [[-5, -1, 0]], expectedValue: '0' },
            { id: 'jsf-1-3-t3', label: 'Empty array [] returns 0', inputDescription: '[]', expectedOutput: '0', validationType: 'function_call', functionName: 'countPositives', args: [[]], expectedValue: '0' },
          ],
        }),
        createStructuredLesson({
          id: 'jsf-2-1',
          courseId: 'javascript-fundamentals',
          chapterId: 'jsf-ch-2',
          title: 'Functions & Default Parameters',
          kind: 'lesson',
          durationMinutes: 16,
          objectives: [
            'Declare reusable functions with named parameters and default parameter values.',
            'Return computed results cleanly instead of relying on global state.',
          ],
          summary:
            'Functions package reusable calculations and can assign default parameter values when callers omit optional arguments.',
          keyTakeaways: [
            'Default parameters like taxRate = 0.1 apply whenever an argument is undefined.',
            'Pure functions return values based solely on inputs without mutating external variables.',
          ],
          commonMistakes: [
            'Forgetting the return keyword, causing the function to return undefined.',
            'Logging inside a function instead of returning a testable value.',
          ],
          sections: [
            {
              heading: 'Parameters & Return Values',
              body: 'Well-designed functions accept clear inputs, set sensible defaults, and return deterministic outputs.',
              codeExample: {
                language: 'javascript',
                filename: 'functions.js',
                code: 'function calcTotal(subtotal, taxRate = 0.1) {\n  return subtotal + subtotal * taxRate;\n}',
              },
            },
          ],
          question: 'When does a default function parameter value take effect?',
          options: ['When the argument is omitted or undefined', 'Only when passing 0', 'Only in TypeScript', 'Never'],
          correctIndex: 0,
          explanation: 'Default parameters activate when an argument is omitted or explicitly undefined.',
          exerciseTitle: 'Build Format Repeat Utility',
          instructions:
            'Implement repeatWord(word, count = 2) returning word repeated count times separated by a space (return "" if count <= 0 or word is empty).',
          language: 'javascript',
          starterCode: 'function repeatWord(word, count = 2) {\n  return word;\n}\n\nconsole.log(repeatWord("Code", 3));\n',
          solutionCode: 'function repeatWord(word, count = 2) {\n  if (!word || count <= 0) return "";\n  return Array.from({ length: count }, () => word).join(" ");\n}\n\nconsole.log(repeatWord("Code", 3));\n',
          hints: [
            'Handle !word or count <= 0 by returning "".',
            'Use a loop or Array.from({ length: count }, () => word).join(" ").',
            'Ensure repeatWord("Hi") uses the default count of 2 -> "Hi Hi".',
          ],
          simulatedOutput: 'Code Code Code',
          testCases: [
            { id: 'jsf-2-1-t1', label: 'repeatWord("Code", 3) -> "Code Code Code"', inputDescription: '"Code", 3', expectedOutput: 'Code Code Code', validationType: 'function_call', functionName: 'repeatWord', args: ['Code', 3], expectedValue: 'Code Code Code' },
            { id: 'jsf-2-1-t2', label: 'Uses default count = 2', inputDescription: '"Hi"', expectedOutput: 'Hi Hi', validationType: 'function_call', functionName: 'repeatWord', args: ['Hi'], expectedValue: 'Hi Hi' },
            { id: 'jsf-2-1-t3', label: 'Handles zero/negative count', inputDescription: '"Hi", 0', expectedOutput: '', validationType: 'function_call', functionName: 'repeatWord', args: ['Hi', 0], expectedValue: '' },
          ],
        }),
        createStructuredLesson({
          id: 'jsf-2-2',
          courseId: 'javascript-fundamentals',
          chapterId: 'jsf-ch-2',
          title: 'Arrow Functions & Concise Callbacks',
          kind: 'exercise',
          durationMinutes: 15,
          objectives: [
            'Write arrow functions with explicit and implicit return syntax.',
            'Understand wrapping object literal returns in parentheses ({ ... }).',
          ],
          summary:
            'Arrow functions provide concise syntax ideal for callbacks and compact helper utilities.',
          keyTakeaways: [
            'Single-expression arrows like (x) => x * x return automatically.',
            'Returning an object literal concisely requires parentheses: () => ({ ok: true }).',
          ],
          commonMistakes: [
            'Writing x => { a: x } thinking it returns an object—braces denote a function body returning undefined.',
            'Forgetting parentheses with multiple parameters: a, b => a + b is a SyntaxError.',
          ],
          sections: [
            {
              heading: 'Arrow Syntax',
              body: 'Arrow expressions keep callbacks short and expressive while preserving lexical this.',
              codeExample: {
                language: 'javascript',
                filename: 'arrows.js',
                code: 'const square = (n) => n * n;\nconst makePoint = (x, y) => ({ x, y });',
              },
            },
          ],
          question: 'How do you return an object literal directly from a concise single-expression arrow function?',
          options: ['Wrap the object in parentheses: () => ({ ok: true })', 'Use brackets: () => [ok: true]', 'Omit curly braces', 'Prefix with object'],
          correctIndex: 0,
          explanation: 'Parentheses tell the JS parser the braces represent an object literal rather than a function block.',
          exerciseTitle: 'Write Arrow Conversion Helpers',
          instructions:
            'Define an arrow function toCelsius = (fahrenheit) => ... that converts Fahrenheit to Celsius using Math.round(((f - 32) * 5) / 9).',
          language: 'javascript',
          starterCode: 'const toCelsius = (fahrenheit) => fahrenheit;\n\nconsole.log(toCelsius(68));\n',
          solutionCode: 'const toCelsius = (fahrenheit) => Math.round(((fahrenheit - 32) * 5) / 9);\n\nconsole.log(toCelsius(68));\n',
          hints: [
            'Subtract 32, multiply by 5, and divide by 9.',
            'Wrap the formula in Math.round(...) to return whole degrees.',
            'Test freezing (32F -> 0C) and sub-zero (-40F -> -40C).',
          ],
          simulatedOutput: '20',
          testCases: [
            { id: 'jsf-2-2-t1', label: 'toCelsius(68) === 20', inputDescription: '68', expectedOutput: '20', validationType: 'function_call', functionName: 'toCelsius', args: [68], expectedValue: '20' },
            { id: 'jsf-2-2-t2', label: 'Freezing point toCelsius(32) === 0', inputDescription: '32', expectedOutput: '0', validationType: 'function_call', functionName: 'toCelsius', args: [32], expectedValue: '0' },
            { id: 'jsf-2-2-t3', label: 'Negative parity toCelsius(-40) === -40', inputDescription: '-40', expectedOutput: '-40', validationType: 'function_call', functionName: 'toCelsius', args: [-40], expectedValue: '-40' },
          ],
        }),
      ],
    },
    {
      id: 'jsf-ch-3',
      moduleTitle: 'Module 3: Data Structures & Async UI',
      title: 'Chapter 3: Arrays, Objects, DOM, Events & Async JS',
      description: 'Work fluently with collections, UI state renderers, event handlers, and async promises.',
      lessons: [
        createStructuredLesson({
          id: 'jsf-2-3',
          courseId: 'javascript-fundamentals',
          chapterId: 'jsf-ch-3',
          title: 'Arrays & Indexing',
          kind: 'lesson',
          durationMinutes: 15,
          objectives: [
            'Access first and last elements safely and add/remove items without mutating caller inputs.',
            'Handle empty arrays cleanly without undefined surprises.',
          ],
          summary:
            'Arrays store ordered lists indexed from 0, supporting length checks, slicing, and non-mutating copies via spread [...arr].',
          keyTakeaways: [
            'Always check arr.length === 0 before indexing arr[0] or arr[arr.length - 1].',
            'Use [...arr, newItem] instead of push() when avoiding side effects.',
          ],
          commonMistakes: [
            'Indexing arr[arr.length] instead of arr[arr.length - 1].',
            'Mutating a shared array parameter unexpectedly.',
          ],
          sections: [
            {
              heading: 'Safe Array Slicing',
              body: 'Returning a new array with spread or slice() preserves original data while guarding empty cases.',
              codeExample: {
                language: 'javascript',
                filename: 'arrays.js',
                code: 'function firstAndLast(items) {\n  if (items.length === 0) return [];\n  return [items[0], items[items.length - 1]];\n}',
              },
            },
          ],
          question: 'Which expression safely reads the last element of a non-empty array arr?',
          options: ['arr[arr.length - 1]', 'arr[arr.length]', 'arr[-1]', 'arr.last()'],
          correctIndex: 0,
          explanation: 'Zero-based indexing means the final element sits at length - 1.',
          exerciseTitle: 'Rotate First Item to End',
          instructions:
            'Implement rotateLeft(items) returning a new array with the first item moved to the end (return [] for empty arrays).',
          language: 'javascript',
          starterCode: 'function rotateLeft(items) {\n  return items;\n}\n\nconsole.log(rotateLeft([1, 2, 3]));\n',
          solutionCode: 'function rotateLeft(items) {\n  if (items.length === 0) return [];\n  return [...items.slice(1), items[0]];\n}\n\nconsole.log(rotateLeft([1, 2, 3]));\n',
          hints: [
            'Guard items.length === 0 by returning [].',
            'Use items.slice(1) for everything after index 0, followed by items[0].',
            'Wrap inside [...items.slice(1), items[0]].',
          ],
          simulatedOutput: '[2,3,1]',
          testCases: [
            { id: 'jsf-2-3-t1', label: 'Rotates [1, 2, 3] -> [2, 3, 1]', inputDescription: '[1,2,3]', expectedOutput: '[2,3,1]', validationType: 'function_call', functionName: 'rotateLeft', args: [[1, 2, 3]], expectedValue: '[2,3,1]' },
            { id: 'jsf-2-3-t2', label: 'Handles single-element array', inputDescription: '["a"]', expectedOutput: '["a"]', validationType: 'function_call', functionName: 'rotateLeft', args: [['a']], expectedValue: '["a"]' },
            { id: 'jsf-2-3-t3', label: 'Handles empty array []', inputDescription: '[]', expectedOutput: '[]', validationType: 'function_call', functionName: 'rotateLeft', args: [[]], expectedValue: '[]' },
          ],
        }),
        createStructuredLesson({
          id: 'jsf-2-4',
          courseId: 'javascript-fundamentals',
          chapterId: 'jsf-ch-3',
          title: 'Array Methods (map, filter, reduce)',
          kind: 'exercise',
          durationMinutes: 18,
          objectives: [
            'Filter elements with .filter(), transform values with .map(), and sum totals with .reduce().',
            'Chain array pipelines clearly without temporary loop variables.',
          ],
          summary:
            'Higher-order array methods filter(), map(), and reduce() express data pipelines declaratively without manual loops.',
          keyTakeaways: [
            'filter() keeps items where the callback returns true.',
            'reduce((acc, x) => ..., initial) always works safely on empty arrays when initial is provided.',
          ],
          commonMistakes: [
            'Omitting the initial value (0) in reduce(), causing TypeError on empty arrays.',
            'Using map() when you meant filter() (resulting in arrays of booleans).',
          ],
          sections: [
            {
              heading: 'Declarative Data Pipelines',
              body: 'Chaining filter -> map -> reduce transforms raw numbers or records cleanly.',
              codeExample: {
                language: 'javascript',
                filename: 'methods.js',
                code: 'const sumSquares = (nums) =>\n  nums.filter((n) => n > 0).map((n) => n * n).reduce((a, b) => a + b, 0);',
              },
            },
          ],
          question: 'Which array method selects a subset of elements without changing their values?',
          options: ['filter()', 'map()', 'forEach()', 'sort()'],
          correctIndex: 0,
          explanation: 'filter() returns a new array containing only items passing the predicate.',
          exerciseTitle: 'Sum Positive Even Numbers',
          instructions:
            'Implement sumPositiveEvens(nums) using filter() and reduce() to sum only numbers that are > 0 and divisible by 2.',
          language: 'javascript',
          starterCode: 'function sumPositiveEvens(nums) {\n  return 0;\n}\n\nconsole.log(sumPositiveEvens([-4, 1, 2, 3, 6]));\n',
          solutionCode: 'function sumPositiveEvens(nums) {\n  return nums\n    .filter((n) => n > 0 && n % 2 === 0)\n    .reduce((sum, n) => sum + n, 0);\n}\n\nconsole.log(sumPositiveEvens([-4, 1, 2, 3, 6]));\n',
          hints: [
            'Filter numbers matching n > 0 && n % 2 === 0.',
            'Chain .reduce((sum, n) => sum + n, 0).',
            'Check negative evens (-4) and empty arrays [] both yield correct totals.',
          ],
          simulatedOutput: '8',
          testCases: [
            { id: 'jsf-2-4-t1', label: 'Ignores -4 and odd numbers -> 8', inputDescription: '[-4,1,2,3,6]', expectedOutput: '8', validationType: 'function_call', functionName: 'sumPositiveEvens', args: [[-4, 1, 2, 3, 6]], expectedValue: '8' },
            { id: 'jsf-2-4-t2', label: 'Handles empty array -> 0', inputDescription: '[]', expectedOutput: '0', validationType: 'function_call', functionName: 'sumPositiveEvens', args: [[]], expectedValue: '0' },
            { id: 'jsf-2-4-t3', label: 'Handles all negatives -> 0', inputDescription: '[-2, -8]', expectedOutput: '0', validationType: 'function_call', functionName: 'sumPositiveEvens', args: [[-2, -8]], expectedValue: '0' },
          ],
        }),
        createStructuredLesson({
          id: 'jsf-2-5',
          courseId: 'javascript-fundamentals',
          chapterId: 'jsf-ch-3',
          title: 'Objects & Destructuring',
          kind: 'exercise',
          durationMinutes: 16,
          objectives: [
            'Group related properties inside objects and read nested keys safely.',
            'Use object destructuring with default values for missing optional fields.',
          ],
          summary:
            'Objects map named string keys to values, and destructuring extracts fields cleanly with optional defaults.',
          keyTakeaways: [
            'const { name, role = "Learner" } = user extracts fields with safe defaults.',
            'Use spread { ...user, role: "Mentor" } to produce updated copies immutably.',
          ],
          commonMistakes: [
            'Mutating a nested object directly when an immutable copy was expected.',
            'Accessing user.profile.city without optional chaining user.profile?.city.',
          ],
          sections: [
            {
              heading: 'Destructuring & Immutable Updates',
              body: 'Destructuring simplifies function signatures while spread preserves existing object properties.',
              codeExample: {
                language: 'javascript',
                filename: 'objects.js',
                code: 'function formatProfile({ name, lessons = 0 }) {\n  return `${name} (${lessons})`;\n}',
              },
            },
          ],
          question: 'Which syntax extracts title from course with a fallback default "Untitled"?',
          options: ['const { title = "Untitled" } = course;', 'const [title = "Untitled"] = course;', 'const title = course["Untitled"];', 'destructure(course.title)'],
          correctIndex: 0,
          explanation: 'Object destructuring uses curly braces and = for default values.',
          exerciseTitle: 'Summarize Learner Record',
          instructions:
            'Implement formatLearner(learner) taking { name, track = "General", completed = 0 } and returning "<name> - <track>: <completed> done".',
          language: 'javascript',
          starterCode: 'function formatLearner(learner) {\n  return "";\n}\n\nconsole.log(formatLearner({ name: "Alex", track: "Python", completed: 5 }));\n',
          solutionCode: 'function formatLearner({ name, track = "General", completed = 0 }) {\n  return `${name} - ${track}: ${completed} done`;\n}\n\nconsole.log(formatLearner({ name: "Alex", track: "Python", completed: 5 }));\n',
          hints: [
            'Destructure { name, track = "General", completed = 0 } in the parameter list.',
            'Return `${name} - ${track}: ${completed} done`.',
            'Defaults ensure omitted track or completed still format cleanly.',
          ],
          simulatedOutput: 'Alex - Python: 5 done',
          testCases: [
            { id: 'jsf-2-5-t1', label: 'Formats complete learner object', inputDescription: '{name:"Alex",track:"Python",completed:5}', expectedOutput: 'Alex - Python: 5 done', validationType: 'function_call', functionName: 'formatLearner', args: [{ name: 'Alex', track: 'Python', completed: 5 }], expectedValue: 'Alex - Python: 5 done' },
            { id: 'jsf-2-5-t2', label: 'Applies defaults when fields omitted', inputDescription: '{name:"Linh"}', expectedOutput: 'Linh - General: 0 done', validationType: 'function_call', functionName: 'formatLearner', args: [{ name: 'Linh' }], expectedValue: 'Linh - General: 0 done' },
            { id: 'jsf-2-5-t3', label: 'Preserves explicit zero count', inputDescription: '{name:"Maya",track:"SQL",completed:0}', expectedOutput: 'Maya - SQL: 0 done', validationType: 'function_call', functionName: 'formatLearner', args: [{ name: 'Maya', track: 'SQL', completed: 0 }], expectedValue: 'Maya - SQL: 0 done' },
          ],
        }),
        createStructuredLesson({
          id: 'jsf-3-1',
          courseId: 'javascript-fundamentals',
          chapterId: 'jsf-ch-3',
          title: 'DOM Manipulation & Safe Rendering',
          kind: 'lesson',
          durationMinutes: 17,
          objectives: [
            'Understand how JavaScript selects and updates DOM nodes safely with textContent.',
            'Prevent XSS vulnerabilities by escaping user-provided strings instead of injecting raw HTML.',
          ],
          summary:
            'DOM APIs like querySelector and textContent update rendered pages safely, avoiding raw innerHTML injection.',
          keyTakeaways: [
            'Always prefer element.textContent over innerHTML for user-supplied strings.',
            'Escape &, <, >, ", and \' before interpolating untrusted text into HTML templates.',
          ],
          commonMistakes: [
            'Passing untrusted input directly into element.innerHTML, creating XSS bugs.',
            'Forgetting null checks when querySelector finds no matching element.',
          ],
          sections: [
            {
              heading: 'Safe DOM Text & HTML Escaping',
              body: 'In browsers, textContent treats text literally. When rendering HTML snippets programmatically, escape special characters first.',
              codeExample: {
                language: 'javascript',
                filename: 'domSafe.js',
                code: 'function escapeHtml(raw) {\n  return raw.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");\n}',
              },
            },
          ],
          question: 'Which DOM property inserts plain text safely without parsing HTML tags?',
          options: ['element.textContent', 'element.innerHTML', 'element.outerHTML', 'document.write'],
          correctIndex: 0,
          explanation: 'textContent escapes text automatically and never parses HTML or executes tags.',
          exerciseTitle: 'Build a Safe Badge Renderer',
          instructions:
            'Implement renderSafeBadge(label) escaping &, <, and > in label and returning `<span class="badge">${escaped}</span>`.',
          language: 'javascript',
          starterCode: 'function renderSafeBadge(label) {\n  return `<span class="badge">${label}</span>`;\n}\n\nconsole.log(renderSafeBadge("JS <ES6>"));\n',
          solutionCode: 'function renderSafeBadge(label) {\n  const escaped = String(label)\n    .replace(/&/g, "&amp;")\n    .replace(/</g, "&lt;")\n    .replace(/>/g, "&gt;");\n  return `<span class="badge">${escaped}</span>`;\n}\n\nconsole.log(renderSafeBadge("JS <ES6>"));\n',
          hints: [
            'Replace & with &amp; first before escaping < and >.',
            'Replace < with &lt; and > with &gt;.',
            'Wrap the escaped string inside `<span class="badge">...</span>`.',
          ],
          simulatedOutput: '<span class="badge">JS &lt;ES6&gt;</span>',
          testCases: [
            { id: 'jsf-3-1-t1', label: 'Escapes <script> tag injection', inputDescription: '"<script>x</script>"', expectedOutput: '<span class="badge">&lt;script&gt;x&lt;/script&gt;</span>', validationType: 'function_call', functionName: 'renderSafeBadge', args: ['<script>x</script>'], expectedValue: '<span class="badge">&lt;script&gt;x&lt;/script&gt;</span>' },
            { id: 'jsf-3-1-t2', label: 'Escapes ampersands cleanly', inputDescription: '"HTML & CSS"', expectedOutput: '<span class="badge">HTML &amp; CSS</span>', validationType: 'function_call', functionName: 'renderSafeBadge', args: ['HTML & CSS'], expectedValue: '<span class="badge">HTML &amp; CSS</span>' },
            { id: 'jsf-3-1-t3', label: 'Handles empty string safely', inputDescription: '""', expectedOutput: '<span class="badge"></span>', validationType: 'function_call', functionName: 'renderSafeBadge', args: [''], expectedValue: '<span class="badge"></span>' },
          ],
        }),
        createStructuredLesson({
          id: 'jsf-3-2',
          courseId: 'javascript-fundamentals',
          chapterId: 'jsf-ch-3',
          title: 'Events & State Reducers',
          kind: 'exercise',
          durationMinutes: 17,
          objectives: [
            'Handle UI events cleanly using addEventListener callbacks and state transitions.',
            'Prevent invalid negative or overflow states during click/input events.',
          ],
          summary:
            'Event-driven interfaces translate user clicks and form inputs into predictable state transitions.',
          keyTakeaways: [
            'Attach handlers with element.addEventListener("click", handler) instead of inline onclick strings.',
            'Model UI event transitions as pure functions so state updates stay easy to test.',
          ],
          commonMistakes: [
            'Calling handler() immediately inside addEventListener("click", handler()) instead of passing the function reference.',
            'Allowing counters or quantities to drop below zero on decrement clicks.',
          ],
          sections: [
            {
              heading: 'Event Handler State Transitions',
              body: 'Separating pure state transition logic from DOM listeners makes interactive widgets straightforward to unit test.',
              codeExample: {
                language: 'javascript',
                filename: 'events.js',
                code: 'function applyCounterEvent(count, eventType) {\n  if (eventType === "increment") return count + 1;\n  if (eventType === "decrement") return Math.max(0, count - 1);\n  return count;\n}',
              },
            },
          ],
          question: 'What happens if you pass handleClick() with parentheses to addEventListener("click", handleClick())?',
          options: [
            'It runs immediately during setup instead of waiting for a click',
            'It waits for two clicks',
            'It prevents page reload automatically',
            'It attaches twice',
          ],
          correctIndex: 0,
          explanation: 'Adding () invokes the function immediately and passes its return value rather than the function itself.',
          exerciseTitle: 'Handle Counter UI Events',
          instructions:
            'Implement handleCounterEvent(state, action) where action is "increment" (+1), "decrement" (-1, min 0), or "reset" (0). Return the updated integer.',
          language: 'javascript',
          starterCode: 'function handleCounterEvent(count, action) {\n  return count;\n}\n\nconsole.log(handleCounterEvent(2, "increment"));\n',
          solutionCode: 'function handleCounterEvent(count, action) {\n  if (action === "increment") return count + 1;\n  if (action === "decrement") return Math.max(0, count - 1);\n  if (action === "reset") return 0;\n  return count;\n}\n\nconsole.log(handleCounterEvent(2, "increment"));\n',
          hints: [
            'Handle "increment", "decrement", and "reset" with === checks.',
            'Use Math.max(0, count - 1) so decrement never goes below 0.',
            'Return count unchanged for unknown action names.',
          ],
          simulatedOutput: '3',
          testCases: [
            { id: 'jsf-3-2-t1', label: 'Increments count on "increment"', inputDescription: '2, "increment"', expectedOutput: '3', validationType: 'function_call', functionName: 'handleCounterEvent', args: [2, 'increment'], expectedValue: '3' },
            { id: 'jsf-3-2-t2', label: 'Clamps "decrement" at 0 minimum', inputDescription: '0, "decrement"', expectedOutput: '0', validationType: 'function_call', functionName: 'handleCounterEvent', args: [0, 'decrement'], expectedValue: '0' },
            { id: 'jsf-3-2-t3', label: 'Resets to 0 on "reset"', inputDescription: '9, "reset"', expectedOutput: '0', validationType: 'function_call', functionName: 'handleCounterEvent', args: [9, 'reset'], expectedValue: '0' },
          ],
        }),
        createStructuredLesson({
          id: 'jsf-3-3',
          courseId: 'javascript-fundamentals',
          chapterId: 'jsf-ch-3',
          title: 'Asynchronous JavaScript (Promises & async/await)',
          kind: 'exercise',
          durationMinutes: 20,
          objectives: [
            'Consume Promises cleanly using async and await.',
            'Handle rejected Promises gracefully inside try / catch blocks.',
          ],
          summary:
            'Async/await syntax makes asynchronous Promise workflows read like sequential code while handling errors safely via try/catch.',
          keyTakeaways: [
            'An async function always returns a Promise.',
            'Wrap await calls in try / catch to recover cleanly from network or validation failures.',
          ],
          commonMistakes: [
            'Forgetting await before a Promise, receiving [object Promise] instead of its resolved value.',
            'Leaving rejected Promises uncaught without try/catch.',
          ],
          diagramType: 'event-loop',
          sections: [
            {
              heading: 'Resilient Async Functions',
              body: 'Using async/await inside try/catch guarantees callers receive a predictable fallback value even when an async step rejects.',
              codeExample: {
                language: 'javascript',
                filename: 'async.js',
                code: 'async function safeLoad(promise) {\n  try {\n    return await promise;\n  } catch {\n    return null;\n  }\n}',
              },
            },
          ],
          question: 'What does an async function always return?',
          options: ['A Promise', 'Undefined', 'A synchronous callback', 'A JSON string'],
          correctIndex: 0,
          explanation: 'Every async function wraps its return value (or thrown error) in a Promise.',
          exerciseTitle: 'Build Async Safe Fetch Wrapper',
          instructions:
            'Implement async function resolveOrFallback(shouldFail, value) that awaits Promise.resolve(value) when shouldFail is false, or catches Promise.reject("error") and returns "fallback".',
          language: 'javascript',
          starterCode: 'async function resolveOrFallback(shouldFail, value) {\n  return value;\n}\n\nresolveOrFallback(false, "Loaded").then(console.log);\n',
          solutionCode: 'async function resolveOrFallback(shouldFail, value) {\n  try {\n    if (shouldFail) {\n      await Promise.reject(new Error("Request failed"));\n    }\n    return await Promise.resolve(value);\n  } catch {\n    return "fallback";\n  }\n}\n\nresolveOrFallback(false, "Loaded").then(console.log);\n',
          hints: [
            'Wrap the body in try { ... } catch { return "fallback"; }.',
            'Inside try, await Promise.reject(...) when shouldFail is true.',
            'Otherwise return await Promise.resolve(value).',
          ],
          simulatedOutput: 'Loaded',
          testCases: [
            { id: 'jsf-3-3-t1', label: 'Resolves value when shouldFail is false', inputDescription: 'false, "Loaded"', expectedOutput: 'Loaded', validationType: 'function_call', functionName: 'resolveOrFallback', args: [false, 'Loaded'], expectedValue: 'Loaded' },
            { id: 'jsf-3-3-t2', label: 'Returns "fallback" when rejected', inputDescription: 'true, "Loaded"', expectedOutput: 'fallback', validationType: 'function_call', functionName: 'resolveOrFallback', args: [true, 'Loaded'], expectedValue: 'fallback' },
            { id: 'jsf-3-3-t3', label: 'Preserves numeric resolved values', inputDescription: 'false, 200', expectedOutput: '200', validationType: 'function_call', functionName: 'resolveOrFallback', args: [false, 200], expectedValue: '200' },
          ],
        }),
        createStructuredLesson({
          id: 'jsf-3-4',
          courseId: 'javascript-fundamentals',
          chapterId: 'jsf-ch-3',
          title: 'Final Project: Interactive Task Engine',
          kind: 'challenge',
          durationMinutes: 25,
          objectives: [
            'Combine objects, array transformations, immutability, and summary stats into one capstone module.',
            'Handle empty inputs and malformed tasks cleanly.',
          ],
          summary:
            'Bring together bindings, conditionals, arrays, objects, and arrow helpers to build the core state engine for an interactive Task Manager.',
          keyTakeaways: [
            'Pure state helpers keep interactive frontend apps predictable and simple to test.',
            'Always compute summary statistics safely when lists are empty.',
          ],
          commonMistakes: [
            'Dividing by tasks.length without checking tasks.length === 0 (producing NaN!).',
            'Mutating the input tasks array in place instead of returning a new summary.',
          ],
          sections: [
            {
              heading: 'Capstone Task Summary Engine',
              body: 'Write summarizeTasks(tasks) taking an array of { title, completed } objects and returning { total, done, pending, percent }.',
              codeExample: {
                language: 'javascript',
                filename: 'tasksProject.js',
                code: 'const sample = [{ title: "Learn JS", completed: true }, { title: "Ship App", completed: false }];',
              },
            },
          ],
          question: 'What happens if you compute Math.round((done / total) * 100) when total === 0 without a guard?',
          options: ['Result becomes NaN (0 / 0)', 'Result becomes 0 automatically', 'Result becomes 100', 'JavaScript throws SyntaxError'],
          correctIndex: 0,
          explanation: '0 / 0 evaluates to NaN in JavaScript; always guard total === 0.',
          exerciseTitle: 'Build summarizeTasks Capstone Function',
          instructions:
            'Implement summarizeTasks(tasks) returning { total, done, pending, percent } where percent is rounded to the nearest integer (0 if tasks is empty).',
          language: 'javascript',
          starterCode: 'function summarizeTasks(tasks) {\n  return { total: 0, done: 0, pending: 0, percent: 0 };\n}\n\nconsole.log(summarizeTasks([{ title: "JS", completed: true }, { title: "CSS", completed: false }]));\n',
          solutionCode: 'function summarizeTasks(tasks) {\n  const total = tasks.length;\n  if (total === 0) return { total: 0, done: 0, pending: 0, percent: 0 };\n  const done = tasks.filter((t) => Boolean(t.completed)).length;\n  const pending = total - done;\n  const percent = Math.round((done / total) * 100);\n  return { total, done, pending, percent };\n}\n\nconsole.log(summarizeTasks([{ title: "JS", completed: true }, { title: "CSS", completed: false }]));\n',
          hints: [
            'Guard tasks.length === 0 by returning { total: 0, done: 0, pending: 0, percent: 0 }.',
            'Count done via tasks.filter((t) => Boolean(t.completed)).length.',
            'Compute pending = total - done and percent = Math.round((done / total) * 100).',
          ],
          simulatedOutput: '{"total":2,"done":1,"pending":1,"percent":50}',
          testCases: [
            { id: 'jsf-3-4-t1', label: 'Summarizes mixed tasks accurately', inputDescription: '2 tasks, 1 done', expectedOutput: '{"total":2,"done":1,"pending":1,"percent":50}', validationType: 'function_call', functionName: 'summarizeTasks', args: [[{ title: 'JS', completed: true }, { title: 'CSS', completed: false }]], expectedValue: '{"total":2,"done":1,"pending":1,"percent":50}', expectedJson: { total: 2, done: 1, pending: 1, percent: 50 } },
            { id: 'jsf-3-4-t2', label: 'Handles empty task list without NaN', inputDescription: '[]', expectedOutput: '{"total":0,"done":0,"pending":0,"percent":0}', validationType: 'function_call', functionName: 'summarizeTasks', args: [[]], expectedValue: '{"total":0,"done":0,"pending":0,"percent":0}', expectedJson: { total: 0, done: 0, pending: 0, percent: 0 } },
            { id: 'jsf-3-4-t3', label: 'Handles 100% completed list', inputDescription: '2/2 completed', expectedOutput: '{"total":2,"done":2,"pending":0,"percent":100}', validationType: 'function_call', functionName: 'summarizeTasks', args: [[{ title: 'A', completed: true }, { title: 'B', completed: true }]], expectedValue: '{"total":2,"done":2,"pending":0,"percent":100}', expectedJson: { total: 2, done: 2, pending: 0, percent: 100 } },
          ],
        }),
      ],
    },
  ],
};
