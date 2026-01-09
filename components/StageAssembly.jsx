'use client';
import Scene from './Scene';
import Philosophy from './Philosophy';
import { motion } from 'framer-motion';

export default function StageAssembly() {
  return (
    <section className="relative h-screen w-full bg-gradient-to-b from-[#0B0E14] via-[#0a0d12] to-[#0B0E14] overflow-hidden">
      {/* Stage 3D Background */}
      <div className="absolute inset-0">
        <Scene />
      </div>

      {/* Philosophy Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <Philosophy />
      </div>

      {/* Subtle vignette for depth */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/20 pointer-events-none" />

      {/* Clarity anchor */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1.5 }}
        viewport={{ once: true }}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20"
      >
        <p className="text-[9px] uppercase tracking-[0.4em] text-gray-600 font-medium">
          Stage • Set • Spatial Design
        </p>
      </motion.div>
    </section>
  );
}
