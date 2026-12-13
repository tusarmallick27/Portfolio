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

export function HeroSection() {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Scroll-linked multi-plane parallax
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const mastheadScrollY = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const portraitScrollY = useTransform(scrollYProgress, [0, 1], [0, -14]);

  // Subtle pointer-driven 3D parallax & perspective tilt
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 120, damping: 22, mass: 0.6 });
  const springY = useSpring(pointerY, { stiffness: 120, damping: 22, mass: 0.6 });

  const portraitRotateY = useTransform(springX, [-0.5, 0.5], [-3, 3]);
  const portraitRotateX = useTransform(springY, [-0.5, 0.5], [2.4, -2.4]);
  const portraitShiftX = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const portraitShiftY = useTransform(springY, [-0.5, 0.5], [-5, 5]);

  const mastheadShiftX = useTransform(springX, [-0.5, 0.5], [5, -5]);
  const glowShiftX = useTransform(springX, [-0.5, 0.5], [12, -12]);
  const glowShiftY = useTransform(springY, [-0.5, 0.5], [10, -10]);

  const handlePointerMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !heroRef.current) return;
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
      className="relative overflow-x-clip pt-2 pb-0 sm:pt-4"
    >
      {/* Cinematic Burgundy Studio Backdrop */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { x: glowShiftX, y: glowShiftY }}
        className="pointer-events-none absolute inset-x-0 top-12 bottom-0 z-0 bg-[radial-gradient(ellipse_62%_78%_at_50%_58%,rgba(128,18,42,0.38)_0%,rgba(66,11,24,0.2)_48%,transparent_76%)] dark:opacity-100 opacity-35"
      />

      {/* Oversized Editorial Serif Masthead (Background Plane) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
        style={
          prefersReducedMotion
            ? undefined
            : { x: mastheadShiftX, y: mastheadScrollY }
        }
        className="relative z-10 overflow-hidden"
      >
        <h1
          id="hero-portfolio-title"
          className="font-display w-full origin-top scale-y-[1.14] text-center text-[clamp(2.65rem,13.6vw,10.5rem)] leading-[0.84] font-semibold tracking-[-0.03em] text-[var(--text-primary)] uppercase select-none"
        >
          Portfolio
        </h1>
      </motion.div>

      {/* Overlapping Portrait & Flanking Editorial Columns */}
      <div className="relative grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-4">
        {/* Center Portrait overlapping PORTFOLIO (Foreground 3D Parallax Plane) */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 1.035 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.14, ease: EDITORIAL_EASE }}
          style={
            prefersReducedMotion
              ? undefined
              : {
                  y: portraitScrollY,
                  perspective: 1100,
                }
          }
          className="relative z-20 -mt-4 flex justify-center sm:-mt-10 lg:order-2 lg:col-span-4 lg:-mt-36 xl:-mt-42"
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
            className="relative aspect-[3/4] w-[235px] sm:w-[285px] lg:w-[335px] xl:w-[360px]"
          >
            {/* Volumetric crimson studio rim-light behind portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3 top-6 bottom-2 rounded-full bg-[radial-gradient(circle,rgba(165,45,69,0.42)_0%,rgba(86,29,42,0.18)_50%,transparent_76%)] blur-2xl"
            />

            {!portraitFailed ? (
              <div className="relative h-full w-full overflow-hidden rounded-t-[160px] border border-[var(--border-strong)] shadow-[0_24px_48px_rgba(0,0,0,0.45)] dark:rounded-none dark:border-transparent dark:shadow-[0_28px_60px_rgba(0,0,0,0.8)] dark:hero-portrait-mask">
                <img
                  src={PROFILE.portraitUrl}
                  alt={`${PROFILE.name} — editorial studio portrait`}
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setPortraitFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
                {/* Subtle studio key-light & seamless bottom blend */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_36%_24%,rgba(233,211,192,0.08),transparent_55%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--bg-canvas)] via-[var(--bg-canvas)]/50 to-transparent dark:h-24"
                />
              </div>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-t-[160px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 text-center">
                <TusarMonogram className="h-12 w-12 text-[var(--accent-crimson)]" />
                <p className="font-display text-lg tracking-[0.08em] text-[var(--text-primary)] uppercase">
                  {PROFILE.name}
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>

        {/* Left Column: Personal Info, Availability CTA, Red Cursive Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24, ease: EDITORIAL_EASE }}
          className="relative z-20 flex flex-col items-start gap-4 pb-2 lg:order-1 lg:col-span-4 lg:pt-8 lg:pb-7"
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

          <p className="font-editorial-italic pt-1 text-2xl italic tracking-[0.015em] text-[var(--accent-crimson)] drop-shadow-[0_2px_12px_rgba(165,45,69,0.28)] sm:text-[28px]">
            {PROFILE.tagline.join(' • ')}
          </p>
        </motion.div>

        {/* Right Column: Introduction & Location */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34, ease: EDITORIAL_EASE }}
          className="relative z-20 flex flex-col justify-between gap-6 pb-8 lg:order-3 lg:col-span-4 lg:items-end lg:pt-8 lg:text-right"
        >
          <p className="max-w-[300px] text-xs leading-[1.65] text-[var(--text-muted)] sm:text-[13px]">
            {PROFILE.heroBio}
          </p>

          <div className="inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.14em] text-[var(--text-muted)] uppercase sm:text-[11px]">
            <span className="max-w-[200px] leading-snug lg:text-right">
              Based in {PROFILE.location}
            </span>
            <Globe
              className="h-5 w-5 shrink-0 text-[var(--text-primary)]/85"
              strokeWidth={1.35}
              aria-hidden="true"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
