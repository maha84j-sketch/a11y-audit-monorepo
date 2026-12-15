import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../server/src/app.js';

test('issue slice: create, list and validate', async (t) => {
  const server = createApp();
  await new Promise((resolve) => server.listen(0, resolve));
  t.after(() => server.close());
  const base = `http://localhost:${server.address().port}`;
  const post = (body) => fetch(`${base}/api/issues`, { method: 'POST', body });

  const created = await post(JSON.stringify({ title: 'Missing alt text', priority: 'high' }));
  assert.equal(created.status, 201);
  const listed = await (await fetch(`${base}/api/issues`)).json();
  assert.equal(listed.length, 1);
  assert.equal((await post(JSON.stringify({ title: '', priority: 'high' }))).status, 400);
  assert.equal((await post('not json')).status, 400);
  assert.equal((await fetch(base)).status, 200);
});
