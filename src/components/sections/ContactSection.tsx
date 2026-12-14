import { useState } from 'react';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { EditorialButton } from '@/src/components/ui/EditorialPrimitives';
import { EditorialReveal } from '@/src/components/motion/MotionPrimitives';
import { TusarMonogram } from '@/src/components/decor/EditorialMarks';
import { PROFILE } from '@/src/data/profile';

export function ContactSection() {
  const [portraitError, setPortraitError] = useState(false);

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    'Project Inquiry — Portfolio'
  )}`;

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="border-t border-[var(--border-hairline)] bg-[radial-gradient(ellipse_58%_88%_at_12%_55%,rgba(165,42,69,0.2),rgba(38,8,15,0.24)_46%,transparent_74%)]"
    >
      <div className="grid grid-cols-1 divide-y divide-[var(--border-hairline)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* LEFT COLUMN — Headline + Oversized Red Cursive "Amazing" */}
        <EditorialReveal className="flex flex-col justify-center p-5 sm:p-8 lg:col-span-3 lg:py-10">
          <p className="text-xs font-medium tracking-[0.16em] text-[var(--text-primary)] uppercase leading-relaxed">
            Let&rsquo;s Create
            <br />
            Something
          </p>
          <p className="font-editorial-italic pt-0.5 text-5xl leading-[0.95] italic text-[var(--accent-crimson)] drop-shadow-[0_2px_14px_rgba(165,42,69,0.34)] sm:text-[54px]">
            Amazing
          </p>
        </EditorialReveal>

        {/* MIDDLE COLUMN — Availability + Send Me a Message */}
        <EditorialReveal
          delay={0.06}
          className="flex flex-col justify-center space-y-3.5 p-5 sm:p-8 lg:col-span-3 lg:py-10"
        >
          <h2 className="text-xs font-semibold tracking-[0.14em] text-[var(--text-primary)] uppercase leading-relaxed">
            I&rsquo;m Currently Open
            <br />
            For New Projects
          </h2>
          <p className="max-w-[240px] text-xs leading-relaxed text-[var(--text-muted)]">
            Let&rsquo;s build something impactful and beautiful together.
          </p>
          <div className="pt-1">
            <EditorialButton
              href={mailtoHref}
              variant="pill"
              trailingStar
              className="px-4 py-2 text-[10px] tracking-[0.16em]"
            >
              Send Me a Message
            </EditorialButton>
          </div>
        </EditorialReveal>

        {/* RIGHT COLUMN — Contact Details + Small Portfolio Portrait */}
        <EditorialReveal
          delay={0.12}
          className="flex flex-col justify-between gap-6 p-5 sm:flex-row sm:items-center sm:p-8 lg:col-span-6 lg:py-10"
        >
          <ul className="min-w-0 flex-1 space-y-3 text-xs text-[var(--text-primary)]">
            <li>
              <a
                href={mailtoHref}
                className="group inline-flex max-w-full items-center gap-3 transition-colors duration-150 hover:text-[var(--accent-crimson-bright)]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] transition-colors duration-150 group-hover:border-[var(--accent-crimson)]">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="truncate tracking-[0.02em]">{PROFILE.email}</span>
              </a>
            </li>

            <li>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex max-w-full items-center gap-3 transition-colors duration-150 hover:text-[var(--accent-crimson-bright)]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] transition-colors duration-150 group-hover:border-[var(--accent-crimson)]">
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="truncate tracking-[0.02em]">{PROFILE.githubHandle}</span>
              </a>
            </li>

            <li>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex max-w-full items-center gap-3 transition-colors duration-150 hover:text-[var(--accent-crimson-bright)]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] transition-colors duration-150 group-hover:border-[var(--accent-crimson)]">
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="truncate tracking-[0.02em]">{PROFILE.linkedinHandle}</span>
              </a>
            </li>

            <li className="inline-flex max-w-full items-center gap-3 text-[var(--text-muted)]">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] text-[var(--accent-crimson-bright)]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="truncate tracking-[0.02em]">{PROFILE.location}</span>
            </li>
          </ul>

          {/* Smaller Portfolio Portrait Thumbnail */}
          <div className="relative aspect-[4/5] w-36 shrink-0 overflow-hidden rounded-sm border border-[var(--border-strong)] bg-[radial-gradient(circle_at_54%_40%,rgba(165,42,69,0.44)_0%,rgba(38,8,15,0.88)_58%,#080505_100%)] shadow-[0_18px_40px_rgba(0,0,0,0.45)] dark:shadow-[0_20px_46px_rgba(0,0,0,0.82),0_0_24px_rgba(165,42,69,0.2)] sm:w-40">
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
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_28%,rgba(198,59,89,0.14),transparent_52%),linear-gradient(to_top,rgba(8,5,5,0.55)_0%,transparent_40%)]"
                />
              </>
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[var(--bg-surface-elevated)]">
                <TusarMonogram className="h-8 w-8 text-[var(--accent-crimson)]" />
              </div>
            )}
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
