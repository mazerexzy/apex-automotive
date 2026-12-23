import { useEffect, useState } from 'react';
import { triggerSeismicImpact } from './impactBus';
import {
  parseScrollDevOverride,
  scrollDirector,
  stepScrollDirector,
} from './scrollDirector';

export type Chapter = 'hero' | 'reveal' | 'engineering' | 'configurator';
export const chapters = { hero: 0, reveal: 0.23, engineering: 0.708, configurator: 0.945 };

function extent() {
  const stage = document.getElementById('hero');
  return Math.max(1, (stage?.parentElement?.offsetHeight ?? 0) - (stage?.offsetHeight ?? 0));
}

export function visitCollection() {
  visitStoryPosition(0.708);
}

export function filmScrollTop(fraction: number) {
  return Math.round(extent() * Math.max(0, Math.min(1, fraction)));
}

let stopPlayback: (() => void) | undefined;

/**
 * Smoothly glides native scroll to any normalized journey position [0 .. 1],
 * yielding control immediately if the user touches wheel, swipe, or keys.
 */
export function visitStoryPosition(targetJourney: number, durationMs = 1550) {
  stopPlayback?.();
  const clamped = Math.max(0, Math.min(1, targetJourney));
  const to = Math.round(extent() * clamped);
  const from = window.scrollY;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || Math.abs(to - from) < 8) {
    window.scrollTo({ top: to, behavior: 'instant' });
    return;
  }

  const distFactor = Math.min(1.5, Math.max(0.55, Math.abs(to - from) / (window.innerHeight * 2.0)));
  const duration = Math.round(durationMs * distFactor);
  const start = performance.now();
  const controller = new AbortController();
  let frame = 0;

  const stop = () => {
    cancelAnimationFrame(frame);
    controller.abort();
    stopPlayback = undefined;
  };
  stopPlayback = stop;

  const interrupt = () => stop();
  for (const event of ['wheel', 'touchstart', 'keydown', 'resize', 'pagehide']) {
    window.addEventListener(event, interrupt, { passive: true, signal: controller.signal });
  }

  const tick = (now: number) => {
    const t = Math.min(1, Math.max(0, (now - start) / duration));
    const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    window.scrollTo({ top: Math.round(from + (to - from) * ease), behavior: 'instant' });
    if (t < 1) frame = requestAnimationFrame(tick);
    else stop();
  };
  frame = requestAnimationFrame(tick);
}

/**
 * START SEQUENCE hands-free cyclic cinema autopilot:
 * Flies cleanly through Studio Shatter -> Midnight Track -> 4 Exterior Callouts ->
 * 3 Inside-the-Cockpit Callouts -> Reverse Studio Reconstruction -> Seamless Loop back to Scene 1!
 */
export function assemble(onChange: (playing: boolean) => void) {
  if (stopPlayback) {
    stopPlayback();
    return;
  }
  const from = window.scrollY;
  const to = extent();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }
  const remaining = Math.max(0.08, 1 - from / Math.max(1, to));
  const duration = Math.max(2400, 28000 * remaining);
  onChange(true);
  const start = performance.now();
  const controller = new AbortController();
  let frame = 0;
  const stop = () => {
    cancelAnimationFrame(frame);
    controller.abort();
    stopPlayback = undefined;
    onChange(false);
  };
  stopPlayback = stop;
  const interrupt = (event: Event) => {
    const key = event instanceof KeyboardEvent ? event.key : null;
    if (
      event.type !== 'wheel' &&
      event.target instanceof Element &&
      event.target.closest('.assembly-control, .sound-switch') &&
      (!key || key === 'Enter' || key === ' ')
    ) {
      return;
    }
    stop();
  };
  for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown', 'resize', 'pagehide']) {
    window.addEventListener(event, interrupt, { passive: true, signal: controller.signal });
  }
  document.addEventListener('visibilitychange', stop, { signal: controller.signal });
  const tick = (now: number) => {
    const t = Math.min(1, Math.max(0, (now - start) / duration));
    const ease = 0.55 * t + 0.45 * t * t * (3 - 2 * t);
    const nextY = from + (to - from) * ease;
    window.scrollTo({ top: nextY, behavior: 'instant' });
    if (t < 1) {
      frame = requestAnimationFrame(tick);
    } else {
      // Seamless cyclic handoff back to Scene 1 Studio Hero at end of film!
      if (scrollDirector.returnDropArmed) {
        scrollDirector.returnDropArmed = false;
        window.dispatchEvent(new Event('apex:return-drop'));
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
      scrollDirector.targetJourney = 0;
      scrollDirector.journey = 0;
      approach.current = 0;
      stop();
    }
  };
  frame = requestAnimationFrame(tick);
}

export function visit(chapter: Chapter) {
  visitStoryPosition(chapters[chapter]);
}

// All scroll consumers share one measurement. No layout reads in scroll events.
const observers = new Set<(journey: number) => void>();
let scrollExtent = 1;
let override: number | null = null;

function currentJourney() {
  return override ?? Math.min(1, Math.max(0, window.scrollY / scrollExtent));
}

function notifyScroll() {
  const position = currentJourney();
  observers.forEach(update => update(position));
}

function measureJourney() {
  scrollExtent = extent();
  notifyScroll();
}

export function observeStory(update: (journey: number) => void) {
  if (!observers.size) {
    override = parseScrollDevOverride();
    scrollExtent = extent();
    window.addEventListener('scroll', notifyScroll, { passive: true });
    window.addEventListener('resize', measureJourney);
  }
  observers.add(update);
  update(currentJourney());
  return () => {
    observers.delete(update);
    if (!observers.size) {
      window.removeEventListener('scroll', notifyScroll);
      window.removeEventListener('resize', measureJourney);
    }
  };
}

// Shared per-frame normalized journey clock [0 .. 1]
export const approach = { current: 0 };

export function scanHeight(_p: number) {
  return -8;
}

export function mechanism(_p: number) {
  return {
    split: 0,
    lift: 0,
    ignition: 1,
  };
}

/**
 * Unified Cyclic Scroll Cinema Director Hook:
 * Drives smooth damped WebGL journey state, triggers subtle seismic concrete lock-in
 * when the studio finishes reassembling around 0.985, and seamlessly wraps native
 * scroll from 0.995 -> 0.0002 (bit-for-bit identical Scene 1 Studio frame -> infinite loop!).
 */
export function useStory(): Chapter {
  const [mode, setMode] = useState<Chapter>('hero');
  useEffect(() => {
    const hero = document.getElementById('hero')!;
    const label = hero.querySelector('output');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let last = performance.now();
    let wrapCooldownUntil = 0;

    const paint = (now: number) => {
      const dt = Math.min(0.1, Math.max(0.001, (now - last) / 1000));
      last = now;

      stepScrollDirector(dt, reduced.matches);

      // Arm both architectural lock-in thud & fresh A-P-E-X gravity drop across track/cockpit!
      if (!scrollDirector.qaScrollActive && !reduced.matches) {
        if (scrollDirector.journey > 0.24 && scrollDirector.journey < 0.92) {
          scrollDirector.returnDropArmed = true;
        }
        if (scrollDirector.journey > 0.72 && scrollDirector.journey < 0.92) {
          scrollDirector.returnLockArmed = true;
        } else if (
          scrollDirector.returnLockArmed &&
          scrollDirector.journey >= 0.944 &&
          scrollDirector.studioBreakup < 0.08
        ) {
          scrollDirector.returnLockArmed = false;
          triggerSeismicImpact(0, 0, 0.44, 0, true);
        }
      }

      // TRUE SEAMLESS CYCLIC INFINITE SCROLL WRAP:
      // Frame 0.994..1.000 is 100% visually identical to Frame 0.000 (Scene 1 Studio Hero)!
      // Once native user scroll completes the loop (not QA override & not mid-autopilot),
      // silently wrap scrollY -> top while StoneMonolithDrop's live gravity clock keeps
      // plunging uninterrupted across the seam (ZERO jump, ZERO double-drop!).
      if (
        !scrollDirector.qaScrollActive &&
        !stopPlayback &&
        now > wrapCooldownUntil &&
        scrollDirector.targetJourney >= 0.994 &&
        scrollDirector.journey >= 0.989
      ) {
        wrapCooldownUntil = now + 750;
        // If user flicked fast past 0.950 straight to wrap, still fire the dramatic falling APEX drop!
        if (scrollDirector.returnDropArmed && !reduced.matches) {
          scrollDirector.returnDropArmed = false;
          window.dispatchEvent(new Event('apex:return-drop'));
        }
        scrollDirector.targetJourney = 0.0002;
        scrollDirector.journey = 0.0002;
        scrollDirector.velocity = 0;
        scrollDirector.speed = 0;
        approach.current = 0.0002;
        window.scrollTo({ top: 2, behavior: 'instant' });
      }

      const j = scrollDirector.journey;
      approach.current = j;

      // The cover overrides the old --lead animation and header progress bar.
      // Mutate only the visible chapter, never invalidate the whole document.
      const step = j >= .992 ? 1 : Math.min(8, Math.floor(j * 7.999) + 1);
      if (hero.dataset.step !== String(step)) {
        if (label) label.textContent = String(step).padStart(2, '0');
        hero.dataset.step = String(step);
      }
      if (hero.dataset.scene !== scrollDirector.sceneId) hero.dataset.scene = scrollDirector.sceneId;
      hero.toggleAttribute('data-in-motion', j > .012 && j < .990);

      const stillMoving =
        Math.abs(scrollDirector.targetJourney - scrollDirector.journey) > 0.0002 ||
        scrollDirector.speed > 0.005 ||
        scrollDirector.brakeFlash > 0.005 ||
        scrollDirector.trackReveal > 0.01 ||
        scrollDirector.cabinFocus > 0.01;
      frame = stillMoving ? requestAnimationFrame(paint) : 0;
    };

    const kick = () => {
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(paint);
      }
    };

    const stop = observeStory((journey) => {
      scrollDirector.targetJourney = journey;
      kick();
      setMode('hero');
    });

    stepScrollDirector(0.016, reduced.matches);
    approach.current = scrollDirector.journey;
    kick();

    return () => {
      stopPlayback?.();
      stop();
      cancelAnimationFrame(frame);
    };
  }, []);
  return mode;
}
