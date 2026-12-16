import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion, useReducedMotion } from 'motion/react';
import { FourPointStar } from '@/src/components/decor/EditorialMarks';
import {
  ensureScrollTrigger,
  prefersReducedMotion,
} from '@/src/components/motion/ScrollChoreography';

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    ensureScrollTrigger();
    const el = footerRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const content = el.querySelector<HTMLElement>('[data-footer-content]');
      if (!content) return;

      gsap.from(content, {
        y: 12,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 96%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="border-t border-[var(--border-hairline)] bg-[linear-gradient(90deg,#26080F_0%,#4A101E_50%,#26080F_100%)] px-5 py-4 text-[#E8D1BC] sm:px-8"
    >
      <div
        data-footer-content
        className="flex items-center justify-center gap-2.5 text-center"
      >
        <p className="text-[11px] font-medium tracking-[0.24em] uppercase">
          Thank You For Visiting
        </p>
        <motion.span
          aria-hidden="true"
          animate={
            reducedMotion
              ? undefined
              : {
                  rotate: [0, 90],
                  opacity: [0.85, 1, 0.85],
                }
          }
          transition={
            reducedMotion
              ? undefined
              : {
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
          className="inline-flex shrink-0"
        >
          <FourPointStar className="h-3.5 w-3.5 text-[#E8D1BC]" />
        </motion.span>
      </div>
    </footer>
  );
}
