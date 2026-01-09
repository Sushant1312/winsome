'use client';
import { useState } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function BlueprintHeader() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => setIsScrolled(latest > 100));

  return (
    <header className="fixed top-0 left-0 w-full z-[1001] pointer-events-none">
      {/* THE SHEET */}
      <motion.div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        initial={false}
        animate={{
          y: (isScrolled || isHovered) ? 0 : "-100%",
        }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
        className="w-full bg-white border-b border-black/5 shadow-2xl pointer-events-auto py-4 px-12 flex justify-between items-center"
      >
        <Link href="/" className="text-sm font-black uppercase tracking-tighter">WINSOME</Link>
        
        <div className="flex gap-12">
          {['Home', 'Portfolio', 'About', 'Contact'].map((item, i) => (
            <motion.div
              key={item}
              animate={{ opacity: (isScrolled || isHovered) ? 1 : 0, y: (isScrolled || isHovered) ? 0 : -20 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={`/${item.toLowerCase()}`} className="text-[10px] uppercase tracking-[0.3em] font-bold hover:italic transition-all">
                {item}
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* THE TAB (Trigger Arrow) */}
      <AnimatePresence>
        {!isScrolled && !isHovered && (
          <motion.div
            initial={{ y: -50 }}
            animate={{ y: 0 }}
            exit={{ y: -50 }}
            onMouseEnter={() => setIsHovered(true)}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-10 bg-black flex items-center justify-center cursor-pointer pointer-events-auto rounded-b-xl"
          >
            <motion.div animate={{ y: [0, 3, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              <svg width="12" height="12" viewBox="0 0 15 15" fill="none">
                <path d="M7.5 12L0 4.5L1.5 3L7.5 9L13.5 3L15 4.5L7.5 12Z" fill="white"/>
              </svg>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}