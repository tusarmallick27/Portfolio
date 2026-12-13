/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EditorialFrame, PageShell } from '@/src/components/layout/PageShell';
import { Footer } from '@/src/components/layout/Footer';
import { EditorialMotionProvider } from '@/src/components/motion/MotionPrimitives';
import { HeroSection } from '@/src/components/sections/HeroSection';
import { SelectedProjectsSection } from '@/src/components/sections/SelectedProjectsSection';
import { ProcessAndToolsSection } from '@/src/components/sections/ProcessAndToolsSection';
import { AboutSection } from '@/src/components/sections/AboutSection';
import { AchievementsSection } from '@/src/components/sections/AchievementsSection';
import { KindWordsSection } from '@/src/components/sections/KindWordsSection';
import { ContactSection } from '@/src/components/sections/ContactSection';

export default function App() {
  return (
    <EditorialMotionProvider>
      <PageShell>
        <HeroSection />

        {/* Framed Editorial Section Architecture */}
        <EditorialFrame>
          <SelectedProjectsSection />
          <ProcessAndToolsSection />
          <AboutSection />
          <AchievementsSection />
          <KindWordsSection />
          <ContactSection />
          <Footer />
        </EditorialFrame>
      </PageShell>
    </EditorialMotionProvider>
  );
}
