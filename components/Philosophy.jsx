'use client';
import { motion } from 'framer-motion';
import { useRef } from 'react';

const Philosophy = () => {
  const word = "Intangible.";

  // Animation variants for the letters
  const letterVariants = {
    initial: { opacity: 0, filter: 'blur(30px)', y: 30, scale: 1.2, z: -150, rotateX: 30 },
    animate: (i) => ({
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      scale: 1,
      z: 0,
      rotateX: 0,
      transition: {
        duration: 1,
        delay: i * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }
    })
  };

  return (
    <section className="relative w-full py-32 px-6 z-30" style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}>
      <div className="max-w-6xl mx-auto text-center">
        
        {/* UNIQUE ANIMATION 1: The Materializing Title */}
        <div className="mb-24">
          <motion.p 
            initial={{ opacity: 0, z: -200, scale: 0.5 }}
            whileInView={{ opacity: 0.5, z: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: false, amount: 0.5 }}
            className="text-[10px] uppercase tracking-[0.8em] text-gray-400 mb-8"
            style={{ transformStyle: 'preserve-3d' }}
          >
            Our Spirit
          </motion.p>
          
          <motion.h2 
            initial={{ opacity: 0, z: -300, rotateX: 45 }}
            whileInView={{ opacity: 1, z: 0, rotateX: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            viewport={{ once: false, amount: 0.5 }}
            className="text-6xl md:text-8xl font-bold tracking-tight text-white leading-none mb-16 pb-8 border-b-2 border-cyan-400/30" 
            style={{ 
              textShadow: '0 0 20px rgba(0, 255, 255, 0.3)',
              transformStyle: 'preserve-3d',
              perspective: '1000px'
            }}
          >
            Sculpting the <br />
            <span className="flex justify-center flex-wrap mt-4">
              {word.split("").map((char, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={letterVariants}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: false, amount: 0.5 }}
                  className="inline-block italic font-serif text-cyan-400"
                  style={{ 
                    textShadow: '0 0 15px rgba(0, 255, 255, 0.5)',
                    transformStyle: 'preserve-3d'
                  }}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </span>
          </motion.h2>
        </div>

        {/* UNIQUE ANIMATION 2: The Sliding Stage Flats (Cards) */}
        <div className="grid md:grid-cols-2 gap-10">
          
          {/* Left Card: Slides from Left with Rotation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 100, z: -200, rotateY: -25 }}
            whileInView={{ opacity: 1, scale: 1, y: 0, z: 0, rotateY: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: false, amount: 0.3 }}
            style={{ 
              clipPath: 'polygon(0 0, 100% 10%, 100% 100%, 0 90%)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), 0 0 20px rgba(0, 255, 255, 0.2)',
              transformStyle: 'preserve-3d'
            }}
            className="p-12 bg-gray-900/95 border border-cyan-400/30 text-left hover:bg-gray-900 hover:border-cyan-400/50 transition-all"
          >
            <p className="text-[10px] uppercase tracking-[0.4em] text-cyan-400 mb-6 font-bold">The Vision</p>
            <p className="text-xl md:text-2xl font-light leading-relaxed text-white italic">
              "To transform every space into a sanctuary of narrative, where the environment is as vital as the performance."
            </p>
          </motion.div>

          {/* Right Card: Slides from Right with Rotation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 100, z: -200, rotateY: 25 }}
            whileInView={{ opacity: 1, scale: 1, y: 0, z: 0, rotateY: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            viewport={{ once: false, amount: 0.3 }}
            style={{ 
              clipPath: 'polygon(0 10%, 100% 0, 100% 90%, 0 100%)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), 0 0 20px rgba(0, 255, 255, 0.2)',
              transformStyle: 'preserve-3d'
            }}
            className="p-12 bg-gray-900/95 border border-cyan-400/30 text-left hover:bg-gray-900 hover:border-cyan-400/50 transition-all"
          >
            <p className="text-[10px] uppercase tracking-[0.4em] text-cyan-400 mb-6 font-bold">The Craft</p>
            <p className="text-xl md:text-2xl font-light leading-relaxed text-white italic">
              "Manifesting complex themes into physical wonders. We curate the moment where the dream meets the eye."
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Philosophy;