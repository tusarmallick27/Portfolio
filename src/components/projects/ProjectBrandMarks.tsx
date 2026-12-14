import type { ReactNode } from 'react';

export interface ProjectBrandTheme {
  titleGradient: string;
  titleGlowClass: string;
  stageGlowStyle: string;
  accentRuleClass: string;
  hoverBorderClass: string;
}

export const PROJECT_BRAND_THEMES: Record<string, ProjectBrandTheme> = {
  techbuddy: {
    titleGradient:
      'from-[#0284C7] via-[#0EA5E9] to-[#06B6D4] dark:from-[#60A5FA] dark:via-[#38BDF8] dark:to-[#22D3EE]',
    titleGlowClass: 'dark:drop-shadow-[0_0_18px_rgba(56,189,248,0.42)]',
    stageGlowStyle:
      'radial-gradient(circle at 50% 48%, rgba(56,189,248,0.22) 0%, rgba(14,165,233,0.09) 42%, transparent 74%)',
    accentRuleClass: 'from-[#38BDF8] via-[#22D3EE] to-transparent',
    hoverBorderClass: 'group-hover:border-[#38BDF8]/45',
  },
  communityguard: {
    titleGradient:
      'from-[#0369A1] via-[#0284C7] to-[#0891B2] dark:from-[#38BDF8] dark:via-[#22D3EE] dark:to-[#00F2FE]',
    titleGlowClass: 'dark:drop-shadow-[0_0_18px_rgba(0,242,254,0.4)]',
    stageGlowStyle:
      'radial-gradient(circle at 50% 48%, rgba(0,242,254,0.2) 0%, rgba(2,132,199,0.11) 44%, transparent 74%)',
    accentRuleClass: 'from-[#22D3EE] via-[#00F2FE] to-transparent',
    hoverBorderClass: 'group-hover:border-[#22D3EE]/45',
  },
  ecotrack: {
    titleGradient:
      'from-[#15803D] via-[#16A34A] to-[#059669] dark:from-[#86EFAC] dark:via-[#22C55E] dark:to-[#10B981]',
    titleGlowClass: 'dark:drop-shadow-[0_0_18px_rgba(34,197,94,0.42)]',
    stageGlowStyle:
      'radial-gradient(circle at 50% 48%, rgba(34,197,94,0.22) 0%, rgba(16,185,129,0.09) 44%, transparent 74%)',
    accentRuleClass: 'from-[#4ADE80] via-[#10B981] to-transparent',
    hoverBorderClass: 'group-hover:border-[#22C55E]/45',
  },
  accessora: {
    titleGradient:
      'from-[#6D28D9] via-[#7C3AED] to-[#9333EA] dark:from-[#EDE9FE] dark:via-[#C4B5FD] dark:to-[#8B5CF6]',
    titleGlowClass: 'dark:drop-shadow-[0_0_18px_rgba(167,139,250,0.44)]',
    stageGlowStyle:
      'radial-gradient(circle at 50% 48%, rgba(167,139,250,0.22) 0%, rgba(139,92,246,0.1) 44%, transparent 74%)',
    accentRuleClass: 'from-[#C4B5FD] via-[#8B5CF6] to-transparent',
    hoverBorderClass: 'group-hover:border-[#A78BFA]/45',
  },
  agronova: {
    titleGradient:
      'from-[#15803D] via-[#65A30D] to-[#CA8A04] dark:from-[#4ADE80] dark:via-[#A3E635] dark:to-[#FACC15]',
    titleGlowClass: 'dark:drop-shadow-[0_0_18px_rgba(234,179,8,0.36)]',
    stageGlowStyle:
      'radial-gradient(circle at 50% 48%, rgba(74,222,128,0.18) 0%, rgba(250,204,21,0.12) 44%, transparent 74%)',
    accentRuleClass: 'from-[#4ADE80] via-[#FACC15] to-transparent',
    hoverBorderClass: 'group-hover:border-[#A3E635]/45',
  },
  queueless: {
    titleGradient:
      'from-[#0E7490] via-[#0284C7] to-[#2563EB] dark:from-[#22D3EE] dark:via-[#38BDF8] dark:to-[#60A5FA]',
    titleGlowClass: 'dark:drop-shadow-[0_0_18px_rgba(34,211,238,0.42)]',
    stageGlowStyle:
      'radial-gradient(circle at 50% 48%, rgba(0,201,232,0.22) 0%, rgba(59,130,246,0.11) 44%, transparent 74%)',
    accentRuleClass: 'from-[#00C9E8] via-[#60A5FA] to-transparent',
    hoverBorderClass: 'group-hover:border-[#00C9E8]/45',
  },
  folic: {
    titleGradient:
      'from-[#7E22CE] via-[#A21CAF] to-[#DB2777] dark:from-[#D8B4FE] dark:via-[#E879F9] dark:to-[#F472B6]',
    titleGlowClass: 'dark:drop-shadow-[0_0_18px_rgba(244,114,182,0.42)]',
    stageGlowStyle:
      'radial-gradient(circle at 50% 48%, rgba(216,180,254,0.2) 0%, rgba(244,114,182,0.12) 44%, transparent 74%)',
    accentRuleClass: 'from-[#D8B4FE] via-[#F472B6] to-transparent',
    hoverBorderClass: 'group-hover:border-[#E879F9]/45',
  },
};

const FALLBACK_THEME: ProjectBrandTheme = {
  titleGradient: 'from-[var(--text-primary)] to-[var(--accent-crimson-bright)]',
  titleGlowClass: 'dark:drop-shadow-[0_0_14px_rgba(165,42,69,0.4)]',
  stageGlowStyle:
    'radial-gradient(circle at 50% 48%, rgba(165,42,69,0.24) 0%, transparent 72%)',
  accentRuleClass: 'from-[var(--accent-crimson-bright)] to-transparent',
  hoverBorderClass: 'group-hover:border-[var(--accent-crimson)]/50',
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
