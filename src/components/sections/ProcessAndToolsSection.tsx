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
        <div className="border-b border-[var(--border-hairline)] p-5 sm:p-8 lg:col-span-6 lg:border-r lg:border-b-0">
          <EditorialSectionHeader
            title="My Process"
            className="mb-5 border-b border-[var(--border-hairline)] pb-3.5"
          />

          <ol className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
            {PROCESS_STEPS.map((step, index) => (
              <li key={step.number}>
                <EditorialReveal
                  delay={index * 0.05}
                  className="group flex items-start gap-4 py-4 sm:gap-5 sm:py-5"
                >
                  <span
                    aria-hidden="true"
                    className="font-display w-11 shrink-0 text-3xl leading-none font-normal text-[var(--text-primary)]/85 transition-colors duration-200 group-hover:text-[var(--accent-crimson-bright)] sm:w-12 sm:text-[34px]"
                  >
                    {step.number}
                  </span>

                  <div className="min-w-0 flex-1 pt-0.5">
                    <h3 className="text-xs font-semibold tracking-[0.18em] text-[var(--text-primary)] uppercase">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)] sm:text-[13px]">
                      {step.description}
                    </p>
                  </div>
                </EditorialReveal>
              </li>
            ))}
          </ol>

          {/* Subtle Editorial Quote & Crimson Botanical Accent */}
          <EditorialReveal delay={0.2} className="mt-6 flex items-center gap-5 pt-2">
            <div
              aria-hidden="true"
              className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[radial-gradient(circle_at_35%_35%,rgba(165,45,69,0.28),transparent_72%)]"
            >
              <svg viewBox="0 0 64 64" className="h-14 w-14 opacity-85" fill="none">
                <path
                  d="M32 10C38 18 46 20 50 28C42 32 38 38 32 48C26 38 22 32 14 28C18 20 26 18 32 10Z"
                  fill="#A52D45"
                  fillOpacity="0.65"
                />
                <path
                  d="M20 18C28 20 34 26 36 36C28 38 20 34 14 26C16 22 18 20 20 18Z"
                  fill="#6E192C"
                  fillOpacity="0.7"
                />
                <path
                  d="M44 18C36 20 30 26 28 36C36 38 44 34 50 26C48 22 46 20 44 18Z"
                  fill="#C43B57"
                  fillOpacity="0.45"
                />
              </svg>
            </div>

            <blockquote className="font-editorial-italic text-base italic leading-snug text-[var(--text-primary)]/90 sm:text-lg">
              &ldquo;A thoughtful process for meaningful results.&rdquo;
            </blockquote>
          </EditorialReveal>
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
