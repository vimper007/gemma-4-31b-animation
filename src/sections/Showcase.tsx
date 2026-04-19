import React, { useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { MagneticButton } from '../components/MagneticButton';
import { LiquidButton } from '../components/LiquidButton';

export const Showcase = () => {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);

  const handleMouseMove = (e: React.MouseEvent) => {
    // we could add mouse parallax here too
  };

  const handleClick = (e: React.MouseEvent) => {
    const id = Date.now();
    setRipples((prev) => [...prev, { x: e.clientX, y: e.clientY, id }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 1000);
  };

  return (
    <section 
      id="section-5" 
      onClick={handleClick}
      className="min-h-screen w-full py-20 px-10 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-6xl font-bold mb-4">Interactive Lab</h2>
          <p className="text-white/60 font-mono uppercase tracking-widest">Physics-based components</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Draggable Cards */}
          <div className="glass rounded-3xl p-10 flex flex-col items-center justify-center gap-8 min-h-[300px]">
            <span className="text-xs font-mono text-white/40 uppercase tracking-widest">Draggable Float</span>
            <motion.div 
              drag 
              dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
              whileDrag={{ scale: 1.1, rotate: 5 }}
              className="w-32 h-32 rounded-2xl bg-aurora-cyan shadow-[0_0_30px_rgba(6,182,212,0.5)] cursor-grab active:cursor-grabbing flex items-center justify-center font-bold"
            >
              DRAG ME
            </motion.div>
          </div>

          {/* Liquid Button */}
          <div className="glass rounded-3xl p-10 flex flex-col items-center justify-center gap-8 min-h-[300px]">
            <span className="text-xs font-mono text-white/40 uppercase tracking-widest">SVG Filter Morph</span>
            <LiquidButton>LIQUID FLOW</LiquidButton>
          </div>

          {/* Magnetic Button */}
          <div className="glass rounded-3xl p-10 flex flex-col items-center justify-center gap-8 min-h-[300px]">
            <span className="text-xs font-mono text-white/40 uppercase tracking-widest">Magnetic Field</span>
            <MagneticButton>
              <button className="px-8 py-4 border border-white/20 rounded-full font-bold hover:bg-white hover:text-black transition-colors">
                ATTRACT
              </button>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Ripple Effects */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.div
            key={ripple.id}
            initial={{ scale: 0, opacity: 0.5 }}
            animate={{ scale: 4, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="absolute w-10 h-10 rounded-full border-2 border-aurora-purple pointer-events-none"
            style={{ left: ripple.x - 20, top: ripple.y - 20 }}
          />
        ))}
      </AnimatePresence>
    </section>
  );
};
