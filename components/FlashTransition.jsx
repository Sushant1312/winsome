'use client';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function FlashTransition() {
  const { scrollYProgress } = useScroll();
  
  // Trigger flash at 70% scroll (Transition to Portfolio)
  const opacity = useTransform(scrollYProgress, [0.68, 0.7, 0.72], [0, 1, 0]);

  return (
    <motion.div 
      style={{ opacity }}
      className="fixed inset-0 z-[9999] bg-white pointer-events-none"
    />
  );
}