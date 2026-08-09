import React, { useState } from 'react';
import { Float, Text, Html, Line } from '@react-three/drei';
import { SYSTEMS_BUILD_DATA } from '../../data/systems';
import { usePortfolioStore } from '../../store/portfolioStore';
import { Cpu, CheckCircle2 } from 'lucide-react';
import { asArray, safeUpper, safeString } from '../../utils/safeData';
import { filterByPersona } from '../../utils/personaFilter';

export function SystemsWorld() {
  const currentSection = usePortfolioStore((state) => state.currentSection);
  const visitorMode = usePortfolioStore((state) => state.visitorMode);
  const isActive = currentSection === 'systems';
  const { setProofModalOpen } = usePortfolioStore();
  const [selectedLayer, setSelectedLayer] = useState(null);

  const layers = filterByPersona(SYSTEMS_BUILD_DATA?.layers, visitorMode);

  return (
    <group position={[32, 0, -10]}>
      {/* 3D Background Header */}
      <Float speed={1.2} floatIntensity={0.15}>
        <Text
          position={[0, 4.2, -2]}
          fontSize={0.65}
          color="#334155"
          fillOpacity={isActive ? 0.8 : 0.15}
          anchorX="center"
          anchorY="middle"
        >
          SYSTEMS ARCHITECTURE PIPELINE — 8-LAYER STACK
        </Text>
        <Text
          position={[0, 3.55, 0]}
          fontSize={0.28}
          color="#00E5FF"
          fillOpacity={isActive ? 1.0 : 0.2}
          anchorX="center"
          anchorY="middle"
        >
          CLICK ARCHITECTURE LAYERS TO INSPECT SYSTEM IMPLEMENTATION & COMPONENT STACK
        </Text>
      </Float>

      {/* Vertical Stack of Architecture Layers */}
      <group position={[0, -0.2, 0]}>
        {layers.map((layer, idx) => {
          const yPos = (3.5 - idx) * 0.95;
          const isSelected = selectedLayer?.id === layer.id;
          const layerColor = layer.color || (isSelected ? "#00E5FF" : idx % 2 === 0 ? "#4D7CFE" : "#00FF9C");
          const layerNum = layer.num || idx + 1;
          const layerTitle = safeUpper(layer.title || layer.name || `SYSTEM LAYER ${layerNum}`);
          const layerTech = safeString(layer.tech || layer.role || "System Stack");

          return (
            <group position={[0, yPos, 0]} key={layer.id || idx}>
              {/* Fixed Raycast Hitbox */}
              <mesh
                onPointerOver={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedLayer(layer);
                }}
                className="cursor-pointer"
              >
                <boxGeometry args={[6.5, 0.45, 1.8]} />
                <meshBasicMaterial transparent opacity={0} depthWrite={false} />
              </mesh>

              {/* 3D Architecture Slab Geometry */}
              <Float speed={1.5} floatIntensity={isSelected ? 0.3 : 0.05}>
                <mesh scale={isSelected ? [1.08, 1.18, 1.08] : [1, 1, 1]}>
                  <boxGeometry args={[6.5, 0.45, 1.8]} />
                  <meshStandardMaterial
                    color={layerColor}
                    emissive={layerColor}
                    emissiveIntensity={isSelected ? 0.7 : isActive ? 0.25 : 0.08}
                    roughness={0.2}
                    metalness={0.3}
                    transparent
                    opacity={isActive ? 1.0 : 0.35}
                  />
                </mesh>
              </Float>

              {/* Technical Connector Line (Edge of Slab -> Side Annotation) */}
              {isActive && (
                <Line
                  points={[[3.3, 0, 0], [4.5, 0, 0]]}
                  color={layerColor}
                  lineWidth={1.5}
                  transparent
                  opacity={0.65}
                />
              )}

              {/* Side Blueprint Annotation Label (Offset to Right, Non-blocking) */}
              {isActive && (
                <Html
                  position={[4.8, 0, 0]}
                  distanceFactor={8}
                  pointerEvents="none"
                  className="pointer-events-none select-none font-mono"
                >
                  <div
                    className="px-3.5 py-1.5 rounded-xl border backdrop-blur-md transition-all duration-200 min-w-[170px] space-y-0.5"
                    style={{
                      backgroundColor: 'rgba(5, 10, 20, 0.84)',
                      borderColor: isSelected ? layerColor : `${layerColor}66`,
                      boxShadow: isSelected ? `0 0 20px ${layerColor}44` : '0 0 12px rgba(0, 217, 255, 0.08)'
                    }}
                  >
                    <div className="text-xs font-bold tracking-wider font-mono text-[#F5F7FA] whitespace-nowrap">
                      {layerNum}. {layerTitle}
                    </div>
                    <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#9AA6B8] whitespace-nowrap">
                      {layerTech}
                    </div>
                  </div>
                </Html>
              )}
            </group>
          );
        })}
      </group>

      {/* Architecture Proof of Work Modal Trigger Button (Repositioned Below Layer Stack) */}
      {isActive && (
        <Html position={[0, -4.8, 0]} center distanceFactor={7} pointerEvents="auto" className="pointer-events-auto font-mono whitespace-nowrap">
          <button
            onClick={() => setProofModalOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-dev-cyan text-black font-mono font-bold text-xs shadow-dev-glow hover:bg-cyan-300 transition-all flex items-center space-x-2 cursor-pointer border border-dev-cyan/40"
          >
            <Cpu size={16} />
            <span>[ INSPECT ARCHITECTURE PROOF OF WORK ]</span>
          </button>
        </Html>
      )}

      {/* Selected Layer Inspection Panel */}
      {isActive && selectedLayer && (
        <Html transform position={[-4.8, -1.0, 0]} distanceFactor={6} pointerEvents="auto" className="w-[420px] pointer-events-auto select-none font-mono">
          <div className="glass-panel-dark bg-[#071018]/95 rounded-2xl p-5 border border-dev-cyan/40 text-dev-textPrimary shadow-dev-glow space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-mono font-bold text-dev-cyan uppercase">
                LAYER {selectedLayer.num || 1}: {safeUpper(selectedLayer.title || selectedLayer.name)}
              </span>
              <button
                onClick={() => setSelectedLayer(null)}
                className="text-xs text-dev-textMuted hover:text-dev-cyan font-bold cursor-pointer"
              >
                [ CLOSE ]
              </button>
            </div>
            <p className="text-xs text-dev-textSecondary font-sans leading-relaxed">
              {safeString(selectedLayer.details || selectedLayer.description)}
            </p>
            <div className="p-2.5 rounded-xl bg-[#03070B] border border-dev-border text-[11px] font-mono text-dev-green flex items-center space-x-1 font-bold">
              <CheckCircle2 size={14} />
              <span>STACK: {safeString(selectedLayer.tech || selectedLayer.role)}</span>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}
