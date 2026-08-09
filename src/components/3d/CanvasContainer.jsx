import React, { useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { EnvironmentLights } from './EnvironmentLights';
import { ParticleField } from './ParticleField';
import { CameraController } from './CameraController';
import { GuaranteedFallbackScene } from './GuaranteedFallbackScene';

import { HeroWorld } from './HeroWorld';
import { AboutWorld } from './AboutWorld';
import { SystemsWorld } from './SystemsWorld';
import { EducationWorld } from './EducationWorld';
import { ExperienceWorld } from './ExperienceWorld';
import { ProductsWorld } from './ProductsWorld';
import { SkillsWorld } from './SkillsWorld';
import { ExploringWorld } from './ExploringWorld';
import { ContactWorld } from './ContactWorld';

export function CanvasContainer() {
  const controlsRef = useRef();

  return (
    <div className="fixed inset-0 w-full h-full z-0 bg-[#03070B]">
      <Canvas
        camera={{ position: [0, 2, 11], fov: 48 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          if (gl && gl.domElement) {
            gl.domElement.addEventListener('webglcontextlost', (event) => {
              event.preventDefault();
              console.warn("WebGL Context Lost handled gracefully.");
            });
          }
        }}
      >
        <color attach="background" args={['#03070B']} />
        <fog attach="fog" args={['#03070B', 20, 65]} />

        {/* Global Dark Studio Atmosphere */}
        <EnvironmentLights />
        <ParticleField />

        {/* GSAP Camera Path Handler */}
        <CameraController controlsRef={controlsRef} />

        {/* 3D Scene Components wrapped in Suspense */}
        <Suspense fallback={<GuaranteedFallbackScene />}>
          <HeroWorld />
          <AboutWorld />
          <SystemsWorld />
          <EducationWorld />
          <ExperienceWorld />
          <ProductsWorld />
          <SkillsWorld />
          <ExploringWorld />
          <ContactWorld />
        </Suspense>

        <OrbitControls
          ref={controlsRef}
          enablePan={false}
          maxPolarAngle={Math.PI / 1.8}
          minPolarAngle={Math.PI / 6}
          maxDistance={40}
          minDistance={3}
          dampingFactor={0.05}
        />
      </Canvas>
    </div>
  );
}
