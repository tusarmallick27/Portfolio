import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { EditorialSectionHeader } from '@/src/components/ui/EditorialPrimitives';
import {
  AnimatedHairline,
  ensureScrollTrigger,
  prefersReducedMotion,
} from '@/src/components/motion/ScrollChoreography';
import { FourPointStar } from '@/src/components/decor/EditorialMarks';
import { ProjectCard } from '@/src/components/projects/ProjectCard';
import { ProjectsDirectoryModal } from '@/src/components/projects/ProjectsDirectoryModal';
import { SELECTED_PROJECTS, type ProjectItem } from '@/src/data/projects';

export function SelectedProjectsSection() {
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureScrollTrigger();
    const el = gridRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const cells = el.querySelectorAll<HTMLElement>('[data-project-cell]');
      if (cells.length === 0) return;

      gsap.from(cells, {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.085,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 84%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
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
    <section id="projects" aria-labelledby="selected-projects-heading">
      <div className="px-5 py-4 sm:px-8 sm:py-5">
        <EditorialSectionHeader
          id="selected-projects-heading"
          title="Selected Projects"
          actionLabel="View All Projects"
          onActionClick={() => openDirectory(null)}
        />
      </div>
      <AnimatedHairline />

      {/* Edge-to-edge 1px hairline broadsheet matrix */}
      <div
        ref={gridRef}
        className="grid grid-cols-1 gap-px bg-[var(--border-hairline)] md:grid-cols-2 lg:grid-cols-3"
      >
        {SELECTED_PROJECTS.map((project) => (
          <div
            key={project.id}
            data-project-cell
            className="h-full bg-[var(--bg-surface)] dark:bg-[#0b0406]"
          >
            <ProjectCard
              project={project}
              variant="grid"
              onInspect={(item) => openDirectory(item)}
            />
          </div>
        ))}

        {/* Tablet 2-col closing cell when 7 items leave 1 column */}
        <div
          data-project-cell
          className="hidden flex-col items-center justify-center bg-[var(--bg-surface)]/95 p-8 text-center dark:bg-[radial-gradient(circle_at_50%_45%,rgba(165,42,69,0.14),rgba(10,4,5,0.98)_72%)] md:flex lg:hidden"
        >
          <FourPointStar className="h-5 w-5 text-[var(--accent-crimson)]" />
          <p className="mt-3 text-[10px] font-medium tracking-[0.2em] text-[var(--text-subtle)] uppercase">
            07 Shipped Works
          </p>
          <button
            type="button"
            onClick={() => openDirectory(null)}
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-[var(--text-primary)] uppercase transition-colors duration-150 hover:text-[var(--accent-crimson-bright)] cursor-pointer"
          >
            <span>Explore Index</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </button>
        </div>

        {/* Desktop 3-col closing cell when 7 items leave 2 columns */}
        <div
          data-project-cell
          className="hidden flex-col items-center justify-center bg-[var(--bg-surface)]/95 p-8 text-center dark:bg-[radial-gradient(circle_at_50%_45%,rgba(165,42,69,0.14),rgba(10,4,5,0.98)_72%)] lg:col-span-2 lg:flex"
        >
          <FourPointStar className="h-5 w-5 text-[var(--accent-crimson)]" />
          <p className="font-editorial-italic mt-3 text-xl italic text-[var(--text-primary)]/90">
            Every build crafted with structure, clarity &amp; purpose.
          </p>
          <button
            type="button"
            onClick={() => openDirectory(null)}
            className="mt-4 inline-flex items-center gap-1.5 border-b border-[var(--border-strong)] pb-0.5 text-[11px] font-medium tracking-[0.18em] text-[var(--text-primary)] uppercase transition-colors duration-150 hover:border-[var(--accent-crimson-bright)] hover:text-[var(--accent-crimson-bright)] cursor-pointer"
          >
            <span>Open Complete Project Index (07)</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </button>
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
