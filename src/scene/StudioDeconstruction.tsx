import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { markDeconstructionMounted } from '../animations/preloadBus';
import { scrollDirector } from '../animations/scrollDirector';
import { assetUrl } from '../config/assetUrl';

function seeded(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

interface WallSlabSpec {
  angle: number;
  yBase: number;
  width: number;
  height: number;
  delay: number;
  seed: number;
  outDirX: number;
  outDirZ: number;
  tanX: number;
  tanZ: number;
  inCameraSector: boolean;
  spinX: number;
  spinY: number;
  spinZ: number;
}

interface FloorSlabSpec {
  x0: number;
  z0: number;
  sx: number;
  sy: number;
  sz: number;
  rotY0: number;
  delay: number;
  seed: number;
  outX: number;
  outZ: number;
  lowZone: boolean;
  spinX: number;
  spinY: number;
  spinZ: number;
}

interface RingArcSpec {
  theta0: number;
  delay: number;
  seed: number;
  dirX: number;
  dirZ: number;
  liftMul: number;
  tiltX: number;
  tiltZ: number;
}

const WALL_COLS = 20;
const WALL_ROWS = 2;
const WALL_COUNT = WALL_COLS * WALL_ROWS;
const HALL_RADIUS = 10.55;

const FLOOR_SLAB_COUNT = 54;
const RING_ARC_COUNT = 12;
const BLAST_SPARK_COUNT = 52;

/**
 * Full 3D Architectural Studio Deconstruction Rig (v2 Photorealistic Polish):
 * 1. 40 textured concrete gallery wall slabs detach and peel strictly OUTWARD & UPWARD
 *    (guaranteed clear sightline in the front-3/4 camera corridor on both desktop & portrait mobile!).
 * 2. 12 physical BLAZING WHITE broken LED ceiling ring arc segments + dark stepped fascia
 *    crack apart and drift overhead (matching the top panel of our concept art!).
 * 3. 54 jagged low-profile fractured concrete floor slabs erupt strictly OUTSIDE the car's
 *    body footprint along the expanding floor crack, tilting off the emerging wet tarmac!
 */
export function StudioDeconstruction({ reducedMotion }: { reducedMotion: boolean }) {
  const { size } = useThree();
  const isPortrait = size.width / Math.max(1, size.height) < 0.85;
  const ringRadius = isPortrait ? 5.6 : 3.6;
  const ringBaseY = isPortrait ? 3.45 : 2.4;
  const ringOffsetX = isPortrait ? 0.0 : 0.2;
  const ringOffsetZ = isPortrait ? 0.0 : -1.8;

  const [concreteWallDiff, concreteWallNorm, concreteFloorDiff, concreteFloorNorm, concreteFloorRough] =
    useTexture([
      assetUrl('/hall/concrete_wall_007_Diffuse.jpg'),
      assetUrl('/hall/concrete_wall_007_nor_gl.jpg'),
      assetUrl('/hall/concrete_floor_02_Diffuse.jpg'),
      assetUrl('/hall/concrete_floor_02_nor_gl.jpg'),
      assetUrl('/hall/concrete_floor_02_Rough.jpg'),
    ]);

  const groupRef = useRef<THREE.Group>(null);
  const wallMeshRef = useRef<THREE.InstancedMesh>(null);
  const floorMeshRef = useRef<THREE.InstancedMesh>(null);
  const sparkMeshRef = useRef<THREE.InstancedMesh>(null);
  const arcGroupRefs = useRef<(THREE.Group | null)[]>([]);

  const {
    wallGeo,
    wallMat,
    wallSpecs,
    floorGeo,
    floorMat,
    floorSpecs,
    arcGeo,
    arcGlowGeo,
    arcFasciaGeo,
    arcMat,
    arcGlowMat,
    arcFasciaMat,
    arcSpecs,
    blastSparkGeo,
    blastSparkMat,
  } = useMemo(() => {
    for (const tex of [
      concreteWallDiff,
      concreteWallNorm,
      concreteFloorDiff,
      concreteFloorNorm,
      concreteFloorRough,
    ]) {
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.needsUpdate = true;
    }

    // 1. Textured architectural concrete wall monolith slabs
    const wGeo = new THREE.BoxGeometry(1, 1, 0.24);
    const wMat = new THREE.MeshStandardMaterial({
      color: '#2c313b',
      map: concreteWallDiff,
      normalMap: concreteWallNorm,
      normalScale: new THREE.Vector2(1.1, 1.1),
      roughness: 0.84,
      metalness: 0.08,
      envMapIntensity: 1.15,
      transparent: true,
      opacity: 1,
    });

    const wSpecs: WallSlabSpec[] = [];
    const arcStep = (Math.PI * 2) / WALL_COLS;
    for (let r = 0; r < WALL_ROWS; r++) {
      for (let c = 0; c < WALL_COLS; c++) {
        const idx = r * WALL_COLS + c;
        const angle = (c + 0.5) * arcStep;
        const s1 = seeded(idx * 7.3 + 1.1);
        const s2 = seeded(idx * 13.7 + 4.9);
        const s3 = seeded(idx * 21.1 + 9.3);
        const sinA = Math.sin(angle);
        const cosA = Math.cos(angle);
        // Detect slabs sitting near the front-right camera sightline (+X, +Z) so they peel UP & AWAY cleanly!
        const inCameraSector = sinA > 0.12 && cosA > 0.25;
        const frontPriority = (1 - cosA) * 0.14;
        wSpecs.push({
          angle,
          yBase: r === 0 ? 0.98 : 2.86,
          width: HALL_RADIUS * arcStep * 0.93,
          height: 1.82,
          delay: inCameraSector ? 0.0 : frontPriority + r * 0.05 + s1 * 0.09,
          seed: s1,
          outDirX: sinA,
          outDirZ: cosA,
          tanX: cosA,
          tanZ: -sinA,
          inCameraSector,
          spinX: (s2 - 0.5) * 1.15,
          spinY: (s3 - 0.5) * 1.35,
          spinZ: (s1 - 0.5) * 0.95,
        });
      }
    }

    // 2. Crisp thin jagged broken concrete floor slab geometry (beveled stone/concrete plate!)
    const fGeo = new THREE.CylinderGeometry(0.46, 0.52, 0.068, 7, 1);
    const fPos = fGeo.attributes.position;
    for (let i = 0; i < fPos.count; i++) {
      const vx = fPos.getX(i);
      const vz = fPos.getZ(i);
      const ang = Math.atan2(vz, vx);
      const jitter = 0.78 + 0.42 * seeded(Math.round(ang * 10) * 11.3 + 3.7);
      fPos.setX(i, vx * jitter);
      fPos.setZ(i, vz * jitter);
    }
    fGeo.computeVertexNormals();

    const fMat = new THREE.MeshStandardMaterial({
      color: '#464c58',
      map: concreteFloorDiff,
      normalMap: concreteFloorNorm,
      normalScale: new THREE.Vector2(1.4, 1.4),
      roughnessMap: concreteFloorRough,
      roughness: 0.74,
      metalness: 0.08,
      envMapIntensity: 1.35,
      transparent: true,
      opacity: 1,
    });

    const fSpecs: FloorSlabSpec[] = [];
    for (let i = 0; i < FLOOR_SLAB_COUNT; i++) {
      const s1 = seeded(i * 5.9 + 2.1);
      const s2 = seeded(i * 11.7 + 6.3);
      const s3 = seeded(i * 17.3 + 8.7);
      const s4 = seeded(i * 29.1 + 1.9);
      const ringFrac = i / FLOOR_SLAB_COUNT;
      const rad = 2.15 + Math.pow(ringFrac, 0.76) * 5.4;
      const ang = i * 2.39996 + s1 * 0.42;
      let x0 = Math.cos(ang) * rad;
      let z0 = Math.sin(ang) * rad;

      // Guarantee ZERO overlap with the Porsche 911 GT3 RS chassis footprint (|x|<1.75 && |z|<2.95)!
      if (Math.abs(x0) < 1.85 && Math.abs(z0) < 3.05) {
        const pushAng = Math.atan2(z0, x0 || 1);
        x0 = Math.cos(pushAng) * 2.35;
        z0 = Math.sin(pushAng) * 3.35;
      }

      const len = Math.max(0.01, Math.hypot(x0, z0));
      // Keep foreground slabs hugging the cracked tarmac nicely (matching concept top-right ground shards!)
      const lowZone = z0 > -0.5;

      fSpecs.push({
        x0,
        z0,
        sx: 0.45 + s2 * 0.72,
        sy: 0.65 + s3 * 0.65,
        sz: 0.45 + s4 * 0.76,
        rotY0: s1 * Math.PI * 2,
        delay: Math.min(0.36, (len - 2.0) * 0.048 + s2 * 0.06),
        seed: s1,
        outX: (x0 / len) * (2.6 + s3 * 2.8),
        outZ: (z0 / len) * (1.2 + s4 * 1.4),
        lowZone,
        spinX: (s2 - 0.5) * (lowZone ? 0.85 : 1.65),
        spinY: (s3 - 0.5) * 1.4,
        spinZ: (s4 - 0.5) * (lowZone ? 0.75 : 1.55),
      });
    }

    // 3. 12 Physical BLAZING WHITE Broken Ceiling LED Ring Arcs + Dark Architectural Fascia Above!
    const segArc = (Math.PI * 2) / RING_ARC_COUNT;
    // Luminous LED diffuser core sits cleanly BELOW the dark ceiling fascia so it NEVER gets occluded!
    const aGeo = new THREE.TorusGeometry(ringRadius, 0.028, 12, 26, segArc * 0.82);
    aGeo.rotateX(Math.PI / 2);

    // Subtle soft atmospheric bloom halo wrapping each broken LED arc
    const agGeo = new THREE.TorusGeometry(ringRadius, 0.072, 10, 26, segArc * 0.84);
    agGeo.rotateX(Math.PI / 2);

    // Dark recessed steel housing strip cleanly ABOVE the LED tube
    const afGeo = new THREE.TorusGeometry(ringRadius, 0.042, 8, 26, segArc * 0.86);
    afGeo.rotateX(Math.PI / 2);

    const aMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(3.6, 3.85, 4.35),
      transparent: true,
      opacity: 1,
      toneMapped: false,
    });

    const agMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#b8dcff'),
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });

    const afMat = new THREE.MeshStandardMaterial({
      color: '#1b1f29',
      roughness: 0.72,
      metalness: 0.24,
      transparent: true,
      opacity: 1,
    });

    const aSpecs: RingArcSpec[] = [];
    for (let i = 0; i < RING_ARC_COUNT; i++) {
      const theta0 = i * segArc;
      const mid = theta0 + segArc * 0.41;
      const s1 = seeded(i * 13.3 + 5.1);
      const s2 = seeded(i * 23.7 + 2.9);
      aSpecs.push({
        theta0,
        delay: s1 * 0.14,
        seed: s1,
        dirX: Math.cos(mid),
        dirZ: -Math.sin(mid),
        liftMul: 1.05 + s2 * 2.1,
        tiltX: (s1 - 0.5) * 0.72,
        tiltZ: (s2 - 0.5) * 0.72,
      });
    }

    // 4. 52 Explosive Kinetic Shatter Spark Streaks whipping radially past the lens on studio breakout!
    const bsGeo = new THREE.PlaneGeometry(1, 1);
    const bsAlphas = new Float32Array(BLAST_SPARK_COUNT);
    bsGeo.setAttribute('aSparkAlpha', new THREE.InstancedBufferAttribute(bsAlphas, 1));
    const bsMat = new THREE.ShaderMaterial({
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
          float ySoft = exp(-pow((vUv.y - 0.5) * 5.2, 2.0));
          float xEnv = smoothstep(0.0, 0.25, vUv.x) * (1.0 - smoothstep(0.6, 1.0, vUv.x));
          vec3 col = mix(vec3(0.45, 1.45, 3.2), vec3(3.4, 4.2, 5.2), vUv.x);
          float a = ySoft * xEnv * vAlpha;
          gl_FragColor = vec4(col * a, a);
        }
      `,
    });

    return {
      wallGeo: wGeo,
      wallMat: wMat,
      wallSpecs: wSpecs,
      floorGeo: fGeo,
      floorMat: fMat,
      floorSpecs: fSpecs,
      arcGeo: aGeo,
      arcGlowGeo: agGeo,
      arcFasciaGeo: afGeo,
      arcMat: aMat,
      arcGlowMat: agMat,
      arcFasciaMat: afMat,
      arcSpecs: aSpecs,
      blastSparkGeo: bsGeo,
      blastSparkMat: bsMat,
    };
  }, [
    concreteWallDiff,
    concreteWallNorm,
    concreteFloorDiff,
    concreteFloorNorm,
    concreteFloorRough,
    ringRadius,
  ]);

  useEffect(() => {
    markDeconstructionMounted();
    if (wallMeshRef.current) wallMeshRef.current.userData.ignoreHoverRaycast = true;
    if (floorMeshRef.current) floorMeshRef.current.userData.ignoreHoverRaycast = true;
    return () => {
      wallGeo.dispose();
      wallMat.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      arcGeo.dispose();
      arcGlowGeo.dispose();
      arcFasciaGeo.dispose();
      arcMat.dispose();
      arcGlowMat.dispose();
      arcFasciaMat.dispose();
      blastSparkGeo.dispose();
      blastSparkMat.dispose();
    };
  }, [
    wallGeo,
    wallMat,
    floorGeo,
    floorMat,
    arcGeo,
    arcGlowGeo,
    arcFasciaGeo,
    arcMat,
    arcGlowMat,
    arcFasciaMat,
    blastSparkGeo,
    blastSparkMat,
  ]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    const grp = groupRef.current;
    if (!grp) return;

    const brk = reducedMotion ? 0 : scrollDirector.studioBreakup;
    const visible = brk > 0.002 && brk < 0.985;
    grp.visible = visible;
    if (!visible) return;

    const nowT = state.clock.elapsedTime;
    const fadeIn = THREE.MathUtils.smoothstep(brk, 0.002, 0.055);
    const fadeOut = 1 - THREE.MathUtils.smoothstep(brk, 0.64, 0.96);
    const alpha = fadeIn * fadeOut;

    // Electric discharge flicker on the fracturing ceiling LED arcs during peak blast!
    const flicker = scrollDirector.qaScrollActive
      ? 1.0
      : 0.86 + 0.24 * Math.sin(nowT * 42.0) * (1 - brk);

    wallMat.opacity = alpha;
    floorMat.opacity = alpha;
    arcMat.opacity = alpha * flicker;
    arcGlowMat.opacity = alpha * 0.30 * flicker;
    arcFasciaMat.opacity = alpha;

    // 1. Update 40 Fracturing Concrete Wall Slabs (explosive shock-impulse outward & upward!)
    const wMesh = wallMeshRef.current;
    if (wMesh) {
      for (let i = 0; i < WALL_COUNT; i++) {
        const sp = wallSpecs[i];
        if (sp.inCameraSector && brk > 0.12) {
          dummy.position.set(0, 50, 0);
          dummy.scale.setScalar(0.0001);
          dummy.updateMatrix();
          wMesh.setMatrixAt(i, dummy.matrix);
          continue;
        }
        const t = THREE.MathUtils.smoothstep(brk, sp.delay, Math.min(1, sp.delay + 0.58));
        // Punchy initial explosive impulse curve (snappy blast instead of sluggish linear drift!)
        const ease = 1 - Math.exp(-t * 4.1);

        const radialBoost = sp.inCameraSector ? 17.5 : 8.5 + sp.seed * 9.5;
        const rNow = HALL_RADIUS + ease * radialBoost;
        const wx = sp.outDirX * rNow + (sp.inCameraSector ? sp.tanX * ease * 5.5 : 0);
        const wy = sp.yBase + ease * (sp.inCameraSector ? 8.5 : 2.1 + sp.seed * 4.4);
        const wz = sp.outDirZ * rNow - (sp.inCameraSector ? 0 : ease * (5.8 + sp.seed * 6.5));

        dummy.position.set(wx, wy, wz);
        dummy.rotation.set(
          sp.spinX * ease * 1.45,
          sp.angle + Math.PI + sp.spinY * ease * 1.35,
          sp.spinZ * ease * 1.35
        );
        const sc = (1 - ease * 0.42) * fadeOut;
        dummy.scale.set(sp.width * sc, sp.height * sc, sc);
        dummy.updateMatrix();
        wMesh.setMatrixAt(i, dummy.matrix);
      }
      wMesh.instanceMatrix.needsUpdate = true;
    }

    // 2. Update 54 Jagged Concrete Floor Slabs detonating around the spinning tires!
    const fMesh = floorMeshRef.current;
    if (fMesh) {
      for (let i = 0; i < FLOOR_SLAB_COUNT; i++) {
        const sp = floorSpecs[i];
        const t = THREE.MathUtils.smoothstep(brk, sp.delay, Math.min(1, sp.delay + 0.52));
        if (t <= 0.001) {
          dummy.position.set(0, -10, 0);
          dummy.scale.setScalar(0.0001);
          dummy.updateMatrix();
          fMesh.setMatrixAt(i, dummy.matrix);
          continue;
        }
        const ease = 1 - Math.exp(-t * 4.2);
        const liftPop = sp.lowZone
          ? Math.sin(Math.min(1, t * 1.35) * Math.PI) * (0.20 + sp.seed * 0.28) + ease * 0.14
          : Math.sin(Math.min(1, t * 1.45) * Math.PI) * (0.36 + sp.seed * 0.54) + ease * (0.55 + sp.seed * 0.85);

        const fx = sp.x0 + sp.outX * ease * 1.15;
        const fy = 0.015 + liftPop;
        const fz = sp.z0 + sp.outZ * ease * 0.45 - ease * (6.8 + sp.seed * 7.8);

        dummy.position.set(fx, fy, fz);
        dummy.rotation.set(
          sp.spinX * ease * 1.6,
          sp.rotY0 + sp.spinY * ease * 1.5,
          sp.spinZ * ease * 1.6
        );
        const popScale = THREE.MathUtils.smoothstep(t, 0.0, 0.10) * (1 - ease * 0.42) * fadeOut;
        dummy.scale.set(sp.sx * popScale, sp.sy * popScale, sp.sz * popScale);
        dummy.updateMatrix();
        fMesh.setMatrixAt(i, dummy.matrix);
      }
      fMesh.instanceMatrix.needsUpdate = true;
    }

    // 3. Update 12 Blazing White Shattered Ceiling LED Ring Arc Segments (snappy radial burst!)
    for (let i = 0; i < RING_ARC_COUNT; i++) {
      const arcGrp = arcGroupRefs.current[i];
      if (!arcGrp) continue;
      const sp = arcSpecs[i];
      const t = THREE.MathUtils.smoothstep(brk, sp.delay, Math.min(1, sp.delay + 0.62));
      const ease = 1 - Math.exp(-t * 3.8);

      arcGrp.position.set(
        ringOffsetX + sp.dirX * ease * (2.1 + sp.seed * 2.6),
        ringBaseY + ease * sp.liftMul * 1.15,
        ringOffsetZ + sp.dirZ * ease * 1.8 - ease * (5.4 + sp.seed * 5.8)
      );
      arcGrp.rotation.set(sp.tiltX * ease * 1.3, sp.theta0 + sp.seed * ease * 0.35, sp.tiltZ * ease * 1.3);
    }

    // 4. Update 52 High-Velocity Shatter Spark Streaks whipping radially backward past the camera!
    const spMesh = sparkMeshRef.current;
    if (spMesh) {
      const alphaAttr = blastSparkGeo.getAttribute('aSparkAlpha') as THREE.InstancedBufferAttribute;
      for (let k = 0; k < BLAST_SPARK_COUNT; k++) {
        const r1 = seeded(k * 7.7 + 1.3);
        const r2 = seeded(k * 13.1 + 4.9);
        const r3 = seeded(k * 19.9 + 8.1);
        const ang = r1 * Math.PI * 2;
        const rad = 1.9 + r2 * 4.8 + brk * (4.5 + r3 * 6.5);
        const sx = Math.cos(ang) * rad;
        const sy = 0.25 + r3 * 2.8 + brk * (0.8 + r1 * 1.6);
        const sz = Math.sin(ang) * rad * 0.7 - brk * (8.5 + r2 * 10.0);

        const streakLen = 0.32 + r2 * 0.65;
        const streakThick = 0.012 + r3 * 0.014;
        const a = Math.sin(Math.min(1, brk * 1.3) * Math.PI) * (0.45 + 0.55 * r1) * fadeOut;

        alphaAttr.setX(k, a);
        dummy.position.set(sx, sy, sz);
        dummy.rotation.set(0, Math.PI * 0.5, (r3 - 0.5) * 0.3);
        dummy.scale.set(streakLen, streakThick, 1);
        dummy.updateMatrix();
        spMesh.setMatrixAt(k, dummy.matrix);
      }
      alphaAttr.needsUpdate = true;
      spMesh.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} name="studio-deconstruction-shatter" visible={false}>
      {/* 40 Fractured Concrete Gallery Wall Slabs */}
      <instancedMesh
        ref={wallMeshRef}
        args={[wallGeo, wallMat, WALL_COUNT]}
        frustumCulled={false}
        renderOrder={3}
      />

      {/* 54 Jagged Fractured Concrete Floor Slabs erupting around the spinning wheels */}
      <instancedMesh
        ref={floorMeshRef}
        args={[floorGeo, floorMat, FLOOR_SLAB_COUNT]}
        castShadow
        receiveShadow
        frustumCulled={false}
        renderOrder={3}
      />

      {/* 52 High-Velocity Shatter Spark Streaks whipping radially past the lens */}
      <instancedMesh
        ref={sparkMeshRef}
        args={[blastSparkGeo, blastSparkMat, BLAST_SPARK_COUNT]}
        frustumCulled={false}
        renderOrder={7}
      />

      {/* 12 Blazing White Fractured Ceiling LED Ring Arcs + Dark Fascia Above */}
      {arcSpecs.map((sp, i) => (
        <group
          key={i}
          ref={(el) => {
            arcGroupRefs.current[i] = el;
          }}
          position={[ringOffsetX, ringBaseY, ringOffsetZ]}
          rotation={[0, sp.theta0, 0]}
        >
          <mesh geometry={arcFasciaGeo} material={arcFasciaMat} position-y={0.052} />
          <mesh geometry={arcGeo} material={arcMat} position-y={-0.012} renderOrder={5} />
          <mesh geometry={arcGlowGeo} material={arcGlowMat} position-y={-0.012} renderOrder={6} />
        </group>
      ))}
    </group>
  );
}
