import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { TOPIC_BY_KEY } from '../src/game/content/index.js';
const root = new URL('../node_modules/.cache/card-images/', import.meta.url);
const output = new URL('book-covers.json', root);
const covers = existsSync(output) ? JSON.parse(readFileSync(output, 'utf8')) : {};
const normalize = text => text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/^(the|an|a) /, '');
const rows = JSON.parse(readFileSync(new URL('unresolved-card-photos.json', root), 'utf8'))
  .filter(row => row.category === 'literature')
  .map(row => {
    const topic = TOPIC_BY_KEY[row.id.split('.').slice(0, -1).join('.')];
    const fact = topic?.facts.find(fact => fact.id === row.id);
    return fact ? { ...row, sentence: fact.f } : row;
  });
let checked = 0;
for (const row of rows) {
  if (row.id in covers) continue;
  const match = row.sentence.match(/^The work ["\u201c]([^"\u201d]+)["\u201d] by (.+?) was published/);
  if (!match) continue;
  const [, title, author] = match;
  try {
    const query = new URLSearchParams({ title, author, limit: 5, fields: 'key,title,author_name,cover_i' });
    const response = await fetch('https://openlibrary.org/search.json?' + query, { signal: AbortSignal.timeout(15000),
      headers: { 'User-Agent': 'ShrimpionCardImages/2.0 (https://shrimpion.io/)' } });
    if (response.status === 429) { console.warn('Open Library requested a pause; stopping cover lookups.'); break; }
    if (!response.ok) continue;
    const result = await response.json();
    const authors = author.split(/ (?:and|&) /).map(name => normalize(name).split(' '));
    const book = result.docs?.find(book => normalize(book.title) === normalize(title) && book.cover_i
      && authors.every(names => book.author_name?.some(name => {
        const tokens = normalize(name).split(' ');
        if (tokens.at(-1) !== names.at(-1)) return false;
        // A shared surname and first initial can identify different authors.
        // Only allow an initial when the card itself abbreviates that name.
        return names[0].length === 1 ? tokens[0].startsWith(names[0]) : tokens[0] === names[0];
      })));
    if (book) {
      const image = `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg?default=false`;
      const check = await fetch(image, { method: 'HEAD', signal: AbortSignal.timeout(12000) });
      if (check.ok && check.headers.get('content-type')?.startsWith('image/')) covers[row.id] = {
        u: image, p: 'https://openlibrary.org' + book.key, a: `Book: ${author}; cover via Open Library`, r: 'Source credit',
        d: `A cover edition of “${title}”, written by ${author}.`, s: title,
      };
    } else covers[row.id] = null;
    writeFileSync(output, JSON.stringify(covers));
    if (++checked % 20 === 0) console.log(`${checked} books checked; ${Object.values(covers).filter(Boolean).length} matching cover images`);
  } catch (error) { console.warn(title + ': ' + error.message); }
  await new Promise(resolve => setTimeout(resolve, 1100));
}
console.log(`${Object.values(covers).filter(Boolean).length} matched Open Library cover images saved`);
