import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import { FourPointStar } from '@/src/components/decor/EditorialMarks';
import { EditorialBand } from '@/src/components/layout/PageShell';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';
import {
  AnimatedHairline,
  CHOREOGRAPHY,
  SplitWordsReveal,
  ensureScrollTrigger,
  prefersReducedMotion as checkReducedMotion,
} from '@/src/components/motion/ScrollChoreography';
import {
  CURRENTLY_EXPLORING_ITEMS,
  CURRENTLY_EXPLORING_META,
  type ExploringItem,
  type ExploringVisualKey,
} from '@/src/data/exploring';
import { usePerformanceProfile } from '@/src/hooks/usePerformanceProfile';

/**
 * Bespoke minimalist inline SVG illustrations giving each topic its own visual identity.
 * Uses pure vector strokes aligned with the forest-green & champagne editorial palette.
 */
function TopicIllustration({
  id,
  active,
}: {
  id: ExploringVisualKey;
  active: boolean;
}) {
  const strokeMain = active
    ? 'text-[#1F4A38] dark:text-[#89BFA5]'
    : 'text-[#2E5D49]/70 dark:text-[#89BFA5]/65';
  const strokeAccent = active
    ? 'text-[#9E7B4E] dark:text-[#E8D5B7]'
    : 'text-[#8C7048]/65 dark:text-[#E8D5B7]/55';

  switch (id) {
    case 'ai':
      return (
        <svg
          viewBox="0 0 112 72"
          fill="none"
          aria-hidden="true"
          className="h-[62px] w-[96px] shrink-0 transition-transform duration-300 group-hover:scale-[1.04]"
        >
          <g className={`transition-colors duration-300 ${strokeMain}`} stroke="currentColor" strokeWidth="1">
            <line x1="18" y1="36" x2="48" y2="16" strokeOpacity="0.6" />
            <line x1="18" y1="36" x2="48" y2="56" strokeOpacity="0.6" />
            <line x1="48" y1="16" x2="84" y2="30" strokeOpacity="0.65" />
            <line x1="48" y1="56" x2="84" y2="30" strokeOpacity="0.55" />
            <line x1="48" y1="16" x2="48" y2="56" strokeDasharray="2 3" strokeOpacity="0.5" />
            <line x1="84" y1="30" x2="98" y2="48" strokeOpacity="0.5" />
          </g>
          <g className={`transition-colors duration-300 ${strokeAccent}`} fill="currentColor">
            <circle cx="18" cy="36" r="3" />
            <circle cx="48" cy="16" r="3.5" />
            <circle cx="48" cy="56" r="3" />
            <circle cx="84" cy="30" r="4" />
            <circle cx="98" cy="48" r="2.2" fillOpacity="0.7" />
          </g>
          <circle
            cx="84"
            cy="30"
            r="9"
            stroke="currentColor"
            strokeWidth="0.75"
            strokeDasharray="2 3"
            className={`transition-colors duration-300 ${strokeMain}`}
          />
        </svg>
      );

    case 'web':
      return (
        <svg
          viewBox="0 0 112 72"
          fill="none"
          aria-hidden="true"
          className="h-[62px] w-[96px] shrink-0 transition-transform duration-300 group-hover:scale-[1.04]"
        >
          <rect
            x="10"
            y="14"
            width="92"
            height="48"
            rx="4"
            stroke="currentColor"
            strokeWidth="1"
            className={`transition-colors duration-300 ${strokeMain}`}
          />
          <line
            x1="10"
            y1="25"
            x2="102"
            y2="25"
            stroke="currentColor"
            strokeWidth="0.9"
            className={`transition-colors duration-300 ${strokeMain}`}
          />
          <g className={`transition-colors duration-300 ${strokeAccent}`} fill="currentColor">
            <circle cx="18" cy="19.5" r="1.6" />
            <circle cx="24" cy="19.5" r="1.6" fillOpacity="0.65" />
            <circle cx="30" cy="19.5" r="1.6" fillOpacity="0.4" />
          </g>
          <rect
            x="18"
            y="32"
            width="44"
            height="22"
            rx="2"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="3 2"
            className={`transition-colors duration-300 ${strokeAccent}`}
          />
          <line
            x1="69"
            y1="35"
            x2="94"
            y2="35"
            stroke="currentColor"
            strokeWidth="1.2"
            className={`transition-colors duration-300 ${strokeMain}`}
          />
          <line
            x1="69"
            y1="42"
            x2="89"
            y2="42"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeOpacity="0.6"
            className={`transition-colors duration-300 ${strokeMain}`}
          />
          <line
            x1="69"
            y1="49"
            x2="82"
            y2="49"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeOpacity="0.45"
            className={`transition-colors duration-300 ${strokeAccent}`}
          />
        </svg>
      );

    case 'interactions':
      return (
        <svg
          viewBox="0 0 112 72"
          fill="none"
          aria-hidden="true"
          className="h-[62px] w-[96px] shrink-0 transition-transform duration-300 group-hover:scale-[1.04]"
        >
          <ellipse
            cx="56"
            cy="36"
            rx="42"
            ry="18"
            transform="rotate(-14 56 36)"
            stroke="currentColor"
            strokeWidth="0.95"
            strokeDasharray="3 4"
            className={`transition-colors duration-300 ${strokeMain}`}
          />
          <path
            d="M16 50C34 50 40 16 68 22C82 25 88 18 96 14"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            className={`transition-colors duration-300 ${strokeAccent}`}
          />
          <circle
            cx="68"
            cy="22"
            r="4"
            fill="currentColor"
            className={`transition-colors duration-300 ${strokeAccent}`}
          />
          <circle
            cx="68"
            cy="22"
            r="9"
            stroke="currentColor"
            strokeWidth="0.8"
            className={`transition-colors duration-300 ${strokeMain}`}
          />
          <circle
            cx="26"
            cy="46"
            r="2.5"
            fill="currentColor"
            className={`transition-colors duration-300 ${strokeMain}`}
          />
        </svg>
      );

    case 'product':
      return (
        <svg
          viewBox="0 0 112 72"
          fill="none"
          aria-hidden="true"
          className="h-[62px] w-[96px] shrink-0 transition-transform duration-300 group-hover:scale-[1.04]"
        >
          <path
            d="M56 10L92 25L56 40L20 25L56 10Z"
            stroke="currentColor"
            strokeWidth="1.1"
            className={`transition-colors duration-300 ${strokeAccent}`}
          />
          <path
            d="M20 36L56 51L92 36"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.8"
            className={`transition-colors duration-300 ${strokeMain}`}
          />
          <path
            d="M20 47L56 62L92 47"
            stroke="currentColor"
            strokeWidth="0.95"
            strokeOpacity="0.55"
            strokeDasharray="3 3"
            className={`transition-colors duration-300 ${strokeMain}`}
          />
          <circle
            cx="56"
            cy="25"
            r="2.5"
            fill="currentColor"
            className={`transition-colors duration-300 ${strokeAccent}`}
          />
        </svg>
      );

    case 'uiux':
      return (
        <svg
          viewBox="0 0 112 72"
          fill="none"
          aria-hidden="true"
          className="h-[62px] w-[96px] shrink-0 transition-transform duration-300 group-hover:scale-[1.04]"
        >
          <rect
            x="16"
            y="14"
            width="52"
            height="44"
            rx="2"
            stroke="currentColor"
            strokeWidth="0.95"
            className={`transition-colors duration-300 ${strokeMain}`}
          />
          <path
            d="M36 46L44 26L52 46M39 40H49"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`transition-colors duration-300 ${strokeAccent}`}
          />
          <circle
            cx="78"
            cy="36"
            r="16"
            stroke="currentColor"
            strokeWidth="0.95"
            strokeDasharray="3 3"
            className={`transition-colors duration-300 ${strokeAccent}`}
          />
          <line
            x1="78"
            y1="14"
            x2="78"
            y2="58"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeOpacity="0.55"
            className={`transition-colors duration-300 ${strokeMain}`}
          />
          <line
            x1="12"
            y1="58"
            x2="100"
            y2="58"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeOpacity="0.5"
            className={`transition-colors duration-300 ${strokeMain}`}
          />
        </svg>
      );

    case 'devtools':
      return (
        <svg
          viewBox="0 0 112 72"
          fill="none"
          aria-hidden="true"
          className="h-[62px] w-[96px] shrink-0 transition-transform duration-300 group-hover:scale-[1.04]"
        >
          <path
            d="M28 24L14 36L28 48"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`transition-colors duration-300 ${strokeMain}`}
          />
          <path
            d="M84 24L98 36L84 48"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`transition-colors duration-300 ${strokeMain}`}
          />
          <line
            x1="62"
            y1="18"
            x2="50"
            y2="54"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            className={`transition-colors duration-300 ${strokeAccent}`}
          />
          <circle
            cx="38"
            cy="36"
            r="2.4"
            fill="currentColor"
            className={`transition-colors duration-300 ${strokeAccent}`}
          />
          <circle
            cx="74"
            cy="36"
            r="2.4"
            fill="currentColor"
            className={`transition-colors duration-300 ${strokeMain}`}
          />
        </svg>
      );
  }
}

interface ExploringCardProps {
  item: ExploringItem;
  isExpanded: boolean;
  onToggle: () => void;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}

function ExploringCard({
  item,
  isExpanded,
  onToggle,
  onHoverStart,
  onHoverEnd,
}: ExploringCardProps) {
  const prefersReduced = useReducedMotion();
  const { allowAmbientMotion } = usePerformanceProfile();
  const disablePulse = Boolean(prefersReduced) || !allowAmbientMotion;

  return (
    <motion.article
      data-explore-card
      whileHover={prefersReduced ? undefined : { y: -3 }}
      transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[10px] border border-[#1E3B2F]/16 bg-[#FAF8F4]/92 transition-colors duration-300 dark:border-[#E8D5B7]/14 dark:bg-[linear-gradient(155deg,#131816_0%,#0B0E0D_72%)] dark:shadow-[0_18px_46px_-22px_rgba(0,0,0,0.85)] ${item.hoverBorderClass} ${item.spanClass}`}
    >
      {/* Distinctive subtle tonal wash per topic */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300 group-hover:opacity-100 ${item.accentTintClass}`}
      />

      {/* Top specular highlight hairline */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left scale-x-[0.22] bg-gradient-to-r opacity-70 transition-transform duration-500 ease-out group-hover:scale-x-100 ${
          isExpanded ? 'scale-x-100 opacity-100' : ''
        } ${item.railGradientClass}`}
      />

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        className="relative z-10 flex h-full w-full flex-col justify-between p-5 text-left sm:p-6 cursor-pointer focus-visible:outline-offset-[-3px]"
      >
        {/* Top Metadata & Mini Illustration */}
        <div className="flex w-full items-start justify-between gap-4">
          <div className="min-w-0 space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="font-mono-label text-[10px] font-medium tracking-[0.2em] text-[#4E5E57] uppercase tabular-nums dark:text-[#8E9E95]">
                {item.number}
              </span>
              <span aria-hidden="true" className="text-[#89BFA5]/70">
                /
              </span>
              {/* Subtle ongoing exploration indicator */}
              <span className="inline-flex items-center gap-1.5">
                <span className="relative flex h-1.5 w-1.5 shrink-0 items-center justify-center">
                  {!disablePulse && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ scale: [1, 2.2], opacity: [0.55, 0] }}
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        ease: 'easeOut',
                      }}
                      className="absolute inset-0 rounded-full bg-[#2E5D49] dark:bg-[#89BFA5]"
                    />
                  )}
                  <span className="relative h-1.5 w-1.5 rounded-full bg-[#2E5D49] dark:bg-[#89BFA5]" />
                </span>
                <span className="font-mono-label text-[10px] tracking-[0.16em] text-[#244E3D] uppercase dark:text-[#98C7B0]">
                  {item.statusLabel}
                </span>
              </span>
            </div>

            <h3 className="font-editorial-serif text-[23px] leading-[1.12] font-semibold tracking-[-0.01em] text-[#141A17] sm:text-[26px] dark:text-[#F4EBDC]">
              {item.title}
            </h3>
          </div>

          <TopicIllustration id={item.id} active={isExpanded} />
        </div>

        {/* Summary Prose */}
        <p className="font-sans-ui mt-3 max-w-xl text-[13.5px] leading-[1.68] text-[#3B4B44] dark:text-[#B9C3BD]">
          {item.summary}
        </p>

        {/* Smooth Hover / Tap Expandable Learning Notes */}
        <div
          className={`grid w-full transition-[grid-template-rows,opacity] duration-300 ease-out ${
            isExpanded
              ? 'mt-4 grid-rows-[1fr] opacity-100'
              : 'mt-0 grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="space-y-3 border-t border-[#1E3B2F]/14 pt-3.5 dark:border-[#E8D5B7]/14">
              <p className="font-sans-ui text-[13px] leading-[1.68] text-[#2E3C36] dark:text-[#D5DDD8]">
                {item.detail}
              </p>

              <p className="font-mono-label flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] tracking-[0.12em] text-[#244E3D] uppercase dark:text-[#E8D5B7]/88">
                {item.threads.map((thread, idx) => (
                  <span key={thread} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className="text-[#89BFA5]/70"
                      >
                        ·
                      </span>
                    )}
                    <span>{thread}</span>
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>

        {/* Minimal Footer Cue */}
        <div className="mt-4 flex w-full items-center justify-between border-t border-[#1E3B2F]/10 pt-3 dark:border-[#E8D5B7]/10">
          <span className="font-mono-label text-[10px] tracking-[0.16em] text-[#55665E] uppercase dark:text-[#88988F]">
            {isExpanded ? 'Hide notes' : 'Hover or tap to explore'}
          </span>
          <Plus
            aria-hidden="true"
            className={`h-3.5 w-3.5 shrink-0 text-[#2E5D49] transition-transform duration-250 dark:text-[#E8D5B7] ${
              isExpanded ? 'rotate-45' : 'group-hover:rotate-90'
            }`}
          />
        </div>
      </button>
    </motion.article>
  );
}

export function CurrentlyExploringSection() {
  const prefersReduced = useReducedMotion();
  const { allowAmbientMotion } = usePerformanceProfile();
  const gridRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<ExploringVisualKey | null>(null);
  const [pinnedId, setPinnedId] = useState<ExploringVisualKey | null>(null);

  useEffect(() => {
    ensureScrollTrigger();
    const container = gridRef.current;
    if (!container || checkReducedMotion()) return;

    const ctx = gsap.context(() => {
      const cards = container.querySelectorAll<HTMLElement>('[data-explore-card]');
      if (cards.length === 0) return;

      gsap.from(cards, {
        y: 22,
        opacity: 0,
        duration: 0.64,
        stagger: 0.075,
        ease: CHOREOGRAPHY.easeOut,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: container,
          start: 'top 86%',
          once: true,
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <EditorialBand
      id="exploring"
      className="relative overflow-hidden bg-[#F2EFE9]/70 dark:bg-[radial-gradient(ellipse_78%_54%_at_18%_12%,rgba(46,93,73,0.16)_0%,transparent_66%),radial-gradient(ellipse_58%_48%_at_86%_86%,rgba(232,213,183,0.08)_0%,transparent_72%),#0B0E0D]"
    >
      {/* Editorial Section Header */}
      <header className="mb-8 sm:mb-10">
        <div className="flex flex-col justify-between gap-5 pb-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono-label text-[10.5px] font-medium tracking-[0.22em] text-[#2E5D49] uppercase dark:text-[#89BFA5]">
                {CURRENTLY_EXPLORING_META.eyebrow}
              </span>
              <FourPointStar className="h-3 w-3 shrink-0 text-[#B89B6E] dark:text-[#E8D5B7]" />
              <span className="font-mono-label text-[10px] tracking-[0.18em] text-[#55665E] uppercase dark:text-[#8E9E95]">
                Ongoing · 06 Topics
              </span>
            </div>

            <SplitWordsReveal
              as="h2"
              stagger={0.05}
              start="top 88%"
              segments={[
                {
                  text: CURRENTLY_EXPLORING_META.heading,
                  className:
                    'text-[#141A17] dark:bg-gradient-to-r dark:from-[#FBF3E6] dark:via-[#E8D5B7] dark:to-[#9BBFA9] dark:bg-clip-text dark:text-transparent',
                },
              ]}
              className="font-editorial-serif text-[32px] leading-[1.03] font-semibold tracking-[-0.015em] sm:text-[42px] lg:text-[48px]"
            />

            <p className="font-sans-ui text-[14.5px] leading-[1.7] text-[#3B4B44] sm:text-[15.5px] dark:text-[#BFC8C2]">
              {CURRENTLY_EXPLORING_META.subtitle}
            </p>
          </div>

          <p className="font-sans-ui max-w-sm text-[12.5px] leading-relaxed text-[#4E5E57] lg:text-right dark:text-[#96A59D]">
            {CURRENTLY_EXPLORING_META.honestyNote}
          </p>
        </div>

        <AnimatedHairline />
      </header>

      {/* Compact Asymmetric 12-Column Grid (7+5 / 5+7 / 6+6) */}
      <div
        ref={gridRef}
        className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5"
      >
        {CURRENTLY_EXPLORING_ITEMS.map((item) => {
          const isExpanded = pinnedId === item.id || hoveredId === item.id;
          return (
            <ExploringCard
              key={item.id}
              item={item}
              isExpanded={isExpanded}
              onToggle={() =>
                setPinnedId((prev) => (prev === item.id ? null : item.id))
              }
              onHoverStart={() => {
                if (
                  typeof window !== 'undefined' &&
                  window.matchMedia('(hover: hover) and (pointer: fine)').matches
                ) {
                  setHoveredId(item.id);
                }
              }}
              onHoverEnd={() => setHoveredId((prev) => (prev === item.id ? null : prev))}
            />
          );
        })}
      </div>

      {/* Subtle continuous exploration cadence line along the bottom */}
      {!prefersReduced && allowAmbientMotion && (
        <div
          aria-hidden="true"
          className="relative mt-8 h-px w-full overflow-hidden bg-[#1E3B2F]/12 dark:bg-[#E8D5B7]/12"
        >
          <motion.span
            animate={{ x: ['-35%', '135%'] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
            className="block h-full w-1/3 bg-gradient-to-r from-transparent via-[#2E5D49]/65 to-transparent dark:via-[#89BFA5]/75"
          />
        </div>
      )}
    </EditorialBand>
  );
}
