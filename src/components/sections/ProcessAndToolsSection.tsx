import { useRef } from 'react';
import { ProcessShowcase } from '@/src/components/sections/ProcessShowcase';
import { ToolsShowcase } from '@/src/components/sections/ToolsShowcase';

export function ProcessAndToolsSection() {
  const sectionGridRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="process"
      aria-label="Development Process and Tools"
      className="border-t border-[var(--border-hairline)]"
    >
      <div ref={sectionGridRef} className="grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT COLUMN — MY PROCESS (selectively pinned on desktop alongside Tools) */}
        <ProcessShowcase sectionGridRef={sectionGridRef} />

        {/* RIGHT COLUMN — TOOLS I USE */}
        <ToolsShowcase />
      </div>
    </section>
  );
}
