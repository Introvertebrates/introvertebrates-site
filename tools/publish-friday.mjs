import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { dateStamp } from './weekly-calendar.mjs';

export function releaseDay(now) {
  const parts = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Oslo', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', hourCycle: 'h23'
  }).formatToParts(now);
  const {year, month, day, hour} = Object.fromEntries(parts.map(p => [p.type, p.value]));
  const date = [year, month, day].join('-');
  const stamp = dateStamp(date);
  const weekday = new Date(stamp).getUTCDay();
  if (weekday === 5 && Number(hour) >= 8) return date;
  if (weekday === 6) return new Date(stamp - 86400000).toISOString().slice(0, 10);
  return null;
}

const read = file => {
  const text = fs.readFileSync(file, 'utf8');
  const front = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!front) throw new Error('Missing front matter in ' + file);
  const fields = {};
  for (const [, key, value] of front[1].matchAll(/^([a-z_]+):[ \t]*(.*)$/gm)) {
    if (Object.hasOwn(fields, key)) throw new Error('Duplicate ' + key + ' in ' + file);
    fields[key] = value.trim().replace(/^(['"])(.*)\1$/, '$2');
  }
  return {text, fields, approved: /^approved: true\r?$/m.test(front[1])};
};
const source = value => value?.trim().replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, '').replace(/\/$/, '').toLowerCase();

export function prepare(root, now, dryRun = false) {
  const date = releaseDay(now);
  if (!date) return {state: 'outside release window'};
  const queue = path.join(root, '_research_queue');
  const journal = path.join(root, '_research');
  const published = fs.readdirSync(journal).filter(name => name.endsWith('.md'))
    .map(name => ({name, ...read(path.join(journal, name)).fields}));
  const live = published.filter(p => p.posted_date === date && p.guide_companion !== 'true');
  const approved = (fs.existsSync(queue) ? fs.readdirSync(queue) : [])
    .filter(name => name.startsWith(date + '-') && name.endsWith('.md'))
    .map(name => ({name, ...read(path.join(queue, name))})).filter(p => p.approved);
  if (approved.length > 1 || live.length > 1 || (approved.length && live.length)) {
    throw new Error('Conflicting Friday features for ' + date);
  }
  if (live.length) return {state: 'already published', slug: live[0].name.slice(0,-3)};
  if (!approved.length) return {state: 'no approved feature for ' + date};
  const {name, fields, text} = approved[0];
  const slug = name.slice(11,-3);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || fields.posted_date !== date ||
      fields.guide_companion === 'true' || !fields.title || !fields.source_url || fields.published === 'false') {
    throw new Error('Check date, slug and article metadata in ' + name);
  }
  if (published.some(p => p.name === slug + '.md' || p.title === fields.title || source(p.source_url) === source(fields.source_url))) {
    throw new Error('This research feature already exists: ' + slug);
  }
  if (fields.feature_image && (!fields.feature_image_alt || !fields.feature_image.startsWith('/assets/') ||
      !fs.existsSync(path.join(root, fields.feature_image)))) throw new Error('Check the feature image and alt text');
  if (dryRun) return {state: 'ready', slug};
  fs.writeFileSync(path.join(journal, slug + '.md'), text.replace(/^approved: true\r?\n/m, ''), {flag: 'wx'});
  fs.unlinkSync(path.join(queue, name));
  return {state: 'prepared', slug};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = prepare(process.cwd(), new Date(), process.argv.includes('--dry-run'));
  console.log(result);
  if (result.state.startsWith('no approved')) console.log('::warning::' + result.state);
  if (process.env.GITHUB_OUTPUT && result.slug && /^[a-z0-9-]+$/.test(result.slug)) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, 'slug=' + result.slug + '\nstate=' + result.state + '\n');
  }
}
