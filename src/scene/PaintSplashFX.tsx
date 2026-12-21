import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { paintSplashState } from '../animations/paintSplashBus';
import { carLiveTransform, scrollDirector } from '../animations/scrollDirector';

const MICRO_DROP_COUNT = 340;
const MIST_COUNT = 64;

function seeded(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

interface RibbonDef {
  /** Control points of a dynamic whipping liquid-paint ribbon arcing off the Porsche bodywork */
  pts: [number, number, number][];
  /** Base tube thickness (metres) */
  radius: number;
  /** Splash progress window [start, end] when this liquid arc whips out & breaks into droplets */
  startT: number;
  endT: number;
  /** Organic wave ripple frequency along the liquid stream */
  freq: number;
  seed: number;
}

/**
 * 10 Choreographed, Aerodynamic 3D Liquid-Lacquer Splash Ribbons hugging & whipping cleanly
 * off the Porsche 911 GT3 RS fenders, hood ducts, doors, roofline, and rear haunches!
 */
const SPLASH_RIBBONS: readonly RibbonDef[] = [
  // 0: Front-left fender crest whip arcing up & back over NACA hood vent
  {
    pts: [
      [0.72, 0.52, 1.72],
      [1.04, 0.78, 1.38],
      [1.24, 0.94, 0.78],
      [1.36, 0.80, 0.08],
      [1.44, 0.44, -0.58],
    ],
    radius: 0.036,
    startT: 0.02,
    endT: 0.56,
    freq: 5.5,
    seed: 1.1,
  },
  // 1: Front nose lower splitter upward liquid curl sweeping across left headlight
  {
    pts: [
      [0.42, 0.34, 2.02],
      [0.86, 0.56, 1.76],
      [1.16, 0.68, 1.12],
      [1.34, 0.50, 0.36],
    ],
    radius: 0.028,
    startT: 0.0,
    endT: 0.48,
    freq: 6.2,
    seed: 2.3,
  },
  // 2: Hood centerline liquid sheet vaulting up over windshield brow & roofline
  {
    pts: [
      [0.18, 0.68, 1.48],
      [0.10, 0.98, 0.92],
      [-0.08, 1.34, 0.22],
      [-0.24, 1.46, -0.58],
      [-0.36, 1.24, -1.35],
    ],
    radius: 0.032,
    startT: 0.08,
    endT: 0.66,
    freq: 4.8,
    seed: 3.7,
  },
  // 3: Front-right far fender wave sweeping gracefully across nose & far flank
  {
    pts: [
      [-0.56, 0.56, 1.66],
      [-0.98, 0.84, 1.22],
      [-1.24, 0.96, 0.52],
      [-1.38, 0.74, -0.28],
    ],
    radius: 0.032,
    startT: 0.06,
    endT: 0.58,
    freq: 5.1,
    seed: 4.9,
  },
  // 4: Low door-sill / front wheel-arch vortex whip curling outward above concrete
  {
    pts: [
      [0.92, 0.42, 0.92],
      [1.32, 0.54, 0.42],
      [1.54, 0.48, -0.26],
      [1.62, 0.22, -0.96],
    ],
    radius: 0.030,
    startT: 0.14,
    endT: 0.68,
    freq: 6.8,
    seed: 6.1,
  },
  // 5: Sculpted shoulder-line liquid crest leaping past side mirror toward rear intake
  {
    pts: [
      [0.88, 0.78, 0.54],
      [1.18, 1.06, -0.08],
      [1.34, 1.12, -0.82],
      [1.46, 0.84, -1.56],
    ],
    radius: 0.034,
    startT: 0.18,
    endT: 0.74,
    freq: 5.4,
    seed: 7.4,
  },
  // 6: Rear wide haunch explosive crown splash erupting outward behind intake
  {
    pts: [
      [0.96, 0.76, -0.78],
      [1.34, 1.04, -1.26],
      [1.56, 1.08, -1.82],
      [1.72, 0.72, -2.38],
    ],
    radius: 0.038,
    startT: 0.30,
    endT: 0.86,
    freq: 5.9,
    seed: 8.8,
  },
  // 7: Swan-neck wingtip aerodynamic liquid trail whipping off carbon endplate
  {
    pts: [
      [0.84, 1.24, -1.84],
      [1.14, 1.44, -2.26],
      [1.36, 1.38, -2.76],
      [1.52, 1.04, -3.22],
    ],
    radius: 0.026,
    startT: 0.42,
    endT: 0.94,
    freq: 7.1,
    seed: 10.2,
  },
  // 8: Far-side rear haunch symmetric counter-splash for rich 3D depth
  {
    pts: [
      [-0.94, 0.78, -0.68],
      [-1.32, 1.08, -1.22],
      [-1.54, 1.06, -1.84],
      [-1.68, 0.68, -2.42],
    ],
    radius: 0.030,
    startT: 0.32,
    endT: 0.88,
    freq: 5.6,
    seed: 11.7,
  },
  // 9: Roof-to-wing center spine dynamic splash arc
  {
    pts: [
      [0.24, 1.28, -0.28],
      [0.36, 1.54, -0.96],
      [0.44, 1.58, -1.66],
      [0.54, 1.34, -2.36],
    ],
    radius: 0.025,
    startT: 0.24,
    endT: 0.82,
    freq: 6.4,
    seed: 13.3,
  },
];

interface MicroDropSpec {
  sx: number;
  sy: number;
  sz: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
  spawnT: number;
  lifeT: number;
}

interface MistSpec {
  sx: number;
  sy: number;
  sz: number;
  vx: number;
  vy: number;
  vz: number;
  baseScale: number;
  growScale: number;
  spawnT: number;
  lifeT: number;
  rot0: number;
  rotSpeed: number;
  seed: number;
}

/**
 * Builds a tapered organic 3D fluid-splash tube geometry (thick surging core that tapers
 * naturally to whip-fine liquid tips with organic capillary surface ripples!).
 */
function buildOrganicSplashRibbonGeometry(def: RibbonDef): THREE.TubeGeometry {
  const curve = new THREE.CatmullRomCurve3(
    def.pts.map(([x, y, z]) => new THREE.Vector3(x, y, z))
  );
  const segs = 44;
  const radSegs = 10;
  const geo = new THREE.TubeGeometry(curve, segs, def.radius, radSegs, false);

  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const center = new THREE.Vector3();
  const offset = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    const u = uv.getX(i); // 0 at car surface root -> 1 at whipping liquid tip
    const v = uv.getY(i);
    curve.getPointAt(THREE.MathUtils.clamp(u, 0, 1), center);

    // Fluid splash taper profile: smooth swell near crest, tapering gracefully to fine whip tip,
    // plus subtle organic Rayleigh-Plateau capillary beads along the stream!
    const swell = Math.sin(Math.pow(u, 0.72) * Math.PI);
    const capillary = 0.76 + 0.34 * Math.sin(u * def.freq * Math.PI + def.seed) * Math.sin(u * Math.PI);
    const crossSquash = 0.84 + 0.28 * Math.cos(v * Math.PI * 2 + u * 6.0);
    const scale = Math.max(0.06, swell * capillary * crossSquash);

    offset.set(pos.getX(i) - center.x, pos.getY(i) - center.y, pos.getZ(i) - center.z);
    offset.multiplyScalar(scale);
    pos.setXYZ(i, center.x + offset.x, center.y + offset.y, center.z + offset.z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Photorealistic High-Speed 3D Liquid-Paint Splash & Metamorphosis VFX:
 * - ZERO extra pointLights (NUM_POINT_LIGHTS stays 100% constant -> ZERO shader recompiles!)
 * - 10 sculpted organic 3D tapered fluid-paint ribbons whipping off the fenders, hood ducts,
 *   roofline & rear haunches with glossy wet-lacquer Fresnel shading
 * - 340 fine realistic jewel-like micro-droplets (2–8mm liquid spray!) shedding off the ribbon
 *   tips under ballistic gravity and splattering cleanly onto the concrete floor
 * - 64 restrained backlit aerosol mist wisps + turbulent liquid shockwave corona on the floor
 */
export function PaintSplashFX({
  cover,
  reducedMotion,
}: {
  cover: boolean;
  reducedMotion: boolean;
}) {
  const { camera } = useThree();
  const rootRef = useRef<THREE.Group>(null);
  const dropletsRef = useRef<THREE.InstancedMesh>(null);
  const mistRef = useRef<THREE.InstancedMesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const ribbonMeshRefs = useRef<(THREE.Mesh | null)[]>([]);

  const assets = useMemo(() => {
    // 1. 10 Sculpted Organic 3D Glossy Liquid-Paint Splash Ribbons
    const ribbonGeos = SPLASH_RIBBONS.map((def) => buildOrganicSplashRibbonGeometry(def));
    const ribbonMats = SPLASH_RIBBONS.map(
      (def) =>
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: true,
          side: THREE.DoubleSide,
          uniforms: {
            uHead: { value: 0 },
            uTail: { value: 0 },
            uAlpha: { value: 0 },
            uColor: { value: new THREE.Color('#c2c1b9') },
            uHighlight: { value: new THREE.Color('#e4e3db') },
            uSeed: { value: def.seed },
          },
          vertexShader: `
            varying vec2 vUv;
            varying vec3 vWorldNormal;
            varying vec3 vWorldPos;
            void main() {
              vUv = uv;
              vec4 wp = modelMatrix * vec4(position, 1.0);
              vWorldPos = wp.xyz;
              vWorldNormal = normalize(mat3(modelMatrix) * normal);
              gl_Position = projectionMatrix * viewMatrix * wp;
            }
          `,
          fragmentShader: `
            uniform float uHead;
            uniform float uTail;
            uniform float uAlpha;
            uniform vec3 uColor;
            uniform vec3 uHighlight;
            uniform float uSeed;
            varying vec2 vUv;
            varying vec3 vWorldNormal;
            varying vec3 vWorldPos;

            void main() {
              if (uAlpha < 0.01) discard;
              // Organic travelling fluid packet along the ribbon curve (head whips out, tail detaches!)
              float ripple = sin(vUv.x * 22.0 + uSeed) * 0.025 + cos(vUv.y * 12.5 + vUv.x * 9.0) * 0.018;
              float u = vUv.x + ripple;
              float inHead = 1.0 - smoothstep(uHead - 0.06, uHead + 0.015, u);
              float inTail = smoothstep(uTail - 0.02, uTail + 0.09, u);
              float streamMask = inHead * inTail;
              if (streamMask < 0.04) discard;

              // Glossy dark-studio automotive liquid lacquer shading (deep rich core + sharp white-silver studio specular!)
              vec3 N = normalize(vWorldNormal);
              if (!gl_FrontFacing) N = -N;
              vec3 V = normalize(cameraPosition - vWorldPos);
              vec3 Lkey = normalize(vec3(0.22, 0.94, 0.28));
              vec3 Lrim = normalize(vec3(-0.62, 0.42, -0.66));

              float ndv = clamp(dot(N, V), 0.0, 1.0);
              float fresnel = 0.04 + 0.96 * pow(max(0.0, 1.0 - ndv), 3.6);
              float diffKey = clamp(dot(N, Lkey) * 0.58 + 0.42, 0.0, 1.0);

              float specTight = pow(max(0.0, dot(N, normalize(Lkey + V))), 110.0);
              float specBroad = pow(max(0.0, dot(N, normalize(Lkey + V))), 24.0);
              float specRim = pow(max(0.0, dot(N, normalize(Lrim + V))), 38.0);

              // Deep rich lacquer pigment in center, metallic flop along lit facets, sharp studio chrome glints!
              vec3 deepCore = uColor * 0.28;
              vec3 litBody = mix(uColor * 0.95, uHighlight * 1.08, smoothstep(0.35, 0.95, ndv) * diffKey);
              vec3 col = mix(deepCore, litBody, 0.25 + 0.75 * diffKey);
              col += uHighlight * (specBroad * 0.52 + fresnel * 0.42);
              col += vec3(1.0, 0.99, 0.97) * (specTight * 2.6 + specRim * 0.72 + fresnel * 0.48);

              float alpha = smoothstep(0.04, 0.32, streamMask) * uAlpha;
              gl_FragColor = vec4(col, alpha);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }
          `,
        })
    );

    // 2. 340 Fine Realistic Liquid Lacquer Micro-Droplets (2.5mm .. 8.5mm jewel-like glossy spray!)
    const dropGeo = new THREE.SphereGeometry(1, 8, 6);
    const dropAlphaAttr = new Float32Array(MICRO_DROP_COUNT);
    dropGeo.setAttribute('aDropAlpha', new THREE.InstancedBufferAttribute(dropAlphaAttr, 1));

    const dropMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: true,
      uniforms: {
        uColor: { value: new THREE.Color('#c2c1b9') },
        uHighlight: { value: new THREE.Color('#e4e3db') },
      },
      vertexShader: `
        attribute float aDropAlpha;
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;
        varying float vAlpha;
        void main() {
          vAlpha = aDropAlpha;
          mat4 instM = modelMatrix * instanceMatrix;
          vec4 wp = instM * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(instM) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform vec3 uHighlight;
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;
        varying float vAlpha;
        void main() {
          if (vAlpha < 0.01) discard;
          vec3 N = normalize(vWorldNormal);
          vec3 V = normalize(cameraPosition - vWorldPos);
          vec3 Lkey = normalize(vec3(0.24, 0.94, 0.26));

          float ndv = clamp(dot(N, V), 0.0, 1.0);
          float fresnel = 0.05 + 0.95 * pow(max(0.0, 1.0 - ndv), 3.4);
          float diff = clamp(dot(N, Lkey) * 0.62 + 0.38, 0.0, 1.0);
          float spec = pow(max(0.0, dot(N, normalize(Lkey + V))), 92.0);

          // Rich deep saturated lacquer droplet with sharp crisp studio highlight (ZERO pastel washout!)
          vec3 body = mix(uColor * 0.34, uHighlight * 1.02, diff * (0.35 + 0.65 * ndv));
          vec3 col = body + vec3(1.0, 0.99, 0.97) * (spec * 2.4 + fresnel * 0.55) + uHighlight * fresnel * 0.35;
          gl_FragColor = vec4(col, vAlpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });

    // Spawn micro-droplets organically directly along our 10 fluid splash ribbons so spray clusters
    // look 100% cohesive & physically shed off the whipping liquid streams!
    const curves = SPLASH_RIBBONS.map(
      (def) => new THREE.CatmullRomCurve3(def.pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)))
    );
    const tmpP = new THREE.Vector3();
    const tmpT = new THREE.Vector3();

    const droplets: MicroDropSpec[] = [];
    for (let i = 0; i < MICRO_DROP_COUNT; i++) {
      const rIdx = i % SPLASH_RIBBONS.length;
      const def = SPLASH_RIBBONS[rIdx];
      const curve = curves[rIdx];

      const r1 = seeded(i * 5.3 + 1.1);
      const r2 = seeded(i * 11.7 + 4.7);
      const r3 = seeded(i * 17.3 + 9.3);
      const r4 = seeded(i * 23.9 + 2.5);

      const u = 0.14 + r1 * 0.84;
      curve.getPointAt(u, tmpP);
      curve.getTangentAt(u, tmpT).normalize();

      // Cluster tightly near the ribbon crest with realistic tangential fling + radial scatter
      const scatter = 0.04 + r2 * 0.11;
      const sideSign = Math.sign(tmpP.x) || 1;
      const fling = 0.95 + r3 * 2.35;
      const isFineSpray = r4 < 0.68;

      droplets.push({
        sx: tmpP.x + (r2 - 0.5) * scatter,
        sy: tmpP.y + (r3 - 0.5) * scatter,
        sz: tmpP.z + (r4 - 0.5) * scatter,
        vx: tmpT.x * fling + sideSign * (0.45 + r2 * 1.15) + (r1 - 0.5) * 0.65,
        vy: tmpT.y * fling + 0.55 + r3 * 1.45,
        vz: tmpT.z * fling - 0.35 + (r4 - 0.5) * 0.55,
        // Fine realistic 2.8mm .. 8.8mm liquid lacquer droplets (NO giant Tic-Tacs!)
        radius: isFineSpray ? 0.0032 + r3 * 0.0042 : 0.0068 + r3 * 0.0048,
        spawnT: THREE.MathUtils.lerp(def.startT, def.endT - 0.14, u * 0.85),
        lifeT: 0.26 + r4 * 0.32,
      });
    }

    // 3. 64 Whisper-Soft Backlit Atomized Lacquer Mist Plumes hugging the fender wake
    const mistGeo = new THREE.PlaneGeometry(1, 1);
    const mistAlphaAttr = new Float32Array(MIST_COUNT);
    const mistSeedAttr = new Float32Array(MIST_COUNT);
    for (let i = 0; i < MIST_COUNT; i++) {
      mistSeedAttr[i] = seeded(i * 19.3 + 5.7) * 40.0;
    }
    mistGeo.setAttribute('aMistAlpha', new THREE.InstancedBufferAttribute(mistAlphaAttr, 1));
    mistGeo.setAttribute('aMistSeed', new THREE.InstancedBufferAttribute(mistSeedAttr, 1));

    const mistMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uColor: { value: new THREE.Color('#c2c1b9') },
        uHighlight: { value: new THREE.Color('#e4e3db') },
      },
      vertexShader: `
        attribute float aMistAlpha;
        attribute float aMistSeed;
        varying vec2 vUv;
        varying float vAlpha;
        varying float vSeed;
        void main() {
          vUv = uv;
          vAlpha = aMistAlpha;
          vSeed = aMistSeed;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform vec3 uHighlight;
        varying vec2 vUv;
        varying float vAlpha;
        varying float vSeed;

        float h21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x),
            mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.54;
          for (int i = 0; i < 3; i++) {
            v += a * vnoise(p);
            p = p * 2.1 + vec2(7.3, 11.9);
            a *= 0.48;
          }
          return v;
        }

        void main() {
          if (vAlpha < 0.004) discard;
          vec2 p = (vUv - 0.5) * 2.0;
          float r2 = dot(p, p);
          if (r2 > 1.0) discard;

          float cloud = fbm(p * 2.4 + vec2(vSeed, vSeed * 0.6));
          float radial = pow(max(0.0, 1.0 - r2), 1.95);
          float alpha = radial * smoothstep(0.20, 0.88, cloud) * vAlpha;
          if (alpha < 0.004) discard;

          float topCatch = clamp(0.5 + 0.5 * p.y, 0.0, 1.0);
          vec3 col = mix(uColor * 0.48, uHighlight * 0.96, topCatch * 0.68 + cloud * 0.32);
          gl_FragColor = vec4(col, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });

    const mists: MistSpec[] = [];
    for (let i = 0; i < MIST_COUNT; i++) {
      const rIdx = i % SPLASH_RIBBONS.length;
      const def = SPLASH_RIBBONS[rIdx];
      const curve = curves[rIdx];
      const r1 = seeded(i * 7.1 + 3.1);
      const r2 = seeded(i * 13.7 + 5.9);
      const r3 = seeded(i * 21.3 + 2.3);
      const u = 0.2 + r1 * 0.72;
      curve.getPointAt(u, tmpP);
      const sideSign = Math.sign(tmpP.x) || 1;
      mists.push({
        sx: tmpP.x,
        sy: Math.max(0.18, tmpP.y),
        sz: tmpP.z,
        vx: sideSign * (0.65 + r2 * 0.95),
        vy: 0.25 + r3 * 0.55,
        vz: -0.45 - r1 * 0.55,
        baseScale: 0.24 + r2 * 0.24,
        growScale: 0.52 + r3 * 0.62,
        spawnT: THREE.MathUtils.lerp(def.startT, def.endT - 0.16, u * 0.8),
        lifeT: 0.30 + r1 * 0.30,
        rot0: r2 * Math.PI * 2,
        rotSpeed: (r3 - 0.5) * 2.0,
        seed: r1 * 37.0,
      });
    }

    // 4. Ground-Skimming Turbulent Liquid Paint Splash Corona on the Matte Concrete Turntable
    const ringGeo = new THREE.PlaneGeometry(14.5, 14.5);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uProgress: { value: 1.0 },
        uColor: { value: new THREE.Color('#c2c1b9') },
        uHighlight: { value: new THREE.Color('#e4e3db') },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uProgress;
        uniform vec3 uColor;
        uniform vec3 uHighlight;
        varying vec2 vUv;

        float h21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x),
            mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }

        void main() {
          if (uProgress <= 0.002 || uProgress >= 0.995) discard;
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if (r > 1.0) discard;

          float ang = atan(p.y, p.x);
          float lobes =
            (vnoise(vec2(ang * 4.5 + 1.2, r * 5.0 - uProgress * 2.2)) - 0.5) * 0.14 +
            (vnoise(vec2(ang * 11.0 - 3.4, r * 9.0)) - 0.5) * 0.06;

          float waveR = 0.16 + 0.78 * (1.0 - exp(-uProgress * 3.1));
          float rPert = r + lobes;
          float dr1 = (rPert - waveR) / (0.042 + 0.058 * uProgress);
          float mainCrest = exp(-(dr1 * dr1));

          float waveR2 = max(0.08, waveR - 0.14);
          float dr2 = (rPert - waveR2) / (0.032 + 0.044 * uProgress);
          float subCrest = exp(-(dr2 * dr2)) * 0.52;

          float streaks = smoothstep(0.45, 0.92, vnoise(vec2(ang * 20.0, r * 14.0 - uProgress * 4.2)));
          float env = smoothstep(0.0, 0.07, uProgress) * pow(max(0.0, 1.0 - uProgress), 1.45);
          float mask = (mainCrest * (0.68 + 0.52 * streaks) + subCrest) * env * (1.0 - smoothstep(0.82, 1.0, r));
          if (mask < 0.004) discard;

          vec3 col = mix(uColor * 0.85, uHighlight * 1.4, mainCrest * 0.85) + vec3(0.32) * mainCrest * streaks;
          gl_FragColor = vec4(col * mask * 0.46, mask * 0.46);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });

    return {
      ribbonGeos,
      ribbonMats,
      dropGeo,
      dropMat,
      mistGeo,
      mistMat,
      ringGeo,
      ringMat,
      droplets,
      mists,
    };
  }, []);

  useEffect(() => {
    if (dropletsRef.current) dropletsRef.current.userData.ignoreHoverRaycast = true;
    if (mistRef.current) mistRef.current.userData.ignoreHoverRaycast = true;
    if (ringRef.current) ringRef.current.userData.ignoreHoverRaycast = true;
    for (const m of ribbonMeshRefs.current) {
      if (m) m.userData.ignoreHoverRaycast = true;
    }
    return () => {
      assets.ribbonGeos.forEach((g) => g.dispose());
      assets.ribbonMats.forEach((m) => m.dispose());
      assets.dropGeo.dispose();
      assets.dropMat.dispose();
      assets.mistGeo.dispose();
      assets.mistMat.dispose();
      assets.ringGeo.dispose();
      assets.ringMat.dispose();
    };
  }, [assets]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const upAxis = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const velDir = useMemo(() => new THREE.Vector3(), []);
  const quat = useMemo(() => new THREE.Quaternion(), []);
  const rollQuat = useMemo(() => new THREE.Quaternion(), []);
  const zAxis = useMemo(() => new THREE.Vector3(0, 0, 1), []);

  useFrame(() => {
    const root = rootRef.current;
    if (!root) return;

    const p = paintSplashState.progress;
    const show =
      cover &&
      !reducedMotion &&
      paintSplashState.active &&
      p > 0.001 &&
      p < 0.995 &&
      scrollDirector.cabinFocus < 0.15;

    root.visible = show;
    if (!show) return;

    root.position.copy(carLiveTransform.position);

    const col = paintSplashState.color;
    const hi = paintSplashState.highlightColor;
    assets.dropMat.uniforms.uColor.value.copy(col);
    assets.dropMat.uniforms.uHighlight.value.copy(hi);
    assets.mistMat.uniforms.uColor.value.copy(col);
    assets.mistMat.uniforms.uHighlight.value.copy(hi);
    assets.ringMat.uniforms.uProgress.value = p;
    assets.ringMat.uniforms.uColor.value.copy(col);
    assets.ringMat.uniforms.uHighlight.value.copy(hi);

    const dirFlip = paintSplashState.direction;

    // 1. Animate 10 Organic 3D Sculpted Liquid-Paint Splash Ribbons!
    for (let i = 0; i < SPLASH_RIBBONS.length; i++) {
      const def = SPLASH_RIBBONS[i];
      const mesh = ribbonMeshRefs.current[i];
      const mat = assets.ribbonMats[i];
      if (!mesh) continue;

      const localT = (p - def.startT) / Math.max(0.01, def.endT - def.startT);
      if (localT <= 0.001 || localT >= 1.0) {
        mesh.visible = false;
        continue;
      }

      mesh.visible = true;
      mesh.scale.set(dirFlip, 1, 1);

      // Liquid whip shoots rapidly along the arc, then detaches smoothly from root as it breaks into droplets!
      const head = Math.min(1.06, Math.pow(localT, 0.56) * 1.48);
      const tail = Math.max(0, (localT - 0.24) * 1.38);
      const alpha =
        THREE.MathUtils.smoothstep(localT, 0.0, 0.10) *
        (1 - THREE.MathUtils.smoothstep(localT, 0.72, 1.0));

      mat.uniforms.uHead.value = head;
      mat.uniforms.uTail.value = tail;
      mat.uniforms.uAlpha.value = alpha;
      mat.uniforms.uColor.value.copy(col);
      mat.uniforms.uHighlight.value.copy(hi);
    }

    // 2. Update 340 Fine Realistic Liquid Lacquer Micro-Droplets (ballistic spray shedding off ribbons!)
    const GRAVITY = 8.6;
    const dMesh = dropletsRef.current;
    if (dMesh) {
      const alphaAttr = assets.dropGeo.getAttribute('aDropAlpha') as THREE.InstancedBufferAttribute;
      for (let i = 0; i < MICRO_DROP_COUNT; i++) {
        const d = assets.droplets[i];
        const ageNorm = (p - d.spawnT) / d.lifeT;
        if (ageNorm <= 0 || ageNorm >= 1) {
          alphaAttr.setX(i, 0);
          dummy.position.set(0, -10, 0);
          dummy.scale.setScalar(0.0001);
          dummy.updateMatrix();
          dMesh.setMatrixAt(i, dummy.matrix);
          continue;
        }

        const tSec = ageNorm * 0.68;
        const drag = Math.exp(-tSec * 1.35);
        const effT = (1 - drag) / 1.35;

        const px = d.sx * dirFlip + d.vx * dirFlip * effT;
        const pyRaw = d.sy + d.vy * tSec - 0.5 * GRAVITY * tSec * tSec;
        const pz = d.sz + d.vz * effT;

        const alpha =
          THREE.MathUtils.smoothstep(ageNorm, 0.0, 0.06) *
          (1 - THREE.MathUtils.smoothstep(ageNorm, 0.65, 1.0));
        alphaAttr.setX(i, alpha);

        if (pyRaw <= 0.012) {
          dummy.position.set(px, 0.009, pz);
          dummy.rotation.set(0, 0, 0);
          const splatR = d.radius * (1.85 + ageNorm * 0.7);
          dummy.scale.set(splatR, d.radius * 0.24, splatR);
        } else {
          const curVx = d.vx * dirFlip * drag;
          const curVy = d.vy - GRAVITY * tSec;
          const curVz = d.vz * drag;
          const spd = Math.hypot(curVx, curVy, curVz);

          dummy.position.set(px, pyRaw, pz);
          if (spd > 0.05) {
            velDir.set(curVx / spd, curVy / spd, curVz / spd);
            quat.setFromUnitVectors(upAxis, velDir);
            dummy.quaternion.copy(quat);
          } else {
            dummy.rotation.set(0, 0, 0);
          }
          // Subtle physical teardrop elongation (1.2x .. 2.3x max — natural fine droplets, zero pills!)
          const stretch = Math.min(2.35, 1.0 + spd * 0.28);
          const rNow = d.radius * (1.1 - ageNorm * 0.32);
          dummy.scale.set(rNow, rNow * stretch, rNow);
        }

        dummy.updateMatrix();
        dMesh.setMatrixAt(i, dummy.matrix);
      }
      alphaAttr.needsUpdate = true;
      dMesh.instanceMatrix.needsUpdate = true;
    }

    // 3. Update 64 Restrained Backlit Atomized Aerosol Mist Plumes
    const mMesh = mistRef.current;
    if (mMesh) {
      const mAlphaAttr = assets.mistGeo.getAttribute('aMistAlpha') as THREE.InstancedBufferAttribute;
      for (let i = 0; i < MIST_COUNT; i++) {
        const m = assets.mists[i];
        const ageNorm = (p - m.spawnT) / m.lifeT;
        if (ageNorm <= 0 || ageNorm >= 1) {
          mAlphaAttr.setX(i, 0);
          dummy.position.set(0, -10, 0);
          dummy.scale.setScalar(0.0001);
          dummy.updateMatrix();
          mMesh.setMatrixAt(i, dummy.matrix);
          continue;
        }

        const tSec = ageNorm * 0.62;
        const drift = (1 - Math.exp(-tSec * 2.5)) / 2.5;
        const px = m.sx * dirFlip + m.vx * dirFlip * drift;
        const py = Math.max(0.08, m.sy + m.vy * drift);
        const pz = m.sz + m.vz * drift;

        const sc = m.baseScale + m.growScale * Math.pow(ageNorm, 0.56);
        const a =
          THREE.MathUtils.smoothstep(ageNorm, 0.0, 0.14) *
          Math.pow(1 - ageNorm, 1.75) *
          0.22;

        mAlphaAttr.setX(i, a);
        dummy.position.set(px, py, pz);
        rollQuat.setFromAxisAngle(zAxis, m.rot0 + m.rotSpeed * tSec);
        dummy.quaternion.copy(camera.quaternion).multiply(rollQuat);
        dummy.scale.set(sc, sc, 1);
        dummy.updateMatrix();
        mMesh.setMatrixAt(i, dummy.matrix);
      }
      mAlphaAttr.needsUpdate = true;
      mMesh.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={rootRef} name="paint-liquid-splash-fx" visible={false}>
      {/* 10 Sculpted Organic 3D Tapered Liquid-Lacquer Splash Ribbons */}
      {SPLASH_RIBBONS.map((_, idx) => (
        <mesh
          key={`ribbon-${idx}`}
          ref={(el) => {
            ribbonMeshRefs.current[idx] = el;
          }}
          geometry={assets.ribbonGeos[idx]}
          material={assets.ribbonMats[idx]}
          visible={false}
          frustumCulled={false}
          renderOrder={7}
        />
      ))}

      {/* 340 Fine Realistic Liquid Lacquer Micro-Droplets (2.8mm .. 8.8mm glossy spray!) */}
      <instancedMesh
        ref={dropletsRef}
        args={[assets.dropGeo, assets.dropMat, MICRO_DROP_COUNT]}
        frustumCulled={false}
        renderOrder={8}
      />

      {/* 64 Restrained Backlit Atomized Lacquer Mist Wisps */}
      <instancedMesh
        ref={mistRef}
        args={[assets.mistGeo, assets.mistMat, MIST_COUNT]}
        frustumCulled={false}
        renderOrder={6}
      />

      {/* Ground-Skimming Turbulent Liquid Paint Splash Corona on the Turntable */}
      <mesh
        ref={ringRef}
        geometry={assets.ringGeo}
        material={assets.ringMat}
        position={[0, 0.011, 0]}
        renderOrder={4}
      />
    </group>
  );
}
