import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type PerformanceTier = 'high' | 'balanced' | 'low';

export interface PerformanceProfile {
  tier: PerformanceTier;
  reducedMotion: boolean;
  isTouch: boolean;
  saveData: boolean;
  /** True only when full 3D tilts, continuous ambient loops, and cursor parallax should run. */
  allowRichEffects: boolean;
  /** True when lightweight ambient transitions and gentle motion are appropriate. */
  allowAmbientMotion: boolean;
}

interface NetworkInfoLike {
  saveData?: boolean;
  effectiveType?: string;
  addEventListener?: (type: string, listener: () => void) => void;
  removeEventListener?: (type: string, listener: () => void) => void;
}

interface NavigatorWithHints extends Navigator {
  deviceMemory?: number;
  connection?: NetworkInfoLike;
}

function detectInitialSignals(): {
  tier: PerformanceTier;
  reducedMotion: boolean;
  isTouch: boolean;
  saveData: boolean;
} {
  if (typeof window === 'undefined') {
    return {
      tier: 'high',
      reducedMotion: false,
      isTouch: false,
      saveData: false,
    };
  }

  const nav = navigator as NavigatorWithHints;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch =
    window.matchMedia('(pointer: coarse)').matches ||
    !window.matchMedia('(hover: hover)').matches;
  const saveData = Boolean(nav.connection?.saveData);
  const effectiveType = nav.connection?.effectiveType ?? '';
  const memory = nav.deviceMemory;
  const cores = nav.hardwareConcurrency;

  if (
    reducedMotion ||
    saveData ||
    effectiveType === 'slow-2g' ||
    effectiveType === '2g' ||
    (typeof memory === 'number' && memory <= 2) ||
    (typeof cores === 'number' && cores <= 2)
  ) {
    return { tier: 'low', reducedMotion, isTouch, saveData };
  }

  if (
    effectiveType === '3g' ||
    (typeof memory === 'number' && memory <= 4) ||
    (typeof cores === 'number' && cores <= 4) ||
    (isTouch && (typeof cores !== 'number' || cores <= 6))
  ) {
    return { tier: 'balanced', reducedMotion, isTouch, saveData };
  }

  return { tier: 'high', reducedMotion, isTouch, saveData };
}

function stepDownTier(tier: PerformanceTier): PerformanceTier {
  if (tier === 'high') return 'balanced';
  return 'low';
}

const DEFAULT_PROFILE: PerformanceProfile = {
  tier: 'balanced',
  reducedMotion: false,
  isTouch: false,
  saveData: false,
  allowRichEffects: false,
  allowAmbientMotion: true,
};

const PerformanceContext = createContext<PerformanceProfile>(DEFAULT_PROFILE);

export function PerformanceProvider({ children }: { children: ReactNode }) {
  const [signals, setSignals] = useState(detectInitialSignals);
  const [probeStepDown, setProbeStepDown] = useState(false);

  // Sync <html data-perf-mode="..."> for adaptive CSS styling
  const effectiveTier: PerformanceTier = signals.reducedMotion
    ? 'low'
    : probeStepDown
      ? stepDownTier(signals.tier)
      : signals.tier;

  useEffect(() => {
    document.documentElement.dataset.perfMode = effectiveTier;
  }, [effectiveTier]);

  // Listen for runtime changes to prefers-reduced-motion & connection hints
  useEffect(() => {
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerMq = window.matchMedia('(pointer: coarse)');
    const nav = navigator as NavigatorWithHints;

    const refresh = () => setSignals(detectInitialSignals());

    if (motionMq.addEventListener) {
      motionMq.addEventListener('change', refresh);
      pointerMq.addEventListener('change', refresh);
    } else {
      motionMq.addListener(refresh);
      pointerMq.addListener(refresh);
    }
    nav.connection?.addEventListener?.('change', refresh);

    return () => {
      if (motionMq.removeEventListener) {
        motionMq.removeEventListener('change', refresh);
        pointerMq.removeEventListener('change', refresh);
      } else {
        motionMq.removeListener(refresh);
        pointerMq.removeListener(refresh);
      }
      nav.connection?.removeEventListener?.('change', refresh);
    };
  }, []);

  // One-shot lightweight frame-time probe (18 frames only — no continuous loop).
  // Steps down one tier gracefully on genuinely struggling hardware.
  useEffect(() => {
    if (signals.reducedMotion || signals.tier === 'low') return;

    let rafId = 0;
    let startTimer = 0;
    let cancelled = false;
    const samples: number[] = [];
    let lastTs = 0;

    const sampleFrame = (ts: number) => {
      if (cancelled) return;
      if (lastTs > 0) {
        const dt = ts - lastTs;
        // Ignore background-tab spikes (> 250ms)
        if (dt > 0 && dt < 250) {
          samples.push(dt);
        }
      }
      lastTs = ts;

      if (samples.length < 18) {
        rafId = window.requestAnimationFrame(sampleFrame);
      } else {
        const sorted = [...samples].sort((a, b) => a - b);
        const median = sorted[Math.floor(sorted.length / 2)] ?? 16.7;
        // Step down if median frame exceeds ~33fps (30ms)
        if (median > 30) {
          setProbeStepDown(true);
        }
      }
    };

    startTimer = window.setTimeout(() => {
      if (!document.hidden && !cancelled) {
        rafId = window.requestAnimationFrame(sampleFrame);
      }
    }, 1200);

    return () => {
      cancelled = true;
      window.clearTimeout(startTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [signals.reducedMotion, signals.tier]);

  const value = useMemo<PerformanceProfile>(
    () => ({
      tier: effectiveTier,
      reducedMotion: signals.reducedMotion,
      isTouch: signals.isTouch,
      saveData: signals.saveData,
      allowRichEffects: effectiveTier === 'high' && !signals.reducedMotion,
      allowAmbientMotion: effectiveTier !== 'low' && !signals.reducedMotion,
    }),
    [effectiveTier, signals.reducedMotion, signals.isTouch, signals.saveData]
  );

  return (
    <PerformanceContext.Provider value={value}>
      {children}
    </PerformanceContext.Provider>
  );
}

export function usePerformanceProfile(): PerformanceProfile {
  return useContext(PerformanceContext);
}
