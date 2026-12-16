import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion, useReducedMotion } from 'motion/react';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { EditorialButton } from '@/src/components/ui/EditorialPrimitives';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';
import {
  ClipReveal,
  SplitWordsReveal,
  ensureScrollTrigger,
  prefersReducedMotion,
} from '@/src/components/motion/ScrollChoreography';
import { TusarMonogram } from '@/src/components/decor/EditorialMarks';
import { PROFILE } from '@/src/data/profile';

export function ContactSection() {
  const [portraitError, setPortraitError] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    'Project Inquiry — Portfolio'
  )}`;

  useEffect(() => {
    ensureScrollTrigger();
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const sweep = section.querySelector<HTMLElement>('[data-contact-sweep]');
      const amazing = section.querySelector<HTMLElement>('[data-contact-amazing]');
      const midItems = section.querySelectorAll<HTMLElement>('[data-contact-mid]');
      const contactRows = section.querySelectorAll<HTMLElement>('[data-contact-row]');

      if (sweep) {
        gsap.fromTo(
          sweep,
          { xPercent: -55, opacity: 0 },
          {
            xPercent: 45,
            opacity: 0.75,
            duration: 1.5,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: section,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      if (amazing) {
        gsap.from(amazing, {
          yPercent: 105,
          opacity: 0,
          duration: 0.85,
          delay: 0.14,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
        });
      }

      if (midItems.length > 0) {
        gsap.from(midItems, {
          y: 18,
          opacity: 0,
          duration: 0.68,
          stagger: 0.08,
          delay: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
        });
      }

      if (contactRows.length > 0) {
        gsap.from(contactRows, {
          x: 16,
          opacity: 0,
          duration: 0.62,
          stagger: 0.075,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Contact"
      className="relative overflow-hidden border-t border-[var(--border-hairline)] bg-[radial-gradient(ellipse_58%_88%_at_12%_55%,rgba(165,42,69,0.2),rgba(38,8,15,0.24)_46%,transparent_74%)]"
    >
      {/* Subtle burgundy light sweep gliding across section on reveal */}
      <div
        data-contact-sweep
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/4 w-3/4 bg-[linear-gradient(105deg,transparent_10%,rgba(165,42,69,0.14)_48%,rgba(227,208,187,0.05)_56%,transparent_88%)]"
      />

      <div className="relative grid grid-cols-1 divide-y divide-[var(--border-hairline)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* LEFT COLUMN — Headline + Oversized Red Cursive "Amazing" */}
        <div className="flex flex-col justify-center p-5 sm:p-8 lg:col-span-3 lg:py-10">
          <SplitWordsReveal
            as="p"
            stagger={0.055}
            start="top 86%"
            segments={[
              { text: "Let's Create Something" },
            ]}
            className="max-w-[175px] text-xs font-medium tracking-[0.16em] text-[var(--text-primary)] uppercase leading-relaxed"
          />
          <div className="overflow-hidden pt-0.5">
            <p
              data-contact-amazing
              className="font-editorial-italic text-5xl leading-[0.95] italic text-[var(--accent-crimson)] drop-shadow-[0_2px_14px_rgba(165,42,69,0.34)] sm:text-[54px]"
            >
              Amazing
            </p>
          </div>
        </div>

        {/* MIDDLE COLUMN — Availability + Send Me a Message */}
        <div className="flex flex-col justify-center space-y-3.5 p-5 sm:p-8 lg:col-span-3 lg:py-10">
          <h2
            data-contact-mid
            className="text-xs font-semibold tracking-[0.14em] text-[var(--text-primary)] uppercase leading-relaxed"
          >
            I&rsquo;m Currently Open
            <br />
            For New Projects
          </h2>
          <p
            data-contact-mid
            className="max-w-[240px] text-xs leading-relaxed text-[var(--text-muted)]"
          >
            Let&rsquo;s build something impactful and beautiful together.
          </p>
          <div data-contact-mid className="pt-1">
            <EditorialButton
              href={mailtoHref}
              variant="pill"
              trailingStar
              magnetic
              className="px-4 py-2 text-[10px] tracking-[0.16em]"
            >
              Send Me a Message
            </EditorialButton>
          </div>
        </div>

        {/* RIGHT COLUMN — Contact Details + Small Portfolio Portrait */}
        <div className="flex flex-col justify-between gap-6 p-5 sm:flex-row sm:items-center sm:p-8 lg:col-span-6 lg:py-10">
          <ul className="min-w-0 flex-1 space-y-3 text-xs text-[var(--text-primary)]">
            <li data-contact-row>
              <a
                href={mailtoHref}
                className="group inline-flex max-w-full items-center gap-3 transition-colors duration-150 hover:text-[var(--accent-crimson-bright)]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] transition-all duration-200 group-hover:scale-105 group-hover:border-[var(--accent-crimson)]">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="truncate tracking-[0.02em]">{PROFILE.email}</span>
              </a>
            </li>

            <li data-contact-row>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex max-w-full items-center gap-3 transition-colors duration-150 hover:text-[var(--accent-crimson-bright)]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] transition-all duration-200 group-hover:scale-105 group-hover:border-[var(--accent-crimson)]">
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="truncate tracking-[0.02em]">{PROFILE.githubHandle}</span>
              </a>
            </li>

            <li data-contact-row>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex max-w-full items-center gap-3 transition-colors duration-150 hover:text-[var(--accent-crimson-bright)]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] transition-all duration-200 group-hover:scale-105 group-hover:border-[var(--accent-crimson)]">
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="truncate tracking-[0.02em]">{PROFILE.linkedinHandle}</span>
              </a>
            </li>

            <li
              data-contact-row
              className="inline-flex max-w-full items-center gap-3 text-[var(--text-muted)]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] text-[var(--accent-crimson-bright)]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="truncate tracking-[0.02em]">{PROFILE.location}</span>
            </li>
          </ul>

          {/* Smaller Portfolio Portrait Thumbnail */}
          <ClipReveal delay={0.14} className="shrink-0">
            <motion.div
              whileHover={reducedMotion ? undefined : { y: -3, scale: 1.015 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="relative aspect-[4/5] w-36 overflow-hidden rounded-sm border border-[var(--border-strong)] bg-[radial-gradient(circle_at_54%_40%,rgba(165,42,69,0.44)_0%,rgba(38,8,15,0.88)_58%,#080505_100%)] shadow-[0_18px_40px_rgba(0,0,0,0.45)] dark:shadow-[0_20px_46px_rgba(0,0,0,0.82),0_0_24px_rgba(165,42,69,0.2)] sm:w-40"
            >
              {!portraitError ? (
                <>
                  <motion.img
                    src={PROFILE.portraitUrl}
                    alt={`${PROFILE.name} portrait`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    animate={
                      reducedMotion
                        ? undefined
                        : { scale: [1, 1.022, 1] }
                    }
                    transition={
                      reducedMotion
                        ? undefined
                        : {
                            duration: 7.5,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }
                    }
                    className="h-full w-full object-cover object-top will-change-transform"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_28%,rgba(198,59,89,0.14),transparent_52%),linear-gradient(to_top,rgba(8,5,5,0.55)_0%,transparent_40%)]"
                  />
                </>
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[var(--bg-surface-elevated)]">
                  <TusarMonogram className="h-8 w-8 text-[var(--accent-crimson)]" />
                </div>
              )}
            </motion.div>
          </ClipReveal>
        </div>
      </div>
    </section>
  );
}
