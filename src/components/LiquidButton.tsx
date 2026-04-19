import React from 'react';
import { motion } from 'framer-motion';

export const LiquidButton = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative group">
      <svg className="absolute w-0 h-0">
        <filter id="liquid">
          <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
          <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="liquid" />
          <feComposite in="SourceGraphic" in2="liquid" operator="atop" />
        </filter>
      </svg>
      <motion.button
        whileHover={{ scale: 1.1 }}
        style={{ filter: 'url(#liquid)' }}
        className="px-8 py-4 bg-aurora-purple text-white rounded-full font-bold relative z-10"
      >
        {children}
      </motion.button>
    </div>
  );
};
