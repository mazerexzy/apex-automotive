import { approach } from '../../animations/story';
import { hoverState } from '../../animations/hoverBus';
import { seismicState } from '../../animations/impactBus';
import { paintSplashState } from '../../animations/paintSplashBus';
import {
  calloutProjection,
  carLiveTransform,
  scrollDirector,
  TRACK_CALLOUTS,
} from '../../animations/scrollDirector';
import { createRail } from './revealRail';
import { type ComponentRef, useMemo, useEffect, useRef, useState } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import {
  ENGINEERING_OVERVIEW_CAMERA,
  ENGINEERING_SUBSYSTEM_MAP,
  type EngineeringSubsystemId,
  evaluateStaggerProgress,
} from '../../config/engineeringData';
import { REVEAL_ACTS, resolveRevealPoint } from '../../config/revealSequence';
import type { EngineeringDirectorControl } from '../engineering/EngineeringHotspots';
import {
  CAMERA_SHOT_MAP,
  type CameraShotId,
  resolveShotPose,
  shortestAngleDelta,
  sphericalToPosition,
} from './cameraPresets';

type OrbitControlsHandle = ComponentRef<typeof OrbitControls>;

export interface RevealDirectorControl {
  active: boolean;
  actIndex: number;
  isPlaying: boolean;
  actProgressRef: React.MutableRefObject<number>;
  onUserInterrupt?: () => void;
}

interface CameraDirectorProps {
  cover: boolean;
  activeShot: CameraShotId;
  orbitMode: boolean;
  vehicleReady: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  resetSignal: number;
  reveal: RevealDirectorControl;
  engineering: EngineeringDirectorControl;
  onOrbitStateChange?: (isModified: boolean) => void;
  onAutoOrbitPause?: () => void;
}

interface DirectorRigState {
  azimuth: number;
  polar: number;
  distance: number;
  targetX: number;
  targetY: number;
  targetZ: number;
  fov: number;
  shiftX: number;
  shiftY: number;
  /** Cinema chase-cam Dutch banking roll (radians, 0 at Studio Hero rest!) */
  roll?: number;
}

/**
 * Film-directed 3D studio camera engine (Stages 3, 4 & 5):
 * - Studio Mode: opening curved dolly-in, 6 curated shots with spherical non-clipping arcs,
 *   tactile mouse parallax, gimbal breathing, and Slow Orbit crane mode.
 * - Reveal Mode: continuous choreographed 6-act camera tracks synchronized to Reveal timeline.
 * - Engineering & Exploded View Mode: explode-adaptive architectural overview framing that
 *   smoothly breathes outward as components separate, plus 6 interactive subsystem macros
 *   that track their floating sub-assemblies in real time.
 */
export function CameraDirector({
  cover,
  activeShot,
  orbitMode,
  vehicleReady,
  pointerRef,
  reducedMotion,
  resetSignal,
  reveal,
  engineering,
  onOrbitStateChange,
  onAutoOrbitPause,
}: CameraDirectorProps) {
  const { camera, size, scene } = useThree();
  const controlsRef = useRef<OrbitControlsHandle>(null);

  const isDraggingRef = useRef(false);
  const isManualRef = useRef(false);
  const isTransitioningRef = useRef(false);
  const elapsed = useRef(0);
  const entrancePlayedRef = useRef(false);
  const prevRevealActiveRef = useRef(reveal.active);
  const prevEngineeringActiveRef = useRef(engineering.active);

  const currentPoseRef = useRef<DirectorRigState>({
    azimuth: 0.74,
    polar: 1.38,
    distance: 7.4,
    targetX: 0,
    targetY: 0.56,
    targetZ: 0.04,
    fov: 34,
    shiftX: 0,
    shiftY: 0,
  });

  const activeTweenRef = useRef<gsap.core.Tween | null>(null);
  const parallaxRef = useRef({ az: 0, pol: 0, dolly: 0 });
  const tempTargetRef = useRef(new THREE.Vector3());
  const tempPosRef = useRef(new THREE.Vector3());
  const tempCabinEyeRef = useRef(new THREE.Vector3());
  const tempCabinLookRef = useRef(new THREE.Vector3());
  const tempProjRef = useRef(new THREE.Vector3());
  const studioFogColRef = useRef(new THREE.Color('#070709'));
  const trackFogColRef = useRef(new THREE.Color('#070f1c'));
  const studioBgColRef = useRef(new THREE.Color('#060608'));
  const trackBgColRef = useRef(new THREE.Color('#040914'));
  const [zoomBounds, setZoomBounds] = useState({ min: 1.85, max: 24 });

  const updateCalloutProjection = () => {
    const activeId = scrollDirector.activeCalloutId;
    const op = scrollDirector.activeCalloutOpacity;
    if (!activeId || op <= 0.02) {
      calloutProjection.activeId = null;
      calloutProjection.opacity = 0;
      return;
    }
    const spec = TRACK_CALLOUTS.find((c) => c.id === activeId);
    if (!spec) {
      calloutProjection.activeId = null;
      calloutProjection.opacity = 0;
      return;
    }
    camera.updateMatrixWorld();
    // Transform car-local 3D callout anchor by the live moving/pitching/rolling Porsche chassis matrix!
    const v = tempProjRef.current
      .set(spec.anchor3D[0], spec.anchor3D[1], spec.anchor3D[2])
      .applyMatrix4(carLiveTransform.matrixWorld);
    v.project(camera);
    calloutProjection.activeId = activeId;
    calloutProjection.opacity = op;
    calloutProjection.screenX = (v.x + 1) * 0.5;
    calloutProjection.screenY = (1 - v.y) * 0.5;
    calloutProjection.inFront = v.z >= -1 && v.z <= 1;
  };

  const applyRigToCamera = (
    rig: DirectorRigState,
    parallaxAz: number,
    parallaxPol: number,
    parallaxDolly: number,
    viewportW: number,
    viewportH: number
  ) => {
    const persp = camera as THREE.PerspectiveCamera;
    if (!persp.isPerspectiveCamera) return;

    const clampedPolar = THREE.MathUtils.clamp(rig.polar + parallaxPol, 0.34, Math.PI / 2 - 0.032);
    // Keep camera inside intact studio walls, relaxing once walls shatter open onto the midnight track!
    const requested = Math.max(1.8, rig.distance + parallaxDolly);
    const roomRadius = THREE.MathUtils.lerp(9.8, 28.0, scrollDirector.studioBreakup);
    const wall = (roomRadius - Math.hypot(rig.targetX, rig.targetZ)) / Math.sin(clampedPolar);
    const ceiling = (THREE.MathUtils.lerp(7.4, 24.0, scrollDirector.studioBreakup) - rig.targetY) / Math.cos(clampedPolar);
    const effectiveDistance = Math.min(requested, wall, ceiling);
    const fov = THREE.MathUtils.radToDeg(2 * Math.atan(
      Math.tan(THREE.MathUtils.degToRad(rig.fov / 2)) * requested / effectiveDistance
    ));

    tempTargetRef.current.set(rig.targetX, rig.targetY, rig.targetZ);
    sphericalToPosition(
      tempTargetRef.current,
      effectiveDistance,
      clampedPolar,
      rig.azimuth + parallaxAz,
      tempPosRef.current
    );

    camera.position.copy(tempPosRef.current);

    if (Math.abs(persp.fov - fov) > 0.005) {
      persp.fov = fov;
    }
    if (Math.abs(persp.near - 0.15) > 0.002) {
      persp.near = 0.15;
    }

    persp.setViewOffset(viewportW, viewportH, rig.shiftX, rig.shiftY, viewportW, viewportH);
    persp.updateProjectionMatrix();

    if (controlsRef.current) {
      controlsRef.current.minDistance = Math.min(controlsRef.current.minDistance, effectiveDistance);
      controlsRef.current.target.copy(tempTargetRef.current);
      controlsRef.current.update();
    } else {
      camera.lookAt(tempTargetRef.current);
    }

    // Apply cinema Dutch banking roll strictly AFTER lookAt/controls.update() for dynamic chase-cam attitude!
    if (rig.roll && Math.abs(rig.roll) > 0.0002) {
      camera.rotateZ(rig.roll);
      camera.updateMatrixWorld();
    }

    const tr = scrollDirector.trackReveal;
    const openSpace = Math.max(tr, scrollDirector.studioBreakup);
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.color.copy(studioFogColRef.current).lerp(trackFogColRef.current, tr);
      scene.fog.near = THREE.MathUtils.lerp(effectiveDistance + 2.6, 26.0, openSpace);
      scene.fog.far = THREE.MathUtils.lerp(effectiveDistance + 21.0, 140.0, openSpace);
    }
    if (scene.background instanceof THREE.Color) {
      scene.background.copy(studioBgColRef.current).lerp(trackBgColRef.current, tr);
    }

    updateCalloutProjection();
  };

  const syncRigFromLiveCamera = () => {
    const controls = controlsRef.current;
    const target = controls ? controls.target : tempTargetRef.current.set(0, 0.56, 0.04);
    const offset = camera.position.clone().sub(target);
    const sph = new THREE.Spherical().setFromVector3(offset);
    const persp = camera as THREE.PerspectiveCamera;

    currentPoseRef.current.azimuth = sph.theta;
    currentPoseRef.current.polar = sph.phi;
    currentPoseRef.current.distance = sph.radius;
    currentPoseRef.current.targetX = target.x;
    currentPoseRef.current.targetY = target.y;
    currentPoseRef.current.targetZ = target.z;
    if (persp.isPerspectiveCamera) {
      currentPoseRef.current.fov = persp.fov;
    }
  };

  const rail = useMemo(() => createRail(size.width, size.height), [size.width, size.height]);
  const evaluateRevealActPose = (actIndex: number, progress: number) => ({
    rig: rail(actIndex + progress), minDistance: 1.8, maxDistance: Math.max(28, 14 * size.height / size.width),
  });

  /**
   * Compute explode-adaptive Engineering camera pose (either architectural overview
   * or a macro camera locked onto one of the 6 floating subsystems).
   */
  const evaluateEngineeringPose = (
    selectedSubsystem: EngineeringSubsystemId | null,
    explodeProgress: number,
    viewportW: number,
    viewportH: number
  ): { rig: DirectorRigState; minDistance: number; maxDistance: number } => {
    const p = THREE.MathUtils.clamp(explodeProgress, 0, 1);
    const isMobile = viewportW <= 900;

    if (!selectedSubsystem) {
      const base = resolveRevealPoint(ENGINEERING_OVERVIEW_CAMERA, viewportW, viewportH);
      const distanceBoost = p * (isMobile ? Math.max(3.2, base.distance * 0.42) : 2.65);
      return {
        rig: {
          azimuth: base.azimuth + (reducedMotion ? 0 : p * 0.47),
          polar: base.polar - (reducedMotion ? 0 : 0.36 * Math.sin(p * Math.PI) + p * 0.27),
          distance: base.distance + distanceBoost,
          targetX: base.target.x,
          targetY: base.target.y + p * 0.28,
          targetZ: base.target.z - p * 0.04,
          fov: base.fov,
          shiftX: base.shiftX,
          shiftY: base.shiftY + (isMobile ? 0 : viewportH * 0.024 * p),
        },
        minDistance: Math.max(2.6, base.minDistance * 0.72),
        maxDistance: Math.max(base.maxDistance + 4.5, 18),
      };
    }

    const sub = ENGINEERING_SUBSYSTEM_MAP[selectedSubsystem];
    const base = resolveRevealPoint(sub.macroCamera, viewportW, viewportH);
    const subT = evaluateStaggerProgress(p, sub.hotspotWindow[0], sub.hotspotWindow[1]);
    const distanceBoost = subT * sub.explodedDistanceBoost * (isMobile ? 1.3 : 1.0);

    return {
      rig: {
        azimuth: base.azimuth,
        polar: base.polar,
        distance: base.distance + distanceBoost,
        targetX: base.target.x + sub.hotspotExplodeOffset[0] * subT * 0.65,
        targetY: base.target.y + sub.hotspotExplodeOffset[1] * subT * 0.75,
        targetZ: base.target.z + sub.hotspotExplodeOffset[2] * subT * 0.75,
        fov: base.fov,
        shiftX: base.shiftX,
        shiftY: base.shiftY,
      },
      minDistance: Math.max(1.8, base.minDistance * 0.75),
      maxDistance: Math.max(base.maxDistance + 4.0, 15),
    };
  };

  /** Generic curved spherical-arc flight to any target DirectorRigState */
  const flyToRig = (
    destination: DirectorRigState,
    minDist: number,
    maxDist: number,
    duration: number,
    ease = 'power3.inOut'
  ) => {
    setZoomBounds({ min: minDist, max: maxDist });
    if (controlsRef.current) {
      controlsRef.current.minDistance = minDist;
      controlsRef.current.maxDistance = maxDist;
    }

    activeTweenRef.current?.kill();

    if (reducedMotion || duration <= 0) {
      currentPoseRef.current = { ...destination };
      parallaxRef.current = { az: 0, pol: 0, dolly: 0 };
      isTransitioningRef.current = false;
      isManualRef.current = false;
      onOrbitStateChange?.(false);
      applyRigToCamera(currentPoseRef.current, 0, 0, 0, size.width, size.height);
      return;
    }

    syncRigFromLiveCamera();
    const start = { ...currentPoseRef.current };
    const deltaAz = shortestAngleDelta(start.azimuth, destination.azimuth);
    const endAz = start.azimuth + deltaAz;
    const arcClearance = Math.min(1.15, Math.abs(deltaAz) * 0.42);

    isTransitioningRef.current = true;
    isManualRef.current = false;
    onOrbitStateChange?.(false);

    const progressProxy = { t: 0 };
    activeTweenRef.current = gsap.to(progressProxy, {
      t: 1,
      duration,
      ease,
      onUpdate: () => {
        const p = progressProxy.t;
        const radialLift = Math.sin(p * Math.PI) * arcClearance;

        currentPoseRef.current.azimuth = THREE.MathUtils.lerp(start.azimuth, endAz, p);
        currentPoseRef.current.polar = THREE.MathUtils.lerp(start.polar, destination.polar, p);
        currentPoseRef.current.distance =
          THREE.MathUtils.lerp(start.distance, destination.distance, p) + radialLift;
        currentPoseRef.current.targetX = THREE.MathUtils.lerp(start.targetX, destination.targetX, p);
        currentPoseRef.current.targetY = THREE.MathUtils.lerp(start.targetY, destination.targetY, p);
        currentPoseRef.current.targetZ = THREE.MathUtils.lerp(start.targetZ, destination.targetZ, p);
        currentPoseRef.current.fov = THREE.MathUtils.lerp(start.fov, destination.fov, p);
        currentPoseRef.current.shiftX = THREE.MathUtils.lerp(start.shiftX, destination.shiftX, p);
        currentPoseRef.current.shiftY = THREE.MathUtils.lerp(start.shiftY, destination.shiftY, p);

        parallaxRef.current.az *= 0.9;
        parallaxRef.current.pol *= 0.9;
        parallaxRef.current.dolly *= 0.9;

        applyRigToCamera(
          currentPoseRef.current,
          parallaxRef.current.az,
          parallaxRef.current.pol,
          parallaxRef.current.dolly,
          size.width,
          size.height
        );
      },
      onComplete: () => {
        currentPoseRef.current = { ...destination };
        isTransitioningRef.current = false;
        applyRigToCamera(currentPoseRef.current, 0, 0, 0, size.width, size.height);
      },
    });
  };

  const flyToShot = (
    shotId: CameraShotId,
    durationOverride?: number,
    easeOverride = 'power3.inOut'
  ) => {
    const preset = CAMERA_SHOT_MAP[shotId];
    const resolved = resolveShotPose(preset, size.width, size.height, cover);
    flyToRig(
      {
        azimuth: resolved.azimuth,
        polar: resolved.polar,
        distance: resolved.distance,
        targetX: resolved.target.x,
        targetY: resolved.target.y,
        targetZ: resolved.target.z,
        fov: resolved.fov,
        shiftX: resolved.shiftX,
        shiftY: resolved.shiftY,
      },
      resolved.minDistance,
      resolved.maxDistance,
      durationOverride ?? preset.duration,
      easeOverride
    );
  };

  // 1. Opening establishing cinematic dolly-in once GLB mounts
  useEffect(() => {
    if (!vehicleReady || entrancePlayedRef.current) return;
    entrancePlayedRef.current = true;

    if (engineering.active) {
      const { rig, minDistance, maxDistance } = evaluateEngineeringPose(
        engineering.selectedSubsystem,
        engineering.explodeProgressRef.current,
        size.width,
        size.height
      );
      flyToRig(rig, minDistance, maxDistance, reducedMotion ? 0 : 1.35);
      return;
    }

    if (reveal.active) {
      const act = REVEAL_ACTS[reveal.actIndex] ?? REVEAL_ACTS[0];
      const { rig, minDistance, maxDistance } = evaluateRevealActPose(
        reveal.actIndex,
        reveal.actProgressRef.current
      );
      flyToRig(rig, minDistance, maxDistance, reducedMotion ? 0 : act.entryDuration);
      return;
    }

    const heroShot = CAMERA_SHOT_MAP[activeShot];
    const resolved = resolveShotPose(heroShot, size.width, size.height, cover);

    setZoomBounds({ min: resolved.minDistance, max: resolved.maxDistance });
    if (controlsRef.current) {
      controlsRef.current.minDistance = resolved.minDistance;
      controlsRef.current.maxDistance = resolved.maxDistance;
    }

    if (reducedMotion) {
      flyToShot(activeShot, 0);
      return;
    }

    const entranceStart: DirectorRigState = {
      azimuth: resolved.azimuth - 0.58,
      polar: 1.48,
      distance: resolved.distance * 0.8,
      targetX: resolved.target.x,
      targetY: resolved.target.y + 0.06,
      targetZ: resolved.target.z + 0.7,
      fov: resolved.fov + 3.5,
      shiftX: resolved.shiftX,
      shiftY: resolved.shiftY,
    };

    currentPoseRef.current = { ...entranceStart };
    applyRigToCamera(entranceStart, 0, 0, 0, size.width, size.height);
    flyToShot(activeShot, 2.35, 'power3.out');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vehicleReady]);

  // 2. React to Studio shot switches when in Studio Hero mode
  useEffect(() => {
    if (!entrancePlayedRef.current || reveal.active || engineering.active) return;
    flyToShot(activeShot);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeShot, cover]);

  // One continuous rail. Chapter labels and light cues never interrupt camera motion.
  useEffect(() => {
    if (!entrancePlayedRef.current) return;
    if (reveal.active) {
      activeTweenRef.current?.kill();
      isTransitioningRef.current = false;
      isManualRef.current = false;
      onOrbitStateChange?.(false);
      setZoomBounds({ min: 1.8, max: Math.max(28, 14 * size.height / size.width) });
    } else if (prevRevealActiveRef.current && !engineering.active) {
      flyToShot(activeShot, 1.05, 'power2.inOut');
    }
    prevRevealActiveRef.current = reveal.active;
  }, [reveal.active]);

  // 4. React to entering/exiting Engineering mode or focusing a Subsystem macro
  useEffect(() => {
    if (!entrancePlayedRef.current) return;

    if (engineering.active) {
      const { rig, minDistance, maxDistance } = evaluateEngineeringPose(
        engineering.selectedSubsystem,
        engineering.explodeProgressRef.current,
        size.width,
        size.height
      );
      const isEntering = !prevEngineeringActiveRef.current;
      flyToRig(rig, minDistance, maxDistance, isEntering ? 0.42 : 1.2, isEntering ? 'power2.out' : 'power3.inOut');
    } else if (prevEngineeringActiveRef.current && !reveal.active) {
      flyToShot(activeShot, 1.45, 'power3.inOut');
    }

    prevEngineeringActiveRef.current = engineering.active;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [engineering.active, engineering.selectedSubsystem]);

  // A new native scroll gesture releases a previous orbit or touch interaction.
  useEffect(() => {
    if (!cover && !reveal.active && !engineering.active) return;
    const resumeTrack = () => {
      if (isDraggingRef.current) return;
      if (isManualRef.current) onOrbitStateChange?.(false);
      isManualRef.current = false;
      activeTweenRef.current?.kill();
      isTransitioningRef.current = false;
    };
    window.addEventListener('scroll', resumeTrack, { passive: true });
    return () => window.removeEventListener('scroll', resumeTrack);
  }, [cover, engineering.active, reveal.active, onOrbitStateChange]);

  // 5. Resume smoothly onto Reveal track if user clicks PLAY after manual drag
  useEffect(() => {
    if (!reveal.active || !reveal.isPlaying || !isManualRef.current) return;
    const { rig, minDistance, maxDistance } = evaluateRevealActPose(
      reveal.actIndex,
      reveal.actProgressRef.current
    );
    flyToRig(rig, minDistance, maxDistance, 0.95, 'power2.inOut');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reveal.isPlaying]);

  // 6. Explicit Reset View trigger
  useEffect(() => {
    if (resetSignal === 0) return;
    if (engineering.active) {
      const { rig, minDistance, maxDistance } = evaluateEngineeringPose(
        engineering.selectedSubsystem,
        engineering.explodeProgressRef.current,
        size.width,
        size.height
      );
      flyToRig(rig, minDistance, maxDistance, 1.0, 'power3.inOut');
    } else if (reveal.active) {
      const { rig, minDistance, maxDistance } = evaluateRevealActPose(
        reveal.actIndex,
        reveal.actProgressRef.current
      );
      flyToRig(rig, minDistance, maxDistance, 1.0, 'power3.inOut');
    } else {
      flyToShot(activeShot, 1.15, 'power3.inOut');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetSignal]);

  const previousSize = useRef(size);

  // 7. Keep responsive lens shift & distance calibrated seamlessly on viewport resize
  useEffect(() => {
    if (previousSize.current.width !== size.width || previousSize.current.height !== size.height) {
      previousSize.current = size;
      activeTweenRef.current?.kill();
      isTransitioningRef.current = false;
      isManualRef.current = false;
      onOrbitStateChange?.(false);
    }
    if (engineering.active) {
      const { rig, minDistance, maxDistance } = evaluateEngineeringPose(
        engineering.selectedSubsystem,
        engineering.explodeProgressRef.current,
        size.width,
        size.height
      );
      setZoomBounds({ min: minDistance, max: maxDistance });
      if (controlsRef.current) {
        controlsRef.current.minDistance = minDistance;
        controlsRef.current.maxDistance = maxDistance;
      }
      if (!isTransitioningRef.current && !isManualRef.current) {
        currentPoseRef.current = rig;
        applyRigToCamera(
          currentPoseRef.current,
          parallaxRef.current.az,
          parallaxRef.current.pol,
          parallaxRef.current.dolly,
          size.width,
          size.height
        );
      }
    } else if (reveal.active) {
      const { rig, minDistance, maxDistance } = evaluateRevealActPose(
        reveal.actIndex,
        reveal.actProgressRef.current
      );
      setZoomBounds({ min: minDistance, max: maxDistance });
      if (controlsRef.current) {
        controlsRef.current.minDistance = minDistance;
        controlsRef.current.maxDistance = maxDistance;
      }
      if (!isTransitioningRef.current && !isManualRef.current) {
        currentPoseRef.current = rig;
        applyRigToCamera(
          currentPoseRef.current,
          parallaxRef.current.az,
          parallaxRef.current.pol,
          parallaxRef.current.dolly,
          size.width,
          size.height
        );
      }
    } else {
      const preset = CAMERA_SHOT_MAP[activeShot];
      const resolved = resolveShotPose(preset, size.width, size.height, cover);

      setZoomBounds({ min: resolved.minDistance, max: resolved.maxDistance });
      if (controlsRef.current) {
        controlsRef.current.minDistance = resolved.minDistance;
        controlsRef.current.maxDistance = resolved.maxDistance;
      }

      if (!isTransitioningRef.current && !isManualRef.current) {
        currentPoseRef.current = {
          azimuth: orbitMode ? currentPoseRef.current.azimuth : resolved.azimuth,
          polar: resolved.polar,
          distance: resolved.distance,
          targetX: resolved.target.x,
          targetY: resolved.target.y,
          targetZ: resolved.target.z,
          fov: resolved.fov,
          shiftX: resolved.shiftX,
          shiftY: resolved.shiftY,
        };
        applyRigToCamera(
          currentPoseRef.current,
          parallaxRef.current.az,
          parallaxRef.current.pol,
          parallaxRef.current.dolly,
          size.width,
          size.height
        );
      }
    }

    return () => {
      const persp = camera as THREE.PerspectiveCamera;
      if (persp.isPerspectiveCamera) {
        persp.clearViewOffset();
        persp.updateProjectionMatrix();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size.width, size.height]);

  useEffect(() => {
    return () => {
      activeTweenRef.current?.kill();
    };
  }, []);

  // 8. Per-frame camera choreography: Engineering adaptive tracking, Reveal living track, OR Studio Hero
  useFrame((state, delta) => {
    if (cover && !orbitMode && !isDraggingRef.current && !isManualRef.current) {
      activeTweenRef.current?.kill();
      activeTweenRef.current = null;
      isTransitioningRef.current = false;
      const p = approach.current;
      const aspect = size.width / size.height;
      const tall = aspect < 0.85;
      const { smoothstep, lerp } = THREE.MathUtils;
      if (vehicleReady) elapsed.current += Math.min(0.4, delta);
      const time = reducedMotion ? 0 : elapsed.current;
      const entry = reducedMotion || scrollDirector.qaScrollActive ? 0 : 1 - smoothstep(time, 0, 2.1);
      const sway =
        scrollDirector.qaScrollActive ? 0 : (1 - smoothstep(p, 0, 0.05)) * Math.sin(time * 0.2);

      const rig = currentPoseRef.current;

      // Base Monolith Hero framing (p = 0 & p = 1.000 cyclic match!) — 100% preserved!
      const lens = tall ? 50 : 30;
      const baseSpan = Math.max(tall ? 4.95 : 5.92, aspect * 3.28);
      const baseDist = baseSpan / (2 * aspect * Math.tan(THREE.MathUtils.degToRad(lens / 2)));

      if (reducedMotion || p <= 0.001 || p >= 0.994) {
        const quakeScale = reducedMotion ? 0 : 1;
        const splashKick = reducedMotion ? 0 : paintSplashState.energy;
        rig.azimuth = 0.615 + 0.032 * sway - entry * 0.14;
        rig.polar = 1.476 + entry * 0.025;
        rig.distance = baseDist * (1 + entry * 0.11 + 0.015 * sway - splashKick * 0.016);
        rig.targetX = 0;
        rig.targetY = 0.57 + seismicState.offsetY * quakeScale;
        rig.targetZ = 0.02;
        rig.fov = lens + seismicState.fovKick * quakeScale + splashKick * 1.15;
        rig.shiftX = 0;
        rig.shiftY = -size.height * (tall ? 0.015 : 0.012);
        rig.roll = 0;
      } else {
        // =========================================================================
        // 4-ACT CYCLIC FILM CAMERA CHOREOGRAPHY (`0.000 -> 1.000 ↻ 0.000`):
        // Act I   (0.000): Calm 30mm Studio Monolith Hero
        // Act II  (0.024..0.615): Studio Shatter -> Midnight Track & 4 Exterior Showcases
        // Act III (0.615..0.932): Continuous 6-DOF Fly-Through INSIDE the Moving Cockpit
        // Act IV  (0.932..1.000): Reverse Studio Reconstruction -> Exact Hero Rest (Loop!)
        // Knots: [journey, az, polar, distMul, targetX, targetY, targetZ, fovDelta, shiftX, shiftY, rollRad]
        // =========================================================================
        const distScale = tall ? 0.84 : 1.0;
        const mobFov = tall ? 7.0 : 0.0;
        const mobY = tall ? 0.095 : 0.0;
        const knots: number[][] = [
          // 0.000: Calm 30mm Studio Monolith Hero Rest (exact verified framing!)
          [0.000, 0.615, 1.476, 1.00, 0.00, 0.57, 0.02, 0.0, 0.0, tall ? -0.015 : -0.012, 0.0],
          // 0.095: SEISMIC SHATTER PUSH-THROUGH — Low wide aggressive nose-rush with -4.3° Dutch bank!
          [0.095, 0.34, 1.522, 0.77 * distScale, 0.02, 0.52, 0.45, 12.5 + mobFov, 0.0, tall ? 0.04 : -0.01, -0.074],
          // 0.155: HIGH AERIAL CRANE REVEAL -> FPV DIVE onto curving midnight circuit!
          [0.155, -0.26, 1.05, 1.06 * distScale, 0.04, 0.54, 0.28, 14.5 + mobFov, 0.0, mobY * 0.6, 0.068],
          // 0.230: CALLOUT 01 (FRONT AERO & LIFTED WEISSACH HOOD)
          [0.230, 0.38, 1.385, 0.70 * distScale, 0.06, 0.56, 1.15, 6.2 + mobFov, tall ? 0.0 : -0.108, tall ? mobY : 0.032, 0.052],
          // 0.340: CALLOUT 02 (TELESCOPED FRONT WHEEL & 750°C PCCB ROTOR)
          [0.340, 0.54, 1.495, 0.74 * distScale, 0.34, 0.44, 0.76, 8.0 + mobFov, tall ? 0.0 : 0.128, tall ? mobY : -0.012, -0.058],
          // 0.450: CALLOUT 03 (ACTIVE SWAN-NECK DRS & WINGTIP CONDENSATION VORTICES)
          [0.450, 2.30, 1.285, 0.81 * distScale, 0.06, 0.76, -1.02, 9.6 + mobFov, tall ? 0.0 : -0.125, tall ? mobY : 0.088, 0.065],
          // 0.560: CALLOUT 04 (4.0L FLAT-SIX & TITANIUM EXHAUST FLAMES)
          [0.560, 2.66, 1.462, 0.78 * distScale, 0.06, 0.52, -1.04, 11.4 + mobFov, tall ? 0.0 : -0.172, tall ? mobY : 0.022, -0.048],
          // 0.640: Smooth exterior driver-side sweep before cabin entry glide
          [0.640, 1.92, 1.38, 0.58 * distScale, 0.16, 0.74, -0.22, 12.0 + mobFov, 0.0, 0.0, -0.02],
          // 0.934: Punchy kinetic whip-out & braking tension as studio walls/floor/LED arcs slam shut!
          [0.934, 0.79, 1.448, 0.83 * distScale, 0.00, 0.56, 0.08, 9.2 + mobFov, 0.0, tall ? -0.012 : -0.012, -0.026],
          // 0.960: Crisp establishing pull-back right as gallery seals & A-P-E-X begin plunging from ceiling ring!
          [0.960, 0.635, 1.472, 0.97, 0.00, 0.57, 0.03, 1.8, 0.0, tall ? -0.015 : -0.012, 0.0],
          // 0.988: EXACT SCENE 1 HERO REST (100% bit-for-bit identical to 0.000 -> seamless cyclic loop!)
          [0.988, 0.615, 1.476, 1.00, 0.00, 0.57, 0.02, 0.0, 0.0, tall ? -0.015 : -0.012, 0.0],
          // 1.000: Hold exact Scene 1 Hero Rest
          [1.000, 0.615, 1.476, 1.00, 0.00, 0.57, 0.02, 0.0, 0.0, tall ? -0.015 : -0.012, 0.0],
        ];

        const evalCatmull = (table: number[][], tVal: number) => {
          let seg = 0;
          while (seg < table.length - 2 && tVal > table[seg + 1][0]) seg++;
          const k0 = table[Math.max(0, seg - 1)];
          const k1 = table[seg];
          const k2 = table[seg + 1];
          const k3 = table[Math.min(table.length - 1, seg + 2)];
          const spanT = Math.max(0.0001, k2[0] - k1[0]);
          const u = THREE.MathUtils.clamp((tVal - k1[0]) / spanT, 0, 1);
          const u2 = u * u;
          const u3 = u2 * u;
          return (col: number) => {
            const p0 = k0[col];
            const p1 = k1[col];
            const p2 = k2[col];
            const p3 = k3[col];
            const m1 = 0.5 * (p2 - p0);
            const m2 = 0.5 * (p3 - p1);
            return (
              (2 * u3 - 3 * u2 + 1) * p1 +
              (u3 - 2 * u2 + u) * m1 +
              (-2 * u3 + 3 * u2) * p2 +
              (u3 - u2) * m2
            );
          };
        };

        const sample = evalCatmull(knots, p);

        const quakeScale = Math.max(1 - smoothstep(p, 0.02, 0.14), smoothstep(p, 0.946, 0.956));
        const cabinBlend = smoothstep(p, 0.618, 0.668) * (1 - smoothstep(p, 0.888, 0.926));

        // Visceral high-speed Russian-Arm chase camera road vibration (subtler & steadier inside cockpit!)
        const roadVib =
          scrollDirector.qaScrollActive
            ? 0
            : (scrollDirector.trackSpeed * (0.38 + 0.72 * Math.min(1, scrollDirector.speed)) +
                scrollDirector.exhaustFlame * 0.45) *
              (1 - cabinBlend * 0.82);
        const vibY = roadVib * Math.sin(time * 26.0) * 0.0052;
        const vibAz = roadVib * Math.cos(time * 19.5) * 0.0020;
        const vibRoll = roadVib * Math.sin(time * 23.0) * 0.0042;

        // Elastic chase-cam tracking of the carving/surging Porsche
        const carFollowX = carLiveTransform.position.x * 0.82;
        const carFollowZ = carLiveTransform.position.z * 0.74;

        rig.azimuth = sample(1) + 0.032 * sway - entry * 0.14 + vibAz;
        rig.polar = sample(2) + entry * 0.025;
        rig.distance = Math.max(2.05, baseDist * sample(3) * (1 + entry * 0.11));
        rig.targetX = sample(4) + carFollowX;
        rig.targetY = sample(5) + seismicState.offsetY * quakeScale + vibY;
        rig.targetZ = sample(6) + carFollowZ;
        rig.fov = lens + sample(7) + scrollDirector.fovKick + seismicState.fovKick * quakeScale;
        rig.shiftX = sample(8) * size.width * (1 - cabinBlend);
        rig.shiftY = sample(9) * size.height * (1 - cabinBlend);
        rig.roll = sample(10) + vibRoll;

        // =========================================================================
        // ACT III: DIRECT 6-DOF CAR-LOCAL COCKPIT FLY-THROUGH BLEND (`0.618..0.932`)
        // Millimeter-verified cabin eye/look spline passing cleanly through rolled-down driver window!
        // =========================================================================
        if (cabinBlend > 0.002) {
          const persp = camera as THREE.PerspectiveCamera;
          const damp = 1 - Math.exp(-delta * 3.6);
          const tilt = parallaxRef.current;
          tilt.az = lerp(tilt.az, -pointerRef.current.x * 0.042, damp);
          tilt.pol = lerp(tilt.pol, -pointerRef.current.y * 0.022, damp);

          // 1. Evaluate exterior camera world position & target cleanly first
          const clampedPolar = THREE.MathUtils.clamp(rig.polar + tilt.pol, 0.34, Math.PI / 2 - 0.032);
          const requested = Math.max(1.8, rig.distance);
          const roomRadius = THREE.MathUtils.lerp(9.8, 28.0, scrollDirector.studioBreakup);
          const wall = (roomRadius - Math.hypot(rig.targetX, rig.targetZ)) / Math.sin(clampedPolar);
          const ceiling = (THREE.MathUtils.lerp(7.4, 24.0, scrollDirector.studioBreakup) - rig.targetY) / Math.cos(clampedPolar);
          const extDist = Math.min(requested, wall, ceiling);
          const extFov = THREE.MathUtils.radToDeg(
            2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(rig.fov / 2)) * requested / extDist)
          );
          tempTargetRef.current.set(rig.targetX, rig.targetY, rig.targetZ);
          sphericalToPosition(tempTargetRef.current, extDist, clampedPolar, rig.azimuth + tilt.az, tempPosRef.current);

          // 2. Evaluate millimeter-verified 6-DOF car-local Cockpit Fly-Through Spline!
          // [journey, eyeX, eyeY, eyeZ, lookX, lookY, lookZ, fov, rollRad]
          const cabinKnots: number[][] = [
            // Entry glide cleanly above driver door sill looking into cabin
            [0.618, 1.42, 1.09, -0.48, 0.16, 0.80, 0.30, tall ? 54 : 44, -0.02],
            // Gliding cleanly THROUGH the rolled-down upper driver window aperture
            [0.662, 0.56, 1.03, -0.34, 0.22, 0.80, 0.40, tall ? 58 : 48, 0.0],
            // BEAT 05 (0.708): DRIVER INTERFACE — Race-Tex Wheel, 9,000 RPM Cluster, PCM & Windshield Track!
            [0.708, 0.31, 0.96, tall ? -0.42 : -0.35, 0.20, 0.79, 0.48, tall ? 66 : 52, 0.0],
            // Smooth sweep across cabin center toward passenger vantage
            [0.748, -0.08, 0.965, -0.30, 0.14, 0.76, 0.38, tall ? 60 : 50, 0.015],
            // BEAT 06 (0.785): TRACK TELEMETRY — 7-Speed PDK, Carbon Console, 10.9" PCM OLED & Sport Chrono!
            [0.785, -0.41, 0.97, tall ? -0.28 : -0.24, 0.05, 0.735, 0.32, tall ? 58 : 48, 0.018],
            // Smooth arc forward along passenger dash corner looking diagonally back at full CFRP bucket seats
            [0.824, -0.44, 0.985, 0.06, 0.18, 0.73, -0.18, tall ? 60 : 50, 0.0],
            // BEAT 07 (0.860): WEISSACH COCKPIT — 100% INSIDE CABIN framing BOTH sculpted Guards Red CFRP Buckets!
            [0.860, tall ? -0.42 : -0.46, 0.99, tall ? 0.28 : 0.24, 0.22, 0.71, -0.28, tall ? 62 : 52, -0.014],
            // Clean high glide back out through open driver window aperture above door beltline!
            [0.904, 0.74, 1.09, 0.18, 0.02, 0.68, -0.04, tall ? 52 : 44, 0.0],
            // Smooth unobstructed exit pull-back along driver front-3/4 corridor toward Hero!
            [0.932, 2.50, 1.18, 2.55, 0.00, 0.60, 0.04, tall ? 50 : 38, 0.0],
          ];
          const cSample = evalCatmull(cabinKnots, p);
          const subtleCabinVib = scrollDirector.qaScrollActive
            ? 0
            : Math.sin(time * 22.0) * 0.0014 * scrollDirector.trackSpeed;

          tempCabinEyeRef.current
            .set(cSample(1), cSample(2) + subtleCabinVib, cSample(3))
            .applyMatrix4(carLiveTransform.matrixWorld);
          tempCabinLookRef.current
            .set(
              cSample(4) - pointerRef.current.x * 0.06,
              cSample(5) + pointerRef.current.y * 0.04,
              cSample(6)
            )
            .applyMatrix4(carLiveTransform.matrixWorld);

          // 3. Blend seamlessly between Exterior & Cockpit eye, lookTarget, FOV, Near Clip & Roll!
          tempPosRef.current.lerp(tempCabinEyeRef.current, cabinBlend);
          tempTargetRef.current.lerp(tempCabinLookRef.current, cabinBlend);
          const finalFov = lerp(extFov, cSample(7), cabinBlend);
          const finalRoll = lerp(rig.roll ?? 0, cSample(8), cabinBlend);

          camera.position.copy(tempPosRef.current);
          if (persp.isPerspectiveCamera) {
            persp.fov = finalFov;
            persp.near = lerp(0.15, 0.035, cabinBlend);
            persp.setViewOffset(size.width, size.height, rig.shiftX, rig.shiftY, size.width, size.height);
            persp.updateProjectionMatrix();
          }
          if (controlsRef.current) {
            controlsRef.current.minDistance = 0.2;
            controlsRef.current.target.copy(tempTargetRef.current);
            controlsRef.current.update();
          } else {
            camera.lookAt(tempTargetRef.current);
          }
          if (Math.abs(finalRoll) > 0.0002) {
            camera.rotateZ(finalRoll);
            camera.updateMatrixWorld();
          }

          const tr = scrollDirector.trackReveal;
          if (scene.fog instanceof THREE.Fog) {
            scene.fog.color.copy(studioFogColRef.current).lerp(trackFogColRef.current, tr);
            scene.fog.near = lerp(14.0, 26.0, tr);
            scene.fog.far = lerp(34.0, 140.0, tr);
          }
          if (scene.background instanceof THREE.Color) {
            scene.background.copy(studioBgColRef.current).lerp(trackBgColRef.current, tr);
          }

          updateCalloutProjection();
          return;
        }
      }

      const quakeScale = reducedMotion
        ? 0
        : Math.max(1 - smoothstep(p, 0.02, 0.14), smoothstep(p, 0.946, 0.956));
      const damp = reducedMotion ? 1 : 1 - Math.exp(-delta * 3.6);
      const tilt = parallaxRef.current;
      tilt.az = lerp(tilt.az, reducedMotion ? 0 : -pointerRef.current.x * 0.042, damp);
      tilt.pol = lerp(tilt.pol, reducedMotion ? 0 : -pointerRef.current.y * 0.022, damp);
      if (controlsRef.current) {
        controlsRef.current.minDistance = 1.8;
        controlsRef.current.maxDistance = 32;
      }
      applyRigToCamera(
        rig,
        tilt.az + seismicState.roll * quakeScale,
        tilt.pol + seismicState.pitch * quakeScale,
        0,
        size.width,
        size.height
      );
      return;
    }
    if (isTransitioningRef.current || isDraggingRef.current) {
      return;
    }

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    // Engineering Mode: smoothly breathe camera distance/target to match live Exploded View expansion
    if (engineering.active) {
      if (isManualRef.current) return;

      const { rig } = evaluateEngineeringPose(
        engineering.selectedSubsystem,
        engineering.explodeProgressRef.current,
        size.width,
        size.height
      );

      const trackLerp = 1 - Math.exp(-dt * 4.8);
      currentPoseRef.current.azimuth = THREE.MathUtils.lerp(
        currentPoseRef.current.azimuth,
        rig.azimuth,
        trackLerp
      );
      currentPoseRef.current.polar = THREE.MathUtils.lerp(
        currentPoseRef.current.polar,
        rig.polar,
        trackLerp
      );
      currentPoseRef.current.distance = THREE.MathUtils.lerp(
        currentPoseRef.current.distance,
        rig.distance,
        trackLerp
      );
      currentPoseRef.current.targetX = THREE.MathUtils.lerp(
        currentPoseRef.current.targetX,
        rig.targetX,
        trackLerp
      );
      currentPoseRef.current.targetY = THREE.MathUtils.lerp(
        currentPoseRef.current.targetY,
        rig.targetY,
        trackLerp
      );
      currentPoseRef.current.targetZ = THREE.MathUtils.lerp(
        currentPoseRef.current.targetZ,
        rig.targetZ,
        trackLerp
      );
      currentPoseRef.current.fov = THREE.MathUtils.lerp(
        currentPoseRef.current.fov,
        rig.fov,
        trackLerp
      );
      currentPoseRef.current.shiftX = THREE.MathUtils.lerp(
        currentPoseRef.current.shiftX,
        rig.shiftX,
        trackLerp
      );
      currentPoseRef.current.shiftY = THREE.MathUtils.lerp(
        currentPoseRef.current.shiftY,
        rig.shiftY,
        trackLerp
      );

      if (!reducedMotion) {
        const damp = 1 - Math.exp(-dt * 2.8);
        const isMacro = engineering.selectedSubsystem !== null;
        const desiredAz = -pointerRef.current.x * (isMacro ? 0.04 : 0.065);
        const desiredPol = -pointerRef.current.y * (isMacro ? 0.018 : 0.028);
        const desiredDolly = Math.sin(t * 0.25) * (isMacro ? 0.02 : 0.045);
        parallaxRef.current.az += (desiredAz - parallaxRef.current.az) * damp;
        parallaxRef.current.pol += (desiredPol - parallaxRef.current.pol) * damp;
        parallaxRef.current.dolly += (desiredDolly - parallaxRef.current.dolly) * damp;
      }

      applyRigToCamera(
        currentPoseRef.current,
        parallaxRef.current.az,
        parallaxRef.current.pol,
        parallaxRef.current.dolly,
        size.width,
        size.height
      );
      return;
    }

    // Reveal Mode: continuously track along the active Act's start -> end cinema curve
    if (reveal.active) {
      if (isManualRef.current) return;

      const { rig } = evaluateRevealActPose(
        reveal.actIndex,
        reveal.actProgressRef.current
      );

      const trackLerp = reducedMotion ? 1 : 1 - Math.exp(-dt * 9.4);
      currentPoseRef.current.azimuth = THREE.MathUtils.lerp(
        currentPoseRef.current.azimuth,
        rig.azimuth,
        trackLerp
      );
      currentPoseRef.current.polar = THREE.MathUtils.lerp(
        currentPoseRef.current.polar,
        rig.polar,
        trackLerp
      );
      currentPoseRef.current.distance = THREE.MathUtils.lerp(
        currentPoseRef.current.distance,
        rig.distance,
        trackLerp
      );
      currentPoseRef.current.targetX = THREE.MathUtils.lerp(
        currentPoseRef.current.targetX,
        rig.targetX,
        trackLerp
      );
      currentPoseRef.current.targetY = THREE.MathUtils.lerp(
        currentPoseRef.current.targetY,
        rig.targetY,
        trackLerp
      );
      currentPoseRef.current.targetZ = THREE.MathUtils.lerp(
        currentPoseRef.current.targetZ,
        rig.targetZ,
        trackLerp
      );
      currentPoseRef.current.fov = THREE.MathUtils.lerp(
        currentPoseRef.current.fov,
        rig.fov,
        trackLerp
      );
      currentPoseRef.current.shiftX = THREE.MathUtils.lerp(
        currentPoseRef.current.shiftX,
        rig.shiftX,
        trackLerp
      );
      currentPoseRef.current.shiftY = THREE.MathUtils.lerp(
        currentPoseRef.current.shiftY,
        rig.shiftY,
        trackLerp
      );

      if (!reducedMotion) {
        const damp = 1 - Math.exp(-dt * 2.8);
        const desiredAz = -pointerRef.current.x * 0.045;
        const desiredPol = -pointerRef.current.y * 0.02;
        parallaxRef.current.az += (desiredAz - parallaxRef.current.az) * damp;
        parallaxRef.current.pol += (desiredPol - parallaxRef.current.pol) * damp;
        parallaxRef.current.dolly *= 0.92;
      }

      applyRigToCamera(
        currentPoseRef.current,
        parallaxRef.current.az,
        parallaxRef.current.pol,
        parallaxRef.current.dolly,
        size.width,
        size.height
      );
      return;
    }

    if (reducedMotion) return;

    if (orbitMode) {
      if (isManualRef.current) {
        syncRigFromLiveCamera();
        isManualRef.current = false;
      }
      currentPoseRef.current.azimuth += dt * 0.14;
      const subtleCraneWave = Math.sin(t * 0.32) * 0.018;
      applyRigToCamera(currentPoseRef.current, 0, subtleCraneWave, 0, size.width, size.height);
      return;
    }

    if (isManualRef.current) return;

    const damping = 1 - Math.exp(-dt * 3.1);
    const isMacro = activeShot === 'wheel-macro';
    const azScale = isMacro ? 0.055 : 0.095;
    const polScale = isMacro ? 0.025 : 0.04;

    const desiredAz = -pointerRef.current.x * azScale + Math.sin(t * 0.34) * 0.014;
    const desiredPol = -pointerRef.current.y * polScale + Math.cos(t * 0.26) * 0.007;
    const desiredDolly = Math.sin(t * 0.22) * (isMacro ? 0.025 : 0.06);

    parallaxRef.current.az += (desiredAz - parallaxRef.current.az) * damping;
    parallaxRef.current.pol += (desiredPol - parallaxRef.current.pol) * damping;
    parallaxRef.current.dolly += (desiredDolly - parallaxRef.current.dolly) * damping;

    applyRigToCamera(
      currentPoseRef.current,
      parallaxRef.current.az,
      parallaxRef.current.pol,
      parallaxRef.current.dolly,
      size.width,
      size.height
    );
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      target={[0, 0.56, 0.04]}
      enableZoom={false}
      enablePan={false}
      enableDamping
      dampingFactor={0.055}
      rotateSpeed={0.62}
      zoomSpeed={0.75}
      minDistance={zoomBounds.min}
      maxDistance={zoomBounds.max}
      minPolarAngle={0.28}
      maxPolarAngle={Math.PI / 2 - 0.045}
      onStart={() => {
        isDraggingRef.current = true;
        hoverState.isDragging = true;
        activeTweenRef.current?.kill();
        isTransitioningRef.current = false;
        if (reveal.active && reveal.isPlaying) {
          reveal.onUserInterrupt?.();
        }
        if (orbitMode) {
          onAutoOrbitPause?.();
        }
        if (!isManualRef.current) {
          isManualRef.current = true;
          onOrbitStateChange?.(true);
        }
      }}
      onEnd={() => {
        isDraggingRef.current = false;
        hoverState.isDragging = false;
        syncRigFromLiveCamera();
      }}
    />
  );
}
