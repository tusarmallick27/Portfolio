import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  AnimatedHairline,
  CHOREOGRAPHY,
  SplitWordsReveal,
  ensureScrollTrigger,
  prefersReducedMotion,
} from '@/src/components/motion/ScrollChoreography';
import { FourPointStar } from '@/src/components/decor/EditorialMarks';
import { ProjectCard } from '@/src/components/projects/ProjectCard';
import { ProjectsDirectoryModal } from '@/src/components/projects/ProjectsDirectoryModal';
import { SELECTED_PROJECTS, type ProjectItem } from '@/src/data/projects';

function getDirectionalVector(index: number, isDesktop: boolean) {
  if (!isDesktop) {
    return { x: 0, y: 26, rotateX: 0, rotateY: 0, scale: 0.97 };
  }
  const col = index % 3;
  if (col === 0) {
    return { x: -38, y: 34, rotateX: 4, rotateY: 10, scale: 0.94 };
  }
  if (col === 1) {
    return { x: 0, y: 46, rotateX: 8, rotateY: 0, scale: 0.94 };
  }
  return { x: 38, y: 34, rotateX: 4, rotateY: -10, scale: 0.94 };
}

export function SelectedProjectsSection() {
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureScrollTrigger();
    const container = gridRef.current;
    if (!container || prefersReducedMotion()) return;

    const cells = Array.from(
      container.querySelectorAll<HTMLElement>('[data-project-cell]')
    );
    if (cells.length === 0) return;

    const mm = gsap.matchMedia();

    const setupChoreography = (isDesktop: boolean) => {
      const revealed = new WeakSet<HTMLElement>();
      const batchTriggers: ScrollTrigger[] = [];

      cells.forEach((cell, idx) => {
        const dir = getDirectionalVector(idx, isDesktop);
        gsap.set(cell, {
          opacity: 0,
          x: dir.x,
          y: dir.y,
          rotateX: dir.rotateX,
          rotateY: dir.rotateY,
          scale: dir.scale,
          transformPerspective: CHOREOGRAPHY.perspective,
          transformOrigin: 'center center',
        });

        const title = cell.querySelector<HTMLElement>('[data-card-title]');
        if (title) {
          gsap.set(title, {
            clipPath: 'inset(0% 100% 0% 0%)',
            y: 8,
            opacity: 0,
          });
        }

        const rule = cell.querySelector<HTMLElement>('[data-card-rule]');
        if (rule) {
          gsap.set(rule, { scaleX: 0, transformOrigin: 'left center' });
        }

        // Scrubbed logo wallpaper parallax (full 3D parallax on desktop, light on mobile)
        const wallpaper = cell.querySelector<HTMLElement>('[data-logo-wallpaper]');
        if (wallpaper) {
          gsap.fromTo(
            wallpaper,
            {
              yPercent: isDesktop ? -12 : -6,
              scale: isDesktop ? 0.92 : 0.96,
              rotate: isDesktop ? -4 : 0,
            },
            {
              yPercent: isDesktop ? 14 : 6,
              scale: isDesktop ? 1.08 : 1.03,
              rotate: isDesktop ? 4 : 0,
              ease: 'none',
              scrollTrigger: {
                trigger: cell,
                start: 'top bottom',
                end: 'bottom top',
                scrub: isDesktop ? 0.85 : 0.5,
              },
            }
          );
        }

        // Subtle inner stage vertical parallax on desktop for layered depth
        if (isDesktop) {
          const stage = cell.querySelector<HTMLElement>('[data-project-stage]');
          if (stage) {
            gsap.fromTo(
              stage,
              { y: 6 },
              {
                y: -6,
                ease: 'none',
                scrollTrigger: {
                  trigger: cell,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.9,
                },
              }
            );
          }
        }
      });

      const animateBatch = (batchElements: Element[]) => {
        const pending = batchElements.filter(
          (el): el is HTMLElement =>
            el instanceof HTMLElement && !revealed.has(el)
        );
        if (pending.length === 0) return;

        const tl = gsap.timeline();

        pending.forEach((cell, batchIdx) => {
          revealed.add(cell);
          const offset = batchIdx * (isDesktop ? 0.1 : 0.07);

          tl.to(
            cell,
            {
              opacity: 1,
              x: 0,
              y: 0,
              rotateX: 0,
              rotateY: 0,
              scale: 1,
              duration: isDesktop ? 0.8 : 0.62,
              ease: CHOREOGRAPHY.easeOut,
              clearProps: 'transform,opacity',
            },
            offset
          );

          const title = cell.querySelector<HTMLElement>('[data-card-title]');
          if (title) {
            tl.to(
              title,
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                y: 0,
                opacity: 1,
                duration: isDesktop ? 0.68 : 0.55,
                ease: CHOREOGRAPHY.easeOut,
                clearProps: 'clipPath,transform,opacity',
              },
              offset + 0.14
            );
          }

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
              offset + 0.24
            );
          }

          const sweep = cell.querySelector<HTMLElement>('[data-border-sweep]');
          if (sweep && isDesktop) {
            tl.fromTo(
              sweep,
              { xPercent: -120, opacity: 0 },
              {
                xPercent: 420,
                opacity: 0.85,
                duration: 0.9,
                ease: CHOREOGRAPHY.easeInOut,
                clearProps: 'transform,opacity',
              },
              offset + 0.2
            );
          }
        });
      };

      const created = ScrollTrigger.batch(cells, {
        start: isDesktop ? 'top 87%' : 'top 90%',
        onEnter: (batch) => animateBatch(batch),
        onEnterBack: (batch) => animateBatch(batch),
      });
      batchTriggers.push(...created);

      return () => {
        batchTriggers.forEach((st) => st.kill());
      };
    };

    mm.add('(min-width: 1024px)', () => setupChoreography(true), container);
    mm.add('(max-width: 1023px)', () => setupChoreography(false), container);

    return () => {
      mm.revert();
    };
  }, []);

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
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8 sm:py-6">
        <div id="selected-projects-heading" className="flex items-center gap-3">
          <SplitWordsReveal
            as="h2"
            stagger={0.055}
            start="top 88%"
            segments={[{ text: 'Selected Projects' }]}
            className="font-editorial-serif text-[30px] leading-[1.06] font-semibold tracking-[-0.015em] text-[var(--text-primary)] sm:text-[36px]"
          />
          <FourPointStar className="h-3.5 w-3.5 shrink-0 text-[var(--accent-crimson-bright)] drop-shadow-[0_0_8px_rgba(165,42,69,0.4)]" />
        </div>

        <button
          type="button"
          onClick={() => openDirectory(null)}
          className="font-mono-label group inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.18em] text-[var(--text-muted)] uppercase transition-colors duration-150 hover:text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>View All Projects</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
      <AnimatedHairline />

      {/* Interactive Digital Product Gallery (3-col desktop, 2-col tablet, 1-col mobile) */}
      <div className="bg-[radial-gradient(ellipse_78%_55%_at_50%_18%,rgba(165,42,69,0.06),transparent_72%)] p-5 sm:p-8 dark:bg-[radial-gradient(ellipse_78%_55%_at_50%_18%,rgba(165,42,69,0.14),rgba(14,4,7,0.45)_52%,transparent_82%)]">
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {SELECTED_PROJECTS.map((project) => (
            <div key={project.id} data-project-cell className="h-full">
              <ProjectCard
                project={project}
                variant="grid"
                onInspect={(item) => openDirectory(item)}
              />
            </div>
          ))}

          {/* Tablet 2-col closing gallery card when 7 items leave 1 column */}
          <div
            data-project-cell
            className="hidden h-full rounded-[10px] p-[1px] shadow-[0_22px_48px_-16px_rgba(0,0,0,0.82)] md:block lg:hidden"
            style={{
              backgroundImage:
                'linear-gradient(135deg, rgba(232,209,188,0.25) 0%, rgba(165,42,69,0.45) 52%, rgba(62,19,30,0.6) 100%)',
            }}
          >
            <div className="flex h-full flex-col items-center justify-center rounded-[9px] bg-[var(--bg-surface)] p-8 text-center dark:bg-[radial-gradient(circle_at_50%_38%,rgba(165,42,69,0.18),#120408_55%,#090305_100%)]">
              <FourPointStar className="h-5 w-5 text-[var(--accent-crimson-bright)]" />
              <p className="font-mono-label mt-3.5 text-[10.5px] font-medium tracking-[0.2em] text-[var(--text-subtle)] uppercase">
                07 Shipped Works
              </p>
              <button
                type="button"
                onClick={() => openDirectory(null)}
                className="font-mono-label mt-2.5 inline-flex min-h-[40px] items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] text-[var(--text-primary)] uppercase transition-colors duration-150 hover:text-[var(--accent-crimson-bright)] cursor-pointer"
              >
                <span>Explore Index</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Desktop 3-col closing gallery card when 7 items leave 2 columns */}
          <div
            data-project-cell
            className="hidden h-full rounded-[10px] p-[1px] shadow-[0_22px_48px_-16px_rgba(0,0,0,0.82)] lg:col-span-2 lg:block"
            style={{
              backgroundImage:
                'linear-gradient(135deg, rgba(232,209,188,0.28) 0%, rgba(165,42,69,0.42) 55%, rgba(232,209,188,0.2) 100%)',
            }}
          >
            <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-[9px] bg-[var(--bg-surface)] p-8 text-center dark:bg-[radial-gradient(circle_at_50%_38%,rgba(165,42,69,0.2),#120408_58%,#090305_100%)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#E8D1BC]/30 to-transparent"
              />
              <FourPointStar className="h-5 w-5 text-[var(--accent-crimson-bright)]" />
              <p className="font-editorial-serif mt-3.5 text-[24px] leading-snug font-medium italic text-[var(--text-primary)]/95 sm:text-[26px]">
                Every build crafted with structure, clarity &amp;{' '}
                <span className="font-cursive-script not-italic text-[1.45em] text-[var(--accent-crimson-bright)]">
                  purpose
                </span>
                .
              </p>
              <button
                type="button"
                onClick={() => openDirectory(null)}
                className="font-mono-label mt-4 inline-flex min-h-[40px] items-center gap-1.5 border-b border-[var(--border-strong)] pb-0.5 text-[11px] font-medium tracking-[0.18em] text-[var(--text-primary)] uppercase transition-colors duration-150 hover:border-[var(--accent-crimson-bright)] hover:text-[var(--accent-crimson-bright)] cursor-pointer"
              >
                <span>Open Complete Project Index (07)</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <ProjectsDirectoryModal
        isOpen={directoryOpen}
        selectedProject={inspectedProject}
        onSelectProject={setInspectedProject}
        onClose={closeDirectory}
      />
    </section>
  );
}
