import React, { useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { useLearning } from '../context/LearningContext';

export function SettingsPage() {
  const {
    userName,
    userRole,
    theme,
    editorFontSize,
    weeklyTargetHours,
    updateProfile,
    setTheme,
    setEditorFontSize,
    setWeeklyTargetHours,
    resetDemoProgress,
  } = useLearning();

  const [nameInput, setNameInput] = useState(userName);
  const [roleInput, setRoleInput] = useState(userRole);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(nameInput, roleInput);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <AppLayout title="Settings">
      <div className="max-w-3xl space-y-6">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#172033] dark:text-slate-100">
            Workspace & Learning Preferences
          </h2>
          <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
            Customize your profile, appearance, editor font size, and weekly study target.
          </p>
        </div>

        {/* Profile Form */}
        <form
          onSubmit={handleSaveProfile}
          className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4"
        >
          <h3 className="font-display text-base font-semibold text-[#172033] dark:text-slate-100">
            Learner Profile
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="settings-name"
                className="block text-xs font-medium text-[#64748B] dark:text-slate-400 mb-1.5"
              >
                Display Name
              </label>
              <input
                id="settings-name"
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-3 py-2 text-sm text-[#172033] dark:text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
              />
            </div>
            <div>
              <label
                htmlFor="settings-role"
                className="block text-xs font-medium text-[#64748B] dark:text-slate-400 mb-1.5"
              >
                Learning Focus / Role
              </label>
              <input
                id="settings-role"
                type="text"
                value={roleInput}
                onChange={(e) => setRoleInput(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-3 py-2 text-sm text-[#172033] dark:text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button
              type="submit"
              className="rounded-lg bg-[#635BFF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#5249F5] transition-colors"
            >
              Save Profile
            </button>
            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#16A34A]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Saved
              </span>
            )}
          </div>
        </form>

        {/* Appearance & Editor Settings */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <h3 className="font-display text-base font-semibold text-[#172033] dark:text-slate-100">
            Appearance & Code Editor
          </h3>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#172033] dark:text-slate-100">
                Interface Theme
              </p>
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                Switch between clean daylight canvas and dark slate mode.
              </p>
            </div>
            <div className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-800 p-1">
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  theme === 'light'
                    ? 'bg-white text-[#172033] shadow-xs'
                    : 'text-[#64748B] dark:text-slate-400'
                }`}
              >
                Light
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  theme === 'dark'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-[#64748B] dark:text-slate-400'
                }`}
              >
                Dark
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-800 pt-4">
            <div>
              <p className="text-sm font-medium text-[#172033] dark:text-slate-100">
                Editor Font Size
              </p>
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                Applies to JetBrains Mono inside lesson and practice editors.
              </p>
            </div>
            <div className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-800 p-1">
              {[13, 14, 16].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setEditorFontSize(size)}
                  className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                    editorFontSize === size
                      ? 'bg-white dark:bg-slate-900 text-[#172033] dark:text-white shadow-xs'
                      : 'text-[#64748B] dark:text-slate-400'
                  }`}
                >
                  {size}px
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-800 pt-4">
            <div>
              <p className="text-sm font-medium text-[#172033] dark:text-slate-100">
                Weekly Study Goal ({weeklyTargetHours} hours)
              </p>
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                Adjusts your weekly completion percentage on the dashboard.
              </p>
            </div>
            <input
              type="range"
              min={4}
              max={24}
              step={2}
              aria-label="Weekly study goal in hours"
              value={weeklyTargetHours}
              onChange={(e) => setWeeklyTargetHours(Number(e.target.value))}
              className="w-40 accent-[#635BFF]"
            />
          </div>
        </section>

        {/* Demo State Reset */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-sm font-semibold text-[#172033] dark:text-slate-100">
              Reset Prototype Progress
            </h3>
            <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-400">
              Restore initial sample enrollments, completed lessons, and saved editor snippets.
            </p>
          </div>
          <button
            type="button"
            onClick={resetDemoProgress}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-[#172033] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Progress</span>
          </button>
        </section>
      </div>
    </AppLayout>
  );
}
