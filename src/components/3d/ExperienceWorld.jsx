import React from 'react';
import { Float, Text, Html } from '@react-three/drei';
import { EXPERIENCE_DATA } from '../../data/experience';
import { usePortfolioStore } from '../../store/portfolioStore';
import { WorldLabel } from './WorldLabel';
import { Briefcase, Building, CheckCircle2 } from 'lucide-react';
import { asArray, safeUpper, safeString } from '../../utils/safeData';

export function ExperienceWorld() {
  const currentSection = usePortfolioStore((state) => state.currentSection);
  const visitorMode = usePortfolioStore((state) => state.visitorMode);
  const isActive = currentSection === 'experience';
  const exp = EXPERIENCE_DATA?.[0] || {};
  
  const categories = asArray(exp.categories);
  const filteredCategories = categories.filter((cat) => {
    if (!visitorMode || visitorMode === 'all' || visitorMode === 'explorer') return true;
    if (visitorMode === 'recruiter') return cat.name === 'Systems' || cat.name === 'Frontend';
    if (visitorMode === 'developer') return true;
    if (visitorMode === 'client') return cat.name === 'Systems' || cat.name === 'Databases';
    return true;
  });

  return (
    <group position={[-16, 12, -15]}>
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
          PROFESSIONAL EXPERIENCE & CAREER BEACON
        </Text>
        <Text
          position={[0, 3.45, 0]}
          fontSize={0.32}
          color="#00F5FF"
          fillOpacity={isActive ? 1.0 : 0.2}
          anchorX="center"
          anchorY="middle"
        >
          SOFTWARE DEVELOPER AT SSDN TECHNOLOGIES • REAL PRODUCTION SYSTEMS
        </Text>
      </Float>

      {/* Center Production Beacon Visual */}
      <Float speed={1.8} floatIntensity={0.3}>
        <mesh position={[0, 0.4, 0]}>
          <octahedronGeometry args={[1.3, 0]} />
          <meshPhysicalMaterial
            color="#00FF9C"
            emissive="#00FF9C"
            emissiveIntensity={isActive ? 0.6 : 0.2}
            roughness={0.2}
            metalness={0.4}
            transmission={0.2}
            transparent
            opacity={isActive ? 1.0 : 0.35}
          />
        </mesh>

        {isActive && (
          <WorldLabel
            title={safeUpper(exp.company || "SSDN TECHNOLOGIES")}
            subtitle={safeUpper(exp.role || "SOFTWARE DEVELOPER")}
            icon={Building}
            color="#00FF9C"
            badge="PRODUCTION BEACON"
            position={[0, 2.2, 0]}
            distanceFactor={8}
            pointerEvents="none"
          />
        )}
      </Float>

      {/* Experience Overview & Responsibilities Card */}
      {isActive && (
        <Html transform position={[0, -2.8, 0]} distanceFactor={6} pointerEvents="auto" className="w-[470px] pointer-events-auto select-none font-mono">
          <div className="glass-panel-dark bg-[#071018]/95 rounded-2xl p-5 border border-dev-cyan/30 text-dev-textPrimary shadow-dev-glow space-y-3">
            <div className="flex justify-between items-center text-xs font-mono font-bold text-dev-cyan uppercase">
              <div className="flex items-center space-x-1.5">
                <Briefcase size={16} />
                <span>{exp.company} — {exp.role}</span>
              </div>
              <span className="text-[10px] text-dev-green font-mono font-bold">{exp.period}</span>
            </div>

            <p className="text-xs text-dev-textSecondary font-sans leading-relaxed">
              {safeString(exp.summary)}
            </p>

            <div className="space-y-2 pt-2 border-t border-dev-border font-sans">
              {filteredCategories.map((cat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-[11px] font-mono font-bold text-dev-cyan uppercase flex items-center space-x-1">
                    <CheckCircle2 size={13} className="text-dev-green flex-shrink-0" />
                    <span>{cat.name}:</span>
                  </div>
                  <div className="flex flex-wrap gap-1 pl-4">
                    {asArray(cat.skills).map((skill, sIdx) => (
                      <span key={sIdx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#03070B] text-dev-textPrimary border border-dev-border">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}
