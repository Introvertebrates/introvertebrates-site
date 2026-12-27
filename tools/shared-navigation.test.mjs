import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const pages = ['', 'species/'].flatMap(folder =>
  readdirSync(new URL(folder, root)).filter(name => name.endsWith('.html')).map(name => folder + name)
).concat('_layouts/research_article.html');

test('English headers keep the same six labels and shared control styles', () => {
  const labels = ['Collection', 'Learn', 'Conservation', 'Research', 'Community', 'Kryp'];
  for (const filename of pages) {
    const page = read(filename);
    const header = page.match(/<header class="site-header">([\s\S]+?)<\/header>/)?.[1];
    if (!header) continue;
    assert.match(page, /href="\/assets\/site-search\.css/, filename);
    const nav = header.match(/<nav class="site-nav"[^>]*>([\s\S]+?)<\/nav>/)?.[1] || '';
    assert.deepEqual([...nav.matchAll(/<a [^>]*>([^<]+)<\/a>/g)].map(m => m[1].trim()), labels, filename);
  }
});

test('the Grammostola Short keeps its channel title and links to the fang section', () => {
  const guide = read('spider-anatomy.html');
  const id = '_VKffaqS8dU';
  const note = JSON.parse(read('_data/video_library.json')).notes[id];
  assert.equal(note.title, 'The Grammostola pulchripes has very large teeth');
  assert.equal(note.guide.url, 'spider-anatomy.html#fangs');
  const links = [...guide.matchAll(/<a [^>]*href="https:\/\/www.youtube.com\/shorts\/([^"]+)"[^>]*><span><small>YouTube Short<\/small>([^<]+)<\/span><\/a>/g)];
  assert.deepEqual(links.filter(m => m[1] === id).map(m => m[2]), [note.title]);
});
