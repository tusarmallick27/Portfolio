import { useEffect, useRef, useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import { Globe } from 'lucide-react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { EditorialButton } from '@/src/components/ui/EditorialPrimitives';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';
import { ensureScrollTrigger } from '@/src/components/motion/ScrollChoreography';
import { TusarMonogram } from '@/src/components/decor/EditorialMarks';
import { PROFILE } from '@/src/data/profile';

const PORTFOLIO_LETTERS = ['P', 'O', 'R', 'T', 'F', 'O', 'L', 'I', 'O'] as const;

export function HeroSection({ ready = true }: { ready?: boolean }) {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // GSAP ScrollTrigger scrub choreography (operates on dedicated outer wrappers so Motion tilt stays conflict-free)
  useEffect(() => {
    ensureScrollTrigger();
    const el = heroRef.current;
    if (!el || prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    // Desktop 3D scroll depth between PORTFOLIO typography, portrait, florals, and details
    mm.add('(min-width: 1024px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.85,
        },
      });

      tl.to('[data-hero-scroll-text]', { y: 48, scale: 0.94, opacity: 0.32, ease: 'none' }, 0)
        .to('[data-hero-scroll-portrait]', { y: -28, scale: 1.025, ease: 'none' }, 0)
        .to('[data-hero-scroll-glow]', { y: 42, scale: 1.08, opacity: 0.45, ease: 'none' }, 0)
        .to('[data-hero-floral-l]', { y: -36, rotation: -5, ease: 'none' }, 0)
        .to('[data-hero-floral-r]', { y: 36, rotation: 5, ease: 'none' }, 0)
        .to('[data-hero-scroll-meta]', { y: 22, opacity: 0.65, ease: 'none' }, 0);
    });

    // Simplified lightweight mobile/tablet scroll parallax
    mm.add('(max-width: 1023px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });

      tl.to('[data-hero-scroll-text]', { y: 20, opacity: 0.55, ease: 'none' }, 0)
        .to('[data-hero-scroll-portrait]', { y: -12, ease: 'none' }, 0);
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  // Subtle pointer-driven multi-layer 3D depth (zero facial distortion)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 105, damping: 24, mass: 0.7 });
  const springY = useSpring(pointerY, { stiffness: 105, damping: 24, mass: 0.7 });

  const portraitRotateY = useTransform(springX, [-0.5, 0.5], [-1.5, 1.5]);
  const portraitRotateX = useTransform(springY, [-0.5, 0.5], [1.2, -1.2]);
  const portraitShiftX = useTransform(springX, [-0.5, 0.5], [-6, 6]);
  const portraitShiftY = useTransform(springY, [-0.5, 0.5], [-4, 4]);

  const mastheadShiftX = useTransform(springX, [-0.5, 0.5], [7, -7]);
  const rimGlowShiftX = useTransform(springX, [-0.5, 0.5], [16, -16]);
  const rimGlowShiftY = useTransform(springY, [-0.5, 0.5], [12, -12]);

  const handlePointerMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !heroRef.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    const rect = heroRef.current.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(Math.max(-0.5, Math.min(0.5, nx)));
    pointerY.set(Math.max(-0.5, Math.min(0.5, ny)));
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleScrollToContact = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="home"
      aria-labelledby="hero-portfolio-title"
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative flex flex-col justify-between overflow-x-clip pt-1 pb-0 sm:pt-3 lg:min-h-[560px] xl:min-h-[615px]"
    >
      {/* LAYER 2: Atmospheric Burgundy Gradient & Cinematic Studio Red Glow */}
      <div
        data-hero-scroll-glow
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-6 bottom-0 z-0"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { opacity: [0.85, 1, 0.85], scale: [1, 1.04, 1] }
          }
          transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
          style={prefersReducedMotion ? undefined : { x: rimGlowShiftX, y: rimGlowShiftY }}
          className="h-full w-full bg-[radial-gradient(ellipse_56%_78%_at_50%_58%,rgba(165,42,69,0.42)_0%,rgba(54,10,20,0.52)_42%,transparent_76%)] opacity-35 dark:opacity-100"
        />
      </div>

      {/* Hero-Edge Floating Burgundy Floral Silhouettes (Layer 2) */}
      <div
        data-hero-floral-l
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-16 z-0 hidden h-64 w-44 md:block"
      >
        <motion.svg
          viewBox="0 0 180 280"
          fill="none"
          animate={prefersReducedMotion ? undefined : { y: [0, -9, 0], rotate: [0, 1.2, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-full opacity-25 dark:opacity-55"
        >
          <defs>
            <radialGradient id="hero-floral-l" cx="45%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#A52A45" stopOpacity="0.85" />
              <stop offset="65%" stopColor="#26080F" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#080505" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path
            d="M12 72C58 58 106 86 108 134C110 182 58 214 14 196C-22 180 -22 84 12 72Z"
            fill="url(#hero-floral-l)"
          />
          <path
            d="M36 142C82 136 118 168 108 212C98 256 42 268 10 234C-16 206 -2 148 36 142Z"
            fill="url(#hero-floral-l)"
          />
        </motion.svg>
      </div>

      <div
        data-hero-floral-r
        aria-hidden="true"
        className="pointer-events-none absolute top-28 -right-16 z-0 hidden h-64 w-44 md:block"
      >
        <motion.svg
          viewBox="0 0 180 280"
          fill="none"
          animate={prefersReducedMotion ? undefined : { y: [0, 9, 0], rotate: [0, -1.2, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="h-full w-full opacity-25 dark:opacity-55"
        >
          <defs>
            <radialGradient id="hero-floral-r" cx="55%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#A52A45" stopOpacity="0.85" />
              <stop offset="65%" stopColor="#26080F" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#080505" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path
            d="M168 72C122 58 74 86 72 134C70 182 122 214 166 196C202 180 202 84 168 72Z"
            fill="url(#hero-floral-r)"
          />
          <path
            d="M144 142C98 136 62 168 72 212C82 256 138 268 170 234C196 206 182 148 144 142Z"
            fill="url(#hero-floral-r)"
          />
        </motion.svg>
      </div>

      {/* LAYER 3: Full-Width Enormous Champagne-Cream PORTFOLIO Serif Typography */}
      <div data-hero-scroll-text className="relative z-10 w-full overflow-visible pb-2">
        <motion.div
          style={prefersReducedMotion ? undefined : { x: mastheadShiftX }}
        >
          <h1
            id="hero-portfolio-title"
            className="font-display w-full origin-top scale-y-[1.2] text-center text-[clamp(2.85rem,14.4vw,11.5rem)] leading-[0.82] font-semibold tracking-[-0.025em] whitespace-nowrap text-[var(--text-primary)] uppercase drop-shadow-[0_14px_38px_rgba(0,0,0,0.42)] select-none"
          >
            <span className="sr-only">Portfolio</span>
            <span aria-hidden="true" className="inline-block w-full text-center">
              {PORTFOLIO_LETTERS.map((letter, idx) => (
                <motion.span
                  key={`${letter}-${idx}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                  animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
                  transition={{
                    duration: 0.75,
                    delay: ready ? idx * 0.042 : 0,
                    ease: EDITORIAL_EASE,
                  }}
                  className="inline-block"
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          </h1>
        </motion.div>
      </div>

      {/* LAYER 4: Isolated Transparent Foreground Portrait Cutout (No Container, No Box, Floats Over PORTFOLIO) */}
      <div className="pointer-events-none relative z-20 -mt-7 flex justify-center sm:-mt-14 md:-mt-20 lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2">
        <div data-hero-scroll-portrait>
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 34, scale: 1.04 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 34, scale: 1.04 }}
            transition={{ duration: 1.15, delay: ready ? 0.22 : 0, ease: EDITORIAL_EASE }}
            style={prefersReducedMotion ? undefined : { perspective: 1200 }}
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      rotateX: portraitRotateX,
                      rotateY: portraitRotateY,
                      x: portraitShiftX,
                      y: portraitShiftY,
                      transformStyle: 'preserve-3d',
                    }
              }
              className="relative w-[245px] shrink-0 sm:w-[310px] md:w-[350px] lg:w-[395px] xl:w-[440px]"
            >
              {!portraitFailed ? (
                <img
                  src="/src/assets/images/tusar_hero_cutout.png"
                  alt={`${PROFILE.name} — editorial black-blazer portrait`}
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setPortraitFailed(true)}
                  className="hero-cutout-bottom-fade block h-auto w-full select-none drop-shadow-[0_0_26px_rgba(165,42,69,0.28)] dark:drop-shadow-[0_0_32px_rgba(165,42,69,0.38)]"
                />
              ) : (
                <div className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-3 p-6 text-center">
                  <TusarMonogram className="h-12 w-12 text-[var(--accent-crimson)]" />
                  <p className="font-display text-lg tracking-[0.08em] text-[var(--text-primary)] uppercase">
                    {PROFILE.name}
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* LAYER 5: Left & Right Editorial Information Columns */}
      <div
        data-hero-scroll-meta
        className="relative z-30 grid grid-cols-1 items-end gap-7 pt-5 pb-7 sm:grid-cols-2 sm:pt-6 lg:grid-cols-12 lg:gap-4 lg:pt-20 lg:pb-8"
      >
        {/* LEFT CONTENT: Personal Info, Availability CTA, Red Cursive Tagline */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.8, delay: ready ? 0.34 : 0, ease: EDITORIAL_EASE }}
          className="flex flex-col items-start justify-end gap-4 lg:col-span-4"
        >
          <div className="space-y-1">
            <p className="font-display text-xl font-medium tracking-[0.06em] text-[var(--text-primary)] uppercase sm:text-[22px]">
              {PROFILE.name}
            </p>
            <p className="text-[11px] font-medium tracking-[0.14em] text-[var(--text-muted)] uppercase sm:text-xs">
              {PROFILE.identity}
            </p>
            <p className="text-[11px] font-medium tracking-[0.14em] text-[var(--text-muted)] uppercase sm:text-xs">
              {PROFILE.department}
            </p>
          </div>

          <div className="pt-0.5">
            <EditorialButton
              href="#contact"
              onClick={handleScrollToContact}
              variant="pill"
              trailingStar
              magnetic
              className="px-4 py-2 text-[10px] tracking-[0.16em]"
            >
              {PROFILE.availabilityLabel}
            </EditorialButton>
          </div>

          <p className="font-editorial-italic pt-1.5 text-2xl italic tracking-[0.015em] text-[var(--accent-crimson)] drop-shadow-[0_2px_14px_rgba(165,42,69,0.36)] sm:text-[29px]">
            {PROFILE.tagline.join(' • ')}
          </p>
        </motion.div>

        {/* RIGHT CONTENT: Quoted Introduction & Location with Minimal Globe */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.8, delay: ready ? 0.42 : 0, ease: EDITORIAL_EASE }}
          className="flex flex-col justify-between gap-7 sm:items-end sm:text-right lg:col-span-4 lg:col-start-9 lg:h-full"
        >
          <p className="max-w-[295px] text-xs leading-[1.68] text-[var(--text-muted)] sm:text-[13px]">
            &ldquo;{PROFILE.heroBio}&rdquo;
          </p>

          <div className="inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.14em] text-[var(--text-muted)] uppercase sm:text-[11px]">
            <span className="max-w-[210px] leading-snug sm:text-right">
              Based in {PROFILE.location}.
            </span>
            <Globe
              className="h-5 w-5 shrink-0 text-[var(--text-primary)]/85"
              strokeWidth={1.3}
              aria-hidden="true"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
