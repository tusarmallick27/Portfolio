import { useState } from 'react';
import { Globe } from 'lucide-react';
import { motion } from 'motion/react';
import { EditorialButton } from '@/src/components/ui/EditorialPrimitives';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';
import { TusarMonogram } from '@/src/components/decor/EditorialMarks';
import { PROFILE } from '@/src/data/profile';

export function HeroSection() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  const handleScrollToContact = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-portfolio-title"
      className="relative pt-2 pb-0 sm:pt-4"
    >
      {/* Oversized Editorial Serif Masthead */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        className="relative z-10 overflow-hidden"
      >
        <h1
          id="hero-portfolio-title"
          className="font-display w-full origin-top scale-y-[1.12] text-center text-[clamp(2.55rem,13vw,10.25rem)] leading-[0.86] font-semibold tracking-[-0.025em] text-[var(--text-primary)] uppercase select-none"
        >
          Portfolio
        </h1>
      </motion.div>

      {/* Overlapping Portrait & Flanking Editorial Columns */}
      <div className="relative grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-4">
        {/* Center Portrait overlapping PORTFOLIO */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 1.03 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.05, delay: 0.14, ease: EDITORIAL_EASE }}
          className="relative z-20 -mt-4 flex justify-center sm:-mt-10 lg:order-2 lg:col-span-4 lg:-mt-40 xl:-mt-48"
        >
          <div className="relative aspect-[3/4] w-[230px] sm:w-[280px] lg:w-[325px] xl:w-[345px]">
            {/* Subtle burgundy halo behind portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-6 bottom-4 rounded-full bg-[radial-gradient(circle,rgba(165,45,69,0.28)_0%,rgba(86,29,42,0.12)_52%,transparent_76%)] blur-xl"
            />

            {!portraitFailed ? (
              <div className="relative h-full w-full overflow-hidden rounded-t-[160px] border border-[var(--border-strong)] shadow-xl dark:rounded-none dark:border-transparent dark:shadow-none dark:hero-portrait-mask">
                <img
                  src={PROFILE.portraitUrl}
                  alt={`${PROFILE.name} — editorial studio portrait`}
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setPortraitFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
                {/* Seamless bottom fade into the section divider in dark mode */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--bg-canvas)] via-[var(--bg-canvas)]/45 to-transparent dark:h-24"
                />
              </div>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-t-[160px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 text-center">
                <TusarMonogram className="h-12 w-12 text-[var(--accent-crimson)]" />
                <p className="font-display text-lg tracking-[0.08em] text-[var(--text-primary)] uppercase">
                  {PROFILE.name}
                </p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Left Column: Identity, Interactive Availability CTA, Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.24, ease: EDITORIAL_EASE }}
          className="relative z-20 flex flex-col items-start gap-4 pb-2 lg:order-1 lg:col-span-4 lg:pt-8 lg:pb-8"
        >
          <div className="space-y-1">
            <p className="font-display text-xl font-medium tracking-[0.06em] text-[var(--text-primary)] uppercase sm:text-[22px]">
              {PROFILE.name}
            </p>
            <p className="text-[11px] font-medium tracking-[0.14em] text-[var(--text-muted)] uppercase sm:text-xs">
              {PROFILE.identity}
            </p>
            <p className="text-[11px] font-medium tracking-[0.14em] text-[var(--text-muted)] uppercase sm:text-xs">
              {PROFILE.department}
            </p>
          </div>

          <div className="pt-0.5">
            <EditorialButton
              href="#contact"
              onClick={handleScrollToContact}
              variant="pill"
              trailingStar
              className="px-4 py-2 text-[10px] tracking-[0.16em]"
            >
              {PROFILE.availabilityLabel}
            </EditorialButton>
          </div>

          <p className="font-editorial-italic pt-1 text-2xl italic tracking-[0.02em] text-[var(--accent-crimson)] sm:text-[28px]">
            {PROFILE.tagline.join(' • ')}
          </p>
        </motion.div>

        {/* Right Column: Bio Statement & Location */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.34, ease: EDITORIAL_EASE }}
          className="relative z-20 flex flex-col justify-between gap-6 pb-8 lg:order-3 lg:col-span-4 lg:items-end lg:pt-8 lg:text-right"
        >
          <p className="max-w-[300px] text-xs leading-[1.65] text-[var(--text-muted)] sm:text-[13px]">
            {PROFILE.heroBio}
          </p>

          <div className="inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.14em] text-[var(--text-muted)] uppercase sm:text-[11px]">
            <span className="max-w-[200px] leading-snug lg:text-right">
              Based in {PROFILE.location}
            </span>
            <Globe
              className="h-5 w-5 text-[var(--text-primary)]/85 shrink-0"
              strokeWidth={1.35}
              aria-hidden="true"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
