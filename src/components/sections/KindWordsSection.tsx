import { useState } from 'react';
import { User } from 'lucide-react';
import { motion } from 'motion/react';
import { EditorialBand } from '@/src/components/layout/PageShell';
import { EditorialSectionHeader } from '@/src/components/ui/EditorialPrimitives';
import { EDITORIAL_EASE, EditorialReveal } from '@/src/components/motion/MotionPrimitives';
import { TESTIMONIALS, type TestimonialItem } from '@/src/data/testimonials';

function TestimonialAvatar({
  name,
  avatarUrl,
}: {
  name: string;
  avatarUrl?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  if (avatarUrl && !imgFailed) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-10 w-10 shrink-0 rounded-full border border-[var(--border-strong)] object-cover transition-colors duration-200 group-hover:border-[var(--accent-crimson-bright)]"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] text-xs font-medium tracking-[0.08em] text-[var(--text-primary)] transition-colors duration-200 group-hover:border-[var(--accent-crimson-bright)]"
    >
      {initials || <User className="h-4 w-4 text-[var(--text-muted)]" />}
    </div>
  );
}

function TestimonialCard({
  item,
  index,
}: {
  item: TestimonialItem;
  index: number;
}) {
  return (
    <EditorialReveal
      delay={index * 0.08}
      className="group flex h-full flex-col justify-between gap-6 py-6 first:pt-2 last:pb-2 lg:px-7 lg:py-3 lg:first:pl-0 lg:last:pr-0"
    >
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
        className="flex items-start gap-3.5"
      >
        <span
          aria-hidden="true"
          className="font-display -mt-1 shrink-0 text-5xl leading-[0.75] font-bold text-[var(--accent-crimson)] drop-shadow-[0_2px_10px_rgba(165,45,69,0.28)] transition-colors duration-200 group-hover:text-[var(--accent-crimson-bright)] select-none"
        >
          &ldquo;
        </span>
        <blockquote className="text-xs leading-[1.72] text-[var(--text-primary)]/85 sm:text-[13px]">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </motion.div>

      <div className="flex items-center gap-3.5 pl-8">
        <TestimonialAvatar name={item.name} avatarUrl={item.avatarUrl} />
        <div className="min-w-0">
          <p className="truncate text-[11px] font-semibold tracking-[0.14em] text-[var(--text-primary)] uppercase">
            {item.name}
          </p>
          <p className="mt-0.5 truncate text-[10px] font-medium tracking-[0.16em] text-[var(--accent-crimson-bright)]/90 uppercase">
            {item.relationship}
          </p>
        </div>
      </div>
    </EditorialReveal>
  );
}

/**
 * Optional Kind Words / Testimonials section.
 * Hidden by default until genuine testimonials are added to TESTIMONIALS in src/data/testimonials.ts.
 */
export function KindWordsSection() {
  if (TESTIMONIALS.length === 0) {
    return null;
  }

  return (
    <EditorialBand
      id="testimonials"
      className="bg-[var(--bg-surface)]/90 bg-[radial-gradient(ellipse_70%_80%_at_50%_20%,rgba(148,22,48,0.12),transparent_72%)]"
    >
      <EditorialSectionHeader
        title="Kind Words"
        className="mb-6 border-b border-[var(--border-hairline)] pb-3.5 sm:mb-7"
      />

      <div className="grid grid-cols-1 divide-y divide-[var(--border-hairline)] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {TESTIMONIALS.map((item, index) => (
          <TestimonialCard key={item.id} item={item} index={index} />
        ))}
      </div>
    </EditorialBand>
  );
}
