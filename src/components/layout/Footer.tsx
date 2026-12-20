import { ArrowUp } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { TusarMonogram } from '@/src/components/decor/EditorialMarks';
import { MagneticButton } from '@/src/components/motion/InteractionSystem';
import { PROFILE } from '@/src/data/profile';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Toolkit', href: '#toolkit' },
  { label: 'Journey', href: '#journey' },
  { label: 'Exploring', href: '#exploring' },
  { label: 'Terminal', href: '#terminal' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Footer() {
  const prefersReduced = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (href: string) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="border-t border-[#1E3B2F]/18 bg-[#EAE6DC] px-5 py-8 text-[#1C2420] sm:px-8 lg:px-10 dark:border-[#E8D5B7]/14 dark:bg-[#080B0A] dark:text-[#E8D5B7]">
      <div className="flex flex-col gap-7">
        {/* Top Row: Brand Identity · Navigation · Back to Top */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleBackToTop();
            }}
            className="group inline-flex items-center gap-3 whitespace-nowrap shrink-0"
          >
            <TusarMonogram className="h-6 w-6 text-[#1C3A2E] transition-transform duration-200 group-hover:scale-105 dark:text-[#E8D5B7]" />
            <span className="font-mono-label text-[11.5px] font-medium tracking-[0.22em] text-[#141A17] uppercase dark:text-[#F4EBDC]">
              {PROFILE.name.toUpperCase()}
            </span>
          </a>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollTo(link.href);
                }}
                className="font-mono-label text-[10.5px] tracking-[0.16em] text-[#46564E] uppercase transition-colors duration-150 hover:text-[#141A17] whitespace-nowrap dark:text-[#9CA8A1] dark:hover:text-[#E8D5B7]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <MagneticButton
            onClick={handleBackToTop}
            ariaLabel="Back to top"
            className="font-mono-label group inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 self-start rounded-[6px] border border-[#1E3B2F]/22 bg-transparent px-4 py-2 text-[10.5px] font-medium tracking-[0.16em] text-[#17241E] uppercase transition-colors duration-200 hover:border-[#2E5D49] hover:bg-[#1C3A2E]/8 md:self-auto cursor-pointer whitespace-nowrap dark:border-[#E8D5B7]/22 dark:text-[#E8D5B7] dark:hover:border-[#89BFA5] dark:hover:bg-[#89BFA5]/10"
          >
            <span>Back to Top</span>
            <ArrowUp
              aria-hidden="true"
              className="h-3.5 w-3.5 text-[#2E5D49] transition-transform duration-200 group-hover:-translate-y-0.5 dark:text-[#89BFA5]"
            />
          </MagneticButton>
        </div>

        {/* Bottom Hairline & Credits */}
        <div className="flex flex-col justify-between gap-2 border-t border-[#1E3B2F]/14 pt-5 text-[11px] text-[#4C5C54] sm:flex-row sm:items-center dark:border-[#E8D5B7]/12 dark:text-[#8F9D95]">
          <p className="font-mono-label tabular-nums tracking-[0.08em]">
            &copy; {currentYear} {PROFILE.name.toUpperCase()}. All rights reserved.
          </p>
          <p className="font-sans-ui tracking-[0.02em]">
            Designed &amp; Developed by{' '}
            <span className="font-medium text-[#1C3A2E] dark:text-[#E8D5B7]">
              Tusar Mallick
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
