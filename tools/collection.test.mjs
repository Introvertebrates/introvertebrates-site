import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = file => fs.readFileSync(new URL(file, root), "utf8");
const html = read("collection.html");
const script = read("assets/collection.js");
const cards = [...html.matchAll(/<article class="resident-card"([^>]*)>([\s\S]*?)<\/article>/g)].map(
  ([, attrs, body]) => ({
    id: attrs.match(/\bid="([^"]+)"/)[1],
    category: attrs.match(/data-category="([^"]+)"/)[1],
    keywords: attrs.match(/data-keywords="([^"]+)"/)[1],
    collection: html.indexOf(body) < html.indexOf('id="former-profiles"') ? "current" : "former",
    profile: body.match(/class="resident-card-link" href="([^"]+)"/)[1],
    story: body.match(/class="story-link" href="([^"]+)"/)[1],
    textContent: body.replace(/<[^>]*>/g, " ")
  })
);

test("every species has a complete profile and a direct story link without JavaScript", () => {
  const files = fs.readdirSync(new URL("species/", root)).filter(name => name.endsWith(".html"));
  assert.deepEqual(cards.map(c => c.profile).sort(), files.map(name => "species/" + name).sort());
  for (const card of cards) {
    assert.equal(card.story, card.profile + "#collection-record");
    assert.match(read(card.profile), /id="collection-record"/);
  }
  assert.match(html, /id="find-an-animal"[^>]* hidden>/);
  assert.match(html, /<script src="assets\/collection\.js/);
  assert.match(html, /id="morgana"[\s\S]*?Another <i>Ephebopus murinus<\/i>/);
  assert.match(html, /id="orion"[\s\S]*?Previously kept · Deceased/);
});

// Exercise the real script and labels from the page without a browser dependency.
function finder(state = null) {
  const fields = new Map();
  let focused;
  function field(key) {
    if (!fields.has(key)) {
      fields.set(key, {
        value: key === "animal-group" ? "all" : "",
        addEventListener(type, handler) { this[type] = handler; },
        focus() { focused = key; }
      });
    }
    return fields.get(key);
  }
  const elements = cards.map(c => ({
    id: c.id, textContent: c.textContent, dataset: c,
    closest: () => ({ dataset: { collection: c.collection } }),
    querySelector: () => field(c.id)
  }));
  const history = { state, replaceState(value) { this.state = value; } };
  const document = { getElementById: field, querySelector: field, querySelectorAll: () => elements };
  vm.runInNewContext(script, { document, history });
  const visible = () => elements.filter(e => !e.hidden).map(e => e.id);
  return {
    field, visible, history, focus: () => focused,
    search(query) {
      field("animal-search").value = query;
      field("animal-search").input();
      return visible();
    },
    select(group) {
      field("animal-group").value = group;
      field("animal-group").change();
      return visible();
    }
  };
}

test("common names, keeper names, scientific names and behaviour return the expected stories", () => {
  const page = finder();
  assert.equal(page.visible().length, cards.length);
  assert.deepEqual(page.search(" M. BALFOURI "), ["bella", "belinda"]);
  assert.deepEqual(page.search("red knee"), ["sabrina"]);
  assert.deepEqual(page.search("siuzi"), ["siuzi"]);
  assert.deepEqual(page.search("trapdoor"), ["helle"]);
  assert.deepEqual(page.search("Reeves's turtle"), ["sonja"]);
  assert.deepEqual(page.search("molting"), ["brachypelma-auratum", "phormingochilus-hatihati"]);
  assert.deepEqual(page.search("molt"), page.search("moult"));
  assert.deepEqual(page.search("moulting"), page.search("molting"));
  assert.deepEqual(page.search("soil"), ["siuzi"]);
  page.field("animal-search").keydown({ key: "Enter" });
  assert.equal(page.focus(), "siuzi");
});

test("group and name filters combine, restore on return and clear without losing a profile", () => {
  const page = finder();
  assert.deepEqual(page.select("other-spider"), ["linothele-fallax"]);
  assert.deepEqual(page.select("turtle"), ["sonja"]);
  assert.deepEqual(page.select("other-invertebrate"), ["psyttala-horrida", "pachnoda-marginata"]);
  assert.ok(!page.select("current").includes("orion"));
  assert.deepEqual(page.search("orion"), []);
  assert.equal(page.field(".empty-results").hidden, false);
  assert.deepEqual(page.select("former"), ["orion"]);
  assert.equal(page.field("current-profiles").hidden, true);
  assert.equal(page.field("former-profiles").hidden, false);
  assert.equal(page.field(".feeder-support").hidden, true);
  assert.match(page.field("[data-filter-status]").textContent, /^1 profile · previously kept$/);
  const returned = finder(page.history.state);
  assert.deepEqual(returned.visible(), ["orion"]);
  returned.field(".reset-filters").click();
  assert.equal(returned.visible().length, cards.length);
  assert.equal(returned.field(".feeder-support").hidden, false);
  assert.equal(returned.focus(), "animal-search");
  assert.equal(returned.select("tarantula").length, cards.filter(c => c.category === "tarantula").length);
});
