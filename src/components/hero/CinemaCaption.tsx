import { useEffect, useRef } from 'react';
import type { CameraShotPreset } from '../../scene/camera/cameraPresets';

interface CinemaCaptionProps {
  shot: CameraShotPreset;
  visible: boolean;
  onReturnToHero: () => void;
}

/**
 * Synchronized editorial telemetry caption displayed smoothly when inspecting
 * detail/macro camera angles, allowing the 3D Porsche 911 GT3 RS to command
 * the full panoramic dark studio bay.
 */
export function CinemaCaption({ shot, visible, onReturnToHero }: CinemaCaptionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Release descendant focus before aria-hidden activates to prevent browser a11y warnings
  useEffect(() => {
    if (!visible && containerRef.current?.contains(document.activeElement)) {
      (document.activeElement as HTMLElement | null)?.blur();
    }
  }, [visible]);

  const handleBackClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.currentTarget.blur();
    onReturnToHero();
  };

  return (
    <div
      ref={containerRef}
      className={`cinema-caption${visible ? ' cinema-caption--visible' : ''}`}
      aria-hidden={!visible}
      inert={!visible}
    >
      <div className="cinema-caption__eyebrow">
        <span className="hero__eyebrow-rule" aria-hidden="true" />
        <span className="t-eyebrow">
          CAM {shot.index} · {shot.lensSpec}
        </span>
      </div>

      <h2 className="cinema-caption__title t-display">{shot.title}</h2>
      <p className="cinema-caption__body t-body">{shot.caption}</p>

      <button
        type="button"
        className="cinema-caption__back"
        onClick={handleBackClick}
        tabIndex={visible ? 0 : -1}
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M13.5 8H2.5M2.5 8L7 3.5M2.5 8L7 12.5"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="square"
          />
        </svg>
        <span>RETURN TO HERO</span>
      </button>
    </div>
  );
}
