import { useEffect, useRef } from 'react';
import { VEHICLE_ASSET_CONTRACT } from '../../config/vehicleAsset';
import { FEATURED_VEHICLE } from '../../config/vehicleData';

interface HeroStageVisualProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  /** Activates seamlessly if WebGL context is recovering or unavailable on the device */
  forceFallback?: boolean;
}

/**
 * Seamless dark-studio visual plate:
 * - Yields automatically whenever the live 3D Porsche 911 GT3 RS WebGL engine is active.
 * - Steps in instantaneously if WebGL context is recovering after system sleep or unavailable,
 *   guaranteeing the car never disappears into an empty black viewport.
 */
export function HeroStageVisual({
  pointerRef,
  reducedMotion,
  forceFallback = false,
}: HeroStageVisualProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const shouldRender = forceFallback || VEHICLE_ASSET_CONTRACT.mode !== 'glb-model';

  useEffect(() => {
    if (reducedMotion || !shouldRender) {
      return;
    }

    let rafId = 0;
    let currentX = 0;
    let currentY = 0;

    const tick = () => {
      const targetX = -pointerRef.current.x * 16;
      const targetY = -pointerRef.current.y * 8;

      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;

      if (frameRef.current) {
        frameRef.current.style.setProperty('--px', `${currentX.toFixed(2)}px`);
        frameRef.current.style.setProperty('--py', `${currentY.toFixed(2)}px`);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [pointerRef, reducedMotion, shouldRender]);

  if (!shouldRender) {
    return null;
  }

  return (
    <div className="hero__stage-visual" data-hero-stage data-hero-anim>
      <div className="hero__vehicle-frame" ref={frameRef}>
        <img
          src={VEHICLE_ASSET_CONTRACT.studioPreviewUrl}
          alt={`${FEATURED_VEHICLE.make} ${FEATURED_VEHICLE.model} (${FEATURED_VEHICLE.generation}) in dark obsidian studio`}
          className="hero__vehicle-image"
          decoding="async"
          fetchPriority="high"
        />
      </div>
    </div>
  );
}
