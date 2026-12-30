import { useEffect, useRef, useState } from 'react';
import {
  CORE_SKILLS,
  ECOSYSTEM_SKILLS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  type AvatarMode,
} from '../data/portfolioData';

interface TermLine {
  id: number;
  kind: 'cmd' | 'out' | 'warn' | 'err';
  text: string;
}

interface ShellTerminalProps {
  onModeChange: (mode: AvatarMode) => void;
  onThemeChange: (theme: 'dark' | 'light') => void;
  onOpenResume: () => void;
  onJumpSection: (id: string) => void;
  compact?: boolean;
}

const INITIAL_LINES: TermLine[] = [
  {
    id: 1,
    kind: 'out',
    text: `WASIM.SYS ${PROFILE.version} — shell interface ready (React Native · Full-Stack Web)`,
  },
  {
    id: 2,
    kind: 'warn',
    text: 'Try "help", "orbit", "creamstock", "gym", "skills", or click a quick chip below.',
  },
];

const QUICK_COMMANDS = [
  'help',
  'neofetch',
  'creamstock',
  'orbit',
  'gym',
  'ls projects/',
  'skills',
  'contact',
];

export function ShellTerminal({
  onModeChange,
  onThemeChange,
  onOpenResume,
  onJumpSection,
  compact = false,
}: ShellTerminalProps) {
  const [lines, setLines] = useState<TermLine[]>(INITIAL_LINES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const nextId = useRef(3);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines]);

  const append = (entries: Array<{ kind: TermLine['kind']; text: string }>) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((entry) => ({ ...entry, id: nextId.current++ })),
    ]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ').toLowerCase();

    setHistory((prev) => [...prev, trimmed]);
    setHistoryIdx(-1);

    if (cmd === 'clear') {
      setLines([]);
      return;
    }

    append([{ kind: 'cmd', text: trimmed }]);

    switch (cmd) {
      case 'help':
        append([
          {
            kind: 'out',
            text: [
              'Available commands:',
              '  whoami                  Print developer identity',
              '  neofetch                System specs & active stack',
              '  creamstock              Inspect CreamStock ERP details & live URL',
              '  orbit                   Inspect Orbit React Native app details',
              '  gym                     Inspect AS GYM Manager React Native app',
              '  ls projects/            List all 8 projects',
              '  skills                  List exact core skills + app stack',
              '  cat about.txt           Read profile summary',
              '  cat education.log       Show academic timeline',
              '  mode optic|shell|mobile Switch 3D avatar HUD mode',
              '  theme dark|light        Toggle Obsidian / Blueprint palette',
              '  open <section>          Jump to hero|terminal|projects|skills|dossier',
              '  contact                 Show email & social links',
              '  resume                  Open Wasim_Shah_Resume.pdf',
              '  clear                   Clear terminal buffer',
            ].join('\n'),
          },
        ]);
        break;

      case 'whoami':
        append([
          {
            kind: 'out',
            text: `${PROFILE.name} (@${PROFILE.handle}) — ${PROFILE.experience}\nBase: ${PROFILE.location}`,
          },
        ]);
        break;

      case 'neofetch':
        append([
          {
            kind: 'out',
            text: [
              '   __      _____  _______ __  __ ',
              '   \\ \\ /\\ / / _ \\/ / __(_)  \\/  |  host:    WASIM.SYS // v2.7',
              '    \\ V  V / (_) \\ \\__ \\ | |\\/| |  role:    React Native & Full-Stack Dev',
              '     \\_/\\_/ \\___/\\_/___/_|_|  |_|  new:     CreamStock (Web) · Orbit (App)',
              `                                   sector:  ${PROFILE.location}`,
              `                                   builds:  ${PROJECTS.length} shipped projects`,
              '                                   degree:  B.Sc. CS (7.8 CGPA, SPPU)',
            ].join('\n'),
          },
        ]);
        break;

      case 'creamstock':
        append([
          {
            kind: 'out',
            text: [
              'NEW-01 // CreamStock — Cold-Chain Ice Cream Factory ERP',
              'Live:   https://creamstock.vercel.app/',
              'Repo:   https://github.com/cod3-assassin/creamstock',
              'Stack:  React 19, Vite 8, Tailwind CSS v4, Router 7, Framer Motion, Recharts',
              'Flow:   Suppliers -> Raw Materials -> Production -> Cold Storage -> Sales -> Billing',
            ].join('\n'),
          },
        ]);
        break;

      case 'orbit':
        append([
          {
            kind: 'out',
            text: [
              'APP-01 // Orbit — Local-First React Native Productivity App',
              'Repo:   https://github.com/cod3-assassin/Orbit',
              'Stack:  React Native 0.76, SQLite, Zustand, Notifee, Reanimated, MMKV',
              'Tabs:   Today (24H), Routines, Goals (1M/3M/6M), Wellness, Settings',
            ].join('\n'),
          },
        ]);
        break;

      case 'gym':
        append([
          {
            kind: 'out',
            text: [
              'APP-02 // AS GYM Manager — React Native & TypeScript App',
              'Repo:   https://github.com/cod3-assassin/GymManagerApp',
              'Stack:  React Native 0.79, TypeScript, MMKV, React Navigation 7',
              'Tabs:   Home (Finance & Shifts), Clients, Manage Payments',
            ].join('\n'),
          },
        ]);
        break;

      case 'ls':
        if (arg.startsWith('project')) {
          append([
            {
              kind: 'out',
              text: PROJECTS.map(
                (p) => `${p.code}  [${p.status.padEnd(11)}]  ${p.title} (${p.year})`
              ).join('\n'),
            },
          ]);
        } else {
          append([
            {
              kind: 'out',
              text: 'about.txt  education.log  projects/  skills/  resume.pdf  comms/',
            },
          ]);
        }
        break;

      case 'cat':
        if (arg.includes('about')) {
          append([
            {
              kind: 'out',
              text: `${PROFILE.headline}\n\n${PROFILE.subhead}\nHobbies: ${PROFILE.hobbies.join(', ')}`,
            },
          ]);
        } else if (arg.includes('edu')) {
          append([
            {
              kind: 'out',
              text: EDUCATION.map(
                (e) => `[${e.period}] ${e.degree}\n  ${e.institution} · ${e.score}`
              ).join('\n\n'),
            },
          ]);
        } else {
          append([
            {
              kind: 'warn',
              text: 'Usage: cat about.txt | cat education.log',
            },
          ]);
        }
        break;

      case 'skills':
        append([
          {
            kind: 'out',
            text: [
              'CORE (portfolio-01):',
              `  ${CORE_SKILLS.map((s) => s.name).join(' · ')}`,
              '',
              'APP & BUILD ECOSYSTEM (Orbit / CreamStock / Resume):',
              `  ${ECOSYSTEM_SKILLS.map((s) => s.name).join(' · ')}`,
            ].join('\n'),
          },
        ]);
        break;

      case 'mode':
        if (arg === 'optic' || arg === 'shell' || arg === 'mobile') {
          onModeChange(arg);
          append([
            {
              kind: 'warn',
              text: `Avatar HUD mode switched to ${arg.toUpperCase()}.`,
            },
          ]);
        } else {
          append([{ kind: 'err', text: 'Usage: mode optic | shell | mobile' }]);
        }
        break;

      case 'theme':
        if (arg === 'dark' || arg === 'light') {
          onThemeChange(arg);
          append([
            {
              kind: 'warn',
              text: `Display palette set to ${arg === 'dark' ? 'OBSIDIAN DARK' : 'BLUEPRINT LIGHT'}.`,
            },
          ]);
        } else {
          append([{ kind: 'err', text: 'Usage: theme dark | light' }]);
        }
        break;

      case 'open': {
        const target = ['hero', 'terminal', 'projects', 'skills', 'dossier'].find((s) =>
          arg.startsWith(s)
        );
        if (target) {
          onJumpSection(target);
          append([{ kind: 'out', text: `Navigating to #${target}...` }]);
        } else {
          append([
            { kind: 'err', text: 'Targets: hero | terminal | projects | skills | dossier' },
          ]);
        }
        break;
      }

      case 'contact':
        append([
          {
            kind: 'out',
            text: [
              `Email:    ${PROFILE.email}`,
              `Location: ${PROFILE.location}`,
              ...PROFILE.socials.map((s) => `${s.label.padEnd(10)}${s.url}`),
            ].join('\n'),
          },
        ]);
        break;

      case 'resume':
        onOpenResume();
        append([{ kind: 'out', text: 'Opening Wasim_Shah_Resume.pdf...' }]);
        break;

      default:
        append([
          {
            kind: 'err',
            text: `zsh: command not found: ${cmd}. Try "help" for supported commands.`,
          },
        ]);
    }
  };

  return (
    <div className="terminal-shell">
      <div className="terminal-head">
        <div className="terminal-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span>wasim@lab:~ — interactive shell</span>
        <span style={{ color: '#34d399' }}>● TTY0 READY</span>
      </div>

      <div
        ref={bodyRef}
        className="terminal-body"
        style={compact ? { maxHeight: '300px' } : undefined}
        aria-live="polite"
      >
        {lines.map((line) => (
          <div key={line.id} className={`term-line term-${line.kind}`}>
            {line.kind === 'cmd' && <span className="term-prompt">wasim@lab:~$</span>}
            {line.text}
          </div>
        ))}
      </div>

      <form
        className="terminal-form"
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
          setInput('');
        }}
      >
        <span className="term-prompt" aria-hidden="true">wasim@lab:~$</span>
        <input
          className="terminal-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowUp' && history.length > 0) {
              e.preventDefault();
              const next = historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
              setHistoryIdx(next);
              setInput(history[next]);
            } else if (e.key === 'ArrowDown' && historyIdx !== -1) {
              e.preventDefault();
              const next = historyIdx + 1;
              if (next >= history.length) {
                setHistoryIdx(-1);
                setInput('');
              } else {
                setHistoryIdx(next);
                setInput(history[next]);
              }
            }
          }}
          placeholder="type a command (e.g. orbit, creamstock, skills)..."
          aria-label="Interactive portfolio shell input"
          autoComplete="off"
          spellCheck={false}
        />
      </form>

      <div className="terminal-chips" aria-label="Quick shell commands">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            className="term-chip"
            onClick={() => runCommand(cmd)}
          >
            $ {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
