import * as THREE from 'three';

export type ScrollSceneId =
  | 'monolith'
  | 'shatter'
  | 'front-aero'
  | 'pccb'
  | 'drs'
  | 'flatsix'
  | 'cockpit-wheel'
  | 'cockpit-console'
  | 'cockpit-seats'
  | 'return';

export type TrackCalloutId =
  | 'front-aero'
  | 'pccb'
  | 'drs'
  | 'flatsix'
  | 'cockpit-wheel'
  | 'cockpit-console'
  | 'cockpit-seats';

export interface ScrollSceneMeta {
  id: ScrollSceneId;
  index: string;
  label: string;
  targetJourney: number;
}

export const SCROLL_SCENES: readonly ScrollSceneMeta[] = [
  { id: 'monolith', index: '01', label: 'STUDIO', targetJourney: 0.0 },
  { id: 'shatter', index: '02', label: 'BREAKOUT', targetJourney: 0.095 },
  { id: 'front-aero', index: '03', label: 'FRONT AERO', targetJourney: 0.23 },
  { id: 'pccb', index: '04', label: 'PCCB BRAKES', targetJourney: 0.34 },
  { id: 'drs', index: '05', label: 'ACTIVE DRS', targetJourney: 0.45 },
  { id: 'flatsix', index: '06', label: '4.0L FLAT-SIX', targetJourney: 0.56 },
  { id: 'cockpit-wheel', index: '07', label: 'COCKPIT', targetJourney: 0.708 },
  { id: 'return', index: '08', label: 'RETURN ↻', targetJourney: 0.945 },
];

export interface TrackCalloutSpec {
  id: TrackCalloutId;
  index: string;
  eyebrow: string;
  title: string;
  metric: string;
  detail: string;
  /** Exact 3D anchor in Porsche car-local coordinates (metres, relative to grounded mount) */
  anchor3D: [number, number, number];
  /** Dedicated Chiaroscuro rim spotlight position in car-local coordinates (metres) */
  focusLightLocal: [number, number, number];
  /** Screen-space label anchor side & offset (normalized viewport fractions) */
  labelSide: 'left' | 'right';
  labelOffsetX: number;
  labelOffsetY: number;
  /** Active journey window [start, peakStart, peakEnd, end] */
  window: [number, number, number, number];
  /** Chiaroscuro isolation zone index (1..4 exterior track; 0 inside cockpit for pure cabin lighting) */
  shaderZone: number;
  /** True for interior cockpit callouts */
  isInterior?: boolean;
}

export const TRACK_CALLOUTS: readonly TrackCalloutSpec[] = [
  // --- ACT II: MIDNIGHT RACE CIRCUIT EXTERIOR SHOWCASES ---
  {
    id: 'front-aero',
    index: '01',
    eyebrow: 'FRONT AERODYNAMICS',
    title: 'WEISSACH CFRP & PDLS+',
    metric: '2× NACA DUCTS · ACTIVE DIFFUSER',
    detail: 'Exposed Weissach carbon hood vents central radiator airflow while 4-point matrix LEDs carve the midnight circuit.',
    anchor3D: [0.18, 0.76, 1.48],
    focusLightLocal: [0.55, 1.55, 2.35],
    labelSide: 'left',
    labelOffsetX: -0.27,
    labelOffsetY: -0.20,
    window: [0.175, 0.202, 0.262, 0.285],
    shaderZone: 1,
  },
  {
    id: 'pccb',
    index: '02',
    eyebrow: 'BRAKING SYSTEM',
    title: 'PCCB · 410 MM CARBON-CERAMIC',
    metric: '6-PISTON MONOBLOC · 750°C',
    detail: 'Cross-drilled ceramic composite rotors and forged center-lock hubs resist fade under relentless 285 km/h braking.',
    anchor3D: [0.78, 0.46, 1.09],
    focusLightLocal: [2.15, 0.85, 1.85],
    labelSide: 'right',
    labelOffsetX: 0.28,
    labelOffsetY: -0.22,
    window: [0.285, 0.312, 0.372, 0.395],
    shaderZone: 2,
  },
  {
    id: 'drs',
    index: '03',
    eyebrow: 'ACTIVE AERODYNAMICS',
    title: 'SWAN-NECK DRS · 860 KG',
    metric: 'HYDRAULIC DUAL-PLANE · 0.4S',
    detail: 'Top-mounted carbon pylons preserve under-wing suction, cutting clean condensation vortices at GT3 Cup downforce.',
    anchor3D: [0.46, 1.24, -2.06],
    focusLightLocal: [1.35, 2.25, -2.65],
    labelSide: 'left',
    labelOffsetX: -0.29,
    labelOffsetY: -0.24,
    window: [0.395, 0.422, 0.482, 0.505],
    shaderZone: 3,
  },
  {
    id: 'flatsix',
    index: '04',
    eyebrow: 'POWERTRAIN',
    title: '4.0L FLAT-SIX · 9,000 RPM',
    metric: '525 PS · BRUSHED TITANIUM EXHAUST',
    detail: 'Six individual throttle bodies, rigid motorsport valvetrain and center-exit titanium pipes at full song.',
    anchor3D: [0.0, 0.295, -2.28],
    focusLightLocal: [0.25, 1.15, -3.15],
    labelSide: 'left',
    labelOffsetX: -0.35,
    labelOffsetY: -0.22,
    window: [0.505, 0.530, 0.590, 0.615],
    shaderZone: 4,
  },

  // --- ACT III: INSIDE THE MOVING PORSCHE 911 GT3 RS COCKPIT ---
  {
    id: 'cockpit-wheel',
    index: '05',
    eyebrow: 'DRIVER INTERFACE',
    title: 'GT3 RS WHEEL & 9,000 RPM',
    metric: '4× ROTARY CHASSIS DIALS · TRACK SCREEN',
    detail: 'Fingertip control over rebound damping, differential lock, traction and active DRS without lifting off the Race-Tex rim.',
    anchor3D: [0.34, 0.735, 0.16],
    focusLightLocal: [0.25, 1.05, -0.05],
    labelSide: 'left',
    labelOffsetX: -0.22,
    labelOffsetY: 0.16,
    window: [0.665, 0.688, 0.728, 0.748],
    shaderZone: 0,
    isInterior: true,
  },
  {
    id: 'cockpit-console',
    index: '06',
    eyebrow: 'TRACK TELEMETRY',
    title: '7-SPEED PDK & SPORT CHRONO',
    metric: '50 MS SHIFTS · NÜRBURGRING 6:49.328',
    detail: 'Short-ratio motorsport PDK selector paired with high-contrast 10.9" OLED telemetry and dash-mounted lap chrono.',
    anchor3D: [0.0, 0.67, 0.18],
    focusLightLocal: [-0.08, 1.02, 0.12],
    labelSide: 'right',
    labelOffsetX: 0.22,
    labelOffsetY: 0.15,
    window: [0.748, 0.770, 0.806, 0.824],
    shaderZone: 0,
    isInterior: true,
  },
  {
    id: 'cockpit-seats',
    index: '07',
    eyebrow: 'WEISSACH COCKPIT',
    title: 'CFRP FULL BUCKET SEATS',
    metric: 'CARBON MONOCOQUE SHELL · RACE-TEX',
    detail: 'Molded carbon-fiber bucket seats in perforated Guards Red Race-Tex save 11 kg while locking the driver at 1.9G.',
    anchor3D: [0.34, 0.74, -0.28],
    focusLightLocal: [0.12, 1.08, -0.18],
    labelSide: 'left',
    labelOffsetX: -0.24,
    labelOffsetY: 0.16,
    window: [0.824, 0.844, 0.876, 0.896],
    shaderZone: 0,
    isInterior: true,
  },
];

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function bell(x: number, inA: number, inB: number, outA: number, outB: number): number {
  return smoothstep(inA, inB, x) * (1 - smoothstep(outA, outB, x));
}

/**
 * Localhost-only deterministic scroll QA override:
 *   ?scroll=0.00..1.00
 */
export function parseScrollDevOverride(): number | null {
  if (typeof window === 'undefined') return null;
  const host = window.location.hostname;
  if (host !== '127.0.0.1' && host !== 'localhost') return null;
  const raw = new URLSearchParams(window.location.search).get('scroll');
  if (raw === null) return null;
  const n = Number(raw);
  if (!Number.isFinite(n)) return null;
  return THREE.MathUtils.clamp(n, 0, 1);
}

/**
 * Live projected screen coordinates (0..1 viewport fractions) for the active 3D callout anchor,
 * updated at 60 FPS inside CameraDirector (zero React state churn per frame!).
 */
export const calloutProjection = {
  activeId: null as TrackCalloutId | null,
  opacity: 0,
  screenX: 0.5,
  screenY: 0.5,
  inFront: true,
};

const initialScrollOverride = parseScrollDevOverride();
const COL_STUDIO_RING = new THREE.Color('#fff5e6');
const COL_SHATTER_RING = new THREE.Color('#c6e4ff');

/**
 * Shared live Porsche chassis world matrix & inverse matrix (written by PorscheModel,
 * read by CameraDirector & paintSweep for millimeter-accurate spotlight isolation & callouts).
 */
export const carLiveTransform = {
  matrixWorld: new THREE.Matrix4(),
  matrixWorldInverse: new THREE.Matrix4(),
  position: new THREE.Vector3(),
};

/**
 * Unified Zero-GC Cyclic 4-Act Scroll Film Director (`0.000 -> 1.000 ↻ 0.000`):
 * - ACT I   (0.000..0.024): Dark Architectural Concrete Studio + 157-Brick Stone APEX + 6-Zone Hover
 * - ACT II  (0.024..0.615): Explosive 3D Studio Shatter -> Curving Wet Midnight Race Track
 *                           with 4 Exterior Chiaroscuro Mechanical Showcases
 * - ACT III (0.615..0.896): Continuous Unbroken Camera Fly-Through INSIDE the Moving Cockpit
 *                           (Race-Tex Wheel & 9,000 RPM Cluster -> 7-Speed PDK & PCM Telemetry -> CFRP Buckets)
 * - ACT IV  (0.896..1.000): Reverse Architectural Studio Reconstruction (walls, ceiling LED ring,
 *                           concrete slabs & APEX stone bricks converge back into exact Scene 1 Hero -> Seamless Loop!)
 */
export const scrollDirector = {
  targetJourney: 0,
  journey: 0,
  velocity: 0,
  speed: 0,
  brakeFlash: 0,
  sceneId: 'monolith' as ScrollSceneId,

  // --- ACT I -> II SHATTER & ACT IV REVERSE RECONSTRUCTION ---
  brickCrackWave: 0,
  brickShatter: 0,
  studioBreakup: 0,
  intactStudioAlpha: 1,
  floorFracture: 0,
  /** Progress of the final reverse studio lock-in return beat [0..1] */
  studioReturnProgress: 0,
  /** Armed flag so live scroll triggers a subtle concrete lock-in thud once as studio seals shut */
  returnLockArmed: false,
  /** Armed flag so live scroll triggers the fresh 4-letter A-P-E-X gravity drop when studio finishes sealing */
  returnDropArmed: false,
  /** Normalized progress [0..1] across the dynamic falling APEX finale (0.950..0.992) */
  returnDropPhase: 0,

  // --- ACT II & III: MIDNIGHT RACE TRACK & CURVING CIRCUIT ---
  trackReveal: 0,
  trackDistance: 0,
  trackSpeed: 0,
  wheelSpin: 0,
  trackCurve: 0,

  // --- ACT III: COCKPIT FLY-THROUGH ---
  /** Master blend [0..1] for interior cockpit camera mode, glass roll-down, OLED cluster & cabin rim lighting */
  cabinFocus: 0,
  /** Live normalized tachometer RPM [0.12 idle .. 0.96 8,800 RPM redline] */
  tachoRpm: 0.12,

  // --- DYNAMIC VEHICLE CHASSIS PHYSICS ---
  carX: 0,
  carZ: 0,
  carYaw: 0,
  carRoll: 0,
  carPitch: 0,
  steerAngle: 0,

  // --- PHOTOGRAPHIC CHIAROSCURO SPOTLIGHT ISOLATION ---
  focusZone: 0,
  focusIntensity: 0,
  focusSweepProgress: 1.5,
  focusLightLocal: new THREE.Vector3(2.15, 0.85, 1.85),

  // --- REAL MECHANICAL & PHYSICAL SHOWCASE ACTUATION ---
  scrollHoodOpen: 0,
  scrollWheelFrontPeek: 0,
  scrollOptics: 0,
  trackBrakeHeat: 0,
  scrollDrs: 0,
  scrollEngineGlow: 0,
  wingVortexOpacity: 0,
  exhaustFlame: 0,

  // --- CALLOUT SYNC ---
  activeCalloutId: null as TrackCalloutId | null,
  activeCalloutOpacity: 0,

  // --- ROOM LIGHTING & CAMERA ---
  ringColor: new THREE.Color('#fff5e6'),
  ringIntensity: 1.0,
  coveBrightness: 1.0,
  keyIntensityMul: 1.0,
  fovKick: 0,

  qaScrollActive: false,
};

let prevVelAbs = 0;
let lastFocusZone = 0;

export function stepScrollDirector(dt: number, reducedMotion: boolean) {
  const safeDt = Math.max(0.001, Math.min(dt, 0.08));
  const qaOverride = initialScrollOverride;

  if (qaOverride !== null) {
    scrollDirector.qaScrollActive = true;
    scrollDirector.targetJourney = qaOverride;
    scrollDirector.journey = qaOverride;
    scrollDirector.velocity = qaOverride > 0.04 && qaOverride < 0.90 ? 0.35 : 0;
  } else {
    scrollDirector.qaScrollActive = false;
    const prevJ = scrollDirector.journey;
    if (reducedMotion) {
      scrollDirector.journey = scrollDirector.targetJourney;
    } else {
      const alpha = 1 - Math.exp(-safeDt * 13.5);
      scrollDirector.journey += (scrollDirector.targetJourney - scrollDirector.journey) * alpha;
      if (Math.abs(scrollDirector.targetJourney - scrollDirector.journey) < 0.00018) {
        scrollDirector.journey = scrollDirector.targetJourney;
      }
    }
    const rawVel = (scrollDirector.journey - prevJ) / safeDt;
    scrollDirector.velocity = THREE.MathUtils.damp(scrollDirector.velocity, rawVel, 9.5, safeDt);
  }

  const j = scrollDirector.journey;
  const velAbs = Math.min(2.8, Math.abs(scrollDirector.velocity) * 5.2);
  scrollDirector.speed = THREE.MathUtils.damp(
    scrollDirector.speed,
    Math.min(1.6, velAbs * 0.72),
    8.0,
    safeDt
  );

  // Braking flash when decelerating sharply on track
  const decel = prevVelAbs - velAbs;
  if (decel > 0.42 && j > 0.12 && j < 0.62) {
    scrollDirector.brakeFlash = Math.min(1, scrollDirector.brakeFlash + decel * 0.45);
  } else {
    scrollDirector.brakeFlash = THREE.MathUtils.damp(scrollDirector.brakeFlash, 0, 2.2, safeDt);
  }
  prevVelAbs = velAbs;

  // Active scene id across the entire cyclic loop
  if (j < 0.024 || j >= 0.992) scrollDirector.sceneId = 'monolith';
  else if (j < 0.175) scrollDirector.sceneId = 'shatter';
  else if (j < 0.285) scrollDirector.sceneId = 'front-aero';
  else if (j < 0.395) scrollDirector.sceneId = 'pccb';
  else if (j < 0.505) scrollDirector.sceneId = 'drs';
  else if (j < 0.615) scrollDirector.sceneId = 'flatsix';
  else if (j < 0.748) scrollDirector.sceneId = 'cockpit-wheel';
  else if (j < 0.824) scrollDirector.sceneId = 'cockpit-console';
  else if (j < 0.896) scrollDirector.sceneId = 'cockpit-seats';
  else scrollDirector.sceneId = 'return';

  // =========================================================================
  // 1. STUDIO SHATTER (0.01..0.165) & DYNAMIC 2-PHASE RETURN FINALE (0.896..0.992):
  //    Phase A (0.896..0.954): Studio walls, ceiling LED ring & floor slabs slam shut
  //                            fast around the braking Porsche into an EMPTY gallery.
  //    Phase B (0.950..0.992): Colossal A -> P -> E -> X stone monoliths plunge sequentially
  //                            out of the ceiling ring with shards, dust & seismic slams!
  //    At j = 0.992..1.000 EVERY architectural parameter equals exact j = 0.000!
  // =========================================================================
  const shatterOut = smoothstep(0.028, 0.165, j);
  const rebuildIn = 1 - smoothstep(0.896, 0.954, j);
  scrollDirector.studioBreakup = shatterOut * rebuildIn;

  // Opening shatter clears APEX by 0.148; keep hidden across track/cockpit & wall-slam
  // until 0.950, then snap cleanly to 0 so StoneMonolithDrop runs its fresh gravity plunge!
  const brickOut = smoothstep(0.018, 0.148, j);
  scrollDirector.brickShatter = j >= 0.950 ? 0 : brickOut;
  scrollDirector.returnDropPhase = smoothstep(0.950, 0.992, j);

  // Ice-blue mortar seam fissure glow strictly on opening breach (freshly falling stones arrive pure quarry stone!)
  scrollDirector.brickCrackWave = smoothstep(0.008, 0.062, j) * (1 - smoothstep(0.135, 0.168, j));

  const floorOut = smoothstep(0.028, 0.142, j);
  const floorRebuild = 1 - smoothstep(0.898, 0.948, j);
  scrollDirector.floorFracture = floorOut * floorRebuild;

  // Intact solid studio room snaps shut cleanly at 0.954 right before A-P-E-X crash down!
  scrollDirector.intactStudioAlpha = Math.max(
    1 - smoothstep(0.026, 0.050, j),
    smoothstep(0.936, 0.954, j)
  );
  scrollDirector.studioReturnProgress = bell(j, 0.896, 0.924, 0.954, 0.974);

  // =========================================================================
  // 2. CURVING MIDNIGHT RACE TRACK (Active across Act II Track AND Act III Cockpit!)
  // =========================================================================
  const trackEnter = smoothstep(0.030, 0.135, j);
  const trackExit = 1 - smoothstep(0.902, 0.950, j);
  scrollDirector.trackReveal = trackEnter * trackExit;

  // High-speed 285 km/h run through Track & Cockpit, braking hard to a stop as studio slams shut!
  const cabinW = bell(j, 0.625, 0.668, 0.886, 0.922);
  scrollDirector.cabinFocus = cabinW;

  const returnBrake = bell(j, 0.896, 0.916, 0.936, 0.952);
  const cruiseSpeed =
    smoothstep(0.020, 0.148, j) *
    (1 - smoothstep(0.892, 0.944, j)) *
    THREE.MathUtils.lerp(1.0, 0.78, cabinW);
  const dynamicSpeed = cruiseSpeed * (1.0 + 0.58 * Math.min(1, scrollDirector.speed));
  scrollDirector.trackSpeed = dynamicSpeed;

  // Live 9,000 RPM tachometer needle drive (idle 0.12 -> blazing 0.94 during Flat-Six & Cockpit!)
  const targetRpm =
    0.12 +
    cruiseSpeed * 0.66 +
    bell(j, 0.505, 0.560, 0.740, 0.820) * 0.18 +
    Math.min(0.12, scrollDirector.speed * 0.10);
  scrollDirector.tachoRpm = THREE.MathUtils.clamp(targetRpm, 0.10, 0.96);

  if (scrollDirector.qaScrollActive) {
    scrollDirector.trackDistance = j < 0.975 ? j * 210.0 : 0;
    scrollDirector.wheelSpin = j < 0.965 ? j * 56.0 : 0;
  } else if (!reducedMotion && cruiseSpeed > 0.002) {
    const linearMps = dynamicSpeed * 38.0;
    scrollDirector.trackDistance += linearMps * safeDt;
    scrollDirector.wheelSpin += (linearMps / 0.34) * safeDt;
  } else if (j >= 0.965 || j < 0.015) {
    scrollDirector.wheelSpin = 0;
  }

  // Sweeping midnight Eifel circuit S-curve (graceful sweeping apex visible through windshield in cockpit!)
  const curveRight = bell(j, 0.12, 0.22, 0.37, 0.44) * 0.95;
  const curveLeft = bell(j, 0.41, 0.49, 0.60, 0.66) * -1.02;
  const cabinCurve = bell(j, 0.66, 0.72, 0.83, 0.89) * 0.72;
  scrollDirector.trackCurve = reducedMotion
    ? 0
    : (curveRight + curveLeft + cabinCurve) * scrollDirector.trackReveal;

  // =========================================================================
  // 3. DYNAMIC VEHICLE KINEMATICS (Wild carving in Act II; poised & stable in Cockpit & Studio Return!)
  // =========================================================================
  const trackChassisActive = reducedMotion
    ? 0
    : smoothstep(0.025, 0.088, j) * (1 - smoothstep(0.605, 0.665, j));

  const aeroW = bell(j, 0.175, 0.205, 0.262, 0.285);
  const pccbW = bell(j, 0.285, 0.312, 0.372, 0.395);
  const drsW = bell(j, 0.395, 0.422, 0.482, 0.505);
  const flatSixW = bell(j, 0.505, 0.530, 0.590, 0.615);

  if (trackChassisActive > 0.001) {
    const tNorm = THREE.MathUtils.clamp((j - 0.07) / 0.54, 0, 1);
    const weave = Math.sin(tNorm * Math.PI * 3.1) * 1.05 * smoothstep(0.10, 0.20, j);
    const weaveDeriv = Math.cos(tNorm * Math.PI * 3.1) * smoothstep(0.10, 0.20, j);

    const launchBoost = bell(j, 0.025, 0.075, 0.150, 0.200);
    const pitchLaunch = -0.036 * launchBoost;
    const pitchBrake = 0.034 * pccbW + 0.020 * scrollDirector.brakeFlash;
    const pitchSurge = -0.030 * (drsW * 0.5 + flatSixW);
    const surgeZ = 0.32 * launchBoost - 0.18 * pccbW + 0.32 * flatSixW;

    scrollDirector.carX = weave * trackChassisActive;
    scrollDirector.carZ = surgeZ * trackChassisActive;
    scrollDirector.carYaw = (weaveDeriv * 0.082 + scrollDirector.trackCurve * 0.045) * trackChassisActive;
    scrollDirector.carRoll = (-weaveDeriv * 0.036 - scrollDirector.trackCurve * 0.020) * trackChassisActive;
    scrollDirector.carPitch = (pitchLaunch + pitchBrake + pitchSurge) * trackChassisActive;
    const steerRelax = 1 - pccbW * 0.88;
    scrollDirector.steerAngle =
      THREE.MathUtils.clamp(weaveDeriv * 0.19 + scrollDirector.trackCurve * 0.12, -0.24, 0.24) *
      trackChassisActive *
      steerRelax;
  } else {
    scrollDirector.carX = 0;
    scrollDirector.carZ = 0;
    scrollDirector.carYaw = 0;
    scrollDirector.carRoll = 0;
    // Crisp braking nose-dive as the Porsche halts inside the slamming concrete gallery!
    scrollDirector.carPitch = reducedMotion ? 0 : returnBrake * 0.024;
    // Subtle realistic steering wheel input matching the sweeping track curve outside the windshield!
    scrollDirector.steerAngle = reducedMotion ? 0 : scrollDirector.trackCurve * 0.14 * cabinW;
  }

  // =========================================================================
  // 4. EXTERIOR + INTERIOR 3D-ANCHORED CALLOUTS & CHIAROSCURO SPOTLIGHT
  // =========================================================================
  let bestCallout: TrackCalloutSpec | null = null;
  let bestOpacity = 0;

  for (let i = 0; i < TRACK_CALLOUTS.length; i++) {
    const c = TRACK_CALLOUTS[i];
    const [a, b, cEnd, d] = c.window;
    const w = bell(j, a, b, cEnd, d);
    if (w > bestOpacity) {
      bestOpacity = w;
      bestCallout = c;
    }
  }

  const nextZone = bestOpacity > 0.035 && bestCallout ? bestCallout.shaderZone : 0;
  if (nextZone !== lastFocusZone) {
    lastFocusZone = nextZone;
    scrollDirector.focusSweepProgress = nextZone > 0 ? (scrollDirector.qaScrollActive ? 0.52 : 0.0) : 1.5;
  } else if (nextZone > 0 && !scrollDirector.qaScrollActive && scrollDirector.focusSweepProgress < 1.35) {
    scrollDirector.focusSweepProgress = Math.min(1.5, scrollDirector.focusSweepProgress + safeDt * 1.15);
  }

  scrollDirector.activeCalloutId = bestOpacity > 0.035 && bestCallout ? bestCallout.id : null;
  scrollDirector.activeCalloutOpacity = bestOpacity;
  scrollDirector.focusZone = reducedMotion ? 0 : nextZone;
  scrollDirector.focusIntensity = reducedMotion || nextZone === 0 ? 0 : bestOpacity;

  if (bestCallout) {
    scrollDirector.focusLightLocal.set(
      bestCallout.focusLightLocal[0],
      bestCallout.focusLightLocal[1],
      bestCallout.focusLightLocal[2]
    );
  }

  // =========================================================================
  // 5. ACT II EXTERIOR MECHANICAL SHOWCASES
  // =========================================================================
  scrollDirector.scrollHoodOpen = reducedMotion ? 0 : aeroW * 1.05;
  scrollDirector.scrollWheelFrontPeek = reducedMotion ? 0 : pccbW * 0.96;
  scrollDirector.trackBrakeHeat = THREE.MathUtils.clamp(
    Math.max(pccbW * 1.05, scrollDirector.brakeFlash * 0.95, returnBrake * 0.82),
    0,
    1
  );
  scrollDirector.scrollDrs = Math.max(
    drsW * 1.0,
    flatSixW * 0.45,
    smoothstep(0.085, 0.155, j) * (1 - smoothstep(0.175, 0.215, j)) * 0.48
  );
  scrollDirector.scrollEngineGlow = Math.max(drsW * 0.62, flatSixW * 1.0);
  scrollDirector.wingVortexOpacity = reducedMotion ? 0 : Math.max(drsW * 1.0, flatSixW * 0.72);
  scrollDirector.exhaustFlame = reducedMotion
    ? 0
    : Math.max(flatSixW * 1.0, bell(j, 0.062, 0.098, 0.138, 0.172) * 0.55);

  // PDLS+ Matrix Headlights blaze along the midnight circuit & cleanly return to calm studio DRL at 0.98!
  scrollDirector.scrollOptics = Math.max(
    scrollDirector.trackReveal * 0.92,
    aeroW * 1.28
  );

  // =========================================================================
  // 6. ROOM LIGHTING MOOD & DYNAMIC SPEED FOV KICK (100% symmetric at 0.00 & 1.00!)
  // =========================================================================
  const shatterTint = Math.max(
    smoothstep(0.018, 0.095, j) * (1 - smoothstep(0.16, 0.20, j)),
    bell(j, 0.896, 0.924, 0.946, 0.962)
  );
  const ringDropFlare = bell(j, 0.942, 0.954, 0.970, 0.988) * 0.32;
  scrollDirector.ringColor.copy(COL_STUDIO_RING).lerp(COL_SHATTER_RING, shatterTint);
  scrollDirector.ringIntensity =
    Math.max(1.0 - smoothstep(0.115, 0.175, j), smoothstep(0.932, 0.952, j)) + ringDropFlare;
  scrollDirector.coveBrightness = Math.max(
    1.0 - smoothstep(0.026, 0.125, j),
    smoothstep(0.934, 0.956, j)
  );
  scrollDirector.keyIntensityMul = THREE.MathUtils.lerp(1.0, 0.74, scrollDirector.trackReveal);

  const targetFovKick =
    reducedMotion || cabinW > 0.05 || j > 0.89 ? 0 : Math.min(5.8, scrollDirector.speed * 3.5);
  scrollDirector.fovKick = THREE.MathUtils.damp(scrollDirector.fovKick, targetFovKick, 7.5, safeDt);
}
