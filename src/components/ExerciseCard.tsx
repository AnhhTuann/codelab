import React, { useState } from 'react';
import { CheckCircle2, Code2, HelpCircle, XCircle } from 'lucide-react';
import type { KnowledgeCheck, LessonExercise } from '../types/codelab';

interface ExerciseCardProps {
  exercise: LessonExercise;
  knowledgeCheck: KnowledgeCheck;
}

export function ExerciseCard({ exercise, knowledgeCheck }: ExerciseCardProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const isCorrect = selectedIdx === knowledgeCheck.correctIndex;

  return (
    <div className="space-y-6">
      {/* Knowledge Check */}
      <section
        aria-labelledby="knowledge-check-heading"
        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
      >
        <div className="flex items-center gap-2 text-xs font-semibold text-[#635BFF] dark:text-indigo-400">
          <HelpCircle className="h-4 w-4" aria-hidden="true" />
          <span id="knowledge-check-heading">Knowledge Check</span>
        </div>
        <p className="mt-2.5 text-sm font-medium text-[#172033] dark:text-slate-100 leading-relaxed">
          {knowledgeCheck.question}
        </p>

        <div className="mt-4 space-y-2">
          {knowledgeCheck.options.map((opt, idx) => {
            const isSelected = selectedIdx === idx;
            const showResult = checked && isSelected;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setSelectedIdx(idx);
                  setChecked(false);
                }}
                className={`w-full flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF] ${
                  showResult
                    ? isCorrect
                      ? 'border-[#16A34A] bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                      : 'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200'
                    : isSelected
                    ? 'border-[#635BFF] bg-[#635BFF]/5 text-[#172033] dark:text-slate-100'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-[#172033] dark:text-slate-200'
                }`}
              >
                <span className="font-mono text-xs sm:text-sm">{opt}</span>
                {showResult &&
                  (isCorrect ? (
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" aria-hidden="true" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-600 shrink-0" aria-hidden="true" />
                  ))}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={selectedIdx === null}
            onClick={() => setChecked(true)}
            className="rounded-lg bg-[#172033] dark:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
          >
            Check Answer
          </button>
          {checked && (
            <p
              className={`text-xs font-medium ${
                isCorrect ? 'text-[#16A34A] dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
              }`}
            >
              {isCorrect ? 'Correct: ' : 'Not quite: '}
              <span className="font-normal text-[#64748B] dark:text-slate-300">
                {knowledgeCheck.explanation}
              </span>
            </p>
          )}
        </div>
      </section>

      {/* Practice Exercise Instructions */}
      <section
        aria-labelledby="practice-exercise-heading"
        className="rounded-xl border border-[#635BFF]/30 bg-[#635BFF]/[0.03] dark:bg-[#635BFF]/10 p-5"
      >
        <div className="flex items-center gap-2 text-xs font-semibold text-[#635BFF] dark:text-indigo-400">
          <Code2 className="h-4 w-4" aria-hidden="true" />
          <span id="practice-exercise-heading">Coding Exercise</span>
        </div>
        <h3 className="mt-2 font-display text-base font-semibold text-[#172033] dark:text-slate-100">
          {exercise.title}
        </h3>
        <p className="mt-1.5 text-sm text-[#172033]/85 dark:text-slate-300 leading-relaxed">
          {exercise.instructions}
        </p>
        <div className="mt-3 pt-3 border-t border-[#635BFF]/15 text-xs text-[#64748B] dark:text-slate-400">
          Edit the code in the workspace panel on the right, then click <strong className="text-[#172033] dark:text-slate-200">Submit Answer</strong> to run automated checks.
        </div>
      </section>
    </div>
  );
}
