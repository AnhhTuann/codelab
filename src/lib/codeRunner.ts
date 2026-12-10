import type { ExecutionResult, ProgrammingLanguage, TestCase } from '../types/codelab';

/**
 * Simulated In-Browser Code Runner & Exercise Evaluator.
 * NOTE: Designed strictly as an educational prototype simulator.
 * JavaScript/TypeScript snippets execute in an isolated Function scope with captured console.log;
 * Python, HTML/CSS, and SQL execute through deterministic lightweight interpreters/validators.
 */

function stripTypeScriptAnnotations(code: string): string {
  return code
    .replace(/^\s*(export\s+)?interface\s+\w+\s*\{[\s\S]*?\}\s*$/gm, '')
    .replace(/^\s*(export\s+)?type\s+\w+\s*=[\s\S]*?;\s*$/gm, '')
    .replace(/(function\s+\w+\s*\([^)]*\))\s*:\s*[A-Za-z0-9_<>\[\]\|\s]+(?=\s*\{)/g, '$1')
    .replace(/(\w+)\s*:\s*(string|number|boolean|any|void|unknown|never)(\[\])?(?=\s*[,)=;])/g, '$1')
    .replace(/:\s*(string|number|boolean|any|Record<[^>]+>|Array<[^>]+>)(\[\])?(?=\s*=)/g, '');
}

function formatValue(val: unknown): string {
  if (typeof val === 'string') return val;
  if (typeof val === 'number' || typeof val === 'boolean') return String(val);
  if (val === null) return 'null';
  if (val === undefined) return 'undefined';
  try {
    return JSON.stringify(val);
  } catch {
    return String(val);
  }
}

function checkBalancedDelimiters(code: string): string | null {
  const stack: string[] = [];
  let inSingle = false;
  let inDouble = false;
  let inBacktick = false;

  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    const prev = i > 0 ? code[i - 1] : '';
    if (prev === '\\') continue;

    if (ch === "'" && !inDouble && !inBacktick) {
      inSingle = !inSingle;
    } else if (ch === '"' && !inSingle && !inBacktick) {
      inDouble = !inDouble;
    } else if (ch === '`' && !inSingle && !inDouble) {
      inBacktick = !inBacktick;
    } else if (!inSingle && !inDouble && !inBacktick) {
      if (ch === '(' || ch === '[' || ch === '{') {
        stack.push(ch);
      } else if (ch === ')' || ch === ']' || ch === '}') {
        const last = stack.pop();
        const match =
          (ch === ')' && last === '(') ||
          (ch === ']' && last === '[') ||
          (ch === '}' && last === '{');
        if (!match) {
          return `SyntaxError: Unexpected closing '${ch}'`;
        }
      }
    }
  }

  if (inSingle || inDouble || inBacktick) {
    return 'SyntaxError: Unterminated string literal';
  }
  if (stack.length > 0) {
    return `SyntaxError: Unclosed '${stack[stack.length - 1]}'`;
  }
  return null;
}

function runJavaScriptOrTs(
  code: string,
  language: ProgrammingLanguage,
  testCases: TestCase[],
  fallbackOutput?: string
): ExecutionResult {
  const start = Date.now();
  const stdout: string[] = [];
  const cleanCode = language === 'typescript' ? stripTypeScriptAnnotations(code) : code;

  const customConsole = {
    log: (...args: unknown[]) => {
      stdout.push(args.map(formatValue).join(' '));
    },
    error: (...args: unknown[]) => {
      stdout.push(`Error: ${args.map(formatValue).join(' ')}`);
    },
    warn: (...args: unknown[]) => {
      stdout.push(`Warn: ${args.map(formatValue).join(' ')}`);
    },
  };

  try {
    const fn = new Function('console', `"use strict";\n${cleanCode}`);
    fn(customConsole);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return {
      success: false,
      stdout,
      stderr: `RuntimeError: ${message}`,
      executionTimeMs: Math.max(4, Date.now() - start),
      isSimulated: true,
      testResults: testCases.map((tc) => ({
        id: tc.id,
        label: tc.label,
        passed: false,
        expected: tc.expectedOutput,
        actual: message,
      })),
    };
  }

  if (stdout.length === 0 && fallbackOutput && testCases.length === 0) {
    stdout.push(fallbackOutput);
  }

  const joinedStdout = stdout.join('\n');
  const testResults = testCases.map((tc) => {
    if (tc.validationType === 'js_eval' && tc.evalExpression) {
      try {
        const evalFn = new Function(
          'console',
          `"use strict";\n${cleanCode}\nreturn (${tc.evalExpression});`
        );
        const result = evalFn({ log: () => {}, error: () => {}, warn: () => {} });
        const actual = formatValue(result);
        const passed = actual === tc.expectedValue;
        return {
          id: tc.id,
          label: tc.label,
          passed,
          expected: tc.expectedOutput,
          actual,
        };
      } catch (err) {
        return {
          id: tc.id,
          label: tc.label,
          passed: false,
          expected: tc.expectedOutput,
          actual: err instanceof Error ? err.message : String(err),
        };
      }
    }

    if (tc.validationType === 'stdout_exact') {
      const actual = joinedStdout.trim();
      return {
        id: tc.id,
        label: tc.label,
        passed: actual === tc.expectedValue.trim(),
        expected: tc.expectedOutput,
        actual: actual || '(no output)',
      };
    }

    if (tc.validationType === 'stdout_includes') {
      const passed = joinedStdout.includes(tc.expectedValue);
      return {
        id: tc.id,
        label: tc.label,
        passed,
        expected: tc.expectedOutput,
        actual: joinedStdout || '(no output)',
      };
    }

    const passed = code.includes(tc.expectedValue);
    return {
      id: tc.id,
      label: tc.label,
      passed,
      expected: tc.expectedOutput,
      actual: passed ? 'Pattern matched' : `Missing '${tc.expectedValue}'`,
    };
  });

  const allPassed = testResults.every((r) => r.passed);
  return {
    success: allPassed,
    stdout,
    stderr: null,
    executionTimeMs: Math.max(6, Date.now() - start),
    isSimulated: true,
    testResults,
  };
}

function evalPythonExpr(expr: string, env: Record<string, unknown>): unknown {
  const trimmed = expr.trim();

  // f-string support: f"Hello {name}!"
  const fStrMatch = trimmed.match(/^f(["'])([\s\S]*)\1$/);
  if (fStrMatch) {
    const template = fStrMatch[2];
    return template.replace(/\{([^}]+)\}/g, (_, inner) => {
      const val = evalPythonExpr(inner, env);
      return formatValue(val);
    });
  }

  // Plain string literal
  const strMatch = trimmed.match(/^(["'])([\s\S]*)\1$/);
  if (strMatch) return strMatch[2];

  // Number literal
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed);

  // Boolean / None
  if (trimmed === 'True') return true;
  if (trimmed === 'False') return false;
  if (trimmed === 'None') return null;

  // List literal
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    const inner = trimmed.slice(1, -1).trim();
    if (!inner) return [];
    return inner.split(',').map((item) => evalPythonExpr(item, env));
  }

  // len(...)
  const lenMatch = trimmed.match(/^len\((.+)\)$/);
  if (lenMatch) {
    const target = evalPythonExpr(lenMatch[1], env);
    if (Array.isArray(target) || typeof target === 'string') return target.length;
  }

  // Variable lookup
  if (/^[A-Za-z_]\w*$/.test(trimmed) && trimmed in env) {
    return env[trimmed];
  }

  // Simple arithmetic or string concatenation
  try {
    const jsFriendly = trimmed
      .replace(/\bTrue\b/g, 'true')
      .replace(/\bFalse\b/g, 'false')
      .replace(/\bNone\b/g, 'null')
      .replace(/\/\//g, '/');
    const keys = Object.keys(env);
    const values = Object.values(env);
    const fn = new Function(...keys, `return (${jsFriendly});`);
    return fn(...values);
  } catch {
    return trimmed;
  }
}

function runSimulatedPython(
  code: string,
  testCases: TestCase[]
): ExecutionResult {
  const start = Date.now();
  const syntaxErr = checkBalancedDelimiters(code);
  if (syntaxErr) {
    return {
      success: false,
      stdout: [],
      stderr: syntaxErr,
      executionTimeMs: 5,
      isSimulated: true,
      testResults: testCases.map((tc) => ({
        id: tc.id,
        label: tc.label,
        passed: false,
        expected: tc.expectedOutput,
        actual: syntaxErr,
      })),
    };
  }

  const lines = code.split('\n');
  const env: Record<string, unknown> = {};
  const stdout: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;

    // Simple for loop over range(a, b)
    const rangeMatch = line.match(/^for\s+([A-Za-z_]\w*)\s+in\s+range\(([^)]+)\):$/);
    if (rangeMatch) {
      const loopVar = rangeMatch[1];
      const args = rangeMatch[2].split(',').map((a) => Number(evalPythonExpr(a, env)));
      const startVal = args.length === 1 ? 0 : args[0];
      const endVal = args.length === 1 ? args[0] : args[1];
      const bodyLines: string[] = [];
      let j = i + 1;
      while (j < lines.length && (lines[j].startsWith('  ') || lines[j].startsWith('\t') || !lines[j].trim())) {
        if (lines[j].trim()) bodyLines.push(lines[j].trim());
        j++;
      }
      i = j - 1;
      for (let v = startVal; v < Math.min(endVal, startVal + 100); v++) {
        env[loopVar] = v;
        for (const bLine of bodyLines) {
          const printInner = bLine.match(/^print\((.+)\)$/);
          if (printInner) {
            stdout.push(formatValue(evalPythonExpr(printInner[1], env)));
          }
        }
      }
      continue;
    }

    // Simple def skip for top-level execution unless tested via testCases
    if (line.startsWith('def ')) {
      let j = i + 1;
      while (j < lines.length && (lines[j].startsWith('  ') || lines[j].startsWith('\t') || !lines[j].trim())) {
        j++;
      }
      i = j - 1;
      continue;
    }

    const printMatch = line.match(/^print\((.*)\)$/);
    if (printMatch) {
      const inner = printMatch[1].trim();
      if (!inner) {
        stdout.push('');
      } else {
        stdout.push(formatValue(evalPythonExpr(inner, env)));
      }
      continue;
    }

    const assignMatch = line.match(/^([A-Za-z_]\w*)\s*=\s*(.+)$/);
    if (assignMatch && !line.includes('==')) {
      env[assignMatch[1]] = evalPythonExpr(assignMatch[2], env);
    }
  }

  // Evaluate Python functions if testCases use js_eval style expression against converted python def
  const joinedStdout = stdout.join('\n');
  const testResults = testCases.map((tc) => {
    if (tc.validationType === 'js_eval' && tc.evalExpression) {
      try {
        const jsApprox = convertSimplePythonDefToJs(code);
        const evalFn = new Function(`"use strict";\n${jsApprox}\nreturn (${tc.evalExpression});`);
        const res = evalFn();
        const actual = formatValue(res);
        return {
          id: tc.id,
          label: tc.label,
          passed: actual === tc.expectedValue,
          expected: tc.expectedOutput,
          actual,
        };
      } catch (err) {
        return {
          id: tc.id,
          label: tc.label,
          passed: false,
          expected: tc.expectedOutput,
          actual: err instanceof Error ? err.message : 'Could not evaluate Python function',
        };
      }
    }

    if (tc.validationType === 'stdout_exact') {
      const actual = joinedStdout.trim();
      return {
        id: tc.id,
        label: tc.label,
        passed: actual === tc.expectedValue.trim(),
        expected: tc.expectedOutput,
        actual: actual || '(no output)',
      };
    }

    if (tc.validationType === 'stdout_includes') {
      const passed = joinedStdout.includes(tc.expectedValue);
      return {
        id: tc.id,
        label: tc.label,
        passed,
        expected: tc.expectedOutput,
        actual: joinedStdout || '(no output)',
      };
    }

    const passed = code.includes(tc.expectedValue);
    return {
      id: tc.id,
      label: tc.label,
      passed,
      expected: tc.expectedOutput,
      actual: passed ? 'Pattern matched' : `Missing '${tc.expectedValue}'`,
    };
  });

  return {
    success: testResults.every((r) => r.passed),
    stdout,
    stderr: null,
    executionTimeMs: Math.max(8, Date.now() - start),
    isSimulated: true,
    testResults,
  };
}

function convertSimplePythonDefToJs(pythonCode: string): string {
  const lines = pythonCode.split('\n');
  const jsLines: string[] = [];
  let inBlock = false;
  let blockIndent = 0;

  for (const raw of lines) {
    const trimmed = raw.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const indent = raw.search(/\S/);

    if (inBlock && indent <= blockIndent && !trimmed.startsWith('elif') && !trimmed.startsWith('else')) {
      jsLines.push('}');
      inBlock = false;
    }

    const defMatch = trimmed.match(/^def\s+(\w+)\(([^)]*)\):$/);
    if (defMatch) {
      jsLines.push(`function ${defMatch[1]}(${defMatch[2]}) {`);
      inBlock = true;
      blockIndent = indent;
      continue;
    }

    let line = trimmed
      .replace(/\bTrue\b/g, 'true')
      .replace(/\bFalse\b/g, 'false')
      .replace(/\bNone\b/g, 'null')
      .replace(/\band\b/g, '&&')
      .replace(/\bor\b/g, '||')
      .replace(/\blen\(([^)]+)\)/g, '$1.length')
      .replace(/(\w+)\[::-1\]/g, "$1.split('').reverse().join('')")
      .replace(/\.lower\(\)/g, '.toLowerCase()')
      .replace(/\bmax\(([^)]+)\)/g, 'Math.max(...$1)');

    if (/^for\s+(\w+)\s+in\s+range\(1,\s*([^)]+)\):$/.test(line)) {
      const m = line.match(/^for\s+(\w+)\s+in\s+range\(1,\s*([^)]+)\):$/);
      if (m) {
        jsLines.push(`for (let ${m[1]} = 1; ${m[1]} < ${m[2]}; ${m[1]}++) {`);
        continue;
      }
    }
    if (/^if\s+(.+):$/.test(line)) {
      const m = line.match(/^if\s+(.+):$/);
      if (m) {
        jsLines.push(`if (${m[1]}) {`);
        continue;
      }
    }
    if (/^elif\s+(.+):$/.test(line)) {
      const m = line.match(/^elif\s+(.+):$/);
      if (m) {
        jsLines.push(`} else if (${m[1]}) {`);
        continue;
      }
    }
    if (line === 'else:') {
      jsLines.push('} else {');
      continue;
    }

    // Close inner blocks on return or simple statements if needed
    if (/^[A-Za-z_]\w*\s*=\s*/.test(line) && !line.includes('==')) {
      line = `let ${line}`;
    }
    jsLines.push(`${line};`);
    if (line.startsWith('return ') && jsLines.filter((l) => l.includes('{')).length > jsLines.filter((l) => l.includes('}')).length + 1) {
      jsLines.push('}');
    }
  }

  const openCount = jsLines.join('\n').split('{').length - 1;
  const closeCount = jsLines.join('\n').split('}').length - 1;
  for (let i = 0; i < openCount - closeCount; i++) {
    jsLines.push('}');
  }

  return jsLines.join('\n');
}

function runSimulatedHtmlOrSql(
  code: string,
  language: 'html' | 'sql',
  testCases: TestCase[]
): ExecutionResult {
  const stdout: string[] = [];
  if (language === 'html') {
    const tagMatches = [...code.matchAll(/<([a-zA-Z0-9]+)[^>]*>([^<]*)<\/\1>/g)];
    if (tagMatches.length > 0) {
      stdout.push(`Parsed ${tagMatches.length} HTML element(s):`);
      tagMatches.slice(0, 5).forEach((m) => {
        stdout.push(`  <${m[1]}> "${m[2].trim()}"`);
      });
    } else {
      stdout.push('HTML document parsed.');
    }
  } else {
    const upper = code.toUpperCase();
    if (!upper.includes('SELECT')) {
      return {
        success: false,
        stdout: [],
        stderr: 'SQLError: Query must include a SELECT statement.',
        executionTimeMs: 7,
        isSimulated: true,
        testResults: testCases.map((tc) => ({
          id: tc.id,
          label: tc.label,
          passed: false,
          expected: tc.expectedOutput,
          actual: 'Missing SELECT statement',
        })),
      };
    }
    stdout.push('Query executed against sample_courses table (3 rows returned):');
    stdout.push('  id | title                | level');
    stdout.push('  ---+----------------------+-------------');
    stdout.push('   1 | Python Fundamentals  | Beginner');
    stdout.push('   2 | JavaScript Mastery   | Intermediate');
    stdout.push('   3 | SQL Fundamentals     | Beginner');
  }

  const testResults = testCases.map((tc) => {
    const passed = code.toLowerCase().includes(tc.expectedValue.toLowerCase());
    return {
      id: tc.id,
      label: tc.label,
      passed,
      expected: tc.expectedOutput,
      actual: passed ? 'Criteria satisfied' : `Expected '${tc.expectedValue}'`,
    };
  });

  return {
    success: testResults.every((r) => r.passed),
    stdout,
    stderr: null,
    executionTimeMs: 9,
    isSimulated: true,
    testResults,
  };
}

export function simulateCodeExecution(
  code: string,
  language: ProgrammingLanguage,
  testCases: TestCase[] = [],
  fallbackOutput?: string
): ExecutionResult {
  const trimmed = code.trim();
  if (!trimmed) {
    return {
      success: false,
      stdout: [],
      stderr: 'Error: Editor is empty. Write code before running.',
      executionTimeMs: 2,
      isSimulated: true,
      testResults: testCases.map((tc) => ({
        id: tc.id,
        label: tc.label,
        passed: false,
        expected: tc.expectedOutput,
        actual: 'Empty submission',
      })),
    };
  }

  if (language === 'javascript' || language === 'typescript') {
    return runJavaScriptOrTs(code, language, testCases, fallbackOutput);
  }
  if (language === 'python') {
    return runSimulatedPython(code, testCases);
  }
  return runSimulatedHtmlOrSql(code, language, testCases);
}
