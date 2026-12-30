import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const pages = ['', 'species/'].flatMap(dir => readdirSync(new URL(dir, root))
  .filter(file => file.endsWith('.html')).map(file => dir + file))
  .concat('_layouts/research_article.html', '_layouts/kryp_weekly_article.html');

test('the five footer routes are present once without scripts on English content pages', () => {
  for (const page of pages) {
    const html = read(page);
    if (!html.includes('<header class="site-header">')) continue;
    const footer = html.match(/<nav class="footer-links"[^>]*>([\s\S]*?)<\/nav>/)?.[1] || '';
    for (const suffix of ['videos.html', 'updates.html', 'image-use.html', 'privacy.html', 'mailto:erlend@introvertebrates.com']) {
      assert.equal(footer.split(suffix).length, 2, page + ' ' + suffix);
    }
  }
});

test('American spelling keeps original links and both search spellings', () => {
  assert.match(read('learn.html'), /Molting, growth and regeneration/);
  assert.match(read('spider-anatomy.html'), /id="molting"/);
  assert.match(read('assets/site-search.js'), /moult moults moulting molt molts molting/);
  assert.match(read('assets/data/codex-public.json'), /"Recorded molts"/);
  assert.doesNotMatch(read('assets/data/codex-public.json'), /"Recorded moults"/);
});

test('the Norwegian guide links to breathing, feeding, moulting and real footage', () => {
  const faq = read('kryp-sporsmal.html');
  const guide = read('kryp-edderkoppens-kropp.html');
  assert.match(faq, /href="\/kryp-film-ruby.html"/);
  assert.match(faq, /kryp-edderkopper-i-aksjon.html#maten/);
  for (const id of ['pusten','hudskifte']) assert.ok(guide.includes('kryp-edderkopper-i-aksjon.html#' + id));
  for (const page of pages.filter(p => p.startsWith('kryp-') || p.includes('kryp_weekly'))) {
    assert.match(read(page), /<html lang="nb"/, page);
  }
});

test('analytics scripts have no unconditional HTML embeds', () => {
  for (const page of pages) {
    assert.doesNotMatch(read(page), /<script[^>]+src=["'][^"']*(?:cloudflareinsights|googletagmanager)\.com/i, page);
  }
  assert.match(read('privacy.html'), /Cloudflare Web Analytics/);
});
