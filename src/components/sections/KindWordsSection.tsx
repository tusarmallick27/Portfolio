import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { User } from 'lucide-react';
import { motion } from 'motion/react';
import { EditorialBand } from '@/src/components/layout/PageShell';
import { EditorialSectionHeader } from '@/src/components/ui/EditorialPrimitives';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';
import {
  AnimatedHairline,
  ensureScrollTrigger,
  prefersReducedMotion,
} from '@/src/components/motion/ScrollChoreography';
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
        data-testimonial-avatar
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
      data-testimonial-avatar
      aria-hidden="true"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] text-xs font-medium tracking-[0.08em] text-[var(--text-primary)] transition-colors duration-200 group-hover:border-[var(--accent-crimson-bright)]"
    >
      {initials || <User className="h-4 w-4 text-[var(--text-muted)]" />}
    </div>
  );
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article
      data-testimonial-card
      className="group flex h-full flex-col justify-between gap-6 py-6 first:pt-2 last:pb-2 lg:px-7 lg:py-3 lg:first:pl-0 lg:last:pr-0"
    >
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
        className="flex items-start gap-3.5"
      >
        <span
          data-quote-mark
          aria-hidden="true"
          className="font-display -mt-1 inline-block shrink-0 text-5xl leading-[0.75] font-bold text-[var(--accent-crimson)] drop-shadow-[0_2px_10px_rgba(165,45,69,0.28)] transition-colors duration-200 group-hover:text-[var(--accent-crimson-bright)] select-none"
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
    </article>
  );
}

/**
 * Optional Kind Words / Testimonials section.
 * Hidden by default until genuine testimonials are added to TESTIMONIALS in src/data/testimonials.ts.
 */
export function KindWordsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (TESTIMONIALS.length === 0) return;
    ensureScrollTrigger();
    const container = sectionRef.current;
    if (!container || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const glow = container.querySelector<HTMLElement>('[data-kindwords-glow]');
      const cards = container.querySelectorAll<HTMLElement>('[data-testimonial-card]');
      const quotes = container.querySelectorAll<HTMLElement>('[data-quote-mark]');
      const avatars = container.querySelectorAll<HTMLElement>('[data-testimonial-avatar]');

      if (glow) {
        gsap.from(glow, {
          opacity: 0,
          scale: 0.92,
          duration: 1.0,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: container,
            start: 'top 84%',
            once: true,
          },
        });
      }

      if (cards.length > 0) {
        gsap.from(cards, {
          y: 22,
          opacity: 0,
          duration: 0.72,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: container,
            start: 'top 82%',
            once: true,
          },
        });
      }

      if (quotes.length > 0) {
        gsap.from(quotes, {
          y: -10,
          scale: 0.82,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
          delay: 0.1,
          ease: 'back.out(1.6)',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: container,
            start: 'top 82%',
            once: true,
          },
        });
      }

      if (avatars.length > 0) {
        gsap.from(avatars, {
          clipPath: 'circle(0% at 50% 50%)',
          scale: 0.88,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          delay: 0.18,
          ease: 'power3.out',
          clearProps: 'clipPath,transform,opacity',
          scrollTrigger: {
            trigger: container,
            start: 'top 82%',
            once: true,
          },
        });
      }
    }, container);

    return () => ctx.revert();
  }, []);

  if (TESTIMONIALS.length === 0) {
    return null;
  }

  return (
    <EditorialBand
      id="testimonials"
      className="relative overflow-hidden bg-[var(--bg-surface)]/90"
    >
      <div
        ref={sectionRef}
        className="relative"
      >
        <div
          data-kindwords-glow
          aria-hidden="true"
          className="pointer-events-none -inset-x-8 -inset-y-8 absolute bg-[radial-gradient(ellipse_70%_80%_at_50%_20%,rgba(148,22,48,0.14),transparent_72%)]"
        />

        <div className="relative mb-6 sm:mb-7">
          <EditorialSectionHeader title="Kind Words" className="pb-3.5" />
          <AnimatedHairline />
        </div>

        <div className="relative grid grid-cols-1 divide-y divide-[var(--border-hairline)] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {TESTIMONIALS.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </EditorialBand>
  );
}
