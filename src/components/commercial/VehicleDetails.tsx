import type { RequestKind } from './Booking';
import { useLayoutEffect, useRef, useState } from 'react';
import { inventory, number, photo, type Vehicle } from '../../config/inventory';
import { finishes } from '../../config/finish';

const angles = ['Front three-quarter', 'Rear', 'Profile', 'Front wheel'];

function Gallery({ car }: { car: Vehicle }) {
  const [angle, setAngle] = useState(0);
  const start = useRef(0);
  const move = (delta: number) => setAngle(i => (i + delta + angles.length) % angles.length);
  return <div className="garage" role="group" aria-label="Vehicle gallery"
    onKeyDown={e => {
      if (e.key === 'ArrowLeft') move(-1);
      if (e.key === 'ArrowRight') move(1);
    }}>
    <div className="garage-shot" onTouchStart={e => {start.current = e.touches[0].clientX;}}
      onTouchEnd={e => {
        const distance = start.current - e.changedTouches[0].clientX;
        if (Math.abs(distance) > 48) move(Math.sign(distance));
      }}>
      <img key={angle} src={photo(car,angle)} alt={car.name + ' GT3 RS · ' + angles[angle]} />
      <button aria-label="Previous image" onClick={() => move(-1)}>←</button>
      <button aria-label="Next image" onClick={() => move(1)}>→</button>
    </div>
    <div className="garage-strip">
      {angles.map((name, i) => <button key={name} onClick={() => setAngle(i)} aria-pressed={i === angle}
        aria-label={name}><img src={photo(car,i)} alt="" /></button>)}
    </div>
  </div>;
}

export function VehicleDetails({ car, close, configure, select, contact }: {
  contact: (kind: RequestKind) => void;
  car: Vehicle; select: (next: Vehicle) => void; close: () => void; configure: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    const title = document.title;
    document.title = car.year + ' Porsche 911 GT3 RS · ' + car.name + ' | APEX';
    dialog.showModal();
    return () => { dialog.close(); document.title = title; };
  }, [car]);
  const {wheels, brakes, carbon} = car.finish;
  return <dialog className="vehicle-page" ref={ref} aria-labelledby="vehicle-title"
    onCancel={e => {e.preventDefault(); close();}}>
    <div className="vehicle-back"><button onClick={close}>← Collection</button><span>APEX AUTOMOTIVE</span></div>
    <div className="vehicle-body">
      <Gallery car={car}/>
      <div className="vehicle-spec">
        <p className="stock-kicker">{car.year} · {number(car.km)} km · {car.name}</p>
        <h2 className="t-display" id="vehicle-title">Porsche 911<br/>GT3 RS</h2>
        <div className="stock-variants" role="group" aria-label="Available specifications">
          {inventory.map(other => <button key={other.id} type="button"
            title={other.name + ' / ' + other.year + ' / EUR ' + number(other.price)}
            aria-label={other.name} aria-pressed={other.id === car.id}
            onClick={() => select(other)}>
            <i style={{ backgroundColor: finishes.paint[other.finish.paint][1] }} />
          </button>)}
        </div>
        <strong>€{number(car.price)}</strong>
        <p className="stock-note">Concept listing · Illustrative price and mileage</p>
        <p className="t-body">{car.description}</p>
        <div className="car-contact">
          <button className="btn-primary" onClick={() => contact('viewing')}>Book a viewing</button>
          <button className="btn-secondary" onClick={() => contact('enquiry')}>Enquire</button>
        </div>
        <button className="config-link" onClick={configure}>Open in configurator ↗</button>
        <h3>Specification</h3>
        <dl>
          {[
            ['Engine', '4.0 L flat-six · 525 PS'], ['Transmission', '7-speed PDK'], ['0–100 km/h', '3.2 s'],
            ['Package', 'Weissach'], ['Wheels', finishes.wheels[wheels][0]], ['Brake calipers', finishes.brakes[brakes][0]],
            ['Carbon finish', finishes.carbon[carbon][0]],
          ].map(([key,value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
        </dl>

      </div>
    </div>
  </dialog>;
}
