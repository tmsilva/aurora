/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  MotionConfig,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from 'motion/react';
import { BrewMethodId } from './data/coffees';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CoffeeShowcase } from './components/CoffeeShowcase';
import { BrewGuide } from './components/BrewGuide';
import { TerroirProcess } from './components/TerroirProcess';
import { SubscriptionConfigurator } from './components/SubscriptionConfigurator';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedMethod, setSelectedMethod] = useState<BrewMethodId>('v60');
  const [volumeMl, setVolumeMl] = useState<number>(300);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Global warm dawn cursor spotlight (GPU-composited radial glow)
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(560px circle at ${smoothX}px ${smoothY}px, rgba(217, 155, 82, 0.11), rgba(194, 89, 52, 0.04) 45%, transparent 72%)`;

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      }
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [mouseX, mouseY]);

  const handleSelectLotForBrew = (methodId: BrewMethodId, recVolumeMl: number) => {
    setSelectedMethod(methodId);
    setVolumeMl(recVolumeMl);
    const brewSection = document.querySelector('#preparo');
    if (brewSection) {
      brewSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F3EE] text-[#231915] relative">
        {/* Subtle Editorial Cotton-Paper Texture Overlay */}
        <div
          className="fixed inset-0 z-30 pointer-events-none paper-grain-overlay opacity-[0.032] mix-blend-multiply"
          aria-hidden="true"
        />

        {/* Ambient Warm Dawn Pointer Spotlight */}
        <motion.div
          className="fixed inset-0 z-30 pointer-events-none hidden md:block"
          style={{ background: spotlightBg }}
          aria-hidden="true"
        />

        {/* Scroll Reading Horizon Progress Line */}
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#C25934] via-[#D99B52] to-[#C25934] origin-left z-50 pointer-events-none shadow-[0_1px_10px_rgba(194,89,52,0.5)]"
          aria-hidden="true"
        />

        <Navbar />
        <main>
          <Hero />
          <CoffeeShowcase onSelectLotForBrew={handleSelectLotForBrew} />
          <BrewGuide
            selectedMethod={selectedMethod}
            onSelectMethod={setSelectedMethod}
            volumeMl={volumeMl}
            onChangeVolumeMl={setVolumeMl}
          />
          <TerroirProcess />
          <SubscriptionConfigurator />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
