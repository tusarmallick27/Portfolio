import { Fragment, useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

export const CHOREOGRAPHY = {
  easeOut: 'power3.out',
  easeInOut: 'power2.inOut',
  easeSpring: 'back.out(1.65)',
  perspective: 1100,
  triggerStart: 'top 86%',
} as const;

export function ensureScrollTrigger() {
  if (typeof window === 'undefined') return;
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({
      ignoreMobileResize: true,
    });
    registered = true;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export interface WordSegment {
  text: string;
  className?: string;
}

interface SplitWordsRevealProps {
  segments: WordSegment[];
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
  className?: string;
  stagger?: number;
  start?: string;
}

/**
 * Editorial word-by-word masked reveal powered by GSAP ScrollTrigger.
 * Falls back immediately to fully visible text under prefers-reduced-motion.
 */
export function SplitWordsReveal({
  segments,
  as: Tag = 'h3',
  className = '',
  stagger = 0.045,
  start = 'top 86%',
}: SplitWordsRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureScrollTrigger();
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll<HTMLElement>('[data-split-word]');
      if (words.length === 0) return;

      gsap.from(words, {
        yPercent: 115,
        opacity: 0,
        duration: 0.72,
        stagger,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [stagger, start]);

  return (
    <Tag ref={containerRef as never} className={className}>
      {segments.map((segment, segIdx) => {
        const tokens = segment.text.split(/(\s+)/);
        return (
          <Fragment key={`${segIdx}-${segment.text}`}>
            {tokens.map((token, tokIdx) => {
              if (/^\s+$/.test(token)) {
                return <Fragment key={`${segIdx}-ws-${tokIdx}`}>{token}</Fragment>;
              }
              if (!token) return null;
              return (
                <span
                  key={`${segIdx}-w-${tokIdx}`}
                  className="inline-block overflow-hidden align-bottom"
                >
                  <span
                    data-split-word
                    className={`inline-block will-change-transform ${segment.className ?? ''}`}
                  >
                    {token}
                  </span>
                </span>
              );
            })}
          </Fragment>
        );
      })}
    </Tag>
  );
}

/**
 * Animated horizontal 1px hairline divider that draws smoothly from left to right on scroll.
 */
export function AnimatedHairline({ className = '' }: { className?: string }) {
  const lineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    ensureScrollTrigger();
    const el = lineRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        scaleX: 0,
        duration: 0.85,
        ease: 'power2.inOut',
        transformOrigin: 'left center',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <span
      ref={lineRef}
      aria-hidden="true"
      className={`block h-px w-full bg-[var(--border-hairline)] ${className}`}
    />
  );
}

/**
 * Smooth clip-path reveal wrapper for featured portrait/image containers.
 */
export function ClipReveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureScrollTrigger();
    const el = wrapperRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        clipPath: 'inset(14% 0% 0% 0%)',
        opacity: 0,
        y: 18,
        duration: 0.9,
        delay,
        ease: 'power3.out',
        clearProps: 'clipPath,transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={wrapperRef} className={className}>
      {children}
    </div>
  );
}
