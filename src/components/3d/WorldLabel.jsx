import React from 'react';
import { Html } from '@react-three/drei';

export function WorldLabel({
  title,
  subtitle,
  badge,
  icon: Icon,
  color = '#00D9FF',
  isHovered = false,
  onClick,
  position = [0, 1.2, 0],
  distanceFactor = 8,
  pointerEvents = 'none'
}) {
  return (
    <Html
      position={position}
      center
      distanceFactor={distanceFactor}
      pointerEvents={pointerEvents}
      className={`font-mono ${pointerEvents === 'none' ? 'pointer-events-none select-none' : 'pointer-events-auto'}`}
    >
      <div
        onClick={onClick}
        className={`flex flex-col items-center space-y-1 select-none transition-all duration-200 ${
          isHovered ? 'scale-110' : 'scale-100'
        } ${onClick && pointerEvents !== 'none' ? 'cursor-pointer' : ''}`}
      >
        {/* Optional Badge */}
        {badge && (
          <div className="flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-[#05080E]/90 border border-dev-cyan/30 text-[9px] font-mono text-emerald-400 font-bold shadow-dev-glow">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>{badge.toUpperCase()}</span>
          </div>
        )}

        {/* Unified Translucent Dark Glass Label Card */}
        <div
          className="rounded-xl px-3.5 py-2 border text-center min-w-[140px] space-y-0.5 backdrop-blur-md shadow-dev-glow transition-all duration-200"
          style={{
            backgroundColor: 'rgba(5, 8, 14, 0.84)',
            borderColor: isHovered ? color : 'rgba(0, 217, 255, 0.35)',
            boxShadow: isHovered ? `0 0 25px ${color}33` : '0 0 20px rgba(0, 217, 255, 0.08)'
          }}
        >
          <div className="text-sm font-bold font-mono tracking-wider flex items-center justify-center space-x-1.5 text-[#F5F7FA]">
            {Icon && <Icon size={14} style={{ color }} />}
            <span>{title}</span>
          </div>
          {subtitle && (
            <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#9AA6B8]">
              {subtitle}
            </div>
          )}
        </div>
      </div>
    </Html>
  );
}
