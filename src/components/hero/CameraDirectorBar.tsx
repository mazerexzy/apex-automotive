import { CAMERA_SHOTS, type CameraShotId } from '../../scene/camera/cameraPresets';

interface CameraDirectorBarProps {
  activeShot: CameraShotId;
  orbitMode: boolean;
  isOrbitModified: boolean;
  onSelectShot: (shot: CameraShotId) => void;
  onToggleOrbit: () => void;
  onResetView: () => void;
}

/**
 * Minimalist architectural studio camera selector rail.
 * Allows instant film-directed spherical transitions across all 6 curated angles,
 * purposeful slow crane orbit toggle, and smooth view reset.
 */
export function CameraDirectorBar({
  activeShot,
  orbitMode,
  isOrbitModified,
  onSelectShot,
  onToggleOrbit,
  onResetView,
}: CameraDirectorBarProps) {
  return (
    <div
      className="camera-bar"
      role="toolbar"
      aria-label="Studio camera angles"
      data-hero-meta
      data-hero-anim
    >
      <div className="camera-bar__shots">
        {CAMERA_SHOTS.map((shot) => {
          const isActive = shot.id === activeShot;
          return (
            <button
              key={shot.id}
              type="button"
              className={`camera-bar__btn${isActive ? ' camera-bar__btn--active' : ''}`}
              aria-pressed={isActive}
              onClick={() => onSelectShot(shot.id)}
            >
              <span className="camera-bar__idx">{shot.index}</span>
              <span>{shot.shortLabel}</span>
            </button>
          );
        })}
      </div>

      <div className="camera-bar__controls">
        <span className="camera-bar__divider" aria-hidden="true" />

        <button
          type="button"
          className={`camera-bar__toggle${orbitMode ? ' camera-bar__toggle--active' : ''}`}
          aria-pressed={orbitMode}
          onClick={onToggleOrbit}
          title="Toggle slow cinema crane orbit (O)"
        >
          <span className="camera-bar__dot" aria-hidden="true" />
          <span>{orbitMode ? 'ORBITING' : 'SLOW ORBIT'}</span>
        </button>

        {isOrbitModified && (
          <button
            type="button"
            className="camera-bar__reset"
            onClick={onResetView}
            title="Return to active shot framing (R)"
          >
            RESET
          </button>
        )}
      </div>
    </div>
  );
}
