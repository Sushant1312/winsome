'use client';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

function MagneticLetter({ children, index }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const letterRef = useRef(null);

  const springX = useSpring(0, { stiffness: 150, damping: 15 });
  const springY = useSpring(0, { stiffness: 150, damping: 15 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (letterRef.current) {
        const rect = letterRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const distance = Math.sqrt(
          Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
        );
        
        if (distance < 200) {
          const deltaX = (e.clientX - centerX) * 0.2;
          const deltaY = (e.clientY - centerY) * 0.2;
          
          springX.set(deltaX);
          springY.set(deltaY);
        } else {
          springX.set(0);
          springY.set(0);
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [springX, springY]);

  return (
    <motion.span
      ref={letterRef}
      className="inline-block cursor-pointer"
      style={{
        x: springX,
        y: springY
      }}
    >
      {children}
    </motion.span>
  );
}

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const videoRef = useRef(null);

  // Fly-Through: Smoother exponential scale to 60x
  const textScale = useTransform(scrollYProgress, [0, 0.5], [1, 60]);
  const maskOpacity = useTransform(scrollYProgress, [0.4, 0.5], [1, 0]);
  
  // Video transformations with smoother easing
  const videoScale = useTransform(scrollYProgress, [0, 0.5], [1.1, 1.0]);
  const videoGrayscale = useTransform(scrollYProgress, [0, 0.5], [0, 0]);
  
  const motionBlur = useTransform(scrollYProgress, [0, 0.5], [0, 8]);
  const inkBleedScale = useTransform(scrollYProgress, [0.45, 0.55], [0, 150]);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {});
      
      // Loop only first 3 seconds
      const handleTimeUpdate = () => {
        if (video.currentTime >= 3) {
          video.currentTime = 0;
        }
      };
      
      video.addEventListener('timeupdate', handleTimeUpdate);
      return () => video.removeEventListener('timeupdate', handleTimeUpdate);
    }
  }, []);

  const letters = "WINSOME".split("");

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#F7F7F4]">
      
      {/* Film Grain Overlay */}
      <div 
        className="absolute inset-0 z-50 pointer-events-none opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.4'/%3E%3C/svg%3E")`,
          mixBlendMode: 'multiply'
        }}
      />

      {/* Dynamic Blueprint Grid */}
      <motion.div 
        className="absolute inset-0 z-25 pointer-events-none"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(0,0,0,0.03) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(0,0,0,0.03) 40px)',
          x: useTransform(scrollYProgress, [0, 1], [0, -20]),
          y: useTransform(scrollYProgress, [0, 1], [0, -20])
        }}
      />
      
      {/* Stage Video Layer */}
      <div className="absolute inset-0 z-10">
        <video 
          ref={videoRef}
          muted 
          playsInline
          autoPlay
          className="w-full h-full object-cover"
          style={{ 
            filter: `brightness(1.8) contrast(1.3) saturate(1.3)`
          }}
          src="/stage-lighting.mp4"
        />
      </div>

      {/* Ink Bleed Transition */}
      <motion.div
        className="absolute inset-0 z-20 bg-[#0B0E14]"
        style={{
          clipPath: useTransform(inkBleedScale, (v) => `circle(${v}% at 50% 50%)`)
        }}
      />

      {/* Text Mask Layer */}
      <motion.div 
        className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-white"
        style={{ 
          scale: textScale,
          opacity: maskOpacity,
          mixBlendMode: 'screen',
          filter: useTransform(motionBlur, (v) => `blur(${v}px)`),
          transform: 'translateZ(0)',
          backfaceVisibility: 'hidden'
        }}
      >
        <div className="flex flex-col items-center justify-center text-center pointer-events-none">
          <motion.p 
            className="uppercase text-[10px] tracking-[0.5em] text-black mb-8 font-bold"
            initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.3, duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          >
            Winsome Designs • Tactile Blueprint
          </motion.p>

<h1
  style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 700 }}
  className="text-[14vw] tracking-[0.06em] leading-none text-black uppercase"
>
       {letters.map((letter, index) => (
              <motion.span
                key={index}
                className="inline-block"
                initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ 
                  delay: 0.5 + index * 0.05, 
                  duration: 0.9, 
                  ease: [0.25, 0.1, 0.25, 1] 
                }}
              >
                <MagneticLetter index={index}>
                  {letter}
                </MagneticLetter>
              </motion.span>
            ))}
          </h1>

          <motion.p 
            className="text-sm italic font-serif text-black mt-6"
            initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.9, duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          >
            From Blueprint to Execution
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
}