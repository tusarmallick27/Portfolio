import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { GraduationCap, MapPin } from 'lucide-react';
import { EditorialBand } from '@/src/components/layout/PageShell';
import { EditorialSectionHeader } from '@/src/components/ui/EditorialPrimitives';
import {
  AnimatedHairline,
  ClipReveal,
  ensureScrollTrigger,
  prefersReducedMotion,
  SplitWordsReveal,
} from '@/src/components/motion/ScrollChoreography';
import { ABOUT_ME } from '@/src/data/about';
import { PROFILE } from '@/src/data/profile';

export function AboutSection() {
  const storyRef = useRef<HTMLDivElement>(null);
  const interestsRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    ensureScrollTrigger();
    if (prefersReducedMotion()) return;

    const storyEl = storyRef.current;
    const interestsEl = interestsRef.current;

    const ctx = gsap.context(() => {
      if (storyEl) {
        const blocks = storyEl.querySelectorAll<HTMLElement>('[data-about-fade]');
        if (blocks.length > 0) {
          gsap.from(blocks, {
            y: 18,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: storyEl,
              start: 'top 84%',
              once: true,
            },
          });
        }
      }

      if (interestsEl) {
        const items = interestsEl.querySelectorAll<HTMLElement>('[data-interest-item]');
        const lines = interestsEl.querySelectorAll<HTMLElement>('[data-interest-line]');
        if (items.length > 0) {
          gsap.from(items, {
            x: 12,
            opacity: 0,
            duration: 0.55,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: interestsEl,
              start: 'top 86%',
              once: true,
            },
          });
        }
        if (lines.length > 0) {
          gsap.from(lines, {
            scaleX: 0,
            duration: 0.65,
            stagger: 0.06,
            ease: 'power2.inOut',
            transformOrigin: 'left center',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: interestsEl,
              start: 'top 86%',
              once: true,
            },
          });
        }
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <EditorialBand id="about">
      <div className="mb-6 sm:mb-7">
        <EditorialSectionHeader title="About Me" className="pb-3.5" />
        <AnimatedHairline />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial Narrative & Academic Snapshot */}
        <div ref={storyRef} className="space-y-6 lg:col-span-7">
          <SplitWordsReveal
            as="h3"
            className="font-display text-2xl leading-snug tracking-[0.01em] text-[var(--text-primary)] sm:text-3xl"
            segments={[
              { text: 'Crafting thoughtful software & digital experiences from ' },
              {
                text: 'Kolkata',
                className:
                  'font-editorial-italic italic text-[var(--accent-crimson-bright)]',
              },
              { text: '.' },
            ]}
          />

          <div className="space-y-4 text-sm leading-[1.75] text-[var(--text-muted)] sm:text-[15px]">
            {ABOUT_ME.paragraphs.map((paragraph) => (
              <p key={paragraph} data-about-fade>
                {paragraph}
              </p>
            ))}
          </div>

          {/* Clean Academic Summary Strip */}
          <div data-about-fade>
            <AnimatedHairline className="mb-5" />
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <GraduationCap
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-crimson-bright)]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[10px] font-semibold tracking-[0.16em] text-[var(--text-subtle)] uppercase">
                    Education
                  </dt>
                  <dd className="mt-1 text-xs leading-relaxed text-[var(--text-primary)]">
                    {PROFILE.degree} · {PROFILE.department}
                  </dd>
                  <dd className="text-xs text-[var(--text-muted)]">
                    {PROFILE.university}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-crimson-bright)]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[10px] font-semibold tracking-[0.16em] text-[var(--text-subtle)] uppercase">
                    Location &amp; Focus
                  </dt>
                  <dd className="mt-1 text-xs leading-relaxed text-[var(--text-primary)]">
                    {PROFILE.location}
                  </dd>
                  <dd className="text-xs text-[var(--text-muted)]">
                    {PROFILE.headline}
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>

        {/* Right: Structured Interests Index */}
        <ClipReveal
          delay={0.08}
          className="border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)]/75 p-6 shadow-[inset_0_1px_0_rgba(232,209,188,0.04)] dark:bg-[linear-gradient(160deg,rgba(38,8,15,0.48)_0%,rgba(12,4,6,0.94)_100%)] lg:col-span-5"
        >
          <p className="text-[10px] font-semibold tracking-[0.18em] text-[var(--accent-crimson-bright)] uppercase">
            Areas of Interest
          </p>

          <ul ref={interestsRef} className="mt-4">
            <span
              data-interest-line
              aria-hidden="true"
              className="block h-px w-full bg-[var(--border-hairline)]"
            />
            {ABOUT_ME.interests.map((interest, idx) => (
              <li key={interest} data-interest-item>
                <div className="flex items-center justify-between gap-4 py-3 text-xs tracking-[0.04em] text-[var(--text-primary)] sm:text-[13px]">
                  <span>{interest}</span>
                  <span
                    aria-hidden="true"
                    className="font-display text-sm text-[var(--text-subtle)]"
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <span
                  data-interest-line
                  aria-hidden="true"
                  className="block h-px w-full bg-[var(--border-hairline)]"
                />
              </li>
            ))}
          </ul>
        </ClipReveal>
      </div>
    </EditorialBand>
  );
}
