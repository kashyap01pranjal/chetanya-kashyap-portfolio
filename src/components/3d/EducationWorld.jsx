import React from 'react';
import { Float, Text, Html } from '@react-three/drei';
import { EDUCATION_DATA } from '../../data/education';
import { usePortfolioStore } from '../../store/portfolioStore';
import { WorldLabel } from './WorldLabel';
import { GraduationCap, Award, BookOpen } from 'lucide-react';
import { asArray, safeUpper, safeString } from '../../utils/safeData';

export function EducationWorld() {
  const currentSection = usePortfolioStore((state) => state.currentSection);
  const isActive = currentSection === 'education';
  const bcaScores = asArray(EDUCATION_DATA?.bca?.scores);

  return (
    <group position={[-32, 0, -10]}>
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
          ACADEMIC BACKGROUND & PERFORMANCE
        </Text>
        <Text
          position={[0, 3.45, 0]}
          fontSize={0.32}
          color="#00F5FF"
          fillOpacity={isActive ? 1.0 : 0.2}
          anchorX="center"
          anchorY="middle"
        >
          GLA UNIVERSITY, NOIDA (BCA) & SSD PUBLIC SCHOOL (CBSE 10 & 12)
        </Text>
      </Float>

      {/* University & Academic Score Floating Glass Cards */}
      <group position={[0, -0.6, 0]}>
        {/* GLA University BCA Card */}
        <Float speed={2} floatIntensity={0.4}>
          <group position={[-3.5, 0, 0]}>
            <mesh>
              <boxGeometry args={[4.2, 2.8, 0.2]} />
              <meshStandardMaterial
                color="#0E1520"
                roughness={0.3}
                metalness={0.2}
                transparent
                opacity={isActive ? 1.0 : 0.35}
              />
            </mesh>

            {isActive && (
              <WorldLabel
                title="GLA UNIVERSITY, NOIDA"
                subtitle="BACHELOR OF COMPUTER APPLICATIONS"
                icon={GraduationCap}
                color="#00F5FF"
                badge="HIGHER EDUCATION"
                position={[0, 1.8, 0]}
                distanceFactor={8}
                pointerEvents="none"
              />
            )}

            {isActive && (
              <Html transform position={[0, -0.1, 0.12]} distanceFactor={6} pointerEvents="auto" className="w-[320px] pointer-events-auto select-none font-mono">
                <div className="glass-panel-dark bg-[#071018]/95 rounded-xl p-4 border border-dev-cyan/30 text-dev-textPrimary shadow-dev-glow space-y-2">
                  <div className="flex items-center space-x-1.5 text-xs font-mono font-bold text-dev-cyan uppercase">
                    <Award size={16} />
                    <span>ACADEMIC PERFORMANCE</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-center pt-1 font-mono">
                    {bcaScores.map((s, i) => {
                      const semesterText = safeUpper(s?.semester || s?.sem || `SEM 0${i + 1}`);
                      const scoreText = safeString(s?.percentage || s?.score || "N/A");

                      return (
                        <div key={i} className="p-2.5 rounded-lg bg-[#03070B] border border-dev-border">
                          <span className="text-[10px] text-dev-textMuted font-bold block">{semesterText}</span>
                          <span className="text-lg font-bold text-dev-green">{scoreText}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Html>
            )}
          </group>
        </Float>

        {/* SSD Public School Card */}
        <Float speed={2} floatIntensity={0.4}>
          <group position={[3.5, 0, 0]}>
            <mesh>
              <boxGeometry args={[4.2, 2.8, 0.2]} />
              <meshStandardMaterial
                color="#0E1520"
                roughness={0.3}
                metalness={0.2}
                transparent
                opacity={isActive ? 1.0 : 0.35}
              />
            </mesh>

            {isActive && (
              <WorldLabel
                title={safeUpper(EDUCATION_DATA?.school?.name || "SSD PUBLIC SCHOOL")}
                subtitle={`${safeUpper(EDUCATION_DATA?.school?.board || "CBSE")} BOARD (CLASS 10 & 12)`}
                icon={BookOpen}
                color="#FFB84D"
                badge="SCHOOL EDUCATION"
                position={[0, 1.8, 0]}
                distanceFactor={8}
                pointerEvents="none"
              />
            )}

            {isActive && (
              <Html transform position={[0, -0.1, 0.12]} distanceFactor={6} pointerEvents="auto" className="w-[320px] pointer-events-auto select-none font-mono">
                <div className="glass-panel-dark bg-[#071018]/95 rounded-xl p-4 border border-dev-cyan/30 text-dev-textPrimary shadow-dev-glow space-y-2 text-left font-sans">
                  <p className="text-xs text-dev-textSecondary leading-relaxed">
                    Completed Senior Secondary (Class 12) and Secondary (Class 10) education under the CBSE curriculum at SSD Public School.
                  </p>
                  <div className="pt-2 border-t border-dev-border text-[11px] font-mono text-dev-yellow font-bold">
                    CURRICULUM: CBSE BOARD
                  </div>
                </div>
              </Html>
            )}
          </group>
        </Float>
      </group>
    </group>
  );
}
