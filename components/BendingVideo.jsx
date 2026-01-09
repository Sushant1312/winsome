'use client';

import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useVideoTexture, PerspectiveCamera } from '@react-three/drei';
import { useScroll, useTransform, useSpring } from 'framer-motion';
import * as THREE from 'three';

function CurvedVideoMesh() {
  const meshRef = useRef();
  
  const texture = useVideoTexture("/videos/stage-lighting.mp4", {
    unsuspended: 'canplay',
    muted: true,
    loop: true,
  });
  
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 40, damping: 20 });

  // Start small in bottom-left, flow to full screen
  const scale = useTransform(smoothProgress, [0.60, 0.65, 0.75, 0.90, 0.95], [3, 3, 25, 25, 0]);
  const posX = useTransform(smoothProgress, [0.60, 0.65, 0.75], [-8, -8, 0]);
  const posY = useTransform(smoothProgress, [0.60, 0.65, 0.75], [-4, -4, 0]);
  const opacity = useTransform(smoothProgress, [0.60, 0.63, 0.90, 0.95], [0, 1, 1, 0]);
  const borderRadius = useTransform(smoothProgress, [0.60, 0.65, 0.75], [50, 50, 0]);

  useFrame(() => {
    if (!meshRef.current) return;
    
    const p = smoothProgress.get();
    const video = texture.image;

    meshRef.current.scale.setScalar(scale.get());
    meshRef.current.position.x = posX.get();
    meshRef.current.position.y = posY.get();
    meshRef.current.material.opacity = opacity.get();

    // Play when flowing to full screen (0.65 to 0.90)
    if (p >= 0.65 && p <= 0.90) {
      if (video.paused) {
        video.play().catch(e => {});
      }
    } else {
      if (!video.paused) {
        video.pause();
      }
    }

    // Flowing rotation effect
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, p < 0.75 ? -0.3 : 0, 0.05);
  });

  return (
    <>
      <mesh ref={meshRef}>
        <cylinderGeometry args={[5, 5, 3, 64, 1, true, 0, 3]} />
        <meshBasicMaterial map={texture} side={THREE.DoubleSide} transparent />
      </mesh>
      
      {/* 3D Glass Frame Effect when small */}
      {smoothProgress.get() < 0.75 && (
        <mesh position={[posX.get(), posY.get(), 0.1]} scale={scale.get()}>
          <planeGeometry args={[1, 0.6]} />
          <meshBasicMaterial 
            transparent 
            opacity={0.2} 
            color="#ffffff"
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </>
  );
}

export default function BendingVideo() {
  return (
    <div className="fixed inset-0 z-50 pointer-events-none w-screen h-screen">
      <Canvas dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />
        <ambientLight intensity={1} />
        <CurvedVideoMesh />
      </Canvas>
    </div>
  );
}