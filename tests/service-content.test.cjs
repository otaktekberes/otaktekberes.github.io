const test = require('node:test');
const assert = require('node:assert/strict');
const { getServiceContent } = require('../static/service-content.js');

test('returns truthful laptop-service content and inquiry value', () => {
  const service = getServiceContent('laptop');
  assert.equal(service.formValue, 'Servis laptop');
  assert.equal(service.titleLines[0], 'Laptop bermasalah?');
  assert.equal(service.highlights.length, 3);
  assert.match(service.description, /estimasi/);
});

test('returns website-service content and a distinct inquiry value', () => {
  const service = getServiceContent('website');
  assert.equal(service.formValue, 'Pembuatan website');
  assert.equal(service.titleLines.length, 2);
  assert.equal(service.highlights.length, 3);
});

test('returns null for an unsupported service key', () => {
  assert.equal(getServiceContent('unknown'), null);
});
