import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = file => fs.readFileSync(new URL(file, root), "utf8");
const library = JSON.parse(read("_data/video_library.json"));
const { topics, groups, profiles, archive, notes } = library;
const feed = JSON.parse(read("_data/youtube_videos.json"));
const page = read("videos.html");
const script = read("assets/videos.js");

test("the library renders public links even without scripts and uses only documented historical sources", () => {
  assert.ok(page.startsWith("---\n---"));
  assert.ok(page.includes("site.data.youtube_videos.channelId == '" + feed.channelId + "'"));
  assert.match(page, /site\.data\.youtube_videos\.items \| concat: library\.archive/);
  assert.match(page, /if seen contains token.*continue/);
  assert.match(page, /href="https:\/\/www\.youtube\.com\/{{ route }}{{ video.id }}"/);
  assert.doesNotMatch(page, /<iframe|<video\b|<img[^>]+src="https?:|youtube-catalog|for .+ in library\.notes/);
  assert.equal(new Set(archive.map(entry => entry.id)).size, archive.length);
  for (const entry of archive) {
    assert.match(entry.id, /^[A-Za-z0-9_-]{11}$/);
    assert.match(entry.source, /^(?:species\/[a-z0-9-]+|learn|spider-[a-z-]+)\.html$/);
    assert.match(entry.kind, /^(short|video)$/);
    const source = read(entry.source);
    const target = "youtube.com/" + (entry.kind === "short" ? "shorts/" : "watch?v=") + entry.id;
    assert.ok(source.includes(target), target + " missing from " + entry.source);
    assert.ok(notes[entry.id]?.title);
    if (entry.published) assert.ok(source.includes('datetime="' + entry.published + '"'));
  }
});

test("every cover, animal association and reading link has a local destination", () => {
  for (const [id, note] of Object.entries(notes)) {
    assert.match(id, /^[A-Za-z0-9_-]{11}$/);
    if (note.image) {
      assert.match(note.image, /^assets\/[\w/-]+\.(?:jpg|webp|png)$/);
      assert.ok(fs.existsSync(new URL(note.image, root)), note.image);
    }
    for (const topic of note.topics) assert.ok(topics[topic], topic);
    for (const group of note.groups) assert.ok(groups[group], group);
    for (const key of note.animals || []) {
      const profile = profiles[key];
      assert.ok(read(profile.url).includes('data-youtube-video="' + id + '"'), id + " on " + key);
    }
    if (note.guide) {
      const [path, fragment] = note.guide.url.split("#");
      const guide = read(path);
      if (fragment) assert.ok(guide.includes('id="' + fragment + '"'), note.guide.url);
    }
  }
  for (const name of ["index", "updates", "collection", "learn", "spider-anatomy", "spider-behaviour"]) {
    assert.ok(read(name + ".html").includes('href="videos.html'), name);
  }
  assert.equal(notes.BsemPEq5f2Y.animals, undefined, "general care video linked from Alma's profile");
  assert.equal(profiles["linothele-fallax"].name, "Linothele fallax");
  assert.doesNotMatch(notes.QEOpwJFTqX0.image, /morgana/);
});

// Exercise the production script with the real catalogue and a small set of DOM controls.
function openLibrary(href = "https://introvertebrates.com/videos.html") {
  let focus;
  const control = props => ({
    addEventListener(event, handler) { this[event] = handler; },
    setAttribute(key, value) { this[key] = value; },
    focus() { focus = this; },
    ...props
  });
  const options = object => Object.keys(object).map(value => ({ value }));
  const q = control({ maxLength: 100 });
  const animal = control({ name: "animal", options: options({ ...profiles, ...groups }) });
  const topic = control({ name: "topic", options: options(topics) });
  const formats = ["", "short", "video"].map(format => control({ dataset: { format } }));
  const clear = control();
  const form = control({ elements: { q, animal, topic }, querySelectorAll: () => formats, querySelector: () => clear });
  const items = [...feed.items, ...archive.filter(v => !feed.items.some(f => f.id === v.id))];
  const cards = items.map(v => {
    const n = notes[v.id] || {};
    const keys = n.animals || [];
    const tags = n.topics || [];
    const words = [v.title, n.keywords, ...tags.map(key => topics[key])];
    for (const key of keys) words.push(profiles[key].name, profiles[key].species, profiles[key].common);
    const link = control({ textContent: [n.title, n.summary].join(" ") });
    return {
      id: "clip-" + v.id, video: v.id, querySelector: () => link,
      dataset: { search: words.join(" "), animals: [...keys, ...(n.groups || [])].join(" "),
        topics: tags.join(" "), kind: v.source || v.kind === "short" ? v.kind : (n.kind || "upload") }
    };
  });
  const elements = { "video-filters": form, "video-list": { querySelectorAll: () => cards },
    "video-count": control(), "video-empty": control(), "more-videos": control() };
  const window = control({ location: new URL(href), history: {
    replaceState(state, title, url) { this.state = state; window.location = url; }
  } });
  vm.runInNewContext(script, { document: { getElementById: key => elements[key] }, URL, window });
  const visible = () => cards.filter(card => !card.hidden).map(card => card.video);
  return {
    form, clear, animal, topic, formats, items, visible, window, q,
    more: elements["more-videos"], empty: elements["video-empty"], count: elements["video-count"],
    focus: () => focus, search(value) { q.value = value; q.input(); return visible(); }
  };
}

test("species, individual names, behaviour, format and spelling variants can be combined", () => {
  const lib = openLibrary();
  assert.deepEqual(lib.search("M. balfouri").sort(), ["fjac-dh_wAQ", "ghR2QufL78U"]);
  assert.deepEqual(lib.search("BELLA"), ["fjac-dh_wAQ"]);
  assert.equal(lib.window.location.search, "");
  assert.equal(lib.window.history.state.videoSearch, "BELLA");
  assert.deepEqual(lib.search("Siuzi digging"), ["hlUmMUpgghw"]);
  assert.deepEqual(lib.search("theraphosa apophysis soil"), ["hlUmMUpgghw"]);
  assert.deepEqual(lib.search("T. apophysis mold"), ["f3f4iNm1e7k"]);
  assert.deepEqual(lib.search("molting"), lib.search("moulting"));
  assert.deepEqual(lib.search("claws Ruby"), ["yfMHXo_TlGc"]);
  assert.deepEqual(lib.search("claws Clara"), ["yfMHXo_TlGc"]);
  assert.deepEqual(lib.search("Alma"), []);
  lib.search("");
  lib.animal.value = "siuzi";
  lib.animal.change();
  lib.topic.value = "burrows";
  lib.topic.change();
  assert.deepEqual(lib.visible(), ["hlUmMUpgghw"]);
  lib.formats[1].click();
  assert.equal(lib.count.textContent, "1 Short");
  assert.deepEqual(openLibrary(lib.window.location.href).visible(), lib.visible());
  lib.formats[2].click();
  assert.equal(lib.empty.hidden, false);
  assert.equal(lib.count.textContent, "0 videos");
  lib.form.reset({ preventDefault() {} });
  assert.equal(lib.empty.hidden, true);
  assert.equal(lib.window.location.search, "");
  assert.equal(lib.focus(), lib.q);
});

test("pagination, shared links, invalid values, and each format work without losing or repeating results", () => {
  const lib = openLibrary("https://introvertebrates.com/videos.html?animal=bad&format=bad");
  assert.equal(lib.visible().length, 12);
  lib.more.click();
  assert.equal(lib.visible().length, 24);
  assert.deepEqual(openLibrary(lib.window.location.href).visible(), lib.visible());
  for (const format of lib.formats) {
    format.click();
    const expected = lib.items.filter(v => !format.dataset.format || v.kind === format.dataset.format && (notes[v.id] || v.kind === "short"));
    for (let batch = 0; !lib.more.hidden && batch < lib.items.length; batch++) lib.more.click();
    assert.deepEqual(lib.visible(), expected.map(v => v.id));
    assert.equal(new Set(lib.visible()).size, lib.visible().length);
  }
  const link = openLibrary("https://introvertebrates.com/videos.html?topic=anatomy#browse");
  assert.ok(link.visible().includes("vIsGdrODQ8Y"));
  assert.ok(!link.visible().includes("hlUmMUpgghw"));
  const late = openLibrary("https://introvertebrates.com/videos.html#clip-DApW84e-apY");
  assert.ok(late.visible().includes("DApW84e-apY"));
});
