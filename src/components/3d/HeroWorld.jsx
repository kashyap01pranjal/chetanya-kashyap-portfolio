import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text, Html } from '@react-three/drei';
import { usePortfolioStore } from '../../store/portfolioStore';
import { SECTIONS } from '../../utils/constants';
import { personal } from '../../data/personal';
import { WorldLabel } from './WorldLabel';
import { Sparkles, FolderGit2, Mail } from 'lucide-react';

export function HeroWorld() {
  const orbitGroupRef = useRef();
  const centerMeshRef = useRef();
  const [hoveredNode, setHoveredNode] = useState(null);

  const setCurrentSection = usePortfolioStore((state) => state.setCurrentSection);

  const orbitingTechs = [
    { name: "Python", color: "#4D7CFE", angle: 0, radius: 3.8 },
    { name: "React", color: "#00E5FF", angle: (Math.PI * 2) / 5, radius: 3.8 },
    { name: "SQL", color: "#00FF9C", angle: (Math.PI * 4) / 5, radius: 3.8 },
    { name: "FastAPI", color: "#00E5FF", angle: (Math.PI * 6) / 5, radius: 3.8 },
    { name: "JavaScript", color: "#FFB84D", angle: (Math.PI * 8) / 5, radius: 3.8 }
  ];

  useFrame((state, delta) => {
    if (orbitGroupRef.current) {
      orbitGroupRef.current.rotation.y += delta * 0.22;
    }
    if (centerMeshRef.current) {
      centerMeshRef.current.rotation.y += delta * 0.35;
      centerMeshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.7) * 0.15;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Central Developer Core */}
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
        <group
          onClick={() => setCurrentSection(SECTIONS.ABOUT)}
          className="cursor-pointer"
          position={[0, 0.4, 0]}
        >
          <mesh ref={centerMeshRef}>
            <icosahedronGeometry args={[1.3, 2]} />
            <meshStandardMaterial
              color="#00E5FF"
              emissive="#00E5FF"
              emissiveIntensity={0.5}
              roughness={0.1}
              metalness={0.2}
              wireframe
            />
          </mesh>

          <mesh scale={[1.6, 1.6, 1.6]}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#00FF9C"
              wireframe
              transparent
              opacity={0.35}
            />
          </mesh>
        </group>
      </Float>

      {/* Orbiting Tech Spheres */}
      <group ref={orbitGroupRef} position={[0, 0.4, 0]}>
        {orbitingTechs.map((tech, i) => {
          const x = Math.cos(tech.angle) * tech.radius;
          const z = Math.sin(tech.angle) * tech.radius;
          const isHovered = hoveredNode === tech.name;

          return (
            <group
              key={i}
              position={[x, Math.sin(i) * 0.6, z]}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredNode(tech.name);
              }}
              onPointerOut={() => setHoveredNode(null)}
            >
              <Float speed={3} floatIntensity={0.5}>
                <mesh scale={isHovered ? [1.3, 1.3, 1.3] : [1, 1, 1]}>
                  <sphereGeometry args={[0.45, 16, 16]} />
                  <meshStandardMaterial
                    color={tech.color}
                    emissive={tech.color}
                    emissiveIntensity={isHovered ? 0.9 : 0.5}
                    roughness={0.2}
                  />
                </mesh>

                <WorldLabel
                  title={tech.name}
                  color={tech.color}
                  isHovered={isHovered}
                  position={[0, 0.75, 0]}
                  distanceFactor={10}
                />
              </Float>
            </group>
          );
        })}
      </group>

      {/* 3D Title & Subtitle - Framed strictly below header */}
      <Float speed={1.5} floatIntensity={0.3}>
        <Text
          position={[0, 2.3, 0]}
          fontSize={0.9}
          color="#EAF2FF"
          anchorX="center"
          anchorY="middle"
        >
          {personal.name.toUpperCase()}
        </Text>

        <Text
          position={[0, 1.65, 0]}
          fontSize={0.36}
          color="#00E5FF"
          anchorX="center"
          anchorY="middle"
        >
          {personal.role.toUpperCase()} • FULL-STACK ENGINEER
        </Text>

        {/* Developer Status HUD Indicator Card */}
        <Html position={[-3.8, 1.6, 0]} center distanceFactor={9} className="hidden lg:block pointer-events-auto font-mono">
          <div className="glass-panel-dark bg-dev-surface/95 rounded-xl p-3 border border-dev-border text-left text-dev-textPrimary shadow-dev-glow w-48 space-y-1">
            <div className="flex items-center space-x-1.5 text-[9px] font-mono font-bold text-dev-green uppercase border-b border-dev-border pb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-dev-green animate-pulse"></span>
              <span>SYSTEM STATUS ● ONLINE</span>
            </div>
            <div className="text-[10px] space-y-0.5 pt-0.5 text-dev-textSecondary font-mono">
              <div className="flex justify-between"><span>React</span> <span className="text-dev-green font-bold">READY</span></div>
              <div className="flex justify-between"><span>WebGL</span> <span className="text-dev-green font-bold">READY</span></div>
              <div className="flex justify-between"><span>API</span> <span className="text-dev-green font-bold">READY</span></div>
              <div className="flex justify-between"><span>PostgreSQL</span> <span className="text-dev-green font-bold">READY</span></div>
            </div>
            <div className="text-[9px] text-dev-textMuted pt-1 border-t border-dev-border text-right">BUILD v1.0_STABLE</div>
          </div>
        </Html>

        {/* Hero Interactive Main Card */}
        <Html position={[0, -1.3, 0]} center distanceFactor={8} className="w-[460px] pointer-events-auto select-none font-mono">
          <div className="glass-panel-dark bg-dev-surface/95 rounded-2xl p-5 border border-dev-border text-center text-dev-textPrimary shadow-dev-glow space-y-3">
            <div className="flex items-center justify-center space-x-2 text-[10px] text-dev-green font-bold uppercase">
              <span className="w-2 h-2 rounded-full bg-dev-green animate-pulse"></span>
              <span>SYSTEM://ONLINE • AVAILABLE FOR OPPORTUNITIES</span>
            </div>

            <p className="text-xs sm:text-sm font-sans text-dev-textPrimary font-medium leading-snug">
              "{personal.headline}"
            </p>
            <div className="text-[11px] font-mono text-dev-cyan font-bold">
              React • Python • FastAPI • PostgreSQL • JavaScript
            </div>

            <div className="flex items-center justify-center space-x-2 pt-1 font-mono">
              <button
                onClick={() => setCurrentSection(SECTIONS.ABOUT)}
                className="px-3.5 py-2 rounded-xl bg-dev-cyan text-black font-mono text-xs font-bold shadow-dev-glow hover:bg-cyan-300 hover:scale-105 transition-all flex items-center space-x-1"
              >
                <Sparkles size={14} />
                <span>[ ENTER SYSTEM ]</span>
              </button>

              <button
                onClick={() => setCurrentSection(SECTIONS.PRODUCTS)}
                className="px-3.5 py-2 rounded-xl bg-dev-surface border border-dev-border text-dev-textPrimary font-mono text-xs font-bold hover:border-dev-cyan transition-all flex items-center space-x-1"
              >
                <FolderGit2 size={14} />
                <span>[ VIEW PROJECTS ]</span>
              </button>

              <button
                onClick={() => setCurrentSection(SECTIONS.CONTACT)}
                className="px-3.5 py-2 rounded-xl bg-dev-tertiary text-dev-cyan font-mono text-xs font-bold border border-dev-border hover:border-dev-cyan transition-all flex items-center space-x-1"
              >
                <Mail size={14} />
                <span>[ CONTACT ]</span>
              </button>
            </div>
          </div>
        </Html>
      </Float>

      {/* Base Platform */}
      <mesh position={[0, -2.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[4.5, 5, 0.3, 32]} />
        <meshStandardMaterial color="#0E1520" roughness={0.4} metalness={0.2} />
      </mesh>
    </group>
  );
}
