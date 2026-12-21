import { useEffect, useState } from 'react';
import {
  SCROLL_SCENES,
  type ScrollSceneId,
  scrollDirector,
} from '../../animations/scrollDirector';
import { observeStory, visitStoryPosition } from '../../animations/story';

function resolveSceneId(journey: number): ScrollSceneId {
  if (journey < 0.024 || journey >= 0.990) return 'monolith';
  if (journey < 0.175) return 'shatter';
  if (journey < 0.285) return 'front-aero';
  if (journey < 0.395) return 'pccb';
  if (journey < 0.505) return 'drs';
  if (journey < 0.615) return 'flatsix';
  if (journey < 0.896) return 'cockpit-wheel';
  return 'return';
}

type BeatCaptionId = 'none' | 'shatter' | 'return';

function resolveBeatCaption(journey: number): BeatCaptionId {
  if (journey >= 0.042 && journey <= 0.168) return 'shatter';
  if (journey >= 0.902 && journey <= 0.954) return 'return';
  return 'none';
}

const BEAT_COPY: Record<
  Exclude<BeatCaptionId, 'none'>,
  { eyebrow: string; title: string; spec: string }
> = {
  shatter: {
    eyebrow: '02 // STUDIO DECONSTRUCTION',
    title: 'RELEASED ONTO THE CIRCUIT',
    spec: 'MIDNIGHT RUN · WET ASPHALT · 9,000 RPM FLAT-SIX',
  },
  return: {
    eyebrow: '08 // ARCHITECTURAL RESET',
    title: 'RETURNING TO THE GALLERY',
    spec: 'STUDIO SEALING · MONOLITH IMPACT · CYCLE ↻',
  },
};

interface ScrollCinemaHudProps {
  visible: boolean;
  isCover: boolean;
}

/**
 * Minimalist Luxury Motorsport Scroll HUD:
 * 1. Far-right vertical 8-beat chapter rail for instant velvet autopilot flights
 * 2. Brief bottom-left kinetic captions strictly during non-callout transitions
 *    (Studio Shatter, Track Dissolution & Zero-G Anatomy), staying 100% clear during
 *    the 4 track callouts, Magnetic Slam impact, and Private Atelier Finale.
 */
export function ScrollCinemaHud({ visible, isCover }: ScrollCinemaHudProps) {
  const [activeScene, setActiveScene] = useState<ScrollSceneId>(() =>
    resolveSceneId(scrollDirector.journey)
  );
  const [beatCaption, setBeatCaption] = useState<BeatCaptionId>(() =>
    resolveBeatCaption(scrollDirector.journey)
  );

  useEffect(() => {
    return observeStory((journey) => {
      const nextScene = resolveSceneId(journey);
      const nextBeat = resolveBeatCaption(journey);
      setActiveScene((prev) => (prev === nextScene ? prev : nextScene));
      setBeatCaption((prev) => (prev === nextBeat ? prev : nextBeat));
    });
  }, []);

  if (!visible) return null;

  const showBeat = isCover && beatCaption !== 'none';
  const copy = beatCaption !== 'none' ? BEAT_COPY[beatCaption] : null;

  return (
    <>
      {/* Brief Kinetic Transition Caption (Studio Shatter / Obsidian Dissolution / Zero-G Architecture) */}
      <div
        className={`scroll-beat${showBeat ? ' scroll-beat--visible' : ''}`}
        data-beat={showBeat ? beatCaption : 'none'}
        aria-live="polite"
        aria-hidden={!showBeat}
      >
        {showBeat && copy && (
          <div className="scroll-beat__inner" key={beatCaption}>
            <span className="scroll-beat__eyebrow">{copy.eyebrow}</span>
            <h2 className="scroll-beat__title">{copy.title}</h2>
            <p className="scroll-beat__spec">{copy.spec}</p>
          </div>
        )}
      </div>

      {/* Ultra-slim Vertical Cinema Chapter Rail (right margin, clickable autopilot jump) */}
      <nav
        className="scroll-rail"
        data-scene={activeScene}
        aria-label="Cinematic chapters"
      >
        {SCROLL_SCENES.map((scene) => {
          const isCurrent = activeScene === scene.id;
          return (
            <button
              key={scene.id}
              type="button"
              className={`scroll-rail__item${isCurrent ? ' scroll-rail__item--active' : ''}`}
              aria-current={isCurrent ? 'step' : undefined}
              onClick={() => visitStoryPosition(scene.targetJourney)}
            >
              <span className="scroll-rail__label">
                <em>{scene.index}</em> {scene.label}
              </span>
              <span className="scroll-rail__tick" aria-hidden="true" />
            </button>
          );
        })}
      </nav>
    </>
  );
}
