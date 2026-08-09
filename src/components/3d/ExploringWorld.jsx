import React, { useState } from 'react';
import { Float, Text, Html } from '@react-three/drei';
import { EXPLORATION_DATA } from '../../data/exploration';
import { usePortfolioStore } from '../../store/portfolioStore';
import { WorldLabel } from './WorldLabel';
import { Compass, Sparkles, CheckCircle2 } from 'lucide-react';
import { asArray, safeUpper, safeString } from '../../utils/safeData';
import { filterByPersona } from '../../utils/personaFilter';

export function ExploringWorld() {
  const currentSection = usePortfolioStore((state) => state.currentSection);
  const visitorMode = usePortfolioStore((state) => state.visitorMode);
  const isActive = currentSection === 'exploring';
  const [selectedTopic, setSelectedTopic] = useState(null);
  const rawTopics = asArray(EXPLORATION_DATA?.planets || EXPLORATION_DATA?.topics);
  const topics = filterByPersona(rawTopics, visitorMode);

  const colors = ["#00F5FF", "#9B5CFF", "#00FF9C", "#FFB84D"];

  return (
    <group position={[16, 0, -5]}>
      {/* 3D Background Header */}
      <Float speed={1.2} floatIntensity={0.15}>
        <Text
          position={[0, 4.8, -3]}
          fontSize={0.75}
          color="#334155"
          fillOpacity={isActive ? 0.8 : 0.15}
          anchorX="center"
          anchorY="middle"
        >
          CURRENT EXPLORATION & RESEARCH LABS
        </Text>
        <Text
          position={[0, 4.05, 0]}
          fontSize={0.32}
          color="#00F5FF"
          fillOpacity={isActive ? 1.0 : 0.2}
          anchorX="center"
          anchorY="middle"
        >
          CLICK RESEARCH LAB NODES TO INSPECT EMERGING TECHNOLOGIES & CS CONCEPTS
        </Text>
      </Float>

      {/* 4 Research Lab Nodes */}
      <group position={[0, -0.4, 0]}>
        {topics.map((topic, idx) => {
          const xPos = (idx - 1.5) * 4.8;
          const planetColor = colors[idx % colors.length];
          const isSelected = selectedTopic?.id === topic.id;

          return (
            <group position={[xPos, 0, 0]} key={topic.id || idx}>
              {/* Fixed Raycast Hitbox */}
              <mesh
                onPointerOver={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedTopic(topic);
                }}
              >
                <sphereGeometry args={[1.5, 16, 16]} />
                <meshBasicMaterial transparent opacity={0} depthWrite={false} />
              </mesh>

              <Float speed={2.2} floatIntensity={isSelected ? 0.7 : 0.3}>
                <mesh scale={isSelected ? [1.3, 1.3, 1.3] : [1, 1, 1]}>
                  <icosahedronGeometry args={[1.0, 2]} />
                  <meshPhysicalMaterial
                    color={planetColor}
                    emissive={planetColor}
                    emissiveIntensity={isSelected ? 0.8 : isActive ? 0.3 : 0.12}
                    roughness={0.2}
                    metalness={0.4}
                    transmission={0.25}
                    clearcoat={0.6}
                    transparent
                    opacity={isActive ? 1.0 : 0.35}
                  />
                </mesh>

                {isActive && (
                  <WorldLabel
                    title={safeUpper(topic.name || topic.title || `LAB 0${idx + 1}`)}
                    subtitle="RESEARCH LAB"
                    icon={Sparkles}
                    color={planetColor}
                    badge={`RESEARCH 0${idx + 1}`}
                    isHovered={isSelected}
                    position={[0, 1.8, 0]}
                    distanceFactor={8}
                    pointerEvents="none"
                  />
                )}
              </Float>
            </group>
          );
        })}
      </group>

      {/* Selected Lab Inspection Modal */}
      {isActive && selectedTopic && (
        <Html transform position={[0, -3.8, 0]} distanceFactor={6} pointerEvents="auto" className="w-[440px] pointer-events-auto select-none font-mono">
          <div className="glass-panel-dark bg-[#071018]/95 rounded-2xl p-5 border border-dev-cyan/40 text-dev-textPrimary shadow-dev-glow space-y-3">
            <div className="flex justify-between items-center text-xs font-mono font-bold text-dev-cyan uppercase">
              <div className="flex items-center space-x-1.5">
                <Compass size={16} />
                <span>RESEARCH LAB: {selectedTopic.name}</span>
              </div>
              <button
                onClick={() => setSelectedTopic(null)}
                className="text-xs text-dev-textMuted hover:text-dev-cyan font-bold cursor-pointer"
              >
                [ CLOSE ]
              </button>
            </div>

            <p className="text-xs text-dev-textSecondary font-sans leading-relaxed">
              {safeString(selectedTopic.summary || selectedTopic.description)}
            </p>

            <div className="space-y-1.5 pt-2 border-t border-dev-border font-sans">
              {asArray(selectedTopic.bullets).map((bullet, i) => (
                <div key={i} className="flex items-start space-x-2 text-xs text-dev-textPrimary">
                  <CheckCircle2 size={14} className="text-dev-cyan flex-shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1 pt-2 font-mono border-t border-dev-border">
              {asArray(selectedTopic.technologies).map((tech, i) => (
                <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#03070B] text-dev-cyan border border-dev-border font-bold">
                  [ {tech} ]
                </span>
              ))}
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}
