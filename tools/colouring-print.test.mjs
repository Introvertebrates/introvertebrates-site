import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source = fs.readFileSync(new URL('../assets/kryp-colouring.js', import.meta.url), 'utf8');

function setup(decode) {
  let click, afterprint, printed = 0, errorMessage;
  const art = { dataset: { printSrc: "full.png" }, decode };
  const classes = new Set();
  const sheet = { id: 'chosen', classList: { add: x => classes.add(x), remove: x => classes.delete(x) }, toggleAttribute() {}, querySelectorAll: () => [art] };
  const button = { dataset: { printSheet: 'chosen' }, disabled: false, setAttribute() {}, removeAttribute() {}, addEventListener: (_, f) => { click = f; }, parentElement: { querySelector: () => null, append: el => { errorMessage = el.textContent; } } };
  const document = { body: { dataset: {}, removeAttribute() { delete this.dataset.printSheet; } }, fonts: { ready: Promise.resolve() }, getElementById: () => sheet,
    querySelectorAll: selector => selector === '[data-print-sheet]' ? [button] : selector === '.colouring-sheet' ? [sheet] : classes.has('is-print-target') ? [sheet] : [],
    createElement: () => ({ dataset: {}, setAttribute() {} }) };
  const window = { addEventListener: (_, f) => { afterprint = f; }, print: () => { printed++; } };
  vm.runInNewContext(source, { document, window });
  return { art, click: () => click(), cancel: () => afterprint(), document, button, get printed() { return printed; }, get error() { return errorMessage; } };
}

test('print waits for image decoding and clears the selection after the dialog closes', async () => {
  let ready;
  const state = setup(() => new Promise(resolve => { ready = resolve; }));
  assert.equal(state.art.src, undefined);
  const pending = state.click();
  assert.equal(state.art.src, "full.png");
  await state.click(); // a second tap while loading must not open a second dialog
  assert.equal(state.printed, 0);
  assert.equal(state.button.disabled, true);
  ready(); await pending;
  assert.equal(state.printed, 1);
  assert.equal(state.document.body.dataset.printSheet, 'chosen');
  state.cancel();
  assert.equal(state.document.body.dataset.printSheet, undefined);
  assert.equal(state.button.disabled, false);
});

test('failed image loading shows a useful message instead of opening a blank print job', async () => {
  const state = setup(() => Promise.reject(new Error('network')));
  await state.click();
  assert.equal(state.printed, 0);
  assert.match(state.error, /nettf/);
  assert.equal(state.button.disabled, false);
});

test('every card including queued sheets pairs a small preview with its own full-size drawing', () => {
  const [main, print] = fs.readFileSync(new URL('../kryp-fargelegging.html', import.meta.url), 'utf8').split('</main>');
  assert.doesNotMatch(main + print, /<img[^>]*\ssrc="[^"]*colouring\/[^"]*\.png/);
  const cards = [...main.matchAll(/<article class="colouring-card".*?<\/article>/gs)];
  const drawings = new Map([...print.matchAll(/<article class="colouring-sheet[^"]*" id="([^"]+)".*?data-print-src="([^"]+)"/gs)].map(m => [m[1], m[2]]));
  assert.ok(cards.length >= 31);
  assert.equal(drawings.size, cards.length);
  for (const [card] of cards) {
    const id = card.match(/data-print-sheet="([^"]+)"/)[1];
    const full = drawings.get(id).split('?')[0];
    const small = card.match(/<img src="([^"]+)"/)[1];
    assert.equal(small, full.replace('colouring/', 'colouring/previews/').replace('.png', '.webp'), id);
    assert.ok(fs.statSync(new URL('../' + small, import.meta.url)).size < fs.statSync(new URL('../' + full, import.meta.url)).size);
    assert.ok(card.includes('href="' + drawings.get(id) + '"'));
    drawings.delete(id);
  }
});

test('a failed download can be retried', async () => {
  let attempts = 0;
  const state = setup(async () => { if (++attempts === 1) throw new Error('network'); });
  await state.click();
  await state.click();
  assert.equal(state.printed, 1);
});
