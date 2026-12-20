import { useRef } from 'react';
import { ProcessShowcase } from '@/src/components/sections/ProcessShowcase';
import { ToolsShowcase } from '@/src/components/sections/ToolsShowcase';

export function ProcessAndToolsSection() {
  const sectionGridRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="process"
      aria-label="Development Process and Digital Toolkit"
      className="border-t border-[var(--border-hairline)]"
    >
      <div ref={sectionGridRef} className="flex flex-col">
        {/* MY PROCESS */}
        <ProcessShowcase sectionGridRef={sectionGridRef} />

        {/* INTERACTIVE TECHNOLOGY UNIVERSE */}
        <ToolsShowcase />
      </div>
    </section>
  );
}
