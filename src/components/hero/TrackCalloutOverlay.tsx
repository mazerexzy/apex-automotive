import { useEffect, useRef, useState } from 'react';
import {
  calloutProjection,
  TRACK_CALLOUTS,
  type TrackCalloutId,
  type TrackCalloutSpec,
} from '../../animations/scrollDirector';

interface TrackCalloutOverlayProps {
  visible: boolean;
}

const CALLOUT_MAP = new Map<TrackCalloutId, TrackCalloutSpec>(
  TRACK_CALLOUTS.map((spec) => [spec.id, spec])
);

/**
 * 60 FPS Zero-GC 3D-Anchored SVG Hairline Leader-Line Callout Overlay:
 * - Reads live camera-projected 3D car anchor coords from `calloutProjection` every RAF frame
 * - Animates a razor-sharp 1px white SVG elbow leader line (`dot -> 45° diagonal -> horizontal shelf`)
 *   matching our photorealistic Weissach / Nürburgring concept art
 * - Mutates SVG/card DOM directly (ZERO React state churn per frame — only re-renders on beat change!)
 * - Automatically clamps cleanly within viewport safe margins on both widescreen desktop & portrait mobile
 */
export function TrackCalloutOverlay({ visible }: TrackCalloutOverlayProps) {
  const [activeId, setActiveId] = useState<TrackCalloutId | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const lineShadowRef = useRef<SVGPolylineElement>(null);
  const lineRef = useRef<SVGPolylineElement>(null);
  const dotOuterRef = useRef<SVGCircleElement>(null);
  const dotPulseRef = useRef<SVGCircleElement>(null);
  const dotCoreRef = useRef<SVGCircleElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const activeIdRef = useRef<TrackCalloutId | null>(null);

  useEffect(() => {
    if (!visible) return;

    let raf = 0, lastWidth = 0, lastHeight = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);

      const id = calloutProjection.activeId;
      const op = calloutProjection.inFront ? calloutProjection.opacity : 0;

      if (id !== activeIdRef.current) {
        activeIdRef.current = id;
        setActiveId(id);
      }

      const root = rootRef.current;
      const svg = svgRef.current;
      const lineShadow = lineShadowRef.current;
      const line = lineRef.current;
      const dotOuter = dotOuterRef.current;
      const dotPulse = dotPulseRef.current;
      const dotCore = dotCoreRef.current;
      const card = cardRef.current;

      if (!root || !svg || !line || !lineShadow || !dotOuter || !dotPulse || !dotCore || !card) {
        return;
      }

      const spec = id ? CALLOUT_MAP.get(id) : null;
      if (!spec || op <= 0.015) {
        root.style.opacity = '0';
        root.style.visibility = 'hidden';
        return;
      }

      const w = window.innerWidth;
      const h = window.innerHeight;
      const isMobile = w <= 760;

      // Exact projected 3D component anchor in viewport pixels
      const ax = Math.max(24, Math.min(w - 24, calloutProjection.screenX * w));
      const ay = Math.max(76, Math.min(h - 76, calloutProjection.screenY * h));

      let ex = ax;
      let ey = ay;
      let tx = ax;

      if (isMobile) {
        // Mobile: clean lower-docked editorial card with crisp hairline pointing right up to the 3D part!
        const cardTopY = h - 178;
        const elbowY = Math.min(cardTopY - 12, Math.max(ay + 36, cardTopY - 38));
        const dirX = ax > w * 0.5 ? -1 : 1;
        ex = Math.max(28, Math.min(w - 28, ax + dirX * Math.min(48, Math.abs(elbowY - ay))));
        ey = elbowY;
        tx = w * 0.5;

        card.style.left = '20px';
        card.style.right = '20px';
        card.style.top = `${Math.round(cardTopY)}px`;
        card.style.transform = 'none';
        if (card.dataset.align !== 'left') card.dataset.align = 'left';
      } else {
        const isLeft = spec.labelSide === 'left';
        const dx = spec.labelOffsetX * w;
        const dy = spec.labelOffsetY * h;

        // Safe margin box avoiding top header (96px), bottom rail (96px), and right chapter rail (112px)
        const desiredY = ay + dy;
        ey = Math.max(122, Math.min(h - 126, desiredY));

        // 45° crisp architectural diagonal from reticle (ax, ay) to elbow (ex, ey)
        const vertDelta = Math.abs(ey - ay);
        const diagRun = Math.max(58, Math.min(220, vertDelta * 1.12 + 34));
        const signX = isLeft ? -1 : 1;
        ex = Math.max(190, Math.min(w - 200, ax + signX * diagRun));

        // Horizontal hairline shelf terminating cleanly beside the typography block
        // Guarantee generous safe margins so left cards never clip screen left & right cards never crowd right rail!
        const leftSafe = Math.min(480, Math.max(390, Math.round(w * 0.32)));
        const rightSafe = Math.min(540, Math.max(460, Math.round(w * 0.36)));
        const shelfLen = Math.max(46, Math.min(120, Math.abs(dx) * 0.38));
        tx = isLeft
          ? Math.max(leftSafe, Math.min(ex - 40, ex - shelfLen))
          : Math.min(w - rightSafe, Math.max(ex + 40, ex + shelfLen));

        // Keep layout fixed while following the projected mesh with the compositor.
        const x = tx + (isLeft ? -16 : 16) + (1 - op) * (isLeft ? 14 : -14);
        card.style.left = '0';
        card.style.top = '0';
        card.style.right = 'auto';
        card.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + ey.toFixed(1) + 'px,0) translate(' + (isLeft ? '-100%' : '0%') + ',-50%)';
        const align = isLeft ? 'right' : 'left';
        if (card.dataset.align !== align) card.dataset.align = align;
      }

      // Compute exact polyline length so SVG stroke physically draws itself from the 3D anchor dot!
      const len1 = Math.hypot(ex - ax, ey - ay);
      const len2 = isMobile ? Math.hypot(tx - ex, (h - 178) - ey) : Math.hypot(tx - ex, 0);
      const totalLen = Math.max(1, len1 + len2);
      const drawProgress = Math.min(1, Math.max(0, (op - 0.04) / 0.62));
      const dashOffset = totalLen * (1 - drawProgress);

      const pts = isMobile
        ? `${ax.toFixed(1)},${ay.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)} ${ex.toFixed(1)},${(h - 178).toFixed(1)}`
        : `${ax.toFixed(1)},${ay.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)} ${tx.toFixed(1)},${ey.toFixed(1)}`;

      if (w !== lastWidth || h !== lastHeight) {
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
        lastWidth = w;
        lastHeight = h;
      }

      lineShadow.setAttribute('points', pts);
      lineShadow.style.strokeDasharray = `${totalLen.toFixed(1)}`;
      lineShadow.style.strokeDashoffset = `${dashOffset.toFixed(1)}`;

      line.setAttribute('points', pts);
      line.style.strokeDasharray = `${totalLen.toFixed(1)}`;
      line.style.strokeDashoffset = `${dashOffset.toFixed(1)}`;

      dotCore.setAttribute('cx', ax.toFixed(1));
      dotCore.setAttribute('cy', ay.toFixed(1));
      dotOuter.setAttribute('cx', ax.toFixed(1));
      dotOuter.setAttribute('cy', ay.toFixed(1));
      dotPulse.setAttribute('cx', ax.toFixed(1));
      dotPulse.setAttribute('cy', ay.toFixed(1));

      // Smooth card opacity slightly delayed behind the leader line draw
      const cardOpacity = Math.min(1, Math.max(0, (op - 0.14) / 0.52));
      card.style.opacity = cardOpacity.toFixed(3);
      root.style.opacity = Math.min(1, op * 1.25).toFixed(3);
      root.style.visibility = 'visible';
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible]);

  if (!visible) return null;

  const spec = activeId ? CALLOUT_MAP.get(activeId) ?? null : null;
  const isWarm = activeId === 'pccb' || activeId === 'flatsix' || activeId === 'cockpit-seats';
  const isInterior = !!spec?.isInterior;

  return (
    <div
      ref={rootRef}
      className={`track-callout${isWarm ? ' track-callout--warm' : ''}${isInterior ? ' track-callout--interior' : ''}`}
      data-callout={activeId ?? 'none'}
      style={{ opacity: 0, visibility: 'hidden' }}
      aria-live="polite"
    >
      <svg ref={svgRef} className="track-callout__svg" aria-hidden="true">
        {/* Subtle dark contrast halo so crisp 1px white line reads effortlessly over bright wet reflections */}
        <polyline
          ref={lineShadowRef}
          className="track-callout__line-shadow"
          fill="none"
        />
        <polyline
          ref={lineRef}
          className="track-callout__line"
          fill="none"
        />
        <circle ref={dotPulseRef} className="track-callout__dot-pulse" r="10.5" />
        <circle ref={dotOuterRef} className="track-callout__dot-outer" r="8.0" />
        <circle ref={dotCoreRef} className="track-callout__dot-core" r="2.6" />
      </svg>

      <div ref={cardRef} className="track-callout__card" data-align="right">
        {spec && (
          <>
            <span className="track-callout__eyebrow">
              <em>{spec.index}</em> · {spec.eyebrow}
            </span>
            <h2 className="track-callout__title">{spec.title}</h2>
            <p className="track-callout__metric">{spec.metric}</p>
            <p className="track-callout__detail">{spec.detail}</p>
          </>
        )}
      </div>
    </div>
  );
}
