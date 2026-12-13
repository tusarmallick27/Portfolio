import {
  BrainCircuit,
  Code2,
  Database,
  GitBranch,
  Github,
  Layers,
  Rocket,
  Sparkles,
  Triangle,
} from 'lucide-react';
import type { ToolIconKey } from '@/src/data/about';

export function TechIcon({ name }: { name: ToolIconKey }) {
  const boxClass =
    'flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/90';

  switch (name) {
    case 'c':
      return (
        <span className={boxClass} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
            <path
              d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
              fill="#283593"
            />
            <path
              d="M15.2 9.4A4.2 4.2 0 1 0 15.2 14.6"
              stroke="#FFFFFF"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </svg>
        </span>
      );
    case 'cpp':
      return (
        <span className={boxClass} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
            <path d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z" fill="#00599C" />
            <path
              d="M12.2 9.4A3.6 3.6 0 1 0 12.2 14.6"
              stroke="#FFFFFF"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              d="M14.5 12H16.9M15.7 10.8V13.2M17.8 12H20.2M19 10.8V13.2"
              stroke="#FFFFFF"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
          </svg>
        </span>
      );
    case 'python':
      return (
        <span className={boxClass} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
            <path
              d="M12 3C9.2 3 9.4 4.2 9.4 4.2V6.8H14.6V7.6H7.2C7.2 7.6 4 7.2 4 11.4C4 15.6 6.8 15.4 6.8 15.4H8.4V13.2C8.4 13.2 8.3 10.4 11.2 10.4H14.4C14.4 10.4 16.8 10.4 16.8 8V4.6C16.8 4.6 17.2 3 12 3Z"
              fill="#3776AB"
            />
            <path
              d="M12 21C14.8 21 14.6 19.8 14.6 19.8V17.2H9.4V16.4H16.8C16.8 16.4 20 16.8 20 12.6C20 8.4 17.2 8.6 17.2 8.6H15.6V10.8C15.6 10.8 15.7 13.6 12.8 13.6H9.6C9.6 13.6 7.2 13.6 7.2 16V19.4C7.2 19.4 6.8 21 12 21Z"
              fill="#FFD43B"
            />
          </svg>
        </span>
      );
    case 'java':
      return (
        <span className={boxClass} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
            <path
              d="M10.5 3.5C12.2 5.2 9.2 6.8 10.8 8.6M13.8 2.8C15.4 4.6 12.6 6.2 14.2 8.2"
              stroke="#EA2D2E"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M6.5 11.5H16.5V15C16.5 17.5 14.3 19.2 11.5 19.2C8.7 19.2 6.5 17.5 6.5 15V11.5Z"
              stroke="#5382A1"
              strokeWidth="1.6"
              fill="#5382A1"
              fillOpacity="0.2"
            />
            <path
              d="M16.5 12.2H18C18.9 12.2 19.5 12.9 19.5 13.8C19.5 14.7 18.9 15.4 18 15.4H16.5"
              stroke="#5382A1"
              strokeWidth="1.5"
            />
            <path
              d="M5.5 20.8H17.5"
              stroke="#EA2D2E"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </span>
      );
    case 'javascript':
      return (
        <span className={boxClass} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="2.5" fill="#F7DF1E" />
            <path
              d="M10.4 14.5V16.8C10.4 17.9 9.7 18.5 8.7 18.5C8 18.5 7.5 18.1 7.2 17.6M13.2 17.6C13.6 18.2 14.3 18.5 15.2 18.5C16.2 18.5 17 17.9 17 17C17 16.1 16.4 15.7 15.3 15.3L14.7 15.1C13.9 14.8 13.5 14.5 13.5 13.8C13.5 13.1 14.1 12.6 15 12.6C15.7 12.6 16.2 12.9 16.6 13.4"
              stroke="#111111"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </span>
      );
    case 'html':
      return (
        <span className={boxClass} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
            <path d="M4 3H20L18.5 19L12 21L5.5 19L4 3Z" fill="#E34F26" />
            <path
              d="M15.8 7.5H8.5L8.8 11.2H15.2L14.8 15.6L12 16.4L9.2 15.6L9 13.8"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      );
    case 'css':
      return (
        <span className={boxClass} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
            <path d="M4 3H20L18.5 19L12 21L5.5 19L4 3Z" fill="#1572B6" />
            <path
              d="M8.3 7.5H15.7L15.3 11.2H9.2M15.3 11.2L14.8 15.6L12 16.4L9.2 15.6L9 13.8"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      );
    case 'react':
      return (
        <span className={boxClass} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
            <circle cx="12" cy="12" r="2" fill="#61DAFB" />
            <ellipse
              cx="12"
              cy="12"
              rx="9"
              ry="3.6"
              stroke="#61DAFB"
              strokeWidth="1.35"
            />
            <ellipse
              cx="12"
              cy="12"
              rx="9"
              ry="3.6"
              transform="rotate(60 12 12)"
              stroke="#61DAFB"
              strokeWidth="1.35"
            />
            <ellipse
              cx="12"
              cy="12"
              rx="9"
              ry="3.6"
              transform="rotate(120 12 12)"
              stroke="#61DAFB"
              strokeWidth="1.35"
            />
          </svg>
        </span>
      );
    case 'mysql':
      return (
        <span className={boxClass} aria-hidden="true">
          <Database className="h-4 w-4 text-[#00758F]" />
        </span>
      );
    case 'supabase':
      return (
        <span className={boxClass} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
            <path
              d="M13.5 21C12.9 21.7 11.8 21.3 11.8 20.4V13.5H18.5C19.6 13.5 20.2 14.8 19.5 15.6L13.5 21Z"
              fill="#3ECF8E"
            />
            <path
              d="M10.5 3C11.1 2.3 12.2 2.7 12.2 3.6V10.5H5.5C4.4 10.5 3.8 9.2 4.5 8.4L10.5 3Z"
              fill="#249361"
            />
          </svg>
        </span>
      );
    case 'git':
      return (
        <span className={boxClass} aria-hidden="true">
          <GitBranch className="h-4 w-4 text-[#F05032]" />
        </span>
      );
    case 'github':
      return (
        <span className={boxClass} aria-hidden="true">
          <Github className="h-4 w-4 text-[var(--text-primary)]" />
        </span>
      );
    case 'vscode':
      return (
        <span className={boxClass} aria-hidden="true">
          <Code2 className="h-4 w-4 text-[#007ACC]" />
        </span>
      );
    case 'vercel':
      return (
        <span className={boxClass} aria-hidden="true">
          <Triangle className="h-3.5 w-3.5 fill-[var(--text-primary)] text-[var(--text-primary)]" />
        </span>
      );
    case 'aistudio':
      return (
        <span className={boxClass} aria-hidden="true">
          <Sparkles className="h-4 w-4 text-[#4285F4]" />
        </span>
      );
    case 'antigravity':
      return (
        <span className={boxClass} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
            <path
              d="M12 4L18.5 19H15.3L12 11.2L8.7 19H5.5L12 4Z"
              fill="#C43B57"
            />
            <circle cx="12" cy="17" r="1.4" fill="#E9D3C0" />
          </svg>
        </span>
      );
    case 'ai':
      return (
        <span className={boxClass} aria-hidden="true">
          <BrainCircuit className="h-4 w-4 text-[var(--accent-crimson-bright)]" />
        </span>
      );
    case 'uiux':
      return (
        <span className={boxClass} aria-hidden="true">
          <Layers className="h-4 w-4 text-[var(--accent-crimson-bright)]" />
        </span>
      );
    case 'product':
      return (
        <span className={boxClass} aria-hidden="true">
          <Rocket className="h-4 w-4 text-[var(--accent-crimson-bright)]" />
        </span>
      );
  }
}
