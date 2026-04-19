import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';

const TEXT_EFFECTS = [
  { id: 'typewriter', title: 'Typewriter', text: 'Synthesizing digital consciousness...' },
  { id: 'decoder', title: 'Decoder', text: 'SYSTEM_OVERRIDE' },
  { id: 'magnetic', title: 'Magnetic', text: 'ATTRACT' },
  { id: 'reveal', title: 'Scroll Reveal', text: 'Cinematic Motion' },
  { id: 'gradient', title: 'Gradient Sweep', text: 'LUMINESCENCE' },
  { id: 'glitch', title: 'RGB Glitch', text: 'ERROR_404' },
];

const Typewriter = ({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timer = setTimeout(() => {
        setDisplayedText(text.slice(0, index + 1));
        setIndex(index + 1);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setIndex(0), 3000);
      return () => clearTimeout(timer);
    }
  }, [index, text]);

  return (
    <div className="font-mono text-2xl">
      {displayedText}<span className="animate-pulse border-r-2 border-white ml-1" />
    </div>
  );
};

const Decoder = ({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState(text);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayedText(
        text.split('').map((char, index) => {
          if (index < iteration) return text[index];
          return chars[Math.floor(Math.random() * chars.length)];
        }).join('')
      );
      if (iteration >= text.length) clearInterval(interval);
      iteration += 1 / 3;
    }, 30);
    return () => clearInterval(interval);
  }, [text]);

  return <div className="font-mono text-2xl">{displayedText}</div>;
};

const GradientText = ({ text }: { text: string }) => {
  return (
    <div className="text-2xl font-bold bg-gradient-to-r from-aurora-purple via-aurora-cyan to-aurora-magenta bg-clip-text text-transparent animate-aurora bg-[length:200%_auto]">
      {text}
    </div>
  );
};

const GlitchText = ({ text }: { text: string }) => {
  return (
    <div className="relative text-2xl font-bold group">
      <span className="relative z-10">{text}</span>
      <span className="absolute top-0 left-0 z-0 text-red-500 opacity-70 translate-x-1 group-hover:translate-x-2 transition-transform">{text}</span>
      <span className="absolute top-0 left-0 z-0 text-cyan-500 opacity-70 -translate-x-1 group-hover:-translate-x-2 transition-transform">{text}</span>
    </div>
  );
};

export const TextPlayground = () => {
  return (
    <section id="section-4" className="min-h-screen w-full py-20 px-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-6xl font-bold mb-4">Text Playground</h2>
          <p className="text-white/60 font-mono uppercase tracking-widest">Typographic Experimentation</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEXT_EFFECTS.map((effect) => (
            <div key={effect.id} className="glass rounded-3xl p-10 flex flex-col items-center justify-center gap-8 min-h-[200px] text-center">
              <span className="text-xs font-mono text-white/40 uppercase tracking-widest">{effect.title}</span>
              {effect.id === 'typewriter' && <Typewriter text={effect.text} />}
              {effect.id === 'decoder' && <Decoder text={effect.text} />}
              {effect.id === 'gradient' && <GradientText text={effect.text} />}
              {effect.id === 'glitch' && <GlitchText text={effect.text} />}
              {effect.id === 'reveal' && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  className="text-2xl font-bold"
                >
                  {effect.text}
                </motion.div>
              )}
              {effect.id === 'magnetic' && (
                <motion.div 
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className="text-2xl font-bold cursor-pointer"
                >
                  {effect.text}
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
