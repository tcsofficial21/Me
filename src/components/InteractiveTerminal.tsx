import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { Language, localize, MORE_PROJECTS, PROFILE, UI_COPY } from '../data/content';

interface TerminalEntry {
  id: number;
  command?: string;
  kind: 'kv' | 'text' | 'accent' | 'error';
  lines?: string[];
  kv?: { key: string; value: string }[];
}

interface InteractiveTerminalProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onCopyEmail: () => void;
}

const KNOWN_COMMANDS = [
  'help',
  'whoami',
  'projects',
  'slimfile',
  'skills',
  'contact',
  'email',
  'lang es',
  'lang en',
  'clear',
];

const QUICK_COMMANDS = ['slimfile', 'skills', 'contact', 'help'];

function buildInitialEntries(lang: Language): TerminalEntry[] {
  const isEs = lang === 'es';
  return [
    {
      id: 1,
      command: 'whoami',
      kind: 'kv',
      kv: [
        { key: 'user', value: 'Paul Cespedes (@tcsofficial21)' },
        {
          key: 'edu',
          value: isEs ? 'Ing. Software @ UCSUR · desde 2025' : 'Software Eng. @ UCSUR · since 2025',
        },
        { key: 'build', value: 'SlimFile (Expo SDK 58 · RN 0.88)' },
        { key: 'stack', value: 'TS · Python · C++ · AI · Workspace' },
      ],
    },
  ];
}

export function InteractiveTerminal({
  lang,
  onChangeLang,
  onCopyEmail,
}: InteractiveTerminalProps) {
  const [entries, setEntries] = useState<TerminalEntry[]>(() => buildInitialEntries(lang));
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>(['whoami']);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const nextIdRef = useRef(2);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const copy = UI_COPY[lang].terminal;

  useEffect(() => {
    setEntries(buildInitialEntries(lang));
    nextIdRef.current = 2;
  }, [lang]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [entries]);

  const executeCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const normalized = trimmed.toLowerCase();
    const id = nextIdRef.current++;

    setHistory((prev) => [trimmed, ...prev.slice(0, 19)]);
    setHistoryIndex(-1);

    if (normalized === 'clear' || normalized === 'cls') {
      setEntries([{ id, kind: 'text', lines: [copy.cleared] }]);
      return;
    }
    if (normalized === 'lang en' || normalized === 'en') {
      onChangeLang('en');
      return;
    }
    if (normalized === 'lang es' || normalized === 'es') {
      onChangeLang('es');
      return;
    }
    if (normalized === 'email') {
      onCopyEmail();
      setEntries((prev) => [...prev, { id, command: trimmed, kind: 'accent', lines: [copy.copiedEmail] }]);
      return;
    }

    let nextEntry: TerminalEntry;

    if (normalized === 'help' || normalized === '?') {
      nextEntry = {
        id,
        command: trimmed,
        kind: 'text',
        lines: ['whoami  projects  slimfile  skills  contact  email  lang es|en  clear'],
      };
    } else if (normalized.startsWith('whoami')) {
      nextEntry = { ...buildInitialEntries(lang)[0], id, command: trimmed };
    } else if (normalized === 'projects' || normalized === 'ls') {
      nextEntry = {
        id,
        command: trimmed,
        kind: 'text',
        lines: ['SlimFile', ...MORE_PROJECTS.map((project) => localize(project.name, lang))],
      };
    } else if (normalized === 'slimfile') {
      nextEntry = {
        id,
        command: trimmed,
        kind: 'accent',
        lines:
          lang === 'es'
            ? [
                'SlimFile · Android Play Closed Beta (Local-First)',
                'JPEG/WebP (-30%) · Comparador táctil · PDF A4 · Liquid Glass',
              ]
            : [
                'SlimFile · Android Play Closed Beta (Local-First)',
                'JPEG/WebP (-30%) · Touch comparator · A4 PDF · Liquid Glass',
              ],
      };
    } else if (normalized.startsWith('skills') || normalized === 'stack') {
      nextEntry = {
        id,
        command: trimmed,
        kind: 'kv',
        kv: [
          { key: 'mobile', value: 'React Native · Expo SDK 58 · EAS' },
          { key: 'lang', value: 'TypeScript · Python · C++' },
          { key: 'ops', value: 'AI Dev · Google Workspace · Jest' },
        ],
      };
    } else if (normalized === 'contact') {
      nextEntry = {
        id,
        command: trimmed,
        kind: 'kv',
        kv: [
          { key: 'email', value: PROFILE.email },
          { key: 'github', value: 'github.com/tcsofficial21' },
          { key: 'x', value: PROFILE.xHandle },
        ],
      };
    } else {
      nextEntry = {
        id,
        command: trimmed,
        kind: 'error',
        lines: [`${trimmed}: ${copy.unknownCommand}`],
      };
    }

    setEntries((prev) => [...prev, nextEntry]);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    executeCommand(input);
    setInput('');
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx]);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (event.key === 'Tab') {
      // Only capture Tab when it completes something; otherwise let focus move on.
      const val = input.trim().toLowerCase();
      if (event.shiftKey || !val) return;
      const match = KNOWN_COMMANDS.find((cmd) => cmd.startsWith(val));
      if (!match || match === val) return;
      event.preventDefault();
      setInput(match);
    }
  };

  return (
    <div
      className="terminal-window"
      onClick={() => inputRef.current?.focus()}
      role="region"
      aria-label="Interactive developer terminal"
    >
      <div className="terminal-header">
        <div className="window-dots" aria-hidden="true">
          <span className="window-dot dot-red" />
          <span className="window-dot dot-amber" />
          <span className="window-dot dot-green" />
        </div>
        <span className="terminal-title">{copy.title}</span>
      </div>

      <div className="terminal-body" ref={bodyRef} aria-live="polite">
        {entries.map((entry) => (
          <div key={entry.id} className="term-entry">
            {entry.command && (
              <div className="term-cmd-line">
                <span className="term-prompt">$</span>
                <span className="term-cmd-text">{entry.command}</span>
              </div>
            )}

            {entry.kind === 'kv' && entry.kv ? (
              <div className="term-kv-list">
                {entry.kv.map((row) => (
                  <div key={row.key} className="term-kv">
                    <span className="term-k">{row.key}</span>
                    <span className="term-v">{row.value}</span>
                  </div>
                ))}
              </div>
            ) : (
              entry.lines && (
                <pre className={`term-output ${entry.kind === 'text' ? '' : entry.kind}`}>
                  {entry.lines.join('\n')}
                </pre>
              )
            )}
          </div>
        ))}
      </div>

      <form className="terminal-input-row" onSubmit={handleSubmit}>
        <span className="term-prompt" aria-hidden="true">
          $
        </span>
        <input
          ref={inputRef}
          type="text"
          className="terminal-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={copy.placeholder}
          aria-label="Terminal command input"
          autoComplete="off"
          spellCheck={false}
        />
      </form>

      <div className="terminal-quickbar" onClick={(e) => e.stopPropagation()}>
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            className="quick-chip"
            onClick={() => executeCommand(cmd)}
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
