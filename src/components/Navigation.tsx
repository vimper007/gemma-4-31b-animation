import React from 'react';
import { motion } from 'framer-motion';

const SECTIONS = ['Hero', 'Gallery', 'Data', 'Music', 'Text', 'Showcase'];

export const Navigation = ({ activeSection }: { activeSection: number }) => {
  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4">
      {SECTIONS.map((name, idx) => (
        <a
          key={name}
          href={`#section-${idx}`}
          className="group relative flex items-center justify-end gap-4"
        >
          <span className="opacity-0 group-hover:opacity-100 transition-opacity text-xs font-mono text-white/60 uppercase tracking-widest">
            {name}
          </span>
          <motion.div
            animate={{
              scale: activeSection === idx ? 1.5 : 1,
              backgroundColor: activeSection === idx ? '#A855F7' : 'rgba(255,255,255,0.3)',
            }}
            className="w-3 h-3 rounded-full border border-white/20"
          />
        </a>
      ))}
    </div>
  );
};
