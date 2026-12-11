import initSqlJs, { type Database, type SqlJsStatic } from 'sql.js';
import type { ExecutionResult, TestCase, TestCaseResult } from '../types/codelab';

let cachedSqlModule: Promise<SqlJsStatic> | null = null;

async function getSqlModule(): Promise<SqlJsStatic> {
  if (!cachedSqlModule) {
    const isBrowser = typeof window !== 'undefined' && typeof document !== 'undefined';
    cachedSqlModule = initSqlJs(
      isBrowser
        ? {
            locateFile: (file: string) => `/runtimes/sql/${file}`,
          }
        : undefined
    ).catch((err) => {
      cachedSqlModule = null;
      throw err;
    });
  }
  return cachedSqlModule;
}

function seedEducationalDatabase(db: Database): void {
  db.run(`
    CREATE TABLE courses (
      id INTEGER PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      level TEXT NOT NULL,
      hours REAL NOT NULL,
      enrolled INTEGER NOT NULL
    );
    INSERT INTO courses (id, title, category, level, hours, enrolled) VALUES
      (1, 'Python Fundamentals', 'Programming Fundamentals', 'Beginner', 6.0, 18420),
      (2, 'HTML & CSS Essentials', 'Web Development', 'Beginner', 5.0, 15290),
      (3, 'JavaScript Fundamentals', 'Frontend Development', 'Beginner', 6.0, 16840),
      (4, 'SQL Fundamentals', 'Data Science', 'Beginner', 4.5, 9240),
      (5, 'React Development', 'Frontend Development', 'Intermediate', 7.5, 13980),
      (6, 'Next.js Full Stack', 'Backend Development', 'Advanced', 9.0, 8740);

    CREATE TABLE learners (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      track TEXT NOT NULL,
      completed_lessons INTEGER NOT NULL
    );
    INSERT INTO learners (id, name, track, completed_lessons) VALUES
      (1, 'Alex', 'Full-Stack', 8),
      (2, 'Maya', 'Data Science', 14),
      (3, 'Liam', 'Systems', 11),
      (4, 'Linh', 'Frontend', 9);

    CREATE TABLE enrollments (
      id INTEGER PRIMARY KEY,
      learner_id INTEGER NOT NULL,
      course_id INTEGER NOT NULL,
      progress INTEGER NOT NULL
    );
    INSERT INTO enrollments (id, learner_id, course_id, progress) VALUES
      (1, 1, 1, 60),
      (2, 1, 4, 80),
      (3, 2, 1, 100),
      (4, 2, 4, 90),
      (5, 3, 6, 45),
      (6, 4, 2, 100);
  `);
}

function formatSqlAsciiTable(columns: string[], rows: (string | number | null)[][]): string[] {
  if (columns.length === 0) return ['Statement executed successfully.'];
  const stringRows = rows.map((r) => r.map((cell) => (cell === null ? 'NULL' : String(cell))));
  const widths = columns.map((col, idx) => {
    const cellMax = stringRows.reduce((max, r) => Math.max(max, (r[idx] ?? '').length), 0);
    return Math.max(col.length, cellMax);
  });

  const header = columns.map((c, i) => c.padEnd(widths[i])).join(' | ');
  const sep = widths.map((w) => '-'.repeat(w)).join('-+-');
  const lines = [header, sep];
  for (const row of stringRows.slice(0, 50)) {
    lines.push(row.map((cell, i) => cell.padEnd(widths[i])).join(' | '));
  }
  if (rows.length > 50) {
    lines.push(`... (${rows.length - 50} more rows omitted)`);
  }
  return lines;
}

function evaluateSqlTests(
  columns: string[],
  rows: (string | number | null)[][],
  stdoutText: string,
  rawCode: string,
  testCases: TestCase[]
): TestCaseResult[] {
  return testCases.map((tc) => {
    if (tc.validationType === 'sql_query' && tc.sqlCheck) {
      const spec = tc.sqlCheck;
      if (spec.minRows !== undefined && rows.length < spec.minRows) {
        return {
          id: tc.id,
          label: tc.label,
          passed: false,
          expected: tc.expectedOutput,
          actual: `Returned ${rows.length} row(s), expected at least ${spec.minRows}`,
        };
      }
      if (spec.maxRows !== undefined && rows.length > spec.maxRows) {
        return {
          id: tc.id,
          label: tc.label,
          passed: false,
          expected: tc.expectedOutput,
          actual: `Returned ${rows.length} row(s), expected at most ${spec.maxRows}`,
        };
      }
      if (spec.requiredColumns) {
        const lowerCols = columns.map((c) => c.toLowerCase());
        const missing = spec.requiredColumns.filter((c) => !lowerCols.includes(c.toLowerCase()));
        if (missing.length > 0) {
          return {
            id: tc.id,
            label: tc.label,
            passed: false,
            expected: tc.expectedOutput,
            actual: `Missing column(s): ${missing.join(', ')}`,
          };
        }
      }
      if (spec.expectedCell) {
        const colIndex = columns.findIndex(
          (c) => c.toLowerCase() === spec.expectedCell!.col.toLowerCase()
        );
        const row = rows[spec.expectedCell.row];
        const actualVal = colIndex >= 0 && row ? row[colIndex] : undefined;
        if (String(actualVal) !== String(spec.expectedCell.value)) {
          return {
            id: tc.id,
            label: tc.label,
            passed: false,
            expected: String(spec.expectedCell.value),
            actual: actualVal === undefined ? '(missing cell)' : String(actualVal),
          };
        }
      }
      return {
        id: tc.id,
        label: tc.label,
        passed: true,
        expected: tc.expectedOutput,
        actual: `${rows.length} row(s) returned`,
      };
    }

    if (tc.validationType === 'stdout_includes') {
      const ok = stdoutText.toLowerCase().includes(tc.expectedValue.toLowerCase());
      return {
        id: tc.id,
        label: tc.label,
        passed: ok,
        expected: tc.expectedOutput,
        actual: ok ? 'Matched query output' : 'Expected text not found in result set',
      };
    }

    const ok = rawCode.toLowerCase().includes(tc.expectedValue.toLowerCase());
    return {
      id: tc.id,
      label: tc.label,
      passed: ok,
      expected: tc.expectedOutput,
      actual: ok ? 'Query clause matched' : `Missing '${tc.expectedValue}'`,
    };
  });
}

export async function runSqlInWasm(code: string, testCases: TestCase[]): Promise<ExecutionResult> {
  const start = Date.now();
  let db: Database | null = null;
  try {
    const SQL = await getSqlModule();
    db = new SQL.Database();
    seedEducationalDatabase(db);

    const results = db.exec(code);
    const changes = db.getRowsModified();
    const last = results.length > 0 ? results[results.length - 1] : null;
    const columns = last ? last.columns : [];
    const rows = last ? (last.values as (string | number | null)[][]) : [];

    const stdout = last
      ? formatSqlAsciiTable(columns, rows)
      : [`Statement executed (${changes} row(s) affected).`];

    const testResults = evaluateSqlTests(columns, rows, stdout.join('\n'), code, testCases);
    return {
      success: testResults.every((t) => t.passed),
      stdout,
      stderr: null,
      executionTimeMs: Math.max(3, Date.now() - start),
      executionMode: 'sql-wasm',
      runtimeLabel: 'SQLite WebAssembly (sql.js)',
      isSimulated: false,
      sqlResult: last ? { columns, rows: rows.slice(0, 100) } : undefined,
      testResults,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      success: false,
      stdout: [],
      stderr: `SQLError: ${msg}`,
      errorType: 'runtime',
      diagnostics: [{ line: 1, message: msg, severity: 'error' }],
      executionTimeMs: Math.max(2, Date.now() - start),
      executionMode: 'sql-wasm',
      runtimeLabel: 'SQLite WebAssembly (sql.js)',
      isSimulated: false,
      testResults: testCases.map((tc) => ({
        id: tc.id,
        label: tc.label,
        passed: false,
        expected: tc.expectedOutput,
        actual: msg,
        error: msg,
      })),
    };
  } finally {
    if (db) {
      try {
        db.close();
      } catch {
        // ignore close cleanup errors
      }
    }
  }
}
