import { useId, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

type CadenceMode = 'ambient' | 'focus' | 'pulse';

interface CadenceConfig {
  id: CadenceMode;
  label: string;
  speedMultiplier: number;
  amplitude: number;
}

const CADENCE_MODES: CadenceConfig[] = [
  { id: 'ambient', label: 'Ambient', speedMultiplier: 1.0, amplitude: 0.72 },
  { id: 'focus', label: 'Deep Focus', speedMultiplier: 0.75, amplitude: 0.92 },
  { id: 'pulse', label: 'Night Pulse', speedMultiplier: 1.35, amplitude: 1.1 },
];

const BAR_PROFILE = [
  0.34, 0.56, 0.78, 0.45, 0.92, 0.64, 0.88, 0.52, 0.98, 0.74, 0.61, 0.89, 0.48,
  0.82, 0.67, 0.94, 0.54, 0.39,
];

export function AudioSpectrumVisual() {
  const prefersReduced = useReducedMotion();
  const gradId = useId().replace(/:/g, '');
  const [cadence, setCadence] = useState<CadenceMode>('focus');
  const [hovered, setHovered] = useState(false);

  const activeConfig =
    CADENCE_MODES.find((item) => item.id === cadence) ?? CADENCE_MODES[1];
  const boost = hovered ? 1.15 : 1;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex h-full min-h-[250px] flex-col justify-between overflow-hidden rounded-[8px] border border-[var(--border-hairline)] bg-[linear-gradient(160deg,#230810_0%,#120408_52%,#070304_100%)] p-5 sm:min-h-[280px] sm:p-6"
    >
      {/* Slow moving warm burgundy & champagne ambient backdrop */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: hovered ? [0.45, 0.7, 0.45] : [0.3, 0.52, 0.3],
              }
        }
        transition={{
          duration: 6.4 / activeConfig.speedMultiplier,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(198,59,89,0.28)_0%,rgba(232,209,188,0.08)_38%,transparent_72%)]"
      />

      {/* Top Row: Visual Cadence Selector (non-audio, strictly visual rhythm control) */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-label text-[10px] tracking-[0.2em] text-[#E8D1BC]/70 uppercase">
          Visual Resonance
        </span>

        <div
          role="group"
          aria-label="Visual wave rhythm"
          className="inline-flex items-center gap-1 rounded-[6px] border border-[#E8D1BC]/15 bg-black/40 p-1"
        >
          {CADENCE_MODES.map((mode) => {
            const isSelected = mode.id === cadence;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setCadence(mode.id)}
                aria-pressed={isSelected}
                className={`font-mono-label min-h-[34px] rounded-[4px] px-2.5 text-[10px] tracking-[0.14em] uppercase transition-all duration-200 ${
                  isSelected
                    ? 'bg-[linear-gradient(135deg,rgba(165,42,69,0.75)_0%,rgba(92,18,35,0.92)_100%)] text-[#FAF0E6] shadow-[0_0_12px_rgba(198,59,89,0.35)]'
                    : 'text-[#E8D1BC]/65 hover:text-[#FAF0E6]'
                }`}
              >
                {mode.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Center Circular Harmonic Ring Sculpture & Waveform */}
      <div className="relative z-10 my-4 flex items-center justify-center py-2">
        {/* Pulsing Orbital Rings */}
        <div
          aria-hidden="true"
          className="relative flex h-40 w-40 items-center justify-center sm:h-44 sm:w-44"
        >
          {[0, 1, 2].map((ringIdx) => (
            <motion.span
              key={ringIdx}
              animate={
                prefersReduced
                  ? undefined
                  : {
                      scale: [1, 1.07 + ringIdx * 0.045, 1],
                      opacity: [
                        0.45 - ringIdx * 0.1,
                        0.82 - ringIdx * 0.14,
                        0.45 - ringIdx * 0.1,
                      ],
                    }
              }
              transition={{
                duration: (3.2 + ringIdx * 0.85) / activeConfig.speedMultiplier,
                delay: ringIdx * 0.35,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                inset: `${ringIdx * 14}px`,
              }}
              className={`absolute rounded-full border ${
                ringIdx === 1
                  ? 'border-dashed border-[#C63B59]/55'
                  : 'border-[#E8D1BC]/28'
              }`}
            />
          ))}

          {/* Core Illuminated Emblem */}
          <div className="relative flex h-18 w-18 items-center justify-center rounded-full border border-[#E8D1BC]/35 bg-[radial-gradient(circle_at_35%_30%,rgba(232,209,188,0.22)_0%,rgba(165,42,69,0.45)_52%,rgba(14,4,7,0.96)_100%)] shadow-[0_0_28px_rgba(198,59,89,0.42)]">
            <svg
              viewBox="0 0 36 36"
              aria-hidden="true"
              className="h-7 w-7 text-[#FAF0E6]"
              fill="none"
            >
              <path
                d="M5 18C8.5 11 11.5 25 15 18C18.5 11 21.5 25 25 18C27.5 13 29.5 20 31 18"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Floating Dual Harmonic Wave Ribbon Overlay */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 90"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-24 w-full -translate-y-1/2 opacity-80"
          fill="none"
        >
          <defs>
            <linearGradient id={`wave-primary-${gradId}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E8D1BC" stopOpacity="0" />
              <stop offset="28%" stopColor="#E8D1BC" stopOpacity="0.68" />
              <stop offset="52%" stopColor="#C63B59" stopOpacity="0.92" />
              <stop offset="76%" stopColor="#E8D1BC" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#E8D1BC" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`wave-secondary-${gradId}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#A52A45" stopOpacity="0" />
              <stop offset="50%" stopColor="#E8D1BC" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#A52A45" stopOpacity="0" />
            </linearGradient>
          </defs>

          <motion.path
            d="M0 45 C 45 14, 90 76, 135 45 C 180 14, 225 76, 270 45 C 315 14, 340 62, 360 45"
            stroke={`url(#wave-primary-${gradId})`}
            strokeWidth="1.6"
            animate={
              prefersReduced
                ? undefined
                : {
                    d: [
                      'M0 45 C 45 16, 90 74, 135 45 C 180 16, 225 74, 270 45 C 315 16, 340 62, 360 45',
                      'M0 45 C 45 72, 90 18, 135 45 C 180 72, 225 18, 270 45 C 315 72, 340 28, 360 45',
                      'M0 45 C 45 16, 90 74, 135 45 C 180 16, 225 74, 270 45 C 315 16, 340 62, 360 45',
                    ],
                  }
            }
            transition={{
              duration: 4.2 / activeConfig.speedMultiplier,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          <motion.path
            d="M0 45 C 60 66, 120 24, 180 45 C 240 66, 300 24, 360 45"
            stroke={`url(#wave-secondary-${gradId})`}
            strokeWidth="1.1"
            animate={
              prefersReduced
                ? undefined
                : {
                    d: [
                      'M0 45 C 60 68, 120 22, 180 45 C 240 68, 300 22, 360 45',
                      'M0 45 C 60 22, 120 68, 180 45 C 240 22, 300 68, 360 45',
                      'M0 45 C 60 68, 120 22, 180 45 C 240 68, 300 22, 360 45',
                    ],
                  }
            }
            transition={{
              duration: 5.4 / activeConfig.speedMultiplier,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </svg>
      </div>

      {/* Bottom Spectrum Equalizer Bars */}
      <div aria-hidden="true" className="relative z-10 flex h-11 items-end justify-between gap-1.5 pt-2">
        {BAR_PROFILE.map((heightRatio, idx) => {
          const basePct = Math.min(100, Math.round(heightRatio * 84 * activeConfig.amplitude));
          const minPct = Math.max(18, Math.round(basePct * 0.38));
          const maxPct = Math.min(100, Math.round(basePct * boost));

          return (
            <div key={idx} className="flex h-full flex-1 items-end">
              <motion.span
                animate={
                  prefersReduced
                    ? { height: `${basePct}%` }
                    : {
                        height: [`${minPct}%`, `${maxPct}%`, `${Math.round((minPct + maxPct) * 0.55)}%`, `${maxPct * 0.9}%`, `${minPct}%`],
                      }
                }
                transition={
                  prefersReduced
                    ? undefined
                    : {
                        duration: (1.5 + (idx % 5) * 0.28) / activeConfig.speedMultiplier,
                        delay: idx * 0.06,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }
                }
                style={{
                  height: `${basePct}%`,
                }}
                className={`block w-full rounded-t-[2px] ${
                  idx % 3 === 0
                    ? 'bg-gradient-to-t from-[#A52A45] via-[#C63B59] to-[#FAF0E6]'
                    : 'bg-gradient-to-t from-[#5C1223] via-[#C8A48A]/75 to-[#E8D1BC]'
                }`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
