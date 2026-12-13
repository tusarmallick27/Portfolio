import type { ReactNode } from 'react';
import { BotanicalEdges } from '@/src/components/decor/BotanicalEdges';
import { Navbar } from '@/src/components/layout/Navbar';

interface PageShellProps {
  children: ReactNode;
}

export function PageShell({ children }: PageShellProps) {
  return (
    <div className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200">
      <BotanicalEdges />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 pt-2 pb-12 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}

interface EditorialFrameProps {
  children: ReactNode;
  className?: string;
}

export function EditorialFrame({ children, className = '' }: EditorialFrameProps) {
  return (
    <div
      className={`overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 transition-colors duration-200 ${className}`}
    >
      {children}
    </div>
  );
}

interface EditorialBandProps {
  id?: string;
  children: ReactNode;
  className?: string;
}

export function EditorialBand({ id, children, className = '' }: EditorialBandProps) {
  return (
    <section
      id={id}
      className={`border-t border-[var(--border-hairline)] px-5 py-8 sm:px-8 sm:py-10 ${className}`}
    >
      {children}
    </section>
  );
}
