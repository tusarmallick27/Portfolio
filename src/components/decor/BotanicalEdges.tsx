import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'motion/react';
import { ensureScrollTrigger } from '@/src/components/motion/ScrollChoreography';
import { usePerformanceProfile } from '@/src/hooks/usePerformanceProfile';

interface ParticleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  driftY: number;
  driftX: number;
}

const LUXURY_PARTICLES: ParticleSpec[] = [
  { id: 1, left: '12%', top: '18%', size: 2.5, duration: 11, delay: 0, driftY: -26, driftX: 10 },
  { id: 2, left: '24%', top: '34%', size: 2, duration: 14, delay: 1.4, driftY: -22, driftX: -8 },
  { id: 3, left: '38%', top: '14%', size: 3, duration: 13, delay: 0.7, driftY: -30, driftX: 12 },
  { id: 4, left: '64%', top: '20%', size: 2, duration: 12, delay: 2.1, driftY: -24, driftX: -12 },
  { id: 5, left: '78%', top: '36%', size: 2.5, duration: 15, delay: 0.4, driftY: -28, driftX: 8 },
  { id: 6, left: '88%', top: '22%', size: 2, duration: 11.5, delay: 1.8, driftY: -20, driftX: -10 },
  { id: 7, left: '18%', top: '62%', size: 2.5, duration: 13.5, delay: 2.6, driftY: -25, driftX: 9 },
  { id: 8, left: '82%', top: '68%', size: 2, duration: 14.5, delay: 1.1, driftY: -24, driftX: -9 },
  { id: 9, left: '48%', top: '78%', size: 2.5, duration: 16, delay: 0.9, driftY: -22, driftX: 6 },
  { id: 10, left: '72%', top: '86%', size: 2, duration: 12.5, delay: 2.4, driftY: -20, driftX: -7 },
];

export function BotanicalEdges() {
  const prefersReducedMotion = useReducedMotion();
  const { tier, allowAmbientMotion, allowRichEffects } = usePerformanceProfile();
  const rootRef = useRef<HTMLDivElement>(null);
  const disableMotion = Boolean(prefersReducedMotion) || !allowAmbientMotion;
  const visibleParticles =
    tier === 'high'
      ? LUXURY_PARTICLES
      : tier === 'balanced'
        ? LUXURY_PARTICLES.slice(0, 5)
        : [];

  useEffect(() => {
    ensureScrollTrigger();
    const el = rootRef.current;
    if (!el || prefersReducedMotion || !allowAmbientMotion) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const leftFloral = el.querySelector<HTMLElement>('[data-floral-left]');
      const rightFloral = el.querySelector<HTMLElement>('[data-floral-right]');
      const bottomFlorals = el.querySelectorAll<HTMLElement>('[data-floral-bottom]');

      if (leftFloral) {
        gsap.to(leftFloral, {
          y: -90,
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.4,
          },
        });
      }

      if (rightFloral) {
        gsap.to(rightFloral, {
          y: 80,
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.5,
          },
        });
      }

      if (bottomFlorals.length > 0) {
        gsap.to(bottomFlorals, {
          y: -45,
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.2,
          },
        });
      }
    });

    return () => {
      mm.revert();
      ScrollTrigger.refresh();
    };
  }, [prefersReducedMotion, allowAmbientMotion]);

  return (
    <div
      ref={rootRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Layer 1: Slow-drifting deep burgundy atmospheric gradient */}
      <motion.div
        animate={
          disableMotion
            ? undefined
            : {
                opacity: [0.84, 1, 0.84],
                scale: [1, 1.045, 1],
                y: [0, 14, 0],
              }
        }
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="editorial-wine-glow absolute -top-24 left-1/2 h-[740px] w-[1220px] -translate-x-1/2"
      />

      {/* Layer 2: Soft red atmospheric side lighting (pure radial falloff, zero blur filter) */}
      {allowRichEffects && (
        <>
          <motion.div
            animate={
              disableMotion
                ? undefined
                : { opacity: [0.65, 1, 0.65], y: [0, -18, 0] }
            }
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-[40%] -left-56 hidden h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(165,42,69,0.14)_0%,rgba(38,8,15,0.06)_42%,transparent_70%)] dark:lg:block"
          />
          <motion.div
            animate={
              disableMotion
                ? undefined
                : { opacity: [0.65, 1, 0.65], y: [0, 18, 0] }
            }
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="pointer-events-none absolute top-[50%] -right-56 hidden h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(165,42,69,0.14)_0%,rgba(38,8,15,0.06)_42%,transparent_70%)] dark:lg:block"
          />
        </>
      )}

      {/* Layer 3: Device-adaptive champagne & crimson micro-particles (GPU-composited) */}
      {visibleParticles.length > 0 && (
        <div className="hidden sm:block">
          {visibleParticles.map((p) => (
            <motion.span
              key={p.id}
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [0, p.driftY, 0],
                x: [0, p.driftX, 0],
                opacity: [0.08, 0.42, 0.08],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-[radial-gradient(circle,#E8D1BC_0%,#A52A45_70%,transparent_100%)]"
            />
          ))}
        </div>
      )}

      {/* Layer 4: Left-edge velvet crimson floral cluster */}
      <div data-floral-left className="absolute inset-0">
        <motion.svg
          viewBox="0 0 260 520"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          animate={
            disableMotion
              ? undefined
              : { y: [0, -12, 0], rotate: [0, 1.5, 0] }
          }
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[15%] -left-24 h-[350px] w-[175px] opacity-15 dark:opacity-35 sm:-left-20 sm:h-[410px] sm:w-[205px] md:opacity-20 dark:md:opacity-50 xl:left-0 xl:h-[460px] xl:w-[230px] xl:opacity-25 dark:xl:opacity-65"
        >
        <defs>
          <radialGradient id="petal-left-1" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#A52A45" stopOpacity="0.92" />
            <stop offset="60%" stopColor="#26080F" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#080505" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="petal-left-2" cx="40%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#C63B59" stopOpacity="0.72" />
            <stop offset="68%" stopColor="#26080F" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#080505" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M-10 175C45 145 108 168 122 214C135 256 96 305 32 308C-24 310 -35 202 -10 175Z"
          fill="url(#petal-left-1)"
        />
        <path
          d="M14 128C68 112 118 148 112 192C106 236 46 250 4 218C-26 196 -26 140 14 128Z"
          fill="url(#petal-left-2)"
        />
        <path
          d="M-4 248C56 236 116 270 112 318C108 366 38 394 -12 356C-44 332 -36 256 -4 248Z"
          fill="url(#petal-left-1)"
        />
        <path
          d="M28 210C74 198 110 226 104 264C98 302 44 316 14 288C-10 266 -4 220 28 210Z"
          fill="url(#petal-left-2)"
        />
        <path
          d="M12 330C54 328 84 360 72 396C60 432 8 442 -16 408C-36 380 -18 332 12 330Z"
          fill="url(#petal-left-2)"
        />
      </motion.svg>
      </div>

      {/* Layer 4: Right-edge velvet crimson floral cluster */}
      <div data-floral-right className="absolute inset-0">
      <motion.svg
        viewBox="0 0 260 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={
          disableMotion
            ? undefined
            : { y: [0, 12, 0], rotate: [0, -1.5, 0] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute top-[17%] -right-24 h-[350px] w-[175px] opacity-15 dark:opacity-35 sm:-right-20 sm:h-[410px] sm:w-[205px] md:opacity-20 dark:md:opacity-50 xl:right-0 xl:h-[460px] xl:w-[230px] xl:opacity-25 dark:xl:opacity-65"
      >
        <defs>
          <radialGradient id="petal-right-1" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#A52A45" stopOpacity="0.92" />
            <stop offset="60%" stopColor="#26080F" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#080505" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="petal-right-2" cx="60%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#C63B59" stopOpacity="0.72" />
            <stop offset="68%" stopColor="#26080F" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#080505" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M270 175C215 145 152 168 138 214C125 256 164 305 228 308C284 310 295 202 270 175Z"
          fill="url(#petal-right-1)"
        />
        <path
          d="M246 128C192 112 142 148 148 192C154 236 214 250 256 218C286 196 286 140 246 128Z"
          fill="url(#petal-right-2)"
        />
        <path
          d="M264 248C204 236 144 270 148 318C152 366 222 394 272 356C304 332 296 256 264 248Z"
          fill="url(#petal-right-1)"
        />
        <path
          d="M232 210C186 198 150 226 156 264C162 302 216 316 246 288C270 266 264 220 232 210Z"
          fill="url(#petal-right-2)"
        />
      </motion.svg>
      </div>

      {/* Bottom-left subtle burgundy petal */}
      <div data-floral-bottom className="absolute inset-0">
      <motion.svg
        viewBox="0 0 220 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={disableMotion ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        className="absolute bottom-0 -left-14 h-[190px] w-[160px] opacity-15 dark:opacity-30 md:opacity-20 dark:md:opacity-40 xl:left-0 xl:h-[240px] xl:w-[200px] xl:opacity-25 dark:xl:opacity-55"
      >
        <defs>
          <radialGradient id="petal-bottom-left" cx="45%" cy="60%" r="60%">
            <stop offset="0%" stopColor="#A52A45" stopOpacity="0.85" />
            <stop offset="68%" stopColor="#26080F" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#080505" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M-15 110C48 92 112 132 106 188C100 244 28 272 -24 236C-58 212 -52 122 -15 110Z"
          fill="url(#petal-bottom-left)"
        />
      </motion.svg>

      {/* Bottom-right subtle burgundy petal */}
      <motion.svg
        viewBox="0 0 220 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={disableMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute right-0 bottom-0 h-[190px] w-[160px] opacity-15 dark:opacity-30 md:opacity-20 dark:md:opacity-40 xl:h-[240px] xl:w-[200px] xl:opacity-25 dark:xl:opacity-55"
      >
        <defs>
          <radialGradient id="petal-bottom-right" cx="55%" cy="60%" r="60%">
            <stop offset="0%" stopColor="#A52A45" stopOpacity="0.85" />
            <stop offset="68%" stopColor="#26080F" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#080505" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M235 110C172 92 108 132 114 188C120 244 192 272 244 236C278 212 272 122 235 110Z"
          fill="url(#petal-bottom-right)"
        />
      </motion.svg>
      </div>
    </div>
  );
}
