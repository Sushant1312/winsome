'use client';
import { motion, useSpring } from 'framer-motion';
import { useEffect } from 'react';

export default function Cursor() {
  const mouseX = useSpring(0, { stiffness: 600, damping: 35 });
  const mouseY = useSpring(0, { stiffness: 600, damping: 35 });

  useEffect(() => {
    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="fixed top-0 left-0 w-5 h-5 bg-black rounded-full pointer-events-none z-[9999] hidden md:block mix-blend-difference"
      style={{ x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%' }}
    />
  );
}