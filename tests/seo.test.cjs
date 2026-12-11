const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const pages = [
  { file: 'index.html', canonical: 'https://otaktekberes.github.io/', lang: 'id' },
  { file: 'en.html', canonical: 'https://otaktekberes.github.io/en.html', lang: 'en' },
];

function read(file) {
  return fs.readFileSync(path.join(root, 'static', file), 'utf8');
}

function structuredData(html) {
  const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length, 1, 'expected one JSON-LD block');
  return JSON.parse(scripts[0][1]);
}

test('both language pages have canonical, Open Graph, Twitter, and valid structured data', () => {
  for (const page of pages) {
    const html = read(page.file);
    assert.ok(html.includes(`<link rel="canonical" href="${page.canonical}">`), `${page.file}: canonical`);
    assert.match(html, /property="og:image"/, `${page.file}: OG image`);
    assert.match(html, /property="og:url"/, `${page.file}: OG URL`);
    assert.match(html, /name="twitter:card"/, `${page.file}: Twitter card`);
    assert.match(html, /name="twitter:image"/, `${page.file}: Twitter image`);
    assert.match(html, /application\/ld\+json/, `${page.file}: JSON-LD`);

    const data = structuredData(html);
    const types = data['@graph'].map((entry) => entry['@type']);
    assert.ok(types.includes('ProfessionalService'), `${page.file}: ProfessionalService`);
    assert.ok(types.includes('FAQPage'), `${page.file}: FAQPage`);

    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(new Set(ids).size, ids.length, `${page.file}: duplicate IDs`);
  }
});

test('website service content is present in the initial HTML, not only JavaScript', () => {
  const expected = {
    'index.html': {
      title: 'Detail layanan website',
      heading: 'Website untuk bisnis yang ingin tampil jelas.',
      action: 'Bicarakan website',
      service: 'Pembuatan website',
    },
    'en.html': {
      title: 'Website service detail',
      heading: 'A business website that looks clear.',
      action: 'Talk about the website',
      service: 'Website build',
    },
  };

  for (const [file, copy] of Object.entries(expected)) {
    const html = read(file);
    assert.match(html, new RegExp(`class="service-detail"`), `${file}: service detail`);
    assert.match(html, new RegExp(copy.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `${file}: detail title`);
    assert.match(html, new RegExp(copy.heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `${file}: detail heading`);
    assert.match(html, new RegExp(copy.action.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `${file}: detail action`);
    assert.match(html, new RegExp(`data-select-service="${copy.service}"`), `${file}: service select value`);
  }
});

test('every direct WhatsApp link carries the language-appropriate greeting', () => {
  for (const page of pages) {
    const html = read(page.file);
    const links = [...html.matchAll(/href="(https:\/\/wa\.me\/6282128043450[^"]*)"/g)].map((match) => match[1]);
    assert.ok(links.length >= 3, `${page.file}: expected direct WhatsApp links`);
    for (const link of links) {
      assert.match(link, /\?text=/, `${page.file}: missing ?text=`);
      assert.doesNotMatch(link, /wa\.me\/6282128043450"/, `${page.file}: empty WhatsApp link`);
    }
    assert.match(html, /data-cta="(nav|hero|contact)"/, `${page.file}: CTA tracking label`);
  }
});

test('SEO support files, OG image, and tracking skeleton are wired in', () => {
  const sitemap = read('sitemap.xml');
  const robots = read('robots.txt');
  const tracking = read('tracking.js');
  const ogPath = path.join(root, 'static', 'og-image.png');

  assert.ok(fs.existsSync(ogPath), 'og-image.png exists');
  assert.ok(fs.statSync(ogPath).size > 10000, 'og-image.png should be a real image');
  assert.match(sitemap, /https:\/\/otaktekberes\.github\.io\//);
  assert.match(sitemap, /en\.html/);
  assert.match(robots, /Sitemap: https:\/\/otaktekberes\.github\.io\/sitemap\.xml/);
  assert.match(tracking, /whatsapp_click/);
  assert.match(tracking, /generate_lead/);
  assert.match(tracking, /service_detail_open/);

  for (const page of pages) {
    const html = read(page.file);
    assert.match(html, /tracking\.js/, `${page.file}: tracking script`);
    assert.match(html, /window\.OTAKTEK_GA4_ID/, `${page.file}: GA4 config`);
  }
});