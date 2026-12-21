import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { resolve, sep, extname } from 'node:path';
import { requestApi } from './requests.mjs';

const api = requestApi(process.env.APEX_DB);
const root = resolve('dist');
const mime = {
  '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.webp': 'image/webp',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.exr': 'image/x-exr', '.ttf': 'font/ttf',
  '.wasm': 'application/wasm', '.svg': 'image/svg+xml', '.glb': 'model/gltf-binary',
};

createServer((req, res) => api(req, res, () => {
  const url = req.url.split('?')[0];
  const file = resolve(root, '.' + (url === '/' ? '/index.html' : url));
  if (!file.startsWith(root + sep) || !statSync(file, {throwIfNoEntry: false})?.isFile()) {
    res.writeHead(404).end();
    return;
  }
  res.setHeader('Content-Type', mime[extname(file)] || 'application/octet-stream');
  createReadStream(file).on('error', () => res.destroy()).pipe(res);
})).listen(Number(process.env.PORT || 4173), '127.0.0.1', function () {
  console.log('APEX listening on http://127.0.0.1:' + this.address().port);
});
