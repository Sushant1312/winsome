'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const panels = [
  { id: "01", title: "Cinematic Canvases", sub: "Television", img: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=1200", dir: -1, clipPath: 'polygon(15% 0%, 85% 0%, 95% 10%, 95% 90%, 85% 100%, 15% 100%, 5% 90%, 5% 10%)', style: {} },
  { id: "02", title: "Spatial Narratives", sub: "Theatre", img: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=1200", dir: 1, clipPath: 'polygon(50% 0%, 90% 10%, 100% 50%, 90% 90%, 50% 100%, 10% 90%, 0% 50%, 10% 10%)', style: {} },
  { id: "03", title: "Heritage In Motion", sub: "Cultural", img: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1200", dir: -1, clipPath: 'polygon(25% 0%, 75% 0%, 100% 15%, 100% 85%, 75% 100%, 25% 100%, 0% 85%, 0% 15%)', style: {} },
  { id: "04", title: "Immersive Spectacle", sub: "Live Shows", img: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=1200", dir: 1, clipPath: 'polygon(30% 0%, 70% 0%, 85% 5%, 95% 15%, 100% 30%, 100% 70%, 95% 85%, 85% 95%, 70% 100%, 30% 100%, 15% 95%, 5% 85%, 0% 70%, 0% 30%, 5% 15%, 15% 5%)', style: {} }
];

const StagePanel = ({ data, index }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.8, 1], [data.dir * 120 + "%", data.dir * 20 + "%", "0%", data.dir * -20 + "%", data.dir * -120 + "%"]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.8, 1], [0.8, 0.95, 1.05, 0.95, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.5, 0.85, 1], [0, 1, 1, 1, 0]);
  const rotateY = useTransform(scrollYProgress, [0, 0.2, 0.5], [data.dir * 20, data.dir * 5, 0]);

  return (
    <div ref={ref} className="h-screen w-full flex items-center justify-center relative overflow-hidden">
      <motion.div 
        style={{ x, scale, opacity, rotateY }} 
        className="relative w-[50vw] h-[60vh] flex items-center justify-center"
        whileHover={{ scale: 1.08 }}
        transition={{ type: "spring", stiffness: 40, damping: 20, mass: 1 }}
      >
        
        {/* THE UNIQUE SHAPE MASK WITH 3D DEPTH */}
        <div 
          className="w-full h-full overflow-hidden relative"
          style={{ 
            clipPath: data.clipPath, 
            ...data.style,
            transform: 'perspective(1200px) rotateX(2deg) rotateY(0deg)',
            transformStyle: 'preserve-3d',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
            boxShadow: `
              0 20px 60px rgba(0, 0, 0, 0.3),
              0 10px 30px rgba(0, 0, 0, 0.2),
              inset 0 1px 0 rgba(255, 255, 255, 0.2),
              inset 0 -1px 0 rgba(0, 0, 0, 0.2)
            `,
            border: '1px solid rgba(255, 255, 255, 0.15)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden'
          }}
        >
          <motion.img 
            src={data.img} 
            alt={data.sub}
            loading={index > 1 ? "lazy" : "eager"}
            className="w-full h-full object-cover"
            style={{ 
              scale: useTransform(scrollYProgress, [0, 1], [1.2, 1])
            }}
          />
          
          {/* 3D Corner Highlights */}
          <div className="absolute top-0 left-0 w-20 h-20" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 100%)' }} />
          <div className="absolute top-0 right-0 w-20 h-20" style={{ background: 'linear-gradient(225deg, rgba(255,255,255,0.4) 0%, transparent 100%)' }} />
          <div className="absolute bottom-0 left-0 w-20 h-20" style={{ background: 'linear-gradient(45deg, rgba(0,0,0,0.3) 0%, transparent 100%)' }} />
          <div className="absolute bottom-0 right-0 w-20 h-20" style={{ background: 'linear-gradient(315deg, rgba(0,0,0,0.3) 0%, transparent 100%)' }} />
          
          {/* 3D Edge Depth */}
          <div className="absolute inset-0" style={{ boxShadow: 'inset 0 0 30px rgba(0,0,0,0.2)' }} />
        </div>

        {/* VERTICAL TYPOGRAPHY */}
        <div className={`absolute ${data.dir === -1 ? '-right-20' : '-left-20'} top-1/2 -translate-y-1/2`}>
          <h3 className="text-8xl md:text-[10vw] font-black uppercase tracking-tighter text-white/10 select-none vertical-text">
            {data.title}
          </h3>
        </div>

        <div className="absolute bottom-10 left-10 text-white z-10">
          <span className="text-xs font-serif italic text-cyan-400 mb-2 block">{data.id}</span>
          <h4 className="text-3xl font-bold uppercase">{data.sub}</h4>
        </div>
      </motion.div>
      
      <style jsx>{`
        .vertical-text { 
          writing-mode: vertical-rl; 
          text-orientation: mixed; 
        }
      `}</style>
    </div>
  );
};

export default function StageShift() {
  return (
    <div className="relative z-10">
      {panels.map((p, i) => (
        <StagePanel key={i} data={p} index={i} />
      ))}
    </div>
  );
}