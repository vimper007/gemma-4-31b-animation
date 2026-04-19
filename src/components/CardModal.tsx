import React from 'react';
import { motion } from 'framer-motion';

interface CardModalProps {
  id: number;
  title: string;
  description: string;
  color: string;
  onClose: () => void;
}

export const CardModal = ({ id, title, description, color, onClose }: CardModalProps) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-xl"
      />
      <motion.div
        layoutId={`card-${id}`}
        className="relative w-full max-w-2xl h-[60vh] rounded-3xl glass overflow-hidden"
      >
        <div 
          className="absolute inset-0 opacity-30" 
          style={{ background: `linear-gradient(45deg, ${color}, transparent)` }}
        />
        <div className="relative z-10 p-12 h-full flex flex-col">
          <button 
            onClick={onClose}
            className="absolute top-8 right-8 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            ✕
          </button>
          <h2 className="text-5xl font-bold mb-6">{title}</h2>
          <p className="text-xl text-white/70 leading-relaxed">
            {description} <br /><br />
            This is a detailed expansion of the cinematic experience. Every movement is carefully choreographed using Framer Motion's layout engine to ensure a seamless transition from a grid item to a full-screen immersive view.
          </p>
          <div className="mt-auto flex gap-4">
            <div className="h-px flex-1 bg-white/20 self-center" />
            <span className="font-mono text-xs text-white/40">EXPERIENCE 0{id}</span>
            <div className="h-px flex-1 bg-white/20 self-center" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};
