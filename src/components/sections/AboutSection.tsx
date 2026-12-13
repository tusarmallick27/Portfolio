import { GraduationCap, MapPin } from 'lucide-react';
import { EditorialBand } from '@/src/components/layout/PageShell';
import { EditorialSectionHeader } from '@/src/components/ui/EditorialPrimitives';
import { EditorialReveal } from '@/src/components/motion/MotionPrimitives';
import { ABOUT_ME } from '@/src/data/about';
import { PROFILE } from '@/src/data/profile';

export function AboutSection() {
  return (
    <EditorialBand id="about">
      <EditorialSectionHeader
        title="About Me"
        className="mb-6 border-b border-[var(--border-hairline)] pb-3.5 sm:mb-7"
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial Narrative & Academic Snapshot */}
        <EditorialReveal className="space-y-6 lg:col-span-7">
          <h3 className="font-display text-2xl leading-snug tracking-[0.01em] text-[var(--text-primary)] sm:text-3xl">
            Crafting thoughtful software &amp; digital experiences from{' '}
            <span className="font-editorial-italic italic text-[var(--accent-crimson-bright)]">
              Kolkata
            </span>
            .
          </h3>

          <div className="space-y-4 text-sm leading-[1.75] text-[var(--text-muted)] sm:text-[15px]">
            {ABOUT_ME.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {/* Clean Academic Summary Strip */}
          <dl className="grid grid-cols-1 gap-4 border-t border-[var(--border-hairline)] pt-5 sm:grid-cols-2">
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
        </EditorialReveal>

        {/* Right: Structured Interests Index */}
        <EditorialReveal
          delay={0.08}
          className="border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)]/75 dark:bg-[linear-gradient(160deg,rgba(38,8,15,0.48)_0%,rgba(12,4,6,0.94)_100%)] p-6 shadow-[inset_0_1px_0_rgba(232,209,188,0.04)] lg:col-span-5"
        >
          <p className="text-[10px] font-semibold tracking-[0.18em] text-[var(--accent-crimson-bright)] uppercase">
            Areas of Interest
          </p>

          <ul className="mt-4 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
            {ABOUT_ME.interests.map((interest, idx) => (
              <li
                key={interest}
                className="flex items-center justify-between gap-4 py-3 text-xs tracking-[0.04em] text-[var(--text-primary)] sm:text-[13px]"
              >
                <span>{interest}</span>
                <span
                  aria-hidden="true"
                  className="font-mono-index text-[11px] text-[var(--text-subtle)]"
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </li>
            ))}
          </ul>
        </EditorialReveal>
      </div>
    </EditorialBand>
  );
}
