import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { markTrackMounted } from '../animations/preloadBus';
import { carLiveTransform, scrollDirector } from '../animations/scrollDirector';
import { assetUrl } from '../config/assetUrl';
import { pccbFloorGlowState } from './vehicle/PorscheHoverEffects';

const TRACK_SPAN_Z = 200; // loops cleanly from z = -70m behind car to +130m ahead
const TRACK_Z_MIN = -70;

const KERB_SPACING = 2.0;
const KERB_PER_SIDE = Math.floor(TRACK_SPAN_Z / KERB_SPACING); // 100 per side = 200 total
const KERB_TOTAL = KERB_PER_SIDE * 2;

const RAIL_SEGS_PER_SIDE = 80;
const RAIL_SEG_LEN = TRACK_SPAN_Z / RAIL_SEGS_PER_SIDE; // 2.5m per steel Armco panel
const RAIL_TOTAL = RAIL_SEGS_PER_SIDE * 4; // 2 sides x 2 stacked horizontal Armco rails = 320

const POST_SPACING = 4.0;
const POST_PER_SIDE = Math.floor(TRACK_SPAN_Z / POST_SPACING);
const POST_TOTAL = POST_PER_SIDE * 2;

const LAMP_SPACING = 18.0;
const LAMP_PER_SIDE = Math.floor(TRACK_SPAN_Z / LAMP_SPACING); // 11 per side
const LAMP_TOTAL = LAMP_PER_SIDE * 2;

const SPRAY_COUNT = 44;
const SPEED_STREAK_COUNT = 72;

function seeded(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function wrapZ(baseZ: number, dist: number): number {
  const rel = ((baseZ - dist - TRACK_Z_MIN) % TRACK_SPAN_Z + TRACK_SPAN_Z) % TRACK_SPAN_Z;
  return TRACK_Z_MIN + rel;
}

/** Smooth sweeping Eifel circuit curve bend (0 around car |z|<=5.5m, sweeping left/right into the distance!) */
function trackBendX(z: number, curve: number): number {
  const dz = Math.max(0, Math.abs(z) - 5.5);
  const t = dz / 82.0;
  return curve * 21.0 * Math.pow(t, 1.65);
}

/** Exact derivative d(bendX)/dz so kerbs & Armco steel panels align tangentially along the curving apex! */
function trackBendSlope(z: number, curve: number): number {
  const absZ = Math.abs(z);
  if (absZ <= 5.5) return 0;
  const dz = absZ - 5.5;
  const t = dz / 82.0;
  const dAbs = (curve * 21.0 * 1.65 * Math.pow(t, 0.65)) / 82.0;
  return z >= 0 ? dAbs : -dAbs;
}

/**
 * Photorealistic Curving Endless Midnight Motorsport Circuit (`Nürburgring / Spa Night Run`):
 * 1. Damp curving wet-obsidian race tarmac tracking the live carving Porsche shadow, headlights & taillights
 * 2. 200 Real 3D beveled red-and-white Apex rumble kerbs curving tangentially into the Eifel mountains
 * 3. 320 Real 3D curved corrugated double-rail steel Armco guardrails + catch-fence uprights
 * 4. 22 Trackside floodlight masts (warm sodium-amber outer / crisp cool-LED inner) + 2 live passing pointLights
 * 5. Atmospheric 360° midnight sky dome with organic multi-layered Eifel pine-mountain ridges
 * 6. 44 Damp rear tire-wake mist plumes + 72 high-velocity midnight slipstream light streaks!
 */
export function MidnightRaceTrack({ reducedMotion }: { reducedMotion: boolean }) {
  const { camera } = useThree();

  const [asphaltDiff, asphaltNorm, asphaltRough] = useTexture([
    assetUrl('/hall/concrete_floor_02_Diffuse.jpg'),
    assetUrl('/hall/concrete_floor_02_nor_gl.jpg'),
    assetUrl('/hall/concrete_floor_02_Rough.jpg'),
  ]);

  const rootRef = useRef<THREE.Group>(null);
  const kerbMeshRef = useRef<THREE.InstancedMesh>(null);
  const railMeshRef = useRef<THREE.InstancedMesh>(null);
  const postMeshRef = useRef<THREE.InstancedMesh>(null);
  const lampPoleRef = useRef<THREE.InstancedMesh>(null);
  const lampHeadRef = useRef<THREE.InstancedMesh>(null);
  const lampHaloRef = useRef<THREE.InstancedMesh>(null);
  const sprayMeshRef = useRef<THREE.InstancedMesh>(null);
  const streakMeshRef = useRef<THREE.InstancedMesh>(null);
  const passingAmberLightRef = useRef<THREE.PointLight>(null);
  const passingCoolLightRef = useRef<THREE.PointLight>(null);

  const assets = useMemo(() => {
    for (const tex of [asphaltDiff, asphaltNorm, asphaltRough]) {
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.anisotropy = 8;
      tex.needsUpdate = true;
    }

    // 1. Wide Damp Curving Midnight Race Circuit Asphalt Surface (y = -0.009)
    const roadGeo = new THREE.PlaneGeometry(76, 230);
    roadGeo.rotateX(-Math.PI / 2);

    const roadMat = new THREE.ShaderMaterial({
      uniforms: {
        uAlbedo: { value: asphaltDiff },
        uNormal: { value: asphaltNorm },
        uRough: { value: asphaltRough },
        uTrackDist: { value: 0 },
        uReveal: { value: 0 },
        uOptics: { value: 0.85 },
        uCurve: { value: 0 },
        uCarPos: { value: new THREE.Vector2(0, 0) },
        uWheelGlowPos: { value: new THREE.Vector2(0.84, 1.17) },
        uWheelGlowInt: { value: 0 },
      },
      vertexShader: `
        varying vec3 vWorld;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorld = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform sampler2D uAlbedo;
        uniform sampler2D uNormal;
        uniform sampler2D uRough;
        uniform float uTrackDist;
        uniform float uReveal;
        uniform float uOptics;
        uniform float uCurve;
        uniform vec2 uCarPos;
        uniform vec2 uWheelGlowPos;
        uniform float uWheelGlowInt;
        varying vec3 vWorld;

        float ggxD(float ndh, float alpha) {
          float a2 = alpha * alpha;
          float d = ndh * ndh * (a2 - 1.0) + 1.0;
          return a2 / max(0.0001, 3.14159265 * d * d);
        }

        float trackBend(float z, float curve) {
          float dz = max(0.0, abs(z) - 5.5);
          float t = dz / 82.0;
          return curve * 21.0 * pow(t, 1.65);
        }

        void main() {
          vec2 p = vWorld.xz;
          float z = p.y;
          float bendX = trackBend(z, uCurve);
          // Track-local lateral coordinate curves gracefully into the Eifel mountain horizon!
          float x = p.x - bendX;
          float zScroll = z + uTrackDist;

          // Multi-scale aggregate tarmac + damp puddle macro variation
          vec2 uvFine = vec2(x * 0.55, zScroll * 0.55);
          vec2 uvMid  = vec2(x * 0.16 + 0.21, zScroll * 0.16 + 0.37);
          vec2 uvPuddle = vec2(x * 0.085 - 0.14, zScroll * 0.042 + 0.61);

          float diffFine = texture2D(uAlbedo, uvFine).r;
          float diffMid  = texture2D(uAlbedo, uvMid).r;
          float roughRaw = mix(texture2D(uRough, uvFine).r, texture2D(uRough, uvMid).r, 0.45);
          float puddleNoise = texture2D(uAlbedo, uvPuddle).r;

          float asphalt = mix(diffFine, diffMid, 0.44);
          asphalt = pow(clamp(smoothstep(0.12, 0.90, asphalt), 0.05, 1.0), 1.35);

          // Rubbered-in racing line tracks + realistic damp wet patches
          float racingLine = exp(-pow((abs(x) - 1.35) / 1.25, 2.0));
          float wetness = smoothstep(0.34, 0.74, puddleNoise + racingLine * 0.16);
          float roughness = mix(mix(0.38, 0.58, roughRaw), mix(0.085, 0.19, roughRaw), wetness);
          float alpha = roughness * roughness;

          // Damp tarmac normal
          vec2 nFine = (texture2D(uNormal, uvFine).xy - 0.5) * mix(0.28, 0.065, wetness);
          vec3 N = normalize(vec3(nFine.x, 1.0, nFine.y));
          vec3 V = normalize(cameraPosition - vWorld);
          float ndv = max(0.02, dot(N, V));
          float fresnel = 0.03 + 0.97 * pow(1.0 - ndv, 4.6);

          // Widened FIA Grade-1 curving circuit boundaries
          float trackMask = 1.0 - smoothstep(5.48, 5.95, abs(x));
          float edgeLine = (1.0 - smoothstep(0.045, 0.09, abs(abs(x) - 5.26))) * (0.72 + 0.28 * asphalt);
          float vergeMask = smoothstep(5.95, 6.65, abs(x));

          // Deep velvety obsidian wet midnight tarmac base
          vec3 tarmacBase = mix(vec3(0.0045, 0.0056, 0.0076), vec3(0.0024, 0.0030, 0.0042), vergeMask);
          tarmacBase *= (0.45 + 0.72 * asphalt);
          tarmacBase = mix(tarmacBase, vec3(0.11, 0.12, 0.135) * (0.65 + 0.35 * asphalt), edgeLine * 0.72);

          // Restrained moody midnight-navy sky reflection gliding strictly in wet puddles
          vec3 skyRefl = vec3(0.015, 0.030, 0.056) * fresnel * (0.20 + 0.85 * wetness) * trackMask;
          vec3 col = tarmacBase + skyRefl;

          // =========================================================================
          // LIVE PASSING TRACKSIDE FLOODLIGHT REFLECTIONS FOLLOWING THE CURVE!
          // =========================================================================
          float lampStep = ${LAMP_SPACING.toFixed(1)};
          float baseIdxA = floor((z + uTrackDist) / lampStep);
          float baseIdxB = floor((z + uTrackDist - lampStep * 0.5) / lampStep);

          for (int k = -1; k <= 2; k++) {
            float zLampA = (baseIdxA + float(k)) * lampStep - uTrackDist;
            float bendA = trackBend(zLampA, uCurve);
            vec3 posA = vec3(8.5 + bendA, 6.3, zLampA);
            vec3 toA = posA - vWorld;
            float dA2 = dot(toA, toA);
            vec3 LA = toA * inversesqrt(max(0.1, dA2));
            vec3 HA = normalize(LA + V);
            float specA = min(7.5, ggxD(max(0.0, dot(N, HA)), max(0.055, alpha))) * fresnel;
            float diffA = max(0.0, dot(N, LA)) * 0.042;
            float attenA = 1.0 / (1.0 + dA2 * 0.015);
            col += vec3(1.0, 0.52, 0.15) * (specA * 0.16 + diffA) * attenA * (0.28 + 1.05 * wetness);

            float zLampB = (baseIdxB + float(k) + 0.5) * lampStep - uTrackDist;
            float bendB = trackBend(zLampB, uCurve);
            vec3 posB = vec3(-8.5 + bendB, 6.1, zLampB);
            vec3 toB = posB - vWorld;
            float dB2 = dot(toB, toB);
            vec3 LB = toB * inversesqrt(max(0.1, dB2));
            vec3 HB = normalize(LB + V);
            float specB = min(7.5, ggxD(max(0.0, dot(N, HB)), max(0.055, alpha))) * fresnel;
            float diffB = max(0.0, dot(N, LB)) * 0.036;
            float attenB = 1.0 / (1.0 + dB2 * 0.016);
            col += vec3(0.74, 0.88, 1.0) * (specB * 0.14 + diffB) * attenB * (0.28 + 1.05 * wetness);
          }

          // =========================================================================
          // CAR-TRACKED PDLS+ HEADLIGHT BEAMS, RED 992 TAILLIGHT STREAK & CONTACT SHADOW!
          // =========================================================================
          float cx = p.x - uCarPos.x;
          float cz = p.y - uCarPos.y;

          // 1. Focused dual PDLS+ matrix beams slicing cleanly across dark wet tarmac!
          float fwdZ = max(0.0, cz - 1.55);
          if (fwdZ > 0.0) {
            float spread = 0.36 + fwdZ * 0.24;
            float bL = exp(-pow((cx - 0.68 - fwdZ * 0.035) / spread, 2.0));
            float bR = exp(-pow((cx + 0.68 + fwdZ * 0.035) / spread, 2.0));
            float env = smoothstep(0.0, 0.42, fwdZ) * exp(-fwdZ * 0.16);
            vec3 Lhl = normalize(vec3(uCarPos.x + cx * 0.32, 0.64, uCarPos.y + 1.75) - vWorld);
            float hlSpec = min(5.0, ggxD(max(0.0, dot(N, normalize(Lhl + V))), max(0.12, alpha))) * fresnel;
            col += vec3(0.88, 0.94, 1.0) * (bL + bR) * env * (0.095 + 0.24 * wetness + hlSpec * 0.08) * uOptics;
          }

          // 2. Glossy wet crimson 992 rear light-bar reflection trailing behind the diffuser!
          float rearZ = max(0.0, -cz - 2.05);
          if (rearZ > 0.0) {
            float rSpread = 0.78 + rearZ * 0.12;
            float rBand = exp(-pow(cx / rSpread, 2.0));
            float rEnv = smoothstep(0.0, 0.32, rearZ) * exp(-rearZ * 0.26);
            col += vec3(1.05, 0.075, 0.04) * rBand * rEnv * (0.08 + 0.36 * wetness);
          }

          // 3. Deep grounded car contact shadow under Porsche chassis on wet tarmac
          float carShadow = 1.0 - (1.0 - smoothstep(0.62, 1.28, length(vec2(cx / 1.04, cz / 2.30)))) * 0.92;
          col *= carShadow;

          // 4. Restrained molten PCCB rotor crimson-orange specular reflection strictly beneath wheel arch!
          if (uWheelGlowInt > 0.002) {
            vec2 dw = p - uWheelGlowPos;
            float wPool = exp(-dot(dw, dw) * 5.2) * uWheelGlowInt;
            col += vec3(0.95, 0.18, 0.02) * wPool * (0.075 + 0.26 * wetness);
          }

          // Seamless atmospheric midnight horizon mist fade
          float distCam = length(vWorld - cameraPosition);
          float fogT = smoothstep(30.0, 114.0, distCam);
          vec3 nightFog = vec3(0.018, 0.032, 0.056);
          col = mix(col, nightFog, fogT);

          gl_FragColor = vec4(col * uReveal, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });

    // 2. Real 3D Beveled Crimson-and-White Apex Rumble Kerbs
    const kGeo = new THREE.BoxGeometry(0.80, 0.068, KERB_SPACING * 1.02);
    const kMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.62,
      metalness: 0.06,
      envMapIntensity: 0.85,
    });

    // 3. Curved Corrugated Steel Armco Guardrail Panels (InstancedMesh following trackBendX!)
    const railGeo = new THREE.BoxGeometry(0.14, 0.28, RAIL_SEG_LEN * 1.06);
    const railMat = new THREE.MeshStandardMaterial({
      color: '#5a6372',
      roughness: 0.38,
      metalness: 0.78,
      envMapIntensity: 1.25,
    });

    // 4. Sleek Galvanized Catch-Fencing Uprights
    const pGeo = new THREE.BoxGeometry(0.055, 2.25, 0.055);
    const pMat = new THREE.MeshStandardMaterial({
      color: '#323946',
      roughness: 0.52,
      metalness: 0.72,
      envMapIntensity: 0.95,
    });

    // 5. Trackside Motorsport Floodlight Masts
    const lpGeo = new THREE.CylinderGeometry(0.055, 0.095, 6.4, 8);
    const lpMat = new THREE.MeshStandardMaterial({
      color: '#1b2029',
      roughness: 0.52,
      metalness: 0.76,
    });

    const lhGeo = new THREE.BoxGeometry(0.72, 0.14, 0.32);
    const lhMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      toneMapped: false,
    });

    const lHaloGeo = new THREE.PlaneGeometry(5.6, 5.6);
    const lHaloMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vColor;
        void main() {
          vUv = uv;
          #ifdef USE_INSTANCING_COLOR
            vColor = instanceColor;
          #else
            vColor = vec3(1.0);
          #endif
          vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying vec3 vColor;
        void main() {
          float d = length((vUv - 0.5) * 2.0);
          if (d > 1.0) discard;
          float glow = exp(-d * d * 5.2) * 0.34 + pow(max(0.0, 1.0 - d), 2.8) * 0.16;
          gl_FragColor = vec4(vColor * glow, glow);
        }
      `,
    });

    // 6. 360° Midnight Eifel Pine-Mountain Horizon & Cold Midnight-Indigo Sky Dome
    const skyGeo = new THREE.SphereGeometry(142, 48, 28);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uReveal: { value: 0 },
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uReveal;
        uniform float uTime;
        varying vec3 vDir;

        float h1(float n) { return fract(sin(n) * 43758.5453123); }
        float noise1D(float x) {
          float i = floor(x);
          float f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(h1(i), h1(i + 1.0), f);
        }

        void main() {
          vec3 d = normalize(vDir);
          float elev = max(0.0, d.y);
          float ang = atan(d.x, d.z);

          vec3 zenith  = vec3(0.006, 0.011, 0.022);
          vec3 midSky  = vec3(0.016, 0.032, 0.058);
          vec3 horizon = vec3(0.044, 0.074, 0.120);

          vec3 sky = mix(horizon, midSky, smoothstep(0.0, 0.24, elev));
          sky = mix(sky, zenith, smoothstep(0.18, 0.72, elev));

          float straightGlow = exp(-pow(sin(ang) * 2.4, 2.0)) * exp(-elev * 9.5);
          sky += vec3(0.14, 0.12, 0.10) * straightGlow * 0.36;

          float ridgeFar = 0.062
            + 0.048 * sin(ang * 2.0 + 0.6) * 0.5
            + 0.042 * noise1D(ang * 2.4 + 1.2)
            + 0.022 * noise1D(ang * 5.8 + 4.7);
          float pinesMid = 0.038
            + 0.038 * noise1D(ang * 3.1 + 2.8)
            + 0.015 * noise1D(ang * 9.5 + 6.3)
            + 0.010 * noise1D(ang * 44.0 + 9.1)
            + 0.006 * noise1D(ang * 118.0);
          float pinesNear = 0.024
            + 0.026 * noise1D(ang * 4.2 + 5.1)
            + 0.013 * noise1D(ang * 56.0 + 3.4)
            + 0.007 * noise1D(ang * 145.0);

          float farMask = 1.0 - smoothstep(ridgeFar - 0.008, ridgeFar + 0.008, d.y);
          float midMask = 1.0 - smoothstep(pinesMid - 0.004, pinesMid + 0.004, d.y);
          float nearMask = 1.0 - smoothstep(pinesNear - 0.003, pinesNear + 0.003, d.y);

          vec3 farMountainCol = vec3(0.022, 0.038, 0.062);
          vec3 midPineCol     = vec3(0.012, 0.021, 0.034);
          vec3 nearPineCol    = vec3(0.006, 0.011, 0.018);
          sky = mix(sky, farMountainCol, farMask * 0.82);
          sky = mix(sky, midPineCol, midMask * 0.90);
          sky = mix(sky, nearPineCol, nearMask * 0.96);

          float lowMist = exp(-abs(d.y - 0.016) * 28.0) * 0.28;
          sky += vec3(0.055, 0.088, 0.132) * lowMist;

          gl_FragColor = vec4(sky * uReveal, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });

    // 7. Delicate Wet Tire-Wake Mist Spray Plumes behind Rear Tires
    const sprayGeo = new THREE.PlaneGeometry(1, 1);
    const sprayAlphas = new Float32Array(SPRAY_COUNT);
    sprayGeo.setAttribute('aSprayAlpha', new THREE.InstancedBufferAttribute(sprayAlphas, 1));
    const sprayMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute float aSprayAlpha;
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          vUv = uv;
          vAlpha = aSprayAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          if (vAlpha <= 0.002) discard;
          float d = length((vUv - 0.5) * 2.0);
          if (d > 1.0) discard;
          float puff = pow(max(0.0, 1.0 - d), 2.2) * vAlpha;
          vec3 col = vec3(0.45, 0.54, 0.66);
          gl_FragColor = vec4(col * puff, puff);
        }
      `,
    });

    // 8. 72 High-Speed Midnight Slipstream Streaks rushing past the camera at 285 km/h!
    const streakGeo = new THREE.PlaneGeometry(1, 1);
    const streakAlphas = new Float32Array(SPEED_STREAK_COUNT);
    streakGeo.setAttribute('aStreakAlpha', new THREE.InstancedBufferAttribute(streakAlphas, 1));
    const streakMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      toneMapped: false,
      vertexShader: `
        attribute float aStreakAlpha;
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          vUv = uv;
          vAlpha = aStreakAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          if (vAlpha <= 0.002) discard;
          float ySoft = exp(-pow((vUv.y - 0.5) * 5.0, 2.0));
          float xEnv = smoothstep(0.0, 0.28, vUv.x) * (1.0 - smoothstep(0.68, 1.0, vUv.x));
          vec3 col = vec3(0.62, 0.84, 1.15);
          float a = ySoft * xEnv * vAlpha;
          gl_FragColor = vec4(col * a, a);
        }
      `,
    });

    return {
      roadGeo,
      roadMat,
      kGeo,
      kMat,
      railGeo,
      railMat,
      pGeo,
      pMat,
      lpGeo,
      lpMat,
      lhGeo,
      lhMat,
      lHaloGeo,
      lHaloMat,
      skyGeo,
      skyMat,
      sprayGeo,
      sprayMat,
      streakGeo,
      streakMat,
    };
  }, [asphaltDiff, asphaltNorm, asphaltRough]);

  useEffect(() => {
    markTrackMounted();
    const kMesh = kerbMeshRef.current;
    if (kMesh) {
      kMesh.userData.ignoreHoverRaycast = true;
      const red = new THREE.Color('#b61e24');
      const white = new THREE.Color('#cfd5de');
      for (let i = 0; i < KERB_TOTAL; i++) {
        const localIdx = i % KERB_PER_SIDE;
        kMesh.setColorAt(i, localIdx % 2 === 0 ? red : white);
      }
      if (kMesh.instanceColor) kMesh.instanceColor.needsUpdate = true;
    }

    const headMesh = lampHeadRef.current;
    const haloMesh = lampHaloRef.current;
    const amberHead = new THREE.Color('#ffbe6e').multiplyScalar(4.2);
    const coolHead = new THREE.Color('#e2f0ff').multiplyScalar(4.0);
    const amberHalo = new THREE.Color('#ff9432');
    const coolHalo = new THREE.Color('#9ecbff');

    for (let i = 0; i < LAMP_TOTAL; i++) {
      const isOuterAmber = i < LAMP_PER_SIDE;
      headMesh?.setColorAt(i, isOuterAmber ? amberHead : coolHead);
      haloMesh?.setColorAt(i, isOuterAmber ? amberHalo : coolHalo);
    }
    if (headMesh?.instanceColor) headMesh.instanceColor.needsUpdate = true;
    if (haloMesh?.instanceColor) haloMesh.instanceColor.needsUpdate = true;

    const allMeshes = [
      railMeshRef.current,
      postMeshRef.current,
      lampPoleRef.current,
      lampHeadRef.current,
      lampHaloRef.current,
      sprayMeshRef.current,
      streakMeshRef.current,
    ];
    for (const m of allMeshes) {
      if (m) m.userData.ignoreHoverRaycast = true;
    }
  }, []);

  useEffect(() => {
    return () => {
      assets.roadGeo.dispose();
      assets.roadMat.dispose();
      assets.kGeo.dispose();
      assets.kMat.dispose();
      assets.railGeo.dispose();
      assets.railMat.dispose();
      assets.pGeo.dispose();
      assets.pMat.dispose();
      assets.lpGeo.dispose();
      assets.lpMat.dispose();
      assets.lhGeo.dispose();
      assets.lhMat.dispose();
      assets.lHaloGeo.dispose();
      assets.lHaloMat.dispose();
      assets.skyGeo.dispose();
      assets.skyMat.dispose();
      assets.sprayGeo.dispose();
      assets.sprayMat.dispose();
      assets.streakGeo.dispose();
      assets.streakMat.dispose();
    };
  }, [assets]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const lastTrackGeomRef = useRef({ ready: false, dist: 0, curve: 0, reveal: 0 });
  const lastRailGeomRef = useRef({ ready: false, curve: 0, reveal: 0 });

  useFrame((state) => {
    const root = rootRef.current;
    if (!root) return;

    const reveal = scrollDirector.trackReveal;
    const visible = reveal > 0.002;
    root.visible = visible;
    if (!visible) {
      if (passingAmberLightRef.current) passingAmberLightRef.current.intensity = 0;
      if (passingCoolLightRef.current) passingCoolLightRef.current.intensity = 0;
      return;
    }

    const dist = scrollDirector.trackDistance;
    const speed = scrollDirector.trackSpeed;
    const curve = scrollDirector.trackCurve;
    const t = state.clock.elapsedTime;
    const carX = carLiveTransform.position.x;
    const carZ = carLiveTransform.position.z;

    // 1. Update curving damp wet midnight road shader & sky dome
    assets.roadMat.uniforms.uTrackDist.value = dist;
    assets.roadMat.uniforms.uReveal.value = reveal;
    assets.roadMat.uniforms.uOptics.value = Math.max(0.55, scrollDirector.scrollOptics);
    assets.roadMat.uniforms.uCurve.value = curve;
    assets.roadMat.uniforms.uCarPos.value.set(carX, carZ);
    assets.roadMat.uniforms.uWheelGlowPos.value.set(pccbFloorGlowState.x, pccbFloorGlowState.z);
    assets.roadMat.uniforms.uWheelGlowInt.value = pccbFloorGlowState.intensity;

    assets.skyMat.uniforms.uReveal.value = reveal;
    assets.skyMat.uniforms.uTime.value = t;

    // 2. Update 200 Curving Red-and-White 3D Rumble Kerb Slabs (dirty-checked against dist/curve/reveal)
    const trackGeomDirty =
      !lastTrackGeomRef.current.ready ||
      Math.abs(lastTrackGeomRef.current.dist - dist) > 0.002 ||
      Math.abs(lastTrackGeomRef.current.curve - curve) > 0.0005 ||
      Math.abs(lastTrackGeomRef.current.reveal - reveal) > 0.001;
    if (trackGeomDirty) {
      lastTrackGeomRef.current.ready = true;
      lastTrackGeomRef.current.dist = dist;
      lastTrackGeomRef.current.curve = curve;
      lastTrackGeomRef.current.reveal = reveal;
    }

    const kMesh = kerbMeshRef.current;
    if (kMesh && trackGeomDirty) {
      for (let side = 0; side < 2; side++) {
        const sideSign = side === 0 ? 1 : -1;
        const baseX = sideSign * 5.76;
        const tilt = sideSign * 0.045;
        for (let i = 0; i < KERB_PER_SIDE; i++) {
          const idx = side * KERB_PER_SIDE + i;
          const z = wrapZ(TRACK_Z_MIN + i * KERB_SPACING, dist);
          const bend = trackBendX(z, curve);
          const yaw = Math.atan(trackBendSlope(z, curve));
          dummy.position.set(baseX + bend, 0.015, z);
          dummy.rotation.set(0, yaw, tilt);
          dummy.scale.setScalar(reveal);
          dummy.updateMatrix();
          kMesh.setMatrixAt(idx, dummy.matrix);
        }
      }
      kMesh.instanceMatrix.needsUpdate = true;
    }

    // 3. Update 320 Curving Double-Rail Corrugated Steel Armco Guardrail Panels (depends ONLY on curve & reveal!)
    const railGeomDirty =
      !lastRailGeomRef.current.ready ||
      Math.abs(lastRailGeomRef.current.curve - curve) > 0.0005 ||
      Math.abs(lastRailGeomRef.current.reveal - reveal) > 0.001;
    const rMesh = railMeshRef.current;
    if (rMesh && railGeomDirty) {
      lastRailGeomRef.current.ready = true;
      lastRailGeomRef.current.curve = curve;
      lastRailGeomRef.current.reveal = reveal;
      let idx = 0;
      for (let side = 0; side < 2; side++) {
        const sideSign = side === 0 ? 1 : -1;
        const baseX = sideSign * 8.45;
        for (let tier = 0; tier < 2; tier++) {
          const yPos = tier === 0 ? 0.38 : 0.78;
          for (let i = 0; i < RAIL_SEGS_PER_SIDE; i++) {
            const z = TRACK_Z_MIN + (i + 0.5) * RAIL_SEG_LEN;
            const bend = trackBendX(z, curve);
            const yaw = Math.atan(trackBendSlope(z, curve));
            dummy.position.set(baseX + bend, yPos, z);
            dummy.rotation.set(0, yaw, 0);
            dummy.scale.setScalar(reveal);
            dummy.updateMatrix();
            rMesh.setMatrixAt(idx++, dummy.matrix);
          }
        }
      }
      rMesh.instanceMatrix.needsUpdate = true;
    }

    // 4. Update Curving Armco Stanchion & Catch-Fence Uprights
    const pMesh = postMeshRef.current;
    if (pMesh && trackGeomDirty) {
      for (let side = 0; side < 2; side++) {
        const sideSign = side === 0 ? 1 : -1;
        const baseX = sideSign * 8.65;
        for (let i = 0; i < POST_PER_SIDE; i++) {
          const idx = side * POST_PER_SIDE + i;
          const z = wrapZ(TRACK_Z_MIN + i * POST_SPACING, dist);
          const bend = trackBendX(z, curve);
          dummy.position.set(baseX + bend, 1.12, z);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.setScalar(reveal);
          dummy.updateMatrix();
          pMesh.setMatrixAt(idx, dummy.matrix);
        }
      }
      pMesh.instanceMatrix.needsUpdate = true;
    }

    // 5. Update 22 Curving Trackside Floodlight Masts
    const poleMesh = lampPoleRef.current;
    const headMesh = lampHeadRef.current;
    const haloMesh = lampHaloRef.current;

    let nearestAmberZ = 999;
    let nearestCoolZ = 999;

    for (let side = 0; side < 2; side++) {
      const isOuter = side === 0;
      const baseSx = isOuter ? 9.15 : -9.15;
      const baseHeadX = isOuter ? 8.45 : -8.45;
      const leanZ = isOuter ? 0.09 : -0.09;
      const stagger = isOuter ? 0 : LAMP_SPACING * 0.5;

      for (let i = 0; i < LAMP_PER_SIDE; i++) {
        const idx = side * LAMP_PER_SIDE + i;
        const z = wrapZ(TRACK_Z_MIN + i * LAMP_SPACING + stagger, dist);
        const bend = trackBendX(z, curve);

        if (isOuter && Math.abs(z) < Math.abs(nearestAmberZ)) nearestAmberZ = z;
        if (!isOuter && Math.abs(z) < Math.abs(nearestCoolZ)) nearestCoolZ = z;

        if (poleMesh && trackGeomDirty) {
          dummy.position.set(baseSx + bend, 3.15, z);
          dummy.rotation.set(0, 0, leanZ);
          dummy.scale.setScalar(reveal);
          dummy.updateMatrix();
          poleMesh.setMatrixAt(idx, dummy.matrix);
        }
        if (headMesh && trackGeomDirty) {
          dummy.position.set(baseHeadX + bend, 6.22, z);
          dummy.rotation.set(0, 0, isOuter ? 0.25 : -0.25);
          dummy.scale.setScalar(reveal);
          dummy.updateMatrix();
          headMesh.setMatrixAt(idx, dummy.matrix);
        }
        if (haloMesh) {
          dummy.position.set(baseHeadX + bend, 6.18, z);
          dummy.quaternion.copy(camera.quaternion);
          dummy.scale.setScalar(reveal);
          dummy.updateMatrix();
          haloMesh.setMatrixAt(idx, dummy.matrix);
        }
      }
    }
    if (poleMesh && trackGeomDirty) poleMesh.instanceMatrix.needsUpdate = true;
    if (headMesh && trackGeomDirty) headMesh.instanceMatrix.needsUpdate = true;
    if (haloMesh) haloMesh.instanceMatrix.needsUpdate = true;

    if (passingAmberLightRef.current) {
      passingAmberLightRef.current.position.set(
        5.4 + trackBendX(nearestAmberZ, curve),
        4.6,
        nearestAmberZ
      );
      const proxA = Math.exp(-nearestAmberZ * nearestAmberZ * 0.018);
      passingAmberLightRef.current.intensity = reveal * (1.8 + 4.4 * proxA);
    }
    if (passingCoolLightRef.current) {
      passingCoolLightRef.current.position.set(
        -5.4 + trackBendX(nearestCoolZ, curve),
        4.4,
        nearestCoolZ
      );
      const proxB = Math.exp(-nearestCoolZ * nearestCoolZ * 0.018);
      passingCoolLightRef.current.intensity = reveal * (1.6 + 4.0 * proxB);
    }

    // 6. Car-Tracked Damp Tire-Wake Mist Spray behind Rear Michelin Cup 2 R Tires!
    const sMesh = sprayMeshRef.current;
    if (sMesh) {
      const sAlphaAttr = assets.sprayGeo.getAttribute('aSprayAlpha') as THREE.InstancedBufferAttribute;
      const sprayActive = !reducedMotion && speed > 0.15 && reveal > 0.15;
      sMesh.visible = sprayActive;
      if (sprayActive) {
        for (let k = 0; k < SPRAY_COUNT; k++) {
          const sideSign = k % 2 === 0 ? 1 : -1;
          const r1 = seeded(k * 7.1 + 1.3);
          const r2 = seeded(k * 13.9 + 5.7);
          const phase = ((dist * 0.22 + r1 * 1.0) % 1.0 + 1.0) % 1.0;
          const sz = carZ - 1.48 - phase * 6.8;
          const sx = carX + sideSign * (0.82 + phase * 0.55 + (r2 - 0.5) * 0.28);
          const sy = 0.06 + Math.pow(phase, 0.72) * (0.48 + r2 * 0.36);
          const sc = 0.34 + phase * 1.15;
          const a =
            THREE.MathUtils.smoothstep(phase, 0.0, 0.14) *
            Math.pow(1 - phase, 1.8) *
            0.105 *
            reveal *
            Math.min(1, speed);
          sAlphaAttr.setX(k, a);
          dummy.position.set(sx, sy, sz);
          dummy.quaternion.copy(camera.quaternion);
          dummy.scale.set(sc, sc * 0.72, 1);
          dummy.updateMatrix();
          sMesh.setMatrixAt(k, dummy.matrix);
        }
        sAlphaAttr.needsUpdate = true;
        sMesh.instanceMatrix.needsUpdate = true;
      }
    }

    // 7. 72 High-Velocity Midnight Slipstream Streaks rushing backward at 285 km/h!
    const stMesh = streakMeshRef.current;
    if (stMesh) {
      const stAlphaAttr = assets.streakGeo.getAttribute('aStreakAlpha') as THREE.InstancedBufferAttribute;
      const showStreaks = !reducedMotion && speed > 0.25 && reveal > 0.18;
      stMesh.visible = showStreaks;
      if (showStreaks) {
        const streakSpan = 38.0;
        const speedMul = 0.45 + 0.55 * Math.min(1.4, speed);
        for (let k = 0; k < SPEED_STREAK_COUNT; k++) {
          const r1 = seeded(k * 11.3 + 2.7);
          const r2 = seeded(k * 19.7 + 6.1);
          const r3 = seeded(k * 29.3 + 4.3);
          const rawZ = ((r1 * streakSpan - dist * 1.85) % streakSpan + streakSpan) % streakSpan;
          const sz = rawZ - 16.0;
          // Keep streaks framing the outer peripheral speed tunnel (never stabbing straight into car hood!)
          const sideSign = k % 2 === 0 ? 1 : -1;
          const sx = sideSign * (2.15 + r2 * 5.8) + trackBendX(sz, curve);
          const sy = 0.22 + r3 * 3.1;
          const len = (0.95 + r2 * 2.15) * speedMul;
          const thick = 0.010 + r3 * 0.012;
          const a =
            THREE.MathUtils.smoothstep(sz, -16.0, -9.0) *
            (1 - THREE.MathUtils.smoothstep(sz, 14.0, 22.0)) *
            (0.14 + 0.22 * r1) *
            reveal *
            Math.min(1, speed);

          stAlphaAttr.setX(k, a);
          dummy.position.set(sx, sy, sz);
          dummy.rotation.set(0, Math.PI * 0.5, 0);
          dummy.scale.set(len, thick, 1);
          dummy.updateMatrix();
          stMesh.setMatrixAt(k, dummy.matrix);
        }
        stAlphaAttr.needsUpdate = true;
        stMesh.instanceMatrix.needsUpdate = true;
      }
    }
  });

  return (
    <>
      {/* Keep passing trackside pointLights OUTSIDE the hidden group so NUM_POINT_LIGHTS never changes at runtime (ZERO D3D11 shader recompile freeze!) */}
      <pointLight
        ref={passingAmberLightRef}
        color="#ff9c42"
        intensity={0}
        distance={21}
        decay={2}
        position={[5.4, 4.6, 8]}
      />
      <pointLight
        ref={passingCoolLightRef}
        color="#cbe6ff"
        intensity={0}
        distance={21}
        decay={2}
        position={[-5.4, 4.4, -2]}
      />

      <group ref={rootRef} name="midnight-race-track" visible={false}>
      {/* 360° Atmospheric Midnight Eifel Pine-Mountain Sky Dome */}
      <mesh geometry={assets.skyGeo} material={assets.skyMat} renderOrder={-2} frustumCulled={false} />

      {/* Damp Curving Midnight Race Circuit Tarmac (y = -0.009) */}
      <mesh position={[0, -0.009, 24]} geometry={assets.roadGeo} material={assets.roadMat} receiveShadow />

      {/* 200 Real 3D Curving Crimson-and-White Beveled Motorsport Rumble Kerbs */}
      <instancedMesh
        ref={kerbMeshRef}
        args={[assets.kGeo, assets.kMat, KERB_TOTAL]}
        frustumCulled={false}
      />

      {/* 320 Real 3D Curving Double-Rail Corrugated Steel Armco Guardrails */}
      <instancedMesh
        ref={railMeshRef}
        args={[assets.railGeo, assets.railMat, RAIL_TOTAL]}
        frustumCulled={false}
      />

      {/* Curving Armco & Catch-Fence Uprights */}
      <instancedMesh
        ref={postMeshRef}
        args={[assets.pGeo, assets.pMat, POST_TOTAL]}
        frustumCulled={false}
      />

      {/* 22 Curving Trackside Floodlight Masts, Glowing Luminaires & Volumetric Night Halos */}
      <instancedMesh
        ref={lampPoleRef}
        args={[assets.lpGeo, assets.lpMat, LAMP_TOTAL]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={lampHeadRef}
        args={[assets.lhGeo, assets.lhMat, LAMP_TOTAL]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={lampHaloRef}
        args={[assets.lHaloGeo, assets.lHaloMat, LAMP_TOTAL]}
        frustumCulled={false}
        renderOrder={5}
      />

      {/* Car-Tracked Damp Rear Tire-Wake Mist Spray */}
      <instancedMesh
        ref={sprayMeshRef}
        args={[assets.sprayGeo, assets.sprayMat, SPRAY_COUNT]}
        visible={false}
        frustumCulled={false}
        renderOrder={6}
      />

      {/* 72 High-Speed Midnight Slipstream Light Streaks */}
      <instancedMesh
        ref={streakMeshRef}
        args={[assets.streakGeo, assets.streakMat, SPEED_STREAK_COUNT]}
        visible={false}
        frustumCulled={false}
        renderOrder={7}
      />
      </group>
    </>
  );
}
