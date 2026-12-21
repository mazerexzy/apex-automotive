import * as THREE from 'three';
import {
  type EngineeringSubsystemId,
  evaluateStaggerProgress,
} from '../../config/engineeringData';
import type { SplitSubAssembliesResult } from './splitSubAssemblies';

interface ExplodeTrack {
  object: THREE.Object3D;
  basePosition: THREE.Vector3;
  baseQuaternion: THREE.Quaternion;
  /** Exact offset expressed in object.parent's local space (immune to mirrored/rotated parents) */
  localOffset: THREE.Vector3;
  studioOffset: THREE.Vector3;
  axle?: { centre: THREE.Vector3; axis: THREE.Vector3 };
  /** Optional subtle architectural Euler rotation delta applied cleanly around local rest quat */
  rotationDelta?: THREE.Euler;
  startT: number;
  endT: number;
}

interface SubsystemMaterialRecord {
  material: THREE.MeshStandardMaterial;
  subsystemId: EngineeringSubsystemId;
  baseColor: THREE.Color;
  dimmedColor: THREE.Color;
  baseEnvIntensity: number;
  baseEmissive: THREE.Color;
  baseEmissiveIntensity: number;
  isOpticalEmissive: boolean;
}

export interface ExplodedViewRig {
  tracks: ExplodeTrack[];
  materialRecords: SubsystemMaterialRecord[];
  clonedMaterials: THREE.Material[];
  dispose: () => void;
}

const DIM_TARGET_COLOR = new THREE.Color('#13161d');
const FOCUS_SHEEN_COLOR = new THREE.Color('#c7d6ec');
const TEMP_QUAT = new THREE.Quaternion();
const TEMP_EULER = new THREE.Euler();

/**
 * Computes the exact parent-local translation vector corresponding to a desired
 * world/car-space displacement `[dx, dy, dz]`, handling inverted scales and
 * 180-degree Blender export node rotations cleanly.
 */
function computeParentLocalOffset(
  obj: THREE.Object3D,
  worldDelta: [number, number, number]
): THREE.Vector3 {
  const parent = obj.parent;
  if (!parent) {
    return new THREE.Vector3(...worldDelta);
  }
  const p0 = parent.worldToLocal(new THREE.Vector3(0, 0, 0));
  const p1 = parent.worldToLocal(new THREE.Vector3(worldDelta[0], worldDelta[1], worldDelta[2]));
  return p1.sub(p0);
}

/**
 * Classifies every mesh in the calibrated Porsche GLB into one of the 6
 * Engineering Subsystems so interactive component highlighting is surgical.
 */
function resolveMeshSubsystem(
  mesh: THREE.Mesh,
  split: SplitSubAssembliesResult
): EngineeringSubsystemId {
  const name = mesh.name || '';
  const ancestorNames = new Set<string>();
  let cur: THREE.Object3D | null = mesh;
  while (cur) {
    if (cur.name) ancestorNames.add(cur.name);
    cur = cur.parent;
  }

  // 1. Active DRS Wing & Rear Aero
  if (
    ancestorNames.has('Node_Wind_DRS') ||
    ancestorNames.has('Aero_Engine_Fans_Carbon') ||
    split.upperWingAero.includes(mesh) ||
    split.wingBadges.includes(mesh)
  ) {
    return 'aerodynamics';
  }

  // 2. Wheels & PCCB Brakes (all 4 corners)
  if (
    ancestorNames.has('Group_Dynamics') ||
    ancestorNames.has('Wheel_Node_FL') ||
    ancestorNames.has('Wheel_Node_FR') ||
    ancestorNames.has('Wheel_R') ||
    name.startsWith('Wheel_RL_') ||
    name.startsWith('Wheel_RR_')
  ) {
    return 'wheels-pccb';
  }

  // 3. Weissach Carbon Bodywork (Hood, Roof, Doors, Cabin Glass)
  if (
    ancestorNames.has('Node_Hood') ||
    ancestorNames.has('Aero_Roof_Panel') ||
    ancestorNames.has('Node_Door_L') ||
    ancestorNames.has('Node_Door_R') ||
    ancestorNames.has('Windows_Cabin_Static') ||
    ancestorNames.has('Chassis_Window_Trims_Static')
  ) {
    return 'weissach-body';
  }

  // 4. Powertrain & Titanium Exhaust
  if (
    ancestorNames.has('Group_PowerTrain') ||
    ancestorNames.has('Chassis_Powertrain_Static') ||
    ancestorNames.has('Exterior_ExhaustTips_Dynamic')
  ) {
    return 'powertrain';
  }

  // 5. Motorsport Cockpit & Carbon Bucket Seats
  if (ancestorNames.has('Group_Interior')) {
    return 'cockpit';
  }

  // 6. 992 Widebody Monocoque, Lower Aero, Suspension & Matrix Optics
  return 'chassis-optics';
}

/**
 * Builds the Stage 5 choreographed Exploded View & Engineering Highlight Rig
 * on top of the calibrated & split Porsche 911 GT3 RS scene graph.
 */
export function createExplodedViewRig(
  vehicleRoot: THREE.Object3D,
  split: SplitSubAssembliesResult
): ExplodedViewRig {
  vehicleRoot.updateMatrixWorld(true);

  const tracks: ExplodeTrack[] = [];
  const registered = new Set<THREE.Object3D>();

  const registerTrack = (
    obj: THREE.Object3D | null | undefined,
    worldDelta: [number, number, number],
    startT: number,
    endT: number,
    rotationDelta?: [number, number, number]
  ) => {
    if (!obj || registered.has(obj)) return;
    registered.add(obj);

    // Fan out the exhibition view more than the technical inspection view.
    const [x, y, z] = worldDelta;
    const panel = startT < .2;
    const lateral = panel ? 1.42 : 1.22;
    const studioOffset = computeParentLocalOffset(obj, [
      x * lateral, y * (panel ? 1.54 : 1.14), z * 1.35,
    ]);
    // The rear-wheel primitives share a remote origin. Spin each about
    // its own hub, not its export pivot. The caliper stays upright.
    const wheel = /^(Tire_|Rim_|Wheel_R[LR]_(rim|tire)_)/.test(obj.name);
    const axle = wheel && obj.parent ? {
      centre: obj.parent.worldToLocal(new THREE.Box3().setFromObject(obj).getCenter(new THREE.Vector3())),
      axis: computeParentLocalOffset(obj, [1, 0, 0]).normalize(),
    } : undefined;
    tracks.push({
      axle,
      studioOffset,
      object: obj,
      basePosition: obj.position.clone(),
      baseQuaternion: obj.quaternion.clone(),
      localOffset: computeParentLocalOffset(obj, worldDelta),
      rotationDelta: rotationDelta
        ? new THREE.Euler(rotationDelta[0], rotationDelta[1], rotationDelta[2], 'XYZ')
        : undefined,
      startT,
      endT,
    });
  };

  const byName = (name: string) => vehicleRoot.getObjectByName(name);

  // =========================================================================
  // PHASE 1 (0.00 -> 0.44): BODYWORK, DOORS, ROOF, GLASS & ACTIVE DRS WING
  // =========================================================================
  // Weissach Carbon Roof & Headliner stack
  registerTrack(byName('Aero_Roof_Panel'), [0, 0.92, -0.02], 0.04, 0.4);
  registerTrack(byName('Interior_Headliner'), [0, 0.72, -0.02], 0.08, 0.42);
  registerTrack(byName('Windows_Cabin_Static'), [0, 0.56, 0.02], 0.08, 0.42);
  registerTrack(byName('Chassis_Window_Trims_Static'), [0, 0.42, 0.0], 0.1, 0.44);

  // Weissach Carbon Hood (forward + upward lift with subtle motorsport pitch)
  registerTrack(byName('Node_Hood'), [0, 0.62, 0.44], 0.02, 0.38, [-0.11, 0, 0]);

  // Sculpted Doors (clean lateral pull-out with slight architectural opening)
  registerTrack(byName('Node_Door_L'), [0.92, 0.1, 0.04], 0.04, 0.42, [0, 0.09, 0]);
  registerTrack(byName('Node_Door_R'), [-0.92, 0.1, 0.04], 0.04, 0.42, [0, -0.09, 0]);

  // Active Swan-Neck DRS Wing (upper flap + split stanchions + endplate badges locked together)
  registerTrack(byName('Node_Wind_DRS'), [0, 0.72, -0.42], 0.06, 0.44);
  split.upperWingAero.forEach((obj) => registerTrack(obj, [0, 0.72, -0.42], 0.06, 0.44));
  split.wingBadges.forEach((obj) => registerTrack(obj, [0, 0.72, -0.42], 0.06, 0.44));
  registerTrack(byName('Aero_Engine_Fans_Carbon'), [0, 0.5, -0.24], 0.1, 0.46);

  // =========================================================================
  // PHASE 2 (0.20 -> 0.74): 4-CORNER LAYERED WHEEL & PCCB AXIAL EXPLOSION
  // Caliper -> Carbon-Ceramic Rotor -> Forged Magnesium Rim -> Michelin Tire
  // =========================================================================
  // Front-Driver (+X, Hero camera side: Wheel_Node_FR)
  registerTrack(byName('Hub_FR'), [0.14, 0.01, 0], 0.22, 0.56);
  registerTrack(byName('Brake_Static_FR'), [0.28, 0.02, 0], 0.22, 0.58);
  registerTrack(byName('Caliper_Paint_FR'), [0.28, 0.02, 0], 0.22, 0.58);
  registerTrack(byName('Disc_FR'), [0.52, 0.03, 0], 0.25, 0.64);
  registerTrack(byName('Rim_Center_FR'), [0.86, 0.04, 0], 0.28, 0.68);
  registerTrack(byName('Rim_Outer_FR'), [0.86, 0.04, 0], 0.28, 0.68);
  registerTrack(byName('Tire_FR'), [1.22, 0.05, 0], 0.3, 0.72);

  // Front-Passenger (-X: Wheel_Node_FL)
  registerTrack(byName('Hub_FL'), [-0.14, 0.01, 0], 0.22, 0.56);
  registerTrack(byName('Brake_Static_FL'), [-0.28, 0.02, 0], 0.22, 0.58);
  registerTrack(byName('Caliper_Paint_FL'), [-0.28, 0.02, 0], 0.22, 0.58);
  registerTrack(byName('Disc_FL'), [-0.52, 0.03, 0], 0.25, 0.64);
  registerTrack(byName('Rim_Center_FL'), [-0.86, 0.04, 0], 0.28, 0.68);
  registerTrack(byName('Rim_Outer_FL'), [-0.86, 0.04, 0], 0.28, 0.68);
  registerTrack(byName('Tire_FL'), [-1.22, 0.05, 0], 0.3, 0.72);

  // Rear-Driver (+X, symmetrically split from Wheel_R)
  split.rearLeftParts.caliper.forEach((o) => registerTrack(o, [0.28, 0.02, 0], 0.26, 0.62));
  split.rearLeftParts.disc.forEach((o) => registerTrack(o, [0.52, 0.03, 0], 0.29, 0.68));
  split.rearLeftParts.rim.forEach((o) => registerTrack(o, [0.86, 0.04, 0], 0.32, 0.72));
  split.rearLeftParts.tire.forEach((o) => registerTrack(o, [1.22, 0.05, 0], 0.34, 0.76));

  // Rear-Passenger (-X, symmetrically split from Wheel_R)
  split.rearRightParts.caliper.forEach((o) => registerTrack(o, [-0.28, 0.02, 0], 0.26, 0.62));
  split.rearRightParts.disc.forEach((o) => registerTrack(o, [-0.52, 0.03, 0], 0.29, 0.68));
  split.rearRightParts.rim.forEach((o) => registerTrack(o, [-0.86, 0.04, 0], 0.32, 0.72));
  split.rearRightParts.tire.forEach((o) => registerTrack(o, [-1.22, 0.05, 0], 0.34, 0.76));

  // =========================================================================
  // PHASE 3 (0.40 -> 1.00): MONOCOQUE, OPTICS, COCKPIT, POWERTRAIN & CHASSIS
  // =========================================================================
  // Widebody Monocoque Shell lifts cleanly off underbody & suspension
  registerTrack(byName('Chassis_Paint'), [0, 0.26, 0], 0.4, 0.84);
  registerTrack(byName('Badge_Rear_Lettering'), [0, 0.26, 0], 0.4, 0.84);
  split.bodyBadges.forEach((obj) => registerTrack(obj, [0, 0.26, 0], 0.4, 0.84));

  // PDLS+ Front Matrix Optics & Continuous 992 Rear Light Bar
  registerTrack(byName('Node_Light_Front'), [0, 0.26, 0.34], 0.44, 0.88);
  registerTrack(byName('Node_Light_Rear'), [0, 0.26, -0.34], 0.44, 0.88);

  // Motorsport Cockpit — Carbon Bucket Seats, Steering Wheel & Interior Tub
  registerTrack(byName('Seats_Leather_Primary'), [0, 0.42, -0.04], 0.42, 0.88);
  registerTrack(byName('Seats_Leather_Secondary'), [0, 0.42, -0.04], 0.42, 0.88);
  registerTrack(byName('Seats_Structure_Static'), [0, 0.42, -0.04], 0.42, 0.88);
  registerTrack(byName('Node_SteeringWheel'), [0, 0.28, -0.22], 0.46, 0.9);

  const interiorGroup = byName('Group_Interior');
  if (interiorGroup) {
    for (const child of interiorGroup.children) {
      if (!registered.has(child)) {
        registerTrack(child, [0, 0.12, 0], 0.46, 0.9);
      }
    }
  }

  // 4.0L Flat-Six Powertrain & Brushed Titanium Twin Exhaust
  registerTrack(byName('Chassis_Powertrain_Static'), [0, 0.02, -0.26], 0.48, 0.94);
  registerTrack(byName('Exterior_ExhaustTips_Dynamic'), [0, 0.02, -0.78], 0.46, 0.96);

  // Grounded Architectural Datum — Lower Aero Package, Underbody & Suspension
  // Clamped safely above y = 0.04 so NOTHING clips through the obsidian reflective floor
  split.lowerAeroPackage.forEach((obj) => registerTrack(obj, [0, -0.045, 0], 0.44, 0.92));
  registerTrack(byName('Chassis_Underbody_Static'), [0, -0.055, 0], 0.46, 0.94);
  registerTrack(byName('Group_Suspension'), [0, -0.025, 0], 0.5, 0.96);

  // =========================================================================
  // SUBSYSTEM-BUCKETED MATERIALS FOR SURGICAL COMPONENT HIGHLIGHTING
  // Only clones materials shared across 2+ subsystems so single-subsystem
  // materials (headlights, taillights, calipers, tires, rotors) stay zero-copy
  // and keep live calibration handles intact.
  // =========================================================================
  const materialUsageSubsystems = new Map<string, Set<EngineeringSubsystemId>>();
  const meshEntries: Array<{ mesh: THREE.Mesh; subsystemId: EngineeringSubsystemId }> = [];

  vehicleRoot.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh) || obj.userData.isXrayGhost) return;
    const subsystemId = resolveMeshSubsystem(obj, split);
    meshEntries.push({ mesh: obj, subsystemId });
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const rawMat of mats) {
      if (!(rawMat instanceof THREE.MeshStandardMaterial)) continue;
      let set = materialUsageSubsystems.get(rawMat.uuid);
      if (!set) {
        set = new Set();
        materialUsageSubsystems.set(rawMat.uuid, set);
      }
      set.add(subsystemId);
    }
  });

  const bucketCache = new Map<string, THREE.MeshStandardMaterial>();
  const materialRecords: SubsystemMaterialRecord[] = [];
  const clonedMaterials: THREE.Material[] = [];

  for (const { mesh, subsystemId } of meshEntries) {
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];

    const updated = mats.map((rawMat) => {
      if (!(rawMat instanceof THREE.MeshStandardMaterial)) return rawMat;
      const bucketKey = `${rawMat.uuid}::${subsystemId}`;
      let scopedMat = bucketCache.get(bucketKey);

      if (!scopedMat) {
        const usedByMultiple = (materialUsageSubsystems.get(rawMat.uuid)?.size ?? 1) > 1;
        if (usedByMultiple) {
          scopedMat = rawMat.clone();
          clonedMaterials.push(scopedMat);
        } else {
          scopedMat = rawMat;
        }
        bucketCache.set(bucketKey, scopedMat);

        const isOpticalEmissive =
          scopedMat.emissiveIntensity >= 0.4 &&
          (scopedMat.name.includes('Emissive') ||
            scopedMat.name.includes('Headlight') ||
            scopedMat.name.includes('Taillight') ||
            scopedMat.name.includes('Signal') ||
            scopedMat.name.includes('Screen'));

        materialRecords.push({
          material: scopedMat,
          subsystemId,
          baseColor: scopedMat.color.clone(),
          dimmedColor: scopedMat.color.clone().lerp(DIM_TARGET_COLOR, 0.58),
          baseEnvIntensity: scopedMat.envMapIntensity,
          baseEmissive: scopedMat.emissive.clone(),
          baseEmissiveIntensity: scopedMat.emissiveIntensity,
          isOpticalEmissive,
        });
      }

      return scopedMat;
    });

    mesh.material = Array.isArray(mesh.material) ? updated : updated[0];
  }

  return {
    tracks,
    materialRecords,
    clonedMaterials,
    dispose: () => {
      clonedMaterials.forEach((m) => m.dispose());
    },
  };
}

/**
 * Applies the choreographed staggered explosion progress (`0` assembled -> `1` full explode)
 * with exact zero-drift reassembly back to the millimeter rest coordinates.
 */
export function applyExplodeProgress(rig: ExplodedViewRig, progress: number, studio = false) {
  const clamped = THREE.MathUtils.clamp(progress, 0, 1);

  for (let i = 0; i < rig.tracks.length; i++) {
    const track = rig.tracks[i];
    const t = evaluateStaggerProgress(clamped, track.startT, track.endT);

    const offset = studio ? track.studioOffset : track.localOffset;
    track.object.position.set(
      track.basePosition.x + offset.x * t,
      track.basePosition.y + offset.y * t,
      track.basePosition.z + offset.z * t
    );

    if (track.axle) {
      const { centre, axis } = track.axle;
      TEMP_QUAT.setFromAxisAngle(axis, studio ? -t * Math.PI * .85 : 0);
      track.object.quaternion.copy(track.baseQuaternion).premultiply(TEMP_QUAT);
      if (studio && t > 0) {
        track.object.position.copy(track.basePosition).sub(centre)
          .applyQuaternion(TEMP_QUAT).add(centre).addScaledVector(offset, t);
      }
    }
    if (track.rotationDelta) {
      if (t <= 0.0001) {
        track.object.quaternion.copy(track.baseQuaternion);
      } else {
        TEMP_EULER.set(
          track.rotationDelta.x * t,
          track.rotationDelta.y * t,
          track.rotationDelta.z * t,
          'XYZ'
        );
        TEMP_QUAT.setFromEuler(TEMP_EULER);
        track.object.quaternion.copy(track.baseQuaternion).multiply(TEMP_QUAT);
      }
    }
  }
}

/**
 * Smoothly interpolates per-subsystem studio spotlight highlight & selective dimming.
 * When `focusedSubsystem === null`, restores every material smoothly to its exact
 * Stage 2 calibrated PBR studio baseline.
 */
export function stepSubsystemHighlight(
  rig: ExplodedViewRig,
  focusedSubsystem: EngineeringSubsystemId | null,
  lerpAlpha: number
) {
  for (let i = 0; i < rig.materialRecords.length; i++) {
    const rec = rig.materialRecords[i];
    const mat = rec.material;

    if (!focusedSubsystem) {
      mat.color.lerp(rec.baseColor, lerpAlpha);
      mat.envMapIntensity = THREE.MathUtils.lerp(mat.envMapIntensity, rec.baseEnvIntensity, lerpAlpha);
      if (!rec.isOpticalEmissive) {
        mat.emissive.lerp(rec.baseEmissive, lerpAlpha);
        mat.emissiveIntensity = THREE.MathUtils.lerp(
          mat.emissiveIntensity,
          rec.baseEmissiveIntensity,
          lerpAlpha
        );
      }
      continue;
    }

    const isFocused = rec.subsystemId === focusedSubsystem;

    if (isFocused) {
      mat.color.lerp(rec.baseColor, lerpAlpha);
      mat.envMapIntensity = THREE.MathUtils.lerp(
        mat.envMapIntensity,
        Math.min(2.6, rec.baseEnvIntensity * 1.28),
        lerpAlpha
      );
      if (!rec.isOpticalEmissive) {
        // Subtle crisp studio-titanium rim lift so dark CFRP/rubber/suspension reads clearly
        mat.emissive.lerp(FOCUS_SHEEN_COLOR, lerpAlpha);
        mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, 0.075, lerpAlpha);
      }
    } else {
      // Gently recede unfocused subsystems into dark architectural graphite (zero allocation)
      mat.color.lerp(rec.dimmedColor, lerpAlpha);
      mat.envMapIntensity = THREE.MathUtils.lerp(
        mat.envMapIntensity,
        rec.baseEnvIntensity * 0.3,
        lerpAlpha
      );
      if (!rec.isOpticalEmissive) {
        mat.emissive.lerp(rec.baseEmissive, lerpAlpha);
        mat.emissiveIntensity = THREE.MathUtils.lerp(
          mat.emissiveIntensity,
          rec.baseEmissiveIntensity,
          lerpAlpha
        );
      }
    }
  }
}
