const test = require('node:test');
const assert = require('node:assert/strict');
const { buildWhatsAppUrl, getCompletion } = require('../static/form-utils.js');

test('builds an encoded consultation URL from form values', () => {
  const url = buildWhatsAppUrl('6282128043450', {
    name: '  Sari  ',
    contact: 'sari@example.com',
    service: 'Pembuatan website',
    details: '  Landing page untuk toko\n  ',
  });

  assert.equal(
    url,
    'https://wa.me/6282128043450?text=Halo%2C%20saya%20ingin%20konsultasi%20melalui%20otaktek_beres.%0ANama%3A%20Sari%0AKontak%20saya%3A%20sari%40example.com%0ALayanan%3A%20Pembuatan%20website%0AKebutuhan%3A%20Landing%20page%20untuk%20toko',
  );
});

test('rejects phone numbers that are not international digits', () => {
  assert.equal(buildWhatsAppUrl('+62 821', { name: 'Sari' }), null);
  assert.equal(buildWhatsAppUrl('', { name: 'Sari' }), null);
});

test('reports form completion without counting whitespace-only answers', () => {
  const { count, total, percent } = getCompletion(['Nama', ' ', 'Pembuatan website', 'Brief']);
  assert.deepEqual({ count, total, percent }, { count: 3, total: 4, percent: 75 });
});
