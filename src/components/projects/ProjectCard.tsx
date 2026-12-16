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
  const springX = useSpring(mouseX, { stiffness: 170, damping: 22, mass: 0.55 });
  const springY = useSpring(mouseY, { stiffness: 170, damping: 22, mass: 0.55 });

  const rotateY = useTransform(springX, [-0.5, 0.5], [-4.2, 4.2]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [3.6, -3.6]);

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

  const framePaddingClass = variant === 'grid' ? 'p-[1px]' : 'p-[1px]';

  return (
    <div className="h-full" style={{ perspective: 1100 }}>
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
        whileHover={prefersReducedMotion ? undefined : { y: -5 }}
        transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
        className={`group relative h-full rounded-[10px] ${framePaddingClass} transition-shadow duration-300 shadow-[0_16px_34px_-14px_rgba(36,9,15,0.16)] hover:shadow-[0_22px_48px_-14px_rgba(36,9,15,0.24)] dark:shadow-[0_22px_50px_-16px_rgba(0,0,0,0.92),0_0_24px_-14px_rgba(165,42,69,0.24)] dark:hover:shadow-[0_28px_60px_-14px_rgba(0,0,0,0.96),0_0_32px_-12px_rgba(165,42,69,0.36)]`}
      >
        {/* Thin glowing gradient border rim */}
        <div
          aria-hidden="true"
          style={{ backgroundImage: brand.rimGradientStyle }}
          className="pointer-events-none absolute inset-0 rounded-[10px] opacity-60 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Thin animated border light sweep: GSAP scroll entrance + subtle periodic/hover sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[10px]"
        >
          <span
            data-border-sweep
            style={{ backgroundImage: brand.sweepGradientStyle }}
            className="absolute -inset-y-8 -left-1/2 w-1/2 -translate-x-full skew-x-[-22deg] opacity-0"
          />
          {!prefersReducedMotion && (
            <span
              style={{ backgroundImage: brand.sweepGradientStyle }}
              className="animate-border-glide absolute -inset-y-8 left-0 w-1/3 opacity-35"
            />
          )}
          <span
            style={{ backgroundImage: brand.sweepGradientStyle }}
            className="absolute -inset-y-8 -left-1/2 w-1/2 -translate-x-full skew-x-[-22deg] opacity-0 transition-all duration-700 ease-out group-hover:translate-x-[360%] group-hover:opacity-100"
          />
        </div>

        {/* Inner Layered Dark Burgundy Surface */}
        <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[9px] bg-[linear-gradient(158deg,var(--bg-surface-elevated)_0%,var(--bg-surface)_100%)] p-6 sm:p-7 dark:bg-[linear-gradient(160deg,#240810_0%,#120408_42%,#090305_100%)]">
          {/* Soft internal top-down radial lighting */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#E8D1BC]/30 to-transparent opacity-55 transition-opacity duration-300 group-hover:opacity-90"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(165,42,69,0.14)_0%,transparent_72%)]"
          />

          {/* Ambient brand atmosphere glow behind wallpaper */}
          <div
            aria-hidden="true"
            style={{ backgroundImage: brand.wallpaperGlowStyle }}
            className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
          />

          {/* ORIGINAL PROJECT LOGO WALLPAPER: outer wrapper for GSAP parallax, inner wrapper for CSS hover depth */}
          <div
            data-logo-wallpaper
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -right-7 z-0 h-44 w-44"
            style={{
              maskImage:
                'radial-gradient(circle at 65% 38%, rgba(0,0,0,1) 18%, rgba(0,0,0,0.45) 56%, transparent 82%)',
              WebkitMaskImage:
                'radial-gradient(circle at 65% 38%, rgba(0,0,0,1) 18%, rgba(0,0,0,0.45) 56%, transparent 82%)',
            }}
          >
            <div className="h-full w-full opacity-[0.14] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:-rotate-3 group-hover:opacity-[0.22] dark:opacity-[0.17] dark:group-hover:opacity-[0.28]">
              <ProjectLogoMark
                projectId={project.id}
                variant="watermark"
                className="h-full w-full drop-shadow-[0_12px_28px_rgba(0,0,0,0.55)]"
              />
            </div>
          </div>

          {/* Subtle left foreground scrim guaranteeing title & prose contrast over wallpaper */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[var(--bg-surface-elevated)]/85 via-transparent to-transparent dark:from-[#0b0406]/85 dark:via-[#110509]/35 dark:to-transparent"
          />

          {/* FOREGROUND CONTENT */}
          <div className="relative z-10">
            {/* Top Monospace Index & Inspect Trigger */}
            <div className="flex items-center justify-between gap-3">
              <span
                aria-hidden="true"
                className="font-mono-label text-[11px] font-medium tracking-[0.22em] text-[var(--text-subtle)] uppercase transition-colors duration-200 group-hover:text-[var(--text-primary)]"
              >
                {project.number}
              </span>

              {onInspect && (
                <button
                  type="button"
                  onClick={() => onInspect(project)}
                  aria-label={`Inspect ${project.title} details`}
                  className="font-mono-label inline-flex min-h-[28px] items-center gap-1 text-[10.5px] font-medium tracking-[0.18em] text-[var(--text-subtle)] uppercase transition-colors duration-150 hover:text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Details</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0 opacity-75" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Distinct Condensed Display Project Title */}
            <div className="mt-3.5 overflow-hidden">
              <h3
                data-card-title
                className={`font-condensed-display bg-gradient-to-r ${brand.titleGradient} ${brand.titleGlowClass} bg-clip-text text-[27px] leading-[1.02] font-bold tracking-[0.04em] text-transparent uppercase transition-all duration-300 group-hover:brightness-110 sm:text-[29px] xl:text-[31px]`}
              >
                {project.title}
              </h3>
            </div>
            <span
              data-card-rule
              aria-hidden="true"
              className={`mt-2.5 block h-[1.5px] w-14 bg-gradient-to-r ${brand.accentRuleClass} opacity-75 transition-all duration-400 ease-out group-hover:w-28 group-hover:opacity-100`}
            />

            {/* Modern Geometric Sans Description */}
            <p className="font-sans-ui mt-3.5 line-clamp-3 min-h-[3.75rem] text-[13px] leading-[1.65] text-[var(--text-muted)]">
              {project.description}
            </p>

            {/* Separate Layered Visual Stage */}
            <div data-project-stage className="will-change-transform">
              <div
                className={`mt-5 overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[#080305] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_10px_22px_-12px_rgba(0,0,0,0.7)] transition-colors duration-300 ${brand.hoverBorderClass}`}
              >
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live website for ${project.title}`}
                className="relative block aspect-[16/9] w-full overflow-hidden focus-visible:outline-offset-[-2px]"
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
                  <div className="relative flex h-full w-full items-center justify-center p-4">
                    {/* Ambient project-hue studio spotlight */}
                    <div
                      aria-hidden="true"
                      style={{ backgroundImage: brand.stageGlowStyle }}
                      className="pointer-events-none absolute inset-0 opacity-85 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    {/* Subtle dark burgundy architectural stage vignette */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[linear-gradient(155deg,rgba(40,9,17,0.36)_0%,rgba(8,4,5,0.8)_100%)]"
                    />

                    {/* Original Project Logo Centerpiece */}
                    <div className="relative z-10 flex h-20 w-20 items-center justify-center opacity-90 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:-translate-y-0.5 group-hover:opacity-100 sm:h-24 sm:w-24">
                      <ProjectLogoMark
                        projectId={project.id}
                        variant="stage"
                        className="h-full w-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.72)]"
                      />
                    </div>

                    {/* Subtle corner deployment domain in DM Mono */}
                    <span className="font-mono-label pointer-events-none absolute right-2.5 bottom-2 z-10 inline-flex items-center gap-1 text-[9.5px] tracking-[0.06em] text-[#E8D1BC]/60 transition-colors duration-200 group-hover:text-[#E8D1BC]/90">
                      <span>{hostname}</span>
                      <ArrowUpRight className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
              </a>
              </div>
            </div>
          </div>

          {/* BOTTOM METADATA & ACTION BUTTONS */}
          <div className="relative z-10 mt-5 pt-1">
            {/* Unboxed Metadata Row in DM Mono */}
            <div className="font-mono-label mb-3.5 flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-[var(--border-hairline)] pb-3 text-[10.5px] tracking-[0.1em] text-[var(--text-muted)] uppercase">
              {project.techStack && project.techStack.length > 0 ? (
                project.techStack.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-[var(--accent-crimson-bright)]">
                        ·
                      </span>
                    )}
                    <span>{tech}</span>
                  </span>
                ))
              ) : (
                <span className="inline-flex min-w-0 items-center gap-1.5 text-[10.5px] tracking-[0.08em] text-[var(--text-subtle)]">
                  <Globe className="h-3 w-3 shrink-0 text-[var(--accent-crimson-bright)]" aria-hidden="true" />
                  <span className="truncate">{hostname}</span>
                </span>
              )}
            </div>

            {/* Subtly Squared Functional Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-label inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] px-4 py-2 text-[10.5px] font-medium tracking-[0.16em] text-[var(--text-primary)] uppercase transition-all duration-200 hover:border-[var(--accent-crimson-bright)] hover:bg-[var(--accent-crimson)] hover:text-[#F7EAE1] hover:shadow-[0_8px_20px_-8px_rgba(165,42,69,0.55)] whitespace-nowrap shrink-0"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-label inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-[10.5px] font-medium tracking-[0.16em] text-[var(--text-muted)] uppercase transition-all duration-200 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0"
                >
                  <span>GitHub</span>
                  <Github className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
