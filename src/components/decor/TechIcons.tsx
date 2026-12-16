import {
  BrainCircuit,
  Github,
  Layers,
  Rocket,
} from 'lucide-react';
import type { ToolIconKey } from '@/src/data/about';

export function TechIcon({ name }: { name: ToolIconKey }) {
  const boxClass =
    'flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors duration-200';

  switch (name) {
    case 'c':
      return (
        <span className={boxClass} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path
              d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
              fill="#3949AB"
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
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z" fill="#0066B8" />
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
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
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
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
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
              fillOpacity="0.24"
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
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E" />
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
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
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
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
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
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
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
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <ellipse cx="12" cy="6.5" rx="7" ry="2.8" fill="#00758F" fillOpacity="0.28" stroke="#00A6CE" strokeWidth="1.5" />
            <path d="M5 6.5V17.5C5 19.05 8.13 20.3 12 20.3C15.87 20.3 19 19.05 19 17.5V6.5" stroke="#00A6CE" strokeWidth="1.5" />
            <path d="M5 12C5 13.55 8.13 14.8 12 14.8C15.87 14.8 19 13.55 19 12" stroke="#F29111" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
      );
    case 'supabase':
      return (
        <span className={boxClass} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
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
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <rect
              x="12"
              y="2.5"
              width="13.4"
              height="13.4"
              rx="2.4"
              transform="rotate(45 12 2.5)"
              fill="#F05032"
            />
            <circle cx="12" cy="9" r="1.4" fill="#FFFFFF" />
            <circle cx="12" cy="15" r="1.4" fill="#FFFFFF" />
            <circle cx="15" cy="12" r="1.4" fill="#FFFFFF" />
            <path d="M12 10.4V13.6M12.9 9.9L14.2 11.2" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </span>
      );
    case 'github':
      return (
        <span className={boxClass} aria-hidden="true">
          <Github className="h-4.5 w-4.5 text-[var(--text-primary)]" />
        </span>
      );
    case 'vscode':
      return (
        <span className={boxClass} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path
              d="M17.5 3.2L20.5 4.7V19.3L17.5 20.8L9.6 13.6L5.5 16.8L3.8 15.9V8.1L5.5 7.2L9.6 10.4L17.5 3.2Z"
              fill="#007ACC"
              fillOpacity="0.22"
              stroke="#29A8FF"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M17.5 3.2V20.8" stroke="#29A8FF" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        </span>
      );
    case 'vercel':
      return (
        <span className={boxClass} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
            <path d="M12 4L21 19.5H3L12 4Z" fill="currentColor" className="text-[var(--text-primary)]" />
          </svg>
        </span>
      );
    case 'aistudio':
      return (
        <span className={boxClass} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <defs>
              <linearGradient id="aistudio-star" x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#60A5FA" />
                <stop offset="55%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#A78BFA" />
              </linearGradient>
            </defs>
            <path
              d="M12 2.5C12.7 8 16 11.3 21.5 12C16 12.7 12.7 16 12 21.5C11.3 16 8 12.7 2.5 12C8 11.3 11.3 8 12 2.5Z"
              fill="url(#aistudio-star)"
            />
          </svg>
        </span>
      );
    case 'antigravity':
      return (
        <span className={boxClass} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path
              d="M12 3.5L19 19.5H15.5L12 11.2L8.5 19.5H5L12 3.5Z"
              fill="#D94865"
            />
            <circle cx="12" cy="17.2" r="1.5" fill="#F3DFCD" />
          </svg>
        </span>
      );
    case 'ai':
      return (
        <span className={boxClass} aria-hidden="true">
          <BrainCircuit className="h-4.5 w-4.5 text-[var(--accent-crimson-bright)]" />
        </span>
      );
    case 'uiux':
      return (
        <span className={boxClass} aria-hidden="true">
          <Layers className="h-4.5 w-4.5 text-[#F472B6]" />
        </span>
      );
    case 'product':
      return (
        <span className={boxClass} aria-hidden="true">
          <Rocket className="h-4.5 w-4.5 text-[#FBBF24]" />
        </span>
      );
  }
}
