/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  EditorialBand,
  EditorialFrame,
  PageShell,
} from '@/src/components/layout/PageShell';
import { Footer } from '@/src/components/layout/Footer';
import { EditorialSectionHeader } from '@/src/components/ui/EditorialPrimitives';
import { EditorialMotionProvider } from '@/src/components/motion/MotionPrimitives';
import { HeroSection } from '@/src/components/sections/HeroSection';
import { FOUNDATION_SECTION_SLOTS } from '@/src/data/profile';

export default function App() {
  return (
    <EditorialMotionProvider>
      <PageShell>
        <HeroSection />

        {/* Framed Editorial Section Architecture */}
        <EditorialFrame>
          {FOUNDATION_SECTION_SLOTS.map((slot, index) => (
            <EditorialBand
              key={slot.id}
              id={slot.id}
              className={index === 0 ? 'border-t-0' : ''}
            >
              <EditorialSectionHeader title={slot.kicker} />
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-subtle)]">
                {slot.description}
              </p>
            </EditorialBand>
          ))}

          <Footer />
        </EditorialFrame>
      </PageShell>
    </EditorialMotionProvider>
  );
}
