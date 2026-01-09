import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const KeyServices = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef(null);

  const content = [
    {
      title: "Television Shows",
      description: "Broadcast productions, talk shows, and drama series designed for the screen",
      image: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
    },
    {
      title: "Theatre Shows",
      description: "Broadway stages, regional theatre, and live performance environments",
      image: "https://images.unsplash.com/photo-1503095396549-807759245b35?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
    },
    {
      title: "Cultural Shows",
      description: "Festivals, exhibitions, and immersive cultural experiences",
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
    },
    {
      title: "Live Shows",
      description: "Concerts, awards ceremonies, and large-scale entertainment events",
      image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
    }
  ];

  const isTextLeft = activeIndex % 2 === 0;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % content.length);
    }, 3800);
    return () => clearInterval(interval);
  }, [isInView, content.length]);

  const TextBlock = () => (
    <div className={`w-full md:w-[45%] h-full flex flex-col justify-center px-8 md:px-16 ${isTextLeft ? 'md:text-left' : 'md:text-right'}`}>
      <h2 className="text-3xl md:text-4xl font-semibold text-white mb-12 tracking-tight">
        What We Create
      </h2>
      
      <div className="relative h-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute w-full"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 tracking-tight">
              {content[activeIndex].title}
            </h3>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-md">
              {content[activeIndex].description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );

  const ImageBlock = () => (
    <div className="w-full md:w-[55%] h-[50vh] md:h-full flex items-center justify-center px-6 md:px-16">
      <div className="relative w-full h-full overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <motion.div
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: `url(${content[activeIndex].image})`,
                filter: 'grayscale(0.15) contrast(1.05)'
              }}
              initial={{ clipPath: 'inset(0 0 100% 0)' }}
              animate={{ clipPath: 'inset(0 0 0% 0)' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );

  return (
    <section 
      ref={sectionRef}
      className="relative w-full h-auto md:h-[75vh] flex items-center py-16 md:py-20"
      style={{ backgroundColor: '#0B0E12' }}
    >
      {/* Desktop: Alternating Layout */}
      <div className="hidden md:flex w-full h-full items-center">
        {isTextLeft ? (
          <>
            <TextBlock />
            <ImageBlock />
          </>
        ) : (
          <>
            <ImageBlock />
            <TextBlock />
          </>
        )}
      </div>

      {/* Mobile: Vertical Stack with Alternating Order */}
      <div className="md:hidden flex flex-col w-full py-8">
        {activeIndex % 2 === 0 ? (
          <>
            <ImageBlock />
            <TextBlock />
          </>
        ) : (
          <>
            <TextBlock />
            <ImageBlock />
          </>
        )}
      </div>
    </section>
  );
};

export default KeyServices;
