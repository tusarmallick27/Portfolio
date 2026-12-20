import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Box,
  BrainCircuit,
  Code2,
  Compass,
  Globe,
  Layers,
  PenTool,
  Rocket,
  Sparkles,
  Users,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { FourPointStar } from '@/src/components/decor/EditorialMarks';
import { EditorialBand } from '@/src/components/layout/PageShell';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';
import {
  AnimatedHairline,
  CHOREOGRAPHY,
  SplitWordsReveal,
  ensureScrollTrigger,
  prefersReducedMotion as checkReducedMotion,
} from '@/src/components/motion/ScrollChoreography';
import {
  EXPLORING_NOW,
  JOURNEY_META,
  JOURNEY_MILESTONES,
  type ExplorationIconKey,
  type JourneyIconKey,
} from '@/src/data/journey';

function MilestoneIcon({ icon }: { icon: JourneyIconKey }) {
  const cls = 'h-4 w-4 shrink-0';
  switch (icon) {
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'globe':
      return <Globe className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'rocket':
      return <Rocket className={cls} aria-hidden="true" />;
  }
}

function ExplorationIcon({ icon }: { icon: ExplorationIconKey }) {
  const cls = 'h-4 w-4 shrink-0 text-[#2E5D49] dark:text-[#89BFA5]';
  switch (icon) {
    case 'software':
      return <Layers className={cls} aria-hidden="true" />;
    case 'ai':
      return <BrainCircuit className={cls} aria-hidden="true" />;
    case 'uiux':
      return <PenTool className={cls} aria-hidden="true" />;
    case 'web':
      return <Globe className={cls} aria-hidden="true" />;
    case 'product':
      return <Box className={cls} aria-hidden="true" />;
  }
}

export function JourneyTimelineSection() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineWrapRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLSpanElement>(null);
  const [activeIdx, setActiveIdx] = useState<number>(JOURNEY_MILESTONES.length - 1);

  useEffect(() => {
    ensureScrollTrigger();
    const root = sectionRef.current;
    const timelineEl = timelineWrapRef.current;
    if (!root || !timelineEl || checkReducedMotion()) return;

    const items = Array.from(
      timelineEl.querySelectorAll<HTMLElement>('[data-journey-item]')
    );
    if (items.length === 0) return;

    const mm = gsap.matchMedia();

    const setupTimeline = (isDesktop: boolean) => {
      const triggers: ScrollTrigger[] = [];

      // Progressive scroll-drawn spine connecting all 6 milestones
      if (progressLineRef.current) {
        const lineTween = gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: timelineEl,
              start: 'top 76%',
              end: 'bottom 68%',
              scrub: 0.6,
            },
          }
        );
        if (lineTween.scrollTrigger) {
          triggers.push(lineTween.scrollTrigger);
        }
      }

      // Staggered milestone card & marker reveals + active chapter illumination
      items.forEach((item, idx) => {
        const card = item.querySelector<HTMLElement>('[data-journey-card]');
        const marker = item.querySelector<HTMLElement>('[data-journey-marker]');
        const num = item.querySelector<HTMLElement>('[data-journey-num]');
        const isLeft = isDesktop && idx % 2 === 0;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: isDesktop ? 'top 84%' : 'top 88%',
            once: true,
          },
        });

        if (marker) {
          tl.from(
            marker,
            {
              scale: 0.45,
              opacity: 0,
              duration: 0.42,
              ease: CHOREOGRAPHY.easeSpring,
              clearProps: 'transform,opacity',
            },
            0
          );
        }

        if (card) {
          tl.from(
            card,
            {
              x: isDesktop ? (isLeft ? -28 : 28) : 0,
              y: isDesktop ? 22 : 20,
              opacity: 0,
              scale: 0.97,
              duration: isDesktop ? 0.7 : 0.56,
              ease: CHOREOGRAPHY.easeOut,
              clearProps: 'transform,opacity',
            },
            0.06
          );
        }

        if (num) {
          tl.from(
            num,
            {
              y: 12,
              opacity: 0,
              duration: 0.5,
              ease: CHOREOGRAPHY.easeOut,
              clearProps: 'transform,opacity',
            },
            0.16
          );
        }

        const focusSt = ScrollTrigger.create({
          trigger: item,
          start: 'top 62%',
          end: 'bottom 38%',
          onEnter: () => setActiveIdx(idx),
          onEnterBack: () => setActiveIdx(idx),
        });
        triggers.push(focusSt);
      });

      // Exploring Now grid staggered entrance
      const exploringCards = Array.from(
        root.querySelectorAll<HTMLElement>('[data-exploring-card]')
      );
      if (exploringCards.length > 0) {
        const expTween = gsap.from(exploringCards, {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.07,
          ease: CHOREOGRAPHY.easeOut,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: root.querySelector('[data-exploring-grid]'),
            start: 'top 86%',
            once: true,
          },
        });
        if (expTween.scrollTrigger) {
          triggers.push(expTween.scrollTrigger);
        }
      }

      return () => {
        triggers.forEach((st) => st.kill());
      };
    };

    mm.add('(min-width: 1024px)', () => setupTimeline(true), root);
    mm.add('(max-width: 1023px)', () => setupTimeline(false), root);

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <EditorialBand
      id="journey"
      className="relative overflow-hidden dark:bg-[radial-gradient(ellipse_80%_55%_at_50%_14%,rgba(49,89,71,0.16)_0%,rgba(14,18,16,0.9)_48%,#080505_100%)]"
    >
      <div ref={sectionRef} className="relative">
        {/* Subtle editorial header */}
        <header className="mb-10 sm:mb-12">
          <div className="max-w-3xl space-y-3 pb-5">
            <div className="flex items-center gap-2.5">
              <span className="font-mono-label text-[10.5px] font-medium tracking-[0.22em] text-[#2E5D49] uppercase dark:text-[#89BFA5]">
                {JOURNEY_META.eyebrow}
              </span>
              <FourPointStar className="h-3 w-3 shrink-0 text-[#B89B6E] dark:text-[#E8D5B7]" />
            </div>

            <SplitWordsReveal
              as="h2"
              stagger={0.05}
              start="top 88%"
              segments={[
                {
                  text: JOURNEY_META.heading,
                  className:
                    'text-[#151E19] dark:bg-gradient-to-r dark:from-[#FBF3E6] dark:via-[#E8D5B7] dark:to-[#9BBFA9] dark:bg-clip-text dark:text-transparent',
                },
              ]}
              className="font-editorial-serif text-[32px] leading-[1.04] font-semibold tracking-[-0.015em] sm:text-[42px] lg:text-[48px]"
            />

            <p className="font-sans-ui max-w-xl text-[14px] leading-[1.72] text-[var(--text-muted)] sm:text-[15px]">
              {JOURNEY_META.subtitle}
            </p>
          </div>
          <AnimatedHairline />
        </header>

        {/* INTERACTIVE SCROLL-PROGRESS TIMELINE */}
        <div
          ref={timelineWrapRef}
          className="relative mx-auto max-w-5xl py-2"
        >
          {/* Static background spine (left-aligned on mobile/tablet, centered on desktop) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 bottom-3 left-[15px] w-px bg-[#1E3B2F]/20 dark:bg-[#E8D5B7]/14 lg:left-1/2 lg:-translate-x-1/2"
          />

          {/* Scroll-linked animated progress line */}
          <span
            ref={progressLineRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-3 bottom-3 left-[14.5px] w-[2px] origin-top rounded-full bg-gradient-to-b from-[#E8D5B7] via-[#7BB39A] to-[#E8D5B7] shadow-[0_0_12px_rgba(123,179,154,0.55)] will-change-transform lg:left-1/2 lg:-translate-x-1/2"
          />

          <ol className="space-y-7 sm:space-y-9 lg:space-y-10">
            {JOURNEY_MILESTONES.map((milestone, idx) => {
              const isLeft = idx % 2 === 0;
              const isActive = idx === activeIdx;
              const isCurrent = Boolean(milestone.isCurrent);

              return (
                <li
                  key={milestone.id}
                  data-journey-item
                  className="relative grid grid-cols-1 pl-11 sm:pl-14 lg:grid-cols-2 lg:gap-12 lg:pl-0"
                >
                  {/* Timeline Node Marker */}
                  <span
                    data-journey-marker
                    aria-hidden="true"
                    className={`absolute top-6 left-[7px] z-20 flex h-[18px] w-[18px] items-center justify-center rounded-full border transition-all duration-300 lg:top-7 lg:left-1/2 lg:-translate-x-1/2 ${
                      isCurrent
                        ? 'border-[#89BFA5] bg-[#13241D] shadow-[0_0_18px_rgba(137,191,165,0.65)]'
                        : isActive
                          ? 'border-[#E8D5B7] bg-[#141A17] shadow-[0_0_14px_rgba(232,213,183,0.45)]'
                          : 'border-[#1E3B2F]/35 bg-[#F6EFE9] dark:border-[#E8D5B7]/28 dark:bg-[#0D100F]'
                    }`}
                  >
                    {isCurrent && !prefersReduced && (
                      <motion.span
                        animate={{ scale: [1, 1.9], opacity: [0.65, 0] }}
                        transition={{
                          duration: 2.3,
                          repeat: Infinity,
                          ease: 'easeOut',
                        }}
                        className="absolute inset-0 rounded-full border border-[#89BFA5]"
                      />
                    )}
                    <span
                      className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                        isCurrent
                          ? 'bg-[#89BFA5]'
                          : isActive
                            ? 'bg-[#E8D5B7]'
                            : 'bg-[#2E5D49]/50 dark:bg-[#6E867A]'
                      }`}
                    />
                  </span>

                  {/* Desktop Alternating Column Positioning */}
                  <div
                    data-journey-card
                    className={
                      isLeft
                        ? 'lg:col-start-1 lg:pr-4'
                        : 'lg:col-start-2 lg:pl-4'
                    }
                  >
                    <motion.article
                      whileHover={
                        prefersReduced ? undefined : { y: -4, scale: 1.006 }
                      }
                      transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                      className={`group relative overflow-hidden rounded-[10px] border p-5 backdrop-blur-xs transition-all duration-300 sm:p-6 ${
                        isCurrent
                          ? 'border-[#2E5D49]/55 bg-[#EFECE5] shadow-[0_18px_40px_-18px_rgba(30,61,48,0.28)] dark:border-[#89BFA5]/48 dark:bg-[linear-gradient(155deg,rgba(25,45,36,0.72)_0%,rgba(12,16,14,0.92)_68%)] dark:shadow-[0_22px_50px_-18px_rgba(0,0,0,0.85),0_0_28px_-14px_rgba(137,191,165,0.28)]'
                          : 'border-[#1E3B2F]/18 bg-[var(--bg-surface-elevated)]/90 hover:border-[#2E5D49]/45 dark:border-[#E8D5B7]/14 dark:bg-[#111513]/82 dark:hover:border-[#E8D5B7]/36 dark:shadow-[0_18px_42px_-18px_rgba(0,0,0,0.78)]'
                      }`}
                    >
                      {/* Subtle top specular hairline */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent ${
                          isCurrent ? 'via-[#89BFA5]/65' : 'via-[#E8D5B7]/35'
                        } to-transparent opacity-65 transition-opacity duration-300 group-hover:opacity-100`}
                      />

                      {/* Card Top Row: Large Editorial Numeral + Icon + Phase */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span
                            data-journey-num
                            className={`font-editorial-serif text-[40px] leading-none font-semibold italic tabular-nums sm:text-[46px] ${
                              isCurrent
                                ? 'text-[#244E3D] dark:text-[#89BFA5]'
                                : 'text-[#1E352B]/85 dark:text-[#E8D5B7]/90'
                            }`}
                          >
                            {milestone.number}
                          </span>

                          <div className="space-y-1">
                            <p
                              className={`font-mono-label text-[10px] font-medium tracking-[0.18em] uppercase ${
                                isCurrent
                                  ? 'text-[#245742] dark:text-[#89BFA5]'
                                  : 'text-[var(--text-subtle)] dark:text-[#98A69E]'
                              }`}
                            >
                              {milestone.phaseLabel}
                            </p>
                          </div>
                        </div>

                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border transition-colors duration-200 ${
                            isCurrent
                              ? 'border-[#2E5D49]/35 bg-[#2E5D49]/10 text-[#245742] dark:border-[#89BFA5]/40 dark:bg-[#89BFA5]/12 dark:text-[#89BFA5]'
                              : 'border-[#1E3B2F]/18 bg-black/[0.03] text-[#2B4F3F] group-hover:border-[#2E5D49]/40 dark:border-[#E8D5B7]/16 dark:bg-white/[0.03] dark:text-[#E8D5B7]/85 dark:group-hover:border-[#89BFA5]/40 dark:group-hover:text-[#89BFA5]'
                          }`}
                        >
                          <MilestoneIcon icon={milestone.icon} />
                        </div>
                      </div>

                      {/* Milestone Title & Honest Narrative */}
                      <h3 className="font-editorial-serif mt-4 text-[24px] leading-[1.15] font-semibold tracking-[-0.01em] text-[var(--text-primary)] sm:text-[26px] dark:text-[#F5EFE6]">
                        {milestone.title}
                      </h3>

                      <p className="font-sans-ui mt-2.5 text-[13.5px] leading-[1.7] text-[var(--text-muted)] dark:text-[#BEC7C1]">
                        {milestone.narrative}
                      </p>

                      {/* Unboxed Metadata Highlights */}
                      <div className="font-mono-label mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-[#1E3B2F]/14 pt-3 text-[10.5px] tracking-[0.08em] text-[#355245] uppercase dark:border-[#E8D5B7]/12 dark:text-[#A4B3AA]">
                        {milestone.highlights.map((item, hIdx) => (
                          <span key={item} className="inline-flex items-center gap-2">
                            {hIdx > 0 && (
                              <span
                                aria-hidden="true"
                                className="text-[#89BFA5]"
                              >
                                ·
                              </span>
                            )}
                            <span>{item}</span>
                          </span>
                        ))}
                      </div>
                    </motion.article>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* ADDITIONAL SUB-SECTION: "WHAT I'M EXPLORING NOW" */}
        <div className="mt-14 border-t border-[var(--border-hairline)] pt-10 sm:mt-16 sm:pt-12">
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="font-mono-label text-[10.5px] font-medium tracking-[0.22em] text-[#2E5D49] uppercase dark:text-[#89BFA5]">
                  Current Focus
                </span>
                <FourPointStar className="h-3 w-3 shrink-0 text-[#B89B6E] dark:text-[#E8D5B7]" />
              </div>

              <h3 className="font-editorial-serif text-[28px] leading-[1.08] font-semibold tracking-[-0.01em] text-[var(--text-primary)] sm:text-[34px] dark:text-[#F5EFE6]">
                {JOURNEY_META.exploringHeading}
              </h3>
            </div>

            <p className="font-sans-ui max-w-md text-[13px] leading-relaxed text-[var(--text-muted)] sm:text-right">
              {JOURNEY_META.exploringIntro}
            </p>
          </div>

          <div
            data-exploring-grid
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
          >
            {EXPLORING_NOW.map((topic, idx) => (
              <motion.div
                key={topic.id}
                data-exploring-card
                whileHover={prefersReduced ? undefined : { y: -3 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                className="group relative flex h-full flex-col justify-between rounded-[8px] border border-[#1E3B2F]/16 bg-[var(--bg-surface-elevated)]/85 p-4 transition-colors duration-200 hover:border-[#2E5D49]/45 sm:p-5 dark:border-[#E8D5B7]/14 dark:bg-[#101412]/86 dark:hover:border-[#89BFA5]/42"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <ExplorationIcon icon={topic.icon} />
                    <span className="font-mono-label text-[10px] tracking-[0.16em] text-[var(--text-subtle)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h4 className="font-sans-ui mt-4 text-[14px] font-semibold tracking-[0.01em] text-[var(--text-primary)] dark:text-[#EFE6D8]">
                    {topic.title}
                  </h4>

                  <p className="font-sans-ui mt-2 text-[12.5px] leading-[1.6] text-[var(--text-muted)] dark:text-[#A9B5AE]">
                    {topic.note}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </EditorialBand>
  );
}
