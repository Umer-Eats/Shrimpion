import { readFileSync, readdirSync } from 'node:fs';
import { TOPIC_BY_KEY } from '../src/game/content/index.js';
const root = new URL('../node_modules/.cache/card-images/', import.meta.url);
const rows = JSON.parse(readFileSync(new URL('unresolved-card-photos.json', root), 'utf8'));
const attempted = new Set();
for (const filename of readdirSync(root).filter(file => /^web-image-candidates-.*\.json$/.test(file))) {
  for (const row of JSON.parse(readFileSync(new URL(filename, root), 'utf8'))) {
    if (row.images?.length) attempted.add(row.id);
  }
}
const groups = new Map();
for (const row of rows) {
  if (attempted.has(row.id)) continue;
  const topicKey = row.id.split('.').slice(0, -1).join('.');
  const topic = TOPIC_BY_KEY[topicKey];
  const grouped = topic && row.category !== 'words' && !/dec-rewrite/.test(row.id) && !/winter-(?:cities|words)-/.test(row.id);
  const key = grouped ? topicKey : row.id;
  if (groups.has(key)) { groups.get(key).ids.push(row.id); continue; }
  let query = row.sentence.slice(0, 200), subject = row.candidates?.[0] || row.topic;
  const noun = row.sentence.match(/^The noun (.+?) means (.+)\.$/);
  if (noun) { subject = noun[1]; query = `${noun[1]} ${noun[2]}`; }
  else if (row.category === 'movies') {
    const film = row.sentence.match(/^The film (.+?) won .*?at the (\d{4}) ceremony/);
    subject = film?.[1] || row.topic;
    query = film ? `"${subject}" ${Number(film[2])-1} film poster` : `"${subject}" film illustration`;
  } else if (row.category === 'music') {
    const work = row.sentence.match(/“([^”]+)”(?: by (.+?))? won the Grammy/);
    subject = work?.[1] || row.topic;
    const artist = work?.[2] || (/winter-track|archive-track/.test(row.id) ? topic?.facts[0].a : '');
    query = `"${subject.replace(/\s*\(From .+$/i, '')}" ${artist || ''} music record cover`;
  } else if (row.category === 'literature') {
    const book = row.sentence.match(/^The work “([^”]+)” by (.+?) was published/);
    subject = book?.[1] || row.topic;
    query = `"${subject}" ${book?.[2] || ''} book illustration`;
  } else if (row.category === 'tea') {
    subject = /dec-rewrite-tea/.test(row.id) ? row.topic.split(' · ').at(-1) : row.topic;
    query = `"${subject}" tea photograph`;
  } else if (row.category === 'classic') {
    const work = row.sentence.match(/Tate work “([^”]+)”/);
    subject = work?.[1] || row.topic;
    query = `${subject} ${work ? 'Tate artwork' : 'history photograph diagram'}`;
  } else if (row.category === 'sports') {
    query = `${row.topic} ${row.sentence.match(/\b(?:19|20)\d{2}\b/)?.[0] || ''} sport photograph`;
  } else if (row.category === 'math') query = `${row.topic} ${row.sentence} diagram`.slice(0, 220);
  groups.set(key, { ...row, ids: [row.id], subject, query });
}
// Interleave categories, so one difficult subject family cannot monopolize a pass.
const queues = [...new Set(rows.map(row => row.category))].map(cat => [...groups.values()].filter(row => row.category === cat));
const plans = [];
while (queues.some(queue => queue.length)) for (const queue of queues) if (queue.length) plans.push(queue.shift());
console.log(JSON.stringify(plans.slice(0, Number(process.argv[2]) || 40)));
