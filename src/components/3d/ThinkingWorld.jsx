import React, { useState } from 'react';
import { Float, Text, Html } from '@react-three/drei';
import { personal } from '../../data/personal';
import { WorldLabel } from './WorldLabel';
import { Brain } from 'lucide-react';
import { asArray } from '../../utils/safeData';

export function ThinkingWorld() {
  const [activeStep, setActiveStep] = useState(2); // Default SYSTEM
  const steps = asArray(personal?.thinkingSteps);

  return (
    <group position={[-16, -6, -20]}>
      {/* Lowered 3D Title to frame cleanly below header */}
      <Text
        position={[0, 3.4, 0]}
        fontSize={1.0}
        color="#EAF2FF"
        anchorX="center"
        anchorY="middle"
      >
        HOW I THINK — SYSTEM THINKING MACHINE
      </Text>
      <Text
        position={[0, 2.65, 0]}
        fontSize={0.36}
        color="#00E5FF"
        anchorX="center"
        anchorY="middle"
      >
        CLICK EACH PIPELINE NODE TO UNDERSTAND THE SYSTEM APPROACH
      </Text>

      {/* 5 Sequential Interactive Nodes */}
      <group position={[0, 0, 0]}>
        {steps.map((step, idx) => {
          const xPos = (idx - 2) * 3.8;
          const isSelected = activeStep === idx;

          return (
            <group
              key={step.step}
              position={[xPos, 0, 0]}
              onClick={() => setActiveStep(idx)}
              className="cursor-pointer"
            >
              <Float speed={2} floatIntensity={isSelected ? 0.4 : 0.1}>
                <mesh scale={isSelected ? [1.4, 1.4, 1.4] : [1, 1, 1]}>
                  <torusGeometry args={[0.9, 0.2, 16, 32]} />
                  <meshStandardMaterial
                    color={isSelected ? "#00E5FF" : "#4D7CFE"}
                    emissive={isSelected ? "#00E5FF" : "#4D7CFE"}
                    emissiveIntensity={isSelected ? 0.8 : 0.3}
                    roughness={0.2}
                  />
                </mesh>

                <WorldLabel
                  title={`${step.step}. ${step.title.toUpperCase()}`}
                  subtitle="STAGE"
                  color={isSelected ? "#00E5FF" : "#4D7CFE"}
                  isHovered={isSelected}
                  onClick={() => setActiveStep(idx)}
                  position={[0, 1.6, 0]}
                  distanceFactor={8}
                />
              </Float>
            </group>
          );
        })}
      </group>

      {/* Active Step Details Panel */}
      {steps[activeStep] && (
        <Html transform position={[0, -2.8, 0]} distanceFactor={6} className="w-[450px] pointer-events-auto select-none font-mono">
          <div className="glass-panel-dark bg-dev-surface/95 rounded-2xl p-5 border border-dev-border text-dev-textPrimary shadow-dev-glow space-y-2 text-center">
            <div className="flex items-center justify-center space-x-2 text-xs font-mono font-bold text-dev-cyan">
              <Brain size={16} />
              <span>STAGE {steps[activeStep].step} — {steps[activeStep].title.toUpperCase()}</span>
            </div>

            <h3 className="text-base font-bold font-sans text-dev-textPrimary">
              "{steps[activeStep].subtitle}"
            </h3>

            <p className="text-xs text-dev-textSecondary leading-relaxed font-sans">
              {steps[activeStep].description}
            </p>

            {activeStep === 2 && (
              <div className="mt-2 p-2.5 rounded-xl bg-dev-tertiary border border-dev-border text-left text-[11px] font-mono text-dev-cyan space-y-1">
                <span className="font-bold block text-dev-green">SYSTEM ARCHITECTURE PIPELINE:</span>
                <span>Users → Frontend → API → Auth → RBAC → Business Logic → Database → Infrastructure</span>
              </div>
            )}
          </div>
        </Html>
      )}
    </group>
  );
}
