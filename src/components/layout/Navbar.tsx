import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { NAV_ITEMS, PROFILE } from '@/src/data/profile';
import { TusarMonogram } from '@/src/components/decor/EditorialMarks';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';
import { useTheme } from '@/src/hooks/useTheme';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const { theme, toggleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    setActiveId(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[var(--border-hairline)] bg-[var(--bg-header)] shadow-[0_14px_36px_rgba(0,0,0,0.18)] backdrop-blur-md dark:shadow-[0_16px_42px_rgba(0,0,0,0.68),0_1px_0_rgba(165,42,69,0.16)]'
          : 'border-b border-transparent bg-white/35 backdrop-blur-[6px] dark:bg-[#080505]/35'
      }`}
    >
      <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-8 px-4 py-4 sm:px-6 lg:px-8">
        {/* LEFT: Elegant T Monogram + TUSAR MALLICK */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="group inline-flex items-center gap-3 text-[var(--text-primary)] whitespace-nowrap shrink-0"
          aria-label={`${PROFILE.name} — Home`}
        >
          <TusarMonogram className="h-6 w-6 text-[var(--text-primary)] transition-all duration-200 group-hover:text-[var(--accent-crimson-bright)] group-hover:drop-shadow-[0_0_10px_rgba(165,42,69,0.5)]" />
          <span className="text-[11px] font-medium tracking-[0.22em] uppercase transition-colors duration-200 group-hover:text-[var(--text-primary)] sm:text-xs">
            {PROFILE.name}
          </span>
        </a>

        {/* RIGHT: Navigation Links + Circular Theme Toggle */}
        <div className="flex items-center gap-5 sm:gap-7 shrink-0">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`group relative py-1.5 text-[11px] font-medium tracking-[0.2em] uppercase transition-all duration-200 whitespace-nowrap shrink-0 hover:text-[var(--text-primary)] hover:drop-shadow-[0_0_10px_rgba(165,42,69,0.45)] ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  <span>{item.label}</span>

                  {/* Thin burgundy hover underline */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[var(--accent-crimson)]/75 transition-transform duration-200 group-hover:scale-x-100"
                  />

                  {/* Smooth animated active burgundy underline */}
                  {isActive && (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : 'nav-active-underline'}
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[var(--accent-crimson-bright)] shadow-[0_0_8px_rgba(198,59,89,0.65)]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Subtle divider between nav links and circular theme toggle */}
          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-[var(--border-hairline)] md:block"
          />

          {/* Circular dark/light appearance toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Switch to light appearance'
                : 'Switch to dark appearance'
            }
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/55 text-[var(--text-primary)] backdrop-blur-sm transition-all duration-200 hover:border-[var(--accent-crimson-bright)] hover:text-[var(--accent-crimson-bright)] hover:shadow-[0_0_16px_rgba(165,42,69,0.38)] cursor-pointer shrink-0"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 transition-transform duration-200" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 transition-transform duration-200" aria-hidden="true" />
            )}
          </button>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/65 text-[var(--text-primary)] backdrop-blur-sm transition-all duration-200 hover:border-[var(--accent-crimson)] hover:shadow-[0_0_12px_rgba(165,42,69,0.28)] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile glass navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-4 py-4 backdrop-blur-lg md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className={`flex min-h-[44px] items-center justify-between px-3 text-xs font-medium tracking-[0.2em] uppercase transition-colors duration-150 hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--accent-crimson-bright)] ${
                        isActive
                          ? 'text-[var(--accent-crimson-bright)]'
                          : 'text-[var(--text-primary)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[var(--accent-crimson-bright)] shadow-[0_0_8px_rgba(198,59,89,0.8)]"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
