import { createContext, useContext, useEffect, type RefObject } from 'react';
import { finishes, PAINT_MATERIAL_SPECS } from '../../config/finish';

export const PaintControls = createContext<RefObject<HTMLDivElement | null> | null>(null);

export function PaintSelector({
  paint,
  onChange,
  disabled,
}: {
  paint: number;
  onChange: (paint: number) => void;
  disabled: boolean;
}) {
  const controls = useContext(PaintControls);
  const paints = finishes.paint;

  useEffect(() => {
    if (disabled) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if (document.querySelector('[role="dialog"]')) return;
      if (
        event.target instanceof HTMLElement &&
        event.target.closest('input, textarea, select, [contenteditable], [role="slider"], [role="dialog"]')
      ) {
        return;
      }
      event.preventDefault();
      const next = (paint + (event.key === 'ArrowRight' ? 1 : -1) + paints.length) % paints.length;
      onChange(next);
      if (event.target instanceof HTMLElement && event.target.closest('.paint-chips')) {
        controls?.current
          ?.querySelectorAll<HTMLButtonElement>('.paint-chips button')
          [next]?.focus({ preventScroll: true });
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [paint, paints, onChange, disabled, controls]);

  return (
    <div className="paint-select" role="group" aria-label="Exterior paint" ref={controls}>
      <button
        type="button"
        className="paint-arrow paint-prev"
        aria-label="Previous paint"
        onClick={() => onChange((paint + paints.length - 1) % paints.length)}
      >
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
          <path
            d="M15.5 10H4.5M4.5 10L9.2 5.3M4.5 10L9.2 14.7"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div className="paint-options">
        <div className="paint-name" aria-live="polite" aria-atomic="true">
          <span key={paint}>{paints[paint][0]}</span>
          <em key={`cat-${paint}`} className="paint-category">
            {(PAINT_MATERIAL_SPECS[paint] ?? PAINT_MATERIAL_SPECS[2]).category}
          </em>
        </div>
        <div className="paint-chips">
          {paints.map(([name, color], i) => {
            const spec = PAINT_MATERIAL_SPECS[i] ?? PAINT_MATERIAL_SPECS[2];
            return (
              <button
                type="button"
                key={name}
                aria-label={name}
                title={`${name} · ${spec.category}`}
                aria-pressed={paint === i}
                tabIndex={paint === i ? 0 : -1}
                style={{ '--chip-accent': spec.flopHighlight } as React.CSSProperties}
                onClick={() => onChange(i)}
              >
                <i style={{ background: spec.swatchGradient, backgroundColor: color }} />
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        className="paint-arrow paint-next"
        aria-label="Next paint"
        onClick={() => onChange((paint + 1) % paints.length)}
      >
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
          <path
            d="M4.5 10H15.5M15.5 10L10.8 5.3M15.5 10L10.8 14.7"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
