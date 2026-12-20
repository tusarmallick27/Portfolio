import type { ReactNode } from 'react';
import { motion, MotionConfig, useReducedMotion } from 'motion/react';

export const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

export const MOTION_TIMING = {
  micro: 0.18,
  base: 0.32,
  section: 0.56,
  reveal: 0.62,
} as const;

export const MAGNETIC_SPRING = {
  stiffness: 240,
  damping: 22,
  mass: 0.45,
} as const;

export function EditorialMotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealBlockProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function EditorialReveal({
  children,
  delay = 0,
  className = '',
}: RevealBlockProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: MOTION_TIMING.section, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
