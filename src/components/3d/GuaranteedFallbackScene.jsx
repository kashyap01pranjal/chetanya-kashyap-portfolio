import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles, Float } from '@react-three/drei';

export function GuaranteedFallbackScene() {
  const cubeRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (cubeRef.current) {
      cubeRef.current.rotation.y += delta * 0.5;
      cubeRef.current.rotation.x += delta * 0.2;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.3;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      <ambientLight intensity={0.4} color="#ffffff" />
      <directionalLight position={[10, 15, 10]} intensity={1.1} color="#00D9FF" />
      <directionalLight position={[-10, 10, -10]} intensity={0.8} color="#00F5A0" />

      {/* Central Dark Developer Core Mesh */}
      <Float speed={2} floatIntensity={0.6}>
        <mesh ref={cubeRef} position={[0, 0.5, 0]}>
          <icosahedronGeometry args={[1.5, 2]} />
          <meshStandardMaterial color="#00F5A0" wireframe roughness={0.2} />
        </mesh>

        <mesh ref={ringRef} position={[0, 0.5, 0]}>
          <torusGeometry args={[2.2, 0.08, 16, 100]} />
          <meshStandardMaterial color="#00D9FF" wireframe transparent opacity={0.5} />
        </mesh>
      </Float>

      {/* Dark Floor Plane */}
      <mesh position={[0, -2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#070A0F" roughness={0.8} />
      </mesh>

      <gridHelper args={[30, 20, "#00F5A0", "#101820"]} position={[0, -1.98, 0]} />
      <Sparkles count={80} scale={[20, 20, 20]} size={2} color="#00F5A0" opacity={0.4} />
    </group>
  );
}
