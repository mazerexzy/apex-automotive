import * as THREE from 'three';

export type CameraShotId =
  | 'hero'
  | 'front-aero'
  | 'profile'
  | 'rear-drs'
  | 'wheel-macro'
  | 'weissach-top';

export interface ShotLightingMood {
  keyIntensity: number;
  keyPosition: [number, number, number];
  rimAccentIntensity: number;
  rimAccentPosition: [number, number, number];
  rimAccentColor: string;
  atmosphereIntensity: number;
}

export interface CameraShotPreset {
  id: CameraShotId;
  index: string;
  shortLabel: string;
  railLabel: string;
  title: string;
  lensSpec: string;
  caption: string;
  /** Target point in world coordinates */
  target: [number, number, number];
  /** Spherical angle around Y axis (radians, 0 = +Z front, +PI/2 = +X driver-left) */
  azimuth: number;
  /** Spherical polar angle from +Y top down (radians, PI/2 = horizontal) */
  polar: number;
  /** Projected bounding span used for responsive distance fitting (meters) */
  subjectSpan: number;
  /** Desired horizontal screen occupancy fraction on desktop (0..1) */
  desktopFill: number;
  /** Desired horizontal screen occupancy fraction on mobile portrait (0..1) */
  mobileFill: number;
  /** Desktop FOV (degrees) */
  desktopFov: number;
  /** Mobile FOV (degrees) */
  mobileFov: number;
  /** Desktop horizontal lens shift ratio (negative shifts subject right) */
  desktopShiftX: number;
  /** Desktop vertical lens shift ratio */
  desktopShiftY: number;
  /** Mobile vertical lens shift ratio (positive lifts subject up above text) */
  mobileShiftY: number;
  /** Clamp bounds for distance (meters) */
  minDistance: number;
  maxDistance: number;
  /** Transition duration in seconds */
  duration: number;
  /** Lighting calibration tailored to this shot */
  lighting: ShotLightingMood;
}

export const CAMERA_SHOTS: CameraShotPreset[] = [
  {
    id: 'hero',
    index: '01',
    shortLabel: 'HERO',
    railLabel: 'THE MACHINE',
    title: 'ESTABLISHING STUDIO THREE-QUARTER',
    lensSpec: '50MM PRIME · F/2.0 · 34° FOV',
    caption:
      'Commanding studio establishing angle framing the Weissach carbon hood, forged center-lock wheels, and swan-neck DRS wing.',
    target: [0.0, 0.56, 0.04],
    azimuth: Math.atan2(3.95, 4.35),
    polar: Math.acos(1.14 / Math.hypot(3.95, 1.14, 4.35)),
    subjectSpan: 4.48,
    desktopFill: 0.515,
    mobileFill: 0.76,
    desktopFov: 34,
    mobileFov: 38,
    desktopShiftX: -0.168,
    desktopShiftY: 0.02,
    mobileShiftY: 0.275,
    minDistance: 4.1,
    maxDistance: 10.5,
    duration: 1.45,
    lighting: {
      keyIntensity: 0.72,
      keyPosition: [1.4, 11.4, 1.4],
      rimAccentIntensity: 1.1,
      rimAccentPosition: [4.2, 3.2, 3.6],
      rimAccentColor: '#eef4ff',
      atmosphereIntensity: 0.042,
    },
  },
  {
    id: 'front-aero',
    index: '02',
    shortLabel: 'FRONT AERO',
    railLabel: 'FRONT AERO',
    title: 'ACTIVE FRONT DIFFUSER & MATRIX OPTICS',
    lensSpec: '65MM ANAMORPHIC · F/1.8',
    caption:
      'Twin NACA radiator extractors channel turbulent air across the exposed carbon hood while PDLS+ quad-point LEDs cut the obsidian vault.',
    target: [0.02, 0.46, 1.08],
    azimuth: 0.34,
    polar: 1.41,
    subjectSpan: 2.85,
    desktopFill: 0.54,
    mobileFill: 0.78,
    desktopFov: 30,
    mobileFov: 34,
    desktopShiftX: -0.15,
    desktopShiftY: 0.03,
    mobileShiftY: 0.265,
    minDistance: 3.1,
    maxDistance: 8.5,
    duration: 1.55,
    lighting: {
      keyIntensity: 0.78,
      keyPosition: [0.8, 10.8, 3.2],
      rimAccentIntensity: 1.45,
      rimAccentPosition: [2.4, 2.4, 5.2],
      rimAccentColor: '#f2f6ff',
      atmosphereIntensity: 0.052,
    },
  },
  {
    id: 'profile',
    index: '03',
    shortLabel: 'PROFILE',
    railLabel: 'SILHOUETTE',
    title: 'MOTORSPORT FLYLINE & FENDER LOUVERS',
    lensSpec: '85MM TELEPHOTO · F/2.2',
    caption:
      'Pure side elevation tracing the widebody 992 roofline, front-arch pressure-relief louvers, and 860 kg aero balance.',
    target: [0.0, 0.54, -0.06],
    azimuth: Math.PI / 2,
    polar: 1.45,
    subjectSpan: 4.68,
    desktopFill: 0.55,
    mobileFill: 0.82,
    desktopFov: 28,
    mobileFov: 36,
    desktopShiftX: -0.148,
    desktopShiftY: 0.03,
    mobileShiftY: 0.275,
    minDistance: 4.5,
    maxDistance: 12.8,
    duration: 1.65,
    lighting: {
      keyIntensity: 0.74,
      keyPosition: [2.6, 11.2, 0.2],
      rimAccentIntensity: 1.25,
      rimAccentPosition: [5.5, 2.8, 0.4],
      rimAccentColor: '#e8effa',
      atmosphereIntensity: 0.045,
    },
  },
  {
    id: 'rear-drs',
    index: '04',
    shortLabel: 'REAR DRS',
    railLabel: 'REAR DRS',
    title: 'SWAN-NECK DRS WING & 992 LIGHT BAR',
    lensSpec: '58MM CINEMA · F/2.0',
    caption:
      'Hydraulically actuated dual-plane carbon wing suspended over the continuous laser-red 992 light strip and brushed titanium exhausts.',
    target: [0.0, 0.58, -0.46],
    azimuth: 2.52,
    polar: 1.36,
    subjectSpan: 3.95,
    desktopFill: 0.55,
    mobileFill: 0.78,
    desktopFov: 32,
    mobileFov: 36,
    desktopShiftX: -0.15,
    desktopShiftY: 0.025,
    mobileShiftY: 0.27,
    minDistance: 3.8,
    maxDistance: 10.6,
    duration: 1.85,
    lighting: {
      keyIntensity: 0.7,
      keyPosition: [-1.2, 11.2, -2.4],
      rimAccentIntensity: 1.75,
      rimAccentPosition: [-3.4, 3.8, -4.8],
      rimAccentColor: '#e8effc',
      atmosphereIntensity: 0.056,
    },
  },
  {
    id: 'wheel-macro',
    index: '05',
    shortLabel: 'MACRO',
    railLabel: 'PCCB MACRO',
    title: 'FORGED CENTER-LOCK & PCCB CALIPERS',
    lensSpec: '100MM MACRO · F/2.8',
    caption:
      'Lightweight forged Y-spoke wheel housing 410 mm perforated carbon-ceramic rotors and six-piston monobloc calipers.',
    target: [0.78, 0.37, 1.15],
    azimuth: 1.54,
    polar: 1.43,
    subjectSpan: 1.48,
    desktopFill: 0.47,
    mobileFill: 0.76,
    desktopFov: 26,
    mobileFov: 30,
    desktopShiftX: -0.175,
    desktopShiftY: 0.015,
    mobileShiftY: 0.265,
    minDistance: 1.9,
    maxDistance: 6.2,
    duration: 1.5,
    lighting: {
      keyIntensity: 0.82,
      keyPosition: [3.2, 9.6, 2.2],
      rimAccentIntensity: 1.85,
      rimAccentPosition: [3.6, 1.6, 2.4],
      rimAccentColor: '#f5f8ff',
      atmosphereIntensity: 0.035,
    },
  },
  {
    id: 'weissach-top',
    index: '06',
    shortLabel: 'WEISSACH',
    railLabel: 'WEISSACH',
    title: 'EXPOSED 2×2 CARBON WEAVE & COCKPIT',
    lensSpec: '55MM CRANE · F/2.4',
    caption:
      'Elevated overhead crane inspection revealing the full-length Weissach carbon hood and roof panels above the race-spec cockpit.',
    target: [0.0, 0.48, -0.08],
    azimuth: 0.96,
    polar: 0.86,
    subjectSpan: 4.55,
    desktopFill: 0.51,
    mobileFill: 0.78,
    desktopFov: 32,
    mobileFov: 36,
    desktopShiftX: -0.155,
    desktopShiftY: 0.015,
    mobileShiftY: 0.27,
    minDistance: 4.2,
    maxDistance: 11.4,
    duration: 1.7,
    lighting: {
      keyIntensity: 0.85,
      keyPosition: [1.6, 11.8, 1.2],
      rimAccentIntensity: 1.35,
      rimAccentPosition: [3.4, 5.2, 2.2],
      rimAccentColor: '#f0f5ff',
      atmosphereIntensity: 0.048,
    },
  },
];

export const CAMERA_SHOT_MAP: Record<CameraShotId, CameraShotPreset> = CAMERA_SHOTS.reduce(
  (acc, shot) => {
    acc[shot.id] = shot;
    return acc;
  },
  {} as Record<CameraShotId, CameraShotPreset>
);

export interface ResolvedCameraPose {
  target: THREE.Vector3;
  azimuth: number;
  polar: number;
  distance: number;
  fov: number;
  shiftX: number;
  shiftY: number;
  minDistance: number;
  maxDistance: number;
  fogNear: number;
  fogFar: number;
}

/**
 * Resolves exact aspect-aware spherical camera pose, FOV, architectural lens shift,
 * and floor-only fog range for any shot preset at any desktop or mobile viewport size.
 */
export function resolveShotPose(
  shot: CameraShotPreset,
  width: number,
  height: number,
  cover = false
): ResolvedCameraPose {
  const aspect = Math.max(0.35, width / Math.max(1, height));
  const isMobile = width <= 900;
  const isCompactDesktop = width > 900 && width <= 1200;

  if (cover && shot.id === 'hero') {
    const fov = isMobile ? 34 : 31;
    const span = Math.max(isMobile ? 4.85 : 6.95, 4.4 * aspect);
    const distance = span / (2 * aspect * Math.tan(THREE.MathUtils.degToRad(fov / 2)));
    return {
      azimuth: isMobile ? .89 : .99, polar: 1.38, distance, fov,
      target: new THREE.Vector3(0, .61, 0), shiftX: 0,
      shiftY: height * (isMobile && aspect < 1.1 ? -.018 : -.065),
      minDistance: distance * .62, maxDistance: distance * 1.65,
      fogNear: distance + 2, fogFar: distance + 10,
    };
  }
  const fov = isMobile ? shot.mobileFov : shot.desktopFov;
  const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(fov * 0.5));

  // Slightly angle mobile hero toward nose so silhouette stays dramatic in portrait
  const azimuth =
    isMobile && shot.id === 'hero' ? Math.atan2(3.15, 4.95) : shot.azimuth;
  const polar =
    isMobile && shot.id === 'hero'
      ? Math.acos(1.38 / Math.hypot(3.15, 1.38, 4.95))
      : shot.polar;

  const span = isMobile && shot.id === 'hero' ? 4.15 : shot.subjectSpan;
  const fill = isMobile
    ? shot.mobileFill
    : isCompactDesktop
      ? shot.desktopFill * 0.96
      : shot.desktopFill;

  const desiredVisibleHalfW = (span * 0.5) / fill;
  const rawDistance = desiredVisibleHalfW / (tanHalfFov * aspect);

  const distance = isMobile
    ? THREE.MathUtils.clamp(rawDistance, shot.minDistance * 1.15, 17.8)
    : THREE.MathUtils.clamp(rawDistance, shot.minDistance, shot.maxDistance);

  const shiftX = isMobile
    ? 0
    : width * (isCompactDesktop ? shot.desktopShiftX * 0.92 : shot.desktopShiftX);
  const shiftY = height * (isMobile ? shot.mobileShiftY : shot.desktopShiftY);

  return {
    target: new THREE.Vector3(...shot.target),
    azimuth,
    polar,
    distance,
    fov,
    shiftX,
    shiftY,
    minDistance: isMobile ? Math.max(2.6, distance * 0.58) : Math.max(1.85, shot.minDistance * 0.82),
    maxDistance: Math.max(distance * 1.38, shot.maxDistance),
    fogNear: distance + 2.2,
    fogFar: distance + 10.2,
  };
}

export function sphericalToPosition(
  target: THREE.Vector3,
  distance: number,
  polar: number,
  azimuth: number,
  out = new THREE.Vector3()
): THREE.Vector3 {
  const sinPolar = Math.sin(polar);
  out.set(
    target.x + distance * sinPolar * Math.sin(azimuth),
    target.y + distance * Math.cos(polar),
    target.z + distance * sinPolar * Math.cos(azimuth)
  );
  return out;
}

/** Shortest signed angle delta in (-PI, PI] for non-spinning cinema arcs */
export function shortestAngleDelta(from: number, to: number): number {
  let delta = (to - from) % (Math.PI * 2);
  if (delta > Math.PI) delta -= Math.PI * 2;
  if (delta <= -Math.PI) delta += Math.PI * 2;
  return delta;
}
