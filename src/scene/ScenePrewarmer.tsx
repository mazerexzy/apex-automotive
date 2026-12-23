import { useEffect, useRef, type MutableRefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  getPreloadSnapshot,
  markExperienceReady,
  reportShaderWarmupProgress,
  reportStageCalibrationProgress,
} from '../animations/preloadBus';

interface SavedVisibility {
  obj: THREE.Object3D;
  visible: boolean;
  frustumCulled: boolean;
}

function collectAllSceneTextures(scene: THREE.Scene): THREE.Texture[] {
  const seen = new Set<THREE.Texture>();
  const list: THREE.Texture[] = [];
  const addTex = (val: unknown) => {
    if (val instanceof THREE.Texture && !val.isRenderTargetTexture && !seen.has(val)) {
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
      for (const value of Object.values(mat)) addTex(value);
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

// Keep the actual post-processing pipeline idle until the environment and
// all materials are final. Compiling against the default framebuffer creates
// different tone mapping / output colour variants from the HDR scene target.
export function ScenePrewarmer({
  renderFrame, onExperienceReady, anisotropy,
}: {
  renderFrame: MutableRefObject<boolean>;
  onExperienceReady: () => void;
  anisotropy: number;
}) {
  const { gl, scene, camera } = useThree();
  const phase = useRef<'waiting' | 'upload' | 'compiling' | 'draw' | 'settle' | 'fence' | 'done'>('waiting');
  const queue = useRef<THREE.Texture[]>([]);
  const count = useRef(0);
  const compileStart = useRef(0);
  const fence = useRef<WebGLSync | null>(null);
  const target = useRef<THREE.WebGLRenderTarget | null>(null);

  useEffect(() => () => {
    target.current?.dispose();
    if (fence.current) (gl.getContext() as WebGL2RenderingContext).deleteSync(fence.current);
  }, [gl]);

  useFrame(() => {
    if (phase.current === 'done') return;
    if (phase.current === 'compiling') {
      // Some drivers never report KHR_parallel_shader_compile completion.
      // The real warmup draw below still has to succeed before proceeding.
      if (performance.now() - compileStart.current < 30000) return;
      phase.current = 'draw';
    }
    if (phase.current === 'waiting') {
      if (!getPreloadSnapshot().assetsReadyForWarmup) return;
      queue.current = collectAllSceneTextures(scene);
      count.current = queue.current.length;
      phase.current = 'upload';
      reportShaderWarmupProgress(.04);
      return;
    }

    if (phase.current === 'upload') {
      // Limit both the number of uploads and the CPU time spent per tick.
      const start = performance.now();
      for (let i = 0; i < 4 && queue.current.length; i++) {
        const tex = queue.current.pop()!;
        if (tex.anisotropy > anisotropy) {
          tex.anisotropy = anisotropy;
          tex.needsUpdate = true;
        }
        gl.initTexture(tex);
        if (performance.now() - start > 5) break;
      }
      reportShaderWarmupProgress(.4 - .36 * queue.current.length / Math.max(1, count.current));
      if (queue.current.length) return;

      const hdr = gl.extensions.has('EXT_color_buffer_float');
      if (hdr) target.current = new THREE.WebGLRenderTarget(48, 48, { type: THREE.HalfFloatType });
      const saved = unhideAllSubtrees(scene);
      const prev = gl.getRenderTarget();
      phase.current = 'compiling';
      compileStart.current = performance.now();
      try {
        gl.setRenderTarget(target.current);
        scene.updateMatrixWorld(true);
        // compileAsync snapshots the material list synchronously. Restore the
        // scene before yielding, even if the driver has no parallel compiler.
        gl.compileAsync(scene, camera).catch(error => {
          console.warn('Parallel shader warmup unavailable. Using the draw pass.', error);
        }).finally(() => { if (phase.current === 'compiling') phase.current = 'draw'; });
        reportShaderWarmupProgress(.63);
      } finally {
        gl.setRenderTarget(prev);
        restoreSubtrees(saved);
      }
      return;
    }

    if (phase.current === 'draw') {
      const prev = gl.getRenderTarget();
      const saved = unhideAllSubtrees(scene);
      try {
        gl.setRenderTarget(target.current);
        gl.shadowMap.needsUpdate = true;
        gl.render(scene, camera);
      } finally {
        gl.setRenderTarget(prev);
        restoreSubtrees(saved);
        target.current?.dispose();
        target.current = null;
      }
      reportShaderWarmupProgress(1);
      reportStageCalibrationProgress(.2);
      gl.shadowMap.needsUpdate = true;
      renderFrame.current = true;
      phase.current = 'settle';
      return;
    }

    const ctx = gl.getContext() as WebGL2RenderingContext;
    if (phase.current === 'settle') {
      // The first full-resolution HDR, bloom and composite frame is submitted.
      // Poll a fence instead of synchronously blocking with gl.finish().
      fence.current = ctx.fenceSync(ctx.SYNC_GPU_COMMANDS_COMPLETE, 0);
      ctx.flush();
      renderFrame.current = false;
      phase.current = 'fence';
      reportStageCalibrationProgress(.75);
      return;
    }
    if (fence.current) {
      if (ctx.clientWaitSync(fence.current, 0, 0) === ctx.TIMEOUT_EXPIRED) return;
      ctx.deleteSync(fence.current);
      fence.current = null;
    }
    phase.current = 'done';
    reportStageCalibrationProgress(1);
    markExperienceReady();
    onExperienceReady();
  }, .9);
  return null;
}
