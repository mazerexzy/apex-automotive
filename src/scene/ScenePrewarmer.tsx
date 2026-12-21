import { useEffect, useRef } from 'react';
import { useProgress } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  getPreloadSnapshot,
  markExperienceReady,
  reportLoaderProgress,
  reportShaderWarmupProgress,
  reportStageCalibrationProgress,
} from '../animations/preloadBus';

interface SavedVisibility {
  obj: THREE.Object3D;
  visible: boolean;
  frustumCulled: boolean;
}

const MATERIAL_TEX_KEYS = [
  'map',
  'normalMap',
  'roughnessMap',
  'metalnessMap',
  'emissiveMap',
  'aoMap',
  'alphaMap',
  'bumpMap',
  'clearcoatNormalMap',
  'clearcoatRoughnessMap',
  'envMap',
] as const;

function collectAllSceneTextures(scene: THREE.Scene): THREE.Texture[] {
  const seen = new Set<THREE.Texture>();
  const list: THREE.Texture[] = [];
  const addTex = (val: unknown) => {
    if (val instanceof THREE.Texture && !seen.has(val)) {
      seen.add(val);
      list.push(val);
    }
  };

  addTex(scene.environment);

  scene.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    const matOrList = mesh.material;
    if (!matOrList) return;
    const mats = Array.isArray(matOrList) ? matOrList : [matOrList];
    for (const mat of mats) {
      if (!mat) continue;
      const rec = mat as unknown as Record<string, unknown>;
      for (const key of MATERIAL_TEX_KEYS) {
        addTex(rec[key]);
      }
      if (mat instanceof THREE.ShaderMaterial && mat.uniforms) {
        for (const u of Object.values(mat.uniforms)) {
          if (u) addTex(u.value);
        }
      }
    }
  });

  return list;
}

function unhideAllSubtrees(scene: THREE.Scene): SavedVisibility[] {
  const saved: SavedVisibility[] = [];
  scene.traverse((obj) => {
    if (obj instanceof THREE.Light) return;
    if (!obj.visible || obj.frustumCulled) {
      saved.push({
        obj,
        visible: obj.visible,
        frustumCulled: obj.frustumCulled,
      });
      obj.visible = true;
      obj.frustumCulled = false;
    }
  });
  return saved;
}

function restoreSubtrees(saved: SavedVisibility[]) {
  for (let i = 0; i < saved.length; i++) {
    const item = saved[i];
    item.obj.visible = item.visible;
    item.obj.frustumCulled = item.frustumCulled;
  }
}

/**
 * Zero-Freeze GPU Pre-Warming & Stage Calibration Director:
 * Runs while the luxury preloader curtain covers the viewport, guaranteeing that:
 * 1. Every texture across all 4 acts is uploaded to VRAM (`gl.initTexture`) in staggered ticks.
 * 2. Every hidden-on-mount subtree (`StudioDeconstruction`, `MidnightRaceTrack`,
 *    `PorscheTrackShowcaseFX`, `PorscheHoverEffects`, `StoneMonolithDrop` shards/sparks)
 *    is temporarily revealed for `gl.compile(scene, camera)` + a 64x64 offscreen PSO warmup
 *    render so scrolling from Studio -> Shatter -> Track -> Cockpit -> Return has ZERO
 *    mid-scroll ANGLE/D3D11 shader compilation stutters!
 * 3. Only after 2 full-resolution frames settle does it signal `onExperienceReady`.
 */
export function ScenePrewarmer({
  onExperienceReady,
}: {
  onExperienceReady?: () => void;
}) {
  const { gl, scene, camera } = useThree();
  const { progress } = useProgress();
  const stageRef = useRef<'waiting' | 'tex-1' | 'tex-2' | 'compile' | 'pso' | 'settle-1' | 'settle-2' | 'done'>('waiting');
  const texturesRef = useRef<THREE.Texture[]>([]);
  const readyCallbackRef = useRef(onExperienceReady);
  readyCallbackRef.current = onExperienceReady;

  // Forward real Three.js DefaultLoadingManager progress into preloadBus
  useEffect(() => {
    reportLoaderProgress(progress);
  }, [progress]);

  // Safety fail-safe so no degraded browser/GPU can ever remain trapped behind the preloader
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (stageRef.current !== 'done') {
        stageRef.current = 'done';
        markExperienceReady();
        readyCallbackRef.current?.();
      }
    }, 14000);
    return () => window.clearTimeout(timer);
  }, []);

  useFrame(() => {
    const phase = stageRef.current;
    if (phase === 'done') return;

    if (phase === 'waiting') {
      const snap = getPreloadSnapshot();
      if (!snap.assetsReadyForWarmup) return;
      texturesRef.current = collectAllSceneTextures(scene);
      stageRef.current = 'tex-1';
      reportShaderWarmupProgress(0.12);
      return;
    }

    if (phase === 'tex-1') {
      const list = texturesRef.current;
      const half = Math.ceil(list.length * 0.5);
      for (let i = 0; i < half; i++) {
        try {
          gl.initTexture(list[i]);
        } catch {
          // Ignore any procedural/uninitialized data texture gracefully
        }
      }
      stageRef.current = 'tex-2';
      reportShaderWarmupProgress(0.36);
      return;
    }

    if (phase === 'tex-2') {
      const list = texturesRef.current;
      const half = Math.ceil(list.length * 0.5);
      for (let i = half; i < list.length; i++) {
        try {
          gl.initTexture(list[i]);
        } catch {
          // Ignore gracefully
        }
      }
      texturesRef.current = [];
      stageRef.current = 'compile';
      reportShaderWarmupProgress(0.58);
      return;
    }

    if (phase === 'compile') {
      const saved = unhideAllSubtrees(scene);
      try {
        scene.updateMatrixWorld(true);
        gl.compile(scene, camera);
      } catch {
        // Fallback cleanly if a shader extension is unavailable
      } finally {
        restoreSubtrees(saved);
      }
      stageRef.current = 'pso';
      reportShaderWarmupProgress(0.84);
      return;
    }

    if (phase === 'pso') {
      // Tiny 64x64 offscreen draw pass forces ANGLE/D3D11/Metal driver PSO linking
      // & vertex buffer uploads for every hidden InstancedMesh & custom ShaderMaterial!
      const prevTarget = gl.getRenderTarget();
      const warmRT = new THREE.WebGLRenderTarget(64, 64, {
        minFilter: THREE.NearestFilter,
        magFilter: THREE.NearestFilter,
        depthBuffer: true,
        stencilBuffer: false,
      });
      const saved = unhideAllSubtrees(scene);
      try {
        gl.shadowMap.needsUpdate = true;
        gl.setRenderTarget(warmRT);
        gl.render(scene, camera);
      } catch {
        // Ignore gracefully
      } finally {
        gl.setRenderTarget(prevTarget);
        restoreSubtrees(saved);
        warmRT.dispose();
      }
      stageRef.current = 'settle-1';
      reportShaderWarmupProgress(1.0);
      reportStageCalibrationProgress(0.35);
      return;
    }

    if (phase === 'settle-1') {
      gl.shadowMap.needsUpdate = true;
      stageRef.current = 'settle-2';
      reportStageCalibrationProgress(0.75);
      return;
    }

    if (phase === 'settle-2') {
      stageRef.current = 'done';
      reportStageCalibrationProgress(1.0);
      markExperienceReady();
      readyCallbackRef.current?.();
    }
  });

  return null;
}
