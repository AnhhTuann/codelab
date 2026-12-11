import { transform as sucraseTransform } from 'sucrase';
import { buildSafeHtmlPreviewDocument, evaluateHtmlCssTests } from './htmlDomEvaluator';
import { defaultRemoteCompilerAdapter, isRemoteOnlyLanguage } from './remoteCompiler';
import { runSqlInWasm } from './sqlRunner';
import type {
  CodeDiagnostic,
  ExecutionResult,
  ProgrammingLanguage,
  TestCase,
  TestCaseResult,
} from '../types/codelab';

/**
 * CodeLab Execution & Isolation Boundaries
 *
 * 1. JavaScript / TypeScript (Browser):
 *    - TypeScript is compiled using Sucrase (AST-based TypeScript transpiler).
 *    - Executed inside an ephemeral `<iframe sandbox="allow-scripts">` WITHOUT `allow-same-origin`
 *      so it runs under an opaque `null` origin with zero access to parent DOM, localStorage,
 *      cookies, or application state, enforced with a strict CSP (`connect-src 'none'`) and
 *      a nonce-validated postMessage protocol + timeout cleanup.
 *    - Note: Browser sandboxing protects the learning workspace UI; production multi-tenant
 *      grading and hidden test suites require isolated server-side execution containers.
 *
 * 2. Python 3:
 *    - Runs inside a dedicated Pyodide WebAssembly Web Worker (`/runtimes/pyodide/`), never on the
 *      main thread. Browser WASM execution is an educational runtime, not a multi-tenant boundary.
 *
 * 3. SQL:
 *    - Runs in an ephemeral in-memory SQLite WebAssembly instance (`sql.js`) seeded per execution.
 *
 * 4. HTML / CSS:
 *    - Rendered in `<iframe sandbox="">` with `script-src 'none'` CSP and evaluated via DOM/CSS checks.
 *
 * 5. C / C++ / Java:
 *    - Delegated to `RemoteCompilerAdapter` (Judge0 / container runner). Reports unavailable honestly
 *      when no remote compiler backend is attached.
 */

export const MAX_SOURCE_CODE_BYTES = 64 * 1024;
export const MAX_STDOUT_LINES = 500;
export const MAX_OUTPUT_CHARS = 32 * 1024;
export const DEFAULT_EXECUTION_TIMEOUT_MS = 2500;
export const PYTHON_EXECUTION_TIMEOUT_MS = 15000;

export interface TypeScriptCompileResult {
  ok: boolean;
  code: string;
  error?: string;
  diagnostics?: CodeDiagnostic[];
}

export function compileTypeScript(sourceCode: string): TypeScriptCompileResult {
  try {
    const out = sucraseTransform(sourceCode, {
      transforms: ['typescript'],
      disableESTransforms: true,
    });
    return { ok: true, code: out.code };
  } catch (err) {
    const anyErr = err as Error & { loc?: { line?: number; column?: number } };
    const line = anyErr.loc?.line ?? 1;
    const column = anyErr.loc?.column ?? 1;
    const message = anyErr.message || 'TypeScript compilation failed';
    return {
      ok: false,
      code: '',
      error: `CompilationError (line ${line}:${column}): ${message}`,
      diagnostics: [{ line, column, message, severity: 'error' }],
    };
  }
}

function makeFailedTestResults(
  testCases: TestCase[],
  actual: string,
  error?: string
): TestCaseResult[] {
  return testCases.map((tc) => ({
    id: tc.id,
    label: tc.label,
    passed: false,
    expected: tc.expectedOutput,
    actual,
    error,
  }));
}

function generateNonce(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `nonce_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
}

function parseErrorLine(err: unknown): number {
  if (!(err instanceof Error) || !err.stack) return 1;
  const match = err.stack.match(/<anonymous>:(\d+):(\d+)/) || err.stack.match(/line (\d+)/i);
  if (!match) return 1;
  const line = Number(match[1]);
  return Number.isFinite(line) && line > 1 ? Math.max(1, line - 2) : 1;
}

/**
 * Execute JS (or compiled TS) in an isolated opaque-origin sandboxed iframe (`sandbox="allow-scripts"`, NO `allow-same-origin`).
 */
function runJavaScriptInSandboxedIframe(
  executableJs: string,
  rawSource: string,
  language: 'javascript' | 'typescript',
  testCases: TestCase[],
  timeoutMs: number
): Promise<ExecutionResult> {
  const start = Date.now();
  const nonce = generateNonce();

  const serializedPayload = JSON.stringify({
    nonce,
    executableJs,
    rawSource,
    testCases,
    maxLines: MAX_STDOUT_LINES,
    maxChars: MAX_OUTPUT_CHARS,
  })
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');

  const srcDoc = `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; connect-src 'none'; img-src 'none'; style-src 'none'; font-src 'none'; frame-src 'none';">
</head>
<body>
<script>
(function() {
  var PAYLOAD = ${serializedPayload};
  var logs = [];
  var totalChars = 0;
  var truncated = false;

  // Defense-in-depth: block network constructors in addition to CSP connect-src 'none'
  try {
    Object.defineProperty(window, 'fetch', { value: function() { return Promise.reject(new Error('Network disabled in sandbox')); } });
    Object.defineProperty(window, 'XMLHttpRequest', { value: function() { throw new Error('Network disabled in sandbox'); } });
    Object.defineProperty(window, 'WebSocket', { value: function() { throw new Error('Network disabled in sandbox'); } });
    Object.defineProperty(window, 'EventSource', { value: function() { throw new Error('Network disabled in sandbox'); } });
  } catch (_) {}

  function fmt(val) {
    if (typeof val === 'string') return val;
    if (typeof val === 'number' || typeof val === 'boolean') return String(val);
    if (val === null) return 'null';
    if (val === undefined) return 'undefined';
    try { return JSON.stringify(val); } catch (_) { return String(val); }
  }

  function pushLog(prefix, args) {
    if (logs.length >= PAYLOAD.maxLines || totalChars >= PAYLOAD.maxChars) {
      truncated = true;
      return;
    }
    var line = prefix + Array.prototype.slice.call(args).map(fmt).join(' ');
    if (totalChars + line.length > PAYLOAD.maxChars) {
      line = line.slice(0, Math.max(0, PAYLOAD.maxChars - totalChars));
      truncated = true;
    }
    totalChars += line.length;
    logs.push(line);
  }

  var sandboxConsole = {
    log: function() { pushLog('', arguments); },
    info: function() { pushLog('', arguments); },
    warn: function() { pushLog('Warn: ', arguments); },
    error: function() { pushLog('Error: ', arguments); }
  };

  function postResult(res) {
    window.parent.postMessage({ nonce: PAYLOAD.nonce, result: res }, '*');
  }

  (async function run() {
    var runtimeError = null;
    try {
      var AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
      var fn = new AsyncFunction('console', '"use strict";\\n' + PAYLOAD.executableJs);
      await fn(sandboxConsole);
    } catch (err) {
      runtimeError = (err && err.message) ? err.message : String(err);
    }

    var joined = logs.join('\\n');
    var silentConsole = { log: function(){}, info: function(){}, warn: function(){}, error: function(){} };
    var testResults = [];

    for (var i = 0; i < PAYLOAD.testCases.length; i++) {
      var tc = PAYLOAD.testCases[i];
      if (runtimeError) {
        testResults.push({
          id: tc.id,
          label: tc.label,
          passed: false,
          expected: tc.expectedOutput,
          actual: runtimeError,
          error: runtimeError
        });
        continue;
      }

      if (tc.validationType === 'function_call' || (tc.validationType === 'js_eval' && tc.evalExpression)) {
        try {
          var callExpr = '';
          if (tc.validationType === 'function_call' && tc.functionName) {
            callExpr = tc.functionName + '.apply(null, ' + JSON.stringify(tc.args || []) + ')';
          } else {
            callExpr = tc.evalExpression;
          }
          var AsyncEval = Object.getPrototypeOf(async function(){}).constructor;
          var evalFn = new AsyncEval('console', '"use strict";\\n' + PAYLOAD.executableJs + '\\nreturn await (' + callExpr + ');');
          var val = await evalFn(silentConsole);
          var actual = fmt(val);
          var passed = tc.expectedJson !== undefined
            ? fmt(tc.expectedJson) === actual
            : actual === tc.expectedValue;
          testResults.push({
            id: tc.id,
            label: tc.label,
            passed: passed,
            expected: tc.expectedOutput,
            actual: actual
          });
        } catch (err) {
          var msg = (err && err.message) ? err.message : String(err);
          testResults.push({
            id: tc.id,
            label: tc.label,
            passed: false,
            expected: tc.expectedOutput,
            actual: msg,
            error: msg
          });
        }
      } else if (tc.validationType === 'stdout_exact') {
        var trimmed = joined.trim();
        testResults.push({
          id: tc.id,
          label: tc.label,
          passed: trimmed === tc.expectedValue.trim(),
          expected: tc.expectedOutput,
          actual: trimmed || '(no output)'
        });
      } else if (tc.validationType === 'stdout_includes') {
        testResults.push({
          id: tc.id,
          label: tc.label,
          passed: joined.indexOf(tc.expectedValue) !== -1,
          expected: tc.expectedOutput,
          actual: joined || '(no output)'
        });
      } else {
        var matched = PAYLOAD.rawSource.indexOf(tc.expectedValue) !== -1;
        testResults.push({
          id: tc.id,
          label: tc.label,
          passed: matched,
          expected: tc.expectedOutput,
          actual: matched ? 'Pattern matched' : 'Missing ' + tc.expectedValue
        });
      }
    }

    postResult({
      runtimeError: runtimeError,
      stdout: logs,
      truncated: truncated,
      testResults: testResults
    });
  })();
})();
</script>
</body>
</html>`;

  return new Promise((resolve) => {
    const iframe = document.createElement('iframe');
    iframe.setAttribute('sandbox', 'allow-scripts');
    iframe.style.display = 'none';
    iframe.setAttribute('aria-hidden', 'true');

    let settled = false;
    let timerId: number | null = null;

    const cleanup = () => {
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }
      window.removeEventListener('message', onMessage);
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    };

    const onMessage = (event: MessageEvent) => {
      if (settled) return;
      if (event.source !== iframe.contentWindow) return;
      if (event.origin !== 'null') return;
      const msg = event.data as {
        nonce?: string;
        result?: {
          runtimeError: string | null;
          stdout: string[];
          truncated: boolean;
          testResults: TestCaseResult[];
        };
      } | null;
      if (!msg || msg.nonce !== nonce || !msg.result) return;

      settled = true;
      cleanup();

      const { runtimeError, stdout, truncated, testResults } = msg.result;
      resolve({
        success: !runtimeError && testResults.every((r) => r.passed),
        stdout,
        stderr: runtimeError ? `RuntimeError: ${runtimeError}` : null,
        errorType: runtimeError ? 'runtime' : undefined,
        diagnostics: runtimeError
          ? [{ line: 1, message: runtimeError, severity: 'error' }]
          : undefined,
        executionTimeMs: Math.max(4, Date.now() - start),
        executionMode: 'sandboxed-iframe-js',
        runtimeLabel:
          language === 'typescript'
            ? 'Sucrase TS + Sandboxed Iframe'
            : 'Sandboxed Iframe (Opaque Origin)',
        isSimulated: false,
        truncated,
        testResults,
      });
    };

    window.addEventListener('message', onMessage);

    timerId = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve({
        success: false,
        stdout: [],
        stderr: `TimeoutError: Execution exceeded ${timeoutMs}ms limit (possible infinite loop).`,
        errorType: 'timeout',
        diagnostics: [{ line: 1, message: 'Execution timed out', severity: 'error' }],
        executionTimeMs: timeoutMs,
        executionMode: 'sandboxed-iframe-js',
        runtimeLabel:
          language === 'typescript'
            ? 'Sucrase TS + Sandboxed Iframe'
            : 'Sandboxed Iframe (Opaque Origin)',
        isSimulated: false,
        testResults: makeFailedTestResults(testCases, 'Timed out', 'Execution timeout'),
      });
    }, timeoutMs);

    iframe.srcdoc = srcDoc;
    document.body.appendChild(iframe);
  });
}

function formatNodeValue(val: unknown): string {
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

/**
 * Isolated Node VM execution path used exclusively during Node.js automated tests (never browser main thread).
 */
async function runJavaScriptInNodeVm(
  executableJs: string,
  rawSource: string,
  language: 'javascript' | 'typescript',
  testCases: TestCase[],
  timeoutMs: number
): Promise<ExecutionResult> {
  const start = Date.now();
  const vmModuleName = 'node:vm';
  const vm = (await import(/* @vite-ignore */ vmModuleName)) as typeof import('node:vm');

  const logs: string[] = [];
  let totalChars = 0;
  let truncated = false;

  const pushLog = (prefix: string, args: unknown[]) => {
    if (logs.length >= MAX_STDOUT_LINES || totalChars >= MAX_OUTPUT_CHARS) {
      truncated = true;
      return;
    }
    let line = prefix + args.map(formatNodeValue).join(' ');
    if (totalChars + line.length > MAX_OUTPUT_CHARS) {
      line = line.slice(0, Math.max(0, MAX_OUTPUT_CHARS - totalChars));
      truncated = true;
    }
    totalChars += line.length;
    logs.push(line);
  };

  const sandboxConsole = {
    log: (...args: unknown[]) => pushLog('', args),
    info: (...args: unknown[]) => pushLog('', args),
    warn: (...args: unknown[]) => pushLog('Warn: ', args),
    error: (...args: unknown[]) => pushLog('Error: ', args),
  };

  const context = vm.createContext({
    console: sandboxConsole,
    Math,
    JSON,
    Array,
    Object,
    String,
    Number,
    Boolean,
    Map,
    Set,
    Date,
    RegExp,
    Error,
    TypeError,
    RangeError,
    parseInt,
    parseFloat,
    isNaN,
    isFinite,
    Promise,
    setTimeout: undefined,
    fetch: undefined,
  });

  try {
    const maybePromise = vm.runInContext(
      `"use strict";\n${executableJs}`,
      context,
      { timeout: timeoutMs }
    );
    if (maybePromise && typeof (maybePromise as Promise<unknown>).then === 'function') {
      await (maybePromise as Promise<unknown>);
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    const isTimeout = /timed out/i.test(message);
    return {
      success: false,
      stdout: logs,
      stderr: isTimeout ? `TimeoutError: ${message}` : `RuntimeError: ${message}`,
      errorType: isTimeout ? 'timeout' : 'runtime',
      diagnostics: [{ line: parseErrorLine(err), message, severity: 'error' }],
      executionTimeMs: Math.max(4, Date.now() - start),
      executionMode: 'sandboxed-iframe-js',
      runtimeLabel:
        language === 'typescript' ? 'Sucrase TS + Node VM' : 'Isolated Node VM',
      isSimulated: false,
      truncated,
      testResults: makeFailedTestResults(testCases, message, message),
    };
  }

  const joined = logs.join('\n');
  const testResults: TestCaseResult[] = [];
  for (const tc of testCases) {
    if (tc.validationType === 'function_call' || (tc.validationType === 'js_eval' && tc.evalExpression)) {
      try {
        const callExpr =
          tc.validationType === 'function_call' && tc.functionName
            ? `${tc.functionName}.apply(null, ${JSON.stringify(tc.args ?? [])})`
            : tc.evalExpression!;
        let val = vm.runInContext(callExpr, context, { timeout: timeoutMs });
        if (val && typeof (val as Promise<unknown>).then === 'function') {
          val = await (val as Promise<unknown>);
        }
        const actual = formatNodeValue(val);
        const passed =
          tc.expectedJson !== undefined
            ? formatNodeValue(tc.expectedJson) === actual
            : actual === tc.expectedValue;
        testResults.push({
          id: tc.id,
          label: tc.label,
          passed,
          expected: tc.expectedOutput,
          actual,
        });
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        testResults.push({
          id: tc.id,
          label: tc.label,
          passed: false,
          expected: tc.expectedOutput,
          actual: msg,
          error: msg,
        });
      }
    } else if (tc.validationType === 'stdout_exact') {
      const trimmed = joined.trim();
      testResults.push({
        id: tc.id,
        label: tc.label,
        passed: trimmed === tc.expectedValue.trim(),
        expected: tc.expectedOutput,
        actual: trimmed || '(no output)',
      });
    } else if (tc.validationType === 'stdout_includes') {
      testResults.push({
        id: tc.id,
        label: tc.label,
        passed: joined.includes(tc.expectedValue),
        expected: tc.expectedOutput,
        actual: joined || '(no output)',
      });
    } else {
      const matched = rawSource.includes(tc.expectedValue);
      testResults.push({
        id: tc.id,
        label: tc.label,
        passed: matched,
        expected: tc.expectedOutput,
        actual: matched ? 'Pattern matched' : `Missing '${tc.expectedValue}'`,
      });
    }
  }

  return {
    success: testResults.every((r) => r.passed),
    stdout: logs,
    stderr: null,
    executionTimeMs: Math.max(4, Date.now() - start),
    executionMode: 'sandboxed-iframe-js',
    runtimeLabel: language === 'typescript' ? 'Sucrase TS + Node VM' : 'Isolated Node VM',
    isSimulated: false,
    truncated,
    testResults,
  };
}

// Persistent dedicated Pyodide Worker manager (recreated cleanly on timeout)
let activePyWorker: Worker | null = null;

function getOrCreatePyodideWorker(): Worker {
  if (!activePyWorker) {
    activePyWorker = new Worker(new URL('./pyodideWorker.ts', import.meta.url), {
      type: 'module',
    });
  }
  return activePyWorker;
}

function terminatePyodideWorker(): void {
  if (activePyWorker) {
    activePyWorker.terminate();
    activePyWorker = null;
  }
}

async function runPythonInDedicatedWorker(
  code: string,
  testCases: TestCase[],
  timeoutMs: number
): Promise<ExecutionResult> {
  const start = Date.now();
  const reqId = generateNonce();
  const worker = getOrCreatePyodideWorker();

  return new Promise((resolve) => {
    let settled = false;
    let timerId: number | null = null;

    const cleanup = () => {
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }
      worker.removeEventListener('message', onMessage);
      worker.removeEventListener('error', onError);
    };

    const onMessage = (
      event: MessageEvent<{
        id: string;
        stdout: string[];
        stderr: string | null;
        errorInfo: { type: 'compilation' | 'runtime'; message: string; line: number; column: number } | null;
        truncated: boolean;
        testResults: TestCaseResult[];
      }>
    ) => {
      if (settled || event.data?.id !== reqId) return;
      settled = true;
      cleanup();
      const data = event.data;
      resolve({
        success: !data.errorInfo && data.testResults.every((r) => r.passed),
        stdout: data.stdout,
        stderr: data.stderr,
        errorType: data.errorInfo?.type,
        diagnostics: data.errorInfo
          ? [
              {
                line: data.errorInfo.line,
                column: data.errorInfo.column,
                message: data.errorInfo.message,
                severity: 'error',
              },
            ]
          : undefined,
        executionTimeMs: Math.max(8, Date.now() - start),
        executionMode: 'pyodide-worker',
        runtimeLabel: 'Python 3 (Pyodide WebAssembly Worker)',
        isSimulated: false,
        truncated: data.truncated,
        testResults: data.testResults,
      });
    };

    const onError = (err: ErrorEvent) => {
      if (settled) return;
      settled = true;
      cleanup();
      terminatePyodideWorker();
      const msg = err.message || 'Python worker failed';
      resolve({
        success: false,
        stdout: [],
        stderr: `RuntimeError: ${msg}`,
        errorType: 'runtime',
        diagnostics: [{ line: 1, message: msg, severity: 'error' }],
        executionTimeMs: Math.max(5, Date.now() - start),
        executionMode: 'pyodide-worker',
        runtimeLabel: 'Python 3 (Pyodide WebAssembly Worker)',
        isSimulated: false,
        testResults: makeFailedTestResults(testCases, msg, msg),
      });
    };

    worker.addEventListener('message', onMessage);
    worker.addEventListener('error', onError);

    timerId = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      terminatePyodideWorker();
      resolve({
        success: false,
        stdout: [],
        stderr: `TimeoutError: Python execution exceeded ${timeoutMs}ms limit (possible infinite loop).`,
        errorType: 'timeout',
        diagnostics: [{ line: 1, message: 'Execution timed out', severity: 'error' }],
        executionTimeMs: timeoutMs,
        executionMode: 'pyodide-worker',
        runtimeLabel: 'Python 3 (Pyodide WebAssembly Worker)',
        isSimulated: false,
        testResults: makeFailedTestResults(testCases, 'Timed out', 'TimeoutError'),
      });
    }, timeoutMs);

    worker.postMessage({
      id: reqId,
      code,
      testCases,
      maxStdoutLines: MAX_STDOUT_LINES,
      maxOutputChars: MAX_OUTPUT_CHARS,
    });
  });
}

// Node.js Pyodide runner used exclusively for CLI automated tests
let nodePyodidePromise: Promise<{
  runPythonAsync: (code: string) => Promise<unknown>;
  globals: { set: (k: string, v: unknown) => void };
}> | null = null;
let nodeHarnessInstalled = false;

async function runPythonInNode(code: string, testCases: TestCase[]): Promise<ExecutionResult> {
  const start = Date.now();
  if (!nodePyodidePromise) {
    const pyodidePkg = 'pyodide';
    nodePyodidePromise = import(/* @vite-ignore */ pyodidePkg).then((mod) =>
      (mod as { loadPyodide: () => Promise<NonNullable<typeof nodePyodidePromise> extends Promise<infer T> ? T : never> }).loadPyodide()
    );
  }
  const py = await nodePyodidePromise;
  if (!nodeHarnessInstalled) {
    await py.runPythonAsync(`
import io, json, sys, traceback, builtins

def _codelab_node_exec(user_code, test_cases_json, max_lines, max_chars):
    test_cases = json.loads(test_cases_json)
    stdout_buf = io.StringIO()
    orig_stdout, orig_input = sys.stdout, builtins.input
    default_inputs = []
    for tc in test_cases:
        if tc.get("stdinLines"):
            default_inputs = list(tc["stdinLines"])
            break
    if not default_inputs:
        default_inputs = ["Alex", "22", "Python"]
    input_iter = iter(default_inputs)
    def _safe_input(prompt=""):
        if prompt:
            stdout_buf.write(str(prompt))
        return next(input_iter, "")
    ns = {"__name__": "__main__"}
    err_info = None
    try:
        sys.stdout = stdout_buf
        builtins.input = _safe_input
        exec(compile(user_code, "<codelab>", "exec"), ns, ns)
    except SyntaxError as exc:
        err_info = {"type": "compilation", "message": f"SyntaxError: {exc.msg} (line {exc.lineno})", "line": exc.lineno or 1}
    except Exception as exc:
        err_info = {"type": "runtime", "message": f"{type(exc).__name__}: {exc}", "line": 1}
    finally:
        sys.stdout = orig_stdout
        builtins.input = orig_input
    raw = stdout_buf.getvalue()[:max_chars]
    lines = raw.splitlines()[:max_lines]
    joined = "\\n".join(lines)
    results = []
    for tc in test_cases:
        vtype = tc["validationType"]
        expected_val = tc.get("expectedValue", "")
        if err_info:
            results.append({"id": tc["id"], "label": tc["label"], "passed": False, "expected": tc["expectedOutput"], "actual": err_info["message"], "error": err_info["message"]})
            continue
        if vtype == "function_call" or (vtype == "js_eval" and tc.get("evalExpression")):
            try:
                fn_name = tc.get("functionName")
                if fn_name and fn_name in ns:
                    val = ns[fn_name](*(tc.get("args") or []))
                else:
                    val = eval(tc["evalExpression"], ns, ns)
                if "expectedJson" in tc and tc["expectedJson"] is not None:
                    passed = val == tc["expectedJson"]
                else:
                    s = "true" if val is True else ("false" if val is False else ("null" if val is None else (json.dumps(val, separators=(",", ":")) if isinstance(val, (list, dict)) else str(val))))
                    passed = s == str(expected_val)
                disp = "true" if val is True else ("false" if val is False else (json.dumps(val, separators=(",", ":")) if isinstance(val, (list, dict)) else str(val)))
                results.append({"id": tc["id"], "label": tc["label"], "passed": passed, "expected": tc["expectedOutput"], "actual": disp})
            except Exception as exc:
                m = f"{type(exc).__name__}: {exc}"
                results.append({"id": tc["id"], "label": tc["label"], "passed": False, "expected": tc["expectedOutput"], "actual": m, "error": m})
        elif vtype == "stdout_exact":
            act = joined.strip()
            results.append({"id": tc["id"], "label": tc["label"], "passed": act == str(expected_val).strip(), "expected": tc["expectedOutput"], "actual": act or "(no output)"})
        elif vtype == "stdout_includes":
            results.append({"id": tc["id"], "label": tc["label"], "passed": str(expected_val) in joined, "expected": tc["expectedOutput"], "actual": joined or "(no output)"})
        else:
            ok = str(expected_val) in user_code
            results.append({"id": tc["id"], "label": tc["label"], "passed": ok, "expected": tc["expectedOutput"], "actual": "Pattern matched" if ok else f"Missing '{expected_val}'"})
    return json.dumps({"stdout": lines, "errorInfo": err_info, "testResults": results})
`);
    nodeHarnessInstalled = true;
  }

  py.globals.set('_cl_code', code);
  py.globals.set('_cl_tests', JSON.stringify(testCases));
  py.globals.set('_cl_lines', MAX_STDOUT_LINES);
  py.globals.set('_cl_chars', MAX_OUTPUT_CHARS);

  const raw = (await py.runPythonAsync(
    '_codelab_node_exec(_cl_code, _cl_tests, _cl_lines, _cl_chars)'
  )) as string;
  const parsed = JSON.parse(raw) as {
    stdout: string[];
    errorInfo: { type: 'compilation' | 'runtime'; message: string; line: number } | null;
    testResults: TestCaseResult[];
  };

  return {
    success: !parsed.errorInfo && parsed.testResults.every((r) => r.passed),
    stdout: parsed.stdout,
    stderr: parsed.errorInfo ? parsed.errorInfo.message : null,
    errorType: parsed.errorInfo?.type,
    diagnostics: parsed.errorInfo
      ? [{ line: parsed.errorInfo.line, message: parsed.errorInfo.message, severity: 'error' }]
      : undefined,
    executionTimeMs: Math.max(5, Date.now() - start),
    executionMode: 'pyodide-worker',
    runtimeLabel: 'Python 3 (Pyodide WebAssembly)',
    isSimulated: false,
    testResults: parsed.testResults,
  };
}

function runHtmlOrCss(
  code: string,
  language: 'html' | 'css',
  testCases: TestCase[]
): ExecutionResult {
  const start = Date.now();
  const htmlPreview = buildSafeHtmlPreviewDocument(code, language);
  const testResults = evaluateHtmlCssTests(code, language, testCases);
  const stdout =
    language === 'html'
      ? ['Rendered HTML document inside script-disabled sandboxed preview frame.']
      : ['Applied CSS rules inside script-disabled sandboxed preview frame.'];

  return {
    success: testResults.every((t) => t.passed),
    stdout,
    stderr: null,
    executionTimeMs: Math.max(4, Date.now() - start),
    executionMode: 'sandboxed-iframe-preview',
    runtimeLabel: 'Sandboxed HTML/CSS Preview (Scripts Disabled)',
    isSimulated: false,
    htmlPreview,
    testResults,
  };
}

/**
 * Unified asynchronous execution dispatcher across all supported languages.
 */
export async function executeCodeAsync(
  code: string,
  language: ProgrammingLanguage,
  testCases: TestCase[] = [],
  _unusedFallbackOutput?: string,
  options?: { timeoutMs?: number }
): Promise<ExecutionResult> {
  if (!code.trim()) {
    return {
      success: false,
      stdout: [],
      stderr: 'ValidationError: Editor is empty. Write code before running.',
      errorType: 'validation',
      executionTimeMs: 1,
      executionMode: 'validation-error',
      runtimeLabel: 'Input Validation',
      isSimulated: false,
      testResults: makeFailedTestResults(testCases, 'Empty submission', 'Empty submission'),
    };
  }

  const byteSize = new TextEncoder().encode(code).length;
  if (byteSize > MAX_SOURCE_CODE_BYTES) {
    return {
      success: false,
      stdout: [],
      stderr: `ValidationError: Source code (${byteSize} bytes) exceeds ${MAX_SOURCE_CODE_BYTES} byte limit.`,
      errorType: 'validation',
      executionTimeMs: 1,
      executionMode: 'validation-error',
      runtimeLabel: 'Size Limit Guard',
      isSimulated: false,
      testResults: makeFailedTestResults(testCases, 'Source code too large', 'Size limit exceeded'),
    };
  }

  if (language === 'javascript' || language === 'typescript') {
    let executableJs = code;
    if (language === 'typescript') {
      const compiled = compileTypeScript(code);
      if (!compiled.ok) {
        return {
          success: false,
          stdout: [],
          stderr: compiled.error ?? 'CompilationError: Invalid TypeScript syntax',
          errorType: 'compilation',
          diagnostics: compiled.diagnostics,
          executionTimeMs: 2,
          executionMode: 'sandboxed-iframe-js',
          runtimeLabel: 'Sucrase TypeScript Compiler',
          isSimulated: false,
          testResults: makeFailedTestResults(
            testCases,
            compiled.error ?? 'Compilation failed',
            'CompilationError'
          ),
        };
      }
      executableJs = compiled.code;
    }

    const timeoutMs = options?.timeoutMs ?? DEFAULT_EXECUTION_TIMEOUT_MS;
    if (typeof document !== 'undefined' && typeof window !== 'undefined') {
      return runJavaScriptInSandboxedIframe(executableJs, code, language, testCases, timeoutMs);
    }
    return runJavaScriptInNodeVm(executableJs, code, language, testCases, timeoutMs);
  }

  if (language === 'python') {
    const timeoutMs = options?.timeoutMs ?? PYTHON_EXECUTION_TIMEOUT_MS;
    if (typeof Worker !== 'undefined' && typeof window !== 'undefined') {
      return runPythonInDedicatedWorker(code, testCases, timeoutMs);
    }
    return runPythonInNode(code, testCases);
  }

  if (language === 'sql') {
    return runSqlInWasm(code, testCases);
  }

  if (language === 'html' || language === 'css') {
    return runHtmlOrCss(code, language, testCases);
  }

  if (isRemoteOnlyLanguage(language)) {
    return defaultRemoteCompilerAdapter.execute({
      language,
      sourceCode: code,
      timeoutMs: options?.timeoutMs,
      testCases,
    });
  }

  return {
    success: false,
    stdout: [],
    stderr: `Unsupported language: ${language}`,
    errorType: 'unavailable',
    executionTimeMs: 0,
    executionMode: 'validation-error',
    runtimeLabel: 'Unsupported Language',
    isSimulated: false,
    testResults: makeFailedTestResults(testCases, 'Unsupported language', 'Unsupported language'),
  };
}
