/**
 * Zero-GC per-frame seismic impact shockwave bus shared between
 * StoneMonolithDrop (physics), CameraDirector (lens shudder),
 * studioDustShader (air pressure wave), and StudioAudio (sub-bass impact).
 */
export interface SeismicImpulse {
  /** Instantaneous vertical camera shockwave displacement (metres) */
  offsetY: number;
  /** Instantaneous polar pitch kick (radians) */
  pitch: number;
  /** Instantaneous azimuth lateral shudder (radians) */
  roll: number;
  /** Subtle dynamic lens compression pulse (degrees) */
  fovKick: number;
  /** Active radial shockwave energy [0..1] for disturbing airborne studio dust */
  shockEnergy: number;
  /** Elapsed simulation time since most recent stone slam */
  timeSinceHit: number;
  /** World XZ coordinates of the most recent stone slam */
  hitX: number;
  hitZ: number;
}

interface ActiveQuake {
  age: number;
  duration: number;
  strength: number;
  seed: number;
  pan: number;
}

const activeQuakes: ActiveQuake[] = [];

export const seismicState: SeismicImpulse = {
  offsetY: 0,
  pitch: 0,
  roll: 0,
  fovKick: 0,
  shockEnergy: 0,
  timeSinceHit: 99,
  hitX: -2.0,
  hitZ: -2.9,
};

/**
 * Triggers a heavy multi-ton stone-on-concrete seismic impulse.
 */
export function triggerSeismicImpact(
  worldX: number,
  worldZ: number,
  weight = 1.0,
  pan = 0,
  emitAudio = true
) {
  activeQuakes.push({
    age: 0,
    duration: 0.56 + weight * 0.14,
    strength: weight,
    seed: worldX * 3.17 + worldZ * 1.91 + activeQuakes.length * 7.3,
    pan,
  });

  seismicState.hitX = worldX;
  seismicState.hitZ = worldZ;
  seismicState.timeSinceHit = 0;
  seismicState.shockEnergy = Math.min(1.5, seismicState.shockEnergy + 0.85 * weight);

  if (emitAudio && typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('apex:stone-impact', {
        detail: { pan: Math.max(-0.85, Math.min(0.85, pan)), weight },
      })
    );
  }
}

export function resetSeismicImpacts() {
  activeQuakes.length = 0;
  seismicState.offsetY = 0;
  seismicState.pitch = 0;
  seismicState.roll = 0;
  seismicState.fovKick = 0;
  seismicState.shockEnergy = 0;
  seismicState.timeSinceHit = 99;
}

/**
 * Advances all active seismic shockwaves once per frame (called from StoneMonolithDrop).
 */
export function stepSeismicImpacts(dt: number) {
  const safeDt = Math.min(dt, 0.05);
  seismicState.timeSinceHit += safeDt;
  seismicState.shockEnergy = Math.max(0, seismicState.shockEnergy - safeDt * 1.45);

  let ySum = 0;
  let pitchSum = 0;
  let rollSum = 0;
  let fovSum = 0;

  for (let i = activeQuakes.length - 1; i >= 0; i--) {
    const q = activeQuakes[i];
    q.age += safeDt;
    if (q.age >= q.duration) {
      activeQuakes.splice(i, 1);
      continue;
    }

    const t = q.age;
    // Fast initial downward punch followed by realistic damped seismic concrete resonance
    const env = Math.exp(-t * 8.2) * (1 - t / q.duration);
    const punch = Math.sin(t * 28.0) * Math.exp(-t * 11.5);
    const rumble = Math.sin(t * 54.0 + q.seed) * 0.45 + Math.cos(t * 86.0 + q.seed * 1.7) * 0.25;

    ySum += (-0.048 * Math.exp(-t * 16.0) + 0.022 * punch + 0.008 * rumble * env) * q.strength;
    pitchSum += (0.0068 * punch + 0.0026 * rumble * env) * q.strength;
    rollSum += (0.0038 * Math.cos(t * 42.0 + q.seed) * env + 0.0018 * q.pan * punch) * q.strength;
    fovSum += 0.28 * Math.exp(-t * 14.0) * q.strength;
  }

  seismicState.offsetY = ySum;
  seismicState.pitch = pitchSum;
  seismicState.roll = rollSum;
  seismicState.fovKick = fovSum;
}
