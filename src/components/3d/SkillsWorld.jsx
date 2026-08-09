import React, { useRef, useState, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text, Html, Line } from '@react-three/drei';
import { SKILLS_DATA } from '../../data/skills';
import { usePortfolioStore } from '../../store/portfolioStore';
import { WorldLabel } from './WorldLabel';
import { Cpu, CheckCircle2 } from 'lucide-react';
import { asArray, safeString } from '../../utils/safeData';
import { filterByPersona } from '../../utils/personaFilter';

export function SkillsWorld() {
  const currentSection = usePortfolioStore((state) => state.currentSection);
  const visitorMode = usePortfolioStore((state) => state.visitorMode);
  const isActiveSection = currentSection === 'skills';
  const hoveredSkillNode = usePortfolioStore((state) => state.hoveredSkillNode);
  const setHoveredSkillNode = usePortfolioStore((state) => state.setHoveredSkillNode) || (() => {});
  const [selectedNode, setSelectedNode] = useState(null);

  const nodes = useMemo(() => filterByPersona(SKILLS_DATA?.nodes, visitorMode), [visitorMode]);
  const activeNodeId = hoveredSkillNode || selectedNode?.id;

  // Find active node object and its related node IDs
  const activeNode = useMemo(() => nodes.find((n) => n.id === activeNodeId), [nodes, activeNodeId]);
  const relatedIds = useMemo(() => asArray(activeNode?.related), [activeNode]);

  // Clean up cursor on unmount or section change
  useEffect(() => {
    return () => {
      document.body.style.cursor = 'default';
      setHoveredSkillNode(null);
    };
  }, [setHoveredSkillNode]);

  // Compute glowing connection line segments between related nodes
  const connectionLines = useMemo(() => {
    const lines = [];
    const nodeMap = new Map(nodes.map((n) => [n.id, n]));

    nodes.forEach((node) => {
      const rels = asArray(node.related);
      rels.forEach((relId) => {
        const targetNode = nodeMap.get(relId);
        if (targetNode && node.id < relId) {
          lines.push({
            id: `${node.id}-${relId}`,
            source: node.id,
            target: relId,
            start: node.position,
            end: targetNode.position,
            color: node.color || "#00F5FF"
          });
        }
      });
    });
    return lines;
  }, [nodes]);

  return (
    <group position={[16, 12, -15]}>
      {/* 3D Section Header */}
      <Float speed={1.2} floatIntensity={0.15}>
        <Text
          position={[0, 4.8, -3]}
          fontSize={0.75}
          color="#334155"
          fillOpacity={isActiveSection ? 0.8 : 0.15}
          anchorX="center"
          anchorY="middle"
        >
          TECHNICAL SKILL CONSTELLATION
        </Text>
        <Text
          position={[0, 4.05, 0]}
          fontSize={0.32}
          color="#00F5FF"
          fillOpacity={isActiveSection ? 1.0 : 0.2}
          anchorX="center"
          anchorY="middle"
        >
          HOVER OR CLICK NODES TO ILLUMINATE FULL-STACK SYSTEM DEPENDENCIES
        </Text>
      </Float>

      {/* Central Engineering Core Node */}
      <CentralEngineeringCore isAnyHovered={!!activeNodeId} isActiveSection={isActiveSection} />

      {/* Glowing Constellation Lines */}
      <group>
        {connectionLines.map((line) => {
          const isHighlighted = activeNodeId && (line.source === activeNodeId || line.target === activeNodeId);
          const isDimmed = activeNodeId && !isHighlighted;
          const lineColor = isHighlighted ? "#00F5FF" : line.color;

          return (
            <Line
              key={line.id}
              points={[line.start, line.end]}
              color={lineColor}
              lineWidth={isHighlighted ? 2.5 : 1.0}
              transparent
              opacity={isHighlighted ? 0.85 : !isActiveSection ? 0.15 : isDimmed ? 0.12 : 0.35}
            />
          );
        })}
      </group>

      {/* 3D Constellation Skill Nodes */}
      <group>
        {nodes.map((node) => {
          const isHovered = activeNodeId === node.id;
          const isRelated = relatedIds.includes(node.id);
          const isDimmed = activeNodeId && !isHovered && !isRelated;

          return (
            <SkillNode
              key={node.id}
              node={node}
              isHovered={isHovered}
              isRelated={isRelated}
              isDimmed={isDimmed}
              isActiveSection={isActiveSection}
              onHover={(hovering) => {
                document.body.style.cursor = hovering ? 'pointer' : 'default';
                if (hovering) {
                  if (hoveredSkillNode !== node.id) setHoveredSkillNode(node.id);
                } else {
                  if (hoveredSkillNode === node.id) setHoveredSkillNode(null);
                }
              }}
              onClick={() => setSelectedNode(node)}
            />
          );
        })}
      </group>

      {/* Selected Skill Node Inspection HUD */}
      {isActiveSection && selectedNode && (
        <Html transform position={[0, -4.2, 0]} distanceFactor={6} pointerEvents="auto" className="w-[420px] pointer-events-auto select-none font-mono">
          <div className="glass-panel-dark bg-[#071018]/95 rounded-2xl p-5 border border-dev-cyan/40 text-dev-textPrimary shadow-dev-glow space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-mono font-bold text-dev-cyan uppercase flex items-center space-x-1.5">
                <Cpu size={15} />
                <span>SKILL NODE: {selectedNode.name}</span>
              </span>
              <button
                onClick={() => setSelectedNode(null)}
                className="text-xs text-dev-textMuted hover:text-dev-cyan font-bold cursor-pointer"
              >
                [ CLOSE ]
              </button>
            </div>

            <div className="flex items-center space-x-2 text-xs">
              <span className="px-2 py-0.5 rounded bg-dev-tertiary border border-dev-cyan/30 text-dev-cyan font-bold uppercase">
                {selectedNode.category}
              </span>
              <span className="text-[10px] text-dev-textMuted font-mono uppercase font-bold">
                PRIORITY: {selectedNode.priority || 'CORE'}
              </span>
            </div>

            <p className="text-xs text-dev-textSecondary font-sans leading-relaxed">
              {safeString(selectedNode.description)}
            </p>

            <div className="p-2.5 rounded-xl bg-[#03070B] border border-dev-border text-[11px] font-mono text-dev-green flex items-center space-x-1.5 font-bold">
              <CheckCircle2 size={14} />
              <span>DEPENDENCIES: {asArray(selectedNode.related).join(' · ')}</span>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

function CentralEngineeringCore({ isAnyHovered, isActiveSection }) {
  const outerWireframeRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (outerWireframeRef.current) {
      outerWireframeRef.current.rotation.y += delta * 0.3;
      outerWireframeRef.current.rotation.x += delta * 0.1;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.4;
    }
  });

  return (
    <group position={[0, -0.4, 0]}>
      <Float speed={1.5} floatIntensity={0.2}>
        {/* Inner Glass Core */}
        <mesh>
          <icosahedronGeometry args={[0.9, 2]} />
          <meshPhysicalMaterial
            color="#00F5FF"
            emissive="#00F5FF"
            emissiveIntensity={isAnyHovered ? 0.4 : 0.7}
            roughness={0.15}
            metalness={0.5}
            transmission={0.3}
            clearcoat={0.7}
            transparent
            opacity={isActiveSection ? 1.0 : 0.35}
          />
        </mesh>

        {/* Outer Rotating Blueprint Shell */}
        <mesh ref={outerWireframeRef} scale={[1.25, 1.25, 1.25]}>
          <octahedronGeometry args={[1.0, 0]} />
          <meshStandardMaterial
            color="#9B5CFF"
            wireframe
            transparent
            opacity={isActiveSection ? 0.45 : 0.15}
          />
        </mesh>

        {/* Energy Torus Ring */}
        <mesh ref={ringRef} rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[1.5, 0.03, 16, 64]} />
          <meshStandardMaterial color="#00F5FF" emissive="#00F5FF" emissiveIntensity={isActiveSection ? 0.8 : 0.2} />
        </mesh>

        {/* Central Core Label */}
        {isActiveSection && (
          <WorldLabel
            title="ENGINEERING CORE"
            subtitle="FULL-STACK ARCHITECTURE"
            color="#00F5FF"
            badge="SYSTEM HUB"
            position={[0, 1.8, 0]}
            distanceFactor={9}
            pointerEvents="none"
          />
        )}
      </Float>
    </group>
  );
}

function SkillNode({ node, isHovered, isRelated, isDimmed, isActiveSection, onHover, onClick }) {
  const outerWireframeRef = useRef();

  useFrame((state, delta) => {
    if (outerWireframeRef.current) {
      outerWireframeRef.current.rotation.y += delta * 0.5;
    }
  });

  const baseSize = node.size || 1.0;
  const nodeColor = isHovered ? "#00F5FF" : isRelated ? "#00FF9C" : node.color || "#00A3FF";
  const nodeScale = isHovered ? baseSize * 1.25 : isRelated ? baseSize * 1.1 : baseSize;
  const opacity = !isActiveSection ? 0.35 : isDimmed ? 0.35 : 1.0;
  const emissiveIntensity = isHovered ? 0.9 : isRelated ? 0.6 : isActiveSection ? 0.3 : 0.15;

  return (
    <group position={node.position}>
      {/* 1. Independent Fixed Invisible Raycast Hitbox Mesh */}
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
        <sphereGeometry args={[0.85, 16, 16]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* 2. Visual Animated Mesh & Wireframe */}
      <Float speed={2} floatIntensity={isHovered ? 0.5 : 0.2}>
        <mesh scale={[nodeScale, nodeScale, nodeScale]}>
          {node.geometry === "icosahedron" ? (
            <icosahedronGeometry args={[0.55, 1]} />
          ) : node.geometry === "octahedron" ? (
            <octahedronGeometry args={[0.55, 0]} />
          ) : (
            <dodecahedronGeometry args={[0.5, 0]} />
          )}

          <meshPhysicalMaterial
            color={nodeColor}
            emissive={nodeColor}
            emissiveIntensity={emissiveIntensity}
            roughness={0.2}
            metalness={0.4}
            transparent
            opacity={opacity}
          />
        </mesh>

        {/* Outer Rotating Shell for Core Skills */}
        {node.priority === "core" && (
          <mesh ref={outerWireframeRef} scale={[nodeScale * 1.3, nodeScale * 1.3, nodeScale * 1.3]}>
            <octahedronGeometry args={[0.55, 0]} />
            <meshStandardMaterial
              color={nodeColor}
              wireframe
              transparent
              opacity={isHovered ? 0.7 : opacity * 0.35}
            />
          </mesh>
        )}

        {/* 3. Non-blocking Hover HUD WorldLabel */}
        {isActiveSection && (isHovered || isRelated) && (
          <WorldLabel
            title={node.name}
            subtitle={node.category}
            color={nodeColor}
            isHovered={isHovered}
            position={[0, 0.9, 0]}
            distanceFactor={8}
            pointerEvents="none"
          />
        )}
      </Float>
    </group>
  );
}
