import React, { useState } from 'react';

interface LessonDiagramProps {
  type: 'variables' | 'box-model' | 'component-tree' | 'sql-join' | 'event-loop' | 'git-flow';
}

export function LessonDiagram({ type }: LessonDiagramProps) {
  const [paddingVal, setPaddingVal] = useState(24);

  if (type === 'box-model') {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h4 className="font-display text-sm font-semibold text-[#172033] dark:text-slate-100">
              Interactive Box Model Explorer
            </h4>
            <p className="text-xs text-[#64748B] dark:text-slate-400">
              Adjust padding to see how internal spacing expands around content.
            </p>
          </div>
          <label className="flex items-center gap-2 text-xs font-mono tabular-nums text-[#172033] dark:text-slate-200">
            <span>padding: {paddingVal}px</span>
            <input
              type="range"
              min={8}
              max={40}
              step={4}
              value={paddingVal}
              onChange={(e) => setPaddingVal(Number(e.target.value))}
              className="accent-[#635BFF]"
            />
          </label>
        </div>

        <div className="rounded-lg border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-4 text-center">
          <span className="block text-[11px] font-mono text-slate-400 mb-2">margin (outer)</span>
          <div
            className="mx-auto inline-block rounded-lg border-2 border-[#635BFF] bg-[#635BFF]/10 transition-all duration-150"
            style={{ padding: `${paddingVal}px` }}
          >
            <div className="rounded bg-white dark:bg-slate-800 px-4 py-2 font-mono text-xs font-semibold text-[#172033] dark:text-slate-100 shadow-xs">
              Content Box
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'variables') {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <h4 className="font-display text-sm font-semibold text-[#172033] dark:text-slate-100">
          How Variable References Work
        </h4>
        <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
          Names on the left point to typed values stored in memory.
        </p>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
          <div className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5">
            <span className="text-[#635BFF] dark:text-indigo-400 font-semibold">language</span>
            <span className="text-slate-400">→</span>
            <span className="text-emerald-600 dark:text-emerald-400">"Python" (str)</span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5">
            <span className="text-[#635BFF] dark:text-indigo-400 font-semibold">lessons</span>
            <span className="text-slate-400">→</span>
            <span className="text-amber-600 dark:text-amber-400">12 (int)</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'sql-join') {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <h4 className="font-display text-sm font-semibold text-[#172033] dark:text-slate-100">
          INNER JOIN Key Matching
        </h4>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 items-center font-mono text-xs text-center">
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
            <div className="font-semibold text-[#172033] dark:text-slate-200">enrollments</div>
            <div className="mt-1 text-[#635BFF] dark:text-indigo-400">course_id = 1</div>
          </div>
          <div className="text-slate-500 font-sans font-medium">matches on id</div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
            <div className="font-semibold text-[#172033] dark:text-slate-200">courses</div>
            <div className="mt-1 text-emerald-600 dark:text-emerald-400">id = 1 · SQL</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
      <h4 className="font-display text-sm font-semibold text-[#172033] dark:text-slate-100">
        Execution Flow Overview
      </h4>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-mono">
        <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-[#172033] dark:text-slate-200">
          1. Input / Props
        </span>
        <span className="text-slate-400">→</span>
        <span className="rounded-md bg-[#635BFF]/10 px-3 py-1.5 text-[#635BFF] dark:text-indigo-300 font-medium">
          2. Transform / State
        </span>
        <span className="text-slate-400">→</span>
        <span className="rounded-md bg-emerald-500/10 px-3 py-1.5 text-[#16A34A] dark:text-emerald-400 font-medium">
          3. Verified Output
        </span>
      </div>
    </div>
  );
}
