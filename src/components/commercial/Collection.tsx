import { VEHICLE_ASSET_CONTRACT } from '../../config/vehicleAsset';
import type { RequestKind } from './Booking';
import { useState } from 'react';
import { inventory, number, photo } from '../../config/inventory';
import { finishes } from '../../config/finish';
import { visit } from '../../animations/story';

export function Collection({contact}: {contact: (kind: RequestKind) => void}) {
  const credit = VEHICLE_ASSET_CONTRACT.attribution;
  const [year, setYear] = useState('');
  const [mileage, setMileage] = useState('');
  const [sort, setSort] = useState('curated');
  const cars = inventory.filter(car => (!year || car.year === Number(year)) &&
    (!mileage || car.km < Number(mileage)));
  if (sort === 'low') cars.sort((a,b) => a.price - b.price);
  if (sort === 'high') cars.sort((a,b) => b.price - a.price);
  if (sort === 'km') cars.sort((a,b) => a.km - b.km);
  if (sort === 'year') cars.sort((a,b) => b.year - a.year);

  return <section id="collection" aria-labelledby="collection-title">
    <div className="stock-heading">
      <div>
        <p className="stock-kicker">Porsche 911 · 992 series</p>
        <h2 id="collection-title" className="t-display">Collection</h2>
      </div>
      <p className="stock-note">Concept inventory · Illustrative prices and mileage</p>
    </div>
    <div className="stock-tools">
      <span aria-live="polite">{cars.length} {cars.length === 1 ? 'vehicle' : 'vehicles'}</span>
      <select id="stock-year" name="year" aria-label="Model year" value={year} onChange={e => setYear(e.target.value)}>
        <option value="">All years</option>
        {[2025,2024,2023].map(y => <option key={y}>{y}</option>)}
      </select>
      <select id="stock-mileage" name="mileage" aria-label="Mileage" value={mileage} onChange={e => setMileage(e.target.value)}>
        <option value="">All mileage</option>
        {[1000,3000,5000].map(km => <option key={km} value={km}>Under {number(km)} km</option>)}
      </select>
      <select id="stock-sort" name="sort" aria-label="Sort vehicles" value={sort} onChange={e => setSort(e.target.value)}>
        <option value="curated">Featured first</option>
        <option value="low">Price ↑</option><option value="high">Price ↓</option>
        <option value="km">Lowest mileage</option><option value="year">Newest first</option>
      </select>
    </div>
    {cars.length === 0 && <div className="stock-empty">
      <p>No cars match both filters.</p>
      <button className="btn-secondary" onClick={() => {setYear(''); setMileage('');}}>Clear filters</button>
    </div>}
    <div className="stock-grid">
      {cars.map(car => <a className="stock-car" key={car.id} href={'#vehicle/' + car.id}>
        <div className="stock-frame">
          <img loading="lazy" src={photo(car,0)} alt={car.name + ' Porsche 911 GT3 RS'} />
          <img loading="lazy" src={photo(car,2)} alt="" />
        </div>
        <div className="stock-line">
          <span><i style={{background: finishes.paint[car.finish.paint][1]}} />{car.name}</span>
          <span>{car.year} · {number(car.km)} km</span>
        </div>
        <h3>Porsche 911 GT3 RS</h3>
        <p>4.0 L flat-six &nbsp; / &nbsp; 525 PS &nbsp; / &nbsp; 7-speed PDK</p>
        <div className="stock-price">€{number(car.price)} <span>View details ↗</span></div>
      </a>)}
    </div>
    <section className="contact-band" aria-label="Contact APEX">
      <div>
        <p className="stock-kicker">Zurich / Stuttgart / Monaco</p>
        <h2 className="t-display">Private viewing</h2>
      </div>
      <div className="car-contact">
        <button className="btn-primary" onClick={() => contact('viewing')}>Book a viewing</button>
        <button className="btn-secondary" onClick={() => contact('consultation')}>Request consultation</button>
      </div>
    </section>
    <div className="stock-foot"><div>APEX AUTOMOTIVE / Mazerex
      <p className="credit">Adapted 3D model by <a href={credit.creatorUrl}>{credit.creator}</a> / <a href={credit.licenseUrl}>{credit.license}</a></p>
    </div><button onClick={() => visit('hero')}>Back to studio ↑</button></div>
  </section>;
}
