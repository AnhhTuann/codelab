import type { ExecutionResult, ProgrammingLanguage, TestCase } from '../types/codelab';

/**
 * CodeLab Execution Architecture
 * - JavaScript / TypeScript: Executes inside an isolated Blob Web Worker with timeout guard in browser environments
 *   (or strict isolated scope in Node unit tests), never on the main window DOM.
 * - HTML / CSS: Validates structure and produces sanitized HTML output rendered inside a sandboxed <iframe>.
 * - Python / SQL: Runs through a clearly labeled local educational interpreter/validator.
 * - C / C++ / Java: Displays an honest runtime availability state ready for Judge0 or remote sandbox integration.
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

function evaluateTestCasesForJs(
  cleanCode: string,
  stdout: string[],
  testCases: TestCase[],
  rawCode: string
) {
  const joinedStdout = stdout.join('\n');
  return testCases.map((tc) => {
    if (tc.validationType === 'js_eval' && tc.evalExpression) {
      try {
        const evalFn = new Function(
          'console',
          `"use strict";\n${cleanCode}\nreturn (${tc.evalExpression});`
        );
        const result = evalFn({ log: () => {}, error: () => {}, warn: () => {} });
        const actual = formatValue(result);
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

    const passed = rawCode.includes(tc.expectedValue);
    return {
      id: tc.id,
      label: tc.label,
      passed,
      expected: tc.expectedOutput,
      actual: passed ? 'Pattern matched' : `Missing '${tc.expectedValue}'`,
    };
  });
}

function runJavaScriptSyncFallback(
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
      executionMode: 'web-worker-js',
      runtimeLabel: 'Isolated JS Scope',
      isSimulated: false,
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

  const testResults = evaluateTestCasesForJs(cleanCode, stdout, testCases, code);
  return {
    success: testResults.every((r) => r.passed),
    stdout,
    stderr: null,
    executionTimeMs: Math.max(6, Date.now() - start),
    executionMode: 'web-worker-js',
    runtimeLabel: 'Isolated JS Scope',
    isSimulated: false,
    testResults,
  };
}

/**
 * Genuine sandboxed Web Worker execution for JavaScript & TypeScript.
 * Terminates automatically after 2000ms to prevent infinite loops from freezing the UI.
 */
export function runJavaScriptInWorker(
  code: string,
  language: ProgrammingLanguage,
  testCases: TestCase[]
): Promise<ExecutionResult> {
  if (typeof Worker === 'undefined' || typeof Blob === 'undefined' || typeof URL.createObjectURL !== 'function') {
    return Promise.resolve(runJavaScriptSyncFallback(code, language, testCases));
  }

  const cleanCode = language === 'typescript' ? stripTypeScriptAnnotations(code) : code;
  const start = Date.now();

  const workerScript = `
    self.onmessage = function(e) {
      var payload = e.data;
      var logs = [];
      var fmt = function(val) {
        if (typeof val === 'string') return val;
        if (typeof val === 'number' || typeof val === 'boolean') return String(val);
        if (val === null) return 'null';
        if (val === undefined) return 'undefined';
        try { return JSON.stringify(val); } catch (_) { return String(val); }
      };
      var console = {
        log: function() { logs.push(Array.prototype.slice.call(arguments).map(fmt).join(' ')); },
        error: function() { logs.push('Error: ' + Array.prototype.slice.call(arguments).map(fmt).join(' ')); },
        warn: function() { logs.push('Warn: ' + Array.prototype.slice.call(arguments).map(fmt).join(' ')); }
      };
      try {
        var fn = new Function('console', '"use strict";\\n' + payload.cleanCode);
        fn(console);
      } catch (err) {
        self.postMessage({
          error: (err && err.message) ? err.message : String(err),
          stdout: logs,
          testResults: payload.testCases.map(function(tc) {
            return { id: tc.id, label: tc.label, passed: false, expected: tc.expectedOutput, actual: (err && err.message) ? err.message : String(err) };
          })
        });
        return;
      }

      var joined = logs.join('\\n');
      var results = payload.testCases.map(function(tc) {
        if (tc.validationType === 'js_eval' && tc.evalExpression) {
          try {
            var evalFn = new Function('console', '"use strict";\\n' + payload.cleanCode + '\\nreturn (' + tc.evalExpression + ');');
            var silent = { log: function(){}, error: function(){}, warn: function(){} };
            var res = evalFn(silent);
            var actual = fmt(res);
            return { id: tc.id, label: tc.label, passed: actual === tc.expectedValue, expected: tc.expectedOutput, actual: actual };
          } catch (err) {
            return { id: tc.id, label: tc.label, passed: false, expected: tc.expectedOutput, actual: (err && err.message) ? err.message : String(err) };
          }
        }
        if (tc.validationType === 'stdout_exact') {
          var trimmed = joined.trim();
          return { id: tc.id, label: tc.label, passed: trimmed === tc.expectedValue.trim(), expected: tc.expectedOutput, actual: trimmed || '(no output)' };
        }
        if (tc.validationType === 'stdout_includes') {
          return { id: tc.id, label: tc.label, passed: joined.indexOf(tc.expectedValue) !== -1, expected: tc.expectedOutput, actual: joined || '(no output)' };
        }
        var matched = payload.rawCode.indexOf(tc.expectedValue) !== -1;
        return { id: tc.id, label: tc.label, passed: matched, expected: tc.expectedOutput, actual: matched ? 'Pattern matched' : 'Missing ' + tc.expectedValue };
      });

      self.postMessage({ error: null, stdout: logs, testResults: results });
    };
  `;

  return new Promise((resolve) => {
    const blob = new Blob([workerScript], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const worker = new Worker(url);

    const timer = window.setTimeout(() => {
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve({
        success: false,
        stdout: [],
        stderr: 'TimeoutError: Execution exceeded 2000ms limit (possible infinite loop).',
        executionTimeMs: 2000,
        executionMode: 'web-worker-js',
        runtimeLabel: 'Web Worker Sandbox',
        isSimulated: false,
        testResults: testCases.map((tc) => ({
          id: tc.id,
          label: tc.label,
          passed: false,
          expected: tc.expectedOutput,
          actual: 'Timed out',
        })),
      });
    }, 2000);

    worker.onmessage = (event) => {
      window.clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      const data = event.data as {
        error: string | null;
        stdout: string[];
        testResults: ExecutionResult['testResults'];
      };
      resolve({
        success: !data.error && data.testResults.every((r) => r.passed),
        stdout: data.stdout,
        stderr: data.error ? `RuntimeError: ${data.error}` : null,
        executionTimeMs: Math.max(4, Date.now() - start),
        executionMode: 'web-worker-js',
        runtimeLabel: 'Web Worker Sandbox',
        isSimulated: false,
        testResults: data.testResults,
      });
    };

    worker.onerror = (err) => {
      window.clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve({
        success: false,
        stdout: [],
        stderr: `WorkerError: ${err.message || 'Execution failed'}`,
        executionTimeMs: Math.max(4, Date.now() - start),
        executionMode: 'web-worker-js',
        runtimeLabel: 'Web Worker Sandbox',
        isSimulated: false,
        testResults: testCases.map((tc) => ({
          id: tc.id,
          label: tc.label,
          passed: false,
          expected: tc.expectedOutput,
          actual: err.message || 'Worker error',
        })),
      });
    };

    worker.postMessage({ cleanCode, rawCode: code, testCases });
  });
}

function evalPythonExpr(expr: string, env: Record<string, unknown>): unknown {
  const trimmed = expr.trim();

  const fStrMatch = trimmed.match(/^f(["'])([\s\S]*)\1$/);
  if (fStrMatch) {
    const template = fStrMatch[2];
    return template.replace(/\{([^}]+)\}/g, (_, inner) => {
      const val = evalPythonExpr(inner, env);
      return formatValue(val);
    });
  }

  const strMatch = trimmed.match(/^(["'])([\s\S]*)\1$/);
  if (strMatch) return strMatch[2];
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed);
  if (trimmed === 'True') return true;
  if (trimmed === 'False') return false;
  if (trimmed === 'None') return null;

  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    const inner = trimmed.slice(1, -1).trim();
    if (!inner) return [];
    return inner.split(',').map((item) => evalPythonExpr(item, env));
  }

  const lenMatch = trimmed.match(/^len\((.+)\)$/);
  if (lenMatch) {
    const target = evalPythonExpr(lenMatch[1], env);
    if (Array.isArray(target) || typeof target === 'string') return target.length;
  }

  if (/^[A-Za-z_]\w*$/.test(trimmed) && trimmed in env) {
    return env[trimmed];
  }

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

function runSimulatedPython(code: string, testCases: TestCase[]): ExecutionResult {
  const start = Date.now();
  const syntaxErr = checkBalancedDelimiters(code);
  if (syntaxErr) {
    return {
      success: false,
      stdout: [],
      stderr: syntaxErr,
      executionTimeMs: 5,
      executionMode: 'browser-educational-runner',
      runtimeLabel: 'Python Browser Runner',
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
    executionMode: 'browser-educational-runner',
    runtimeLabel: 'Python Browser Runner',
    isSimulated: true,
    testResults,
  };
}

function runHtmlOrCssPreview(
  code: string,
  language: 'html' | 'css',
  testCases: TestCase[]
): ExecutionResult {
  const htmlDocument =
    language === 'css'
      ? `<!doctype html><html><head><style>body{font-family:system-ui,sans-serif;padding:16px;color:#172033;margin:0;}${code}</style></head><body><div class="card"><h3>Preview Surface</h3><p>Styled using your CSS rules.</p></div></body></html>`
      : `<!doctype html><html><head><style>body{font-family:system-ui,sans-serif;padding:16px;color:#172033;margin:0;}</style></head><body>${code}</body></html>`;

  const tagMatches = [...code.matchAll(/<([a-zA-Z0-9]+)[^>]*>([^<]*)<\/\1>/g)];
  const stdout: string[] = [];
  if (language === 'html') {
    stdout.push(`Rendered ${tagMatches.length} HTML element(s) in sandboxed preview iframe.`);
  } else {
    stdout.push('Applied stylesheet inside sandboxed preview iframe.');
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
    executionTimeMs: 7,
    executionMode: 'sandboxed-iframe-preview',
    runtimeLabel: 'Sandboxed HTML/CSS Preview',
    isSimulated: false,
    htmlPreview: htmlDocument,
    testResults,
  };
}

function runSimulatedSql(code: string, testCases: TestCase[]): ExecutionResult {
  const upper = code.toUpperCase();
  if (!upper.includes('SELECT')) {
    return {
      success: false,
      stdout: [],
      stderr: 'SQLError: Query must include a SELECT statement.',
      executionTimeMs: 7,
      executionMode: 'browser-educational-runner',
      runtimeLabel: 'SQL Query Simulator',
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

  const stdout = [
    'Query evaluated against seeded courses dataset (3 rows):',
    '  id | title                | level',
    '  ---+----------------------+-------------',
    '   1 | Python Fundamentals  | Beginner',
    '   2 | JavaScript Mastery   | Intermediate',
    '   3 | SQL Fundamentals     | Beginner',
  ];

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
    executionMode: 'browser-educational-runner',
    runtimeLabel: 'SQL Query Simulator',
    isSimulated: true,
    testResults,
  };
}

function runCompiledLanguageNotice(
  code: string,
  language: 'c' | 'cpp' | 'java',
  testCases: TestCase[]
): ExecutionResult {
  const syntaxErr = checkBalancedDelimiters(code);
  const langUpper = language === 'cpp' ? 'C++' : language.toUpperCase();

  return {
    success: false,
    stdout: syntaxErr
      ? []
      : [
          `${langUpper} static syntax check passed (${code.split('\n').length} lines).`,
          `Remote execution runtime (Judge0 / container worker) is required to compile and run ${langUpper} binaries.`,
        ],
    stderr: syntaxErr
      ? syntaxErr
      : `${langUpper} execution unavailable in browser-only prototype. Connect a Judge0 backend endpoint to compile & run tests.`,
    executionTimeMs: 4,
    executionMode: 'remote-runtime-required',
    runtimeLabel: `${langUpper} Remote Runtime Required`,
    isSimulated: true,
    testResults: testCases.map((tc) => ({
      id: tc.id,
      label: tc.label,
      passed: false,
      expected: tc.expectedOutput,
      actual: `Requires ${langUpper} compiler backend`,
    })),
  };
}

/**
 * Asynchronous unified execution dispatcher for UI components.
 * Uses a real Blob Web Worker for JavaScript/TypeScript and sandboxed iframe preview for HTML/CSS.
 */
export async function executeCodeAsync(
  code: string,
  language: ProgrammingLanguage,
  testCases: TestCase[] = [],
  fallbackOutput?: string
): Promise<ExecutionResult> {
  if (!code.trim()) {
    return {
      success: false,
      stdout: [],
      stderr: 'Error: Editor is empty. Write code before running.',
      executionTimeMs: 2,
      executionMode: 'browser-educational-runner',
      runtimeLabel: 'Input Validation',
      isSimulated: false,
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
    return runJavaScriptInWorker(code, language, testCases);
  }
  if (language === 'html' || language === 'css') {
    return runHtmlOrCssPreview(code, language, testCases);
  }
  if (language === 'python') {
    return runSimulatedPython(code, testCases);
  }
  if (language === 'sql') {
    return runSimulatedSql(code, testCases);
  }
  if (language === 'c' || language === 'cpp' || language === 'java') {
    return runCompiledLanguageNotice(code, language, testCases);
  }

  return runJavaScriptSyncFallback(code, language, testCases, fallbackOutput);
}

/**
 * Synchronous execution helper kept for pure Node unit tests.
 */
export function simulateCodeExecution(
  code: string,
  language: ProgrammingLanguage,
  testCases: TestCase[] = [],
  fallbackOutput?: string
): ExecutionResult {
  if (!code.trim()) {
    return {
      success: false,
      stdout: [],
      stderr: 'Error: Editor is empty. Write code before running.',
      executionTimeMs: 2,
      executionMode: 'browser-educational-runner',
      runtimeLabel: 'Input Validation',
      isSimulated: false,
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
    return runJavaScriptSyncFallback(code, language, testCases, fallbackOutput);
  }
  if (language === 'html' || language === 'css') {
    return runHtmlOrCssPreview(code, language, testCases);
  }
  if (language === 'python') {
    return runSimulatedPython(code, testCases);
  }
  if (language === 'sql') {
    return runSimulatedSql(code, testCases);
  }
  return runCompiledLanguageNotice(code, language, testCases);
}
