import type { RevealCameraTrackPoint } from './revealSequence';
import type { ShotLightingMood } from '../scene/camera/cameraPresets';

export type EngineeringSubsystemId =
  | 'aerodynamics'
  | 'weissach-body'
  | 'wheels-pccb'
  | 'powertrain'
  | 'cockpit'
  | 'chassis-optics';

export interface EngineeringMetric {
  label: string;
  value: number;
  unit: string;
  decimals: number;
  sub: string;
}

export interface EngineeringSubsystem {
  id: EngineeringSubsystemId;
  index: string;
  shortLabel: string;
  railLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: EngineeringMetric[];
  /** Base 3D hotspot anchor in grounded car space (meters, explodeProgress = 0) */
  hotspotBase: [number, number, number];
  /** World-space translation applied to hotspot as explodeProgress reaches 1 */
  hotspotExplodeOffset: [number, number, number];
  /** Staggered window [startT, endT] matching its primary moving component */
  hotspotWindow: [number, number];
  /** Whether live 3D DRS flap actuation button is featured on this subsystem */
  supportsDrsDemo?: boolean;
  /** Curated macro inspection pose (assembled baseline; auto-adjusts with explodeProgress) */
  macroCamera: RevealCameraTrackPoint;
  /** Additional camera pull-back distance at full explodeProgress = 1 */
  explodedDistanceBoost: number;
  /** Tailored studio lighting mood for inspecting this subsystem */
  lighting: ShotLightingMood;
}

export interface ExplodePhaseMarker {
  id: string;
  label: string;
  progress: number;
}

export const EXPLODE_PHASE_MARKERS: ExplodePhaseMarker[] = [
  { id: 'assembled', label: 'ASSEMBLED', progress: 0 },
  { id: 'body-aero', label: 'BODY & AERO', progress: 0.36 },
  { id: 'wheels-pccb', label: 'WHEELS & PCCB', progress: 0.68 },
  { id: 'full', label: 'FULL EXPLODE', progress: 1 },
];

export const ENGINEERING_OVERVIEW_CAMERA: RevealCameraTrackPoint = {
  target: [0.0, 0.58, -0.02],
  azimuth: 0.84,
  polar: 1.18,
  subjectSpan: 4.9,
  desktopFill: 0.51,
  mobileFill: 0.78,
  desktopFov: 33,
  mobileFov: 38,
  desktopShiftX: -0.155,
  desktopShiftY: 0.015,
  mobileShiftY: 0.255,
};

export const ENGINEERING_OVERVIEW_LIGHTING: ShotLightingMood = {
  keyIntensity: 0.84,
  keyPosition: [1.8, 11.6, 1.8],
  rimAccentIntensity: 1.55,
  rimAccentPosition: [4.6, 4.2, 3.8],
  rimAccentColor: '#eef4ff',
  atmosphereIntensity: 0.045,
};

export const ENGINEERING_SUBSYSTEMS: EngineeringSubsystem[] = [
  {
    id: 'aerodynamics',
    index: '01',
    shortLabel: 'DRS AERO',
    railLabel: '01 · DRS AERO',
    eyebrow: 'SUBSYSTEM 01 · AERODYNAMICS',
    title: 'ACTIVE SWAN-NECK DRS WING',
    subtitle: 'HYDRAULIC DUAL-PLANE CFRP · 860 KG DOWNFORCE',
    description:
      'Top-mounted swan-neck pylons preserve undisturbed under-wing airflow. Hydraulically actuated upper element flattens via DRS on straights and locks at full attack under braking.',
    metrics: [
      { label: 'PEAK DOWNFORCE', value: 860, unit: 'KG', decimals: 0, sub: 'AT 285 KM/H' },
      { label: 'AERO BALANCE', value: 33, unit: '%', decimals: 0, sub: 'FRONT BIAS' },
      { label: 'DRS ACTUATION', value: 0.4, unit: 'SEC', decimals: 1, sub: 'HYDRAULIC FLAP' },
    ],
    hotspotBase: [0.0, 1.31, -2.18],
    hotspotExplodeOffset: [0, 0.72, -0.42],
    hotspotWindow: [0.06, 0.44],
    supportsDrsDemo: true,
    macroCamera: {
      target: [0.0, 1.02, -1.78],
      azimuth: 2.38,
      polar: 1.18,
      subjectSpan: 2.8,
      desktopFill: 0.52,
      mobileFill: 0.78,
      desktopFov: 31,
      mobileFov: 36,
      desktopShiftX: -0.14,
      desktopShiftY: 0.02,
      mobileShiftY: 0.25,
    },
    explodedDistanceBoost: 1.35,
    lighting: {
      keyIntensity: 0.78,
      keyPosition: [-1.4, 11.2, -2.8],
      rimAccentIntensity: 1.85,
      rimAccentPosition: [-2.8, 4.4, -4.6],
      rimAccentColor: '#ecf3ff',
      atmosphereIntensity: 0.052,
    },
  },
  {
    id: 'weissach-body',
    index: '02',
    shortLabel: 'WEISSACH',
    railLabel: '02 · WEISSACH',
    eyebrow: 'SUBSYSTEM 02 · COMPOSITE SHELL',
    title: 'WEISSACH CARBON BODYWORK',
    subtitle: 'EXPOSED 2×2 CFRP HOOD, ROOF & DOORS · -22 KG',
    description:
      'Replacing the front luggage bay with a central motorsport radiator enables twin NACA carbon hood extractors, paired with exposed 2×2 weave CFRP roof and featherweight doors.',
    metrics: [
      { label: 'CURB MASS', value: 1450, unit: 'KG', decimals: 0, sub: 'DIN UNLADEN' },
      { label: 'WEISSACH SAVE', value: 22, unit: 'KG', decimals: 0, sub: 'CFRP PACKAGE' },
      { label: 'CARBON PANELS', value: 14, unit: 'PCS', decimals: 0, sub: 'STRUCTURAL CFRP' },
    ],
    hotspotBase: [0.0, 1.29, -0.35],
    hotspotExplodeOffset: [0, 0.92, -0.02],
    hotspotWindow: [0.04, 0.4],
    macroCamera: {
      target: [0.0, 0.94, 0.16],
      azimuth: 0.76,
      polar: 0.92,
      subjectSpan: 4.2,
      desktopFill: 0.52,
      mobileFill: 0.8,
      desktopFov: 32,
      mobileFov: 36,
      desktopShiftX: -0.15,
      desktopShiftY: 0.02,
      mobileShiftY: 0.25,
    },
    explodedDistanceBoost: 1.65,
    lighting: {
      keyIntensity: 0.9,
      keyPosition: [1.6, 12.0, 1.6],
      rimAccentIntensity: 1.55,
      rimAccentPosition: [3.6, 5.4, 2.6],
      rimAccentColor: '#f2f7ff',
      atmosphereIntensity: 0.048,
    },
  },
  {
    id: 'wheels-pccb',
    index: '03',
    shortLabel: 'WHEELS & PCCB',
    railLabel: '03 · PCCB BRAKES',
    eyebrow: 'SUBSYSTEM 03 · UNSPRUNG MASS',
    title: 'FORGED MAGNESIUM & PCCB',
    subtitle: 'CENTER-LOCK Y-SPOKE · 410MM CERAMIC ROTORS',
    description:
      '20/21-inch forged magnesium center-lock wheels cut 8 kg of rotational mass. Behind them sit 410 mm perforated carbon-ceramic discs and six-piston monobloc calipers.',
    metrics: [
      { label: 'FRONT ROTOR', value: 410, unit: 'MM', decimals: 0, sub: 'CARBON CERAMIC' },
      { label: 'CALIPER PISTONS', value: 6, unit: 'PISTONS', decimals: 0, sub: 'FIXED MONOBLOC' },
      { label: 'MASS SAVED', value: 8.0, unit: 'KG', decimals: 1, sub: 'ROTATIONAL INERTIA' },
    ],
    hotspotBase: [0.92, 0.36, 1.17],
    hotspotExplodeOffset: [0.84, 0.04, 0],
    hotspotWindow: [0.22, 0.68],
    macroCamera: {
      target: [0.88, 0.38, 1.16],
      azimuth: 1.14,
      polar: 1.32,
      subjectSpan: 1.95,
      desktopFill: 0.48,
      mobileFill: 0.76,
      desktopFov: 28,
      mobileFov: 33,
      desktopShiftX: -0.15,
      desktopShiftY: 0.015,
      mobileShiftY: 0.25,
    },
    explodedDistanceBoost: 1.45,
    lighting: {
      keyIntensity: 0.86,
      keyPosition: [3.4, 10.2, 2.4],
      rimAccentIntensity: 1.95,
      rimAccentPosition: [4.2, 1.8, 2.8],
      rimAccentColor: '#f5f8ff',
      atmosphereIntensity: 0.038,
    },
  },
  {
    id: 'powertrain',
    index: '04',
    shortLabel: 'FLAT-SIX',
    railLabel: '04 · POWERTRAIN',
    eyebrow: 'SUBSYSTEM 04 · POWERTRAIN',
    title: '4.0L NATURALLY ASPIRATED FLAT-SIX',
    subtitle: 'INDIVIDUAL THROTTLE BODIES · 9,000 RPM · TITANIUM EXHAUST',
    description:
      'Motorsport-bred 4.0-liter naturally aspirated boxer engine with six individual throttle bodies, high-lift camshafts, short-ratio 7-speed PDK, and brushed titanium center exhaust.',
    metrics: [
      { label: 'PEAK OUTPUT', value: 525, unit: 'PS', decimals: 0, sub: 'AT 8,500 RPM' },
      { label: 'ENGINE REDLINE', value: 9000, unit: 'RPM', decimals: 0, sub: 'NATURALLY ASPIRATED' },
      { label: '0–100 KM/H', value: 3.2, unit: 'SEC', decimals: 1, sub: '7-SPEED PDK' },
    ],
    hotspotBase: [0.0, 0.34, -2.28],
    hotspotExplodeOffset: [0, 0.02, -0.78],
    hotspotWindow: [0.46, 0.92],
    macroCamera: {
      target: [0.0, 0.38, -1.96],
      azimuth: 2.74,
      polar: 1.36,
      subjectSpan: 2.6,
      desktopFill: 0.5,
      mobileFill: 0.78,
      desktopFov: 30,
      mobileFov: 35,
      desktopShiftX: -0.14,
      desktopShiftY: 0.02,
      mobileShiftY: 0.25,
    },
    explodedDistanceBoost: 1.25,
    lighting: {
      keyIntensity: 0.78,
      keyPosition: [0.4, 10.6, -3.2],
      rimAccentIntensity: 1.9,
      rimAccentPosition: [1.8, 1.9, -5.2],
      rimAccentColor: '#eef4ff',
      atmosphereIntensity: 0.05,
    },
  },
  {
    id: 'cockpit',
    index: '05',
    shortLabel: 'COCKPIT',
    railLabel: '05 · COCKPIT',
    eyebrow: 'SUBSYSTEM 05 · INTERIOR',
    title: 'CFRP BUCKETS & TRACK COCKPIT',
    subtitle: 'RACE-TEX FULL BUCKET SEATS · 4 ROTARY TRACK DIALS',
    description:
      'Full carbon-fiber bucket shells anchor the driver low inside the 992 cell. Four steering-wheel rotary dials allow live trackside adjustment of PASM damping, PTV+, traction, and DRS.',
    metrics: [
      { label: 'ROTARY MODES', value: 4, unit: 'DIALS', decimals: 0, sub: 'PASM · PTV · TC · DRS' },
      { label: 'LATERAL HOLD', value: 2.1, unit: 'G', decimals: 1, sub: 'CFRP BUCKET SHELL' },
      { label: 'CARBON CAGE', value: 6.0, unit: 'KG', decimals: 1, sub: 'WEISSACH SPEC' },
    ],
    hotspotBase: [0.34, 0.92, -0.16],
    hotspotExplodeOffset: [0, 0.42, -0.04],
    hotspotWindow: [0.42, 0.88],
    macroCamera: {
      target: [0.16, 0.84, -0.12],
      azimuth: 1.18,
      polar: 0.98,
      subjectSpan: 2.75,
      desktopFill: 0.52,
      mobileFill: 0.78,
      desktopFov: 30,
      mobileFov: 35,
      desktopShiftX: -0.145,
      desktopShiftY: 0.02,
      mobileShiftY: 0.25,
    },
    explodedDistanceBoost: 1.55,
    lighting: {
      keyIntensity: 0.92,
      keyPosition: [2.4, 11.4, 0.4],
      rimAccentIntensity: 1.65,
      rimAccentPosition: [3.8, 3.8, 0.6],
      rimAccentColor: '#f5f8ff',
      atmosphereIntensity: 0.04,
    },
  },
  {
    id: 'chassis-optics',
    index: '06',
    shortLabel: 'CHASSIS',
    railLabel: '06 · CHASSIS',
    eyebrow: 'SUBSYSTEM 06 · ARCHITECTURE',
    title: '992 WIDEBODY & DOUBLE-WISHBONE',
    subtitle: 'TEARDROP FRONT AXLE · AERO UNDERBODY · PDLS+ OPTICS',
    description:
      'Aluminum-steel composite widebody paired with a motorsport teardrop double-wishbone front suspension that generates 40 kg of pure axle downforce behind quad-point PDLS+ optics.',
    metrics: [
      { label: 'WIDEBODY WIDTH', value: 1900, unit: 'MM', decimals: 0, sub: '+29MM FRONT TRACK' },
      { label: 'WISHBONE AERO', value: 40, unit: 'KG', decimals: 0, sub: 'TEARDROP LINKS' },
      { label: 'RIGIDITY', value: 38.5, unit: 'KNM', decimals: 1, sub: '992 MONOCOQUE' },
    ],
    hotspotBase: [0.68, 0.68, 1.62],
    hotspotExplodeOffset: [0, 0.26, 0.34],
    hotspotWindow: [0.44, 0.88],
    macroCamera: {
      target: [0.06, 0.52, 0.88],
      azimuth: 0.52,
      polar: 1.32,
      subjectSpan: 3.4,
      desktopFill: 0.52,
      mobileFill: 0.78,
      desktopFov: 31,
      mobileFov: 35,
      desktopShiftX: -0.14,
      desktopShiftY: 0.02,
      mobileShiftY: 0.25,
    },
    explodedDistanceBoost: 1.4,
    lighting: {
      keyIntensity: 0.82,
      keyPosition: [1.0, 11.0, 3.2],
      rimAccentIntensity: 1.6,
      rimAccentPosition: [2.8, 2.5, 5.0],
      rimAccentColor: '#f2f6ff',
      atmosphereIntensity: 0.048,
    },
  },
];

export const ENGINEERING_SUBSYSTEM_MAP: Record<EngineeringSubsystemId, EngineeringSubsystem> =
  ENGINEERING_SUBSYSTEMS.reduce(
    (acc, sub) => {
      acc[sub.id] = sub;
      return acc;
    },
    {} as Record<EngineeringSubsystemId, EngineeringSubsystem>
  );

/** Smooth cubic Hermite ease matching the 3D exploded view engine */
export function evaluateStaggerProgress(
  globalProgress: number,
  startT: number,
  endT: number
): number {
  if (endT <= startT) return globalProgress >= endT ? 1 : 0;
  const raw = Math.max(0, Math.min(1, (globalProgress - startT) / (endT - startT)));
  // Quintic smootherstep for ultra-fluid industrial hydraulic acceleration & settle
  return raw * raw * raw * (raw * (raw * 6 - 15) + 10);
}
