import { useRef, useState, type MouseEvent } from 'react';
import { ArrowUpRight, ExternalLink, Github, Globe } from 'lucide-react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';
import { getHostname, type ProjectItem } from '@/src/data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  onInspect?: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onInspect }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const hostname = getHostname(project.liveUrl);
  const hasPreviewImage = Boolean(project.previewImage) && !imgError;

  // Smooth desktop-only 3D perspective hover tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 180, damping: 24, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 180, damping: 24, mass: 0.5 });

  const rotateY = useTransform(springX, [-0.5, 0.5], [-3.2, 3.2]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [2.8, -2.8]);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(Math.max(-0.5, Math.min(0.5, nx)));
    mouseY.set(Math.max(-0.5, Math.min(0.5, ny)));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="h-full" style={{ perspective: 950 }}>
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        whileHover={prefersReducedMotion ? undefined : { y: -3 }}
        transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
        className="group relative flex h-full flex-col justify-between overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 p-5 shadow-[inset_0_1px_0_rgba(232,209,188,0.04)] transition-colors duration-200 hover:border-[var(--accent-crimson)] hover:shadow-[0_22px_48px_rgba(0,0,0,0.28)] dark:bg-[linear-gradient(165deg,rgba(38,8,15,0.52)_0%,rgba(12,4,6,0.95)_100%)] dark:hover:shadow-[0_24px_54px_rgba(0,0,0,0.78),0_0_32px_rgba(165,42,69,0.2)]"
      >
        {/* Animated top border crimson luminescence on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-[var(--accent-crimson-bright)] to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100"
        />

        <div>
          {/* Card Header: Large editorial project number + Title */}
          <div className="flex items-start gap-3.5">
            <span
              aria-hidden="true"
              className="font-display text-2xl leading-none font-normal tracking-tight text-[var(--text-primary)]/90 transition-colors duration-200 group-hover:text-[var(--accent-crimson-bright)] sm:text-[26px]"
            >
              {project.number}
            </span>

            <div className="min-w-0 flex-1 pt-0.5">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-[var(--text-primary)] uppercase sm:text-[13px]">
                {project.title}
              </h3>
              <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[var(--text-muted)]">
                {project.description}
              </p>
            </div>
          </div>

          {/* Website Preview Frame with smooth hover zoom */}
          <div className="mt-4 overflow-hidden rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] transition-colors duration-200 group-hover:border-[var(--border-strong)]">
            {/* Minimal editorial browser chrome bar */}
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)]/90 px-3 py-1.5">
              <div className="flex min-w-0 items-center gap-1.5 text-[10px] tracking-[0.04em] text-[var(--text-subtle)]">
                <Globe className="h-3 w-3 shrink-0 text-[var(--accent-crimson)]" aria-hidden="true" />
                <span className="truncate">{hostname}</span>
              </div>
              {onInspect && (
                <button
                  type="button"
                  onClick={() => onInspect(project)}
                  aria-label={`Inspect ${project.title} details`}
                  className="text-[10px] font-medium tracking-[0.12em] text-[var(--text-muted)] uppercase transition-colors duration-150 hover:text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Details
                </button>
              )}
            </div>

            {/* 16:10 Preview Surface */}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live website for ${project.title}`}
              className="relative block aspect-[16/10] w-full overflow-hidden focus-visible:outline-offset-[-2px]"
            >
              {hasPreviewImage ? (
                <img
                  src={project.previewImage}
                  alt={`${project.title} live website preview`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_25%,rgba(165,42,69,0.24),transparent_62%),linear-gradient(155deg,var(--bg-surface-elevated)_0%,var(--bg-canvas)_100%)] p-5 text-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]">
                  <span className="font-mono-index text-[10px] tracking-[0.22em] text-[var(--accent-crimson-bright)] uppercase">
                    Project {project.number}
                  </span>
                  <p className="font-display mt-1.5 text-xl tracking-[0.06em] text-[var(--text-primary)] uppercase sm:text-2xl">
                    {project.title}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-[10px] tracking-[0.12em] text-[var(--text-subtle)] uppercase">
                    <span>Visit Live App</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </div>
              )}

              {/* Subtle hover scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />
            </a>
          </div>
        </div>

        {/* Bottom Metadata & Action Row */}
        <div className="mt-4 pt-1">
          {project.techStack && project.techStack.length > 0 && (
            <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-[var(--border-hairline)] pb-2.5 text-[11px] tracking-[0.04em] text-[var(--text-muted)]">
              {project.techStack.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[var(--accent-crimson)]">
                      ·
                    </span>
                  )}
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          )}

          {/* Functional Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] px-4 py-2 text-[10px] font-medium tracking-[0.16em] text-[var(--text-primary)] uppercase transition-all duration-150 hover:border-[var(--accent-crimson-bright)] hover:bg-[var(--accent-crimson)] hover:text-[#F7EAE1] hover:shadow-[0_0_16px_rgba(165,42,69,0.35)] whitespace-nowrap shrink-0"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
            </a>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-[10px] font-medium tracking-[0.16em] text-[var(--text-muted)] uppercase transition-all duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0"
              >
                <span>GitHub</span>
                <Github className="h-3 w-3 shrink-0" aria-hidden="true" />
                <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}
