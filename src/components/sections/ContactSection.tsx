import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import gsap from 'gsap';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { FourPointStar } from '@/src/components/decor/EditorialMarks';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';
import {
  AnimatedHairline,
  CHOREOGRAPHY,
  SplitWordsReveal,
  ensureScrollTrigger,
  prefersReducedMotion as checkReducedMotion,
} from '@/src/components/motion/ScrollChoreography';
import {
  MagneticAnchor as MagneticLink,
  MagneticButton,
} from '@/src/components/motion/InteractionSystem';
import { PROFILE } from '@/src/data/profile';
import { usePerformanceProfile } from '@/src/hooks/usePerformanceProfile';

export function ContactSection() {
  const reducedMotion = useReducedMotion();
  const { allowAmbientMotion } = usePerformanceProfile();
  const disableContinuous = Boolean(reducedMotion) || !allowAmbientMotion;
  const sectionRef = useRef<HTMLElement>(null);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const copyTimerRef = useRef<number | null>(null);

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    'Project Inquiry — Portfolio'
  )}`;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        // Safe iframe fallback using off-screen textarea
        const helper = document.createElement('textarea');
        helper.value = PROFILE.email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        helper.style.pointerEvents = 'none';
        document.body.appendChild(helper);
        helper.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(helper);
        if (!ok) throw new Error('Copy command failed');
      }
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopyState('idle');
    }, 2600);
  }, []);

  useEffect(() => {
    ensureScrollTrigger();
    const section = sectionRef.current;
    if (!section || checkReducedMotion()) return;

    const ctx = gsap.context(() => {
      const cards = section.querySelectorAll<HTMLElement>('[data-contact-card]');
      if (cards.length > 0) {
        gsap.from(cards, {
          y: 26,
          opacity: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: CHOREOGRAPHY.easeOut,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section.querySelector('[data-contact-grid]'),
            start: 'top 86%',
            once: true,
          },
        });
      }

      const closing = section.querySelector<HTMLElement>('[data-contact-closing]');
      if (closing) {
        gsap.from(closing, {
          y: 28,
          opacity: 0,
          duration: 0.85,
          ease: CHOREOGRAPHY.easeOut,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: closing,
            start: 'top 88%',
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
      aria-labelledby="contact-main-heading"
      className="relative overflow-hidden border-t border-[var(--border-hairline)] bg-[#F2EFE9] px-5 pt-12 pb-10 sm:px-8 sm:pt-16 sm:pb-12 lg:px-10 lg:pt-20 lg:pb-14 dark:bg-[#0B0E0D]"
    >
      {/* Subtle atmospheric charcoal, muted forest green & champagne backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_58%_at_18%_12%,rgba(46,93,73,0.1)_0%,transparent_68%),radial-gradient(ellipse_55%_48%_at_86%_82%,rgba(200,170,126,0.14)_0%,transparent_72%)] dark:bg-[radial-gradient(ellipse_72%_60%_at_16%_14%,rgba(49,92,73,0.28)_0%,transparent_66%),radial-gradient(ellipse_58%_52%_at_86%_78%,rgba(232,213,183,0.1)_0%,transparent_70%)]"
      />

      {/* Slow-moving abstract ambient gradient orb (skipped on low-power tier) */}
      {!disableContinuous && (
        <motion.div
          aria-hidden="true"
          animate={{
            x: ['-6%', '6%', '-6%'],
            y: ['-4%', '5%', '-4%'],
            scale: [1, 1.08, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,105,83,0.12)_0%,rgba(232,213,183,0.05)_36%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(78,136,110,0.18)_0%,rgba(232,213,183,0.06)_36%,transparent_70%)]"
        />
      )}

      <div className="relative z-10">
        {/* MAIN HEADING & SUPPORTING TEXT */}
        <header className="mb-10 sm:mb-12">
          <div className="flex flex-col justify-between gap-6 pb-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="font-mono-label text-[10.5px] font-medium tracking-[0.22em] text-[#2E5D49] uppercase dark:text-[#89BFA5]">
                  Get In Touch
                </span>
                <FourPointStar className="h-3 w-3 shrink-0 text-[#B89B6E] dark:text-[#E8D5B7]" />
              </div>

              <div id="contact-main-heading">
                <SplitWordsReveal
                  as="h2"
                  stagger={0.05}
                  start="top 88%"
                  segments={[
                    {
                      text: 'GOOD IDEAS DESERVE TO BE BUILT.',
                      className:
                        'text-[#141A17] dark:bg-gradient-to-r dark:from-[#FBF3E6] dark:via-[#E8D5B7] dark:to-[#9BBFA9] dark:bg-clip-text dark:text-transparent',
                    },
                  ]}
                  className="font-editorial-serif text-[36px] leading-[1.0] font-semibold tracking-[-0.02em] sm:text-[50px] lg:text-[60px]"
                />
              </div>

              <p className="font-sans-ui max-w-xl text-[14.5px] leading-[1.72] text-[#3B4B44] sm:text-[15.5px] dark:text-[#BFC8C2]">
                Have an interesting idea, a project in mind, or simply want to connect?
                Let&apos;s create something meaningful.
              </p>
            </div>

            <div className="inline-flex shrink-0 items-center gap-2 text-[12px] text-[#3B4B44] dark:text-[#9CA8A1]">
              <MapPin
                className="h-4 w-4 shrink-0 text-[#2E5D49] dark:text-[#89BFA5]"
                aria-hidden="true"
              />
              <span className="font-mono-label text-[10.5px] tracking-[0.16em] uppercase">
                {PROFILE.location}
              </span>
            </div>
          </div>

          <AnimatedHairline />
        </header>

        {/* THREE INTERACTION CARDS: EMAIL ME · GITHUB · CONNECT ON LINKEDIN */}
        <div
          data-contact-grid
          className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6"
        >
          {/* 01 — EMAIL ME (Direct Mail Link + Copy-to-Clipboard with confirmation) */}
          <motion.article
            data-contact-card
            whileHover={reducedMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[10px] border border-[#1E3B2F]/18 bg-[#FAF8F4]/90 p-6 transition-all duration-300 hover:border-[#2E5D49]/55 sm:p-7 dark:border-[#E8D5B7]/16 dark:bg-[linear-gradient(155deg,#151C19_0%,#0E1210_68%)] dark:hover:border-[#89BFA5]/55 dark:hover:shadow-[0_24px_54px_-18px_rgba(0,0,0,0.88),0_0_24px_-14px_rgba(137,191,165,0.28)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#E8D5B7]/40 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
            />

            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#1E3B2F]/18 bg-[#2E5D49]/10 text-[#1F4A38] transition-colors duration-200 group-hover:border-[#2E5D49]/45 dark:border-[#89BFA5]/28 dark:bg-[#89BFA5]/10 dark:text-[#89BFA5]">
                  <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span className="font-mono-label text-[10px] tracking-[0.2em] text-[#55665E] uppercase dark:text-[#82928A]">
                  01
                </span>
              </div>

              <h3 className="font-mono-label mt-6 text-[11px] font-medium tracking-[0.22em] text-[#2E5D49] uppercase dark:text-[#89BFA5]">
                Email Me
              </h3>

              {/* Animated email link */}
              <a
                href={mailtoHref}
                className="font-sans-ui relative mt-2 inline-block max-w-full break-all text-[15px] font-medium text-[#141A17] transition-colors duration-200 hover:text-[#2E5D49] sm:text-[15.5px] dark:text-[#F4EBDC] dark:hover:text-[#E8D5B7]"
              >
                <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
                  {PROFILE.email}
                </span>
              </a>

              <p className="font-sans-ui mt-2 text-[12.5px] leading-relaxed text-[#4E5E57] dark:text-[#9CA8A1]">
                Direct inbox for collaborations, internships, and project conversations.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-2">
              <MagneticLink
                href={mailtoHref}
                className="font-mono-label group/btn inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-[6px] bg-[#1C3A2E] px-4 py-2 text-[10.5px] font-medium tracking-[0.16em] text-[#F5EDE0] uppercase transition-colors duration-200 hover:bg-[#152D23] whitespace-nowrap dark:bg-[#E8D5B7] dark:text-[#0E1110] dark:hover:bg-[#F5E7CE]"
              >
                <span>Send Email</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                />
              </MagneticLink>

              <MagneticButton
                onClick={handleCopyEmail}
                ariaLabel={`Copy email address ${PROFILE.email}`}
                className={`font-mono-label inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[6px] border px-3.5 py-2 text-[10.5px] font-medium tracking-[0.14em] uppercase transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  copyState === 'copied'
                    ? 'border-[#2E5D49] bg-[#2E5D49]/15 text-[#1E4735] dark:border-[#89BFA5] dark:bg-[#89BFA5]/18 dark:text-[#B9E2CE]'
                    : 'border-[#1E3B2F]/22 bg-transparent text-[#2B3D35] hover:border-[#2E5D49] hover:text-[#141A17] dark:border-[#E8D5B7]/24 dark:text-[#D5CFC4] dark:hover:border-[#89BFA5] dark:hover:text-[#F5EFE6]'
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copyState === 'copied' ? (
                    <motion.span
                      key="copied"
                      initial={reducedMotion ? false : { opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reducedMotion ? undefined : { opacity: 0, scale: 0.85 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Copied</span>
                    </motion.span>
                  ) : copyState === 'error' ? (
                    <motion.span
                      key="error"
                      initial={reducedMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={reducedMotion ? undefined : { opacity: 0 }}
                    >
                      Select Email
                    </motion.span>
                  ) : (
                    <motion.span
                      key="idle"
                      initial={reducedMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={reducedMotion ? undefined : { opacity: 0 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Copy</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </MagneticButton>
            </div>

            <span className="sr-only" aria-live="polite">
              {copyState === 'copied'
                ? 'Email address copied to clipboard.'
                : copyState === 'error'
                  ? 'Unable to copy automatically. Please copy the displayed email address.'
                  : ''}
            </span>
          </motion.article>

          {/* 02 — GITHUB */}
          <motion.article
            data-contact-card
            whileHover={reducedMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[10px] border border-[#1E3B2F]/18 bg-[#FAF8F4]/90 p-6 transition-all duration-300 hover:border-[#2E5D49]/55 sm:p-7 dark:border-[#E8D5B7]/16 dark:bg-[linear-gradient(155deg,#151C19_0%,#0E1210_68%)] dark:hover:border-[#E8D5B7]/52 dark:hover:shadow-[0_24px_54px_-18px_rgba(0,0,0,0.88),0_0_24px_-14px_rgba(232,213,183,0.2)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#89BFA5]/40 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
            />

            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#1E3B2F]/18 bg-[#2E5D49]/10 text-[#1F4A38] transition-colors duration-200 group-hover:border-[#2E5D49]/45 dark:border-[#E8D5B7]/24 dark:bg-[#E8D5B7]/8 dark:text-[#E8D5B7]">
                  <Github className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span className="font-mono-label text-[10px] tracking-[0.2em] text-[#55665E] uppercase dark:text-[#82928A]">
                  02
                </span>
              </div>

              <h3 className="font-mono-label mt-6 text-[11px] font-medium tracking-[0.22em] text-[#2E5D49] uppercase dark:text-[#89BFA5]">
                GitHub
              </h3>

              <p className="font-sans-ui mt-2 truncate text-[15px] font-medium text-[#141A17] sm:text-[15.5px] dark:text-[#F4EBDC]">
                {PROFILE.githubHandle}
              </p>

              <p className="font-sans-ui mt-2 text-[12.5px] leading-relaxed text-[#4E5E57] dark:text-[#9CA8A1]">
                Browse code repositories, experiments, and ongoing web builds.
              </p>
            </div>

            <div className="mt-6 pt-2">
              <MagneticLink
                href={PROFILE.githubUrl}
                external
                className="font-mono-label group/btn inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[6px] border border-[#1E3B2F]/26 bg-transparent px-4 py-2 text-[10.5px] font-medium tracking-[0.16em] text-[#17241E] uppercase transition-all duration-200 hover:border-[#1C3A2E] hover:bg-[#1C3A2E]/8 whitespace-nowrap dark:border-[#E8D5B7]/28 dark:text-[#EFE2CE] dark:hover:border-[#E8D5B7] dark:hover:bg-[#E8D5B7]/10"
              >
                <span>Open GitHub</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-[#2E5D49] transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 dark:text-[#E8D5B7]"
                />
              </MagneticLink>
            </div>
          </motion.article>

          {/* 03 — CONNECT ON LINKEDIN */}
          <motion.article
            data-contact-card
            whileHover={reducedMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[10px] border border-[#1E3B2F]/18 bg-[#FAF8F4]/90 p-6 transition-all duration-300 hover:border-[#2E5D49]/55 sm:p-7 dark:border-[#E8D5B7]/16 dark:bg-[linear-gradient(155deg,#151C19_0%,#0E1210_68%)] dark:hover:border-[#89BFA5]/55 dark:hover:shadow-[0_24px_54px_-18px_rgba(0,0,0,0.88),0_0_24px_-14px_rgba(137,191,165,0.28)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#E8D5B7]/40 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
            />

            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#1E3B2F]/18 bg-[#2E5D49]/10 text-[#1F4A38] transition-colors duration-200 group-hover:border-[#2E5D49]/45 dark:border-[#89BFA5]/28 dark:bg-[#89BFA5]/10 dark:text-[#89BFA5]">
                  <Linkedin className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span className="font-mono-label text-[10px] tracking-[0.2em] text-[#55665E] uppercase dark:text-[#82928A]">
                  03
                </span>
              </div>

              <h3 className="font-mono-label mt-6 text-[11px] font-medium tracking-[0.22em] text-[#2E5D49] uppercase dark:text-[#89BFA5]">
                Connect on LinkedIn
              </h3>

              <p className="font-sans-ui mt-2 truncate text-[15px] font-medium text-[#141A17] sm:text-[15.5px] dark:text-[#F4EBDC]">
                {PROFILE.linkedinHandle}
              </p>

              <p className="font-sans-ui mt-2 text-[12.5px] leading-relaxed text-[#4E5E57] dark:text-[#9CA8A1]">
                Follow academic milestones, learning updates, and professional outreach.
              </p>
            </div>

            <div className="mt-6 pt-2">
              <MagneticLink
                href={PROFILE.linkedinUrl}
                external
                className="font-mono-label group/btn inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[6px] border border-[#1E3B2F]/26 bg-transparent px-4 py-2 text-[10.5px] font-medium tracking-[0.16em] text-[#17241E] uppercase transition-all duration-200 hover:border-[#1C3A2E] hover:bg-[#1C3A2E]/8 whitespace-nowrap dark:border-[#E8D5B7]/28 dark:text-[#EFE2CE] dark:hover:border-[#89BFA5] dark:hover:bg-[#89BFA5]/12"
              >
                <span>Open LinkedIn</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-[#2E5D49] transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 dark:text-[#89BFA5]"
                />
              </MagneticLink>
            </div>
          </motion.article>
        </div>

        {/* LARGE ANIMATED CLOSING STATEMENT WITH ABSTRACT 3D-INSPIRED ORBITAL FORM */}
        <div
          data-contact-closing
          className="relative mt-14 flex min-h-[240px] flex-col items-center justify-center overflow-hidden rounded-[12px] border border-[#1E3B2F]/16 bg-[#EAE6DC]/75 px-6 py-14 text-center sm:mt-16 sm:min-h-[280px] sm:py-16 dark:border-[#E8D5B7]/14 dark:bg-[linear-gradient(155deg,#111614_0%,#090B0A_100%)]"
        >
          {/* Abstract 3D-inspired slowly rotating sculptural wireframe rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-60"
          >
            <motion.svg
              viewBox="0 0 420 260"
              fill="none"
              animate={
                disableContinuous
                  ? undefined
                  : { rotate: [0, 360] }
              }
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              className="h-[340px] w-[340px] sm:h-[420px] sm:w-[420px]"
            >
              <defs>
                <linearGradient id="closing-ring-a" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#E8D5B7" stopOpacity="0.28" />
                  <stop offset="50%" stopColor="#7BB39A" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#E8D5B7" stopOpacity="0.06" />
                </linearGradient>
                <linearGradient id="closing-ring-b" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#7BB39A" stopOpacity="0.26" />
                  <stop offset="100%" stopColor="#E8D5B7" stopOpacity="0.12" />
                </linearGradient>
              </defs>
              <ellipse
                cx="210"
                cy="130"
                rx="165"
                ry="62"
                transform="rotate(-18 210 130)"
                stroke="url(#closing-ring-a)"
                strokeWidth="1"
              />
              <ellipse
                cx="210"
                cy="130"
                rx="155"
                ry="54"
                transform="rotate(28 210 130)"
                stroke="url(#closing-ring-b)"
                strokeWidth="0.9"
                strokeDasharray="4 6"
              />
              <ellipse
                cx="210"
                cy="130"
                rx="112"
                ry="112"
                stroke="url(#closing-ring-a)"
                strokeWidth="0.7"
                strokeOpacity="0.55"
              />
            </motion.svg>
          </div>

          <div className="relative z-10 flex flex-col items-center gap-4">
            <FourPointStar className="h-4 w-4 text-[#2E5D49] dark:text-[#E8D5B7]" />

            <p className="font-editorial-serif max-w-4xl text-[clamp(2.1rem,5.4vw,4.35rem)] leading-[0.98] font-semibold tracking-[-0.02em] text-[#141A17] uppercase dark:bg-gradient-to-r dark:from-[#FBF3E6] dark:via-[#E8D5B7] dark:to-[#9BBFA9] dark:bg-clip-text dark:text-transparent">
              Let&apos;s make something that matters.
            </p>

            <span className="font-mono-label text-[10.5px] tracking-[0.22em] text-[#3B5248] uppercase dark:text-[#89BFA5]">
              {PROFILE.tagline.join(' · ')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
