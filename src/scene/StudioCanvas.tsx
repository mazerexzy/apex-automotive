import { resetGpuReadiness, subscribePreload } from '../animations/preloadBus';
import { visitCollection } from '../animations/story';
import { Component, type ComponentProps, type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

type CanvasGLFactory = Extract<ComponentProps<typeof Canvas>['gl'], (...args: never[]) => unknown>;
type CanvasDefaultGLProps = Parameters<CanvasGLFactory>[0];
import { assetUrl } from '../config/assetUrl';
import { detectQualityProfile, type StudioQualityProfile } from '../config/quality';
import type { VehicleCalibrationResult } from '../materials/vehicleMaterialSystem';
import type { RevealDirectorControl } from './camera/CameraDirector';
import type { CameraShotId } from './camera/cameraPresets';
import type { EngineeringDirectorControl } from './engineering/EngineeringHotspots';
import { StudioScene } from './StudioScene';

interface StudioCanvasProps {
  paused: boolean;
  cover: boolean;
  activeShot: CameraShotId;
  orbitMode: boolean;
  drsOpen: boolean;
  reveal: RevealDirectorControl;
  engineering: EngineeringDirectorControl;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  resetSignal: number;
  onVehicleReady?: (result: VehicleCalibrationResult) => void;
  introDone: boolean;
  onExperienceReady?: () => void;
  onWebGLUnavailableChange?: (unavailable: boolean) => void;
  onOrbitStateChange?: (isModified: boolean) => void;
  onAutoOrbitPause?: () => void;
}

interface ErrorBoundaryProps {
  children: ReactNode;
  onError?: (message: string) => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('[APEX 3D Studio] WebGL ErrorBoundary caught:', error);
    this.props.onError?.(error.message || 'Error creating WebGL context.');
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

/**
 * Cross-browser WebGLRenderer factory (Chrome, Firefox, Safari, Edge).
 * Falls back cleanly across 3 capability tiers because Firefox on Windows hybrid GPUs
 * often rejects `powerPreference: 'high-performance'` or MSAA WebGL2 contexts.
 */
function createCrossBrowserRenderer(
  defaultProps: CanvasDefaultGLProps,
  preferAntialias: boolean
): THREE.WebGLRenderer {
  const canvas = defaultProps.canvas as HTMLCanvasElement;

  const configure = (renderer: THREE.WebGLRenderer) => {
    renderer.toneMapping = THREE.AgXToneMapping;
    renderer.toneMappingExposure = 1.05;
    return renderer;
  };

  // Tier 1: Default GPU preference (avoids Firefox hybrid-GPU rejection of 'high-performance')
  try {
    return configure(
      new THREE.WebGLRenderer({
        canvas,
        antialias: preferAntialias,
        alpha: true,
        depth: true,
        stencil: false,
        powerPreference: 'default',
        failIfMajorPerformanceCaveat: false,
      })
    );
  } catch {
    // Fall through to Tier 2
  }

  // Tier 2: Disable MSAA (fixes Firefox ANGLE/D3D11 MSAA context allocation failures)
  try {
    return configure(
      new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: true,
        depth: true,
        stencil: false,
        powerPreference: 'default',
        failIfMajorPerformanceCaveat: false,
      })
    );
  } catch {
    // Fall through to Tier 3
  }

  // Tier 3: Explicit raw WebGL2 -> WebGL1 context acquisition
  const attrs: WebGLContextAttributes = {
    antialias: false,
    alpha: true,
    depth: true,
    stencil: false,
    preserveDrawingBuffer: false,
    failIfMajorPerformanceCaveat: false,
  };
  const rawContext =
    (canvas.getContext('webgl2', attrs) as WebGL2RenderingContext | null) ||
    (canvas.getContext('webgl', attrs) as WebGLRenderingContext | null) ||
    (canvas.getContext('experimental-webgl', attrs) as WebGLRenderingContext | null);

  if (!rawContext) {
    throw new Error(
      'WebGL is disabled or blocked by your browser GPU settings (check Firefox hardware acceleration / webgl.disabled).'
    );
  }

  return configure(
    new THREE.WebGLRenderer({
      canvas,
      context: rawContext,
      antialias: false,
      alpha: true,
    })
  );
}

/**
 * Lives INSIDE <Canvas> so its useEffect cleanup runs BEFORE R3F tears down
 * the WebGL renderer on intentional unmounts.
 */
function WebGLContextGuard({ onGenuineContextLost }: { onGenuineContextLost: () => void }) {
  const gl = useThree((state) => state.gl);

  useEffect(() => {
    let detached = false;
    const canvas = gl.domElement;

    const handleLost = (event: Event) => {
      if (detached) return;
      event.preventDefault();
      onGenuineContextLost();
    };

    canvas.addEventListener('webglcontextlost', handleLost, false);
    return () => {
      detached = true;
      canvas.removeEventListener('webglcontextlost', handleLost, false);
    };
  }, [gl, onGenuineContextLost]);

  return null;
}

function maxResolution(quality: StudioQualityProfile) {
  const budget = quality.tier === 'low' ? 800000 : quality.tier === 'medium' ? 1250000 : 1850000;
  return Math.min(quality.dpr[1], 1.75, window.devicePixelRatio || 1,
    Math.sqrt(budget / Math.max(1, window.innerWidth * window.innerHeight)));
}

// Keep the chosen DPR in the Canvas prop. Otherwise each React update resets
// R3F to the device DPR and reallocates all three HDR targets during scroll.
function PixelBudget({ paused, quality, active, setDpr }: {
  paused: boolean;
  quality: StudioQualityProfile;
  active: boolean;
  setDpr: (value: number) => void;
}) {
  const size = useThree(state => state.size);
  const sample = useRef({ seconds: 0, frames: 0, slow: 0, fast: 0 });
  const maximum = maxResolution(quality);
  useEffect(() => {
    sample.current = { seconds: 0, frames: 0, slow: 0, fast: 0 };
    setDpr(maximum);
  }, [maximum, setDpr]);
  useFrame(({gl}, dt) => {
    if (!active || paused || document.hidden || dt > 2) return;
    const s = sample.current;
    s.frames++;
    s.seconds += dt;
    if (s.seconds < 1.0) return;
    const fps = s.frames / s.seconds;
    s.slow = fps < 42 ? s.slow + 1 : 0;
    s.fast = fps > 56 ? s.fast + 1 : 0;
    s.seconds = s.frames = 0;
    const current = gl.getPixelRatio();
    const floor = Math.min(maximum, Math.max(maximum * .72, 360 / Math.max(1, Math.min(size.width, size.height))));
    if (s.slow >= (fps < 26 ? 1 : 2) && current > floor) {
      setDpr(Math.max(floor, current - (fps < 26 ? .3 : .15)));
      s.slow = 0;
    } else if (s.fast >= 8 && current < maximum) {
      setDpr(Math.min(maximum, current + .1));
      s.fast = 0;
    }
  });
  return null;
}

const MAX_AUTO_RECOVERIES = 3;

export function StudioCanvas({
  paused,
  cover,
  activeShot,
  orbitMode,
  drsOpen,
  reveal,
  engineering,
  pointerRef,
  reducedMotion,
  resetSignal,
  onVehicleReady,
  introDone,
  onExperienceReady,
  onWebGLUnavailableChange,
  onOrbitStateChange,
  onAutoOrbitPause,
}: StudioCanvasProps) {
  const [quality, setQuality] = useState<StudioQualityProfile>(() => detectQualityProfile());
  const [dpr, setDpr] = useState(() => maxResolution(quality));
  const [canvasKey, setCanvasKey] = useState(0);
  const [status, setStatus] = useState<'active' | 'recovering' | 'unavailable'>('active');
  const [errorReason, setErrorReason] = useState<string | null>(null);
  const recoveryAttemptsRef = useRef(0);
  const retryTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleResize = () => setQuality(detectQualityProfile());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    onWebGLUnavailableChange?.(status === 'unavailable');
  }, [status, onWebGLUnavailableChange]);

  // A stalled request must not masquerade as a successful warmup. Show
  // the existing accessible fallback with Retry if there is no progress.
  useEffect(() => {
    if (status !== 'active') return;
    let timer: number | undefined;
    const stop = subscribePreload(({ experienceReady }) => {
      window.clearTimeout(timer);
      if (experienceReady) return;
      timer = window.setTimeout(() => {
        setErrorReason('Loading stopped. Check your connection and retry.');
        setStatus('unavailable');
      }, 120000);
    });
    return () => { stop(); window.clearTimeout(timer); };
  }, [status, canvasKey]);

  const triggerCleanRemount = useCallback(() => {
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }

    if (recoveryAttemptsRef.current >= MAX_AUTO_RECOVERIES) {
      setErrorReason('WebGL GPU context could not be restored automatically.');
      setStatus('unavailable');
      return;
    }

    setStatus('recovering');

    const remount = () => {
      if (document.visibilityState !== 'visible') return;
      recoveryAttemptsRef.current += 1;
      resetGpuReadiness();
      setCanvasKey((k) => k + 1);
      setStatus('active');
    };

    if (document.visibilityState === 'visible') {
      retryTimerRef.current = window.setTimeout(remount, 800);
    }
  }, []);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && status === 'recovering') {
        triggerCleanRemount();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [status, triggerCleanRemount]);

  useEffect(() => {
    return () => {
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
      }
    };
  }, []);

  const handleVehicleReady = useCallback(
    (result: VehicleCalibrationResult) => {
      recoveryAttemptsRef.current = 0;
      setErrorReason(null);
      setStatus('active');
      onVehicleReady?.(result);
    },
    [onVehicleReady]
  );

  const handleBoundaryError = useCallback((message: string) => {
    setErrorReason(message);
    setStatus('unavailable');
  }, []);

  const handleManualReload = useCallback(() => {
    recoveryAttemptsRef.current = 0;
    setErrorReason(null);
    resetGpuReadiness(true);
    setCanvasKey((k) => k + 1);
    setStatus('active');
  }, []);

  const glFactory = useCallback(
    (defaultProps: CanvasDefaultGLProps) =>
      {
        try {
          return createCrossBrowserRenderer(defaultProps, quality.antialias);
        } catch (err) {
          handleBoundaryError(err instanceof Error ? err.message : 'Renderer unavailable');
          throw err;
        }
      },
    [quality.antialias, handleBoundaryError]
  );

  if (status === 'unavailable') {
    return (
      <div className="hero__webgl hero__webgl--fallback" role="alert">
        <img src={assetUrl('/collection/slate-metallic-0.webp')} alt="Porsche 911 GT3 RS" />
        <div className="webgl-recovery">
          <h1 className="t-display">Porsche 911 GT3 RS</h1>
          <p className="t-body" title={errorReason ?? undefined}>3D is unavailable. Browse the studio photography or retry.</p>
          <button type="button" className="btn-primary" onClick={visitCollection}>Collection</button>
          <button type="button" className="btn-secondary" onClick={handleManualReload}>Retry 3D</button>
        </div>
      </div>
    );
  }

  if (status === 'recovering') {
    return (
      <div className="hero__webgl hero__webgl--fallback" role="status" aria-live="polite">
        <div className="webgl-recovery">
          <span className="t-eyebrow">RESTORING 3D GPU CONTEXT…</span>
        </div>
      </div>
    );
  }

  return (
    <div className="hero__webgl" role="region" aria-label="Interactive 3D Porsche 911 GT3 RS Studio">
      <WebGLErrorBoundary key={`eb-${canvasKey}`} onError={handleBoundaryError}>
        <Canvas
          frameloop={paused ? "demand" : "always"}
          key={`gl-${canvasKey}`}
          dpr={dpr}
          shadows={quality.tier !== 'low' ? 'percentage' : false}
          camera={{ fov: 34, near: 0.12, far: 280, position: [4.75, 1.55, 5.25] }}
          gl={glFactory}
        >
          <PixelBudget setDpr={setDpr} paused={paused} quality={quality} active={introDone} />
          <WebGLContextGuard onGenuineContextLost={triggerCleanRemount} />
          <StudioScene
            cover={cover}
            quality={quality}
            activeShot={activeShot}
            orbitMode={orbitMode}
            drsOpen={drsOpen}
            reveal={reveal}
            engineering={engineering}
            pointerRef={pointerRef}
            reducedMotion={reducedMotion}
            resetSignal={resetSignal}
            onVehicleReady={handleVehicleReady}
            introDone={introDone}
            onExperienceReady={onExperienceReady}
            onOrbitStateChange={onOrbitStateChange}
            onAutoOrbitPause={onAutoOrbitPause}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
