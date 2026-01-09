'use client';
import Layout from '../components/Layout';
import { motion, useScroll, useTransform } from 'framer-motion'; 
import { useRef } from 'react';

// Components
import StageAssembly from '../components/StageAssembly';
import Hero from '../components/Hero';
import StageShift from '../components/StageShift';
import VideoReveal from '../components/VideoReveal'; 
import FinalCTA from '../components/FinalCTA';

const StickySection = ({ children, height = "160vh", zIndex = "z-10" }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.25], [0.96, 1]);
  const y = useTransform(scrollYProgress, [0, 0.25], [40, 0]);
  
  return (
    <section ref={ref} className={`relative w-full ${zIndex}`} style={{ height }}>
      <motion.div style={{ scale, y }} className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        {children}
      </motion.div>
    </section>
  );
};

export default function Home() {
  const { scrollYProgress } = useScroll();

  const bgColor = useTransform(
    scrollYProgress,
    [0.1, 0.15],
    ["#F7F7F4", "#0B0E14"]
  );

  const flashOpacity = useTransform(scrollYProgress, [0.58, 0.6, 0.62], [0, 0, 0]);

  return (
    <Layout>
      <motion.div style={{ backgroundColor: bgColor }} className="fixed inset-0 z-0 transition-colors" />
      
      <motion.div 
        style={{ opacity: flashOpacity }} 
        className="fixed inset-0 z-[100] bg-white pointer-events-none" 
      />

      {/* 01. HERO */}
      <section className="relative h-[200vh] z-20">
        <div className="sticky top-0 h-screen w-full">
          <Hero />
        </div>
      </section>

      {/* 02. STAGE ASSEMBLY WITH PHILOSOPHY */}
      <StageAssembly />

      {/* 03. STAGE SHIFT */}
      <div className="relative z-30 py-40">
         <div className="text-center mb-32">
            <p className="text-sm uppercase tracking-[0.5em] text-white font-bold" style={{ textShadow: '0 0 20px rgba(255, 255, 255, 0.5)' }}>Our Pillars</p>
         </div>
         <StageShift />
      </div>

      {/* 04. VIDEO REVEAL */}
      <VideoReveal />

      {/* 05. CLOSING CTA */}
      <StickySection height="120vh" zIndex="z-50">
        <FinalCTA />
      </StickySection>

    </Layout>
  );
}
