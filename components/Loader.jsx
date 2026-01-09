'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let currentProgress = 0;
    const increment = () => {
      currentProgress += Math.random() * 15;
      if (currentProgress >= 100) {
        setProgress(100);
        setTimeout(() => setIsVisible(false), 800);
      } else {
        setProgress(Math.min(currentProgress, 100));
        setTimeout(increment, Math.random() * 100 + 50);
      }
    };
    increment();
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[10000] bg-[#111] flex flex-col items-center justify-center text-white"
        >
          <div className="overflow-hidden mb-4">
            <motion.h2 
              initial={{ y: 50 }} 
              animate={{ y: 0 }} 
              className="text-xs uppercase tracking-[1em] font-light"
            >
              Winsome Designs
            </motion.h2>
          </div>
          <div className="w-48 h-[1px] bg-white/10 relative overflow-hidden">
            <motion.div 
              className="absolute inset-0 bg-white" 
              style={{ scaleX: progress / 100, transformOrigin: 'left' }} 
            />
          </div>
          <div className="mt-4 font-mono text-[10px] opacity-40 tracking-widest">
            {Math.floor(progress)}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}