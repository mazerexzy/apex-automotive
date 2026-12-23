import { useContext, useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { EXRLoader } from 'three/examples/jsm/loaders/EXRLoader.js';
import { hoverState } from '../animations/hoverBus';
import { seismicState } from '../animations/impactBus';
import { paintSplashState } from '../animations/paintSplashBus';
import {
  markHdriReady,
  PRELOAD_HDRI_URL,
  reportHdriProgress,
} from '../animations/preloadBus';
import { scrollDirector } from '../animations/scrollDirector';
import type { StudioQualityProfile } from '../config/quality';
import { CAMERA_SHOT_MAP, type CameraShotId, type ShotLightingMood } from './camera/cameraPresets';
import { CellPalette } from './CellPalette';

interface StudioLightingProps {
  cover: boolean;
  quality: StudioQualityProfile;
  activeShot: CameraShotId;
  overrideLighting?: ShotLightingMood | null;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

/**
 * Loads our real Blender Cycles 32-bit float equirectangular HDRI studio vault
 * (`/hall/apex_studio_vault.exr`) containing true Gaussian silk softboxes,
 * dark negative-fill studio flags, circular overhead ring light, and warm cove
 * floor-wall bounce, prefiltered via PMREMGenerator for locked 60 FPS IBL.
 */
function CyclesStudioHDRI() {
  const { gl, scene } = useThree();

  useEffect(() => {
    let disposed = false;
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();

    let envRT: THREE.WebGLRenderTarget | null = null;
    const loader = new EXRLoader();
    loader.setDataType(THREE.HalfFloatType);

    loader.load(
      PRELOAD_HDRI_URL,
      (texture) => {
        if (disposed) {
          texture.dispose();
          return;
        }
        texture.mapping = THREE.EquirectangularReflectionMapping;
        envRT = pmrem.fromEquirectangular(texture);
        texture.dispose();
        scene.environment = envRT.texture;
        // Align HDRI orientation cleanly to match our gallery wall & overhead ring
        scene.environmentRotation.set(0, Math.PI * 0.5, 0);
        markHdriReady();
      },
      (event) => {
        if (disposed) return;
        if (event.lengthComputable && event.total > 0) {
          reportHdriProgress(Math.min(0.95, event.loaded / event.total));
        } else {
          reportHdriProgress(0.45);
        }
      },
      (err) => {
        if (disposed) return;
        console.error('[APEX Studio] Failed to load Cycles HDRI:', err);
        markHdriReady();
      }
    );

    return () => {
      disposed = true;
      if (scene.environment && envRT && scene.environment === envRT.texture) {
        scene.environment = null;
      }
      envRT?.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
}

/**
 * Physical automotive photography studio lighting rig:
 * - Blender Cycles 32-bit float HDRI IBL (smooth silk softboxes + dark negative fill)
 * - Real dynamic PCF shadows ENABLED on Hero for crisp panel/wing/arch grounding
 * - Subtle neutral-warm overhead key + delicate warm cove rim bounce
 */
export function StudioLighting({
  cover,
  quality,
  activeShot,
  overrideLighting,
  pointerRef,
  reducedMotion,
}: StudioLightingProps) {
  const { accent } = useContext(CellPalette);
  const coveBounceRef = useRef<THREE.PointLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const accentLightRef = useRef<THREE.PointLight>(null);

  // Precision spotlight targets locked onto front-left & rear-left wheel hubs so spokes,
  // cross-drilled rotors & red calipers pop cleanly with ZERO point-light dots on clearcoat paint
  const frontWheelTarget = useMemo(() => {
    const o = new THREE.Object3D();
    o.position.set(0.88, 0.34, 1.34);
    return o;
  }, []);
  const rearWheelTarget = useMemo(() => {
    const o = new THREE.Object3D();
    o.position.set(0.88, 0.36, -1.24);
    return o;
  }, []);

  const desiredKeyPos = useRef(new THREE.Vector3(2.4, 9.8, 3.2));
  const desiredAccentPos = useRef(new THREE.Vector3(4.6, 2.2, 4.4));
  const desiredAccentColor = useRef(new THREE.Color('#faf6ef'));
  const cockpitKeyCol = useMemo(() => new THREE.Color('#eef4ff'), []);
  const cockpitWarmCol = useMemo(() => new THREE.Color('#ffd8b8'), []);
  const lastShadowKeyPos = useRef(new THREE.Vector3(999, 999, 999));
  const lastShadowTime = useRef(-1);
  const { gl } = useThree();

  // Zero-recompile smart shadow map gating: skip redundant PCF shadow raster passes
  // when deep inside the cockpit or when studio geometry & key light are completely static.
  useEffect(() => {
    const prevAuto = gl.shadowMap.autoUpdate;
    gl.shadowMap.autoUpdate = false;
    gl.shadowMap.needsUpdate = true;
    return () => {
      gl.shadowMap.autoUpdate = prevAuto;
    };
  }, [gl]);

  useFrame((state, delta) => {
    const cabin = scrollDirector.cabinFocus;
    if (coveBounceRef.current) {
      // Reuse existing coveBounceRef pointLight inside the cabin during Cockpit Fly-Through (ZERO shader recompile!)
      coveBounceRef.current.color.copy(accent.value).lerp(cockpitWarmCol, cabin);
      coveBounceRef.current.position.set(
        THREE.MathUtils.lerp(-2.9, -0.22, cabin),
        THREE.MathUtils.lerp(0.92, 1.12, cabin),
        THREE.MathUtils.lerp(-4.8, -0.24, cabin)
      );
      coveBounceRef.current.distance = THREE.MathUtils.lerp(8.8, 3.0, cabin);
      coveBounceRef.current.intensity =
        1.25 * scrollDirector.coveBrightness + cabin * 0.92;
    }
    const dt = Math.min(delta, 0.05);
    const lerpAlpha = 1 - Math.exp(-dt * 2.4);
    const mood = overrideLighting ?? CAMERA_SHOT_MAP[activeShot].lighting;
    const t = state.clock.elapsedTime;

    // Gentle living micro-sweep of the Cycles studio HDRI as the user orbits
    const eye = state.camera.position;
    const heading = Math.atan2(eye.x, eye.z);
    const baseHeading = Math.PI * 0.5;
    const sweep = reducedMotion
      ? baseHeading
      : baseHeading + 0.16 * Math.sin(heading - 0.62) + 0.015 * Math.sin(t * 0.4);
    state.scene.environmentRotation.y = THREE.MathUtils.damp(
      state.scene.environmentRotation.y,
      sweep,
      4.0,
      dt
    );

    const px = reducedMotion ? 0 : pointerRef.current.x;
    const py = reducedMotion ? 0 : pointerRef.current.y;

    if (keyLightRef.current) {
      const targetIntensity = (cover ? 0.88 : mood.keyIntensity) * scrollDirector.keyIntensityMul;
      const kx = cover ? 2.4 : mood.keyPosition[0];
      const ky = cover ? 9.8 : mood.keyPosition[1];
      const kz = cover ? 3.2 : mood.keyPosition[2];

      desiredKeyPos.current.set(kx + px * 0.45, ky + py * 0.25, kz - px * 0.25);
      keyLightRef.current.position.lerp(desiredKeyPos.current, lerpAlpha);
      keyLightRef.current.intensity = THREE.MathUtils.lerp(
        keyLightRef.current.intensity,
        targetIntensity,
        lerpAlpha
      );
    }

    if (accentLightRef.current) {
      const breath = reducedMotion ? 1 : 0.98 + 0.02 * Math.sin(t * 0.5);
      // Position soft overhead fill BEHIND seats so ZERO white specular point-light dot glares on OLED screens!
      const ax = cover ? THREE.MathUtils.lerp(4.6, 0.16, cabin) : mood.rimAccentPosition[0];
      const ay = cover ? THREE.MathUtils.lerp(1.85, 1.14, cabin) : mood.rimAccentPosition[1];
      const az = cover ? THREE.MathUtils.lerp(4.4, -0.48, cabin) : mood.rimAccentPosition[2];
      const aInt = cover
        ? THREE.MathUtils.lerp(0.16, 0.76, cabin)
        : mood.rimAccentIntensity;

      desiredAccentPos.current.set(ax + px * 0.3 * (1 - cabin), ay + py * 0.15 * (1 - cabin), az);
      desiredAccentColor.current.set(cover ? '#fbf7f1' : mood.rimAccentColor).lerp(cockpitKeyCol, cabin);

      accentLightRef.current.distance = THREE.MathUtils.lerp(9.5, 2.6, cabin);
      accentLightRef.current.position.lerp(desiredAccentPos.current, cabin > 0.05 ? 0.35 : lerpAlpha);
      accentLightRef.current.color.lerp(desiredAccentColor.current, lerpAlpha);
      accentLightRef.current.intensity = THREE.MathUtils.lerp(
        accentLightRef.current.intensity,
        aInt * breath,
        cabin > 0.05 ? 0.35 : lerpAlpha
      );
    }

    // Re-rasterize PCF directional shadow map ONLY when needed (zero shader recompile!).
    // Completely skipped when camera is deep inside the cockpit (`cabin > 0.56`)!
    if (quality.tier !== 'low') {
      const keyMoved =
        keyLightRef.current !== null &&
        keyLightRef.current.position.distanceToSquared(lastShadowKeyPos.current) > 0.0004;
      const sceneAnimating =
        !cover ||
        scrollDirector.studioBreakup > 0.004 ||
        scrollDirector.floorFracture > 0.004 ||
        scrollDirector.trackReveal > 0.004 ||
        scrollDirector.brickShatter > 0.004 ||
        scrollDirector.journey > 0.94 ||
        !hoverState.stoneLanded[3] ||
        paintSplashState.active ||
        hoverState.carEnergy > 0.004 ||
        seismicState.shockEnergy > 0.004 ||
        keyMoved;
      // The car casts hundreds of shadow draws. Keep their update rate
      // independent of display refresh while the track and wheels move.
      const interval = quality.tier === 'medium' ? 1 / 30 : 1 / 60;
      if (cabin < 0.56 && sceneAnimating && (t - lastShadowTime.current >= interval - .001 || t < lastShadowTime.current)) {
        lastShadowTime.current = t;
        gl.shadowMap.needsUpdate = true;
        if (keyLightRef.current) lastShadowKeyPos.current.copy(keyLightRef.current.position);
      }
    }
  });

  return (
    <>
      <CyclesStudioHDRI />

      {/* Minimal ambient floor — keeps wheel wells & intake cavities velvet-dark */}
      <ambientLight intensity={0.035} color="#d6d3ce" />

      {/* Overhead studio key light WITH real PCF shadows active on Hero (crisp 5600K daylight tone) */}
      <directionalLight
        ref={keyLightRef}
        position={[2.4, 9.8, 3.2]}
        intensity={0.86}
        color="#fbfdff"
        castShadow={quality.tier !== 'low'}
        shadow-mapSize-width={quality.shadowMapSize}
        shadow-mapSize-height={quality.shadowMapSize}
        shadow-camera-left={-7.8}
        shadow-camera-right={7.8}
        shadow-camera-top={7.8}
        shadow-camera-bottom={-7.8}
        shadow-camera-near={2.0}
        shadow-camera-far={23.0}
        shadow-bias={-0.00022}
        shadow-normalBias={0.025}
        shadow-radius={3.5}
      />

      {/* Subtle broad front ambient fill (kept low on Hero so Cycles HDRI softboxes create seamless liquid paint rolloff with zero point-light dots) */}
      <pointLight
        ref={accentLightRef}
        position={[4.6, 1.85, 4.4]}
        intensity={0.16}
        distance={9.5}
        decay={2}
        color="#fbf7f1"
      />

      {/* Narrow-cone studio wheel spotlights aimed strictly at front & rear wheel hubs (zero specular spillover onto Chalk bumper/fender paint) */}
      <primitive object={frontWheelTarget} />
      <primitive object={rearWheelTarget} />
      <spotLight
        position={[2.75, 0.4, 1.36]}
        target={frontWheelTarget}
        angle={0.27}
        penumbra={0.85}
        intensity={2.65}
        distance={3.6}
        decay={2}
        color="#f3f6fb"
      />
      <spotLight
        position={[2.75, 0.42, -1.24]}
        target={rearWheelTarget}
        angle={0.27}
        penumbra={0.85}
        intensity={2.9}
        distance={3.8}
        decay={2}
        color="#f3f6fb"
      />

      {/* Restrained warm architectural cove rim bounce kissing strictly the rear-most haunch */}
      <pointLight
        ref={coveBounceRef}
        position={[-2.9, 0.92, -4.8]}
        intensity={1.25}
        distance={8.8}
        decay={2}
      />
    </>
  );
}
