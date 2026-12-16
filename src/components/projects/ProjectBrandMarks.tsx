import type { ReactNode } from 'react';

export interface ProjectBrandTheme {
  titleGradient: string;
  titleGlowClass: string;
  stageGlowStyle: string;
  wallpaperGlowStyle: string;
  accentRuleClass: string;
  hoverBorderClass: string;
  rimGradientStyle: string;
  sweepGradientStyle: string;
  accentColorHex: string;
}

export const PROJECT_BRAND_THEMES: Record<string, ProjectBrandTheme> = {
  techbuddy: {
    // TECHBUDDY: electric cyan
    titleGradient:
      'from-[#0369A1] via-[#0891B2] to-[#0E7490] dark:from-[#BAE6FD] dark:via-[#38BDF8] dark:to-[#06B6D4]',
    titleGlowClass:
      'dark:drop-shadow-[0_2px_10px_rgba(34,211,238,0.18)] dark:group-hover:drop-shadow-[0_2px_16px_rgba(34,211,238,0.34)]',
    stageGlowStyle:
      'radial-gradient(circle at 50% 48%, rgba(34,211,238,0.16) 0%, rgba(6,182,212,0.07) 46%, transparent 76%)',
    wallpaperGlowStyle:
      'radial-gradient(circle at 82% 22%, rgba(34,211,238,0.11) 0%, rgba(6,182,212,0.04) 42%, transparent 72%)',
    accentRuleClass: 'from-[#67E8F9]/85 via-[#22D3EE]/70 to-transparent',
    hoverBorderClass: 'group-hover:border-[#22D3EE]/40',
    rimGradientStyle:
      'linear-gradient(135deg, rgba(103,232,249,0.28) 0%, rgba(165,42,69,0.28) 48%, rgba(34,211,238,0.16) 100%)',
    sweepGradientStyle:
      'linear-gradient(108deg, transparent 22%, rgba(186,230,253,0.18) 50%, transparent 78%)',
    accentColorHex: '#22D3EE',
  },
  communityguard: {
    // COMMUNITYGUARD: blue and aqua
    titleGradient:
      'from-[#1E40AF] via-[#0369A1] to-[#0891B2] dark:from-[#93C5FD] dark:via-[#38BDF8] dark:to-[#22D3EE]',
    titleGlowClass:
      'dark:drop-shadow-[0_2px_10px_rgba(56,189,248,0.18)] dark:group-hover:drop-shadow-[0_2px_16px_rgba(34,211,238,0.34)]',
    stageGlowStyle:
      'radial-gradient(circle at 50% 48%, rgba(56,189,248,0.16) 0%, rgba(37,99,235,0.08) 46%, transparent 76%)',
    wallpaperGlowStyle:
      'radial-gradient(circle at 82% 22%, rgba(56,189,248,0.11) 0%, rgba(37,99,235,0.05) 42%, transparent 72%)',
    accentRuleClass: 'from-[#60A5FA]/85 via-[#22D3EE]/70 to-transparent',
    hoverBorderClass: 'group-hover:border-[#38BDF8]/40',
    rimGradientStyle:
      'linear-gradient(135deg, rgba(96,165,250,0.28) 0%, rgba(165,42,69,0.28) 48%, rgba(34,211,238,0.2) 100%)',
    sweepGradientStyle:
      'linear-gradient(108deg, transparent 22%, rgba(147,197,253,0.18) 50%, transparent 78%)',
    accentColorHex: '#38BDF8',
  },
  ecotrack: {
    // ECOTRACK: emerald green
    titleGradient:
      'from-[#065F46] via-[#047857] to-[#059669] dark:from-[#A7F3D0] dark:via-[#34D399] dark:to-[#10B981]',
    titleGlowClass:
      'dark:drop-shadow-[0_2px_10px_rgba(16,185,129,0.18)] dark:group-hover:drop-shadow-[0_2px_16px_rgba(52,211,153,0.34)]',
    stageGlowStyle:
      'radial-gradient(circle at 50% 48%, rgba(16,185,129,0.16) 0%, rgba(5,150,105,0.07) 46%, transparent 76%)',
    wallpaperGlowStyle:
      'radial-gradient(circle at 82% 22%, rgba(52,211,153,0.11) 0%, rgba(16,185,129,0.04) 42%, transparent 72%)',
    accentRuleClass: 'from-[#6EE7B7]/85 via-[#10B981]/70 to-transparent',
    hoverBorderClass: 'group-hover:border-[#34D399]/40',
    rimGradientStyle:
      'linear-gradient(135deg, rgba(110,231,183,0.26) 0%, rgba(165,42,69,0.28) 48%, rgba(16,185,129,0.18) 100%)',
    sweepGradientStyle:
      'linear-gradient(108deg, transparent 22%, rgba(167,243,208,0.18) 50%, transparent 78%)',
    accentColorHex: '#34D399',
  },
  accessora: {
    // ACCESSORA: lavender and violet
    titleGradient:
      'from-[#5B21B6] via-[#6D28D9] to-[#7C3AED] dark:from-[#EDE9FE] dark:via-[#C4B5FD] dark:to-[#8B5CF6]',
    titleGlowClass:
      'dark:drop-shadow-[0_2px_10px_rgba(167,139,250,0.2)] dark:group-hover:drop-shadow-[0_2px_16px_rgba(196,181,253,0.36)]',
    stageGlowStyle:
      'radial-gradient(circle at 50% 48%, rgba(167,139,250,0.16) 0%, rgba(139,92,246,0.08) 46%, transparent 76%)',
    wallpaperGlowStyle:
      'radial-gradient(circle at 82% 22%, rgba(196,181,253,0.11) 0%, rgba(139,92,246,0.05) 42%, transparent 72%)',
    accentRuleClass: 'from-[#DDD6FE]/85 via-[#8B5CF6]/70 to-transparent',
    hoverBorderClass: 'group-hover:border-[#C4B5FD]/40',
    rimGradientStyle:
      'linear-gradient(135deg, rgba(221,214,254,0.26) 0%, rgba(165,42,69,0.28) 48%, rgba(139,92,246,0.2) 100%)',
    sweepGradientStyle:
      'linear-gradient(108deg, transparent 22%, rgba(221,214,254,0.18) 50%, transparent 78%)',
    accentColorHex: '#C4B5FD',
  },
  agronova: {
    // AGRONOVA: emerald and warm gold
    titleGradient:
      'from-[#047857] via-[#4D7C0F] to-[#B45309] dark:from-[#6EE7B7] dark:via-[#BEF264] dark:to-[#FBBF24]',
    titleGlowClass:
      'dark:drop-shadow-[0_2px_10px_rgba(251,191,36,0.18)] dark:group-hover:drop-shadow-[0_2px_16px_rgba(251,191,36,0.32)]',
    stageGlowStyle:
      'radial-gradient(circle at 50% 48%, rgba(52,211,153,0.14) 0%, rgba(251,191,36,0.09) 46%, transparent 76%)',
    wallpaperGlowStyle:
      'radial-gradient(circle at 82% 22%, rgba(251,191,36,0.1) 0%, rgba(16,185,129,0.05) 42%, transparent 72%)',
    accentRuleClass: 'from-[#34D399]/80 via-[#FBBF24]/75 to-transparent',
    hoverBorderClass: 'group-hover:border-[#FBBF24]/40',
    rimGradientStyle:
      'linear-gradient(135deg, rgba(110,231,183,0.24) 0%, rgba(165,42,69,0.28) 48%, rgba(251,191,36,0.22) 100%)',
    sweepGradientStyle:
      'linear-gradient(108deg, transparent 22%, rgba(253,230,138,0.18) 50%, transparent 78%)',
    accentColorHex: '#FBBF24',
  },
  queueless: {
    // QUEUELESS: electric blue
    titleGradient:
      'from-[#1E40AF] via-[#1D4ED8] to-[#0369A1] dark:from-[#BFDBFE] dark:via-[#60A5FA] dark:to-[#3B82F6]',
    titleGlowClass:
      'dark:drop-shadow-[0_2px_10px_rgba(59,130,246,0.2)] dark:group-hover:drop-shadow-[0_2px_16px_rgba(96,165,250,0.36)]',
    stageGlowStyle:
      'radial-gradient(circle at 50% 48%, rgba(59,130,246,0.16) 0%, rgba(37,99,235,0.08) 46%, transparent 76%)',
    wallpaperGlowStyle:
      'radial-gradient(circle at 82% 22%, rgba(96,165,250,0.11) 0%, rgba(37,99,235,0.05) 42%, transparent 72%)',
    accentRuleClass: 'from-[#93C5FD]/85 via-[#3B82F6]/70 to-transparent',
    hoverBorderClass: 'group-hover:border-[#60A5FA]/40',
    rimGradientStyle:
      'linear-gradient(135deg, rgba(147,197,253,0.28) 0%, rgba(165,42,69,0.28) 48%, rgba(37,99,235,0.2) 100%)',
    sweepGradientStyle:
      'linear-gradient(108deg, transparent 22%, rgba(191,219,254,0.18) 50%, transparent 78%)',
    accentColorHex: '#60A5FA',
  },
  folic: {
    // FOLIC: pink and purple
    titleGradient:
      'from-[#9D174D] via-[#86198F] to-[#6B21A8] dark:from-[#FBCFE8] dark:via-[#E879F9] dark:to-[#A855F7]',
    titleGlowClass:
      'dark:drop-shadow-[0_2px_10px_rgba(232,121,249,0.18)] dark:group-hover:drop-shadow-[0_2px_16px_rgba(244,114,182,0.34)]',
    stageGlowStyle:
      'radial-gradient(circle at 50% 48%, rgba(244,114,182,0.15) 0%, rgba(168,85,247,0.08) 46%, transparent 76%)',
    wallpaperGlowStyle:
      'radial-gradient(circle at 82% 22%, rgba(244,114,182,0.11) 0%, rgba(168,85,247,0.05) 42%, transparent 72%)',
    accentRuleClass: 'from-[#F472B6]/80 via-[#A855F7]/70 to-transparent',
    hoverBorderClass: 'group-hover:border-[#F472B6]/40',
    rimGradientStyle:
      'linear-gradient(135deg, rgba(249,168,212,0.26) 0%, rgba(165,42,69,0.28) 48%, rgba(168,85,247,0.2) 100%)',
    sweepGradientStyle:
      'linear-gradient(108deg, transparent 22%, rgba(249,168,212,0.18) 50%, transparent 78%)',
    accentColorHex: '#F472B6',
  },
};

const FALLBACK_THEME: ProjectBrandTheme = {
  titleGradient: 'from-[var(--text-primary)] to-[var(--accent-crimson-bright)]',
  titleGlowClass: 'dark:drop-shadow-[0_0_14px_rgba(165,42,69,0.4)]',
  stageGlowStyle:
    'radial-gradient(circle at 50% 48%, rgba(165,42,69,0.24) 0%, transparent 72%)',
  wallpaperGlowStyle:
    'radial-gradient(circle at 82% 22%, rgba(165,42,69,0.16) 0%, transparent 72%)',
  accentRuleClass: 'from-[var(--accent-crimson-bright)] to-transparent',
  hoverBorderClass: 'group-hover:border-[var(--accent-crimson)]/50',
  rimGradientStyle:
    'linear-gradient(135deg, rgba(198,59,89,0.32) 0%, rgba(62,19,30,0.6) 100%)',
  sweepGradientStyle:
    'linear-gradient(108deg, transparent 20%, rgba(198,59,89,0.22) 48%, rgba(255,255,255,0.12) 52%, transparent 78%)',
  accentColorHex: '#c63b59',
};

export function getProjectBrandTheme(projectId: string): ProjectBrandTheme {
  return PROJECT_BRAND_THEMES[projectId] ?? FALLBACK_THEME;
}

interface ProjectLogoMarkProps {
  projectId: string;
  variant?: 'stage' | 'watermark';
  className?: string;
}

/**
 * Original project logo emblems faithful to each live deployment,
 * rendered with unique gradient IDs so multiple cards never collide.
 */
export function ProjectLogoMark({
  projectId,
  variant = 'stage',
  className = '',
}: ProjectLogoMarkProps): ReactNode {
  const uid = `${projectId}-${variant}`;

  switch (projectId) {
    case 'techbuddy':
      // TechBuddy — Friendly Senior-Student Tech Assistance Emblem (Electric Blue & Cyan)
      return (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          className={className}
        >
          <defs>
            <linearGradient id={`tb-g-${uid}`} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="55%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          <rect
            x="6"
            y="8"
            width="52"
            height="42"
            rx="13"
            stroke={`url(#tb-g-${uid})`}
            strokeWidth="2.5"
            fill={`url(#tb-g-${uid})`}
            fillOpacity="0.1"
          />
          <path
            d="M20 50L15 57L27 50"
            stroke={`url(#tb-g-${uid})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="23.5" cy="24" r="4.5" stroke="#60A5FA" strokeWidth="2.3" />
          <path
            d="M16.5 38C17.5 33.8 20.4 31.8 23.5 31.8C26.6 31.8 29.5 33.8 30.5 38"
            stroke="#60A5FA"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <circle cx="40.5" cy="22" r="5" fill="#22D3EE" fillOpacity="0.24" stroke="#22D3EE" strokeWidth="2.3" />
          <path
            d="M33 38C34.2 33.4 37.2 31.2 40.5 31.2C43.8 31.2 46.8 33.4 48 38"
            stroke="#22D3EE"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M28 24H35.5"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeDasharray="2.5 2.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'communityguard':
      // CommunityGuard — Protective Shield + 15km Crisis Radar Perimeter (Blue & Cyan)
      return (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          className={className}
        >
          <defs>
            <linearGradient id={`cg-g-${uid}`} x1="10" y1="6" x2="54" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00F2FE" />
              <stop offset="55%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <circle
            cx="32"
            cy="32"
            r="26"
            stroke="#00F2FE"
            strokeOpacity="0.32"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <circle
            cx="32"
            cy="32"
            r="19"
            stroke="#38BDF8"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <path
            d="M32 10L50 17.5V31.5C50 43.2 42.3 51.8 32 55.5C21.7 51.8 14 43.2 14 31.5V17.5L32 10Z"
            fill={`url(#cg-g-${uid})`}
            fillOpacity="0.14"
            stroke={`url(#cg-g-${uid})`}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="31" r="6.5" stroke="#00F2FE" strokeWidth="2.2" />
          <circle cx="32" cy="31" r="2.5" fill="#00F2FE" />
          <path d="M32 20V24.5M32 37.5V42M21 31H25.5M38.5 31H43" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'ecotrack':
      // EcoTrack — Exact Live Layered Diamond Stack Favicon SVG (Fresh Green & Emerald)
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          className={className}
        >
          <defs>
            <linearGradient id={`eco-g-${uid}`} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="50%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>
          <path
            d="M12 2L2 7l10 5 10-5-10-5z"
            fill={`url(#eco-g-${uid})`}
          />
          <path
            d="M2 12l10 5 10-5"
            stroke="#22C55E"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M2 17l10 5 10-5"
            stroke="#10B981"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'accessora':
      // Accessora — Exact Live Header Faceted Prism "A" Logo (Violet & Lavender)
      return (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          className={className}
        >
          <defs>
            <linearGradient id={`accA-${uid}`} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EDE9FE" />
              <stop offset="52%" stopColor="#C084FC" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
            <linearGradient id={`accB-${uid}`} x1="20" y1="8" x2="34" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#DDD6FE" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <path d="M20 3L35 31.5H27.2L20 17.8L12.8 31.5H5L20 3Z" fill={`url(#accA-${uid})`} />
          <path d="M20 11.5L26.2 23.5H13.8L20 11.5Z" fill={`url(#accB-${uid})`} />
          <circle cx="20" cy="28.5" r="3" fill="#F5F3FF" />
        </svg>
      );

    case 'agronova':
      // Agronova — Agriculture AI Leaf & Golden Sun/Grain Crest (Green & Gold)
      return (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          className={className}
        >
          <defs>
            <linearGradient id={`ag-g-${uid}`} x1="12" y1="12" x2="52" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="55%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
            <linearGradient id={`ag-gold-${uid}`} x1="34" y1="10" x2="52" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#EAB308" />
            </linearGradient>
          </defs>
          <circle
            cx="44"
            cy="20"
            r="8.5"
            fill={`url(#ag-gold-${uid})`}
            fillOpacity="0.28"
            stroke={`url(#ag-gold-${uid})`}
            strokeWidth="2.2"
          />
          <path
            d="M14 48C14 30 27 17 48 16C47 36 34 48 14 48Z"
            fill={`url(#ag-g-${uid})`}
            fillOpacity="0.24"
            stroke={`url(#ag-g-${uid})`}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M12 52C22 41 33 31 44 20"
            stroke={`url(#ag-gold-${uid})`}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M25 39H36M29 33V23"
            stroke="#86EFAC"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'queueless':
      // Queueless — Exact Live /favicon.svg Rounded Badge & Stylized Q Lens (Cyan & Electric Blue)
      return (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          className={className}
        >
          <defs>
            <linearGradient id={`ql-${uid}`} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00C9E8" />
              <stop offset="55%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
          <rect
            x="2"
            y="2"
            width="36"
            height="36"
            rx="10"
            fill="#0A1829"
            fillOpacity="0.6"
            stroke={`url(#ql-${uid})`}
            strokeWidth="2.2"
          />
          <circle cx="19" cy="19" r="9.5" stroke={`url(#ql-${uid})`} strokeWidth="3.2" />
          <path d="M23.5 23.5L30.5 30.5" stroke="#38BDF8" strokeWidth="3.4" strokeLinecap="round" />
          <circle cx="19" cy="19" r="3" fill="#00C9E8" />
        </svg>
      );

    case 'folic':
      // Folic — Exact Live /favicon.svg Folio Page & Botanical Leaf (Purple & Pink)
      return (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          className={className}
        >
          <defs>
            <linearGradient id={`fol-${uid}`} x1="12" y1="12" x2="52" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D8B4FE" />
              <stop offset="50%" stopColor="#E879F9" />
              <stop offset="100%" stopColor="#F472B6" />
            </linearGradient>
          </defs>
          <rect
            x="3"
            y="3"
            width="58"
            height="58"
            rx="15"
            fill="#1D0B28"
            fillOpacity="0.45"
            stroke={`url(#fol-${uid})`}
            strokeOpacity="0.38"
            strokeWidth="1.6"
          />
          <path
            d="M16 17.5C16 15.8431 17.3431 14.5 19 14.5H36"
            stroke="#E879F9"
            strokeOpacity="0.72"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M19.5 13H38.5L47.5 22V48C47.5 49.6569 46.1569 51 44.5 51H22.5C20.8431 51 19.5 49.6569 19.5 48V13Z"
            fill={`url(#fol-${uid})`}
            fillOpacity="0.1"
            stroke={`url(#fol-${uid})`}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M38.5 13V20.5C38.5 21.3284 39.1716 22 40 22H47.5"
            stroke="#F472B6"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M25.5 23.5H33" stroke="#D8B4FE" strokeOpacity="0.75" strokeWidth="2.1" strokeLinecap="round" />
          <path
            d="M27 41.5C27 32.5 32.5 26.8 41 26.3C40.5 34.7 34.9 40.5 27 41.5Z"
            fill="#F472B6"
            fillOpacity="0.3"
            stroke="#F472B6"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M25.2 43.8C29.5 38.3 34.2 32.8 39.6 27.6" stroke="#D8B4FE" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );

    default:
      return null;
  }
}
