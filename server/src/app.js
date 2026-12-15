import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createIssueStore } from './issues.js';

const CLIENT = new URL('../../client/src/', import.meta.url);
const STATIC = {
  '/': ['index.html', 'text/html'],
  '/main.js': ['main.js', 'text/javascript'],
  '/styles.css': ['styles.css', 'text/css'],
};

const json = (res, status, body) => {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
};

export function createApp(store = createIssueStore()) {
  return createServer(async (req, res) => {
    const path = req.url.split('?')[0];
    try {
      if (path === '/api/issues' && req.method === 'GET') return json(res, 200, store.list());
      if (path === '/api/issues' && req.method === 'POST') {
        let raw = '';
        for await (const chunk of req) {
          raw += chunk;
          if (raw.length > 10_000) return json(res, 413, { error: 'Request too large.' });
        }
        return json(res, 201, store.add(JSON.parse(raw)));
      }
      if (req.method === 'GET' && Object.hasOwn(STATIC, path)) {
        const [file, type] = STATIC[path];
        const body = await readFile(new URL(file, CLIENT));
        res.writeHead(200, { 'Content-Type': `${type}; charset=utf-8` });
        return res.end(body);
      }
      json(res, 404, { error: 'Not found.' });
    } catch (err) {
      const bad = err instanceof SyntaxError || err instanceof RangeError;
      json(res, bad ? 400 : 500, { error: bad ? err.message : 'Server error.' });
    }
  });
}
