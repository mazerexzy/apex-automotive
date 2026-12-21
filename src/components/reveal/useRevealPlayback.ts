import { chapters, filmScrollTop, observeStory } from '../../animations/story';
import { useCallback, useEffect, useRef, useState } from 'react';
import { REVEAL_ACTS } from '../../config/revealSequence';

export interface RevealPlaybackState {
  actIndex: number;
  isPlaying: boolean;
  isComplete: boolean;
  drsOpen: boolean;
  actProgressRef: React.MutableRefObject<number>;
  activeBarRef: React.MutableRefObject<HTMLSpanElement | null>;
  selectAct: (index: number) => void;
  nextAct: () => void;
  prevAct: () => void;
  togglePlay: () => void;
  replay: () => void;
  pauseForManualInspect: () => void;
  toggleDrs: () => void;
}

/**
 * Manages the choreographed 6-act Reveal timeline at 60 FPS without per-frame React re-renders:
 * - Advances actProgressRef in RAF for CameraDirector's continuous dolly/crane sweeps
 * - Updates the active crimson timeline bar directly via transform: scaleX(...)
 * - Automatically actuates the live 3D DRS wing flap mid-Act 04 (with manual override support)
 */
export function useRevealPlayback(active: boolean, reducedMotion: boolean): RevealPlaybackState {
  const [actIndex, setActIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isComplete, setIsComplete] = useState(false);
  const [drsOpen, setDrsOpen] = useState(false);

  const filmY = useRef<number | null>(null);
  const actProgressRef = useRef(0);
  const activeBarRef = useRef<HTMLSpanElement | null>(null);
  const drsManualOverrideRef = useRef(false);
  const drsStateRef = useRef(false);

  // Reset cleanly whenever The Reveal starts or exits
  useEffect(() => {
    filmY.current = null;
    if (active) {
      setActIndex(0);
      setIsComplete(false);
      setIsPlaying(!reducedMotion);
      setDrsOpen(false);
      drsStateRef.current = false;
      drsManualOverrideRef.current = false;
      actProgressRef.current = 0;
      if (activeBarRef.current) {
        activeBarRef.current.style.transform = 'scaleX(0)';
      }
    } else {
      setDrsOpen(false);
      drsStateRef.current = false;
      drsManualOverrideRef.current = false;
      actProgressRef.current = 0;
    }
  }, [active, reducedMotion]);

  // Direct navigation starts the film. Scrolling takes over its playhead.
  useEffect(() => {
    if (!active) return;
    let entering = true;
    return observeStory(position => {
      if (filmY.current !== null && Math.abs(window.scrollY - filmY.current) < 1) return;
      filmY.current = null;
      const directEntry = entering && position < chapters.reveal + 0.012;
      entering = false;
      if (directEntry || position < chapters.reveal || position >= chapters.engineering) return;
      const clock = Math.min(0.99999, (position - chapters.reveal) /
        (chapters.engineering - chapters.reveal)) * REVEAL_ACTS.length;
      const index = Math.floor(clock);
      setIsPlaying(false);
      setIsComplete(false);
      setActIndex(index);
      actProgressRef.current = clock - index;
      const open = !!REVEAL_ACTS[index].supportsDrsDemo && clock - index > 0.26 && clock - index < 0.74;
      drsStateRef.current = open;
      setDrsOpen(open);
      if (activeBarRef.current) activeBarRef.current.style.transform = 'scaleX(' + actProgressRef.current + ')';
    });
  }, [active]);

  useEffect(() => {
    if (activeBarRef.current) activeBarRef.current.style.transform = 'scaleX(' + actProgressRef.current + ')';
  }, [actIndex]);

  // Reset DRS cleanly when leaving Act 04
  useEffect(() => {
    const act = REVEAL_ACTS[actIndex];
    drsManualOverrideRef.current = false;
    if (!act?.supportsDrsDemo) {
      if (drsStateRef.current) {
        drsStateRef.current = false;
        setDrsOpen(false);
      }
    }
  }, [actIndex]);

  // Smooth RAF timeline clock for continuous camera motion + crimson progress bar
  useEffect(() => {
    if (!active || !isPlaying || isComplete) return;

    const act = REVEAL_ACTS[actIndex] ?? REVEAL_ACTS[0];
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      // Keep the scroll position at the current frame so a wheel gesture takes
      // over from the film without a jump back to the first shot.
      if (document.querySelector('dialog[open], .mobile-drawer') || document.hidden) {
        lastTime = now;
        rafId = requestAnimationFrame(tick);
        return;
      }
      if (filmY.current !== null && Math.abs(window.scrollY - filmY.current) >= 1) return;
      if (window.scrollY < filmScrollTop(0) - 4 || window.scrollY > filmScrollTop(1) + 5) return;
      const dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.08));
      lastTime = now;

      const nextProgress = Math.min(1, actProgressRef.current + dt / act.duration);
      actProgressRef.current = nextProgress;
      if (!reducedMotion) {
        filmY.current = filmScrollTop((actIndex + nextProgress) / REVEAL_ACTS.length);
        window.scrollTo({ top: filmY.current, behavior: 'instant' });
        filmY.current = window.scrollY;
      }

      if (activeBarRef.current) {
        activeBarRef.current.style.transform = `scaleX(${nextProgress.toFixed(4)})`;
      }

      // Live automatic 3D DRS flap demonstration during Act 04 (unless user toggled manually)
      if (act.supportsDrsDemo && !drsManualOverrideRef.current) {
        const shouldOpen = nextProgress >= 0.26 && nextProgress <= 0.74;
        if (shouldOpen !== drsStateRef.current) {
          drsStateRef.current = shouldOpen;
          setDrsOpen(shouldOpen);
        }
      }

      if (nextProgress >= 1) {
        if (actIndex < REVEAL_ACTS.length - 1) {
          actProgressRef.current = 0;
          if (activeBarRef.current) {
            activeBarRef.current.style.transform = 'scaleX(0)';
          }
          setActIndex((idx) => idx + 1);
          return;
        } else {
          setIsPlaying(false);
          setIsComplete(true);
          return;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, isPlaying, isComplete, actIndex, reducedMotion]);

  const selectAct = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(REVEAL_ACTS.length - 1, index));
    actProgressRef.current = 0;
    if (activeBarRef.current) {
      activeBarRef.current.style.transform = 'scaleX(0)';
    }
    setActIndex(clamped);
    setIsComplete(false);
    setIsPlaying(true);
  }, []);

  const nextAct = useCallback(() => {
    setActIndex((idx) => {
      const next = (idx + 1) % REVEAL_ACTS.length;
      actProgressRef.current = 0;
      if (activeBarRef.current) {
        activeBarRef.current.style.transform = 'scaleX(0)';
      }
      return next;
    });
    setIsComplete(false);
    setIsPlaying(true);
  }, []);

  const prevAct = useCallback(() => {
    setActIndex((idx) => {
      const prev = (idx - 1 + REVEAL_ACTS.length) % REVEAL_ACTS.length;
      actProgressRef.current = 0;
      if (activeBarRef.current) {
        activeBarRef.current.style.transform = 'scaleX(0)';
      }
      return prev;
    });
    setIsComplete(false);
    setIsPlaying(true);
  }, []);

  const togglePlay = useCallback(() => {
    if (isComplete) {
      actProgressRef.current = 0;
      if (activeBarRef.current) {
        activeBarRef.current.style.transform = 'scaleX(0)';
      }
      setActIndex(0);
      setIsComplete(false);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  }, [isComplete]);

  const replay = useCallback(() => {
    actProgressRef.current = 0;
    if (activeBarRef.current) {
      activeBarRef.current.style.transform = 'scaleX(0)';
    }
    setActIndex(0);
    setIsComplete(false);
    setIsPlaying(true);
  }, []);

  const pauseForManualInspect = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const toggleDrs = useCallback(() => {
    drsManualOverrideRef.current = true;
    setDrsOpen((prev) => {
      const next = !prev;
      drsStateRef.current = next;
      return next;
    });
  }, []);

  return {
    actIndex,
    isPlaying,
    isComplete,
    drsOpen,
    actProgressRef,
    activeBarRef,
    selectAct,
    nextAct,
    prevAct,
    togglePlay,
    replay,
    pauseForManualInspect,
    toggleDrs,
  };
}
