import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Terminal, X } from 'lucide-react';
import { FourPointStar } from '@/src/components/decor/EditorialMarks';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';

export interface EasterEggBurst {
  id: number;
  x: number;
  y: number;
}

const BURST_PARTICLES = Array.from({ length: 12 }, (_, idx) => {
  const angle = (idx / 12) * Math.PI * 2;
  const dist = idx % 2 === 0 ? 78 : 54;
  return {
    id: idx,
    dx: Math.cos(angle) * dist,
    dy: Math.sin(angle) * dist,
    scale: idx % 3 === 0 ? 1.15 : 0.78,
    rotate: (idx * 30) % 180,
    isAccent: idx % 2 === 0,
  };
});

interface LogoEasterEggOverlayProps {
  open: boolean;
  burst: EasterEggBurst | null;
  onDismiss: () => void;
  onJumpToTerminal: () => void;
}

/**
 * Subtle editorial celebration unlocked by clicking the TM portfolio logo 5 times.
 * Pure transform/opacity animation with full keyboard & reduced-motion support.
 */
export function LogoEasterEggOverlay({
  open,
  burst,
  onDismiss,
  onJumpToTerminal,
}: LogoEasterEggOverlayProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const timer = window.setTimeout(() => {
      onDismiss();
    }, 7600);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onDismiss();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onDismiss]);

  return (
    <>
      {/* Radial starlight pulse emitted directly from the TM logo coordinates */}
      <AnimatePresence>
        {burst && !prefersReduced && (
          <div
            key={burst.id}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
          >
            {/* Expanding delicate hairline ring */}
            <motion.span
              style={{
                left: burst.x,
                top: burst.y,
                translateX: '-50%',
                translateY: '-50%',
              }}
              initial={{ scale: 0.25, opacity: 0.85 }}
              animate={{ scale: 3.4, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
              className="fixed h-14 w-14 rounded-full border border-[#C8A48A] dark:border-[#E8D5B7]"
            />

            {/* 12 radiating 4-point champagne & forest-green star motes */}
            {BURST_PARTICLES.map((particle) => (
              <motion.span
                key={particle.id}
                style={{
                  left: burst.x,
                  top: burst.y,
                  translateX: '-50%',
                  translateY: '-50%',
                }}
                initial={{
                  x: 0,
                  y: 0,
                  scale: 0.2,
                  opacity: 0,
                  rotate: 0,
                }}
                animate={{
                  x: particle.dx,
                  y: particle.dy,
                  scale: particle.scale,
                  opacity: [0, 1, 0],
                  rotate: particle.rotate,
                }}
                transition={{ duration: 1.05, ease: EDITORIAL_EASE }}
                className={`fixed will-change-transform ${
                  particle.isAccent
                    ? 'text-[#C8A48A] dark:text-[#E8D5B7]'
                    : 'text-[#2E5D49] dark:text-[#89BFA5]'
                }`}
              >
                <FourPointStar className="h-3.5 w-3.5" />
              </motion.span>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Non-blocking hidden editorial discovery note */}
      <AnimatePresence>
        {open && (
          <motion.aside
            role="status"
            aria-live="polite"
            aria-label="Hidden portfolio note"
            initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
            className="fixed right-4 bottom-5 left-4 z-[88] mx-auto max-w-md overflow-hidden rounded-[10px] border border-[#1E3B2F]/22 bg-[#FAF8F4]/96 p-5 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.28)] backdrop-blur-md sm:right-auto sm:left-1/2 sm:w-[420px] sm:-translate-x-1/2 dark:border-[#E8D5B7]/28 dark:bg-[#111513]/96 dark:shadow-[0_28px_72px_-16px_rgba(0,0,0,0.88),0_0_24px_-12px_rgba(137,191,165,0.25)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2">
                <FourPointStar className="h-3 w-3 shrink-0 text-[#2E5D49] dark:text-[#E8D5B7]" />
                <span className="font-mono-label text-[10px] font-medium tracking-[0.2em] text-[#2E5D49] uppercase dark:text-[#89BFA5]">
                  Hidden Note Unlocked
                </span>
              </div>

              <button
                type="button"
                onClick={onDismiss}
                aria-label="Close hidden note"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#4C5C54] transition-colors duration-150 hover:bg-black/5 hover:text-[#141A17] cursor-pointer dark:text-[#9CA8A1] dark:hover:bg-white/10 dark:hover:text-[#F4EBDC]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <p className="font-editorial-serif mt-3 text-[19px] leading-[1.35] font-medium italic text-[#141A17] dark:text-[#F4EBDC]">
              &ldquo;Built with curiosity, late-night playlists, and one stubborn line of
              code at a time.&rdquo;
            </p>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#1E3B2F]/14 pt-3 dark:border-[#E8D5B7]/14">
              <span className="font-mono-label text-[10px] tracking-[0.14em] text-[#55665E] uppercase dark:text-[#8F9D95]">
                TM Mark · 5x Tap
              </span>

              <button
                type="button"
                onClick={() => {
                  onDismiss();
                  onJumpToTerminal();
                }}
                className="font-mono-label inline-flex min-h-[32px] items-center gap-1.5 rounded-[5px] border border-[#1E3B2F]/22 px-3 text-[10px] font-medium tracking-[0.14em] text-[#1C3A2E] uppercase transition-colors duration-150 hover:border-[#2E5D49] hover:bg-[#1C3A2E]/8 cursor-pointer dark:border-[#E8D5B7]/25 dark:text-[#E8D5B7] dark:hover:border-[#89BFA5] dark:hover:bg-[#89BFA5]/12"
              >
                <Terminal className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Open Terminal</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
