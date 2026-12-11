import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Eye, EyeOff, Info } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { useLearning } from '../context/LearningContext';
import { useToast } from '../context/ToastContext';
import { useRouter } from '../context/RouterContext';
import { useI18n } from '../i18n/useI18n';

export type AuthMode = 'login' | 'register' | 'forgot-password';

interface AuthPageProps {
  mode: AuthMode;
}

function getPasswordStrength(password: string): { label: string; score: number; color: string } {
  if (!password) return { label: 'Enter a password', score: 0, color: 'bg-slate-200' };
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1) return { label: 'Weak', score: 25, color: 'bg-red-500' };
  if (score === 2) return { label: 'Fair', score: 50, color: 'bg-amber-500' };
  if (score === 3) return { label: 'Good', score: 75, color: 'bg-[#3B82F6]' };
  return { label: 'Strong', score: 100, color: 'bg-[#16A34A]' };
}

export function AuthPage({ mode }: AuthPageProps) {
  const { navigate } = useRouter();
  const { showToast } = useToast();
  const { t } = useI18n();
  const { signInDemo, registerDemo, userEmail } = useLearning();

  const [name, setName] = useState('');
  const [email, setEmail] = useState(mode === 'login' ? userEmail : '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [resetSent, setResetSent] = useState(false);

  const strength = useMemo(() => getPasswordStrength(password), [password]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanEmail = email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (mode === 'forgot-password') {
      setResetSent(true);
      showToast(`Demo reset instructions prepared for ${cleanEmail}.`, 'info');
      return;
    }

    if (mode === 'register' && name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (mode === 'login') {
      signInDemo(cleanEmail);
      showToast('Signed in to your local CodeLab demo workspace.', 'success');
      navigate('/dashboard');
    } else {
      registerDemo(name.trim(), cleanEmail);
      showToast(`Welcome to CodeLab, ${name.trim().split(' ')[0]}!`, 'success');
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] dark:bg-[#0B1120] flex flex-col justify-between px-4 py-8">
      <div className="mx-auto w-full max-w-md flex items-center justify-between gap-3">
        <BrandLogo onClick={() => navigate('/')} />
        <div className="flex items-center gap-3">
          <LanguageSwitcher compact />
          <button
            type="button"
            onClick={() => navigate('/')}
            className="text-xs font-medium text-[#64748B] hover:text-[#172033] dark:hover:text-white"
          >
            {t.actions.backToHome}
          </button>
        </div>
      </div>

      <main className="mx-auto w-full max-w-md my-8">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-[#172033] dark:text-slate-100">
              {mode === 'login'
                ? t.auth.signInTitle
                : mode === 'register'
                ? t.auth.registerTitle
                : t.auth.resetTitle}
            </h1>
            <p className="mt-1.5 text-sm text-[#64748B] dark:text-slate-400">
              {mode === 'login'
                ? 'Continue your courses, coding challenges, and portfolio projects.'
                : mode === 'register'
                ? 'Start learning Python, TypeScript, React, and algorithms in minutes.'
                : 'Enter your email address to preview demo password recovery.'}
            </p>
          </div>

          {/* Honest Local Demo Notice */}
          <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/70 dark:bg-indigo-950/30 px-3.5 py-2.5 text-xs text-indigo-950 dark:text-indigo-200 flex items-start gap-2">
            <Info className="h-4 w-4 text-[#635BFF] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{t.auth.demoBanner}</span>
          </div>

          {error && (
            <div role="alert" className="rounded-lg border border-red-200 bg-red-50 dark:bg-red-950/40 dark:border-red-900 px-3.5 py-2.5 text-xs font-medium text-red-700 dark:text-red-300">
              {error}
            </div>
          )}

          {resetSent ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 dark:bg-emerald-950/30 p-4 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#16A34A]">
                <CheckCircle2 className="h-4 w-4" />
                <span>Demo reset link generated</span>
              </div>
              <p className="text-xs text-[#64748B] dark:text-slate-300">
                In this local prototype, no email is sent. Return to sign in with any 6+ character password.
              </p>
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="w-full rounded-lg bg-[#635BFF] py-2 text-xs font-semibold text-white hover:bg-[#5249F5]"
              >
                Return to Sign In
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {mode === 'register' && (
                <div>
                  <label htmlFor="auth-name" className="block text-xs font-medium text-[#64748B] dark:text-slate-400 mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    required
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-3.5 py-2.5 text-sm text-[#172033] dark:text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
                  />
                </div>
              )}

              <div>
                <label htmlFor="auth-email" className="block text-xs font-medium text-[#64748B] dark:text-slate-400 mb-1.5">
                  Email Address
                </label>
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex.rivera@codelab.edu"
                  required
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 px-3.5 py-2.5 text-sm text-[#172033] dark:text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
                />
              </div>

              {mode !== 'forgot-password' && (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="auth-password" className="block text-xs font-medium text-[#64748B] dark:text-slate-400">
                      Password
                    </label>
                    {mode === 'login' && (
                      <button
                        type="button"
                        onClick={() => navigate('/forgot-password')}
                        className="text-xs font-medium text-[#635BFF] hover:underline"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8F9FC] dark:bg-slate-800 pl-3.5 pr-10 py-2.5 text-sm text-[#172033] dark:text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#172033]"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>

                  {mode === 'register' && (
                    <div className="mt-2 space-y-1">
                      <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full transition-all duration-200 ${strength.color}`}
                          style={{ width: `${strength.score}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                        Password strength: <span className="font-medium">{strength.label}</span>
                      </p>
                    </div>
                  )}
                </div>
              )}

              {mode === 'login' && (
                <label className="flex items-center gap-2 text-xs text-[#64748B] dark:text-slate-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="accent-[#635BFF]"
                  />
                  <span>Remember demo session on this browser</span>
                </label>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#635BFF] py-2.5 text-sm font-semibold text-white hover:bg-[#5249F5] transition-colors"
              >
                <span>
                  {mode === 'login'
                    ? 'Sign In'
                    : mode === 'register'
                    ? 'Create Account'
                    : 'Send Reset Link'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}

          <div className="border-t border-slate-100 dark:border-slate-800 pt-4 text-center text-xs text-[#64748B] dark:text-slate-400">
            {mode === 'login' ? (
              <>
                New to CodeLab?{' '}
                <button
                  type="button"
                  onClick={() => navigate('/register')}
                  className="font-semibold text-[#635BFF] hover:underline"
                >
                  Create an account
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="font-semibold text-[#635BFF] hover:underline"
                >
                  Sign in
                </button>
              </>
            )}
          </div>
        </div>
      </main>

      <footer className="text-center text-xs text-[#64748B]">
        © 2026 CodeLab Interactive Programming Platform
      </footer>
    </div>
  );
}
