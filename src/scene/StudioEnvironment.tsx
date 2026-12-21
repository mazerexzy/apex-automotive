import { Suspense, useContext, useEffect, useRef, useState } from 'react';
import { useTexture } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { seismicState } from '../animations/impactBus';
import { scrollDirector } from '../animations/scrollDirector';
import { approach, mechanism } from '../animations/story';
import { assetUrl } from '../config/assetUrl';
import type { StudioQualityProfile } from '../config/quality';
import {
  createProceduralAutomotiveTextures,
  type ProceduralAutomotiveTextures,
} from '../materials/automotiveTextures';
import { createStudioDustMaterial } from '../shaders/studioDustShader';
import { AssemblyShadows } from './AssemblyShadows';
import { CellPalette } from './CellPalette';
import { EngineeringDial } from './EngineeringDial';

interface StudioEnvironmentProps {
  cover: boolean;
  quality: StudioQualityProfile;
  vehicleReady: boolean;
  explodeProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

interface EnvironmentGpuResources {
  textures: ProceduralAutomotiveTextures;
  dustMaterial: THREE.ShaderMaterial;
  dustGeometry: THREE.BufferGeometry;
}

function buildDustGeometry(count: number): THREE.BufferGeometry {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const phases = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const seedA = Math.sin(i * 12.9898 + 1.1) * 43758.5453;
    const seedB = Math.sin(i * 78.233 + 2.3) * 43758.5453;
    const seedC = Math.sin(i * 39.425 + 3.7) * 43758.5453;
    const seedD = Math.sin(i * 91.117 + 5.1) * 43758.5453;
    const rx = seedA - Math.floor(seedA);
    const ry = seedB - Math.floor(seedB);
    const rz = seedC - Math.floor(seedC);
    const rs = seedD - Math.floor(seedD);

    // Distribute motes naturally across key architectural light zones:
    // 50% under/around overhead ceiling ring, 30% in rear cove light volume, 20% ahead of headlamps
    if (i < count * 0.5) {
      const ang = rx * Math.PI * 2;
      const rad = 1.2 + Math.sqrt(rz) * 4.8;
      positions[i * 3] = 0.2 + Math.cos(ang) * rad;
      positions[i * 3 + 1] = 0.25 + ry * 2.35;
      positions[i * 3 + 2] = -1.1 + Math.sin(ang) * rad;
    } else if (i < count * 0.8) {
      positions[i * 3] = -6.8 + rx * 8.2;
      positions[i * 3 + 1] = 0.16 + ry * 2.1;
      positions[i * 3 + 2] = -8.6 + rz * 6.8;
    } else {
      // Headlight & front studio air zone
      positions[i * 3] = -2.4 + rx * 4.8;
      positions[i * 3 + 1] = 0.14 + ry * 1.45;
      positions[i * 3 + 2] = 1.6 + rz * 3.8;
    }

    scales[i] = 0.55 + rs * 1.05;
    phases[i] = rx * Math.PI * 2;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
  return geometry;
}

/**
 * Real Blender Cycles ray-traced 2K floor contact & soft-penumbra shadow map
 * matching the exact Porsche 911 GT3 RS footprint (4 tires + splitter + body).
 */
function CyclesFloorShadow({
  cover,
  explodeProgressRef,
}: {
  cover: boolean;
  explodeProgressRef: React.MutableRefObject<number>;
}) {
  const shadowTex = useTexture(assetUrl('/hall/porsche_cycles_shadow.png'));
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);

  useEffect(() => {
    shadowTex.colorSpace = THREE.SRGBColorSpace;
    shadowTex.anisotropy = 4;
    shadowTex.needsUpdate = true;
  }, [shadowTex]);

  useFrame(() => {
    if (!matRef.current || !meshRef.current) return;
    const lift = cover ? mechanism(approach.current).lift : explodeProgressRef.current;
    // Fade studio concrete shadow cleanly away during track run & restore identically on Studio Return!
    const hideBlend = Math.max(
      scrollDirector.trackReveal,
      scrollDirector.studioBreakup
    );
    const trackFade = 1.0 - THREE.MathUtils.smoothstep(hideBlend, 0.05, 0.72);
    const targetOpacity = THREE.MathUtils.lerp(0.99, 0.16, lift) * trackFade;
    meshRef.current.visible = targetOpacity > 0.01;
    if (Math.abs(matRef.current.opacity - targetOpacity) > 0.002) {
      matRef.current.opacity = targetOpacity;
    }
  });

  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, 0.002, 0]}
      renderOrder={2}
    >
      <planeGeometry args={[7.4, 7.4]} />
      <meshBasicMaterial
        ref={matRef}
        map={shadowTex}
        transparent
        opacity={0.96}
        depthWrite={false}
        fog={false}
      />
    </mesh>
  );
}

/**
 * Architectural automotive gallery environment:
 * - Real Blender Cycles ray-traced floor shadow map grounded at y = 0.002
 * - Dynamic wheel-track AssemblyShadows during scroll-assembly lift
 * - Engineering floor dial & subtle air dust strictly outside the calm Hero cover
 */
export function StudioEnvironment({
  cover,
  quality,
  vehicleReady,
  explodeProgressRef,
  pointerRef,
  reducedMotion,
}: StudioEnvironmentProps) {
  const { gl, size } = useThree();
  const palette = useContext(CellPalette);
  const [resources, setResources] = useState<EnvironmentGpuResources | null>(null);
  const isPortrait = size.width / Math.max(1, size.height) < 0.85;
  const baseRingY = isPortrait ? 3.55 : 2.4;

  useEffect(() => {
    const next: EnvironmentGpuResources = {
      textures: createProceduralAutomotiveTextures(),
      dustMaterial: createStudioDustMaterial(gl.getPixelRatio(), palette.accent),
      dustGeometry: buildDustGeometry(quality.dustParticleCount),
    };
    setResources(next);

    return () => {
      next.textures.dispose();
      next.dustMaterial.dispose();
      next.dustGeometry.dispose();
    };
  }, [gl, quality.dustParticleCount, palette.accent]);

  useFrame((state) => {
    if (!resources) return;
    const p = approach.current;
    const { ignition } = mechanism(p);

    resources.dustMaterial.uniforms.uRingY.value = baseRingY;
    resources.dustMaterial.uniforms.uIgnition.value = cover
      ? Math.max(ignition, scrollDirector.scrollOptics)
      : 1.0;
    resources.dustMaterial.uniforms.uShockOrigin.value.set(seismicState.hitX, 0.12, seismicState.hitZ);
    resources.dustMaterial.uniforms.uShockEnergy.value = reducedMotion ? 0 : seismicState.shockEnergy;
    resources.dustMaterial.uniforms.uWindPhase.value = reducedMotion ? 0 : scrollDirector.trackDistance * 0.42;
    resources.dustMaterial.uniforms.uWindStrength.value = reducedMotion ? 0 : Math.min(1.0, scrollDirector.trackSpeed * 0.85);
    if (!reducedMotion) {
      resources.dustMaterial.uniforms.uTime.value = state.clock.elapsedTime;
      resources.dustMaterial.uniforms.uPointer.value.set(pointerRef.current.x, pointerRef.current.y);
    }
  });

  return (
    <group name="studio-environment">
      {cover && <AssemblyShadows />}
      {!cover && <EngineeringDial progress={explodeProgressRef} />}

      {/* Blender Cycles 2K Ray-Traced Floor Shadow (preloaded inside preloader, visible once vehicle mounts) */}
      <Suspense fallback={null}>
        <group visible={vehicleReady}>
          <CyclesFloorShadow cover={cover} explodeProgressRef={explodeProgressRef} />
        </group>
      </Suspense>

      {/* Physically light-reactive airborne studio dust motes (catch overhead ring, warm coves & PDLS+ headlights) */}
      {quality.dustParticleCount > 0 && resources && (
        <points
          geometry={resources.dustGeometry}
          material={resources.dustMaterial}
          renderOrder={6}
          frustumCulled={false}
        />
      )}
    </group>
  );
}
