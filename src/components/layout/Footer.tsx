import { FourPointStar } from '@/src/components/decor/EditorialMarks';
import { PROFILE } from '@/src/data/profile';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)]/70 px-6 py-5 sm:px-8">
      <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <div className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--text-primary)]">
          <span>Thank You For Visiting</span>
          <FourPointStar className="h-3 w-3 text-[var(--text-primary)]" />
        </div>

        <p className="text-[11px] tracking-[0.1em] text-[var(--text-subtle)]">
          {PROFILE.name} <span aria-hidden="true">·</span> {PROFILE.location}
        </p>
      </div>
    </footer>
  );
}
