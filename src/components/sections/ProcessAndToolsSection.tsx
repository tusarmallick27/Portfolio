import { EditorialSectionHeader } from '@/src/components/ui/EditorialPrimitives';
import { EditorialReveal } from '@/src/components/motion/MotionPrimitives';
import { TechIcon } from '@/src/components/decor/TechIcons';
import { PROCESS_STEPS, TOOL_CATEGORIES } from '@/src/data/about';

export function ProcessAndToolsSection() {
  return (
    <section
      id="process"
      aria-label="Development Process and Tools"
      className="border-t border-[var(--border-hairline)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT COLUMN — MY PROCESS */}
        <div className="flex flex-col border-b border-[var(--border-hairline)] p-5 sm:p-8 lg:col-span-6 lg:border-r lg:border-b-0">
          <EditorialSectionHeader
            title="My Process"
            className="mb-5 border-b border-[var(--border-hairline)] pb-3.5"
          />

          <div className="grid flex-1 grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-5">
            <ol className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)] md:col-span-7 md:border-b-0">
              {PROCESS_STEPS.map((step, index) => (
                <li key={step.number}>
                  <EditorialReveal
                    delay={index * 0.05}
                    className="group flex items-start gap-3.5 py-3.5 sm:gap-4 sm:py-4"
                  >
                    <span
                      aria-hidden="true"
                      className="font-display w-10 shrink-0 text-[28px] leading-none font-normal text-[var(--text-primary)]/90 transition-colors duration-200 group-hover:text-[var(--accent-crimson-bright)] sm:w-11 sm:text-[32px]"
                    >
                      {step.number}
                    </span>

                    <div className="min-w-0 flex-1 pt-0.5">
                      <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[var(--text-primary)] uppercase sm:text-xs">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                        {step.description}
                      </p>
                    </div>
                  </EditorialReveal>
                </li>
              ))}
            </ol>

            {/* Large Circular Crimson Botanical Medallion + Quote */}
            <EditorialReveal
              delay={0.2}
              className="flex flex-col items-center justify-center py-2 text-center md:col-span-5"
            >
              <div
                aria-hidden="true"
                className="relative flex h-44 w-44 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[radial-gradient(circle_at_54%_38%,rgba(165,45,69,0.34)_0%,rgba(38,8,15,0.45)_52%,transparent_80%)] shadow-[inset_0_0_32px_rgba(165,42,69,0.16)] xl:h-48 xl:w-48"
              >
                <svg viewBox="0 0 120 120" className="h-32 w-32 opacity-90" fill="none">
                  <path
                    d="M60 18C66 32 78 36 84 48C72 54 66 64 60 78C54 64 48 54 36 48C42 36 54 32 60 18Z"
                    fill="#B6304C"
                    fillOpacity="0.72"
                  />
                  <path
                    d="M42 34C54 38 62 48 64 62C52 64 40 58 32 46C35 40 38 36 42 34Z"
                    fill="#7A182D"
                    fillOpacity="0.82"
                  />
                  <path
                    d="M78 34C66 38 58 48 56 62C68 64 80 58 88 46C85 40 82 36 78 34Z"
                    fill="#D44866"
                    fillOpacity="0.52"
                  />
                  <path
                    d="M60 74C60 88 57 98 52 106"
                    stroke="#A52A45"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M59 86C67 84 73 88 76 93C69 96 63 94 59 86Z"
                    fill="#8D2038"
                    fillOpacity="0.75"
                  />
                </svg>
              </div>

              <blockquote className="font-editorial-italic mt-4 max-w-[180px] text-sm leading-snug italic text-[var(--text-primary)]/90 sm:text-[15px]">
                &ldquo;A thoughtful process for meaningful results.&rdquo;
              </blockquote>
            </EditorialReveal>
          </div>
        </div>

        {/* RIGHT COLUMN — TOOLS I USE */}
        <div className="p-5 sm:p-8 lg:col-span-6">
          <EditorialSectionHeader
            title="Tools I Use"
            className="mb-5 border-b border-[var(--border-hairline)] pb-3.5"
          />

          <div className="space-y-5">
            {TOOL_CATEGORIES.map((category, catIndex) => (
              <EditorialReveal key={category.id} delay={catIndex * 0.04}>
                <h3 className="mb-2.5 text-[10px] font-semibold tracking-[0.18em] text-[var(--accent-crimson-bright)] uppercase">
                  {category.label}
                </h3>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {category.items.map((tool) => (
                    <div
                      key={tool.name}
                      className="group flex items-center gap-3 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)]/80 dark:bg-[linear-gradient(145deg,rgba(38,8,15,0.48)_0%,rgba(14,5,8,0.92)_100%)] px-3.5 py-2.5 transition-all duration-150 hover:border-[var(--accent-crimson)] hover:shadow-[0_8px_22px_rgba(165,42,69,0.12)]"
                    >
                      <TechIcon name={tool.icon} />
                      <span className="truncate text-xs font-medium tracking-[0.04em] text-[var(--text-primary)] transition-colors duration-150 group-hover:text-[var(--text-primary)] sm:text-[13px]">
                        {tool.name}
                      </span>
                    </div>
                  ))}
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
