import { Globe } from 'lucide-react';
import { useLearning } from '../context/LearningContext';

interface LanguageSwitcherProps {
  compact?: boolean;
}

export function LanguageSwitcher({ compact = false }: LanguageSwitcherProps) {
  const { language, setLanguage } = useLearning();

  return (
    <div
      className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-0.5 text-xs"
      role="group"
      aria-label="Language switcher"
    >
      {!compact && (
        <Globe className="h-3.5 w-3.5 text-[#64748B] ml-1.5 mr-1 shrink-0" aria-hidden="true" />
      )}
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`rounded-md px-2 py-1 font-semibold transition-colors ${
          language === 'en'
            ? 'bg-[#635BFF] text-white'
            : 'text-[#64748B] dark:text-slate-400 hover:text-[#172033] dark:hover:text-white'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('vi')}
        aria-pressed={language === 'vi'}
        className={`rounded-md px-2 py-1 font-semibold transition-colors ${
          language === 'vi'
            ? 'bg-[#635BFF] text-white'
            : 'text-[#64748B] dark:text-slate-400 hover:text-[#172033] dark:hover:text-white'
        }`}
      >
        VI
      </button>
    </div>
  );
}
