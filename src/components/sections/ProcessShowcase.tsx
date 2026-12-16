import { Fragment, useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'motion/react';
import { FourPointStar } from '@/src/components/decor/EditorialMarks';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';
import {
  AnimatedHairline,
  CHOREOGRAPHY,
  SplitWordsReveal,
  ensureScrollTrigger,
  prefersReducedMotion as checkReducedMotion,
} from '@/src/components/motion/ScrollChoreography';
import { PROCESS_STEPS } from '@/src/data/about';

interface ProcessShowcaseProps {
  sectionGridRef?: RefObject<HTMLDivElement | null>;
}

export function ProcessShowcase({ sectionGridRef }: ProcessShowcaseProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const pinTrackRef = useRef<HTMLDivElement>(null);
  const timelineWrapRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLSpanElement>(null);
  const floralPrimaryRef = useRef<SVGSVGElement>(null);
  const floralAccentTopRef = useRef<SVGSVGElement>(null);
  const floralAccentBottomRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    ensureScrollTrigger();
    const root = containerRef.current;
    const pinEl = pinTrackRef.current;
    const timelineEl = timelineWrapRef.current;
    if (!root || !pinEl || !timelineEl || checkReducedMotion()) return;

    const stepNodes = Array.from(
      timelineEl.querySelectorAll<HTMLElement>('[data-process-item]')
    );
    const mm = gsap.matchMedia();

    const setActiveStep = (activeIdx: number) => {
      stepNodes.forEach((node, idx) => {
        if (idx === activeIdx) {
          node.setAttribute('data-active', 'true');
        } else {
          node.removeAttribute('data-active');
        }
      });
    };

    const primeStepElements = (item: HTMLElement) => ({
      nodeDot: item.querySelector<HTMLElement>('[data-timeline-node]'),
      connector: item.querySelector<HTMLElement>('[data-timeline-arm]'),
      box: item.querySelector<HTMLElement>('[data-process-box]'),
      num: item.querySelector<HTMLElement>('[data-step-number]'),
      words: item.querySelectorAll<HTMLElement>('[data-step-word]'),
      desc: item.querySelector<HTMLElement>('[data-step-desc]'),
    });

    // DESKTOP (>= 1024px): Selective pinning beside taller Tools column + synced sequential step highlight
    mm.add(
      '(min-width: 1024px)',
      () => {
        const gridEl = sectionGridRef?.current ?? root.parentElement;
        const activeTriggers: ScrollTrigger[] = [];

        // 1. Sequential choreographed entrance for all 5 boxes on section arrival
        const revealTl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top 80%',
            once: true,
          },
        });

        stepNodes.forEach((item, idx) => {
          const { nodeDot, connector, box, num, words, desc } =
            primeStepElements(item);
          const base = idx * 0.11;

          if (nodeDot) {
            revealTl.from(
              nodeDot,
              {
                scale: 0.4,
                opacity: 0,
                duration: 0.4,
                ease: CHOREOGRAPHY.easeSpring,
                clearProps: 'transform,opacity',
              },
              base
            );
          }

          if (connector) {
            revealTl.from(
              connector,
              {
                scaleX: 0,
                duration: 0.4,
                ease: CHOREOGRAPHY.easeOut,
                transformOrigin: 'left center',
                clearProps: 'transform',
              },
              base + 0.06
            );
          }

          if (box) {
            revealTl.from(
              box,
              {
                y: 24,
                x: idx % 2 === 0 ? -12 : 12,
                rotateX: 8,
                opacity: 0,
                scale: 0.96,
                transformPerspective: CHOREOGRAPHY.perspective,
                duration: 0.68,
                ease: CHOREOGRAPHY.easeOut,
                clearProps: 'transform,opacity',
              },
              base + 0.09
            );
          }

          if (num) {
            revealTl.from(
              num,
              {
                scale: 0.65,
                opacity: 0,
                duration: 0.58,
                ease: CHOREOGRAPHY.easeSpring,
                clearProps: 'transform,opacity',
              },
              base + 0.18
            );
          }

          if (words.length > 0) {
            revealTl.from(
              words,
              {
                yPercent: 115,
                opacity: 0,
                duration: 0.55,
                stagger: 0.05,
                ease: CHOREOGRAPHY.easeOut,
                clearProps: 'transform,opacity',
              },
              base + 0.22
            );
          }

          if (desc) {
            revealTl.from(
              desc,
              {
                y: 10,
                opacity: 0,
                duration: 0.5,
                ease: CHOREOGRAPHY.easeOut,
                clearProps: 'transform,opacity',
              },
              base + 0.3
            );
          }
        });

        // 2. Selective pinning (desktop only, zero spacing distortion) while scrolling adjacent Tools stack
        if (gridEl && gridEl.offsetHeight > pinEl.offsetHeight + 48) {
          const pinSt = ScrollTrigger.create({
            trigger: pinEl,
            start: 'top 84px',
            end: () =>
              `+=${Math.max(0, gridEl.offsetHeight - pinEl.offsetHeight - 40)}`,
            pin: true,
            pinSpacing: false,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          });
          activeTriggers.push(pinSt);
        }

        // 3. Scroll-drawn glowing timeline spine & progressive step illumination synced to full grid span
        const scrollRangeTrigger = gridEl ?? timelineEl;

        if (progressLineRef.current) {
          gsap.fromTo(
            progressLineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              transformOrigin: 'top center',
              scrollTrigger: {
                trigger: scrollRangeTrigger,
                start: 'top 72%',
                end: 'bottom 84%',
                scrub: 0.65,
              },
            }
          );
        }

        if (stepNodes.length > 0) {
          const focusSt = ScrollTrigger.create({
            trigger: scrollRangeTrigger,
            start: 'top 68%',
            end: 'bottom 82%',
            onEnter: () => setActiveStep(0),
            onLeave: () => setActiveStep(stepNodes.length - 1),
            onLeaveBack: () => setActiveStep(-1),
            onUpdate: (self) => {
              const idx = Math.min(
                stepNodes.length - 1,
                Math.floor(self.progress * stepNodes.length)
              );
              setActiveStep(idx);
            },
          });
          activeTriggers.push(focusSt);
        }

        // 4. Scrubbed botanical & floral parallax depth
        if (floralPrimaryRef.current) {
          gsap.fromTo(
            floralPrimaryRef.current,
            { rotation: -12, scale: 0.92 },
            {
              rotation: 14,
              scale: 1.06,
              ease: 'none',
              scrollTrigger: {
                trigger: scrollRangeTrigger,
                start: 'top 80%',
                end: 'bottom 25%',
                scrub: 0.95,
              },
            }
          );
        }

        if (floralAccentTopRef.current) {
          gsap.fromTo(
            floralAccentTopRef.current,
            { yPercent: -14, rotation: -6 },
            {
              yPercent: 18,
              rotation: 9,
              ease: 'none',
              scrollTrigger: {
                trigger: scrollRangeTrigger,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.1,
              },
            }
          );
        }

        if (floralAccentBottomRef.current) {
          gsap.fromTo(
            floralAccentBottomRef.current,
            { yPercent: 16, rotation: 8 },
            {
              yPercent: -14,
              rotation: -7,
              ease: 'none',
              scrollTrigger: {
                trigger: scrollRangeTrigger,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.0,
              },
            }
          );
        }

        return () => {
          activeTriggers.forEach((st) => st.kill());
          setActiveStep(-1);
        };
      },
      root
    );

    // MOBILE / TABLET (< 1024px): No pinning, lightweight per-step reveals & focus
    mm.add(
      '(max-width: 1023px)',
      () => {
        const activeTriggers: ScrollTrigger[] = [];

        if (progressLineRef.current) {
          gsap.fromTo(
            progressLineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              transformOrigin: 'top center',
              scrollTrigger: {
                trigger: timelineEl,
                start: 'top 76%',
                end: 'bottom 70%',
                scrub: 0.55,
              },
            }
          );
        }

        stepNodes.forEach((item, idx) => {
          const { nodeDot, connector, box, num, words, desc } =
            primeStepElements(item);

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: item,
              start: 'top 88%',
              once: true,
            },
          });

          if (nodeDot) {
            tl.from(
              nodeDot,
              {
                scale: 0.5,
                opacity: 0,
                duration: 0.35,
                ease: CHOREOGRAPHY.easeSpring,
                clearProps: 'transform,opacity',
              },
              0
            );
          }

          if (connector) {
            tl.from(
              connector,
              {
                scaleX: 0,
                duration: 0.35,
                ease: CHOREOGRAPHY.easeOut,
                transformOrigin: 'left center',
                clearProps: 'transform',
              },
              0.05
            );
          }

          if (box) {
            tl.from(
              box,
              {
                y: 22,
                opacity: 0,
                scale: 0.97,
                duration: 0.58,
                ease: CHOREOGRAPHY.easeOut,
                clearProps: 'transform,opacity',
              },
              0.08
            );
          }

          if (num) {
            tl.from(
              num,
              {
                scale: 0.72,
                opacity: 0,
                duration: 0.5,
                ease: CHOREOGRAPHY.easeSpring,
                clearProps: 'transform,opacity',
              },
              0.15
            );
          }

          if (words.length > 0) {
            tl.from(
              words,
              {
                yPercent: 110,
                opacity: 0,
                duration: 0.48,
                stagger: 0.045,
                ease: CHOREOGRAPHY.easeOut,
                clearProps: 'transform,opacity',
              },
              0.2
            );
          }

          if (desc) {
            tl.from(
              desc,
              {
                y: 8,
                opacity: 0,
                duration: 0.45,
                ease: CHOREOGRAPHY.easeOut,
                clearProps: 'transform,opacity',
              },
              0.26
            );
          }

          const focusSt = ScrollTrigger.create({
            trigger: item,
            start: 'top 66%',
            end: 'bottom 36%',
            onEnter: () => setActiveStep(idx),
            onEnterBack: () => setActiveStep(idx),
            onLeave: () => item.removeAttribute('data-active'),
            onLeaveBack: () => item.removeAttribute('data-active'),
          });
          activeTriggers.push(focusSt);
        });

        return () => {
          activeTriggers.forEach((st) => st.kill());
          setActiveStep(-1);
        };
      },
      root
    );

    return () => {
      mm.revert();
    };
  }, [sectionGridRef]);

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col overflow-hidden border-b border-[var(--border-hairline)] p-5 sm:p-8 lg:col-span-6 lg:border-r lg:border-b-0 dark:bg-[radial-gradient(ellipse_85%_65%_at_18%_22%,rgba(165,42,69,0.16)_0%,rgba(38,8,15,0.38)_45%,rgba(8,4,5,0.94)_100%)]"
    >
      {/* Independent ambient decorative floral silhouettes */}
      <svg
        ref={floralAccentTopRef}
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute -top-6 right-6 z-0 h-32 w-32 opacity-[0.12] will-change-transform dark:opacity-[0.18]"
      >
        <path
          d="M60 12C68 30 84 36 92 52C76 58 68 70 60 88C52 70 44 58 28 52C36 36 52 30 60 12Z"
          fill="#A52A45"
        />
        <path
          d="M36 36C52 40 62 54 64 70C48 72 34 64 24 50C28 42 32 38 36 36Z"
          fill="#6E1428"
        />
      </svg>

      <svg
        ref={floralAccentBottomRef}
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute right-10 bottom-10 z-0 h-28 w-28 opacity-[0.1] will-change-transform dark:opacity-[0.16]"
      >
        <path
          d="M60 18C66 32 78 36 84 48C72 54 66 64 60 78C54 64 48 54 36 48C42 36 54 32 60 18Z"
          fill="#C63B59"
        />
        <path
          d="M60 74C60 88 57 98 52 106"
          stroke="#A52A45"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Pinnable inner track for balanced desktop scroll rhythm */}
      <div ref={pinTrackRef} data-process-pin className="relative z-10 flex flex-col">
      {/* Editorial Serif Header */}
      <div className="relative z-10 mb-7">
        <div className="flex items-center gap-3 pb-3.5">
          <SplitWordsReveal
            as="h2"
            stagger={0.06}
            start="top 88%"
            segments={[
              {
                text: 'My Process',
                className:
                  'text-[#24090F] dark:bg-gradient-to-r dark:from-[#FAF0E6] dark:via-[#E8D1BC] dark:to-[#C8A48A] dark:bg-clip-text dark:text-transparent',
              },
            ]}
            className="font-editorial-serif text-[30px] leading-[1.06] font-semibold tracking-[-0.015em] sm:text-[36px]"
          />
          <FourPointStar className="h-3.5 w-3.5 shrink-0 text-[var(--accent-crimson-bright)] drop-shadow-[0_0_8px_rgba(165,42,69,0.4)]" />
        </div>
        <AnimatedHairline />
      </div>

      {/* Connected Interactive Vertical Timeline */}
      <div ref={timelineWrapRef} className="relative z-10 flex-1 pl-8 sm:pl-10">
        {/* Background static timeline rail */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-4 bottom-4 left-[11px] w-px bg-[var(--border-hairline)] sm:left-[15px]"
        />

        {/* Animated glowing timeline spine that draws itself on scroll */}
        <span
          ref={progressLineRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-4 bottom-4 left-[10.5px] w-[2px] origin-top rounded-full bg-gradient-to-b from-[#E8D1BC] via-[#C63B59] to-[#E8D1BC] shadow-[0_0_12px_rgba(198,59,89,0.65)] will-change-transform sm:left-[14.5px]"
        />

        <ol className="space-y-4 sm:space-y-5">
          {PROCESS_STEPS.map((step, index) => {
            const titleWords = step.title.split(/\s+/);
            const staggerIndent = index % 2 === 1 ? 'md:ml-3' : '';

            return (
              <li
                key={step.number}
                data-process-item
                className={`group relative ${staggerIndent}`}
              >
                {/* Glowing Timeline Node Anchor */}
                <span
                  data-timeline-node
                  aria-hidden="true"
                  className="absolute top-1/2 -left-[27px] z-20 flex h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] transition-all duration-300 group-hover:scale-115 group-hover:border-[#E8D1BC] group-data-[active=true]:scale-115 group-data-[active=true]:border-[#E8D1BC] group-data-[active=true]:shadow-[0_0_14px_rgba(198,59,89,0.75)] sm:-left-[31px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-crimson-bright)] transition-colors duration-300 group-hover:bg-[#E8D1BC] group-data-[active=true]:bg-[#E8D1BC]" />
                </span>

                {/* Horizontal Timeline Arm connecting Node to Box */}
                <span
                  data-timeline-arm
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 -left-[12px] z-10 h-px w-3.5 -translate-y-1/2 bg-gradient-to-r from-[var(--accent-crimson-bright)] to-[var(--border-strong)] transition-opacity duration-300 group-data-[active=true]:opacity-100 sm:-left-[16px] sm:w-4"
                />

                {/* 3D Perspective Container */}
                <div data-process-box style={{ perspective: 950 }}>
                  <motion.div
                    animate={
                      prefersReduced
                        ? undefined
                        : { y: [-1.5, 1.5, -1.5] }
                    }
                    transition={
                      prefersReduced
                        ? undefined
                        : {
                            duration: 4.8 + (index % 3) * 0.6,
                            delay: index * 0.4,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }
                    }
                  >
                    <motion.div
                      whileHover={
                        prefersReduced
                          ? undefined
                          : { y: -4, rotateX: 2.8, rotateY: -2.2, scale: 1.01 }
                      }
                      transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                      className="relative rounded-[10px] p-[1px] transition-shadow duration-400 shadow-[0_14px_28px_-14px_rgba(36,9,15,0.14)] group-hover:shadow-[0_18px_36px_-14px_rgba(165,42,69,0.28)] group-data-[active=true]:shadow-[0_20px_40px_-14px_rgba(165,42,69,0.34)] dark:shadow-[0_16px_36px_-14px_rgba(0,0,0,0.88)]"
                    >
                    {/* Burgundy & Champagne Gradient Border Rim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[10px] bg-[linear-gradient(135deg,rgba(232,209,188,0.28)_0%,rgba(165,42,69,0.44)_50%,rgba(232,209,188,0.2)_100%)] opacity-55 transition-opacity duration-400 group-hover:opacity-100 group-data-[active=true]:opacity-100"
                    />

                    {/* Thin animated border gleam */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[10px]"
                    >
                      {!prefersReduced && (
                        <span
                          style={{ animationDelay: `${index * 1.3}s` }}
                          className="animate-border-glide absolute -inset-y-6 left-0 w-1/3 bg-[linear-gradient(108deg,transparent_22%,rgba(232,209,188,0.22)_50%,transparent_78%)] opacity-30"
                        />
                      )}
                    </div>

                    {/* Layered Dark Burgundy Process Card */}
                    <div className="relative flex items-center gap-4 overflow-hidden rounded-[9px] bg-[var(--bg-surface-elevated)] px-5 py-4.5 sm:gap-5 sm:px-6 sm:py-5 dark:bg-[linear-gradient(155deg,#250810_0%,#120408_48%,#090305_100%)]">
                      {/* Soft internal top specular hairline */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-[#E8D1BC]/30 to-transparent opacity-45 transition-opacity duration-300 group-hover:opacity-90 group-data-[active=true]:opacity-90"
                      />

                      {/* Soft internal crimson radial lighting */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_45%,rgba(165,42,69,0.16)_0%,transparent_64%)] opacity-45 transition-opacity duration-400 group-hover:opacity-95 group-data-[active=true]:opacity-95"
                      />

                      {/* Oversized Cormorant Garamond Editorial Serif Number */}
                      <span
                        data-step-number
                        aria-hidden="true"
                        className="font-editorial-serif relative z-10 w-13 shrink-0 text-[42px] leading-none font-semibold italic tabular-nums tracking-tight text-[var(--text-primary)]/90 transition-colors duration-300 group-hover:text-[var(--accent-crimson)] group-data-[active=true]:text-[var(--accent-crimson-bright)] sm:w-15 sm:text-[50px] dark:group-hover:text-[#E8D1BC]"
                      >
                        {step.number}
                      </span>

                      {/* Subtle vertical champagne-crimson hairline separator */}
                      <span
                        aria-hidden="true"
                        className="relative z-10 h-11 w-px shrink-0 bg-gradient-to-b from-transparent via-[var(--border-strong)] to-transparent"
                      />

                      {/* Condensed Display Uppercase Title + Modern Geometric Sans Description */}
                      <div className="relative z-10 min-w-0 flex-1">
                        <h3 className="font-condensed-display text-[22px] leading-none font-bold tracking-[0.07em] text-[var(--text-primary)] uppercase transition-colors duration-200 group-hover:text-[#24090F] group-data-[active=true]:text-[#24090F] sm:text-[24px] dark:group-hover:text-[#FAF0E6] dark:group-data-[active=true]:text-[#FAF0E6]">
                          {titleWords.map((word, wIdx) => (
                            <Fragment key={`${step.number}-${word}-${wIdx}`}>
                              {wIdx > 0 && ' '}
                              <span className="inline-block overflow-hidden align-bottom">
                                <span
                                  data-step-word
                                  className="inline-block will-change-transform"
                                >
                                  {word}
                                </span>
                              </span>
                            </Fragment>
                          ))}
                        </h3>

                        <p
                          data-step-desc
                          className="font-sans-ui mt-2 text-[13px] leading-[1.6] text-[var(--text-muted)]"
                        >
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                  </motion.div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Editorial Botanical Medallion & Philosophy Footer */}
      <div className="relative z-10 mt-7 flex flex-col items-center gap-4 border-t border-[var(--border-hairline)] pt-6 text-center sm:flex-row sm:text-left">
        <div
          aria-hidden="true"
          className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)]/70 bg-[radial-gradient(circle_at_54%_38%,rgba(165,45,69,0.36)_0%,rgba(38,8,15,0.48)_54%,transparent_82%)] shadow-[inset_0_0_24px_rgba(165,42,69,0.2)]"
        >
          <svg
            ref={floralPrimaryRef}
            viewBox="0 0 120 120"
            className="h-18 w-18 opacity-95 will-change-transform"
            fill="none"
          >
            <path
              d="M60 18C66 32 78 36 84 48C72 54 66 64 60 78C54 64 48 54 36 48C42 36 54 32 60 18Z"
              fill="#B6304C"
              fillOpacity="0.78"
            />
            <path
              d="M42 34C54 38 62 48 64 62C52 64 40 58 32 46C35 40 38 36 42 34Z"
              fill="#7A182D"
              fillOpacity="0.86"
            />
            <path
              d="M78 34C66 38 58 48 56 62C68 64 80 58 88 46C85 40 82 36 78 34Z"
              fill="#D44866"
              fillOpacity="0.58"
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
              fillOpacity="0.78"
            />
          </svg>
        </div>

        <div className="space-y-1">
          <p className="font-mono-label text-[10.5px] font-medium tracking-[0.2em] text-[var(--accent-crimson-bright)] uppercase">
            Design Philosophy
          </p>
          <blockquote className="font-editorial-serif text-[20px] leading-snug font-medium italic text-[var(--text-primary)]/95 sm:text-[22px]">
            &ldquo;A thoughtful process for{' '}
            <span className="font-cursive-script not-italic text-[1.42em] text-[var(--accent-crimson-bright)]">
              meaningful
            </span>{' '}
            results.&rdquo;
          </blockquote>
        </div>
      </div>
      </div>
    </div>
  );
}
