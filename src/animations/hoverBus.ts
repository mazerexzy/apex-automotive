import * as THREE from 'three';

export type HoverTargetKind = 'none' | 'car' | 'stone';

export type CarHoverZone =
  | 'none'
  | 'wheel-front-l' // Foreground front-driver wheel (+X, +Z -> Wheel_Node_FR in GLB)
  | 'wheel-front-r' // Far front-passenger wheel (-X, +Z -> Wheel_Node_FL in GLB)
  | 'wheel-rear-l'  // Foreground rear-driver wheel (+X, -Z -> rearLeftParts in GLB)
  | 'wheel-rear-r'  // Far rear-passenger wheel (-X, -Z -> rearRightParts in GLB)
  | 'hood'          // Weissach exposed carbon hood + front radiator bay
  | 'door-l'        // Foreground driver frameless door (+X) + warm cockpit glow
  | 'door-r'        // Far passenger frameless door (-X) + warm cockpit glow
  | 'drs-engine'    // Swan-neck active DRS flap + rear carbon engine louver deck
  | 'optics-front'  // Front PDLS+ matrix headlights + DRL blades + floor beam pools
  | 'body';         // General Chalk bodywork fallback (clean studio softbox glaze)

export type ActiveCarZoneKey = Exclude<CarHoverZone, 'none' | 'body'>;

export interface HoverDevOverride {
  mode: 'car' | 'stone';
  carZone: CarHoverZone;
  stoneIndices: number[];
  amount: number;
  cursorLocalX: number;
  cursorLocalY: number;
}

/**
 * Parses localhost-only deterministic visual QA preview overrides:
 *   ?hover=car | carWheelFL | carWheelFR | carWheelRL | carWheelRR | carHood | carDoor | carDoorR | carDrs | carOptics
 *   ?hover=stoneA | stoneP | stoneE | stoneX | stoneAX | stoneALL
 *   &hoverAmt=0.0..1.0 (optional, defaults to 1.0)
 *   &hx=-0.6..0.6 &hy=0.2..1.7 (optional exact local cursor position on brick letter)
 */
export function parseHoverDevOverride(): HoverDevOverride | null {
  if (typeof window === 'undefined') return null;
  const host = window.location.hostname;
  if (host !== '127.0.0.1' && host !== 'localhost') return null;

  const params = new URLSearchParams(window.location.search);
  const raw = params.get('hover');
  if (!raw) return null;

  const amtRaw = params.get('hoverAmt');
  const amount =
    amtRaw !== null && Number.isFinite(Number(amtRaw))
      ? THREE.MathUtils.clamp(Number(amtRaw), 0, 1)
      : 1.0;

  const hxRaw = params.get('hx');
  const hyRaw = params.get('hy');
  const cursorLocalX = hxRaw !== null && Number.isFinite(Number(hxRaw)) ? Number(hxRaw) : -0.34;
  const cursorLocalY = hyRaw !== null && Number.isFinite(Number(hyRaw)) ? Number(hyRaw) : 1.18;

  const carZoneMap: Record<string, CarHoverZone> = {
    car: 'body',
    carWheelFL: 'wheel-front-l',
    carWheelFR: 'wheel-front-r',
    carWheelRL: 'wheel-rear-l',
    carWheelRR: 'wheel-rear-r',
    carHood: 'hood',
    carDoor: 'door-l',
    carDoorR: 'door-r',
    carDrs: 'drs-engine',
    carOptics: 'optics-front',
  };

  const matchedCarZone = carZoneMap[raw];
  if (matchedCarZone) {
    return {
      mode: 'car',
      carZone: matchedCarZone,
      stoneIndices: [],
      amount,
      cursorLocalX,
      cursorLocalY,
    };
  }

  const stoneMap: Record<string, number[]> = {
    stoneA: [0],
    stoneP: [1],
    stoneE: [2],
    stoneX: [3],
    stoneAX: [0, 3],
    stoneALL: [0, 1, 2, 3],
  };

  const indices = stoneMap[raw];
  if (indices) {
    return {
      mode: 'stone',
      carZone: 'none',
      stoneIndices: indices,
      amount,
      cursorLocalX,
      cursorLocalY,
    };
  }
  return null;
}

/** Mutable registry of 3D raycast targets (zero React re-renders per frame) */
export const hoverRegistry = {
  carRoot: null as THREE.Object3D | null,
  /** Actual 3D stone-brick letter meshes (CPU rest-pose geometry = pixel-exact, zero-flicker raycasting!) */
  stoneMeshes: [null, null, null, null] as (THREE.Mesh | null)[],
};

/** Zero-GC per-frame hover interaction state shared across Porsche, StoneMonoliths, Turntable, & Audio */
export const hoverState = {
  overUI: false,
  pointerInside: false,
  isDragging: false,
  target: 'none' as HoverTargetKind,

  // Porsche 911 GT3 RS localized precision mechanical hover state
  carHovered: false,
  carEnergy: 0,
  carZone: 'none' as CarHoverZone,
  /** Individual smooth energies [0..1] per mechanical assembly so transitions overlap with physical inertia */
  carZoneEnergy: {
    'wheel-front-l': 0,
    'wheel-front-r': 0,
    'wheel-rear-l': 0,
    'wheel-rear-r': 0,
    hood: 0,
    'door-l': 0,
    'door-r': 0,
    'drs-engine': 0,
    'optics-front': 0,
  } as Record<ActiveCarZoneKey, number>,
  /** Dedicated optical floor beam energy driven by PDLS+ optics hover (read by TestFloor.tsx) */
  carOpticsEnergy: 0,
  /** Sweeps 0 -> 1 along car chassis on hover entry */
  carSweepProgress: 1.5,
  /** Smoothly damped 3D world point on car bodywork under cursor */
  carHitWorld: new THREE.Vector3(0.42, 0.78, 1.05),
  carHitRaw: new THREE.Vector3(0.42, 0.78, 1.05),
  /** Angular direction around car Y-axis for turntable groove halo */
  carHitAngle: 0.4,

  // 3D Stone-Brick Monoliths (A, P, E, X) localized arcane fracture & masonry shift state
  hoveredStoneIndex: -1,
  /** Additional letters forced active in localhost QA mode */
  qaStoneMask: [false, false, false, false] as boolean[],
  qaOverrideActive: false,
  qaAmount: 0,
  stoneLanded: [false, false, false, false] as boolean[],
  /** Per-letter overall hover activity [0..1] (for dynamic lighting & audio) */
  stoneEnergy: [0, 0, 0, 0] as number[],
  /** Per-letter smoothly tracked 3D cursor position in letter local space */
  stoneCursorLocal: [
    new THREE.Vector3(-0.34, 1.18, 0.22),
    new THREE.Vector3(0.16, 1.24, 0.22),
    new THREE.Vector3(0.0, 1.12, 0.22),
    new THREE.Vector3(0.32, 1.22, 0.22),
  ],
  /** Per-letter raw 3D hit point in letter local space */
  stoneHitLocal: [
    new THREE.Vector3(-0.34, 1.18, 0.22),
    new THREE.Vector3(0.16, 1.24, 0.22),
    new THREE.Vector3(0.0, 1.12, 0.22),
    new THREE.Vector3(0.32, 1.22, 0.22),
  ],
  /** World-space position of the currently hovered stone brick region (for subtle blue crack bounce light) */
  stoneHitWorld: new THREE.Vector3(0, 1.2, -5.0),
};

export const ACTIVE_CAR_ZONES: readonly ActiveCarZoneKey[] = [
  'wheel-front-l',
  'wheel-front-r',
  'wheel-rear-l',
  'wheel-rear-r',
  'hood',
  'door-l',
  'door-r',
  'drs-engine',
  'optics-front',
];

export function resetHoverState() {
  hoverState.target = 'none';
  hoverState.carHovered = false;
  hoverState.carEnergy = 0;
  hoverState.carZone = 'none';
  hoverState.carOpticsEnergy = 0;
  hoverState.carSweepProgress = 1.5;
  for (let i = 0; i < ACTIVE_CAR_ZONES.length; i++) {
    hoverState.carZoneEnergy[ACTIVE_CAR_ZONES[i]] = 0;
  }
  hoverState.hoveredStoneIndex = -1;
  hoverState.qaOverrideActive = false;
  hoverState.qaAmount = 0;
  for (let i = 0; i < 4; i++) {
    hoverState.stoneEnergy[i] = 0;
    hoverState.qaStoneMask[i] = false;
  }
}

export type HoverAudioEventKind =
  | 'car-enter'
  | 'car-wheel'
  | 'car-hood'
  | 'car-door'
  | 'car-drs'
  | 'car-optics'
  | 'car-settle'
  | 'stone-crack'
  | 'stone-settle';

export function emitHoverAudioEvent(kind: HoverAudioEventKind, pan = 0) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('apex:hover-fx', {
      detail: { kind, pan: THREE.MathUtils.clamp(pan, -0.85, 0.85) },
    })
  );
}
