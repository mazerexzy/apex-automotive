import { PaintControls, PaintSelector } from './PaintSelector';
import { hoverState } from '../../animations/hoverBus';
import { type Finish, FinishContext } from '../../config/finish';
import { assemble, observeStory, visitStoryPosition } from '../../animations/story';
import { type Dispatch, memo, type SetStateAction, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CAMERA_SHOT_MAP,
  CAMERA_SHOTS,
  type CameraShotId,
} from '../../scene/camera/cameraPresets';
import { StudioCanvas as CanvasStage } from '../../scene/StudioCanvas';
import { useExplodedView } from '../engineering/useExplodedView';
import type { ExperienceMode } from '../layout/Navbar';
import { useRevealPlayback } from '../reveal/useRevealPlayback';
import { CinemaCaption } from './CinemaCaption';
import { ScrollCinemaHud } from './ScrollCinemaHud';
import { StudioLoaderOverlay } from './StudioLoaderOverlay';
import { TrackCalloutOverlay } from './TrackCalloutOverlay';

const StudioCanvas = memo(CanvasStage);

interface HeroSectionProps {
  experienceMode: ExperienceMode;
  onStartReveal: () => void;
  onExitToHero: () => void;
  onBookViewing: () => void;
  finish: Finish;
  setFinish: Dispatch<SetStateAction<Finish>>;
  hidden: boolean;
}

export function HeroSection({
  experienceMode,
  onStartReveal: _onStartReveal,
  onExitToHero: _onExitToHero,
  onBookViewing: _onBookViewing,
  finish, setFinish, hidden,
}: HeroSectionProps) {
  const paintControls = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const heroCopyRef = useRef<HTMLDivElement>(null);
  const bottomDockRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [playing,setPlaying] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const handleIntroComplete = useCallback(() => setIntroDone(true), []);
  const [experienceReady, setExperienceReady] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [activeShot, setActiveShot] = useState<CameraShotId>('hero');
  const [orbitMode, setOrbitMode] = useState(false);
  const [, setIsOrbitModified] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);

  const configuring = experienceMode === 'configurator';
  const isRevealActive = experienceMode === 'reveal';
  const isEngineeringActive = experienceMode === 'engineering';
  const isSpecialMode = isRevealActive || isEngineeringActive;

  const revealPlayback = useRevealPlayback(isRevealActive, reducedMotion);
  const engineeringState = useExplodedView(isEngineeringActive, reducedMotion);

  useEffect(() => {
    setActiveShot('hero');
    setOrbitMode(false);
  }, [experienceMode]);

  const activePreset = CAMERA_SHOT_MAP[activeShot];

  const isHeroFraming = !configuring && !isSpecialMode && activeShot === 'hero';
  const choosing = isHeroFraming && atStart && introDone && experienceReady && !webglUnavailable && !playing;
  useEffect(() => observeStory(journey => setAtStart(journey < 0.024 || journey >= 0.990)), []);
  const showStudioCaption = !configuring && !isSpecialMode && activeShot !== 'hero';

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setReducedMotion(media.matches);
    syncPreference();
    media.addEventListener('change', syncPreference);
    return () => media.removeEventListener('change', syncPreference);
  }, []);



  // Clear focus cleanly if Hero buttons or bottom dock are hidden upon mode switch
  useEffect(() => {
    if (!isHeroFraming && heroCopyRef.current?.contains(document.activeElement)) {
      (document.activeElement as HTMLElement | null)?.blur();
    }
    if (isSpecialMode && bottomDockRef.current?.contains(document.activeElement)) {
      (document.activeElement as HTMLElement | null)?.blur();
    }
  }, [isHeroFraming, isSpecialMode]);

  // Stop Studio Slow Orbit whenever Reveal or Engineering activates
  useEffect(() => {
    if (isSpecialMode) {
      setOrbitMode(false);
    }
  }, [isSpecialMode]);

  useEffect(() => {
    if (reducedMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -((event.clientY / window.innerHeight) * 2 - 1);
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
      hoverState.pointerInside = true;
      const targetEl = event.target as HTMLElement | null;
      hoverState.overUI = !!targetEl?.closest(
        'button, a, input, select, textarea, [role="button"], .site-header, .paint-selector, .assembly-control, .scroll-rail, .track-callout__cta'
      );
    };

    const handlePointerLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
      hoverState.pointerInside = false;
      hoverState.overUI = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [reducedMotion]);

  // Keyboard shortcuts across Studio Hero, Reveal, and Engineering / Exploded View modes
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (!introDone || hidden || (tag === 'BUTTON' && event.code === 'Space')) return;
      if (document.querySelector('[role="dialog"]')) return;

      const digit = Number(event.key);
      if (digit >= 1 && digit <= CAMERA_SHOTS.length) {
        const nextShot = CAMERA_SHOTS[digit - 1];
        if (nextShot) {
          setOrbitMode(false);
          setActiveShot(nextShot.id);
        }
        return;
      }

      const lower = event.key.toLowerCase();
      if (lower === 'o') {
        setOrbitMode((prev) => !prev);
      } else if (lower === 'r') {
        setOrbitMode(false);
        setResetSignal((count) => count + 1);
      } else if (event.key === 'Escape' && activeShot !== 'hero') {
        setOrbitMode(false);
        setActiveShot('hero');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    hidden,
    introDone,
    activeShot,
  ]);

  const handleExperienceReady = useCallback(() => {
    setExperienceReady(true);
  }, []);

  const handleSelectShot = useCallback(
    (shotId: CameraShotId) => {
      setOrbitMode(false);
      if (shotId === activeShot) {
        setResetSignal((count) => count + 1);
      } else {
        setActiveShot(shotId);
      }
    },
    [activeShot]
  );

  const handleAutoOrbitPause = useCallback(() => {
    setOrbitMode(false);
  }, []);

  const handleResetView = useCallback(() => {
    setOrbitMode(false);
    setResetSignal((count) => count + 1);
  }, []);

  const handleReplaySequence = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      event.currentTarget.blur();
      setActiveShot('hero');
      setOrbitMode(false);
      visitStoryPosition(0);
    },
    []
  );

  const revealControl = useMemo(
    () => ({
      active: isRevealActive,
      actIndex: revealPlayback.actIndex,
      isPlaying: revealPlayback.isPlaying,
      actProgressRef: revealPlayback.actProgressRef,
      onUserInterrupt: revealPlayback.pauseForManualInspect,
    }),
    [
      isRevealActive,
      revealPlayback.actIndex,
      revealPlayback.isPlaying,
      revealPlayback.actProgressRef,
      revealPlayback.pauseForManualInspect,
    ]
  );

  const engineeringControl = useMemo(
    () => ({
      active: isEngineeringActive,
      explodeProgressRef: engineeringState.explodeProgressRef,
      selectedSubsystem: engineeringState.selectedSubsystem,
      hoveredSubsystem: engineeringState.hoveredSubsystem,
      showHotspots: engineeringState.showHotspots,
      onSelectSubsystem: engineeringState.selectSubsystem,
      onHoverSubsystem: engineeringState.hoverSubsystem,
    }),
    [
      isEngineeringActive,
      engineeringState.explodeProgressRef,
      engineeringState.selectedSubsystem,
      engineeringState.hoveredSubsystem,
      engineeringState.showHotspots,
      engineeringState.selectSubsystem,
      engineeringState.hoverSubsystem,
    ]
  );

  const sectionClasses = [
    'hero',
    isHeroFraming ? 'hero--cover' : '',
    choosing ? 'hero--choosing' : '',
    webglUnavailable ? 'hero--offline' : '',
    configuring ? 'hero--config' : '',
    !isHeroFraming ? 'hero--cinematic-focus' : '',
    isRevealActive ? 'hero--reveal-active' : '',
    isEngineeringActive ? 'hero--engineering-active' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const liveDrsOpen = isEngineeringActive
    ? engineeringState.drsOpen
    : revealPlayback.drsOpen;

  return (
    <FinishContext.Provider value={finish}>
      <PaintControls.Provider value={choosing ? paintControls : null}>
      <section
        inert={hidden}
        id="hero"
        className={sectionClasses}
        ref={sectionRef}
        onPointerCancel={event => {
          // A vertical swipe transfers control from OrbitControls to the browser.
          if (!isSpecialMode && event.pointerType === 'touch' && event.target instanceof HTMLCanvasElement) {
            handleResetView();
          }
        }}
        aria-label="Porsche 911 GT3 RS — Studio"
      >
        {/* Shared WebGL stage across all chapters */}
        <StudioCanvas
          cover={isHeroFraming}
          paused={hidden}
          activeShot={activeShot}
          orbitMode={orbitMode}
          drsOpen={liveDrsOpen}
          reveal={revealControl}
          engineering={engineeringControl}
          pointerRef={pointerRef}
          reducedMotion={reducedMotion}
          resetSignal={resetSignal}
          introDone={introDone}
          onExperienceReady={handleExperienceReady}
          onWebGLUnavailableChange={setWebglUnavailable}
          onOrbitStateChange={setIsOrbitModified}
          onAutoOrbitPause={handleAutoOrbitPause}
        />

        {/* Precision Editorial Contrast Vignette */}
        <div className="hero__vignette" aria-hidden="true" />

        {/* Luxury Editorial Chronograph Preloader (waits for ALL models, HDRI, textures & GPU shaders) */}
        <StudioLoaderOverlay onComplete={handleIntroComplete} ready={experienceReady || webglUnavailable} />

        {/* Dynamic Vertical Cinema Chapter Rail & Shatter Breakout Caption */}
        <ScrollCinemaHud visible={!hidden && !webglUnavailable} isCover={isHeroFraming} />

        {/* Live 3D-Projected SVG Hairline Leader-Line Feature Callouts (Track + Cockpit) */}
        <TrackCalloutOverlay
          visible={!hidden && !webglUnavailable && isHeroFraming}
        />

        {/* Editorial Hero Overlay */}
        <div className="hero__content">
          <div className="hero__main">
            <div className="hero__copy-stage">
              {/* Primary Hero Editorial Block */}
              <div
                ref={heroCopyRef}
                className={`hero__copy${!isHeroFraming ? ' hero__copy--receded' : ''}`}
                aria-hidden={!isHeroFraming}
                inert={!isHeroFraming}
              >
                <div className="assembly-caption">
                  <small>PORSCHE / WEISSACH</small>
                  <h1>911 GT3 RS</h1>
                </div>
                {choosing && (
                  <PaintSelector
                    paint={finish.paint}
                    disabled={hidden}
                    onChange={(paint) => setFinish((prev) => ({ ...prev, paint }))}
                  />
                )}
                <div className="assembly-control">
                  <button
                    type="button"
                    className="seq-trigger"
                    onClick={() => {
                      if (!playing) window.dispatchEvent(new Event('apex:start'));
                      assemble(setPlaying);
                    }}
                  >
                    <span className="seq-trigger__circle" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                        <path
                          d={
                            playing
                              ? 'M4.5 3.5H6.8V12.5H4.5Z M9.2 3.5H11.5V12.5H9.2Z'
                              : 'M5.2 3.2L12.8 8L5.2 12.8Z'
                          }
                        />
                      </svg>
                    </span>
                    <span className="seq-trigger__meta">
                      <span className="seq-trigger__label">
                        {playing ? 'PAUSE SEQUENCE' : 'START SEQUENCE'}
                      </span>
                      <span className="seq-trigger__track" aria-hidden="true">
                        <span className="seq-segments">
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                        </span>
                        <span className="seq-counter">
                          <output>01</output> / 08
                        </span>
                      </span>
                    </span>
                  </button>
                  <button type="button" className="seq-trigger seq-trigger--film" onClick={handleReplaySequence}>
                    <span className="seq-trigger__circle" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7">
                        <path d="M12.5 8a4.5 4.5 0 1 1-1.3-3.2M12.5 3.5V6.5H9.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="seq-trigger__meta">
                      <span className="seq-trigger__label">REPLAY RUN</span>
                      <span className="seq-trigger__track" aria-hidden="true">
                        <span className="seq-segments seq-segments--done">
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                        </span>
                        <span className="seq-counter">08 / 08</span>
                      </span>
                    </span>
                  </button>
                </div>
              </div>

              {/* Studio Detail Shot Caption (only when user manually triggers number keys 2..6) */}
              <CinemaCaption
                shot={activePreset}
                visible={showStudioCaption}
                onReturnToHero={() => handleSelectShot('hero')}
              />
            </div>

          </div>

          <div className="hero__bottom-stack">
            <div ref={bottomDockRef} className="hero__bottom-dock" />
          </div>
        </div>
      </section>
      </PaintControls.Provider>
    </FinishContext.Provider>
  );
}
