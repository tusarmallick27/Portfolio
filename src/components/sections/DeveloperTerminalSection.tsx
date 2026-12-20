import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import { ArrowUpRight, RotateCcw, Terminal } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { EditorialBand } from '@/src/components/layout/PageShell';
import { FourPointStar } from '@/src/components/decor/EditorialMarks';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';
import {
  AnimatedHairline,
  SplitWordsReveal,
} from '@/src/components/motion/ScrollChoreography';
import { ABOUT_ME, PROCESS_STEPS, TOOL_CATEGORIES } from '@/src/data/about';
import { PROFILE } from '@/src/data/profile';
import { SELECTED_PROJECTS } from '@/src/data/projects';

type CommandKey =
  | 'help'
  | 'about'
  | 'projects'
  | 'skills'
  | 'journey'
  | 'contact'
  | 'github'
  | 'linkedin'
  | 'clear';

interface CommandDescriptor {
  cmd: CommandKey;
  summary: string;
}

const COMMANDS: CommandDescriptor[] = [
  { cmd: 'help', summary: 'List all available commands' },
  { cmd: 'about', summary: 'Short developer introduction' },
  { cmd: 'projects', summary: 'List shipped portfolio projects' },
  { cmd: 'skills', summary: 'Display verified technical skills' },
  { cmd: 'journey', summary: 'Learning & development workflow' },
  { cmd: 'contact', summary: 'Available contact details' },
  { cmd: 'github', summary: 'Open GitHub profile link' },
  { cmd: 'linkedin', summary: 'Open LinkedIn profile link' },
  { cmd: 'clear', summary: 'Clear the terminal output' },
];

type LineTone = 'default' | 'champagne' | 'green' | 'muted' | 'error';

interface OutputLine {
  id: string;
  text: string;
  tone?: LineTone;
  href?: string;
  linkLabel?: string;
  isExternal?: boolean;
  prefix?: string;
}

interface HistoryEntry {
  id: string;
  command: string;
  lines: OutputLine[];
  typedChars: number;
  totalChars: number;
  isDone: boolean;
}

function makeEntry(command: string, lines: OutputLine[], instant: boolean): HistoryEntry {
  const id = `cmd-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const totalChars = lines.reduce(
    (sum, line) => sum + (line.prefix?.length ?? 0) + line.text.length + (line.linkLabel?.length ?? 0),
    0
  );
  return {
    id,
    command,
    lines,
    typedChars: instant ? totalChars : 0,
    totalChars,
    isDone: instant || totalChars === 0,
  };
}

function resolveCommandOutput(rawInput: string): OutputLine[] {
  const normalized = rawInput.trim().toLowerCase();

  switch (normalized) {
    case 'help':
      return [
        { id: 'h-0', text: 'Available commands:', tone: 'champagne' },
        ...COMMANDS.map((item, idx) => ({
          id: `h-${idx + 1}`,
          prefix: `  ${item.cmd.padEnd(10, ' ')}`,
          text: item.summary,
          tone: 'default' as const,
        })),
        {
          id: 'h-tip',
          text: 'Tip: Use ↑/↓ for history, Tab to autocomplete, Ctrl+L to clear.',
          tone: 'muted',
        },
      ];

    case 'about':
      return [
        { id: 'a-0', text: `${PROFILE.name.toUpperCase()} — ${PROFILE.headline}`, tone: 'champagne' },
        ...ABOUT_ME.paragraphs.map((paragraph, idx) => ({
          id: `a-p-${idx}`,
          text: paragraph,
          tone: 'default' as const,
        })),
        {
          id: 'a-meta',
          prefix: '  Location: ',
          text: PROFILE.location,
          tone: 'green',
        },
      ];

    case 'projects':
      return [
        {
          id: 'p-0',
          text: `Selected Projects (${SELECTED_PROJECTS.length} deployed works):`,
          tone: 'champagne',
        },
        ...SELECTED_PROJECTS.map((project) => ({
          id: `p-${project.id}`,
          prefix: `  [${project.number}] ${project.title.padEnd(15, ' ')} `,
          text: project.description,
          href: project.liveUrl,
          linkLabel: 'Live Demo',
          isExternal: true,
          tone: 'default' as const,
        })),
        {
          id: 'p-note',
          text: 'Source repo listed for TECHBUDDY on GitHub.',
          href: SELECTED_PROJECTS[0].githubUrl,
          linkLabel: 'Open GitHub Repo',
          isExternal: true,
          tone: 'muted',
        },
      ];

    case 'skills':
      return [
        { id: 's-0', text: 'Verified Technical Skills & Tools:', tone: 'champagne' },
        ...TOOL_CATEGORIES.map((category) => ({
          id: `s-${category.id}`,
          prefix: `  ${category.label.padEnd(18, ' ')} `,
          text: category.items.map((item) => item.name).join(' · '),
          tone: 'default' as const,
        })),
      ];

    case 'journey':
      return [
        { id: 'j-0', text: 'Learning & Development Journey:', tone: 'champagne' },
        {
          id: 'j-edu',
          prefix: '  Education   ',
          text: `${PROFILE.degree} in ${PROFILE.department}, ${PROFILE.university}.`,
          tone: 'green',
        },
        {
          id: 'j-focus',
          prefix: '  Focus       ',
          text: ABOUT_ME.interests.join(' · '),
          tone: 'default',
        },
        {
          id: 'j-proc-title',
          text: 'Development Approach:',
          tone: 'champagne',
        },
        ...PROCESS_STEPS.map((step) => ({
          id: `j-step-${step.number}`,
          prefix: `  ${step.number} ${step.title.padEnd(9, ' ')} `,
          text: step.description,
          tone: 'default' as const,
        })),
      ];

    case 'contact':
      return [
        { id: 'c-0', text: 'Available Contact Information:', tone: 'champagne' },
        {
          id: 'c-email',
          prefix: '  Email     ',
          text: PROFILE.email,
          href: `mailto:${PROFILE.email}`,
          linkLabel: 'Send email',
          isExternal: false,
          tone: 'default',
        },
        {
          id: 'c-gh',
          prefix: '  GitHub    ',
          text: PROFILE.githubHandle,
          href: PROFILE.githubUrl,
          linkLabel: 'Open profile',
          isExternal: true,
          tone: 'default',
        },
        {
          id: 'c-li',
          prefix: '  LinkedIn  ',
          text: PROFILE.linkedinHandle,
          href: PROFILE.linkedinUrl,
          linkLabel: 'Open profile',
          isExternal: true,
          tone: 'default',
        },
        {
          id: 'c-loc',
          prefix: '  Location  ',
          text: PROFILE.location,
          tone: 'green',
        },
      ];

    case 'github':
      return [
        { id: 'gh-0', text: 'GitHub Profile:', tone: 'champagne' },
        {
          id: 'gh-link',
          prefix: '  → ',
          text: PROFILE.githubHandle,
          href: PROFILE.githubUrl,
          linkLabel: 'Visit GitHub',
          isExternal: true,
          tone: 'green',
        },
      ];

    case 'linkedin':
      return [
        { id: 'li-0', text: 'LinkedIn Profile:', tone: 'champagne' },
        {
          id: 'li-link',
          prefix: '  → ',
          text: PROFILE.linkedinHandle,
          href: PROFILE.linkedinUrl,
          linkLabel: 'Visit LinkedIn',
          isExternal: true,
          tone: 'green',
        },
      ];

    default: {
      const suggestion = COMMANDS.find(
        (item) =>
          item.cmd.startsWith(normalized.slice(0, 2)) ||
          normalized.includes(item.cmd.slice(0, 3))
      );
      return [
        {
          id: 'err-0',
          text: `Command not found: "${rawInput.trim()}"`,
          tone: 'error',
        },
        {
          id: 'err-1',
          text: suggestion
            ? `Did you mean "${suggestion.cmd}"? Type help to see all supported commands.`
            : 'Type help to see all supported commands. (Shell/JS execution is disabled.)',
          tone: 'muted',
        },
      ];
    }
  }
}

function getToneClass(tone?: LineTone): string {
  switch (tone) {
    case 'champagne':
      return 'text-[#E8D5B7] font-medium';
    case 'green':
      return 'text-[#89BFA5]';
    case 'muted':
      return 'text-[#909E96]';
    case 'error':
      return 'text-[#E2988F]';
    default:
      return 'text-[#D8E0DB]';
  }
}

export function DeveloperTerminalSection() {
  const prefersReduced = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const [inputValue, setInputValue] = useState('');
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [commandLog, setCommandLog] = useState<string[]>([]);
  const [historyCursor, setHistoryCursor] = useState<number>(-1);
  const [draftBeforeNav, setDraftBeforeNav] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const suggestedCommands = useMemo(() => COMMANDS.map((item) => item.cmd), []);

  // Auto-scroll terminal viewport internally only (never scrolls the browser window)
  const scrollTerminalToBottom = useCallback(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    vp.scrollTop = vp.scrollHeight;
  }, []);

  // Character-by-character typing animation for the active entry
  useEffect(() => {
    const activeEntry = history.find((entry) => !entry.isDone);
    if (!activeEntry) return;

    if (prefersReduced) {
      setHistory((prev) =>
        prev.map((entry) =>
          entry.id === activeEntry.id
            ? { ...entry, typedChars: entry.totalChars, isDone: true }
            : entry
        )
      );
      return;
    }

    // Crisp adaptive step size so both short and long outputs finish smoothly in <= 1.2s
    const step = Math.max(4, Math.ceil(activeEntry.totalChars / 62));

    const timer = window.setInterval(() => {
      setHistory((prev) => {
        const target = prev.find((e) => e.id === activeEntry.id);
        if (!target || target.isDone) return prev;
        const nextChars = Math.min(target.totalChars, target.typedChars + step);
        const done = nextChars >= target.totalChars;
        return prev.map((e) =>
          e.id === target.id ? { ...e, typedChars: nextChars, isDone: done } : e
        );
      });
    }, 18);

    return () => window.clearInterval(timer);
  }, [history, prefersReduced]);

  useEffect(() => {
    scrollTerminalToBottom();
  }, [history, scrollTerminalToBottom]);

  const executeCommand = useCallback(
    (rawCommand: string) => {
      const trimmed = rawCommand.trim();
      if (!trimmed) return;

      setCommandLog((prev) => [...prev, trimmed]);
      setHistoryCursor(-1);
      setDraftBeforeNav('');
      setInputValue('');

      if (trimmed.toLowerCase() === 'clear') {
        setHistory([]);
        return;
      }

      const output = resolveCommandOutput(trimmed);
      setHistory((prev) => {
        // Complete any still-typing previous entry immediately before appending new output
        const finalized = prev.map((entry) =>
          entry.isDone
            ? entry
            : { ...entry, typedChars: entry.totalChars, isDone: true }
        );
        return [...finalized, makeEntry(trimmed, output, Boolean(prefersReduced))];
      });
    },
    [prefersReduced]
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    executeCommand(inputValue);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'l' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      setHistory([]);
      return;
    }

    if (event.key === 'Tab') {
      event.preventDefault();
      const partial = inputValue.trim().toLowerCase();
      if (!partial) {
        setInputValue('help');
        return;
      }
      const matches = suggestedCommands.filter((cmd) => cmd.startsWith(partial));
      if (matches.length === 1) {
        setInputValue(matches[0]);
      } else if (matches.length > 1) {
        // Fill longest common prefix if helpful
        setInputValue(matches[0]);
      }
      return;
    }

    if (event.key === 'ArrowUp') {
      if (commandLog.length === 0) return;
      event.preventDefault();
      if (historyCursor === -1) {
        setDraftBeforeNav(inputValue);
        const nextIdx = commandLog.length - 1;
        setHistoryCursor(nextIdx);
        setInputValue(commandLog[nextIdx]);
      } else if (historyCursor > 0) {
        const nextIdx = historyCursor - 1;
        setHistoryCursor(nextIdx);
        setInputValue(commandLog[nextIdx]);
      }
      return;
    }

    if (event.key === 'ArrowDown') {
      if (historyCursor === -1) return;
      event.preventDefault();
      if (historyCursor < commandLog.length - 1) {
        const nextIdx = historyCursor + 1;
        setHistoryCursor(nextIdx);
        setInputValue(commandLog[nextIdx]);
      } else {
        setHistoryCursor(-1);
        setInputValue(draftBeforeNav);
      }
    }
  };

  const handleViewportClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest('a, button')) return;
    if (window.getSelection()?.toString()) return;
    inputRef.current?.focus();
  };

  const runSuggested = (cmd: CommandKey) => {
    executeCommand(cmd);
    inputRef.current?.focus();
  };

  return (
    <EditorialBand id="terminal">
      {/* Editorial Section Header */}
      <div className="mb-7">
        <div className="flex flex-col justify-between gap-4 pb-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="font-mono-label text-[10.5px] font-medium tracking-[0.22em] text-[var(--accent-crimson-bright)] uppercase">
                Interactive Workspace
              </span>
              <FourPointStar className="h-3 w-3 shrink-0 text-[var(--accent-crimson-bright)]" />
            </div>

            <SplitWordsReveal
              as="h2"
              stagger={0.05}
              start="top 88%"
              segments={[{ text: 'Developer Terminal' }]}
              className="font-editorial-serif text-[32px] leading-[1.04] font-semibold tracking-[-0.015em] text-[var(--text-primary)] sm:text-[38px]"
            />
          </div>

          <p className="font-sans-ui max-w-md text-[13px] leading-relaxed text-[var(--text-muted)] sm:text-right">
            Type a command or choose a shortcut below to inspect my profile, projects,
            skills, and links.
          </p>
        </div>
        <AnimatedHairline />
      </div>

      {/* Matte Dark Terminal Window */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
        className="overflow-hidden rounded-[10px] border border-[#2C3732] bg-[#0D100F] shadow-[0_24px_60px_-18px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(232,213,183,0.08)]"
      >
        {/* Minimal Window Chrome */}
        <div className="flex items-center justify-between gap-4 border-b border-[#242D29] bg-[#131715] px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#8D5B55]/85" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#B5986B]/85" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#53806B]/90" />
          </div>

          <div className="flex min-w-0 items-center gap-2 text-[#C8D0CB]">
            <Terminal className="h-3.5 w-3.5 shrink-0 text-[#89BFA5]" aria-hidden="true" />
            <span className="font-mono-label truncate text-[10.5px] tracking-[0.16em] uppercase">
              tusar.dev — zsh
            </span>
          </div>

          <button
            type="button"
            onClick={() => runSuggested('clear')}
            aria-label="Reset terminal output"
            className="font-mono-label inline-flex min-h-[30px] shrink-0 items-center gap-1.5 rounded-[4px] border border-[#2B3530] bg-[#0E1210] px-2.5 text-[10px] tracking-[0.14em] text-[#A2B0A8] uppercase transition-colors duration-150 hover:border-[#89BFA5]/60 hover:text-[#E8D5B7] cursor-pointer"
          >
            <RotateCcw className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Clear</span>
          </button>
        </div>

        {/* Scrollable Terminal Body */}
        <div
          ref={viewportRef}
          onClick={handleViewportClick}
          className="font-mono-index relative max-h-[430px] min-h-[300px] overflow-y-auto px-4 py-5 text-[12.5px] leading-[1.72] text-[#D8E0DB] sm:min-h-[340px] sm:px-6 sm:py-6 sm:text-[13px]"
        >
          {/* Subtle top champagne & forest ambient light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[radial-gradient(ellipse_60%_100%_at_25%_0%,rgba(83,128,107,0.1)_0%,transparent_75%)]"
          />

          {/* Required Terminal Welcome Introduction */}
          <div className="relative space-y-1 border-b border-[#222A26] pb-4">
            <p className="font-mono-label text-[13px] font-medium tracking-[0.14em] text-[#E8D5B7] uppercase sm:text-[14px]">
              TUSAR.DEV — INTERACTIVE TERMINAL
            </p>
            <p className="text-[#C8D1CC]">Welcome to my digital workspace.</p>
            <p className="text-[#96A59D]">
              Type{' '}
              <button
                type="button"
                onClick={() => runSuggested('help')}
                className="text-[#89BFA5] underline decoration-[#89BFA5]/40 underline-offset-4 transition-colors duration-150 hover:text-[#E8D5B7] cursor-pointer"
              >
                help
              </button>{' '}
              to explore.
            </p>
          </div>

          {/* Command History Output Log */}
          <div
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            className="relative mt-4 space-y-5"
          >
            {history.map((entry) => {
              let budget = entry.typedChars;

              return (
                <motion.div
                  key={entry.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                  className="space-y-1.5"
                >
                  {/* Echoed User Command */}
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="select-none text-[#89BFA5]">tusar@portfolio</span>
                    <span className="select-none text-[#5F6E66]">:</span>
                    <span className="select-none text-[#E8D5B7]">~</span>
                    <span className="select-none text-[#5F6E66]">$</span>
                    <span className="break-all text-[#F4EFE6]">{entry.command}</span>
                  </div>

                  {/* Typed Output Lines */}
                  <div className="space-y-1 pl-0 sm:pl-2">
                    {entry.lines.map((line) => {
                      const prefixFull = line.prefix ?? '';
                      const textFull = line.text;
                      const linkFull = line.linkLabel ?? '';

                      if (budget <= 0 && !entry.isDone) return null;

                      const visiblePrefix = prefixFull.slice(0, Math.max(0, budget));
                      budget -= prefixFull.length;

                      const visibleText = textFull.slice(0, Math.max(0, budget));
                      budget -= textFull.length;

                      const showLink = Boolean(line.href && linkFull && budget >= 0);
                      const visibleLinkLabel = showLink
                        ? linkFull.slice(0, Math.max(0, budget))
                        : '';
                      if (linkFull) budget -= linkFull.length;

                      return (
                        <div
                          key={line.id}
                          className={`flex flex-wrap items-baseline gap-x-1.5 break-words ${getToneClass(line.tone)}`}
                        >
                          {visiblePrefix && (
                            <span className="whitespace-pre text-[#89BFA5]">
                              {visiblePrefix}
                            </span>
                          )}
                          <span className="whitespace-pre-wrap">{visibleText}</span>
                          {showLink && visibleLinkLabel && line.href && (
                            <a
                              href={line.href}
                              target={line.isExternal ? '_blank' : undefined}
                              rel={
                                line.isExternal ? 'noopener noreferrer' : undefined
                              }
                              className="inline-flex items-center gap-0.5 text-[#E8D5B7] underline decoration-[#E8D5B7]/45 underline-offset-4 transition-colors duration-150 hover:text-[#FAF0E0] hover:decoration-[#89BFA5]"
                            >
                              <span>{visibleLinkLabel}</span>
                              {line.isExternal && (
                                <ArrowUpRight
                                  className="h-3 w-3 shrink-0"
                                  aria-hidden="true"
                                />
                              )}
                            </a>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Active Interactive Prompt */}
          <form
            onSubmit={handleSubmit}
            className="relative mt-5 flex items-center gap-2 pt-1"
          >
            <label
              htmlFor="developer-terminal-input"
              className="flex shrink-0 items-baseline gap-1 select-none"
            >
              <span className="text-[#89BFA5]">tusar@portfolio</span>
              <span className="hidden text-[#5F6E66] sm:inline">:</span>
              <span className="hidden text-[#E8D5B7] sm:inline">~</span>
              <span className="text-[#5F6E66]">$</span>
            </label>

            <div className="relative flex min-w-0 flex-1 items-center">
              <input
                ref={inputRef}
                id="developer-terminal-input"
                type="text"
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  setHistoryCursor(-1);
                }}
                onKeyDown={handleKeyDown}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                aria-label="Developer terminal command input"
                placeholder="type help"
                className="w-full min-w-0 bg-transparent text-[#F4EFE6] caret-[#89BFA5] placeholder:text-[#5C6A63] focus:outline-none focus:placeholder:text-transparent"
              />

              {/* Soft glowing blinking indicator beside empty focused prompt */}
              {!inputValue && isFocused && (
                <motion.span
                  aria-hidden="true"
                  animate={
                    prefersReduced
                      ? undefined
                      : { opacity: [1, 0.15, 1] }
                  }
                  transition={{
                    duration: 1.05,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="pointer-events-none absolute left-0 h-[1.15em] w-[7px] rounded-[1px] bg-[#89BFA5] shadow-[0_0_10px_rgba(137,191,165,0.65)]"
                />
              )}
            </div>

            <button
              type="submit"
              aria-label="Run command"
              className="font-mono-label inline-flex min-h-[34px] shrink-0 items-center rounded-[4px] border border-[#2C3832] bg-[#141A17] px-3 text-[10px] tracking-[0.16em] text-[#C8D1CC] uppercase transition-colors duration-150 hover:border-[#89BFA5]/60 hover:text-[#E8D5B7] sm:hidden cursor-pointer"
            >
              Run
            </button>
          </form>
        </div>

        {/* Clickable Suggested Commands Bar */}
        <div className="border-t border-[#222A26] bg-[#111513] px-4 py-3.5 sm:px-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-label mr-1 text-[10px] tracking-[0.18em] text-[#7D8C84] uppercase">
              Quick Run:
            </span>
            {suggestedCommands.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runSuggested(cmd)}
                className={`font-mono-index inline-flex min-h-[36px] items-center rounded-[4px] border px-2.5 text-[11px] transition-colors duration-150 cursor-pointer ${
                  cmd === 'clear'
                    ? 'border-[#3B2A29] bg-[#181211] text-[#C99B95] hover:border-[#8D5B55] hover:text-[#E8C5C0]'
                    : 'border-[#27322D] bg-[#0D100F] text-[#B8C4BE] hover:border-[#89BFA5]/70 hover:bg-[#16211C] hover:text-[#E8D5B7]'
                }`}
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </EditorialBand>
  );
}
