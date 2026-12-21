import { useEffect, useRef } from 'react';
import { REVEAL_ACTS, type RevealAct } from '../../config/revealSequence';

interface RevealOverlayProps {
  visible: boolean;
  act: RevealAct;
  drsOpen: boolean;
  isComplete: boolean;
  onToggleDrs: () => void;
  onReplay: () => void;
  onExit: () => void;
}

/**
 * Editorial Act narrative HUD displayed cleanly in the left obsidian negative space
 * throughout the 6-act Stage 4 Reveal presentation.
 */
export function RevealOverlay({
  visible,
  act,
  drsOpen,
  isComplete,
  onToggleDrs,
  onReplay,
  onExit,
}: RevealOverlayProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Release focus cleanly before hiding to avoid Chrome Blocked aria-hidden warnings
  useEffect(() => {
    if (!visible && containerRef.current?.contains(document.activeElement)) {
      (document.activeElement as HTMLElement | null)?.blur();
    }
  }, [visible]);

  const handleExitClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.currentTarget.blur();
    onExit();
  };

  return (
    <div
      ref={containerRef}
      className={`reveal-overlay${visible ? ' reveal-overlay--visible' : ''}`}
      aria-hidden={!visible}
      inert={!visible}
    >
      <div key={act.id} className="reveal-overlay__act-frame">
        <div className="reveal-overlay__eyebrow">
          <span className="hero__eyebrow-rule" aria-hidden="true" />
          <span className="t-eyebrow">
            THE REVEAL · {act.actNumber} / 0{REVEAL_ACTS.length}
          </span>
        </div>



        <h2 className="reveal-overlay__title t-display">{act.title}</h2>

        <p className="reveal-overlay__narrative t-body">{act.narrative}</p>

        <dl className="reveal-telemetry" aria-label="Act engineering specifications">
          {act.telemetry.map((item) => (
            <div key={item.label} className="reveal-telemetry__item">
              <dt className="reveal-telemetry__label">{item.label}</dt>
              <dd className="reveal-telemetry__value">{item.value}</dd>
            </div>
          ))}
        </dl>

        {act.supportsDrsDemo && (
          <div className="reveal-drs-row">
            <button
              type="button"
              className={`reveal-drs-btn${drsOpen ? ' reveal-drs-btn--open' : ''}`}
              onClick={onToggleDrs}
              aria-pressed={drsOpen}
              tabIndex={visible ? 0 : -1}
            >
              <span className="reveal-drs-btn__dot" aria-hidden="true" />
              <span>
                DRS FLAP · {drsOpen ? 'LOW DRAG OPEN' : 'HIGH DOWNFORCE'}
              </span>
            </button>
          </div>
        )}

        {isComplete && (
          <div className="reveal-complete-actions">
            <button
              type="button"
              className="btn-primary reveal-complete-actions__primary"
              onClick={onReplay}
              tabIndex={visible ? 0 : -1}
            >
              <span>REPLAY</span>
            </button>
            <button
              type="button"
              className="btn-secondary reveal-complete-actions__secondary"
              onClick={handleExitClick}
              tabIndex={visible ? 0 : -1}
            >
              <span>OVERVIEW</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
