import React, { useState } from 'react';
import { Float, Text, Html } from '@react-three/drei';
import { PERSONAL_DATA } from '../../data/personal';
import { usePortfolioStore } from '../../store/portfolioStore';
import { WorldLabel } from './WorldLabel';
import { Terminal, Shield, Code, Cpu, Database } from 'lucide-react';

export function AboutWorld() {
  const currentSection = usePortfolioStore((state) => state.currentSection);
  const isActive = currentSection === 'about';
  const [activeStoryIdx, setActiveStoryIdx] = useState(0);
  const story = PERSONAL_DATA.aboutStory;

  const workbenchItems = [
    { name: "FRONTEND ARCHITECTURE", detail: "React, Custom Hooks, State, Tailwind, R3F", icon: Code, color: "#00F5FF" },
    { name: "REST APIs & BACKEND", detail: "FastAPI, Python, Endpoint Schemas", icon: Terminal, color: "#9B5CFF" },
    { name: "DATA PERSISTENCE", detail: "PostgreSQL, MySQL, SQL Schemas", icon: Database, color: "#00FF9C" },
    { name: "SECURITY & AUTH", detail: "JWT, RBAC Matrices, Route Guards", icon: Shield, color: "#FFB84D" },
    { name: "SYSTEM DESIGN", detail: "End-to-end user-to-database pipelines", icon: Cpu, color: "#00A3FF" }
  ];

  return (
    <group position={[-16, 0, -5]}>
      {/* 3D Background Header */}
      <Float speed={1.2} floatIntensity={0.15}>
        <Text
          position={[0, 4.2, -3]}
          fontSize={0.75}
          color="#334155"
          fillOpacity={isActive ? 0.8 : 0.15}
          anchorX="center"
          anchorY="middle"
        >
          ENGINEERING IDENTITY & MINDSET
        </Text>
        <Text
          position={[0, 3.45, 0]}
          fontSize={0.32}
          color="#00F5FF"
          fillOpacity={isActive ? 1.0 : 0.2}
          anchorX="center"
          anchorY="middle"
        >
          HOW I THINK — CONNECTING USERS, BUSINESS LOGIC AND DATA
        </Text>
      </Float>

      {/* Center Neural Core Visual */}
      <Float speed={1.5} floatIntensity={0.3}>
        <mesh position={[0, 0.4, 0]}>
          <icosahedronGeometry args={[1.2, 2]} />
          <meshPhysicalMaterial
            color="#00F5FF"
            emissive="#00F5FF"
            emissiveIntensity={isActive ? 0.5 : 0.2}
            roughness={0.2}
            metalness={0.4}
            transmission={0.25}
            clearcoat={0.7}
            transparent
            opacity={isActive ? 1.0 : 0.4}
          />
        </mesh>
        {isActive && (
          <WorldLabel
            title="NEURAL IDENTITY CORE"
            subtitle="FULL-STACK ENGINEER"
            color="#00F5FF"
            badge="BIOGRAPHY & PHILOSOPHY"
            position={[0, 2.2, 0]}
            distanceFactor={8}
            pointerEvents="none"
          />
        )}
      </Float>

      {/* Orbiting Technical Workbench Items */}
      {workbenchItems.map((item, idx) => {
        const angle = (idx / workbenchItems.length) * Math.PI * 2;
        const radius = 4.8;
        const xPos = Math.cos(angle) * radius;
        const yPos = Math.sin(angle) * 2.2 - 0.2;

        return (
          <group key={idx} position={[xPos, yPos, 0]}>
            <Float speed={2} floatIntensity={0.3}>
              <mesh>
                <octahedronGeometry args={[0.5, 0]} />
                <meshStandardMaterial
                  color={item.color}
                  emissive={item.color}
                  emissiveIntensity={isActive ? 0.5 : 0.15}
                  transparent
                  opacity={isActive ? 1.0 : 0.35}
                />
              </mesh>
              {isActive && (
                <WorldLabel
                  title={item.name}
                  subtitle={item.detail}
                  icon={item.icon}
                  color={item.color}
                  position={[0, 0.8, 0]}
                  distanceFactor={8}
                  pointerEvents="none"
                />
              )}
            </Float>
          </group>
        );
      })}

      {/* Story Narrative Overlay — Active Only */}
      {isActive && story && (
        <Html transform position={[0, -3.2, 0]} distanceFactor={6} pointerEvents="auto" className="w-[450px] pointer-events-auto select-none font-mono">
          <div className="glass-panel-dark bg-[#071018]/95 rounded-2xl p-5 border border-dev-cyan/30 text-dev-textPrimary shadow-dev-glow space-y-3">
            <div className="flex justify-between items-center text-xs font-mono font-bold text-dev-cyan uppercase">
              <span>{story.heading}</span>
              <span className="text-[10px] text-dev-textMuted font-mono font-bold">PAGE {activeStoryIdx + 1} / {story.content.length}</span>
            </div>
            <p className="text-xs text-dev-textSecondary font-sans leading-relaxed">
              {story.content[activeStoryIdx]}
            </p>
            <div className="flex justify-between pt-2 border-t border-dev-border text-xs">
              <button
                onClick={() => setActiveStoryIdx((prev) => (prev > 0 ? prev - 1 : story.content.length - 1))}
                className="text-dev-cyan hover:text-cyan-300 font-bold cursor-pointer"
              >
                [ &lt; PREVIOUS ]
              </button>
              <button
                onClick={() => setActiveStoryIdx((prev) => (prev < story.content.length - 1 ? prev + 1 : 0))}
                className="text-dev-cyan hover:text-cyan-300 font-bold cursor-pointer"
              >
                [ NEXT &gt; ]
              </button>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}
