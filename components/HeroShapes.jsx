'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshTransmissionMaterial, PerspectiveCamera, Environment } from '@react-three/drei';
import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';

function ModularStageBuild({ mousePosition }) {
  const groupRef = useRef();
  const trussRef = useRef();
  const flatRef = useRef();
  const podiumRef = useRef();
  const beamRef = useRef();

  const pieces = [
    { ref: trussRef, scattered: [2, 3, -2], assembled: [0, 1.5, 0], rotation: [0, 0, 0] },
    { ref: flatRef, scattered: [-3, 1.5, -3], assembled: [-1, 0, 0], rotation: [0, Math.PI / 4, 0] },
    { ref: podiumRef, scattered: [1.5, -2, -1], assembled: [1, -0.8, 0], rotation: [0, 0, 0] },
    { ref: beamRef, scattered: [-2, -1.5, -4], assembled: [0, -1.5, 0], rotation: [0, 0, Math.PI / 2] }
  ];

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const loopTime = time % 8;

    pieces.forEach((piece) => {
      if (!piece.ref.current) return;

      let phase, t, opacity, wireframeOpacity;

      if (loopTime < 3) {
        phase = 'scattered';
        t = 0;
        opacity = 0.3;
        wireframeOpacity = 0.2;
      } else if (loopTime < 5) {
        phase = 'assembly';
        t = (loopTime - 3) / 2;
        opacity = THREE.MathUtils.lerp(0.3, 0.8, t);
        wireframeOpacity = THREE.MathUtils.lerp(0.2, 0, t);
      } else if (loopTime < 6) {
        phase = 'solidify';
        t = 1;
        opacity = 0.8;
        wireframeOpacity = 0;
      } else {
        phase = 'reset';
        t = 1 - ((loopTime - 6) / 2);
        opacity = THREE.MathUtils.lerp(0.8, 0.3, 1 - t);
        wireframeOpacity = THREE.MathUtils.lerp(0, 0.2, 1 - t);
      }

      const targetX = THREE.MathUtils.lerp(piece.scattered[0], piece.assembled[0], t);
      const targetY = THREE.MathUtils.lerp(piece.scattered[1], piece.assembled[1], t);
      const targetZ = THREE.MathUtils.lerp(piece.scattered[2], piece.assembled[2], t);

      const mouseInfluence = phase === 'scattered' || phase === 'reset' ? 0.5 : 0;
      const mouseX = mousePosition ? (mousePosition.x - 0.5) * mouseInfluence : 0;
      const mouseY = mousePosition ? (mousePosition.y - 0.5) * mouseInfluence : 0;

      piece.ref.current.position.x = THREE.MathUtils.lerp(piece.ref.current.position.x, targetX + mouseX, 0.05);
      piece.ref.current.position.y = THREE.MathUtils.lerp(piece.ref.current.position.y, targetY + mouseY, 0.05);
      piece.ref.current.position.z = THREE.MathUtils.lerp(piece.ref.current.position.z, targetZ, 0.05);

      if (phase === 'scattered' || phase === 'reset') {
        piece.ref.current.rotation.x += 0.01;
        piece.ref.current.rotation.y += 0.01;
      } else {
        piece.ref.current.rotation.x = THREE.MathUtils.lerp(piece.ref.current.rotation.x, piece.rotation[0], 0.05);
        piece.ref.current.rotation.y = THREE.MathUtils.lerp(piece.ref.current.rotation.y, piece.rotation[1], 0.05);
        piece.ref.current.rotation.z = THREE.MathUtils.lerp(piece.ref.current.rotation.z, piece.rotation[2], 0.05);
      }

      if (piece.ref.current.children[0]) piece.ref.current.children[0].material.opacity = opacity;
    });
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <group ref={trussRef}>
        <mesh>
          <cylinderGeometry args={[0.05, 0.05, 0.8, 8]} />
          <meshBasicMaterial transparent color="#e8e8e0" opacity={0.3} />
        </mesh>
      </group>

      <group ref={flatRef}>
        <mesh>
          <boxGeometry args={[0.6, 0.8, 0.05]} />
          <meshBasicMaterial transparent color="#e8e8e0" opacity={0.3} />
        </mesh>
      </group>

      <group ref={podiumRef}>
        <mesh>
          <cylinderGeometry args={[0.25, 0.25, 0.2, 8]} />
          <meshBasicMaterial transparent color="#e8e8e0" opacity={0.3} />
        </mesh>
      </group>

      <group ref={beamRef}>
        <mesh>
          <cylinderGeometry args={[0.04, 0.04, 1.2, 8]} />
          <meshBasicMaterial transparent color="#e8e8e0" opacity={0.3} />
        </mesh>
      </group>
    </group>
  );
}

export default function HeroShapes() {
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="absolute inset-0 z-20 pointer-events-none">
      <Canvas dpr={[1, 2]} gl={{ alpha: true }} style={{ background: 'transparent' }}>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />
        <ambientLight intensity={0.9} />
        <spotLight position={[-20, 20, 20]} angle={0.4} intensity={2.5} />
        <ModularStageBuild mousePosition={mousePosition} />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
