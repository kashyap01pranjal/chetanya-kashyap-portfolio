import React, { useState } from 'react';
import { Float } from '@react-three/drei';
import { WorldLabel } from './WorldLabel';

export function SocialNode({ data, isActiveSection = true }) {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    if (data.url) {
      window.open(data.url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <group
      position={data.position}
      onPointerOver={(e) => {
        e.stopPropagation();
        if (isActiveSection) setIsHovered(true);
      }}
      onPointerOut={() => setIsHovered(false)}
      onClick={handleClick}
      className="cursor-pointer"
    >
      <Float speed={2.5} floatIntensity={0.5}>
        {/* Mesh & Emissive Glow */}
        <mesh scale={isHovered ? [1.3, 1.3, 1.3] : [0.95, 0.95, 0.95]}>
          <sphereGeometry args={[0.55, 16, 16]} />
          <meshStandardMaterial
            color={data.color}
            emissive={data.color}
            emissiveIntensity={isHovered ? 0.9 : isActiveSection ? 0.3 : 0.12}
            roughness={0.2}
            transparent
            opacity={isActiveSection ? 1.0 : 0.3}
          />
        </mesh>

        {/* Text Label Synchronized inside same group using WorldLabel */}
        {isActiveSection && (
          <WorldLabel
            title={data.label.toUpperCase()}
            subtitle="CONNECT"
            icon={data.icon}
            color={data.color}
            isHovered={isHovered}
            onClick={handleClick}
            position={[0, 0.85, 0]}
            distanceFactor={9}
            pointerEvents="none"
          />
        )}
      </Float>
    </group>
  );
}
