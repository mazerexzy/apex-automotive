import { useRef } from 'react';
import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  ENGINEERING_SUBSYSTEMS,
  type EngineeringSubsystemId,
  evaluateStaggerProgress,
} from '../../config/engineeringData';

export interface EngineeringDirectorControl {
  active: boolean;
  explodeProgressRef: React.MutableRefObject<number>;
  selectedSubsystem: EngineeringSubsystemId | null;
  hoveredSubsystem: EngineeringSubsystemId | null;
  showHotspots: boolean;
  onSelectSubsystem: (id: EngineeringSubsystemId | null) => void;
  onHoverSubsystem: (id: EngineeringSubsystemId | null) => void;
}

interface EngineeringHotspotsProps {
  engineering: EngineeringDirectorControl;
}

/**
 * Interactive 3D architectural engineering hotspot pins anchored directly
 * onto the Porsche 911 GT3 RS. Each pin rides its corresponding floating
 * sub-assembly at 60 FPS throughout Exploded View disassembly & reassembly.
 */
export function EngineeringHotspots({ engineering }: EngineeringHotspotsProps) {
  const groupRefs = useRef<Array<THREE.Group | null>>([]);

  useFrame(() => {
    if (!engineering.active || !engineering.showHotspots) return;
    const globalP = engineering.explodeProgressRef.current;

    for (let i = 0; i < ENGINEERING_SUBSYSTEMS.length; i++) {
      const grp = groupRefs.current[i];
      if (!grp) continue;
      const sub = ENGINEERING_SUBSYSTEMS[i];
      const t = evaluateStaggerProgress(globalP, sub.hotspotWindow[0], sub.hotspotWindow[1]);
      grp.position.set(
        sub.hotspotBase[0] + sub.hotspotExplodeOffset[0] * t,
        sub.hotspotBase[1] + sub.hotspotExplodeOffset[1] * t,
        sub.hotspotBase[2] + sub.hotspotExplodeOffset[2] * t
      );
    }
  });

  if (!engineering.active || !engineering.showHotspots) {
    return null;
  }

  return (
    <group name="engineering-3d-hotspots">
      {ENGINEERING_SUBSYSTEMS.map((sub, idx) => {
        const isSelected = engineering.selectedSubsystem === sub.id;
        const isHovered = engineering.hoveredSubsystem === sub.id;
        const isDimmed =
          engineering.selectedSubsystem !== null && !isSelected && !isHovered;

        return (
          <group
            key={sub.id}
            ref={(el) => {
              groupRefs.current[idx] = el;
            }}
            position={sub.hotspotBase}
          >
            <Html
              center
              zIndexRange={[8, 2]}
              style={{ pointerEvents: 'none' }}
            >
              <button
                type="button"
                className={[
                  'eng-pin',
                  isSelected ? 'eng-pin--active' : '',
                  isHovered ? 'eng-pin--hovered' : '',
                  isDimmed ? 'eng-pin--dimmed' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-label={`Inspect ${sub.title}`}
                aria-pressed={isSelected}
                onClick={(event) => {
                  event.stopPropagation();
                  engineering.onSelectSubsystem(isSelected ? null : sub.id);
                }}
                onMouseEnter={() => engineering.onHoverSubsystem(sub.id)}
                onMouseLeave={() => engineering.onHoverSubsystem(null)}
                onFocus={() => engineering.onHoverSubsystem(sub.id)}
                onBlur={() => engineering.onHoverSubsystem(null)}
              >
                <span className="eng-pin__ring" aria-hidden="true" />
                <span className="eng-pin__dot" aria-hidden="true" />
                <span className="eng-pin__tag">
                  <span className="eng-pin__index">{sub.index}</span>
                  <span className="eng-pin__label">{sub.shortLabel}</span>
                </span>
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}
