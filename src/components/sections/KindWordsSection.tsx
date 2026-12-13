import { useState } from 'react';
import { User } from 'lucide-react';
import { EditorialBand } from '@/src/components/layout/PageShell';
import { EditorialSectionHeader } from '@/src/components/ui/EditorialPrimitives';
import { EditorialReveal } from '@/src/components/motion/MotionPrimitives';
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
        className="h-10 w-10 shrink-0 rounded-full border border-[var(--border-strong)] object-cover"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] text-xs font-medium tracking-[0.08em] text-[var(--text-primary)]"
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
      delay={index * 0.06}
      className="flex h-full flex-col justify-between gap-5 py-6 first:pt-2 last:pb-2 lg:px-6 lg:py-2 lg:first:pl-0 lg:last:pr-0"
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="font-display -mt-2 shrink-0 text-4xl leading-none font-bold text-[var(--accent-crimson)] select-none"
        >
          &ldquo;
        </span>
        <blockquote className="text-xs leading-[1.7] text-[var(--text-muted)] sm:text-[13px]">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </div>

      <div className="flex items-center gap-3 pl-7">
        <TestimonialAvatar name={item.name} avatarUrl={item.avatarUrl} />
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold tracking-[0.12em] text-[var(--text-primary)] uppercase">
            {item.name}
          </p>
          <p className="truncate text-[10px] tracking-[0.14em] text-[var(--text-subtle)] uppercase">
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
    <EditorialBand id="testimonials">
      <EditorialSectionHeader title="Kind Words" className="mb-6" />

      <div className="grid grid-cols-1 divide-y divide-[var(--border-hairline)] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {TESTIMONIALS.map((item, index) => (
          <TestimonialCard key={item.id} item={item} index={index} />
        ))}
      </div>
    </EditorialBand>
  );
}
