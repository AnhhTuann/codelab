import { useEffect, useMemo, useRef, useState } from 'react';
import {
  autocompletion,
  closeBrackets,
  closeBracketsKeymap,
  completionKeymap,
} from '@codemirror/autocomplete';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { cpp } from '@codemirror/lang-cpp';
import { css } from '@codemirror/lang-css';
import { html } from '@codemirror/lang-html';
import { java } from '@codemirror/lang-java';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { sql } from '@codemirror/lang-sql';
import {
  bracketMatching,
  indentOnInput,
  indentUnit,
  syntaxHighlighting,
  defaultHighlightStyle,
} from '@codemirror/language';
import { lintGutter, setDiagnostics, type Diagnostic } from '@codemirror/lint';
import { highlightSelectionMatches, openSearchPanel, search, searchKeymap } from '@codemirror/search';
import { Compartment, EditorState, type Extension } from '@codemirror/state';
import { oneDark } from '@codemirror/theme-one-dark';
import {
  drawSelection,
  EditorView,
  highlightActiveLine,
  highlightActiveLineGutter,
  keymap,
  lineNumbers,
} from '@codemirror/view';
import {
  AlignLeft,
  Check,
  Copy,
  Lightbulb,
  Loader2,
  Play,
  RotateCcw,
  Search,
  Send,
} from 'lucide-react';
import type { CodeDiagnostic, ProgrammingLanguage } from '../types/codelab';

interface CodeEditorProps {
  code: string;
  onChange: (value: string) => void;
  language: ProgrammingLanguage;
  availableLanguages?: ProgrammingLanguage[];
  onLanguageChange?: (lang: ProgrammingLanguage) => void;
  onRun: () => void;
  onSubmit?: () => void;
  onReset: () => void;
  onToggleHint?: () => void;
  hintVisible?: boolean;
  isRunning?: boolean;
  fontSize?: number;
  submitLabel?: string;
  diagnostics?: CodeDiagnostic[];
  labels?: {
    hint?: string;
    hideHint?: string;
    search?: string;
    format?: string;
    copy?: string;
    copied?: string;
    reset?: string;
    runCode?: string;
    running?: string;
    linesShortcut?: string;
  };
}

const LANGUAGE_LABELS: Record<ProgrammingLanguage, string> = {
  python: 'Python 3',
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  html: 'HTML5',
  css: 'CSS3',
  sql: 'SQL',
  c: 'C',
  cpp: 'C++',
  java: 'Java',
};

function getLanguageExtension(language: ProgrammingLanguage): Extension {
  switch (language) {
    case 'python':
      return python();
    case 'javascript':
      return javascript();
    case 'typescript':
      return javascript({ typescript: true });
    case 'html':
      return html();
    case 'css':
      return css();
    case 'sql':
      return sql();
    case 'c':
    case 'cpp':
      return cpp();
    case 'java':
      return java();
    default:
      return javascript();
  }
}

function buildFontTheme(fontSize: number): Extension {
  return EditorView.theme(
    {
      '&': {
        backgroundColor: '#0F172A',
        color: '#F1F5F9',
        fontSize: `${fontSize}px`,
        fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
        height: '100%',
      },
      '.cm-scroller': {
        overflow: 'auto',
        lineHeight: '1.6',
        fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
      },
      '.cm-content': {
        padding: '14px 0',
        caretColor: '#FFFFFF',
      },
      '.cm-gutters': {
        backgroundColor: '#0B1120',
        color: '#64748B',
        borderRight: '1px solid rgba(30, 41, 59, 0.9)',
        paddingRight: '4px',
      },
      '.cm-activeLineGutter': {
        backgroundColor: '#131C31',
        color: '#E2E8F0',
      },
      '.cm-activeLine': {
        backgroundColor: 'rgba(99, 91, 255, 0.08)',
      },
      '&.cm-focused .cm-selectionBackground, ::selection': {
        backgroundColor: 'rgba(99, 91, 255, 0.28)',
      },
      '.cm-panels': {
        backgroundColor: '#131C31',
        color: '#E2E8F0',
        borderBottom: '1px solid #1E293B',
      },
      '.cm-textfield': {
        backgroundColor: '#0B1120',
        color: '#F8FAFC',
        border: '1px solid #334155',
        borderRadius: '6px',
      },
      '.cm-button': {
        backgroundImage: 'none',
        backgroundColor: '#1E293B',
        color: '#F8FAFC',
        border: '1px solid #334155',
        borderRadius: '6px',
      },
    },
    { dark: true }
  );
}

function formatBraceOrIndentCode(source: string, language: ProgrammingLanguage): string {
  const normalized = source.replace(/\r\n/g, '\n');
  const lines = normalized.split('\n').map((l) => l.replace(/\s+$/g, ''));

  if (language === 'python') {
    return lines.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
  }

  let indentLevel = 0;
  const formatted: string[] = [];
  for (const raw of lines) {
    const trimmed = raw.trim();
    if (!trimmed) {
      formatted.push('');
      continue;
    }
    if (/^[}\])]/.test(trimmed) || /^<\//.test(trimmed)) {
      indentLevel = Math.max(0, indentLevel - 1);
    }
    formatted.push(`${'  '.repeat(indentLevel)}${trimmed}`);
    if (
      /\{$/.test(trimmed) ||
      (/<([a-zA-Z0-9-]+)[^>]*>$/.test(trimmed) &&
        !/<\//.test(trimmed) &&
        !/\/>$/.test(trimmed) &&
        !/^<(meta|link|img|input|br|hr)\b/i.test(trimmed))
    ) {
      indentLevel += 1;
    }
  }
  return formatted.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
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
  diagnostics = [],
  labels,
}: CodeEditorProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const languageCompartment = useRef(new Compartment());
  const themeCompartment = useRef(new Compartment());

  const onChangeRef = useRef(onChange);
  const onRunRef = useRef(onRun);
  const isRunningRef = useRef(isRunning);
  onChangeRef.current = onChange;
  onRunRef.current = onRun;
  isRunningRef.current = isRunning;

  const [copied, setCopied] = useState(false);

  const lineCount = useMemo(() => {
    const count = code.split('\n').length;
    return count > 0 ? count : 1;
  }, [code]);

  useEffect(() => {
    if (!hostRef.current) return;

    const runShortcut = keymap.of([
      {
        key: 'Mod-Enter',
        run: () => {
          if (!isRunningRef.current) {
            onRunRef.current();
          }
          return true;
        },
      },
    ]);

    const state = EditorState.create({
      doc: code,
      extensions: [
        lineNumbers(),
        highlightActiveLineGutter(),
        history(),
        drawSelection(),
        EditorState.allowMultipleSelections.of(true),
        indentOnInput(),
        indentUnit.of('  '),
        syntaxHighlighting(defaultHighlightStyle, { fallback: true }),
        bracketMatching(),
        closeBrackets(),
        autocompletion(),
        highlightActiveLine(),
        highlightSelectionMatches(),
        search({ top: true }),
        lintGutter(),
        oneDark,
        themeCompartment.current.of(buildFontTheme(fontSize)),
        languageCompartment.current.of(getLanguageExtension(language)),
        runShortcut,
        keymap.of([
          indentWithTab,
          ...closeBracketsKeymap,
          ...defaultKeymap,
          ...searchKeymap,
          ...historyKeymap,
          ...completionKeymap,
        ]),
        EditorView.contentAttributes.of({ 'aria-label': 'Code editor' }),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            onChangeRef.current(update.state.doc.toString());
          }
        }),
      ],
    });

    const view = new EditorView({
      state,
      parent: hostRef.current,
    });
    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
  }, []);

  // Sync external code resets or starter switches without resetting cursor during normal typing
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const current = view.state.doc.toString();
    if (current !== code) {
      view.dispatch({
        changes: { from: 0, to: current.length, insert: code },
      });
    }
  }, [code]);

  // Update language extension cleanly via compartment
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    view.dispatch({
      effects: languageCompartment.current.reconfigure(getLanguageExtension(language)),
    });
  }, [language]);

  // Update font size cleanly via compartment
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    view.dispatch({
      effects: themeCompartment.current.reconfigure(buildFontTheme(fontSize)),
    });
  }, [fontSize]);

  // Apply lint diagnostics from runtime or compiler errors
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const doc = view.state.doc;
    const cmDiagnostics: Diagnostic[] = diagnostics.map((d) => {
      const targetLine = Math.min(Math.max(1, d.line ?? 1), doc.lines);
      const lineObj = doc.line(targetLine);
      return {
        from: lineObj.from,
        to: Math.max(lineObj.from, lineObj.to),
        severity: d.severity,
        message: d.message,
      };
    });
    view.dispatch(setDiagnostics(view.state, cmDiagnostics));
  }, [diagnostics]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  const handleSearch = () => {
    const view = viewRef.current;
    if (!view) return;
    view.focus();
    openSearchPanel(view);
  };

  const handleFormat = () => {
    const formatted = formatBraceOrIndentCode(code, language);
    onChange(formatted);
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

        <div className="flex flex-wrap items-center gap-1">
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
              <span>{hintVisible ? labels?.hideHint ?? 'Hide Hint' : labels?.hint ?? 'Hint'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleSearch}
            title="Find in code (Ctrl/Cmd+F)"
            className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{labels?.search ?? 'Find'}</span>
          </button>
          <button
            type="button"
            onClick={handleFormat}
            title="Format code"
            className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
          >
            <AlignLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{labels?.format ?? 'Format'}</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{copied ? labels?.copied ?? 'Copied' : labels?.copy ?? 'Copy'}</span>
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{labels?.reset ?? 'Reset'}</span>
          </button>
        </div>
      </div>

      {/* CodeMirror 6 Editing Surface */}
      <div
        ref={hostRef}
        data-testid="codemirror-editor"
        className="min-h-[260px] max-h-[400px] overflow-hidden bg-[#0F172A]"
        style={{ height: '300px' }}
      />

      {/* Bottom Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 bg-[#131C31] px-3.5 py-2.5">
        <span className="text-[11px] font-mono text-slate-400 tabular-nums">
          {lineCount} {labels?.linesShortcut ?? 'lines · Ctrl/Cmd+Enter run · Ctrl/Cmd+F find'}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRun}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-700 disabled:opacity-60 transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
          >
            {isRunning ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{isRunning ? labels?.running ?? 'Running...' : labels?.runCode ?? 'Run Code'}</span>
          </button>
          {onSubmit && (
            <button
              type="button"
              onClick={onSubmit}
              disabled={isRunning}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#5249F5] disabled:opacity-60 transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{submitLabel}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
