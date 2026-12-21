import { MathUtils } from 'three';
import { CAMERA_SHOT_MAP, resolveShotPose } from './cameraPresets';

// Half-act knots. Orbit, elevation, aim XYZ, horizontal coverage (metres),
// vertical field of view and screen offset. Angles stay unwrapped through the rear arc.
const knots = [
  [0.73, 1.37, 0, .56, .04, 8.7, 34, .168],
  [0.06, 1.49, 0, .49, 1.28, 4.65, 28, .157],
  [0.85, 1.30, .25, .55, .69, 6.84, 38, .165],
  [1.57, 1.47, 0, .56, 0, 8.35, 26, .16],
  [2.24, 1.23, 0, .64, -.18, 8.52, 34, .16],
  [3.08, 1.48, 0, .59, -.78, 5.32, 31, .16],
  [2.78, 1.18, 0, .94, -1.28, 5.4, 34, .174],
  [2.26, .98, .06, 1.12, -1.68, 5.25, 29, .205],
  [1.77, 1.25, .46, .69, .05, 7.75, 42, .17],
  [1.06, 1.48, .86, .37, 1.17, 3.22, 26, .192],
  [1.12, 1.13, .56, .62, 1.02, 5.1, 38, .18],
  [.55, .39, 0, .57, 0, 8.85, 36, .16],
  [.84, 1.18, 0, .58, -.02, 9.61, 33, .155],
];

export function createRail(width: number, height: number) {
  const mobile = width <= 900;
  const aspect = width / Math.max(height, 1);
  const hero = resolveShotPose(CAMERA_SHOT_MAP.hero, width, height, true);
  const frames = knots.map(([azimuth, polar, x, y, z, span, lens, offset], index) => {
    const fov = mobile ? lens + 5 : lens;
    // Give steep overhead shots enough vertical space even on ultrawide monitors.
    const coverage = mobile ? span * (index === 11 ? .83 : .68) : span;
    const vertical = Math.max(coverage / aspect, index === 11 ? 6.55 : index === 7 ? 3.5 : 0);
    const distance = Math.max(index === 9 ? 1.92 : 3.15,
      vertical / (2 * Math.tan(MathUtils.degToRad(fov / 2))));
    return [azimuth, polar, x, y, z, distance, fov, mobile ? 0 : -width * offset,
      height * (mobile ? .255 : .014)];
  });
  frames[0] = [hero.azimuth, hero.polar, hero.target.x, hero.target.y, hero.target.z,
    hero.distance, hero.fov, hero.shiftX, hero.shiftY];

  // Monotone cubic tangents prevent an overshoot into the body at the wheel close-up.
  const tangents = frames.map((frame, i) => frame.map((value, j) => {
    const a = value - (frames[i - 1]?.[j] ?? value);
    const b = (frames[i + 1]?.[j] ?? value) - value;
    return a * b > 0 ? 2 * a * b / (a + b) : 0;
  }));

  return (clock: number) => {
    const u = MathUtils.clamp(clock * 2, 0, frames.length - 1);
    const i = Math.min(frames.length - 2, Math.floor(u));
    const t = u - i;
    const blend = t * t * (3 - 2 * t);
    const sample = (j: number) => MathUtils.lerp(frames[i][j], frames[i + 1][j], blend)
      + t * (1 - t) * ((1 - t) * tangents[i][j] - t * tangents[i + 1][j]);
    return {
      azimuth: sample(0), polar: sample(1), targetX: sample(2), targetY: sample(3),
      targetZ: sample(4), distance: sample(5), fov: sample(6), shiftX: sample(7), shiftY: sample(8),
    };
  };
}
