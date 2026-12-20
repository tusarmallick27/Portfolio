import { useCallback, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BotanicalEdges } from '@/src/components/decor/BotanicalEdges';
import {
  LogoEasterEggOverlay,
  type EasterEggBurst,
} from '@/src/components/decor/LogoEasterEgg';
import { Navbar } from '@/src/components/layout/Navbar';
import {
  CustomCursor,
  ScrollProgressBar,
} from '@/src/components/motion/InteractionSystem';
import {
  EDITORIAL_EASE,
  MOTION_TIMING,
} from '@/src/components/motion/MotionPrimitives';

interface PageShellProps {
  children: ReactNode;
  ready?: boolean;
}

export function PageShell({ children, ready = true }: PageShellProps) {
  const prefersReduced = useReducedMotion();
  const [easterEggOpen, setEasterEggOpen] = useState(false);
  const [easterEggBurst, setEasterEggBurst] = useState<EasterEggBurst | null>(null);
  const burstClearRef = useRef<number | null>(null);

  const handleTriggerEasterEgg = useCallback((coords: { x: number; y: number }) => {
    setEasterEggOpen(true);
    setEasterEggBurst({ id: Date.now(), x: coords.x, y: coords.y });
    if (burstClearRef.current !== null) {
      window.clearTimeout(burstClearRef.current);
    }
    burstClearRef.current = window.setTimeout(() => {
      setEasterEggBurst(null);
    }, 1150);
  }, []);

  const handleDismissEasterEgg = useCallback(() => {
    setEasterEggOpen(false);
  }, []);

  const handleJumpToTerminal = useCallback(() => {
    const target = document.getElementById('terminal');
    if (target) {
      target.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }, [prefersReduced]);

  return (
    <div className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200">
      <ScrollProgressBar />
      <CustomCursor />
      <LogoEasterEggOverlay
        open={easterEggOpen}
        burst={easterEggBurst}
        onDismiss={handleDismissEasterEgg}
        onJumpToTerminal={handleJumpToTerminal}
      />

      <BotanicalEdges />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar ready={ready} onLogoSecret={handleTriggerEasterEgg} />
        <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 pt-2 pb-14 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}

interface EditorialFrameProps {
  children: ReactNode;
  className?: string;
}

export function EditorialFrame({ children, className = '' }: EditorialFrameProps) {
  return (
    <div
      className={`overflow-x-clip border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 shadow-[0_24px_70px_rgba(0,0,0,0.12)] transition-colors duration-200 dark:luxury-burgundy-panel dark:shadow-[0_36px_96px_rgba(0,0,0,0.88),0_0_90px_rgba(165,42,69,0.1),inset_0_1px_0_rgba(232,209,188,0.06)] ${className}`}
    >
      {children}
    </div>
  );
}

interface EditorialBandProps {
  id?: string;
  children: ReactNode;
  className?: string;
}

export function EditorialBand({ id, children, className = '' }: EditorialBandProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.section
      id={id}
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{ duration: MOTION_TIMING.section, ease: EDITORIAL_EASE }}
      className={`border-t border-[var(--border-hairline)] px-5 py-8 sm:px-8 sm:py-10 ${className}`}
    >
      {children}
    </motion.section>
  );
}
