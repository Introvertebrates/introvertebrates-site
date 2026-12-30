import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = file => fs.readFileSync(new URL(file, root), "utf8");
const json = file => JSON.parse(read(file));
const directory = json("_data/search_directory.json");
const script = read("assets/site-search.js");
const template = read("assets/site-search.json");
const context = { document: { querySelector: () => null } };
vm.runInNewContext(script.replace("  const header =", "  globalThis.engine = { buildIndex, search };\n  const header ="), context);
const { buildIndex, search } = context.engine;
const library = json("_data/video_library.json");
const feed = json("_data/youtube_videos.json");
const films = json("assets/data/kryp-youtube.json");
const videos = [...feed.items, ...library.archive].map(item => {
  const note = library.notes[item.id] || {};
  return {
    title: note.title || item.title, detail: note.summary || item.summary,
    url: "/videos.html#clip-" + item.id, image: note.image, kind: item.kind,
    names: (note.animals || []).flatMap(key => {
      const p = library.profiles[key];
      return [p.name, p.species, p.common];
    }).join(" "),
    terms: [item.title, note.keywords, ...(note.topics || [])].join(" ")
  };
});
const research = json("assets/data/research-fallback.json").map(p => ({
  title: p.title, detail: p.description, terms: [p.summary, p.category, ...(p.additional_topics || [])].join(" "),
  url: new URL(p.url, "https://introvertebrates.com/").pathname, body: p.search_body
}));
const weekly = [{ title: "En oter i elva", url: "/kryp/ukas-dyr/example/", label: "Fargelegg oteren",
  sheet: "/kryp-fargelegging.html#colouring-oter" }];
const data = { directory, videos, research, weekly };
const docs = buildIndex(data, films, false);
const hits = (q, group) => Array.from(search(docs, q)).filter(x => !group || x.group === group);
const names = (q, group = "animals") => hits(q, group).map(x => x.title);
const urls = q => hits(q).map(x => x.url);

test("the header and directory cover every canonical site page and both article layouts", () => {
  const files = [...read("sitemap.xml").matchAll(/<loc>https:\/\/introvertebrates\.com\/([^<]*)<\/loc>/g)]
    .map(match => match[1] || "index.html");
  const pages = new Set(directory.map(item => item.url.split("#")[0].slice(1)));
  for (const file of files) assert.ok(pages.has(file), file);
  for (const file of [...files, "_layouts/research_article.html", "_layouts/kryp_weekly_article.html"]) {
    const html = read(file);
    assert.equal((html.match(/src="\/assets\/site-search.js"/g) || []).length, 1, file);
    assert.ok(html.includes('href="/assets/site-search.css"'), file);
    assert.match(html, /class="(?:kk-wrap kk-header-inner|header-inner [^"]+)"/, file);
  }
  assert.ok(read("tools/build-static-profile-pages.mjs").includes("assets/site-search.js"));
  assert.ok(read("404.html").includes('href="/#search"'));
});

test("evergreen results use unique public paths, real illustration files and exact section links", () => {
  assert.equal(new Set(directory.map(item => item.url)).size, directory.length);
  for (const row of directory) {
    const [path, anchor] = row.url.slice(1).split("#");
    const post = path.match(/^research\/([a-z0-9-]+)\/$/);
    const html = post
      ? read(`_research/${post[1]}.md`).replace(/{%\s*include\s+([\w.-]+\.html)\s*%}/g, (_, name) => read(`_includes/${name}`))
      : read(path);
    assert.ok(row.title && row.section, path);
    assert.doesNotMatch(html, /name="robots" content="noindex/);
    if (anchor) assert.ok(html.includes('id="' + anchor + '"'), row.url);
    if (row.image) assert.ok(fs.existsSync(new URL(row.image.slice(1), root)), row.image);
  }
  assert.equal(hits("Morgana", "animals")[0].image, "");
  assert.match(hits("Orion", "animals")[0].detail, /Previously kept.*Deceased/);
  assert.equal(hits("diving bell", "learn")[0].url, "/spider-facts.html#diving-bell");
  assert.equal(hits("internal organs", "learn").length >= 2, true);
});

test("names, scientific abbreviations and spelling variants find the right individuals", () => {
  assert.deepEqual(names("M. balfouri").sort(), ["Belinda", "Bella"]);
  assert.deepEqual(names("Bella"), ["Bella"]);
  assert.deepEqual(names("T. apophysis"), ["Siuzi"]);
  assert.deepEqual(names("tiger curtain web"), ["Linothele fallax"]);
  assert.deepEqual(names("green bottle blue"), ["Ruby"]);
  assert.deepEqual(names("pink foot"), ["Siuzi"]);
  assert.deepEqual(urls("moulting"), urls("molting"));
  assert.deepEqual(urls("behaviour"), urls("behavior"));
  assert.ok(names("moult").includes("Brachypelma auratum"));
  assert.ok(urls("Siuzi digging").includes("/videos.html#clip-hlUmMUpgghw"));
  assert.equal(hits("zzxy-no-match").length, 0);
  assert.equal(hits("  ").length, 0);
});

test("specific research titles can be found by their secondary topics", () => {
  assert.ok(urls("biomaterials catapult").includes("/research/hyptiotes-web-catapult/"));
  assert.ok(urls("biomaterials gyroscope").includes("/research/spider-and-web-mechanical-gyroscope-prey-sensing/"));
});

test("one burrowing query connects the guide, keepers' footage, individual animals and two studies", () => {
  const paths = urls("burrowing");
  for (const path of [
    "/spider-behaviour.html#burrowing", "/videos.html#clip-hlUmMUpgghw", "/videos.html#clip-OSbbMSWjZMU",
    "/research/geolycosa-wolf-spider-excavation/", "/research/desert-wolf-spider-burrow-climate/"
  ]) assert.ok(paths.includes(path), path);
  assert.deepEqual(names("burrowing").slice(0, 3).sort(), ["Elvira", "Helle", "Siuzi"]);
  assert.deepEqual(urls("digging"), paths);
});

test("new feed entries need no editorial note, duplicate uploads appear once, unpublished catalogues stay out", () => {
  for (const source of ["site.research", "site.kryp_weekly", "site.data.youtube_videos.items", "library.archive"]) {
    assert.ok(template.includes(source), source);
  }
  assert.doesNotMatch(template, /_queue|site\.static_files|youtube-catalog|drafts/);
  assert.ok(template.includes(feed.channelId));
  const added = { title: "An unseen upload", url: "/videos.html#clip-testid12345" };
  const updated = buildIndex({ ...data, videos: [...videos, videos[0], added] }, null, false);
  assert.equal(search(updated, "unseen upload")[0].url, added.url);
  assert.equal(updated.filter(item => item.url === videos[0].url).length, 1);
  assert.ok(!script.includes("innerHTML"));
  assert.ok(!script.includes("localStorage"));
});

test("Kryp & Krabater searches stay in Norwegian and only surface published channel videos", () => {
  const kids = buildIndex(data, films, true);
  assert.ok(kids.every(item => item.no && (item.url.startsWith("/kryp") || item.external)));
  assert.equal(search(kids, "osterikke").length, 0);
  assert.equal(search(kids, "androctonus")[0].title, "Skorpion");
  assert.ok(search(kids, "oter").some(item => item.section === "weekly"));
  assert.ok(search(kids, "fargelegging").some(item => item.section === "sheets"));
  assert.ok(search(kids, "solbiller").some(item => item.title === "Rosenbiller"));
  const future = { id: "abcdefghijk", title: "Private", published: "2999-01-01T00:00:00Z" };
  for (const unsafe of [{ ...films, channelId: "other" }, { ...films, items: [future] }]) {
    assert.ok(!buildIndex(data, unsafe, true).some(item => item.external));
  }
});

test("children can find the activity itself, not just the overview", () => {
  const kids = buildIndex(data, films, true);
  const gallery = "/kryp-edderkopper-i-aksjon.html";
  const activities = directory.filter(row => row.url.startsWith(gallery + "#"));
  assert.equal(activities.length, 8);
  for (const row of activities) assert.equal(search(kids, row.title)[0]?.url, row.url, row.title);
  for (const [q, fragment] of Object.entries({
    "hvordan puster en edderkopp": "pusten", "boklunger": "pusten", "luka": "luka",
    "skifte hud": "hudskifte", "hamskifte": "hudskifte", "hvordan spiser en edderkopp": "maten",
    "åtte bein": "beina", "sansehår": "sanser", "giftklør": "giftkloer", "organer": "inni"
  })) assert.equal(search(kids,q)[0]?.url, gallery + "#" + fragment, q);
  assert.equal(search(kids, "edderkopper i aksjon")[0].url, gallery);
});
