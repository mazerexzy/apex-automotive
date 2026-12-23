import { useLoader } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { assetUrl } from '../config/assetUrl';
import { VEHICLE_ASSET_CONTRACT } from '../config/vehicleAsset';

export const PRELOAD_MODEL_URLS = [
  VEHICLE_ASSET_CONTRACT.expectedModelUrl,
  assetUrl('/models/apex-stone-monolith.glb'),
] as const;

export const PRELOAD_BRICK_META_URL = assetUrl('/models/apex-brick-meta.json');
export const PRELOAD_HDRI_URL = assetUrl('/hall/apex_studio_vault.exr');

const maps = {
  floor: 'concrete_floor_02_Diffuse.jpg',
  floorNormal: 'concrete_floor_02_nor_gl.jpg',
  floorRough: 'concrete_floor_02_Rough.jpg',
  wall: 'concrete_wall_007_Diffuse.jpg',
  wallNormal: 'concrete_wall_007_nor_gl.jpg',
  wallRough: 'concrete_wall_007_Rough.jpg',
  wallGi: 'hall_wall_neutral_gi.jpg',
  ceiling: 'hall_ceiling_gi.jpg',
  outerCeiling: 'hall_outer_ceiling_gi.jpg',
  floorGi: 'hall_floor_neutral_gi.jpg',
  floorCove: 'hall_floor_cove_gi.jpg',
  shadow: 'porsche_cycles_shadow.png',
};

const names = Object.keys(maps) as (keyof typeof maps)[];
const textureUrls = names.map(key => assetUrl('/hall/' + maps[key]));

// R3F caches by loader AND the full ordered URL list. Every act shares
// one batch. Materials configure sampling before the first GPU upload.
export function useStudioMaps() {
  const textures = useLoader(THREE.TextureLoader, textureUrls);
  return Object.fromEntries(names.map((key, i) => [key, textures[i]])) as Record<keyof typeof maps, THREE.Texture>;
}

export type PreloadStageStatus = 'pending' | 'active' | 'done';

export interface PreloadStageItem {
  id: 'models' | 'textures' | 'shaders' | 'stage';
  index: string;
  label: string;
  status: PreloadStageStatus;
}

export interface PreloadSnapshot {
  /** Strictly monotonic overall progress [0 .. 100] */
  percent: number;
  /** True once ALL models, textures, Cycles HDRI PMREM & GPU shaders are warm */
  experienceReady: boolean;
  /** True when Stage 01 + Stage 02 assets are all mounted and ready for GPU warmup */
  assetsReadyForWarmup: boolean;
  /** Detailed 4-stage pipeline status for the designer preloader UI */
  stages: readonly PreloadStageItem[];
  /** Individual readiness booleans (useful for diagnostics & QA) */
  flags: {
    vehicleMounted: boolean;
    monolithMounted: boolean;
    deconstructionMounted: boolean;
    trackMounted: boolean;
    brickMetaReady: boolean;
    hdriReady: boolean;
    shadersWarmed: boolean;
    stageCalibrated: boolean;
  };
}

export interface BrickMetaPayload {
  version: number;
  letters: Record<string, [number, number, number, number, number, number, number][]>;
}

let preloadsStarted = false;
let brickMetaPromise: Promise<BrickMetaPayload | null> | null = null;

/**
 * Localhost-only QA preview override so the designer preloader can be visually
 * inspected at any exact percentage (e.g. `?loaderPreview=0.78`).
 */
export function parseLoaderPreviewOverride(): number | null {
  if (typeof window === 'undefined') return null;
  const host = window.location.hostname;
  if (host !== '127.0.0.1' && host !== 'localhost') return null;
  const raw = new URLSearchParams(window.location.search).get('loaderPreview');
  if (raw === null) return null;
  const n = Number(raw);
  if (!Number.isFinite(n)) return null;
  return Math.max(0, Math.min(1, n > 1 ? n / 100 : n));
}

const state = {
  loaderProgress: 0, // [0 .. 1] from drei useProgress
  vehicleMounted: false,
  monolithMounted: false,
  deconstructionMounted: false,
  trackMounted: false,
  brickMetaReady: false,
  hdriProgress: 0, // [0 .. 1] from EXRLoader
  hdriReady: false,
  shaderWarmupProgress: 0, // [0 .. 1] from ScenePrewarmer
  shadersWarmed: false,
  stageCalibrationProgress: 0, // [0 .. 1] final settled main frames
  stageCalibrated: false,
  experienceReady: false,
  maxReportedPercent: 0,
};

type Listener = (snapshot: PreloadSnapshot) => void;
const listeners = new Set<Listener>();

let cachedSnapshot: PreloadSnapshot | null = null;

function computeSnapshot(): PreloadSnapshot {
  const modelsCount =
    (state.vehicleMounted ? 0.45 : 0) +
    (state.monolithMounted ? 0.25 : 0) +
    (state.brickMetaReady ? 0.10 : 0) +
    (state.deconstructionMounted ? 0.10 : 0) +
    (state.trackMounted ? 0.10 : 0);

  const modelsAllDone =
    state.vehicleMounted &&
    state.monolithMounted &&
    state.deconstructionMounted &&
    state.trackMounted &&
    state.brickMetaReady;

  const modelsFrac = modelsAllDone
    ? 1
    : Math.max(modelsCount, Math.min(0.86, state.loaderProgress * 0.86));

  const texturesDone = state.hdriReady && modelsAllDone;
  const texturesFrac = texturesDone
    ? 1
    : Math.min(0.95, state.hdriProgress * 0.65 + state.loaderProgress * 0.35);

  const assetsReadyForWarmup = modelsAllDone && state.hdriReady;

  const shadersFrac = state.shadersWarmed ? 1 : state.shaderWarmupProgress;
  const stageFrac = state.stageCalibrated ? 1 : state.stageCalibrationProgress;

  // Weighted pipeline progress:
  //   01 Models (42%) + 02 HDRI & Maps (28%) + 03 GPU Shader Warmup (22%) + 04 Stage Calibration (8%)
  const rawPercent = state.experienceReady
    ? 100
    : Math.min(
        99,
        Math.round(
          modelsFrac * 42 +
            texturesFrac * 28 +
            shadersFrac * 22 +
            stageFrac * 8
        )
      );

  if (rawPercent > state.maxReportedPercent) {
    state.maxReportedPercent = rawPercent;
  }

  const percent = state.experienceReady ? 100 : state.maxReportedPercent;

  const stage1Status: PreloadStageStatus = modelsAllDone ? 'done' : 'active';
  const stage2Status: PreloadStageStatus = texturesDone
    ? 'done'
    : modelsAllDone || state.hdriProgress > 0.05
      ? 'active'
      : 'pending';
  const stage3Status: PreloadStageStatus = state.shadersWarmed
    ? 'done'
    : assetsReadyForWarmup
      ? 'active'
      : 'pending';
  const stage4Status: PreloadStageStatus = state.experienceReady
    ? 'done'
    : state.shadersWarmed
      ? 'active'
      : 'pending';

  return {
    percent,
    experienceReady: state.experienceReady,
    assetsReadyForWarmup,
    stages: [
      { id: 'models', index: '01', label: 'CHASSIS & CABIN GLB', status: stage1Status },
      { id: 'textures', index: '02', label: 'CYCLES HDRI & MAPS', status: stage2Status },
      { id: 'shaders', index: '03', label: 'GPU SHADER WARMUP', status: stage3Status },
      { id: 'stage', index: '04', label: 'CALIBRATING STAGE', status: stage4Status },
    ],
    flags: {
      vehicleMounted: state.vehicleMounted,
      monolithMounted: state.monolithMounted,
      deconstructionMounted: state.deconstructionMounted,
      trackMounted: state.trackMounted,
      brickMetaReady: state.brickMetaReady,
      hdriReady: state.hdriReady,
      shadersWarmed: state.shadersWarmed,
      stageCalibrated: state.stageCalibrated,
    },
  };
}

function emit() {
  cachedSnapshot = computeSnapshot();
  listeners.forEach((fn) => fn(cachedSnapshot!));
}

export function getPreloadSnapshot(): PreloadSnapshot {
  if (!cachedSnapshot) {
    cachedSnapshot = computeSnapshot();
  }
  return cachedSnapshot;
}

export function subscribePreload(listener: Listener): () => void {
  listeners.add(listener);
  listener(getPreloadSnapshot());
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Fetches `/models/apex-brick-meta.json` exactly once and shares the parsed payload
 * across preloader startup & `StoneMonolithDrop`.
 */
export function getBrickMetaPromise(): Promise<BrickMetaPayload | null> {
  if (!brickMetaPromise) {
    brickMetaPromise = fetch(PRELOAD_BRICK_META_URL)
      .then((res) => (res.ok ? (res.json() as Promise<BrickMetaPayload>) : null))
      .then((json) => {
        if (!state.brickMetaReady) {
          state.brickMetaReady = true;
          emit();
        }
        return json?.letters ? json : null;
      })
      .catch(() => {
        if (!state.brickMetaReady) {
          state.brickMetaReady = true;
          emit();
        }
        return null;
      });
  }
  return brickMetaPromise;
}

/**
 * Kick off parallel preloading of EVERY 3D Draco GLB, brick physics JSON, and all 12
 * studio/track/rock/GI/shadow textures the instant the application boots.
 */
export function preloadAllStudioAssets() {
  if (preloadsStarted || typeof window === 'undefined') return;
  preloadsStarted = true;

  // Hook Three.js DefaultLoadingManager directly so real file downloads stream smoothly
  // into the preloader from t=0ms (even before React Suspense mounts WebGL subtrees).
  const prevOnProgress = THREE.DefaultLoadingManager.onProgress;
  THREE.DefaultLoadingManager.onProgress = (url, loaded, total) => {
    prevOnProgress?.(url, loaded, total);
    if (total > 0) {
      reportLoaderProgress((loaded / total) * 100);
    }
  };

  for (const url of PRELOAD_MODEL_URLS) {
    useGLTF.preload(url, VEHICLE_ASSET_CONTRACT.dracoDecoderPath);
  }
  useLoader.preload(THREE.TextureLoader, textureUrls);
  void getBrickMetaPromise();
}

export function reportLoaderProgress(progress0to100: number) {
  const norm = Math.max(0, Math.min(1, progress0to100 / 100));
  if (Math.abs(norm - state.loaderProgress) < 0.01) return;
  state.loaderProgress = Math.max(state.loaderProgress, norm);
  emit();
}

// A restored WebGL context has no programs or textures, even when its
// decoded assets are still cached. Keep download progress across retries.
export function resetGpuReadiness(retryDownloads = false) {
  if (retryDownloads) {
    // Suspense also caches rejected promises. A manual retry needs fresh requests.
    for (const url of PRELOAD_MODEL_URLS) useGLTF.clear(url);
    useLoader.clear(THREE.TextureLoader, textureUrls);
    state.brickMetaReady = false;
    brickMetaPromise = null;
    void getBrickMetaPromise();
  }
  state.vehicleMounted = state.monolithMounted = state.deconstructionMounted = state.trackMounted = false;
  state.hdriReady = state.shadersWarmed = state.stageCalibrated = state.experienceReady = false;
  state.hdriProgress = state.shaderWarmupProgress = state.stageCalibrationProgress = 0;
  state.maxReportedPercent = Math.min(state.maxReportedPercent, 69);
  emit();
}

export function markVehicleMounted() {
  if (state.vehicleMounted) return;
  state.vehicleMounted = true;
  emit();
}

export function markMonolithMounted() {
  if (state.monolithMounted) return;
  state.monolithMounted = true;
  emit();
}

export function markDeconstructionMounted() {
  if (state.deconstructionMounted) return;
  state.deconstructionMounted = true;
  emit();
}

export function markTrackMounted() {
  if (state.trackMounted) return;
  state.trackMounted = true;
  emit();
}

export function reportHdriProgress(fraction0to1: number) {
  const clamped = Math.max(0, Math.min(1, fraction0to1));
  if (clamped <= state.hdriProgress + 0.02 && clamped < 1) return;
  state.hdriProgress = clamped;
  emit();
}

export function markHdriReady() {
  if (state.hdriReady) return;
  state.hdriProgress = 1;
  state.hdriReady = true;
  emit();
}

export function reportShaderWarmupProgress(fraction0to1: number) {
  const clamped = Math.max(0, Math.min(1, fraction0to1));
  if (clamped <= state.shaderWarmupProgress && clamped < 1) return;
  state.shaderWarmupProgress = clamped;
  if (clamped >= 1) {
    state.shadersWarmed = true;
  }
  emit();
}

export function reportStageCalibrationProgress(fraction0to1: number) {
  const clamped = Math.max(0, Math.min(1, fraction0to1));
  if (clamped <= state.stageCalibrationProgress && clamped < 1) return;
  state.stageCalibrationProgress = clamped;
  if (clamped >= 1) {
    state.stageCalibrated = true;
  }
  emit();
}

export function markExperienceReady() {
  if (state.experienceReady) return;
  if (!getPreloadSnapshot().assetsReadyForWarmup || !state.shadersWarmed || !state.stageCalibrated) return;
  state.experienceReady = true;
  state.maxReportedPercent = 100;
  emit();
}
