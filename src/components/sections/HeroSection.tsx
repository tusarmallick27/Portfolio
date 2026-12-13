import { useRef, useState, type MouseEvent } from 'react';
import { Globe } from 'lucide-react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { EditorialButton } from '@/src/components/ui/EditorialPrimitives';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';
import { TusarMonogram } from '@/src/components/decor/EditorialMarks';
import { PROFILE } from '@/src/data/profile';

const PORTFOLIO_LETTERS = ['P', 'O', 'R', 'T', 'F', 'O', 'L', 'I', 'O'] as const;

export function HeroSection() {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Scroll-linked multi-plane parallax
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const mastheadScrollY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const portraitScrollY = useTransform(scrollYProgress, [0, 1], [0, -16]);

  // Pointer-driven multi-layer 3D parallax (ultra-subtle tilt to prevent facial distortion)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 105, damping: 24, mass: 0.7 });
  const springY = useSpring(pointerY, { stiffness: 105, damping: 24, mass: 0.7 });

  const portraitRotateY = useTransform(springX, [-0.5, 0.5], [-1.8, 1.8]);
  const portraitRotateX = useTransform(springY, [-0.5, 0.5], [1.4, -1.4]);
  const portraitShiftX = useTransform(springX, [-0.5, 0.5], [-7, 7]);
  const portraitShiftY = useTransform(springY, [-0.5, 0.5], [-5, 5]);

  const mastheadShiftX = useTransform(springX, [-0.5, 0.5], [8, -8]);
  const rimGlowShiftX = useTransform(springX, [-0.5, 0.5], [18, -18]);
  const rimGlowShiftY = useTransform(springY, [-0.5, 0.5], [14, -14]);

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
      className="relative overflow-x-clip pt-1 pb-0 sm:pt-3"
    >
      {/* Moving Atmospheric Burgundy Studio Lighting */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.85, 1, 0.85], scale: [1, 1.04, 1] }
        }
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
        style={prefersReducedMotion ? undefined : { x: rimGlowShiftX, y: rimGlowShiftY }}
        className="pointer-events-none absolute inset-x-0 top-8 bottom-0 z-0 bg-[radial-gradient(ellipse_66%_82%_at_50%_58%,rgba(165,42,69,0.34)_0%,rgba(38,8,15,0.52)_44%,transparent_76%)] opacity-35 dark:opacity-100"
      />

      {/* Hero-Edge Floating Burgundy Floral Silhouettes */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 180 280"
        fill="none"
        animate={prefersReducedMotion ? undefined : { y: [0, -9, 0], rotate: [0, 1.2, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-24 -left-16 z-0 hidden h-64 w-44 opacity-25 dark:opacity-55 md:block"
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

      <motion.svg
        aria-hidden="true"
        viewBox="0 0 180 280"
        fill="none"
        animate={prefersReducedMotion ? undefined : { y: [0, 9, 0], rotate: [0, -1.2, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="pointer-events-none absolute top-28 -right-16 z-0 hidden h-64 w-44 opacity-25 dark:opacity-55 md:block"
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

      {/* Enormous Champagne-Cream PORTFOLIO Serif Heading with Smooth Letter Reveals */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { x: mastheadShiftX, y: mastheadScrollY }
        }
        className="relative z-10 overflow-hidden pb-3"
      >
        <h1
          id="hero-portfolio-title"
          className="font-display w-full origin-top scale-y-[1.16] text-center text-[clamp(2.55rem,14.2vw,11.5rem)] leading-[0.82] font-semibold tracking-[-0.025em] text-[var(--text-primary)] uppercase drop-shadow-[0_14px_38px_rgba(0,0,0,0.45)] select-none"
        >
          <span className="sr-only">Portfolio</span>
          <span aria-hidden="true" className="inline-flex w-full justify-center">
            {PORTFOLIO_LETTERS.map((letter, idx) => (
              <motion.span
                key={`${letter}-${idx}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.042,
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

      {/* Center Portrait & Flanking Editorial Columns */}
      <div className="relative grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-4">
        {/* CENTER PORTRAIT (Multi-layer 3D Depth Plane, Zero Facial Distortion) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 26, scale: 1.03 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.15, delay: 0.16, ease: EDITORIAL_EASE }}
          style={
            prefersReducedMotion
              ? undefined
              : {
                  y: portraitScrollY,
                  perspective: 1200,
                }
          }
          className="relative z-20 -mt-5 flex items-end justify-center sm:-mt-10 lg:order-2 lg:col-span-4 lg:-mt-40 xl:-mt-48"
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
            className="relative aspect-[3/4] w-[245px] shrink-0 sm:w-[300px] lg:w-[365px] xl:w-[395px]"
          >
            {/* Mid-ground Volumetric Burgundy Rim-Light Halo */}
            <motion.div
              aria-hidden="true"
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: rimGlowShiftX, y: rimGlowShiftY }
              }
              className="pointer-events-none absolute inset-x-2 top-4 bottom-2 rounded-full bg-[radial-gradient(circle_at_54%_42%,rgba(198,59,89,0.46)_0%,rgba(165,42,69,0.3)_38%,rgba(38,8,15,0.2)_62%,transparent_80%)] blur-2xl"
            />

            {!portraitFailed ? (
              <div className="relative h-full w-full overflow-hidden rounded-t-[180px] border border-[var(--border-strong)] shadow-[0_24px_54px_rgba(0,0,0,0.42)] dark:rounded-none dark:border-transparent dark:shadow-[0_32px_68px_rgba(0,0,0,0.88)] dark:hero-portrait-mask">
                <img
                  src={PROFILE.portraitUrl}
                  alt={`${PROFILE.name} — editorial black-blazer studio portrait`}
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setPortraitFailed(true)}
                  className="h-full w-full object-cover object-top"
                />

                {/* Foreground Studio Key & Crimson Reflection Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_30%,rgba(198,59,89,0.18),transparent_48%),radial-gradient(circle_at_30%_22%,rgba(232,209,188,0.09),transparent_52%)]"
                />

                {/* Seamless lower blend into the EditorialFrame top hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--bg-canvas)] via-[var(--bg-canvas)]/50 to-transparent dark:h-24"
                />
              </div>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-t-[180px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 text-center">
                <TusarMonogram className="h-12 w-12 text-[var(--accent-crimson)]" />
                <p className="font-display text-lg tracking-[0.08em] text-[var(--text-primary)] uppercase">
                  {PROFILE.name}
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>

        {/* LEFT CONTENT: Personal Info, Availability CTA, Red Cursive Tagline */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.28, ease: EDITORIAL_EASE }}
          className="relative z-20 flex flex-col items-start justify-end gap-4 pb-2 lg:order-1 lg:col-span-4 lg:pt-12 lg:pb-8"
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
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.36, ease: EDITORIAL_EASE }}
          className="relative z-20 flex flex-col justify-between gap-7 pb-8 lg:order-3 lg:col-span-4 lg:items-end lg:pt-14 lg:pb-8 lg:text-right"
        >
          <p className="max-w-[295px] text-xs leading-[1.68] text-[var(--text-muted)] sm:text-[13px]">
            &ldquo;{PROFILE.heroBio}&rdquo;
          </p>

          <div className="inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.14em] text-[var(--text-muted)] uppercase sm:text-[11px]">
            <span className="max-w-[210px] leading-snug lg:text-right">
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
