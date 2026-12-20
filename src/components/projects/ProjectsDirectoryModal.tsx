import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  Globe,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';
import {
  getProjectBrandTheme,
  ProjectLogoMark,
} from '@/src/components/projects/ProjectBrandMarks';
import {
  getHostname,
  PROJECT_CATEGORIES,
  SELECTED_PROJECTS,
  type ProjectCategoryId,
  type ProjectItem,
} from '@/src/data/projects';

interface ProjectsDirectoryModalProps {
  isOpen: boolean;
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem | null) => void;
  onClose: () => void;
}

export function ProjectsDirectoryModal({
  isOpen,
  selectedProject,
  onSelectProject,
  onClose,
}: ProjectsDirectoryModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [directoryFilter, setDirectoryFilter] = useState<ProjectCategoryId>('all');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [selectedProject?.id]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (selectedProject && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
        const currentIdx = SELECTED_PROJECTS.findIndex(
          (item) => item.id === selectedProject.id
        );
        if (currentIdx === -1) return;
        const delta = event.key === 'ArrowRight' ? 1 : -1;
        const nextIdx =
          (currentIdx + delta + SELECTED_PROJECTS.length) % SELECTED_PROJECTS.length;
        onSelectProject(SELECTED_PROJECTS[nextIdx]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, onSelectProject, selectedProject]);

  const currentIdx = selectedProject
    ? SELECTED_PROJECTS.findIndex((p) => p.id === selectedProject.id)
    : -1;
  const prevProject =
    currentIdx !== -1
      ? SELECTED_PROJECTS[
          (currentIdx - 1 + SELECTED_PROJECTS.length) % SELECTED_PROJECTS.length
        ]
      : null;
  const nextProject =
    currentIdx !== -1
      ? SELECTED_PROJECTS[(currentIdx + 1) % SELECTED_PROJECTS.length]
      : null;

  const filteredArchive =
    directoryFilter === 'all'
      ? SELECTED_PROJECTS
      : SELECTED_PROJECTS.filter((item) => item.category === directoryFilter);

  const brand = selectedProject
    ? getProjectBrandTheme(selectedProject.id)
    : null;
  const hasRealScreenshot = Boolean(selectedProject?.previewImage) && !imgError;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="projects-directory-title"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-5"
          onClick={onClose}
        >
          <motion.div
            key={selectedProject ? `case-${selectedProject.id}` : 'archive-index'}
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 18, scale: 0.975 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, y: 12, scale: 0.985 }
            }
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[12px] p-[1px] shadow-[0_32px_90px_rgba(0,0,0,0.92)]"
            style={{
              backgroundImage: brand
                ? brand.rimGradientStyle
                : 'linear-gradient(135deg, rgba(232,209,188,0.32) 0%, rgba(165,42,69,0.45) 55%, rgba(232,209,188,0.2) 100%)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative overflow-hidden rounded-[11px] bg-[var(--bg-canvas)] dark:bg-[linear-gradient(165deg,#18080c_0%,#0b0406_52%,#070304_100%)]">
              {/* Top Modal Header */}
              <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/92 px-5 py-4 backdrop-blur-md sm:px-8 sm:py-5 dark:bg-[#0e0508]/92">
                <div className="min-w-0">
                  <div className="font-mono-label flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10.5px] font-medium tracking-[0.2em] uppercase">
                    <span className="text-[var(--accent-crimson-bright)]">
                      {selectedProject
                        ? `Case Study ${selectedProject.number} / 07`
                        : 'Project Index · 07 Works'}
                    </span>
                    {selectedProject && (
                      <>
                        <span aria-hidden="true" className="text-[var(--border-strong)]">
                          ·
                        </span>
                        <span className="text-[var(--text-subtle)]">
                          {selectedProject.categoryLabel}
                        </span>
                      </>
                    )}
                  </div>

                  <h3
                    id="projects-directory-title"
                    className={`font-condensed-display mt-1 text-[28px] leading-[1.02] font-bold tracking-[0.04em] uppercase sm:text-[36px] ${
                      brand
                        ? `bg-gradient-to-r ${brand.titleGradient} bg-clip-text text-transparent`
                        : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {selectedProject ? selectedProject.title : 'All Selected Projects'}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {selectedProject && (
                    <button
                      type="button"
                      onClick={() => onSelectProject(null)}
                      className="font-mono-label hidden min-h-[40px] items-center rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 text-[10px] font-medium tracking-[0.16em] text-[var(--text-muted)] uppercase transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:inline-flex cursor-pointer"
                    >
                      All Projects
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close project details"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-crimson-bright)] hover:text-[var(--accent-crimson-bright)] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Body */}
              {selectedProject && brand ? (
                <div className="p-5 sm:p-8">
                  {/* Hero Visual Showcase / Real Screenshot Slot */}
                  <div className="relative overflow-hidden rounded-[8px] border border-[var(--border-hairline)] bg-[#080305]">
                    {hasRealScreenshot ? (
                      <div className="aspect-[16/9] w-full overflow-hidden">
                        <img
                          src={selectedProject.previewImage}
                          alt={`${selectedProject.title} live interface screenshot`}
                          referrerPolicy="no-referrer"
                          onError={() => setImgError(true)}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div className="relative flex min-h-[210px] flex-col items-center justify-center gap-4 overflow-hidden px-6 py-10 text-center sm:min-h-[245px]">
                        <div
                          aria-hidden="true"
                          style={{ backgroundImage: brand.stageGlowStyle }}
                          className="pointer-events-none absolute inset-0 opacity-95"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_50%,transparent_20%,rgba(6,3,4,0.85)_100%)]"
                        />
                        <div className="relative z-10 h-24 w-24 sm:h-28 sm:w-28">
                          <ProjectLogoMark
                            projectId={selectedProject.id}
                            variant="stage"
                            className="h-full w-full drop-shadow-[0_14px_30px_rgba(0,0,0,0.75)]"
                          />
                        </div>
                        <div className="relative z-10 flex flex-wrap items-center justify-center gap-2 text-[11px] tracking-[0.14em] text-[#E8D1BC]/75 uppercase">
                          <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="font-mono-label">
                            {getHostname(selectedProject.liveUrl)}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Case Study Editorial Chapters */}
                  <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
                    {/* Main Narrative Column */}
                    <div className="space-y-6 md:col-span-7">
                      <section aria-labelledby="case-overview-heading">
                        <h4
                          id="case-overview-heading"
                          className="font-mono-label text-[10.5px] font-medium tracking-[0.2em] text-[var(--accent-crimson-bright)] uppercase"
                        >
                          01 · Overview
                        </h4>
                        <p className="font-sans-ui mt-2 text-[15px] leading-[1.72] text-[var(--text-primary)]">
                          {selectedProject.description}
                        </p>
                      </section>

                      <div className="h-px w-full bg-[var(--border-hairline)]" />

                      <section aria-labelledby="case-problem-heading">
                        <h4
                          id="case-problem-heading"
                          className="font-mono-label text-[10.5px] font-medium tracking-[0.2em] text-[var(--accent-crimson-bright)] uppercase"
                        >
                          02 · Problem
                        </h4>
                        <p className="font-sans-ui mt-2 text-[14px] leading-[1.72] text-[var(--text-muted)]">
                          {selectedProject.problem}
                        </p>
                      </section>

                      <section aria-labelledby="case-solution-heading">
                        <h4
                          id="case-solution-heading"
                          className="font-mono-label text-[10.5px] font-medium tracking-[0.2em] text-[var(--accent-crimson-bright)] uppercase"
                        >
                          03 · Solution
                        </h4>
                        <p className="font-sans-ui mt-2 text-[14px] leading-[1.72] text-[var(--text-muted)]">
                          {selectedProject.solution}
                        </p>
                      </section>

                      <section aria-labelledby="case-screenshots-heading">
                        <h4
                          id="case-screenshots-heading"
                          className="font-mono-label text-[10.5px] font-medium tracking-[0.2em] text-[var(--accent-crimson-bright)] uppercase"
                        >
                          04 · Screenshots &amp; Live View
                        </h4>
                        <p className="font-sans-ui mt-2 text-[13.5px] leading-[1.68] text-[var(--text-muted)]">
                          {hasRealScreenshot
                            ? 'Real interface preview shown above. Open the live deployment to interact with the full application.'
                            : 'Dedicated static screenshots are not archived yet. Visit the live deployment below to explore the current interface directly.'}
                        </p>
                      </section>
                    </div>

                    {/* Side Specification Column */}
                    <aside className="space-y-6 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 p-5 md:col-span-5 dark:bg-[#120609]/85">
                      <div>
                        <h4 className="font-mono-label text-[10.5px] font-medium tracking-[0.2em] text-[var(--accent-crimson-bright)] uppercase">
                          Key Features
                        </h4>
                        <ul className="mt-3 space-y-2.5 text-[13px] leading-[1.58] text-[var(--text-muted)]">
                          {selectedProject.keyFeatures.map((feature) => (
                            <li key={feature} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-crimson-bright)]"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="h-px w-full bg-[var(--border-hairline)]" />

                      <div>
                        <h4 className="font-mono-label text-[10.5px] font-medium tracking-[0.2em] text-[var(--accent-crimson-bright)] uppercase">
                          Technologies &amp; Hosting
                        </h4>
                        {selectedProject.techStack &&
                        selectedProject.techStack.length > 0 ? (
                          <div className="font-mono-label mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[11.5px] text-[var(--text-primary)]">
                            {selectedProject.techStack.map((tech, idx) => (
                              <span key={tech} className="inline-flex items-center gap-2">
                                {idx > 0 && (
                                  <span
                                    aria-hidden="true"
                                    className="text-[var(--accent-crimson-bright)]"
                                  >
                                    ·
                                  </span>
                                )}
                                <span>{tech}</span>
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p className="mt-2 text-[12.5px] leading-[1.6] text-[var(--text-muted)]">
                            Hosted live on{' '}
                            <span className="font-medium text-[var(--text-primary)]">
                              {selectedProject.deploymentPlatform}
                            </span>
                            . Detailed technology stack tags have not been published in
                            portfolio metadata yet.
                          </p>
                        )}
                      </div>

                      <div className="h-px w-full bg-[var(--border-hairline)]" />

                      <div className="space-y-2.5">
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono-label flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[6px] border border-[var(--accent-crimson-bright)]/70 bg-[var(--accent-crimson)] px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#F7EAE1] uppercase transition-all duration-150 hover:bg-[#8E2339] whitespace-nowrap"
                        >
                          <span>Open Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>

                        {selectedProject.githubUrl ? (
                          <a
                            href={selectedProject.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono-label flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[var(--text-primary)] uppercase transition-colors duration-150 hover:border-[var(--accent-crimson-bright)] whitespace-nowrap"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>GitHub Repository</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <p className="font-mono-label pt-1 text-center text-[10px] tracking-[0.14em] text-[var(--text-subtle)] uppercase">
                            No public GitHub link listed
                          </p>
                        )}
                      </div>
                    </aside>
                  </div>

                  {/* Case Study Prev / Next Navigation Footer */}
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
                    {prevProject && (
                      <button
                        type="button"
                        onClick={() => onSelectProject(prevProject)}
                        className="group inline-flex min-h-[42px] items-center gap-2.5 text-left text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <ArrowLeft
                          className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:-translate-x-0.5"
                          aria-hidden="true"
                        />
                        <span className="flex flex-col">
                          <span className="font-mono-label text-[9.5px] tracking-[0.18em] text-[var(--text-subtle)] uppercase">
                            Previous
                          </span>
                          <span className="font-condensed-display text-[17px] font-bold tracking-[0.04em] uppercase">
                            {prevProject.title}
                          </span>
                        </span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onSelectProject(null)}
                      className="font-mono-label inline-flex min-h-[40px] items-center rounded-[6px] border border-[var(--border-hairline)] px-4 text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:hidden cursor-pointer"
                    >
                      All 7 Projects
                    </button>

                    {nextProject && (
                      <button
                        type="button"
                        onClick={() => onSelectProject(nextProject)}
                        className="group inline-flex min-h-[42px] items-center gap-2.5 text-right text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <span className="flex flex-col">
                          <span className="font-mono-label text-[9.5px] tracking-[0.18em] text-[var(--text-subtle)] uppercase">
                            Next
                          </span>
                          <span className="font-condensed-display text-[17px] font-bold tracking-[0.04em] uppercase">
                            {nextProject.title}
                          </span>
                        </span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="p-5 sm:p-8">
                  {/* Archive Category Filter Controls */}
                  <div
                    role="group"
                    aria-label="Filter projects by category"
                    className="mb-5 flex flex-wrap items-center gap-2"
                  >
                    {PROJECT_CATEGORIES.map((category) => {
                      const active = directoryFilter === category.id;
                      const count =
                        category.id === 'all'
                          ? SELECTED_PROJECTS.length
                          : SELECTED_PROJECTS.filter(
                              (p) => p.category === category.id
                            ).length;
                      return (
                        <button
                          key={category.id}
                          type="button"
                          onClick={() => setDirectoryFilter(category.id)}
                          aria-pressed={active}
                          className={`font-mono-label inline-flex min-h-[38px] items-center gap-1.5 rounded-[6px] border px-3.5 text-[10.5px] font-medium tracking-[0.14em] uppercase transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                            active
                              ? 'border-[var(--accent-crimson-bright)] bg-[var(--accent-crimson)]/18 text-[var(--text-primary)]'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          <span>{category.label}</span>
                          <span className="text-[var(--text-subtle)]">({count})</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Clean Project Ledger */}
                  <ul className="divide-y divide-[var(--border-hairline)]">
                    {filteredArchive.map((project) => (
                      <li
                        key={project.id}
                        className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <span className="font-mono-label text-[11px] text-[var(--accent-crimson-bright)]">
                              {project.number}
                            </span>
                            <button
                              type="button"
                              onClick={() => onSelectProject(project)}
                              className="font-condensed-display text-left text-[22px] leading-none font-bold tracking-[0.04em] text-[var(--text-primary)] uppercase transition-colors duration-150 hover:text-[var(--accent-crimson-bright)] cursor-pointer"
                            >
                              {project.title}
                            </button>
                            <span className="font-mono-label text-[9.5px] tracking-[0.16em] text-[var(--text-subtle)] uppercase">
                              {project.categoryLabel}
                            </span>
                          </div>
                          <p className="font-sans-ui mt-1.5 text-[13px] leading-relaxed text-[var(--text-muted)]">
                            {project.description}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="font-mono-label inline-flex min-h-[38px] items-center gap-1.5 rounded-[6px] border border-[var(--border-hairline)] px-3.5 text-[10px] font-medium tracking-[0.14em] text-[var(--text-muted)] uppercase transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] whitespace-nowrap cursor-pointer"
                          >
                            <span>Case Study</span>
                          </button>

                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono-label inline-flex min-h-[38px] items-center gap-1.5 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 text-[10px] font-medium tracking-[0.14em] text-[var(--text-primary)] uppercase transition-colors duration-150 hover:border-[var(--accent-crimson)] hover:bg-[var(--accent-crimson)] hover:text-[#F7EAE1] whitespace-nowrap"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>

                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} GitHub Repository`}
                              className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-[6px] border border-[var(--border-hairline)] text-[var(--text-muted)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                            >
                              <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
