import { CellPalette } from '../CellPalette';
import { hoverRegistry, hoverState } from '../../animations/hoverBus';
import { paintSplashState, parsePaintSplashQaOverride } from '../../animations/paintSplashBus';
import { carLiveTransform, scrollDirector } from '../../animations/scrollDirector';
import { approach, mechanism, scanHeight } from '../../animations/story';
import { attachPaintSweep } from '../../shaders/paintSweep';
import { FinishContext, finishes, PAINT_MATERIAL_SPECS } from '../../config/finish';
import { useContext, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import type { EngineeringSubsystemId } from '../../config/engineeringData';
import type { StudioQualityProfile } from '../../config/quality';
import type { RevealActId } from '../../config/revealSequence';
import { VEHICLE_ASSET_CONTRACT } from '../../config/vehicleAsset';
import { createProceduralAutomotiveTextures } from '../../materials/automotiveTextures';
import {
  calibratePorscheMaterials,
  type VehicleCalibrationResult,
} from '../../materials/vehicleMaterialSystem';
import type { CameraShotId } from '../camera/cameraPresets';
import {
  applyExplodeProgress,
  createExplodedViewRig,
  type ExplodedViewRig,
  stepSubsystemHighlight,
} from './explodedViewSystem';
import {
  createPorscheHoverActuatorRig,
  type PorscheHoverActuatorRig,
} from './porscheHoverActuator';
import { PorscheHoverEffects } from './PorscheHoverEffects';
import { PorscheTrackShowcaseFX } from './PorscheTrackShowcaseFX';
import { splitPorscheSubAssemblies } from './splitSubAssemblies';

interface PorscheModelProps {
  cover: boolean;
  quality: StudioQualityProfile;
  activeShot: CameraShotId;
  activeRevealAct: RevealActId | null;
  drsOpen: boolean;
  explodeProgressRef: React.MutableRefObject<number>;
  highlightedSubsystem: EngineeringSubsystemId | null;
  reducedMotion: boolean;
  onReady?: (result: VehicleCalibrationResult) => void;
}

useGLTF.preload(
  VEHICLE_ASSET_CONTRACT.expectedModelUrl,
  VEHICLE_ASSET_CONTRACT.dracoDecoderPath
);

/**
 * Flagship Porsche 911 GT3 RS (992) Draco GLB mount.
 * - Normalizes chassis placement so tire contact rests mathematically at y = 0.000
 * - Splits combined rear wheels & wing/lower-aero into symmetrical separable assemblies
 * - Calibrates dual-layer PBR paint, Weissach carbon weave, optical glass, LEDs, rims, calipers
 * - Builds choreographed Stage 5 Exploded View & subsystem spotlight highlight rig
 * - Re-pivots Wing_Flap_Active around its exact swan-neck hinge axis for live 3D DRS actuation
 * - Runs OEM-inspired LED ignition pulse on arrival & shot/act-reactive optical accents
 */
export function PorscheModel({
  cover,
  quality,
  activeShot,
  activeRevealAct,
  drsOpen,
  explodeProgressRef,
  highlightedSubsystem,
  reducedMotion,
  onReady,
}: PorscheModelProps) {
  const gltf = useGLTF(
    VEHICLE_ASSET_CONTRACT.expectedModelUrl,
    VEHICLE_ASSET_CONTRACT.dracoDecoderPath
  );

  const calibrationRef = useRef<VehicleCalibrationResult | null>(null);
  const paintSweep = useRef<ReturnType<typeof attachPaintSweep> | null>(null);
  const finish = useContext(FinishContext);
  const { wave, accent } = useContext(CellPalette);
  const lastPaint = useRef(finish.paint);
  const explodeRigRef = useRef<ExplodedViewRig | null>(null);
  const hoverActuatorRef = useRef<PorscheHoverActuatorRig | null>(null);
  const cockpitGlowMatsRef = useRef<Array<{ mat: THREE.MeshStandardMaterial; base: number; kind: 'screen' | 'stitch' }>>([]);
  const lastAppliedExplodeRef = useRef<number>(-1);
  const highlightSettleRef = useRef<number>(1);
  const prevHighlightRef = useRef<EngineeringSubsystemId | null>(null);
  const baseIntensitiesRef = useRef<Map<THREE.MeshStandardMaterial, number>>(new Map());
  const drsHingeRef = useRef<THREE.Group | null>(null);
  const tachoPivotRef = useRef<THREE.Group | null>(null);
  const steeringWheelRef = useRef<THREE.Object3D | null>(null);
  const steeringBaseQuatRef = useRef<THREE.Quaternion | null>(null);
  const mount = useRef<THREE.Group>(null);
  const prevOpticalFocusRef = useRef<string>('hero');

  const { vehicleRoot, groundingOffset, drsHinge, tachoPivot, steeringWheel, splitResult } = useMemo(() => {
    const cloned = gltf.scene.clone(true);
    cloned.updateMatrixWorld(true);

    // 1. Re-pivot Wing_Flap_Active cleanly around its physical swan-neck hinge axis
    let hingeGroup: THREE.Group | null = null;
    const drsParent = cloned.getObjectByName('Node_Wind_DRS');
    const wingFlap = cloned.getObjectByName('Wing_Flap_Active');
    if (drsParent && wingFlap && wingFlap.parent === drsParent) {
      const flapBox = new THREE.Box3().setFromObject(wingFlap);
      const flapCenter = new THREE.Vector3();
      flapBox.getCenter(flapCenter);

      const pivotWorld = new THREE.Vector3(
        flapCenter.x,
        flapBox.min.y + (flapBox.max.y - flapBox.min.y) * 0.42,
        flapBox.min.z + (flapBox.max.z - flapBox.min.z) * 0.58
      );
      const pivotLocal = drsParent.worldToLocal(pivotWorld.clone());

      hingeGroup = new THREE.Group();
      hingeGroup.name = 'DRS_Flap_Hinge';
      hingeGroup.position.copy(pivotLocal);

      drsParent.remove(wingFlap);
      wingFlap.position.sub(pivotLocal);
      hingeGroup.add(wingFlap);
      drsParent.add(hingeGroup);
    }

    // 1b. Re-pivot Interior_Tacho_Needle cleanly around exact center of Interior_Tacho_Dial_Dynamic!
    let tachoPivotGroup: THREE.Group | null = null;
    const tachoDial = cloned.getObjectByName('Interior_Tacho_Dial_Dynamic');
    const tachoNeedle = cloned.getObjectByName('Interior_Tacho_Needle');
    if (tachoDial && tachoNeedle && tachoNeedle.parent) {
      const dialBox = new THREE.Box3().setFromObject(tachoDial);
      const dialCenter = new THREE.Vector3();
      dialBox.getCenter(dialCenter);
      const nParent = tachoNeedle.parent;
      const pivotLocal = nParent.worldToLocal(dialCenter.clone());
      tachoPivotGroup = new THREE.Group();
      tachoPivotGroup.name = 'Tacho_Needle_Pivot';
      tachoPivotGroup.position.copy(pivotLocal);
      nParent.remove(tachoNeedle);
      tachoNeedle.position.sub(pivotLocal);
      tachoPivotGroup.add(tachoNeedle);
      nParent.add(tachoPivotGroup);
    }

    // 1c. Project razor-sharp planar UVs onto PCM 10.9" Display, Digital Cluster & Sport Chrono Dial!
    //     Driver faces +Z -> screen LEFT (u=0) is maxX, RIGHT (u=1) is minX, TOP (v=1) is maxY!
    const planarScreenMats = new Set([
      'Material_Interior_Screen_Digital',
      'Material_Interior_Screen_GPS_Digital',
      'Material_DashClock_Dynamic',
    ]);
    cloned.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      const matchesScreen = mats.some((m) => m && planarScreenMats.has(m.name));
      if (!matchesScreen) return;
      const geom = obj.geometry.clone();
      const pos = geom.attributes.position;
      if (!pos) return;
      geom.computeBoundingBox();
      const bb = geom.boundingBox;
      if (!bb) return;
      const spanX = Math.max(0.001, bb.max.x - bb.min.x);
      const spanY = Math.max(0.001, bb.max.y - bb.min.y);
      const uvs = new Float32Array(pos.count * 2);
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vy = pos.getY(i);
        uvs[i * 2] = 1 - (vx - bb.min.x) / spanX;
        uvs[i * 2 + 1] = (vy - bb.min.y) / spanY;
      }
      geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      obj.geometry = geom;
    });

    const steerObj = cloned.getObjectByName('Node_SteeringWheel') ?? null;

    // 2. Ground vehicle strictly to y = 0.000 before splitting so split bounds match car coordinates
    cloned.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(cloned);
    const center = new THREE.Vector3();
    bounds.getCenter(center);
    const offset: [number, number, number] = [-center.x, -bounds.min.y, -center.z];

    // 3. Split combined rear wheels (Wheel_R) & upper/lower aero cleanly into symmetrical pieces
    const split = splitPorscheSubAssemblies(cloned);

    return {
      vehicleRoot: cloned,
      groundingOffset: offset,
      drsHinge: hingeGroup,
      tachoPivot: tachoPivotGroup,
      steeringWheel: steerObj,
      splitResult: split,
    };
  }, [gltf.scene]);

  // Register Porsche 3D root in shared hover raycast registry
  useEffect(() => {
    hoverRegistry.carRoot = vehicleRoot;
    return () => {
      if (hoverRegistry.carRoot === vehicleRoot) {
        hoverRegistry.carRoot = null;
      }
    };
  }, [vehicleRoot]);

  // Dispose runtime-split geometries on unmount
  useEffect(() => {
    return () => {
      splitResult.disposableGeometries.forEach((geom) => geom.dispose());
    };
  }, [splitResult]);

  useLayoutEffect(() => {
    drsHingeRef.current = drsHinge;
    tachoPivotRef.current = tachoPivot;
    steeringWheelRef.current = steeringWheel;
    steeringBaseQuatRef.current = steeringWheel ? steeringWheel.quaternion.clone() : null;

    const textures = createProceduralAutomotiveTextures();
    const result = calibratePorscheMaterials(vehicleRoot, {
      anisotropy: quality.anisotropy,
      textures,
    });
    calibrationRef.current = result;

    // Build Stage 5 Exploded View & subsystem material highlight rig on calibrated meshes
    const explodeRig = createExplodedViewRig(vehicleRoot, splitResult);
    explodeRigRef.current = explodeRig;
    const hoverActuator = createPorscheHoverActuatorRig(vehicleRoot, splitResult);
    hoverActuatorRef.current = hoverActuator;
    paintSweep.current = attachPaintSweep(explodeRig, accent);
    highlightSettleRef.current = 0;
    lastAppliedExplodeRef.current = -1;
    applyExplodeProgress(explodeRig, explodeProgressRef.current);

    const intensityMap = new Map<THREE.MeshStandardMaterial, number>();
    for (const mat of [...result.handles.headlights, ...result.handles.taillights]) {
      intensityMap.set(mat, mat.emissiveIntensity);
    }
    baseIntensitiesRef.current = intensityMap;

    const cockpitMats: Array<{ mat: THREE.MeshStandardMaterial; base: number; kind: 'screen' | 'stitch' }> = [];
    for (const rec of explodeRig.materialRecords) {
      const m = rec.material;
      if (
        m.name === 'Material_Interior_Screen_Digital' ||
        m.name === 'Material_Interior_Screen_GPS_Digital'
      ) {
        cockpitMats.push({ mat: m, base: m.emissiveIntensity, kind: 'screen' });
      } else if (m.name === 'Material_Interior_Stitching_Dynamic') {
        cockpitMats.push({ mat: m, base: m.emissiveIntensity, kind: 'stitch' });
      }
    }
    cockpitGlowMatsRef.current = cockpitMats;

    onReady?.(result);

    return () => {
      // A quality change reuses the same meshes. Capture the next rig from rest.
      hoverActuator.resetToRest();
      applyExplodeProgress(explodeRig, 0);
      vehicleRoot.updateMatrixWorld(true);
      paintSweep.current?.dispose();
      explodeRig.dispose();
      result.dispose();
      hoverActuatorRef.current = null;
      explodeRigRef.current = null;
      cockpitGlowMatsRef.current = [];
      textures.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vehicleRoot, drsHinge, splitResult, quality.anisotropy, onReady]);


  useLayoutEffect(() => {
    const rig = explodeRigRef.current;
    if (!rig) return;
    const prevIdx = lastPaint.current;
    const prevSpec = PAINT_MATERIAL_SPECS[prevIdx] ?? PAINT_MATERIAL_SPECS[2];
    const paintSpec = PAINT_MATERIAL_SPECS[finish.paint] ?? PAINT_MATERIAL_SPECS[2];

    if (reducedMotion) {
      paintSweep.current?.stop();
    } else if (finish.paint !== prevIdx) {
      paintSweep.current?.run(
        finishes.paint[prevIdx][1],
        prevSpec.flopHighlight,
        prevSpec.flopShadow
      );
    }
    paintSweep.current?.setFinishColors(
      paintSpec.flopHighlight,
      paintSpec.flopShadow,
      paintSpec.flakeSparkle
    );
    lastPaint.current = finish.paint;
    // Update every clone used by engineering, including the dimmed highlight colour.
    for (const record of rig.materialRecords) {
      const { material, baseColor, dimmedColor } = record;
      switch (material.name) {
        case 'Material_Chassis_Paint':
          baseColor.set(finishes.paint[finish.paint][1]);
          material.color.copy(baseColor);
          if (material instanceof THREE.MeshPhysicalMaterial) {
            material.metalness = paintSpec.metalness;
            material.roughness = paintSpec.roughness;
            material.clearcoat = paintSpec.clearcoat;
            material.clearcoatRoughness = paintSpec.clearcoatRoughness;
            material.envMapIntensity = paintSpec.envMapIntensity;
            material.normalScale.set(paintSpec.flakeScale, paintSpec.flakeScale);
            record.baseEnvIntensity = paintSpec.envMapIntensity;
          }
          break;
        case 'Material_Rim_Primary':
          baseColor.set(finishes.wheels[finish.wheels][1]);
          material.color.copy(baseColor);
          break;
        case 'Material_Caliper_Dynamic':
          baseColor.set(finishes.brakes[finish.brakes][1]);
          material.color.copy(baseColor);
          material.emissive.copy(baseColor).multiplyScalar(finish.brakes === 2 ? 0.04 : 0.24);
          material.emissiveIntensity = finish.brakes === 2 ? 0.1 : 0.48;
          break;
        case 'Material_Exterior_Weissach_Dynamic':
        case 'Material_Carbon_Trim_Static':
          if (material instanceof THREE.MeshPhysicalMaterial) {
            material.roughness = finish.carbon ? 0.72 : 0.42;
            material.clearcoatRoughness = finish.carbon ? 0.54 : 0.055;
            material.clearcoat = finish.carbon ? 0.24 : 0.96;
          }
          continue;
        default:
          continue;
      }
      dimmedColor.set('#13161d').lerp(baseColor, 0.42);
    }
    highlightSettleRef.current = 0;
  }, [finish, reducedMotion, vehicleRoot, quality.anisotropy, onReady]);

  // Wake highlight smoother whenever target subsystem changes
  useEffect(() => {
    if (prevHighlightRef.current !== highlightedSubsystem) {
      prevHighlightRef.current = highlightedSubsystem;
      highlightSettleRef.current = 0;
    }
  }, [highlightedSubsystem]);

  // Per-frame 60 FPS Exploded View kinematics, Localized Porsche Precision Hover & Scroll Film Choreography
  const qaSplash = useMemo(parsePaintSplashQaOverride, []);
  useFrame((state, delta) => {
    const rig = explodeRigRef.current;
    if (!rig) return;

    const dt = Math.min(delta, 0.05);
    const p = approach.current;
    const { ignition } = mechanism(p);
    const targetExplode = cover ? 0 : explodeProgressRef.current;
    const heroHoverActive = cover && (p < 0.028 || p > 0.990) && !reducedMotion;
    const hEnergy = heroHoverActive ? hoverState.carEnergy : 0;
    const hoverActuator = hoverActuatorRef.current;
    const cabin = scrollDirector.cabinFocus;

    // 0. Update live dynamic Porsche chassis kinematics FIRST so world-space spotlight/callout measurements stay 100% synced!
    if (mount.current) {
      const splashE = reducedMotion ? 0 : paintSplashState.energy;
      const splashDip = -0.014 * Math.sin(Math.min(1, paintSplashState.progress * 2.2) * Math.PI) * splashE;
      const splashRoll = -paintSplashState.direction * 0.011 * splashE;
      const aeroSquat = reducedMotion
        ? 0
        : -0.010 * scrollDirector.trackSpeed +
          (scrollDirector.qaScrollActive
            ? 0
            : Math.sin(state.clock.elapsedTime * 21.0) * 0.0018 * scrollDirector.trackSpeed * (1 - cabin * 0.72));
      const targetX = VEHICLE_ASSET_CONTRACT.targetPosition[0] + scrollDirector.carX;
      const targetY = VEHICLE_ASSET_CONTRACT.targetPosition[1] + aeroSquat + splashDip;
      const targetZ = VEHICLE_ASSET_CONTRACT.targetPosition[2] + scrollDirector.carZ;
      const targetPitch = scrollDirector.carPitch;
      const targetYaw = VEHICLE_ASSET_CONTRACT.targetRotationY + scrollDirector.carYaw;
      const targetRoll = scrollDirector.carRoll + splashRoll;

      if (scrollDirector.qaScrollActive || reducedMotion) {
        mount.current.position.set(targetX, targetY, targetZ);
        mount.current.rotation.set(targetPitch, targetYaw, targetRoll);
      } else {
        mount.current.position.x = THREE.MathUtils.damp(mount.current.position.x, targetX, 11.0, dt);
        mount.current.position.y = THREE.MathUtils.damp(mount.current.position.y, targetY, 10.0, dt);
        mount.current.position.z = THREE.MathUtils.damp(mount.current.position.z, targetZ, 11.0, dt);
        mount.current.rotation.x = THREE.MathUtils.damp(mount.current.rotation.x, targetPitch, 10.5, dt);
        mount.current.rotation.y = THREE.MathUtils.damp(mount.current.rotation.y, targetYaw, 10.5, dt);
        mount.current.rotation.z = THREE.MathUtils.damp(mount.current.rotation.z, targetRoll, 10.5, dt);
      }
      // O(1) self world-matrix update (avoids walking ~180 child meshes every frame!)
      mount.current.updateWorldMatrix(true, false);
      carLiveTransform.matrixWorld.copy(mount.current.matrixWorld);
      carLiveTransform.matrixWorldInverse.copy(mount.current.matrixWorld).invert();
      carLiveTransform.position.copy(mount.current.position);
    }

    // 1. ALWAYS update Exploded View base pose FIRST so parts never drift
    if (Math.abs(targetExplode - lastAppliedExplodeRef.current) > 0.00005) {
      applyExplodeProgress(rig, targetExplode, false);
      lastAppliedExplodeRef.current = targetExplode;
    }

    // 2. Run localized mechanical spring actuator in Hero Hover & Midnight Track Run
    const allowMechanicalActuation = !reducedMotion && targetExplode < 0.002 && (cover || activeRevealAct !== null);
    if (hoverActuator) {
      if (allowMechanicalActuation) {
        hoverActuator.step(dt, true, hoverState.qaOverrideActive && hoverState.target === 'car');
      } else if (hoverActuator.anyActive) {
        hoverActuator.resetToRest();
        applyExplodeProgress(rig, targetExplode, false);
      }
    }

    const wh = hoverActuator?.wheelHeat;
    const maxWheelHeat = wh ? Math.max(wh.x, wh.y, wh.z, wh.w) : 0;
    const hoodDisp = hoverActuator ? Math.max(0, hoverActuator.springs.hood.value) : 0;
    const doorDisp = hoverActuator
      ? Math.max(hoverActuator.springs['door-l'].value, hoverActuator.springs['door-r'].value, 0)
      : 0;
    const drsDisp = Math.max(
      hoverActuator ? Math.max(0, hoverActuator.springs['drs-engine'].value) : 0,
      !reducedMotion && (cover || activeRevealAct !== null) ? scrollDirector.scrollDrs : 0
    );
    const opticsE = Math.max(
      heroHoverActive ? hoverState.carOpticsEnergy : 0,
      !reducedMotion ? scrollDirector.scrollOptics : 0
    );

    if (paintSweep.current) {
      if (qaSplash && qaSplash.progress < 0.999) {
        const fromIdx = qaSplash.fromIndex ?? (finish.paint === 2 ? 0 : 2);
        const fromSpec = PAINT_MATERIAL_SPECS[fromIdx] ?? PAINT_MATERIAL_SPECS[2];
        paintSweep.current.oldColor.value.set((finishes.paint[fromIdx] ?? finishes.paint[2])[1]);
        paintSweep.current.oldFlopHighlight.value.set(fromSpec.flopHighlight);
        paintSweep.current.oldFlopShadow.value.set(fromSpec.flopShadow);
        paintSweep.current.splashOrigin.value.copy(paintSplashState.origin);
        paintSweep.current.advance(qaSplash.progress);
      } else {
        paintSweep.current.splashOrigin.value.copy(paintSplashState.origin);
        paintSweep.current.advance(wave.value);
      }
      paintSweep.current.scan.value = !reducedMotion ? scanHeight(p) : -8;
      // Full Cycles Ray-Traced AO on exterior; relax cleanly inside Cockpit so Race-Tex, leather & carbon read richly!
      paintSweep.current.aoStrength.value = THREE.MathUtils.lerp(
        1.0,
        0.18,
        Math.max(targetExplode, cabin)
      );
      paintSweep.current.hoverEnergy.value = hEnergy;
      paintSweep.current.hoverPos.value.copy(hoverState.carHitWorld);
      paintSweep.current.hoverSweep.value = heroHoverActive ? hoverState.carSweepProgress : 1.5;
      paintSweep.current.hoverTime.value = state.clock.elapsedTime;
      paintSweep.current.hoodHover.value = hoodDisp;
      paintSweep.current.drsHeat.value = Math.max(drsDisp, scrollDirector.scrollEngineGlow);
      paintSweep.current.focusZone.value = reducedMotion ? 0 : scrollDirector.focusZone;
      paintSweep.current.focusIntensity.value = reducedMotion ? 0 : scrollDirector.focusIntensity;
      paintSweep.current.focusSweep.value = reducedMotion ? 1.5 : scrollDirector.focusSweepProgress;
      paintSweep.current.carInvMatrix.value.copy(carLiveTransform.matrixWorldInverse);
      if (hoverActuator) {
        paintSweep.current.wheelHeat.value.copy(hoverActuator.wheelHeat);
        for (let c = 0; c < 4; c++) {
          paintSweep.current.discCenters.value[c].copy(hoverActuator.discCentersWorld[c]);
        }
        paintSweep.current.discRadii.value.copy(hoverActuator.discRadii);
      }
    }

    if (cover || activeRevealAct !== null) {
      // OEM PDLS+ 4-point headlight & DRL ignition flare (blazes across wet midnight tarmac & Optics hover!)
      const sweepFlash =
        heroHoverActive && hoverState.carSweepProgress < 0.65
          ? Math.sin(Math.min(1, hoverState.carSweepProgress / 0.65) * Math.PI) * 0.42
          : 0;
      const splashOpticsPulse = reducedMotion ? 0 : paintSplashState.energy * 1.15;
      const frontOpticalBoost = 1 + hEnergy * 0.18 + opticsE * 1.75 + sweepFlash + splashOpticsPulse;
      const rearOpticalBoost =
        1 +
        hEnergy * 0.14 +
        scrollDirector.trackReveal * 0.58 +
        Math.max(drsDisp, scrollDirector.scrollEngineGlow) * 0.92 +
        splashOpticsPulse * 0.85;

      const calibration = calibrationRef.current;
      if (calibration) {
        const ign = cover ? ignition : 1.0;
        for (const light of calibration.handles.headlights) {
          const base = baseIntensitiesRef.current.get(light) ?? 2.6;
          light.emissiveIntensity = base * ign * frontOpticalBoost;
        }
        for (const light of calibration.handles.taillights) {
          const base = baseIntensitiesRef.current.get(light) ?? 2.2;
          light.emissiveIntensity = base * ign * rearOpticalBoost;
        }
      }

      // Live hydraulic Active DRS rear wing flap tilt (hover OR wind tunnel OR Reveal Act 04!)
      if (drsHingeRef.current && !drsOpen && !reducedMotion) {
        const targetDrs = drsDisp * 0.27;
        drsHingeRef.current.rotation.x = THREE.MathUtils.damp(
          drsHingeRef.current.rotation.x,
          targetDrs,
          6.8,
          dt
        );
      }

      // Motorsport glow lift on red monobloc calipers when adjacent PCCB rotor heats up
      const cal = calibrationRef.current?.handles.calipers;
      if (cal && cal.length > 0 && finish.brakes !== 2) {
        const targetCal = 0.48 + hEnergy * 0.14 + maxWheelHeat * 0.62;
        for (let i = 0; i < cal.length; i++) {
          cal[i].emissiveIntensity = targetCal;
        }
      }

      // Moody cockpit wake-up: crisp anti-glare 2K OLED screens, backlit 9,000 RPM tach, tactile non-neon stitching!
      const cockpitMats = cockpitGlowMatsRef.current;
      for (let i = 0; i < cockpitMats.length; i++) {
        const item = cockpitMats[i];
        if (item.kind === 'screen') {
          item.mat.emissiveIntensity = item.base + doorDisp * 0.45 + cabin * 0.24;
        } else {
          // Subtle crimson lift on door-pop hover only; stay 100% natural leather/stitching inside Cockpit!
          item.mat.emissive.setRGB(0.24 * doorDisp, 0.025 * doorDisp, 0.015 * doorDisp);
          item.mat.emissiveIntensity = item.base + doorDisp * 0.16;
        }
      }

      if (calibration) {
        // Roll down / dissolve driver side glass cleanly during cabin pass-through; keep windshield sleek & crystal clear!
        const driverWindowOpacity = THREE.MathUtils.lerp(0.25, 0.0, THREE.MathUtils.smoothstep(cabin, 0.02, 0.35));
        for (const m of calibration.handles.doorGlassL) {
          m.opacity = driverWindowOpacity;
          m.visible = driverWindowOpacity > 0.008;
        }
        const windshieldOpacity = THREE.MathUtils.lerp(0.25, 0.06, cabin);
        const windshieldEnv = THREE.MathUtils.lerp(1.32, 0.24, cabin);
        for (const m of calibration.handles.cabinGlass) {
          m.opacity = windshieldOpacity;
          m.envMapIntensity = windshieldEnv;
        }
        for (const m of calibration.handles.tachoDials) {
          m.emissiveIntensity = THREE.MathUtils.lerp(0.38, 1.05, Math.max(cabin, doorDisp * 0.6));
        }
      }

      // Live animated 9,000 RPM tachometer needle sweep!
      if (tachoPivotRef.current) {
        const rpmJitter =
          reducedMotion || scrollDirector.qaScrollActive
            ? 0
            : Math.sin(state.clock.elapsedTime * 19.0) * 0.03 * scrollDirector.trackSpeed;
        const rpm = THREE.MathUtils.clamp(scrollDirector.tachoRpm + rpmJitter, 0.1, 0.98);
        // Sweep clockwise along the tachometer dial arc (idle ~0.85 rad -> 8,800 RPM ~-2.15 rad)
        tachoPivotRef.current.rotation.z = THREE.MathUtils.lerp(0.85, -2.15, rpm);
      }

      // Subtle living Race-Tex steering wheel micro-inputs matching the sweeping night circuit!
      if (steeringWheelRef.current && steeringBaseQuatRef.current && targetExplode < 0.002) {
        const microSteer =
          reducedMotion || scrollDirector.qaScrollActive
            ? 0
            : Math.sin(state.clock.elapsedTime * 1.45) * 0.045 * cabin;
        const wheelTurn = -(scrollDirector.steerAngle * 1.65 + microSteer);
        steeringWheelRef.current.quaternion.copy(steeringBaseQuatRef.current);
        steeringWheelRef.current.rotateZ(wheelTurn);
      }
    }

    if (highlightSettleRef.current < 1) {
      const alpha = reducedMotion ? 1 : 1 - Math.exp(-dt * 7.2);
      stepSubsystemHighlight(rig, highlightedSubsystem, highlightSettleRef.current + dt * 1.1 >= 1 ? 1 : alpha);
      highlightSettleRef.current = reducedMotion
        ? 1
        : Math.min(1, highlightSettleRef.current + dt * 1.1);
    }
  });

  // Live 3D Active DRS wing flap actuation (High-Downforce 0 rad <-> Low-Drag Open +0.22 rad)
  useEffect(() => {
    const hinge = drsHingeRef.current;
    if (!hinge) return;

    const targetRotationX = drsOpen ? 0.22 : 0;

    if (reducedMotion) {
      hinge.rotation.x = targetRotationX;
      return;
    }

    const tween = gsap.to(hinge.rotation, {
      x: targetRotationX,
      duration: 0.95,
      ease: 'power2.inOut',
    });

    return () => {
      tween.kill();
    };
  }, [drsOpen, reducedMotion]);

  // Subtle shot, Reveal-act, & Engineering subsystem reactive optical accents
  useEffect(() => {
    if (cover) { prevOpticalFocusRef.current = 'cover'; return; }
    const opticalKey = highlightedSubsystem
      ? `eng:${highlightedSubsystem}`
      : activeRevealAct
        ? `reveal:${activeRevealAct}`
        : `shot:${activeShot}`;
    if (prevOpticalFocusRef.current === opticalKey) return;
    prevOpticalFocusRef.current = opticalKey;

    const calibration = calibrationRef.current;
    if (!calibration) return;

    const baseMap = baseIntensitiesRef.current;
    const boostFront =
      highlightedSubsystem === 'chassis-optics' ||
      activeRevealAct === 'front' ||
      (!activeRevealAct && !highlightedSubsystem && activeShot === 'front-aero');
    const boostRear =
      highlightedSubsystem === 'aerodynamics' ||
      highlightedSubsystem === 'powertrain' ||
      activeRevealAct === 'rear' ||
      activeRevealAct === 'aerodynamics' ||
      (!activeRevealAct && !highlightedSubsystem && activeShot === 'rear-drs');

    const dimOtherOptics =
      highlightedSubsystem !== null &&
      highlightedSubsystem !== 'chassis-optics' &&
      highlightedSubsystem !== 'aerodynamics' &&
      highlightedSubsystem !== 'powertrain';

    const frontMult = boostFront ? 1.22 : dimOtherOptics ? 0.45 : 1.0;
    const rearMult = boostRear ? 1.22 : dimOtherOptics ? 0.45 : 1.0;

    const tweens: gsap.core.Tween[] = [];
    for (const mat of calibration.handles.headlights) {
      const target = (baseMap.get(mat) ?? 3.0) * frontMult;
      tweens.push(gsap.to(mat, { emissiveIntensity: target, duration: 0.7, ease: 'power2.out' }));
    }
    for (const mat of calibration.handles.taillights) {
      const target = (baseMap.get(mat) ?? 2.4) * rearMult;
      tweens.push(gsap.to(mat, { emissiveIntensity: target, duration: 0.7, ease: 'power2.out' }));
    }

    return () => {
      tweens.forEach((tw) => tw.kill());
    };
  }, [cover, activeShot, activeRevealAct, highlightedSubsystem]);

  return (
    <group
      ref={mount}
      name="porsche-911-gt3-rs-root"
      position={VEHICLE_ASSET_CONTRACT.targetPosition}
      rotation={[0, VEHICLE_ASSET_CONTRACT.targetRotationY, 0]}
      scale={VEHICLE_ASSET_CONTRACT.targetScale}
    >
      <primitive object={vehicleRoot} position={groundingOffset} />
      <PorscheTrackShowcaseFX
        vehicleRoot={vehicleRoot}
        groundingOffset={groundingOffset}
        actuatorRef={hoverActuatorRef}
        active={cover && !reducedMotion}
      />
      <PorscheHoverEffects
        actuatorRef={hoverActuatorRef}
        groundingOffset={groundingOffset}
        active={(cover || activeRevealAct !== null) && !reducedMotion}
      />
    </group>
  );
}
