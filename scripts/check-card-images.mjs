import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { CATEGORY_PACKS, TOPIC_BY_KEY } from '../src/game/content/index.js';
import { PROMPT_STUDY } from '../src/game/content/daily-content/prompt-study.js';
import { isGeneratedImageSource } from './card-image-rules.mjs';

const read = file => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
const all = Object.values(TOPIC_BY_KEY).flatMap(topic => topic.facts);
for (const [date, lesson] of Object.entries(PROMPT_STUDY)) {
  lesson.cards.forEach((card, index) => all.push({ id: `study.${date}.${index + 1}`, cat: lesson.category, topic: lesson.title, f: card.sentence }));
}
const errors = [];
const unresolved = [];
const sources = new Map();
const imageUrls = new Set();
const categories = {};
for (const { id } of CATEGORY_PACKS) {
  const { cards, pictures } = read(`../public/card-images/subjects-${id}.json`);
  const facts = all.filter(fact => fact.cat === id);
  let matched = 0;
  for (const fact of facts) {
    const picture = pictures[cards[fact.id]];
    if (!picture) {
      unresolved.push({ id: fact.id, category: id, topic: fact.topic, sentence: fact.f });
      continue;
    }
    matched++;
    if (picture.u.startsWith('card-images/illustrations/') || picture.a === 'Shrimpion' || /Original diagram/i.test(picture.l || '') || isGeneratedImageSource(picture)) errors.push(`${fact.id}: generated images are forbidden`);
    for (const field of ['u', 'p', 'a', 'd']) {
      if (typeof picture[field] !== 'string' || !picture[field].trim()) errors.push(`${fact.id}: missing ${field}`);
    }
    if (!/^https:\/\//.test(picture.p) && !picture.p.startsWith('card-images/')) errors.push(`${fact.id}: invalid source link`);
    if (picture.u.startsWith('card-images/')) {
      if (!existsSync(new URL('../public/' + picture.u, import.meta.url))) errors.push(`${fact.id}: missing local image`);
    } else if (!/^https:\/\//.test(picture.u)) errors.push(`${fact.id}: invalid image URL`);
    if (/<\/?(?:p|span|a|div)\b/i.test(picture.a + picture.d)) errors.push(`${fact.id}: raw HTML in caption or credit`);
    sources.set(picture.p, (sources.get(picture.p) || 0) + 1);
    imageUrls.add(picture.u);
  }
  categories[id] = { cards: facts.length, assigned: matched, unresolved: facts.length - matched };
}
const report = {
  cards: all.length,
  assigned: all.length - unresolved.length,
  unresolved: unresolved.length,
  uniqueSources: sources.size,
  uniqueImageUrls: imageUrls.size,
  // Assignment and metadata checks do not constitute manual visual verification.
  review: 'Automated subject matching with sampled visual review. Unresolved cards use clearly labeled context references in the app.',
  categories,
  missing: unresolved,
  errors,
};
if (process.argv.includes('--report')) writeFileSync(new URL('../docs/card-photo-audit.json', import.meta.url), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ ...report, missing: undefined, errors: errors.slice(0, 20) }, null, 2));
if (errors.length || (unresolved.length && !process.argv.includes('--allow-missing'))) process.exitCode = 1;
