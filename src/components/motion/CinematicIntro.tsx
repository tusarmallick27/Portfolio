import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { TusarMonogram } from '@/src/components/decor/EditorialMarks';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';
import { PROFILE } from '@/src/data/profile';

export const INTRO_SESSION_KEY = 'tm_portfolio_intro_seen';

interface IntroParticle {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  driftY: number;
  driftX: number;
  desktopOnly?: boolean;
}

const INTRO_PARTICLES: IntroParticle[] = [
  { id: 1, left: '16%', top: '68%', size: 2.5, duration: 5.5, delay: 0.2, driftY: -44, driftX: 10 },
  { id: 2, left: '28%', top: '42%', size: 2, duration: 6.2, delay: 0.45, driftY: -36, driftX: -8 },
  { id: 3, left: '42%', top: '76%', size: 3, duration: 5.8, delay: 0.1, driftY: -50, driftX: 12 },
  { id: 4, left: '58%', top: '34%', size: 2, duration: 6.4, delay: 0.35, driftY: -40, driftX: -10 },
  { id: 5, left: '72%', top: '66%', size: 2.5, duration: 5.4, delay: 0.15, driftY: -46, driftX: 8 },
  { id: 6, left: '84%', top: '48%', size: 2, duration: 6.0, delay: 0.5, driftY: -34, driftX: -9 },
  { id: 7, left: '22%', top: '24%', size: 2, duration: 6.5, delay: 0.3, driftY: -32, driftX: 7, desktopOnly: true },
  { id: 8, left: '36%', top: '58%', size: 2.5, duration: 5.7, delay: 0.6, driftY: -38, driftX: -11, desktopOnly: true },
  { id: 9, left: '66%', top: '24%', size: 2, duration: 6.1, delay: 0.25, driftY: -34, driftX: 9, desktopOnly: true },
  { id: 10, left: '78%', top: '78%', size: 2.5, duration: 5.9, delay: 0.4, driftY: -42, driftX: -7, desktopOnly: true },
];

const IDENTITY_WORDS = ['BUILD.', 'LEARN.', 'INNOVATE.'] as const;

type IntroStage = 'awakening' | 'branding' | 'identity' | 'exiting';

interface CinematicIntroProps {
  active: boolean;
  onRevealPortfolio: () => void;
  onComplete: () => void;
}

export function CinematicIntro({
  active,
  onRevealPortfolio,
  onComplete,
}: CinematicIntroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<IntroStage>('awakening');
  const [visibleWords, setVisibleWords] = useState<number>(0);

  // Lock body scroll cleanly while the opening experience is visible
  useEffect(() => {
    if (!active) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [active]);

  // Sequence orchestrator (~4.7s total from Awakening -> Portfolio Reveal)
  useEffect(() => {
    if (!active) return;

    if (prefersReducedMotion) {
      try {
        sessionStorage.setItem(INTRO_SESSION_KEY, '1');
      } catch {
        // Ignore storage restrictions
      }
      onRevealPortfolio();
      onComplete();
      return;
    }

    const timers: number[] = [];

    // Scene 2: Personal Branding (TM Monogram + TUSAR MALLICK)
    timers.push(window.setTimeout(() => setStage('branding'), 850));

    // Scene 3: Signature Identity (BUILD. / LEARN. / INNOVATE.)
    timers.push(
      window.setTimeout(() => {
        setStage('identity');
        setVisibleWords(1);
      }, 2100)
    );
    timers.push(window.setTimeout(() => setVisibleWords(2), 2550));
    timers.push(window.setTimeout(() => setVisibleWords(3), 3000));

    // Scene 4: Begin Curtain Dissolve & Trigger Hero Portfolio Reveal
    timers.push(
      window.setTimeout(() => {
        setStage('exiting');
        onRevealPortfolio();
      }, 3750)
    );

    // Scene 5: Website Ready — unmount intro overlay & record session state
    timers.push(
      window.setTimeout(() => {
        try {
          sessionStorage.setItem(INTRO_SESSION_KEY, '1');
        } catch {
          // Ignore storage restrictions
        }
        onComplete();
      }, 4700)
    );

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [active, prefersReducedMotion, onRevealPortfolio, onComplete]);

  const handleSkip = () => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
    setStage('exiting');
    onRevealPortfolio();
    onComplete();
  };

  // Allow Escape key to skip intro cleanly
  useEffect(() => {
    if (!active) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        try {
          sessionStorage.setItem(INTRO_SESSION_KEY, '1');
        } catch {
          // Ignore storage restrictions
        }
        setStage('exiting');
        onRevealPortfolio();
        onComplete();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, onRevealPortfolio, onComplete]);

  const showBranding = stage === 'branding' || stage === 'identity' || stage === 'exiting';
  const showIdentity = stage === 'identity' || stage === 'exiting';

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="cinematic-intro-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio opening sequence"
          initial={{ opacity: 1 }}
          animate={
            stage === 'exiting'
              ? { opacity: 0, scale: 1.025 }
              : { opacity: 1, scale: 1 }
          }
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
          className="dark fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#050304] text-[#E8D1BC] select-none"
        >
          {/* SCENE 1: Expanding Warm Gold -> Crimson-Burgundy Studio Atmosphere */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.15 }}
            animate={{
              opacity: stage === 'exiting' ? 0.25 : 1,
              scale: stage === 'awakening' ? 0.85 : 1.12,
            }}
            transition={{ duration: 1.4, ease: EDITORIAL_EASE }}
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_58%_54%_at_50%_50%,rgba(165,42,69,0.28)_0%,rgba(38,8,15,0.52)_42%,rgba(5,3,4,0.98)_78%)]"
          />

          {/* Tiny Center Golden Spark -> Radial Bloom */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.05 }}
            animate={
              stage === 'awakening'
                ? { opacity: [0, 1, 0.9], scale: [0.05, 0.7, 1.35] }
                : { opacity: 0.35, scale: 1.75 }
            }
            transition={{ duration: 1.25, ease: EDITORIAL_EASE }}
            className="pointer-events-none absolute h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(247,232,210,0.45)_0%,rgba(198,59,89,0.26)_38%,transparent_72%)] blur-2xl"
          />

          {/* Subtle Burgundy Floral Silhouettes Matching Portfolio Aesthetic */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 220 340"
            fill="none"
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 0.36, x: 0 }}
            transition={{ duration: 1.4, delay: 0.25, ease: EDITORIAL_EASE }}
            className="pointer-events-none absolute top-[18%] -left-20 h-72 w-48 sm:-left-10 sm:h-80 sm:w-56"
          >
            <defs>
              <radialGradient id="intro-petal-l" cx="45%" cy="50%" r="60%">
                <stop offset="0%" stopColor="#A52A45" stopOpacity="0.88" />
                <stop offset="65%" stopColor="#26080F" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#050304" stopOpacity="0" />
              </radialGradient>
            </defs>
            <path
              d="M10 100C64 80 124 114 128 170C132 226 70 264 14 242C-30 224 -28 114 10 100Z"
              fill="url(#intro-petal-l)"
            />
            <path
              d="M36 184C88 176 132 214 120 264C108 314 42 328 6 290C-24 258 -8 192 36 184Z"
              fill="url(#intro-petal-l)"
            />
          </motion.svg>

          <motion.svg
            aria-hidden="true"
            viewBox="0 0 220 340"
            fill="none"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 0.36, x: 0 }}
            transition={{ duration: 1.4, delay: 0.3, ease: EDITORIAL_EASE }}
            className="pointer-events-none absolute top-[20%] -right-20 h-72 w-48 sm:-right-10 sm:h-80 sm:w-56"
          >
            <defs>
              <radialGradient id="intro-petal-r" cx="55%" cy="50%" r="60%">
                <stop offset="0%" stopColor="#A52A45" stopOpacity="0.88" />
                <stop offset="65%" stopColor="#26080F" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#050304" stopOpacity="0" />
              </radialGradient>
            </defs>
            <path
              d="M210 100C156 80 96 114 92 170C88 226 150 264 206 242C250 224 252 114 210 100Z"
              fill="url(#intro-petal-r)"
            />
            <path
              d="M184 184C132 176 88 214 100 264C112 314 178 328 214 290C244 258 228 192 184 184Z"
              fill="url(#intro-petal-r)"
            />
          </motion.svg>

          {/* Soft Crimson & Champagne Floating Light Particles */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {INTRO_PARTICLES.map((p) => (
              <motion.span
                key={p.id}
                style={{
                  left: p.left,
                  top: p.top,
                  width: p.size,
                  height: p.size,
                }}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{
                  opacity: [0, 0.55, 0.14, 0.5],
                  scale: [0.6, 1.1, 0.9, 1],
                  y: [0, p.driftY],
                  x: [0, p.driftX],
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className={`${p.desktopOnly ? 'hidden sm:block' : 'block'} absolute rounded-full bg-[radial-gradient(circle,#F7E8D2_0%,#C63B59_72%,transparent_100%)]`}
              />
            ))}
          </div>

          {/* CENTER CINEMATIC STAGE */}
          <div
            className="relative z-10 flex w-full max-w-2xl flex-col items-center px-6 text-center"
            style={{ perspective: 1100 }}
          >
            {/* SCENE 2: Custom TM Monogram with Smooth 3D Rotation + Golden Light Sweep */}
            <motion.div
              initial={{ opacity: 0, scale: 0.72, rotateY: -36, rotateX: 12 }}
              animate={
                showBranding
                  ? {
                      opacity: stage === 'identity' ? 0.85 : 1,
                      scale: stage === 'identity' ? 0.86 : 1,
                      rotateY: 0,
                      rotateX: 0,
                    }
                  : { opacity: 0, scale: 0.72, rotateY: -36, rotateX: 12 }
              }
              transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative flex items-center justify-center"
            >
              {/* Soft Champagne-Crimson Aura Behind Monogram */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(232,209,188,0.22)_0%,rgba(165,42,69,0.26)_48%,transparent_75%)] blur-xl"
              />

              <div className="relative overflow-hidden p-2">
                <TusarMonogram className="relative z-10 h-20 w-20 drop-shadow-[0_0_24px_rgba(232,209,188,0.34)] sm:h-24 sm:w-24" />

                {/* Diagonal Golden Light Sweep across TM Logo */}
                {showBranding && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ x: '-140%', opacity: 0 }}
                    animate={{ x: '160%', opacity: [0, 0.85, 0] }}
                    transition={{ duration: 1.1, delay: 0.25, ease: 'easeInOut' }}
                    className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-[#F7E8D2]/55 to-transparent blur-[2px]"
                  />
                )}
              </div>
            </motion.div>

            {/* SCENE 2: TUSAR MALLICK Metallic-Gold Editorial Serif Reveal */}
            <motion.h2
              initial={{ opacity: 0, y: 14, letterSpacing: '0.32em' }}
              animate={
                showBranding
                  ? {
                      opacity: 1,
                      y: 0,
                      letterSpacing: '0.22em',
                    }
                  : { opacity: 0, y: 14, letterSpacing: '0.32em' }
              }
              transition={{ duration: 0.9, delay: 0.22, ease: EDITORIAL_EASE }}
              className="font-display mt-5 bg-gradient-to-r from-[#C89F66] via-[#F7E8D2] to-[#C89F66] bg-clip-text text-2xl font-medium text-transparent uppercase drop-shadow-[0_0_22px_rgba(232,209,188,0.28)] sm:text-4xl"
            >
              {PROFILE.name}
            </motion.h2>

            {/* Fine Expanding Champagne Hairline Divider */}
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={
                showBranding
                  ? { scaleX: 1, opacity: 0.65 }
                  : { scaleX: 0, opacity: 0 }
              }
              transition={{ duration: 0.8, delay: 0.4, ease: EDITORIAL_EASE }}
              className="mt-4 block h-px w-40 origin-center bg-gradient-to-r from-transparent via-[#E8D1BC] to-transparent sm:w-56"
            />

            {/* SCENE 3: Sequential Signature Identity (BUILD. LEARN. INNOVATE.) */}
            <div
              aria-live="polite"
              className="mt-6 flex min-h-[2.25rem] flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-7"
            >
              {IDENTITY_WORDS.map((word, index) => {
                const isWordVisible = showIdentity && visibleWords > index;
                const isInnovate = index === IDENTITY_WORDS.length - 1;
                return (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: 10, letterSpacing: '0.34em' }}
                    animate={
                      isWordVisible
                        ? { opacity: 1, y: 0, letterSpacing: '0.2em' }
                        : { opacity: 0, y: 10, letterSpacing: '0.34em' }
                    }
                    transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                    className={`font-sans-ui text-xs font-semibold uppercase sm:text-sm ${
                      isInnovate
                        ? 'text-[#E36A84] drop-shadow-[0_0_16px_rgba(198,59,89,0.55)]'
                        : 'text-[#E8D1BC]/90 drop-shadow-[0_0_12px_rgba(232,209,188,0.25)]'
                    }`}
                  >
                    {word}
                  </motion.span>
                );
              })}
            </div>
          </div>

          {/* Discreet Skip Intro Button */}
          <motion.button
            type="button"
            onClick={handleSkip}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.72 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            aria-label="Skip opening animation"
            className="fixed right-5 bottom-6 z-20 inline-flex min-h-[36px] items-center gap-1.5 border-b border-[#E8D1BC]/25 px-2 py-1 text-[10px] font-medium tracking-[0.22em] text-[#E8D1BC]/75 uppercase transition-colors duration-200 hover:border-[#E8D1BC]/70 hover:text-[#F7E8D2] cursor-pointer sm:right-8 sm:bottom-8"
          >
            <span>Skip Intro</span>
            <span aria-hidden="true">→</span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
