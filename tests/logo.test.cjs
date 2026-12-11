const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const logoPath = path.join(__dirname, '..', 'static', 'otaktek-logo.svg');
const logoPngPath = path.join(__dirname, '..', 'static', 'otaktek-logo.png');
const darkLogoPngPath = path.join(__dirname, '..', 'static', 'otaktek-logo-dark.png');
const iconPngPath = path.join(__dirname, '..', 'static', 'otaktek-icon.png');
const pagePath = path.join(__dirname, '..', 'static', 'teknoberes.html');

test('Otaktek logo is an accessible, scalable vector lockup', () => {
  const logo = fs.readFileSync(logoPath, 'utf8');
  assert.match(logo, /<svg[^>]+viewBox="0 0 420 64"/);
  assert.match(logo, /<title[^>]*>OtakTek_Beres<\/title>/);
  assert.match(logo, /OtakTek_Beres/);
  assert.match(logo, /brand-mark-accent/);
});

test('Raster logo lockup is wired into the header and footer', () => {
  const logo = fs.readFileSync(logoPngPath);
  const darkLogo = fs.readFileSync(darkLogoPngPath);
  const icon = fs.readFileSync(iconPngPath);
  assert.ok(logo.length > 10000, 'logo PNG should not be empty');
  assert.ok(darkLogo.length > 10000, 'dark logo PNG should not be empty');
  assert.ok(icon.length > 10000, 'icon PNG should not be empty');
  assert.deepEqual([...logo.slice(0, 3)], [0x89, 0x50, 0x4e], 'logo should be a PNG');
  assert.deepEqual([...darkLogo.slice(0, 3)], [0x89, 0x50, 0x4e], 'dark logo should be a PNG');
  assert.deepEqual([...icon.slice(0, 3)], [0x89, 0x50, 0x4e], 'icon should be a PNG');

  const page = fs.readFileSync(pagePath, 'utf8');
  assert.equal((page.match(/brand-logo-light/g) || []).length, 2);
  assert.equal((page.match(/brand-logo-dark/g) || []).length, 2);
  assert.match(page, /src="otaktek-logo\.png"/);
  assert.match(page, /src="otaktek-logo-dark\.png"/);
  assert.match(page, /<link rel="icon" href="otaktek-icon\.png"/);
  assert.match(page, /<link rel="apple-touch-icon" href="otaktek-icon\.png"/);
});
