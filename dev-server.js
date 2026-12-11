const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = __dirname;
const ROUTES = new Map([
  ['/styles.css', ['static/styles.css', 'text/css; charset=utf-8']],
  ['/app.js', ['static/app.js', 'text/javascript; charset=utf-8']],
  ['/teknoberes.css', ['static/teknoberes.css', 'text/css; charset=utf-8']],
  ['/teknoberes.js', ['static/teknoberes.js', 'text/javascript; charset=utf-8']],
  ['/form-utils.js', ['static/form-utils.js', 'text/javascript; charset=utf-8']],
  ['/service-content.js', ['static/service-content.js', 'text/javascript; charset=utf-8']],
  ['/otaktek-logo.svg', ['static/otaktek-logo.svg', 'image/svg+xml']],
  ['/otaktek-logo.png', ['static/otaktek-logo.png', 'image/png']],
  ['/otaktek-logo-dark.png', ['static/otaktek-logo-dark.png', 'image/png']],
  ['/otaktek-icon.png', ['static/otaktek-icon.png', 'image/png']],
  ['/robots.txt', ['static/robots.txt', 'text/plain; charset=utf-8']],
]);

function createServer() {
  return http.createServer((request, response) => {
    if (request.method !== 'GET') {
      response.writeHead(405, { Allow: 'GET', 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Method Not Allowed');
      return;
    }

    let pathname;
    try {
      pathname = new URL(request.url, 'http://localhost').pathname;
    } catch {
      response.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Bad Request');
      return;
    }

    if (pathname === '/health') {
      response.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('ok');
      return;
    }

    if (pathname === '/') {
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      response.end(fs.readFileSync(path.join(ROOT, 'static/teknoberes.html')));
      return;
    }

    const asset = ROUTES.get(pathname);
    if (!asset) {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Not Found');
      return;
    }

    const [relativePath, contentType] = asset;
    fs.readFile(path.join(ROOT, relativePath), (error, content) => {
      if (error) {
        response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        response.end('Could not read the requested asset');
        return;
      }
      response.writeHead(200, { 'Content-Type': contentType });
      response.end(content);
    });
  });
}

function startServer({ port = Number(process.env.PORT || 3000), host = '127.0.0.1' } = {}) {
  const server = createServer();
  server.listen(port, host, () => {
    const address = server.address();
    console.log(`Dev server berjalan di http://${host}:${address.port}`);
    console.log('Tekan Ctrl+C untuk berhenti.');
  });
  server.on('error', (error) => {
    console.error(`Dev server gagal dijalankan: ${error.message}`);
    process.exitCode = 1;
  });
  return server;
}

if (require.main === module) startServer();

module.exports = { createServer, startServer };
