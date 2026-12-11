/// <reference lib="webworker" />
import type { TestCase, TestCaseResult } from '../types/codelab';

interface WorkerRequest {
  id: string;
  code: string;
  testCases: TestCase[];
  maxStdoutLines: number;
  maxOutputChars: number;
}

interface PyodideInstance {
  runPythonAsync: (code: string) => Promise<unknown>;
  globals: {
    set: (name: string, value: unknown) => void;
  };
}

let pyodideReady: Promise<PyodideInstance> | null = null;

async function ensurePyodide(): Promise<PyodideInstance> {
  if (!pyodideReady) {
    const origin = self.location.origin;
    const loaderUrl = `${origin}/runtimes/pyodide/pyodide.mjs`;
    pyodideReady = import(/* @vite-ignore */ loaderUrl)
      .then(async (mod: { loadPyodide: (opts: { indexURL: string }) => Promise<PyodideInstance> }) => {
        return mod.loadPyodide({
          indexURL: `${origin}/runtimes/pyodide/`,
        });
      })
      .catch((err) => {
        pyodideReady = null;
        throw err;
      });
  }
  return pyodideReady;
}

const PYTHON_HARNESS = `
import io
import json
import sys
import traceback
import builtins

def _codelab_execute(user_code, test_cases_json, max_lines, max_chars):
    test_cases = json.loads(test_cases_json)
    stdout_buf = io.StringIO()
    stderr_buf = io.StringIO()
    orig_stdout, orig_stderr, orig_input = sys.stdout, sys.stderr, builtins.input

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
        try:
            return next(input_iter)
        except StopIteration:
            return ""

    namespace = {"__name__": "__main__"}
    error_info = None

    try:
        sys.stdout = stdout_buf
        sys.stderr = stderr_buf
        builtins.input = _safe_input
        compiled = compile(user_code, "<codelab>", "exec")
        exec(compiled, namespace, namespace)
    except SyntaxError as exc:
        error_info = {
            "type": "compilation",
            "message": f"SyntaxError: {exc.msg} (line {exc.lineno})",
            "line": exc.lineno or 1,
            "column": exc.offset or 1,
        }
    except Exception as exc:
        tb = traceback.extract_tb(exc.__traceback__)
        user_line = 1
        for frame in reversed(tb):
            if frame.filename == "<codelab>":
                user_line = frame.lineno
                break
        error_info = {
            "type": "runtime",
            "message": f"{type(exc).__name__}: {exc}",
            "line": user_line,
            "column": 1,
        }
    finally:
        sys.stdout = orig_stdout
        sys.stderr = orig_stderr
        builtins.input = orig_input

    raw_out = stdout_buf.getvalue()
    truncated = False
    if len(raw_out) > max_chars:
        raw_out = raw_out[:max_chars]
        truncated = True
    lines = raw_out.splitlines()
    if len(lines) > max_lines:
        lines = lines[:max_lines]
        truncated = True
    joined_out = "\\n".join(lines)

    test_results = []
    for tc in test_cases:
        tc_id = tc["id"]
        label = tc["label"]
        expected_out = tc["expectedOutput"]
        expected_val = tc.get("expectedValue", "")
        vtype = tc["validationType"]

        if error_info is not None:
            test_results.append({
                "id": tc_id,
                "label": label,
                "passed": False,
                "expected": expected_out,
                "actual": error_info["message"],
                "error": error_info["message"],
            })
            continue

        if vtype == "function_call" or (vtype == "js_eval" and tc.get("evalExpression")):
            try:
                fn_name = tc.get("functionName")
                if fn_name and fn_name in namespace:
                    args = tc.get("args") or []
                    actual_val = namespace[fn_name](*args)
                elif tc.get("evalExpression"):
                    actual_val = eval(tc["evalExpression"], namespace, namespace)
                else:
                    raise NameError(f"Function '{fn_name}' is not defined")

                if "expectedJson" in tc and tc["expectedJson"] is not None:
                    passed = actual_val == tc["expectedJson"]
                else:
                    if isinstance(actual_val, bool):
                        actual_str = "true" if actual_val else "false"
                    elif actual_val is None:
                        actual_str = "null"
                    elif isinstance(actual_val, (list, dict)):
                        actual_str = json.dumps(actual_val, separators=(",", ":"))
                    else:
                        actual_str = str(actual_val)
                    passed = actual_str == str(expected_val)

                actual_display = (
                    json.dumps(actual_val, separators=(",", ":"))
                    if isinstance(actual_val, (list, dict, bool)) or actual_val is None
                    else str(actual_val)
                )
                if isinstance(actual_val, bool):
                    actual_display = "true" if actual_val else "false"
                test_results.append({
                    "id": tc_id,
                    "label": label,
                    "passed": passed,
                    "expected": expected_out,
                    "actual": actual_display,
                })
            except Exception as exc:
                msg = f"{type(exc).__name__}: {exc}"
                test_results.append({
                    "id": tc_id,
                    "label": label,
                    "passed": False,
                    "expected": expected_out,
                    "actual": msg,
                    "error": msg,
                })
        elif vtype == "stdout_exact":
            actual_trimmed = joined_out.strip()
            passed = actual_trimmed == str(expected_val).strip()
            test_results.append({
                "id": tc_id,
                "label": label,
                "passed": passed,
                "expected": expected_out,
                "actual": actual_trimmed if actual_trimmed else "(no output)",
            })
        elif vtype == "stdout_includes":
            passed = str(expected_val) in joined_out
            test_results.append({
                "id": tc_id,
                "label": label,
                "passed": passed,
                "expected": expected_out,
                "actual": joined_out if joined_out else "(no output)",
            })
        else:
            passed = str(expected_val) in user_code
            test_results.append({
                "id": tc_id,
                "label": label,
                "passed": passed,
                "expected": expected_out,
                "actual": "Pattern matched" if passed else f"Missing '{expected_val}'",
            })

    return json.dumps({
        "stdout": lines,
        "stderr": error_info["message"] if error_info else (stderr_buf.getvalue().strip() or None),
        "errorInfo": error_info,
        "truncated": truncated,
        "testResults": test_results,
    })
`;

let harnessInstalled = false;

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const { id, code, testCases, maxStdoutLines, maxOutputChars } = event.data;
  try {
    const py = await ensurePyodide();
    if (!harnessInstalled) {
      await py.runPythonAsync(PYTHON_HARNESS);
      harnessInstalled = true;
    }
    py.globals.set('_codelab_user_code', code);
    py.globals.set('_codelab_tests_json', JSON.stringify(testCases));
    py.globals.set('_codelab_max_lines', maxStdoutLines);
    py.globals.set('_codelab_max_chars', maxOutputChars);

    const rawJson = (await py.runPythonAsync(
      '_codelab_execute(_codelab_user_code, _codelab_tests_json, _codelab_max_lines, _codelab_max_chars)'
    )) as string;
    const parsed = JSON.parse(rawJson) as {
      stdout: string[];
      stderr: string | null;
      errorInfo: { type: 'compilation' | 'runtime'; message: string; line: number; column: number } | null;
      truncated: boolean;
      testResults: TestCaseResult[];
    };
    self.postMessage({ id, ...parsed });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    self.postMessage({
      id,
      stdout: [],
      stderr: `PythonWorkerError: ${msg}`,
      errorInfo: { type: 'runtime', message: msg, line: 1, column: 1 },
      truncated: false,
      testResults: testCases.map((tc) => ({
        id: tc.id,
        label: tc.label,
        passed: false,
        expected: tc.expectedOutput,
        actual: msg,
        error: msg,
      })),
    });
  }
};
