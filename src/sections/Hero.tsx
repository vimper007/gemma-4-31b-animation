import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ThreeBlob } from '../components/ThreeBlob';
import { motion } from 'framer-motion';

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const chars = titleRef.current?.querySelectorAll('.char');
    if (chars) {
      gsap.fromTo(
        chars,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.05,
          duration: 1,
          ease: 'expo.out',
          delay: 0.5,
        }
      );
    }
  }, []);

  const text = "AURORA";

  return (
    <section id="section-0" ref={containerRef} className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden">
      <ThreeBlob />
      
      <div className="relative z-10 text-center">
        <h1 
          ref={titleRef} 
          className="text-[15vw] font-black tracking-tighter leading-none flex gap-2 overflow-hidden"
        >
          {text.split('').map((char, i) => (
            <span key={i} className="char inline-block">
              {char}
            </span>
          ))}
        </h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-white/60 font-mono uppercase tracking-widest mt-4"
        >
          A Creative Playground for Cinematic Motion
        </motion.p>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs font-mono text-white/40 uppercase tracking-widest">Scroll</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-px h-12 bg-gradient-to-b from-aurora-purple to-transparent"
        />
      </div>
    </section>
  );
};
