const test = require('node:test');
const assert = require('node:assert/strict');
const { createServer } = require('../dev-server.js');

let server;
let baseUrl;

test.before(async () => {
  server = createServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

test.after(async () => {
  if (server?.listening) await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
});

test('serves the active landing page at the root', async () => {
  const response = await fetch(baseUrl);
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /text\/html/);
  assert.match(html, /OtakTek_Beres/);
  assert.match(html, /teknoberes\.css/);
});

test('serves page assets with browser content types', async () => {
  for (const [route, contentType, bodyText] of [
    ['/teknoberes.css', 'text/css', '.hero'],
    ['/teknoberes.js', 'javascript', 'CONTACT_WHATSAPP'],
    ['/form-utils.js', 'javascript', 'buildWhatsAppUrl'],
    ['/service-content.js', 'javascript', 'getServiceContent'],
    ['/otaktek-logo.svg', 'image/svg\\+xml', '<svg'],
  ]) {
    const response = await fetch(`${baseUrl}${route}`);
    const body = await response.text();
    assert.equal(response.status, 200, route);
    assert.match(response.headers.get('content-type'), new RegExp(contentType), route);
    assert.ok(body.includes(bodyText), route);
  }
});

test('serves raster logo assets with browser content types', async () => {
  for (const route of ['/otaktek-logo.png', '/otaktek-logo-dark.png', '/otaktek-icon.png']) {
    const response = await fetch(`${baseUrl}${route}`);
    assert.equal(response.status, 200, route);
    assert.match(response.headers.get('content-type'), /image\/png/, route);
    const bytes = new Uint8Array(await response.arrayBuffer());
    assert.ok(bytes.length > 10000, route);
    assert.deepEqual([...bytes.slice(0, 3)], [0x89, 0x50, 0x4e], route);
  }
});

test('serves health and returns 404 for unknown paths', async () => {
  const health = await fetch(`${baseUrl}/health`);
  assert.equal(await health.text(), 'ok');
  const missing = await fetch(`${baseUrl}/not-found`);
  assert.equal(missing.status, 404);
});
