import { FourPointStar } from '@/src/components/decor/EditorialMarks';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[#3B0D18] px-5 py-4 text-[#E9D3C0] sm:px-8">
      <div className="flex items-center justify-center gap-2.5 text-center">
        <p className="text-[11px] font-medium tracking-[0.24em] uppercase">
          Thank You For Visiting
        </p>
        <FourPointStar className="h-3.5 w-3.5 shrink-0 text-[#E9D3C0]" />
      </div>
    </footer>
  );
}
