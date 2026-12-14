import { useRef, useState, type MouseEvent } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';
import {
  getProjectBrandTheme,
  ProjectLogoMark,
} from '@/src/components/projects/ProjectBrandMarks';
import { getHostname, type ProjectItem } from '@/src/data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  onInspect?: (project: ProjectItem) => void;
  variant?: 'grid' | 'standalone';
}

export function ProjectCard({
  project,
  onInspect,
  variant = 'standalone',
}: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const hostname = getHostname(project.liveUrl);
  const hasPreviewImage = Boolean(project.previewImage) && !imgError;
  const brand = getProjectBrandTheme(project.id);

  // Smooth desktop-only 3D perspective hover tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 180, damping: 24, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 180, damping: 24, mass: 0.5 });

  const rotateY = useTransform(springX, [-0.5, 0.5], [-2.8, 2.8]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [2.4, -2.4]);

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

  const containerBorder =
    variant === 'grid'
      ? 'border-0'
      : 'border border-[var(--border-hairline)] hover:border-[var(--accent-crimson)]';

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
        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
        transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
        className={`group relative flex h-full flex-col justify-between overflow-hidden ${containerBorder} bg-[var(--bg-surface)]/95 p-5 backdrop-blur-md transition-colors duration-200 hover:bg-[var(--bg-surface-elevated)] sm:p-6 dark:bg-[linear-gradient(165deg,rgba(38,8,15,0.48)_0%,rgba(9,4,5,0.98)_100%)] dark:hover:bg-[linear-gradient(165deg,rgba(48,10,19,0.62)_0%,rgba(11,4,6,0.98)_100%)] dark:hover:shadow-[inset_0_0_42px_rgba(165,42,69,0.14)]`}
      >
        {/* CARD BACKGROUND LAYER: Subtle brand radial glow + large watermark logo */}
        <div
          aria-hidden="true"
          style={{ backgroundImage: brand.stageGlowStyle }}
          className="pointer-events-none absolute -top-12 -right-12 z-0 h-56 w-56 opacity-40 blur-xl transition-opacity duration-500 group-hover:opacity-75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 -right-4 z-0 h-32 w-32 opacity-[0.11] transition-all duration-500 ease-out group-hover:scale-110 group-hover:-rotate-3 group-hover:opacity-[0.2] dark:opacity-[0.16] dark:group-hover:opacity-[0.28]"
        >
          <ProjectLogoMark
            projectId={project.id}
            variant="watermark"
            className="h-full w-full"
          />
        </div>

        {/* Animated top hairline luminescence on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-[var(--accent-crimson-bright)] to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100"
        />

        {/* FOREGROUND CONTENT */}
        <div className="relative z-10">
          {/* Top Metadata Row: Editorial Project Index + Details */}
          <div className="flex items-center justify-between gap-3">
            <span
              aria-hidden="true"
              className="font-display text-2xl leading-none font-normal tracking-tight text-[var(--text-primary)]/90 transition-colors duration-200 group-hover:text-[var(--accent-crimson-bright)] sm:text-[26px]"
            >
              {project.number}
            </span>

            {onInspect && (
              <button
                type="button"
                onClick={() => onInspect(project)}
                aria-label={`Inspect ${project.title} details`}
                className="text-[10px] font-medium tracking-[0.16em] text-[var(--text-subtle)] uppercase transition-colors duration-150 hover:text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Details
              </button>
            )}
          </div>

          {/* Highlighted Foreground Project Name — Separate from Background Logo */}
          <div className="mt-3">
            <h3
              className={`font-sans-ui bg-gradient-to-r ${brand.titleGradient} ${brand.titleGlowClass} bg-clip-text text-xl leading-tight font-extrabold tracking-[0.06em] text-transparent uppercase sm:text-[22px]`}
            >
              {project.title}
            </h3>
            <span
              aria-hidden="true"
              className={`mt-1.5 block h-px w-14 bg-gradient-to-r ${brand.accentRuleClass} opacity-75 transition-all duration-300 group-hover:w-24 group-hover:opacity-100`}
            />
          </div>

          <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[var(--text-muted)]">
            {project.description}
          </p>

          {/* Brand Visual Stage (Shows real screenshot if available, otherwise large original project logo) */}
          <div
            className={`mt-4 overflow-hidden rounded-sm border border-[var(--border-hairline)] bg-[#0A0507]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-md transition-colors duration-200 ${brand.hoverBorderClass}`}
          >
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
                <div className="relative flex h-full w-full items-center justify-center p-5">
                  {/* Ambient project-hue studio glow behind logo */}
                  <div
                    aria-hidden="true"
                    style={{ backgroundImage: brand.stageGlowStyle }}
                    className="pointer-events-none absolute inset-0 opacity-85 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {/* Subtle dark burgundy glass surface */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(155deg,rgba(38,8,15,0.32)_0%,rgba(8,5,5,0.72)_100%)]"
                  />

                  {/* Large, recognizable, undistorted original project logo */}
                  <div className="relative z-10 flex h-24 w-24 items-center justify-center opacity-80 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:-translate-y-0.5 group-hover:opacity-100 sm:h-28 sm:w-28">
                    <ProjectLogoMark
                      projectId={project.id}
                      variant="stage"
                      className="h-full w-full drop-shadow-[0_10px_24px_rgba(0,0,0,0.65)]"
                    />
                  </div>

                  {/* Subtle corner live hostname reference — zero overlap with centered logo */}
                  <span className="pointer-events-none absolute right-2.5 bottom-2 z-10 inline-flex items-center gap-1 text-[9px] font-medium tracking-[0.08em] text-[#E8D1BC]/55 transition-colors duration-200 group-hover:text-[#E8D1BC]/85">
                    <span>{hostname}</span>
                    <ArrowUpRight className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                  </span>
                </div>
              )}

              {/* Subtle hover scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />
            </a>
          </div>
        </div>

        {/* Bottom Metadata & Action Row */}
        <div className="relative z-10 mt-4 pt-1">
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
