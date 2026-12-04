import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { TOPIC_BY_KEY } from '../src/game/content/index.js';

const root = new URL('../node_modules/.cache/', import.meta.url);
const output = new URL('card-images/tate-photos.json', root);
const records = existsSync(output) ? JSON.parse(readFileSync(output, 'utf8')) : {};
const metadataOnly = process.argv.includes('--metadata-only');
// Preserve quoted commas and newlines in the museum's CSV metadata.
function csv(text) {
  const rows = [];
  let row = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '"') {
      if (quoted && text[i + 1] === '"') { cell += '"'; i++; }
      else quoted = !quoted;
    } else if (char === ',' && !quoted) { row.push(cell); cell = ''; }
    else if (char === '\n' && !quoted) { row.push(cell.replace(/\r$/, '')); rows.push(row); row = []; cell = ''; }
    else cell += char;
  }
  const [header, ...data] = rows;
  return data.map(row => Object.fromEntries(header.map((key, i) => [key, row[i] || ''])));
}
const normalize = text => text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const works = new Map();
for (const row of csv(readFileSync(new URL('december-cards/tate', root), 'utf8'))) {
  const key = normalize(row.title);
  works.set(key, [...(works.get(key) || []), row]);
}
const jobs = [];
for (const topic of Object.values(TOPIC_BY_KEY)) {
  if (topic.cat !== 'classic') continue;
  for (const fact of topic.facts) {
    if (fact.id in records) continue;
    const title = fact.f.match(/Tate work “([^”]+)”/)?.[1];
    if (!title) continue;
    const artist = normalize(fact.a).split(' ').filter(word => !['sir', 'dame'].includes(word)).sort().join(' ');
    const row = works.get(normalize(title))?.find(row => normalize(row.artist).split(' ').filter(word => !['sir', 'dame'].includes(word)).sort().join(' ') === artist);
    if (!row?.thumbnailUrl) continue;
    jobs.push({ fact, row });
  }
}
let next = 0, done = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (next < jobs.length) {
    const { fact, row } = jobs[next++];
    const u = row.thumbnailUrl.replace('http://www.tate.org.uk/', 'https://media.tate.org.uk/');
    try {
      const response = metadataOnly ? null : await fetch(u, { method: 'HEAD', signal: AbortSignal.timeout(12000) });
      if (metadataOnly || (response.ok && response.headers.get('content-type')?.startsWith('image/'))) records[fact.id] = {
        u, p: row.url.replace('http:', 'https:'), a: fact.a,
        l: row.thumbnailCopyright || '',
        d: `${row.title} — ${row.medium}${row.dateText ? ', ' + row.dateText : ''}.`, s: row.title,
      };
      else if (response.status === 404) records[fact.id] = null;
    } catch { /* A temporary network failure remains retryable. */ }
    writeFileSync(output, JSON.stringify(records));
    if (++done % 100 === 0) console.log(`${done}/${jobs.length} exact artwork images checked`);
  }
}));
console.log(`${Object.values(records).filter(Boolean).length} metadata-matched Tate image links saved`);
