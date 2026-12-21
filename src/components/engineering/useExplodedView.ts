import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import type { EngineeringSubsystemId } from '../../config/engineeringData';

export interface ExplodedViewState {
  explodeProgressRef: React.MutableRefObject<number>;
  explodePercent: number;
  explodeTarget: number;
  isExploded: boolean;
  isAnimating: boolean;
  selectedSubsystem: EngineeringSubsystemId | null;
  hoveredSubsystem: EngineeringSubsystemId | null;
  showHotspots: boolean;
  drsOpen: boolean;
  toggleExplode: () => void;
  animateToProgress: (target: number, duration?: number, ease?: string) => void;
  scrubToProgress: (target: number) => void;
  selectSubsystem: (id: EngineeringSubsystemId | null) => void;
  hoverSubsystem: (id: EngineeringSubsystemId | null) => void;
  toggleHotspots: () => void;
  toggleDrs: () => void;
}

/**
 * State & GSAP choreography controller for Stage 5 Exploded View & Engineering Mode.
 * Drives `explodeProgressRef` at 60 FPS with minimal React state churn, and smoothly
 * reassembles the vehicle whenever leaving Engineering Mode.
 */
export function useExplodedView(active: boolean, reducedMotion: boolean): ExplodedViewState {
  const explodeProgressRef = useRef<number>(0);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const lastPercentRef = useRef<number>(0);

  const [explodePercent, setExplodePercent] = useState(0);
  const [explodeTarget, setExplodeTarget] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [selectedSubsystem, setSelectedSubsystem] = useState<EngineeringSubsystemId | null>(null);
  const [hoveredSubsystem, setHoveredSubsystem] = useState<EngineeringSubsystemId | null>(null);
  const [showHotspots, setShowHotspots] = useState(true);
  const [drsOpen, setDrsOpen] = useState(false);

  const syncPercent = useCallback((value: number) => {
    const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
    if (pct !== lastPercentRef.current) {
      lastPercentRef.current = pct;
      setExplodePercent(pct);
    }
  }, []);

  const animateToProgress = useCallback(
    (rawTarget: number, durationOverride?: number, ease?: string) => {
      const target = Math.max(0, Math.min(1, rawTarget));
      tweenRef.current?.kill();
      setExplodeTarget(target);

      const delta = Math.abs(target - explodeProgressRef.current);
      if (reducedMotion || delta < 0.002) {
        explodeProgressRef.current = target;
        syncPercent(target);
        setIsAnimating(false);
        return;
      }

      const isExpanding = target > explodeProgressRef.current;
      const defaultDuration = isExpanding
        ? Math.max(0.85, delta * 3.15)
        : Math.max(0.75, delta * 2.45);
      const duration = durationOverride ?? defaultDuration;

      setIsAnimating(true);
      const proxy = { value: explodeProgressRef.current };
      tweenRef.current = gsap.to(proxy, {
        value: target,
        duration,
        ease: ease ?? (isExpanding ? 'power2.inOut' : 'power3.inOut'),
        onUpdate: () => {
          explodeProgressRef.current = proxy.value;
          syncPercent(proxy.value);
        },
        onComplete: () => {
          explodeProgressRef.current = target;
          syncPercent(target);
          setIsAnimating(false);
        },
      });
    },
    [reducedMotion, syncPercent]
  );

  const scrubToProgress = useCallback(
    (rawTarget: number) => {
      const target = Math.max(0, Math.min(1, rawTarget));
      tweenRef.current?.kill();
      explodeProgressRef.current = target;
      setExplodeTarget(target);
      setIsAnimating(false);
      syncPercent(target);
    },
    [syncPercent]
  );

  const toggleExplode = useCallback(() => {
    // Reverse the current destination even before the animation crosses halfway.
    animateToProgress(explodeTarget >= 0.5 ? 0 : 1);
  }, [animateToProgress, explodeTarget]);

  const selectSubsystem = useCallback((id: EngineeringSubsystemId | null) => {
    setSelectedSubsystem(id);
    setHoveredSubsystem(null);
  }, []);

  const hoverSubsystem = useCallback((id: EngineeringSubsystemId | null) => {
    setHoveredSubsystem(id);
  }, []);

  const toggleHotspots = useCallback(() => {
    setShowHotspots((prev) => !prev);
  }, []);

  const toggleDrs = useCallback(() => {
    setDrsOpen((prev) => !prev);
  }, []);

  // Smoothly reassemble & clear focus whenever leaving Engineering mode
  useEffect(() => {
    if (!active) {
      setSelectedSubsystem(null);
      setHoveredSubsystem(null);
      setDrsOpen(false);
      // Cancel a pending expansion even if its first frame hasn't run yet.
      animateToProgress(0, reducedMotion ? 0 : 1.05);
    }
  }, [active, animateToProgress, reducedMotion]);

  useEffect(() => {
    return () => {
      tweenRef.current?.kill();
    };
  }, []);

  return {
    explodeProgressRef,
    explodePercent,
    explodeTarget,
    isExploded: explodeTarget >= 0.5,
    isAnimating,
    selectedSubsystem,
    hoveredSubsystem,
    showHotspots,
    drsOpen,
    toggleExplode,
    animateToProgress,
    scrubToProgress,
    selectSubsystem,
    hoverSubsystem,
    toggleHotspots,
    toggleDrs,
  };
}
