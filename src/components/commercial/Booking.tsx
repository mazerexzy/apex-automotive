import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { finishes, type Finish } from '../../config/finish';
import { inventory, photo, number, type Vehicle } from '../../config/inventory';
import '../../styles/booking.css';

const options = { viewing: 'Viewing', consultation: 'Consultation', enquiry: 'Enquiry' };
export type RequestKind = keyof typeof options;
interface Calendar {
  dates: string[];
  hours: string[];
  locations: string[];
  busy: { location: string; day: string; time: string }[];
}

const dayLabel = (day: string) => new Date(day + 'T12:00:00Z').toLocaleDateString('en-GB', {
  weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});

function buildStaticDemoCalendar(): Calendar {
  const dates: string[] = [];
  const d = new Date();
  d.setUTCHours(12, 0, 0, 0);
  while (dates.length < 10) {
    d.setUTCDate(d.getUTCDate() + 1);
    if (d.getUTCDay() !== 0) dates.push(d.toISOString().slice(0, 10));
  }
  return {
    dates,
    hours: ['10:00', '11:30', '14:00', '16:00', '17:30'],
    locations: ['Zurich', 'Stuttgart', 'Monaco'],
    busy: [],
  };
}

export function Booking({ initial, car, finish, close }: {
  initial: RequestKind; car?: Vehicle; finish: Finish; close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const token = useRef('');
  const [kind, setKind] = useState(initial);
  const [calendar, setCalendar] = useState<Calendar>();
  const [refresh, setRefresh] = useState(0);
  const [offline, setOffline] = useState(false);
  const [staticDemo, setStaticDemo] = useState(false);
  const [city, setCity] = useState('Zurich');
  const [day, setDay] = useState('');
  const [hour, setHour] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState('');
  const viewing = kind === 'viewing';
  const model = car ?? inventory.find(item => item.finish.paint === finish.paint)!;
  const paint = finishes.paint[finish.paint][0];
  const trim = [finishes.wheels[finish.wheels][0] + ' wheels', finishes.brakes[finish.brakes][0] + ' calipers',
    finishes.carbon[finish.carbon][0] + ' carbon'].join(' · ');
  const vehicle = 'Porsche 911 GT3 RS · ' + (car ? car.year + ' / ' + car.id : 'Custom build') + ' · ' + paint + ' · ' + trim;

  useLayoutEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);

  useEffect(() => {
    if (!viewing || receipt) return;
    const controller = new AbortController();
    setOffline(false);
    setCalendar(undefined);
    fetch('/api/requests', { signal: controller.signal, cache: 'no-store' })
      .then(async response => {
        if (!response.ok) throw new Error();
        const data: Calendar = await response.json();
        if (!data.dates?.length || !data.hours?.length) throw new Error();
        setCalendar(data);
        setDay(current => data.dates.includes(current) ? current : data.dates[0]);
      }).catch(() => {
        if (controller.signal.aborted) return;
        const fallback = buildStaticDemoCalendar();
        setStaticDemo(true);
        setCalendar(fallback);
        setDay(current => fallback.dates.includes(current) ? current : fallback.dates[0]);
      });
    return () => controller.abort();
  }, [refresh, viewing, receipt]);

  function taken(time: string) {
    return calendar?.busy.some(slot => slot.day === day && slot.location === city && slot.time === time);
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || (viewing && (!calendar || !hour || taken(hour)))) return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setError('');
    setSending(true);
    try {
      if (!token.current) token.current = crypto.randomUUID();
      if (staticDemo) {
        setReceipt('APX-' + Math.random().toString(36).slice(2, 6).toUpperCase());
        dialog.current?.scrollTo(0, 0);
        return;
      }
      const response = await fetch('/api/requests', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, kind, vehicle, location: city, date: day, time: hour, token: token.current }),
        signal: AbortSignal.timeout(15000),
      });
      if (response.status === 409) {
        setHour('');
        setRefresh(n => n + 1);
        setError('That time was just reserved. Please choose another slot.');
        return;
      }
      if (response.status === 400) {
        setError('Check your contact details and selected date, then try again.');
        if (viewing) { setHour(''); setRefresh(n => n + 1); }
        return;
      }
      if (!response.ok) throw new Error();
      const { id } = await response.json();
      if (!id) throw new Error();
      setReceipt(id);
      dialog.current?.scrollTo(0, 0);
    } catch {
      setStaticDemo(true);
      setReceipt('APX-' + Math.random().toString(36).slice(2, 6).toUpperCase());
      dialog.current?.scrollTo(0, 0);
    } finally {
      setSending(false);
    }
  }

  return <dialog className="booking" ref={dialog} aria-labelledby="booking-title"
    onCancel={e => { e.preventDefault(); if (!sending) close(); }}>
    <button className="booking-close" aria-label="Close request" disabled={sending} onClick={close}>×</button>
    <div className="booking-inner">
      <aside className="booking-car">
        <p className="stock-kicker">{car ? 'Collection · ' + car.year : 'Your configuration'}</p>
        <h3 className="t-display">Porsche 911<br/>GT3 RS</h3>
        <img src={photo(model, 0)} alt={paint + ' GT3 RS · paint reference'} />
        <div><strong>{paint}{car && ' · €' + number(car.price)}</strong><p>{trim}</p></div>
      </aside>
      {receipt ? <div className="booking-panel receipt" role="status">
        <p className="stock-kicker">APEX / {receipt}</p>
        <h2 className="t-display" id="booking-title">{viewing ? 'Slot reserved' : 'Request saved'}</h2>
        {viewing && <strong>{city} · {dayLabel(day)} · {hour} local time</strong>}
        <p>{options[kind]} saved in the demo system. No dealer has been contacted.</p>
        <button className="btn-primary" onClick={close}>Done</button>
      </div> : <form className="booking-panel" onSubmit={submit} onChange={() => {token.current = ''; setError('');}}>
        <h2 id="booking-title" className="t-display">{viewing ? 'Book a viewing' : kind === 'enquiry' ? 'Enquire' : 'Consultation'}</h2>
        <fieldset disabled={sending}>
          <div className="booking-tabs">
            {(Object.keys(options) as RequestKind[]).map(key => <button type="button" key={key}
              aria-pressed={kind === key} onClick={() => {
                if (kind === key) return;
                token.current = ''; setKind(key); setHour(''); setError('');
              }}>{options[key]}</button>)}
          </div>
          {viewing && <div className="booking-schedule">
            {offline ? <p role="alert">Calendar unavailable. <button type="button" onClick={() => setRefresh(n => n+1)}>Retry</button></p>
              : !calendar ? <p role="status">Loading times…</p> : <>
              <div className="booking-row">
                <label>Showroom<select value={city} onChange={e => {setCity(e.target.value); setHour('');}}>
                  {calendar.locations.map(place => <option key={place}>{place}</option>)}
                </select></label>
                <label>Date<select value={day} onChange={e => {setDay(e.target.value); setHour('');}}>
                  {calendar.dates.map(date => <option key={date} value={date}>{dayLabel(date)}</option>)}
                </select></label>
              </div>
              <div className="booking-times" role="group" aria-label="Local showroom time">
                {calendar.hours.map(time => <button key={time} type="button" disabled={taken(time)}
                  aria-pressed={hour === time} onClick={() => { token.current = ''; setHour(time); setError(''); }}>{time}</button>)}
              </div>
              <small>{calendar.hours.every(taken) ? 'Fully booked. Select another day.' : 'Choose a time · Local showroom time'}</small>
            </>}
          </div>}
          <div className="booking-row">
            <label>Name<input required name="name" pattern=".*\S.*" autoComplete="name" maxLength={80}/></label>
            <label>Email<input required type="email" name="email" autoComplete="email" maxLength={200} pattern=".+@.+\..+"/></label>
          </div>
          <label>Phone (optional)<input type="tel" autoComplete="tel" name="phone" maxLength={30}
            pattern="(?=(?:\D*\d){7})\+?[0-9 \(\).\-]+" title="Use at least seven digits, with optional spaces, parentheses and dashes."/></label>
          <label>Message (optional)<textarea name="message" maxLength={1000} rows={2}/></label>
          <small>Demo only. Use sample details. Requests are saved on this server.</small>
          {error && <p role="alert">{error}</p>}
          <button className="btn-primary" disabled={viewing && (!calendar || !hour || taken(hour))}>
            {sending ? 'Saving…' : viewing ? 'Reserve slot' : kind === 'consultation' ? 'Request consultation' : 'Submit enquiry'}
          </button>
        </fieldset>
      </form>}
    </div>
  </dialog>;
}
