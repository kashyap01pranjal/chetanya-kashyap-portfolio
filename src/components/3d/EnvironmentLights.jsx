import React from 'react';
import { Sparkles } from '@react-three/drei';

export function EnvironmentLights() {
  return (
    <>
      {/* Soft Ambient Lighting for Dark Theme */}
      <ambientLight intensity={0.4} color="#ffffff" />

      {/* Primary Key Light — Soft Cyan */}
      <directionalLight
        position={[15, 20, 15]}
        intensity={1.1}
        color="#00D9FF"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* Green Rim Light — Developer Accent */}
      <directionalLight
        position={[-15, 12, -10]}
        intensity={0.8}
        color="#00F5A0"
      />

      {/* Blue Fill Light */}
      <directionalLight
        position={[0, -10, 10]}
        intensity={0.5}
        color="#4D7CFE"
      />

      {/* Subtle Atmospheric Sparkles */}
      <Sparkles
        count={120}
        scale={[60, 40, 60]}
        size={2.2}
        speed={0.3}
        color="#00F5A0"
        opacity={0.35}
      />
      <Sparkles
        count={80}
        scale={[40, 30, 40]}
        size={2.8}
        speed={0.4}
        color="#00D9FF"
        opacity={0.25}
      />
    </>
  );
}
