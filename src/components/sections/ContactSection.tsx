import { Fragment, useEffect, useRef, useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { FourPointStar, TusarMonogram } from '@/src/components/decor/EditorialMarks';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';
import {
  CHOREOGRAPHY,
  ensureScrollTrigger,
  prefersReducedMotion,
} from '@/src/components/motion/ScrollChoreography';
import { PROFILE } from '@/src/data/profile';

export function ContactSection() {
  const [portraitError, setPortraitError] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const magneticRef = useRef<HTMLAnchorElement>(null);
  const reducedMotion = useReducedMotion();

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    'Project Inquiry — Portfolio'
  )}`;

  // Subtle burgundy glow responding smoothly to pointer movement
  const pointerX = useMotionValue(35);
  const pointerY = useMotionValue(50);
  const smoothPointerX = useSpring(pointerX, { stiffness: 110, damping: 24, mass: 0.6 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 110, damping: 24, mass: 0.6 });
  const reactiveGlowBg = useMotionTemplate`radial-gradient(520px circle at ${smoothPointerX}% ${smoothPointerY}%, rgba(198, 59, 89, 0.24) 0%, rgba(145, 22, 48, 0.1) 42%, transparent 72%)`;

  // Magnetic hover spring for SEND ME A MESSAGE button
  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const springMagX = useSpring(magX, { stiffness: 260, damping: 20, mass: 0.4 });
  const springMagY = useSpring(magY, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleSectionMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (reducedMotion || !sectionRef.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    const rect = sectionRef.current.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) * 100;
    const py = ((event.clientY - rect.top) / rect.height) * 100;
    pointerX.set(Math.max(0, Math.min(100, px)));
    pointerY.set(Math.max(0, Math.min(100, py)));
  };

  const handleButtonMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (reducedMotion || !magneticRef.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    const rect = magneticRef.current.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.24;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.28;
    magX.set(Math.max(-8, Math.min(8, dx)));
    magY.set(Math.max(-6, Math.min(6, dy)));
  };

  const handleButtonMouseLeave = () => {
    magX.set(0);
    magY.set(0);
  };

  useEffect(() => {
    ensureScrollTrigger();
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    const setupContactChoreography = (isDesktop: boolean) => {
      const sweep = section.querySelector<HTMLElement>('[data-contact-sweep]');
      const boxes = section.querySelectorAll<HTMLElement>('[data-contact-box]');
      const leftWords = section.querySelectorAll<HTMLElement>('[data-contact-word-left]');
      const centerWords = section.querySelectorAll<HTMLElement>('[data-contact-word-center]');
      const amazing = section.querySelector<HTMLElement>('[data-contact-amazing]');
      const flourish = section.querySelector<HTMLElement>('[data-contact-flourish]');
      const midItems = section.querySelectorAll<HTMLElement>('[data-contact-mid]');
      const contactRows = section.querySelectorAll<HTMLElement>('[data-contact-row]');
      const contactIcons = section.querySelectorAll<HTMLElement>('[data-contact-icon]');
      const portrait = section.querySelector<HTMLElement>('[data-contact-portrait]');

      // Scrubbed burgundy light sweep responding smoothly to scroll progression into finale
      if (sweep) {
        gsap.fromTo(
          sweep,
          { xPercent: -48, opacity: 0.2 },
          {
            xPercent: 48,
            opacity: 0.9,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: 0.8,
            },
          }
        );
      }

      const master = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: isDesktop ? 'top 82%' : 'top 88%',
          once: true,
        },
      });

      // Staggered contact box entrances
      if (boxes.length > 0) {
        master.from(
          boxes,
          {
            y: isDesktop ? 26 : 18,
            rotateX: isDesktop ? 7 : 0,
            scale: isDesktop ? 0.96 : 0.98,
            opacity: 0,
            transformPerspective: CHOREOGRAPHY.perspective,
            duration: isDesktop ? 0.78 : 0.58,
            stagger: isDesktop ? 0.13 : 0.09,
            ease: CHOREOGRAPHY.easeOut,
            clearProps: 'transform,opacity',
          },
          0
        );
      }

      // Left box: Cinematic word-by-word serif headline reveal
      if (leftWords.length > 0) {
        master.from(
          leftWords,
          {
            yPercent: 115,
            opacity: 0,
            duration: 0.62,
            stagger: 0.055,
            ease: CHOREOGRAPHY.easeOut,
            clearProps: 'transform,opacity',
          },
          0.14
        );
      }

      // Left box: Cursive "Amazing" left-to-right ink clip reveal
      if (amazing) {
        master.fromTo(
          amazing,
          {
            clipPath: 'inset(0% 100% 0% 0%)',
            x: -10,
            opacity: 0.25,
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            x: 0,
            opacity: 1,
            duration: isDesktop ? 1.05 : 0.85,
            ease: CHOREOGRAPHY.easeInOut,
            clearProps: 'clipPath,transform,opacity',
          },
          0.3
        );
      }

      if (flourish) {
        master.from(
          flourish,
          {
            scaleX: 0,
            duration: 0.7,
            ease: CHOREOGRAPHY.easeOut,
            transformOrigin: 'left center',
            clearProps: 'transform',
          },
          0.7
        );
      }

      // Center box: Word-by-word condensed headline + copy & magnetic CTA settle
      if (centerWords.length > 0) {
        master.from(
          centerWords,
          {
            yPercent: 115,
            opacity: 0,
            duration: 0.58,
            stagger: 0.04,
            ease: CHOREOGRAPHY.easeOut,
            clearProps: 'transform,opacity',
          },
          0.22
        );
      }

      if (midItems.length > 0) {
        master.from(
          midItems,
          {
            y: 14,
            opacity: 0,
            duration: 0.6,
            stagger: 0.09,
            ease: CHOREOGRAPHY.easeOut,
            clearProps: 'transform,opacity',
          },
          0.36
        );
      }

      // Right box: Sequential contact rows, independent icon spring pops & integrated portrait clip reveal
      if (contactRows.length > 0) {
        master.from(
          contactRows,
          {
            x: 14,
            opacity: 0,
            duration: 0.56,
            stagger: 0.075,
            ease: CHOREOGRAPHY.easeOut,
            clearProps: 'transform,opacity',
          },
          0.34
        );
      }

      if (contactIcons.length > 0) {
        master.from(
          contactIcons,
          {
            scale: 0.5,
            rotate: isDesktop ? -14 : 0,
            opacity: 0,
            duration: 0.52,
            stagger: 0.075,
            ease: CHOREOGRAPHY.easeSpring,
            clearProps: 'transform,opacity',
          },
          0.42
        );
      }

      if (portrait) {
        master.fromTo(
          portrait,
          {
            clipPath: 'inset(14% 0% 0% 0%)',
            y: 16,
            opacity: 0,
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            opacity: 1,
            duration: 0.82,
            ease: CHOREOGRAPHY.easeOut,
            clearProps: 'clipPath,transform,opacity',
          },
          0.42
        );
      }
    };

    mm.add('(min-width: 1024px)', () => setupContactChoreography(true), section);
    mm.add('(max-width: 1023px)', () => setupContactChoreography(false), section);

    return () => {
      mm.revert();
    };
  }, []);

  const leftHeadlineWords = ["LET'S", 'CREATE', 'SOMETHING'];
  const centerHeadlineWords = ["I'M", 'CURRENTLY', 'OPEN', 'FOR', 'NEW', 'PROJECTS.'];

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Contact"
      onMouseMove={handleSectionMouseMove}
      className="relative overflow-hidden border-t border-[var(--border-hairline)] p-5 sm:p-8 dark:bg-[radial-gradient(ellipse_75%_90%_at_22%_50%,rgba(165,42,69,0.22)_0%,rgba(38,8,15,0.44)_45%,rgba(8,4,5,0.98)_100%)]"
    >
      {/* Pointer-reactive subtle burgundy glow */}
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: reactiveGlowBg }}
          className="pointer-events-none absolute inset-0 z-0 opacity-75"
        />
      )}

      {/* Horizontal burgundy light sweep gliding across section on reveal */}
      <div
        data-contact-sweep
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/4 z-0 w-3/4 bg-[linear-gradient(105deg,transparent_10%,rgba(165,42,69,0.16)_48%,rgba(232,209,188,0.06)_56%,transparent_88%)]"
      />

      {/* Three Subtly Squared Layered Dark Burgundy Areas */}
      <div className="relative z-10 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        {/* LEFT BOX — Editorial Serif & Velvet Crimson Cursive "Amazing" */}
        <div
          data-contact-box
          className="group relative rounded-[10px] p-[1px] shadow-[0_16px_34px_-14px_rgba(36,9,15,0.16)] dark:shadow-[0_22px_50px_-16px_rgba(0,0,0,0.92),0_0_26px_-14px_rgba(165,42,69,0.28)] lg:col-span-4"
        >
          {/* Thin champagne & burgundy border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[10px] bg-[linear-gradient(135deg,rgba(232,209,188,0.34)_0%,rgba(165,42,69,0.5)_52%,rgba(232,209,188,0.22)_100%)] opacity-75 transition-opacity duration-300 group-hover:opacity-100"
          />

          {/* Thin animated border gleam */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[10px]"
          >
            {!reducedMotion && (
              <span className="animate-border-glide absolute -inset-y-8 left-0 w-1/3 bg-[linear-gradient(108deg,transparent_22%,rgba(232,209,188,0.24)_50%,transparent_78%)] opacity-35" />
            )}
          </div>

          <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-[9px] bg-[var(--bg-surface-elevated)] p-6 sm:p-8 dark:bg-[linear-gradient(155deg,#280912_0%,#130408_52%,#090305_100%)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#E8D1BC]/35 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_20%_85%,rgba(165,42,69,0.18)_0%,transparent_70%)]"
            />

            <p className="font-editorial-serif relative z-10 text-[19px] leading-[1.3] font-semibold tracking-[0.15em] text-[var(--text-primary)] uppercase sm:text-[22px]">
              {leftHeadlineWords.map((word, idx) => (
                <Fragment key={`${word}-${idx}`}>
                  {idx > 0 && ' '}
                  <span className="inline-block overflow-hidden align-bottom">
                    <span
                      data-contact-word-left
                      className="inline-block will-change-transform"
                    >
                      {word}
                    </span>
                  </span>
                </Fragment>
              ))}
            </p>

            <div className="relative z-10 mt-2 overflow-visible pr-3 pb-1">
              <p
                data-contact-amazing
                className="font-cursive-script inline-block bg-gradient-to-r from-[#B82D4A] via-[#9E233C] to-[#7A182D] bg-clip-text pr-3 text-[60px] leading-[0.95] text-transparent drop-shadow-[0_4px_16px_rgba(165,42,69,0.26)] sm:text-[70px] xl:text-[76px] dark:from-[#F291A6] dark:via-[#D14362] dark:to-[#9E233C] dark:drop-shadow-[0_4px_20px_rgba(165,42,69,0.42)]"
              >
                Amazing
              </p>
              <span
                data-contact-flourish
                aria-hidden="true"
                className="mt-1.5 block h-[1.5px] w-32 bg-gradient-to-r from-[var(--accent-crimson-bright)] via-[#E8D1BC]/60 to-transparent"
              />
            </div>
          </div>
        </div>

        {/* CENTER BOX — Open Status + Restrained Magnetic Light-Sweep CTA */}
        <div
          data-contact-box
          className="group relative rounded-[10px] p-[1px] shadow-[0_16px_34px_-14px_rgba(36,9,15,0.16)] dark:shadow-[0_22px_50px_-16px_rgba(0,0,0,0.92),0_0_24px_-14px_rgba(165,42,69,0.24)] lg:col-span-3"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[10px] bg-[linear-gradient(135deg,rgba(232,209,188,0.28)_0%,rgba(165,42,69,0.44)_52%,rgba(232,209,188,0.2)_100%)] opacity-70 transition-opacity duration-300 group-hover:opacity-100"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[10px]"
          >
            {!reducedMotion && (
              <span
                style={{ animationDelay: '2.2s' }}
                className="animate-border-glide absolute -inset-y-8 left-0 w-1/3 bg-[linear-gradient(108deg,transparent_22%,rgba(232,209,188,0.22)_50%,transparent_78%)] opacity-30"
              />
            )}
          </div>

          <div className="relative flex h-full flex-col justify-center space-y-4 overflow-hidden rounded-[9px] bg-[var(--bg-surface-elevated)] p-6 sm:p-8 dark:bg-[linear-gradient(155deg,#240810_0%,#120408_54%,#090305_100%)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#E8D1BC]/30 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_50%_0%,rgba(165,42,69,0.14)_0%,transparent_72%)]"
            />

            <h2 className="font-condensed-display relative z-10 text-[20px] leading-[1.18] font-bold tracking-[0.07em] text-[var(--text-primary)] uppercase sm:text-[22px]">
              {centerHeadlineWords.map((word, idx) => (
                <Fragment key={`${word}-${idx}`}>
                  {idx > 0 && ' '}
                  <span className="inline-block overflow-hidden align-bottom">
                    <span
                      data-contact-word-center
                      className="inline-block will-change-transform"
                    >
                      {word}
                    </span>
                  </span>
                </Fragment>
              ))}
            </h2>

            <p
              data-contact-mid
              className="font-sans-ui relative z-10 text-[13px] leading-[1.65] text-[var(--text-muted)]"
            >
              Let&rsquo;s build something impactful and beautiful together.
            </p>

            <div data-contact-mid className="relative z-10 pt-1">
              <motion.a
                ref={magneticRef}
                href={mailtoHref}
                onMouseMove={handleButtonMouseMove}
                onMouseLeave={handleButtonMouseLeave}
                style={reducedMotion ? undefined : { x: springMagX, y: springMagY }}
                whileHover={reducedMotion ? undefined : { scale: 1.02 }}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                className="font-mono-label group/btn relative inline-flex min-h-[44px] items-center justify-center gap-2.5 overflow-hidden rounded-[6px] border border-[#E8D1BC]/30 bg-[linear-gradient(135deg,#8E2339_0%,#A52A45_52%,#6E1428_100%)] px-5 py-2.5 text-[10.5px] font-medium tracking-[0.17em] text-[#FAF0E6] uppercase shadow-[0_10px_24px_-8px_rgba(165,42,69,0.48)] transition-all duration-300 hover:border-[#E8D1BC]/65 hover:shadow-[0_14px_30px_-8px_rgba(165,42,69,0.62)] whitespace-nowrap"
              >
                {/* Subtle diagonal light sweep + hover gleam */}
                {!reducedMotion && (
                  <motion.span
                    aria-hidden="true"
                    animate={{ x: ['-140%', '340%'] }}
                    transition={{
                      duration: 1.4,
                      repeat: Infinity,
                      repeatDelay: 3.6,
                      ease: 'easeInOut',
                    }}
                    className="pointer-events-none absolute -inset-y-4 left-0 w-1/3 skew-x-[-22deg] bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-y-4 -left-1/2 w-1/2 -translate-x-full skew-x-[-22deg] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-[360%]"
                />

                <span className="relative z-10">Send Me a Message</span>
                <FourPointStar className="relative z-10 h-3 w-3 shrink-0 text-[#FAF0E6] transition-transform duration-300 group-hover/btn:rotate-45" />
              </motion.a>
            </div>
          </div>
        </div>

        {/* RIGHT BOX — Contact Information + Subtle 3D Floating Portrait */}
        <div
          data-contact-box
          className="group relative rounded-[10px] p-[1px] shadow-[0_16px_34px_-14px_rgba(36,9,15,0.16)] dark:shadow-[0_22px_50px_-16px_rgba(0,0,0,0.92),0_0_24px_-14px_rgba(165,42,69,0.24)] lg:col-span-5"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[10px] bg-[linear-gradient(135deg,rgba(232,209,188,0.32)_0%,rgba(165,42,69,0.44)_52%,rgba(232,209,188,0.22)_100%)] opacity-70 transition-opacity duration-300 group-hover:opacity-100"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[10px]"
          >
            {!reducedMotion && (
              <span
                style={{ animationDelay: '4.4s' }}
                className="animate-border-glide absolute -inset-y-8 left-0 w-1/3 bg-[linear-gradient(108deg,transparent_22%,rgba(232,209,188,0.22)_50%,transparent_78%)] opacity-30"
              />
            )}
          </div>

          <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-[9px] bg-[var(--bg-surface-elevated)] p-6 sm:flex-row sm:items-center sm:p-8 dark:bg-[linear-gradient(155deg,#240810_0%,#120408_54%,#090305_100%)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#E8D1BC]/30 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_85%_50%,rgba(165,42,69,0.15)_0%,transparent_72%)]"
            />

            {/* Contact Links & Location */}
            <ul className="font-sans-ui relative z-10 min-w-0 flex-1 space-y-3.5 text-[12.5px] text-[var(--text-primary)]">
              <li data-contact-row>
                <a
                  href={mailtoHref}
                  className="group/item inline-flex max-w-full items-center gap-3 transition-colors duration-150 hover:text-[var(--accent-crimson-bright)]"
                >
                  <span
                    data-contact-icon
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-200 group-hover/item:scale-105 group-hover/item:border-[var(--accent-crimson-bright)] group-hover/item:shadow-[0_0_10px_rgba(165,42,69,0.28)]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="truncate tracking-[0.015em]">{PROFILE.email}</span>
                </a>
              </li>

              <li data-contact-row>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/item inline-flex max-w-full items-center gap-3 transition-colors duration-150 hover:text-[var(--accent-crimson-bright)]"
                >
                  <span
                    data-contact-icon
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-200 group-hover/item:scale-105 group-hover/item:border-[var(--accent-crimson-bright)] group-hover/item:shadow-[0_0_10px_rgba(165,42,69,0.28)]"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="truncate tracking-[0.015em]">{PROFILE.githubHandle}</span>
                </a>
              </li>

              <li data-contact-row>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/item inline-flex max-w-full items-center gap-3 transition-colors duration-150 hover:text-[var(--accent-crimson-bright)]"
                >
                  <span
                    data-contact-icon
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-200 group-hover/item:scale-105 group-hover/item:border-[var(--accent-crimson-bright)] group-hover/item:shadow-[0_0_10px_rgba(165,42,69,0.28)]"
                  >
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="truncate tracking-[0.015em]">{PROFILE.linkedinHandle}</span>
                </a>
              </li>

              <li
                data-contact-row
                className="inline-flex max-w-full items-center gap-3 text-[var(--text-muted)]"
              >
                <span
                  data-contact-icon
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent-crimson-bright)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="truncate tracking-[0.015em]">{PROFILE.location}</span>
              </li>
            </ul>

            {/* Existing Portrait integrated in unified Contact timeline + Subtle 3D Floating Movement */}
            <div data-contact-portrait className="relative z-10 shrink-0 self-center sm:self-auto">
              <div style={{ perspective: 900 }}>
                <motion.div
                  animate={
                    reducedMotion
                      ? undefined
                      : {
                          y: [-3, 3, -3],
                          rotateY: [-2.2, 2.2, -2.2],
                          rotateX: [1.4, -1.4, 1.4],
                        }
                  }
                  transition={
                    reducedMotion
                      ? undefined
                      : {
                          duration: 6.5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                  }
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <motion.div
                    whileHover={reducedMotion ? undefined : { y: -4, scale: 1.025 }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    className="relative aspect-[4/5] w-36 overflow-hidden rounded-[8px] border border-[var(--border-strong)] bg-[radial-gradient(circle_at_54%_40%,rgba(165,42,69,0.44)_0%,rgba(38,8,15,0.88)_58%,#080505_100%)] shadow-[0_18px_38px_rgba(0,0,0,0.45)] dark:shadow-[0_22px_46px_rgba(0,0,0,0.85),0_0_24px_rgba(165,42,69,0.24)] sm:w-40"
                  >
                    {!portraitError ? (
                      <>
                        <img
                          src={PROFILE.portraitUrl}
                          alt={`${PROFILE.name} portrait`}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() => setPortraitError(true)}
                          className="h-full w-full object-cover object-top"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_28%,rgba(198,59,89,0.16),transparent_52%),linear-gradient(to_top,rgba(8,5,5,0.58)_0%,transparent_42%)]"
                        />
                      </>
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[var(--bg-surface-elevated)]">
                        <TusarMonogram className="h-8 w-8 text-[var(--accent-crimson)]" />
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
