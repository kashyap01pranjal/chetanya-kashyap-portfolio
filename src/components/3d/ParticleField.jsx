import React from 'react';

export function ParticleField() {
  return (
    <group position={[0, -2.5, 0]}>
      {/* Dark Subtle Technical Floor Grid */}
      <gridHelper
        args={[100, 50, "#00F5A0", "#101820"]}
        position={[0, -0.01, 0]}
      />
    </group>
  );
}
