import { useEffect, useId, useRef, useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import portraitCutout from '@/src/assets/images/tusar_hero_cutout.webp';
import portraitCutoutSm from '@/src/assets/images/tusar_hero_cutout_sm.webp';
import { TusarMonogram } from '@/src/components/decor/EditorialMarks';
import { MagneticAnchor } from '@/src/components/motion/InteractionSystem';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';
import { ensureScrollTrigger } from '@/src/components/motion/ScrollChoreography';
import { PROFILE } from '@/src/data/profile';
import { usePerformanceProfile } from '@/src/hooks/usePerformanceProfile';

const FIRST_NAME_CHARS = 'TUSAR'.split('');
const LAST_NAME_CHARS = 'MALLICK'.split('');

const ROTATING_STATEMENTS = [
  'I BUILD DIGITAL EXPERIENCES.',
  'I EXPLORE EMERGING TECHNOLOGIES.',
  'I TURN IDEAS INTO PRODUCTS.',
] as const;

const ROTATION_INTERVAL_MS = 3400;

export function HeroSection({ ready = true }: { ready?: boolean }) {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [statementIndex, setStatementIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const grainFilterId = useId().replace(/:/g, '');
  const prefersReducedMotion = useReducedMotion();
  const { allowAmbientMotion, allowRichEffects } = usePerformanceProfile();
  const disableContinuous = Boolean(prefersReducedMotion) || !allowAmbientMotion;

  // Dynamic rotating statement line (paused automatically under reduced motion)
  useEffect(() => {
    if (!ready || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setStatementIndex((prev) => (prev + 1) % ROTATING_STATEMENTS.length);
    }, ROTATION_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [ready, prefersReducedMotion]);

  // GSAP ScrollTrigger scrub depth on dedicated outer wrappers (keeps Motion parallax conflict-free)
  useEffect(() => {
    ensureScrollTrigger();
    const el = heroRef.current;
    if (!el || prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      tl.to('[data-hero-scroll-first]', { y: -28, x: -18, opacity: 0.5, ease: 'none' }, 0)
        .to('[data-hero-scroll-last]', { y: 24, x: 18, opacity: 0.45, ease: 'none' }, 0)
        .to('[data-hero-scroll-portrait]', { y: -34, scale: 1.03, ease: 'none' }, 0)
        .to('[data-hero-scroll-glow]', { y: 40, scale: 1.08, opacity: 0.4, ease: 'none' }, 0)
        .to('[data-hero-scroll-meta]', { y: 20, opacity: 0.55, ease: 'none' }, 0);
    });

    mm.add('(max-width: 1023px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.65,
        },
      });

      tl.to('[data-hero-scroll-first]', { y: -14, opacity: 0.65, ease: 'none' }, 0)
        .to('[data-hero-scroll-last]', { y: 12, opacity: 0.6, ease: 'none' }, 0)
        .to('[data-hero-scroll-portrait]', { y: -18, ease: 'none' }, 0);
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  // Subtle pointer-responsive parallax (desktop fine pointers only)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 95, damping: 26, mass: 0.75 });
  const springY = useSpring(pointerY, { stiffness: 95, damping: 26, mass: 0.75 });

  const firstShiftX = useTransform(springX, [-0.5, 0.5], [10, -10]);
  const firstShiftY = useTransform(springY, [-0.5, 0.5], [5, -5]);
  const lastShiftX = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const lastShiftY = useTransform(springY, [-0.5, 0.5], [-4, 4]);

  const portraitShiftX = useTransform(springX, [-0.5, 0.5], [-7, 7]);
  const portraitShiftY = useTransform(springY, [-0.5, 0.5], [-5, 5]);
  const portraitRotateY = useTransform(springX, [-0.5, 0.5], [-1.8, 1.8]);
  const portraitRotateX = useTransform(springY, [-0.5, 0.5], [1.4, -1.4]);

  const glowShiftX = useTransform(springX, [-0.5, 0.5], [22, -22]);
  const glowShiftY = useTransform(springY, [-0.5, 0.5], [16, -16]);

  const handlePointerMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !allowRichEffects || !heroRef.current) return;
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

  const scrollToSection = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const activeStatement = prefersReducedMotion
    ? ROTATING_STATEMENTS[0]
    : ROTATING_STATEMENTS[statementIndex];

  return (
    <section
      ref={heroRef}
      id="home"
      aria-labelledby="hero-signature-name"
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative flex min-h-[calc(100svh-80px)] flex-col justify-between pt-5 pb-6 sm:pt-7 sm:pb-8 lg:min-h-[min(calc(100svh-76px),820px)] lg:pt-8 lg:pb-8"
    >
      {/* FULL-BLEED CHARCOAL, FOREST GREEN & CHAMPAGNE ATMOSPHERIC STAGE (scoped solely to Hero) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 bottom-0 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden bg-[#F1EFE9] dark:bg-[#0D100F]"
      >
        {/* Subtle tonal charcoal gradient depth */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_75%_at_50%_0%,rgba(232,213,183,0.45)_0%,rgba(241,239,233,0.92)_62%,#F1EFE9_100%)] dark:bg-[linear-gradient(180deg,#0A0D0C_0%,#101412_48%,#0B0E0D_82%,#080505_100%)]" />

        {/* Muted forest green & warm champagne ambient studio illumination */}
        <div data-hero-scroll-glow className="absolute inset-0">
          <motion.div
            style={
              prefersReducedMotion || !allowRichEffects
                ? undefined
                : { x: glowShiftX, y: glowShiftY }
            }
            animate={
              disableContinuous
                ? undefined
                : { opacity: [0.85, 1, 0.85], scale: [1, 1.045, 1] }
            }
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-full"
          >
            {/* Primary muted forest green halo behind portrait */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_62%_at_50%_46%,rgba(46,92,72,0.16)_0%,rgba(34,68,54,0.08)_44%,transparent_76%)] dark:bg-[radial-gradient(ellipse_50%_64%_at_50%_45%,rgba(53,99,79,0.34)_0%,rgba(27,54,43,0.22)_40%,transparent_74%)]" />
            {/* Secondary warm champagne rim lighting echoing portrait highlights */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_38%_42%_at_64%_26%,rgba(201,171,126,0.18)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_38%_44%_at_62%_28%,rgba(232,213,183,0.16)_0%,rgba(191,158,108,0.05)_44%,transparent_72%)]" />
            {/* Deep subtle forest edge anchor bottom-left */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_44%_40%_at_16%_80%,rgba(42,78,63,0.1)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_46%_42%_at_16%_82%,rgba(36,68,54,0.28)_0%,transparent_72%)]" />
          </motion.div>
        </div>

        {/* Fine architectural hairline compass arc */}
        <svg
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-[0.14] dark:opacity-[0.16]"
          fill="none"
        >
          <circle
            cx="720"
            cy="390"
            r="340"
            stroke="currentColor"
            strokeWidth="0.7"
            className="text-[#284C3D] dark:text-[#7AA38F]"
          />
          <circle
            cx="720"
            cy="390"
            r="480"
            stroke="currentColor"
            strokeWidth="0.5"
            strokeDasharray="3 8"
            className="text-[#8E7A5C] dark:text-[#E8D5B7]"
          />
        </svg>

        {/* Procedural subtle analog film grain texture (desktop high/balanced tiers only) */}
        {allowAmbientMotion && (
          <svg
            className="hidden h-full w-full opacity-[0.04] mix-blend-multiply sm:absolute sm:inset-0 sm:block dark:opacity-[0.055] dark:mix-blend-soft-light"
            xmlns="http://www.w3.org/2000/svg"
          >
            <filter id={`hero-grain-${grainFilterId}`}>
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.78"
                numOctaves="2"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect
              width="100%"
              height="100%"
              filter={`url(#hero-grain-${grainFilterId})`}
            />
          </svg>
        )}

        {/* Bottom seamless transition dissolve into the existing canvas */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#F6EFE9] dark:to-[#080505]" />
      </div>

      {/* TOP EDITORIAL STRIP: Animated Availability Indicator & Location */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
        transition={{ duration: 0.75, delay: ready ? 0.08 : 0, ease: EDITORIAL_EASE }}
        className="relative z-30 flex flex-wrap items-center justify-between gap-3 border-b border-[#1E3B2F]/15 pb-3.5 dark:border-[#E8D5B7]/14"
      >
        {/* Small animated availability/status indicator */}
        <a
          href="#contact"
          onClick={(e) => scrollToSection(e, 'contact')}
          className="group inline-flex min-h-[36px] items-center gap-2.5 text-[11px] font-medium tracking-[0.18em] text-[#1D352B] uppercase transition-colors duration-200 hover:text-[#0E1110] dark:text-[#D8E2DC] dark:hover:text-[#F5E8D3]"
        >
          <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
            {!prefersReducedMotion && (
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 2.25], opacity: [0.65, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
                className="absolute inset-0 rounded-full bg-[#3D725B] dark:bg-[#7BB39A]"
              />
            )}
            <span
              aria-hidden="true"
              className="relative h-2 w-2 rounded-full bg-[#2F614C] shadow-[0_0_8px_rgba(61,114,91,0.5)] dark:bg-[#7BB39A] dark:shadow-[0_0_10px_rgba(123,179,154,0.65)]"
            />
          </span>
          <span>{PROFILE.availabilityLabel}</span>
          <span
            aria-hidden="true"
            className="hidden h-px w-5 bg-[#2F614C]/40 transition-all duration-200 group-hover:w-8 group-hover:bg-[#E8D5B7] sm:inline-block dark:bg-[#7BB39A]/45"
          />
        </a>

        <p className="font-mono-label text-[10.5px] tracking-[0.18em] text-[#4A5952] uppercase dark:text-[#9CA8A1]">
          {PROFILE.location}
        </p>
      </motion.div>

      {/* CENTERPIECE: Monumental TUSAR MALLICK Typography + Overlapping Cutout Portrait */}
      <div className="relative flex flex-1 flex-col items-center justify-center py-6 sm:py-8 lg:py-10">
        {/* Background-to-Midground Oversized Typography Stage */}
        <h1
          id="hero-signature-name"
          className="relative z-10 flex w-full flex-col items-center justify-center select-none"
        >
          <span className="sr-only">Tusar Mallick</span>

          {/* Row 1: TUSAR */}
          <span
            data-hero-scroll-first
            aria-hidden="true"
            className="block w-full overflow-visible text-center lg:-mb-[0.1em] lg:pr-[10%]"
          >
            <motion.span
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: firstShiftX, y: firstShiftY }
              }
              className="font-editorial-serif inline-flex items-baseline justify-center text-[clamp(3.9rem,17.8vw,13.6rem)] leading-[0.82] font-semibold tracking-[0.04em] uppercase"
            >
              {FIRST_NAME_CHARS.map((char, idx) => (
                <span
                  key={`first-${idx}`}
                  className="inline-block overflow-hidden py-[0.04em]"
                >
                  <motion.span
                    initial={
                      prefersReducedMotion
                        ? false
                        : { y: '108%', opacity: 0 }
                    }
                    animate={
                      ready
                        ? { y: '0%', opacity: 1 }
                        : { y: '108%', opacity: 0 }
                    }
                    transition={{
                      duration: 0.92,
                      delay: ready ? 0.14 + idx * 0.055 : 0,
                      ease: EDITORIAL_EASE,
                    }}
                    className="inline-block bg-[linear-gradient(180deg,#141B18_0%,#243B31_100%)] bg-clip-text text-transparent dark:bg-[linear-gradient(180deg,#FBF3E6_0%,#E8D5B7_58%,#B89E77_100%)] dark:drop-shadow-[0_14px_34px_rgba(0,0,0,0.58)]"
                  >
                    {char}
                  </motion.span>
                </span>
              ))}
            </motion.span>
          </span>

          {/* Row 2: MALLICK (editorial italic contrast for unmistakable bespoke character) */}
          <span
            data-hero-scroll-last
            aria-hidden="true"
            className="mt-1 block w-full overflow-visible text-center sm:mt-0 lg:pl-[4%]"
          >
            <motion.span
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: lastShiftX, y: lastShiftY }
              }
              className="font-editorial-serif inline-flex items-baseline justify-center text-[clamp(3.55rem,14.6vw,11.6rem)] leading-[0.84] font-semibold italic tracking-[0.015em] uppercase"
            >
              {LAST_NAME_CHARS.map((char, idx) => (
                <span
                  key={`last-${idx}`}
                  className="inline-block overflow-hidden px-[0.018em] py-[0.04em]"
                >
                  <motion.span
                    initial={
                      prefersReducedMotion
                        ? false
                        : { y: '108%', opacity: 0 }
                    }
                    animate={
                      ready
                        ? { y: '0%', opacity: 1 }
                        : { y: '108%', opacity: 0 }
                    }
                    transition={{
                      duration: 0.96,
                      delay: ready ? 0.34 + idx * 0.048 : 0,
                      ease: EDITORIAL_EASE,
                    }}
                    className="inline-block bg-[linear-gradient(180deg,#254638_0%,#131A17_100%)] bg-clip-text text-transparent dark:bg-[linear-gradient(180deg,#F5E8D3_0%,#D2BA94_55%,#6E9683_125%)] dark:drop-shadow-[0_18px_38px_rgba(0,0,0,0.68)]"
                  >
                    {char}
                  </motion.span>
                </span>
              ))}
            </motion.span>
          </span>
        </h1>

        {/* FOREGROUND LAYER: Existing Cutout Portrait Overlapping the Monumental Name */}
        <div className="pointer-events-none relative z-20 -mt-12 flex justify-center sm:-mt-20 md:-mt-24 lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2">
          <div data-hero-scroll-portrait>
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 36, scale: 1.035 }
              }
              animate={
                ready
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 36, scale: 1.035 }
              }
              transition={{
                duration: 1.15,
                delay: ready ? 0.28 : 0,
                ease: EDITORIAL_EASE,
              }}
              style={prefersReducedMotion ? undefined : { perspective: 1200 }}
            >
              {/* Subtle floating vertical breath (skipped in low-power mode) */}
              <motion.div
                animate={disableContinuous ? undefined : { y: [0, -7, 0] }}
                transition={{
                  duration: 7.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                {/* Cursor-responsive ultra-subtle 3D parallax */}
                <motion.div
                  style={
                    prefersReducedMotion || !allowRichEffects
                      ? undefined
                      : {
                          x: portraitShiftX,
                          y: portraitShiftY,
                          rotateX: portraitRotateX,
                          rotateY: portraitRotateY,
                          transformStyle: 'preserve-3d',
                        }
                  }
                  className="relative w-[245px] shrink-0 sm:w-[305px] md:w-[345px] lg:w-[375px] xl:w-[415px]"
                >
                  {/* Subtle forest-green backlit contour behind the portrait shoulders */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-[12%] bottom-[4%] -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,105,83,0.2)_0%,transparent_68%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(78,136,110,0.26)_0%,rgba(232,213,183,0.08)_42%,transparent_72%)]"
                  />

                  {!portraitFailed ? (
                    <img
                      src={portraitCutout}
                      srcSet={`${portraitCutoutSm} 520w, ${portraitCutout} 896w`}
                      sizes="(max-width: 639px) 245px, (max-width: 767px) 305px, (max-width: 1023px) 345px, (max-width: 1279px) 375px, 415px"
                      width={896}
                      height={1055}
                      alt={`${PROFILE.name} — editorial studio portrait`}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      fetchPriority="high"
                      decoding="sync"
                      onError={() => setPortraitFailed(true)}
                      className="hero-cutout-bottom-fade block h-auto w-full select-none drop-shadow-[0_18px_36px_rgba(14,17,16,0.25)] dark:drop-shadow-[0_22px_46px_rgba(0,0,0,0.75)]"
                    />
                  ) : (
                    <div className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-3 p-6 text-center">
                      <TusarMonogram className="h-12 w-12 text-[#2F614C] dark:text-[#E8D5B7]" />
                      <p className="font-editorial-serif text-xl tracking-[0.08em] text-[#141A17] uppercase dark:text-[#E8D5B7]">
                        {PROFILE.name}
                      </p>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* LOWER EDITORIAL INFORMATION, ROTATING STATEMENT & PREMIUM CTAS */}
      <div
        data-hero-scroll-meta
        className="relative z-30 flex flex-col gap-6 border-t border-[#1E3B2F]/15 pt-5 dark:border-[#E8D5B7]/14 lg:flex-row lg:items-end lg:justify-between lg:gap-8 lg:pt-6"
      >
        {/* Left: Introduction & Dynamic Rotating Text Line */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.8, delay: ready ? 0.46 : 0, ease: EDITORIAL_EASE }}
          className="max-w-xl space-y-2.5"
        >
          <p className="font-sans-ui text-[13px] font-medium tracking-[0.04em] text-[#283630] sm:text-[14px] dark:text-[#C9D1CC]">
            B.Tech Undergraduate{' '}
            <span aria-hidden="true" className="mx-1.5 text-[#3B6D57] dark:text-[#7BB39A]">
              |
            </span>{' '}
            Aspiring Software Developer{' '}
            <span aria-hidden="true" className="mx-1.5 text-[#3B6D57] dark:text-[#7BB39A]">
              |
            </span>{' '}
            AI Explorer
          </p>

          {/* Dynamic Rotating Text Line */}
          <div className="flex flex-col gap-2">
            <div className="relative h-[1.55em] overflow-hidden text-[15px] sm:text-[17px]">
              <span className="sr-only">
                {ROTATING_STATEMENTS.join(' ')}
              </span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={activeStatement}
                  aria-hidden="true"
                  initial={
                    prefersReducedMotion
                      ? false
                      : { y: '100%', opacity: 0 }
                  }
                  animate={{ y: '0%', opacity: 1 }}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : { y: '-100%', opacity: 0 }
                  }
                  transition={{ duration: 0.52, ease: EDITORIAL_EASE }}
                  className="font-mono-label font-medium tracking-[0.14em] text-[#1D3E30] uppercase dark:text-[#E8D5B7]"
                >
                  {activeStatement}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Minimal interactive cadence indicator bars */}
            {!prefersReducedMotion && (
              <div
                role="group"
                aria-label="Statement highlights"
                className="flex items-center gap-2"
              >
                {ROTATING_STATEMENTS.map((line, idx) => {
                  const isActive = idx === statementIndex;
                  return (
                    <button
                      key={line}
                      type="button"
                      aria-pressed={isActive}
                      aria-label={line}
                      onClick={() => setStatementIndex(idx)}
                      className="group flex min-h-[28px] items-center py-2 cursor-pointer"
                    >
                      <span
                        className={`block h-[2px] rounded-full transition-all duration-300 ${
                          isActive
                            ? 'w-8 bg-[#2C5A46] dark:bg-[#E8D5B7]'
                            : 'w-3 bg-[#2C5A46]/25 group-hover:w-5 group-hover:bg-[#2C5A46]/60 dark:bg-[#E8D5B7]/25 dark:group-hover:bg-[#E8D5B7]/60'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>

        {/* Right: Two Premium CTA Buttons */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.8, delay: ready ? 0.54 : 0, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center gap-3 sm:gap-4"
        >
          {/* Primary CTA: EXPLORE MY WORK */}
          <MagneticAnchor
            href="#projects"
            onClick={(e) => scrollToSection(e, 'projects')}
            className="group relative inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2.5 overflow-hidden rounded-[2px] bg-[#1C3A2E] px-6 py-3 text-[11px] font-semibold tracking-[0.18em] text-[#F5EDE0] uppercase whitespace-nowrap shadow-[0_10px_28px_-10px_rgba(28,58,46,0.45)] transition-colors duration-200 hover:bg-[#163025] hover:shadow-[0_14px_34px_-10px_rgba(28,58,46,0.55)] dark:bg-[#E8D5B7] dark:text-[#0E1110] dark:shadow-[0_12px_30px_-10px_rgba(232,213,183,0.28)] dark:hover:bg-[#F3E4CB] dark:hover:shadow-[0_16px_38px_-10px_rgba(232,213,183,0.38)]"
          >
            {/* Subtle sheen glide on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-[360%]"
            />
            <span className="relative">Explore My Work</span>
            <ArrowRight
              aria-hidden="true"
              className="relative h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
            />
          </MagneticAnchor>

          {/* Secondary CTA: LET'S CONNECT */}
          <MagneticAnchor
            href="#contact"
            onClick={(e) => scrollToSection(e, 'contact')}
            className="group relative inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2.5 overflow-hidden rounded-[2px] border border-[#1C3A2E]/35 bg-transparent px-6 py-3 text-[11px] font-semibold tracking-[0.18em] text-[#17261F] uppercase whitespace-nowrap transition-colors duration-200 hover:border-[#1C3A2E] hover:bg-[#1C3A2E]/8 dark:border-[#E8D5B7]/35 dark:bg-[#131816]/55 dark:text-[#EFE2CE] dark:backdrop-blur-xs dark:hover:border-[#7BB39A] dark:hover:bg-[#213B30]/60 dark:hover:text-[#FBF3E6]"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 text-[#2B5945] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#86BEA5]"
            />
          </MagneticAnchor>
        </motion.div>
      </div>

      {/* MINIMAL SCROLL-DOWN INDICATOR */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.9, delay: ready ? 0.72 : 0, ease: EDITORIAL_EASE }}
        className="relative z-30 mt-5 flex justify-center lg:mt-6"
      >
        <a
          href="#projects"
          onClick={(e) => scrollToSection(e, 'projects')}
          aria-label="Scroll to selected projects"
          className="group inline-flex min-h-[40px] items-center gap-3 text-[#3E5248] transition-colors duration-200 hover:text-[#17261F] dark:text-[#98A69E] dark:hover:text-[#E8D5B7]"
        >
          <span className="font-mono-label text-[10px] tracking-[0.24em] uppercase">
            Scroll
          </span>
          <span
            aria-hidden="true"
            className="relative h-7 w-px overflow-hidden bg-[#1C3A2E]/20 dark:bg-[#E8D5B7]/22"
          >
            {!prefersReducedMotion && (
              <motion.span
                animate={{ y: ['-100%', '220%'] }}
                transition={{
                  duration: 2.1,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="block h-3.5 w-full bg-gradient-to-b from-transparent via-[#2C5A46] to-transparent dark:via-[#E8D5B7]"
              />
            )}
          </span>
          <ArrowDown
            aria-hidden="true"
            className="h-3 w-3 transition-transform duration-200 group-hover:translate-y-0.5"
          />
        </a>
      </motion.div>
    </section>
  );
}
