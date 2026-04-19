import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMousePosition } from '../hooks/useMousePosition';
import { cn } from '../utils/cn';

interface CardProps {
  id: number;
  title: string;
  description: string;
  color: string;
  onSelect: (id: number) => void;
}

export const Card = ({ id, title, description, color, onSelect }: CardProps) => {
  const { x, y } = useMousePosition();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Basic 3D tilt logic
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const rotateX = (e.clientY - centerY) / 10;
    const rotateY = (centerX - e.clientX) / 10;
    setTilt({ x: rotateX, y: rotateY });
  };

  return (
    <motion.div
      layoutId={`card-${id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setTilt({ x: 0, y: 0 });
      }}
      onMouseMove={handleMouseMove}
      onClick={() => onSelect(id)}
      style={{
        rotateX: -tilt.x,
        rotateY: tilt.y,
        transformStyle: 'preserve-3d',
      }}
      className={cn(
        "relative h-64 w-full rounded-2xl glass cursor-pointer transition-all duration-300",
        isHovered && "scale-105 border-aurora-purple shadow-[0_0_30px_rgba(168,85,247,0.3)]"
      )}
    >
      <div className="p-6 h-full flex flex-col justify-end relative z-10">
        <div 
          className="absolute top-0 left-0 w-full h-full rounded-2xl opacity-20" 
          style={{ background: `linear-gradient(45deg, ${color}, transparent)` }}
        />
        <h3 className="text-2xl font-bold mb-2">{title}</h3>
        <p className="text-white/60 text-sm">{description}</p>
      </div>
      
      {isHovered && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="absolute inset-0 rounded-2xl border-2 border-aurora-purple pointer-events-none"
        />
      )}
    </motion.div>
  );
};
