import {
  Award,
  BookOpen,
  Code2,
  Compass,
  FolderKanban,
  LayoutDashboard,
  Settings,
  Shield,
  X,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { useRouter } from '../context/RouterContext';
import { useI18n } from '../i18n/useI18n';
import { BrandLogo } from './BrandLogo';

interface AppSidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function AppSidebar({ mobileOpen, onCloseMobile }: AppSidebarProps) {
  const { path, navigate } = useRouter();
  const { userName, userRole, userAvatarUrl } = useLearning();
  const { t } = useI18n();

  const navItems = [
    { label: t.nav.dashboard, path: '/dashboard', icon: LayoutDashboard },
    { label: t.nav.exploreCourses, path: '/courses', icon: Compass },
    { label: t.nav.myLearning, path: '/my-learning', icon: BookOpen },
    { label: t.nav.practice, path: '/practice', icon: Code2 },
    { label: t.nav.projects, path: '/projects', icon: FolderKanban },
    { label: t.nav.achievements, path: '/achievements', icon: Award },
    { label: t.nav.settings, path: '/settings', icon: Settings },
  ];

  const handleNav = (target: string) => {
    navigate(target);
    onCloseMobile();
  };

  const navContent = (
    <div className="flex h-full flex-col justify-between border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div>
        <div className="flex h-16 items-center justify-between border-b border-slate-200 dark:border-slate-800 px-5">
          <BrandLogo onClick={() => handleNav('/')} />
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="lg:hidden rounded-lg p-1.5 text-[#64748B] hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="p-3 space-y-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              path === item.path ||
              (item.path === '/courses' && path.startsWith('/courses/')) ||
              (item.path === '/practice' && path.startsWith('/practice/')) ||
              (item.path === '/projects' && path.startsWith('/projects/')) ||
              (item.path === '/achievements' && path === '/profile');

            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.path);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#635BFF]/10 text-[#635BFF] dark:bg-[#635BFF]/20 dark:text-indigo-300'
                    : 'text-[#64748B] dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-[#172033] dark:hover:text-slate-100'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            );
          })}

          <div className="pt-3 mt-3 border-t border-slate-100 dark:border-slate-800">
            <a
              href="/admin"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/admin');
              }}
              aria-current={path === '/admin' ? 'page' : undefined}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                path === '/admin'
                  ? 'bg-[#635BFF]/10 text-[#635BFF] dark:bg-[#635BFF]/20 dark:text-indigo-300'
                  : 'text-[#64748B] dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-[#172033] dark:hover:text-slate-100'
              }`}
            >
              <Shield className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.nav.contentAdmin}</span>
            </a>
          </div>
        </nav>
      </div>

      {/* User profile link in sidebar footer */}
      <div className="border-t border-slate-200 dark:border-slate-800 p-3">
        <button
          type="button"
          onClick={() => handleNav('/profile')}
          className="w-full flex items-center gap-3 rounded-lg p-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
        >
          <img
            src={userAvatarUrl}
            alt={userName}
            referrerPolicy="no-referrer"
            className="h-9 w-9 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#172033] dark:text-slate-100 truncate">
              {userName}
            </p>
            <p className="text-xs text-[#64748B] dark:text-slate-400 truncate">
              {userRole}
            </p>
          </div>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64">
        {navContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px]"
            onClick={onCloseMobile}
          />
          <div className="fixed inset-y-0 left-0 w-72 max-w-[85vw]">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
}
