import { CellLighting } from './CellPalette';
import { CellOptics } from './CellOptics';
import { ScenePrewarmer } from './ScenePrewarmer';
import { TestCell } from './TestCell';
import { Suspense, useCallback, useEffect, useState } from 'react';
import { markVehicleMounted } from '../animations/preloadBus';
import {
  ENGINEERING_OVERVIEW_LIGHTING,
  ENGINEERING_SUBSYSTEM_MAP,
} from '../config/engineeringData';
import type { StudioQualityProfile } from '../config/quality';
import { REVEAL_ACTS } from '../config/revealSequence';
import type { VehicleCalibrationResult } from '../materials/vehicleMaterialSystem';
import { CameraDirector, type RevealDirectorControl } from './camera/CameraDirector';
import type { CameraShotId } from './camera/cameraPresets';
import type { EngineeringDirectorControl } from './engineering/EngineeringHotspots';
import { StoneMonolithDrop } from './StoneMonolithDrop';
import { StudioDeconstruction } from './StudioDeconstruction';
import { MidnightRaceTrack } from './MidnightRaceTrack';
import { PaintSplashFX } from './PaintSplashFX';
import { HoverInteractionController } from './HoverInteractionController';
import { StudioEnvironment } from './StudioEnvironment';
import { StudioLighting } from './StudioLighting';
import { VehicleStage } from './VehicleStage';
import { VolumetricAtmosphere } from './VolumetricAtmosphere';

interface StudioSceneProps {
  quality: StudioQualityProfile;
  cover: boolean;
  activeShot: CameraShotId;
  orbitMode: boolean;
  drsOpen: boolean;
  reveal: RevealDirectorControl;
  engineering: EngineeringDirectorControl;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  resetSignal: number;
  onVehicleReady?: (result: VehicleCalibrationResult) => void;
  onExperienceReady?: () => void;
  onOrbitStateChange?: (isModified: boolean) => void;
  onAutoOrbitPause?: () => void;
}

export function StudioScene({
  quality,
  cover,
  activeShot,
  orbitMode,
  drsOpen,
  reveal,
  engineering,
  pointerRef,
  reducedMotion,
  resetSignal,
  onVehicleReady,
  onExperienceReady,
  onOrbitStateChange,
  onAutoOrbitPause,
}: StudioSceneProps) {
  const [vehicleReady, setVehicleReady] = useState(false);
  const [experienceReady, setExperienceReady] = useState(false);
  const [alienDone, setAlienDone] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const w = window as Window & { __alienIntroDone?: boolean };
    return Boolean(w.__alienIntroDone) || !document.getElementById('alien-preloader');
  });

  useEffect(() => {
    if (alienDone) return;
    const onDone = () => setAlienDone(true);
    window.addEventListener('alien:done', onDone, { once: true });
    const fallback = window.setTimeout(onDone, 7500);
    return () => {
      window.removeEventListener('alien:done', onDone);
      window.clearTimeout(fallback);
    };
  }, [alienDone]);

  const stageUnveiled = experienceReady && alienDone;

  const handleVehicleReady = useCallback(
    (result: VehicleCalibrationResult) => {
      setVehicleReady(true);
      markVehicleMounted();
      onVehicleReady?.(result);
    },
    [onVehicleReady]
  );

  const handleExperienceReady = useCallback(() => {
    setExperienceReady(true);
    onExperienceReady?.();
  }, [onExperienceReady]);

  const activeRevealActObj = reveal.active ? (REVEAL_ACTS[reveal.actIndex] ?? REVEAL_ACTS[0]) : null;
  const activeEngineeringFocus = engineering.active
    ? (engineering.hoveredSubsystem ?? engineering.selectedSubsystem)
    : null;

  const overrideLighting = engineering.active
    ? activeEngineeringFocus
      ? ENGINEERING_SUBSYSTEM_MAP[activeEngineeringFocus].lighting
      : ENGINEERING_OVERVIEW_LIGHTING
    : (activeRevealActObj?.lighting ?? null);

  return (
    <CellLighting reduced={reducedMotion}>
      <color attach="background" args={['#060608']} />
      <fog attach="fog" args={['#070709', 14.5, 34]} />

      <ScenePrewarmer onExperienceReady={handleExperienceReady} />
      <CellOptics samples={quality.tier === 'high' ? 4 : 0} />
      <TestCell reduced={reducedMotion} resolution={quality.tier === 'low' ? 0 : Math.min(768, quality.reflectorResolution)} />
      <StudioLighting cover={cover}
        quality={quality}
        activeShot={activeShot}
        overrideLighting={overrideLighting}
        pointerRef={pointerRef}
        reducedMotion={reducedMotion}
      />
      <StudioEnvironment cover={cover}
        quality={quality}
        vehicleReady={vehicleReady}
        explodeProgressRef={engineering.explodeProgressRef}
        pointerRef={pointerRef}
        reducedMotion={reducedMotion}
      />
      <VolumetricAtmosphere
        cover={cover}
        reducedMotion={reducedMotion}
        enabled={quality.enableAtmosphericShader}
      />
      <Suspense fallback={null}>
        <StudioDeconstruction reducedMotion={reducedMotion} />
        <MidnightRaceTrack reducedMotion={reducedMotion} />
        <StoneMonolithDrop
          cover={cover}
          experienceReady={stageUnveiled}
          reducedMotion={reducedMotion}
        />
      </Suspense>
      <PaintSplashFX cover={cover} reducedMotion={reducedMotion} />
      <VehicleStage cover={cover}
        quality={quality}
        activeShot={activeShot}
        activeRevealAct={activeRevealActObj?.id ?? null}
        drsOpen={drsOpen}
        engineering={engineering}
        reducedMotion={reducedMotion}
        onVehicleReady={handleVehicleReady}
      />
      <HoverInteractionController
        cover={cover}
        vehicleReady={vehicleReady}
        pointerRef={pointerRef}
        reducedMotion={reducedMotion}
      />
      <CameraDirector
        cover={cover}
        activeShot={activeShot}
        orbitMode={orbitMode}
        vehicleReady={stageUnveiled}
        pointerRef={pointerRef}
        reducedMotion={reducedMotion}
        resetSignal={resetSignal}
        reveal={reveal}
        engineering={engineering}
        onOrbitStateChange={onOrbitStateChange}
        onAutoOrbitPause={onAutoOrbitPause}
      />
    </CellLighting>
  );
}
