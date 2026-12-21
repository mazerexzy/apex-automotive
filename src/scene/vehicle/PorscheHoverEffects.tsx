import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { hoverState } from '../../animations/hoverBus';
import { carLiveTransform, scrollDirector } from '../../animations/scrollDirector';
import type { PorscheHoverActuatorRig } from './porscheHoverActuator';

const MAX_BRAKE_EMBERS = 32;

interface BrakeEmber {
  active: boolean;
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

function seeded(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

/** Shared live molten wheel-well glow coordinates consumed cleanly by TestFloor.tsx */
export const pccbFloorGlowState = {
  intensity: 0,
  x: 0.84,
  z: 1.17,
};

interface PorscheHoverEffectsProps {
  actuatorRef: React.MutableRefObject<PorscheHoverActuatorRig | null>;
  groundingOffset: [number, number, number];
  active: boolean;
}

/**
 * Localized studio lighting & optical micro-effects for Porsche 911 GT3 RS precision hover:
 * 1. Dynamic Molten Wheel-Well PointLight + 32 ultra-fine glowing brake-dust ember motes
 *    inside the exposed PCCB rotor arch gap
 * 2. Cool Titanium-White Front Under-Hood Precision Rim Light + recessed bay bounce glow
 * 3. Moody Warm Motorsport Amber-Red Cockpit PointLight spilling through popped frameless door
 * 4. Flat-Six Molten-Amber Slatted Engine Louver Heat Core + Rear Engine-Bay PointLight
 * 5. Feathered Volumetric PDLS+ Matrix Headlight Beams emerging from both crystal lenses
 */
export function PorscheHoverEffects({
  actuatorRef,
  groundingOffset,
  active,
}: PorscheHoverEffectsProps) {
  const { camera } = useThree();

  const wheelLightRef = useRef<THREE.PointLight>(null);
  const auxHoverLightRef = useRef<THREE.PointLight>(null);
  const embersRef = useRef<THREE.InstancedMesh>(null);
  const engineCoreMeshRef = useRef<THREE.Mesh>(null);
  const beamLeftRef = useRef<THREE.Mesh>(null);
  const beamRightRef = useRef<THREE.Mesh>(null);
  const lastHotCornerRef = useRef(-1);

  const emberPoolRef = useRef<BrakeEmber[]>(
    Array.from({ length: MAX_BRAKE_EMBERS }, (_, i) => ({
      active: false,
      x: 0,
      y: -10,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      age: 0,
      life: 0.6,
      size: 0.01,
      seed: seeded(i * 19.3 + 5.7),
    }))
  );
  const emberSpawnAccumRef = useRef(0);
  const emberCursorRef = useRef(0);

  // 1. Molten Brake-Dust Ember Instanced Geometry & HDR Radial Shader
  const { emberGeo, emberMat } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(1, 1);
    const alphas = new Float32Array(MAX_BRAKE_EMBERS);
    geo.setAttribute('aEmberAlpha', new THREE.InstancedBufferAttribute(alphas, 1));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute float aEmberAlpha;
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          vUv = uv;
          vAlpha = aEmberAlpha;
          vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          if (vAlpha <= 0.002) discard;
          float d = length((vUv - 0.5) * 2.0);
          if (d > 1.0) discard;
          float core = exp(-d * d * 11.5);
          float halo = pow(max(0.0, 1.0 - d), 2.5);
          vec3 col = mix(vec3(2.2, 0.28, 0.025), vec3(4.8, 1.85, 0.42), core);
          float a = clamp((core * 1.15 + halo * 0.45) * vAlpha, 0.0, 1.0);
          gl_FragColor = vec4(col * a, a);
        }
      `,
    });

    return { emberGeo: geo, emberMat: mat };
  }, []);

  // 2. Flat-Six Molten-Amber Rear Engine Louver Heat Core Shader (beneath raised Aero_Engine_Fans_Carbon)
  const { engineCoreGeo, engineCoreMat } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(0.84, 0.20, 1, 1);
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uEnergy: { value: 0 },
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uEnergy;
        uniform float uTime;
        void main() {
          if (uEnergy <= 0.002) discard;
          // Recessed twin-bank longitudinal motorsport heat louver slats matching concept bottom-left!
          float xCentered = (vUv.x - 0.5) * 2.0;
          float yCentered = (vUv.y - 0.5) * 2.0;

          float edgeMask = (1.0 - smoothstep(0.68, 1.0, abs(xCentered)))
                         * (1.0 - smoothstep(0.55, 1.0, abs(yCentered)));

          // Crisp twin hot louver banks around center spine (3 blazing central slots + dimmer outer gills)
          float centerBank = exp(-pow(xCentered / 0.34, 2.0));
          float outerGills = exp(-pow((abs(xCentered) - 0.56) / 0.24, 2.0)) * 0.42;
          float bankMask = clamp(centerBank + outerGills, 0.0, 1.0);

          // Razor-sharp slatted longitudinal exhaust/intake ribs
          float slatPhase = abs(sin((xCentered * 9.5 + 0.5) * 3.14159265));
          float ribCore = pow(smoothstep(0.45, 0.96, slatPhase), 2.2);
          float ribHalo = smoothstep(0.15, 0.85, slatPhase) * 0.45;

          float pulse = 0.93 + 0.07 * sin(uTime * 3.8 + xCentered * 6.0);
          float heat = edgeMask * bankMask * (ribCore * 1.15 + ribHalo * 0.45) * uEnergy * pulse;

          vec3 deepEmber = vec3(1.45, 0.14, 0.015);
          vec3 moltenSlot = vec3(3.15, 0.72, 0.09);
          vec3 col = mix(deepEmber, moltenSlot, smoothstep(0.28, 0.92, ribCore * bankMask));
          float a = clamp(heat, 0.0, 1.0);
          gl_FragColor = vec4(col * a, a);
        }
      `,
    });
    return { engineCoreGeo: geo, engineCoreMat: mat };
  }, []);

  // 3. Feathered Volumetric PDLS+ Matrix Headlight Cone Geometry & Shader
  const { beamGeo, beamMat } = useMemo(() => {
    // Open-ended frustum cone oriented along +Z (origin at headlamp lens, widening forward!)
    const len = 3.15;
    const geo = new THREE.CylinderGeometry(0.07, 0.74, len, 28, 1, true);
    geo.translate(0, -len * 0.5, 0);
    geo.rotateX(-Math.PI * 0.5);

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.FrontSide,
      uniforms: {
        uEnergy: { value: 0 },
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormalV = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        uniform float uEnergy;
        uniform float uTime;
        void main() {
          if (uEnergy <= 0.002) discard;
          // vUv.y = 1 at lens origin, 0 at far end of beam
          float along = 1.0 - vUv.y;
          float nearFade = smoothstep(0.0, 0.08, along);
          float farFade = pow(max(0.0, 1.0 - along), 1.65);
          // Smooth grazing edge falloff eliminates any polygonal silhouette!
          float ndv = abs(dot(normalize(vNormalV), normalize(vViewDir)));
          float edgeSoft = pow(smoothstep(0.06, 0.84, ndv), 1.9);
          float dustBreath = 0.92 + 0.08 * sin(along * 11.0 - uTime * 0.9 + vUv.x * 12.56);
          float alpha = nearFade * farFade * edgeSoft * dustBreath * uEnergy * 0.135;
          vec3 col = vec3(0.94, 0.97, 1.0) * 1.42;
          gl_FragColor = vec4(col * alpha, alpha);
        }
      `,
    });

    return { beamGeo: geo, beamMat: mat };
  }, []);

  useEffect(() => {
    const meshes = [
      embersRef.current,
      engineCoreMeshRef.current,
      beamLeftRef.current,
      beamRightRef.current,
    ];
    for (const m of meshes) {
      if (m) m.userData.ignoreHoverRaycast = true;
    }
  }, []);

  useEffect(() => {
    return () => {
      pccbFloorGlowState.intensity = 0;
      emberGeo.dispose();
      emberMat.dispose();
      engineCoreGeo.dispose();
      engineCoreMat.dispose();
      beamGeo.dispose();
      beamMat.dispose();
    };
  }, [
    emberGeo,
    emberMat,
    engineCoreGeo,
    engineCoreMat,
    beamGeo,
    beamMat,
  ]);

  const dummyObj = useMemo(() => new THREE.Object3D(), []);
  const tmpLightTarget = useMemo(() => new THREE.Vector3(), []);
  const tmpLocalHot = useMemo(() => new THREE.Vector3(), []);
  const tmpInvMat = useMemo(() => new THREE.Matrix4(), []);
  const gx = groundingOffset[0];
  const gy = groundingOffset[1];
  const gz = groundingOffset[2];

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const actuator = actuatorRef.current;

    if (!active || !actuator) {
      if (wheelLightRef.current) wheelLightRef.current.intensity = 0;
      if (auxHoverLightRef.current) auxHoverLightRef.current.intensity = 0;
      if (embersRef.current) embersRef.current.visible = false;
      if (engineCoreMeshRef.current) engineCoreMeshRef.current.visible = false;
      if (beamLeftRef.current) beamLeftRef.current.visible = false;
      if (beamRightRef.current) beamRightRef.current.visible = false;
      pccbFloorGlowState.intensity = 0;
      return;
    }

    const wh = actuator.wheelHeat;
    const wheelHeats = [wh.x, wh.y, wh.z, wh.w];
    let maxWheelHeat = 0;
    let hotCorner = 0;
    for (let c = 0; c < 4; c++) {
      if (wheelHeats[c] > maxWheelHeat) {
        maxWheelHeat = wheelHeats[c];
        hotCorner = c;
      }
    }

    const hoodDisp = Math.max(0, actuator.springs.hood.value);
    const doorLDisp = Math.max(0, actuator.springs['door-l'].value);
    const doorRDisp = Math.max(0, actuator.springs['door-r'].value);
    const maxDoorDisp = Math.max(doorLDisp, doorRDisp);
    const drsDisp = Math.max(0, actuator.springs['drs-engine'].value, scrollDirector.scrollEngineGlow);
    // Keep misty volumetric headlight beams active on exterior track, fading cleanly out inside Cockpit!
    const cabinBeamFade = 1 - THREE.MathUtils.smoothstep(scrollDirector.cabinFocus, 0.04, 0.36);
    const opticsE = Math.max(0, hoverState.carOpticsEnergy, scrollDirector.scrollOptics) * cabinBeamFade;

    // 1. Tightly-scoped Molten Orange Wheel-Well PointLight (converted cleanly into car-mount local space!)
    const hotCenterWorld = actuator.discCentersWorld[hotCorner];
    const hotSide = hotCorner === 0 || hotCorner === 2 ? 1 : -1;
    tmpInvMat.copy(carLiveTransform.matrixWorld).invert();
    const hotCenter = tmpLocalHot.copy(hotCenterWorld).applyMatrix4(tmpInvMat);

    if (wheelLightRef.current) {
      if (maxWheelHeat > 0.005) {
        tmpLightTarget.set(
          hotCenter.x + hotSide * 0.07,
          Math.max(0.24, hotCenter.y + 0.01),
          hotCenter.z + (hotCorner < 2 ? 0.02 : -0.02)
        );
        // Snap immediately when switching wheel corners or waking up so light NEVER sweeps across Chalk doors!
        if (lastHotCornerRef.current !== hotCorner || wheelLightRef.current.intensity < 0.05) {
          wheelLightRef.current.position.copy(tmpLightTarget);
          lastHotCornerRef.current = hotCorner;
        } else {
          wheelLightRef.current.position.lerp(tmpLightTarget, 1 - Math.exp(-dt * 24));
        }
        wheelLightRef.current.intensity = maxWheelHeat * 0.62;
      } else {
        wheelLightRef.current.intensity = THREE.MathUtils.damp(
          wheelLightRef.current.intensity,
          0,
          12,
          dt
        );
      }
    }
    pccbFloorGlowState.intensity = maxWheelHeat;
    pccbFloorGlowState.x = hotCenterWorld.x + hotSide * 0.14;
    pccbFloorGlowState.z = hotCenterWorld.z;

    // 2. Pinpoint Molten Brake-Dust Embers inside the exposed hot wheel arch
    const embersMesh = embersRef.current;
    if (embersMesh) {
      const alphaAttr = emberGeo.getAttribute('aEmberAlpha') as THREE.InstancedBufferAttribute;
      const qaDeterministic =
        hoverState.qaOverrideActive &&
        (hoverState.carZone === 'wheel-front-l' ||
          hoverState.carZone === 'wheel-front-r' ||
          hoverState.carZone === 'wheel-rear-l' ||
          hoverState.carZone === 'wheel-rear-r');

      if (qaDeterministic && maxWheelHeat > 0.05) {
        const count = 15;
        for (let k = 0; k < MAX_BRAKE_EMBERS; k++) {
          if (k >= count) {
            alphaAttr.setX(k, 0);
            dummyObj.position.set(0, -10, 0);
            dummyObj.scale.setScalar(0.0001);
            dummyObj.updateMatrix();
            embersMesh.setMatrixAt(k, dummyObj.matrix);
            continue;
          }
          const r1 = seeded(k * 9.7 + 1.3);
          const r2 = seeded(k * 15.1 + 4.7);
          const r3 = seeded(k * 23.3 + 8.9);
          // Bias embers along the visible front & lower arch crescent of the glowing rotor
          const ang = -1.75 + r1 * 3.8;
          const rad = 0.145 + r2 * 0.135;
          const ex = hotCenter.x + hotSide * (0.04 + r3 * 0.18);
          const ey = Math.max(0.05, hotCenter.y + Math.sin(ang) * rad - r3 * 0.05);
          const ez = hotCenter.z + Math.cos(ang) * rad;
          const sc = 0.0095 + r1 * 0.0105;
          alphaAttr.setX(k, (0.58 + 0.42 * (1 - r2)) * maxWheelHeat);
          dummyObj.position.set(ex, ey, ez);
          dummyObj.quaternion.copy(camera.quaternion);
          dummyObj.scale.set(sc, sc, 1);
          dummyObj.updateMatrix();
          embersMesh.setMatrixAt(k, dummyObj.matrix);
        }
        embersMesh.visible = true;
        alphaAttr.needsUpdate = true;
        embersMesh.instanceMatrix.needsUpdate = true;
      } else {
        const pool = emberPoolRef.current;
        if (maxWheelHeat > 0.25) {
          emberSpawnAccumRef.current += dt * (10.0 + maxWheelHeat * 14.0);
          while (emberSpawnAccumRef.current >= 1.0) {
            emberSpawnAccumRef.current -= 1.0;
            const slot = pool[emberCursorRef.current];
            emberCursorRef.current = (emberCursorRef.current + 1) % MAX_BRAKE_EMBERS;
            const ang = Math.random() * Math.PI * 2;
            const rad = 0.12 + Math.random() * 0.085;
            slot.active = true;
            slot.x = hotCenter.x + hotSide * (0.02 + Math.random() * 0.06);
            slot.y = Math.max(0.08, hotCenter.y + Math.sin(ang) * rad);
            slot.z = hotCenter.z + Math.cos(ang) * rad;
            slot.vx = hotSide * (0.06 + Math.random() * 0.14);
            slot.vy = -0.05 + Math.random() * 0.16;
            slot.vz = (Math.random() - 0.5) * 0.14;
            slot.age = 0;
            slot.life = 0.42 + Math.random() * 0.55;
            slot.size = 0.009 + Math.random() * 0.010;
          }
        }

        let anyAlive = false;
        for (let k = 0; k < MAX_BRAKE_EMBERS; k++) {
          const sp = pool[k];
          if (!sp.active) {
            alphaAttr.setX(k, 0);
            dummyObj.position.set(0, -10, 0);
            dummyObj.scale.setScalar(0.0001);
            dummyObj.updateMatrix();
            embersMesh.setMatrixAt(k, dummyObj.matrix);
            continue;
          }
          sp.age += dt;
          if (sp.age >= sp.life) {
            sp.active = false;
            alphaAttr.setX(k, 0);
            dummyObj.position.set(0, -10, 0);
            dummyObj.scale.setScalar(0.0001);
            dummyObj.updateMatrix();
            embersMesh.setMatrixAt(k, dummyObj.matrix);
            continue;
          }
          anyAlive = true;
          const f = sp.age / sp.life;
          sp.vy -= 0.14 * dt; // Gentle gravity arc on glowing brake dust motes
          sp.x += sp.vx * dt;
          sp.y = Math.max(0.02, sp.y + sp.vy * dt);
          sp.z += (sp.vz + Math.sin(t * 5.0 + sp.seed * 19.0) * 0.04) * dt;
          sp.vx *= Math.exp(-dt * 1.9);

          const alpha =
            THREE.MathUtils.smoothstep(f, 0.0, 0.12) *
            Math.pow(1 - f, 1.7) *
            (0.75 + 0.25 * Math.sin(t * 14.0 + sp.seed * 31.0));
          const sc = sp.size * (0.65 + 0.45 * (1 - f));
          alphaAttr.setX(k, alpha);
          dummyObj.position.set(sp.x, sp.y, sp.z);
          dummyObj.quaternion.copy(camera.quaternion);
          dummyObj.scale.set(sc, sc, 1);
          dummyObj.updateMatrix();
          embersMesh.setMatrixAt(k, dummyObj.matrix);
        }

        embersMesh.visible = anyAlive;
        if (anyAlive) {
          alphaAttr.needsUpdate = true;
          embersMesh.instanceMatrix.needsUpdate = true;
        }
      }
    }

    // 3–5. Multiplexed Localized Accent Light (Hood / Cockpit Dome / Engine Bay):
    // Consolidating 3 mutually-exclusive pointLights into 1 cuts NUM_POINT_LIGHTS globally
    // across all 25+ Porsche MeshPhysicalMaterials (faster startup compile + faster 60 FPS GPU shading!).
    if (auxHoverLightRef.current) {
      const aux = auxHoverLightRef.current;
      const cabin = scrollDirector.cabinFocus;
      if (cabin > 0.02) {
        aux.color.set('#f4eadf');
        aux.distance = 2.8;
        aux.position.set(gx + 0.02, gy + 1.09, gz - 0.36);
        aux.intensity = cabin * 0.95;
      } else if (hoodDisp >= maxDoorDisp && hoodDisp >= drsDisp && hoodDisp > 0.005) {
        aux.color.set('#cfe4ff');
        aux.distance = 0.92;
        aux.position.set(gx + 0.0, gy + 0.58, gz + 1.56);
        aux.intensity = hoodDisp * 1.15;
      } else if (maxDoorDisp >= drsDisp && maxDoorDisp > 0.005) {
        const doorSide = doorLDisp >= doorRDisp ? 1 : -1;
        aux.color.set('#d92410');
        aux.distance = 1.15;
        aux.position.set(gx + doorSide * 0.18, gy + 0.72, gz - 0.14);
        aux.intensity = maxDoorDisp * 1.55;
      } else if (drsDisp > 0.005) {
        aux.color.set('#ff5010');
        aux.distance = 0.92;
        aux.position.set(gx + 0.0, gy + 0.82, gz - 1.92);
        aux.intensity = drsDisp * 0.95;
      } else {
        aux.intensity = 0;
      }
    }

    if (engineCoreMeshRef.current) {
      engineCoreMeshRef.current.visible = drsDisp > 0.01;
      engineCoreMat.uniforms.uEnergy.value = drsDisp;
      engineCoreMat.uniforms.uTime.value = t;
    }

    // 6. Feathered Volumetric PDLS+ Matrix Headlight Beams
    const showBeams = opticsE > 0.01;
    beamMat.uniforms.uEnergy.value = opticsE;
    beamMat.uniforms.uTime.value = t;
    if (beamLeftRef.current) beamLeftRef.current.visible = showBeams;
    if (beamRightRef.current) beamRightRef.current.visible = showBeams;
  });

  return (
    <group name="porsche-localized-hover-effects">
      {/* 1. Tightly-scoped Molten Wheel-Well Bounce Light (zero bleed onto doors or outer rim face) */}
      <pointLight
        ref={wheelLightRef}
        color="#ff3d08"
        intensity={0}
        distance={0.86}
        decay={2}
        position={[0.82, 0.32, 1.17]}
      />

      {/* 2. Ultra-Fine Glowing Brake-Dust Embers inside the exposed hot wheel arch */}
      <instancedMesh
        ref={embersRef}
        args={[emberGeo, emberMat, MAX_BRAKE_EMBERS]}
        visible={false}
        renderOrder={7}
        frustumCulled={false}
      />

      {/* 3–5. Multiplexed Localized Precision Accent Light (Hood / Cockpit Dome / Rear Engine Bay) */}
      <pointLight
        ref={auxHoverLightRef}
        color="#f4eadf"
        intensity={0}
        distance={2.8}
        decay={2}
        position={[gx + 0.02, gy + 1.09, gz - 0.36]}
      />
      <mesh
        ref={engineCoreMeshRef}
        geometry={engineCoreGeo}
        material={engineCoreMat}
        position={[gx + 0.0, gy + 0.792, gz - 1.89]}
        rotation={[-Math.PI * 0.5 + 0.11, 0, 0]}
        visible={false}
        renderOrder={4}
      />

      {/* 6. Feathered Volumetric PDLS+ Matrix Headlight Beams */}
      <mesh
        ref={beamLeftRef}
        geometry={beamGeo}
        material={beamMat}
        position={[gx + 0.69, gy + 0.655, gz + 1.66]}
        rotation={[0.165, 0.03, 0]}
        visible={false}
        renderOrder={6}
      />
      <mesh
        ref={beamRightRef}
        geometry={beamGeo}
        material={beamMat}
        position={[gx - 0.69, gy + 0.655, gz + 1.66]}
        rotation={[0.165, -0.03, 0]}
        visible={false}
        renderOrder={6}
      />
    </group>
  );
}
