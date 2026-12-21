import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FourPointStar } from '@/src/components/decor/EditorialMarks';
import { MagneticButton } from '@/src/components/motion/InteractionSystem';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';
import {
  AnimatedHairline,
  CHOREOGRAPHY,
  SplitWordsReveal,
  ensureScrollTrigger,
  prefersReducedMotion as checkReducedMotion,
} from '@/src/components/motion/ScrollChoreography';
import {
  ProjectCard,
  type ProjectCardLayout,
} from '@/src/components/projects/ProjectCard';
const ProjectsDirectoryModal = lazy(() =>
  import('@/src/components/projects/ProjectsDirectoryModal').then((m) => ({
    default: m.ProjectsDirectoryModal,
  }))
);
import {
  PROJECT_CATEGORIES,
  SELECTED_PROJECTS,
  type ProjectCategoryId,
  type ProjectItem,
} from '@/src/data/projects';

function getAsymmetricGridSpan(
  index: number,
  total: number
): { spanClass: string; layout: ProjectCardLayout } {
  // Full asymmetric editorial composition for all 7 projects: 7+5 / 4+4+4 / 6+6 (zero empty slots)
  if (total === 7) {
    if (index === 0) return { spanClass: 'md:col-span-2 lg:col-span-7', layout: 'featured' };
    if (index === 1) return { spanClass: 'md:col-span-1 lg:col-span-5', layout: 'split' };
    if (index === 2 || index === 3 || index === 4) {
      return { spanClass: 'md:col-span-1 lg:col-span-4', layout: 'compact' };
    }
    if (index === 5) return { spanClass: 'md:col-span-1 lg:col-span-6', layout: 'split' };
    return { spanClass: 'md:col-span-2 lg:col-span-6', layout: 'split' };
  }

  // Balanced reflow when a category filter is active
  if (total === 3) {
    if (index === 0) return { spanClass: 'md:col-span-2 lg:col-span-7', layout: 'featured' };
    if (index === 1) return { spanClass: 'md:col-span-1 lg:col-span-5', layout: 'split' };
    return { spanClass: 'md:col-span-1 lg:col-span-12', layout: 'featured' };
  }

  if (total === 2) {
    return { spanClass: 'md:col-span-1 lg:col-span-6', layout: 'split' };
  }

  return { spanClass: 'md:col-span-2 lg:col-span-12', layout: 'featured' };
}

export function SelectedProjectsSection() {
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryId>('all');
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const hasPlayedIntroRef = useRef(false);

  const visibleProjects =
    activeCategory === 'all'
      ? SELECTED_PROJECTS
      : SELECTED_PROJECTS.filter((project) => project.category === activeCategory);

  // GSAP ScrollTrigger staggered entrance & logo watermark parallax on initial view + category changes
  useEffect(() => {
    ensureScrollTrigger();
    const container = gridRef.current;
    if (!container || checkReducedMotion()) return;

    const cells = Array.from(
      container.querySelectorAll<HTMLElement>('[data-project-cell]')
    );
    if (cells.length === 0) return;

    const mm = gsap.matchMedia();

    const setupParallaxAndEntrance = (isDesktop: boolean) => {
      const triggers: ScrollTrigger[] = [];

      // Scrubbed logo wallpaper parallax on every currently rendered card
      cells.forEach((cell) => {
        const wallpaper = cell.querySelector<HTMLElement>('[data-logo-wallpaper]');
        if (wallpaper) {
          const tween = gsap.fromTo(
            wallpaper,
            {
              yPercent: isDesktop ? -10 : -5,
              scale: isDesktop ? 0.94 : 0.97,
              rotate: isDesktop ? -3 : 0,
            },
            {
              yPercent: isDesktop ? 12 : 5,
              scale: isDesktop ? 1.06 : 1.02,
              rotate: isDesktop ? 3 : 0,
              ease: 'none',
              scrollTrigger: {
                trigger: cell,
                start: 'top bottom',
                end: 'bottom top',
                scrub: isDesktop ? 0.85 : 0.5,
              },
            }
          );
          if (tween.scrollTrigger) {
            triggers.push(tween.scrollTrigger);
          }
        }
      });

      // Staggered scroll entrance ONLY on first un-filtered view (filter changes animate cleanly via Motion)
      if (!hasPlayedIntroRef.current && activeCategory === 'all') {
        const revealed = new WeakSet<HTMLElement>();

        cells.forEach((cell, idx) => {
          const offsetX = isDesktop ? (idx % 2 === 0 ? -24 : 24) : 0;
          gsap.set(cell, {
            opacity: 0,
            x: offsetX,
            y: isDesktop ? 34 : 22,
            scale: 0.96,
          });

          const rule = cell.querySelector<HTMLElement>('[data-card-rule]');
          if (rule) {
            gsap.set(rule, { scaleX: 0, transformOrigin: 'left center' });
          }
        });

        const animateBatch = (batch: Element[]) => {
          const pending = batch.filter(
            (el): el is HTMLElement =>
              el instanceof HTMLElement && !revealed.has(el)
          );
          if (pending.length === 0) return;
          hasPlayedIntroRef.current = true;

          const tl = gsap.timeline();
          pending.forEach((cell, batchIdx) => {
            revealed.add(cell);
            const delay = batchIdx * (isDesktop ? 0.085 : 0.06);

            tl.to(
              cell,
              {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                duration: isDesktop ? 0.72 : 0.55,
                ease: CHOREOGRAPHY.easeOut,
                clearProps: 'transform,opacity',
              },
              delay
            );

            const rule = cell.querySelector<HTMLElement>('[data-card-rule]');
            if (rule) {
              tl.to(
                rule,
                {
                  scaleX: 1,
                  duration: 0.55,
                  ease: CHOREOGRAPHY.easeInOut,
                  clearProps: 'transform',
                },
                delay + 0.18
              );
            }

            const sweep = cell.querySelector<HTMLElement>('[data-border-sweep]');
            if (sweep && isDesktop) {
              tl.fromTo(
                sweep,
                { xPercent: -120, opacity: 0 },
                {
                  xPercent: 420,
                  opacity: 0.8,
                  duration: 0.9,
                  ease: CHOREOGRAPHY.easeInOut,
                  clearProps: 'transform,opacity',
                },
                delay + 0.2
              );
            }
          });
        };

        const batchTriggers = ScrollTrigger.batch(cells, {
          start: isDesktop ? 'top 88%' : 'top 92%',
          onEnter: (batch) => animateBatch(batch),
          onEnterBack: (batch) => animateBatch(batch),
        });
        triggers.push(...batchTriggers);
      }

      return () => {
        triggers.forEach((st) => st.kill());
      };
    };

    mm.add('(min-width: 1024px)', () => setupParallaxAndEntrance(true), container);
    mm.add('(max-width: 1023px)', () => setupParallaxAndEntrance(false), container);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(refreshTimer);
      mm.revert();
    };
  }, [activeCategory]);

  const openDirectory = (project: ProjectItem | null) => {
    setInspectedProject(project);
    setDirectoryOpen(true);
  };

  const closeDirectory = () => {
    setDirectoryOpen(false);
    setInspectedProject(null);
  };

  return (
    <section
      id="projects"
      aria-labelledby="selected-projects-heading"
      className="relative"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col justify-between gap-4 px-5 py-6 sm:px-8 sm:py-7 lg:flex-row lg:items-end">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div id="selected-projects-heading">
              <SplitWordsReveal
                as="h2"
                stagger={0.055}
                start="top 88%"
                segments={[{ text: 'Selected Projects' }]}
                className="font-editorial-serif text-[32px] leading-[1.04] font-semibold tracking-[-0.015em] text-[var(--text-primary)] sm:text-[40px]"
              />
            </div>
            <FourPointStar className="h-3.5 w-3.5 shrink-0 text-[var(--accent-crimson-bright)] drop-shadow-[0_0_8px_rgba(165,42,69,0.4)]" />
          </div>

          <p className="font-sans-ui max-w-xl text-[13.5px] leading-relaxed text-[var(--text-muted)]">
            Interactive archive of all 07 deployed applications. Select any project to
            read its structured case study.
          </p>
        </div>

        <MagneticButton
          onClick={() => openDirectory(null)}
          strengthX={5}
          strengthY={3}
          className="font-mono-label group inline-flex min-h-[40px] shrink-0 items-center gap-1.5 self-start text-[11px] font-medium tracking-[0.18em] text-[var(--text-muted)] uppercase transition-colors duration-150 hover:text-[var(--text-primary)] whitespace-nowrap lg:self-end cursor-pointer"
        >
          <span>Full Project Index (07)</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </MagneticButton>
      </div>

      {/* Category Filter Strip */}
      <div className="px-5 pb-5 sm:px-8">
        <div
          role="group"
          aria-label="Filter showcased projects by category"
          className="flex flex-wrap items-center gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            const count =
              category.id === 'all'
                ? SELECTED_PROJECTS.length
                : SELECTED_PROJECTS.filter((p) => p.category === category.id).length;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                aria-pressed={isActive}
                className={`font-mono-label relative inline-flex min-h-[40px] items-center gap-2 rounded-[6px] border px-4 py-2 text-[10.5px] font-medium tracking-[0.14em] uppercase transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'border-[var(--accent-crimson-bright)] bg-[var(--accent-crimson)]/14 text-[var(--text-primary)] shadow-[0_6px_18px_-8px_rgba(165,42,69,0.42)] dark:bg-[#260910]/90'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{category.label}</span>
                <span className="text-[10px] text-[var(--text-subtle)]">
                  {String(count).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatedHairline />

      {/* Asymmetric Editorial 12-Column Gallery */}
      <div className="bg-[radial-gradient(ellipse_78%_55%_at_50%_18%,rgba(165,42,69,0.06),transparent_72%)] p-5 sm:p-8 dark:bg-[radial-gradient(ellipse_78%_55%_at_50%_18%,rgba(165,42,69,0.12),rgba(14,4,7,0.42)_52%,transparent_82%)]">
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const { spanClass, layout } = getAsymmetricGridSpan(
                idx,
                visibleProjects.length
              );

              return (
                <motion.div
                  key={project.id}
                  layout={!prefersReduced}
                  initial={
                    hasPlayedIntroRef.current && !prefersReduced
                      ? { opacity: 0, y: 18, scale: 0.98 }
                      : false
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReduced
                      ? undefined
                      : { opacity: 0, scale: 0.96 }
                  }
                  transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                  data-project-cell
                  className={`h-full ${spanClass}`}
                >
                  <ProjectCard
                    project={project}
                    layout={layout}
                    onInspect={(item) => openDirectory(item)}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {directoryOpen && (
        <Suspense fallback={null}>
          <ProjectsDirectoryModal
            isOpen={directoryOpen}
            selectedProject={inspectedProject}
            onSelectProject={setInspectedProject}
            onClose={closeDirectory}
          />
        </Suspense>
      )}
    </section>
  );
}
