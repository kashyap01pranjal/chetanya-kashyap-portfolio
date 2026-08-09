import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text } from '@react-three/drei';
import { PRODUCTS_DATA } from '../../data/products';
import { usePortfolioStore } from '../../store/portfolioStore';
import { WorldLabel } from './WorldLabel';
import { Building } from 'lucide-react';
import { asArray } from '../../utils/safeData';

export function ProductsWorld() {
  const currentSection = usePortfolioStore((state) => state.currentSection);
  const isActive = currentSection === 'products';
  const setSelectedProduct = usePortfolioStore((state) => state.setSelectedProduct);
  const [hoveredId, setHoveredId] = useState(null);

  const productsList = asArray(PRODUCTS_DATA);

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
          FEATURED PROJECTS / SYSTEMS I'VE BUILT
        </Text>
        <Text
          position={[0, 3.45, 0]}
          fontSize={0.32}
          color="#00D9FF"
          fillOpacity={isActive ? 1.0 : 0.2}
          anchorX="center"
          anchorY="middle"
        >
          CLICK A PROJECT SYSTEM CORE TO INSPECT ARCHITECTURE & CONTRIBUTIONS
        </Text>
      </Float>

      {/* 3 Interactive Multi-Layered Project Cores */}
      {productsList.map((product, idx) => {
        const xPos = (idx - 1) * 6.8;
        const primaryColor = product.color || "#00D9FF";
        const secondaryColor = product.secondaryColor || "#2563EB";
        const isHovered = hoveredId === product.id;

        return (
          <ProjectCore
            key={product.id}
            product={product}
            position={[xPos, -0.4, 0]}
            primaryColor={primaryColor}
            secondaryColor={secondaryColor}
            isHovered={isHovered}
            isActive={isActive}
            onHover={(hovering) => setHoveredId(hovering ? product.id : null)}
            onClick={() => setSelectedProduct(product)}
          />
        );
      })}
    </group>
  );
}

function ProjectCore({ product, position, primaryColor, secondaryColor, isHovered, isActive, onHover, onClick }) {
  const outerWireframeRef = useRef();
  const innerCoreRef = useRef();
  const energyRingRef = useRef();

  useFrame((state, delta) => {
    if (outerWireframeRef.current) {
      outerWireframeRef.current.rotation.y += delta * 0.4;
      outerWireframeRef.current.rotation.x += delta * 0.15;
    }
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.25;
    }
    if (energyRingRef.current) {
      energyRingRef.current.rotation.z += delta * 0.5;
    }
  });

  return (
    <group position={position}>
      {/* 1. Independent Fixed Raycast Hitbox */}
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(true);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          onHover(false);
        }}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
      >
        <sphereGeometry args={[1.8, 16, 16]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* 2. Visual 3D Geometry Layers */}
      <Float speed={2} floatIntensity={isHovered ? 0.6 : 0.3}>
        {/* Layer 1: Inner Holographic Core */}
        <mesh ref={innerCoreRef} scale={isHovered ? [1.25, 1.25, 1.25] : [1, 1, 1]}>
          <icosahedronGeometry args={[1.2, 2]} />
          <meshPhysicalMaterial
            color={primaryColor}
            emissive={primaryColor}
            emissiveIntensity={isHovered ? 0.7 : 0.3}
            roughness={0.15}
            metalness={0.4}
            transmission={0.25}
            clearcoat={0.6}
            transparent
            opacity={isActive ? 1.0 : 0.35}
          />
        </mesh>

        {/* Layer 2: Outer Rotating Blueprint Wireframe Shell */}
        <mesh ref={outerWireframeRef} scale={isHovered ? [1.4, 1.4, 1.4] : [1.18, 1.18, 1.18]}>
          <octahedronGeometry args={[1.3, 0]} />
          <meshStandardMaterial
            color={secondaryColor}
            wireframe
            transparent
            opacity={isHovered ? 0.6 : isActive ? 0.35 : 0.15}
          />
        </mesh>

        {/* Layer 3: Rotating Energy Ring */}
        <mesh ref={energyRingRef} position={[0, 0, 0]} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.75, 0.04, 16, 64]} />
          <meshStandardMaterial color={primaryColor} emissive={primaryColor} emissiveIntensity={isActive ? 0.8 : 0.2} />
        </mesh>

        {/* Layer 4: Hardware Pedestal Base */}
        <group position={[0, -2.1, 0]}>
          <mesh>
            <cylinderGeometry args={[2.2, 2.5, 0.4, 32]} />
            <meshStandardMaterial color="#0E1520" roughness={0.3} metalness={0.5} transparent opacity={isActive ? 1.0 : 0.35} />
          </mesh>
          <mesh position={[0, 0.21, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.8, 2.1, 32]} />
            <meshBasicMaterial color={primaryColor} transparent opacity={isActive ? 0.5 : 0.15} />
          </mesh>
        </group>

        {/* Layer 5: Non-blocking WorldLabel Component */}
        {isActive && (
          <WorldLabel
            title={product.title.toUpperCase()}
            subtitle={product.subtitle}
            icon={Building}
            color={primaryColor}
            badge={product.statusBadge || 'PRODUCTION SYSTEM'}
            isHovered={isHovered}
            position={[0, 2.3, 0]}
            distanceFactor={8}
            pointerEvents="none"
          />
        )}
      </Float>
    </group>
  );
}
