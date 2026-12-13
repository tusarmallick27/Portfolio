import { useEffect } from 'react';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { getHostname, SELECTED_PROJECTS, type ProjectItem } from '@/src/data/projects';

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
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="projects-directory-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <p className="text-[11px] font-medium tracking-[0.18em] text-[var(--accent-crimson-bright)] uppercase">
              {selectedProject ? `Project ${selectedProject.number}` : 'Complete Archive'}
            </p>
            <h3
              id="projects-directory-title"
              className="font-display mt-1 text-2xl tracking-[0.04em] text-[var(--text-primary)] uppercase sm:text-3xl"
            >
              {selectedProject ? selectedProject.title : 'All Selected Projects'}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close projects view"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-crimson)] cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {selectedProject ? (
          <div className="mt-6 space-y-6">
            <div className="space-y-2">
              <p className="text-xs tracking-[0.08em] text-[var(--text-subtle)] uppercase">
                {getHostname(selectedProject.liveUrl)}
              </p>
              <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                {selectedProject.description}
              </p>
            </div>

            {selectedProject.techStack && selectedProject.techStack.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                <span className="font-medium text-[var(--text-primary)]">Stack:</span>
                {selectedProject.techStack.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-[var(--accent-crimson-bright)]/60 bg-[var(--accent-crimson)] px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#F7EAE1] uppercase transition-colors duration-150 hover:bg-[#8E2339] whitespace-nowrap shrink-0"
              >
                <span>Open Live Website</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[var(--text-primary)] uppercase transition-colors duration-150 hover:border-[var(--accent-crimson)] whitespace-nowrap shrink-0"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              <button
                type="button"
                onClick={() => onSelectProject(null)}
                className="inline-flex min-h-[42px] items-center px-4 py-2.5 text-[11px] font-medium tracking-[0.14em] text-[var(--text-muted)] uppercase transition-colors duration-150 hover:text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                View All 7 Projects
              </button>
            </div>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-[var(--border-hairline)]">
            {SELECTED_PROJECTS.map((project) => (
              <li
                key={project.id}
                className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono-index text-sm text-[var(--accent-crimson-bright)]">
                      {project.number}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left text-xs font-semibold tracking-[0.16em] text-[var(--text-primary)] uppercase transition-colors duration-150 hover:text-[var(--accent-crimson-bright)] cursor-pointer"
                    >
                      {project.title}
                    </button>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {project.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[10px] font-medium tracking-[0.14em] text-[var(--text-primary)] uppercase transition-colors duration-150 hover:border-[var(--accent-crimson)] hover:bg-[var(--accent-crimson)] hover:text-[#F7EAE1] whitespace-nowrap shrink-0"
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
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border border-[var(--border-hairline)] px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] text-[var(--text-muted)] uppercase transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
