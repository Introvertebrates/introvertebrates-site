import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const read = (name) => fs.readFileSync(new URL(name, root), "utf8");
const profiles = fs.readdirSync(fileURLToPath(new URL("species/", root)))
  .filter((name) => name.endsWith(".html"))
  .map((name) => [name, read("species/" + name)]);

test("the primary action opens a personal story before natural history on every profile", () => {
  const headings = new Set();
  for (const [name, html] of profiles) {
    assert.match(html, /class="button button-primary" href="#collection-record"/, name);
    const story = html.match(/<section [^>]*id="collection-record"[\s\S]*?<\/section>/)?.[0];
    assert.ok(story && html.indexOf(story) < html.indexOf('id="natural-history"'), name);
    const title = story.match(/<h2 [^>]+>([^<]+)<\/h2>/)?.[1];
    assert.ok(title && !headings.has(title), name);
    headings.add(title);
    const copy = story.match(/<div class="keeper-story">([\s\S]*?)<\/div>/)?.[1];
    assert.match(copy, /\b(?:I|my)\b/i, name);
    assert.ok(copy.split("<p>").length >= 3, name);
    assert.match(html.slice(html.lastIndexOf("<section")), /aria-labelledby="related-title"/, name);
    for (const [, id] of html.matchAll(/href="#watch-([^"]+)"/g)) {
      assert.ok(html.includes('id="watch-' + id + '" data-youtube-video="' + id + '"'), name + " " + id);
    }
  }
});

test("portraits and gallery photos link directly to the right image even without JavaScript", () => {
  const sitemap = read("sitemap.xml");
  for (const [name, html] of profiles) {
    const url = "https://introvertebrates.com/species/" + name;
    const entry = sitemap.split("<loc>" + url + "</loc>")[1]?.split("</url>")[0];
    assert.ok(entry, name);
    assert.match(html, /src="\.\.\/assets\/profile-photos\.js/, name);
    const images = [...html.matchAll(/<a class="profile-photo" href="([^"]+)">\s*<img src="([^"]+)" alt="([^"]+)"/g)];
    assert.ok(images.length, name);
    for (const [, href, src, alt] of images) {
      assert.equal(href, src, name);
      assert.ok(alt.trim(), name);
      assert.ok(entry.includes("<image:loc>" + new URL(src, url).href + "</image:loc>"), name + " " + src);
    }
    for (const [, href] of html.matchAll(/<a class="profile-photo-link" href="([^"]+)"/g)) {
      assert.ok(images.some(([, src]) => src === href), name + " " + href);
    }
  }
});
