import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useFrame } from '@react-three/fiber';
import { Color } from 'three';
import {
  paintSplashState,
  parsePaintSplashQaOverride,
  triggerPaintSplashEvent,
} from '../animations/paintSplashBus';
import { FinishContext, finishes, PAINT_MATERIAL_SPECS } from '../config/finish';

// Refined architectural gallery cove lighting palettes per Porsche PTS finish.
// Keeps the studio photographic and restrained — never neon, never violet/purple.
const lights: Record<typeof finishes.paint[number][0], string> = {
  'Vanadium Grey Metallic': '#9eb4cc',
  'Carmine Red': '#de3b32',
  'Chalk': '#e0a25e',
  'Gentian Blue Metallic': '#3d86e8',
  'Oak Green Metallic': '#5ea86b',
  'Jet Black Metallic': '#c4a987',
};

function palette(index: number) {
  const entry = finishes.paint[index] ?? finishes.paint[2];
  return {
    accent: { value: new Color(lights[entry[0]]) },
    wave: { value: 1 },
  };
}

export const CellPalette = createContext(palette(2));

const SPLASH_DURATION = 1.18;

export function CellLighting({ reduced, children }: { reduced: boolean; children: ReactNode }) {
  const { paint } = useContext(FinishContext);
  const [uniforms] = useState(() => palette(paint));
  const target = useMemo(() => palette(paint).accent.value, [paint]);
  const [transition] = useState(() => ({
    paint,
    from: uniforms.accent.value.clone(),
    qaApplied: false,
  }));

  useEffect(() => {
    const spec = PAINT_MATERIAL_SPECS[paint] ?? PAINT_MATERIAL_SPECS[2];
    const hex = (finishes.paint[paint] ?? finishes.paint[2])[1];
    paintSplashState.color.set(hex);
    paintSplashState.highlightColor.set(spec.flopHighlight);
    paintSplashState.toIndex = paint;
  }, [paint]);

  const qa = useMemo(parsePaintSplashQaOverride, []);
  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const { accent, wave } = uniforms;

    // Localhost deterministic QA freeze (`?paintSplash=0.38&paint=3&fromPaint=2`)
    if (qa && qa.progress < 0.999) {
      const toIdx = qa.paintIndex ?? paint;
      const fromIdx = qa.fromIndex ?? (toIdx === 2 ? 0 : 2);
      const fromEntry = finishes.paint[fromIdx] ?? finishes.paint[2];
      const toEntry = finishes.paint[toIdx] ?? finishes.paint[2];
      const toSpec = PAINT_MATERIAL_SPECS[toIdx] ?? PAINT_MATERIAL_SPECS[2];

      wave.value = qa.progress;
      paintSplashState.active = true;
      paintSplashState.progress = qa.progress;
      paintSplashState.energy = Math.sin(Math.min(1, qa.progress * 1.25) * Math.PI);
      paintSplashState.fromIndex = fromIdx;
      paintSplashState.toIndex = toIdx;
      paintSplashState.prevColor.set(fromEntry[1]);
      paintSplashState.color.set(toEntry[1]);
      paintSplashState.highlightColor.set(toSpec.flopHighlight);
      paintSplashState.origin.set(0.56, 0.58, 1.48);

      const t = Math.min(1, qa.progress / 0.78);
      accent.value.lerpColors(
        new Color(lights[fromEntry[0]]),
        new Color(lights[toEntry[0]]),
        t * t * (3 - 2 * t)
      );
      return;
    }

    if (transition.paint !== paint) {
      const prevIndex = transition.paint;
      transition.paint = paint;
      transition.from.copy(accent.value);
      wave.value = reduced ? 1 : 0;

      const prevEntry = finishes.paint[prevIndex] ?? finishes.paint[2];
      const nextEntry = finishes.paint[paint] ?? finishes.paint[2];
      const nextSpec = PAINT_MATERIAL_SPECS[paint] ?? PAINT_MATERIAL_SPECS[2];

      if (!reduced) {
        triggerPaintSplashEvent(
          prevIndex,
          paint,
          prevEntry[1],
          nextEntry[1],
          nextSpec.flopHighlight
        );
      } else {
        paintSplashState.active = false;
        paintSplashState.progress = 1;
        paintSplashState.energy = 0;
        paintSplashState.color.set(nextEntry[1]);
        paintSplashState.highlightColor.set(nextSpec.flopHighlight);
      }
    }

    if (wave.value >= 1) {
      if (paintSplashState.active) {
        paintSplashState.active = false;
        paintSplashState.progress = 1;
        paintSplashState.energy = 0;
      }
      return;
    }

    wave.value = reduced ? 1 : Math.min(1, wave.value + dt / SPLASH_DURATION);
    const p = wave.value;
    paintSplashState.progress = p;

    // Punchy initial liquid-splash surge peaking at ~14% and tapering smoothly
    const attack = Math.min(1, p / 0.12);
    const decay = Math.pow(Math.max(0, 1 - p), 1.55);
    paintSplashState.energy = attack * decay;

    // Brief cove brilliance kick as the splash wave washes through the studio
    const t = Math.min(1, p / 0.72);
    const ease = t * t * (3 - 2 * t);
    accent.value.lerpColors(transition.from, target, ease);
    const surgeBoost = 1 + paintSplashState.energy * 0.42;
    accent.value.multiplyScalar(surgeBoost);
  }, -2);

  return <CellPalette.Provider value={uniforms}>{children}</CellPalette.Provider>;
}
