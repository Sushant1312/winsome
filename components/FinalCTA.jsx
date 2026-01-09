'use client';
import { motion, useSpring, useMotionValue, useMotionTemplate } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import Magnetic from './Magnetic';

export default function CTA() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Smooth mouse for the spotlight effect
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const background = useMotionTemplate`radial-gradient(600px circle at ${smoothX}px ${smoothY}px, rgba(0, 255, 255, 0.05), transparent 80%)`;

  useEffect(() => {
    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      
      {/* 1. ATMOSPHERIC SPOTLIGHT */}
      <motion.div 
        className="pointer-events-none fixed inset-0 z-10"
        style={{ background }}
      />

      {/* 2. THE TEXT: Staggered Entrance */}
      <div className="z-20 text-center px-6 max-w-4xl" style={{ perspective: '1200px' }}>
        <h2 className="text-[8vw] font-bold tracking-tighter leading-none mb-8 whitespace-nowrap text-white" style={{ transformStyle: 'preserve-3d' }}>
          {"The Next Act?".split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 50, z: -100, rotateX: 45, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, z: 0, rotateX: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.8, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </h2>

        <motion.p 
          initial={{ opacity: 0, filter: 'blur(15px)' }}
          whileInView={{ opacity: 1, filter: 'blur(0px)' }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="text-lg md:text-xl font-light text-gray-300 leading-relaxed mb-12"
        >
          The stage is silent, waiting for your <span className="italic font-serif text-white">story</span>. 
          From the first sketch to the final spotlight, let's craft an 
          <span className="italic font-serif text-white"> atmosphere</span> that lingers long after the curtains close.
        </motion.p>

        {/* 3. MAGNETIC BUTTON */}
        <Magnetic>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            className="group relative px-20 py-8 bg-white text-black rounded-full overflow-hidden"
          >
            <span className="relative z-10 text-[10px] uppercase tracking-[0.4em] font-bold group-hover:text-white transition-colors duration-500">
              Step Into the Light
            </span>
            {/* Liquid Fill Effect */}
            <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.76, 0, 0.24, 1)]" />
          </motion.button>
        </Magnetic>
      </div>

      {/* 4. FOOTER METADATA */}
      <div className="absolute bottom-10 w-full px-10 flex justify-between text-[8px] md:text-[10px] uppercase tracking-[0.3em] text-gray-400 font-medium">
         <div>STUDIO STATUS // ONLINE & ACCEPTING COMMISSIONS</div>
         <div className="hidden md:block">MUMBAI, INDIA // AVAILABLE GLOBALLY</div>
         <div>©2026 WINSOME DESIGNS // ALL RIGHTS MANIFESTED</div>
      </div>
    </section>
  );
}