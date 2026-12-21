import * as THREE from 'three';
import { ACTIVE_CAR_ZONES, type ActiveCarZoneKey, hoverState } from '../../animations/hoverBus';
import { scrollDirector } from '../../animations/scrollDirector';
import type { SplitSubAssembliesResult } from './splitSubAssemblies';

interface HoverPartTrack {
  object: THREE.Object3D;
  zone: ActiveCarZoneKey;
  basePosition: THREE.Vector3;
  baseQuaternion: THREE.Quaternion;
  /** Desired offset expressed in object.parent's local space */
  localOffset: THREE.Vector3;
  /** Optional Euler hinge rotation around object's native pivot (e.g. Node_Hood, Node_Door_L/R) */
  rotationDelta?: THREE.Euler;
  /** Optional wheel-hub rolling rotation around the true wheel axle center */
  axle?: {
    centre: THREE.Vector3;
    axis: THREE.Vector3;
    rollRadians: number;
    /** If true, wheel spins continuously with scrollDirector.wheelSpin during Wind Tunnel */
    spinsInTunnel?: boolean;
  };
}

interface SpringState {
  value: number;
  velocity: number;
}

export interface PorscheHoverActuatorRig {
  tracks: HoverPartTrack[];
  springs: Record<ActiveCarZoneKey, SpringState>;
  /** Physically damped brake-rotor thermal glow [front-l, front-r, rear-l, rear-r] */
  wheelHeat: THREE.Vector4;
  /** Live world-space centers of the 4 PCCB brake rotors (for pixel-exact radial thermal shader & lights) */
  discCentersWorld: [THREE.Vector3, THREE.Vector3, THREE.Vector3, THREE.Vector3];
  /** Measured outer radii of the 4 PCCB brake rotors in world units */
  discRadii: THREE.Vector4;
  /** True while any hover offset is non-zero (used to guarantee millimeter-exact return to rest) */
  anyActive: boolean;
  /** Updates all mechanical hover springs & transforms; returns true if hover currently owns track transforms */
  step: (dt: number, enabled: boolean, qaSnap: boolean) => boolean;
  /** Snaps all hover-actuated parts cleanly back to exact rest transforms (before Exploded View takes over) */
  resetToRest: () => void;
}

const TEMP_QUAT = new THREE.Quaternion();
const TEMP_EULER = new THREE.Euler();
const TEMP_BOX = new THREE.Box3();
const TEMP_CENTER = new THREE.Vector3();
const TEMP_SIZE = new THREE.Vector3();

function computeParentLocalOffset(
  obj: THREE.Object3D,
  carWorldDelta: [number, number, number]
): THREE.Vector3 {
  const parent = obj.parent;
  if (!parent) {
    return new THREE.Vector3(...carWorldDelta);
  }
  const p0 = parent.worldToLocal(new THREE.Vector3(0, 0, 0));
  const p1 = parent.worldToLocal(
    new THREE.Vector3(carWorldDelta[0], carWorldDelta[1], carWorldDelta[2])
  );
  return p1.sub(p0);
}

/**
 * Builds the surgical localized Porsche 911 GT3 RS mechanical hover actuator rig:
 * - 4-Corner Wheels: tire + forged magnesium rim smoothly step outward (~36 cm) along exact axle
 *   with weighted hub micro-roll, exposing the molten PCCB carbon-ceramic rotor & red caliper!
 * - Weissach Carbon Hood: rotates cleanly around its native windshield cowl hinge (`Node_Hood`)
 *   lifting the front carbon nose ~9 cm to reveal the cool-lit front aero radiator bay!
 * - Frameless Doors: rotate cleanly outward around their native A-pillar hinges (`Node_Door_L/R`)
 *   with crisp latch pop revealing the moody warm amber-red motorsport cockpit!
 * - Active DRS & Rear Engine Deck: lifts `Aero_Engine_Fans_Carbon` to expose molten flat-six louvers
 *   while tensioning the swan-neck wing & actuating the DRS flap!
 *
 * Guarantees millimeter-exact 0.0000mm reassembly and zero interference with Stage 5 Exploded View.
 */
export function createPorscheHoverActuatorRig(
  vehicleRoot: THREE.Object3D,
  split: SplitSubAssembliesResult
): PorscheHoverActuatorRig {
  vehicleRoot.updateMatrixWorld(true);

  const tracks: HoverPartTrack[] = [];
  const registered = new Set<THREE.Object3D>();

  const register = (
    obj: THREE.Object3D | null | undefined,
    zone: ActiveCarZoneKey,
    carDelta: [number, number, number],
    options?: {
      rotationDelta?: [number, number, number];
      wheelRoll?: number;
      spinsInTunnel?: boolean;
    }
  ) => {
    if (!obj || registered.has(obj)) return;
    registered.add(obj);

    let axle: HoverPartTrack['axle'];
    if ((options?.wheelRoll || options?.spinsInTunnel) && obj.parent) {
      TEMP_BOX.setFromObject(obj);
      TEMP_BOX.getCenter(TEMP_CENTER);
      axle = {
        centre: obj.parent.worldToLocal(TEMP_CENTER.clone()),
        axis: computeParentLocalOffset(obj, [1, 0, 0]).normalize(),
        rollRadians: options.wheelRoll ?? 0,
        spinsInTunnel: options.spinsInTunnel,
      };
    }

    tracks.push({
      object: obj,
      zone,
      basePosition: obj.position.clone(),
      baseQuaternion: obj.quaternion.clone(),
      localOffset: computeParentLocalOffset(obj, carDelta),
      rotationDelta: options?.rotationDelta
        ? new THREE.Euler(
            options.rotationDelta[0],
            options.rotationDelta[1],
            options.rotationDelta[2],
            'XYZ'
          )
        : undefined,
      axle,
    });
  };

  const byName = (name: string) => vehicleRoot.getObjectByName(name);

  // =========================================================================
  // REAL FRONT KINGPIN STEERING ASSEMBLIES (Wheel_Node_FR & Wheel_Node_FL)
  // =========================================================================
  interface SteerAssembly {
    object: THREE.Object3D;
    basePosition: THREE.Vector3;
    baseQuaternion: THREE.Quaternion;
    pivot: THREE.Vector3;
    axis: THREE.Vector3;
  }
  const steerAssemblies: SteerAssembly[] = [];
  for (const nodeName of ['Wheel_Node_FR', 'Wheel_Node_FL']) {
    const node = byName(nodeName);
    if (node && node.parent) {
      TEMP_BOX.setFromObject(node);
      TEMP_BOX.getCenter(TEMP_CENTER);
      steerAssemblies.push({
        object: node,
        basePosition: node.position.clone(),
        baseQuaternion: node.quaternion.clone(),
        pivot: node.parent.worldToLocal(TEMP_CENTER.clone()),
        axis: computeParentLocalOffset(node, [0, 1, 0]).normalize(),
      });
    }
  }

  // =========================================================================
  // 1. FOREGROUND FRONT-DRIVER WHEEL (+X, +Z -> GLB `Wheel_Node_FR`)
  // =========================================================================
  register(byName('Tire_FR'), 'wheel-front-l', [0.45, 0.006, 0.0], { wheelRoll: -0.18, spinsInTunnel: true });
  register(byName('Rim_Outer_FR'), 'wheel-front-l', [0.45, 0.006, 0.0], { wheelRoll: -0.18, spinsInTunnel: true });
  register(byName('Rim_Center_FR'), 'wheel-front-l', [0.45, 0.006, 0.0], { wheelRoll: -0.18, spinsInTunnel: true });
  register(byName('Disc_FR'), 'wheel-front-l', [0.052, 0.0, 0.0], { spinsInTunnel: true });
  register(byName('Caliper_Paint_FR'), 'wheel-front-l', [0.052, 0.0, 0.0]);
  register(byName('Brake_Static_FR'), 'wheel-front-l', [0.052, 0.0, 0.0]);

  // =========================================================================
  // 2. FAR FRONT-PASSENGER WHEEL (-X, +Z -> GLB `Wheel_Node_FL`)
  // =========================================================================
  register(byName('Tire_FL'), 'wheel-front-r', [-0.435, 0.012, -0.024], { wheelRoll: -0.18, spinsInTunnel: true });
  register(byName('Rim_Outer_FL'), 'wheel-front-r', [-0.435, 0.012, -0.024], { wheelRoll: -0.18, spinsInTunnel: true });
  register(byName('Rim_Center_FL'), 'wheel-front-r', [-0.435, 0.012, -0.024], { wheelRoll: -0.18, spinsInTunnel: true });
  register(byName('Disc_FL'), 'wheel-front-r', [-0.052, 0.0, 0.0], { spinsInTunnel: true });
  register(byName('Caliper_Paint_FL'), 'wheel-front-r', [-0.052, 0.0, 0.0]);
  register(byName('Brake_Static_FL'), 'wheel-front-r', [-0.052, 0.0, 0.0]);

  // =========================================================================
  // 3. FOREGROUND REAR-DRIVER WHEEL (+X, -Z -> `split.rearLeftParts`)
  // =========================================================================
  split.rearLeftParts.tire.forEach((o) =>
    register(o, 'wheel-rear-l', [0.42, 0.012, -0.032], { wheelRoll: -0.16, spinsInTunnel: true })
  );
  split.rearLeftParts.rim.forEach((o) =>
    register(o, 'wheel-rear-l', [0.42, 0.012, -0.032], { wheelRoll: -0.16, spinsInTunnel: true })
  );
  split.rearLeftParts.disc.forEach((o) =>
    register(o, 'wheel-rear-l', [0.048, 0.0, 0.0], { spinsInTunnel: true })
  );
  split.rearLeftParts.caliper.forEach((o) => register(o, 'wheel-rear-l', [0.048, 0.0, 0.0]));

  // =========================================================================
  // 4. FAR REAR-PASSENGER WHEEL (-X, -Z -> `split.rearRightParts`)
  // =========================================================================
  split.rearRightParts.tire.forEach((o) =>
    register(o, 'wheel-rear-r', [-0.42, 0.012, -0.032], { wheelRoll: -0.16, spinsInTunnel: true })
  );
  split.rearRightParts.rim.forEach((o) =>
    register(o, 'wheel-rear-r', [-0.42, 0.012, -0.032], { wheelRoll: -0.16, spinsInTunnel: true })
  );
  split.rearRightParts.disc.forEach((o) =>
    register(o, 'wheel-rear-r', [-0.048, 0.0, 0.0], { spinsInTunnel: true })
  );
  split.rearRightParts.caliper.forEach((o) => register(o, 'wheel-rear-r', [-0.048, 0.0, 0.0]));

  // =========================================================================
  // 5. WEISSACH CARBON HOOD (Native windshield hinge at Node_Hood)
  // =========================================================================
  // Negative X rotation lifts +Z front nose cleanly ~9.5 cm matching concept top-left!
  register(byName('Node_Hood'), 'hood', [0.0, 0.008, 0.010], {
    rotationDelta: [-0.068, 0.0, 0.0],
  });

  // =========================================================================
  // 6. FRAMELESS DOORS (Precision parallel lateral pop + subtle A-pillar release)
  // =========================================================================
  // Clean ~7.6 cm horizontal pop matches concept top-right & keeps side glass free of overhead ring glare!
  register(byName('Node_Door_L'), 'door-l', [0.076, 0.006, 0.0], {
    rotationDelta: [0.0, -0.018, 0.0],
  });
  register(byName('Node_Door_R'), 'door-r', [-0.076, 0.006, 0.0], {
    rotationDelta: [0.0, 0.018, 0.0],
  });

  // =========================================================================
  // 7. ACTIVE SWAN-NECK DRS WING & REAR CARBON ENGINE LOUVER DECK
  // =========================================================================
  register(byName('Aero_Engine_Fans_Carbon'), 'drs-engine', [0.0, 0.056, 0.014], {
    rotationDelta: [0.048, 0.0, 0.0],
  });
  register(byName('Node_Wind_DRS'), 'drs-engine', [0.0, 0.022, -0.010]);
  split.upperWingAero.forEach((o) => register(o, 'drs-engine', [0.0, 0.022, -0.010]));
  split.wingBadges.forEach((o) => register(o, 'drs-engine', [0.0, 0.022, -0.010]));

  // =========================================================================
  // MEASURE EXACT 4-CORNER BRAKE ROTOR GEOMETRY FOR PIXEL-EXACT THERMAL SHADER
  // =========================================================================
  const discRefs: [
    THREE.Object3D[],
    THREE.Object3D[],
    THREE.Object3D[],
    THREE.Object3D[],
  ] = [
    byName('Disc_FR') ? [byName('Disc_FR')!] : [],
    byName('Disc_FL') ? [byName('Disc_FL')!] : [],
    split.rearLeftParts.disc,
    split.rearRightParts.disc,
  ];

  const discCentersWorld: [THREE.Vector3, THREE.Vector3, THREE.Vector3, THREE.Vector3] = [
    new THREE.Vector3(0.76, 0.31, 1.17),
    new THREE.Vector3(-0.76, 0.31, 1.17),
    new THREE.Vector3(0.76, 0.31, -1.28),
    new THREE.Vector3(-0.76, 0.31, -1.28),
  ];
  const discRadii = new THREE.Vector4(0.205, 0.205, 0.195, 0.195);

  const measureDiscsWorld = () => {
    vehicleRoot.updateMatrixWorld(true);
    for (let c = 0; c < 4; c++) {
      const objs = discRefs[c];
      if (objs.length === 0) continue;
      TEMP_BOX.makeEmpty();
      for (let j = 0; j < objs.length; j++) {
        TEMP_BOX.expandByObject(objs[j]);
      }
      if (!TEMP_BOX.isEmpty()) {
        TEMP_BOX.getCenter(discCentersWorld[c]);
        TEMP_BOX.getSize(TEMP_SIZE);
        const radius = Math.max(TEMP_SIZE.y, TEMP_SIZE.z) * 0.5;
        if (radius > 0.08 && radius < 0.35) {
          discRadii.setComponent(c, radius);
        }
      }
    }
  };

  measureDiscsWorld();

  const springs = {} as Record<ActiveCarZoneKey, SpringState>;
  for (let i = 0; i < ACTIVE_CAR_ZONES.length; i++) {
    springs[ACTIVE_CAR_ZONES[i]] = { value: 0, velocity: 0 };
  }

  const wheelHeat = new THREE.Vector4(0, 0, 0, 0);

  const applyTrackPose = (track: HoverPartTrack, disp: number, spinRad: number) => {
    const activeSpin = track.axle?.spinsInTunnel ? spinRad : 0;
    if (disp <= 0.0001 && Math.abs(activeSpin) <= 0.0001) {
      track.object.position.copy(track.basePosition);
      track.object.quaternion.copy(track.baseQuaternion);
      return;
    }

    if (track.axle) {
      const { centre, axis, rollRadians } = track.axle;
      const totalAngle = rollRadians * disp + activeSpin;
      TEMP_QUAT.setFromAxisAngle(axis, totalAngle);
      track.object.quaternion.copy(track.baseQuaternion).premultiply(TEMP_QUAT);
      track.object.position
        .copy(track.basePosition)
        .sub(centre)
        .applyQuaternion(TEMP_QUAT)
        .add(centre)
        .addScaledVector(track.localOffset, disp);
      return;
    }

    track.object.position.set(
      track.basePosition.x + track.localOffset.x * disp,
      track.basePosition.y + track.localOffset.y * disp,
      track.basePosition.z + track.localOffset.z * disp
    );

    if (track.rotationDelta) {
      TEMP_EULER.set(
        track.rotationDelta.x * disp,
        track.rotationDelta.y * disp,
        track.rotationDelta.z * disp,
        'XYZ'
      );
      TEMP_QUAT.setFromEuler(TEMP_EULER);
      track.object.quaternion.copy(track.baseQuaternion).multiply(TEMP_QUAT);
    } else {
      track.object.quaternion.copy(track.baseQuaternion);
    }
  };

  const applySteer = (angle: number) => {
    for (let i = 0; i < steerAssemblies.length; i++) {
      const sa = steerAssemblies[i];
      if (Math.abs(angle) <= 0.0002) {
        sa.object.position.copy(sa.basePosition);
        sa.object.quaternion.copy(sa.baseQuaternion);
      } else {
        TEMP_QUAT.setFromAxisAngle(sa.axis, angle);
        sa.object.quaternion.copy(sa.baseQuaternion).premultiply(TEMP_QUAT);
        sa.object.position
          .copy(sa.basePosition)
          .sub(sa.pivot)
          .applyQuaternion(TEMP_QUAT)
          .add(sa.pivot);
      }
    }
  };

  const resetToRest = () => {
    for (let i = 0; i < ACTIVE_CAR_ZONES.length; i++) {
      const zk = ACTIVE_CAR_ZONES[i];
      springs[zk].value = 0;
      springs[zk].velocity = 0;
    }
    wheelHeat.set(0, 0, 0, 0);
    applySteer(0);
    for (let i = 0; i < tracks.length; i++) {
      applyTrackPose(tracks[i], 0, 0);
    }
    rig.anyActive = false;
  };

  const rig: PorscheHoverActuatorRig = {
    tracks,
    springs,
    wheelHeat,
    discCentersWorld,
    discRadii,
    anyActive: false,

    step(dt: number, enabled: boolean, qaSnap: boolean): boolean {
      let maxVal = 0;
      const scrollSnap = scrollDirector.qaScrollActive;

      // Critically-damped motorsport hydraulic spring constants (weighty, zero cartoonish wobble!)
      const stiffness = 82.0;
      const damping = 17.8;

      // Blend Hero interactive mouse hover cleanly with live Midnight Track Mechanical Showcases!
      const scrollZoneTargets: Partial<Record<ActiveCarZoneKey, number>> = {
        hood: scrollDirector.scrollHoodOpen,
        'wheel-front-l': scrollDirector.scrollWheelFrontPeek,
        'drs-engine': scrollDirector.scrollEngineGlow,
      };

      for (let i = 0; i < ACTIVE_CAR_ZONES.length; i++) {
        const zk = ACTIVE_CAR_ZONES[i];
        const hoverT = enabled ? hoverState.carZoneEnergy[zk] : 0;
        const scrollT = enabled ? (scrollZoneTargets[zk] ?? 0) : 0;
        const target = Math.max(hoverT, scrollT);
        const sp = springs[zk];

        if ((qaSnap || scrollSnap) && enabled) {
          sp.value = target;
          sp.velocity = 0;
        } else {
          const acc = (target - sp.value) * stiffness - sp.velocity * damping;
          sp.velocity += acc * dt;
          sp.value += sp.velocity * dt;
          if (Math.abs(sp.value) < 0.0004 && Math.abs(sp.velocity) < 0.001 && target === 0) {
            sp.value = 0;
            sp.velocity = 0;
          }
          sp.value = THREE.MathUtils.clamp(sp.value, -0.02, 1.06);
        }

        if (sp.value > maxVal) maxVal = sp.value;
      }

      // Physically damped PCCB rotor thermal glow (combines Hero hover expose + Midnight Track braking heat!)
      const trackHeat = enabled ? scrollDirector.trackBrakeHeat : 0;
      const wheelTargets = [
        enabled ? Math.min(1, Math.max(springs['wheel-front-l'].value * 1.08, trackHeat)) : 0,
        enabled ? Math.min(1, Math.max(springs['wheel-front-r'].value * 1.08, trackHeat * 0.94)) : 0,
        enabled ? Math.min(1, Math.max(springs['wheel-rear-l'].value * 1.08, trackHeat * 0.96)) : 0,
        enabled ? Math.min(1, Math.max(springs['wheel-rear-r'].value * 1.08, trackHeat * 0.90)) : 0,
      ];
      let maxHeat = 0;
      for (let c = 0; c < 4; c++) {
        const curH = wheelHeat.getComponent(c);
        const tgtH = wheelTargets[c];
        const nextH =
          (qaSnap || scrollSnap) && enabled
            ? tgtH
            : THREE.MathUtils.damp(curH, tgtH, tgtH > curH ? 4.4 : 2.1, dt);
        const cleanH = nextH < 0.001 && tgtH === 0 ? 0 : nextH;
        wheelHeat.setComponent(c, cleanH);
        if (cleanH > maxHeat) maxHeat = cleanH;
      }

      const spinRad = enabled && (scrollDirector.trackSpeed > 0.001 || Math.abs(scrollDirector.wheelSpin) > 0.001)
        ? scrollDirector.wheelSpin
        : 0;
      const steerRad = enabled ? scrollDirector.steerAngle : 0;

      const wasActive = rig.anyActive;
      const isNowActive =
        maxVal > 0.0004 || maxHeat > 0.001 || Math.abs(spinRad) > 0.001 || Math.abs(steerRad) > 0.0004;
      rig.anyActive = isNowActive;

      if (!isNowActive && !wasActive) {
        return false;
      }

      // Apply exact spring poses, live hub wheel spin & real front-wheel steering!
      applySteer(steerRad);
      for (let i = 0; i < tracks.length; i++) {
        const tr = tracks[i];
        applyTrackPose(tr, Math.max(0, springs[tr.zone].value), spinRad);
      }

      if (maxHeat > 0.001) {
        measureDiscsWorld();
      }

      return isNowActive;
    },

    resetToRest,
  };

  return rig;
}
