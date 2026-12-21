import { Suspense } from 'react';
import type { StudioQualityProfile } from '../config/quality';
import type { RevealActId } from '../config/revealSequence';
import { VEHICLE_ASSET_CONTRACT } from '../config/vehicleAsset';
import type { VehicleCalibrationResult } from '../materials/vehicleMaterialSystem';
import type { CameraShotId } from './camera/cameraPresets';
import {
  type EngineeringDirectorControl,
  EngineeringHotspots,
} from './engineering/EngineeringHotspots';
import { PorscheModel } from './vehicle/PorscheModel';

interface VehicleStageProps {
  cover: boolean;
  quality: StudioQualityProfile;
  activeShot: CameraShotId;
  activeRevealAct: RevealActId | null;
  drsOpen: boolean;
  engineering: EngineeringDirectorControl;
  reducedMotion: boolean;
  onVehicleReady?: (result: VehicleCalibrationResult) => void;
}

export function VehicleStage({
  cover,
  quality,
  activeShot,
  activeRevealAct,
  drsOpen,
  engineering,
  reducedMotion,
  onVehicleReady,
}: VehicleStageProps) {
  if (VEHICLE_ASSET_CONTRACT.mode !== 'glb-model') {
    return null;
  }

  const highlightedSubsystem = engineering.active
    ? (engineering.hoveredSubsystem ?? engineering.selectedSubsystem)
    : null;

  return (
    <group name="vehicle-stage-mount">
      <Suspense fallback={null}>
        <PorscheModel cover={cover}
          quality={quality}
          activeShot={activeShot}
          activeRevealAct={activeRevealAct}
          drsOpen={drsOpen}
          explodeProgressRef={engineering.explodeProgressRef}
          highlightedSubsystem={highlightedSubsystem}
          reducedMotion={reducedMotion}
          onReady={onVehicleReady}
        />
      </Suspense>
      <EngineeringHotspots engineering={engineering} />
    </group>
  );
}
