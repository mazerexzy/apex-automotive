import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { carLiveTransform, scrollDirector } from '../../animations/scrollDirector';
import type { PorscheHoverActuatorRig } from './porscheHoverActuator';

function seeded(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

const SPARK_STREAK_COUNT = 44;

/**
 * Builds an organic helical wingtip condensation vortex ribbon starting strictly at a carbon DRS wing endplate
 * and spiraling lazily backward into the damp midnight slipstream (real Le Mans / Nürburgring night-rain aero!).
 */
function createWingtipVortexGeometry(
  origin: THREE.Vector3,
  side: -1 | 1,
  phaseOffset: number,
  radiusScale: number
): THREE.TubeGeometry {
  const pts: THREE.Vector3[] = [];
  const steps = 48;

  for (let i = 0; i <= steps; i++) {
    const t = i / steps; // 0 at exact wingtip endplate -> 1 at 3.5m trailing wake
    const swirlGrow = Math.pow(t, 1.25) * (0.075 * radiusScale);
    const angle = side * (t * Math.PI * 5.6) + phaseOffset;
    const x = origin.x + side * (t * 0.14) + Math.cos(angle) * swirlGrow;
    const y =
      origin.y +
      t * 0.09 +
      Math.sin(angle) * swirlGrow * 0.8 +
      Math.sin(t * 5.2 + phaseOffset) * 0.032 * t;
    const z = origin.z - t * 3.55;
    pts.push(new THREE.Vector3(x, y, z));
  }

  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, 64, 0.0068 * radiusScale, 7, false);
}

interface PorscheTrackShowcaseFXProps {
  vehicleRoot: THREE.Object3D;
  groundingOffset: [number, number, number];
  actuatorRef: React.MutableRefObject<PorscheHoverActuatorRig | null>;
  active: boolean;
}

/**
 * 100% Photorealistic Physical Motorsport Showcase FX (ZERO holograms, ZERO sci-fi primitives):
 * 1. Machined Brushed-Titanium Telescoping Front-Left Axle Spindle — dynamically links the blazing
 *    PCCB rotor hub to the stepped-out spinning wheel on Beat 02 (matching concept top panel!)
 * 2. Organic Whisper-Thin Humid-Night Wingtip Condensation Vortices — swirling translucent vapor trails
 *    curling off both Swan-Neck carbon wing endplates on Beat 03 & 04 (matching concept bottom panel!)
 * 3. Compact Photorealistic Twin Exhaust Upshift Flame Bursts — nested blue plasma Mach core + ragged
 *    orange-amber flame tongues + warm flickering diffuser bounce light on Beat 04!
 * 4. 44 Fine Molten PCCB Brake Sparks whipping backward off the blazing rotor across the wet tarmac
 * 5. Dedicated Surgical Chiaroscuro Rim Spotlight illuminating the active isolated subsystem!
 */
export function PorscheTrackShowcaseFX({
  vehicleRoot,
  groundingOffset,
  actuatorRef,
  active,
}: PorscheTrackShowcaseFXProps) {
  const axleGroupRef = useRef<THREE.Group>(null);
  const axleShaftRef = useRef<THREE.Mesh>(null);
  const axleCollarMidRef = useRef<THREE.Mesh>(null);
  const axleCollarOutRef = useRef<THREE.Mesh>(null);

  const vortexGroupRef = useRef<THREE.Group>(null);
  const flameGroupRef = useRef<THREE.Group>(null);
  const sparkMeshRef = useRef<THREE.InstancedMesh>(null);
  const focusLightRef = useRef<THREE.PointLight>(null);
  const flameLightRef = useRef<THREE.PointLight>(null);

  const assets = useMemo(() => {
    // =========================================================================
    // 1. MACHINED BRUSHED-TITANIUM CNC AXLE SPINDLE MATERIALS
    // =========================================================================
    const titaniumMat = new THREE.MeshStandardMaterial({
      color: '#b8c0cc',
      roughness: 0.26,
      metalness: 0.92,
      envMapIntensity: 1.45,
    });
    const collarMat = new THREE.MeshStandardMaterial({
      color: '#626a78',
      roughness: 0.34,
      metalness: 0.88,
      envMapIntensity: 1.25,
    });

    // Unit-length cylinder along X axis (scaled dynamically to exact wheel telescope gap!)
    const shaftGeo = new THREE.CylinderGeometry(0.032, 0.032, 1.0, 20);
    shaftGeo.rotateZ(Math.PI * 0.5);
    const collarGeo = new THREE.CylinderGeometry(0.056, 0.056, 0.034, 24);
    collarGeo.rotateZ(Math.PI * 0.5);
    const splineGeo = new THREE.CylinderGeometry(0.044, 0.044, 0.075, 16);
    splineGeo.rotateZ(Math.PI * 0.5);

    // =========================================================================
    // 2. WHISPER-THIN HUMID-NIGHT WINGTIP CONDENSATION VORTEX SHADER
    //    Measured directly from the exact GLB Wing_Flap_Active endplate tips!
    // =========================================================================
    vehicleRoot.updateMatrixWorld(true);
    const wingObj = vehicleRoot.getObjectByName('Wing_Flap_Active') ?? vehicleRoot.getObjectByName('Node_Wind_DRS');
    const leftTip = new THREE.Vector3(0.86, 1.28, -2.28);
    const rightTip = new THREE.Vector3(-0.86, 1.28, -2.28);
    if (wingObj) {
      const box = new THREE.Box3().setFromObject(wingObj);
      if (!box.isEmpty()) {
        const yTip = box.max.y + groundingOffset[1] - 0.02;
        const zTip = box.min.z + groundingOffset[2] + 0.04;
        leftTip.set(box.max.x + groundingOffset[0] - 0.01, yTip, zTip);
        rightTip.set(box.min.x + groundingOffset[0] + 0.01, yTip, zTip);
      }
    }

    const vortexGeos = [
      createWingtipVortexGeometry(leftTip, 1, 0.0, 0.92),
      createWingtipVortexGeometry(leftTip, 1, 2.7, 1.42),
      createWingtipVortexGeometry(rightTip, -1, 0.4, 0.92),
      createWingtipVortexGeometry(rightTip, -1, 3.1, 1.42),
    ];

    const vortexMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.NormalBlending,
      uniforms: {
        uOpacity: { value: 0 },
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vNormalV = normalize(normalMatrix * normal);
          vViewDir = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform float uOpacity;
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;

        float hash21(vec2 p) {
          p = fract(p * vec2(127.1, 311.7));
          p += dot(p, p + 34.5);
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
          if (uOpacity <= 0.005) discard;
          // vUv.x = 0 right at wingtip endplate -> 1 at dissipated tail
          float nearIn = smoothstep(0.0, 0.08, vUv.x);
          float farOut = pow(max(0.0, 1.0 - vUv.x), 1.45);
          float ndv = abs(dot(normalize(vNormalV), normalize(vViewDir)));
          float softTube = pow(ndv, 1.35);

          // Multi-scale turbulent humid mist puffs rushing rapidly backward!
          float n1 = vnoise(vec2(vUv.x * 16.0 - uTime * 7.8, vUv.y * 5.0 + uTime * 1.4));
          float n2 = vnoise(vec2(vUv.x * 34.0 - uTime * 13.5, vUv.y * 8.0 - uTime * 2.1));
          float wisp = smoothstep(0.22, 0.88, n1 * 0.58 + n2 * 0.42);

          float alpha = nearIn * farOut * softTube * wisp * uOpacity * 0.28;
          if (alpha <= 0.003) discard;
          // Authentic cool silver-grey humid night vapor catching distant stadium lights
          vec3 vaporCol = mix(vec3(0.55, 0.62, 0.70), vec3(0.84, 0.89, 0.95), n2 * 0.65);
          gl_FragColor = vec4(vaporCol, alpha);
        }
      `,
    });

    // =========================================================================
    // 3. COMPACT PHOTOREALISTIC TWIN EXHAUST UPSHIFT FLAMES (Nested Core + Outer Plume!)
    // =========================================================================
    // Inner supersonic blue-white plasma spear (~24 cm compact!)
    const flameCoreGeo = new THREE.CylinderGeometry(0.004, 0.030, 0.25, 18, 10, true);
    flameCoreGeo.translate(0, 0.125, 0);
    flameCoreGeo.rotateX(-Math.PI * 0.5);

    // Outer fiery orange-amber fluttering exhaust flame (~46 cm realistic upshift burst!)
    const flameOuterGeo = new THREE.CylinderGeometry(0.006, 0.048, 0.46, 20, 12, true);
    flameOuterGeo.translate(0, 0.23, 0);
    flameOuterGeo.rotateX(-Math.PI * 0.5);

    const flameCoreMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      toneMapped: false,
      uniforms: {
        uIntensity: { value: 0 },
        uTime: { value: 0 },
      },
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          float along = uv.y;
          vec3 pos = position;
          pos.x += sin(uTime * 64.0 + along * 18.0) * 0.005 * along;
          pos.y += cos(uTime * 58.0 + along * 15.0) * 0.004 * along;
          vec4 mv = modelViewMatrix * vec4(pos, 1.0);
          vNormalV = normalize(normalMatrix * normal);
          vViewDir = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform float uIntensity;
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        void main() {
          if (uIntensity <= 0.005) discard;
          float along = vUv.y;
          float radial = pow(abs(dot(normalize(vNormalV), normalize(vViewDir))), 1.45);
          float axial = smoothstep(0.0, 0.10, along) * pow(max(0.0, 1.0 - along), 1.4);
          float shock = 0.72 + 0.45 * pow(0.5 + 0.5 * sin(along * 22.0 - uTime * 48.0), 3.0);
          vec3 col = mix(vec3(3.4, 4.0, 5.2), vec3(0.45, 1.65, 4.8), smoothstep(0.08, 0.78, along));
          float a = axial * radial * shock * uIntensity;
          gl_FragColor = vec4(col * a, clamp(a, 0.0, 1.0));
        }
      `,
    });

    const flameOuterMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      toneMapped: false,
      uniforms: {
        uIntensity: { value: 0 },
        uTime: { value: 0 },
      },
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          float along = uv.y;
          vec3 pos = position;
          pos.x += sin(uTime * 52.0 + along * 14.0 + uv.x * 6.28) * 0.011 * along;
          pos.y += cos(uTime * 47.0 + along * 12.0 + uv.x * 6.28) * 0.010 * along;
          vec4 mv = modelViewMatrix * vec4(pos, 1.0);
          vNormalV = normalize(normalMatrix * normal);
          vViewDir = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform float uIntensity;
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        void main() {
          if (uIntensity <= 0.005) discard;
          float along = vUv.y;
          float radial = pow(abs(dot(normalize(vNormalV), normalize(vViewDir))), 1.25);
          float axial = smoothstep(0.04, 0.22, along) * pow(max(0.0, 1.0 - along), 1.75);
          float tongues = 0.55 + 0.55 * sin(vUv.x * 25.13 + uTime * 36.0 - along * 12.0);
          vec3 col = mix(vec3(4.2, 1.85, 0.32), vec3(3.2, 0.52, 0.05), smoothstep(0.25, 0.92, along));
          float a = axial * radial * tongues * uIntensity * 1.08;
          gl_FragColor = vec4(col * a, clamp(a, 0.0, 1.0));
        }
      `,
    });

    // =========================================================================
    // 4. 44 FINE MOLTEN PCCB BRAKE SPARKS STREAKING BACKWARD OVER WET TARMAC
    // =========================================================================
    const sparkGeo = new THREE.PlaneGeometry(1, 1);
    const sparkAlphaAttr = new Float32Array(SPARK_STREAK_COUNT);
    sparkGeo.setAttribute('aSparkAlpha', new THREE.InstancedBufferAttribute(sparkAlphaAttr, 1));
    const sparkMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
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
          if (vAlpha <= 0.002) discard;
          float ySoft = exp(-pow((vUv.y - 0.5) * 5.0, 2.0));
          float xTaper = smoothstep(0.0, 0.22, vUv.x) * (1.0 - smoothstep(0.62, 1.0, vUv.x));
          vec3 col = mix(vec3(2.9, 0.46, 0.05), vec3(5.0, 2.8, 0.95), vUv.x);
          float a = ySoft * xTaper * vAlpha;
          gl_FragColor = vec4(col * a, a);
        }
      `,
    });

    return {
      titaniumMat,
      collarMat,
      shaftGeo,
      collarGeo,
      splineGeo,
      vortexGeos,
      vortexMat,
      flameCoreGeo,
      flameOuterGeo,
      flameCoreMat,
      flameOuterMat,
      sparkGeo,
      sparkMat,
    };
  }, [vehicleRoot, groundingOffset]);

  useEffect(() => {
    const meshes = [
      axleShaftRef.current,
      axleCollarMidRef.current,
      axleCollarOutRef.current,
      sparkMeshRef.current,
    ];
    for (const m of meshes) {
      if (m) m.userData.ignoreHoverRaycast = true;
    }
    return () => {
      assets.titaniumMat.dispose();
      assets.collarMat.dispose();
      assets.shaftGeo.dispose();
      assets.collarGeo.dispose();
      assets.splineGeo.dispose();
      assets.vortexGeos.forEach((g) => g.dispose());
      assets.vortexMat.dispose();
      assets.flameCoreGeo.dispose();
      assets.flameOuterGeo.dispose();
      assets.flameCoreMat.dispose();
      assets.flameOuterMat.dispose();
      assets.sparkGeo.dispose();
      assets.sparkMat.dispose();
    };
  }, [assets]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tmpHubLocal = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const actuator = actuatorRef.current;

    if (!active) {
      if (axleGroupRef.current) axleGroupRef.current.visible = false;
      if (vortexGroupRef.current) vortexGroupRef.current.visible = false;
      if (flameGroupRef.current) flameGroupRef.current.visible = false;
      if (sparkMeshRef.current) sparkMeshRef.current.visible = false;
      if (focusLightRef.current) focusLightRef.current.intensity = 0;
      if (flameLightRef.current) flameLightRef.current.intensity = 0;
      return;
    }

    // 1. Machined Brushed-Titanium Telescoping Front-Left Axle Spindle (Beat 02 PCCB & Wheel Hover!)
    const wheelDisp = actuator ? Math.max(0, actuator.springs['wheel-front-l'].value) : 0;
    const axleGrp = axleGroupRef.current;
    if (axleGrp && actuator) {
      const showAxle = wheelDisp > 0.04;
      axleGrp.visible = showAxle;
      if (showAxle) {
        // Compute exact car-local hub center of Disc_FR so the spindle links dead-center between rotor & rim!
        tmpHubLocal
          .copy(actuator.discCentersWorld[0])
          .applyMatrix4(carLiveTransform.matrixWorldInverse);
        const span = Math.max(0.02, wheelDisp * 0.435);
        axleGrp.position.set(tmpHubLocal.x, tmpHubLocal.y, tmpHubLocal.z);
        axleGrp.rotation.x = scrollDirector.wheelSpin;
        if (axleShaftRef.current) {
          axleShaftRef.current.position.set(span * 0.5, 0, 0);
          axleShaftRef.current.scale.set(span + 0.04, 1, 1);
        }
        if (axleCollarMidRef.current) {
          axleCollarMidRef.current.position.set(span * 0.36, 0, 0);
        }
        if (axleCollarOutRef.current) {
          axleCollarOutRef.current.position.set(span * 0.86, 0, 0);
        }
      }
    }

    // 2. Dedicated Surgical Chiaroscuro Rim Spotlight locked onto the active focused subsystem!
    if (focusLightRef.current) {
      const fInt = scrollDirector.focusIntensity;
      focusLightRef.current.position.copy(scrollDirector.focusLightLocal);
      focusLightRef.current.intensity = fInt * 3.2;
    }

    // 3. Delicate Whisper-Thin Humid-Night Wingtip Condensation Vortices (Beat 03 DRS & Beat 04 Finale)
    const vOp = scrollDirector.wingVortexOpacity;
    if (vortexGroupRef.current) {
      vortexGroupRef.current.visible = vOp > 0.015;
      assets.vortexMat.uniforms.uOpacity.value = vOp;
      assets.vortexMat.uniforms.uTime.value = scrollDirector.qaScrollActive ? 1.6 : t;
    }

    // 4. Compact Photorealistic Twin Exhaust Upshift Flames + Warm Diffuser Bounce Light!
    const flameInt = scrollDirector.exhaustFlame;
    if (flameGroupRef.current) {
      flameGroupRef.current.visible = flameInt > 0.02;
      assets.flameCoreMat.uniforms.uIntensity.value = flameInt;
      assets.flameCoreMat.uniforms.uTime.value = t;
      assets.flameOuterMat.uniforms.uIntensity.value = flameInt;
      assets.flameOuterMat.uniforms.uTime.value = t;
      const flickerLen = scrollDirector.qaScrollActive
        ? 0.96
        : 0.82 + 0.26 * Math.sin(t * 52.0) * Math.cos(t * 19.0);
      flameGroupRef.current.scale.set(1, 1, Math.max(0.5, flameInt * flickerLen));
    }
    if (flameLightRef.current) {
      const flk = scrollDirector.qaScrollActive ? 1.0 : 0.85 + 0.25 * Math.sin(t * 58.0);
      flameLightRef.current.intensity = flameInt * 2.15 * flk;
    }

    // 5. 44 Fine Molten PCCB Brake Sparks streaking cleanly backward off the blazing rotor & wet tarmac!
    const sMesh = sparkMeshRef.current;
    if (sMesh) {
      const sparkHeat = scrollDirector.trackBrakeHeat;
      const showSparks = sparkHeat > 0.08 && scrollDirector.trackSpeed > 0.15;
      sMesh.visible = showSparks;
      if (showSparks) {
        const alphaAttr = assets.sparkGeo.getAttribute('aSparkAlpha') as THREE.InstancedBufferAttribute;
        const flowPhase = scrollDirector.qaScrollActive ? 1.35 : t * 2.5;
        for (let k = 0; k < SPARK_STREAK_COUNT; k++) {
          const r1 = seeded(k * 7.3 + 1.1);
          const r2 = seeded(k * 13.7 + 4.9);
          const r3 = seeded(k * 21.3 + 8.3);
          const life = ((flowPhase * (0.85 + r1 * 0.75) + r2) % 1.0 + 1.0) % 1.0;

          // Launch sparks out of the exposed front-left PCCB rotor arch skimming backward over the wet tarmac!
          const sx = 0.84 + (r3 - 0.15) * 0.34 + life * (0.22 + r1 * 0.28);
          const sy = Math.max(0.025, 0.18 + r2 * 0.22 - life * life * 0.24 + (r1 - 0.45) * 0.06);
          const sz = 1.12 - life * (1.25 + r1 * 1.45);

          const len = 0.085 + r2 * 0.155;
          const thick = 0.009 + r3 * 0.011;
          const a =
            THREE.MathUtils.smoothstep(life, 0.0, 0.08) *
            Math.pow(1 - life, 1.35) *
            sparkHeat *
            1.25;

          alphaAttr.setX(k, a);
          dummy.position.set(sx, sy, sz);
          dummy.rotation.set(0, Math.PI * 0.5, (r3 - 0.5) * 0.22 - life * 0.14);
          dummy.scale.set(len, thick, 1);
          dummy.updateMatrix();
          sMesh.setMatrixAt(k, dummy.matrix);
        }
        alphaAttr.needsUpdate = true;
        sMesh.instanceMatrix.needsUpdate = true;
      }
    }
  });

  return (
    <group name="porsche-track-showcase-fx">
      {/* Surgical Studio Rim Spotlight isolating the active subsystem during Chiaroscuro beats */}
      <pointLight
        ref={focusLightRef}
        color="#eef4ff"
        intensity={0}
        distance={3.6}
        decay={2}
        position={[2.15, 0.85, 1.85]}
      />

      {/* Warm Flickering Exhaust Upshift Flame Bounce onto Rear Diffuser & Wet Tarmac */}
      <pointLight
        ref={flameLightRef}
        color="#ff6e1c"
        intensity={0}
        distance={2.1}
        decay={2}
        position={[0, 0.28, -2.52]}
      />

      {/* 1. Machined Brushed-Titanium Telescoping Front-Left Axle Spindle (Beat 02 PCCB Showcase) */}
      <group ref={axleGroupRef} visible={false} name="telescoping-titanium-axle">
        <mesh ref={axleShaftRef} geometry={assets.shaftGeo} material={assets.titaniumMat} />
        <mesh ref={axleCollarMidRef} geometry={assets.splineGeo} material={assets.collarMat} />
        <mesh ref={axleCollarOutRef} geometry={assets.collarGeo} material={assets.titaniumMat} />
      </group>

      {/* 2. Organic Whisper-Thin Humid-Night Wingtip Condensation Vortices (Beat 03 & 04) */}
      <group ref={vortexGroupRef} visible={false} name="drs-wingtip-vortices">
        {assets.vortexGeos.map((geo, idx) => (
          <mesh key={idx} geometry={geo} material={assets.vortexMat} renderOrder={7} />
        ))}
      </group>

      {/* 3. Compact Photorealistic Twin Exhaust Upshift Flame Jets (Beat 04 Finale) */}
      <group ref={flameGroupRef} visible={false} position={[0, 0.292, -2.30]} name="exhaust-upshift-flames">
        <mesh geometry={assets.flameOuterGeo} material={assets.flameOuterMat} position={[-0.074, 0, 0]} renderOrder={9} />
        <mesh geometry={assets.flameOuterGeo} material={assets.flameOuterMat} position={[0.074, 0, 0]} renderOrder={9} />
        <mesh geometry={assets.flameCoreGeo} material={assets.flameCoreMat} position={[-0.074, 0, 0]} renderOrder={10} />
        <mesh geometry={assets.flameCoreGeo} material={assets.flameCoreMat} position={[0.074, 0, 0]} renderOrder={10} />
      </group>

      {/* 4. 44 Fine Molten PCCB Brake Sparks streaking across wet midnight tarmac */}
      <instancedMesh
        ref={sparkMeshRef}
        args={[assets.sparkGeo, assets.sparkMat, SPARK_STREAK_COUNT]}
        visible={false}
        renderOrder={9}
        frustumCulled={false}
      />
    </group>
  );
}
