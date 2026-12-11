import React, { useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { useLearning, type ThemePreference } from '../context/LearningContext';
import { useToast } from '../context/ToastContext';
import { useI18n } from '../i18n/useI18n';
import type { ProgrammingLanguage } from '../types/codelab';

const AVATAR_PRESETS = [
  { label: 'Alex Portrait', url: '/src/assets/images/avatar_alex_profile_1796875877455.jpg' },
  { label: 'Workspace Focus', url: '/src/assets/images/hero_workspace_code_1796875875727.jpg' },
  { label: 'Frontend Track', url: '/src/assets/images/course_frontend_cover_1796875877080.jpg' },
];

const LANGUAGE_CHOICES: { label: string; value: ProgrammingLanguage }[] = [
  { label: 'Python', value: 'python' },
  { label: 'JavaScript', value: 'javascript' },
  { label: 'TypeScript', value: 'typescript' },
  { label: 'HTML5', value: 'html' },
  { label: 'SQL', value: 'sql' },
  { label: 'C++', value: 'cpp' },
  { label: 'Java', value: 'java' },
];

export function SettingsPage() {
  const { showToast } = useToast();
  const { t } = useI18n();
  const {
    userName,
    userRole,
    userEmail,
    userBio,
    userAvatarUrl,
    preferredLanguages,
    theme,
    editorFontSize,
    weeklyTargetHours,
    dailyMinutesTarget,
    notificationSettings,
    privacySettings,
    updateProfile,
    setTheme,
    setEditorFontSize,
    setWeeklyTargetHours,
    setDailyMinutesTarget,
    updateNotificationSettings,
    updatePrivacySettings,
    resetDemoProgress,
  } = useLearning();

  const [nameInput, setNameInput] = useState(userName);
  const [roleInput, setRoleInput] = useState(userRole);
  const [emailInput, setEmailInput] = useState(userEmail);
  const [bioInput, setBioInput] = useState(userBio);
  const [avatarInput, setAvatarInput] = useState(userAvatarUrl);
  const [langsInput, setLangsInput] = useState<ProgrammingLanguage[]>(preferredLanguages);
  const [savedNotice, setSavedNotice] = useState(false);

  const toggleLanguageChoice = (lang: ProgrammingLanguage) => {
    setLangsInput((prev) =>
      prev.includes(lang) ? prev.filter((item) => item !== lang) : [...prev, lang]
    );
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      userName: nameInput,
      userRole: roleInput,
      userEmail: emailInput,
      userBio: bioInput,
      userAvatarUrl: avatarInput,
      preferredLanguages: langsInput,
    });
    setSavedNotice(true);
    showToast('Account & learning preferences saved.', 'success');
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <AppLayout title={t.settings.title}>
      <div className="max-w-3xl space-y-6">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#172033] dark:text-slate-100">
            {t.settings.heading}
          </h2>
          <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
            {t.settings.subheading}
          </p>
        </div>

        {/* Account & Learning Preferences Form */}
        <form
          onSubmit={handleSaveProfile}
          className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5"
        >
          <h3 className="font-display text-base font-semibold text-[#172033] dark:text-slate-100">
            {t.settings.accountSection}
          </h3>

          <div className="flex flex-wrap items-center gap-4">
            <img
              src={avatarInput}
              alt={nameInput}
              className="h-14 w-14 rounded-full object-cover border border-slate-200 dark:border-slate-700"
            />
            <div className="flex flex-wrap gap-2">
              {AVATAR_PRESETS.map((preset) => (
                <button
                  key={preset.url}
                  type="button"
                  onClick={() => setAvatarInput(preset.url)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    avatarInput === preset.url
                      ? 'border-[#635BFF] bg-[#635BFF]/10 text-[#635BFF]'
                      : 'border-slate-200 dark:border-slate-700 text-[#64748B] hover:border-slate-300'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="settings-name" className="block text-xs font-medium text-[#64748B] dark:text-slate-400 mb-1.5">
                {t.settings.displayName}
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
              <label htmlFor="settings-email" className="block text-xs font-medium text-[#64748B] dark:text-slate-400 mb-1.5">
                {t.settings.emailAddress}
              </label>
              <input
                id="settings-email"
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-3 py-2 text-sm text-[#172033] dark:text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="settings-role" className="block text-xs font-medium text-[#64748B] dark:text-slate-400 mb-1.5">
                {t.settings.learningTrack}
              </label>
              <input
                id="settings-role"
                type="text"
                value={roleInput}
                onChange={(e) => setRoleInput(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-3 py-2 text-sm text-[#172033] dark:text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="settings-bio" className="block text-xs font-medium text-[#64748B] dark:text-slate-400 mb-1.5">
                {t.settings.bio}
              </label>
              <textarea
                id="settings-bio"
                rows={2}
                value={bioInput}
                onChange={(e) => setBioInput(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-3 py-2 text-sm text-[#172033] dark:text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
              />
            </div>
          </div>

          <div className="pt-2">
            <p className="text-xs font-medium text-[#64748B] dark:text-slate-400 mb-2">
              {t.settings.preferredLanguages}
            </p>
            <div className="flex flex-wrap gap-2">
              {LANGUAGE_CHOICES.map((choice) => {
                const checked = langsInput.includes(choice.value);
                return (
                  <label
                    key={choice.value}
                    className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                      checked
                        ? 'border-[#635BFF] bg-[#635BFF]/10 text-[#635BFF] dark:text-indigo-300'
                        : 'border-slate-200 dark:border-slate-700 text-[#64748B]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleLanguageChoice(choice.value)}
                      className="accent-[#635BFF]"
                    />
                    <span>{choice.label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="rounded-lg bg-[#635BFF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#5249F5] transition-colors"
            >
              {t.actions.saveChanges}
            </button>
            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#16A34A]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {t.actions.saved}
              </span>
            )}
          </div>
        </form>

        {/* Appearance, Language & Study Targets */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <h3 className="font-display text-base font-semibold text-[#172033] dark:text-slate-100">
            {t.settings.appearanceSection}
          </h3>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#172033] dark:text-slate-100">
                {t.settings.interfaceLanguage}
              </p>
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                {t.settings.interfaceLanguageDesc}
              </p>
            </div>
            <LanguageSwitcher />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-800 pt-4">
            <div>
              <p className="text-sm font-medium text-[#172033] dark:text-slate-100">
                {t.settings.interfaceTheme}
              </p>
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                {t.settings.interfaceThemeDesc}
              </p>
            </div>
            <div className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-800 p-1">
              {(['light', 'dark', 'system'] as ThemePreference[]).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setTheme(opt)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                    theme === opt
                      ? 'bg-white dark:bg-slate-900 text-[#172033] dark:text-white shadow-xs'
                      : 'text-[#64748B] dark:text-slate-400'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-800 pt-4">
            <div>
              <p className="text-sm font-medium text-[#172033] dark:text-slate-100">
                {t.settings.editorFontSize}
              </p>
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                {t.settings.editorFontSizeDesc}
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
                {t.settings.dailyTarget} ({dailyMinutesTarget} min/day)
              </p>
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                Shown on your daily dashboard summary.
              </p>
            </div>
            <input
              type="range"
              min={15}
              max={120}
              step={15}
              aria-label="Daily learning target in minutes"
              value={dailyMinutesTarget}
              onChange={(e) => setDailyMinutesTarget(Number(e.target.value))}
              className="w-40 accent-[#635BFF]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-800 pt-4">
            <div>
              <p className="text-sm font-medium text-[#172033] dark:text-slate-100">
                {t.settings.weeklyGoal} ({weeklyTargetHours} hours)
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

        {/* Notifications & Privacy */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <h3 className="font-display text-base font-semibold text-[#172033] dark:text-slate-100">
            {t.settings.notificationsPrivacy}
          </h3>

          <div className="space-y-3 text-sm">
            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <span className="text-[#172033] dark:text-slate-200">Daily study reminders</span>
              <input
                type="checkbox"
                checked={notificationSettings.dailyReminders}
                onChange={(e) => updateNotificationSettings({ dailyReminders: e.target.checked })}
                className="h-4 w-4 accent-[#635BFF]"
              />
            </label>
            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <span className="text-[#172033] dark:text-slate-200">Achievement milestone alerts</span>
              <input
                type="checkbox"
                checked={notificationSettings.achievementAlerts}
                onChange={(e) => updateNotificationSettings({ achievementAlerts: e.target.checked })}
                className="h-4 w-4 accent-[#635BFF]"
              />
            </label>
            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <span className="text-[#172033] dark:text-slate-200">Weekly progress summary</span>
              <input
                type="checkbox"
                checked={notificationSettings.weeklySummary}
                onChange={(e) => updateNotificationSettings({ weeklySummary: e.target.checked })}
                className="h-4 w-4 accent-[#635BFF]"
              />
            </label>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-3 text-sm">
            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <span className="text-[#172033] dark:text-slate-200">Public learner profile</span>
              <input
                type="checkbox"
                checked={privacySettings.publicProfile}
                onChange={(e) => updatePrivacySettings({ publicProfile: e.target.checked })}
                className="h-4 w-4 accent-[#635BFF]"
              />
            </label>
            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <span className="text-[#172033] dark:text-slate-200">Show recent activity on profile</span>
              <input
                type="checkbox"
                checked={privacySettings.showActivityFeed}
                onChange={(e) => updatePrivacySettings({ showActivityFeed: e.target.checked })}
                className="h-4 w-4 accent-[#635BFF]"
              />
            </label>
          </div>
        </section>

        {/* Demo State Reset */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-sm font-semibold text-[#172033] dark:text-slate-100">
              {t.settings.resetTitle}
            </h3>
            <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-400">
              {t.settings.resetDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              resetDemoProgress();
              showToast('Demo progress restored to defaults.', 'info');
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-[#172033] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.actions.resetProgress}</span>
          </button>
        </section>
      </div>
    </AppLayout>
  );
}
