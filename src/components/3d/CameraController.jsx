import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { usePortfolioStore } from '../../store/portfolioStore';
import { SECTION_CAMERA_CONFIGS } from '../../utils/constants';

export function CameraController({ controlsRef }) {
  const { camera, size } = useThree();
  const currentSection = usePortfolioStore((state) => state.currentSection);

  useEffect(() => {
    if (!camera) return;

    // Guard: invalid or transitional section must NOT trigger a Home fallback
    const config = SECTION_CAMERA_CONFIGS[currentSection];
    if (!config) return;

    // Calculate responsive camera distance multiplier for mobile screens
    const isMobile = size.width < 768;
    const distanceMult = isMobile ? 1.3 : 1.0;

    // Target coordinates
    const targetX = config.target[0];
    const targetY = config.target[1];
    const targetZ = config.target[2];

    // Compute direction vector from target to camera position
    const dirX = config.position[0] - targetX;
    const dirY = config.position[1] - targetY;
    const dirZ = config.position[2] - targetZ;

    // Scaled camera destination
    const destX = targetX + dirX * distanceMult;
    const destY = targetY + dirY * distanceMult;
    const destZ = targetZ + dirZ * distanceMult;

    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animDuration = prefersReducedMotion ? 0.1 : config.duration || 1.4;

    // Temporarily disable OrbitControls user input during flight
    if (controlsRef && controlsRef.current) {
      controlsRef.current.enabled = false;
    }

    // Kill any active tweens on camera.position and controls.target without resetting values
    gsap.killTweensOf(camera.position);
    if (controlsRef && controlsRef.current && controlsRef.current.target) {
      gsap.killTweensOf(controlsRef.current.target);
    }

    // Create GSAP Context for clean animation grouping
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (controlsRef && controlsRef.current) {
            if (controlsRef.current.target) {
              controlsRef.current.target.set(targetX, targetY, targetZ);
            }
            if (typeof controlsRef.current.update === 'function') {
              controlsRef.current.update();
            }
            controlsRef.current.enabled = true;
          }
        }
      });

      // Synchronized Camera Position & Orbit Target Flight directly from CURRENT camera position
      tl.to(
        camera.position,
        {
          x: destX,
          y: destY,
          z: destZ,
          duration: animDuration,
          ease: prefersReducedMotion ? 'none' : 'power2.inOut'
        },
        0
      );

      if (controlsRef && controlsRef.current && controlsRef.current.target) {
        tl.to(
          controlsRef.current.target,
          {
            x: targetX,
            y: targetY,
            z: targetZ,
            duration: animDuration,
            ease: prefersReducedMotion ? 'none' : 'power2.inOut',
            onUpdate: () => {
              if (camera && controlsRef.current && controlsRef.current.target) {
                camera.lookAt(
                  controlsRef.current.target.x,
                  controlsRef.current.target.y,
                  controlsRef.current.target.z
                );
              }
            }
          },
          0
        );
      }
    });

    // Cleanup: kill tweens cleanly without calling ctx.revert() so camera stays at current 3D position
    return () => {
      ctx.kill();
      if (camera && camera.position) gsap.killTweensOf(camera.position);
      if (controlsRef && controlsRef.current) {
        if (controlsRef.current.target) gsap.killTweensOf(controlsRef.current.target);
        controlsRef.current.enabled = true;
      }
    };
  }, [currentSection, camera, controlsRef, size.width]);

  return null;
}
