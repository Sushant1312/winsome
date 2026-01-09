'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Environment } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';
import { useScroll } from 'framer-motion';

function BoxTruss({ position, rotation, length, axis }) {
  const groupRef = useRef();
  const size = 1.0;
  const barThickness = 0.12;

  const segments = Math.ceil(length / 2);
  const chords = [];
  const diagonals = [];

  const corners = [
    [-size/2, -size/2], [size/2, -size/2], [size/2, size/2], [-size/2, size/2]
  ];

  corners.forEach(([x, y], i) => {
    const pos = axis === 'y' ? [x, 0, y] : axis === 'x' ? [0, y, x] : [x, y, 0];
    const scale = axis === 'y' ? [barThickness, length, barThickness] : 
                  axis === 'x' ? [length, barThickness, barThickness] : 
                  [barThickness, barThickness, length];
    chords.push(<mesh key={`chord-${i}`} position={pos} scale={scale} castShadow receiveShadow>
      <boxGeometry />
      <meshStandardMaterial color="#b0b5ba" metalness={0.85} roughness={0.25} />
    </mesh>);
  });

  for (let s = 0; s < segments; s++) {
    const segStart = (s / segments) * length - length/2;
    const segMid = segStart + (length / segments) / 2;
    const diagLen = Math.sqrt(size * size * 2);

    [1, -1].forEach((dir, idx) => {
      const pos = axis === 'y' ? [0, segMid, -size/2] : 
                  axis === 'x' ? [segMid, 0, -size/2] : 
                  [0, -size/2, segMid];
      const rot = axis === 'y' ? [0, 0, dir * Math.PI/4] : 
                  axis === 'x' ? [0, dir * Math.PI/4, 0] : 
                  [dir * Math.PI/4, 0, 0];
      diagonals.push(<mesh key={`front-${s}-${idx}`} position={pos} rotation={rot} scale={[barThickness * 0.8, diagLen, barThickness * 0.8]} castShadow receiveShadow>
        <boxGeometry />
        <meshStandardMaterial color="#b0b5ba" metalness={0.85} roughness={0.25} />
      </mesh>);
    });

    [1, -1].forEach((dir, idx) => {
      const pos = axis === 'y' ? [0, segMid, size/2] : 
                  axis === 'x' ? [segMid, 0, size/2] : 
                  [0, size/2, segMid];
      const rot = axis === 'y' ? [0, 0, dir * Math.PI/4] : 
                  axis === 'x' ? [0, dir * Math.PI/4, 0] : 
                  [dir * Math.PI/4, 0, 0];
      diagonals.push(<mesh key={`back-${s}-${idx}`} position={pos} rotation={rot} scale={[barThickness * 0.8, diagLen, barThickness * 0.8]} castShadow receiveShadow>
        <boxGeometry />
        <meshStandardMaterial color="#b0b5ba" metalness={0.85} roughness={0.25} />
      </mesh>);
    });

    [1, -1].forEach((dir, idx) => {
      const pos = axis === 'y' ? [-size/2, segMid, 0] : 
                  axis === 'x' ? [segMid, -size/2, 0] : 
                  [-size/2, 0, segMid];
      const rot = axis === 'y' ? [dir * Math.PI/4, 0, 0] : 
                  axis === 'x' ? [0, 0, dir * Math.PI/4] : 
                  [0, dir * Math.PI/4, 0];
      diagonals.push(<mesh key={`left-${s}-${idx}`} position={pos} rotation={rot} scale={[barThickness * 0.8, diagLen, barThickness * 0.8]} castShadow receiveShadow>
        <boxGeometry />
        <meshStandardMaterial color="#b0b5ba" metalness={0.85} roughness={0.25} />
      </mesh>);
    });

    [1, -1].forEach((dir, idx) => {
      const pos = axis === 'y' ? [size/2, segMid, 0] : 
                  axis === 'x' ? [segMid, size/2, 0] : 
                  [size/2, 0, segMid];
      const rot = axis === 'y' ? [dir * Math.PI/4, 0, 0] : 
                  axis === 'x' ? [0, 0, dir * Math.PI/4] : 
                  [0, dir * Math.PI/4, 0];
      diagonals.push(<mesh key={`right-${s}-${idx}`} position={pos} rotation={rot} scale={[barThickness * 0.8, diagLen, barThickness * 0.8]} castShadow receiveShadow>
        <boxGeometry />
        <meshStandardMaterial color="#b0b5ba" metalness={0.85} roughness={0.25} />
      </mesh>);
    });
  }

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {chords}
      {diagonals}
    </group>
  );
}

function StagePlatform() {
  return (
    <mesh position={[0, -4, 0]} scale={[16, 1.2, 16]} receiveShadow>
      <boxGeometry />
      <meshStandardMaterial color="#1a1a1a" metalness={0.1} roughness={0.85} />
    </mesh>
  );
}

function StageStructure({ scrollProgress }) {
  const groupRef = useRef();

  useFrame(() => {
    if (!groupRef.current) return;
    
    const scroll = scrollProgress.get();
    const rotationY = scroll * Math.PI * 2;
    const rotationX = Math.sin(scroll * Math.PI) * 0.1;
    
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      rotationY,
      0.05
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      rotationX,
      0.05
    );
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <StagePlatform />
      
      {/* Vertical Pillars */}
      <BoxTruss position={[-7.5, 0, -7.5]} rotation={[0, 0, 0]} length={8} axis="y" />
      <BoxTruss position={[7.5, 0, -7.5]} rotation={[0, 0, 0]} length={8} axis="y" />
      <BoxTruss position={[-7.5, 0, 7.5]} rotation={[0, 0, 0]} length={8} axis="y" />
      <BoxTruss position={[7.5, 0, 7.5]} rotation={[0, 0, 0]} length={8} axis="y" />
      
      {/* Horizontal Roof Beams */}
      <BoxTruss position={[0, 4, -7.5]} rotation={[0, 0, 0]} length={15} axis="x" />
      <BoxTruss position={[0, 4, 7.5]} rotation={[0, 0, 0]} length={15} axis="x" />
      <BoxTruss position={[-7.5, 4, 0]} rotation={[0, Math.PI/2, 0]} length={15} axis="x" />
      <BoxTruss position={[7.5, 4, 0]} rotation={[0, Math.PI/2, 0]} length={15} axis="x" />
      
      {/* Corner Connectors - Small box truss cubes */}
      <BoxTruss position={[-7.5, 4, -7.5]} rotation={[0, 0, 0]} length={1.2} axis="y" />
      <BoxTruss position={[7.5, 4, -7.5]} rotation={[0, 0, 0]} length={1.2} axis="y" />
      <BoxTruss position={[-7.5, 4, 7.5]} rotation={[0, 0, 0]} length={1.2} axis="y" />
      <BoxTruss position={[7.5, 4, 7.5]} rotation={[0, 0, 0]} length={1.2} axis="y" />
    </group>
  );
}

export default function Scene() {
  const { scrollYProgress } = useScroll();
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;

  return (
    <div className="fixed inset-0 z-[5] pointer-events-none">
      <Canvas dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }} shadows>
        <PerspectiveCamera makeDefault position={[0, 0, isMobile ? 36 : 24]} fov={isMobile ? 45 : 50} />
        
        <ambientLight intensity={0.6} />
        <directionalLight position={[0, 20, 8]} intensity={2.5} color="#ffffff" castShadow shadow-mapSize={[1024, 1024]} />
        <directionalLight position={[5, -3, 5]} intensity={0.8} color="#ffffff" />
        <spotLight position={[0, 18, 0]} angle={0.6} penumbra={1} intensity={1.2} color="#ffffff" />

        <StageStructure scrollProgress={scrollYProgress} />

        <fog attach="fog" args={['#ffffff', 20, 50]} />
        <Environment preset="night" />
      </Canvas>
    </div>
  );
}
