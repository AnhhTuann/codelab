import React, { useState } from 'react';
import { Bell, Menu, Moon, Search, Sun } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { useRouter } from '../context/RouterContext';
import { INITIAL_USER } from '../data/user';

interface AppHeaderProps {
  title: string;
  onOpenMobileMenu: () => void;
}

export function AppHeader({ title, onOpenMobileMenu }: AppHeaderProps) {
  const { navigate } = useRouter();
  const {
    notifications,
    markAllNotificationsRead,
    theme,
    toggleTheme,
    userName,
  } = useLearning();

  const [searchText, setSearchText] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchText.trim();
    if (!q) {
      navigate('/courses');
      return;
    }
    window.sessionStorage.setItem('codelab_global_search', q);
    navigate('/courses');
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden rounded-lg p-2 text-[#64748B] hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="font-display text-base sm:text-lg font-semibold text-[#172033] dark:text-slate-100 truncate">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Global search input */}
        <form onSubmit={handleSearchSubmit} className="hidden md:block relative w-64">
          <label className="sr-only" htmlFor="header-course-search">
            Search courses
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
            aria-hidden="true"
          />
          <input
            id="header-course-search"
            type="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search courses..."
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 pl-9 pr-3 py-1.5 text-sm text-[#172033] dark:text-slate-100 placeholder:text-[#64748B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
          />
        </form>

        {/* Theme toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          className="rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-[#64748B] dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Notifications popover */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-expanded={notifOpen}
            aria-label={`Notifications (${unreadCount} unread)`}
            className="relative rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-[#64748B] dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#635BFF] px-1 text-[10px] font-bold text-white tabular-nums">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div
              className="absolute right-0 mt-2 w-80 max-w-[90vw] rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg z-40 overflow-hidden"
              role="region"
              aria-label="Notifications"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 px-4 py-3">
                <span className="font-display text-sm font-semibold text-[#172033] dark:text-slate-100">
                  Notifications
                </span>
                <button
                  type="button"
                  onClick={markAllNotificationsRead}
                  className="text-xs font-medium text-[#635BFF] dark:text-indigo-400 hover:underline"
                >
                  Mark all read
                </button>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-72 overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`px-4 py-3 ${
                      n.read ? 'opacity-70' : 'bg-[#635BFF]/[0.03] dark:bg-[#635BFF]/10'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-[#172033] dark:text-slate-100">
                        {n.title}
                      </p>
                      <span className="text-[11px] text-[#64748B] whitespace-nowrap">
                        {n.timeAgo}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                      {n.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User profile link */}
        <button
          type="button"
          onClick={() => navigate('/profile')}
          aria-label="Open profile"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 pl-1.5 pr-2.5 py-1 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
        >
          <img
            src={INITIAL_USER.avatarUrl}
            alt={userName}
            referrerPolicy="no-referrer"
            className="h-6 w-6 rounded-full object-cover"
          />
          <span className="hidden sm:inline text-xs font-medium text-[#172033] dark:text-slate-200 whitespace-nowrap">
            {userName.split(' ')[0]}
          </span>
        </button>
      </div>
    </header>
  );
}
