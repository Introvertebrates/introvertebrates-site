import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const page = read('spider-anatomy.html');
const script = read('assets/anatomy.js');
const main = page.split('<main ')[1].split('</main>')[0];

test('each anatomy photograph and comparison plate opens the original image without scripts', () => {
  const attr = (tag, key) => tag.match(new RegExp(`\\b${key}="([^"]*)"`))?.[1];
  const images = [...main.matchAll(/<img\b[^>]*>/g)].map(m=>m[0]);
  const links = [...main.matchAll(/(<a\b[^>]*>)\s*(<img\b[^>]*>)\s*<\/a>/g)];
  const photos = links.filter(([,tag])=>attr(tag,'class')==='macro-link');
  assert.equal(photos.length, 12);
  for (const [, tag, image] of photos) {
    assert.ok(attr(tag, 'aria-label') && attr(tag, 'data-look'));
    assert.ok(attr(image, 'alt'));
    assert.equal(attr(tag,'href'), attr(image,'src'));
  }
  assert.ok(links.some(([,a,i])=>attr(a,'href')==='assets/learn/spider-comparison.webp' && attr(a,'href')===attr(i,'src')));
  assert.deepEqual(images.filter(img=>!links.some(m=>m[2]===img)).map(img=>attr(img,'class')), ['em-poster']);
});

test('the tarantula body map and all three example eye patterns have eight eyes', () => {
  const patterns = main.match(/<g [^>]*data-map-part="eyes"[^>]*>.*?<\/g>/g);
  const families = main.split('class="eye-families"')[1].split('</section>')[0];
  const examples = [...families.matchAll(/<svg [^>]*aria-label="[^"]+"[^>]*>[\s\S]*?<\/svg>/g)];
  assert.equal(examples.length, 3);
  for (const illustration of [patterns[0], ...examples.map(m => m[0])]) {
    assert.equal(illustration.match(/<circle /g).length, 8);
  }
});

test('body map links and chapter shortcuts point at existing guide entries', () => {
  const ids = new Set([...main.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
  const refs = [...main.matchAll(/href="#([^"]+)"/g), ...script.matchAll(/link: '#([^']+)'/g)];
  for (const [, ref] of refs) assert.ok(ids.has(ref), ref);
});

function element(dataset = {}) {
  const events = {};
  return {
    dataset, children: [], classList: { toggle() {} },
    addEventListener(name, fn) { events[name] = fn; },
    fire(name, event) { events[name](event); },
    setAttribute(name, value) { this[name] = value; },
    querySelector() { return {}; },
    querySelectorAll() { return []; },
    replaceChildren() {},
    append(child) { this.children.push(child); }
  };
}

function run(single = {}, groups = {}, classList) {
  const fields = {};
  const document = {
    documentElement: { classList },
    querySelector: key => single[key],
    querySelectorAll: key => groups[key] ?? [],
    createElement: () => element(),
    getElementById: id => fields[id] ??= element()
  };
  runInNewContext(script, { document, Image: class {}, window: { matchMedia: () => ({ matches: true }) } });
  return fields;
}

test('moving a finger over the body or leg leaves the selection alone until a completed tap', () => {
  const eye = element({ mapPart: 'eyes' });
  const foot = element({ legSegment: 'tarsus' });
  const map = element({ activePart: 'whole' });
  const model = element({ activeSegment: 'whole' });
  map.querySelectorAll = () => [eye];
  model.querySelectorAll = name => name === '[data-leg-segment]' ? [foot] : [];
  const fields = run({ '.body-map-stage': map, '.leg-model': model });
  for (const target of [eye, foot]) target.fire('pointerenter', { pointerType: 'touch' });
  assert.equal(map.dataset.activePart, 'whole');
  assert.equal(model.dataset.activeSegment, 'whole');
  eye.fire('click');
  foot.fire('click');
  assert.equal(fields['body-map-link'].href, '#eyes');
  assert.equal(model.dataset.activeSegment, 'tarsus');
});

test('book lung labels, clickable regions and explanations stay in sync', () => {
  const lung = element();
  const key = element();
  const steps = [...main.matchAll(/data-step="([^"]+)"/g)].map(m => element({ step: m[1] }));
  const regions = [...main.matchAll(/data-region="([^"]+)"/g)].map(m => element({ region: m[1] }));
  assert.equal(steps.length, 3);
  assert.deepEqual(steps.map(s => s.dataset.step), regions.map(r => r.dataset.region));
  lung.querySelector = () => key;
  lung.querySelectorAll = name => name === '[data-step]' ? steps : regions;
  run({ '#book-lung': lung });
  assert.equal(lung.dataset.show, 'opening');
  regions[1].fire('click');
  assert.equal(lung.dataset.show, 'layers');
  key.children[2].fire('click');
  assert.equal(lung.dataset.show, 'exchange');
  assert.deepEqual(steps.map(step => step.hidden), [true, true, false]);
  assert.deepEqual(key.children.map(btn => btn['aria-pressed']), ['false', 'false', 'true']);
});

test('the clips wait for play and half speed works before playback and independently', () => {
  const motion = main.match(/<section class="anatomy-motion"[^>]*>([\s\S]*?)<\/section>/)[1];
  const videos = motion.match(/<video [^>]+>/g);
  for (const player of main.match(/<video [^>]+>/g)) {
    assert.match(player, /preload="none"/);
    assert.doesNotMatch(player, /autoplay/);
  }
  assert.equal(videos.length, 2);
  for (const video of videos) {
    assert.match(video, /controls playsinline preload="none"/);
    assert.doesNotMatch(video, /autoplay/);
  }
  const buttons = [element(), element()];
  const clips = buttons.map(btn => ({
    ...element(), playbackRate: 1, closest: () => ({ querySelector: () => btn }),
    pause() { this.paused = true; }
  }));
  run({}, { '.anatomy-motion video': clips });
  buttons[0].fire('click');
  assert.equal(clips[0].defaultPlaybackRate, .5);
  assert.equal(clips[1].playbackRate, 1);
  clips[1].fire('play');
  assert.equal(clips[0].paused, true);
  buttons[0].fire('click');
  assert.equal(clips[0].playbackRate, 1);
});

test('the viewer preserves modified clicks, resets zoom and returns focus to the original photograph', () => {
  const viewer = element();
  const stage = element();
  const children = {};
  const classes = new Set();
  const classList = { add: k => classes.add(k), remove: k => classes.delete(k), contains: k => classes.has(k) };
  const links = ['a.jpg', 'b.jpg'].map(href => ({
    ...element({ look: href }), href,
    querySelector: () => ({ alt: href, getAttribute: () => 400 }),
    closest: () => ({ querySelector: () => ({ childNodes: [] }) }),
    focus() { this.focused = true; }
  }));
  Object.assign(stage, {
    classList, clientWidth: 340, clientHeight: 400, focus() {},
    style: { setProperty() {}, removeProperty() {} },
    replaceChildren(image) { this.photo = image; }
  });
  viewer.querySelector = s => s === '.viewer-stage' ? stage : children[s] ??= element();
  viewer.showModal = () => { viewer.open = true; };
  viewer.close = () => viewer.fire('close');
  run({ '.anatomy-viewer': viewer }, { '.anatomy-page .macro-link': links }, classList);
  const click = { preventDefault() {} };
  links[1].fire('click', { ctrlKey: true });
  assert.ok(!viewer.open);
  links[1].fire('click', click);
  assert.equal(stage.photo.src, 'b.jpg');
  const action = name => children['[data-action="' + name + '"]'].fire('click');
  action('zoom');
  assert.ok(classes.has('is-zoomed'));
  action('next');
  assert.ok(!classes.has('is-zoomed'));
  assert.equal(stage.photo.src, 'a.jpg');
  viewer.fire('keydown', { ...click, key: 'ArrowLeft' });
  assert.equal(stage.photo.src, 'b.jpg');
  action('previous');
  assert.equal(stage.photo.src, 'a.jpg');
  action('close');
  assert.equal(links[1].focused, true);
  assert.ok(!classes.has('viewing-anatomy'));
});

test('the molt player still finds its controls after copy edits', () => {
  const player = read('assets/learn/moult.js');
  assert.ok(player.includes("document.querySelector('[data-moult]')"));
  assert.match(main, /<div [^>]*\bdata-moult\b[^>]*aria-label="Interactive tarantula molt"/);
  assert.equal(main.match(/data-em-stage="/g).length, 5);
  assert.ok(player.includes("Natural colors"));
});
