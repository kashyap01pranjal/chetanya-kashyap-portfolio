import React, { useState } from 'react';
import { Float, Text } from '@react-three/drei';
import { PROJECTS_DATA } from '../../data/projects';
import { usePortfolioStore } from '../../store/portfolioStore';
import { WorldLabel } from './WorldLabel';
import { Building } from 'lucide-react';
import { asArray, safeUpper } from '../../utils/safeData';
import { filterByPersona } from '../../utils/personaFilter';

export function ProjectsWorld() {
  const currentSection = usePortfolioStore((state) => state.currentSection);
  const visitorMode = usePortfolioStore((state) => state.visitorMode);
  const isActive = currentSection === 'products';
  const setSelectedProduct = usePortfolioStore((state) => state.setSelectedProduct);
  const [hoveredId, setHoveredId] = useState(null);

  const projectsList = filterByPersona(PROJECTS_DATA, visitorMode);

  return (
    <group position={[0, 14, -20]}>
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
          COMPANY PROJECTS & ARCHITECTURE
        </Text>
        <Text
          position={[0, 3.45, 0]}
          fontSize={0.32}
          color="#00D9FF"
          fillOpacity={isActive ? 1.0 : 0.2}
          anchorX="center"
          anchorY="middle"
        >
          INTERACTIVE PRODUCTION PRODUCTS WORKED ON AT SSDN TECHNOLOGIES
        </Text>
      </Float>

      {/* 3 Interactive Project Cores */}
      {projectsList.map((project, idx) => {
        const xPos = (idx - 1) * 6.5;
        const color = idx === 0 ? '#00D9FF' : idx === 1 ? '#2563EB' : '#7C3AED';
        const isHovered = hoveredId === project.id;

        return (
          <group position={[xPos, -0.4, 0]} key={project.id || idx}>
            {/* Fixed Raycast Hitbox */}
            <mesh
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredId(project.id);
              }}
              onPointerOut={() => setHoveredId(null)}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedProduct(project);
              }}
            >
              <sphereGeometry args={[1.8, 16, 16]} />
              <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            </mesh>

            <Float speed={2} floatIntensity={isHovered ? 0.6 : 0.3}>
              {/* Inner Core */}
              <mesh scale={isHovered ? [1.25, 1.25, 1.25] : [1, 1, 1]}>
                <icosahedronGeometry args={[1.2, 2]} />
                <meshPhysicalMaterial
                  color={color}
                  emissive={color}
                  emissiveIntensity={isHovered ? 0.7 : 0.3}
                  roughness={0.15}
                  metalness={0.4}
                  transmission={0.25}
                  clearcoat={0.6}
                  transparent
                  opacity={isActive ? 1.0 : 0.35}
                />
              </mesh>

              {/* Hardware Pedestal Base */}
              <mesh position={[0, -2.1, 0]}>
                <cylinderGeometry args={[2.2, 2.5, 0.4, 32]} />
                <meshStandardMaterial color="#0E1520" roughness={0.3} metalness={0.5} transparent opacity={isActive ? 1.0 : 0.35} />
              </mesh>

              {isActive && (
                <WorldLabel
                  title={safeUpper(project.title)}
                  subtitle={project.subtitle || project.tagline}
                  icon={Building}
                  color={color}
                  badge="COMPANY PROJECT"
                  isHovered={isHovered}
                  position={[0, 2.3, 0]}
                  distanceFactor={8}
                  pointerEvents="none"
                />
              )}
            </Float>
          </group>
        );
      })}
    </group>
  );
}
