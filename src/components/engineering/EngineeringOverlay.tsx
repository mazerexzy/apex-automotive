import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ENGINEERING_SUBSYSTEM_MAP,
  type EngineeringMetric,
  type EngineeringSubsystemId,
} from '../../config/engineeringData';

interface EngineeringOverlayProps {
  visible: boolean;
  selectedSubsystem: EngineeringSubsystemId | null;
  explodePercent: number;
  isExploded: boolean;
  isAnimating: boolean;
  drsOpen: boolean;
  reducedMotion: boolean;
  onToggleExplode: () => void;
  onClearSubsystem: () => void;
  onToggleDrs: () => void;
}

const OVERVIEW_METRICS: EngineeringMetric[] = [
  { label: 'SEPARATED PARTS', value: 38, unit: 'ASSEMBLIES', decimals: 0, sub: '4-CORNER LAYERED' },
  { label: 'PEAK DOWNFORCE', value: 860, unit: 'KG', decimals: 0, sub: 'AT 285 KM/H' },
  { label: 'WEISSACH MASS', value: 1450, unit: 'KG', decimals: 0, sub: 'CFRP MONOCOQUE' },
];

function formatMetric(value: number, decimals: number): string {
  if (decimals > 0) {
    return value.toFixed(decimals);
  }
  return Math.round(value).toLocaleString('en-US');
}

function AnimatedMetricCard({
  metric,
  activeKey,
  reducedMotion,
}: {
  metric: EngineeringMetric;
  activeKey: string;
  reducedMotion: boolean;
}) {
  const [display, setDisplay] = useState(() => formatMetric(metric.value, metric.decimals));
  const lastTextRef = useRef(display);

  useEffect(() => {
    if (reducedMotion) {
      const formatted = formatMetric(metric.value, metric.decimals);
      lastTextRef.current = formatted;
      setDisplay(formatted);
      return;
    }

    const proxy = { val: 0 };
    const tween = gsap.to(proxy, {
      val: metric.value,
      duration: 0.9,
      ease: 'power3.out',
      onUpdate: () => {
        const formatted = formatMetric(proxy.val, metric.decimals);
        if (formatted !== lastTextRef.current) {
          lastTextRef.current = formatted;
          setDisplay(formatted);
        }
      },
      onComplete: () => {
        const formatted = formatMetric(metric.value, metric.decimals);
        lastTextRef.current = formatted;
        setDisplay(formatted);
      },
    });

    return () => {
      tween.kill();
    };
  }, [metric.value, metric.decimals, activeKey, reducedMotion]);

  return (
    <div className="eng-metric">
      <span className="eng-metric__label">{metric.label}</span>
      <div className="eng-metric__value-row">
        <span className="eng-metric__value">{display}</span>
        <span className="eng-metric__unit">{metric.unit}</span>
      </div>
      <span className="eng-metric__sub">{metric.sub}</span>
    </div>
  );
}

/**
 * Editorial technical dossier HUD for Stage 5 — ENGINEERING & EXPLODED VIEW.
 * Displays either the Exploded Architecture overview OR the active subsystem's
 * macro breakdown with GSAP-animated numeric telemetry and live 3D controls.
 */
export function EngineeringOverlay({
  visible,
  selectedSubsystem,
  explodePercent,
  isExploded,
  isAnimating,
  drsOpen,
  reducedMotion,
  onToggleExplode,
  onClearSubsystem,
  onToggleDrs,
}: EngineeringOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const activeSub = selectedSubsystem ? ENGINEERING_SUBSYSTEM_MAP[selectedSubsystem] : null;
  const activeKey = activeSub ? activeSub.id : 'overview';

  useEffect(() => {
    if (!visible && overlayRef.current?.contains(document.activeElement)) {
      (document.activeElement as HTMLElement | null)?.blur();
    }
  }, [visible]);

  const metrics = activeSub ? activeSub.metrics : OVERVIEW_METRICS;
  const explodeCtaLabel = isAnimating
    ? isExploded
      ? 'DISASSEMBLING...'
      : 'REASSEMBLING...'
    : isExploded
      ? 'REASSEMBLE MACHINE'
      : 'EXPLODE MACHINE';

  return (
    <div
      ref={overlayRef}
      className={`eng-overlay${visible ? ' eng-overlay--visible' : ''}`}
      aria-hidden={!visible}
      inert={!visible}
    >
      <div className="eng-overlay__frame" key={activeKey}>
        <div className="eng-overlay__eyebrow">
          <span className="hero__eyebrow-rule" aria-hidden="true" />
          <span className="t-eyebrow">
            {activeSub ? activeSub.eyebrow : 'ENGINEERING · BEHIND THE MACHINE'}
          </span>
        </div>

        <div className="eng-overlay__slate">
          {activeSub
            ? activeSub.subtitle
            : `EXPLODED ARCHITECTURE · SEPARATION ${String(explodePercent).padStart(3, '0')}%`}
        </div>

        <h2 className="eng-overlay__title t-display">
          {activeSub ? activeSub.title : 'Under the skin'}
        </h2>

        <p className="eng-overlay__description t-body">
          {activeSub
            ? activeSub.description
            : 'Drag the slider to separate the bodywork, wheels and chassis. Select a part to inspect it up close.'}
        </p>

        {/* Animated Technical Metrics */}
        <div className="eng-metrics">
          {metrics.map((m) => (
            <AnimatedMetricCard
              key={`${activeKey}-${m.label}`}
              metric={m}
              activeKey={visible ? activeKey : 'hidden'}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>

        {/* Direct Interactive Controls */}
        <div className="eng-overlay__actions">
          <button
            type="button"
            className={`eng-primary-btn${isExploded ? ' eng-primary-btn--exploded' : ''}`}
            tabIndex={visible ? 0 : -1}
            onClick={onToggleExplode}
          >
            <span className="eng-primary-btn__dot" aria-hidden="true" />
            <span>{explodeCtaLabel}</span>
          </button>

          {activeSub ? (
            <button
              type="button"
              className="eng-secondary-btn"
              tabIndex={visible ? 0 : -1}
              onClick={onClearSubsystem}
            >
              <span>← FULL CHASSIS</span>
            </button>
          ) : (
            <span className="eng-overlay__hint">SELECT ANY 3D PIN · DRAG 360°</span>
          )}

          {activeSub?.supportsDrsDemo && (
            <button
              type="button"
              className={`reveal-drs-btn${drsOpen ? ' reveal-drs-btn--open' : ''}`}
              tabIndex={visible ? 0 : -1}
              onClick={onToggleDrs}
            >
              <span className="reveal-drs-btn__dot" aria-hidden="true" />
              <span>{drsOpen ? 'DRS: OPEN · LOW DRAG' : 'DRS: HIGH DOWNFORCE'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
