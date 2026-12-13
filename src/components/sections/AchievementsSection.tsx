import { ArrowUpRight } from 'lucide-react';
import { EditorialBand } from '@/src/components/layout/PageShell';
import { EditorialSectionHeader } from '@/src/components/ui/EditorialPrimitives';
import { EditorialReveal } from '@/src/components/motion/MotionPrimitives';
import { ACHIEVEMENTS } from '@/src/data/about';

/**
 * Optional Achievements & Certifications section.
 * Stays hidden until verified entries are added to ACHIEVEMENTS in src/data/about.ts.
 */
export function AchievementsSection() {
  if (ACHIEVEMENTS.length === 0) {
    return null;
  }

  return (
    <EditorialBand id="achievements">
      <EditorialSectionHeader
        title="Achievements & Certifications"
        className="mb-6"
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {ACHIEVEMENTS.map((item, idx) => (
          <EditorialReveal key={item.id} delay={idx * 0.04}>
            <article className="flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)]/75 p-5 transition-colors duration-150 hover:border-[var(--accent-crimson)]">
              <div>
                <div className="flex items-center justify-between gap-2 text-[10px] font-medium tracking-[0.16em] text-[var(--text-subtle)] uppercase">
                  <span className="text-[var(--accent-crimson-bright)]">
                    {item.category}
                  </span>
                  <span className="font-mono-index">{item.date}</span>
                </div>

                <h3 className="mt-2.5 text-sm font-medium leading-snug text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {item.organization}
                </p>

                {item.summary && (
                  <p className="mt-3 text-xs leading-relaxed text-[var(--text-subtle)]">
                    {item.summary}
                  </p>
                )}
              </div>

              {item.credentialUrl && (
                <div className="mt-4 pt-2">
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] font-medium tracking-[0.16em] text-[var(--text-primary)] uppercase transition-colors duration-150 hover:text-[var(--accent-crimson-bright)]"
                  >
                    <span>Verify Credential</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              )}
            </article>
          </EditorialReveal>
        ))}
      </div>
    </EditorialBand>
  );
}
