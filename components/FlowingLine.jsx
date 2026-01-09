'use client';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export default function FlowingLine() {
  const { scrollYProgress } = useScroll();
  const pathLength = useSpring(scrollYProgress, { stiffness: 40, damping: 20 });
  
  // ONLY show the line between 30% and 90% of the scroll
  const lineOpacity = useTransform(scrollYProgress, [0.3, 0.4, 0.9, 0.95], [0, 1, 1, 0]);
  const yOffset = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div className="fixed inset-0 z-[15] pointer-events-none">
      <svg className="w-full h-full" viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <motion.path
          d="M 1100 100 Q 500 300 200 500 T 800 800 T -100 1100"
          fill="none"
          stroke="#4F46E5"
          strokeWidth="3"
          strokeLinecap="round"
          style={{ 
            pathLength,
            translateY: yOffset,
            opacity: lineOpacity // This hides it at the start
          }}
        />
      </svg>
    </div>
  );
}