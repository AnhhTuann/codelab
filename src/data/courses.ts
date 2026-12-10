import type { Course } from '../types/codelab';

export const COURSES: Course[] = [
  {
    id: 'python-fundamentals',
    title: 'Python Fundamentals',
    shortDescription:
      'Build a strong foundation in variables, control flow, functions, and clean problem-solving with Python 3.',
    description:
      'Master Python from your first print statement to modular functions and data collections. Each lesson pairs concise conceptual explanations with interactive exercises and automated feedback.',
    category: 'Programming Fundamentals',
    difficulty: 'Beginner',
    instructor: {
      name: 'Maya Chen',
      role: 'Staff Curriculum Engineer',
    },
    estimatedHours: 6,
    lessonsCount: 6,
    popularityScore: 99,
    publishedAt: '2026-08-14',
    coverImage: '/src/assets/images/course_python_cover_1796875877433.jpg',
    coverTheme: 'indigo',
    primaryLanguage: 'python',
    objectives: [
      'Store and manipulate strings, numbers, and booleans using variables.',
      'Format dynamic output cleanly using Python f-strings.',
      'Control program execution with conditional branching and loops.',
      'Write reusable, well-structured functions with parameters and return values.',
    ],
    chapters: [
      {
        id: 'py-ch-1',
        title: 'Chapter 1: Getting Started & Variables',
        description: 'Understand how Python stores values in memory and formats output.',
        lessons: [
          {
            id: 'py-1-1',
            courseId: 'python-fundamentals',
            chapterId: 'py-ch-1',
            title: 'Your First Python Program',
            durationMinutes: 12,
            objectives: [
              'Use the print() function to write messages to the terminal.',
              'Distinguish between string literals and numeric values.',
            ],
            summary:
              'Every Python program begins by instructing the interpreter to evaluate expressions and display results.',
            sections: [
              {
                heading: 'Displaying Output with print()',
                body: 'In Python, the built-in print() function outputs text or computed values to the console. Text values are wrapped in single or double quotation marks and are known as strings.',
                codeExample: {
                  language: 'python',
                  filename: 'hello.py',
                  code: 'print("Welcome to CodeLab")\nprint(2026)',
                },
              },
              {
                heading: 'Combining Expressions',
                body: 'Python can evaluate arithmetic expressions directly inside print() before displaying the final result.',
                codeExample: {
                  language: 'python',
                  filename: 'math_intro.py',
                  code: 'print(12 + 8)\nprint(5 * 4)',
                },
              },
            ],
            knowledgeCheck: {
              question: 'Which statement outputs the text Hello World without raising a syntax error?',
              options: [
                'print("Hello World")',
                'print(Hello World)',
                'console.log("Hello World")',
                'echo "Hello World"',
              ],
              correctIndex: 0,
              explanation:
                'String literals in Python must be enclosed in matching single or double quotes inside print().',
            },
            exercise: {
              title: 'Print a Course Greeting',
              instructions:
                'Use print() to output the exact phrase "Hello, Python!" to the console.',
              language: 'python',
              starterCode: '# Write your print statement below\nprint("Replace me")\n',
              solutionCode: 'print("Hello, Python!")\n',
              hint: 'Pass "Hello, Python!" inside the parentheses of print(). Check capitalization and punctuation.',
              simulatedOutput: 'Hello, Python!',
              testCases: [
                {
                  id: 'py-1-1-t1',
                  label: 'Outputs exact greeting "Hello, Python!"',
                  inputDescription: 'stdout',
                  expectedOutput: 'Hello, Python!',
                  validationType: 'stdout_exact',
                  expectedValue: 'Hello, Python!',
                },
              ],
            },
          },
          {
            id: 'py-1-2',
            courseId: 'python-fundamentals',
            chapterId: 'py-ch-1',
            title: 'Variables & String Formatting',
            durationMinutes: 16,
            objectives: [
              'Assign descriptive variable names using snake_case.',
              'Interpolate variables into text using f-strings.',
              'Perform inline arithmetic with numeric variables.',
            ],
            summary:
              'Variables act as labeled references to values in memory so your code remains readable and easy to update.',
            diagramType: 'variables',
            sections: [
              {
                heading: 'Creating Variables',
                body: 'Use the assignment operator (=) to bind a variable name to a value. Python uses snake_case by convention for multi-word variable names such as course_title or lesson_count.',
                codeExample: {
                  language: 'python',
                  filename: 'variables.py',
                  code: 'course_name = "Python Fundamentals"\nlesson_count = 12\nis_published = True',
                },
              },
              {
                heading: 'Dynamic Text with f-strings',
                body: 'Prefix a string literal with f to embed variables or expressions inside curly braces {}. Python evaluates each expression and formats the final string cleanly.',
                codeExample: {
                  language: 'python',
                  filename: 'formatting.py',
                  code: 'learner = "Alex"\ncompleted = 8\nprint(f"{learner} completed {completed} lessons")',
                },
              },
            ],
            knowledgeCheck: {
              question: 'What does f"Total: {3 + 4}" evaluate to in Python?',
              options: ['Total: 7', 'Total: {3 + 4}', 'Total: 3 + 4', 'SyntaxError'],
              correctIndex: 0,
              explanation:
                'An f-string evaluates expressions inside curly braces at runtime, turning {3 + 4} into 7.',
            },
            exercise: {
              title: 'Format a Learner Summary',
              instructions:
                'Create a variable named language set to "Python" and a variable named lessons set to 12. Then print the message "Learning Python with 12 lessons" using an f-string.',
              language: 'python',
              starterCode:
                'language = "Python"\nlessons = 0\n\n# Print the formatted summary below\nprint(f"Learning {language} with {lessons} lessons")\n',
              solutionCode:
                'language = "Python"\nlessons = 12\nprint(f"Learning {language} with {lessons} lessons")\n',
              hint: 'Update lessons to 12 so the f-string prints "Learning Python with 12 lessons".',
              simulatedOutput: 'Learning Python with 12 lessons',
              testCases: [
                {
                  id: 'py-1-2-t1',
                  label: 'Assigns lessons = 12',
                  inputDescription: 'variable assignment',
                  expectedOutput: 'lessons = 12',
                  validationType: 'code_includes',
                  expectedValue: 'lessons = 12',
                },
                {
                  id: 'py-1-2-t2',
                  label: 'Outputs "Learning Python with 12 lessons"',
                  inputDescription: 'stdout',
                  expectedOutput: 'Learning Python with 12 lessons',
                  validationType: 'stdout_exact',
                  expectedValue: 'Learning Python with 12 lessons',
                },
              ],
            },
          },
        ],
      },
      {
        id: 'py-ch-2',
        title: 'Chapter 2: Loops & Functions',
        description: 'Automate repetitive tasks and organize reusable logic.',
        lessons: [
          {
            id: 'py-2-1',
            courseId: 'python-fundamentals',
            chapterId: 'py-ch-2',
            title: 'Counting with range() Loops',
            durationMinutes: 18,
            objectives: [
              'Iterate over numeric sequences using for ... in range().',
              'Understand zero-based indexing and exclusive upper bounds.',
            ],
            summary:
              'For-loops let you repeat a block of indented statements across a predictable range of numbers.',
            sections: [
              {
                heading: 'The range(start, stop) Function',
                body: 'range(1, 5) produces 1, 2, 3, and 4. Notice that the stop value (5) is excluded.',
                codeExample: {
                  language: 'python',
                  filename: 'loop.py',
                  code: 'for step in range(1, 4):\n  print(f"Step {step}")',
                },
              },
            ],
            knowledgeCheck: {
              question: 'How many numbers does range(1, 5) yield?',
              options: ['4 numbers (1, 2, 3, 4)', '5 numbers (1, 2, 3, 4, 5)', '3 numbers (1, 2, 3)', '4 numbers (0, 1, 2, 3)'],
              correctIndex: 0,
              explanation: 'range(start, stop) starts at 1 and stops right before 5.',
            },
            exercise: {
              title: 'Print Steps 1 Through 3',
              instructions:
                'Write a for-loop using range(1, 4) that prints each number on its own line.',
              language: 'python',
              starterCode: 'for i in range(1, 2):\n  print(i)\n',
              solutionCode: 'for i in range(1, 4):\n  print(i)\n',
              hint: 'Change range(1, 2) to range(1, 4) so the loop prints 1, 2, and 3.',
              simulatedOutput: '1\n2\n3',
              testCases: [
                {
                  id: 'py-2-1-t1',
                  label: 'Outputs 1, 2, 3 on separate lines',
                  inputDescription: 'stdout',
                  expectedOutput: '1\n2\n3',
                  validationType: 'stdout_exact',
                  expectedValue: '1\n2\n3',
                },
              ],
            },
          },
          {
            id: 'py-2-2',
            courseId: 'python-fundamentals',
            chapterId: 'py-ch-2',
            title: 'Defining Reusable Functions',
            durationMinutes: 20,
            objectives: [
              'Declare functions with def and accept input parameters.',
              'Return computed values back to callers.',
            ],
            summary:
              'Functions encapsulate logic into named units that can be tested independently and reused across files.',
            sections: [
              {
                heading: 'Anatomy of a Function',
                body: 'Use the def keyword followed by the function name, parentheses for parameters, and a colon. Always return values explicitly when the caller needs the result.',
                codeExample: {
                  language: 'python',
                  filename: 'functions.py',
                  code: 'def double(value):\n  return value * 2\n\nresult = double(7)',
                },
              },
            ],
            knowledgeCheck: {
              question: 'Which keyword sends a value back from a Python function?',
              options: ['return', 'yields', 'output', 'export'],
              correctIndex: 0,
              explanation: 'The return keyword exits the function and passes the computed value to the caller.',
            },
            exercise: {
              title: 'Build a calculate_area Function',
              instructions:
                'Define a function calculate_area(width, height) that returns the product of width and height.',
              language: 'python',
              starterCode: 'def calculate_area(width, height):\n  return 0\n',
              solutionCode: 'def calculate_area(width, height):\n  return width * height\n',
              hint: 'Multiply width and height inside the return statement.',
              simulatedOutput: 'calculate_area(5, 4) -> 20',
              testCases: [
                {
                  id: 'py-2-2-t1',
                  label: 'calculate_area(5, 4) returns 20',
                  inputDescription: 'width=5, height=4',
                  expectedOutput: '20',
                  validationType: 'js_eval',
                  expectedValue: '20',
                  evalExpression: 'calculate_area(5, 4)',
                },
                {
                  id: 'py-2-2-t2',
                  label: 'calculate_area(10, 3) returns 30',
                  inputDescription: 'width=10, height=3',
                  expectedOutput: '30',
                  validationType: 'js_eval',
                  expectedValue: '30',
                  evalExpression: 'calculate_area(10, 3)',
                },
              ],
            },
          },
        ],
      },
      {
        id: 'py-ch-3',
        title: 'Chapter 3: Lists & Dictionaries',
        description: 'Work with structured collections and key-value lookups.',
        lessons: [
          {
            id: 'py-3-1',
            courseId: 'python-fundamentals',
            chapterId: 'py-ch-3',
            title: 'Working with Lists',
            durationMinutes: 15,
            objectives: [
              'Store ordered collections in Python lists.',
              'Measure collection size with len().',
            ],
            summary: 'Lists hold ordered sequences of items that can grow or change dynamically.',
            sections: [
              {
                heading: 'Creating & Measuring Lists',
                body: 'Square brackets [] create a list. Pass any list to len() to retrieve the number of items inside it.',
                codeExample: {
                  language: 'python',
                  filename: 'lists.py',
                  code: 'topics = ["Variables", "Loops", "Functions"]\nprint(len(topics))',
                },
              },
            ],
            knowledgeCheck: {
              question: 'What does len(["a", "b", "c"]) return?',
              options: ['3', '2', '4', '1'],
              correctIndex: 0,
              explanation: 'len() returns the count of items in the list, which is 3.',
            },
            exercise: {
              title: 'Count Skills in a List',
              instructions:
                'Create a list skills with 3 strings ("Python", "SQL", "Git") and print len(skills).',
              language: 'python',
              starterCode: 'skills = ["Python"]\nprint(len(skills))\n',
              solutionCode: 'skills = ["Python", "SQL", "Git"]\nprint(len(skills))\n',
              hint: 'Add "SQL" and "Git" inside the skills list so len(skills) prints 3.',
              simulatedOutput: '3',
              testCases: [
                {
                  id: 'py-3-1-t1',
                  label: 'Prints 3 for list length',
                  inputDescription: 'stdout',
                  expectedOutput: '3',
                  validationType: 'stdout_exact',
                  expectedValue: '3',
                },
              ],
            },
          },
          {
            id: 'py-3-2',
            courseId: 'python-fundamentals',
            chapterId: 'py-ch-3',
            title: 'Dictionaries & Key Lookup',
            durationMinutes: 18,
            objectives: [
              'Represent structured records using key-value dictionaries.',
              'Format dictionary summaries cleanly.',
            ],
            summary: 'Dictionaries map unique keys to values, making record lookups fast and expressive.',
            sections: [
              {
                heading: 'Key-Value Mapping',
                body: 'Curly braces {} hold key-value pairs separated by colons.',
                codeExample: {
                  language: 'python',
                  filename: 'records.py',
                  code: 'track = "Backend"\nmodules = 6\nprint(f"{track}: {modules} modules")',
                },
              },
            ],
            knowledgeCheck: {
              question: 'Which data structure stores named key-value pairs in Python?',
              options: ['Dictionary (dict)', 'Tuple', 'Set', 'Integer'],
              correctIndex: 0,
              explanation: 'Python dictionaries store key-value associations for instant lookup by key.',
            },
            exercise: {
              title: 'Print a Course Record',
              instructions:
                'Set track = "Data Science" and hours = 5, then print "Data Science - 5 hours".',
              language: 'python',
              starterCode: 'track = "Web"\nhours = 5\nprint(f"{track} - {hours} hours")\n',
              solutionCode: 'track = "Data Science"\nhours = 5\nprint(f"{track} - {hours} hours")\n',
              hint: 'Update track to "Data Science".',
              simulatedOutput: 'Data Science - 5 hours',
              testCases: [
                {
                  id: 'py-3-2-t1',
                  label: 'Outputs "Data Science - 5 hours"',
                  inputDescription: 'stdout',
                  expectedOutput: 'Data Science - 5 hours',
                  validationType: 'stdout_exact',
                  expectedValue: 'Data Science - 5 hours',
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'html-css-essentials',
    title: 'HTML & CSS Essentials',
    shortDescription:
      'Structure semantic web pages and craft responsive layouts using Flexbox, Grid, and modern CSS tokens.',
    description:
      'Learn how browsers parse semantic HTML documents and apply CSS cascade, spacing, and layout rules to build crisp, accessible interfaces across desktop and mobile screens.',
    category: 'Web Development',
    difficulty: 'Beginner',
    instructor: {
      name: 'Elena Rostova',
      role: 'Principal UI Architect',
    },
    estimatedHours: 5,
    lessonsCount: 4,
    popularityScore: 95,
    publishedAt: '2026-07-22',
    coverImage: '/src/assets/images/course_frontend_cover_1796875877080.jpg',
    coverTheme: 'blue',
    primaryLanguage: 'html',
    objectives: [
      'Author accessible, semantic HTML5 page landmarks.',
      'Master the CSS Box Model (content, padding, border, margin).',
      'Design responsive cards and navigation with Flexbox and CSS Grid.',
    ],
    chapters: [
      {
        id: 'hc-ch-1',
        title: 'Chapter 1: Semantic Structure & Box Model',
        description: 'Lay down accessible markup and predictable spacing.',
        lessons: [
          {
            id: 'hc-1-1',
            courseId: 'html-css-essentials',
            chapterId: 'hc-ch-1',
            title: 'Semantic HTML Landmarks',
            durationMinutes: 14,
            objectives: [
              'Choose <header>, <main>, <nav>, and <article> over generic divs.',
              'Ensure screen readers and search engines understand page hierarchy.',
            ],
            summary:
              'Semantic tags communicate the purpose of each region on a web page to both browsers and assistive technologies.',
            sections: [
              {
                heading: 'Why Landmarks Matter',
                body: 'Replacing anonymous <div> wrappers with <main>, <section>, and <article> gives keyboard users and screen readers instant navigation shortcuts.',
                codeExample: {
                  language: 'html',
                  filename: 'index.html',
                  code: '<main>\n  <article>\n    <h1>Accessible Markup</h1>\n    <p>Clear structure improves usability.</p>\n  </article>\n</main>',
                },
              },
            ],
            knowledgeCheck: {
              question: 'Which HTML element identifies the primary unique content of a page?',
              options: ['<main>', '<div class="wrapper">', '<span>', '<section>'],
              correctIndex: 0,
              explanation: '<main> designates the dominant content area of the document body.',
            },
            exercise: {
              title: 'Build a Semantic Course Card',
              instructions:
                'Update the markup to wrap the heading and paragraph inside a <main> and <article> tag.',
              language: 'html',
              starterCode: '<div>\n  <h1>HTML & CSS</h1>\n  <p>Semantic web structure.</p>\n</div>\n',
              solutionCode:
                '<main>\n  <article>\n    <h1>HTML & CSS</h1>\n    <p>Semantic web structure.</p>\n  </article>\n</main>\n',
              hint: 'Replace <div> with <main> and nest an <article> around the <h1> and <p>.',
              simulatedOutput: 'Parsed <main> and <article> landmarks.',
              testCases: [
                {
                  id: 'hc-1-1-t1',
                  label: 'Includes <main> landmark',
                  inputDescription: 'HTML markup',
                  expectedOutput: '<main>',
                  validationType: 'code_includes',
                  expectedValue: '<main>',
                },
                {
                  id: 'hc-1-1-t2',
                  label: 'Includes <article> element',
                  inputDescription: 'HTML markup',
                  expectedOutput: '<article>',
                  validationType: 'code_includes',
                  expectedValue: '<article>',
                },
              ],
            },
          },
          {
            id: 'hc-1-2',
            courseId: 'html-css-essentials',
            chapterId: 'hc-ch-1',
            title: 'Mastering the CSS Box Model',
            durationMinutes: 18,
            objectives: [
              'Control internal spacing with padding and external spacing with margin.',
              'Apply box-sizing: border-box for predictable sizing.',
            ],
            summary:
              'Every rendered HTML element occupies a rectangular box composed of content, padding, border, and margin.',
            diagramType: 'box-model',
            sections: [
              {
                heading: 'Padding vs Margin',
                body: 'Padding adds breathing room inside the element border, while margin creates separation between adjacent sibling elements.',
                codeExample: {
                  language: 'html',
                  filename: 'card.html',
                  code: '<style>\n  .card {\n    padding: 24px;\n    border: 1px solid #e2e8f0;\n    border-radius: 12px;\n  }\n</style>',
                },
              },
            ],
            knowledgeCheck: {
              question: 'Which CSS property increases space between an element’s text and its border?',
              options: ['padding', 'margin', 'gap', 'outline'],
              correctIndex: 0,
              explanation: 'Padding creates internal space inside the element’s border.',
            },
            exercise: {
              title: 'Style a Balanced Card Container',
              instructions:
                'Add padding: 24px and border-radius: 12px inside the .card CSS rule.',
              language: 'html',
              starterCode: '<style>\n  .card {\n    border: 1px solid #e2e8f0;\n  }\n</style>\n<section class="card">Box Model</section>\n',
              solutionCode:
                '<style>\n  .card {\n    padding: 24px;\n    border: 1px solid #e2e8f0;\n    border-radius: 12px;\n  }\n</style>\n<section class="card">Box Model</section>\n',
              hint: 'Add both padding: 24px; and border-radius: 12px; inside .card { ... }.',
              simulatedOutput: 'Card layout validated with 24px padding and 12px radius.',
              testCases: [
                {
                  id: 'hc-1-2-t1',
                  label: 'Sets padding: 24px',
                  inputDescription: 'CSS rule',
                  expectedOutput: 'padding: 24px',
                  validationType: 'code_includes',
                  expectedValue: 'padding: 24px',
                },
                {
                  id: 'hc-1-2-t2',
                  label: 'Sets border-radius: 12px',
                  inputDescription: 'CSS rule',
                  expectedOutput: 'border-radius: 12px',
                  validationType: 'code_includes',
                  expectedValue: 'border-radius: 12px',
                },
              ],
            },
          },
        ],
      },
      {
        id: 'hc-ch-2',
        title: 'Chapter 2: Flexbox & Responsive Grids',
        description: 'Build fluid multi-column interfaces without brittle hacks.',
        lessons: [
          {
            id: 'hc-2-1',
            courseId: 'html-css-essentials',
            chapterId: 'hc-ch-2',
            title: 'Flexbox Alignment Patterns',
            durationMinutes: 16,
            objectives: [
              'Align navigation items cleanly with display: flex and justify-content.',
              'Use gap to keep spacing consistent without margin collapse.',
            ],
            summary: 'Flexbox excels at one-dimensional rows and columns such as toolbars and card headers.',
            sections: [
              {
                heading: 'Row Alignment',
                body: 'Apply display: flex alongside align-items: center and gap: 16px for crisp horizontal navigation bars.',
                codeExample: {
                  language: 'html',
                  filename: 'navbar.html',
                  code: '<style>\n  .nav {\n    display: flex;\n    align-items: center;\n    gap: 16px;\n  }\n</style>',
                },
              },
            ],
            knowledgeCheck: {
              question: 'Which property adds uniform spacing between flex items without extra margins?',
              options: ['gap', 'padding', 'float', 'order'],
              correctIndex: 0,
              explanation: 'The gap property inserts clean spacing strictly between flex or grid children.',
            },
            exercise: {
              title: 'Create a Flex Toolbar',
              instructions: 'Add display: flex and gap: 16px to the .toolbar class.',
              language: 'html',
              starterCode: '<style>\n  .toolbar {\n    align-items: center;\n  }\n</style>\n<nav class="toolbar"><a href="#">Home</a><a href="#">Courses</a></nav>\n',
              solutionCode:
                '<style>\n  .toolbar {\n    display: flex;\n    align-items: center;\n    gap: 16px;\n  }\n</style>\n<nav class="toolbar"><a href="#">Home</a><a href="#">Courses</a></nav>\n',
              hint: 'Add display: flex; and gap: 16px; inside .toolbar.',
              simulatedOutput: 'Flex toolbar validated.',
              testCases: [
                {
                  id: 'hc-2-1-t1',
                  label: 'Uses display: flex',
                  inputDescription: 'CSS rule',
                  expectedOutput: 'display: flex',
                  validationType: 'code_includes',
                  expectedValue: 'display: flex',
                },
                {
                  id: 'hc-2-1-t2',
                  label: 'Includes gap: 16px',
                  inputDescription: 'CSS rule',
                  expectedOutput: 'gap: 16px',
                  validationType: 'code_includes',
                  expectedValue: 'gap: 16px',
                },
              ],
            },
          },
          {
            id: 'hc-2-2',
            courseId: 'html-css-essentials',
            chapterId: 'hc-ch-2',
            title: 'CSS Grid Layouts',
            durationMinutes: 18,
            objectives: ['Define multi-column layouts using grid-template-columns.'],
            summary: 'CSS Grid provides two-dimensional layout control for course catalogs and dashboards.',
            sections: [
              {
                heading: 'Defining Columns',
                body: 'Use repeat(3, minmax(0, 1fr)) for balanced three-column grids.',
                codeExample: {
                  language: 'html',
                  filename: 'grid.html',
                  code: '<style>\n  .grid {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 24px;\n  }\n</style>',
                },
              },
            ],
            knowledgeCheck: {
              question: 'Which unit represents a fraction of available free space in CSS Grid?',
              options: ['fr', 'em', 'vw', 'pt'],
              correctIndex: 0,
              explanation: 'The fr (fractional) unit distributes available grid track space proportionally.',
            },
            exercise: {
              title: 'Build a Three-Column Grid',
              instructions: 'Add display: grid and grid-template-columns: repeat(3, 1fr) to .catalog.',
              language: 'html',
              starterCode: '<style>\n  .catalog {\n    gap: 20px;\n  }\n</style>\n<div class="catalog"><div>A</div><div>B</div><div>C</div></div>\n',
              solutionCode:
                '<style>\n  .catalog {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 20px;\n  }\n</style>\n<div class="catalog"><div>A</div><div>B</div><div>C</div></div>\n',
              hint: 'Add display: grid; and grid-template-columns: repeat(3, 1fr); to .catalog.',
              simulatedOutput: '3-column CSS Grid verified.',
              testCases: [
                {
                  id: 'hc-2-2-t1',
                  label: 'Uses display: grid',
                  inputDescription: 'CSS rule',
                  expectedOutput: 'display: grid',
                  validationType: 'code_includes',
                  expectedValue: 'display: grid',
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'javascript-mastery',
    title: 'JavaScript Mastery',
    shortDescription:
      'Deep dive into closures, array transformations, asynchronous promises, and modern ES2024 patterns.',
    description:
      'Go beyond basic syntax to understand JavaScript’s execution model, functional array pipelines (map, filter, reduce), and async/await error handling.',
    category: 'Frontend Development',
    difficulty: 'Intermediate',
    instructor: {
      name: 'David Park',
      role: 'Senior Frontend Engineer',
    },
    estimatedHours: 8,
    lessonsCount: 4,
    popularityScore: 97,
    publishedAt: '2026-09-10',
    coverTheme: 'amber',
    primaryLanguage: 'javascript',
    objectives: [
      'Transform arrays cleanly using map, filter, and reduce.',
      'Understand lexical scope and closures.',
      'Handle asynchronous operations reliably with async/await.',
    ],
    chapters: [
      {
        id: 'js-ch-1',
        title: 'Chapter 1: Functional Array Pipelines',
        description: 'Replace imperative loops with declarative transformations.',
        lessons: [
          {
            id: 'js-1-1',
            courseId: 'javascript-mastery',
            chapterId: 'js-ch-1',
            title: 'Filtering & Mapping Data',
            durationMinutes: 20,
            objectives: [
              'Filter arrays without mutating the original dataset.',
              'Chain filter() and map() for concise data transformation.',
            ],
            summary:
              'Array methods like filter() and map() return brand-new arrays, preventing unintended side effects.',
            sections: [
              {
                heading: 'Immutable Transformations',
                body: 'Instead of pushing items into a temporary array inside a for-loop, compose filter() and map() to express what data you want.',
                codeExample: {
                  language: 'javascript',
                  filename: 'pipeline.js',
                  code: 'const scores = [65, 88, 92, 74];\nconst passing = scores.filter((s) => s >= 80);\nconsole.log(passing);',
                },
              },
            ],
            knowledgeCheck: {
              question: 'What does [1, 2, 3].map((n) => n * 2) return?',
              options: ['[2, 4, 6]', '[1, 2, 3]', '6', 'undefined'],
              correctIndex: 0,
              explanation: 'map() invokes the callback on every item and builds a new array of transformed values.',
            },
            exercise: {
              title: 'Double Even Numbers',
              instructions:
                'Implement doubleEvens(nums) so it filters even numbers (n % 2 === 0) and multiplies each by 2.',
              language: 'javascript',
              starterCode:
                'function doubleEvens(nums) {\n  return nums;\n}\n\nconsole.log(doubleEvens([1, 2, 3, 4]));\n',
              solutionCode:
                'function doubleEvens(nums) {\n  return nums.filter((n) => n % 2 === 0).map((n) => n * 2);\n}\n\nconsole.log(doubleEvens([1, 2, 3, 4]));\n',
              hint: 'Chain .filter((n) => n % 2 === 0).map((n) => n * 2) on nums.',
              simulatedOutput: '[4,8]',
              testCases: [
                {
                  id: 'js-1-1-t1',
                  label: 'doubleEvens([1, 2, 3, 4]) returns [4, 8]',
                  inputDescription: '[1, 2, 3, 4]',
                  expectedOutput: '[4,8]',
                  validationType: 'js_eval',
                  expectedValue: '[4,8]',
                  evalExpression: 'doubleEvens([1, 2, 3, 4])',
                },
                {
                  id: 'js-1-1-t2',
                  label: 'doubleEvens([5, 6, 8]) returns [12, 16]',
                  inputDescription: '[5, 6, 8]',
                  expectedOutput: '[12,16]',
                  validationType: 'js_eval',
                  expectedValue: '[12,16]',
                  evalExpression: 'doubleEvens([5, 6, 8])',
                },
              ],
            },
          },
          {
            id: 'js-1-2',
            courseId: 'javascript-mastery',
            chapterId: 'js-ch-1',
            title: 'Aggregating with reduce()',
            durationMinutes: 22,
            objectives: ['Summarize arrays into a single total or object with reduce().'],
            summary: 'reduce() folds an array down to one accumulated value.',
            sections: [
              {
                heading: 'Accumulator Pattern',
                body: 'Provide an initial value (like 0) as the second argument to reduce() so empty arrays never throw.',
                codeExample: {
                  language: 'javascript',
                  filename: 'reduce.js',
                  code: 'const durations = [15, 20, 10];\nconst total = durations.reduce((acc, mins) => acc + mins, 0);\nconsole.log(total);',
                },
              },
            ],
            knowledgeCheck: {
              question: 'Why pass 0 as the second argument to array.reduce((sum, n) => sum + n, 0)?',
              options: [
                'It sets the starting accumulator value and safely handles empty arrays.',
                'It skips the first array index.',
                'It sorts the array numerically first.',
                'It limits execution to 0 iterations.',
              ],
              correctIndex: 0,
              explanation: 'Providing an initial value guarantees a predictable starting type even when the array is empty.',
            },
            exercise: {
              title: 'Sum Total Study Minutes',
              instructions: 'Implement totalMinutes(sessions) using reduce() to return the sum of all numbers.',
              language: 'javascript',
              starterCode:
                'function totalMinutes(sessions) {\n  return 0;\n}\n\nconsole.log(totalMinutes([15, 25, 20]));\n',
              solutionCode:
                'function totalMinutes(sessions) {\n  return sessions.reduce((sum, m) => sum + m, 0);\n}\n\nconsole.log(totalMinutes([15, 25, 20]));\n',
              hint: 'Use sessions.reduce((sum, m) => sum + m, 0).',
              simulatedOutput: '60',
              testCases: [
                {
                  id: 'js-1-2-t1',
                  label: 'totalMinutes([15, 25, 20]) returns 60',
                  inputDescription: '[15, 25, 20]',
                  expectedOutput: '60',
                  validationType: 'js_eval',
                  expectedValue: '60',
                  evalExpression: 'totalMinutes([15, 25, 20])',
                },
                {
                  id: 'js-1-2-t2',
                  label: 'totalMinutes([]) returns 0',
                  inputDescription: '[]',
                  expectedOutput: '0',
                  validationType: 'js_eval',
                  expectedValue: '0',
                  evalExpression: 'totalMinutes([])',
                },
              ],
            },
          },
        ],
      },
      {
        id: 'js-ch-2',
        title: 'Chapter 2: Closures & Async Execution',
        description: 'Understand lexical environments and the browser event loop.',
        lessons: [
          {
            id: 'js-2-1',
            courseId: 'javascript-mastery',
            chapterId: 'js-ch-2',
            title: 'Lexical Scope & Closures',
            durationMinutes: 20,
            objectives: ['Build factory functions that preserve private state via closures.'],
            summary: 'A closure lets an inner function retain access to outer variables long after the outer function returns.',
            diagramType: 'event-loop',
            sections: [
              {
                heading: 'State Encapsulation',
                body: 'Closures power React hooks, counters, and memoized utilities without exposing internal state.',
                codeExample: {
                  language: 'javascript',
                  filename: 'closure.js',
                  code: 'function createCounter(start = 0) {\n  let count = start;\n  return () => ++count;\n}',
                },
              },
            ],
            knowledgeCheck: {
              question: 'What enables an inner function to remember variables from its parent scope?',
              options: ['Lexical closure', 'Hoisting', 'Prototype chain', 'Strict mode'],
              correctIndex: 0,
              explanation: 'JavaScript functions close over their surrounding lexical environment.',
            },
            exercise: {
              title: 'Create a Multiplier Factory',
              instructions:
                'Implement makeMultiplier(factor) so it returns a function that multiplies its input x by factor.',
              language: 'javascript',
              starterCode:
                'function makeMultiplier(factor) {\n  return (x) => x;\n}\n\nconst triple = makeMultiplier(3);\nconsole.log(triple(5));\n',
              solutionCode:
                'function makeMultiplier(factor) {\n  return (x) => x * factor;\n}\n\nconst triple = makeMultiplier(3);\nconsole.log(triple(5));\n',
              hint: 'Return (x) => x * factor.',
              simulatedOutput: '15',
              testCases: [
                {
                  id: 'js-2-1-t1',
                  label: 'makeMultiplier(3)(5) returns 15',
                  inputDescription: 'factor=3, x=5',
                  expectedOutput: '15',
                  validationType: 'js_eval',
                  expectedValue: '15',
                  evalExpression: 'makeMultiplier(3)(5)',
                },
              ],
            },
          },
          {
            id: 'js-2-2',
            courseId: 'javascript-mastery',
            chapterId: 'js-ch-2',
            title: 'Async Patterns & Error Handling',
            durationMinutes: 18,
            objectives: ['Format clean try/catch blocks around asynchronous code.'],
            summary: 'Graceful error handling keeps applications responsive when network requests fail.',
            sections: [
              {
                heading: 'Safe Parsing Helper',
                body: 'Wrap risky operations such as JSON.parse inside try/catch blocks and return predictable fallback values.',
                codeExample: {
                  language: 'javascript',
                  filename: 'safeJson.js',
                  code: 'function safeParse(str) {\n  try {\n    return JSON.parse(str);\n  } catch {\n    return null;\n  }\n}',
                },
              },
            ],
            knowledgeCheck: {
              question: 'Which statement handles rejected promises inside an async function?',
              options: ['try / catch', 'switch / case', 'break / continue', 'typeof'],
              correctIndex: 0,
              explanation: 'try/catch intercepts both synchronous throws and awaited promise rejections.',
            },
            exercise: {
              title: 'Safe JSON Parser',
              instructions: 'Implement safeParse(raw) so invalid JSON returns null instead of throwing.',
              language: 'javascript',
              starterCode:
                'function safeParse(raw) {\n  return JSON.parse(raw);\n}\n\nconsole.log(safeParse(\'{"ok":true}\'));\n',
              solutionCode:
                'function safeParse(raw) {\n  try {\n    return JSON.parse(raw);\n  } catch {\n    return null;\n  }\n}\n\nconsole.log(safeParse(\'{"ok":true}\'));\n',
              hint: 'Wrap JSON.parse(raw) in try { ... } catch { return null; }.',
              simulatedOutput: '{"ok":true}',
              testCases: [
                {
                  id: 'js-2-2-t1',
                  label: 'Parses valid JSON object',
                  inputDescription: '\'{"ok":true}\'',
                  expectedOutput: '{"ok":true}',
                  validationType: 'js_eval',
                  expectedValue: '{"ok":true}',
                  evalExpression: 'safeParse(\'{"ok":true}\')',
                },
                {
                  id: 'js-2-2-t2',
                  label: 'Returns null on invalid JSON',
                  inputDescription: '"{broken"',
                  expectedOutput: 'null',
                  validationType: 'js_eval',
                  expectedValue: 'null',
                  evalExpression: 'safeParse("{broken")',
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'typescript-fundamentals',
    title: 'TypeScript Fundamentals',
    shortDescription:
      'Add compile-time type safety to JavaScript with interfaces, union types, and generics.',
    description:
      'Catch bugs before code ever reaches production. Learn TypeScript primitives, object interfaces, discriminated unions, and type narrowing.',
    category: 'Programming Fundamentals',
    difficulty: 'Intermediate',
    instructor: {
      name: 'Maya Chen',
      role: 'Staff Curriculum Engineer',
    },
    estimatedHours: 5.5,
    lessonsCount: 3,
    popularityScore: 93,
    publishedAt: '2026-10-02',
    coverTheme: 'blue',
    primaryLanguage: 'typescript',
    objectives: [
      'Annotate function parameters and return types accurately.',
      'Model structured entities with TypeScript interfaces.',
      'Narrow union types safely at runtime.',
    ],
    chapters: [
      {
        id: 'ts-ch-1',
        title: 'Chapter 1: Static Types & Interfaces',
        description: 'Establish clear contracts between functions and components.',
        lessons: [
          {
            id: 'ts-1-1',
            courseId: 'typescript-fundamentals',
            chapterId: 'ts-ch-1',
            title: 'Typed Functions & Interfaces',
            durationMinutes: 18,
            objectives: ['Define typed parameters and return annotations in TypeScript.'],
            summary: 'Type annotations act as living documentation verified by the compiler.',
            sections: [
              {
                heading: 'Parameter & Return Types',
                body: 'Append : type after parameter names and after the closing parenthesis of a function signature.',
                codeExample: {
                  language: 'typescript',
                  filename: 'greeter.ts',
                  code: 'function formatProgress(done: number, total: number): string {\n  return `${done}/${total}`;\n}',
                },
              },
            ],
            knowledgeCheck: {
              question: 'When does TypeScript perform type checking?',
              options: [
                'At compile time before the code runs',
                'Only inside browser DevTools',
                'After deploying to production',
                'Only on JSON files',
              ],
              correctIndex: 0,
              explanation: 'TypeScript verifies types statically at compile time and emits clean JavaScript.',
            },
            exercise: {
              title: 'Write a Typed Greeting Function',
              instructions:
                'Implement greetUser(name: string): string so it returns "Hello, <name>!".',
              language: 'typescript',
              starterCode:
                'function greetUser(name: string): string {\n  return name;\n}\n\nconsole.log(greetUser("Alex"));\n',
              solutionCode:
                'function greetUser(name: string): string {\n  return `Hello, ${name}!`;\n}\n\nconsole.log(greetUser("Alex"));\n',
              hint: 'Return `Hello, ${name}!` from greetUser.',
              simulatedOutput: 'Hello, Alex!',
              testCases: [
                {
                  id: 'ts-1-1-t1',
                  label: 'greetUser("Alex") returns "Hello, Alex!"',
                  inputDescription: '"Alex"',
                  expectedOutput: 'Hello, Alex!',
                  validationType: 'js_eval',
                  expectedValue: 'Hello, Alex!',
                  evalExpression: 'greetUser("Alex")',
                },
              ],
            },
          },
          {
            id: 'ts-1-2',
            courseId: 'typescript-fundamentals',
            chapterId: 'ts-ch-1',
            title: 'Interfaces for Domain Models',
            durationMinutes: 20,
            objectives: ['Describe object shapes using interface declarations.'],
            summary: 'Interfaces define reusable contracts for data fetched from APIs or stored in state.',
            sections: [
              {
                heading: 'Defining an Interface',
                body: 'Interfaces describe required properties and optional fields marked with ?.',
                codeExample: {
                  language: 'typescript',
                  filename: 'course.ts',
                  code: 'interface CourseSummary {\n  title: string;\n  lessons: number;\n}',
                },
              },
            ],
            knowledgeCheck: {
              question: 'How do you mark a property as optional inside a TypeScript interface?',
              options: ['Append ? after the property name', 'Prefix with ~', 'Wrap in brackets []', 'Use the maybe keyword'],
              correctIndex: 0,
              explanation: 'Adding ? (e.g., subtitle?: string) tells TypeScript the property may be undefined.',
            },
            exercise: {
              title: 'Format a Typed Course Label',
              instructions:
                'Define interface CourseInfo { title: string; hours: number; } and implement formatCourse(c: CourseInfo): string to return "<title> (<hours>h)".',
              language: 'typescript',
              starterCode:
                'interface CourseInfo {\n  title: string;\n  hours: number;\n}\n\nfunction formatCourse(c: CourseInfo): string {\n  return c.title;\n}\n\nconsole.log(formatCourse({ title: "TypeScript", hours: 5 }));\n',
              solutionCode:
                'interface CourseInfo {\n  title: string;\n  hours: number;\n}\n\nfunction formatCourse(c: CourseInfo): string {\n  return `${c.title} (${c.hours}h)`;\n}\n\nconsole.log(formatCourse({ title: "TypeScript", hours: 5 }));\n',
              hint: 'Return `${c.title} (${c.hours}h)`.',
              simulatedOutput: 'TypeScript (5h)',
              testCases: [
                {
                  id: 'ts-1-2-t1',
                  label: 'formatCourse returns "TypeScript (5h)"',
                  inputDescription: '{ title: "TypeScript", hours: 5 }',
                  expectedOutput: 'TypeScript (5h)',
                  validationType: 'stdout_exact',
                  expectedValue: 'TypeScript (5h)',
                },
              ],
            },
          },
          {
            id: 'ts-1-3',
            courseId: 'typescript-fundamentals',
            chapterId: 'ts-ch-1',
            title: 'Union Types & Narrowing',
            durationMinutes: 18,
            objectives: ['Combine multiple allowed types with | and narrow with typeof.'],
            summary: 'Union types let a parameter accept distinct types safely when paired with runtime checks.',
            sections: [
              {
                heading: 'Narrowing with typeof',
                body: 'Checking typeof value === "number" allows TypeScript to confirm numeric operations are safe inside that branch.',
                codeExample: {
                  language: 'typescript',
                  filename: 'narrowing.ts',
                  code: 'function formatId(id: string | number): string {\n  return typeof id === "number" ? `#${id}` : id;\n}',
                },
              },
            ],
            knowledgeCheck: {
              question: 'Which operator creates a union type in TypeScript?',
              options: ['| (pipe)', '& (ampersand)', '&&', '::'],
              correctIndex: 0,
              explanation: 'The pipe operator | expresses a value that can be one of several types.',
            },
            exercise: {
              title: 'Normalize Score Input',
              instructions: 'Implement normalizeScore(val: number | string): number so strings are parsed with Number(val).',
              language: 'typescript',
              starterCode:
                'function normalizeScore(val: number | string): number {\n  return 0;\n}\n\nconsole.log(normalizeScore("95"));\n',
              solutionCode:
                'function normalizeScore(val: number | string): number {\n  return typeof val === "number" ? val : Number(val);\n}\n\nconsole.log(normalizeScore("95"));\n',
              hint: 'Check typeof val === "number" ? val : Number(val).',
              simulatedOutput: '95',
              testCases: [
                {
                  id: 'ts-1-3-t1',
                  label: 'normalizeScore("95") returns 95',
                  inputDescription: '"95"',
                  expectedOutput: '95',
                  validationType: 'stdout_exact',
                  expectedValue: '95',
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'react-development',
    title: 'React Development',
    shortDescription:
      'Build composable user interfaces with functional components, props, hooks, and predictable state.',
    description:
      'Design scalable React applications using component composition, useState, useEffect, and clean unidirectional data flow.',
    category: 'Frontend Development',
    difficulty: 'Intermediate',
    instructor: {
      name: 'Elena Rostova',
      role: 'Principal UI Architect',
    },
    estimatedHours: 7.5,
    lessonsCount: 3,
    popularityScore: 96,
    publishedAt: '2026-09-25',
    coverTheme: 'indigo',
    primaryLanguage: 'javascript',
    objectives: [
      'Split interfaces into focused, reusable React components.',
      'Manage local state and derived values cleanly with hooks.',
      'Render lists efficiently with stable key props.',
    ],
    chapters: [
      {
        id: 'rc-ch-1',
        title: 'Chapter 1: Components & State',
        description: 'Think in components and unidirectional data flow.',
        lessons: [
          {
            id: 'rc-1-1',
            courseId: 'react-development',
            chapterId: 'rc-ch-1',
            title: 'Component Composition & Props',
            durationMinutes: 18,
            objectives: ['Pass data down cleanly via props and children.'],
            summary: 'React UIs are trees of pure functions mapping props and state into DOM nodes.',
            diagramType: 'component-tree',
            sections: [
              {
                heading: 'Designing Small Components',
                body: 'Keep presentation components focused on rendering data received through props so they remain easy to test and reuse across pages.',
                codeExample: {
                  language: 'javascript',
                  filename: 'CourseRow.js',
                  code: 'function renderLabel(title, count) {\n  return `${title} (${count} lessons)`;\n}\nconsole.log(renderLabel("React", 12));',
                },
              },
            ],
            knowledgeCheck: {
              question: 'How does data flow in standard React component trees?',
              options: [
                'Top-down from parent to child via props',
                'Bottom-up automatically through CSS',
                'Through global DOM queries',
                'Only via localStorage',
              ],
              correctIndex: 0,
              explanation: 'React enforces one-way data flow from parent components down through props.',
            },
            exercise: {
              title: 'Format Component Props Summary',
              instructions:
                'Implement summarizeProps({ title, completed }) to return "<title>: Completed" when completed is true, or "<title>: In Progress" otherwise.',
              language: 'javascript',
              starterCode:
                'function summarizeProps(props) {\n  return props.title;\n}\n\nconsole.log(summarizeProps({ title: "Hooks", completed: true }));\n',
              solutionCode:
                'function summarizeProps(props) {\n  return `${props.title}: ${props.completed ? "Completed" : "In Progress"}`;\n}\n\nconsole.log(summarizeProps({ title: "Hooks", completed: true }));\n',
              hint: 'Use a ternary expression checking props.completed.',
              simulatedOutput: 'Hooks: Completed',
              testCases: [
                {
                  id: 'rc-1-1-t1',
                  label: 'Completed lesson formats properly',
                  inputDescription: '{ title: "Hooks", completed: true }',
                  expectedOutput: 'Hooks: Completed',
                  validationType: 'js_eval',
                  expectedValue: 'Hooks: Completed',
                  evalExpression: 'summarizeProps({ title: "Hooks", completed: true })',
                },
                {
                  id: 'rc-1-1-t2',
                  label: 'In-progress lesson formats properly',
                  inputDescription: '{ title: "State", completed: false }',
                  expectedOutput: 'State: In Progress',
                  validationType: 'js_eval',
                  expectedValue: 'State: In Progress',
                  evalExpression: 'summarizeProps({ title: "State", completed: false })',
                },
              ],
            },
          },
          {
            id: 'rc-1-2',
            courseId: 'react-development',
            chapterId: 'rc-ch-1',
            title: 'Immutable State Updates',
            durationMinutes: 20,
            objectives: ['Update arrays in state without mutating existing references.'],
            summary: 'React detects state changes by reference equality, making immutable updates essential.',
            sections: [
              {
                heading: 'Adding & Removing Items Immutably',
                body: 'Use spread syntax [...items, newItem] or filter() rather than push() or splice().',
                codeExample: {
                  language: 'javascript',
                  filename: 'stateUpdate.js',
                  code: 'const toggleId = (list, id) =>\n  list.includes(id) ? list.filter((x) => x !== id) : [...list, id];',
                },
              },
            ],
            knowledgeCheck: {
              question: 'Why should you avoid calling array.push() directly on React state arrays?',
              options: [
                'It mutates the same array reference, so React may skip re-rendering.',
                'push() only accepts numbers.',
                'push() deletes the last item automatically.',
                'React forbids arrays in state.',
              ],
              correctIndex: 0,
              explanation: 'Mutating the existing reference prevents React’s shallow reference check from detecting a change.',
            },
            exercise: {
              title: 'Toggle Completed Lesson ID',
              instructions: 'Implement toggleLesson(ids, id) returning a new array with id added or removed.',
              language: 'javascript',
              starterCode:
                'function toggleLesson(ids, id) {\n  return ids;\n}\n\nconsole.log(toggleLesson(["l1"], "l2"));\n',
              solutionCode:
                'function toggleLesson(ids, id) {\n  return ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];\n}\n\nconsole.log(toggleLesson(["l1"], "l2"));\n',
              hint: 'Check ids.includes(id). If true filter it out; otherwise return [...ids, id].',
              simulatedOutput: '["l1","l2"]',
              testCases: [
                {
                  id: 'rc-1-2-t1',
                  label: 'Adds missing ID immutably',
                  inputDescription: '["l1"], "l2"',
                  expectedOutput: '["l1","l2"]',
                  validationType: 'js_eval',
                  expectedValue: '["l1","l2"]',
                  evalExpression: 'toggleLesson(["l1"], "l2")',
                },
                {
                  id: 'rc-1-2-t2',
                  label: 'Removes existing ID immutably',
                  inputDescription: '["l1", "l2"], "l1"',
                  expectedOutput: '["l2"]',
                  validationType: 'js_eval',
                  expectedValue: '["l2"]',
                  evalExpression: 'toggleLesson(["l1", "l2"], "l1")',
                },
              ],
            },
          },
          {
            id: 'rc-1-3',
            courseId: 'react-development',
            chapterId: 'rc-ch-1',
            title: 'Derived State Without Redundancy',
            durationMinutes: 16,
            objectives: ['Compute counts and totals during render instead of duplicating state.'],
            summary: 'Computing derived values directly from source state keeps your UI consistent.',
            sections: [
              {
                heading: 'Avoid Sync Bugs',
                body: 'If you store lessons and completedIds, calculate percentage on the fly instead of storing a third percentage state variable.',
                codeExample: {
                  language: 'javascript',
                  filename: 'derived.js',
                  code: 'const pct = (done, total) => total === 0 ? 0 : Math.round((done / total) * 100);',
                },
              },
            ],
            knowledgeCheck: {
              question: 'What is the recommended way to handle values computed directly from existing state?',
              options: [
                'Calculate them directly during render',
                'Store a duplicate useState copy and sync with useEffect',
                'Save them in window globals',
                'Recalculate only on page reload',
              ],
              correctIndex: 0,
              explanation: 'Deriving values inline avoids synchronization bugs and unnecessary extra renders.',
            },
            exercise: {
              title: 'Compute Completion Percentage',
              instructions: 'Implement getProgress(done, total) returning rounded percentage 0-100.',
              language: 'javascript',
              starterCode:
                'function getProgress(done, total) {\n  return 0;\n}\n\nconsole.log(getProgress(3, 4));\n',
              solutionCode:
                'function getProgress(done, total) {\n  return total === 0 ? 0 : Math.round((done / total) * 100);\n}\n\nconsole.log(getProgress(3, 4));\n',
              hint: 'Handle total === 0 first, then return Math.round((done / total) * 100).',
              simulatedOutput: '75',
              testCases: [
                {
                  id: 'rc-1-3-t1',
                  label: 'getProgress(3, 4) returns 75',
                  inputDescription: '3, 4',
                  expectedOutput: '75',
                  validationType: 'js_eval',
                  expectedValue: '75',
                  evalExpression: 'getProgress(3, 4)',
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'nextjs-full-stack',
    title: 'Next.js Full Stack',
    shortDescription:
      'Architect server-rendered routes, API handlers, and resilient data workflows with Next.js App Router.',
    description:
      'Master Server Components, route handlers, caching strategies, and database-backed mutations for modern production web applications.',
    category: 'Backend Development',
    difficulty: 'Advanced',
    instructor: {
      name: 'Liam Brooks',
      role: 'Principal Systems Engineer',
    },
    estimatedHours: 9,
    lessonsCount: 3,
    popularityScore: 91,
    publishedAt: '2026-11-04',
    coverImage: '/src/assets/images/course_fullstack_cover_1796875877500.jpg',
    coverTheme: 'slate',
    primaryLanguage: 'typescript',
    objectives: [
      'Separate Server Components from interactive Client Components.',
      'Validate incoming API route payloads cleanly.',
      'Design resilient full-stack error boundaries.',
    ],
    chapters: [
      {
        id: 'nx-ch-1',
        title: 'Chapter 1: App Router & API Handlers',
        description: 'Build fast server boundaries and validated endpoints.',
        lessons: [
          {
            id: 'nx-1-1',
            courseId: 'nextjs-full-stack',
            chapterId: 'nx-ch-1',
            title: 'Server vs Client Boundaries',
            durationMinutes: 22,
            objectives: ['Identify when a component needs "use client" versus server execution.'],
            summary: 'Keeping heavy dependencies and data fetching on the server slashes client bundle size.',
            sections: [
              {
                heading: 'Default Server Components',
                body: 'In Next.js App Router, components default to Server Components. Add "use client" only at interactive leaves requiring event listeners or browser hooks.',
                codeExample: {
                  language: 'typescript',
                  filename: 'routeHelper.ts',
                  code: 'function buildRouteUrl(courseId: string, lessonId: string): string {\n  return `/learn/${courseId}/${lessonId}`;\n}',
                },
              },
            ],
            knowledgeCheck: {
              question: 'Which components in Next.js App Router require the "use client" directive?',
              options: [
                'Components using useState, useEffect, or interactive event handlers',
                'Every component in the application',
                'Database query helpers',
                'Static markdown pages',
              ],
              correctIndex: 0,
              explanation: 'Only interactive client leaves that use hooks or browser APIs need "use client".',
            },
            exercise: {
              title: 'Construct Dynamic Route Path',
              instructions: 'Implement buildLessonPath(courseId: string, lessonId: string): string returning "/learn/<courseId>/<lessonId>".',
              language: 'typescript',
              starterCode:
                'function buildLessonPath(courseId: string, lessonId: string): string {\n  return "/";\n}\n\nconsole.log(buildLessonPath("py", "1"));\n',
              solutionCode:
                'function buildLessonPath(courseId: string, lessonId: string): string {\n  return `/learn/${courseId}/${lessonId}`;\n}\n\nconsole.log(buildLessonPath("py", "1"));\n',
              hint: 'Return `/learn/${courseId}/${lessonId}`.',
              simulatedOutput: '/learn/py/1',
              testCases: [
                {
                  id: 'nx-1-1-t1',
                  label: 'Formats /learn/py/1',
                  inputDescription: '"py", "1"',
                  expectedOutput: '/learn/py/1',
                  validationType: 'stdout_exact',
                  expectedValue: '/learn/py/1',
                },
              ],
            },
          },
          {
            id: 'nx-1-2',
            courseId: 'nextjs-full-stack',
            chapterId: 'nx-ch-1',
            title: 'Validating API Payloads',
            durationMinutes: 24,
            objectives: ['Validate request bodies before mutating backend state.'],
            summary: 'Never trust client input blindly; validate required fields and types at the API boundary.',
            sections: [
              {
                heading: 'Schema Validation',
                body: 'Check required strings and return HTTP 400 errors immediately when fields are missing.',
                codeExample: {
                  language: 'typescript',
                  filename: 'validate.ts',
                  code: 'function isValidTitle(title: string): boolean {\n  return title.trim().length >= 3;\n}',
                },
              },
            ],
            knowledgeCheck: {
              question: 'Which HTTP status code best represents an invalid JSON request payload from a client?',
              options: ['400 Bad Request', '200 OK', '301 Moved Permanently', '502 Bad Gateway'],
              correctIndex: 0,
              explanation: '400 Bad Request communicates that the client sent malformed or invalid parameters.',
            },
            exercise: {
              title: 'Validate Enrollment Request',
              instructions: 'Implement validateCourseId(id: string): boolean returning true only when trimmed length > 0.',
              language: 'typescript',
              starterCode:
                'function validateCourseId(id: string): boolean {\n  return false;\n}\n\nconsole.log(validateCourseId("react-dev"));\n',
              solutionCode:
                'function validateCourseId(id: string): boolean {\n  return id.trim().length > 0;\n}\n\nconsole.log(validateCourseId("react-dev"));\n',
              hint: 'Return id.trim().length > 0.',
              simulatedOutput: 'true',
              testCases: [
                {
                  id: 'nx-1-2-t1',
                  label: 'Accepts non-empty course ID',
                  inputDescription: '"react-dev"',
                  expectedOutput: 'true',
                  validationType: 'stdout_exact',
                  expectedValue: 'true',
                },
              ],
            },
          },
          {
            id: 'nx-1-3',
            courseId: 'nextjs-full-stack',
            chapterId: 'nx-ch-1',
            title: 'API Response Formatting',
            durationMinutes: 18,
            objectives: ['Return consistent JSON response envelopes.'],
            summary: 'Consistent response shapes simplify error handling on the frontend.',
            sections: [
              {
                heading: 'Uniform Envelopes',
                body: 'Wrap data or error messages consistently across route handlers.',
                codeExample: {
                  language: 'typescript',
                  filename: 'response.ts',
                  code: 'function okResponse(count: number): string {\n  return JSON.stringify({ ok: true, count });\n}',
                },
              },
            ],
            knowledgeCheck: {
              question: 'Why standardize API JSON response envelopes across routes?',
              options: [
                'Frontend clients can parse data and error states predictably.',
                'Browsers require every response to include count.',
                'It disables CORS checks.',
                'It bypasses TLS.',
              ],
              correctIndex: 0,
              explanation: 'Predictable shapes let shared fetch wrappers handle errors uniformly.',
            },
            exercise: {
              title: 'Build Status Payload',
              instructions: 'Implement statusJson(status: string): string returning JSON.stringify({ status }).',
              language: 'typescript',
              starterCode:
                'function statusJson(status: string): string {\n  return "";\n}\n\nconsole.log(statusJson("enrolled"));\n',
              solutionCode:
                'function statusJson(status: string): string {\n  return JSON.stringify({ status });\n}\n\nconsole.log(statusJson("enrolled"));\n',
              hint: 'Return JSON.stringify({ status }).',
              simulatedOutput: '{"status":"enrolled"}',
              testCases: [
                {
                  id: 'nx-1-3-t1',
                  label: 'Outputs JSON payload',
                  inputDescription: '"enrolled"',
                  expectedOutput: '{"status":"enrolled"}',
                  validationType: 'stdout_exact',
                  expectedValue: '{"status":"enrolled"}',
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'git-github',
    title: 'Git & GitHub',
    shortDescription:
      'Collaborate confidently with branches, commits, pull requests, and clean merge workflows.',
    description:
      'Understand version control from first principles: staging snapshots, branching cleanly for features, resolving merge conflicts, and reviewing pull requests.',
    category: 'Computer Science',
    difficulty: 'Beginner',
    instructor: {
      name: 'Liam Brooks',
      role: 'Principal Systems Engineer',
    },
    estimatedHours: 3.5,
    lessonsCount: 2,
    popularityScore: 89,
    publishedAt: '2026-06-18',
    coverTheme: 'slate',
    primaryLanguage: 'javascript',
    objectives: [
      'Stage and commit logical snapshots with clear commit messages.',
      'Create feature branches and open clean pull requests.',
    ],
    chapters: [
      {
        id: 'git-ch-1',
        title: 'Chapter 1: Version Control Essentials',
        description: 'Track code history safely and collaborate without overwriting teammates’ work.',
        lessons: [
          {
            id: 'git-1-1',
            courseId: 'git-github',
            chapterId: 'git-ch-1',
            title: 'Snapshots, Staging & Commits',
            durationMinutes: 15,
            objectives: ['Distinguish working directory, staging area, and repository history.'],
            summary: 'Git records snapshots of your project over time so you can inspect or restore any milestone.',
            diagramType: 'git-flow',
            sections: [
              {
                heading: 'The Three-Tree Workflow',
                body: 'You edit files in the working tree, select specific changes with git add, and record an immutable commit with git commit -m "...".',
                codeExample: {
                  language: 'javascript',
                  filename: 'commands.txt',
                  code: '// Typical commit sequence:\n// 1. git status\n// 2. git add src/App.tsx\n// 3. git commit -m "Add course search filter"',
                },
              },
            ],
            knowledgeCheck: {
              question: 'Which command moves modified files from your working directory into the staging area?',
              options: ['git add', 'git push', 'git branch', 'git clone'],
              correctIndex: 0,
              explanation: 'git add prepares changes in the staging index for the next commit.',
            },
            exercise: {
              title: 'Format a Conventional Commit Title',
              instructions:
                'Implement formatCommit(type, message) to return "<type>: <message>".',
              language: 'javascript',
              starterCode:
                'function formatCommit(type, message) {\n  return message;\n}\n\nconsole.log(formatCommit("feat", "add dark mode"));\n',
              solutionCode:
                'function formatCommit(type, message) {\n  return `${type}: ${message}`;\n}\n\nconsole.log(formatCommit("feat", "add dark mode"));\n',
              hint: 'Return `${type}: ${message}`.',
              simulatedOutput: 'feat: add dark mode',
              testCases: [
                {
                  id: 'git-1-1-t1',
                  label: 'Formats conventional commit string',
                  inputDescription: '"feat", "add dark mode"',
                  expectedOutput: 'feat: add dark mode',
                  validationType: 'js_eval',
                  expectedValue: 'feat: add dark mode',
                  evalExpression: 'formatCommit("feat", "add dark mode")',
                },
              ],
            },
          },
          {
            id: 'git-1-2',
            courseId: 'git-github',
            chapterId: 'git-ch-1',
            title: 'Feature Branch Naming',
            durationMinutes: 14,
            objectives: ['Follow clean branch naming conventions for team workflows.'],
            summary: 'Dedicated feature branches isolate unfinished changes from the main branch.',
            sections: [
              {
                heading: 'Clean Branch Names',
                body: 'Use lowercase kebab-case prefixes like feat/lesson-editor or fix/header-align.',
                codeExample: {
                  language: 'javascript',
                  filename: 'branch.js',
                  code: 'const slug = "Add Login".toLowerCase().replace(/\\s+/g, "-");',
                },
              },
            ],
            knowledgeCheck: {
              question: 'Why create a new branch before starting a feature?',
              options: [
                'To keep the main branch deployable while iterating',
                'Because Git only allows 1 commit on main',
                'To delete old commits automatically',
                'To disable code reviews',
              ],
              correctIndex: 0,
              explanation: 'Branching keeps main stable and enables focused pull request reviews.',
            },
            exercise: {
              title: 'Generate Branch Slug',
              instructions: 'Implement toBranchName(prefix, title) converting spaces to hyphens in lowercase.',
              language: 'javascript',
              starterCode:
                'function toBranchName(prefix, title) {\n  return prefix;\n}\n\nconsole.log(toBranchName("feat", "Course Search"));\n',
              solutionCode:
                'function toBranchName(prefix, title) {\n  return `${prefix}/${title.toLowerCase().trim().replace(/\\s+/g, "-")}`;\n}\n\nconsole.log(toBranchName("feat", "Course Search"));\n',
              hint: 'Lowercase title, replace spaces with "-", and prepend `${prefix}/`.',
              simulatedOutput: 'feat/course-search',
              testCases: [
                {
                  id: 'git-1-2-t1',
                  label: 'Generates feat/course-search',
                  inputDescription: '"feat", "Course Search"',
                  expectedOutput: 'feat/course-search',
                  validationType: 'js_eval',
                  expectedValue: 'feat/course-search',
                  evalExpression: 'toBranchName("feat", "Course Search")',
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'sql-fundamentals',
    title: 'SQL Fundamentals',
    shortDescription:
      'Query relational databases with SELECT, WHERE filtering, aggregations, and table JOINs.',
    description:
      'Turn raw database tables into clear analytical answers. Practice writing clean SQL queries to filter records, group metrics, and join related tables.',
    category: 'Data Science',
    difficulty: 'Beginner',
    instructor: {
      name: 'Priya Nair',
      role: 'Data Engineering Lead',
    },
    estimatedHours: 5,
    lessonsCount: 2,
    popularityScore: 92,
    publishedAt: '2026-10-18',
    coverTheme: 'emerald',
    primaryLanguage: 'sql',
    objectives: [
      'Retrieve targeted columns using SELECT and WHERE.',
      'Combine related tables accurately with INNER JOIN.',
    ],
    chapters: [
      {
        id: 'sql-ch-1',
        title: 'Chapter 1: Querying & Joining Tables',
        description: 'Extract insights directly from relational tables.',
        lessons: [
          {
            id: 'sql-1-1',
            courseId: 'sql-fundamentals',
            chapterId: 'sql-ch-1',
            title: 'SELECT & WHERE Filtering',
            durationMinutes: 16,
            objectives: ['Filter rows conditionally using WHERE clauses.'],
            summary: 'SELECT specifies which columns you want; WHERE determines which rows qualify.',
            sections: [
              {
                heading: 'Reading Specific Columns',
                body: 'Explicitly naming columns (e.g. SELECT title, level) makes queries faster and more resilient than SELECT *.',
                codeExample: {
                  language: 'sql',
                  filename: 'courses_query.sql',
                  code: "SELECT title, difficulty\nFROM courses\nWHERE difficulty = 'Beginner';",
                },
              },
            ],
            knowledgeCheck: {
              question: 'Which SQL clause filters rows before they are returned?',
              options: ['WHERE', 'ORDER BY', 'GROUP BY', 'LIMIT'],
              correctIndex: 0,
              explanation: 'WHERE filters individual rows matching a boolean condition.',
            },
            exercise: {
              title: 'Query Beginner Courses',
              instructions:
                'Write a SQL query selecting title from courses where difficulty equals \'Beginner\'.',
              language: 'sql',
              starterCode: 'SELECT title\nFROM courses;\n',
              solutionCode: "SELECT title\nFROM courses\nWHERE difficulty = 'Beginner';\n",
              hint: "Add WHERE difficulty = 'Beginner'; before the semicolon.",
              simulatedOutput: '3 rows returned',
              testCases: [
                {
                  id: 'sql-1-1-t1',
                  label: 'Includes SELECT statement',
                  inputDescription: 'SQL query',
                  expectedOutput: 'SELECT',
                  validationType: 'code_includes',
                  expectedValue: 'select',
                },
                {
                  id: 'sql-1-1-t2',
                  label: 'Filters with WHERE clause',
                  inputDescription: 'SQL query',
                  expectedOutput: 'WHERE',
                  validationType: 'code_includes',
                  expectedValue: 'where',
                },
              ],
            },
          },
          {
            id: 'sql-1-2',
            courseId: 'sql-fundamentals',
            chapterId: 'sql-ch-1',
            title: 'Combining Tables with JOIN',
            durationMinutes: 20,
            objectives: ['Relate enrollments to courses via foreign keys using INNER JOIN.'],
            summary: 'JOIN merges rows from two tables whenever matching key values align.',
            diagramType: 'sql-join',
            sections: [
              {
                heading: 'Foreign Key Matching',
                body: 'Use ON to specify how a foreign key in enrollments matches the primary key in courses.',
                codeExample: {
                  language: 'sql',
                  filename: 'enrollments_join.sql',
                  code: 'SELECT users.name, courses.title\nFROM enrollments\nINNER JOIN courses ON enrollments.course_id = courses.id;',
                },
              },
            ],
            knowledgeCheck: {
              question: 'Which keyword specifies the matching key condition in a JOIN?',
              options: ['ON', 'WHEN', 'INTO', 'HAVING'],
              correctIndex: 0,
              explanation: 'The ON clause defines the join predicate matching columns across both tables.',
            },
            exercise: {
              title: 'Join Enrollments and Courses',
              instructions:
                'Write a SELECT query that uses INNER JOIN courses ON enrollments.course_id = courses.id.',
              language: 'sql',
              starterCode: 'SELECT enrollments.id\nFROM enrollments;\n',
              solutionCode:
                'SELECT enrollments.id, courses.title\nFROM enrollments\nINNER JOIN courses ON enrollments.course_id = courses.id;\n',
              hint: 'Add INNER JOIN courses ON enrollments.course_id = courses.id.',
              simulatedOutput: 'Joined rows returned',
              testCases: [
                {
                  id: 'sql-1-2-t1',
                  label: 'Uses INNER JOIN',
                  inputDescription: 'SQL query',
                  expectedOutput: 'INNER JOIN',
                  validationType: 'code_includes',
                  expectedValue: 'join',
                },
              ],
            },
          },
        ],
      },
    ],
  },
];
