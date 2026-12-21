import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'motion/react';
import { FourPointStar } from '@/src/components/decor/EditorialMarks';
import { AudioSpectrumVisual } from '@/src/components/hobbies/AudioSpectrumVisual';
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
  BEYOND_THE_CODE_META,
  HOBBIES,
  type HobbyId,
} from '@/src/data/hobbies';
import { usePerformanceProfile } from '@/src/hooks/usePerformanceProfile';

interface MediaStageProps {
  src?: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  alt?: string;
  fallbackTitle: string;
  aspectClass: string;
  imgDataAttr?: string;
  className?: string;
}

function HobbyImageStage({
  src,
  srcSet,
  sizes,
  width,
  height,
  alt,
  fallbackTitle,
  aspectClass,
  imgDataAttr,
  className = '',
}: MediaStageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[linear-gradient(155deg,#1d070c_0%,#0e0406_55%,#070304_100%)] ${aspectClass} ${className}`}
    >
      {src && !hasError ? (
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          width={width}
          height={height}
          alt={alt ?? fallbackTitle}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          {...(imgDataAttr ? { [imgDataAttr]: 'true' } : {})}
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_50%_45%,rgba(165,42,69,0.28)_0%,rgba(18,5,8,0.95)_75%)] p-6 text-center"
        >
          <FourPointStar className="h-5 w-5 text-[#E8D1BC]/70" />
          <span className="font-mono-label text-[10px] tracking-[0.2em] text-[#E8D1BC]/65 uppercase">
            {fallbackTitle}
          </span>
        </div>
      )}
    </div>
  );
}

const FOOTBALL = HOBBIES[0];
const GUITAR = HOBBIES[1];
const MUSIC = HOBBIES[2];
const CINEMA = HOBBIES[3];

export function BeyondTheCodeSection() {
  const prefersReduced = useReducedMotion();
  const { allowRichEffects, allowAmbientMotion } = usePerformanceProfile();
  const sectionRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);

  const [activeChapter, setActiveChapter] = useState<HobbyId>('football');
  const [footballTilt, setFootballTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 40 });
  const [guitarPluckKey, setGuitarPluckKey] = useState(0);

  const handleFootballPointerMove = (
    event: ReactPointerEvent<HTMLElement>
  ) => {
    if (prefersReduced || !allowRichEffects || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setFootballTilt({
      rx: Number((-ny * 5.2).toFixed(2)),
      ry: Number((nx * 6.2).toFixed(2)),
      gx: Math.round(((event.clientX - rect.left) / rect.width) * 100),
      gy: Math.round(((event.clientY - rect.top) / rect.height) * 100),
    });
  };

  const resetFootballTilt = () => {
    setFootballTilt({ rx: 0, ry: 0, gx: 50, gy: 40 });
  };

  const jumpToChapter = (id: HobbyId) => {
    const el = sectionRef.current?.querySelector<HTMLElement>(
      `[data-hobby-chapter="${id}"]`
    );
    if (!el) return;
    setActiveChapter(id);
    el.scrollIntoView({
      behavior: checkReducedMotion() ? 'auto' : 'smooth',
      block: 'center',
    });
  };

  useEffect(() => {
    ensureScrollTrigger();
    const root = sectionRef.current;
    if (!root || checkReducedMotion()) return;

    const chapters = Array.from(
      root.querySelectorAll<HTMLElement>('[data-hobby-chapter]')
    );
    const mm = gsap.matchMedia();

    const setupHobbyChoreography = (isDesktop: boolean) => {
      const triggers: ScrollTrigger[] = [];

      // Scroll-linked subtle progress rail across the 4 hobby chapters
      if (progressBarRef.current) {
        const progressTween = gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0.25 },
          {
            scaleX: 1,
            ease: 'none',
            transformOrigin: 'left center',
            scrollTrigger: {
              trigger: root,
              start: 'top 65%',
              end: 'bottom 78%',
              scrub: 0.55,
            },
          }
        );
        if (progressTween.scrollTrigger) {
          triggers.push(progressTween.scrollTrigger);
        }
      }

      // Active chapter tracker
      chapters.forEach((chapterEl) => {
        const chapterId = chapterEl.getAttribute('data-hobby-chapter') as HobbyId | null;
        if (!chapterId) return;
        const st = ScrollTrigger.create({
          trigger: chapterEl,
          start: 'top 62%',
          end: 'bottom 38%',
          onEnter: () => setActiveChapter(chapterId),
          onEnterBack: () => setActiveChapter(chapterId),
        });
        triggers.push(st);
      });

      // 01 — FOOTBALL: Gradual floodlight sweep & smooth clip-path reveal
      const footballEl = root.querySelector<HTMLElement>(
        '[data-hobby-chapter="football"]'
      );
      if (footballEl) {
        const maskEl = footballEl.querySelector<HTMLElement>('[data-football-mask]');
        const beamEl = footballEl.querySelector<HTMLElement>('[data-football-beam]');
        const metaItems = footballEl.querySelectorAll<HTMLElement>('[data-chapter-stagger]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: footballEl,
            start: isDesktop ? 'top 84%' : 'top 88%',
            once: true,
          },
        });

        tl.from(footballEl, {
          y: isDesktop ? 32 : 22,
          opacity: 0,
          duration: 0.78,
          ease: CHOREOGRAPHY.easeOut,
          clearProps: 'transform,opacity',
        });

        if (maskEl) {
          tl.from(
            maskEl,
            {
              clipPath: 'inset(12% 0% 0% 0%)',
              scale: 1.06,
              duration: 0.95,
              ease: CHOREOGRAPHY.easeOut,
              clearProps: 'clipPath,transform',
            },
            0.08
          );
        }

        if (beamEl) {
          tl.fromTo(
            beamEl,
            { xPercent: -45, opacity: 0 },
            {
              xPercent: 45,
              opacity: 0.75,
              duration: 1.35,
              ease: CHOREOGRAPHY.easeInOut,
              clearProps: 'transform',
            },
            0.18
          );
        }

        if (metaItems.length > 0) {
          tl.from(
            metaItems,
            {
              y: 16,
              opacity: 0,
              duration: 0.6,
              stagger: 0.08,
              ease: CHOREOGRAPHY.easeOut,
              clearProps: 'transform,opacity',
            },
            0.22
          );
        }
      }

      // 02 — PLAYING GUITAR: Slow vignette emergence + diagonal light reveal
      const guitarEl = root.querySelector<HTMLElement>(
        '[data-hobby-chapter="guitar"]'
      );
      if (guitarEl) {
        const vignetteEl = guitarEl.querySelector<HTMLElement>('[data-guitar-vignette]');
        const metaItems = guitarEl.querySelectorAll<HTMLElement>('[data-chapter-stagger]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: guitarEl,
            start: isDesktop ? 'top 82%' : 'top 88%',
            once: true,
          },
        });

        tl.from(guitarEl, {
          y: isDesktop ? 38 : 24,
          rotateY: isDesktop ? -4 : 0,
          opacity: 0,
          transformPerspective: CHOREOGRAPHY.perspective,
          duration: 0.85,
          ease: CHOREOGRAPHY.easeOut,
          clearProps: 'transform,opacity',
        });

        if (vignetteEl) {
          tl.from(
            vignetteEl,
            {
              scale: 1.12,
              opacity: 0.25,
              duration: 1.1,
              ease: CHOREOGRAPHY.easeOut,
              clearProps: 'transform,opacity',
            },
            0.08
          );
        }

        if (metaItems.length > 0) {
          tl.from(
            metaItems,
            {
              y: 14,
              opacity: 0,
              duration: 0.58,
              stagger: 0.08,
              ease: CHOREOGRAPHY.easeOut,
              clearProps: 'transform,opacity',
            },
            0.24
          );
        }
      }

      // 03 — LISTENING TO MUSIC: Sonic emergence
      const musicEl = root.querySelector<HTMLElement>(
        '[data-hobby-chapter="music"]'
      );
      if (musicEl) {
        const metaItems = musicEl.querySelectorAll<HTMLElement>('[data-chapter-stagger]');
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: musicEl,
            start: isDesktop ? 'top 84%' : 'top 88%',
            once: true,
          },
        });

        tl.from(musicEl, {
          y: isDesktop ? 30 : 20,
          scale: 0.97,
          opacity: 0,
          duration: 0.8,
          ease: CHOREOGRAPHY.easeOut,
          clearProps: 'transform,opacity',
        });

        if (metaItems.length > 0) {
          tl.from(
            metaItems,
            {
              y: 14,
              opacity: 0,
              duration: 0.56,
              stagger: 0.08,
              ease: CHOREOGRAPHY.easeOut,
              clearProps: 'transform,opacity',
            },
            0.18
          );
        }
      }

      // 04 — WATCHING MOVIES: Widescreen curtain clip-path + scrubbed parallax depth
      const cinemaEl = root.querySelector<HTMLElement>(
        '[data-hobby-chapter="cinema"]'
      );
      if (cinemaEl) {
        const widescreenEl = cinemaEl.querySelector<HTMLElement>(
          '[data-cinema-curtain]'
        );
        const cinemaImgEl = cinemaEl.querySelector<HTMLElement>('[data-cinema-img]');
        const metaItems = cinemaEl.querySelectorAll<HTMLElement>('[data-chapter-stagger]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: cinemaEl,
            start: isDesktop ? 'top 84%' : 'top 88%',
            once: true,
          },
        });

        tl.from(cinemaEl, {
          y: isDesktop ? 30 : 20,
          opacity: 0,
          duration: 0.78,
          ease: CHOREOGRAPHY.easeOut,
          clearProps: 'transform,opacity',
        });

        if (widescreenEl) {
          tl.from(
            widescreenEl,
            {
              clipPath: isDesktop
                ? 'inset(0% 34% 0% 34%)'
                : 'inset(10% 0% 10% 0%)',
              duration: 1.05,
              ease: CHOREOGRAPHY.easeOut,
              clearProps: 'clipPath',
            },
            0.08
          );
        }

        if (metaItems.length > 0) {
          tl.from(
            metaItems,
            {
              y: 16,
              opacity: 0,
              duration: 0.62,
              stagger: 0.08,
              ease: CHOREOGRAPHY.easeOut,
              clearProps: 'transform,opacity',
            },
            0.25
          );
        }

        if (cinemaImgEl && isDesktop) {
          const parallaxTween = gsap.fromTo(
            cinemaImgEl,
            { yPercent: -5, scale: 1.08 },
            {
              yPercent: 5,
              scale: 1.08,
              ease: 'none',
              scrollTrigger: {
                trigger: cinemaEl,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.85,
              },
            }
          );
          if (parallaxTween.scrollTrigger) {
            triggers.push(parallaxTween.scrollTrigger);
          }
        }
      }

      // Closing manifesto reveal
      const manifestoEl = root.querySelector<HTMLElement>('[data-beyond-manifesto]');
      if (manifestoEl) {
        gsap.from(manifestoEl, {
          y: 20,
          opacity: 0,
          duration: 0.78,
          ease: CHOREOGRAPHY.easeOut,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: manifestoEl,
            start: 'top 88%',
            once: true,
          },
        });
      }

      return () => {
        triggers.forEach((st) => st.kill());
      };
    };

    mm.add('(min-width: 1024px)', () => setupHobbyChoreography(true), root);
    mm.add('(max-width: 1023px)', () => setupHobbyChoreography(false), root);

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <EditorialBand
      id="beyond-the-code"
      className="relative overflow-hidden dark:bg-[radial-gradient(ellipse_90%_55%_at_50%_0%,rgba(165,42,69,0.16)_0%,rgba(26,6,11,0.45)_44%,rgba(8,5,5,0.96)_100%)]"
    >
      <div ref={sectionRef} className="relative">
        {/* Subtle Editorial Corner Botanical Silhouette */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          fill="none"
          className="pointer-events-none absolute -top-8 -right-6 z-0 h-36 w-36 opacity-[0.09] dark:opacity-[0.14]"
        >
          <path
            d="M60 12C68 30 84 36 92 52C76 58 68 70 60 88C52 70 44 58 28 52C36 36 52 30 60 12Z"
            fill="#A52A45"
          />
          <path
            d="M60 84C60 98 56 108 50 116"
            stroke="#C8A48A"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>

        {/* SECTION HEADER + INTERACTIVE CHAPTER TRACKER */}
        <header className="relative z-10 mb-8 sm:mb-10">
          <div className="flex flex-col justify-between gap-6 pb-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono-label text-[10.5px] font-medium tracking-[0.22em] text-[var(--accent-crimson-bright)] uppercase">
                  {BEYOND_THE_CODE_META.eyebrow}
                </span>
                <FourPointStar className="h-3 w-3 text-[var(--accent-crimson-bright)]" />
                <span className="font-mono-label text-[10.5px] tracking-[0.2em] text-[var(--text-subtle)] uppercase">
                  {BEYOND_THE_CODE_META.sectionTitle}
                </span>
              </div>

              <SplitWordsReveal
                as="h2"
                stagger={0.05}
                start="top 88%"
                segments={[
                  {
                    text: BEYOND_THE_CODE_META.headline,
                    className:
                      'text-[#24090F] dark:bg-gradient-to-r dark:from-[#FAF0E6] dark:via-[#E8D1BC] dark:to-[#C8A48A] dark:bg-clip-text dark:text-transparent',
                  },
                ]}
                className="font-editorial-serif text-[34px] leading-[1.02] font-semibold tracking-[-0.015em] sm:text-[44px] lg:text-[50px]"
              />

              <p className="font-sans-ui max-w-xl text-sm leading-[1.75] text-[var(--text-muted)] sm:text-[15px]">
                {BEYOND_THE_CODE_META.supportingLine}
              </p>
            </div>

            {/* Minimal Interactive Scroll Progress & Chapter Jump Rail */}
            <div className="w-full shrink-0 lg:w-72">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono-label text-[10px] tracking-[0.2em] text-[var(--text-subtle)] uppercase">
                  Chapters
                </span>
                <span className="font-mono-label text-[10px] tracking-[0.18em] text-[var(--accent-crimson-bright)] uppercase">
                  {HOBBIES.find((h) => h.id === activeChapter)?.number ?? '01'} / 04
                </span>
              </div>

              <div className="relative h-px w-full bg-[var(--border-hairline)]">
                <span
                  ref={progressBarRef}
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-full origin-left bg-gradient-to-r from-[#E8D1BC] via-[#C63B59] to-[#E8D1BC] shadow-[0_0_10px_rgba(198,59,89,0.5)]"
                />
              </div>

              <nav aria-label="Hobby chapters" className="mt-2.5 grid grid-cols-4 gap-1.5">
                {HOBBIES.map((hobby) => {
                  const isActive = activeChapter === hobby.id;
                  return (
                    <button
                      key={hobby.id}
                      type="button"
                      onClick={() => jumpToChapter(hobby.id)}
                      className={`font-mono-label flex min-h-[44px] items-center justify-center rounded-[6px] border text-[11px] tracking-[0.16em] transition-all duration-250 ${
                        isActive
                          ? 'border-[var(--accent-crimson-bright)] bg-[var(--accent-crimson)]/15 text-[var(--text-primary)] shadow-[0_0_14px_rgba(165,42,69,0.22)] dark:border-[#E8D1BC]/45 dark:bg-[#26080f]/90 dark:text-[#FAF0E6]'
                          : 'border-[var(--border-hairline)] bg-transparent text-[var(--text-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {hobby.number}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          <AnimatedHairline />
        </header>

        {/* ASYMMETRICAL EDITORIAL VISUAL WORLDS */}
        <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
          {/* 01 — FOOTBALL (WIDE 7-COL FLOODLIT STAGE WITH POINTER 3D TILT) */}
          <article
            data-hobby-chapter="football"
            onPointerMove={handleFootballPointerMove}
            onPointerLeave={resetFootballTilt}
            style={{ perspective: 1100 }}
            className="lg:col-span-7"
          >
            <div
              style={
                prefersReduced
                  ? undefined
                  : {
                      transform: `rotateX(${footballTilt.rx}deg) rotateY(${footballTilt.ry}deg)`,
                      transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }
              }
              className="group relative flex h-full flex-col rounded-[10px] p-[1px] shadow-[0_18px_38px_-16px_rgba(36,9,15,0.18)] dark:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.9)]"
            >
              {/* Emerald-into-Burgundy & Champagne Perimeter Rim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[10px] bg-[linear-gradient(135deg,rgba(232,209,188,0.32)_0%,rgba(22,84,54,0.42)_42%,rgba(165,42,69,0.48)_100%)] opacity-60 transition-opacity duration-400 group-hover:opacity-100"
              />

              <div className="relative flex h-full flex-col overflow-hidden rounded-[9px] bg-[var(--bg-surface-elevated)] dark:bg-[linear-gradient(160deg,#1a0a0e_0%,#110407_55%,#070304_100%)]">
                {/* Visual Pitch Stage */}
                <div data-football-mask className="relative overflow-hidden">
                  <HobbyImageStage
                    src={FOOTBALL.imageUrl}
                    srcSet={FOOTBALL.imageSrcSet}
                    sizes="(max-width: 1023px) 100vw, 650px"
                    width={FOOTBALL.imageWidth}
                    height={FOOTBALL.imageHeight}
                    alt={FOOTBALL.imageAlt}
                    fallbackTitle="01 — Football"
                    aspectClass="aspect-[16/10]"
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Deep emerald-into-burgundy stadium atmosphere grading */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,5,5,0.2)_0%,rgba(14,42,29,0.22)_48%,rgba(20,5,9,0.92)_100%)]"
                  />

                  {/* Interactive Pointer Floodlight Specular Glow */}
                  <div
                    aria-hidden="true"
                    style={{
                      background: `radial-gradient(circle 240px at ${footballTilt.gx}% ${footballTilt.gy}%, rgba(232,209,188,0.18) 0%, rgba(165,42,69,0.08) 45%, transparent 72%)`,
                    }}
                    className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {/* Animated Floodlight Sweep Beam */}
                  <div
                    data-football-beam
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-y-12 left-0 w-1/2 -skew-x-18 bg-[linear-gradient(95deg,transparent_15%,rgba(250,240,230,0.16)_50%,transparent_85%)] opacity-40"
                  />

                  {/* Subtle Tactical Pitch Geometry Overlay */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 400 240"
                    fill="none"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14] transition-opacity duration-400 group-hover:opacity-[0.26]"
                  >
                    <circle
                      cx="200"
                      cy="120"
                      r="42"
                      stroke="#E8D1BC"
                      strokeWidth="1"
                      strokeDasharray="3 4"
                    />
                    <line
                      x1="200"
                      y1="14"
                      x2="200"
                      y2="226"
                      stroke="#E8D1BC"
                      strokeWidth="0.9"
                      strokeOpacity="0.65"
                    />
                  </svg>

                  {/* Top Eyebrow & Oversized Chapter Numeral */}
                  <div className="pointer-events-none absolute inset-x-5 top-4 flex items-start justify-between gap-4 sm:inset-x-6 sm:top-5">
                    <span className="font-mono-label rounded-[4px] border border-[#E8D1BC]/25 bg-black/55 px-2.5 py-1 text-[10px] tracking-[0.2em] text-[#E8D1BC] uppercase backdrop-blur-xs">
                      {FOOTBALL.tag}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-editorial-serif text-[46px] leading-none font-semibold italic text-[#FAF0E6]/85 drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)] sm:text-[56px]"
                    >
                      {FOOTBALL.number}
                    </span>
                  </div>
                </div>

                {/* Editorial Copy Area */}
                <div className="relative flex flex-1 flex-col justify-between gap-3 p-5 sm:p-6">
                  <div className="space-y-2">
                    <h3
                      data-chapter-stagger
                      className="font-condensed-display text-[28px] leading-[1.02] font-bold tracking-[0.05em] text-[var(--text-primary)] uppercase sm:text-[32px]"
                    >
                      {FOOTBALL.title}
                    </h3>
                    <p
                      data-chapter-stagger
                      className="font-sans-ui max-w-lg text-[14px] leading-[1.7] text-[var(--text-muted)]"
                    >
                      {FOOTBALL.description}
                    </p>
                  </div>

                  <div
                    data-chapter-stagger
                    className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-3"
                  >
                    <span className="font-mono-label text-[10px] tracking-[0.18em] text-[var(--accent-crimson-bright)] uppercase">
                      {FOOTBALL.moodLabel}
                    </span>
                    <FourPointStar className="h-3 w-3 text-[var(--accent-crimson-bright)] opacity-75 transition-transform duration-300 group-hover:rotate-45" />
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* 02 — PLAYING GUITAR (TALL 5-COL ACOUSTIC CHAPTER WITH FLOATING NOTES) */}
          <article data-hobby-chapter="guitar" className="lg:col-span-5">
            <motion.div
              whileHover={
                prefersReduced ? undefined : { y: -4, scale: 1.008 }
              }
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              onClick={() => setGuitarPluckKey((k) => k + 1)}
              className="group relative flex h-full flex-col rounded-[10px] p-[1px] shadow-[0_18px_38px_-16px_rgba(36,9,15,0.18)] dark:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.9)]"
            >
              {/* Warm Amber & Burgundy Rim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[10px] bg-[linear-gradient(145deg,rgba(232,209,188,0.34)_0%,rgba(165,42,69,0.44)_50%,rgba(200,164,138,0.22)_100%)] opacity-60 transition-opacity duration-400 group-hover:opacity-100"
              />

              {/* Subtle animated border glide */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-[10px]"
              >
                {!prefersReduced && (
                  <span className="animate-border-glide absolute -inset-y-6 left-0 w-1/3 bg-[linear-gradient(108deg,transparent_22%,rgba(232,209,188,0.24)_50%,transparent_78%)] opacity-35" />
                )}
              </div>

              <div className="relative flex h-full flex-col overflow-hidden rounded-[9px] bg-[var(--bg-surface-elevated)] dark:bg-[linear-gradient(160deg,#240810_0%,#120408_50%,#070304_100%)]">
                {/* Acoustic Visual Stage */}
                <div data-guitar-vignette className="relative overflow-hidden">
                  <HobbyImageStage
                    src={GUITAR.imageUrl}
                    srcSet={GUITAR.imageSrcSet}
                    sizes="(max-width: 1023px) 100vw, 460px"
                    width={GUITAR.imageWidth}
                    height={GUITAR.imageHeight}
                    alt={GUITAR.imageAlt}
                    fallbackTitle="02 — Playing Guitar"
                    aspectClass="aspect-[4/3]"
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />

                  {/* Deep Vignette Emergence Overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_55%_44%,transparent_18%,rgba(14,4,7,0.72)_82%,#0a0305_100%)]"
                  />

                  {/* Diagonal Champagne Light Sweep on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-y-10 -left-1/2 w-1/2 -translate-x-full skew-x-[-22deg] bg-[linear-gradient(105deg,transparent_20%,rgba(232,209,188,0.26)_50%,transparent_80%)] opacity-0 transition-all duration-750 ease-out group-hover:translate-x-[350%] group-hover:opacity-100"
                  />

                  {/* Interactive Acoustic Resonance Ripple on Click */}
                  {guitarPluckKey > 0 && !prefersReduced && (
                    <motion.span
                      key={guitarPluckKey}
                      aria-hidden="true"
                      initial={{ scale: 0.45, opacity: 0.7 }}
                      animate={{ scale: 1.9, opacity: 0 }}
                      transition={{ duration: 0.9, ease: 'easeOut' }}
                      className="pointer-events-none absolute top-1/2 left-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E8D1BC]/65"
                    />
                  )}

                  {/* Delicate Sparse Floating Musical-Note SVG Silhouettes */}
                  {!prefersReduced && allowAmbientMotion && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute right-5 bottom-4 flex gap-4 opacity-70"
                    >
                      <motion.svg
                        viewBox="0 0 24 24"
                        fill="none"
                        animate={{ y: [0, -10, 0], opacity: [0.35, 0.85, 0.35] }}
                        transition={{
                          duration: 4.4,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="h-4 w-4 text-[#E8D1BC]"
                      >
                        <path
                          d="M9 17V6L19 4V15"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle
                          cx="6.5"
                          cy="17.5"
                          r="2.5"
                          stroke="currentColor"
                          strokeWidth="1.4"
                        />
                        <circle
                          cx="16.5"
                          cy="15.5"
                          r="2.5"
                          stroke="currentColor"
                          strokeWidth="1.4"
                        />
                      </motion.svg>

                      <motion.svg
                        viewBox="0 0 24 24"
                        fill="none"
                        animate={{ y: [2, -8, 2], opacity: [0.25, 0.7, 0.25] }}
                        transition={{
                          duration: 5.2,
                          delay: 0.8,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="h-3.5 w-3.5 text-[#C63B59]"
                      >
                        <path
                          d="M12 18V5L18 7"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle
                          cx="9.5"
                          cy="18"
                          r="2.4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                      </motion.svg>
                    </div>
                  )}

                  {/* Top Eyebrow & Chapter Numeral */}
                  <div className="pointer-events-none absolute inset-x-5 top-4 flex items-start justify-between gap-4">
                    <span className="font-mono-label rounded-[4px] border border-[#E8D1BC]/25 bg-black/55 px-2.5 py-1 text-[10px] tracking-[0.2em] text-[#E8D1BC] uppercase backdrop-blur-xs">
                      {GUITAR.tag}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-editorial-serif text-[46px] leading-none font-semibold italic text-[#FAF0E6]/85 drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]"
                    >
                      {GUITAR.number}
                    </span>
                  </div>
                </div>

                {/* Editorial Copy Area */}
                <div className="relative flex flex-1 flex-col justify-between gap-3 p-5 sm:p-6">
                  <div className="space-y-2">
                    <h3
                      data-chapter-stagger
                      className="font-condensed-display text-[26px] leading-[1.04] font-bold tracking-[0.05em] text-[var(--text-primary)] uppercase sm:text-[29px]"
                    >
                      {GUITAR.title}
                    </h3>
                    <p
                      data-chapter-stagger
                      className="font-sans-ui text-[14px] leading-[1.7] text-[var(--text-muted)]"
                    >
                      {GUITAR.description}
                    </p>
                  </div>

                  <div
                    data-chapter-stagger
                    className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-3"
                  >
                    <span className="font-mono-label text-[10px] tracking-[0.18em] text-[var(--accent-crimson-bright)] uppercase">
                      {GUITAR.moodLabel}
                    </span>
                    <span className="font-mono-label text-[9.5px] tracking-[0.16em] text-[var(--text-subtle)] uppercase">
                      6 Strings
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </article>

          {/* 03 — LISTENING TO MUSIC (5-COL BESPOKE VISUAL AUDIO SANCTUARY) */}
          <article data-hobby-chapter="music" className="lg:col-span-5">
            <div className="group relative flex h-full flex-col rounded-[10px] p-[1px] shadow-[0_18px_38px_-16px_rgba(36,9,15,0.18)] dark:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.9)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[10px] bg-[linear-gradient(145deg,rgba(198,59,89,0.42)_0%,rgba(232,209,188,0.28)_50%,rgba(165,42,69,0.42)_100%)] opacity-60 transition-opacity duration-400 group-hover:opacity-100"
              />

              <div className="relative flex h-full flex-col justify-between gap-5 overflow-hidden rounded-[9px] bg-[var(--bg-surface-elevated)] p-5 sm:p-6 dark:bg-[linear-gradient(160deg,#250810_0%,#120408_52%,#070304_100%)]">
                {/* Header Metadata */}
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono-label rounded-[4px] border border-[var(--border-strong)]/60 bg-[var(--bg-surface)] px-2.5 py-1 text-[10px] tracking-[0.2em] text-[var(--accent-crimson-bright)] uppercase dark:border-[#E8D1BC]/22 dark:bg-black/45 dark:text-[#E8D1BC]">
                    {MUSIC.tag}
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-editorial-serif text-[46px] leading-none font-semibold italic text-[var(--text-primary)]/85"
                  >
                    {MUSIC.number}
                  </span>
                </div>

                {/* Bespoke Visual Waveform & Harmonic Rings Stage */}
                <AudioSpectrumVisual />

                {/* Editorial Copy Area */}
                <div className="space-y-3">
                  <div className="space-y-2">
                    <h3
                      data-chapter-stagger
                      className="font-condensed-display text-[26px] leading-[1.04] font-bold tracking-[0.05em] text-[var(--text-primary)] uppercase sm:text-[29px]"
                    >
                      {MUSIC.title}
                    </h3>
                    <p
                      data-chapter-stagger
                      className="font-sans-ui text-[14px] leading-[1.7] text-[var(--text-muted)]"
                    >
                      {MUSIC.description}
                    </p>
                  </div>

                  <div
                    data-chapter-stagger
                    className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-3"
                  >
                    <span className="font-mono-label text-[10px] tracking-[0.18em] text-[var(--accent-crimson-bright)] uppercase">
                      {MUSIC.moodLabel}
                    </span>
                    <FourPointStar className="h-3 w-3 text-[var(--accent-crimson-bright)] opacity-75" />
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* 04 — WATCHING MOVIES (WIDE 7-COL WIDESCREEN FILM-STRIP & PROJECTOR STAGE) */}
          <article data-hobby-chapter="cinema" className="lg:col-span-7">
            <motion.div
              whileHover={
                prefersReduced ? undefined : { y: -4, scale: 1.006 }
              }
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="group relative flex h-full flex-col rounded-[10px] p-[1px] shadow-[0_18px_38px_-16px_rgba(36,9,15,0.18)] dark:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.9)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[10px] bg-[linear-gradient(135deg,rgba(232,209,188,0.34)_0%,rgba(165,42,69,0.46)_55%,rgba(232,209,188,0.22)_100%)] opacity-60 transition-opacity duration-400 group-hover:opacity-100"
              />

              <div className="relative flex h-full flex-col overflow-hidden rounded-[9px] bg-[var(--bg-surface-elevated)] dark:bg-[linear-gradient(160deg,#1f070d_0%,#110407_55%,#070304_100%)]">
                {/* 35mm Film Strip Top Sprocket Rail */}
                <div
                  aria-hidden="true"
                  className="flex h-5 items-center justify-between gap-2 border-b border-[#E8D1BC]/15 bg-[#090305] px-3"
                >
                  {Array.from({ length: 16 }).map((_, idx) => (
                    <span
                      key={idx}
                      className="h-2.5 w-3.5 rounded-[1.5px] border border-[#E8D1BC]/22 bg-[#17070b]"
                    />
                  ))}
                </div>

                {/* Widescreen Curtain Reveal Media Stage */}
                <div data-cinema-curtain className="relative overflow-hidden">
                  <HobbyImageStage
                    src={CINEMA.imageUrl}
                    srcSet={CINEMA.imageSrcSet}
                    sizes="(max-width: 1023px) 100vw, 650px"
                    width={CINEMA.imageWidth}
                    height={CINEMA.imageHeight}
                    alt={CINEMA.imageAlt}
                    fallbackTitle="04 — Watching Movies"
                    aspectClass="aspect-[16/9]"
                    imgDataAttr="data-cinema-img"
                  />

                  {/* Warm Projector Light & Deep Charcoal Cinema Grading */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,3,4,0.32)_0%,rgba(22,6,10,0.18)_45%,rgba(9,3,4,0.9)_100%)]"
                  />

                  {/* Subtle Film Grain Overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
                    style={{
                      backgroundImage:
                        'radial-gradient(rgba(250,240,230,0.75) 0.5px, transparent 0.5px)',
                      backgroundSize: '3px 3px',
                    }}
                  />

                  {/* Projector Flare Bloom on Hover (pure smooth radial falloff, zero blur filter) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -left-16 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(232,209,188,0.2)_0%,rgba(232,209,188,0.06)_42%,transparent_72%)] opacity-55 transition-opacity duration-500 group-hover:opacity-95"
                  />

                  {/* Top Eyebrow & Chapter Numeral */}
                  <div className="pointer-events-none absolute inset-x-5 top-4 flex items-start justify-between gap-4 sm:inset-x-6 sm:top-5">
                    <span className="font-mono-label rounded-[4px] border border-[#E8D1BC]/25 bg-black/60 px-2.5 py-1 text-[10px] tracking-[0.2em] text-[#E8D1BC] uppercase backdrop-blur-xs">
                      {CINEMA.tag}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-editorial-serif text-[46px] leading-none font-semibold italic text-[#FAF0E6]/85 drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)] sm:text-[56px]"
                    >
                      {CINEMA.number}
                    </span>
                  </div>
                </div>

                {/* 35mm Film Strip Bottom Sprocket Rail */}
                <div
                  aria-hidden="true"
                  className="flex h-5 items-center justify-between gap-2 border-y border-[#E8D1BC]/15 bg-[#090305] px-3"
                >
                  {Array.from({ length: 16 }).map((_, idx) => (
                    <span
                      key={idx}
                      className="h-2.5 w-3.5 rounded-[1.5px] border border-[#E8D1BC]/22 bg-[#17070b]"
                    />
                  ))}
                </div>

                {/* Editorial Copy Area */}
                <div className="relative flex flex-1 flex-col justify-between gap-3 p-5 sm:p-6">
                  <div className="space-y-2">
                    <h3
                      data-chapter-stagger
                      className="font-condensed-display text-[28px] leading-[1.02] font-bold tracking-[0.05em] text-[var(--text-primary)] uppercase sm:text-[32px]"
                    >
                      {CINEMA.title}
                    </h3>
                    <p
                      data-chapter-stagger
                      className="font-sans-ui max-w-xl text-[14px] leading-[1.7] text-[var(--text-muted)]"
                    >
                      {CINEMA.description}
                    </p>
                  </div>

                  <div
                    data-chapter-stagger
                    className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-3"
                  >
                    <span className="font-mono-label text-[10px] tracking-[0.18em] text-[var(--accent-crimson-bright)] uppercase">
                      {CINEMA.moodLabel}
                    </span>
                    <span className="font-mono-label text-[9.5px] tracking-[0.16em] text-[var(--text-subtle)] uppercase">
                      24 FPS · Widescreen
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </article>
        </div>

        {/* EDITORIAL CLOSING MANIFESTO */}
        <footer
          data-beyond-manifesto
          className="relative z-10 mt-8 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)]/85 px-6 py-6 text-center sm:mt-10 sm:px-8 sm:py-7 dark:bg-[linear-gradient(135deg,rgba(38,8,15,0.45)_0%,rgba(12,4,6,0.9)_52%,rgba(38,8,15,0.45)_100%)]"
        >
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-3">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-[var(--accent-crimson-bright)]" />
              <FourPointStar className="h-3.5 w-3.5 text-[var(--accent-crimson-bright)]" />
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-[var(--accent-crimson-bright)]" />
            </div>

            <p className="font-editorial-serif text-[20px] leading-[1.45] font-medium tracking-[0.03em] text-[var(--text-primary)] sm:text-[24px]">
              {BEYOND_THE_CODE_META.closingStatement}
            </p>

            <span className="font-cursive-script text-[28px] leading-none text-[var(--accent-crimson-bright)] sm:text-[32px]">
              Tusar Mallick
            </span>
          </div>
        </footer>
      </div>
    </EditorialBand>
  );
}
