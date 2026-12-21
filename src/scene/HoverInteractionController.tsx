import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  ACTIVE_CAR_ZONES,
  type ActiveCarZoneKey,
  type CarHoverZone,
  emitHoverAudioEvent,
  hoverRegistry,
  hoverState,
  parseHoverDevOverride,
  resetHoverState,
} from '../animations/hoverBus';
import { approach } from '../animations/story';

const LETTER_PANS = [-0.55, -0.18, 0.18, 0.55] as const;

const QA_ZONE_POINTS: Record<CarHoverZone, [number, number, number]> = {
  none: [0.48, 0.76, 1.12],
  body: [0.58, 0.76, 0.62],
  'wheel-front-l': [0.84, 0.34, 1.17],
  'wheel-front-r': [-0.84, 0.34, 1.17],
  'wheel-rear-l': [0.84, 0.34, -1.28],
  'wheel-rear-r': [-0.84, 0.34, -1.28],
  hood: [0.02, 0.78, 1.48],
  'door-l': [0.86, 0.66, 0.04],
  'door-r': [-0.86, 0.66, 0.04],
  'drs-engine': [0.04, 1.18, -2.02],
  'optics-front': [0.68, 0.64, 1.72],
};

/**
 * Classifies a Porsche GLB mesh into its static semantic hover zone once upon mount.
 * Returns `'none'` for structural/underbody/chassis meshes that should be resolved spatially
 * from the 3D hit point (e.g. open wheel-well cavities, hood bay, rear deck, or headlights).
 */
function classifyStaticCarMeshZone(mesh: THREE.Mesh): CarHoverZone {
  const name = mesh.name || '';
  const ancestors = new Set<string>();
  let cur: THREE.Object3D | null = mesh;
  while (cur) {
    if (cur.name) ancestors.add(cur.name);
    cur = cur.parent;
  }

  // 1. 4-Corner Wheels & PCCB Brake Assemblies
  if (ancestors.has('Wheel_Node_FR')) return 'wheel-front-l';
  if (ancestors.has('Wheel_Node_FL')) return 'wheel-front-r';
  if (name.startsWith('Wheel_RL_')) return 'wheel-rear-l';
  if (name.startsWith('Wheel_RR_')) return 'wheel-rear-r';

  // 2. Weissach Exposed Carbon Hood Assembly
  if (ancestors.has('Node_Hood')) return 'hood';

  // 3. Frameless Driver & Passenger Doors
  if (ancestors.has('Node_Door_L')) return 'door-l';
  if (ancestors.has('Node_Door_R')) return 'door-r';

  // 4. Active Swan-Neck DRS Wing, Rear Carbon Engine Deck, Rear Optics & Titanium Exhaust
  if (
    ancestors.has('Node_Wind_DRS') ||
    ancestors.has('Aero_Engine_Fans_Carbon') ||
    ancestors.has('Node_Light_Rear') ||
    ancestors.has('Exterior_ExhaustTips_Dynamic') ||
    name.startsWith('Aero_Wing_Upper_') ||
    name.startsWith('Exterior_Badges_Wing_')
  ) {
    return 'drs-engine';
  }

  // 5. Front PDLS+ Matrix Headlights & Bumper DRL Blades
  if (ancestors.has('Node_Light_Front')) return 'optics-front';

  // 6. Cabin Glass / Interior / Body / Underbody -> refine spatially via car-local hit point
  return 'none';
}

/**
 * Resolves the exact localized mechanical hover zone from a Porsche raycast hit,
 * with anti-flicker cavity/wheel-well continuity so stepping a wheel outward, lifting
 * the Weissach hood, or popping a frameless door NEVER chatters when the cursor enters
 * the exposed mechanical gap.
 */
function resolveCarHitZone(
  mesh: THREE.Mesh,
  staticMap: Map<THREE.Mesh, CarHoverZone>,
  carLocalPt: THREE.Vector3,
  prevZone: CarHoverZone
): CarHoverZone {
  const direct = staticMap.get(mesh) ?? 'none';
  if (direct !== 'none') return direct;

  const { x, y, z } = carLocalPt;
  const absX = Math.abs(x);
  const name = mesh.name || '';

  // 1. Front PDLS+ headlight housings, painted headlight brow & bumper DRL blade surrounds (check BEFORE wheel-well!)
  if (z > 1.46 && absX > 0.44 && y > 0.32 && y < 0.88) {
    return 'optics-front';
  }

  // 2. Exposed wheel-well cavities (strictly inside tire radius when cursor peeks past stepped-out wheel onto inner arch/suspension)
  const isWheelCavityMesh =
    name.includes('Underbody') ||
    name.includes('Suspension') ||
    name.includes('Powertrain') ||
    name.includes('LowerAero');
  if (absX > 0.42 && y < 0.68) {
    const dFrontWheel = Math.hypot(z - 1.168, y - 0.315);
    const dRearWheel = Math.hypot(z + 1.287, y - 0.31);
    if (dFrontWheel < (isWheelCavityMesh ? 0.42 : 0.36)) {
      return x >= 0 ? 'wheel-front-l' : 'wheel-front-r';
    }
    if (dRearWheel < (isWheelCavityMesh ? 0.42 : 0.36)) {
      return x >= 0 ? 'wheel-rear-l' : 'wheel-rear-r';
    }
  }

  // Exposed front aero radiator bay beneath lifted Weissach hood
  if (absX < 0.68 && z > 0.72 && z < 2.12 && y > 0.46) {
    return 'hood';
  }

  // Rear deck, louver cavity & lower rear diffuser/exhaust zone
  if (z < -1.52 && (y > 0.62 || absX < 0.42)) {
    return 'drs-engine';
  }

  // Cabin glass & exposed motorsport cockpit seen through popped frameless door seam
  if (
    name.includes('Interior') ||
    name.includes('Seats') ||
    name.includes('Windows_Cabin') ||
    name.includes('SteeringWheel')
  ) {
    if (prevZone === 'door-l' || prevZone === 'door-r') return prevZone;
    return x >= 0 ? 'door-l' : 'door-r';
  }

  // Door sill / rocker / side mirror surround when door is already popped
  if (z > -0.78 && z < 0.66 && absX > 0.64 && y > 0.22 && y < 1.08) {
    return x >= 0 ? 'door-l' : 'door-r';
  }

  return 'body';
}

function zoneToAudioCue(zone: CarHoverZone): {
  kind: 'car-enter' | 'car-wheel' | 'car-hood' | 'car-door' | 'car-drs' | 'car-optics';
  pan: number;
} {
  switch (zone) {
    case 'wheel-front-l':
    case 'wheel-rear-l':
      return { kind: 'car-wheel', pan: 0.24 };
    case 'wheel-front-r':
    case 'wheel-rear-r':
      return { kind: 'car-wheel', pan: -0.24 };
    case 'hood':
      return { kind: 'car-hood', pan: -0.06 };
    case 'door-l':
      return { kind: 'car-door', pan: 0.26 };
    case 'door-r':
      return { kind: 'car-door', pan: -0.26 };
    case 'drs-engine':
      return { kind: 'car-drs', pan: 0.32 };
    case 'optics-front':
      return { kind: 'car-optics', pan: -0.18 };
    default:
      return { kind: 'car-enter', pan: 0 };
  }
}

interface HoverInteractionControllerProps {
  cover: boolean;
  vehicleReady: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

/**
 * Unified zero-GC 3D raycasting & hover interaction controller for Hero mode:
 * - Prioritizes the foreground Porsche 911 GT3 RS (fast AABB -> exact mesh + localized mechanical zone)
 * - Keeps active stepped-out wheel/hood/door cavities flicker-free with tight virtual continuity boxes
 * - Falls back to pixel-accurate raycasting on the 4 hand-carved 3D stone-brick letters (A, P, E, X)
 *   using their rest-pose CPU geometry (while per-brick shift runs on GPU -> 100% flicker-free!)
 */
export function HoverInteractionController({
  cover,
  vehicleReady,
  pointerRef,
  reducedMotion,
}: HoverInteractionControllerProps) {
  const { camera, gl } = useThree();

  const devOverride = useMemo(() => parseHoverDevOverride(), []);
  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const ndc = useMemo(() => new THREE.Vector2(), []);
  const carBox = useMemo(() => new THREE.Box3(), []);
  const zoneGapBox = useMemo(() => new THREE.Box3(), []);
  const stoneBox = useMemo(() => new THREE.Box3(), []);
  const tmpLocal = useMemo(() => new THREE.Vector3(), []);
  const tmpWorld = useMemo(() => new THREE.Vector3(), []);
  const hitsBuffer = useMemo(() => [] as THREE.Intersection[], []);

  const carMeshesRef = useRef<THREE.Mesh[]>([]);
  const meshZoneMapRef = useRef<Map<THREE.Mesh, CarHoverZone>>(new Map());
  const cachedCarRootRef = useRef<THREE.Object3D | null>(null);
  const lastRayPtrRef = useRef({ x: 99, y: 99, elapsed: 0 });
  const prevCarHoverRef = useRef(false);
  const prevCarZoneRef = useRef<CarHoverZone>('none');
  const prevStoneHoverRef = useRef(-1);
  const prevCursorRef = useRef('');

  useEffect(() => {
    return () => {
      resetHoverState();
      if (gl.domElement.style.cursor === 'pointer') {
        gl.domElement.style.cursor = '';
      }
    };
  }, [gl]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const activeHero = cover && vehicleReady && approach.current < 0.032;

    // 1. Localhost-only deterministic visual QA override (`?hover=carWheelFL`, `?hover=carHood`, `?hover=stoneA`, etc.)
    if (devOverride && activeHero) {
      hoverState.qaOverrideActive = true;
      hoverState.qaAmount = devOverride.amount;
      if (devOverride.mode === 'car') {
        hoverState.target = 'car';
        hoverState.carHovered = true;
        hoverState.carEnergy = devOverride.amount;
        hoverState.carZone = devOverride.carZone;
        hoverState.carSweepProgress = 1.5;

        const [px, py, pz] = QA_ZONE_POINTS[devOverride.carZone] ?? QA_ZONE_POINTS.body;
        hoverState.carHitWorld.set(px, py, pz);
        hoverState.carHitRaw.set(px, py, pz);
        hoverState.carHitAngle = Math.atan2(px, pz);

        for (let i = 0; i < ACTIVE_CAR_ZONES.length; i++) {
          const zk = ACTIVE_CAR_ZONES[i];
          hoverState.carZoneEnergy[zk] = devOverride.carZone === zk ? devOverride.amount : 0;
        }
        hoverState.carOpticsEnergy = devOverride.carZone === 'optics-front' ? devOverride.amount : 0;

        hoverState.hoveredStoneIndex = -1;
        for (let i = 0; i < 4; i++) {
          hoverState.qaStoneMask[i] = false;
          hoverState.stoneEnergy[i] = 0;
        }
      } else {
        hoverState.target = 'stone';
        hoverState.carHovered = false;
        hoverState.carEnergy = 0;
        hoverState.carZone = 'none';
        hoverState.carOpticsEnergy = 0;
        hoverState.carSweepProgress = 1.5;
        for (let i = 0; i < ACTIVE_CAR_ZONES.length; i++) {
          hoverState.carZoneEnergy[ACTIVE_CAR_ZONES[i]] = 0;
        }
        const primary = devOverride.stoneIndices[0] ?? -1;
        hoverState.hoveredStoneIndex = primary;

        const defaultPts: [number, number][] = [
          [-0.36, 1.16], // A left-upper masonry flank
          [0.24, 1.38],  // P upper-right curved masonry arch
          [0.18, 1.58],  // E upper bar masonry
          [0.36, 1.32],  // X upper-right diagonal masonry arm
        ];
        const hasCustom = new URLSearchParams(window.location.search).has('hx');

        for (let i = 0; i < 4; i++) {
          const active = devOverride.stoneIndices.includes(i);
          hoverState.qaStoneMask[i] = active;
          hoverState.stoneEnergy[i] = active ? devOverride.amount : 0;
          const [dx, dy] = defaultPts[i];
          const lx = hasCustom ? devOverride.cursorLocalX : dx;
          const ly = hasCustom ? devOverride.cursorLocalY : dy;
          hoverState.stoneHitLocal[i].set(lx, ly, 0.22);
          hoverState.stoneCursorLocal[i].set(lx, ly, 0.22);
        }

        if (primary !== -1) {
          const mesh = hoverRegistry.stoneMeshes[primary];
          if (mesh) {
            tmpWorld.copy(hoverState.stoneCursorLocal[primary]);
            mesh.localToWorld(tmpWorld);
            hoverState.stoneHitWorld.copy(tmpWorld);
          }
        }
      }
      return;
    }

    hoverState.qaOverrideActive = false;

    // 2. Refresh cached exterior Porsche meshes & static zone map whenever carRoot mounts
    if (hoverRegistry.carRoot !== cachedCarRootRef.current) {
      cachedCarRootRef.current = hoverRegistry.carRoot;
      carMeshesRef.current = [];
      const zoneMap = new Map<THREE.Mesh, CarHoverZone>();
      if (hoverRegistry.carRoot) {
        hoverRegistry.carRoot.traverse((obj) => {
          if (obj instanceof THREE.Mesh && obj.visible && !obj.userData?.ignoreHoverRaycast) {
            carMeshesRef.current.push(obj);
            zoneMap.set(obj, classifyStaticCarMeshZone(obj));
          }
        });
      }
      meshZoneMapRef.current = zoneMap;
    }

    // 3. Prioritized 3D Raycast (Car foreground first -> Stone-Brick Monoliths background second)
    let hitCar = false;
    let hitCarZone: CarHoverZone = 'none';
    let hitStone = -1;

    const canRaycast =
      activeHero &&
      !reducedMotion &&
      hoverState.pointerInside &&
      !hoverState.overUI &&
      !hoverState.isDragging;

    if (canRaycast) {
      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      const now = state.clock.elapsedTime;
      const moved =
        Math.abs(px - lastRayPtrRef.current.x) > 0.0012 ||
        Math.abs(py - lastRayPtrRef.current.y) > 0.0012;
      const shouldCast = moved || now - lastRayPtrRef.current.elapsed > 0.05;

      if (shouldCast) {
        lastRayPtrRef.current.x = px;
        lastRayPtrRef.current.y = py;
        lastRayPtrRef.current.elapsed = now;

        ndc.set(px, py);
        raycaster.setFromCamera(ndc, camera);

        // A. Fast AABB check on Porsche before testing car geometry
        const carRoot = hoverRegistry.carRoot;
        if (carRoot && carMeshesRef.current.length > 0) {
          carBox.setFromObject(carRoot);
          carBox.expandByScalar(0.08);
          if (raycaster.ray.intersectsBox(carBox)) {
            hitsBuffer.length = 0;
            raycaster.intersectObjects(carMeshesRef.current, false, hitsBuffer);
            if (hitsBuffer.length > 0) {
              hitCar = true;
              const bestHit = hitsBuffer[0];
              hoverState.carHitRaw.copy(bestHit.point);
              hoverState.carHitAngle = Math.atan2(bestHit.point.x, bestHit.point.z);
              tmpLocal.copy(bestHit.point);
              carRoot.worldToLocal(tmpLocal);
              hitCarZone = resolveCarHitZone(
                bestHit.object as THREE.Mesh,
                meshZoneMapRef.current,
                tmpLocal,
                prevCarZoneRef.current
              );
            } else if (
              prevCarZoneRef.current === 'wheel-front-l' ||
              prevCarZoneRef.current === 'wheel-front-r' ||
              prevCarZoneRef.current === 'wheel-rear-l' ||
              prevCarZoneRef.current === 'wheel-rear-r'
            ) {
              // Keep open wheel-well air gap rock-solid if cursor passes strictly through the empty gap
              // between the stepped-out tire/rim and the exposed glowing PCCB brake rotor!
              const isFront =
                prevCarZoneRef.current === 'wheel-front-l' ||
                prevCarZoneRef.current === 'wheel-front-r';
              const isLeft =
                prevCarZoneRef.current === 'wheel-front-l' ||
                prevCarZoneRef.current === 'wheel-rear-l';
              const sx = isLeft ? 1 : -1;
              const cz = isFront ? 1.168 : -1.287;
              zoneGapBox.min.set(isLeft ? 0.56 : -1.28, 0.02, cz - 0.36);
              zoneGapBox.max.set(isLeft ? 1.28 : -0.56, 0.70, cz + 0.36);
              zoneGapBox.applyMatrix4(carRoot.matrixWorld);
              if (raycaster.ray.intersectsBox(zoneGapBox)) {
                hitCar = true;
                hitCarZone = prevCarZoneRef.current;
                hoverState.carHitRaw.set(sx * 0.88, 0.34, cz);
                hoverState.carHitAngle = Math.atan2(sx * 0.88, cz);
              }
            }
          }
        }

        // B. If cursor did NOT hit the foreground Porsche, test the 4 hand-carved Stone-Brick meshes
        if (!hitCar) {
          const meshes = hoverRegistry.stoneMeshes;
          let bestDist = Infinity;
          let bestIdx = -1;
          let bestPoint: THREE.Vector3 | null = null;

          for (let i = 0; i < 4; i++) {
            const mesh = meshes[i];
            if (!mesh || !mesh.visible || !hoverState.stoneLanded[i]) continue;
            if (!mesh.geometry.boundingBox) {
              mesh.geometry.computeBoundingBox();
            }
            if (mesh.geometry.boundingBox) {
              stoneBox.copy(mesh.geometry.boundingBox).applyMatrix4(mesh.matrixWorld);
              stoneBox.expandByScalar(0.06);
              if (!raycaster.ray.intersectsBox(stoneBox)) continue;
            }
            hitsBuffer.length = 0;
            raycaster.intersectObject(mesh, false, hitsBuffer);
            if (hitsBuffer.length > 0 && hitsBuffer[0].distance < bestDist) {
              bestDist = hitsBuffer[0].distance;
              bestIdx = i;
              bestPoint = hitsBuffer[0].point;
            }
          }

          if (bestIdx !== -1 && bestPoint) {
            hitStone = bestIdx;
            const mesh = meshes[bestIdx]!;
            tmpLocal.copy(bestPoint);
            mesh.worldToLocal(tmpLocal);
            hoverState.stoneHitLocal[bestIdx].copy(tmpLocal);
            if (hoverState.stoneEnergy[bestIdx] < 0.05) {
              hoverState.stoneCursorLocal[bestIdx].copy(tmpLocal);
            }
            hoverState.stoneHitWorld.lerp(bestPoint, 0.35);
          }
        }
      } else {
        hitCar = hoverState.carHovered;
        hitCarZone = hoverState.carZone;
        hitStone = hoverState.hoveredStoneIndex;
      }
    }

    // 4. Commit active hover targets & fire subtle spatial Web Audio cues on mechanical zone transitions
    hoverState.carHovered = hitCar;
    hoverState.carZone = hitCar ? hitCarZone : 'none';
    hoverState.hoveredStoneIndex = hitStone;
    hoverState.target = hitCar ? 'car' : hitStone !== -1 ? 'stone' : 'none';

    if (hitCar && !prevCarHoverRef.current) {
      hoverState.carSweepProgress = 0;
      hoverState.carHitWorld.copy(hoverState.carHitRaw);
    }

    if (hitCarZone !== prevCarZoneRef.current) {
      if (hitCar && hitCarZone !== 'none') {
        const cue = zoneToAudioCue(hitCarZone);
        // Avoid spamming body cue when merely moving off a mechanical panel onto adjacent fender
        if (hitCarZone !== 'body' || !prevCarHoverRef.current) {
          emitHoverAudioEvent(cue.kind, cue.pan);
        }
      } else if (!hitCar && prevCarHoverRef.current) {
        emitHoverAudioEvent('car-settle', 0);
      }
    }
    prevCarHoverRef.current = hitCar;
    prevCarZoneRef.current = hitCar ? hitCarZone : 'none';

    if (hitStone !== -1 && prevStoneHoverRef.current !== hitStone) {
      emitHoverAudioEvent('stone-crack', LETTER_PANS[hitStone] ?? 0);
    } else if (hitStone === -1 && prevStoneHoverRef.current !== -1) {
      emitHoverAudioEvent('stone-settle', LETTER_PANS[prevStoneHoverRef.current] ?? 0);
    }
    prevStoneHoverRef.current = hitStone;

    // 5. Smoothly integrate Porsche Awakening energy, per-zone energies & cursor softbox position
    const carTarget = hitCar ? 1 : 0;
    const carRate = hitCar ? 4.8 : 3.2;
    hoverState.carEnergy = THREE.MathUtils.damp(hoverState.carEnergy, carTarget, carRate, dt);
    if (hoverState.carSweepProgress < 1.35) {
      hoverState.carSweepProgress += dt * 1.32;
    }
    hoverState.carHitWorld.lerp(hoverState.carHitRaw, 1 - Math.exp(-dt * 11.0));

    for (let i = 0; i < ACTIVE_CAR_ZONES.length; i++) {
      const zk: ActiveCarZoneKey = ACTIVE_CAR_ZONES[i];
      const active = hitCar && hitCarZone === zk && activeHero && !reducedMotion;
      const targetZ = active ? 1 : 0;
      // Snappy mechanical activation (~0.24s) with smooth physical return (~0.36s)
      const zRate = active ? 6.2 : 4.2;
      const nextVal = THREE.MathUtils.damp(hoverState.carZoneEnergy[zk], targetZ, zRate, dt);
      hoverState.carZoneEnergy[zk] = nextVal < 0.0005 && !active ? 0 : nextVal;
    }
    hoverState.carOpticsEnergy = hoverState.carZoneEnergy['optics-front'];

    // 6. Smoothly track cursor point & per-letter stone brick energy
    for (let i = 0; i < 4; i++) {
      hoverState.qaStoneMask[i] = false;
      const isHovered = hitStone === i && activeHero && !reducedMotion;
      const targetE = isHovered ? 1 : 0;
      const rate = isHovered ? 5.6 : 4.2;
      hoverState.stoneEnergy[i] = THREE.MathUtils.damp(hoverState.stoneEnergy[i], targetE, rate, dt);
      if (isHovered) {
        hoverState.stoneCursorLocal[i].lerp(
          hoverState.stoneHitLocal[i],
          1 - Math.exp(-dt * 20.0)
        );
      }
    }

    // 7. Subtle semantic canvas cursor feedback
    const desiredCursor =
      !activeHero || hoverState.isDragging
        ? ''
        : hitStone !== -1 || hitCar
          ? 'pointer'
          : '';
    if (desiredCursor !== prevCursorRef.current) {
      prevCursorRef.current = desiredCursor;
      gl.domElement.style.cursor = desiredCursor;
    }
  });

  return null;
}
