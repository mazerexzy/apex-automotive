import * as THREE from 'three';
import type { ShotLightingMood } from '../scene/camera/cameraPresets';

export type RevealActId =
  | 'front'
  | 'silhouette'
  | 'rear'
  | 'aerodynamics'
  | 'wheels'
  | 'bodywork';

export interface RevealTelemetryMetric {
  label: string;
  value: string;
}

export interface RevealCameraTrackPoint {
  target: [number, number, number];
  azimuth: number;
  polar: number;
  subjectSpan: number;
  desktopFill: number;
  mobileFill: number;
  desktopFov: number;
  mobileFov: number;
  desktopShiftX: number;
  desktopShiftY: number;
  mobileShiftY: number;
}

export interface RevealAct {
  id: RevealActId;
  actNumber: string;
  shortLabel: string;
  railLabel: string;
  slate: string;
  title: string;
  narrative: string;
  telemetry: RevealTelemetryMetric[];
  /** Act live camera move duration in seconds */
  duration: number;
  /** Curved spherical entry flight duration in seconds */
  entryDuration: number;
  /** Whether this act showcases live 3D Active DRS wing actuation */
  supportsDrsDemo?: boolean;
  /** Continuous camera move from start -> end throughout the act */
  start: RevealCameraTrackPoint;
  end: RevealCameraTrackPoint;
  lighting: ShotLightingMood;
}

export const REVEAL_ACTS: RevealAct[] = [
  {
    id: 'front',
    actNumber: '01',
    shortLabel: 'FRONT',
    railLabel: 'ACT 01 · FRONT',
    slate: 'ACT 01 · 65MM LOW DOLLY SWEEP',
    title: 'Front aero',
    narrative: 'Air enters the central radiator through the nose and escapes through two openings in the bonnet.',
    telemetry: [
      { label: 'FRONT AERO', value: 'ACTIVE DIFFUSER' },
      { label: 'HOOD DUCTS', value: '2× CARBON NACA' },
      { label: 'OPTICS', value: 'PDLS+ MATRIX' },
    ],
    duration: 3.2,
    entryDuration: 1.55,
    start: {
      target: [0.02, 0.46, 1.05],
      azimuth: 0.56,
      polar: 1.43,
      subjectSpan: 3.15,
      desktopFill: 0.52,
      mobileFill: 0.78,
      desktopFov: 31,
      mobileFov: 35,
      desktopShiftX: -0.12,
      desktopShiftY: 0.025,
      mobileShiftY: 0.27,
    },
    end: {
      target: [0.0, 0.48, 1.12],
      azimuth: 0.18,
      polar: 1.38,
      subjectSpan: 2.75,
      desktopFill: 0.53,
      mobileFill: 0.79,
      desktopFov: 29,
      mobileFov: 34,
      desktopShiftX: -0.095,
      desktopShiftY: 0.025,
      mobileShiftY: 0.27,
    },
    lighting: {
      keyIntensity: 0.78,
      keyPosition: [0.8, 10.8, 3.2],
      rimAccentIntensity: 1.55,
      rimAccentPosition: [2.4, 2.4, 5.2],
      rimAccentColor: '#f2f6ff',
      atmosphereIntensity: 0.05,
    },
  },
  {
    id: 'silhouette',
    actNumber: '02',
    shortLabel: 'SILHOUETTE',
    railLabel: 'ACT 02 · PROFILE',
    slate: 'ACT 02 · 85MM LATERAL TRACKING',
    title: 'In profile',
    narrative: 'Louvers above the wheels release pressure from the front arches. Side blades guide air along the doors.',
    telemetry: [
      { label: 'LENGTH', value: '4,572 MM' },
      { label: 'WIDTH', value: '1,900 MM' },
      { label: 'CURB MASS', value: '1,450 KG' },
    ],
    duration: 3.5,
    entryDuration: 1.65,
    start: {
      target: [0.0, 0.54, 0.04],
      azimuth: 1.36,
      polar: 1.46,
      subjectSpan: 4.72,
      desktopFill: 0.53,
      mobileFill: 0.8,
      desktopFov: 29,
      mobileFov: 36,
      desktopShiftX: -0.155,
      desktopShiftY: 0.03,
      mobileShiftY: 0.275,
    },
    end: {
      target: [0.0, 0.54, -0.12],
      azimuth: 1.72,
      polar: 1.44,
      subjectSpan: 4.62,
      desktopFill: 0.54,
      mobileFill: 0.81,
      desktopFov: 28,
      mobileFov: 36,
      desktopShiftX: -0.15,
      desktopShiftY: 0.03,
      mobileShiftY: 0.275,
    },
    lighting: {
      keyIntensity: 0.74,
      keyPosition: [2.6, 11.2, 0.2],
      rimAccentIntensity: 1.3,
      rimAccentPosition: [5.6, 2.7, 0.2],
      rimAccentColor: '#e8effa',
      atmosphereIntensity: 0.045,
    },
  },
  {
    id: 'rear',
    actNumber: '03',
    shortLabel: 'REAR',
    railLabel: 'ACT 03 · REAR',
    slate: 'ACT 03 · 58MM REAR ORBIT',
    title: 'Rear diffuser',
    narrative: 'A full-width light strip runs above the twin exhaust outlets and the fins of the rear diffuser.',
    telemetry: [
      { label: 'POWERTRAIN', value: '4.0L FLAT-SIX' },
      { label: 'REDLINE', value: '9,000 RPM' },
      { label: 'EXHAUST', value: 'TITANIUM DUAL' },
    ],
    duration: 3.4,
    entryDuration: 1.75,
    start: {
      target: [0.0, 0.56, -0.45],
      azimuth: 2.34,
      polar: 1.4,
      subjectSpan: 4.05,
      desktopFill: 0.54,
      mobileFill: 0.78,
      desktopFov: 32,
      mobileFov: 36,
      desktopShiftX: -0.11,
      desktopShiftY: 0.025,
      mobileShiftY: 0.27,
    },
    end: {
      target: [0.0, 0.58, -0.52],
      azimuth: 2.76,
      polar: 1.35,
      subjectSpan: 3.78,
      desktopFill: 0.55,
      mobileFill: 0.79,
      desktopFov: 31,
      mobileFov: 35,
      desktopShiftX: -0.105,
      desktopShiftY: 0.025,
      mobileShiftY: 0.27,
    },
    lighting: {
      keyIntensity: 0.7,
      keyPosition: [-1.2, 11.2, -2.4],
      rimAccentIntensity: 1.75,
      rimAccentPosition: [-3.2, 3.4, -4.8],
      rimAccentColor: '#e8effc',
      atmosphereIntensity: 0.055,
    },
  },
  {
    id: 'aerodynamics',
    actNumber: '04',
    shortLabel: 'AERO & DRS',
    railLabel: 'ACT 04 · DRS',
    slate: 'ACT 04 · ACTIVE AERO CRANE',
    title: 'Active wing',
    narrative: 'Open the upper flap to reduce drag. Close it to bring back the downforce.',
    telemetry: [
      { label: 'PEAK LOAD', value: '860 KG @ 285' },
      { label: 'REAR WING', value: 'SWAN-NECK DRS' },
      { label: 'BALANCE', value: '29% / 71% F·R' },
    ],
    duration: 4.1,
    entryDuration: 1.6,
    supportsDrsDemo: true,
    start: {
      target: [0.0, 0.94, -1.28],
      azimuth: 2.24,
      polar: 1.24,
      subjectSpan: 3.15,
      desktopFill: 0.465,
      mobileFill: 0.76,
      desktopFov: 31,
      mobileFov: 35,
      desktopShiftX: -0.195,
      desktopShiftY: 0.02,
      mobileShiftY: 0.265,
    },
    end: {
      target: [0.0, 0.98, -1.36],
      azimuth: 2.68,
      polar: 1.08,
      subjectSpan: 2.95,
      desktopFill: 0.48,
      mobileFill: 0.78,
      desktopFov: 29,
      mobileFov: 34,
      desktopShiftX: -0.185,
      desktopShiftY: 0.02,
      mobileShiftY: 0.265,
    },
    lighting: {
      keyIntensity: 0.78,
      keyPosition: [-0.8, 11.6, -2.6],
      rimAccentIntensity: 2.1,
      rimAccentPosition: [-2.4, 4.4, -4.6],
      rimAccentColor: '#eef4ff',
      atmosphereIntensity: 0.06,
    },
  },
  {
    id: 'wheels',
    actNumber: '05',
    shortLabel: 'WHEELS',
    railLabel: 'ACT 05 · WHEELS',
    slate: 'ACT 05 · 100MM MACRO TRACK',
    title: 'Centre lock',
    narrative: 'A single centre nut secures each forged wheel. Behind the spokes, six pistons grip the front ceramic disc.',
    telemetry: [
      { label: 'WHEELS', value: '20" / 21" FORGED' },
      { label: 'FRONT ROTOR', value: '410 MM PCCB' },
      { label: 'CALIPERS', value: '6-PISTON MONO' },
    ],
    duration: 3.6,
    entryDuration: 1.7,
    start: {
      target: [0.78, 0.37, 1.15],
      azimuth: 1.44,
      polar: 1.45,
      subjectSpan: 1.54,
      desktopFill: 0.46,
      mobileFill: 0.75,
      desktopFov: 26,
      mobileFov: 30,
      desktopShiftX: -0.18,
      desktopShiftY: 0.015,
      mobileShiftY: 0.265,
    },
    end: {
      target: [0.78, 0.38, 1.12],
      azimuth: 1.72,
      polar: 1.39,
      subjectSpan: 1.42,
      desktopFill: 0.47,
      mobileFill: 0.76,
      desktopFov: 25,
      mobileFov: 29,
      desktopShiftX: -0.185,
      desktopShiftY: 0.015,
      mobileShiftY: 0.265,
    },
    lighting: {
      keyIntensity: 0.82,
      keyPosition: [3.2, 9.6, 2.2],
      rimAccentIntensity: 1.9,
      rimAccentPosition: [3.6, 1.55, 2.3],
      rimAccentColor: '#f5f8ff',
      atmosphereIntensity: 0.036,
    },
  },
  {
    id: 'bodywork',
    actNumber: '06',
    shortLabel: 'BODYWORK',
    railLabel: 'ACT 06 · WEISSACH',
    slate: 'ACT 06 · 55MM OVERHEAD CRANE',
    title: 'Weissach',
    narrative: 'Follow the exposed carbon weave from the bonnet to the roof and mirror caps.',
    telemetry: [
      { label: 'PACKAGE', value: 'WEISSACH CFRP' },
      { label: 'ROOF & HOOD', value: 'EXPOSED 2×2' },
      { label: 'WEIGHT SAVED', value: '−15 KG CHASSIS' },
    ],
    duration: 3.9,
    entryDuration: 1.7,
    start: {
      target: [0.0, 0.5, -0.1],
      azimuth: 1.14,
      polar: 0.78,
      subjectSpan: 4.55,
      desktopFill: 0.54,
      mobileFill: 0.78,
      desktopFov: 32,
      mobileFov: 36,
      desktopShiftX: -0.115,
      desktopShiftY: 0.015,
      mobileShiftY: 0.27,
    },
    end: {
      target: [0.0, 0.52, 0.02],
      azimuth: 0.72,
      polar: 1.04,
      subjectSpan: 4.42,
      desktopFill: 0.53,
      mobileFill: 0.78,
      desktopFov: 32,
      mobileFov: 36,
      desktopShiftX: -0.14,
      desktopShiftY: 0.02,
      mobileShiftY: 0.27,
    },
    lighting: {
      keyIntensity: 0.86,
      keyPosition: [1.6, 11.8, 1.2],
      rimAccentIntensity: 1.45,
      rimAccentPosition: [3.4, 5.2, 2.2],
      rimAccentColor: '#f0f5ff',
      atmosphereIntensity: 0.048,
    },
  },
];

export interface ResolvedTrackPose {
  target: THREE.Vector3;
  azimuth: number;
  polar: number;
  distance: number;
  fov: number;
  shiftX: number;
  shiftY: number;
  minDistance: number;
  maxDistance: number;
}

export function resolveRevealPoint(
  point: RevealCameraTrackPoint,
  width: number,
  height: number
): ResolvedTrackPose {
  const aspect = Math.max(0.35, width / Math.max(1, height));
  const isMobile = width <= 900;
  const isCompactDesktop = width > 900 && width <= 1200;

  const fov = isMobile ? point.mobileFov : point.desktopFov;
  const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(fov * 0.5));
  const fill = isMobile
    ? point.mobileFill
    : isCompactDesktop
      ? point.desktopFill * 0.95
      : point.desktopFill;

  const desiredVisibleHalfW = (point.subjectSpan * 0.5) / fill;
  const rawDistance = desiredVisibleHalfW / (tanHalfFov * aspect);

  const minClamp = point.subjectSpan < 2.0 ? 1.9 : 3.2;
  const maxClamp = isMobile ? 17.8 : 12.6;
  const distance = THREE.MathUtils.clamp(rawDistance, minClamp, maxClamp);

  const shiftX = isMobile
    ? 0
    : width * (isCompactDesktop ? point.desktopShiftX * 0.92 : point.desktopShiftX);
  const shiftY = height * (isMobile ? point.mobileShiftY : point.desktopShiftY);

  return {
    target: new THREE.Vector3(...point.target),
    azimuth: point.azimuth,
    polar: point.polar,
    distance,
    fov,
    shiftX,
    shiftY,
    minDistance: Math.max(1.8, distance * 0.58),
    maxDistance: Math.max(distance * 1.42, 10.5),
  };
}
