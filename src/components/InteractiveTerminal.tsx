import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { Language, PROFILE, UI_COPY } from '../data/content';

interface TerminalEntry {
  id: number;
  command?: string;
  kind: 'kv' | 'text' | 'accent' | 'info' | 'error';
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
  'slimfile',
  'projects',
  'skills',
  'education',
  'contact',
  'email',
  'lang es',
  'lang en',
  'clear',
];

const QUICK_COMMANDS = ['whoami', 'slimfile', 'skills', 'education', 'contact', 'help'];

function buildInitialEntries(lang: Language): TerminalEntry[] {
  const isEs = lang === 'es';
  return [
    {
      id: 1,
      command: 'whoami --verbose',
      kind: 'kv',
      kv: [
        { key: isEs ? 'nombre' : 'name', value: 'Paul Cespedes (@tcsofficial21)' },
        {
          key: isEs ? 'rol' : 'role',
          value: isEs
            ? 'Ing. de Software (5.º ciclo @ UCSUR) · Mobile Dev'
            : 'Software Eng. Student (5th term @ UCSUR) · Mobile Dev',
        },
        { key: isEs ? 'ubicación' : 'location', value: PROFILE.location[lang] },
        { key: 'flagship', value: 'SlimFile — React Native 0.88 · Expo SDK 58 (Play Closed Beta)' },
        { key: 'languages', value: 'TypeScript · Python · C++' },
        {
          key: isEs ? 'enfoque' : 'focus',
          value: isEs
            ? 'Apps Local-First · Desarrollo con IA · Google Workspace'
            : 'Local-First Apps · AI-Assisted Dev · Google Workspace',
        },
      ],
    },
    {
      id: 2,
      kind: 'info',
      lines: [UI_COPY[lang].terminal.bootBanner],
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
  const [history, setHistory] = useState<string[]>(['whoami --verbose']);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const nextIdRef = useRef(3);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const copy = UI_COPY[lang].terminal;

  useEffect(() => {
    setEntries(buildInitialEntries(lang));
    nextIdRef.current = 3;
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

    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIndex(-1);

    if (normalized === 'clear' || normalized === 'cls') {
      setEntries([
        {
          id,
          kind: 'info',
          lines: [copy.cleared],
        },
      ]);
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

    if (normalized === 'email' || normalized === 'copy email') {
      onCopyEmail();
      setEntries((prev) => [
        ...prev,
        {
          id,
          command: trimmed,
          kind: 'accent',
          lines: [copy.copiedEmail],
        },
      ]);
      return;
    }

    let nextEntry: TerminalEntry;

    if (normalized === 'help' || normalized === '?') {
      nextEntry = {
        id,
        command: trimmed,
        kind: 'text',
        lines:
          lang === 'es'
            ? [
                copy.helpIntro,
                '  whoami      → Perfil resumido y datos clave',
                '  slimfile    → Detalle técnico del proyecto SlimFile',
                '  projects    → Lista de proyectos (públicos y privados)',
                '  skills      → Stack técnico y herramientas',
                '  education   → Formación en UCSUR y trayectoria',
                '  contact     → Correo, GitHub, LinkedIn y X',
                '  email       → Copiar paul.cespedes@icloud.com',
                '  lang en|es  → Cambiar idioma del portafolio',
                '  clear       → Limpiar pantalla',
              ]
            : [
                copy.helpIntro,
                '  whoami      → Profile overview & key facts',
                '  slimfile    → SlimFile technical architecture summary',
                '  projects    → List of public & private projects',
                '  skills      → Technical stack & engineering focus',
                '  education   → UCSUR Software Engineering background',
                '  contact     → Email, GitHub, LinkedIn & X links',
                '  email       → Copy paul.cespedes@icloud.com',
                '  lang es|en  → Switch portfolio language',
                '  clear       → Clear terminal output',
              ],
      };
    } else if (normalized.startsWith('whoami')) {
      nextEntry = {
        ...buildInitialEntries(lang)[0],
        id,
        command: trimmed,
      };
    } else if (normalized === 'slimfile' || normalized === 'cat slimfile.md') {
      nextEntry = {
        id,
        command: trimmed,
        kind: 'accent',
        lines:
          lang === 'es'
            ? [
                'SlimFile (com.mainswift.slimfile) · Android Play Closed Beta',
                '• Compresión exacta por peso objetivo (25 KB – 2 MB / custom) en JPEG y WebP (-30%)',
                '• Comparador táctil Antes/Después con zoom y vista rápida original',
                '• Escáner y creador de PDF A4 (filtros Color & B&W Escáner, drag-to-reorder)',
                '• UI Liquid Glass (expo-blur), 6 temas de acento y 100% local-first (EXIF/GPS stripped)',
                '• Stack: Expo SDK 58 · RN 0.88 · React 19.3 · TS Strict · Jest · EAS Build CNG',
              ]
            : [
                'SlimFile (com.mainswift.slimfile) · Android Play Closed Beta',
                '• Exact target-size compression (25 KB – 2 MB / custom) in JPEG & WebP (-30%)',
                '• Interactive Before/After comparator with double-tap zoom & press-to-compare',
                '• A4 PDF scanner & builder (Color & B&W Scanner filters, drag-to-reorder)',
                '• Liquid Glass UI (expo-blur), 6 accent themes & 100% local-first (EXIF/GPS stripped)',
                '• Stack: Expo SDK 58 · RN 0.88 · React 19.3 · Strict TS · Jest · EAS Build CNG',
              ],
      };
    } else if (normalized === 'projects' || normalized === 'ls' || normalized === 'ls projects') {
      nextEntry = {
        id,
        command: trimmed,
        kind: 'text',
        lines:
          lang === 'es'
            ? [
                'drwxr-xr-x  slimfile/                 [private]  Expo SDK 58 · RN 0.88 · Play Closed Beta',
                'drwxr-xr-x  tcsofficial21.github.io/  [public]   Portal Privacidad & app-ads.txt (GitHub Pages)',
                'drwxr-xr-x  ucsur-lab/                [private]  C++ / Python · Algoritmos · Prototipos IA',
              ]
            : [
                'drwxr-xr-x  slimfile/                 [private]  Expo SDK 58 · RN 0.88 · Play Closed Beta',
                'drwxr-xr-x  tcsofficial21.github.io/  [public]   Privacy Portal & app-ads.txt (GitHub Pages)',
                'drwxr-xr-x  ucsur-lab/                [private]  C++ / Python · Algorithms · AI Prototypes',
              ],
      };
    } else if (normalized.startsWith('skills') || normalized === 'stack') {
      nextEntry = {
        id,
        command: trimmed,
        kind: 'kv',
        kv: [
          { key: 'mobile', value: 'React Native 0.88 · Expo SDK 58 · React 19 · EAS Build' },
          { key: 'languages', value: 'TypeScript (Strict) · Python · C++ · JS' },
          { key: 'ai & ops', value: 'AI-Assisted Dev · Google Workspace (expert)' },
          { key: 'quality', value: 'Local-First · Jest · ESLint · Threat Modeling · UMP' },
        ],
      };
    } else if (normalized === 'education' || normalized === 'git log') {
      nextEntry = {
        id,
        command: trimmed,
        kind: 'text',
        lines:
          lang === 'es'
            ? [
                '* a94f21c (HEAD -> main) Construyendo SlimFile — Android Closed Beta',
                '* 7c31e08 (ucsur)        Ingeniería de Software · 5.º ciclo @ UCSUR (Lima, Perú)',
                '* 4b19d42                Desarrollo con IA & dominio amplio de Google Workspace',
              ]
            : [
                '* a94f21c (HEAD -> main) Building SlimFile — Android Closed Beta',
                '* 7c31e08 (ucsur)        Software Engineering · 5th Term @ UCSUR (Lima, Peru)',
                '* 4b19d42                AI-Assisted Engineering & Google Workspace mastery',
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
          { key: 'linkedin', value: 'linkedin.com/in/paul-cespedes-563152333' },
          { key: 'x', value: 'x.com/PaulDiego3535' },
          { key: 'slimfile', value: 'tcsofficial21.github.io' },
        ],
      };
    } else {
      nextEntry = {
        id,
        command: trimmed,
        kind: 'error',
        lines: [`zsh: ${trimmed}: ${copy.unknownCommand}`],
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
      event.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = KNOWN_COMMANDS.find((cmd) => cmd.startsWith(val));
      if (match) setInput(match);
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
        <span className="badge badge-emerald">zsh</span>
      </div>

      <div className="terminal-body" ref={bodyRef} aria-live="polite">
        {entries.map((entry) => (
          <div key={entry.id} className="term-entry">
            {entry.command && (
              <div className="term-cmd-line">
                <span className="term-prompt">paul@lima:~$</span>
                <span className="term-cmd-text">{entry.command}</span>
              </div>
            )}

            {entry.kind === 'kv' && entry.kv ? (
              <div className="term-kv-list">
                {entry.kv.map((row) => (
                  <div key={row.key} className="term-kv">
                    <span className="term-k">{row.key}:</span>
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
        <span className="quick-label">{copy.quickLabel}</span>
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
