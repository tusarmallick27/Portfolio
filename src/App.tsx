/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EditorialFrame, PageShell } from '@/src/components/layout/PageShell';
import { Footer } from '@/src/components/layout/Footer';
import {
  CinematicIntro,
  INTRO_SESSION_KEY,
} from '@/src/components/motion/CinematicIntro';
import { EditorialMotionProvider } from '@/src/components/motion/MotionPrimitives';
import { ensureScrollTrigger } from '@/src/components/motion/ScrollChoreography';
import { HeroSection } from '@/src/components/sections/HeroSection';
import { SelectedProjectsSection } from '@/src/components/sections/SelectedProjectsSection';
import { ProcessAndToolsSection } from '@/src/components/sections/ProcessAndToolsSection';
import { BeyondTheCodeSection } from '@/src/components/sections/BeyondTheCodeSection';
import { AboutSection } from '@/src/components/sections/AboutSection';
import { JourneyTimelineSection } from '@/src/components/sections/JourneyTimelineSection';
import { CurrentlyExploringSection } from '@/src/components/sections/CurrentlyExploringSection';
import { DeveloperTerminalSection } from '@/src/components/sections/DeveloperTerminalSection';
import { AchievementsSection } from '@/src/components/sections/AchievementsSection';
import { KindWordsSection } from '@/src/components/sections/KindWordsSection';
import { ContactSection } from '@/src/components/sections/ContactSection';

function shouldSkipIntroOnMount(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
    }, 180);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
    };
  }, [portfolioReady, introActive]);

  return (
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
        </EditorialFrame>
      </PageShell>
    </EditorialMotionProvider>
  );
}
