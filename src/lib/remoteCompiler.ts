import type { ExecutionResult, ProgrammingLanguage, TestCase } from '../types/codelab';

/**
 * Remote Compiler Adapter Contract (Judge0 / Isolated Container Execution).
 * Compiled languages (C, C++, Java) must never execute locally via fake simulation
 * or unisolated host binaries. Configure a server-side container runner to enable these.
 */
export interface RemoteCompilerRequest {
  language: 'c' | 'cpp' | 'java';
  sourceCode: string;
  stdin?: string;
  timeoutMs?: number;
  testCases: TestCase[];
}

export interface RemoteCompilerAdapter {
  readonly id: string;
  readonly isConfigured: boolean;
  execute(request: RemoteCompilerRequest): Promise<ExecutionResult>;
}

export const defaultRemoteCompilerAdapter: RemoteCompilerAdapter = {
  id: 'judge0-unconfigured',
  isConfigured: false,
  async execute(request: RemoteCompilerRequest): Promise<ExecutionResult> {
    const langLabel =
      request.language === 'cpp'
        ? 'C++'
        : request.language === 'c'
        ? 'C'
        : 'Java';

    return {
      success: false,
      stdout: [],
      stderr: `Remote Compiler Required: ${langLabel} compilation and execution cannot run safely in a browser-only sandbox. Connect a server-side Judge0 or container runner endpoint to compile and grade ${langLabel} submissions.`,
      errorType: 'unavailable',
      executionTimeMs: 0,
      executionMode: 'remote-runtime-required',
      runtimeLabel: `${langLabel} — Remote Compiler Required`,
      isSimulated: false,
      testResults: request.testCases.map((tc) => ({
        id: tc.id,
        label: tc.label,
        passed: false,
        expected: tc.expectedOutput,
        actual: `Remote compiler required (${langLabel})`,
        error: 'Remote compiler backend not connected',
      })),
    };
  },
};

export function isRemoteOnlyLanguage(lang: ProgrammingLanguage): lang is 'c' | 'cpp' | 'java' {
  return lang === 'c' || lang === 'cpp' || lang === 'java';
}
