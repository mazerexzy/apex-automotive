import { DatabaseSync } from 'node:sqlite';
import { randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const hours = ['10:00', '12:00', '14:00', '16:00'];
const locations = ['Zurich', 'Stuttgart', 'Monaco'];
const kinds = ['viewing', 'consultation', 'enquiry'];
const clock = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Zurich', year: 'numeric', month: '2-digit', day: '2-digit',
});

export function viewingDays(now = new Date()) {
  const day = new Date(clock.format(now) + 'T12:00:00Z');
  const dates = [];
  for (let i = 0; i < 30; i++) {
    day.setUTCDate(day.getUTCDate() + 1);
    if (day.getUTCDay() !== 0) dates.push(day.toISOString().slice(0, 10));
  }
  return dates;
}

function valid(data) {
  if (!data || typeof data !== 'object') return false;
  const {kind, location, date, time, name, email, phone, message, vehicle, token} = data;
  if (![name, email, phone, message, vehicle, token].every(s => typeof s === 'string')) return false;
  return kinds.includes(kind) && /^[0-9a-f-]{36}$/.test(token)
    && name.trim().length > 0 && name.length <= 80
    && email.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    && (!phone || (/^\+?[\d ().-]{7,30}$/.test(phone) && phone.replace(/\D/g, '').length >= 7))
    && message.length <= 1000 && vehicle.startsWith('Porsche 911 GT3 RS') && vehicle.length <= 240
    && (kind !== 'viewing' || (locations.includes(location) && viewingDays().includes(date) && hours.includes(time)));
}

export function requestApi(file = '.apex/requests.sqlite') {
  let db;
  function storage() {
    if (db) return db;
    if (file !== ':memory:') mkdirSync(dirname(file), {recursive: true, mode: 0o700});
    const next = new DatabaseSync(file);
    next.exec('PRAGMA busy_timeout = 3000');
    next.exec('CREATE TABLE IF NOT EXISTS requests (' +
      'id TEXT PRIMARY KEY, token TEXT UNIQUE, created TEXT DEFAULT CURRENT_TIMESTAMP, ' +
      'kind TEXT, vehicle TEXT, name TEXT, email TEXT, phone TEXT, message TEXT, ' +
      'location TEXT, day TEXT, time TEXT, UNIQUE(location, day, time))');
    db = next;
    return db;
  }

  return async (req, res, next) => {
    if (req.url !== '/api/requests') return next();
    const send = (status, result) => {
      res.writeHead(status, {'Content-Type': 'application/json', 'Cache-Control': 'no-store'});
      res.end(JSON.stringify(result));
    };
    try {
      if (req.method === 'GET') {
        const dates = viewingDays();
        const busy = storage().prepare('SELECT location, day, time FROM requests WHERE day >= ?').all(dates[0]);
        return send(200, {dates, hours, locations, busy});
      }
      if (req.method !== 'POST') return send(405, {});
      if (req.headers.origin && new URL(req.headers.origin).host !== req.headers.host) return send(403, {});
      if (req.headers['content-type']?.split(';')[0] !== 'application/json') return send(415, {});
      let body = '';
      req.setEncoding('utf8');
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 8192) return send(413, {});
      }
      const data = JSON.parse(body);
      if (!valid(data)) return send(400, {});
      const {token, kind, vehicle, name, email, phone, message, location, date, time} = data;
      const slot = kind === 'viewing' ? [location, date, time] : [null, null, null];
      const id = randomUUID().slice(0, 13).toUpperCase();
      const result = storage().prepare(
        'INSERT INTO requests (id,token,kind,vehicle,name,email,phone,message,location,day,time) ' +
        'VALUES (?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT DO NOTHING'
      ).run(id, token, kind, vehicle, name.trim(), email.trim(), phone, message.trim(), ...slot);
      if (result.changes) return send(201, {id});
      const existing = db.prepare('SELECT id FROM requests WHERE token = ?').get(token);
      return existing ? send(200, existing) : send(409, {});
    } catch (error) {
      if (error instanceof SyntaxError || error instanceof TypeError) return send(400, {});
      return send(500, {});
    }
  };
}
