import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const domain = "https://introvertebrates.com";
const sitemap = read("sitemap.xml");

test("the sitemap includes every public canonical HTML page once and only uses real local assets", () => {
  const urls = [...sitemap.matchAll(/<loc>(https:[^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.equal(new Set(urls).size, urls.length);
  const canonical = [];
  for (const dir of ["", "species"]) {
    for (const file of fs.readdirSync(path.join(root, dir)).filter((file) => file.endsWith(".html"))) {
      const html = read(path.join(dir, file));
      if (/name="robots"[^>]*noindex/i.test(html) || html.startsWith("google-site-verification:")) continue;
      const expected = domain + (file === "index.html" ? "/" : "/" + path.posix.join(dir, file));
      assert.ok(html.includes('rel="canonical" href="' + expected + '"'), file);
      canonical.push(expected);
    }
  }
  assert.deepEqual(urls.sort(), canonical.sort());
  for (const [, url] of sitemap.matchAll(/<(?:image:loc|video:thumbnail_loc|video:content_loc)>(https:[^<]+)/g)) {
    const asset = new URL(url);
    assert.equal(asset.origin, domain);
    assert.ok(fs.existsSync(path.join(root, decodeURIComponent(asset.pathname))), url);
  }
});

test("both feeds use published collections, stable article URLs and publication dates", () => {
  for (const [file, collection, date, archive, layout] of [
    ["research.xml", "research", "posted_date", "research.html", "research_article"],
    ["kryp-ukas-dyr.xml", "kryp_weekly", "date", "kryp-ukearkiv.html", "kryp_weekly_article"]
  ]) {
    const xml = read(file);
    assert.ok(xml.includes("site." + collection + " |"));
    assert.ok(xml.includes("entry." + date + " | date_to_rfc822"));
    assert.match(xml, /<guid isPermaLink="true">{{ entry\.url \| absolute_url \| xml_escape }}<\/guid>/);
    assert.doesNotMatch(xml + sitemap, /_weekly_queue/);
    for (const page of [archive, "_layouts/" + layout + ".html"]) {
      assert.ok(read(page).includes('href="/' + file + '"'), page);
    }
  }
});

test("research titles link to the matching article before and after archive filtering", async () => {
  assert.match(read("research.html"), /<h2><a [^>]*href="{{ post\.url \| relative_url }}">{{ post.title \| escape }}<\/a><\/h2>/);
  const entries = JSON.parse(read("assets/data/research-fallback.json"));
  function element() {
    return {
      dataset: {}, children: [], listeners: {},
      setAttribute(key, value) { this[key] = value; },
      appendChild(node) { this.children.push(node); },
      append(...nodes) { this.children.push(...nodes); },
      replaceChildren() { this.children = []; },
      addEventListener(type, handler) { this.listeners[type] = handler; }
    };
  }
  const list = element();
  const search = { ...element(), value: "" };
  const controls = {
    "research-data": { textContent: JSON.stringify(entries) },
    "sort-select": { ...element(), value: "posted-desc" },
    "entry-list": list,
    "research-search-input": search
  };
  vm.runInNewContext(read("assets/research.js"), {
    URL, URLSearchParams,
    window: { location: new URL(domain + "/research.html"), history: { replaceState() {} }, __introvertebratesAnalyticsLoaderAdded: true },
    document: {
      getElementById: (id) => controls[id],
      querySelectorAll: () => [],
      createElement: element,
      createTextNode: (textContent) => ({ textContent })
    }
  });
  await new Promise((resolve) => setImmediate(resolve));
  const titleLink = (card) => card.children.find((x) => x.className === "entry-header").children[0].children[0].children[0];
  assert.equal(list.children.length, entries.length);
  const expected = new Map(entries.map((item) => [item.url, item.title]));
  for (const card of list.children) {
    const link = titleLink(card);
    assert.equal(link.className, "entry-title-link");
    assert.equal(link.textContent, expected.get(link.href));
    expected.delete(link.href);
  }
  assert.equal(expected.size, 0);
  search.value = "wolf spider";
  search.listeners.input();
  assert.ok(list.children.length > 0 && list.children.length < entries.length);
  assert.ok(list.children.some((card) => titleLink(card).href.includes("wolf-spider")));
});
