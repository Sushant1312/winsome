'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';

const items = [
  { title: "Television", color: "rgba(0, 255, 255, 0.2)" },
  { title: "Theatre", color: "rgba(255, 165, 0, 0.2)" },
  { title: "Cultural", color: "rgba(255, 255, 255, 0.2)" },
  { title: "Live Shows", color: "rgba(255, 0, 255, 0.2)" }
];

export default function Capabilities() {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="w-full max-w-6xl">
      {items.map((item, i) => (
        <div 
          key={i}
          onMouseEnter={() => setHovered(item.color)}
          onMouseLeave={() => setHovered(null)}
          className="group relative border-b border-white/10 py-12 cursor-pointer transition-all hover:pl-8"
        >
          {/* THE SPOTLIGHT EFFECT */}
          {hovered === item.color && (
            <motion.div 
              layoutId="spotlight"
              className="absolute inset-0 z-0 pointer-events-none"
              style={{ background: `radial-gradient(circle at 50% 50%, ${item.color} 0%, transparent 70%)` }}
            />
          )}
          
          <h3 className="relative z-10 text-5xl md:text-8xl font-bold uppercase tracking-tighter text-white/20 group-hover:text-white transition-colors duration-500">
            {item.title}
          </h3>
        </div>
      ))}
    </div>
  );
}