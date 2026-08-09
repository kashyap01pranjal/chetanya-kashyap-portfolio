import React from 'react';
import { Float, Text, Html } from '@react-three/drei';
import { SOCIAL_NODES } from '../../data/socialNodes';
import { usePortfolioStore } from '../../store/portfolioStore';
import { SocialNode } from './SocialNode';
import { ContactFormOverlay } from '../ui/ContactFormOverlay';

export function ContactWorld() {
  const currentSection = usePortfolioStore((state) => state.currentSection);
  const isActive = currentSection === 'contact';

  return (
    <group position={[0, -14, -5]}>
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
          COMMUNICATION TERMINAL & SOCIAL NODES
        </Text>
        <Text
          position={[0, 4.05, 0]}
          fontSize={0.32}
          color="#00F5FF"
          fillOpacity={isActive ? 1.0 : 0.2}
          anchorX="center"
          anchorY="middle"
        >
          CONNECT VIA DIRECT TRANSMISSION OR EXPLORE VERIFIED DEVELOPER CHANNELS
        </Text>
      </Float>

      {/* Central 3D Interactive Contact Form Terminal Overlay — Active Only */}
      {isActive && (
        <Html transform position={[0, -0.6, 0]} distanceFactor={6} pointerEvents="auto" className="w-[440px] h-[360px] pointer-events-auto select-none font-mono">
          <ContactFormOverlay />
        </Html>
      )}

      {/* Data-Driven 3D Radial Social Nodes */}
      {SOCIAL_NODES.map((node) => (
        <SocialNode key={node.id} data={node} isActiveSection={isActive} />
      ))}
    </group>
  );
}
