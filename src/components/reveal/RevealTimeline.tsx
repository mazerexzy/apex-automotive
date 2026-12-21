import { useEffect, useRef } from 'react';
import { REVEAL_ACTS } from '../../config/revealSequence';

interface RevealTimelineProps {
  visible: boolean;
  actIndex: number;
  isPlaying: boolean;
  isComplete: boolean;
  activeBarRef: React.MutableRefObject<HTMLSpanElement | null>;
  onSelectAct: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onTogglePlay: () => void;
  onExit: () => void;
}

/**
 * Architectural bottom film timeline & transport bar for Stage 4 — The Reveal.
 * Renders all 6 choreographed acts with a live 60 FPS crimson progress line
 * and minimalist transport controls (Prev / Pause-Play / Next / Exit).
 */
export function RevealTimeline({
  visible,
  actIndex,
  isPlaying,
  isComplete,
  activeBarRef,
  onSelectAct,
  onPrev,
  onNext,
  onTogglePlay,
  onExit,
}: RevealTimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible && timelineRef.current?.contains(document.activeElement)) {
      (document.activeElement as HTMLElement | null)?.blur();
    }
  }, [visible]);

  const handleExit = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.currentTarget.blur();
    onExit();
  };

  return (
    <div
      ref={timelineRef}
      className={`reveal-timeline${visible ? ' reveal-timeline--visible' : ''}`}
      role="region"
      aria-label="The Reveal presentation timeline"
      aria-hidden={!visible}
      inert={!visible}
    >
      <div className="reveal-timeline__chapters" role="tablist" aria-label="Reveal chapters">
        {REVEAL_ACTS.map((act, idx) => {
          const isActive = idx === actIndex;
          const isCompleted = idx < actIndex || (isComplete && idx === actIndex);

          return (
            <button
              key={act.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              tabIndex={visible ? 0 : -1}
              className={`reveal-chapter${isActive ? ' reveal-chapter--active' : ''}${
                isCompleted ? ' reveal-chapter--done' : ''
              }`}
              onClick={() => onSelectAct(idx)}
            >
              <span className="reveal-chapter__meta">
                <span className="reveal-chapter__num">{act.actNumber}</span>
                <span className="reveal-chapter__label">{act.shortLabel}</span>
              </span>
              <span className="reveal-chapter__track" aria-hidden="true">
                {isActive && !isComplete ? (
                  <span
                    ref={activeBarRef}
                    className="reveal-chapter__fill reveal-chapter__fill--live"
                  />
                ) : (
                  <span
                    className={`reveal-chapter__fill${
                      isCompleted ? ' reveal-chapter__fill--complete' : ''
                    }`}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div className="reveal-timeline__transport">
        <div className="reveal-transport-group">
          <button
            type="button"
            className="reveal-transport-btn"
            aria-label="Previous act"
            title="Previous act (Left Arrow)"
            onClick={onPrev}
            tabIndex={visible ? 0 : -1}
          >
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M11 3.5L6.5 8L11 12.5M4.5 3.5V12.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="square"
              />
            </svg>
          </button>

          <button
            type="button"
            className={`reveal-transport-btn reveal-transport-btn--play${
              isPlaying ? ' reveal-transport-btn--playing' : ''
            }`}
            aria-label={isComplete ? 'Replay reveal' : isPlaying ? 'Pause reveal' : 'Play reveal'}
            title="Play / Pause (Space)"
            onClick={onTogglePlay}
            tabIndex={visible ? 0 : -1}
          >
            <span className="reveal-transport-btn__dot" aria-hidden="true" />
            <span>{isComplete ? 'REPLAY' : isPlaying ? 'PAUSE' : 'PLAY'}</span>
          </button>

          <button
            type="button"
            className="reveal-transport-btn"
            aria-label="Next act"
            title="Next act (Right Arrow)"
            onClick={onNext}
            tabIndex={visible ? 0 : -1}
          >
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M5 3.5L9.5 8L5 12.5M11.5 3.5V12.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="square"
              />
            </svg>
          </button>
        </div>

        <span className="reveal-timeline__divider" aria-hidden="true" />

        <button
          type="button"
          className="reveal-exit-btn"
          onClick={handleExit}
          tabIndex={visible ? 0 : -1}
          title="Exit The Reveal (Esc)"
        >
          <span>EXIT REVEAL</span>
        </button>
      </div>
    </div>
  );
}
