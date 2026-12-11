import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Bell,
  BookOpen,
  ChevronDown,
  Code2,
  FolderKanban,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings,
  Shield,
  Sun,
  User,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { useRouter } from '../context/RouterContext';
import { useI18n } from '../i18n/useI18n';
import { LanguageSwitcher } from './LanguageSwitcher';

interface AppHeaderProps {
  title: string;
  onOpenMobileMenu: () => void;
}

export function AppHeader({ title, onOpenMobileMenu }: AppHeaderProps) {
  const { navigate } = useRouter();
  const { t } = useI18n();
  const {
    courses,
    projects,
    challenges,
    notifications,
    markAllNotificationsRead,
    resolvedTheme,
    toggleTheme,
    userName,
    userEmail,
    userAvatarUrl,
    isAuthenticated,
    signOutDemo,
  } = useLearning();

  const [searchText, setSearchText] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (searchRef.current && !searchRef.current.contains(target)) {
        setSearchOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(target)) {
        setNotifOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const searchResults = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return { courses: [], challenges: [], projects: [] };
    return {
      courses: courses
        .filter(
          (c) =>
            c.title.toLowerCase().includes(q) ||
            c.primaryLanguage.toLowerCase().includes(q) ||
            c.category.toLowerCase().includes(q)
        )
        .slice(0, 3),
      challenges: challenges
        .filter(
          (ch) =>
            ch.title.toLowerCase().includes(q) ||
            ch.topic.toLowerCase().includes(q)
        )
        .slice(0, 3),
      projects: projects
        .filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        )
        .slice(0, 2),
    };
  }, [searchText, courses, challenges, projects]);

  const hasAnyResults =
    searchResults.courses.length > 0 ||
    searchResults.challenges.length > 0 ||
    searchResults.projects.length > 0;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchText.trim();
    setSearchOpen(false);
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
        {/* Context-aware global search */}
        <div ref={searchRef} className="hidden md:block relative w-44 lg:w-64 xl:w-80">
          <form onSubmit={handleSearchSubmit}>
            <label className="sr-only" htmlFor="header-global-search">
              Search courses, challenges, and projects
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              id="header-global-search"
              type="search"
              value={searchText}
              onFocus={() => setSearchOpen(true)}
              onChange={(e) => {
                setSearchText(e.target.value);
                setSearchOpen(true);
              }}
              placeholder="Search courses, challenges..."
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 pl-9 pr-3 py-1.5 text-sm text-[#172033] dark:text-slate-100 placeholder:text-[#64748B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
            />
          </form>

          {searchOpen && searchText.trim().length > 0 && (
            <div
              role="region"
              aria-label="Search suggestions"
              className="absolute right-0 mt-2 w-88 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg z-40 overflow-hidden"
            >
              {!hasAnyResults ? (
                <div className="px-4 py-4 text-xs text-[#64748B] dark:text-slate-400">
                  No direct matches for "{searchText}". Press Enter to search the full catalog.
                </div>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-80 overflow-y-auto">
                  {searchResults.courses.length > 0 && (
                    <div className="p-2">
                      <p className="px-2 py-1 text-[11px] font-semibold text-[#64748B] dark:text-slate-400">
                        Courses
                      </p>
                      {searchResults.courses.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            setSearchText('');
                            navigate(`/courses/${c.id}`);
                          }}
                          className="w-full flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-xs hover:bg-slate-50 dark:hover:bg-slate-800 text-[#172033] dark:text-slate-100"
                        >
                          <BookOpen className="h-3.5 w-3.5 text-[#635BFF] shrink-0" />
                          <span className="truncate font-medium">{c.title}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.challenges.length > 0 && (
                    <div className="p-2">
                      <p className="px-2 py-1 text-[11px] font-semibold text-[#64748B] dark:text-slate-400">
                        Practice Challenges
                      </p>
                      {searchResults.challenges.map((ch) => (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            setSearchText('');
                            navigate(`/practice/${ch.id}`);
                          }}
                          className="w-full flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-xs hover:bg-slate-50 dark:hover:bg-slate-800 text-[#172033] dark:text-slate-100"
                        >
                          <Code2 className="h-3.5 w-3.5 text-[#3B82F6] shrink-0" />
                          <span className="truncate font-medium">{ch.title}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.projects.length > 0 && (
                    <div className="p-2">
                      <p className="px-2 py-1 text-[11px] font-semibold text-[#64748B] dark:text-slate-400">
                        Projects
                      </p>
                      {searchResults.projects.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            setSearchText('');
                            navigate(`/projects/${p.id}`);
                          }}
                          className="w-full flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-xs hover:bg-slate-50 dark:hover:bg-slate-800 text-[#172033] dark:text-slate-100"
                        >
                          <FolderKanban className="h-3.5 w-3.5 text-[#16A34A] shrink-0" />
                          <span className="truncate font-medium">{p.title}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Language switcher */}
        <LanguageSwitcher compact />

        {/* Theme toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          className="rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-[#64748B] dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
        >
          {resolvedTheme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Notifications popover */}
        <div ref={notifRef} className="relative">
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

        {/* User profile dropdown */}
        <div ref={userMenuRef} className="relative">
          <button
            type="button"
            onClick={() => setUserMenuOpen((prev) => !prev)}
            aria-expanded={userMenuOpen}
            aria-label="Open user account menu"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 pl-1.5 pr-2.5 py-1 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
          >
            <img
              src={userAvatarUrl}
              alt={userName}
              referrerPolicy="no-referrer"
              className="h-6 w-6 rounded-full object-cover"
            />
            <span className="hidden sm:inline text-xs font-medium text-[#172033] dark:text-slate-200 whitespace-nowrap">
              {isAuthenticated ? userName.split(' ')[0] : 'Guest'}
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
          </button>

          {userMenuOpen && (
            <div
              role="menu"
              aria-label="User menu"
              className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg z-40 overflow-hidden"
            >
              <div className="border-b border-slate-100 dark:border-slate-800 px-4 py-3">
                <p className="text-xs font-semibold text-[#172033] dark:text-slate-100 truncate">
                  {isAuthenticated ? userName : 'Demo Guest Session'}
                </p>
                <p className="text-[11px] text-[#64748B] dark:text-slate-400 truncate">
                  {isAuthenticated ? userEmail : 'Sign in to sync demo profile'}
                </p>
              </div>
              <div className="p-1.5 space-y-0.5 text-xs">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setUserMenuOpen(false);
                    navigate('/profile');
                  }}
                  className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[#172033] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <User className="h-3.5 w-3.5 text-[#64748B]" />
                  <span>{t.nav.profile}</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setUserMenuOpen(false);
                    navigate('/my-learning');
                  }}
                  className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[#172033] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#64748B]" />
                  <span>{t.nav.myLearning}</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setUserMenuOpen(false);
                    navigate('/achievements');
                  }}
                  className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[#172033] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <Award className="h-3.5 w-3.5 text-[#64748B]" />
                  <span>{t.nav.achievements}</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setUserMenuOpen(false);
                    navigate('/settings');
                  }}
                  className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[#172033] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <Settings className="h-3.5 w-3.5 text-[#64748B]" />
                  <span>{t.nav.settings}</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setUserMenuOpen(false);
                    navigate('/admin');
                  }}
                  className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[#172033] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <Shield className="h-3.5 w-3.5 text-[#635BFF]" />
                  <span>{t.nav.contentAdmin}</span>
                </button>
              </div>
              <div className="border-t border-slate-100 dark:border-slate-800 p-1.5 text-xs">
                {isAuthenticated ? (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      signOutDemo();
                      setUserMenuOpen(false);
                      navigate('/login');
                    }}
                    className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>{t.nav.signOut}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setUserMenuOpen(false);
                      navigate('/login');
                    }}
                    className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[#635BFF] dark:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <LogIn className="h-3.5 w-3.5" />
                    <span>{t.nav.signIn}</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
