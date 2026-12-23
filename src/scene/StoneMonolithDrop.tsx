import { useStudioMaps } from '../animations/preloadBus';
import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { hoverRegistry, hoverState } from '../animations/hoverBus';
import {
  resetSeismicImpacts,
  stepSeismicImpacts,
  triggerSeismicImpact,
} from '../animations/impactBus';
import {
  getBrickMetaPromise,
  markMonolithMounted,
} from '../animations/preloadBus';
import { scrollDirector } from '../animations/scrollDirector';
import { assetUrl } from '../config/assetUrl';
import { VEHICLE_ASSET_CONTRACT } from '../config/vehicleAsset';
import { CellPalette } from './CellPalette';

const MONOLITH_GLB_URL = assetUrl('/models/apex-stone-monolith.glb');

useGLTF.preload(MONOLITH_GLB_URL, VEHICLE_ASSET_CONTRACT.dracoDecoderPath);

interface LetterSpec {
  id: 'A' | 'P' | 'E' | 'X';
  nodeName: string;
  /** Desktop horizontal X offset along monolith row (metres) */
  offsetX: number;
  /** Release time after preloader starts dissolving (seconds) */
  releaseAt: number;
  /** Initial drop altitude above showroom floor (metres) */
  dropHeight: number;
  /** Heavy gravitational acceleration (m/s^2) */
  gravity: number;
  /** Corner-first pre-impact tilt around Z (radians) */
  cantZ: number;
  /** Slight forward/back pre-impact cant around X (radians) */
  cantX: number;
  /** Seismic weight multiplier */
  weight: number;
  /** Stereo audio pan [-0.6 .. +0.6] */
  pan: number;
}

// Choreographed directly to the 0.65s StudioLoaderOverlay dissolve:
// A plunges out from behind the glowing white ceiling ring at ~0.56s and SLAMS concrete at 0.90s,
// followed by P (1.07s), E (1.23s), and the colossal finale X (1.41s).
const LETTER_SPECS: readonly LetterSpec[] = [
  { id: 'A', nodeName: 'Stone_A', offsetX: -2.86, releaseAt: 0.34, dropHeight: 4.75, gravity: 30.0, cantZ: -0.038, cantX: 0.022, weight: 0.96, pan: -0.55 },
  { id: 'P', nodeName: 'Stone_P', offsetX: -0.96, releaseAt: 0.50, dropHeight: 4.95, gravity: 31.0, cantZ: 0.032, cantX: -0.018, weight: 1.0, pan: -0.18 },
  { id: 'E', nodeName: 'Stone_E', offsetX: 0.96, releaseAt: 0.66, dropHeight: 5.15, gravity: 32.0, cantZ: -0.030, cantX: 0.020, weight: 1.06, pan: 0.18 },
  { id: 'X', nodeName: 'Stone_X', offsetX: 2.86, releaseAt: 0.84, dropHeight: 5.45, gravity: 33.5, cantZ: 0.042, cantX: -0.024, weight: 1.26, pan: 0.55 },
];

// Positioned strictly BEHIND the 3.6m circular suspended ceiling canopy
// and in front of the 10.6m fluted gallery wall — stones emerge cleanly from behind the glowing LED ring!
const ROW_AZIMUTH = 0.615;
const ROW_DISTANCE_BEHIND = 5.45;
const ROW_WORLD_X = -Math.sin(ROW_AZIMUTH) * ROW_DISTANCE_BEHIND;
const ROW_WORLD_Z = -Math.cos(ROW_AZIMUTH) * ROW_DISTANCE_BEHIND;

const DESKTOP_LETTER_SCALE = 1.16;
const PORTRAIT_LETTER_SCALE = 0.94;
const PORTRAIT_SPREAD_RATIO = 0.74;

const MAX_BRICKS = 128; // DataTexture width (supports up to 128 individual 3D bricks per letter)
const BRICK_TEX_ROWS = 3; // Row 0: rest centroid+seed | Row 1: offset+energy | Row 2: rot+dispNorm

const PUFFS_PER_LETTER = 64;
const TOTAL_PUFFS = LETTER_SPECS.length * PUFFS_PER_LETTER;
const SHARDS_PER_LETTER = 44;
const TOTAL_SHARDS = LETTER_SPECS.length * SHARDS_PER_LETTER;
const MAX_ARCANE_SPARKS = 72;

type RawBrickTuple = [number, number, number, number, number, number, number];
interface BrickMetaFile {
  version: number;
  letters: Record<string, RawBrickTuple[]>;
}

interface BrickSimState {
  cx: number;
  cy: number;
  cz: number;
  ox: number;
  oy: number;
  oz: number;
  seed: number;
  energy: number;
  disp: number;
  vel: number;
  pushX: number;
  pushY: number;
  pushZ: number;
}

interface ArcaneSpark {
  active: boolean;
  letterIdx: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  age: number;
  life: number;
  size: number;
  seed: number;
}

interface DustPuffData {
  letterIdx: number;
  baseX: number;
  baseZ: number;
  dirX: number;
  dirZ: number;
  speed: number;
  drag: number;
  riseSpeed: number;
  maxLife: number;
  baseScale: number;
  growScale: number;
  rot0: number;
  rotSpeed: number;
  seed: number;
  isSkirt: boolean;
}

interface ShardData {
  letterIdx: number;
  originX: number;
  originY: number;
  originZ: number;
  vx: number;
  vy: number;
  vz: number;
  scaleX: number;
  scaleY: number;
  scaleZ: number;
  radius: number;
  rot0X: number;
  rot0Y: number;
  rot0Z: number;
  angX: number;
  angY: number;
  angZ: number;
  restitution: number;
}

interface LetterBrickUniforms {
  powder: { value: number };
  brickTex: { value: THREE.DataTexture };
  cursorLocal: { value: THREE.Vector3 };
  cursorEnergy: { value: number };
  breachWave: { value: number };
  time: { value: number };
}

function impactTimeOf(spec: LetterSpec): number {
  return spec.releaseAt + Math.sqrt((2 * spec.dropHeight) / spec.gravity);
}

function seeded(seed: number): number {
  const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

/** Heavy 10-ton stone masonry rigid-body fall + corner-slap micro-settle physics */
function evaluateLetterPose(spec: LetterSpec, simTime: number) {
  const tImpact = impactTimeOf(spec);
  if (simTime < spec.releaseAt) {
    return { y: spec.dropHeight, rotZ: spec.cantZ, rotX: spec.cantX, ageSinceHit: -1, visible: false };
  }

  if (simTime < tImpact) {
    const dt = simTime - spec.releaseAt;
    const y = Math.max(0, spec.dropHeight - 0.5 * spec.gravity * dt * dt);
    return { y, rotZ: spec.cantZ, rotX: spec.cantX, ageSinceHit: -1, visible: true };
  }

  const u = simTime - tImpact;
  let y = 0;
  let rotZ = 0;
  let rotX = 0;

  if (u < 0.036) {
    const f = u / 0.036;
    y = -0.016 * Math.sin(f * Math.PI);
    rotZ = THREE.MathUtils.lerp(spec.cantZ, -spec.cantZ * 0.38, f * f);
    rotX = THREE.MathUtils.lerp(spec.cantX, -spec.cantX * 0.34, f * f);
  } else if (u < 0.118) {
    const f = (u - 0.036) / 0.082;
    y = 0.017 * Math.sin(f * Math.PI);
    rotZ = THREE.MathUtils.lerp(-spec.cantZ * 0.38, spec.cantZ * 0.14, f);
    rotX = THREE.MathUtils.lerp(-spec.cantX * 0.34, spec.cantX * 0.12, f);
  } else if (u < 0.36) {
    const w = u - 0.118;
    const decay = Math.exp(-w * 15.5);
    y = 0.0034 * Math.abs(Math.sin(w * 64.0)) * decay;
    rotZ = spec.cantZ * 0.14 * Math.cos(w * 46.0) * decay;
    rotX = spec.cantX * 0.12 * Math.cos(w * 42.0) * decay;
  }

  return { y, rotZ, rotX, ageSinceHit: u, visible: true };
}

/** Closed-form multi-bounce ballistic trajectory for floor impact basalt shards */
function evaluateShardAtAge(s: ShardData, age: number) {
  const g = 16.5;
  const restY = s.radius * 0.62;
  let tRem = age;
  let x = s.originX;
  let y = s.originY;
  let z = s.originZ;
  let vx = s.vx;
  let vy = s.vy;
  let vz = s.vz;
  let rx = s.rot0X;
  let ry = s.rot0Y;
  let rz = s.rot0Z;
  let ax = s.angX;
  let ay = s.angY;
  let az = s.angZ;

  for (let b = 0; b < 4; b++) {
    const dy = Math.max(0, y - restY);
    const disc = vy * vy + 2 * g * dy;
    const tHit = (vy + Math.sqrt(Math.max(0, disc))) / g;

    if (tRem <= tHit || tHit < 0.001) {
      x += vx * tRem;
      y = Math.max(restY, y + vy * tRem - 0.5 * g * tRem * tRem);
      z += vz * tRem;
      rx += ax * tRem;
      ry += ay * tRem;
      rz += az * tRem;
      return { x, y, z, rx, ry, rz };
    }

    x += vx * tHit;
    y = restY;
    z += vz * tHit;
    rx += ax * tHit;
    ry += ay * tHit;
    rz += az * tHit;
    tRem -= tHit;

    const vyHit = vy - g * tHit;
    vy = -vyHit * s.restitution;
    vx *= 0.52;
    vz *= 0.52;
    ax *= 0.44;
    ay *= 0.44;
    az *= 0.44;

    if (vy < 0.24) {
      const slideT = Math.min(tRem, 0.26);
      const slideFactor = (1 - Math.exp(-slideT * 10.5)) / 10.5;
      x += vx * slideFactor;
      z += vz * slideFactor;
      rx += ax * slideFactor * 0.35;
      ry += ay * slideFactor * 0.35;
      rz += az * slideFactor * 0.35;
      return { x, y: restY, z, rx, ry, rz };
    }
  }

  return { x, y: restY, z, rx, ry, rz };
}

function createBrickDataTexture(): { tex: THREE.DataTexture; data: Uint16Array } {
  const data = new Uint16Array(MAX_BRICKS * BRICK_TEX_ROWS * 4);
  const tex = new THREE.DataTexture(
    data,
    MAX_BRICKS,
    BRICK_TEX_ROWS,
    THREE.RGBAFormat,
    THREE.HalfFloatType
  );
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.generateMipmaps = false;
  tex.flipY = false;
  tex.needsUpdate = true;
  return { tex, data };
}

/**
 * Hand-hewn 3D stone-brick masonry shader inspired directly by aengel.io's stone arch:
 * - Vertex shader reads each brick's spring translation + centroid rotation from a 128x3 HalfFloat DataTexture
 *   (individual 3D masonry blocks smoothly unlock, step outward/forward & tilt under the cursor!)
 * - Fragment shader renders weathered porous quarry stone blocks with deep Cycles mortar AO & per-brick tonal variation
 * - Localized cursor hover ignites:
 *     1. Deep glowing ice-blue mortar seams between shifted bricks (lights first!)
 *     2. Razor-sharp polygonal 3D Voronoi (F2 - F1) fracture veins creeping across brick faces in white-cyan HDR
 *        (feeds directly into CellOptics' 2-pass Gaussian bloom for authentic electric-blue halation!)
 *     3. Physically anchored cool sky-blue surface bounce illuminating pitted stone around the active cracks
 */
function createStoneBrickMasonryMaterial(
  rockDiff: THREE.Texture,
  rockNorm: THREE.Texture,
  rockRough: THREE.Texture,
  accentUniform: { value: THREE.Color },
  uniforms: LetterBrickUniforms
): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({
    name: 'APEX_Stone_Brick_Masonry_v6',
    color: '#767a82',
    map: rockDiff,
    normalMap: rockNorm,
    normalScale: new THREE.Vector2(2.35, 2.35),
    roughnessMap: rockRough,
    roughness: 0.80,
    metalness: 0.06,
    envMapIntensity: 1.32,
    vertexColors: false,
    side: THREE.FrontSide,
  });

  mat.customProgramCacheKey = () => 'apex-stone-brick-masonry-v7-shatter';

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uAccent = accentUniform;
    shader.uniforms.uPowder = uniforms.powder;
    shader.uniforms.uBrickTex = uniforms.brickTex;
    shader.uniforms.uCursorLocal = uniforms.cursorLocal;
    shader.uniforms.uCursorEnergy = uniforms.cursorEnergy;
    shader.uniforms.uBreachWave = uniforms.breachWave;
    shader.uniforms.uTime = uniforms.time;

    shader.vertexShader = `
      #ifndef USE_COLOR
        attribute vec4 color;
      #endif
      #ifndef USE_UV1
        attribute vec2 uv1;
      #endif
      uniform sampler2D uBrickTex;
      varying vec3 vStoneGi;
      varying vec3 vBrickRestLocal;
      varying vec3 vBrickDispLocal;
      varying vec3 vStoneWorldPos;
      varying vec3 vStoneWorldNorm;
      varying float vBrickEnergy;
      varying float vBrickDisp;
      varying float vBrickSeed;

      mat3 brickEulerMat(vec3 r) {
        vec3 c = cos(r);
        vec3 s = sin(r);
        mat3 rx = mat3(1.0, 0.0, 0.0, 0.0, c.x, -s.x, 0.0, s.x, c.x);
        mat3 ry = mat3(c.y, 0.0, s.y, 0.0, 1.0, 0.0, -s.y, 0.0, c.y);
        mat3 rz = mat3(c.z, -s.z, 0.0, s.z, c.z, 0.0, 0.0, 0.0, 1.0);
        return rz * ry * rx;
      }

      ${shader.vertexShader
        .replace(
          '#include <beginnormal_vertex>',
          `#include <beginnormal_vertex>
          float bU = clamp(uv1.x, 0.002, 0.998);
          vec4 bRow0 = texture2D(uBrickTex, vec2(bU, 0.1666667));
          vec4 bRow1 = texture2D(uBrickTex, vec2(bU, 0.5000000));
          vec4 bRow2 = texture2D(uBrickTex, vec2(bU, 0.8333333));
          mat3 bRotM = brickEulerMat(bRow2.xyz);
          objectNormal = normalize(bRotM * objectNormal);`
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          vBrickRestLocal = position;
          vec3 bPivot = bRow0.xyz;
          transformed = bPivot + bRotM * (transformed - bPivot) + bRow1.xyz;
          vBrickDispLocal = transformed;
          vBrickEnergy = bRow1.w;
          vBrickDisp = bRow2.w;
          vBrickSeed = uv1.y;`
        )
        .replace(
          '#include <project_vertex>',
          `#include <project_vertex>
          vStoneGi = color.rgb;
          vStoneWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vStoneWorldNorm = normalize(mat3(modelMatrix) * objectNormal);`
        )}
    `;

    shader.fragmentShader = `
      varying vec3 vStoneGi;
      varying vec3 vBrickRestLocal;
      varying vec3 vBrickDispLocal;
      varying vec3 vStoneWorldPos;
      varying vec3 vStoneWorldNorm;
      varying float vBrickEnergy;
      varying float vBrickDisp;
      varying float vBrickSeed;

      uniform vec3 uAccent;
      uniform float uPowder;
      uniform vec3 uCursorLocal;
      uniform float uCursorEnergy;
      uniform float uBreachWave;
      uniform float uTime;

      float stHash3(vec3 p) {
        p = fract(p * vec3(127.1, 311.7, 74.7));
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }

      vec3 stHash33(vec3 p) {
        p = vec3(
          dot(p, vec3(127.1, 311.7, 74.7)),
          dot(p, vec3(269.5, 183.3, 246.1)),
          dot(p, vec3(113.5, 271.9, 124.6))
        );
        return fract(sin(p) * 43758.5453123);
      }

      float stNoise3(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(
            mix(stHash3(i), stHash3(i + vec3(1, 0, 0)), f.x),
            mix(stHash3(i + vec3(0, 1, 0)), stHash3(i + vec3(1, 1, 0)), f.x),
            f.y
          ),
          mix(
            mix(stHash3(i + vec3(0, 0, 1)), stHash3(i + vec3(1, 0, 1)), f.x),
            mix(stHash3(i + vec3(0, 1, 1)), stHash3(i + vec3(1, 1, 1)), f.x),
            f.y
          ),
          f.z
        );
      }

      // True 3D Voronoi cell-border distance (F2 - F1) for razor-sharp angular polygonal Y-cracks (aengel.io!)
      // Returns vec2(borderDist, cellHash)
      vec2 voronoiCrack3D(vec3 x) {
        vec3 n = floor(x);
        vec3 f = fract(x);
        float md1 = 8.0;
        float md2 = 8.0;
        float cellId = 0.0;
        for (int k = -1; k <= 1; k++) {
          for (int j = -1; j <= 1; j++) {
            for (int i = -1; i <= 1; i++) {
              vec3 g = vec3(float(i), float(j), float(k));
              vec3 o = stHash33(n + g);
              vec3 r = g + (0.14 + 0.72 * o) - f;
              float d = dot(r, r);
              if (d < md1) {
                md2 = md1;
                md1 = d;
                cellId = o.x;
              } else if (d < md2) {
                md2 = d;
              }
            }
          }
        }
        return vec2(sqrt(md2) - sqrt(md1), cellId);
      }

      ${shader.fragmentShader
        .replace(
          '#include <map_fragment>',
          `#include <map_fragment>
          // Unpack Blender 5.1 Cycles 3-channel Brick GI:
          // R = Macro Studio AO, G = Deep Mortar Joint Cavity AO, B = Chiseled Brick Bevel Pointiness
          float edgeWear = smoothstep(0.06, 0.76, vStoneGi.b);
          float mortarCavity = smoothstep(0.06, 0.84, vStoneGi.g);

          // Unique per-brick mineral stone tone & warmth variation so stacked courses read unmistakably!
          float brickShade = 0.76 + 0.44 * fract(vBrickSeed * 13.37);
          float brickWarmth = fract(vBrickSeed * 29.71) - 0.5;

          // Multi-scale weathered porous quarry stone grain + dark volcanic micro-pits (just like reference arch!)
          float macroRock = stNoise3(vBrickRestLocal * 2.1 + vec3(vBrickSeed * 7.0));
          float fineRock = stNoise3(vBrickRestLocal * 8.6 + vec3(macroRock * 1.4));
          float pitNoise = stNoise3(vBrickRestLocal * 27.0 + vec3(vBrickSeed * 19.0));
          float microSpeck = stNoise3(vBrickRestLocal * 56.0 - vec3(vBrickSeed * 11.0));
          float stonePits = smoothstep(0.67, 0.86, pitNoise) * 0.55 + smoothstep(0.74, 0.90, microSpeck) * 0.35;

          vec3 stoneTint = vec3(0.56 + brickWarmth * 0.07, 0.57 + brickWarmth * 0.04, 0.60 - brickWarmth * 0.05);
          vec3 brickCore = diffuseColor.rgb * stoneTint * brickShade * (0.82 + 0.34 * macroRock + 0.14 * (fineRock - 0.5));
          vec3 chiseledEdge = diffuseColor.rgb * vec3(1.62, 1.62, 1.66) * (0.82 + 0.24 * brickShade);
          diffuseColor.rgb = mix(brickCore, chiseledEdge, edgeWear * 0.70);
          // Carve deep dark pores and dark recessed mortar crevices into the quarry stone
          diffuseColor.rgb *= (1.0 - stonePits * 0.62);
          diffuseColor.rgb *= mix(0.24, 1.0, mortarCavity);

          // Subtle pulverized concrete dust strictly along the bottom seating edge (preserves deep grounded dark stone!)
          float baseDust = exp(-max(0.0, vStoneWorldPos.y) * 5.8) * (0.45 + 0.55 * (1.0 - mortarCavity)) * uPowder;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.13, 0.135, 0.145), baseDust * 0.24);

          // Pre-compute localized aengel.io ice-blue arcane crack & mortar ignition state (zero cost when idle!)
          vec3 arcaneCrackEmit = vec3(0.0);
          float arcaneSurfaceGlow = 0.0;
          float maxHoverSignal = max(max(vBrickEnergy, uCursorEnergy), uBreachWave);
          if (maxHoverSignal > 0.004) {
            float dCur = length(vBrickDispLocal - uCursorLocal);
            // Tight localized cursor aura (~0.38m core) + smooth trailing wake + full-brick scroll shatter breach!
            float cursorPool = exp(-pow(dCur / 0.39, 2.0)) * uCursorEnergy;
            float brickWake = vBrickEnergy * (0.28 + 0.72 * exp(-dCur * 1.45));
            float breachField = vBrickEnergy * uBreachWave * 1.08;
            float localField = clamp(max(max(cursorPool * 1.08, brickWake * 0.94), breachField), 0.0, 1.0);

            if (localField > 0.015) {
              // Domain-warped brick-locked 3D coordinates (cracks ride rigidly WITH each shifting brick!)
              vec3 warp = vec3(
                stNoise3(vBrickRestLocal * 8.5 + vec3(1.7)) - 0.5,
                stNoise3(vBrickRestLocal * 8.5 + vec3(5.3)) - 0.5,
                stNoise3(vBrickRestLocal * 8.5 + vec3(9.1)) - 0.5
              ) * 0.16;

              // Primary bold angular Y-junction fractures across brick faces (matching aengel.io scale!)
              vec2 v1 = voronoiCrack3D(vBrickRestLocal * 3.7 + warp + vec3(vBrickSeed * 1.9));
              // Secondary finer branching rune-fissures near the brightest cursor center
              vec2 v2 = voronoiCrack3D(vBrickRestLocal * 7.2 - warp * 0.75 + vec3(vBrickSeed * 4.3));

              // Intermittent fracture gate breaks closed Voronoi loops into jagged broken rune/fault lines (exact aengel.io look!)
              float faultBreak1 = stNoise3(vBrickRestLocal * 5.2 + vec3(vBrickSeed * 11.3, 2.7, 4.1));
              float faultBreak2 = stNoise3(vBrickRestLocal * 9.8 - vec3(3.1, vBrickSeed * 7.9, 6.4));
              float segmentMask1 = smoothstep(0.24, 0.56, faultBreak1 + localField * 0.28);
              float segmentMask2 = smoothstep(0.38, 0.70, faultBreak2 + localField * 0.18);

              // Organic progressive crack creep as localField ramps 0 -> 1
              float creepNoise = stNoise3(vBrickRestLocal * 3.8 + vec3(vBrickSeed * 6.0));
              float spread1 = smoothstep(0.10, 0.74, localField * 1.32 - creepNoise * 0.44) * segmentMask1;
              float spread2 = smoothstep(0.36, 0.94, localField * 1.24 - v2.y * 0.46) * segmentMask2;

              // Subtle crystalline shimmer along active fissures
              float pulse = 0.91 + 0.09 * sin(uTime * 3.2 + v1.y * 12.0 + vBrickSeed * 9.0);

              // Razor-sharp 1-2px hairline core + crisp narrow electric-blue edge glow (stone between cracks stays dark!)
              float core1 = (1.0 - smoothstep(0.002, 0.020, v1.x)) * spread1;
              float halo1 = (1.0 - smoothstep(0.008, 0.064, v1.x)) * spread1;

              float core2 = (1.0 - smoothstep(0.002, 0.015, v2.x)) * spread2 * 0.72;
              float halo2 = (1.0 - smoothstep(0.006, 0.046, v2.x)) * spread2 * 0.54;

              // Deep recessed mortar seams & exposed side walls of stepped bricks ignite in organic broken arcane pockets!
              float mortarDepth = 1.0 - smoothstep(0.08, 0.56, vStoneGi.g);
              float sideExpose = (1.0 - abs(normalize(vStoneWorldNorm).z)) * 0.72;
              float seamReveal = smoothstep(0.03, 0.50, localField * 1.15 + vBrickDisp * 0.45);
              float seamNoiseRaw = stNoise3(vBrickRestLocal * 6.8 + vec3(vBrickSeed * 5.0));
              float seamPocket = pow(clamp(smoothstep(0.18, 0.88, seamNoiseRaw + localField * 0.25), 0.0, 1.0), 1.55);
              float mortarGlow = clamp(mortarDepth * (0.72 + sideExpose * 0.90), 0.0, 1.0) * seamReveal * seamPocket * (0.24 + 0.76 * localField);
              float mortarCore = pow(clamp(mortarDepth, 0.0, 1.0), 3.0) * seamReveal * seamPocket * localField * 0.44;

              // Darken the carved fissure groove directly beneath the glowing filament for crisp depth contrast
              float fissureCarve = clamp((core1 + core2 * 0.8) * 0.92, 0.0, 0.92);
              diffuseColor.rgb *= (1.0 - fissureCarve * 0.80);

              // Saturated glacial electric-blue -> ice-cyan HDR palette (crisp neon-ice veins on rich dark quarry stone!)
              vec3 iceCyanCore  = vec3(1.18, 2.68, 4.48);
              vec3 electricBlue = vec3(0.11, 0.68, 2.28);
              vec3 deepSapphire = vec3(0.025, 0.18, 0.74);

              float totalCore = clamp(core1 + core2 + mortarCore, 0.0, 1.18);
              float totalMid  = clamp(halo1 * 0.72 + halo2 * 0.50 + mortarGlow * 0.64, 0.0, 1.08);

              arcaneCrackEmit = (
                iceCyanCore * totalCore * 0.82 +
                electricBlue * totalMid * 0.58 +
                deepSapphire * localField * localField * (0.045 + 0.22 * mortarDepth)
              ) * pulse * smoothstep(0.015, 0.16, localField);

              // Restrained cool sapphire light bounce illuminating dark stone pores right next to active cracks!
              arcaneSurfaceGlow = clamp(localField * (0.20 + 0.44 * totalMid) * pulse, 0.0, 0.72);
            }
          }`
        )
        .replace(
          '#include <aomap_fragment>',
          `#include <aomap_fragment>
          float stMacro = mix(0.20, 1.0, smoothstep(0.02, 0.85, vStoneGi.r));
          float stMicro = mix(0.22, 1.0, smoothstep(0.04, 0.82, vStoneGi.g));
          float stEdge = smoothstep(0.08, 0.80, vStoneGi.b);

          float floorContactAO = mix(0.42, 1.0, smoothstep(0.0, 0.14, vStoneWorldPos.y));
          float soffitPlunge = 1.0 - smoothstep(2.42, 3.60, vStoneWorldPos.y) * 0.86;
          float envMul = stMacro * stMicro * soffitPlunge * floorContactAO;

          reflectedLight.indirectDiffuse *= envMul;
          reflectedLight.indirectSpecular *= mix(0.26, 1.0, envMul);

          // 1) ANALYTICAL NEAREST-POINT OVERHEAD CEILING LED RING RAKING LIGHT
          vec2 ringRel = vStoneWorldPos.xz - vec2(0.2, -1.8);
          vec2 ringDir = normalize(ringRel + vec2(1e-5));
          vec3 nearestRingPt = vec3(0.2 + ringDir.x * 3.6, 2.42, -1.8 + ringDir.y * 3.6);
          vec3 toRingW = nearestRingPt - vStoneWorldPos;
          float ringDist = length(toRingW);
          vec3 ringLW = toRingW / max(ringDist, 0.01);
          vec3 ringLV = normalize(mat3(viewMatrix) * ringLW);
          vec3 viewDirV = normalize(vViewPosition);
          vec3 bumpNV = normalize(normal);

          float ringAtten = (1.0 / (1.0 + ringDist * ringDist * 0.26)) * soffitPlunge * floorContactAO;
          float ringNdl = max(0.0, dot(bumpNV, ringLV));
          vec3 ringHV = normalize(ringLV + viewDirV);
          float ringSpec = pow(max(0.0, dot(bumpNV, ringHV)), mix(14.0, 32.0, stEdge)) * (0.22 + 0.56 * stEdge);

          vec3 ringColor = vec3(1.0, 0.985, 0.955);
          reflectedLight.directDiffuse += diffuseColor.rgb * ringColor * ringNdl * 0.72 * ringAtten * stMacro;
          reflectedLight.directSpecular += ringColor * ringSpec * 0.34 * ringAtten * stMacro;

          // 2) ANALYTICAL REAR FLUTED-WALL WARM GOLDEN FLOOR-COVE UPLIGHT
          vec3 wallDirXZ = normalize(vec3(vStoneWorldPos.x, 0.0, vStoneWorldPos.z));
          vec3 covePt = vec3(wallDirXZ.x * 9.8, 0.08, wallDirXZ.z * 9.8);
          vec3 toCoveW = covePt - vStoneWorldPos;
          vec3 coveLV = normalize(mat3(viewMatrix) * normalize(toCoveW));
          float lowWarm = exp(-max(0.0, vStoneWorldPos.y) * 0.85);
          float coveNdl = max(0.0, dot(bumpNV, coveLV));
          float rimFresnel = pow(1.0 - max(0.0, dot(bumpNV, viewDirV)), 2.8);

          reflectedLight.directDiffuse += diffuseColor.rgb * uAccent * (coveNdl * 0.56 + 0.25 * rimFresnel) * lowWarm * stMacro * soffitPlunge;
          reflectedLight.directSpecular += uAccent * pow(max(0.0, dot(bumpNV, normalize(coveLV + viewDirV))), 18.0) * 0.22 * lowWarm * stMacro * soffitPlunge;

          // 3) Subtle cool architectural gallery front-fill grazing chiseled brick planes
          vec3 frontFillLV = normalize(mat3(viewMatrix) * normalize(vec3(0.45, 0.55, 0.70)));
          float fillNdl = max(0.0, dot(bumpNV, frontFillLV));
          reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.86, 0.89, 0.96) * fillNdl * 0.16 * envMul;

          // Crisp top-crest specular catch on upper brick courses
          float topCrest = smoothstep(0.32, 0.94, normalize(vStoneWorldNorm).y) * (0.45 + 0.55 * stEdge);
          reflectedLight.indirectSpecular += vec3(0.98, 0.98, 1.0) * topCrest * 0.16 * stMacro * soffitPlunge;

          // 4) Restrained cool sapphire bounce illuminating dark stone pores & chiseled arrises right around glowing fissures!
          if (arcaneSurfaceGlow > 0.004) {
            vec3 blueBounce = vec3(0.14, 0.50, 1.15);
            reflectedLight.directDiffuse += diffuseColor.rgb * blueBounce * arcaneSurfaceGlow * (0.28 + 0.42 * stEdge);
            reflectedLight.directSpecular += vec3(0.32, 0.76, 1.40) * arcaneSurfaceGlow * (0.08 + 0.28 * stEdge + 0.18 * rimFresnel);
          }`
        )
        .replace(
          '#include <opaque_fragment>',
          `outgoingLight += arcaneCrackEmit;
          #include <opaque_fragment>`
        )}
    `;
  };

  return mat;
}

/**
 * Heavy 3D Hand-Carved Stone-Brick Masonry Monoliths ("A P E X"):
 * - Each letter is sculpted from ~38-42 real interlocking, beveled, weathered 3D stone bricks
 * - Post-preloader heavy 10-ton drop cascade with seismic camera shockwave, concrete floor cracks & dust plumes
 * - Exact aengel.io-inspired localized hover interaction:
 *     - Individual 3D stone bricks smoothly unlock and step outward/forward on damped rigid-body springs
 *     - Deep mortar seams ignite first, followed by razor-sharp polygonal ice-blue Voronoi fracture veins
 *       that radiate HDR cyan-white bloom + cast cool blue bounce light across neighboring weathered bricks
 *     - Delicate crisp pinpoint ice-blue arcane sparks detach gently from active glowing fissures
 */
export function StoneMonolithDrop({
  cover,
  experienceReady,
  reducedMotion,
}: {
  cover: boolean;
  experienceReady: boolean;
  reducedMotion: boolean;
}) {
  const gltf = useGLTF(MONOLITH_GLB_URL, VEHICLE_ASSET_CONTRACT.dracoDecoderPath);
  const palette = useContext(CellPalette);
  const { camera, size } = useThree();
  const isPortrait = size.width / Math.max(1, size.height) < 0.85;
  const letterScale = isPortrait ? PORTRAIT_LETTER_SCALE : DESKTOP_LETTER_SCALE;
  const spreadMul = isPortrait ? PORTRAIT_SPREAD_RATIO : 1.0;

  const { wall, wallNormal: rockNorm, wallRough: rockRough } = useStudioMaps();
  // The stone uses sRGB albedo. Wall shaders sample the same source as raw data.
  const rockDiff = useMemo(() => wall.clone(), [wall]);
  useEffect(() => () => rockDiff.dispose(), [rockDiff]);

  // Share the preloaded brick metadata promise populated right at app boot
  const [brickMeta, setBrickMeta] = useState<BrickMetaFile | null>(null);
  useEffect(() => {
    let cancelled = false;
    getBrickMetaPromise().then((json) => {
      if (!cancelled && json?.letters) {
        setBrickMeta(json as BrickMetaFile);
      } else if (!cancelled) markMonolithMounted();
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const groupRef = useRef<THREE.Group>(null);
  const letterRefs = useRef<(THREE.Group | null)[]>([null, null, null, null]);
  const letterMeshRefs = useRef<(THREE.Mesh | null)[]>([null, null, null, null]);
  const shardsRef = useRef<THREE.InstancedMesh>(null);
  const puffsRef = useRef<THREE.InstancedMesh>(null);
  const sparksRef = useRef<THREE.InstancedMesh>(null);
  const blueLightRef = useRef<THREE.PointLight>(null);

  const simTimeRef = useRef(0);
  const lastClockRef = useRef<number | null>(null);
  const firedImpactRef = useRef<boolean[]>([false, false, false, false]);
  const shardsSettledRef = useRef(false);
  const puffsSettledRef = useRef(false);
  const lastDebrisStateRef = useRef({ fade: -1, spread: -1, scale: -1 });
  const dustAgeUniforms = useRef<{ value: number }[]>([
    { value: 0 },
    { value: 0 },
    { value: 0 },
    { value: 0 },
  ]);

  // Per-letter persistent spring physics state for every individual 3D stone brick
  const bricksSimRef = useRef<BrickSimState[][]>([[], [], [], []]);
  const brickTexBuffersRef = useRef<{ tex: THREE.DataTexture; data: Uint16Array }[] | null>(null);

  // Pool of 72 delicate floating ice-blue arcane micro-sparks detaching from glowing cracks
  const sparksPoolRef = useRef<ArcaneSpark[]>(
    Array.from({ length: MAX_ARCANE_SPARKS }, (_, idx) => ({
      active: false,
      letterIdx: 0,
      x: 0,
      y: -10,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      age: 0,
      life: 1,
      size: 0.025,
      seed: seeded(idx * 17.3 + 5.1),
    }))
  );
  const sparkSpawnAccumRef = useRef(0);
  const sparkCursorRef = useRef(0);

  // Register actual 3D stone-brick meshes for pixel-accurate, flicker-free CPU rest-pose raycasting!
  useEffect(() => {
    for (let i = 0; i < 4; i++) {
      hoverRegistry.stoneMeshes[i] = letterMeshRefs.current[i];
    }
    return () => {
      for (let i = 0; i < 4; i++) {
        if (hoverRegistry.stoneMeshes[i] === letterMeshRefs.current[i]) {
          hoverRegistry.stoneMeshes[i] = null;
        }
        hoverState.stoneLanded[i] = false;
      }
    };
  }, []);

  // Optional deterministic inspection override on localhost dev only (`?stoneT=<seconds>`)
  const debugFreezeTime = useMemo(() => {
    if (typeof window === 'undefined') return null;
    const host = window.location.hostname;
    if (host !== '127.0.0.1' && host !== 'localhost') return null;
    const raw = new URLSearchParams(window.location.search).get('stoneT');
    if (raw === null) return null;
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? parsed : null;
  }, []);

  // Replay drop cleanly on 'G', 'apex:replay-drop', or cyclic 'apex:return-drop'
  useEffect(() => {
    const startDrop = (initialSimT: number) => {
      simTimeRef.current = initialSimT;
      lastClockRef.current = null;
      firedImpactRef.current = [false, false, false, false];
      shardsSettledRef.current = false;
      puffsSettledRef.current = false;
      for (let i = 0; i < 4; i++) {
        hoverState.stoneEnergy[i] = 0;
        hoverState.stoneLanded[i] = false;
        for (const b of bricksSimRef.current[i]) {
          b.energy = 0;
          b.disp = 0;
          b.vel = 0;
        }
      }
      resetSeismicImpacts();
    };
    const replay = () => startDrop(0);
    const returnDrop = () => startDrop(0.26);
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key.toLowerCase() === 'g' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        replay();
      }
    };
    const onVis = () => {
      if (document.hidden) lastClockRef.current = null;
    };
    window.addEventListener('apex:replay-drop', replay);
    window.addEventListener('apex:return-drop', returnDrop);
    window.addEventListener('keydown', onKey);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.removeEventListener('apex:replay-drop', replay);
      window.removeEventListener('apex:return-drop', returnDrop);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  const {
    letterGeos,
    shardGeo,
    letterMats,
    letterUniforms,
    brickTexBuffers,
    shardMat,
    decalGeo,
    decalMats,
    waveGeo,
    waveMats,
    puffGeo,
    puffMat,
    sparkGeo,
    sparkMat,
    puffsData,
    shardsData,
  } = useMemo(() => {
    for (const tex of [rockDiff, rockNorm, rockRough]) {
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.anisotropy = 8;
      tex.needsUpdate = true;
    }
    rockDiff.colorSpace = THREE.SRGBColorSpace;
    rockNorm.colorSpace = THREE.NoColorSpace;
    rockRough.colorSpace = THREE.NoColorSpace;

    const geos: Record<string, THREE.BufferGeometry> = {};
    gltf.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.name) {
        geos[obj.name] = obj.geometry;
      }
    });

    const fallbackGeo = new THREE.BoxGeometry(1.1, 1.9, 0.44);
    const lGeos = LETTER_SPECS.map((s) => geos[s.nodeName] ?? fallbackGeo);
    const sGeo = geos['Stone_Shard'] ?? new THREE.DodecahedronGeometry(0.05, 0);

    // 1. Per-letter 128x3 HalfFloat DataTextures & stone-brick masonry materials (sharing 1 GPU shader program!)
    const texBufs = LETTER_SPECS.map(() => createBrickDataTexture());
    const lUniforms: LetterBrickUniforms[] = LETTER_SPECS.map((_, idx) => ({
      powder: { value: 0.0 },
      brickTex: { value: texBufs[idx].tex },
      cursorLocal: { value: new THREE.Vector3(0, 1.1, 0.22) },
      cursorEnergy: { value: 0.0 },
      breachWave: { value: 0.0 },
      time: { value: 0.0 },
    }));
    const lMats = lUniforms.map((u) =>
      createStoneBrickMasonryMaterial(rockDiff, rockNorm, rockRough, palette.accent, u)
    );

    // 1b. Sculpted Fractured Basalt Rock Shard Material for floor impact debris
    const shMat = new THREE.MeshStandardMaterial({
      name: 'APEX_Basalt_Debris_Shards_v6',
      color: '#525761',
      map: rockDiff,
      normalMap: rockNorm,
      normalScale: new THREE.Vector2(1.9, 1.9),
      roughnessMap: rockRough,
      roughness: 0.80,
      metalness: 0.06,
      envMapIntensity: 1.25,
    });
    shMat.customProgramCacheKey = () => 'apex-basalt-shards-v6';
    shMat.onBeforeCompile = (shader) => {
      shader.uniforms.uAccent = palette.accent;
      shader.fragmentShader = `
        uniform vec3 uAccent;
        ${shader.fragmentShader.replace(
          '#include <aomap_fragment>',
          `#include <aomap_fragment>
          vec3 shN = normalize(normal);
          vec3 shV = normalize(vViewPosition);
          vec3 upV = normalize(mat3(viewMatrix) * vec3(0.15, 0.95, 0.25));
          vec3 backV = normalize(mat3(viewMatrix) * vec3(-0.55, 0.25, -0.80));
          float topCatch = max(0.0, dot(shN, upV));
          float rimCatch = pow(1.0 - max(0.0, dot(shN, shV)), 2.2) * (0.35 + 0.65 * max(0.0, dot(shN, backV)));
          reflectedLight.directDiffuse += diffuseColor.rgb * vec3(0.98, 0.97, 0.94) * topCatch * 0.58;
          reflectedLight.directDiffuse += diffuseColor.rgb * uAccent * rimCatch * 0.85;`
        )}
      `;
    };

    // 2. Crisp Concrete Impact Cracks + Dynamic Falling Contact Shadows (per letter)
    const dGeo = new THREE.PlaneGeometry(5.2, 4.8);
    dGeo.rotateX(-Math.PI / 2);

    const dMats = LETTER_SPECS.map(
      (spec, idx) =>
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          uniforms: {
            uStoneY: { value: spec.dropHeight },
            uCrackSpread: { value: 0 },
            uFade: { value: 1 },
            uSeed: { value: idx * 17.3 + 3.1 },
            uAccent: palette.accent,
          },
          vertexShader: `
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,
          fragmentShader: `
            uniform float uStoneY;
            uniform float uCrackSpread;
            uniform float uFade;
            uniform float uSeed;
            uniform vec3 uAccent;
            varying vec2 vUv;

            float hash11(float p) {
              p = fract(p * 0.1031);
              p *= p + 33.33;
              return fract(p * (p + p));
            }

            float hash21(vec2 p) {
              p = fract(p * vec2(123.34, 456.21));
              p += dot(p, p + 45.32);
              return fract(p.x * p.y);
            }

            float vnoise(vec2 p) {
              vec2 i = floor(p);
              vec2 f = fract(p);
              f = f * f * (3.0 - 2.0 * f);
              return mix(
                mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
                mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
                f.y
              );
            }

            void main() {
              vec2 p = vec2((vUv.x - 0.5) * 2.0, (0.629 - vUv.y) * 2.0);
              float edgeFade = (1.0 - smoothstep(0.76, 1.0, abs(vUv.x - 0.5) * 2.0))
                * (1.0 - smoothstep(0.76, 1.0, abs(vUv.y - 0.5) * 2.0));
              if (edgeFade < 0.002) discard;

              float hNorm = clamp(uStoneY / 5.4, 0.0, 1.0);
              vec2 boxDistVec = max(abs(p) - vec2(0.24, 0.085), vec2(0.0));
              float boxDist = length(boxDistVec * vec2(1.0, 1.35));
              float penumbra = mix(0.20, 0.68, hNorm);
              float contactShadow = (1.0 - smoothstep(0.02, penumbra, boxDist)) * mix(0.95, 0.22, hNorm);
              float baseSeam = (1.0 - smoothstep(0.0, 0.085, boxDist)) * (1.0 - smoothstep(0.0, 0.32, uStoneY)) * 0.98;
              contactShadow = max(contactShadow, baseSeam);

              float crackDark = 0.0;
              float crackBevel = 0.0;
              float dustRing = 0.0;

              if (uCrackSpread > 0.001) {
                float ang = atan(p.y, p.x);
                float rad = length(p * vec2(0.92, 0.86));
                float maxRad = uCrackSpread * 1.12;

                for (int i = 0; i < 12; i++) {
                  float fi = float(i);
                  float rayAng = -3.14159 + (fi + 0.22 + 0.56 * hash11(fi + uSeed)) * (6.28318 / 12.0);
                  float dAng = atan(sin(ang - rayAng), cos(ang - rayAng));
                  float jag = (vnoise(vec2(rad * 12.0 + uSeed, fi * 5.7)) - 0.5) * 0.28
                    + (vnoise(vec2(rad * 28.0 - uSeed, fi * 11.3)) - 0.5) * 0.11;
                  float arcDist = abs(dAng + jag) * max(0.05, rad);

                  float fwdBoost = 1.0 + 0.34 * smoothstep(-0.15, 0.92, sin(rayAng));
                  float rayLen = maxRad * (0.60 + 0.42 * hash11(fi * 3.1 + uSeed)) * fwdBoost;
                  float along = smoothstep(0.06, 0.15, rad) * (1.0 - smoothstep(rayLen * 0.62, rayLen, rad));
                  float width = mix(0.026, 0.0052, pow(clamp(rad / max(0.01, rayLen), 0.0, 1.0), 0.78));

                  float line = (1.0 - smoothstep(width * 0.36, width * 1.48, arcDist)) * along;
                  float sideSign = step(0.0, dAng + jag);
                  float edge = (1.0 - smoothstep(width * 1.10, width * 2.55, abs(arcDist - width * 1.32))) * along * (0.28 + 0.72 * sideSign);
                  crackDark = max(crackDark, line);
                  crackBevel = max(crackBevel, edge * 0.68);

                  if (mod(fi, 2.0) < 0.5 && rad > 0.24) {
                    float forkAng = rayAng + (hash11(fi * 9.3 + uSeed) > 0.5 ? 0.38 : -0.38);
                    float dFork = atan(sin(ang - forkAng), cos(ang - forkAng));
                    float forkJag = (vnoise(vec2(rad * 18.0 - uSeed, fi * 7.1)) - 0.5) * 0.20;
                    float forkDist = abs(dFork + forkJag) * max(0.08, rad - 0.16);
                    float forkAlong = smoothstep(0.25, 0.34, rad) * (1.0 - smoothstep(rayLen * 0.58, rayLen * 0.90, rad));
                    float forkLine = (1.0 - smoothstep(0.0042, 0.0135, forkDist)) * forkAlong * 0.92;
                    crackDark = max(crackDark, forkLine);
                  }
                }

                float nRing = vnoise(p * 5.8 + uSeed);
                float spallDist = abs(rad - (0.34 + 0.15 * nRing));
                float spallMask = smoothstep(0.20, 0.60, uCrackSpread) * (0.45 + 0.55 * vnoise(p * 10.5 - uSeed));
                float spallLine = (1.0 - smoothstep(0.0055, 0.0185, spallDist)) * spallMask * 0.94;
                crackDark = max(crackDark, spallLine);

                float dustNoise = vnoise(p * 5.2 + uSeed) * 0.62 + vnoise(p * 14.0 - uSeed) * 0.38;
                dustRing = smoothstep(0.18, 0.42, rad) * (1.0 - smoothstep(0.45, maxRad * 0.92, rad))
                  * smoothstep(0.34, 0.88, dustNoise) * uCrackSpread * 0.18;
              }

              vec3 dustCol = mix(vec3(0.12, 0.125, 0.135), uAccent * 0.22, 0.25);
              vec3 bevelCol = mix(vec3(0.26, 0.27, 0.29), uAccent * 0.42, 0.32);

              float darkAlpha = clamp(contactShadow + crackDark * 0.99, 0.0, 0.99);
              vec3 col = vec3(0.0015, 0.002, 0.0025);
              float lightMix = clamp(dustRing + crackBevel * 0.46, 0.0, 0.62);
              float fissureCore = smoothstep(0.35, 0.85, crackDark);
              col = mix(col, mix(dustCol, bevelCol, clamp(crackBevel * 1.15, 0.0, 1.0)), (1.0 - fissureCore) * (lightMix / max(0.001, darkAlpha + lightMix)));
              float alpha = clamp(darkAlpha + lightMix * 0.68, 0.0, 0.99) * edgeFade * uFade;

              if (alpha < 0.004) discard;
              gl_FragColor = vec4(col, alpha);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }
          `,
        })
    );

    // 3. Fast Ground-Skimming Turbulent Radial Dust Shockwave Ring
    const wGeo = new THREE.PlaneGeometry(9.6, 9.6);
    wGeo.rotateX(-Math.PI / 2);

    const wMats = LETTER_SPECS.map(
      (_, idx) =>
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          uniforms: {
            uAge: dustAgeUniforms.current[idx],
            uSeed: { value: idx * 23.7 + 9.4 },
            uAccent: palette.accent,
            uFade: { value: 1 },
          },
          vertexShader: `
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,
          fragmentShader: `
            uniform float uAge;
            uniform float uSeed;
            uniform vec3 uAccent;
            uniform float uFade;
            varying vec2 vUv;

            float hash21(vec2 p) {
              p = fract(p * vec2(123.34, 456.21));
              p += dot(p, p + 45.32);
              return fract(p.x * p.y);
            }

            float vnoise(vec2 p) {
              vec2 i = floor(p);
              vec2 f = fract(p);
              f = f * f * (3.0 - 2.0 * f);
              return mix(
                mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
                mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
                f.y
              );
            }

            float fbm(vec2 p) {
              float v = 0.0;
              float a = 0.54;
              for (int i = 0; i < 4; i++) {
                v += a * vnoise(p);
                p = p * 2.12 + vec2(13.7, 7.3);
                a *= 0.48;
              }
              return v;
            }

            void main() {
              if (uAge <= 0.001 || uAge > 3.2) discard;
              vec2 p = (vUv - 0.5) * 2.0;
              float r = length(p);
              if (r > 1.0) discard;

              float waveR = 0.12 + 0.82 * (1.0 - exp(-uAge * 3.25));
              float thickness = 0.095 + 0.17 * smoothstep(0.0, 1.7, uAge);

              float ang = atan(p.y, p.x);
              float turb = fbm(vec2(ang * 2.8 + uSeed, r * 5.0 - uAge * 1.65));
              float billow = fbm(p * 5.2 + vec2(uSeed, -uAge * 0.92));

              float rPerturb = r + (turb - 0.5) * 0.16;
              float ring = exp(-pow((rPerturb - waveR) / thickness, 2.0));
              float innerTrail = (1.0 - smoothstep(0.08, waveR, rPerturb)) * 0.42 * exp(-uAge * 1.22);

              float env = smoothstep(0.0, 0.05, uAge) * exp(-uAge * 1.08) * (1.0 - smoothstep(2.25, 3.2, uAge));
              float alpha = (ring * (0.50 + 0.94 * billow) + innerTrail * billow) * env * (1.0 - smoothstep(0.80, 1.0, r)) * 0.60 * uFade;
              if (alpha < 0.004) discard;

              float rearWarm = smoothstep(-0.6, 0.7, -p.y);
              vec3 coolDust = vec3(0.28, 0.29, 0.32);
              vec3 warmDust = mix(vec3(0.48, 0.41, 0.34), uAccent * 0.98, 0.66);
              vec3 dustLit = mix(coolDust, warmDust, (0.40 + 0.45 * billow) * (0.55 + 0.45 * rearWarm));
              gl_FragColor = vec4(dustLit, alpha);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }
          `,
        })
    );

    // 4. 256 Volumetric Impact Dust Plumes
    const pGeo = new THREE.PlaneGeometry(1, 1);
    const pSeedAttr = new Float32Array(TOTAL_PUFFS);
    const pAlphaAttr = new Float32Array(TOTAL_PUFFS);
    const pData: DustPuffData[] = [];

    for (let li = 0; li < LETTER_SPECS.length; li++) {
      const spec = LETTER_SPECS[li];
      for (let k = 0; k < PUFFS_PER_LETTER; k++) {
        const idx = li * PUFFS_PER_LETTER + k;
        const isSkirt = k < 26;
        const r1 = seeded(idx * 3.1 + 1.1);
        const r2 = seeded(idx * 5.7 + 2.3);
        const r3 = seeded(idx * 7.9 + 4.7);
        const r4 = seeded(idx * 11.3 + 8.9);
        const ang = (k / (isSkirt ? 26 : 38)) * Math.PI * 2 + (r1 - 0.5) * 0.42;
        const dirX = Math.cos(ang);
        const dirZ = Math.sin(ang) * (Math.sin(ang) > 0 ? 0.65 : 0.85);
        pData.push({
          letterIdx: li,
          baseX: spec.offsetX + dirX * (0.42 + r2 * 0.36),
          baseZ: dirZ * (0.24 + r3 * 0.18),
          dirX,
          dirZ,
          speed: isSkirt ? 4.2 + r2 * 4.6 : 1.7 + r2 * 3.2,
          drag: isSkirt ? 3.5 + r3 * 1.4 : 1.9 + r3 * 1.1,
          riseSpeed: isSkirt ? 0.14 + r4 * 0.30 : 0.34 + r4 * 0.76,
          maxLife: isSkirt ? 1.15 + r3 * 0.70 : 2.55 + r3 * 2.25,
          baseScale: isSkirt ? 0.32 + r1 * 0.28 : 0.38 + r1 * 0.32,
          growScale: isSkirt ? 0.92 + r4 * 0.92 : 1.18 + r4 * 1.40,
          rot0: r1 * Math.PI * 2,
          rotSpeed: (r2 - 0.5) * (isSkirt ? 2.2 : 1.15),
          seed: r4 * 42.0 + idx * 0.37,
          isSkirt,
        });
        pSeedAttr[idx] = r4 * 42.0 + idx * 0.37;
        pAlphaAttr[idx] = 0;
      }
    }
    pGeo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(pSeedAttr, 1));
    pGeo.setAttribute('aPuffAlpha', new THREE.InstancedBufferAttribute(pAlphaAttr, 1));

    const pMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uAccent: palette.accent,
      },
      vertexShader: `
        attribute float aSeed;
        attribute float aPuffAlpha;
        varying vec2 vUv;
        varying float vSeed;
        varying float vAlpha;
        void main() {
          vUv = uv;
          vSeed = aSeed;
          vAlpha = aPuffAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uAccent;
        varying vec2 vUv;
        varying float vSeed;
        varying float vAlpha;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
            mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }

        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.52;
          for (int i = 0; i < 4; i++) {
            v += a * vnoise(p);
            p = p * 2.06 + vec2(9.1, 5.4);
            a *= 0.49;
          }
          return v;
        }

        void main() {
          if (vAlpha < 0.004) discard;
          vec2 p = (vUv - 0.5) * 2.0;
          float r2 = dot(p, p);
          if (r2 > 1.0) discard;

          float cloud = fbm(p * 2.25 + vec2(vSeed, vSeed * 0.7));
          float radial = pow(1.0 - r2, 1.72);
          float density = radial * smoothstep(0.16, 0.84, cloud);
          float alpha = density * vAlpha;
          if (alpha < 0.004) discard;

          float topLit = clamp(0.5 + 0.52 * p.y, 0.0, 1.0);
          float rimLit = pow(smoothstep(0.18, 0.94, sqrt(r2)), 1.35) * (0.45 + 0.55 * (1.0 - density));
          vec3 shadowCore = vec3(0.085, 0.090, 0.102);
          vec3 topRingCol = vec3(0.36, 0.37, 0.40);
          vec3 warmBackRim = mix(vec3(0.49, 0.40, 0.30), uAccent * 1.22, 0.68);
          vec3 col = mix(shadowCore, topRingCol, topLit * (0.42 + 0.58 * cloud));
          col = mix(col, warmBackRim, clamp(rimLit * 0.64, 0.0, 0.78));

          gl_FragColor = vec4(col, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });

    // 5. Delicate Glowing Ice-Blue Arcane Pinpoint Micro-Sparks (matching aengel.io!)
    const spGeo = new THREE.PlaneGeometry(1, 1);
    const spAlphaAttr = new Float32Array(MAX_ARCANE_SPARKS);
    spGeo.setAttribute('aSparkAlpha', new THREE.InstancedBufferAttribute(spAlphaAttr, 1));

    const spMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
      vertexShader: `
        attribute float aSparkAlpha;
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          vUv = uv;
          vAlpha = aSparkAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          if (vAlpha < 0.004) discard;
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if (r > 1.0) discard;
          // Razor-crisp bright ice-white pinpoint core with tiny glacial sapphire halo
          float core = exp(-r * r * 14.0);
          float halo = exp(-r * r * 3.4) * 0.55;
          vec3 col = vec3(1.85, 2.75, 3.85) * core + vec3(0.28, 0.85, 1.95) * halo;
          gl_FragColor = vec4(col * vAlpha, clamp((core + halo) * vAlpha, 0.0, 1.0));
        }
      `,
    });

    // 6. 176 Real 3D Jagged Basalt Rock Shards & Gravel (floor impact debris)
    const shData: ShardData[] = [];
    for (let li = 0; li < LETTER_SPECS.length; li++) {
      const spec = LETTER_SPECS[li];
      for (let k = 0; k < SHARDS_PER_LETTER; k++) {
        const idx = li * SHARDS_PER_LETTER + k;
        const r1 = seeded(idx * 4.3 + 11.7);
        const r2 = seeded(idx * 6.9 + 19.3);
        const r3 = seeded(idx * 9.1 + 29.7);
        const r4 = seeded(idx * 13.7 + 41.1);
        const baseAng = (k / SHARDS_PER_LETTER) * Math.PI * 2 + (r1 - 0.5) * 0.52;
        const dirX = Math.cos(baseAng);
        const rawSin = Math.sin(baseAng);
        const dirZ = rawSin > 0 ? rawSin * 1.12 : rawSin * 0.52;

        let baseSc: number;
        let speed: number;
        let upVel: number;
        if (r4 > 0.85) {
          baseSc = 0.80 + r3 * 0.38;
          speed = 0.85 + r2 * 1.45;
          upVel = 1.45 + r3 * 1.85;
        } else if (r4 > 0.50) {
          baseSc = 0.46 + r3 * 0.32;
          speed = 1.15 + r2 * 2.10;
          upVel = 1.85 + r3 * 2.35;
        } else {
          baseSc = 0.24 + r3 * 0.22;
          speed = 1.25 + r2 * 2.45;
          upVel = 1.60 + r3 * 2.50;
        }

        shData.push({
          letterIdx: li,
          originX: spec.offsetX + dirX * (0.42 + r1 * 0.44),
          originY: 0.05 + r3 * 0.14,
          originZ: Math.max(-0.25, dirZ * (0.28 + r2 * 0.24)),
          vx: dirX * speed,
          vy: upVel,
          vz: dirZ * speed,
          scaleX: baseSc * (0.82 + r1 * 0.45),
          scaleY: baseSc * (0.52 + r2 * 0.40),
          scaleZ: baseSc * (0.78 + r4 * 0.45),
          radius: Math.max(0.012, baseSc * 0.036),
          rot0X: r1 * Math.PI * 2,
          rot0Y: r2 * Math.PI * 2,
          rot0Z: r3 * Math.PI * 2,
          angX: (r1 - 0.5) * 24.0,
          angY: (r2 - 0.5) * 24.0,
          angZ: (r3 - 0.5) * 24.0,
          restitution: 0.20 + r4 * 0.14,
        });
      }
    }

    return {
      letterGeos: lGeos,
      shardGeo: sGeo,
      letterMats: lMats,
      letterUniforms: lUniforms,
      brickTexBuffers: texBufs,
      shardMat: shMat,
      decalGeo: dGeo,
      decalMats: dMats,
      waveGeo: wGeo,
      waveMats: wMats,
      puffGeo: pGeo,
      puffMat: pMat,
      sparkGeo: spGeo,
      sparkMat: spMat,
      puffsData: pData,
      shardsData: shData,
    };
  }, [gltf.scene, rockDiff, rockNorm, rockRough, palette.accent]);

  brickTexBuffersRef.current = brickTexBuffers;

  // Populate per-brick rest centroids & architectural push vectors into Row 0 of each letter's DataTexture
  useEffect(() => {
    if (!brickMeta) return;
    const { toHalfFloat } = THREE.DataUtils;

    for (let li = 0; li < LETTER_SPECS.length; li++) {
      const ch = LETTER_SPECS[li].id;
      const tuples = brickMeta.letters[ch] ?? [];
      const simList: BrickSimState[] = [];
      const texBuf = brickTexBuffers[li];
      const data = texBuf.data;

      for (let bi = 0; bi < Math.min(tuples.length, MAX_BRICKS); bi++) {
        const [cx, cy, cz, ox, oy, oz, seed] = tuples[bi];
        simList.push({
          cx,
          cy,
          cz,
          ox,
          oy,
          oz,
          seed,
          energy: 0,
          disp: 0,
          vel: 0,
          pushX: ox,
          pushY: oy,
          pushZ: oz,
        });
        // Row 0: rest centroid (cx, cy, cz) + seed
        const r0 = bi * 4;
        data[r0] = toHalfFloat(cx);
        data[r0 + 1] = toHalfFloat(cy);
        data[r0 + 2] = toHalfFloat(cz);
        data[r0 + 3] = toHalfFloat(seed);
      }

      bricksSimRef.current[li] = simList;
      texBuf.tex.needsUpdate = true;
    }
    markMonolithMounted();
  }, [brickMeta, brickTexBuffers]);

  useEffect(() => {
    return () => {
      letterMats.forEach((m) => m.dispose());
      brickTexBuffers.forEach((b) => b.tex.dispose());
      shardMat.dispose();
      decalGeo.dispose();
      decalMats.forEach((m) => m.dispose());
      waveGeo.dispose();
      waveMats.forEach((m) => m.dispose());
      puffGeo.dispose();
      puffMat.dispose();
      sparkGeo.dispose();
      sparkMat.dispose();
    };
  }, [
    letterMats,
    brickTexBuffers,
    shardMat,
    decalGeo,
    decalMats,
    waveGeo,
    waveMats,
    puffGeo,
    puffMat,
    sparkGeo,
    sparkMat,
  ]);

  const dummyObj = useMemo(() => new THREE.Object3D(), []);
  const rowQuatInv = useMemo(
    () => new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -ROW_AZIMUTH),
    []
  );
  const billboardQuat = useMemo(() => new THREE.Quaternion(), []);
  const rollQuat = useMemo(() => new THREE.Quaternion(), []);
  const zAxis = useMemo(() => new THREE.Vector3(0, 0, 1), []);
  const tmpLightLocal = useMemo(() => new THREE.Vector3(), []);
  const prevShatterActiveRef = useRef(false);

  useFrame((state, delta) => {
    const fxDt = Math.min(delta, 0.05);
    const crackWave = reducedMotion ? 0 : scrollDirector.brickCrackWave;
    const shatter = reducedMotion
      ? THREE.MathUtils.smoothstep(scrollDirector.journey, 0.04, 0.25)
      : scrollDirector.brickShatter;
    const activeVisibility = cover && shatter < 0.992;

    if (groupRef.current) {
      groupRef.current.visible = activeVisibility;
      groupRef.current.position.y = reducedMotion ? -2.85 * shatter : 0;
    }

    if (!activeVisibility) {
      if (blueLightRef.current) blueLightRef.current.intensity = 0;
      lastClockRef.current = null;
      stepSeismicImpacts(fxDt);
      return;
    }

    // Dynamic Cyclic Return Trigger: the instant live scroll finishes sealing the studio at 0.950,
    // launch a fresh thunderous 4-letter A -> P -> E -> X gravity drop that continues uninterrupted
    // right across the 0.994 -> 0.0002 scroll loop wrap!
    if (
      !reducedMotion &&
      !scrollDirector.qaScrollActive &&
      debugFreezeTime === null &&
      scrollDirector.journey >= 0.950 &&
      scrollDirector.returnDropArmed
    ) {
      scrollDirector.returnDropArmed = false;
      simTimeRef.current = 0.26;
      lastClockRef.current = state.clock.elapsedTime;
      firedImpactRef.current = [false, false, false, false];
      shardsSettledRef.current = false;
      puffsSettledRef.current = false;
      for (let li = 0; li < 4; li++) {
        hoverState.stoneEnergy[li] = 0;
        hoverState.stoneLanded[li] = false;
        for (const b of bricksSimRef.current[li]) {
          b.energy = 0;
          b.disp = 0;
          b.vel = 0;
        }
      }
      resetSeismicImpacts();
    }

    if (debugFreezeTime !== null) {
      simTimeRef.current = debugFreezeTime;
    } else if (reducedMotion) {
      simTimeRef.current = 12.0;
    } else if (scrollDirector.qaScrollActive) {
      // Deterministic QA scrub inside the dynamic return drop window (0.950..0.991) shows
      // A -> P -> E -> X mid-plunge & mid-impact with shards & billowing dust clouds!
      const jNow = scrollDirector.journey;
      if (jNow >= 0.950 && jNow < 0.991) {
        const dropNorm = THREE.MathUtils.clamp((jNow - 0.950) / 0.041, 0, 1);
        simTimeRef.current = THREE.MathUtils.lerp(0.48, 1.84, dropNorm);
        shardsSettledRef.current = false;
        puffsSettledRef.current = false;
      } else {
        simTimeRef.current = 12.0;
      }
    } else if (experienceReady && !document.hidden) {
      const clockNow = state.clock.elapsedTime;
      if (lastClockRef.current === null) {
        lastClockRef.current = clockNow;
      } else {
        const wallDt = Math.max(0, Math.min(0.12, clockNow - lastClockRef.current));
        lastClockRef.current = clockNow;
        simTimeRef.current += wallDt;
      }
    }

    const simT = simTimeRef.current;
    const liveTime = state.clock.elapsedTime;
    const sinA = Math.sin(ROW_AZIMUTH);
    const cosA = Math.cos(ROW_AZIMUTH);
    const fadeMul = 1 - THREE.MathUtils.smoothstep(shatter, 0.25, 0.92);
    const isShattering = crackWave > 0.002 || shatter > 0.002;
    const forceFlush = prevShatterActiveRef.current && !isShattering;
    prevShatterActiveRef.current = isShattering;
    const { toHalfFloat } = THREE.DataUtils;

    // 1. Update each of the 4 stacked stone-brick letters + localized hover OR 157-brick Anti-Gravity Scroll Shatter!
    let maxBlueEnergy = 0;
    let dominantLetterIdx = -1;

    for (let i = 0; i < LETTER_SPECS.length; i++) {
      const spec = LETTER_SPECS[i];
      const pose = evaluateLetterPose(spec, simT);
      const grp = letterRefs.current[i];
      const lx = spec.offsetX * spreadMul;

      hoverState.stoneLanded[i] =
        pose.ageSinceHit > 0.36 ||
        (debugFreezeTime !== null && pose.ageSinceHit >= 0) ||
        scrollDirector.qaScrollActive;

      if (grp) {
        grp.visible = pose.visible;
        grp.position.set(lx, pose.y, 0);
        grp.rotation.set(pose.rotX, 0, pose.rotZ);
        grp.scale.setScalar(letterScale);
      }

      if (
        pose.ageSinceHit >= 0 &&
        !firedImpactRef.current[i] &&
        debugFreezeTime === null &&
        !scrollDirector.qaScrollActive &&
        !reducedMotion
      ) {
        firedImpactRef.current[i] = true;
        const wx = ROW_WORLD_X + cosA * lx;
        const wz = ROW_WORLD_Z - sinA * lx;
        triggerSeismicImpact(wx, wz, spec.weight, spec.pan, true);
      }

      const age = Math.max(0, pose.ageSinceHit);
      const letterPowder = pose.ageSinceHit >= 0 ? THREE.MathUtils.smoothstep(age, 0.0, 0.28) : 0;

      const lU = letterUniforms[i];
      lU.powder.value = letterPowder;
      lU.time.value = liveTime;
      lU.cursorLocal.value.copy(hoverState.stoneCursorLocal[i]);
      lU.breachWave.value = crackWave * (1 - THREE.MathUtils.smoothstep(shatter, 0.68, 0.98));

      const isActiveHover =
        !reducedMotion &&
        !isShattering &&
        hoverState.stoneLanded[i] &&
        (hoverState.hoveredStoneIndex === i || hoverState.qaStoneMask[i]);
      const letterEnergy = isActiveHover
        ? hoverState.qaOverrideActive
          ? hoverState.qaAmount
          : hoverState.stoneEnergy[i]
        : isShattering
          ? crackWave
          : hoverState.stoneEnergy[i];

      lU.cursorEnergy.value = isShattering ? 0 : letterEnergy;

      // Update per-brick rigid-body spring physics & DataTexture rows 1 & 2 (only ~40 bricks per letter!)
      const bricks = bricksSimRef.current[i];
      const texBuf = brickTexBuffers[i];
      const data = texBuf.data;
      const cur = hoverState.stoneCursorLocal[i];
      const qaSnap = hoverState.qaOverrideActive && hoverState.qaStoneMask[i];

      let letterPeakBrickE = 0;
      let texDirty = isShattering || forceFlush;

      const INFLUENCE_RADIUS = 0.52;
      const row1Base = MAX_BRICKS * 4;
      const row2Base = MAX_BRICKS * 2 * 4;
      const letterOutSign = Math.sign(spec.offsetX) || 1;
      const centerRippleDelay = (Math.abs(spec.offsetX) / 2.86) * 0.26;

      for (let bi = 0; bi < bricks.length; bi++) {
        const b = bricks[bi];
        const wasMoving = b.energy > 0 || Math.abs(b.disp) > 0;

        let offX = 0;
        let offY = 0;
        let offZ = 0;
        let tiltX = 0;
        let tiltY = 0;
        let tiltZ = 0;
        let outEnergy = 0;
        let outDisp = 0;

        if (isShattering) {
          // ACT 1 MONOLITH ANTI-GRAVITY BREACH:
          // Radial ice-blue shockwave cracks every brick from P/E outward to A/X, then launches
          // all 157 individual stone blocks upward & outward in zero-gravity vortex dispersion!
          const brickDelay =
            centerRippleDelay + b.seed * 0.24 + (1 - Math.min(1, b.cy / 1.9)) * 0.14;
          const bCrack = THREE.MathUtils.smoothstep(
            crackWave,
            brickDelay * 0.65,
            brickDelay * 0.65 + 0.34
          );
          const sT = THREE.MathUtils.smoothstep(
            shatter,
            brickDelay * 0.45,
            Math.min(1.0, 0.56 + brickDelay * 0.44)
          );
          const sEase = sT * sT * (2.4 - 1.4 * sT);

          // Vortex outward + upward + backward dispersion (strictly behind Porsche, ZERO clipping!)
          const spreadSide =
            letterOutSign * (1.85 + b.seed * 2.55) + b.ox * (1.45 + b.seed * 1.15);
          const spreadUp = 1.65 + b.cy * 1.35 + b.seed * 2.85;
          const spreadBack = -(1.95 + b.seed * 2.75) + b.oz * 0.55;

          const preFloat = bCrack * (1 - sT) * 0.085;
          offX = spreadSide * sEase + b.ox * preFloat;
          offY = spreadUp * sEase + (0.04 + b.seed * 0.06) * bCrack;
          offZ = spreadBack * sEase + b.oz * preFloat * 0.7;

          tiltX = (b.seed - 0.5) * 4.2 * sEase + (b.seed - 0.5) * 0.12 * bCrack;
          tiltY = letterOutSign * (1.45 + b.seed * 2.8) * sEase;
          tiltZ = (((b.seed * 5.3) % 1) - 0.5) * 3.8 * sEase;

          outEnergy = bCrack * (1 - THREE.MathUtils.smoothstep(sT, 0.55, 0.98));
          outDisp = Math.min(1, sT * 1.3 + bCrack * 0.35);
          b.energy = 0;
          b.disp = 0;
          b.vel = 0;
        } else {
          const dxC = b.cx - cur.x;
          const dyC = b.cy - cur.y;
          const dzC = (b.cz - cur.z) * 0.45;
          const dist = Math.hypot(dxC, dyC, dzC);

          let targetE = 0;
          if (isActiveHover && dist < INFLUENCE_RADIUS) {
            const prox = 1 - THREE.MathUtils.smoothstep(dist, 0.04, INFLUENCE_RADIUS);
            targetE = THREE.MathUtils.clamp(
              prox * (0.84 + 0.32 * b.seed) * (qaSnap ? hoverState.qaAmount : 1),
              0,
              1
            );

            const invD = 1 / Math.max(0.14, dist);
            const rx = dxC * invD;
            const ry = dyC * invD;
            const px = b.ox * 0.80 + rx * 0.20;
            const py = b.oy * 0.48 + ry * 0.14;
            const pz = b.oz * 0.82 + 0.28;
            const pLen = Math.hypot(px, py, pz) || 1;
            b.pushX = px / pLen;
            b.pushY = py / pLen;
            b.pushZ = pz / pLen;
          }

          if (qaSnap) {
            b.energy = targetE;
            b.disp = Math.pow(targetE, 0.86);
            b.vel = 0;
          } else {
            const eRate = targetE > b.energy ? 6.4 : 4.4;
            b.energy = THREE.MathUtils.damp(b.energy, targetE, eRate, fxDt);
            if (b.energy < 0.001 && targetE === 0) b.energy = 0;

            const targetDisp = Math.pow(b.energy, 0.86);
            const stiffness = 70.0;
            const damping = 15.6;
            const acc = (targetDisp - b.disp) * stiffness - b.vel * damping;
            b.vel += acc * fxDt;
            b.disp += b.vel * fxDt;
            if (Math.abs(b.disp) < 0.0005 && Math.abs(b.vel) < 0.001 && targetDisp === 0) {
              b.disp = 0;
              b.vel = 0;
            }
          }

          if (wasMoving || b.energy > 0 || Math.abs(b.disp) > 0 || qaSnap) {
            texDirty = true;
          }

          const clampedDisp = THREE.MathUtils.clamp(b.disp, -0.05, 1.15);
          const tierSlot = (bi * 7 + i * 3) % 5;
          const sliderTier =
            tierSlot === 0 || tierSlot === 2
              ? 0.175 + b.seed * 0.068
              : tierSlot === 1 || tierSlot === 4
                ? 0.095 + b.seed * 0.048
                : 0.036 + b.seed * 0.028;
          const travel = clampedDisp * sliderTier;
          const hoverHum =
            b.energy > 0.18
              ? Math.sin(liveTime * (2.1 + b.seed * 1.5) + b.seed * 25.0) * 0.0038 * b.energy
              : 0;

          const lateralBoost = Math.abs(b.cx) > 0.22 ? 1.24 : 1.0;
          offX = b.pushX * travel * lateralBoost + hoverHum * 0.45;
          offY = b.pushY * travel * 0.42 + hoverHum;
          offZ = b.pushZ * travel;

          const tiltAmp = clampedDisp * (0.018 + 0.042 * b.seed);
          tiltX = (b.seed - 0.5) * 1.2 * tiltAmp;
          tiltY = Math.sign(b.pushX || 1) * tiltAmp * 0.88;
          tiltZ = ((b.seed * 3.7) % 1 - 0.5) * 1.1 * tiltAmp;

          outEnergy = b.energy;
          outDisp = THREE.MathUtils.clamp(clampedDisp, 0, 1);
        }

        if (outEnergy > letterPeakBrickE) letterPeakBrickE = outEnergy;

        const r1 = row1Base + bi * 4;
        data[r1] = toHalfFloat(offX);
        data[r1 + 1] = toHalfFloat(offY);
        data[r1 + 2] = toHalfFloat(offZ);
        data[r1 + 3] = toHalfFloat(outEnergy);

        const r2 = row2Base + bi * 4;
        data[r2] = toHalfFloat(tiltX);
        data[r2 + 1] = toHalfFloat(tiltY);
        data[r2 + 2] = toHalfFloat(tiltZ);
        data[r2 + 3] = toHalfFloat(outDisp);
      }

      if (texDirty || hoverState.stoneEnergy[i] > 0.001) {
        texBuf.tex.needsUpdate = true;
      }

      const combinedE = Math.max(letterEnergy, letterPeakBrickE);
      if (combinedE > maxBlueEnergy) {
        maxBlueEnergy = combinedE;
        dominantLetterIdx = i;
      }

      // Floor contact shadow & concrete stress cracks
      const dMat = decalMats[i];
      dMat.uniforms.uStoneY.value = pose.visible ? pose.y : 12.0;
      dMat.uniforms.uCrackSpread.value =
        pose.ageSinceHit >= 0 ? THREE.MathUtils.smoothstep(age, 0.0, 0.095) : 0;
      dMat.uniforms.uFade.value = fadeMul;

      dustAgeUniforms.current[i].value = pose.ageSinceHit >= 0 ? age : 0;
      waveMats[i].uniforms.uFade.value = fadeMul;
    }

    // 2. Dynamic Ice-Blue Bounce PointLight anchored near active cracked masonry (or broad burst on scroll shatter!)
    if (blueLightRef.current) {
      if (isShattering && fadeMul > 0.05) {
        tmpLightLocal.set(0, 1.55 + shatter * 0.9, 0.72);
        blueLightRef.current.position.lerp(tmpLightLocal, 1 - Math.exp(-fxDt * 12.0));
        blueLightRef.current.intensity = crackWave * (1 - shatter * 0.72) * 3.4 * fadeMul;
      } else if (maxBlueEnergy > 0.01 && dominantLetterIdx !== -1 && fadeMul > 0.05) {
        const spec = LETTER_SPECS[dominantLetterIdx];
        const cur = hoverState.stoneCursorLocal[dominantLetterIdx];
        tmpLightLocal.set(
          spec.offsetX * spreadMul + cur.x * letterScale,
          Math.max(0.28, cur.y * letterScale),
          (cur.z + 0.52) * letterScale
        );
        blueLightRef.current.position.lerp(tmpLightLocal, 1 - Math.exp(-fxDt * 16.0));
        blueLightRef.current.intensity = maxBlueEnergy * 1.05 * fadeMul;
      } else {
        blueLightRef.current.intensity = THREE.MathUtils.damp(
          blueLightRef.current.intensity,
          0,
          8.0,
          fxDt
        );
      }
    }

    stepSeismicImpacts(fxDt);

    // 3. Delicate Pinpoint Ice-Blue Arcane Sparks detaching from active glowing stone seams
    const sparksMesh = sparksRef.current;
    if (sparksMesh) {
      const pool = sparksPoolRef.current;
      const qaDeterministic =
        (hoverState.qaOverrideActive && hoverState.target === 'stone') ||
        (scrollDirector.qaScrollActive && isShattering);

      if (qaDeterministic) {
        let activeCount = 0;
        billboardQuat.copy(rowQuatInv).multiply(camera.quaternion);
        const sAlphaAttr = sparkGeo.getAttribute('aSparkAlpha') as THREE.InstancedBufferAttribute;
        const maxSparksNow = isShattering ? 56 : 22;
        for (let k = 0; k < MAX_ARCANE_SPARKS; k++) {
          const li = k % 4;
          const letterActive = isShattering ? true : hoverState.qaStoneMask[li];
          if (!letterActive || activeCount >= maxSparksNow) {
            sAlphaAttr.setX(k, 0);
            dummyObj.position.set(0, -12, 0);
            dummyObj.scale.setScalar(0.0001);
            dummyObj.updateMatrix();
            sparksMesh.setMatrixAt(k, dummyObj.matrix);
            continue;
          }
          const spec = LETTER_SPECS[li];
          const cur = hoverState.stoneCursorLocal[li];
          const r1 = seeded(k * 7.3 + 1.9);
          const r2 = seeded(k * 13.1 + 4.3);
          const r3 = seeded(k * 19.7 + 8.1);
          const ang = r1 * Math.PI * 2;
          const rad = isShattering ? 0.12 + r2 * 1.15 : 0.06 + r2 * 0.42;
          const sx =
            spec.offsetX * spreadMul * (1 + shatter * 0.55) +
            ((isShattering ? 0 : cur.x) + Math.cos(ang) * rad) * letterScale;
          const sy = Math.max(
            0.12,
            ((isShattering ? 1.1 + shatter * 1.35 : cur.y) +
              Math.sin(ang) * rad * 0.92 +
              r3 * 0.25) *
              letterScale
          );
          const sz = (0.24 + r3 * 0.28 - shatter * 0.85) * letterScale;
          const sc = (isShattering ? 0.02 + r1 * 0.024 : 0.014 + r1 * 0.017) * letterScale;
          const amt = isShattering ? crackWave * (1 - shatter * 0.55) : hoverState.qaAmount;
          sAlphaAttr.setX(k, (0.48 + 0.52 * (1 - r2)) * amt * fadeMul);
          dummyObj.position.set(sx, sy, sz);
          dummyObj.quaternion.copy(billboardQuat);
          dummyObj.scale.set(sc, sc, 1);
          dummyObj.updateMatrix();
          sparksMesh.setMatrixAt(k, dummyObj.matrix);
          activeCount++;
        }
        sparksMesh.visible = activeCount > 0 && fadeMul > 0.02;
        sAlphaAttr.needsUpdate = true;
        sparksMesh.instanceMatrix.needsUpdate = true;
      } else {
        if ((maxBlueEnergy > 0.18 || (isShattering && crackWave > 0.15)) && fadeMul > 0.05) {
          const spawnRate = isShattering ? 54.0 * crackWave : 15.0 + maxBlueEnergy * 20.0;
          sparkSpawnAccumRef.current += fxDt * spawnRate;
          while (sparkSpawnAccumRef.current >= 1.0) {
            sparkSpawnAccumRef.current -= 1.0;
            const slot = pool[sparkCursorRef.current];
            sparkCursorRef.current = (sparkCursorRef.current + 1) % MAX_ARCANE_SPARKS;
            const li = isShattering
              ? Math.floor(Math.random() * 4)
              : Math.max(0, dominantLetterIdx);
            const spec = LETTER_SPECS[li];
            const cur = hoverState.stoneCursorLocal[li];
            const ang = Math.random() * Math.PI * 2;
            const rad = isShattering ? 0.1 + Math.random() * 0.95 : 0.04 + Math.random() * 0.38;
            slot.active = true;
            slot.letterIdx = li;
            slot.x =
              spec.offsetX * spreadMul * (1 + shatter * 0.4) +
              ((isShattering ? 0 : cur.x) + Math.cos(ang) * rad) * letterScale;
            slot.y = Math.max(
              0.1,
              ((isShattering ? 0.95 + shatter * 1.1 : cur.y) + Math.sin(ang) * rad * 0.95) *
                letterScale
            );
            slot.z = (0.22 + Math.random() * 0.12 - shatter * 0.65) * letterScale;
            slot.vx =
              Math.cos(ang) *
              (isShattering ? 0.32 + Math.random() * 0.45 : 0.05 + Math.random() * 0.12);
            slot.vy = isShattering ? 0.35 + Math.random() * 0.65 : 0.08 + Math.random() * 0.24;
            slot.vz = (isShattering ? -0.15 : 0.06) + Math.random() * 0.18;
            slot.age = 0;
            slot.life = 0.50 + Math.random() * 0.72;
            slot.size =
              (isShattering ? 0.018 + Math.random() * 0.022 : 0.014 + Math.random() * 0.017) *
              letterScale;
          }
        }

        let anySparkAlive = false;
        const sAlphaAttr = sparkGeo.getAttribute('aSparkAlpha') as THREE.InstancedBufferAttribute;
        billboardQuat.copy(rowQuatInv).multiply(camera.quaternion);

        for (let k = 0; k < MAX_ARCANE_SPARKS; k++) {
          const sp = pool[k];
          if (!sp.active) {
            sAlphaAttr.setX(k, 0);
            dummyObj.position.set(0, -12, 0);
            dummyObj.scale.setScalar(0.0001);
            dummyObj.updateMatrix();
            sparksMesh.setMatrixAt(k, dummyObj.matrix);
            continue;
          }
          sp.age += fxDt;
          if (sp.age >= sp.life) {
            sp.active = false;
            sAlphaAttr.setX(k, 0);
            dummyObj.position.set(0, -12, 0);
            dummyObj.scale.setScalar(0.0001);
            dummyObj.updateMatrix();
            sparksMesh.setMatrixAt(k, dummyObj.matrix);
            continue;
          }

          anySparkAlive = true;
          const f = sp.age / sp.life;
          sp.x += (sp.vx + Math.sin(liveTime * 4.0 + sp.seed * 20.0) * 0.08) * fxDt;
          sp.y += sp.vy * fxDt;
          sp.z += sp.vz * fxDt;
          sp.vx *= Math.exp(-fxDt * 1.4);
          sp.vz *= Math.exp(-fxDt * 1.6);

          const alpha =
            THREE.MathUtils.smoothstep(f, 0.0, 0.14) *
            Math.pow(1 - f, 1.55) *
            (0.75 + 0.25 * Math.sin(liveTime * 11.0 + sp.seed * 31.0)) *
            fadeMul;
          const sc = sp.size * (0.75 + 0.45 * (1 - f));

          sAlphaAttr.setX(k, alpha);
          dummyObj.position.set(sp.x, sp.y, sp.z);
          dummyObj.quaternion.copy(billboardQuat);
          dummyObj.scale.set(sc, sc, 1);
          dummyObj.updateMatrix();
          sparksMesh.setMatrixAt(k, dummyObj.matrix);
        }

        sparksMesh.visible = anySparkAlive && fadeMul > 0.02;
        if (anySparkAlive) {
          sAlphaAttr.needsUpdate = true;
          sparksMesh.instanceMatrix.needsUpdate = true;
        }
      }
    }

    // 4. Update 176 Real 3D Jagged Basalt Rock Shards & Gravel (skip once completely settled on concrete!)
    const debrisParamsChanged =
      Math.abs(lastDebrisStateRef.current.fade - fadeMul) > 0.001 ||
      lastDebrisStateRef.current.spread !== spreadMul ||
      lastDebrisStateRef.current.scale !== letterScale;
    if (debrisParamsChanged) {
      shardsSettledRef.current = false;
      puffsSettledRef.current = false;
      lastDebrisStateRef.current.fade = fadeMul;
      lastDebrisStateRef.current.spread = spreadMul;
      lastDebrisStateRef.current.scale = letterScale;
    }

    const shardsMesh = shardsRef.current;
    if (shardsMesh && (!shardsSettledRef.current || simT < 5.6)) {
      for (let i = 0; i < TOTAL_SHARDS; i++) {
        const s = shardsData[i];
        const spec = LETTER_SPECS[s.letterIdx];
        const age = simT - impactTimeOf(spec);
        if (age < 0) {
          dummyObj.position.set(0, -10, 0);
          dummyObj.scale.setScalar(0.0001);
        } else {
          const st = evaluateShardAtAge(s, age);
          const xOffsetDelta = spec.offsetX * (spreadMul - 1);
          dummyObj.position.set(st.x + xOffsetDelta, st.y, st.z);
          dummyObj.rotation.set(st.rx, st.ry, st.rz);
          const sc = fadeMul * (letterScale / DESKTOP_LETTER_SCALE);
          dummyObj.scale.set(s.scaleX * sc, s.scaleY * sc, s.scaleZ * sc);
        }
        dummyObj.updateMatrix();
        shardsMesh.setMatrixAt(i, dummyObj.matrix);
      }
      shardsMesh.instanceMatrix.needsUpdate = true;
      if (simT >= 5.6) shardsSettledRef.current = true;
    }

    // 5. Update 256 Volumetric Impact Dust Plume Sprites (skip once all plumes have completely dissipated!)
    const puffsMesh = puffsRef.current;
    if (puffsMesh && (!puffsSettledRef.current || simT < 6.8)) {
      const alphaAttr = puffGeo.getAttribute('aPuffAlpha') as THREE.InstancedBufferAttribute;
      billboardQuat.copy(rowQuatInv).multiply(camera.quaternion);
      let anyPuffVisible = false;

      for (let i = 0; i < TOTAL_PUFFS; i++) {
        const pf = puffsData[i];
        const spec = LETTER_SPECS[pf.letterIdx];
        const age = simT - impactTimeOf(spec);

        if (age <= 0 || age >= pf.maxLife || fadeMul < 0.02) {
          alphaAttr.setX(i, 0);
          dummyObj.position.set(0, -10, 0);
          dummyObj.scale.setScalar(0.0001);
        } else {
          anyPuffVisible = true;
          const lifeFrac = age / pf.maxLife;
          const radialDist = (pf.speed / pf.drag) * (1 - Math.exp(-pf.drag * age));
          const xOffsetDelta = spec.offsetX * (spreadMul - 1);
          const px = pf.baseX + xOffsetDelta + pf.dirX * radialDist;
          const pz = pf.baseZ + pf.dirZ * radialDist;
          const py =
            (pf.isSkirt ? 0.07 : 0.11) +
            pf.riseSpeed * Math.pow(age, 0.72) * (0.45 + 0.55 * lifeFrac);
          const scale =
            (pf.baseScale + pf.growScale * Math.pow(lifeFrac, 0.56)) * (isPortrait ? 0.8 : 1.0);

          const peakOpacity = pf.isSkirt ? 0.40 : 0.31;
          const alpha =
            THREE.MathUtils.smoothstep(age, 0.0, pf.isSkirt ? 0.04 : 0.085) *
            Math.pow(1 - lifeFrac, pf.isSkirt ? 1.85 : 1.55) *
            peakOpacity *
            fadeMul;

          alphaAttr.setX(i, alpha);
          dummyObj.position.set(px, py, pz);
          rollQuat.setFromAxisAngle(zAxis, pf.rot0 + pf.rotSpeed * age);
          dummyObj.quaternion.copy(billboardQuat).multiply(rollQuat);
          dummyObj.scale.set(scale, scale, 1);
        }

        dummyObj.updateMatrix();
        puffsMesh.setMatrixAt(i, dummyObj.matrix);
      }

      puffsMesh.visible = anyPuffVisible;
      alphaAttr.needsUpdate = true;
      puffsMesh.instanceMatrix.needsUpdate = true;
      if (simT >= 6.8 && !anyPuffVisible) puffsSettledRef.current = true;
    }
  });

  return (
    <>
      {/* Always-visible light anchor OUTSIDE groupRef so hiding monolith on shatter NEVER alters NUM_POINT_LIGHTS (ZERO D3D11 shader recompile!) */}
      <group position={[ROW_WORLD_X, 0, ROW_WORLD_Z]} rotation={[0, ROW_AZIMUTH, 0]}>
        <pointLight
          ref={blueLightRef}
          color="#2e96ff"
          intensity={0}
          distance={3.6}
          decay={2}
          position={[0, 1.2, 0.6]}
        />
      </group>

      <group
        ref={groupRef}
        name="apex-stone-monolith-stage"
        position={[ROW_WORLD_X, 0, ROW_WORLD_Z]}
        rotation={[0, ROW_AZIMUTH, 0]}
      >
      {/* 4 Hand-Carved 3D Stacked Stone-Brick Masonry Monoliths (A P E X) */}
      {LETTER_SPECS.map((spec, idx) => (
        <group
          key={spec.id}
          ref={(el) => {
            letterRefs.current[idx] = el;
          }}
          position={[spec.offsetX * spreadMul, spec.dropHeight, 0]}
          scale={letterScale}
          visible={false}
        >
          <mesh
            ref={(el) => {
              letterMeshRefs.current[idx] = el;
              hoverRegistry.stoneMeshes[idx] = el;
            }}
            geometry={letterGeos[idx]}
            material={letterMats[idx]}
            castShadow
            receiveShadow
            frustumCulled={false}
          />
        </group>
      ))}

      {/* 72 Delicate Pinpoint Ice-Blue Arcane Sparks detaching from active glowing fissures */}
      <instancedMesh
        ref={sparksRef}
        args={[sparkGeo, sparkMat, MAX_ARCANE_SPARKS]}
        visible={false}
        renderOrder={6}
        frustumCulled={false}
      />

      {/* Forward-Biased Razor-Sharp Concrete Stress Fractures + Dynamic Falling Contact Shadows */}
      {LETTER_SPECS.map((spec, idx) => (
        <mesh
          key={`decal-${spec.id}`}
          geometry={decalGeo}
          material={decalMats[idx]}
          position={[spec.offsetX * spreadMul, 0.0045 + idx * 0.0003, 0.62]}
          renderOrder={2}
        />
      ))}

      {/* Fast Ground-Skimming Turbulent Radial Dust Shockwave Rings */}
      {LETTER_SPECS.map((spec, idx) => (
        <mesh
          key={`wave-${spec.id}`}
          geometry={waveGeo}
          material={waveMats[idx]}
          position={[spec.offsetX * spreadMul, 0.032 + idx * 0.004, 0]}
          renderOrder={3}
        />
      ))}

      {/* 176 Real 3D Sculpted Fractured Basalt Rock Shards & Concrete Gravel */}
      <instancedMesh
        ref={shardsRef}
        args={[shardGeo, shardMat, TOTAL_SHARDS]}
        castShadow
        receiveShadow
        frustumCulled={false}
      />

      {/* 256 Physically Lit Golden-Backlit Volumetric Stone-Dust Cloud Plumes */}
      <instancedMesh
        ref={puffsRef}
        args={[puffGeo, puffMat, TOTAL_PUFFS]}
        renderOrder={5}
        frustumCulled={false}
      />
      </group>
    </>
  );
}
