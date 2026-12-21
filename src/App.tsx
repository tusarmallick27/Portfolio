/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EditorialFrame, PageShell } from '@/src/components/layout/PageShell';
import {
  CinematicIntro,
  INTRO_SESSION_KEY,
} from '@/src/components/motion/CinematicIntro';
import { EditorialMotionProvider } from '@/src/components/motion/MotionPrimitives';
import { ensureScrollTrigger } from '@/src/components/motion/ScrollChoreography';
import { HeroSection } from '@/src/components/sections/HeroSection';
import { SelectedProjectsSection } from '@/src/components/sections/SelectedProjectsSection';
import { PerformanceProvider } from '@/src/hooks/usePerformanceProfile';

// Code-split below-the-fold sections to shrink initial JS payload
const ProcessAndToolsSection = lazy(() =>
  import('@/src/components/sections/ProcessAndToolsSection').then((m) => ({
    default: m.ProcessAndToolsSection,
  }))
);
const BeyondTheCodeSection = lazy(() =>
  import('@/src/components/sections/BeyondTheCodeSection').then((m) => ({
    default: m.BeyondTheCodeSection,
  }))
);
const AboutSection = lazy(() =>
  import('@/src/components/sections/AboutSection').then((m) => ({
    default: m.AboutSection,
  }))
);
const JourneyTimelineSection = lazy(() =>
  import('@/src/components/sections/JourneyTimelineSection').then((m) => ({
    default: m.JourneyTimelineSection,
  }))
);
const CurrentlyExploringSection = lazy(() =>
  import('@/src/components/sections/CurrentlyExploringSection').then((m) => ({
    default: m.CurrentlyExploringSection,
  }))
);
const DeveloperTerminalSection = lazy(() =>
  import('@/src/components/sections/DeveloperTerminalSection').then((m) => ({
    default: m.DeveloperTerminalSection,
  }))
);
const AchievementsSection = lazy(() =>
  import('@/src/components/sections/AchievementsSection').then((m) => ({
    default: m.AchievementsSection,
  }))
);
const KindWordsSection = lazy(() =>
  import('@/src/components/sections/KindWordsSection').then((m) => ({
    default: m.KindWordsSection,
  }))
);
const ContactSection = lazy(() =>
  import('@/src/components/sections/ContactSection').then((m) => ({
    default: m.ContactSection,
  }))
);
const Footer = lazy(() =>
  import('@/src/components/layout/Footer').then((m) => ({
    default: m.Footer,
  }))
);

function SectionMountPing() {
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      ensureScrollTrigger();
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(id);
  }, []);
  return null;
}

function SectionFallback({ minHeight = 'min-h-[180px]' }: { minHeight?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`border-t border-[var(--border-hairline)] ${minHeight}`}
    />
  );
}

interface NetworkHint {
  saveData?: boolean;
  effectiveType?: string;
}

function shouldSkipIntroOnMount(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true;
    }
    const nav = navigator as Navigator & {
      deviceMemory?: number;
      connection?: NetworkHint;
    };
    if (
      nav.connection?.saveData ||
      nav.connection?.effectiveType === 'slow-2g' ||
      nav.connection?.effectiveType === '2g' ||
      (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) ||
      (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2)
    ) {
      return true;
    }
    return sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [introActive, setIntroActive] = useState<boolean>(
    () => !shouldSkipIntroOnMount()
  );
  const [portfolioReady, setPortfolioReady] = useState<boolean>(() =>
    shouldSkipIntroOnMount()
  );

  const handleRevealPortfolio = useCallback(() => {
    setPortfolioReady(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroActive(false);
  }, []);

  useEffect(() => {
    if (!portfolioReady) return;
    ensureScrollTrigger();
    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 280);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
    };
  }, [portfolioReady, introActive]);

  return (
    <PerformanceProvider>
      <EditorialMotionProvider>
        <CinematicIntro
          active={introActive}
          onRevealPortfolio={handleRevealPortfolio}
          onComplete={handleIntroComplete}
        />

        <PageShell ready={portfolioReady}>
          <HeroSection ready={portfolioReady} />

          {/* Framed Editorial Section Architecture */}
          <EditorialFrame>
            <SelectedProjectsSection />

            <Suspense fallback={<SectionFallback minHeight="min-h-[420px]" />}>
              <ProcessAndToolsSection />
              <BeyondTheCodeSection />
              <AboutSection />
              <JourneyTimelineSection />
              <CurrentlyExploringSection />
              <DeveloperTerminalSection />
              <AchievementsSection />
              <KindWordsSection />
              <ContactSection />
              <Footer />
              <SectionMountPing />
            </Suspense>
          </EditorialFrame>
        </PageShell>
      </EditorialMotionProvider>
    </PerformanceProvider>
  );
}
