import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { MAGNETIC_SPRING } from '@/src/components/motion/MotionPrimitives';
import { usePerformanceProfile } from '@/src/hooks/usePerformanceProfile';

/**
 * Minimal fixed top scroll-progress line.
 * Uses GPU-composited scaleX transform exclusively (zero layout shift).
 */
export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScale = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[45] h-[2px] bg-transparent"
    >
      <motion.div
        style={{
          scaleX: prefersReduced ? scrollYProgress : smoothScale,
          transformOrigin: '0% 50%',
        }}
        className="h-full w-full will-change-transform bg-[linear-gradient(90deg,#2E5D49_0%,#9E233C_52%,#C8A48A_100%)] opacity-85 dark:bg-[linear-gradient(90deg,#89BFA5_0%,#E8D5B7_54%,#C63B59_100%)] dark:shadow-[0_0_10px_rgba(232,213,183,0.45)]"
      />
    </div>
  );
}

type CursorMode = 'default' | 'interactive' | 'text' | 'hidden';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, select, label[for], [data-cursor="interactive"]';
const TEXT_INPUT_SELECTOR =
  'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]';

/**
 * Subtle desktop-only custom cursor companion with gentle spring trail.
 * Never hides the native cursor, never uses pointer events, and stays
 * disabled on touch/coarse devices and under prefers-reduced-motion.
 */
export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const { allowAmbientMotion, isTouch } = usePerformanceProfile();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Inner dot tracks briskly; outer ring trails smoothly
  const dotX = useSpring(rawX, { stiffness: 580, damping: 42, mass: 0.22 });
  const dotY = useSpring(rawY, { stiffness: 580, damping: 42, mass: 0.22 });

  const ringX = useSpring(rawX, { stiffness: 185, damping: 24, mass: 0.52 });
  const ringY = useSpring(rawY, { stiffness: 185, damping: 24, mass: 0.52 });

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReduced || !allowAmbientMotion || isTouch) {
      setEnabled(false);
      return;
    }

    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setEnabled(mq.matches);
    sync();

    if (mq.addEventListener) {
      mq.addEventListener('change', sync);
      return () => mq.removeEventListener('change', sync);
    }
    mq.addListener(sync);
    return () => mq.removeListener(sync);
  }, [prefersReduced, allowAmbientMotion, isTouch]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      if (!target) {
        setMode('default');
        return;
      }

      if (target.closest(TEXT_INPUT_SELECTOR)) {
        setMode('text');
      } else if (target.closest(INTERACTIVE_SELECTOR)) {
        setMode('interactive');
      } else {
        setMode('default');
      }
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleLeave);
    document.documentElement.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.documentElement.removeEventListener('mouseleave', handleLeave);
      document.documentElement.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  const showLayer = visible && mode !== 'hidden' && mode !== 'text';
  const ringScale = pressed
    ? mode === 'interactive'
      ? 1.24
      : 0.8
    : mode === 'interactive'
      ? 1.56
      : 1;
  const dotScale = pressed ? 0.65 : mode === 'interactive' ? 0.72 : 1;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[85] overflow-hidden"
    >
      {/* Trailing outer ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: showLayer ? (mode === 'interactive' ? 0.92 : 0.56) : 0,
          scale: ringScale,
        }}
        transition={{
          opacity: { duration: 0.16, ease: 'easeOut' },
          scale: { type: 'spring', stiffness: 320, damping: 24, mass: 0.4 },
        }}
        className={`fixed top-0 left-0 h-8 w-8 rounded-full border will-change-transform transition-colors duration-200 ${
          mode === 'interactive'
            ? 'border-[#2E5D49]/85 bg-[#2E5D49]/[0.06] dark:border-[#E8D5B7]/85 dark:bg-[#E8D5B7]/[0.08]'
            : 'border-[#24090F]/45 bg-transparent dark:border-[#E8D5B7]/42'
        }`}
      />

      {/* Precision inner dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: showLayer ? 0.9 : 0,
          scale: dotScale,
        }}
        transition={{
          opacity: { duration: 0.14, ease: 'easeOut' },
          scale: { type: 'spring', stiffness: 460, damping: 28, mass: 0.25 },
        }}
        className={`fixed top-0 left-0 h-[5px] w-[5px] rounded-full will-change-transform transition-colors duration-150 ${
          mode === 'interactive'
            ? 'bg-[#9E233C] dark:bg-[#89BFA5]'
            : 'bg-[#24090F]/80 dark:bg-[#E8D5B7]/90'
        }`}
      />
    </div>
  );
}

interface MagneticAnchorProps {
  href: string;
  external?: boolean;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  strengthX?: number;
  strengthY?: number;
}

/**
 * Reusable magnetic anchor wrapper for key CTAs.
 * Clamped to small subtle displacements so click targets remain reliable.
 */
export function MagneticAnchor({
  href,
  external = false,
  className = '',
  children,
  ariaLabel,
  onClick,
  strengthX = 7,
  strengthY = 5,
}: MagneticAnchorProps) {
  const prefersReduced = useReducedMotion();
  const { allowAmbientMotion, isTouch } = usePerformanceProfile();
  const disableMagnet = Boolean(prefersReduced) || !allowAmbientMotion || isTouch;
  const ref = useRef<HTMLAnchorElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, MAGNETIC_SPRING);
  const sy = useSpring(my, MAGNETIC_SPRING);

  const handleMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (disableMagnet || !ref.current) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.2;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.24;
    mx.set(Math.max(-strengthX, Math.min(strengthX, dx)));
    my.set(Math.max(-strengthY, Math.min(strengthY, dy)));
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={disableMagnet ? undefined : { x: sx, y: sy }}
      whileTap={prefersReduced ? undefined : { scale: 0.98 }}
      className={className}
    >
      {children}
    </motion.a>
  );
}

interface MagneticButtonProps {
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  strengthX?: number;
  strengthY?: number;
}

/**
 * Reusable magnetic button wrapper for important action buttons.
 * Disabled on coarse/touch pointers and respects prefers-reduced-motion.
 */
export function MagneticButton({
  onClick,
  type = 'button',
  className = '',
  children,
  ariaLabel,
  strengthX = 6,
  strengthY = 4,
}: MagneticButtonProps) {
  const prefersReduced = useReducedMotion();
  const { allowAmbientMotion, isTouch } = usePerformanceProfile();
  const disableMagnet = Boolean(prefersReduced) || !allowAmbientMotion || isTouch;
  const ref = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, MAGNETIC_SPRING);
  const sy = useSpring(my, MAGNETIC_SPRING);

  const handleMove = (event: MouseEvent<HTMLButtonElement>) => {
    if (disableMagnet || !ref.current) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.2;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.24;
    mx.set(Math.max(-strengthX, Math.min(strengthX, dx)));
    my.set(Math.max(-strengthY, Math.min(strengthY, dy)));
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={disableMagnet ? undefined : { x: sx, y: sy }}
      whileTap={prefersReduced ? undefined : { scale: 0.98 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}
