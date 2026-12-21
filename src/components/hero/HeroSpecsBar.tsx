import { BRAND } from '../../config/brand';
import type { VehicleSpecItem } from '../../config/vehicleData';

interface HeroSpecsBarProps {
  specs: VehicleSpecItem[];
  allocationStatus: string;
}

export function HeroSpecsBar({ specs, allocationStatus }: HeroSpecsBarProps) {
  return (
    <footer className="hero__footer" aria-label="Technical specifications">
      <dl className="specs-grid">
        {specs.map((spec) => (
          <div key={spec.id} className="spec-item" data-hero-spec data-hero-anim>
            <dt className="spec-item__label">{spec.label}</dt>
            <dd className="spec-item__value-row">
              <span className="spec-item__value t-mono">{spec.value}</span>
              <span className="spec-item__unit">{spec.unit}</span>
            </dd>
            <span className="spec-item__detail">{spec.detail}</span>
          </div>
        ))}
      </dl>

      <div className="hero__meta-right" data-hero-meta data-hero-anim>
        <div className="hero__studio-tag">
          <span className="hero__studio-tag-dot" aria-hidden="true" />
          <span>{allocationStatus}</span>
        </div>
        <div className="hero__credit">DRAG 360° · KEYS 1–6 · {BRAND.studioCredit}</div>
      </div>
    </footer>
  );
}
