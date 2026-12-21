import * as THREE from 'three';

/**
 * Shared zero-GC 60 FPS bus coordinating the Porsche Exclusive Manufaktur
 * liquid-paint splash metamorphosis across:
 * - `paintSweep.ts` (turbulent 3D liquid paint wave across bodywork)
 * - `PaintSplashFX.tsx` (180 glossy 3D droplets + 110 backlit aerosol mist plumes + shock ring)
 * - `TestFloor.tsx` (wet tinted concrete turntable splash ripple)
 * - `PorscheModel.tsx` (PDLS+ welcome pulse + subtle chassis suspension micro-recoil)
 * - `StudioAudio.tsx` (stereo liquid aerosol splash + harmonic shimmer)
 */
export const paintSplashState = {
  active: false,
  /** Monotonically incremented each time a new paint switch fires */
  version: 0,
  /** Normalized progress [0 .. 1] over the 1.18s metamorphosis */
  progress: 1,
  /** Sharp-attack / smooth-decay energy envelope [0 .. 1] for lighting, optics & recoil */
  energy: 0,
  /** Index of previous paint finish */
  fromIndex: 2,
  /** Index of active target paint finish */
  toIndex: 2,
  /** Exact 3D splash origin in car-local coordinates (front-left sculpting crest) */
  origin: new THREE.Vector3(0.62, 0.56, 1.52),
  /** Target paint core pigment (linear) for droplets & mist */
  color: new THREE.Color('#c2c1b9'),
  /** Target paint bright metallic flop highlight (linear) for specular liquid rim */
  highlightColor: new THREE.Color('#e4e3dc'),
  /** Previous paint pigment */
  prevColor: new THREE.Color('#c2c1b9'),
  /** Direction (+1 forward swatch / -1 previous swatch) for subtle side bias */
  direction: 1,
};

export interface PaintSplashQaOverride {
  progress: number;
  paintIndex: number | null;
  fromIndex: number | null;
}

/**
 * Localhost-only deterministic QA inspection override:
 *   ?paintSplash=0.38&paint=3&fromPaint=2
 * Freezes the liquid splash metamorphosis cleanly at the exact requested progress
 * so droplets, turbulent wave meniscus, floor ripple & metallic flop can be inspected.
 */
export function parsePaintSplashQaOverride(): PaintSplashQaOverride | null {
  if (typeof window === 'undefined') return null;
  const host = window.location.hostname;
  if (host !== '127.0.0.1' && host !== 'localhost') return null;
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('paintSplash');
  const rawPaint = params.get('paint');
  if (raw === null && rawPaint === null) return null;

  const progress = raw !== null && Number.isFinite(Number(raw))
    ? THREE.MathUtils.clamp(Number(raw), 0, 1)
    : 1;
  const paintIndex = rawPaint !== null && Number.isFinite(Number(rawPaint))
    ? Math.max(0, Math.min(5, Math.floor(Number(rawPaint))))
    : null;
  const rawFrom = params.get('fromPaint');
  const fromIndex = rawFrom !== null && Number.isFinite(Number(rawFrom))
    ? Math.max(0, Math.min(5, Math.floor(Number(rawFrom))))
    : null;
  return { progress, paintIndex, fromIndex };
}

export function triggerPaintSplashEvent(
  fromIndex: number,
  toIndex: number,
  fromHex: string,
  toHex: string,
  toHighlightHex: string
) {
  const dir =
    toIndex > fromIndex || (fromIndex === 5 && toIndex === 0) ? 1 : -1;
  paintSplashState.active = true;
  paintSplashState.version += 1;
  paintSplashState.progress = 0;
  paintSplashState.energy = 1;
  paintSplashState.fromIndex = fromIndex;
  paintSplashState.toIndex = toIndex;
  paintSplashState.direction = dir;
  // Slightly bias splash origin toward the chosen side for organic kinetic asymmetry!
  paintSplashState.origin.set(dir * 0.56, 0.58, 1.48);
  paintSplashState.prevColor.set(fromHex);
  paintSplashState.color.set(toHex);
  paintSplashState.highlightColor.set(toHighlightHex);

  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('apex:paint-splash', {
        detail: { fromIndex, toIndex, direction: dir },
      })
    );
  }
}
