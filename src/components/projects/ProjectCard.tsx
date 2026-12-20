import { useRef, useState, type MouseEvent } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  Github,
  Globe,
} from 'lucide-react';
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

export type ProjectCardLayout = 'featured' | 'split' | 'compact' | 'standalone';

interface ProjectCardProps {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
  layout?: ProjectCardLayout;
}

export function ProjectCard({
  project,
  onInspect,
  layout = 'standalone',
}: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);
  const [glare, setGlare] = useState({ x: 50, y: 30, active: false });
  const cardRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const hostname = getHostname(project.liveUrl);
  const hasPreviewImage = Boolean(project.previewImage) && !imgError;
  const brand = getProjectBrandTheme(project.id);
  const isWide = layout === 'featured' || layout === 'split';
  const isFeatured = layout === 'featured';

  // Desktop-only spring-damped 3D tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 165, damping: 24, mass: 0.58 });
  const springY = useSpring(mouseY, { stiffness: 165, damping: 24, mass: 0.58 });

  const rotateY = useTransform(springX, [-0.5, 0.5], [-4, 4]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [3.4, -3.4]);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(Math.max(-0.5, Math.min(0.5, nx)));
    mouseY.set(Math.max(-0.5, Math.min(0.5, ny)));
    setGlare({
      x: Math.round(((event.clientX - rect.left) / rect.width) * 100),
      y: Math.round(((event.clientY - rect.top) / rect.height) * 100),
      active: true,
    });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setGlare((prev) => ({ ...prev, active: false }));
  };

  const logoWatermarkSize = isFeatured
    ? 'h-56 w-56 sm:h-64 sm:w-64 -top-8 -right-8'
    : 'h-44 w-44 -top-6 -right-7';

  return (
    <div className="h-full" style={{ perspective: 1150 }}>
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
        whileHover={prefersReducedMotion ? undefined : { y: -4 }}
        transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
        className="group relative h-full rounded-[10px] p-[1px] transition-shadow duration-300 shadow-[0_14px_30px_-14px_rgba(20,10,12,0.16)] hover:shadow-[0_24px_52px_-14px_rgba(20,10,12,0.28)] dark:shadow-[0_22px_50px_-16px_rgba(0,0,0,0.92)] dark:hover:shadow-[0_30px_64px_-14px_rgba(0,0,0,0.96),0_0_32px_-12px_rgba(165,42,69,0.26)]"
      >
        {/* Subtle per-project glowing gradient border */}
        <div
          aria-hidden="true"
          style={{ backgroundImage: brand.rimGradientStyle }}
          className="pointer-events-none absolute inset-0 rounded-[10px] opacity-60 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Animated border light sweep */}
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
              className="animate-border-glide absolute -inset-y-8 left-0 w-1/3 opacity-30"
            />
          )}
          <span
            style={{ backgroundImage: brand.sweepGradientStyle }}
            className="absolute -inset-y-8 -left-1/2 w-1/2 -translate-x-full skew-x-[-22deg] opacity-0 transition-all duration-700 ease-out group-hover:translate-x-[360%] group-hover:opacity-100"
          />
        </div>

        {/* Inner Layered Dark Editorial Surface */}
        <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[9px] bg-[linear-gradient(158deg,var(--bg-surface-elevated)_0%,var(--bg-surface)_100%)] p-5 sm:p-6 lg:p-7 dark:bg-[linear-gradient(160deg,#1a0a0e_0%,#0e0508_46%,#080305_100%)]">
          {/* Top internal specular hairline */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#E8D1BC]/30 to-transparent opacity-50 transition-opacity duration-300 group-hover:opacity-95"
          />

          {/* Ambient brand atmosphere glow behind logo wallpaper */}
          <div
            aria-hidden="true"
            style={{ backgroundImage: brand.wallpaperGlowStyle }}
            className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-500 group-hover:opacity-100"
          />

          {/* Pointer-tracking soft specular sheen */}
          {!prefersReducedMotion && (
            <div
              aria-hidden="true"
              style={{
                background: `radial-gradient(circle 240px at ${glare.x}% ${glare.y}%, rgba(232,209,188,0.1) 0%, transparent 72%)`,
              }}
              className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                glare.active ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          {/* Integrated Original Project Logo Watermark (parallax-ready outer wrapper) */}
          <div
            data-logo-wallpaper
            aria-hidden="true"
            className={`pointer-events-none absolute z-0 ${logoWatermarkSize}`}
            style={{
              maskImage:
                'radial-gradient(circle at 65% 38%, rgba(0,0,0,1) 18%, rgba(0,0,0,0.45) 56%, transparent 82%)',
              WebkitMaskImage:
                'radial-gradient(circle at 65% 38%, rgba(0,0,0,1) 18%, rgba(0,0,0,0.45) 56%, transparent 82%)',
            }}
          >
            <div className="h-full w-full opacity-[0.14] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:-rotate-3 group-hover:opacity-[0.24] dark:opacity-[0.18] dark:group-hover:opacity-[0.3]">
              <ProjectLogoMark
                projectId={project.id}
                variant="watermark"
                className="h-full w-full drop-shadow-[0_12px_28px_rgba(0,0,0,0.55)]"
              />
            </div>
          </div>

          {/* Left readability scrim guaranteeing AA text contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[var(--bg-surface-elevated)]/90 via-[var(--bg-surface-elevated)]/45 to-transparent dark:from-[#0b0406]/90 dark:via-[#0f0508]/45 dark:to-transparent"
          />

          {/* FOREGROUND CONTENT */}
          <div className="relative z-10 flex flex-1 flex-col">
            {/* Top Metadata Bar: Number · Unboxed Category · Case Study Trigger */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10.5px] font-medium tracking-[0.18em] uppercase">
                <span className="font-mono-label text-[var(--accent-crimson-bright)]">
                  {project.number}
                </span>
                <span aria-hidden="true" className="text-[var(--border-strong)]">
                  ·
                </span>
                <span className="font-mono-label text-[var(--text-subtle)] transition-colors duration-200 group-hover:text-[var(--text-muted)]">
                  {project.categoryLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onInspect(project)}
                aria-label={`Open ${project.title} case study`}
                className="font-mono-label inline-flex min-h-[30px] shrink-0 items-center gap-1.5 text-[10.5px] font-medium tracking-[0.16em] text-[var(--text-muted)] uppercase transition-colors duration-150 hover:text-[var(--text-primary)] whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Case Study</span>
              </button>
            </div>

            {/* Expressive Display Title + Animated Accent Rule */}
            <div className="mt-4 overflow-hidden">
              <button
                type="button"
                onClick={() => onInspect(project)}
                className="block w-full text-left focus-visible:outline-offset-2 cursor-pointer"
              >
                <h3
                  data-card-title
                  className={`font-condensed-display bg-gradient-to-r ${brand.titleGradient} ${brand.titleGlowClass} bg-clip-text font-bold tracking-[0.04em] text-transparent uppercase transition-all duration-300 group-hover:tracking-[0.055em] group-hover:brightness-110 ${
                    isFeatured
                      ? 'text-[34px] leading-[0.98] sm:text-[42px] xl:text-[46px]'
                      : isWide
                        ? 'text-[31px] leading-[1.0] sm:text-[36px]'
                        : 'text-[28px] leading-[1.02] sm:text-[31px]'
                  }`}
                >
                  {project.title}
                </h3>
              </button>
            </div>

            <span
              data-card-rule
              aria-hidden="true"
              className={`mt-2.5 block h-[1.5px] w-16 bg-gradient-to-r ${brand.accentRuleClass} opacity-80 transition-all duration-400 ease-out group-hover:w-32 group-hover:opacity-100`}
            />

            {/* Content Grid: Side-by-side asymmetric inner composition on featured desktop card */}
            <div
              className={`mt-4 flex flex-1 flex-col gap-5 ${
                isFeatured ? 'lg:flex-row lg:items-start lg:gap-7' : ''
              }`}
            >
              {/* Copy Column: Description + Problem & Solution */}
              <div className={`flex flex-col ${isFeatured ? 'lg:w-[54%]' : ''}`}>
                <p
                  className={`font-sans-ui leading-[1.68] text-[var(--text-primary)]/90 ${
                    isFeatured ? 'text-[14.5px] sm:text-[15px]' : 'text-[13.5px]'
                  }`}
                >
                  {project.description}
                </p>

                {/* Problem & Solution structured editorial breakdown */}
                <dl className="mt-4 space-y-3 border-t border-[var(--border-hairline)]/80 pt-3.5 text-[12.5px] leading-[1.6]">
                  <div>
                    <dt className="font-mono-label text-[9.5px] font-medium tracking-[0.2em] text-[var(--text-subtle)] uppercase">
                      Problem
                    </dt>
                    <dd className="mt-1 text-[var(--text-muted)] transition-colors duration-200 group-hover:text-[var(--text-primary)]/85">
                      {project.problem}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-mono-label text-[9.5px] font-medium tracking-[0.2em] text-[var(--text-subtle)] uppercase">
                      Solution
                    </dt>
                    <dd className="mt-1 text-[var(--text-muted)] transition-colors duration-200 group-hover:text-[var(--text-primary)]/85">
                      {project.solution}
                    </dd>
                  </div>
                </dl>

                {/* Hover-revealed Key Highlights cue on desktop (always available in Case Study) */}
                <div className="mt-3 hidden overflow-hidden md:block">
                  <button
                    type="button"
                    onClick={() => onInspect(project)}
                    className="font-mono-label inline-flex items-center gap-1.5 text-[10px] font-medium tracking-[0.16em] text-[var(--accent-crimson-bright)] uppercase opacity-80 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 cursor-pointer"
                  >
                    <span>Explore full overview &amp; highlights</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Visual Brand Stage Column */}
              <div
                data-project-stage
                className={`will-change-transform ${
                  isFeatured ? 'lg:w-[46%] lg:shrink-0' : 'mt-auto'
                }`}
              >
                <div
                  className={`overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[#080305] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_12px_26px_-12px_rgba(0,0,0,0.72)] transition-colors duration-300 ${brand.hoverBorderClass}`}
                >
                  <button
                    type="button"
                    onClick={() => onInspect(project)}
                    aria-label={`Inspect ${project.title} case study preview`}
                    className={`relative block w-full overflow-hidden focus-visible:outline-offset-[-2px] cursor-pointer ${
                      isFeatured
                        ? 'aspect-[16/10] lg:aspect-[4/3]'
                        : 'aspect-[16/9]'
                    }`}
                  >
                    {hasPreviewImage ? (
                      <img
                        src={project.previewImage}
                        alt={`${project.title} screenshot`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                      />
                    ) : (
                      <div className="relative flex h-full w-full items-center justify-center p-5">
                        {/* Ambient project-hue studio spotlight */}
                        <div
                          aria-hidden="true"
                          style={{ backgroundImage: brand.stageGlowStyle }}
                          className="pointer-events-none absolute inset-0 opacity-85 transition-opacity duration-300 group-hover:opacity-100"
                        />

                        {/* Architectural stage vignette */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[linear-gradient(155deg,rgba(28,12,16,0.42)_0%,rgba(8,4,5,0.84)_100%)]"
                        />

                        {/* Original Project Logo Centerpiece */}
                        <div
                          className={`relative z-10 flex items-center justify-center opacity-92 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:-translate-y-0.5 group-hover:opacity-100 ${
                            isFeatured
                              ? 'h-24 w-24 sm:h-28 sm:w-28'
                              : 'h-18 w-18 sm:h-22 sm:w-22'
                          }`}
                        >
                          <ProjectLogoMark
                            projectId={project.id}
                            variant="stage"
                            className="h-full w-full drop-shadow-[0_14px_26px_rgba(0,0,0,0.72)]"
                          />
                        </div>

                        {/* Subtle corner deployment host label */}
                        <span className="font-mono-label pointer-events-none absolute right-2.5 bottom-2 z-10 inline-flex items-center gap-1 text-[9.5px] tracking-[0.06em] text-[#E8D1BC]/65 transition-colors duration-200 group-hover:text-[#E8D1BC]">
                          <span className="truncate max-w-[180px]">{hostname}</span>
                          <ArrowUpRight className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                        </span>
                      </div>
                    )}

                    {/* Subtle hover scrim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex items-start justify-end bg-gradient-to-t from-black/45 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-250 group-hover:opacity-100"
                    >
                      <span className="font-mono-label rounded-[4px] border border-[#E8D1BC]/30 bg-black/65 px-2 py-1 text-[9.5px] tracking-[0.16em] text-[#FAF0E6] uppercase backdrop-blur-xs">
                        Read Case Study
                      </span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM METADATA (STACK / DEPLOYMENT) & REAL ACTION BUTTONS */}
          <div className="relative z-10 mt-5">
            <div className="font-mono-label mb-3.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-y border-[var(--border-hairline)] py-2.5 text-[10.5px] tracking-[0.1em] uppercase">
              {project.techStack && project.techStack.length > 0 ? (
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[var(--text-muted)]">
                  {project.techStack.map((tech, idx) => (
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
                <span className="inline-flex min-w-0 items-center gap-1.5 text-[var(--text-subtle)]">
                  <Globe
                    className="h-3 w-3 shrink-0 text-[var(--accent-crimson-bright)]"
                    aria-hidden="true"
                  />
                  <span className="truncate">
                    Deployed on {project.deploymentPlatform}
                  </span>
                </span>
              )}

              {!project.githubUrl && (
                <span className="text-[9.5px] tracking-[0.14em] text-[var(--text-subtle)]">
                  Live Demo Available
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-label inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] px-4 py-2 text-[10.5px] font-medium tracking-[0.16em] text-[var(--text-primary)] uppercase transition-all duration-200 hover:border-[var(--accent-crimson-bright)] hover:bg-[var(--accent-crimson)] hover:text-[#F7EAE1] hover:shadow-[0_10px_22px_-8px_rgba(165,42,69,0.5)] whitespace-nowrap shrink-0"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-label inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-[10.5px] font-medium tracking-[0.16em] text-[var(--text-muted)] uppercase transition-all duration-200 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0"
                >
                  <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onInspect(project)}
                  className="font-mono-label inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-[10.5px] font-medium tracking-[0.16em] text-[var(--text-muted)] uppercase transition-all duration-200 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
