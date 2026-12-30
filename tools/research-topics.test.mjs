import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = file => fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const topics = JSON.parse(read('_data/research_topics.json'));
const entries = JSON.parse(read('assets/data/research-fallback.json'));
const page = read('research.html');
const filters = [...page.matchAll(/data-filter="([^"]+)"[^>]*>([^<]+)<\/button>/g)]
  .map(([, slug, text]) => [text.replaceAll('&amp;', '&'), slug]);
const labels = paper => [paper.category, ...(paper.additional_topics || [])];

test('the editor, topic cards, filter controls and topic links use the same vocabulary', () => {
  assert.deepEqual(Object.fromEntries(filters.slice(1)), topics);
  const choices = [...read('admin/config.yml').matchAll(/options: (\[[^\n]+?\])/g)]
    .map(m => JSON.parse(m[1]));
  assert.ok(choices.filter(list => list.join('|') === Object.keys(topics).join('|')).length >= 2);
  const card = read('_includes/research-topic-card.html');
  const labelsOnPage = [...page.matchAll(/include research-topic-card\.html papers=visible_research\s+label="([^"]+)"/g)];
  assert.deepEqual(labelsOnPage.map(match => match[1]), Object.keys(topics));
  assert.equal(page.match(/for post in visible_research/g).length, 2);
  assert.ok(card.includes('paper.category == topic_label or paper.additional_topics contains topic_label'));
  assert.ok(card.includes('topic_posts | push: paper'));
  assert.ok(card.includes('href="research.html?topic={{ topic_slug }}#research-archive"'));
  assert.ok(page.includes('include research-topic-links.html paper=post'));
  assert.ok(read('_layouts/research_article.html').includes('include research-topic-links.html paper=page'));
  assert.ok(read('assets/site-search.json').includes('post.additional_topics'));
});

test('both web mechanics studies also belong to Silk and keep their original category', () => {
  for (const slug of ['hyptiotes-web-catapult', 'spider-and-web-mechanical-gyroscope-prey-sensing']) {
    const paper = entries.find(entry => entry.slug === slug);
    assert.equal(paper.category, 'Behavior & cognition');
    assert.ok(labels(paper).includes('Silk & biomaterials'));
  }
  assert.equal(new Set(entries.map(paper => paper.url)).size, entries.length);
  for (const paper of entries) {
    const names = labels(paper);
    assert.equal(new Set(names).size, names.length, paper.slug);
    for (const name of names) assert.ok(Object.hasOwn(topics, name), name);
  }
});

// Exercise the browser script with the real buttons and article data, without npm dependencies.
function element() {
  return {
    dataset: {}, children: [], classList: { toggle() {} },
    append(...items) { this.children.push(...items); },
    appendChild(item) { this.append(item); },
    replaceChildren() { this.children = []; },
    setAttribute(key, value) { this[key] = value; },
    addEventListener(type, handler) { this[type] = handler; }
  };
}

function findChild(node, name) {
  if (node.className === name) return node;
  for (const child of node.children || []) {
    const found = findChild(child, name);
    if (found) return found;
  }
}

async function archive(query, fallback = false) {
  const buttons = filters.map(([textContent, filter]) => ({ ...element(), textContent, dataset: { filter } }));
  const picker = element(), list = element(), search = element(), count = element(), sort = element();
  sort.value = 'posted-desc';
  const data = { textContent: fallback ? '{{ unprocessed }}' : JSON.stringify(entries), dataset: { fallbackUrl: 'data.json' } };
  const ids = { 'research-data': data, 'entry-list': list, 'research-search-input': search,
    'research-result-count': count, 'sort-select': sort, 'topic-select': picker };
  const document = { getElementById: id => ids[id], querySelectorAll: () => buttons,
    createElement: element, createTextNode: text => text, head: element() };
  const location = new URL('https://introvertebrates.com/research.html' + query);
  const history = { replaceState(_state, _title, href) { location.href = new URL(href, location).href; } };
  const fetch = async () => ({ ok: true, json: async () => entries });
  vm.runInNewContext(read('assets/research.js'), { window: { location, history }, document, fetch, URL, URLSearchParams });
  await new Promise(resolve => setImmediate(resolve));
  return { buttons, picker, search, count, location, sort, list,
    cards: () => list.children.filter(c => c.className === 'entry') };
}

test('each filter shows every matching paper exactly once, in the archive and preview', async () => {
  for (const fallback of [false, true]) {
    const { cards, buttons, count, location, picker } = await archive('?topic=silk#research-archive', fallback);
    assert.equal(picker.value, 'silk');
    assert.deepEqual(picker.children.map(choice => choice.value), filters.map(([, slug]) => slug));
    assert.equal(cards().length, entries.filter(paper => labels(paper).includes('Silk & biomaterials')).length);
    for (const button of buttons) {
      const slug = button.dataset.filter;
      button.click();
      const matches = entries.filter(paper => slug === 'all' || labels(paper).includes(button.textContent));
      assert.equal(button['aria-pressed'], 'true');
      assert.equal(picker.value, slug);
      assert.equal(location.searchParams.get('topic'), slug === 'all' ? null : slug);
      assert.equal(count.textContent, 'Showing ' + matches.length + ' of ' + entries.length + ' research articles');
      const links = cards().map(card => findChild(card, 'entry-title-link').href);
      assert.deepEqual(links.sort(), matches.map(paper => paper.url).sort());
    }
  }
});

test('topic links, text search, sorting and an empty result work together', async () => {
  const { cards, search, sort, location, list, picker } = await archive('?topic=silk&q=catapult%20biomaterials#research-archive');
  const catapult = cards().find(card => card.dataset.searchText.includes('hyptiotes'));
  assert.ok(catapult);
  const badges = findChild(catapult, 'entry-topics').children;
  assert.deepEqual(badges.map(link => link.href), ['behaviour', 'silk'].map(s => 'research.html?topic=' + s + '#research-archive'));
  picker.value = 'behaviour';
  picker.change();
  assert.ok(cards().includes(catapult));
  assert.equal(location.searchParams.get('topic'), 'behaviour');
  assert.equal(location.searchParams.get('q'), 'catapult biomaterials');
  picker.value = 'silk';
  picker.change();
  search.value = 'zz-no-such-spider';
  search.input();
  assert.equal(cards().length, 0);
  assert.equal(list.children[0].className, 'research-empty');
  search.value = '';
  search.input();
  assert.equal(location.search, '?topic=silk');
  sort.change({ target: { value: 'source-asc' } });
  const dates = cards().map(card => Date.parse(card.dataset.sourceDate));
  assert.ok(dates.length > 1);
  assert.deepEqual(dates, [...dates].sort((a, b) => a - b));
});

test('American topic labels keep shared links, original search terms and matching results', async () => {
  assert.equal(topics['Behavior & cognition'], 'behaviour');
  assert.equal(topics['Venom & defense'], 'defence');
  for (const [uk, us] of [['behaviour','behavior'],['defence','defense'],['colour','color'],['fibre','fiber']]) {
    const { cards, search, location } = await archive('?q=' + uk);
    const previous = cards().map(card => card.dataset.searchText);
    assert.ok(previous.length, uk);
    search.value = us;
    search.input();
    assert.equal(location.searchParams.get('q'), us);
    assert.deepEqual(cards().map(card => card.dataset.searchText), previous);
  }
});
