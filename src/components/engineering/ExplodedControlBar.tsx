import { useEffect, useRef } from 'react';
import {
  ENGINEERING_SUBSYSTEMS,
  type EngineeringSubsystemId,
  EXPLODE_PHASE_MARKERS,
} from '../../config/engineeringData';

interface ExplodedControlBarProps {
  visible: boolean;
  explodePercent: number;
  isExploded: boolean;
  selectedSubsystem: EngineeringSubsystemId | null;
  hoveredSubsystem: EngineeringSubsystemId | null;
  showHotspots: boolean;
  isOrbitModified: boolean;
  onToggleExplode: () => void;
  onScrubExplode: (value: number) => void;
  onJumpPhase: (value: number) => void;
  onSelectSubsystem: (id: EngineeringSubsystemId | null) => void;
  onHoverSubsystem: (id: EngineeringSubsystemId | null) => void;
  onToggleHotspots: () => void;
  onResetView: () => void;
  onExit: () => void;
}

/**
 * Architectural bottom Engineering & Exploded View control console:
 * - Precision 0%..100% disassembly scrub slider + 4 clickable sequence phase markers
 * - 6 interactive Engineering subsystem selector tabs (hover spotlights 3D part, click flies macro)
 * - 3D Hotspot visibility toggle, Reset View, and clean Exit to Hero
 */
export function ExplodedControlBar({
  visible,
  explodePercent,
  isExploded,
  selectedSubsystem,
  hoveredSubsystem,
  showHotspots,
  isOrbitModified,
  onToggleExplode,
  onScrubExplode,
  onJumpPhase,
  onSelectSubsystem,
  onHoverSubsystem,
  onToggleHotspots,
  onResetView,
  onExit,
}: ExplodedControlBarProps) {
  const dockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible && dockRef.current?.contains(document.activeElement)) {
      (document.activeElement as HTMLElement | null)?.blur();
    }
  }, [visible]);

  const tab = visible ? 0 : -1;

  return (
    <div
      ref={dockRef}
      className={`eng-dock${visible ? ' eng-dock--visible' : ''}`}
      aria-hidden={!visible}
      inert={!visible}
    >
      {/* Row 1: Exploded View Disassembly Scrubber & Utility Controls */}
      <div className="eng-dock__top">
        <div className="eng-scrubber">
          <button
            type="button"
            className={`eng-scrubber__toggle${isExploded ? ' eng-scrubber__toggle--active' : ''}`}
            tabIndex={tab}
            onClick={onToggleExplode}
            aria-label={isExploded ? 'Reassemble vehicle' : 'Explode vehicle'}
          >
            <span className="eng-scrubber__dot" aria-hidden="true" />
            <span>{isExploded ? 'ASSEMBLE' : 'EXPLODE'}</span>
          </button>

          <div className="eng-scrubber__track-wrap">
            <div className="eng-scrubber__slider-box">
              <div className="eng-scrubber__rail" aria-hidden="true">
                <div
                  className="eng-scrubber__fill"
                  style={{ width: `${explodePercent}%` }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={explodePercent}
                tabIndex={tab}
                aria-label="Exploded view disassembly progress"
                className="eng-scrubber__input"
                onChange={(event) => onScrubExplode(Number(event.target.value) / 100)}
              />
            </div>

            <div className="eng-scrubber__phases" role="group" aria-label="Disassembly stages">
              {EXPLODE_PHASE_MARKERS.map((marker) => {
                const markerPct = Math.round(marker.progress * 100);
                const isReached = explodePercent >= markerPct - 3;
                return (
                  <button
                    key={marker.id}
                    type="button"
                    className={`eng-phase-tick${isReached ? ' eng-phase-tick--reached' : ''}`}
                    tabIndex={tab}
                    onClick={() => onJumpPhase(marker.progress)}
                  >
                    {marker.label}
                  </button>
                );
              })}
            </div>
          </div>

          <span className="eng-scrubber__readout" aria-live="off">
            {String(explodePercent).padStart(3, '0')}%
          </span>
        </div>

        <div className="eng-dock__utilities">
          <button
            type="button"
            className={`eng-util-btn${showHotspots ? ' eng-util-btn--active' : ''}`}
            tabIndex={tab}
            aria-pressed={showHotspots}
            onClick={onToggleHotspots}
          >
            <span className="eng-util-btn__dot" aria-hidden="true" />
            <span>3D PINS</span>
          </button>

          {isOrbitModified && (
            <button
              type="button"
              className="eng-util-btn"
              tabIndex={tab}
              onClick={onResetView}
            >
              <span>RESET VIEW</span>
            </button>
          )}

          <span className="eng-dock__divider" aria-hidden="true" />

          <button
            type="button"
            className="reveal-exit-btn"
            tabIndex={tab}
            onClick={onExit}
          >
            EXIT
          </button>
        </div>
      </div>

      {/* Row 2: 6 Interactive Engineering Subsystems */}
      <div
        className="eng-subsystems"
        role="tablist"
        aria-label="Engineering Subsystems"
      >
        {ENGINEERING_SUBSYSTEMS.map((sub) => {
          const isSelected = selectedSubsystem === sub.id;
          const isHovered = hoveredSubsystem === sub.id;
          return (
            <button
              key={sub.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={tab}
              className={[
                'eng-sub-btn',
                isSelected ? 'eng-sub-btn--active' : '',
                isHovered ? 'eng-sub-btn--hovered' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => onSelectSubsystem(isSelected ? null : sub.id)}
              onMouseEnter={() => onHoverSubsystem(sub.id)}
              onMouseLeave={() => onHoverSubsystem(null)}
            >
              <span className="eng-sub-btn__bar" aria-hidden="true" />
              <span className="eng-sub-btn__meta">
                <span className="eng-sub-btn__index">{sub.index}</span>
                <span>{sub.shortLabel}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
