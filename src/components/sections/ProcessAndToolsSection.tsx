import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'motion/react';
import { EditorialSectionHeader } from '@/src/components/ui/EditorialPrimitives';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';
import {
  AnimatedHairline,
  ensureScrollTrigger,
  prefersReducedMotion as checkReducedMotion,
} from '@/src/components/motion/ScrollChoreography';
import { TechIcon } from '@/src/components/decor/TechIcons';
import {
  PROCESS_STEPS,
  TOOL_CATEGORIES,
  type ToolIconKey,
} from '@/src/data/about';

const TOOL_IDENTITY_GLOW: Record<ToolIconKey, string> = {
  c: 'hover:border-[#5C6BC0]/60 hover:shadow-[0_10px_26px_rgba(40,53,147,0.26)]',
  cpp: 'hover:border-[#007ACC]/60 hover:shadow-[0_10px_26px_rgba(0,89,156,0.26)]',
  python: 'hover:border-[#FFD43B]/55 hover:shadow-[0_10px_26px_rgba(255,212,59,0.22)]',
  java: 'hover:border-[#EA2D2E]/55 hover:shadow-[0_10px_26px_rgba(234,45,46,0.22)]',
  javascript: 'hover:border-[#F7DF1E]/55 hover:shadow-[0_10px_26px_rgba(247,223,30,0.2)]',
  html: 'hover:border-[#E34F26]/55 hover:shadow-[0_10px_26px_rgba(227,79,38,0.24)]',
  css: 'hover:border-[#1572B6]/60 hover:shadow-[0_10px_26px_rgba(21,114,182,0.26)]',
  react: 'hover:border-[#61DAFB]/60 hover:shadow-[0_10px_26px_rgba(97,218,251,0.24)]',
  mysql: 'hover:border-[#00758F]/60 hover:shadow-[0_10px_26px_rgba(0,117,143,0.26)]',
  supabase: 'hover:border-[#3ECF8E]/60 hover:shadow-[0_10px_26px_rgba(62,207,142,0.24)]',
  git: 'hover:border-[#F05032]/55 hover:shadow-[0_10px_26px_rgba(240,80,50,0.24)]',
  github: 'hover:border-[#E8D1BC]/55 hover:shadow-[0_10px_26px_rgba(232,209,188,0.16)]',
  vscode: 'hover:border-[#007ACC]/60 hover:shadow-[0_10px_26px_rgba(0,122,204,0.26)]',
  vercel: 'hover:border-[#E8D1BC]/55 hover:shadow-[0_10px_26px_rgba(232,209,188,0.16)]',
  aistudio: 'hover:border-[#4285F4]/60 hover:shadow-[0_10px_26px_rgba(66,133,244,0.24)]',
  antigravity: 'hover:border-[#C43B57]/65 hover:shadow-[0_10px_26px_rgba(196,59,87,0.28)]',
  ai: 'hover:border-[#C63B59]/65 hover:shadow-[0_10px_26px_rgba(198,59,89,0.26)]',
  uiux: 'hover:border-[#C63B59]/65 hover:shadow-[0_10px_26px_rgba(198,59,89,0.26)]',
  product: 'hover:border-[#C63B59]/65 hover:shadow-[0_10px_26px_rgba(198,59,89,0.26)]',
};

export function ProcessAndToolsSection() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stepsListRef = useRef<HTMLOListElement>(null);
  const medallionPinRef = useRef<HTMLDivElement>(null);
  const floralSvgRef = useRef<SVGSVGElement>(null);
  const toolsColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureScrollTrigger();
    const sectionEl = sectionRef.current;
    if (!sectionEl || checkReducedMotion()) return;

    const mm = gsap.matchMedia();

    // Shared step & tool card staggered scroll reveals across viewports
    const ctx = gsap.context(() => {
      const steps = sectionEl.querySelectorAll<HTMLElement>('[data-process-step]');
      const stepLines = sectionEl.querySelectorAll<HTMLElement>('[data-process-line]');

      if (steps.length > 0 && stepsListRef.current) {
        gsap.from(steps, {
          x: -16,
          opacity: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: stepsListRef.current,
            start: 'top 84%',
            once: true,
          },
        });
      }

      if (stepLines.length > 0 && stepsListRef.current) {
        gsap.from(stepLines, {
          scaleX: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power2.inOut',
          transformOrigin: 'left center',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: stepsListRef.current,
            start: 'top 84%',
            once: true,
          },
        });
      }

      const toolCards = sectionEl.querySelectorAll<HTMLElement>('[data-tool-card]');
      if (toolCards.length > 0 && toolsColRef.current) {
        gsap.from(toolCards, {
          y: 16,
          scale: 0.96,
          opacity: 0,
          duration: 0.55,
          stagger: 0.032,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: toolsColRef.current,
            start: 'top 84%',
            once: true,
          },
        });
      }
    }, sectionEl);

    // Desktop-only selective pinning + scrubbed floral rotation alongside the 5 steps
    mm.add('(min-width: 1024px)', () => {
      if (medallionPinRef.current && stepsListRef.current) {
        ScrollTrigger.create({
          trigger: stepsListRef.current,
          start: 'top 130px',
          end: 'bottom 380px',
          pin: medallionPinRef.current,
          pinSpacing: false,
          pinType: 'transform',
        });
      }

      if (floralSvgRef.current && stepsListRef.current) {
        gsap.fromTo(
          floralSvgRef.current,
          { rotation: -7, scale: 0.94 },
          {
            rotation: 8,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: {
              trigger: stepsListRef.current,
              start: 'top 80%',
              end: 'bottom 30%',
              scrub: 0.9,
            },
          }
        );
      }
    });

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-label="Development Process and Tools"
      className="border-t border-[var(--border-hairline)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT COLUMN — MY PROCESS */}
        <div className="flex flex-col border-b border-[var(--border-hairline)] p-5 sm:p-8 lg:col-span-6 lg:border-r lg:border-b-0">
          <div className="mb-5">
            <EditorialSectionHeader title="My Process" className="pb-3.5" />
            <AnimatedHairline />
          </div>

          <div className="grid flex-1 grid-cols-1 items-start gap-6 md:grid-cols-12 md:gap-5">
            <ol
              ref={stepsListRef}
              className="md:col-span-7"
            >
              {PROCESS_STEPS.map((step, index) => (
                <li key={step.number}>
                  <div
                    data-process-step
                    className="group flex items-start gap-3.5 py-3.5 sm:gap-4 sm:py-4"
                  >
                    <span
                      aria-hidden="true"
                      className="font-display w-10 shrink-0 text-[28px] leading-none font-normal text-[var(--text-primary)]/90 transition-colors duration-200 group-hover:text-[var(--accent-crimson-bright)] sm:w-11 sm:text-[32px]"
                    >
                      {step.number}
                    </span>

                    <div className="min-w-0 flex-1 pt-0.5">
                      <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[var(--text-primary)] uppercase sm:text-xs">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  {index < PROCESS_STEPS.length - 1 && (
                    <span
                      data-process-line
                      aria-hidden="true"
                      className="block h-px w-full bg-[var(--border-hairline)]"
                    />
                  )}
                </li>
              ))}
            </ol>

            {/* Large Circular Crimson Botanical Medallion + Quote (Selectively pinned on desktop) */}
            <div className="py-2 md:col-span-5">
              <div
                ref={medallionPinRef}
                className="flex flex-col items-center justify-center text-center"
              >
                <div
                  aria-hidden="true"
                  className="relative flex h-44 w-44 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[radial-gradient(circle_at_54%_38%,rgba(165,45,69,0.34)_0%,rgba(38,8,15,0.45)_52%,transparent_80%)] shadow-[inset_0_0_32px_rgba(165,42,69,0.16)] xl:h-48 xl:w-48"
                >
                  <svg
                    ref={floralSvgRef}
                    viewBox="0 0 120 120"
                    className="h-32 w-32 opacity-90 will-change-transform"
                    fill="none"
                  >
                    <path
                      d="M60 18C66 32 78 36 84 48C72 54 66 64 60 78C54 64 48 54 36 48C42 36 54 32 60 18Z"
                      fill="#B6304C"
                      fillOpacity="0.72"
                    />
                    <path
                      d="M42 34C54 38 62 48 64 62C52 64 40 58 32 46C35 40 38 36 42 34Z"
                      fill="#7A182D"
                      fillOpacity="0.82"
                    />
                    <path
                      d="M78 34C66 38 58 48 56 62C68 64 80 58 88 46C85 40 82 36 78 34Z"
                      fill="#D44866"
                      fillOpacity="0.52"
                    />
                    <path
                      d="M60 74C60 88 57 98 52 106"
                      stroke="#A52A45"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M59 86C67 84 73 88 76 93C69 96 63 94 59 86Z"
                      fill="#8D2038"
                      fillOpacity="0.75"
                    />
                  </svg>
                </div>

                <blockquote className="font-editorial-italic mt-4 max-w-[180px] text-sm leading-snug italic text-[var(--text-primary)]/90 sm:text-[15px]">
                  &ldquo;A thoughtful process for meaningful results.&rdquo;
                </blockquote>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN — TOOLS I USE */}
        <div ref={toolsColRef} className="p-5 sm:p-8 lg:col-span-6">
          <div className="mb-5">
            <EditorialSectionHeader title="Tools I Use" className="pb-3.5" />
            <AnimatedHairline />
          </div>

          <div className="space-y-5">
            {TOOL_CATEGORIES.map((category) => (
              <div key={category.id}>
                <h3 className="mb-2.5 text-[10px] font-semibold tracking-[0.18em] text-[var(--accent-crimson-bright)] uppercase">
                  {category.label}
                </h3>

                <div
                  className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                  style={{ perspective: 700 }}
                >
                  {category.items.map((tool) => (
                    <div key={tool.name} data-tool-card>
                      <motion.div
                        whileHover={
                          prefersReduced
                            ? undefined
                            : { y: -2, rotateX: 3, rotateY: -3 }
                        }
                        transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                        className={`group flex items-center gap-3 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)]/80 px-3.5 py-2.5 transition-all duration-200 dark:bg-[linear-gradient(145deg,rgba(38,8,15,0.48)_0%,rgba(14,5,8,0.92)_100%)] ${TOOL_IDENTITY_GLOW[tool.icon]}`}
                      >
                        <span className="inline-flex transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-105">
                          <TechIcon name={tool.icon} />
                        </span>
                        <span className="truncate text-xs font-medium tracking-[0.04em] text-[var(--text-primary)] transition-colors duration-150 sm:text-[13px]">
                          {tool.name}
                        </span>
                      </motion.div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
