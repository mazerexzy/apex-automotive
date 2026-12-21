import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  getPreloadSnapshot,
  parseLoaderPreviewOverride,
  type PreloadSnapshot,
  type PreloadStageItem,
  subscribePreload,
} from '../../animations/preloadBus';
import { BrandMark } from '../layout/BrandMark';

interface StudioLoaderOverlayProps {
  ready: boolean;
}

const DIAL_CENTER = 180;
const DIAL_RADIUS = 148;
const DIAL_CIRCUMFERENCE = 2 * Math.PI * DIAL_RADIUS;

function buildPreviewStages(p: number): readonly PreloadStageItem[] {
  return [
    {
      id: 'models',
      index: '01',
      label: 'CHASSIS & CABIN GLB',
      status: p >= 0.42 ? 'done' : 'active',
    },
    {
      id: 'textures',
      index: '02',
      label: 'CYCLES HDRI & MAPS',
      status: p >= 0.70 ? 'done' : p >= 0.42 ? 'active' : 'pending',
    },
    {
      id: 'shaders',
      index: '03',
      label: 'GPU SHADER WARMUP',
      status: p >= 0.92 ? 'done' : p >= 0.70 ? 'active' : 'pending',
    },
    {
      id: 'stage',
      index: '04',
      label: 'CALIBRATING STAGE',
      status: p >= 1.0 ? 'done' : p >= 0.92 ? 'active' : 'pending',
    },
  ];
}

function CornerReticle({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) {
  return (
    <svg
      className={`studio-loader__reticle studio-loader__reticle--${position}`}
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="4.5" stroke="currentColor" strokeWidth="0.9" />
      <line x1="11" y1="1" x2="11" y2="21" stroke="currentColor" strokeWidth="0.8" />
      <line x1="1" y1="11" x2="21" y2="11" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}

/**
 * Editorial Swiss-Horlogerie × Porsche Weissach Full-Viewport Preloader:
 * - Tracks honest 4-stage pipeline readiness (GLB models, Cycles EXR HDRI & PBR maps,
 *   full-scene GPU shader & PSO pre-warming, and stage calibration) so zero freezes
 *   occur once the user begins scrolling.
 * - Features architectural corner crosshairs, precision 36/120-tick circular chronograph
 *   dial with glowing crimson needle tip, bottom-up brushed champagne-silver APEX fill,
 *   and a split-curtain vertical reveal synced to the falling stone monolith.
 */
export function StudioLoaderOverlay({ ready }: StudioLoaderOverlayProps) {
  const previewFraction = useMemo(() => parseLoaderPreviewOverride(), []);
  const isPreview = previewFraction !== null;

  const [snapshot, setSnapshot] = useState<PreloadSnapshot>(() => getPreloadSnapshot());
  const [alienDone, setAlienDone] = useState<boolean>(() => {
    if (isPreview || typeof window === 'undefined') return true;
    const w = window as Window & { __alienIntroDone?: boolean };
    return Boolean(w.__alienIntroDone) || !document.getElementById('alien-preloader');
  });
  const [smoothPct, setSmoothPct] = useState<number>(() =>
    isPreview ? Math.round(previewFraction * 100) : Math.max(4, getPreloadSnapshot().percent)
  );
  const [exiting, setExiting] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  const targetPctRef = useRef(smoothPct);
  const smoothPctRef = useRef(smoothPct);
  const exitStartedRef = useRef(false);

  // Wait for the opening "CREATED BY ALIEN" splash before dismissing our chronograph preloader
  useEffect(() => {
    if (alienDone || isPreview) return;
    const onDone = () => setAlienDone(true);
    window.addEventListener('alien:done', onDone, { once: true });
    const fallback = window.setTimeout(onDone, 7500);
    return () => {
      window.removeEventListener('alien:done', onDone);
      window.clearTimeout(fallback);
    };
  }, [alienDone, isPreview]);

  // Subscribe to real preloadBus telemetry
  useEffect(() => {
    if (isPreview) return;
    return subscribePreload((next) => {
      setSnapshot(next);
      targetPctRef.current = next.experienceReady ? 100 : Math.max(targetPctRef.current, next.percent);
    });
  }, [isPreview]);

  // Reflect parent WebGL fallback / ready override cleanly
  useEffect(() => {
    if (isPreview) return;
    if (ready) {
      targetPctRef.current = 100;
    }
  }, [ready, isPreview]);

  // Smooth 60 FPS numeric & dial interpolation so the sweep arc feels machined & silky
  useEffect(() => {
    if (isPreview || unmounted) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // Hold gently at 96% until the Alien splash unveils the chronograph preloader
      const target = alienDone ? targetPctRef.current : Math.min(96, targetPctRef.current);
      const cur = smoothPctRef.current;
      const diff = target - cur;

      if (Math.abs(diff) > 0.08) {
        const rate = target >= 100 ? 11.5 : 8.5;
        const next = cur + diff * (1 - Math.exp(-dt * rate));
        smoothPctRef.current = next;
        setSmoothPct(next);
      } else if (cur !== target) {
        smoothPctRef.current = target;
        setSmoothPct(target);
      }

      if (
        alienDone &&
        (ready || snapshot.experienceReady) &&
        smoothPctRef.current >= 99.6 &&
        !exitStartedRef.current
      ) {
        smoothPctRef.current = 100;
        setSmoothPct(100);
        exitStartedRef.current = true;
        window.setTimeout(() => {
          setExiting(true);
          window.setTimeout(() => {
            setUnmounted(true);
          }, 940);
        }, 220);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPreview, alienDone, ready, snapshot.experienceReady, unmounted]);

  // Precompute static SVG chronograph tick geometry once
  const dialTicks = useMemo(() => {
    const outer: { x1: number; y1: number; x2: number; y2: number; major: boolean }[] = [];
    for (let i = 0; i < 120; i++) {
      const a = (i / 120) * Math.PI * 2 - Math.PI / 2;
      const major = i % 10 === 0;
      const r1 = major ? 156.5 : 159.5;
      const r2 = 164.5;
      outer.push({
        x1: DIAL_CENTER + Math.cos(a) * r1,
        y1: DIAL_CENTER + Math.sin(a) * r1,
        x2: DIAL_CENTER + Math.cos(a) * r2,
        y2: DIAL_CENTER + Math.sin(a) * r2,
        major,
      });
    }

    const inner: { x1: number; y1: number; x2: number; y2: number; cardinal: boolean }[] = [];
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2 - Math.PI / 2;
      const cardinal = i % 9 === 0;
      const r1 = cardinal ? 127.5 : 134.5;
      const r2 = 143.0;
      inner.push({
        x1: DIAL_CENTER + Math.cos(a) * r1,
        y1: DIAL_CENTER + Math.sin(a) * r1,
        x2: DIAL_CENTER + Math.cos(a) * r2,
        y2: DIAL_CENTER + Math.sin(a) * r2,
        cardinal,
      });
    }

    const spokes = [45, 135, 225, 315].map((deg) => {
      const a = (deg * Math.PI) / 180;
      return {
        x1: DIAL_CENTER + Math.cos(a) * 86,
        y1: DIAL_CENTER + Math.sin(a) * 86,
        x2: DIAL_CENTER + Math.cos(a) * 124,
        y2: DIAL_CENTER + Math.sin(a) * 124,
      };
    });

    return { outer, inner, spokes };
  }, []);

  if (unmounted) return null;

  const displayFraction = isPreview
    ? previewFraction
    : Math.max(0, Math.min(1, smoothPct / 100));
  const displayPercent = Math.round(displayFraction * 100);
  const stages = isPreview ? buildPreviewStages(previewFraction) : snapshot.stages;

  // Sweep arc leading tip coordinates (starting cleanly at 12 o'clock clockwise)
  const tipAngle = -Math.PI / 2 + displayFraction * Math.PI * 2;
  const tipX = DIAL_CENTER + Math.cos(tipAngle) * DIAL_RADIUS;
  const tipY = DIAL_CENTER + Math.sin(tipAngle) * DIAL_RADIUS;
  const dashOffset = DIAL_CIRCUMFERENCE * (1 - displayFraction);

  // Bottom-up metallic clip rect height for central APEX monogram (y: 152..196)
  const wordTop = 150;
  const wordHeight = 46;
  const clipHeight = wordHeight * displayFraction;
  const clipY = wordTop + wordHeight - clipHeight;

  const overlay = (
    <div
      className={`studio-loader${exiting ? ' studio-loader--exiting' : ''}`}
      data-progress={displayPercent}
      data-ready={String(exiting || snapshot.experienceReady)}
      aria-hidden={exiting}
      role="status"
      aria-live="polite"
      aria-label={`Loading APEX 3D Studio: ${displayPercent}%`}
    >
      {/* Dual Architectural Obsidian Split Curtains */}
      <div className="studio-loader__curtain studio-loader__curtain--top" aria-hidden="true" />
      <div className="studio-loader__curtain studio-loader__curtain--bottom" aria-hidden="true" />

      {/* Subtle Full-Viewport Architectural Hairline Grid */}
      <div className="studio-loader__grid" aria-hidden="true">
        <span className="studio-loader__grid-v studio-loader__grid-v--1" />
        <span className="studio-loader__grid-v studio-loader__grid-v--2" />
        <span className="studio-loader__grid-v studio-loader__grid-v--3" />
        <span className="studio-loader__grid-h studio-loader__grid-h--1" />
        <span className="studio-loader__grid-h studio-loader__grid-h--2" />
      </div>

      {/* Precision Outer Architectural Frame + 4 Corner Reticles */}
      <div className="studio-loader__frame">
        <CornerReticle position="tl" />
        <CornerReticle position="tr" />
        <CornerReticle position="bl" />
        <CornerReticle position="br" />

        {/* Top Editorial Telemetry Header */}
        <header className="studio-loader__header">
          <div className="studio-loader__brand">
            <div className="studio-loader__brand-row">
              <BrandMark />
              <span className="studio-loader__brand-wordmark">APEX</span>
            </div>
            <span className="studio-loader__cities">ZURICH · STUTTGART · MONACO</span>
          </div>
          <div className="studio-loader__spec">
            <span>911 GT3 RS · WEISSACH</span>
            <span className="studio-loader__spec-sep">//</span>
            <span>AGX HDR</span>
          </div>
        </header>

        {/* Center Monumental Swiss Chronograph Dial */}
        <div className="studio-loader__center">
          <div className="studio-loader__dial-wrap">
            <svg
              className="studio-loader__dial"
              viewBox="0 0 360 360"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="apexLoaderMetallic" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="52%" stopColor="#EFEBE4" />
                  <stop offset="100%" stopColor="#C9C0B4" />
                </linearGradient>
                <filter id="apexCrimsonGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <clipPath id="apexWordFillClip">
                  <rect x="44" y={clipY} width="272" height={clipHeight + 2} />
                </clipPath>
              </defs>

              {/* Outer thin bezel ring */}
              <circle
                cx={DIAL_CENTER}
                cy={DIAL_CENTER}
                r={167}
                stroke="rgba(255, 255, 255, 0.14)"
                strokeWidth="0.75"
              />

              {/* 120 Perimeter Micro-Graduations */}
              <g>
                {dialTicks.outer.map((t, idx) => (
                  <line
                    key={idx}
                    x1={t.x1}
                    y1={t.y1}
                    x2={t.x2}
                    y2={t.y2}
                    stroke={t.major ? 'rgba(255,255,255,0.34)' : 'rgba(255,255,255,0.13)'}
                    strokeWidth={t.major ? 1.0 : 0.65}
                  />
                ))}
              </g>

              {/* Recessed chronograph track ring */}
              <circle
                cx={DIAL_CENTER}
                cy={DIAL_CENTER}
                r={DIAL_RADIUS}
                stroke="rgba(255, 255, 255, 0.11)"
                strokeWidth="2.1"
              />

              {/* 36 Precision Inner Radial Chronograph Ticks */}
              <g>
                {dialTicks.inner.map((t, idx) => (
                  <line
                    key={idx}
                    x1={t.x1}
                    y1={t.y1}
                    x2={t.x2}
                    y2={t.y2}
                    stroke={t.cardinal ? 'rgba(255,255,255,0.44)' : 'rgba(255,255,255,0.18)'}
                    strokeWidth={t.cardinal ? 1.2 : 0.8}
                  />
                ))}
              </g>

              {/* 4 Whisper-Fine Diagonal Architectural Cross-Spokes */}
              <g>
                {dialTicks.spokes.map((s, idx) => (
                  <line
                    key={idx}
                    x1={s.x1}
                    y1={s.y1}
                    x2={s.x2}
                    y2={s.y2}
                    stroke="rgba(255, 255, 255, 0.08)"
                    strokeWidth="0.7"
                  />
                ))}
              </g>

              {/* Live Sweeping Illuminated Progress Arc (clockwise from 12 o'clock) */}
              <circle
                cx={DIAL_CENTER}
                cy={DIAL_CENTER}
                r={DIAL_RADIUS}
                stroke="#F5F6F8"
                strokeWidth="2.45"
                strokeLinecap="round"
                strokeDasharray={DIAL_CIRCUMFERENCE}
                strokeDashoffset={dashOffset}
                transform={`rotate(-90 ${DIAL_CENTER} ${DIAL_CENTER})`}
              />

              {/* Glowing Motorsport Crimson Leading Needle Dot */}
              <circle
                cx={tipX}
                cy={tipY}
                r={5.8}
                fill="rgba(232, 33, 39, 0.28)"
              />
              <circle
                cx={tipX}
                cy={tipY}
                r={3.3}
                fill="#E82127"
                filter="url(#apexCrimsonGlow)"
              />

              {/* Recessed Dark-Graphite Slanted APEX Monogram Base */}
              <g transform="translate(180 183) skewX(-13)">
                <text
                  x="0"
                  y="0"
                  textAnchor="middle"
                  fontFamily="Archivo, sans-serif"
                  fontWeight="800"
                  fontSize="44"
                  letterSpacing="6.5"
                  fill="#12141a"
                  stroke="rgba(255, 255, 255, 0.22)"
                  strokeWidth="0.8"
                >
                  APEX
                </text>
              </g>

              {/* Bottom-Up Brushed Champagne-Silver Metallic Fill Clip */}
              <g clipPath="url(#apexWordFillClip)">
                <g transform="translate(180 183) skewX(-13)">
                  <text
                    x="0"
                    y="0"
                    textAnchor="middle"
                    fontFamily="Archivo, sans-serif"
                    fontWeight="800"
                    fontSize="44"
                    letterSpacing="6.5"
                    fill="url(#apexLoaderMetallic)"
                  >
                    APEX
                  </text>
                </g>
              </g>

              {/* Crisp Tabular Percentage Readout + 00 // 100 Micro-Index */}
              <text
                x={DIAL_CENTER}
                y="246"
                textAnchor="middle"
                fontFamily="Archivo, sans-serif"
                fontWeight="400"
                fontSize="28"
                letterSpacing="1.2"
                fill="#F4F5F7"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {displayPercent}%
              </text>
              <text
                x={DIAL_CENTER}
                y="265"
                textAnchor="middle"
                fontFamily="'JetBrains Mono', monospace"
                fontWeight="400"
                fontSize="8.8"
                letterSpacing="2.4"
                fill="rgba(182, 190, 204, 0.56)"
              >
                00 // 100
              </text>
            </svg>
          </div>
        </div>

        {/* Bottom Honest 4-Stage Pipeline Checklist + Full-Width Hairline Rail */}
        <footer className="studio-loader__footer">
          <ol className="studio-loader__stages" aria-label="Loading pipeline stages">
            {stages.map((st) => (
              <li
                key={st.id}
                className={`studio-loader__stage studio-loader__stage--${st.status}`}
                data-stage={st.id}
                data-status={st.status}
              >
                <span className="studio-loader__stage-idx">{st.index}</span>
                <span className="studio-loader__stage-label">{st.label}</span>
                {st.status === 'done' && (
                  <svg
                    className="studio-loader__stage-check"
                    width="11"
                    height="11"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2.2 6.3L4.8 8.9L9.8 3.2"
                      stroke="currentColor"
                      strokeWidth="1.35"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
                {st.status === 'active' && (
                  <span className="studio-loader__stage-dot" aria-hidden="true" />
                )}
              </li>
            ))}
          </ol>

          <div className="studio-loader__rail" aria-hidden="true">
            <div
              className="studio-loader__rail-fill"
              style={{ width: `${displayFraction * 100}%` }}
            >
              <span className="studio-loader__rail-tip" />
            </div>
          </div>
        </footer>
      </div>
    </div>
  );

  if (typeof document === 'undefined') return overlay;
  return createPortal(overlay, document.body);
}
