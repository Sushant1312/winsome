import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ImageReveal = () => {
  const containerRef = useRef(null);
  const mobileContainerRef = useRef(null);
  const [windowWidth, setWindowWidth] = useState(1200);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const { scrollYProgress: mobileScrollYProgress } = useScroll({
    target: mobileContainerRef,
    offset: ["start end", "end start"]
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setWindowWidth(window.innerWidth);
      const handleResize = () => setWindowWidth(window.innerWidth);
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  const images = [
    "https://images.unsplash.com/photo-1507924538820-ede94a04019d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  ];

  // Desktop animations - faster speed
  const image1X = useTransform(scrollYProgress, [0, 0.12], [0, 0]);
  const image2X = useTransform(scrollYProgress, [0.04, 0.25], [0, windowWidth * 0.25]);
  const image3X = useTransform(scrollYProgress, [0.12, 0.38], [0, windowWidth * 0.5]);
  const image4X = useTransform(scrollYProgress, [0.2, 0.5], [0, windowWidth * 0.75]);

  const image1Opacity = useTransform(scrollYProgress, [0, 0.12], [0.9, 1]);
  const image2Opacity = useTransform(scrollYProgress, [0.04, 0.25], [0.9, 1]);
  const image3Opacity = useTransform(scrollYProgress, [0.12, 0.38], [0.9, 1]);
  const image4Opacity = useTransform(scrollYProgress, [0.2, 0.5], [0.9, 1]);

  const transforms = [
    { x: image1X, opacity: image1Opacity },
    { x: image2X, opacity: image2Opacity },
    { x: image3X, opacity: image3Opacity },
    { x: image4X, opacity: image4Opacity }
  ];

  // Mobile animations - 2x2 grid movement - faster speed
  const mobileImage1X = useTransform(mobileScrollYProgress, [0, 0.15], [0, 0]);
  const mobileImage1Y = useTransform(mobileScrollYProgress, [0, 0.15], [0, 0]);
  
  const mobileImage2X = useTransform(mobileScrollYProgress, [0.08, 0.32], [0, windowWidth * 0.5]);
  const mobileImage2Y = useTransform(mobileScrollYProgress, [0.08, 0.32], [0, 0]);
  
  const mobileHalfHeight = windowWidth * 0.7;
  
  const mobileImage3X = useTransform(mobileScrollYProgress, [0.24, 0.5], [0, 0]);
  const mobileImage3Y = useTransform(mobileScrollYProgress, [0.24, 0.5], [0, mobileHalfHeight]);
  
  const mobileImage4X = useTransform(mobileScrollYProgress, [0.4, 0.65], [0, windowWidth * 0.5]);
  const mobileImage4Y = useTransform(mobileScrollYProgress, [0.4, 0.65], [0, mobileHalfHeight]);

  const mobileImage1Opacity = useTransform(mobileScrollYProgress, [0, 0.15], [0.9, 1]);
  const mobileImage2Opacity = useTransform(mobileScrollYProgress, [0.08, 0.32], [0.9, 1]);
  const mobileImage3Opacity = useTransform(mobileScrollYProgress, [0.24, 0.5], [0.9, 1]);
  const mobileImage4Opacity = useTransform(mobileScrollYProgress, [0.4, 0.65], [0.9, 1]);

  const mobileTransforms = [
    { x: mobileImage1X, y: mobileImage1Y, opacity: mobileImage1Opacity },
    { x: mobileImage2X, y: mobileImage2Y, opacity: mobileImage2Opacity },
    { x: mobileImage3X, y: mobileImage3Y, opacity: mobileImage3Opacity },
    { x: mobileImage4X, y: mobileImage4Y, opacity: mobileImage4Opacity }
  ];

  const contentOpacity = useTransform(scrollYProgress, [0.85, 1], [1, 0.4]);

  return (
    <section className="relative bg-black py-16">
      {/* Desktop Layout */}
      <motion.div 
        ref={containerRef}
        className="hidden md:block relative w-screen"
        style={{ height: '70vh', opacity: contentOpacity }}
      >
        <div className="w-screen" style={{ height: '70vh' }}>
          {images.map((image, index) => (
            <motion.div
              key={index}
              className="absolute top-0 overflow-hidden"
              style={{
                left: 0,
                width: '25vw',
                height: '70vh',
                x: transforms[index].x,
                opacity: transforms[index].opacity,
                zIndex: images.length - index
              }}
            >
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{ 
                  backgroundImage: `url(${image})`,
                  objectFit: 'cover'
                }}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Mobile Layout */}
      <div 
        ref={mobileContainerRef}
        className="md:hidden relative w-screen"
        style={{ height: '140vw' }}
      >
        <div className="relative w-screen" style={{ height: '140vw' }}>
          {images.map((image, index) => (
            <motion.div
              key={index}
              className="absolute overflow-hidden"
              style={{
                left: 0,
                top: 0,
                width: '50vw',
                height: '70vw',
                x: mobileTransforms[index].x,
                y: mobileTransforms[index].y,
                opacity: mobileTransforms[index].opacity,
                zIndex: images.length - index
              }}
            >
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{ 
                  backgroundImage: `url(${image})`,
                  objectFit: 'cover'
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageReveal;