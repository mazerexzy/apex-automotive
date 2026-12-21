import { useContext, useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as T from 'three';
import { scrollDirector } from '../animations/scrollDirector';
import { approach, mechanism } from '../animations/story';
import { CellPalette } from './CellPalette';

/**
 * Ray-Marched 3D Volumetric Showroom Atmosphere + Subtle PDLS+ Headlight Scatter Cones:
 * - True 22-step blue-noise-jittered ray marching inside the cylindrical showroom volume
 * - Animated 3D turbulent studio micro-mist (wispy low floor haze + velvety overhead veil)
 * - Physical Henyey-Greenstein scattering from:
 *   1. Overhead recessed circular ceiling ring (soft velvety downward volumetric curtain!)
 *   2. Twin asymmetric floor-wall coves (dynamically tinted by active CellPalette accent)
 * - Analytical volumetric shadow casting by the Porsche chassis ellipsoid (real soft shadow shafts)
 * - Ultra-delicate depth-tested volumetric scatter cones grazing the dark air ahead of the PDLS+ headlamps
 */
export function VolumetricAtmosphere({
  cover,
  reducedMotion,
  enabled,
}: {
  cover: boolean;
  reducedMotion: boolean;
  enabled: boolean;
}) {
  const palette = useContext(CellPalette);
  const { size } = useThree();
  const volMeshRef = useRef<T.Mesh>(null);
  const coneLeftRef = useRef<T.Mesh>(null);
  const coneRightRef = useRef<T.Mesh>(null);
  const isPortrait = size.width / Math.max(1, size.height) < 0.85;
  const baseRingY = isPortrait ? 3.55 : 2.4;
  const ringRadius = isPortrait ? 6.2 : 3.6;
  const ringOffsetX = isPortrait ? 0.0 : 0.2;
  const ringOffsetZ = isPortrait ? 0.0 : -1.8;

  const assets = useMemo(() => {
    // 1. Showroom bounding volumetric cylinder (BackSide, depthTest=true so car cleanly occludes far volume!)
    const volGeo = new T.CylinderGeometry(10.42, 10.42, 3.72, 64, 1, false);
    volGeo.translate(0, 1.86, 0);

    const volMat = new T.ShaderMaterial({
      side: T.BackSide,
      transparent: true,
      depthTest: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uAccent: palette.accent,
        uRingCenter: { value: new T.Vector3(ringOffsetX, baseRingY, ringOffsetZ) },
        uRingRadius: { value: ringRadius },
        uRingColor: { value: new T.Color('#fff5e6') },
        uCoveColor: { value: new T.Color('#1f6bff') },
        uCoveMix: { value: 0 },
        uStrength: { value: 1.0 },
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uAccent;
        uniform vec3 uRingCenter;
        uniform float uRingRadius;
        uniform vec3 uRingColor;
        uniform vec3 uCoveColor;
        uniform float uCoveMix;
        uniform float uStrength;
        varying vec3 vWorldPos;

        // Fast smooth 3D gradient-free value noise for slow wispy studio mist
        float hash31(vec3 p) {
          p = fract(p * vec3(0.1031, 0.1030, 0.0973));
          p += dot(p, p.yxz + 33.33);
          return fract((p.x + p.y) * p.z);
        }

        float noise3D(vec3 p) {
          vec3 i = floor(p);
          vec3 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);

          float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
          float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
          float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
          float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
          float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
          float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
          float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
          float n111 = hash31(i + vec3(1.0, 1.0, 1.0));

          float nx00 = mix(n000, n100, f.x);
          float nx10 = mix(n010, n110, f.x);
          float nx01 = mix(n001, n101, f.x);
          float nx11 = mix(n011, n111, f.x);
          float nxy0 = mix(nx00, nx10, f.y);
          float nxy1 = mix(nx01, nx11, f.y);
          return mix(nxy0, nxy1, f.z);
        }

        // 2-octave organic drifting studio mist wisps (tactile, wispy air — never flat uniform grey!)
        float mistDensity(vec3 p, float t) {
          vec3 wind = vec3(t * 0.045, t * 0.015, -t * 0.032);
          float n1 = noise3D(p * 0.36 + wind);
          float n2 = noise3D(p * 0.85 - wind * 0.65);
          float wisp = 0.45 + 0.95 * pow(n1 * 0.65 + n2 * 0.35, 1.2);

          // Slightly richer wispy low mist hugging the concrete floor + soft veil beneath the ceiling cove
          float lowHaze = exp(-max(0.0, p.y) * 1.02) * 0.95;
          float ceilHaze = exp(-pow((p.y - (uRingCenter.y - 0.6)) * 0.78, 2.0)) * 0.72;
          float radialKeep = 1.0 - smoothstep(8.4, 10.4, length(p.xz));
          return wisp * (0.28 + lowHaze + ceilHaze) * radialKeep;
        }

        // Henyey-Greenstein forward scattering phase
        float hgPhase(float cosTheta, float g) {
          float g2 = g * g;
          return (1.0 - g2) / (4.0 * 3.14159265 * pow(max(0.12, 1.0 + g2 - 2.0 * g * cosTheta), 1.5));
        }

        // Analytical soft volumetric shadow cast by Porsche chassis ellipsoid from overhead light
        float carShadowMask(vec3 p) {
          // Soft shadow cone directly underneath & behind car body relative to overhead ring
          vec3 d = (p - vec3(0.0, 0.54, 0.0)) / vec3(1.12, 0.62, 2.35);
          float inside = 1.0 - smoothstep(0.85, 1.35, length(d));
          // Downward shadow footprint below car silhouette
          float underFoot = (1.0 - smoothstep(0.75, 1.35, length(vec2(p.x / 1.05, p.z / 2.2))))
            * (1.0 - smoothstep(0.0, 0.95, p.y));
          return 1.0 - clamp(max(inside * 0.85, underFoot * 0.7), 0.0, 0.88);
        }

        void main() {
          vec3 ro = cameraPosition;
          vec3 toEnd = vWorldPos - ro;
          float maxDist = min(length(toEnd), 18.5);
          vec3 rd = toEnd / max(0.0001, length(toEnd));

          // Interleaved gradient blue-noise jitter eliminates any ray-marching slice banding!
          float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));

          const int STEPS = 14;
          float tStart = 1.4;
          float span = max(0.1, maxDist - tStart);
          float dt = span / float(STEPS);

          vec3 accum = vec3(0.0);

          // World positions of twin asymmetric cove scattering sources
          vec3 rightCove = vec3(-3.3, 0.35, -9.2);
          vec3 leftCove  = vec3(-7.6, 0.25, -6.0);

          for (int i = 0; i < STEPS; i++) {
            float t = tStart + (float(i) + jitter) * dt;
            vec3 p = ro + rd * t;

            // Skip steps above ceiling slab or below concrete floor
            if (p.y < 0.02 || p.y > 3.65) continue;

            float dens = mistDensity(p, uTime);
            float shadow = carShadowMask(p);

            // 1. Overhead Recessed Circular Ceiling Ring Volumetric Curtain
            vec2 toP = p.xz - uRingCenter.xz;
            float rLen = max(0.001, length(toP));
            vec2 closestXZ = uRingCenter.xz + (toP / rLen) * uRingRadius;
            vec3 ringPt = vec3(closestXZ.x, uRingCenter.y, closestXZ.y);
            vec3 Lring = p - ringPt;
            float dRing = length(Lring);
            vec3 LringDir = Lring / max(0.01, dRing);

            // Downward light curtain tightly focused beneath recessed ceiling cove in central studio air
            // Leaves far-left & far-right corners pure obsidian while creating the exact velvety top mist of reference!
            float downMask = smoothstep(-0.04, 0.56, -LringDir.y) * smoothstep(uRingCenter.y + 0.02, uRingCenter.y - 0.14, p.y);
            float centerCurtain = exp(-dot(p.xz - vec2(0.0, -3.2), p.xz - vec2(0.0, -3.2)) * 0.036);
            float ringPhase = 0.35 + 0.95 * hgPhase(dot(rd, -LringDir), 0.54);
            float ringFalloff = (downMask * centerCurtain) / (1.0 + dRing * dRing * 0.62);
            vec3 ringFog = uRingColor * ringFalloff * ringPhase * 0.0115;

            // 2. Twin Asymmetric Floor-Wall Cove Volumetric Bloom (morphs smoothly per scroll scene!)
            vec3 Lrc = p - rightCove;
            float dRC = length(Lrc);
            float rcPhase = 0.35 + 1.05 * hgPhase(dot(rd, -Lrc / max(0.01, dRC)), 0.58);
            float rcAtten = exp(-max(0.0, p.y) * 0.92) / (1.0 + dRC * dRC * 0.16);

            vec3 Llc = p - leftCove;
            float dLC = length(Llc);
            float lcPhase = 0.35 + 0.90 * hgPhase(dot(rd, -Llc / max(0.01, dLC)), 0.52);
            float lcAtten = exp(-max(0.0, p.y) * 1.45) / (1.0 + dLC * dLC * 0.24);

            vec3 activeCoveCol = mix(uAccent, uCoveColor, uCoveMix);
            vec3 coveFog = activeCoveCol * (rcAtten * rcPhase * 0.0145 + lcAtten * lcPhase * 0.0072);

            accum += (ringFog * shadow + coveFog * (0.45 + 0.55 * shadow)) * dens * dt;
          }

          // Restrained cinema-grade volumetric mist (subtle tactile depth, NEVER milky!)
          vec3 finalMist = accum * uStrength;
          gl_FragColor = vec4(finalMist, 1.0);
        }
      `,
    });

    // 2. Ultra-delicate PDLS+ Headlight & DRL Forward Volumetric Scatter Cones
    //    Pointing forward (+Z) and gently downward from each Porsche headlamp into the dark studio air
    const coneGeo = new T.ConeGeometry(0.68, 2.75, 28, 1, true);
    // Align cone tip at local origin (0,0,0) and expand forward along +Z
    coneGeo.translate(0, -1.375, 0);
    coneGeo.rotateX(-Math.PI / 2);

    const coneMat = new T.ShaderMaterial({
      transparent: true,
      depthTest: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 1.0 },
      },
      vertexShader: `
        varying vec3 vNormalView;
        varying vec3 vViewDir;
        varying vec3 vLocalPos;
        varying vec3 vWorldPos;
        void main() {
          vLocalPos = position;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vec4 mv = viewMatrix * wp;
          vNormalView = normalize(normalMatrix * normal);
          vViewDir = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uOpacity;
        varying vec3 vNormalView;
        varying vec3 vViewDir;
        varying vec3 vLocalPos;
        varying vec3 vWorldPos;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float vNoise(vec2 p) {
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
          // Axial fraction from headlamp lens (0.0) to far fade (1.0)
          float zFrac = clamp(vLocalPos.z / 2.75, 0.0, 1.0);
          // Smooth tip fade right at lens + soft long exponential tail
          float axial = smoothstep(0.0, 0.12, zFrac) * pow(1.0 - zFrac, 2.35);
          // Soft silhouette Fresnel so cone edges NEVER show a hard geometric border
          float edgeSoft = pow(abs(dot(normalize(vNormalView), normalize(vViewDir))), 2.1);
          // Wispy slow-drifting dust/mist modulation inside the beam
          float wisp = 0.65 + 0.55 * vNoise(vWorldPos.xz * 1.45 + vec2(uTime * 0.09, -uTime * 0.06));
          // Clip cleanly above concrete floor
          float floorFade = smoothstep(0.0, 0.16, vWorldPos.y);

          float intensity = axial * edgeSoft * wisp * floorFade * uOpacity * 0.088;
          vec3 beamCol = vec3(0.90, 0.95, 1.0) * intensity;
          gl_FragColor = vec4(beamCol, 1.0);
        }
      `,
    });

    return { volGeo, volMat, coneGeo, coneMat };
  }, [palette.accent, baseRingY, ringRadius, ringOffsetX, ringOffsetZ]);

  useEffect(() => {
    return () => {
      assets.volGeo.dispose();
      assets.volMat.dispose();
      assets.coneGeo.dispose();
      assets.coneMat.dispose();
    };
  }, [assets]);

  useFrame((state) => {
    const p = approach.current;
    const { ignition } = mechanism(p);

    // Fade cylindrical showroom mist cleanly away as the studio room shatters open onto the night circuit!
    const roomMistKeep = 1.0 - T.MathUtils.smoothstep(scrollDirector.studioBreakup, 0.04, 0.52);
    const volStrength = (cover ? 1.0 : 0.72) * roomMistKeep;

    if (volMeshRef.current) {
      volMeshRef.current.visible = volStrength > 0.004;
    }
    assets.volMat.uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;
    assets.volMat.uniforms.uRingCenter.value.set(ringOffsetX, baseRingY, ringOffsetZ);
    assets.volMat.uniforms.uRingRadius.value = ringRadius;
    assets.volMat.uniforms.uRingColor.value.copy(scrollDirector.ringColor);
    assets.volMat.uniforms.uCoveMix.value = 0;
    assets.volMat.uniforms.uStrength.value = volStrength;

    const coneCabinFade = 1.0 - T.MathUtils.smoothstep(scrollDirector.cabinFocus, 0.04, 0.36);
    const coneOp = (
      cover
        ? ignition * (1.0 + scrollDirector.scrollOptics * 1.35)
        : 0.65 + scrollDirector.scrollOptics * 0.85
    ) * coneCabinFade;
    assets.coneMat.uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;
    assets.coneMat.uniforms.uOpacity.value = coneOp;
    if (coneLeftRef.current) coneLeftRef.current.visible = coneOp > 0.005;
    if (coneRightRef.current) coneRightRef.current.visible = coneOp > 0.005;
  });

  if (!enabled) return null;

  return (
    <group name="volumetric-showroom-atmosphere">
      {/* 20-step ray-marched volumetric mist reacting to overhead ceiling ring & warm floor coves */}
      <mesh ref={volMeshRef} geometry={assets.volGeo} material={assets.volMat} renderOrder={4} frustumCulled={false} />

      {/* Whisper-subtle forward volumetric light scatter ahead of left & right PDLS+ headlamps */}
      <mesh
        ref={coneLeftRef}
        geometry={assets.coneGeo}
        material={assets.coneMat}
        position={[0.7, 0.76, 1.66]}
        rotation={[0.16, 0.04, 0]}
        renderOrder={5}
      />
      <mesh
        ref={coneRightRef}
        geometry={assets.coneGeo}
        material={assets.coneMat}
        position={[-0.7, 0.76, 1.66]}
        rotation={[0.16, -0.04, 0]}
        renderOrder={5}
      />
    </group>
  );
}
