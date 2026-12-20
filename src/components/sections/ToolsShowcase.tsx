import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FourPointStar, TusarMonogram } from '@/src/components/decor/EditorialMarks';
import { TechIcon } from '@/src/components/decor/TechIcons';
import { EDITORIAL_EASE } from '@/src/components/motion/MotionPrimitives';
import {
  AnimatedHairline,
  SplitWordsReveal,
} from '@/src/components/motion/ScrollChoreography';
import {
  TOOLKIT_CATEGORIES,
  TOOLKIT_EDGES,
  TOOLKIT_META,
  TOOLKIT_NODES,
  type ToolkitCategoryId,
  type ToolkitNode,
} from '@/src/data/toolkit';

const AMBIENT_PARTICLES = [
  { cx: 14, cy: 19, r: 1.1, delay: 0 },
  { cx: 31, cy: 12, r: 0.9, delay: 1.2 },
  { cx: 48, cy: 9, r: 1.2, delay: 0.5 },
  { cx: 64, cy: 14, r: 0.85, delay: 2.0 },
  { cx: 88, cy: 18, r: 1.1, delay: 0.9 },
  { cx: 92, cy: 44, r: 0.9, delay: 1.6 },
  { cx: 8, cy: 66, r: 1.0, delay: 0.4 },
  { cx: 22, cy: 88, r: 1.1, delay: 1.8 },
  { cx: 42, cy: 91, r: 0.9, delay: 2.4 },
  { cx: 74, cy: 89, r: 1.2, delay: 1.1 },
  { cx: 91, cy: 70, r: 0.9, delay: 0.2 },
  { cx: 6, cy: 41, r: 0.85, delay: 1.5 },
];

export function ToolsShowcase() {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] =
    useState<ToolkitCategoryId>('all');
  const [pinnedNodeId, setPinnedNodeId] = useState<string>('react');
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const nodeMap = useMemo(() => {
    const map = new Map<string, ToolkitNode>();
    TOOLKIT_NODES.forEach((node) => map.set(node.id, node));
    return map;
  }, []);

  const activeNodeId = hoveredNodeId ?? pinnedNodeId;
  const activeNode = nodeMap.get(activeNodeId) ?? TOOLKIT_NODES[0];

  const isNodeInCategory = (node: ToolkitNode) =>
    selectedCategory === 'all' || node.category === selectedCategory;

  const isNodeRelatedToActive = (node: ToolkitNode) =>
    activeNode.id === node.id || activeNode.related.includes(node.id);

  const handleCategoryChange = (categoryId: ToolkitCategoryId) => {
    setSelectedCategory(categoryId);
    if (categoryId === 'all') return;
    const current = nodeMap.get(pinnedNodeId);
    if (!current || current.category !== categoryId) {
      const firstInCategory = TOOLKIT_NODES.find(
        (item) => item.category === categoryId
      );
      if (firstInCategory) {
        setPinnedNodeId(firstInCategory.id);
      }
    }
  };

  const handleSelectNode = (node: ToolkitNode) => {
    setPinnedNodeId(node.id);
    if (selectedCategory !== 'all' && node.category !== selectedCategory) {
      setSelectedCategory('all');
    }
  };

  const filteredMobileNodes = useMemo(
    () =>
      selectedCategory === 'all'
        ? TOOLKIT_NODES
        : TOOLKIT_NODES.filter((item) => item.category === selectedCategory),
    [selectedCategory]
  );

  return (
    <div
      id="toolkit"
      className="relative w-full overflow-hidden border-t border-[var(--border-hairline)] p-5 sm:p-8 lg:p-10 dark:bg-[radial-gradient(ellipse_78%_58%_at_50%_40%,rgba(44,84,66,0.16)_0%,rgba(13,16,15,0.94)_58%,#080505_100%)]"
    >
      {/* Editorial Section Header */}
      <div className="mb-6 sm:mb-8">
        <div className="flex flex-col justify-between gap-4 pb-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex items-center gap-2.5">
              <span className="font-mono-label text-[10.5px] font-medium tracking-[0.22em] text-[#2E5D49] uppercase dark:text-[#89BFA5]">
                {TOOLKIT_META.eyebrow}
              </span>
              <FourPointStar className="h-3 w-3 shrink-0 text-[#B89B6E] dark:text-[#E8D5B7]" />
            </div>

            <SplitWordsReveal
              as="h2"
              stagger={0.055}
              start="top 88%"
              segments={[
                {
                  text: TOOLKIT_META.heading,
                  className:
                    'text-[#151E19] dark:bg-gradient-to-r dark:from-[#FBF3E6] dark:via-[#E8D5B7] dark:to-[#9BC2B0] dark:bg-clip-text dark:text-transparent',
                },
              ]}
              className="font-editorial-serif text-[32px] leading-[1.04] font-semibold tracking-[-0.015em] sm:text-[42px]"
            />

            <p className="font-sans-ui text-[14px] leading-[1.7] text-[var(--text-muted)] sm:text-[15px]">
              {TOOLKIT_META.subtitle}
            </p>
          </div>

          <p className="font-mono-label text-[10.5px] tracking-[0.16em] text-[var(--text-subtle)] uppercase">
            Hover, focus or tap any node to trace connections
          </p>
        </div>
        <AnimatedHairline />
      </div>

      {/* Category Filter Bar */}
      <div
        role="group"
        aria-label="Filter technology universe by category"
        className="mb-6 flex flex-wrap items-center gap-2"
      >
        {TOOLKIT_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category.id;
          const count =
            category.id === 'all'
              ? TOOLKIT_NODES.length
              : TOOLKIT_NODES.filter((n) => n.category === category.id).length;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => handleCategoryChange(category.id)}
              aria-pressed={isActive}
              className={`font-mono-label inline-flex min-h-[40px] items-center gap-2 rounded-[6px] border px-3.5 py-2 text-[10.5px] font-medium tracking-[0.14em] uppercase transition-all duration-200 whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'border-[#2E5D49] bg-[#1C3A2E] text-[#F5EFE6] shadow-[0_6px_18px_-8px_rgba(46,93,73,0.45)] dark:border-[#89BFA5]/70 dark:bg-[#193026] dark:text-[#F5EFE6]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 text-[var(--text-muted)] hover:border-[#2E5D49]/50 hover:text-[var(--text-primary)] dark:border-[#E8D5B7]/14 dark:bg-[#111614]/80 dark:text-[#B5C0BA] dark:hover:border-[#89BFA5]/50 dark:hover:text-[#E8D5B7]'
              }`}
            >
              <span>{category.label}</span>
              <span
                className={`text-[10px] ${
                  isActive ? 'text-[#E8D5B7]' : 'text-[var(--text-subtle)]'
                }`}
              >
                {String(count).padStart(2, '0')}
              </span>
            </button>
          );
        })}
      </div>

      {/* DESKTOP INTERACTIVE CONSTELLATION / ORBIT STAGE (md+) */}
      <div className="relative hidden overflow-hidden rounded-[12px] border border-[#24302A] bg-[#0B0E0D] shadow-[0_28px_72px_-24px_rgba(0,0,0,0.82),inset_0_1px_0_rgba(232,213,183,0.08)] md:block">
        <div className="relative aspect-[16/10] min-h-[500px] w-full">
          {/* Atmospheric Deep Forest & Champagne Nebulae */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_52%_58%_at_50%_46%,rgba(53,99,79,0.22)_0%,rgba(22,42,34,0.14)_40%,transparent_76%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_36%_34%_at_50%_42%,rgba(232,213,183,0.09)_0%,transparent_70%)]"
          />

          {/* Orbital Geometry, Dust Particles & Dynamic Connection Lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {/* Three concentric subtle orbital rings */}
            <ellipse
              cx="50"
              cy="49"
              rx="18"
              ry="20"
              fill="none"
              stroke="rgba(232,213,183,0.14)"
              strokeWidth="0.18"
              strokeDasharray="1.1 1.4"
            />
            <ellipse
              cx="50"
              cy="49"
              rx="31"
              ry="34"
              fill="none"
              stroke="rgba(137,191,165,0.16)"
              strokeWidth="0.16"
            />
            <ellipse
              cx="50"
              cy="49"
              rx="44"
              ry="43"
              fill="none"
              stroke="rgba(232,213,183,0.1)"
              strokeWidth="0.14"
              strokeDasharray="0.9 1.6"
            />

            {/* Subtle drifting ambient particles */}
            {AMBIENT_PARTICLES.map((p, idx) => (
              <motion.circle
                key={idx}
                cx={p.cx}
                cy={p.cy}
                r={p.r * 0.25}
                fill={idx % 2 === 0 ? '#E8D5B7' : '#89BFA5'}
                animate={
                  prefersReduced
                    ? { opacity: 0.35 }
                    : { opacity: [0.18, 0.72, 0.18] }
                }
                transition={{
                  duration: 4.5 + (idx % 3) * 1.1,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}

            {/* Constellation Connection Edges */}
            {TOOLKIT_EDGES.map((edge) => {
              const source = nodeMap.get(edge.from);
              const target = nodeMap.get(edge.to);
              if (!source || !target) return null;

              const involvesActive =
                edge.from === activeNode.id || edge.to === activeNode.id;
              const bothInCategory =
                selectedCategory === 'all' ||
                (isNodeInCategory(source) && isNodeInCategory(target));
              const eitherInCategory =
                selectedCategory === 'all' ||
                isNodeInCategory(source) ||
                isNodeInCategory(target);

              const strokeColor = involvesActive
                ? 'rgba(232,213,183,0.68)'
                : bothInCategory
                  ? 'rgba(137,191,165,0.2)'
                  : 'rgba(137,191,165,0.06)';

              return (
                <line
                  key={`${edge.from}-${edge.to}`}
                  x1={source.x}
                  y1={source.y}
                  x2={target.x}
                  y2={target.y}
                  stroke={strokeColor}
                  strokeWidth={involvesActive ? '0.32' : '0.16'}
                  strokeOpacity={eitherInCategory ? 1 : 0.25}
                  style={{ transition: 'stroke 240ms ease, stroke-width 240ms ease, stroke-opacity 240ms ease' }}
                />
              );
            })}
          </svg>

          {/* Subtle Central Orbit Anchor */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[49%] left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#E8D5B7]/18 bg-[#0E1412]/80 shadow-[0_0_32px_rgba(83,128,107,0.2)]"
          >
            <TusarMonogram className="h-6 w-6 text-[#E8D5B7]/85" />
          </div>

          {/* Interactive Technology Nodes */}
          {TOOLKIT_NODES.map((node, idx) => {
            const inCategory = isNodeInCategory(node);
            const isSelected = activeNode.id === node.id;
            const isRelated = isNodeRelatedToActive(node);
            const isDimmed =
              !inCategory && selectedCategory !== 'all'
                ? true
                : !isRelated && selectedCategory === 'all' && hoveredNodeId !== null;

            return (
              <motion.button
                key={node.id}
                type="button"
                onClick={() => handleSelectNode(node)}
                onMouseEnter={() => setHoveredNodeId(node.id)}
                onMouseLeave={() => setHoveredNodeId(null)}
                onFocus={() => setHoveredNodeId(node.id)}
                onBlur={() => setHoveredNodeId(null)}
                aria-pressed={pinnedNodeId === node.id}
                aria-label={`${node.name} — ${node.categoryLabel}`}
                initial={
                  prefersReduced ? false : { opacity: 0, scale: 0.88 }
                }
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReduced ? 0 : idx * 0.025,
                  ease: EDITORIAL_EASE,
                }}
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                }}
                className={`group absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-[8px] border px-2.5 py-1.5 backdrop-blur-xs transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#89BFA5] focus-visible:outline-offset-2 ${
                  isSelected
                    ? 'z-30 scale-[1.06] border-[#E8D5B7]/75 bg-[#16221D]/95 text-[#FAF3E6] shadow-[0_0_24px_rgba(232,213,183,0.22),0_10px_24px_-8px_rgba(0,0,0,0.85)]'
                    : isRelated && inCategory
                      ? 'z-20 border-[#89BFA5]/50 bg-[#121A17]/90 text-[#EAF0EC] shadow-[0_0_16px_rgba(137,191,165,0.16)]'
                      : 'z-10 border-[#28332E] bg-[#0F1311]/86 text-[#CBD5CF] hover:border-[#89BFA5]/60 hover:text-[#FAF3E6]'
                } ${isDimmed ? 'opacity-28' : 'opacity-100'}`}
              >
                <span className="scale-90">
                  <TechIcon name={node.icon} />
                </span>
                <span className="font-sans-ui max-w-[138px] truncate text-[11.5px] font-medium whitespace-nowrap">
                  {node.name}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* MOBILE / TABLET ACCESSIBLE INTERACTIVE NODE GRID (< md) */}
      <div className="md:hidden">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {filteredMobileNodes.map((node) => {
            const isSelected = activeNode.id === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => handleSelectNode(node)}
                aria-pressed={isSelected}
                className={`flex min-h-[54px] w-full items-center gap-3 rounded-[8px] border px-3.5 py-2.5 text-left transition-colors duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-[#89BFA5] bg-[#16261F] text-[#F5EFE6]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] dark:border-[#27322D] dark:bg-[#101412] dark:text-[#D5DFD9]'
                }`}
              >
                <TechIcon name={node.icon} />
                <div className="min-w-0 flex-1">
                  <p className="font-sans-ui truncate text-[13px] font-medium">
                    {node.name}
                  </p>
                  <p className="font-mono-label truncate text-[9.5px] tracking-[0.14em] text-[var(--text-subtle)] uppercase dark:text-[#8DA096]">
                    {node.categoryLabel}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ACTIVE NODE INFORMATION PANEL (Accessible keyboard/hover/touch readout) */}
      <div className="mt-5 overflow-hidden rounded-[10px] border border-[#1E3B2F]/20 bg-[var(--bg-surface-elevated)] p-5 sm:p-6 dark:border-[#E8D5B7]/16 dark:bg-[linear-gradient(145deg,#141A17_0%,#0D100F_100%)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeNode.id}
            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center"
          >
            <div className="flex items-start gap-4">
              <div className="shrink-0 pt-0.5">
                <TechIcon name={activeNode.icon} />
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <h3 className="font-editorial-serif text-[24px] leading-none font-semibold text-[var(--text-primary)] dark:text-[#FAF3E6]">
                    {activeNode.name}
                  </h3>
                  <span aria-hidden="true" className="text-[var(--border-strong)]">
                    ·
                  </span>
                  <span className="font-mono-label text-[10px] font-medium tracking-[0.18em] text-[#2E5D49] uppercase dark:text-[#89BFA5]">
                    {activeNode.categoryLabel}
                  </span>
                </div>

                <p className="font-sans-ui max-w-2xl text-[13.5px] leading-[1.65] text-[var(--text-muted)] dark:text-[#BCC7C0]">
                  {activeNode.note}
                </p>
              </div>
            </div>

            {/* Related Constellation Links */}
            {activeNode.related.length > 0 && (
              <div className="shrink-0 border-t border-[var(--border-hairline)] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6 dark:border-[#E8D5B7]/12">
                <p className="font-mono-label mb-2 text-[9.5px] font-medium tracking-[0.18em] text-[var(--text-subtle)] uppercase">
                  Connected Nodes
                </p>
                <div className="flex flex-wrap items-center gap-1.5">
                  {activeNode.related.map((relId) => {
                    const relNode = nodeMap.get(relId);
                    if (!relNode) return null;
                    return (
                      <button
                        key={relId}
                        type="button"
                        onClick={() => handleSelectNode(relNode)}
                        className="font-mono-label inline-flex min-h-[32px] items-center rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-[10px] tracking-[0.08em] text-[var(--text-muted)] transition-colors duration-150 hover:border-[#2E5D49] hover:text-[var(--text-primary)] dark:border-[#2A3630] dark:bg-[#0D100F] dark:text-[#B9C5BE] dark:hover:border-[#89BFA5] dark:hover:text-[#E8D5B7] cursor-pointer"
                      >
                        {relNode.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
