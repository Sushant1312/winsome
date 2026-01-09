'use client';
import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import Scene from './Scene';
import Cursor from './Cursor';
import Loader from './Loader';
import Header from './Header';

export default function Layout({ children }) {
  useEffect(() => {
    // Lenis Smooth Scroll Setup
    const lenis = new Lenis({ 
      duration: 1.6, 
      smoothWheel: true,
      wheelMultiplier: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Buttery easing
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    
    return () => lenis.destroy();
  }, []);

  return (
    <>
      <Loader />
      <div className="grain-overlay" />
      <Cursor />
      
      {/* 3D Scene - Fixed Background Layer */}
      <Scene />

      {/* 
        HEADER: Placed outside <main> so its fixed positioning 
        and hover triggers are always on top.
      */}
      <Header />

      {/* 
        MAIN WRAPPER: pointer-events-none allows the mouse to ripple the 3D Scene.
        z-10 ensures it is above the Scene (z-5) but below the Cursor/Header.
      */}
      <main className="relative z-10 pointer-events-none">
        {children}
      </main>

      <style jsx global>{`
        /* Google Fonts Import - Syne (Bold) for headlines, Italiana for italic accents */
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Italiana&family=Playfair+Display:ital,wght@0,700;1,700&display=swap');

        /* Global CSS reset for interaction */
        .pointer-events-auto, 
        button, a, h1, h2, h3, h4, p, span, input, li {
          pointer-events: auto !important;
        }

        /* Prevent standard scrollbar from looking ugly */
        ::-webkit-scrollbar {
          width: 0px;
        }

        .grain-overlay {
          position: fixed;
          inset: -100%;
          background-image: url('https://grainy-gradients.vercel.app/noise.svg');
          opacity: 0.03;
          pointer-events: none;
          z-index: 9999;
          mix-blend-mode: multiply;
        }
      `}</style>
    </>
  );
}