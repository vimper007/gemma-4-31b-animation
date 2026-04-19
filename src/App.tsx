import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { AnimatePresence } from 'framer-motion';
import { Cursor } from './components/Cursor';
import { Background } from './components/Background';
import { LoadingScreen } from './components/LoadingScreen';
import { Navigation } from './components/Navigation';
import { Hero } from './sections/Hero';
import { CardGallery } from './sections/CardGallery';
import { DataVis } from './sections/DataVis';
import { MusicVisualizer } from './sections/MusicVisualizer';
import { TextPlayground } from './sections/TextPlayground';
import { Showcase } from './sections/Showcase';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      sections.forEach((section, idx) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
          setActiveSection(idx);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      lenis.destroy();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <main className="relative">
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <>
          <Cursor />
          <Background />
          <Navigation activeSection={activeSection} />
          
          <Hero />
          <CardGallery />
          <DataVis />
          <MusicVisualizer />
          <TextPlayground />
          <Showcase />
        </>
      )}
    </main>
  );
}
