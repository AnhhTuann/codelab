import type { Course } from '../../types/codelab';
import { createStructuredLesson } from './lessonBuilder';

export const PYTHON_FUNDAMENTALS_COURSE: Course = {
  id: 'python-fundamentals',
  title: 'Python Fundamentals',
  shortDescription:
    'Build a complete foundation in Python 3: syntax, variables, operators, strings, control flow, loops, functions, collections, error handling, and a capstone gradebook project.',
  description:
    'Master Python 3 from your first program through modular functions, lists, dictionaries, sets, exception handling, and a practical gradebook analyzer—executed directly inside a real Pyodide WebAssembly Python 3 runtime.',
  category: 'Programming Fundamentals',
  difficulty: 'Beginner',
  instructor: {
    name: 'Maya Chen',
    role: 'Staff Curriculum Engineer',
  },
  estimatedHours: 10,
  lessonsCount: 15,
  enrollmentCount: 18420,
  popularityScore: 99,
  publishedAt: '2026-08-14',
  coverImage: '/src/assets/images/course_python_cover_1796875877433.jpg',
  coverTheme: 'indigo',
  primaryLanguage: 'python',
  objectives: [
    'Write clean, readable Python 3 scripts using variables, operators, strings, and user input.',
    'Control execution flow with if/elif/else conditionals, for loops, and while loops.',
    'Organize reusable logic with functions, lists, tuples, dictionaries, and sets.',
    'Handle runtime errors gracefully with try/except blocks and deliver a capstone project.',
  ],
  prerequisites: [
    'No prior programming experience required.',
    'Basic familiarity with typing and navigating files on your computer.',
  ],
  skillsGained: [
    'Python 3 Syntax',
    'Control Flow & Loops',
    'Data Structures',
    'Error Handling',
  ],
  relatedCourseIds: ['typescript-fundamentals', 'sql-fundamentals', 'data-structures'],
  projectIds: ['calculator-app', 'expense-tracker'],
  chapters: [
    {
      id: 'py-ch-1',
      moduleTitle: 'Module 1: Python Foundations',
      title: 'Chapter 1: Getting Started, Variables & Types',
      description: 'Understand Python syntax, output, variables, primitive types, and operators.',
      lessons: [
        createStructuredLesson({
          id: 'py-1-0',
          courseId: 'python-fundamentals',
          chapterId: 'py-ch-1',
          title: 'Introduction to Python',
          kind: 'lesson',
          durationMinutes: 10,
          objectives: [
            'Understand what Python is used for in web backends, automation, and data science.',
            'Recognize how Python executes statements top-to-bottom and relies on clean indentation.',
          ],
          summary:
            'Python prioritizes readability with clean indentation and expressive built-in functions, powering web APIs, scripts, and data workflows.',
          keyTakeaways: [
            'Comments begin with # and are ignored by the Python interpreter.',
            'Python runs statements sequentially from top to bottom.',
          ],
          commonMistakes: [
            'Adding stray leading spaces before top-level statements causes IndentationError.',
            'Forgetting quotes around comment-like text outside # triggers SyntaxError.',
          ],
          sections: [
            {
              heading: 'Why Python?',
              body: 'Created to maximize developer clarity, Python reads close to plain English. Instead of curly braces {}, Python uses consistent indentation to structure blocks and includes batteries-included standard libraries.',
              codeExample: {
                language: 'python',
                filename: 'intro.py',
                code: '# Comments explain intent without affecting output\nprint("Python 3 ready")\nprint(2 + 3)',
              },
            },
          ],
          question: 'Which character starts a single-line comment in Python?',
          options: ['#', '//', '--', '/*'],
          correctIndex: 0,
          explanation: 'Python comments begin with # and run to the end of the line.',
          exerciseTitle: 'Verify Python Interpreter Readiness',
          instructions:
            'Write a comment on line 1, then print two lines: "Python 3" and the sum of 10 + 5.',
          language: 'python',
          starterCode: '# Print Python 3 and 10 + 5\nprint("")\n',
          solutionCode: '# Verified Python intro\nprint("Python 3")\nprint(10 + 5)\n',
          hints: [
            'Start line 1 with # followed by any short note.',
            'Call print("Python 3") on one line and print(10 + 5) on the next.',
            'Exact solution:\n# Verified\nprint("Python 3")\nprint(10 + 5)',
          ],
          simulatedOutput: 'Python 3\n15',
          testCases: [
            { id: 'py-1-0-t1', label: 'Outputs "Python 3" on first line', inputDescription: 'stdout line 1', expectedOutput: 'Python 3', validationType: 'stdout_includes', expectedValue: 'Python 3' },
            { id: 'py-1-0-t2', label: 'Outputs 15 on second line', inputDescription: 'stdout line 2', expectedOutput: '15', validationType: 'stdout_includes', expectedValue: '15' },
            { id: 'py-1-0-t3', label: 'Matches full two-line output', inputDescription: 'stdout exact', expectedOutput: 'Python 3\\n15', validationType: 'stdout_exact', expectedValue: 'Python 3\n15' },
          ],
        }),
        createStructuredLesson({
          id: 'py-1-1',
          courseId: 'python-fundamentals',
          chapterId: 'py-ch-1',
          title: 'Your First Python Program',
          kind: 'lesson',
          durationMinutes: 12,
          objectives: [
            'Use print() to display strings and computed numeric expressions.',
            'Pass multiple arguments to print() separated by commas.',
          ],
          summary:
            'Every Python program begins by instructing the interpreter to evaluate expressions and display output with print().',
          keyTakeaways: [
            'String literals require matching single or double quotes.',
            'print(a, b) separates arguments with a single space automatically.',
          ],
          commonMistakes: [
            'Writing Print() with a capital P raises NameError (Python is case-sensitive).',
            'Mixing single and double quotes on the same string literal causes SyntaxError.',
          ],
          sections: [
            {
              heading: 'Displaying Output with print()',
              body: 'In Python, print() outputs text or computed expressions to standard output. You can pass one value or multiple comma-separated values.',
              codeExample: {
                language: 'python',
                filename: 'hello.py',
                code: 'print("Hello, Python!")\nprint("Year:", 2026)',
              },
            },
          ],
          question: 'Which statement outputs Hello World without raising a SyntaxError?',
          options: [
            'print("Hello World")',
            'print(Hello World)',
            'console.log("Hello World")',
            'Print("Hello World")',
          ],
          correctIndex: 0,
          explanation: 'Strings must be quoted and print() must be lowercase.',
          exerciseTitle: 'Write a Greeting Function & Output',
          instructions:
            'Define build_greeting(name) returning "Hello, <name>!" and print build_greeting("Python") to standard output.',
          language: 'python',
          starterCode: 'def build_greeting(name):\n    return ""\n\nprint(build_greeting("Python"))\n',
          solutionCode: 'def build_greeting(name):\n    return f"Hello, {name}!"\n\nprint(build_greeting("Python"))\n',
          hints: [
            'Use an f-string: f"Hello, {name}!" inside build_greeting.',
            'Return the formatted string so print() displays it.',
            'Exact body:\ndef build_greeting(name):\n    return f"Hello, {name}!"',
          ],
          simulatedOutput: 'Hello, Python!',
          testCases: [
            { id: 'py-1-1-t1', label: 'Prints "Hello, Python!" to stdout', inputDescription: 'stdout', expectedOutput: 'Hello, Python!', validationType: 'stdout_exact', expectedValue: 'Hello, Python!' },
            { id: 'py-1-1-t2', label: 'build_greeting("Alex") returns "Hello, Alex!"', inputDescription: '"Alex"', expectedOutput: 'Hello, Alex!', validationType: 'function_call', functionName: 'build_greeting', args: ['Alex'], expectedValue: 'Hello, Alex!' },
            { id: 'py-1-1-t3', label: 'Handles empty string input ""', inputDescription: '""', expectedOutput: 'Hello, !', validationType: 'function_call', functionName: 'build_greeting', args: [''], expectedValue: 'Hello, !' },
          ],
        }),
        createStructuredLesson({
          id: 'py-1-2',
          courseId: 'python-fundamentals',
          chapterId: 'py-ch-1',
          title: 'Variables',
          kind: 'exercise',
          durationMinutes: 15,
          objectives: [
            'Bind descriptive snake_case names to values in memory.',
            'Reassign variables cleanly and format them with f-strings.',
          ],
          summary:
            'Variables label values in memory so programs can store, update, and reuse data clearly.',
          keyTakeaways: [
            'Variable names cannot start with digits or contain spaces.',
            'Use descriptive snake_case names like favorite_language.',
          ],
          commonMistakes: [
            'Using = for equality instead of == inside comparisons.',
            'Starting variable names with numbers (e.g. 1st_score) triggers SyntaxError.',
          ],
          diagramType: 'variables',
          sections: [
            {
              heading: 'Assigning & Reassigning Variables',
              body: 'Assign a value using =. Unlike static languages, Python binds names dynamically to objects in memory and supports clean f-string interpolation.',
              codeExample: {
                language: 'python',
                filename: 'variables.py',
                code: 'name = "Alex"\nage = 22\nfavorite_language = "Python"\nprint(f"{name} ({age}) learns {favorite_language}")',
              },
            },
          ],
          question: 'Which variable name follows Python snake_case conventions?',
          options: ['favorite_language', '2ndLanguage', 'favorite-language', 'favorite language'],
          correctIndex: 0,
          explanation: 'Python identifiers use letters, digits (not leading), and underscores.',
          exerciseTitle: 'Create and Print Learner Variables',
          instructions:
            'Assign name = "Alex", age = 22, and favorite_language = "Python", then print each variable on its own line.',
          language: 'python',
          starterCode: 'name = "Alex"\nage = 22\nfavorite_language = ""\n\nprint(name)\nprint(age)\nprint(favorite_language)\n',
          solutionCode: 'name = "Alex"\nage = 22\nfavorite_language = "Python"\n\nprint(name)\nprint(age)\nprint(favorite_language)\n',
          hints: [
            'Update favorite_language = "Python" on line 3.',
            'Keep all three print(...) calls intact.',
            'Expected stdout is three lines: Alex, 22, and Python.',
          ],
          simulatedOutput: 'Alex\n22\nPython',
          testCases: [
            { id: 'py-1-2-t1', label: 'Prints name, age, and Python on 3 lines', inputDescription: 'stdout exact', expectedOutput: 'Alex\\n22\\nPython', validationType: 'stdout_exact', expectedValue: 'Alex\n22\nPython' },
            { id: 'py-1-2-t2', label: 'Includes "Python" in output', inputDescription: 'stdout', expectedOutput: 'Python', validationType: 'stdout_includes', expectedValue: 'Python' },
            { id: 'py-1-2-t3', label: 'Includes age 22 in output', inputDescription: 'stdout', expectedOutput: '22', validationType: 'stdout_includes', expectedValue: '22' },
          ],
        }),
        createStructuredLesson({
          id: 'py-1-3',
          courseId: 'python-fundamentals',
          chapterId: 'py-ch-1',
          title: 'Data Types',
          kind: 'lesson',
          durationMinutes: 15,
          objectives: [
            'Distinguish str, int, float, and bool values.',
            'Inspect and convert between types using type(), int(), float(), and str().',
          ],
          summary:
            'Every Python value carries a runtime type—most commonly str (text), int (whole numbers), float (decimals), and bool (True/False).',
          keyTakeaways: [
            'Capitalize True and False in Python booleans.',
            'Explicitly cast strings with int() or float() before arithmetic.',
          ],
          commonMistakes: [
            'Writing true or false lowercase causes NameError.',
            'Adding an int to a str without str() or int() raises TypeError.',
          ],
          sections: [
            {
              heading: 'Core Primitive Types & Casting',
              body: 'Use type(value) to inspect runtime types and int(), float(), or str() to convert explicitly between representations.',
              codeExample: {
                language: 'python',
                filename: 'types.py',
                code: 'score = int("95")\naverage = float("98.5")\npassed = score >= 70\nprint(type(passed).__name__)  # bool',
              },
            },
          ],
          question: 'What is the result of type(3.14).__name__ in Python?',
          options: ['float', 'int', 'double', 'decimal'],
          correctIndex: 0,
          explanation: 'Decimal literals in Python have type float.',
          exerciseTitle: 'Convert & Inspect Data Types',
          instructions:
            'Implement parse_and_classify(raw_text) returning a list [int_val, bool_is_positive] where int_val = int(raw_text) and bool_is_positive = int_val > 0.',
          language: 'python',
          starterCode: 'def parse_and_classify(raw_text):\n    return [0, False]\n',
          solutionCode: 'def parse_and_classify(raw_text):\n    val = int(raw_text)\n    return [val, val > 0]\n',
          hints: [
            'Convert raw_text to an integer using val = int(raw_text).',
            'Compute the boolean comparison val > 0.',
            'Return [val, val > 0].',
          ],
          simulatedOutput: '[42, True]',
          testCases: [
            { id: 'py-1-3-t1', label: 'parse_and_classify("42") -> [42, True]', inputDescription: '"42"', expectedOutput: '[42,true]', validationType: 'function_call', functionName: 'parse_and_classify', args: ['42'], expectedJson: [42, true], expectedValue: '[42,true]' },
            { id: 'py-1-3-t2', label: 'Handles negative number "-7"', inputDescription: '"-7"', expectedOutput: '[-7,false]', validationType: 'function_call', functionName: 'parse_and_classify', args: ['-7'], expectedJson: [-7, false], expectedValue: '[-7,false]' },
            { id: 'py-1-3-t3', label: 'Handles zero edge case "0"', inputDescription: '"0"', expectedOutput: '[0,false]', validationType: 'function_call', functionName: 'parse_and_classify', args: ['0'], expectedJson: [0, false], expectedValue: '[0,false]' },
          ],
        }),
        createStructuredLesson({
          id: 'py-1-4',
          courseId: 'python-fundamentals',
          chapterId: 'py-ch-1',
          title: 'Operators',
          kind: 'exercise',
          durationMinutes: 15,
          objectives: [
            'Apply arithmetic (+, -, *, /, //, %, **) and comparison operators.',
            'Distinguish true division (/) from floor division (//) and remainder (%).',
          ],
          summary:
            'Operators perform arithmetic, modulo remainder checks, exponentiation, and boolean logic across expressions.',
          keyTakeaways: [
            '/ always returns a float; // discards any fractional remainder.',
            'n % 2 == 0 is the standard check for even integers.',
          ],
          commonMistakes: [
            'Confusing / (float division) with // (integer floor division).',
            'Using ^ for exponentiation instead of ** (in Python ^ is bitwise XOR).',
          ],
          sections: [
            {
              heading: 'Arithmetic & Modulo Operators',
              body: 'Use // for whole quotients, % for remainders, and ** for powers. Combine boolean expressions with and, or, and not.',
              codeExample: {
                language: 'python',
                filename: 'operators.py',
                code: 'minutes = 135\nhours = minutes // 60\nrem = minutes % 60\nprint(hours, rem)  # 2 15',
              },
            },
          ],
          question: 'What does 17 // 5 evaluate to in Python 3?',
          options: ['3', '3.4', '2', '4'],
          correctIndex: 0,
          explanation: 'Floor division // returns the integer quotient 3.',
          exerciseTitle: 'Split Total Minutes into Hours & Minutes',
          instructions:
            'Implement format_duration(total_minutes) returning a string "<hours>h <rem>m" using // and %.',
          language: 'python',
          starterCode: 'def format_duration(total_minutes):\n    return "0h 0m"\n',
          solutionCode: 'def format_duration(total_minutes):\n    hours = total_minutes // 60\n    rem = total_minutes % 60\n    return f"{hours}h {rem}m"\n',
          hints: [
            'Compute hours = total_minutes // 60.',
            'Compute rem = total_minutes % 60.',
            'Return f"{hours}h {rem}m".',
          ],
          simulatedOutput: '2h 15m',
          testCases: [
            { id: 'py-1-4-t1', label: 'format_duration(135) -> "2h 15m"', inputDescription: '135', expectedOutput: '2h 15m', validationType: 'function_call', functionName: 'format_duration', args: [135], expectedValue: '2h 15m' },
            { id: 'py-1-4-t2', label: 'format_duration(45) -> "0h 45m"', inputDescription: '45', expectedOutput: '0h 45m', validationType: 'function_call', functionName: 'format_duration', args: [45], expectedValue: '0h 45m' },
            { id: 'py-1-4-t3', label: 'format_duration(0) -> "0h 0m"', inputDescription: '0', expectedOutput: '0h 0m', validationType: 'function_call', functionName: 'format_duration', args: [0], expectedValue: '0h 0m' },
          ],
        }),
      ],
    },
    {
      id: 'py-ch-2',
      moduleTitle: 'Module 2: Text, Input & Control Flow',
      title: 'Chapter 2: Strings, Input, Conditionals & Loops',
      description: 'Manipulate text cleanly, capture input, branch with if/elif/else, and iterate with for and while loops.',
      lessons: [
        createStructuredLesson({
          id: 'py-1-5',
          courseId: 'python-fundamentals',
          chapterId: 'py-ch-2',
          title: 'Strings',
          kind: 'lesson',
          durationMinutes: 16,
          objectives: [
            'Slice substrings with [start:stop] and measure string length with len().',
            'Normalize text using .strip(), .lower(), .upper(), and .replace().',
          ],
          summary:
            'Python strings are immutable character sequences equipped with expressive slicing and transformation methods.',
          keyTakeaways: [
            'String methods like .strip() return a new string rather than mutating in place.',
            'Negative indices count from the end (-1 is the last character).',
          ],
          commonMistakes: [
            'Calling s.strip() without assigning its return value.',
            'Trying s[0] = "A" raises TypeError because Python strings are immutable.',
          ],
          sections: [
            {
              heading: 'Slicing & String Methods',
              body: 'Chain .strip() and .lower() when cleaning user inputs, and slice ranges like word[:3] for prefixes.',
              codeExample: {
                language: 'python',
                filename: 'strings.py',
                code: 'slug = "  Python Basics  ".strip().lower().replace(" ", "-")\nprint(slug)  # python-basics',
              },
            },
          ],
          question: 'Which call removes leading and trailing whitespace from text?',
          options: ['text.strip()', 'text.trim()', 'text.clean()', 'strip(text)'],
          correctIndex: 0,
          explanation: 'str.strip() strips whitespace from both ends.',
          exerciseTitle: 'Normalize Course Slug',
          instructions:
            'Implement to_slug(title) that trims surrounding whitespace, lowercases the text, and replaces spaces with hyphens "-".',
          language: 'python',
          starterCode: 'def to_slug(title):\n    return title\n',
          solutionCode: 'def to_slug(title):\n    return title.strip().lower().replace(" ", "-")\n',
          hints: [
            'Start with title.strip() to remove outer spaces.',
            'Chain .lower() and .replace(" ", "-").',
            'Empty strings return "" safely.',
          ],
          simulatedOutput: 'python-fundamentals',
          testCases: [
            { id: 'py-1-5-t1', label: 'Normalizes "  Python Fundamentals  "', inputDescription: '"  Python Fundamentals  "', expectedOutput: 'python-fundamentals', validationType: 'function_call', functionName: 'to_slug', args: ['  Python Fundamentals  '], expectedValue: 'python-fundamentals' },
            { id: 'py-1-5-t2', label: 'Handles single word "Arrays"', inputDescription: '"Arrays"', expectedOutput: 'arrays', validationType: 'function_call', functionName: 'to_slug', args: ['Arrays'], expectedValue: 'arrays' },
            { id: 'py-1-5-t3', label: 'Handles empty string ""', inputDescription: '""', expectedOutput: '', validationType: 'function_call', functionName: 'to_slug', args: [''], expectedValue: '' },
          ],
        }),
        createStructuredLesson({
          id: 'py-1-6',
          courseId: 'python-fundamentals',
          chapterId: 'py-ch-2',
          title: 'User Input',
          kind: 'exercise',
          durationMinutes: 14,
          objectives: [
            'Read interactive text lines using Python input() (always returns str).',
            'Convert numeric input cleanly before performing calculations.',
          ],
          summary:
            'The built-in input() function always returns a string, so numeric inputs must be parsed with int() or float().',
          keyTakeaways: [
            'input() returns str even if the user types digits like "25".',
            'Wrap input() reads inside int() or float() when performing math.',
          ],
          commonMistakes: [
            'Multiplying input() directly by 2 repeats the string ("5" * 2 == "55") instead of doubling 10.',
            'Passing extra prompt text can alter exact stdout checks unless separated cleanly.',
          ],
          sections: [
            {
              heading: 'Reading & Converting input()',
              body: 'In CodeLab’s Python sandbox, input() reads deterministic test lines from stdin cleanly so you can test interactive scripts reliably.',
              codeExample: {
                language: 'python',
                filename: 'input_demo.py',
                code: 'learner = input().strip()\nlessons = int(input())\nprint(f"{learner}: {lessons + 1}")',
              },
            },
          ],
          question: 'What data type does Python input() always return?',
          options: ['str', 'int', 'bool', 'Any inferred type'],
          correctIndex: 0,
          explanation: 'input() always returns a string (str).',
          exerciseTitle: 'Read Name & Double Score from Input',
          instructions:
            'Read two input() lines: a learner name (string) and base points (integer). Print "<name>: <points * 2>".',
          language: 'python',
          starterCode: 'name = input().strip()\npoints = input().strip()\n# Convert points to int and print formatted result\n',
          solutionCode: 'name = input().strip()\npoints = int(input().strip())\nprint(f"{name}: {points * 2}")\n',
          hints: [
            'Convert the second input() call with int(input().strip()).',
            'Use an f-string print(f"{name}: {points * 2}").',
            'For inputs ["Alex", "15"], stdout must be "Alex: 30".',
          ],
          simulatedOutput: 'Alex: 30',
          testCases: [
            { id: 'py-1-6-t1', label: 'Reads ["Alex", "15"] -> "Alex: 30"', inputDescription: 'stdin: Alex, 15', expectedOutput: 'Alex: 30', validationType: 'stdout_exact', stdinLines: ['Alex', '15'], expectedValue: 'Alex: 30' },
            { id: 'py-1-6-t2', label: 'Reads ["Maya", "0"] -> "Maya: 0"', inputDescription: 'stdin: Maya, 0', expectedOutput: 'Maya: 0', validationType: 'stdout_exact', stdinLines: ['Maya', '0'], expectedValue: 'Maya: 0' },
            { id: 'py-1-6-t3', label: 'Reads negative integer ["Liam", "-4"] -> "Liam: -8"', inputDescription: 'stdin: Liam, -4', expectedOutput: 'Liam: -8', validationType: 'stdout_exact', stdinLines: ['Liam', '-4'], expectedValue: 'Liam: -8' },
          ],
        }),
        createStructuredLesson({
          id: 'py-1-7',
          courseId: 'python-fundamentals',
          chapterId: 'py-ch-2',
          title: 'Conditional Statements',
          kind: 'lesson',
          durationMinutes: 16,
          objectives: [
            'Branch logic cleanly using if, elif, and else.',
            'Order threshold checks carefully from highest to lowest.',
          ],
          summary:
            'Conditionals evaluate boolean expressions so programs choose exactly one matching execution branch.',
          keyTakeaways: [
            'End every if, elif, and else header with a colon (:).',
            'Python checks elif branches sequentially and stops at the first True condition.',
          ],
          commonMistakes: [
            'Forgetting the trailing colon : after if/elif/else.',
            'Ordering >= 60 before >= 90 causes 95 to match the >= 60 branch first.',
          ],
          sections: [
            {
              heading: 'Multi-Branch Decisions with if / elif / else',
              body: 'Check the strictest or highest threshold first when assigning grades or shipping tiers.',
              codeExample: {
                language: 'python',
                filename: 'grades.py',
                code: 'def letter_grade(score):\n    if score >= 90:\n        return "A"\n    elif score >= 80:\n        return "B"\n    return "C"',
              },
            },
          ],
          question: 'When does an else block execute?',
          options: [
            'Only when all preceding if and elif conditions are False',
            'After every if block regardless of outcome',
            'Only when an exception occurs',
            'Before the first elif branch',
          ],
          correctIndex: 0,
          explanation: 'else acts as the fallback branch when no prior condition matched.',
          exerciseTitle: 'Classify Numeric Score',
          instructions:
            'Implement classify_score(score) returning "Pass" if score >= 70, "Retake" if 50 <= score < 70, and "Fail" if score < 50.',
          language: 'python',
          starterCode: 'def classify_score(score):\n    return "Fail"\n',
          solutionCode: 'def classify_score(score):\n    if score >= 70:\n        return "Pass"\n    elif score >= 50:\n        return "Retake"\n    return "Fail"\n',
          hints: [
            'Check if score >= 70 first and return "Pass".',
            'Use elif score >= 50 to return "Retake".',
            'Fallback else returns "Fail" (handles negative inputs too).',
          ],
          simulatedOutput: 'Pass',
          testCases: [
            { id: 'py-1-7-t1', label: 'classify_score(85) -> "Pass"', inputDescription: '85', expectedOutput: 'Pass', validationType: 'function_call', functionName: 'classify_score', args: [85], expectedValue: 'Pass' },
            { id: 'py-1-7-t2', label: 'classify_score(60) -> "Retake"', inputDescription: '60', expectedOutput: 'Retake', validationType: 'function_call', functionName: 'classify_score', args: [60], expectedValue: 'Retake' },
            { id: 'py-1-7-t3', label: 'Boundary classify_score(-5) -> "Fail"', inputDescription: '-5', expectedOutput: 'Fail', validationType: 'function_call', functionName: 'classify_score', args: [-5], expectedValue: 'Fail' },
          ],
        }),
        createStructuredLesson({
          id: 'py-2-1',
          courseId: 'python-fundamentals',
          chapterId: 'py-ch-2',
          title: 'For Loops',
          kind: 'lesson',
          durationMinutes: 18,
          objectives: [
            'Iterate over numeric sequences with range(start, stop).',
            'Accumulate sums or counts across sequences.',
          ],
          summary:
            'For-loops repeat indented statements predictably over ranges, strings, or lists.',
          keyTakeaways: [
            'range(start, stop) includes start and excludes stop.',
            'Initialize accumulator variables (total = 0) before the loop starts.',
          ],
          commonMistakes: [
            'Assuming range(1, 5) includes 5 (it yields 1, 2, 3, 4).',
            'Resetting total = 0 inside the loop body instead of outside.',
          ],
          sections: [
            {
              heading: 'Iterating with range()',
              body: 'range(1, n + 1) counts inclusively from 1 through n—ideal for summation and step counters.',
              codeExample: {
                language: 'python',
                filename: 'for_loop.py',
                code: 'for step in range(1, 4):\n    print(step)',
              },
            },
          ],
          question: 'How many integers does range(1, 5) yield?',
          options: ['4 numbers (1, 2, 3, 4)', '5 numbers (1, 2, 3, 4, 5)', '3 numbers (1, 2, 3)', '4 numbers (0, 1, 2, 3)'],
          correctIndex: 0,
          explanation: 'range(1, 5) starts at 1 and stops before 5.',
          exerciseTitle: 'Sum Positive Integers Up to N',
          instructions:
            'Implement sum_to_n(n) using a for-loop with range(1, n + 1) to return 1 + 2 + ... + n (returning 0 when n <= 0), and print sum_to_n(5).',
          language: 'python',
          starterCode: 'def sum_to_n(n):\n    total = 0\n    # Loop from 1 to n inclusive\n    return total\n\nprint(sum_to_n(5))\n',
          solutionCode: 'def sum_to_n(n):\n    if n <= 0:\n        return 0\n    total = 0\n    for i in range(1, n + 1):\n        total += i\n    return total\n\nprint(sum_to_n(5))\n',
          hints: [
            'Loop over range(1, n + 1) when n > 0.',
            'Add each i to total inside the loop.',
            'For n <= 0 (like 0 or -3), range(1, n + 1) is empty so total remains 0!',
          ],
          simulatedOutput: '15',
          testCases: [
            { id: 'py-2-1-t1', label: 'Prints 15 for sum_to_n(5)', inputDescription: 'stdout', expectedOutput: '15', validationType: 'stdout_exact', expectedValue: '15' },
            { id: 'py-2-1-t2', label: 'sum_to_n(10) === 55', inputDescription: '10', expectedOutput: '55', validationType: 'function_call', functionName: 'sum_to_n', args: [10], expectedValue: '55' },
            { id: 'py-2-1-t3', label: 'Edge case sum_to_n(-3) === 0', inputDescription: '-3', expectedOutput: '0', validationType: 'function_call', functionName: 'sum_to_n', args: [-3], expectedValue: '0' },
          ],
        }),
        createStructuredLesson({
          id: 'py-2-1b',
          courseId: 'python-fundamentals',
          chapterId: 'py-ch-2',
          title: 'While Loops',
          kind: 'exercise',
          durationMinutes: 16,
          objectives: [
            'Repeat a block while a condition remains True.',
            'Update loop state on every iteration to guarantee termination.',
          ],
          summary:
            'While-loops run until a terminating condition becomes False—essential when iteration counts depend on dynamic state.',
          keyTakeaways: [
            'Always update the loop guard inside the while body.',
            'Use break to exit early when a target condition is reached.',
          ],
          commonMistakes: [
            'Forgetting to decrement or increment the counter causes an infinite loop.',
            'Writing <= instead of < produces an off-by-one extra iteration.',
          ],
          sections: [
            {
              heading: 'Controlled Repetition with while',
              body: 'A while loop checks its condition before every iteration. Ensure every execution path moves the state closer to termination.',
              codeExample: {
                language: 'python',
                filename: 'while_loop.py',
                code: 'steps = 0\nvalue = 16\nwhile value > 1:\n    value //= 2\n    steps += 1\nprint(steps)  # 4',
              },
            },
          ],
          question: 'What happens if a while condition never becomes False and no break executes?',
          options: ['The loop runs infinitely until interrupted or timed out', 'Python stops after 100 iterations automatically', 'It converts into a for-loop', 'Python skips the loop body'],
          correctIndex: 0,
          explanation: 'Python does not cap while-loop iterations; the programmer must guarantee termination.',
          exerciseTitle: 'Count Halvings Until <= 1',
          instructions:
            'Implement count_halvings(n) using a while loop that repeatedly integer-divides n by 2 (n //= 2) while n > 1 and returns the step count (0 if n <= 1).',
          language: 'python',
          starterCode: 'def count_halvings(n):\n    steps = 0\n    return steps\n',
          solutionCode: 'def count_halvings(n):\n    steps = 0\n    while n > 1:\n        n //= 2\n        steps += 1\n    return steps\n',
          hints: [
            'Use while n > 1: as the loop condition.',
            'Inside the loop, update n //= 2 and increment steps += 1.',
            'For n <= 1 (e.g. 0 or -5), the loop runs 0 times and returns 0.',
          ],
          simulatedOutput: '3',
          testCases: [
            { id: 'py-2-1b-t1', label: 'count_halvings(8) === 3', inputDescription: '8', expectedOutput: '3', validationType: 'function_call', functionName: 'count_halvings', args: [8], expectedValue: '3' },
            { id: 'py-2-1b-t2', label: 'count_halvings(1) === 0', inputDescription: '1', expectedOutput: '0', validationType: 'function_call', functionName: 'count_halvings', args: [1], expectedValue: '0' },
            { id: 'py-2-1b-t3', label: 'Edge case count_halvings(-10) === 0', inputDescription: '-10', expectedOutput: '0', validationType: 'function_call', functionName: 'count_halvings', args: [-10], expectedValue: '0' },
          ],
        }),
      ],
    },
    {
      id: 'py-ch-3',
      moduleTitle: 'Module 3: Modularity, Collections & Capstone',
      title: 'Chapter 3: Functions, Collections, Errors & Project',
      description: 'Write reusable functions, master lists/tuples/dicts/sets, catch exceptions, and complete the capstone gradebook.',
      lessons: [
        createStructuredLesson({
          id: 'py-2-2',
          courseId: 'python-fundamentals',
          chapterId: 'py-ch-3',
          title: 'Functions',
          kind: 'exercise',
          durationMinutes: 18,
          objectives: [
            'Define reusable functions with parameters, default values, and return statements.',
            'Keep computation pure inside functions separate from print() calls.',
          ],
          summary:
            'Functions encapsulate cohesive logic into named units that accept arguments and return testable outputs.',
          keyTakeaways: [
            'A function without return evaluates to None.',
            'Returning values instead of only printing makes functions composable.',
          ],
          commonMistakes: [
            'Printing inside a function without returning a value causes callers to receive None.',
            'Writing code after return in the same block (unreachable code).',
          ],
          sections: [
            {
              heading: 'Parameters, Defaults & Return Values',
              body: 'Use def name(param1, param2): to declare inputs and return to send back computed values.',
              codeExample: {
                language: 'python',
                filename: 'functions.py',
                code: 'def calculate_area(width, height):\n    return width * height\n\nprint(calculate_area(5, 4))',
              },
            },
          ],
          question: 'What does a Python function return if it has no return statement?',
          options: ['None', '0', 'False', 'Empty string ""'],
          correctIndex: 0,
          explanation: 'Functions without an explicit return implicitly return None.',
          exerciseTitle: 'Build calculate_area Function',
          instructions:
            'Define calculate_area(width, height) returning width * height (or 0 if either width or height is <= 0).',
          language: 'python',
          starterCode: 'def calculate_area(width, height):\n    return 0\n',
          solutionCode: 'def calculate_area(width, height):\n    if width <= 0 or height <= 0:\n        return 0\n    return width * height\n',
          hints: [
            'Guard non-positive inputs: if width <= 0 or height <= 0: return 0.',
            'Otherwise return width * height.',
            'Verify calculate_area(5, 4) -> 20 and calculate_area(-2, 5) -> 0.',
          ],
          simulatedOutput: '20',
          testCases: [
            { id: 'py-2-2-t1', label: 'calculate_area(5, 4) === 20', inputDescription: '5, 4', expectedOutput: '20', validationType: 'function_call', functionName: 'calculate_area', args: [5, 4], expectedValue: '20' },
            { id: 'py-2-2-t2', label: 'calculate_area(10, 3) === 30', inputDescription: '10, 3', expectedOutput: '30', validationType: 'function_call', functionName: 'calculate_area', args: [10, 3], expectedValue: '30' },
            { id: 'py-2-2-t3', label: 'Edge case calculate_area(-2, 5) === 0', inputDescription: '-2, 5', expectedOutput: '0', validationType: 'function_call', functionName: 'calculate_area', args: [-2, 5], expectedValue: '0' },
          ],
        }),
        createStructuredLesson({
          id: 'py-3-1',
          courseId: 'python-fundamentals',
          chapterId: 'py-ch-3',
          title: 'Lists and Tuples',
          kind: 'quiz',
          durationMinutes: 18,
          objectives: [
            'Store ordered collections in mutable lists ([]) and immutable tuples (()).',
            'Filter and summarize list items cleanly using loops and len().',
          ],
          summary:
            'Lists hold ordered sequences you can append to or slice, while tuples protect fixed ordered records from accidental mutation.',
          keyTakeaways: [
            'Lists use square brackets [] and support .append() and slicing.',
            'Tuples use parentheses () and are immutable after creation.',
          ],
          commonMistakes: [
            'Trying to assign to an out-of-range list index raises IndexError.',
            'Mutating a list while iterating over it skips elements unexpectedly.',
          ],
          sections: [
            {
              heading: 'Lists vs. Tuples',
              body: 'Choose a list when items grow or change; choose a tuple for fixed coordinates or multi-value return pairs.',
              codeExample: {
                language: 'python',
                filename: 'collections.py',
                code: 'scores = [72, 88, 95]\nbounds = (min(scores), max(scores))\nprint(bounds)',
              },
            },
          ],
          question: 'Which statement accurately describes Python tuples?',
          options: [
            'Ordered and immutable after creation',
            'Unordered and always unique',
            'Mutable like lists but slower',
            'Only allowed to store integers',
          ],
          correctIndex: 0,
          explanation: 'Tuples preserve order and cannot be modified in place.',
          exerciseTitle: 'Compute Min & Max Bounds as List',
          instructions:
            'Implement get_bounds(nums) returning [min_val, max_val] for a non-empty list of numbers, or [] if nums is empty.',
          language: 'python',
          starterCode: 'def get_bounds(nums):\n    return []\n',
          solutionCode: 'def get_bounds(nums):\n    if len(nums) == 0:\n        return []\n    return [min(nums), max(nums)]\n',
          hints: [
            'Check if len(nums) == 0 first and return [].',
            'Use Python built-ins min(nums) and max(nums).',
            'Return [min(nums), max(nums)].',
          ],
          simulatedOutput: '[1, 9]',
          testCases: [
            { id: 'py-3-1-t1', label: 'get_bounds([4, 1, 9, 2]) -> [1, 9]', inputDescription: '[4,1,9,2]', expectedOutput: '[1,9]', validationType: 'function_call', functionName: 'get_bounds', args: [[4, 1, 9, 2]], expectedJson: [1, 9], expectedValue: '[1,9]' },
            { id: 'py-3-1-t2', label: 'Handles negative list [-8, -2, -15]', inputDescription: '[-8,-2,-15]', expectedOutput: '[-15,-2]', validationType: 'function_call', functionName: 'get_bounds', args: [[-8, -2, -15]], expectedJson: [-15, -2], expectedValue: '[-15,-2]' },
            { id: 'py-3-1-t3', label: 'Handles empty list []', inputDescription: '[]', expectedOutput: '[]', validationType: 'function_call', functionName: 'get_bounds', args: [[]], expectedJson: [], expectedValue: '[]' },
          ],
        }),
        createStructuredLesson({
          id: 'py-3-1b',
          courseId: 'python-fundamentals',
          chapterId: 'py-ch-3',
          title: 'Dictionaries and Sets',
          kind: 'exercise',
          durationMinutes: 20,
          objectives: [
            'Map keys to values in dictionaries ({}) with safe .get() lookups.',
            'Deduplicate collections and check membership in O(1) using sets.',
          ],
          summary:
            'Dictionaries associate unique keys with values for instant lookups, while sets maintain unordered collections of unique elements.',
          keyTakeaways: [
            'Use dict.get(key, default) to avoid KeyError on missing keys.',
            'set(items) removes duplicates automatically.',
          ],
          commonMistakes: [
            'Writing {} creates an empty dictionary, not an empty set—use set() for empty sets.',
            'Indexing missing dictionary keys directly with d[key] raises KeyError.',
          ],
          sections: [
            {
              heading: 'Key-Value Maps & Unique Sets',
              body: 'Frequency tables are one of the highest-leverage dictionary patterns in coding interviews and backend analytics.',
              codeExample: {
                language: 'python',
                filename: 'dicts_sets.py',
                code: 'counts = {}\nfor tag in ["py", "js", "py"]:\n    counts[tag] = counts.get(tag, 0) + 1\nprint(counts)',
              },
            },
          ],
          question: 'How do you create an empty set in Python?',
          options: ['set()', '{}', '[]', 'empty_set()'],
          correctIndex: 0,
          explanation: '{} creates an empty dict; set() creates an empty set.',
          exerciseTitle: 'Count Word Frequencies',
          instructions:
            'Implement count_words(words) returning a dictionary mapping each word to how many times it appears in the list.',
          language: 'python',
          starterCode: 'def count_words(words):\n    counts = {}\n    return counts\n',
          solutionCode: 'def count_words(words):\n    counts = {}\n    for w in words:\n        counts[w] = counts.get(w, 0) + 1\n    return counts\n',
          hints: [
            'Loop through each w in words.',
            'Update counts[w] = counts.get(w, 0) + 1.',
            'Empty input [] returns {} cleanly.',
          ],
          simulatedOutput: '{"py": 2, "sql": 1}',
          testCases: [
            { id: 'py-3-1b-t1', label: 'Counts repeated items correctly', inputDescription: '["py","sql","py"]', expectedOutput: '{"py":2,"sql":1}', validationType: 'function_call', functionName: 'count_words', args: [['py', 'sql', 'py']], expectedJson: { py: 2, sql: 1 }, expectedValue: '{"py":2,"sql":1}' },
            { id: 'py-3-1b-t2', label: 'Handles empty list []', inputDescription: '[]', expectedOutput: '{}', validationType: 'function_call', functionName: 'count_words', args: [[]], expectedJson: {}, expectedValue: '{}' },
            { id: 'py-3-1b-t3', label: 'Handles single item ["ok"]', inputDescription: '["ok"]', expectedOutput: '{"ok":1}', validationType: 'function_call', functionName: 'count_words', args: [['ok']], expectedJson: { ok: 1 }, expectedValue: '{"ok":1}' },
          ],
        }),
        createStructuredLesson({
          id: 'py-3-1c',
          courseId: 'python-fundamentals',
          chapterId: 'py-ch-3',
          title: 'Error Handling',
          kind: 'exercise',
          durationMinutes: 18,
          objectives: [
            'Catch specific runtime exceptions like ValueError and ZeroDivisionError using try/except.',
            'Return safe fallback values instead of crashing programs on malformed input.',
          ],
          summary:
            'Structured try/except blocks intercept expected runtime errors cleanly so programs recover gracefully.',
          keyTakeaways: [
            'Catch specific exception classes (ValueError, ZeroDivisionError) rather than bare except:.',
            'Validate divisors before division or handle ZeroDivisionError explicitly.',
          ],
          commonMistakes: [
            'Using bare except: hides unexpected bugs and syntax typos.',
            'Forgetting to handle non-numeric strings when parsing with int() or float().',
          ],
          sections: [
            {
              heading: 'Handling Exceptions with try / except',
              body: 'Wrap risky conversions or divisions in try and catch specific exceptions to return clean fallbacks.',
              codeExample: {
                language: 'python',
                filename: 'errors.py',
                code: 'def safe_int(text, fallback=0):\n    try:\n        return int(text)\n    except ValueError:\n        return fallback',
              },
            },
          ],
          question: 'Which exception is raised when dividing by zero in Python?',
          options: ['ZeroDivisionError', 'ValueError', 'TypeError', 'ArithmeticOverflowError'],
          correctIndex: 0,
          explanation: 'Division or modulo by zero raises ZeroDivisionError.',
          exerciseTitle: 'Safe Division Helper',
          instructions:
            'Implement safe_divide(a, b) returning a / b rounded to 2 decimals using round(a / b, 2), or None if b == 0 or inputs cannot be converted to float.',
          language: 'python',
          starterCode: 'def safe_divide(a, b):\n    return None\n',
          solutionCode: 'def safe_divide(a, b):\n    try:\n        num = float(a)\n        den = float(b)\n        if den == 0:\n            return None\n        return round(num / den, 2)\n    except (ValueError, TypeError, ZeroDivisionError):\n        return None\n',
          hints: [
            'Convert a and b using float(a) and float(b) inside a try block.',
            'Return None when den == 0 or on ValueError / TypeError / ZeroDivisionError.',
            'Return round(num / den, 2) for valid divisions.',
          ],
          simulatedOutput: '2.5',
          testCases: [
            { id: 'py-3-1c-t1', label: 'safe_divide(5, 2) === 2.5', inputDescription: '5, 2', expectedOutput: '2.5', validationType: 'function_call', functionName: 'safe_divide', args: [5, 2], expectedValue: '2.5' },
            { id: 'py-3-1c-t2', label: 'Handles zero divisor safe_divide(10, 0) -> None', inputDescription: '10, 0', expectedOutput: 'null', validationType: 'function_call', functionName: 'safe_divide', args: [10, 0], expectedJson: null, expectedValue: 'null' },
            { id: 'py-3-1c-t3', label: 'Handles invalid string safe_divide("abc", 2) -> None', inputDescription: '"abc", 2', expectedOutput: 'null', validationType: 'function_call', functionName: 'safe_divide', args: ['abc', 2], expectedJson: null, expectedValue: 'null' },
          ],
        }),
        createStructuredLesson({
          id: 'py-3-2',
          courseId: 'python-fundamentals',
          chapterId: 'py-ch-3',
          title: 'Final Python Project: Gradebook Analyzer',
          kind: 'challenge',
          durationMinutes: 25,
          objectives: [
            'Combine functions, loops, conditionals, dictionaries, and error guarding in one project.',
            'Compute cohort averages, pass counts, and top scores reliably across edge cases.',
          ],
          summary:
            'Build an end-to-end gradebook analyzer summarizing student scores into a structured statistics dictionary.',
          keyTakeaways: [
            'Always handle empty datasets cleanly before computing averages.',
            'Break summary pipelines into clear counting and aggregation steps.',
          ],
          commonMistakes: [
            'Dividing total score by len(records) when records is empty.',
            'Counting scores < 70 as passing or mutating input dictionaries unexpectedly.',
          ],
          sections: [
            {
              heading: 'Capstone Specification',
              body: 'Your analyzer accepts a dictionary mapping learner names to numeric scores (e.g. {"Alex": 92, "Maya": 65}) and returns {"count": N, "average": avg, "passed": P} where passing means >= 70 and average is rounded to 1 decimal place (0.0 if empty).',
              codeExample: {
                language: 'python',
                filename: 'gradebook.py',
                code: 'def analyze_scores(scores):\n    if not scores:\n        return {"count": 0, "average": 0.0, "passed": 0}\n    total = sum(scores.values())\n    passed = sum(1 for v in scores.values() if v >= 70)\n    return {"count": len(scores), "average": round(total / len(scores), 1), "passed": passed}',
              },
            },
          ],
          question: 'Which safeguard prevents ZeroDivisionError when computing an average?',
          options: [
            'Check if len(items) == 0 before dividing',
            'Use integer floor division //',
            'Multiply total by 1.0 first',
            'Wrap print() in quotes',
          ],
          correctIndex: 0,
          explanation: 'Guarding against empty collections prevents dividing by zero.',
          exerciseTitle: 'Build analyze_scores(scores)',
          instructions:
            'Implement analyze_scores(scores) taking a dictionary {name: score} and returning {"count": count, "average": round(avg, 1), "passed": passed_count} (passing is >= 70; empty dict returns {"count": 0, "average": 0.0, "passed": 0}).',
          language: 'python',
          starterCode: 'def analyze_scores(scores):\n    return {"count": 0, "average": 0.0, "passed": 0}\n',
          solutionCode: 'def analyze_scores(scores):\n    if not scores:\n        return {"count": 0, "average": 0.0, "passed": 0}\n    vals = list(scores.values())\n    passed = 0\n    for v in vals:\n        if v >= 70:\n            passed += 1\n    avg = round(sum(vals) / len(vals), 1)\n    return {"count": len(vals), "average": avg, "passed": passed}\n',
          hints: [
            'If not scores: return {"count": 0, "average": 0.0, "passed": 0}.',
            'Count values >= 70 for passed and divide sum(vals) / len(vals).',
            'Round average with round(..., 1).',
          ],
          simulatedOutput: '{"count": 3, "average": 81.7, "passed": 2}',
          testCases: [
            { id: 'py-3-2-t1', label: 'Summarizes mixed scores accurately', inputDescription: '{"Alex":90,"Maya":85,"Liam":70}', expectedOutput: '{"count":3,"average":81.7,"passed":3}', validationType: 'function_call', functionName: 'analyze_scores', args: [{ Alex: 90, Maya: 85, Liam: 70 }], expectedJson: { count: 3, average: 81.7, passed: 3 }, expectedValue: '{"count":3,"average":81.7,"passed":3}' },
            { id: 'py-3-2-t2', label: 'Counts failing scores below 70', inputDescription: '{"A":50,"B":90}', expectedOutput: '{"count":2,"average":70.0,"passed":1}', validationType: 'function_call', functionName: 'analyze_scores', args: [{ A: 50, B: 90 }], expectedJson: { count: 2, average: 70, passed: 1 }, expectedValue: '{"count":2,"average":70.0,"passed":1}' },
            { id: 'py-3-2-t3', label: 'Handles empty gradebook {}', inputDescription: '{}', expectedOutput: '{"count":0,"average":0.0,"passed":0}', validationType: 'function_call', functionName: 'analyze_scores', args: [{}], expectedJson: { count: 0, average: 0, passed: 0 }, expectedValue: '{"count":0,"average":0.0,"passed":0}' },
          ],
        }),
      ],
    },
  ],
};
