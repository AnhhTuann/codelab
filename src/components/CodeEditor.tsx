import React, { useMemo, useRef } from 'react';
import { Lightbulb, Play, RotateCcw, Send } from 'lucide-react';
import type { ProgrammingLanguage } from '../types/codelab';

interface CodeEditorProps {
  code: string;
  onChange: (value: string) => void;
  language: ProgrammingLanguage;
  availableLanguages?: ProgrammingLanguage[];
  onLanguageChange?: (lang: ProgrammingLanguage) => void;
  onRun: () => void;
  onSubmit: () => void;
  onReset: () => void;
  onToggleHint?: () => void;
  hintVisible?: boolean;
  isRunning?: boolean;
  fontSize?: number;
  submitLabel?: string;
}

const LANGUAGE_LABELS: Record<ProgrammingLanguage, string> = {
  python: 'Python 3',
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  html: 'HTML / CSS',
  sql: 'SQL',
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function highlightCode(code: string, language: ProgrammingLanguage): string {
  const escaped = escapeHtml(code);

  const commentPattern =
    language === 'python'
      ? '#[^\\n]*'
      : language === 'sql'
      ? '--[^\\n]*'
      : language === 'html'
      ? '&lt;!--[\\s\\S]*?--&gt;'
      : '\\/\\/[^\\n]*';

  const kwWords =
    language === 'python'
      ? 'def|return|for|in|range|if|elif|else|print|True|False|None|and|or|not|len|import|from'
      : language === 'sql'
      ? 'SELECT|FROM|WHERE|INNER|JOIN|ON|LEFT|RIGHT|GROUP|BY|ORDER|LIMIT|AS|AND|OR|select|from|where|inner|join|on'
      : language === 'html'
      ? '&lt;\\/?[a-zA-Z0-9-]+|&gt;'
      : 'function|const|let|var|return|if|else|for|while|try|catch|interface|type|export|import|from|true|false|null|undefined|typeof|async|await';

  const masterRegex = new RegExp(
    `(${commentPattern})|(\`[^\`]*\`|"(?:\\\\.|[^"])*"|'(?:\\\\.|[^'])*')|\\b(${kwWords})\\b|\\b(\\d+(?:\\.\\d+)?)\\b`,
    'g'
  );

  return escaped.replace(
    masterRegex,
    (match, comment, str, kw, num) => {
      if (comment) return `<span class="text-slate-500 italic">${comment}</span>`;
      if (str) return `<span class="text-emerald-300">${str}</span>`;
      if (kw) return `<span class="text-indigo-300 font-medium">${kw}</span>`;
      if (num) return `<span class="text-amber-300">${num}</span>`;
      return match;
    }
  );
}

export function CodeEditor({
  code,
  onChange,
  language,
  availableLanguages,
  onLanguageChange,
  onRun,
  onSubmit,
  onReset,
  onToggleHint,
  hintVisible = false,
  isRunning = false,
  fontSize = 14,
  submitLabel = 'Submit Answer',
}: CodeEditorProps) {
  const preRef = useRef<HTMLPreElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const lines = useMemo(() => {
    const split = code.split('\n');
    return split.length > 0 ? split : [''];
  }, [code]);

  const highlighted = useMemo(() => highlightCode(code, language), [code, language]);

  const handleScroll = () => {
    if (preRef.current && textareaRef.current) {
      preRef.current.scrollTop = textareaRef.current.scrollTop;
      preRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const nextValue = code.slice(0, start) + '  ' + code.slice(end);
      onChange(nextValue);
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = start + 2;
          textareaRef.current.selectionEnd = start + 2;
        }
      });
    }
  };

  const langs = availableLanguages && availableLanguages.length > 0 ? availableLanguages : [language];

  return (
    <div className="flex flex-col rounded-xl border border-slate-800 bg-[#0F172A] text-slate-100 overflow-hidden shadow-sm">
      {/* Editor Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-[#131C31] px-3.5 py-2.5">
        <div className="flex items-center gap-2.5">
          {langs.length > 1 && onLanguageChange ? (
            <select
              aria-label="Programming language"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as ProgrammingLanguage)}
              className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-mono font-medium text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
            >
              {langs.map((lang) => (
                <option key={lang} value={lang}>
                  {LANGUAGE_LABELS[lang]}
                </option>
              ))}
            </select>
          ) : (
            <span className="font-mono text-xs font-medium text-slate-300 px-1.5 py-0.5">
              {LANGUAGE_LABELS[language]}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {onToggleHint && (
            <button
              type="button"
              onClick={onToggleHint}
              aria-pressed={hintVisible}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF] ${
                hintVisible
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{hintVisible ? 'Hide Hint' : 'Get Hint'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Code Editing Area */}
      <div className="relative flex min-h-[260px] max-h-[380px] flex-1 overflow-hidden">
        {/* Line numbers */}
        <div
          aria-hidden="true"
          className="select-none border-r border-slate-800/80 bg-[#0B1120] py-4 pl-3 pr-3 text-right font-mono tabular-nums text-slate-500"
          style={{ fontSize: `${fontSize}px`, lineHeight: '1.6' }}
        >
          {lines.map((_, idx) => (
            <div key={idx}>{idx + 1}</div>
          ))}
        </div>

        {/* Highlighted pre + interactive textarea */}
        <div className="relative flex-1 overflow-hidden">
          <pre
            ref={preRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 m-0 overflow-hidden whitespace-pre p-4 font-mono text-slate-100"
            style={{ fontSize: `${fontSize}px`, lineHeight: '1.6' }}
            dangerouslySetInnerHTML={{ __html: highlighted + '\n' }}
          />
          <textarea
            ref={textareaRef}
            value={code}
            onChange={(e) => onChange(e.target.value)}
            onScroll={handleScroll}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            aria-label="Code editor"
            className="relative z-10 h-full w-full resize-none overflow-auto bg-transparent p-4 font-mono text-transparent caret-white focus:outline-none custom-scrollbar whitespace-pre"
            style={{ fontSize: `${fontSize}px`, lineHeight: '1.6' }}
          />
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 bg-[#131C31] px-3.5 py-2.5">
        <span className="text-[11px] font-mono text-slate-400 tabular-nums">
          {lines.length} lines · Tab inserts 2 spaces
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRun}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-700 disabled:opacity-60 transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Run Code</span>
          </button>
          <button
            type="button"
            onClick={onSubmit}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#5249F5] disabled:opacity-60 transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{submitLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
