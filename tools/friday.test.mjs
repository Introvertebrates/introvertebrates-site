import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { releaseDay, prepare } from './publish-friday.mjs';

const due = new Date('2027-01-01T07:00:00Z');
function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'friday-'));
  t.after(() => fs.rmSync(root, {recursive:true, force:true}));
  const queue = path.join(root, '_research_queue');
  const journal = path.join(root, '_research');
  fs.mkdirSync(queue);
  fs.mkdirSync(journal);
  const draft = path.join(queue, '2027-01-01-silk.md');
  const article = '---\napproved: true\nposted_date: 2027-01-01\nsource_url: https://doi.org/10.1234/silk\ntitle: Silk\n---\nText\n';
  fs.writeFileSync(draft, article);
  return {root, journal, queue, draft, article};
}

test('Friday opens at 08:00 in Oslo, with Saturday recovery only', () => {
  assert.equal(releaseDay(new Date('2027-01-01T06:59:59Z')), null);
  assert.equal(releaseDay(due), '2027-01-01');
  assert.equal(releaseDay(new Date('2027-07-02T05:59:59Z')), null);
  assert.equal(releaseDay(new Date('2027-07-02T06:00:00Z')), '2027-07-02');
  assert.equal(releaseDay(new Date('2027-01-02T19:00:00Z')), '2027-01-01');
  assert.equal(releaseDay(new Date('2027-01-03T09:00:00Z')), null);
});
test('unapproved text, future articles and body approvals cannot release', t => {
  const {root, journal, draft, article} = fixture(t);
  for (const value of ['approved: false','', 'approved: "true"']) {
    fs.writeFileSync(draft, article.replace('approved: true', value) + 'approved: true\n');
    assert.equal(prepare(root, due).slug, undefined);
  }
  fs.writeFileSync(draft, article);
  assert.equal(prepare(root, new Date('2026-12-25T08:00Z')).slug, undefined);
  assert.equal(prepare(root, due, true).state, 'ready');
  assert.deepEqual(fs.readdirSync(journal), []);
});
test('a rerun verifies the same URL and cannot consume another draft', t => {
  const {root, journal, queue, draft} = fixture(t);
  fs.copyFileSync(draft, path.join(queue, '2027-01-08-more.md'));
  assert.equal(prepare(root, due).state, 'prepared');
  assert.deepEqual(prepare(root, due), {state:'already published', slug:'silk'});
  assert.deepEqual(fs.readdirSync(queue), ['2027-01-08-more.md']);
  assert.doesNotMatch(fs.readFileSync(path.join(journal,'silk.md'),'utf8'), /approved:/);
});
test('fail closed for a mismatched date, duplicate paper or competing approvals', t => {
  const {root, journal, queue, draft, article} = fixture(t);
  fs.writeFileSync(draft, article.replace('01-01','01-08'));
  assert.throws(() => prepare(root, due), /metadata/);
  fs.writeFileSync(draft, article);
  fs.writeFileSync(path.join(journal,'another.md'),article.replace('2027-01-01','2026-10-09').replace('Silk','Something else'));
  assert.throws(() => prepare(root, due), /already exists/);
  fs.copyFileSync(draft, path.join(queue,'2027-01-01-two.md'));
  assert.throws(() => prepare(root, due), /Conflicting/);
  assert.ok(fs.existsSync(draft));
});
