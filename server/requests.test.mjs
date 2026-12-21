import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';
import { requestApi, viewingDays } from './requests.mjs';

test('Zurich dates start tomorrow, skip Sundays and respect the year boundary', () => {
  const days = viewingDays(new Date('2026-12-30T23:15:00Z'));
  assert.equal(days[0], '2027-01-01');
  assert.ok(!days.includes('2027-01-03'));
  assert.equal(days.at(-1), '2027-01-30');
});

test('only one booking per slot and showroom, with safe retries and private contact details', async t => {
  const server = createServer(requestApi(':memory:'));
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const url = 'http://127.0.0.1:' + server.address().port + '/api/requests';
  const read = async () => (await fetch(url)).json();
  const calendar = await read();
  const data = {
    kind: 'viewing', vehicle: 'Porsche 911 GT3 RS · Shark Blue', location: calendar.locations[0],
    date: calendar.dates[0], time: calendar.hours[0], token: randomUUID(), name: 'Test',
    email: 'test@example.org', phone: '', message: 'Test request',
  };
  const send = (overrides = {}) => fetch(url, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({...data, ...overrides}),
  });
  for (const invalid of [{name:' '}, {email:'a@b'}, {date:'2000-01-01'}, {time:'01:00'}, {phone:'123'}, {location:'unknown'}]) {
    assert.equal((await send(invalid)).status, 400);
  }
  const attempts = [data.token, randomUUID()];
  const responses = await Promise.all(attempts.map(token => send({token})));
  assert.deepEqual(responses.map(r => r.status).sort(), [201,409]);
  const winner = responses.findIndex(r => r.status === 201);
  const retry = await send({token:attempts[winner]});
  assert.equal(retry.status, 200);
  assert.deepEqual(await retry.json(), await responses[winner].json());
  assert.equal((await send({location:'Monaco', token: randomUUID()})).status, 201);
  for (const kind of ['enquiry', 'consultation']) {
    assert.equal((await send({kind, token: randomUUID()})).status, 201);
  }
  const result = await read();
  assert.equal(result.busy.length, 2);
  assert.ok(!JSON.stringify(result).includes(data.email));
});
