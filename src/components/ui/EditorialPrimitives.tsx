import {
  useRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { ArrowRight } from 'lucide-react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { FourPointStar } from '@/src/components/decor/EditorialMarks';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';

interface SectionHeaderProps {
  id?: string;
  title: string;
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
  showStar?: boolean;
  className?: string;
}

export function EditorialSectionHeader({
  id,
  title,
  actionLabel,
  actionHref,
  onActionClick,
  showStar = true,
  className = '',
}: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
      className={`flex flex-wrap items-center justify-between gap-4 ${className}`}
    >
      <div className="flex items-center gap-2.5">
        <h2
          id={id}
          className="editorial-kicker text-[13px] sm:text-sm tracking-[0.18em] text-[var(--text-primary)]"
        >
          {title}
        </h2>
        {showStar && (
          <motion.span
            initial={prefersReducedMotion ? false : { rotate: -45, scale: 0.8 }}
            whileInView={{ rotate: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="inline-flex shrink-0"
          >
            <FourPointStar className="h-3.5 w-3.5 text-[var(--text-primary)] drop-shadow-[0_0_8px_rgba(165,42,69,0.45)]" />
          </motion.span>
        )}
      </div>

      {actionLabel && (actionHref || onActionClick) && (
        actionHref ? (
          <a
            href={actionHref}
            className="group inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--text-primary)] whitespace-nowrap shrink-0"
          >
            <span>{actionLabel}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        ) : (
          <button
            type="button"
            onClick={onActionClick}
            className="group inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{actionLabel}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        )
      )}
    </motion.div>
  );
}

type ButtonVariant = 'primary' | 'outline' | 'pill' | 'ghost';

interface SharedButtonProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  trailingStar?: boolean;
  magnetic?: boolean;
}

type EditorialButtonAsButton = SharedButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type EditorialButtonAsLink = SharedButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type EditorialButtonProps = EditorialButtonAsButton | EditorialButtonAsLink;

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'rounded-sm bg-[var(--accent-crimson)] text-[#F7EAE1] border border-[var(--accent-crimson-bright)]/60 hover:bg-[#8E2339] hover:border-[var(--accent-crimson-bright)]',
  outline:
    'rounded-sm bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--bg-surface-elevated)] hover:border-[var(--accent-crimson)]',
  pill:
    'rounded-full bg-[var(--bg-surface)]/80 text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--bg-surface-elevated)] hover:border-[var(--accent-crimson-bright)] hover:shadow-[0_0_20px_rgba(165,42,69,0.34)]',
  ghost:
    'rounded-sm bg-transparent text-[var(--text-muted)] border border-transparent hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)]',
};

export function EditorialButton({
  variant = 'outline',
  children,
  className = '',
  trailingStar = false,
  magnetic = false,
  ...rest
}: EditorialButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const pullX = useMotionValue(0);
  const pullY = useMotionValue(0);
  const springX = useSpring(pullX, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(pullY, { stiffness: 260, damping: 20, mass: 0.4 });

  const enableMagnetic = magnetic && !prefersReducedMotion;

  const handleMouseMove = (event: MouseEvent<HTMLSpanElement>) => {
    if (!enableMagnetic || !wrapperRef.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    const rect = wrapperRef.current.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.26;
    pullX.set(Math.max(-6, Math.min(6, dx)));
    pullY.set(Math.max(-5, Math.min(5, dy)));
  };

  const handleMouseLeave = () => {
    pullX.set(0);
    pullY.set(0);
  };

  const baseClasses =
    'inline-flex min-h-[40px] items-center justify-center gap-2.5 px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer';
  const combinedClasses = `${baseClasses} ${BUTTON_VARIANTS[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {trailingStar && <FourPointStar className="h-3 w-3 shrink-0" />}
    </>
  );

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    return (
      <motion.span
        ref={wrapperRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={enableMagnetic ? { x: springX, y: springY } : undefined}
        className="inline-block"
      >
        <a href={href} className={combinedClasses} {...anchorProps}>
          {content}
        </a>
      </motion.span>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <motion.span
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={enableMagnetic ? { x: springX, y: springY } : undefined}
      className="inline-block"
    >
      <button type={buttonProps.type ?? 'button'} className={combinedClasses} {...buttonProps}>
        {content}
      </button>
    </motion.span>
  );
}

interface EditorialCardProps {
  children: ReactNode;
  className?: string;
}

export function EditorialCard({ children, className = '' }: EditorialCardProps) {
  return (
    <div
      className={`editorial-card-surface rounded-sm p-6 transition-colors duration-150 hover:border-[var(--border-strong)] ${className}`}
    >
      {children}
    </div>
  );
}

interface EditorialMetadataRowProps {
  items: string[];
  className?: string;
}

export function EditorialMetadataRow({ items, className = '' }: EditorialMetadataRowProps) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs tracking-[0.06em] text-[var(--text-muted)] ${className}`}
    >
      {items.map((item, idx) => (
        <span key={item} className="inline-flex items-center gap-2.5">
          {idx > 0 && (
            <span aria-hidden="true" className="text-[var(--accent-crimson)]">
              ·
            </span>
          )}
          <span>{item}</span>
        </span>
      ))}
    </div>
  );
}

export function EditorialDivider({ className = '' }: { className?: string }) {
  return <hr className={`border-0 border-t border-[var(--border-hairline)] ${className}`} />;
}
