import type { PracticeChallenge } from '../types/codelab';

export const PRACTICE_CHALLENGES: PracticeChallenge[] = [
  {
    id: 'hello-world',
    title: 'Hello World',
    difficulty: 'Easy',
    category: 'Basics',
    languages: ['python', 'javascript', 'typescript'],
    estimatedMinutes: 5,
    description:
      'Write a program or function that prints the classic greeting "Hello, World!" to the console.',
    examples: [
      {
        input: 'None',
        output: 'Hello, World!',
        explanation: 'Standard output must match capitalization and punctuation.',
      },
    ],
    starterCode: {
      python: '# Print "Hello, World!"\nprint("")\n',
      javascript: '// Log "Hello, World!"\nconsole.log("");\n',
      typescript: 'const message: string = "";\nconsole.log(message);\n',
    },
    solutionCode: {
      python: 'print("Hello, World!")\n',
      javascript: 'console.log("Hello, World!");\n',
      typescript: 'const message: string = "Hello, World!";\nconsole.log(message);\n',
    },
    hint: 'Ensure "Hello, World!" includes the comma, space, and exclamation mark.',
    testCases: [
      {
        id: 'hw-1',
        label: 'Prints "Hello, World!"',
        inputDescription: 'stdout',
        expectedOutput: 'Hello, World!',
        validationType: 'stdout_exact',
        expectedValue: 'Hello, World!',
      },
    ],
  },
  {
    id: 'sum-two-numbers',
    title: 'Sum Two Numbers',
    difficulty: 'Easy',
    category: 'Arithmetic',
    languages: ['javascript', 'typescript', 'python'],
    estimatedMinutes: 8,
    description:
      'Write a function sumTwo(a, b) that accepts two numbers and returns their sum.',
    examples: [
      {
        input: 'a = 4, b = 9',
        output: '13',
      },
      {
        input: 'a = -3, b = 7',
        output: '4',
      },
    ],
    starterCode: {
      javascript: 'function sumTwo(a, b) {\n  return 0;\n}\n\nconsole.log(sumTwo(4, 9));\n',
      typescript: 'function sumTwo(a: number, b: number): number {\n  return 0;\n}\n\nconsole.log(sumTwo(4, 9));\n',
      python: 'def sumTwo(a, b):\n  return 0\n',
    },
    solutionCode: {
      javascript: 'function sumTwo(a, b) {\n  return a + b;\n}\n\nconsole.log(sumTwo(4, 9));\n',
      typescript: 'function sumTwo(a: number, b: number): number {\n  return a + b;\n}\n\nconsole.log(sumTwo(4, 9));\n',
      python: 'def sumTwo(a, b):\n  return a + b\n',
    },
    hint: 'Return a + b directly from the sumTwo function.',
    testCases: [
      {
        id: 'sum-1',
        label: 'sumTwo(4, 9) === 13',
        inputDescription: '4, 9',
        expectedOutput: '13',
        validationType: 'js_eval',
        expectedValue: '13',
        evalExpression: 'sumTwo(4, 9)',
      },
      {
        id: 'sum-2',
        label: 'sumTwo(-3, 7) === 4',
        inputDescription: '-3, 7',
        expectedOutput: '4',
        validationType: 'js_eval',
        expectedValue: '4',
        evalExpression: 'sumTwo(-3, 7)',
      },
    ],
  },
  {
    id: 'reverse-string',
    title: 'Reverse a String',
    difficulty: 'Easy',
    category: 'Strings',
    languages: ['javascript', 'typescript', 'python'],
    estimatedMinutes: 10,
    description:
      'Given an input string str, return a new string with the characters in reverse order.',
    examples: [
      {
        input: '"codelab"',
        output: '"baledoc"',
      },
      {
        input: '"react"',
        output: '"tcaer"',
      },
    ],
    starterCode: {
      javascript:
        'function reverseString(str) {\n  return str;\n}\n\nconsole.log(reverseString("codelab"));\n',
      typescript:
        'function reverseString(str: string): string {\n  return str;\n}\n\nconsole.log(reverseString("codelab"));\n',
      python: 'def reverseString(str):\n  return str\n',
    },
    solutionCode: {
      javascript:
        'function reverseString(str) {\n  return str.split("").reverse().join("");\n}\n\nconsole.log(reverseString("codelab"));\n',
      typescript:
        'function reverseString(str: string): string {\n  return str.split("").reverse().join("");\n}\n\nconsole.log(reverseString("codelab"));\n',
      python: 'def reverseString(str):\n  return str[::-1]\n',
    },
    hint: 'In JavaScript/TypeScript, split into an array of characters, reverse(), and join(""). In Python, use slicing str[::-1].',
    testCases: [
      {
        id: 'rev-1',
        label: 'reverseString("codelab") -> "baledoc"',
        inputDescription: '"codelab"',
        expectedOutput: 'baledoc',
        validationType: 'js_eval',
        expectedValue: 'baledoc',
        evalExpression: 'reverseString("codelab")',
      },
      {
        id: 'rev-2',
        label: 'reverseString("abc") -> "cba"',
        inputDescription: '"abc"',
        expectedOutput: 'cba',
        validationType: 'js_eval',
        expectedValue: 'cba',
        evalExpression: 'reverseString("abc")',
      },
    ],
  },
  {
    id: 'find-maximum',
    title: 'Find Maximum Number',
    difficulty: 'Medium',
    category: 'Arrays',
    languages: ['javascript', 'typescript', 'python'],
    estimatedMinutes: 12,
    description:
      'Given a non-empty array of integers nums, implement findMax(nums) to return the largest number in the collection.',
    examples: [
      {
        input: '[3, 19, 7, 42, 11]',
        output: '42',
      },
      {
        input: '[-10, -4, -22]',
        output: '-4',
        explanation: 'Be careful not to initialize max to 0 when values are negative.',
      },
    ],
    starterCode: {
      javascript:
        'function findMax(nums) {\n  return nums[0];\n}\n\nconsole.log(findMax([3, 19, 7, 42, 11]));\n',
      typescript:
        'function findMax(nums: number[]): number {\n  return nums[0];\n}\n\nconsole.log(findMax([3, 19, 7, 42, 11]));\n',
      python: 'def findMax(nums):\n  return max(nums)\n',
    },
    solutionCode: {
      javascript:
        'function findMax(nums) {\n  return Math.max(...nums);\n}\n\nconsole.log(findMax([3, 19, 7, 42, 11]));\n',
      typescript:
        'function findMax(nums: number[]): number {\n  return Math.max(...nums);\n}\n\nconsole.log(findMax([3, 19, 7, 42, 11]));\n',
      python: 'def findMax(nums):\n  return max(nums)\n',
    },
    hint: 'Initialize max with nums[0] before iterating, or use Math.max(...nums).',
    testCases: [
      {
        id: 'max-1',
        label: 'findMax([3, 19, 7, 42, 11]) === 42',
        inputDescription: '[3, 19, 7, 42, 11]',
        expectedOutput: '42',
        validationType: 'js_eval',
        expectedValue: '42',
        evalExpression: 'findMax([3, 19, 7, 42, 11])',
      },
      {
        id: 'max-2',
        label: 'findMax([-10, -4, -22]) === -4',
        inputDescription: '[-10, -4, -22]',
        expectedOutput: '-4',
        validationType: 'js_eval',
        expectedValue: '-4',
        evalExpression: 'findMax([-10, -4, -22])',
      },
    ],
  },
  {
    id: 'fizzbuzz',
    title: 'FizzBuzz',
    difficulty: 'Medium',
    category: 'Control Flow',
    languages: ['javascript', 'typescript', 'python'],
    estimatedMinutes: 15,
    description:
      'Implement fizzBuzz(n) returning an array of strings from 1 to n where multiples of 3 are "Fizz", multiples of 5 are "Buzz", multiples of both 3 and 5 are "FizzBuzz", and other numbers are stringified.',
    examples: [
      {
        input: 'n = 5',
        output: '["1", "2", "Fizz", "4", "Buzz"]',
      },
    ],
    starterCode: {
      javascript:
        'function fizzBuzz(n) {\n  const out = [];\n  for (let i = 1; i <= n; i++) {\n    out.push(String(i));\n  }\n  return out;\n}\n\nconsole.log(fizzBuzz(5));\n',
      typescript:
        'function fizzBuzz(n: number): string[] {\n  const out: string[] = [];\n  for (let i = 1; i <= n; i++) {\n    out.push(String(i));\n  }\n  return out;\n}\n\nconsole.log(fizzBuzz(5));\n',
      python:
        'def fizzBuzz(n):\n  out = []\n  return out\n',
    },
    solutionCode: {
      javascript:
        'function fizzBuzz(n) {\n  const out = [];\n  for (let i = 1; i <= n; i++) {\n    if (i % 15 === 0) out.push("FizzBuzz");\n    else if (i % 3 === 0) out.push("Fizz");\n    else if (i % 5 === 0) out.push("Buzz");\n    else out.push(String(i));\n  }\n  return out;\n}\n\nconsole.log(fizzBuzz(5));\n',
      typescript:
        'function fizzBuzz(n: number): string[] {\n  const out: string[] = [];\n  for (let i = 1; i <= n; i++) {\n    if (i % 15 === 0) out.push("FizzBuzz");\n    else if (i % 3 === 0) out.push("Fizz");\n    else if (i % 5 === 0) out.push("Buzz");\n    else out.push(String(i));\n  }\n  return out;\n}\n\nconsole.log(fizzBuzz(5));\n',
      python:
        'def fizzBuzz(n):\n  out = []\n  return out\n',
    },
    hint: 'Check divisibility by 15 (both 3 and 5) before checking 3 or 5 individually.',
    testCases: [
      {
        id: 'fb-1',
        label: 'fizzBuzz(5) matches expected sequence',
        inputDescription: '5',
        expectedOutput: '["1","2","Fizz","4","Buzz"]',
        validationType: 'js_eval',
        expectedValue: '["1","2","Fizz","4","Buzz"]',
        evalExpression: 'fizzBuzz(5)',
      },
      {
        id: 'fb-2',
        label: 'fizzBuzz(15)[14] === "FizzBuzz"',
        inputDescription: '15th item',
        expectedOutput: 'FizzBuzz',
        validationType: 'js_eval',
        expectedValue: 'FizzBuzz',
        evalExpression: 'fizzBuzz(15)[14]',
      },
    ],
  },
  {
    id: 'palindrome-checker',
    title: 'Palindrome Checker',
    difficulty: 'Hard',
    category: 'Strings',
    languages: ['javascript', 'typescript', 'python'],
    estimatedMinutes: 18,
    description:
      'Implement isPalindrome(text) returning true if text reads the same forwards and backwards after converting to lowercase and ignoring non-alphanumeric characters.',
    examples: [
      {
        input: '"Race car"',
        output: 'true',
      },
      {
        input: '"CodeLab"',
        output: 'false',
      },
    ],
    starterCode: {
      javascript:
        'function isPalindrome(text) {\n  return false;\n}\n\nconsole.log(isPalindrome("Race car"));\n',
      typescript:
        'function isPalindrome(text: string): boolean {\n  return false;\n}\n\nconsole.log(isPalindrome("Race car"));\n',
      python: 'def isPalindrome(text):\n  return False\n',
    },
    solutionCode: {
      javascript:
        'function isPalindrome(text) {\n  const clean = text.toLowerCase().replace(/[^a-z0-9]/g, "");\n  return clean === clean.split("").reverse().join("");\n}\n\nconsole.log(isPalindrome("Race car"));\n',
      typescript:
        'function isPalindrome(text: string): boolean {\n  const clean = text.toLowerCase().replace(/[^a-z0-9]/g, "");\n  return clean === clean.split("").reverse().join("");\n}\n\nconsole.log(isPalindrome("Race car"));\n',
      python: 'def isPalindrome(text):\n  return text.lower() == text.lower()[::-1]\n',
    },
    hint: 'Strip spaces/punctuation with .toLowerCase().replace(/[^a-z0-9]/g, "") before comparing to its reversed form.',
    testCases: [
      {
        id: 'pal-1',
        label: 'isPalindrome("Race car") === true',
        inputDescription: '"Race car"',
        expectedOutput: 'true',
        validationType: 'js_eval',
        expectedValue: 'true',
        evalExpression: 'isPalindrome("Race car")',
      },
      {
        id: 'pal-2',
        label: 'isPalindrome("CodeLab") === false',
        inputDescription: '"CodeLab"',
        expectedOutput: 'false',
        validationType: 'js_eval',
        expectedValue: 'false',
        evalExpression: 'isPalindrome("CodeLab")',
      },
    ],
  },
];
