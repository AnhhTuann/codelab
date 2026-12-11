import { Compass, Home, LayoutDashboard } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useLearning } from '../context/LearningContext';
import { useRouter } from '../context/RouterContext';
import { UI_DICTIONARY } from '../i18n/translations';

interface NotFoundPageProps {
  attemptedPath?: string;
}

export function NotFoundPage({ attemptedPath }: NotFoundPageProps) {
  const { navigate } = useRouter();
  const { language } = useLearning();
  const t = UI_DICTIONARY[language];

  return (
    <div className="min-h-screen bg-[#F8F9FC] dark:bg-[#0B1120] text-[#172033] dark:text-slate-100 flex flex-col">
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <BrandLogo onClick={() => navigate('/')} />
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#5249F5] transition-colors"
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span>{t.nav.dashboard}</span>
          </button>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-lg w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 sm:p-10 text-center space-y-5 shadow-xs">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#635BFF] dark:text-indigo-400">
            {t.errors.notFoundCode}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#172033] dark:text-slate-100">
            {t.errors.notFoundTitle}
          </h1>
          <p className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
            {t.errors.notFoundDesc}
          </p>
          {attemptedPath && (
            <p className="rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-1.5 font-mono text-xs text-[#64748B] dark:text-slate-300 truncate">
              {attemptedPath}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#635BFF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5249F5] transition-colors"
            >
              <LayoutDashboard className="h-4 w-4" />
              <span>{t.actions.returnToDashboard}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/courses')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-[#172033] dark:text-slate-100 hover:border-[#635BFF] transition-colors"
            >
              <Compass className="h-4 w-4" />
              <span>{t.actions.exploreCourses}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-xs font-medium text-[#64748B] hover:text-[#172033] dark:hover:text-white"
            >
              <Home className="h-3.5 w-3.5" />
              <span>{t.actions.backToHome}</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
