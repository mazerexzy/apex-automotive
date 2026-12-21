import { existsSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const path = process.env.APEX_DB || '.apex/requests.sqlite';
const id = process.argv[2];
if (!existsSync(path)) {
  console.log('No requests yet.');
} else {
  const db = new DatabaseSync(path, { readOnly: true });
  if (id) {
    const request = db.prepare('SELECT id, created, kind, vehicle, name, email, phone, message, location, day, time FROM requests WHERE id = ?').get(id.toUpperCase());
    console.log(request ? JSON.stringify(request, null, 2) : 'Request not found.');
  } else {
    console.table(db.prepare('SELECT id, created, kind, location, day, time FROM requests ORDER BY rowid DESC LIMIT 100').all());
    console.log('Run npm run requests -- <ID> to open a request.');
  }
  db.close();
}
