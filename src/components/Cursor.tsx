import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { useMousePosition } from '../hooks/useMousePosition';

type CursorState = 'default' | 'pointer' | 'text' | 'drag';

export const Cursor = () => {
  const { x, y } = useMousePosition();
  const [cursorState, setCursorState] = useState<CursorState>('default');

  const springConfig = { damping: 25, stiffness: 250 };
  const mouseX = useSpring(x, springConfig);
  const mouseY = useSpring(y, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('button')) {
        setCursorState('pointer');
      } else if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        setCursorState('text');
      } else {
        setCursorState('default');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const variants = {
    default: { 
      width: 20, 
      height: 20, 
      borderRadius: '50%', 
      backgroundColor: 'white',
      opacity: 1 
    },
    pointer: { 
      width: 60, 
      height: 60, 
      borderRadius: '50%', 
      backgroundColor: 'rgba(168, 85, 247, 0.5)', 
      border: '1px solid white',
      opacity: 1
    },
    text: { 
      width: 12, 
      height: 24, 
      borderRadius: '2px', 
      backgroundColor: 'cyan',
      opacity: 1
    },
    drag: { 
      width: 40, 
      height: 40, 
      borderRadius: '8px', 
      backgroundColor: 'white',
      opacity: 1
    },
  };

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[10000]"
      style={{
        x: mouseX,
        y: mouseY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      initial="default"
      animate={cursorState}
      variants={variants}
      transition={{ type: 'spring', ...springConfig }}
    />
  );
};
