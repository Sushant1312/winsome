'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect } from 'react';

export default function VideoReveal() {
  const ref = useRef(null);
  const videoRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.25"]
  });

  // Start small on left, flow to center with margins and hold
  const width = useTransform(scrollYProgress, [0, 0.15, 0.4, 0.7, 1], ["20vw", "20vw", "85vw", "85vw", "85vw"]);
  const height = useTransform(scrollYProgress, [0, 0.15, 0.4, 0.7, 1], ["25vh", "25vh", "70vh", "70vh", "70vh"]);
  const x = useTransform(scrollYProgress, [0, 0.15, 0.4], ["0%", "0%", "50%"]);
  const translateX = useTransform(scrollYProgress, [0, 0.15, 0.4], ["0%", "0%", "-50%"]);
  const borderRadius = useTransform(scrollYProgress, [0.15, 0.4], ["30px", "20px"]);
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.8, 1], [0, 1, 1, 0]);
  const blur = useTransform(scrollYProgress, [0.15, 0.3, 0.4], ["10px", "5px", "0px"]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <section ref={ref} className="relative h-[200vh] w-full z-50">
      <div className="sticky top-0 h-screen w-full flex items-center justify-start overflow-hidden">
        <motion.div
          style={{ 
            width, 
            height, 
            left: x,
            x: translateX,
            borderRadius,
            opacity,
            filter: `blur(${blur})`
          }}
          className="absolute ml-10"
        >
          {/* Water Flow Effect */}
          <div 
            className="absolute inset-0 pointer-events-none overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(100,200,255,0.15) 0%, rgba(50,150,255,0.08) 100%)',
              backdropFilter: 'blur(8px)',
              boxShadow: `
                0 20px 60px rgba(0, 100, 200, 0.3),
                inset 0 2px 4px rgba(255, 255, 255, 0.3),
                inset 0 -2px 4px rgba(0, 0, 0, 0.2)
              `,
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: 'inherit'
            }}
          >
            <motion.div
              className="absolute inset-0"
              animate={{
                background: [
                  'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3) 0%, transparent 50%)',
                  'radial-gradient(circle at 70% 70%, rgba(255,255,255,0.3) 0%, transparent 50%)',
                  'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3) 0%, transparent 50%)'
                ]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
          
          <video
            ref={videoRef}
            src="/stage-lighting.mp4"
            className="w-full h-full object-cover"
            style={{ borderRadius: 'inherit', opacity: 0.9 }}
            autoPlay
            muted
            loop
            playsInline
          />
          
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)',
              borderRadius: 'inherit'
            }}
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
