import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'motion/react';
import { FourPointStar } from '@/src/components/decor/EditorialMarks';
import { TechIcon } from '@/src/components/decor/TechIcons';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';
import {
  AnimatedHairline,
  CHOREOGRAPHY,
  SplitWordsReveal,
  ensureScrollTrigger,
  prefersReducedMotion as checkReducedMotion,
} from '@/src/components/motion/ScrollChoreography';
import { TOOL_CATEGORIES, type ToolIconKey } from '@/src/data/about';

interface ToolVisualTheme {
  rimStyle: string;
  ambientGlow: string;
  sweepGradient: string;
  hoverShadowClass: string;
}

const TOOL_SHOWCASE_THEMES: Record<ToolIconKey, ToolVisualTheme> = {
  c: {
    rimStyle:
      'linear-gradient(135deg, rgba(92,107,192,0.34) 0%, rgba(165,42,69,0.22) 55%, rgba(92,107,192,0.16) 100%)',
    ambientGlow:
      'radial-gradient(circle at 18% 50%, rgba(92,107,192,0.16) 0%, transparent 68%)',
    sweepGradient:
      'linear-gradient(108deg, transparent 22%, rgba(165,180,252,0.18) 50%, transparent 78%)',
    hoverShadowClass: 'hover:shadow-[0_12px_26px_-10px_rgba(57,73,171,0.28)]',
  },
  cpp: {
    rimStyle:
      'linear-gradient(135deg, rgba(56,189,248,0.32) 0%, rgba(165,42,69,0.22) 55%, rgba(0,122,204,0.16) 100%)',
    ambientGlow:
      'radial-gradient(circle at 18% 50%, rgba(0,122,204,0.16) 0%, transparent 68%)',
    sweepGradient:
      'linear-gradient(108deg, transparent 22%, rgba(125,211,252,0.18) 50%, transparent 78%)',
    hoverShadowClass: 'hover:shadow-[0_12px_26px_-10px_rgba(0,102,184,0.28)]',
  },
  python: {
    rimStyle:
      'linear-gradient(135deg, rgba(251,191,36,0.32) 0%, rgba(55,118,171,0.26) 55%, rgba(251,191,36,0.16) 100%)',
    ambientGlow:
      'radial-gradient(circle at 18% 50%, rgba(251,191,36,0.14) 0%, rgba(55,118,171,0.09) 45%, transparent 72%)',
    sweepGradient:
      'linear-gradient(108deg, transparent 22%, rgba(253,230,138,0.18) 50%, transparent 78%)',
    hoverShadowClass: 'hover:shadow-[0_12px_26px_-10px_rgba(217,119,6,0.24)]',
  },
  java: {
    rimStyle:
      'linear-gradient(135deg, rgba(234,45,46,0.34) 0%, rgba(83,130,161,0.24) 55%, rgba(234,45,46,0.16) 100%)',
    ambientGlow:
      'radial-gradient(circle at 18% 50%, rgba(234,45,46,0.15) 0%, transparent 68%)',
    sweepGradient:
      'linear-gradient(108deg, transparent 22%, rgba(252,165,165,0.18) 50%, transparent 78%)',
    hoverShadowClass: 'hover:shadow-[0_12px_26px_-10px_rgba(220,38,38,0.24)]',
  },
  javascript: {
    rimStyle:
      'linear-gradient(135deg, rgba(234,179,8,0.34) 0%, rgba(165,42,69,0.24) 55%, rgba(234,179,8,0.16) 100%)',
    ambientGlow:
      'radial-gradient(circle at 18% 50%, rgba(234,179,8,0.14) 0%, transparent 68%)',
    sweepGradient:
      'linear-gradient(108deg, transparent 22%, rgba(254,240,138,0.18) 50%, transparent 78%)',
    hoverShadowClass: 'hover:shadow-[0_12px_26px_-10px_rgba(202,138,4,0.22)]',
  },
  html: {
    rimStyle:
      'linear-gradient(135deg, rgba(227,79,38,0.34) 0%, rgba(165,42,69,0.24) 55%, rgba(227,79,38,0.16) 100%)',
    ambientGlow:
      'radial-gradient(circle at 18% 50%, rgba(227,79,38,0.16) 0%, transparent 68%)',
    sweepGradient:
      'linear-gradient(108deg, transparent 22%, rgba(253,186,116,0.18) 50%, transparent 78%)',
    hoverShadowClass: 'hover:shadow-[0_12px_26px_-10px_rgba(227,79,38,0.26)]',
  },
  css: {
    rimStyle:
      'linear-gradient(135deg, rgba(56,189,248,0.34) 0%, rgba(21,114,182,0.22) 55%, rgba(56,189,248,0.16) 100%)',
    ambientGlow:
      'radial-gradient(circle at 18% 50%, rgba(56,189,248,0.14) 0%, transparent 68%)',
    sweepGradient:
      'linear-gradient(108deg, transparent 22%, rgba(186,230,253,0.18) 50%, transparent 78%)',
    hoverShadowClass: 'hover:shadow-[0_12px_26px_-10px_rgba(21,114,182,0.28)]',
  },
  react: {
    rimStyle:
      'linear-gradient(135deg, rgba(103,232,249,0.32) 0%, rgba(165,42,69,0.22) 55%, rgba(103,232,249,0.16) 100%)',
    ambientGlow:
      'radial-gradient(circle at 18% 50%, rgba(103,232,249,0.14) 0%, transparent 68%)',
    sweepGradient:
      'linear-gradient(108deg, transparent 22%, rgba(165,243,252,0.18) 50%, transparent 78%)',
    hoverShadowClass: 'hover:shadow-[0_12px_26px_-10px_rgba(8,145,178,0.26)]',
  },
  mysql: {
    rimStyle:
      'linear-gradient(135deg, rgba(56,189,248,0.32) 0%, rgba(242,145,17,0.22) 55%, rgba(0,117,143,0.18) 100%)',
    ambientGlow:
      'radial-gradient(circle at 18% 50%, rgba(0,166,206,0.14) 0%, rgba(242,145,17,0.08) 48%, transparent 72%)',
    sweepGradient:
      'linear-gradient(108deg, transparent 22%, rgba(186,230,253,0.18) 50%, transparent 78%)',
    hoverShadowClass: 'hover:shadow-[0_12px_26px_-10px_rgba(0,117,143,0.28)]',
  },
  supabase: {
    rimStyle:
      'linear-gradient(135deg, rgba(62,207,142,0.34) 0%, rgba(16,185,129,0.2) 55%, rgba(62,207,142,0.16) 100%)',
    ambientGlow:
      'radial-gradient(circle at 18% 50%, rgba(62,207,142,0.15) 0%, transparent 68%)',
    sweepGradient:
      'linear-gradient(108deg, transparent 22%, rgba(167,243,208,0.18) 50%, transparent 78%)',
    hoverShadowClass: 'hover:shadow-[0_12px_26px_-10px_rgba(16,185,129,0.26)]',
  },
  git: {
    rimStyle:
      'linear-gradient(135deg, rgba(240,80,50,0.34) 0%, rgba(165,42,69,0.24) 55%, rgba(240,80,50,0.16) 100%)',
    ambientGlow:
      'radial-gradient(circle at 18% 50%, rgba(240,80,50,0.16) 0%, transparent 68%)',
    sweepGradient:
      'linear-gradient(108deg, transparent 22%, rgba(254,202,202,0.18) 50%, transparent 78%)',
    hoverShadowClass: 'hover:shadow-[0_12px_26px_-10px_rgba(240,80,50,0.26)]',
  },
  github: {
    rimStyle:
      'linear-gradient(135deg, rgba(232,209,188,0.34) 0%, rgba(165,42,69,0.26) 55%, rgba(232,209,188,0.16) 100%)',
    ambientGlow:
      'radial-gradient(circle at 18% 50%, rgba(232,209,188,0.12) 0%, transparent 68%)',
    sweepGradient:
      'linear-gradient(108deg, transparent 22%, rgba(232,209,188,0.18) 50%, transparent 78%)',
    hoverShadowClass: 'hover:shadow-[0_12px_26px_-10px_rgba(232,209,188,0.18)]',
  },
  vscode: {
    rimStyle:
      'linear-gradient(135deg, rgba(56,189,248,0.34) 0%, rgba(0,122,204,0.22) 55%, rgba(56,189,248,0.16) 100%)',
    ambientGlow:
      'radial-gradient(circle at 18% 50%, rgba(41,168,255,0.15) 0%, transparent 68%)',
    sweepGradient:
      'linear-gradient(108deg, transparent 22%, rgba(186,230,253,0.18) 50%, transparent 78%)',
    hoverShadowClass: 'hover:shadow-[0_12px_26px_-10px_rgba(0,122,204,0.28)]',
  },
  vercel: {
    rimStyle:
      'linear-gradient(135deg, rgba(232,209,188,0.34) 0%, rgba(165,42,69,0.26) 55%, rgba(232,209,188,0.16) 100%)',
    ambientGlow:
      'radial-gradient(circle at 18% 50%, rgba(232,209,188,0.12) 0%, transparent 68%)',
    sweepGradient:
      'linear-gradient(108deg, transparent 22%, rgba(255,255,255,0.16) 50%, transparent 78%)',
    hoverShadowClass: 'hover:shadow-[0_12px_26px_-10px_rgba(232,209,188,0.18)]',
  },
  aistudio: {
    rimStyle:
      'linear-gradient(135deg, rgba(96,165,250,0.34) 0%, rgba(167,139,250,0.24) 55%, rgba(56,189,248,0.18) 100%)',
    ambientGlow:
      'radial-gradient(circle at 18% 50%, rgba(96,165,250,0.15) 0%, rgba(167,139,250,0.09) 48%, transparent 72%)',
    sweepGradient:
      'linear-gradient(108deg, transparent 22%, rgba(191,219,254,0.18) 50%, transparent 78%)',
    hoverShadowClass: 'hover:shadow-[0_12px_26px_-10px_rgba(66,133,244,0.26)]',
  },
  antigravity: {
    rimStyle:
      'linear-gradient(135deg, rgba(217,72,101,0.38) 0%, rgba(232,209,188,0.22) 55%, rgba(165,42,69,0.24) 100%)',
    ambientGlow:
      'radial-gradient(circle at 18% 50%, rgba(217,72,101,0.17) 0%, transparent 68%)',
    sweepGradient:
      'linear-gradient(108deg, transparent 22%, rgba(244,114,182,0.18) 50%, transparent 78%)',
    hoverShadowClass: 'hover:shadow-[0_12px_26px_-10px_rgba(196,59,87,0.3)]',
  },
  ai: {
    rimStyle:
      'linear-gradient(135deg, rgba(198,59,89,0.38) 0%, rgba(232,209,188,0.2) 55%, rgba(165,42,69,0.22) 100%)',
    ambientGlow:
      'radial-gradient(circle at 18% 50%, rgba(198,59,89,0.17) 0%, transparent 68%)',
    sweepGradient:
      'linear-gradient(108deg, transparent 22%, rgba(240,155,169,0.18) 50%, transparent 78%)',
    hoverShadowClass: 'hover:shadow-[0_12px_26px_-10px_rgba(198,59,89,0.28)]',
  },
  uiux: {
    rimStyle:
      'linear-gradient(135deg, rgba(244,114,182,0.34) 0%, rgba(165,42,69,0.24) 55%, rgba(232,121,249,0.18) 100%)',
    ambientGlow:
      'radial-gradient(circle at 18% 50%, rgba(244,114,182,0.15) 0%, transparent 68%)',
    sweepGradient:
      'linear-gradient(108deg, transparent 22%, rgba(251,207,232,0.18) 50%, transparent 78%)',
    hoverShadowClass: 'hover:shadow-[0_12px_26px_-10px_rgba(219,39,119,0.24)]',
  },
  product: {
    rimStyle:
      'linear-gradient(135deg, rgba(251,191,36,0.34) 0%, rgba(165,42,69,0.24) 55%, rgba(251,191,36,0.16) 100%)',
    ambientGlow:
      'radial-gradient(circle at 18% 50%, rgba(251,191,36,0.14) 0%, transparent 68%)',
    sweepGradient:
      'linear-gradient(108deg, transparent 22%, rgba(253,230,138,0.18) 50%, transparent 78%)',
    hoverShadowClass: 'hover:shadow-[0_12px_26px_-10px_rgba(217,119,6,0.24)]',
  },
};

export function ToolsShowcase() {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureScrollTrigger();
    const root = containerRef.current;
    if (!root || checkReducedMotion()) return;

    const categoryBlocks = Array.from(
      root.querySelectorAll<HTMLElement>('[data-tool-category]')
    );
    if (categoryBlocks.length === 0) return;

    const mm = gsap.matchMedia();

    const setupToolsChoreography = (isDesktop: boolean) => {
      const revealed = new WeakSet<HTMLElement>();
      const triggers: ScrollTrigger[] = [];

      const atmos = root.querySelector<HTMLElement>('[data-tool-atmos]');
      if (atmos) {
        gsap.fromTo(
          atmos,
          { yPercent: -10 },
          {
            yPercent: 22,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );
      }

      categoryBlocks.forEach((block) => {
        const label = block.querySelector<HTMLElement>('[data-tool-cat-label]');
        const line = block.querySelector<HTMLElement>('[data-tool-cat-line]');
        const boxes = Array.from(
          block.querySelectorAll<HTMLElement>('[data-tool-box]')
        );
        const icons = Array.from(
          block.querySelectorAll<HTMLElement>('[data-tool-icon]')
        );

        if (label) {
          gsap.set(label, { x: -12, opacity: 0 });
        }
        if (line) {
          gsap.set(line, { scaleX: 0, transformOrigin: 'left center' });
        }

        boxes.forEach((box, idx) => {
          gsap.set(box, {
            opacity: 0,
            y: isDesktop ? 22 : 16,
            rotateX: isDesktop ? 12 : 0,
            rotateY: isDesktop ? (idx % 2 === 0 ? -7 : 7) : 0,
            scale: isDesktop ? 0.93 : 0.97,
            transformPerspective: CHOREOGRAPHY.perspective,
            transformOrigin: 'center center',
          });
        });

        icons.forEach((icon) => {
          gsap.set(icon, {
            opacity: 0,
            scale: 0.56,
            rotate: isDesktop ? -14 : 0,
          });
        });
      });

      const animateCategories = (batch: Element[]) => {
        const pending = batch.filter(
          (el): el is HTMLElement =>
            el instanceof HTMLElement && !revealed.has(el)
        );
        if (pending.length === 0) return;

        const master = gsap.timeline();

        pending.forEach((block, blockOffsetIdx) => {
          revealed.add(block);
          const baseDelay = blockOffsetIdx * (isDesktop ? 0.09 : 0.06);

          const label = block.querySelector<HTMLElement>('[data-tool-cat-label]');
          const line = block.querySelector<HTMLElement>('[data-tool-cat-line]');
          const boxes = Array.from(
            block.querySelectorAll<HTMLElement>('[data-tool-box]')
          );
          const icons = Array.from(
            block.querySelectorAll<HTMLElement>('[data-tool-icon]')
          );

          if (label) {
            master.to(
              label,
              {
                x: 0,
                opacity: 1,
                duration: 0.5,
                ease: CHOREOGRAPHY.easeOut,
                clearProps: 'transform,opacity',
              },
              baseDelay
            );
          }

          if (line) {
            master.to(
              line,
              {
                scaleX: 1,
                duration: 0.65,
                ease: CHOREOGRAPHY.easeInOut,
                clearProps: 'transform',
              },
              baseDelay + 0.04
            );
          }

          if (boxes.length > 0) {
            master.to(
              boxes,
              {
                opacity: 1,
                y: 0,
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                duration: isDesktop ? 0.68 : 0.52,
                stagger: isDesktop ? 0.06 : 0.045,
                ease: CHOREOGRAPHY.easeOut,
                clearProps: 'transform,opacity',
              },
              baseDelay + 0.08
            );
          }

          if (icons.length > 0) {
            master.to(
              icons,
              {
                opacity: 1,
                scale: 1,
                rotate: 0,
                duration: isDesktop ? 0.58 : 0.45,
                stagger: isDesktop ? 0.06 : 0.045,
                ease: CHOREOGRAPHY.easeSpring,
                clearProps: 'transform,opacity',
              },
              baseDelay + 0.18
            );
          }
        });
      };

      const created = ScrollTrigger.batch(categoryBlocks, {
        start: isDesktop ? 'top 87%' : 'top 90%',
        onEnter: (batch) => animateCategories(batch),
        onEnterBack: (batch) => animateCategories(batch),
      });
      triggers.push(...created);

      return () => {
        triggers.forEach((st) => st.kill());
      };
    };

    mm.add('(min-width: 1024px)', () => setupToolsChoreography(true), root);
    mm.add('(max-width: 1023px)', () => setupToolsChoreography(false), root);

    return () => {
      mm.revert();
    };
  }, []);

  let runningIndex = 0;

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden p-5 sm:p-8 lg:col-span-6 dark:bg-[radial-gradient(ellipse_85%_65%_at_76%_14%,rgba(165,42,69,0.2)_0%,rgba(38,8,15,0.45)_46%,rgba(8,4,5,0.96)_100%)]"
    >
      {/* Subtle burgundy corner atmosphere synced to scroll */}
      <div
        data-tool-atmos
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(165,42,69,0.16)_0%,transparent_70%)] blur-2xl will-change-transform"
      />

      {/* Editorial Serif Champagne Heading */}
      <div className="relative mb-7">
        <div className="flex items-center justify-between gap-3 pb-3.5">
          <div className="flex items-center gap-3">
            <SplitWordsReveal
              as="h2"
              stagger={0.06}
              start="top 88%"
              segments={[
                {
                  text: 'Tools I Use',
                  className:
                    'text-[#24090F] dark:bg-gradient-to-r dark:from-[#FAF0E6] dark:via-[#E8D1BC] dark:to-[#C8A48A] dark:bg-clip-text dark:text-transparent',
                },
              ]}
              className="font-editorial-serif text-[30px] leading-[1.06] font-semibold tracking-[-0.015em] sm:text-[36px]"
            />
            <FourPointStar className="h-3.5 w-3.5 shrink-0 text-[var(--accent-crimson-bright)] drop-shadow-[0_0_8px_rgba(232,209,188,0.35)]" />
          </div>
        </div>
        <AnimatedHairline />
      </div>

      {/* Categorized Layered Dark Burgundy Technology Plaques */}
      <div className="relative space-y-6">
        {TOOL_CATEGORIES.map((category) => (
          <div key={category.id} data-tool-category>
            <div className="mb-3 flex items-center gap-3">
              <h3
                data-tool-cat-label
                className="font-mono-label shrink-0 text-[10.5px] font-medium tracking-[0.2em] text-[var(--accent-crimson-bright)] uppercase"
              >
                {category.label}
              </h3>
              <span
                data-tool-cat-line
                aria-hidden="true"
                className="block h-px flex-1 bg-gradient-to-r from-[var(--border-strong)]/60 to-transparent"
              />
            </div>

            <div
              className="grid grid-cols-1 gap-3 sm:grid-cols-2"
              style={{ perspective: 900 }}
            >
              {category.items.map((tool) => {
                const idx = runningIndex++;
                const theme = TOOL_SHOWCASE_THEMES[tool.icon];
                const floatDuration = 3.8 + (idx % 3) * 0.55;
                const floatDelay = (idx % 5) * 0.3;

                return (
                  <div key={tool.name} data-tool-box className="h-full">
                    <motion.div
                      whileHover={
                        prefersReduced
                          ? undefined
                          : { y: -4, rotateX: 4, rotateY: -4, scale: 1.015 }
                      }
                      transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                      className={`group relative h-full rounded-[8px] p-[1px] transition-shadow duration-300 shadow-[0_10px_22px_-10px_rgba(36,9,15,0.14)] dark:shadow-[0_14px_28px_-12px_rgba(0,0,0,0.85)] ${theme.hoverShadowClass}`}
                    >
                      {/* Fine per-tech gradient border */}
                      <div
                        aria-hidden="true"
                        style={{ backgroundImage: theme.rimStyle }}
                        className="pointer-events-none absolute inset-0 rounded-[8px] opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                      />

                      {/* Thin animated border light sweep */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[8px]"
                      >
                        {!prefersReduced && (
                          <span
                            style={{
                              backgroundImage: theme.sweepGradient,
                              animationDelay: `${(idx % 6) * 1.1}s`,
                            }}
                            className="animate-border-glide absolute -inset-y-6 left-0 w-1/3 opacity-35"
                          />
                        )}
                        <span
                          style={{ backgroundImage: theme.sweepGradient }}
                          className="absolute -inset-y-6 -left-1/2 w-1/2 -translate-x-full skew-x-[-20deg] opacity-0 transition-all duration-700 ease-out group-hover:translate-x-[340%] group-hover:opacity-100"
                        />
                      </div>

                      {/* Layered dark burgundy satin surface */}
                      <div className="relative flex h-full items-center gap-3.5 overflow-hidden rounded-[7px] bg-[var(--bg-surface-elevated)] px-4 py-3 dark:bg-[linear-gradient(155deg,#240810_0%,#120408_46%,#090305_100%)]">
                        {/* Soft internal top specular hairline */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#E8D1BC]/25 to-transparent opacity-45 transition-opacity duration-300 group-hover:opacity-85"
                        />

                        {/* Restrained colored ambient glow */}
                        <div
                          aria-hidden="true"
                          style={{ background: theme.ambientGlow }}
                          className="pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-300 group-hover:opacity-95"
                        />

                        {/* Independent Icon Reveal + Subtle Floating Motion */}
                        <div data-tool-icon className="relative z-10 shrink-0">
                          <motion.span
                            animate={
                              prefersReduced
                                ? undefined
                                : { y: [-1.5, 1.5, -1.5] }
                            }
                            transition={
                              prefersReduced
                                ? undefined
                                : {
                                    duration: floatDuration,
                                    delay: floatDelay,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                  }
                            }
                            className="inline-flex transition-transform duration-300 ease-out group-hover:scale-110"
                          >
                            <TechIcon name={tool.icon} />
                          </motion.span>
                        </div>

                        {/* Clean Geometric Sans Technology Label */}
                        <span className="font-sans-ui relative z-10 truncate text-[13px] font-medium tracking-[0.015em] text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[#24090F] dark:group-hover:text-[#FAF0E6]">
                          {tool.name}
                        </span>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
