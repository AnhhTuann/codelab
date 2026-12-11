import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Eye, Terminal, XCircle } from 'lucide-react';
import type { ExecutionResult } from '../types/codelab';

export type TerminalTab = 'console' | 'tests' | 'preview';

interface TerminalPanelProps {
  result: ExecutionResult | null;
  activeTab?: TerminalTab;
  onTabChange?: (tab: TerminalTab) => void;
}

export function TerminalPanel({
  result,
  activeTab: controlledTab,
  onTabChange,
}: TerminalPanelProps) {
  const [internalTab, setInternalTab] = useState<TerminalTab>('console');
  const activeTab = controlledTab ?? internalTab;
  const setTab = onTabChange ?? setInternalTab;

  const passedCount = result?.testResults.filter((t) => t.passed).length ?? 0;
  const totalTests = result?.testResults.length ?? 0;
  const hasPreview = Boolean(result?.htmlPreview);

  const errorBannerTitle =
    result?.executionMode === 'remote-runtime-required'
      ? 'Remote Compiler Required'
      : result?.errorType === 'compilation'
      ? 'Compilation Error'
      : result?.errorType === 'timeout'
      ? 'Execution Timeout'
      : result?.errorType === 'validation'
      ? 'Input Validation'
      : 'Execution Error';

  return (
    <div className="flex flex-col rounded-xl border border-slate-800 bg-[#0B1120] text-slate-200 overflow-hidden">
      {/* Header tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-[#11192C] px-3.5 py-2">
        <div className="flex items-center gap-1" role="tablist" aria-label="Output panels">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'console'}
            onClick={() => setTab('console')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'console'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Console</span>
          </button>

          {hasPreview && (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'preview'}
              onClick={() => setTab('preview')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                activeTab === 'preview'
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Preview</span>
            </button>
          )}

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'tests'}
            onClick={() => setTab('tests')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap tabular-nums ${
              activeTab === 'tests'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>Tests</span>
            {result && totalTests > 0 && (
              <span
                className={`font-mono text-[11px] ${
                  passedCount === totalTests ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                {passedCount}/{totalTests}
              </span>
            )}
          </button>
        </div>

        <span className="text-[11px] text-slate-400 font-mono whitespace-nowrap">
          {result ? result.runtimeLabel : 'Ready'}
        </span>
      </div>

      {/* Output body */}
      <div className="min-h-[160px] max-h-[290px] overflow-y-auto p-4 font-mono text-xs leading-relaxed custom-scrollbar">
        {!result ? (
          <p className="text-slate-400">
            Click <span className="text-slate-200 font-medium">Run Code</span> to execute, or{' '}
            <span className="text-slate-200 font-medium">Submit</span> to evaluate automated tests.
          </p>
        ) : activeTab === 'preview' && result.htmlPreview ? (
          <iframe
            sandbox=""
            srcDoc={result.htmlPreview}
            title="Sandboxed HTML and CSS Preview (Scripts Disabled)"
            className="w-full h-52 rounded-lg border border-slate-700 bg-white"
          />
        ) : activeTab === 'console' ? (
          <div className="space-y-2.5">
            {result.stderr ? (
              <div
                className={`rounded-lg border px-3 py-2.5 ${
                  result.executionMode === 'remote-runtime-required'
                    ? 'border-amber-500/30 bg-amber-950/30 text-amber-200'
                    : 'border-red-500/30 bg-red-950/40 text-red-300'
                }`}
              >
                <p className="font-semibold flex items-center gap-1.5">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errorBannerTitle}</span>
                </p>
                <p className="mt-1 whitespace-pre-wrap">{result.stderr}</p>
              </div>
            ) : null}

            {result.sqlResult && result.sqlResult.columns.length > 0 ? (
              <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-900/70">
                <table className="w-full text-left text-[11px]">
                  <thead className="border-b border-slate-800 bg-slate-900 text-slate-300">
                    <tr>
                      {result.sqlResult.columns.map((col) => (
                        <th key={col} className="px-3 py-1.5 font-semibold">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 text-slate-200">
                    {result.sqlResult.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-3 py-1.5 whitespace-nowrap">
                            {cell === null ? <span className="text-slate-500">NULL</span> : String(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : result.stdout.length > 0 ? (
              <div className="space-y-1 text-slate-100">
                {result.stdout.map((line, idx) => (
                  <div key={idx} className="whitespace-pre-wrap">
                    <span className="text-slate-500 select-none mr-2">$</span>
                    {line}
                  </div>
                ))}
              </div>
            ) : (
              !result.stderr && (
                <p className="text-slate-400">Program finished with no console output.</p>
              )
            )}

            {result.truncated && (
              <p className="text-[11px] text-amber-400">
                Output truncated to sandbox limits.
              </p>
            )}

            <div className="pt-1 text-[11px] text-slate-500 tabular-nums">
              {result.runtimeLabel} · {result.executionTimeMs}ms
            </div>
          </div>
        ) : (
          <div className="space-y-2.5">
            {result.testResults.length === 0 ? (
              <p className="text-slate-400">No automated test cases attached to this snippet.</p>
            ) : (
              <>
                <div
                  className={`rounded-lg border px-3 py-2 text-xs font-sans font-medium flex items-center gap-2 ${
                    result.success
                      ? 'border-emerald-500/30 bg-emerald-950/30 text-emerald-300'
                      : 'border-amber-500/30 bg-amber-950/30 text-amber-300'
                  }`}
                >
                  {result.success ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                      <span>
                        Passed {passedCount}/{totalTests} checks · Failed 0/{totalTests}.
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
                      <span>
                        Passed {passedCount}/{totalTests} · Failed {totalTests - passedCount}/{totalTests}.{' '}
                        {result.errorType ? `(${errorBannerTitle})` : 'Review expected vs. actual below.'}
                      </span>
                    </>
                  )}
                </div>

                {result.testResults.map((tc) => (
                  <div
                    key={tc.id}
                    className="rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-sans text-xs font-medium text-slate-100">
                        {tc.label}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
                          tc.passed ? 'text-emerald-400' : 'text-red-400'
                        }`}
                      >
                        {tc.passed ? (
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {tc.passed ? 'Passed' : tc.error ? 'Error' : 'Failed'}
                      </span>
                    </div>
                    {!tc.passed && (
                      <div className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-slate-400">
                        <div>
                          Expected: <span className="text-emerald-300">{tc.expected}</span>
                        </div>
                        <div>
                          {tc.error ? 'Execution Error: ' : 'Actual: '}
                          <span className="text-red-300">{tc.actual}</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
