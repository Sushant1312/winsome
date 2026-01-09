'use client';
import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

export default function WaterDropTransition() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });
  const [shouldAnimate, setShouldAnimate] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        setShouldAnimate(true);
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  return (
    <div ref={ref} className="absolute bottom-0 left-0 w-full h-[50vh] pointer-events-none overflow-hidden">
      {shouldAnimate && (
        <>
          {/* Water Drop */}
          <motion.div
            initial={{ y: 0, opacity: 0 }}
            animate={{ y: 150, opacity: [0, 1, 1, 0] }}
            transition={{
              duration: 0.8,
              ease: [0.4, 0, 0.2, 1],
              opacity: { times: [0, 0.2, 0.7, 1] }
            }}
            className="absolute left-1/2 top-0 -translate-x-1/2 w-8 h-10 bg-[#0B0E14] z-[25]"
            style={{
              borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
              filter: 'blur(0.5px)',
            }}
          />

          {/* Radial Spread */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 200 }}
            transition={{
              delay: 0.7,
              duration: 1.8,
              ease: [0.16, 1, 0.3, 1]
            }}
            className="absolute top-[150px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#0B0E14] z-[20]"
            style={{
              filter: 'blur(120px)',
            }}
          />
        </>
      )}
    </div>
  );
}
