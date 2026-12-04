import { existsSync, readFileSync, writeFileSync } from 'node:fs';

// Read the same public content-search endpoint used by the dictionary's search
// box. This never calls its image-generation service or creates new artwork.
const root = new URL('../node_modules/.cache/card-images/', import.meta.url);
const read = name => existsSync(new URL(name + '.json', root)) ? JSON.parse(readFileSync(new URL(name + '.json', root), 'utf8')) : {};
const cache = read('dictionary-word-entries');
const results = read('dictionary-picture-candidates');
const cooldown = read('dictionary-cooldown');
if (Date.now() < (cooldown.until || 0)) {
  console.log('Dictionary requested a pause; cached candidates are preserved.');
  process.exit(0);
}
const normalize = text => text.replace(/\s+/g, ' ').replace(/[.;]+$/, '').trim().toLowerCase();
const rows = read('unresolved-card-photos').filter(row => row.category === 'words' && /^The noun /.test(row.sentence));
const nouns = [...new Set(rows.map(row => row.sentence.match(/^The noun (.+?) means /)[1]))];
let next = 0, paused = false, completed = 0;
await Promise.all(Array.from({ length: 2 }, async () => {
  while (next < nouns.length && !paused) {
    const noun = nouns[next++];
    if (noun in cache) continue;
    try {
      const response = await fetch('https://api.langeek.co/v1/cs/en/word/?term=' + encodeURIComponent(noun), {
        signal: AbortSignal.timeout(12000),
        headers: { 'User-Agent': 'ShrimpionCardImages/2.0 (https://shrimpion.io/)' },
      });
      if (response.status === 429) {
        writeFileSync(new URL('dictionary-cooldown.json', root), JSON.stringify({ until: Date.now() + (Number(response.headers.get('retry-after')) || 900) * 1000 }));
        paused = true;
        console.log('Dictionary requested a pause; saving completed lookups.');
        break;
      }
      if (!response.ok) { console.log(response.status, noun); continue; }
      const data = await response.json();
      cache[noun] = data.filter(entry => normalize(entry.entry || '') === normalize(noun)).map(entry => ({
        id: entry.id, entry: entry.entry,
        senses: (entry.translations?.noun || []).map(sense => ({
          definition: sense.translation,
          photo: sense.wordPhoto?.photo,
          imageSubject: sense.wordPhoto?.originalTitle,
        })),
      }));
      completed++;
      writeFileSync(new URL('dictionary-word-entries.json', root), JSON.stringify(cache));
      if (completed % 25 === 0) console.log(completed, 'new dictionary lookups');
    } catch (error) { console.log('Lookup failed:', noun, error.message); }
    await new Promise(resolve => setTimeout(resolve, 700));
  }
}));
for (const row of rows) {
  const [, noun, definition] = row.sentence.match(/^The noun (.+?) means (.+)\.$/);
  const matches = [];
  for (const entry of cache[noun] || []) {
    for (const sense of entry.senses) {
      if (!sense.photo || normalize(sense.definition) !== normalize(definition)) continue;
      matches.push({ u: sense.photo, p: `https://dictionary.langeek.co/en/word/${entry.id}?entry=${encodeURIComponent(noun)}`,
        a: 'LanGeek Picture Dictionary', r: 'Source credit', s: noun,
        sourceDefinition: sense.definition, imageSubject: sense.imageSubject });
    }
  }
  results[row.id] = { ...row, matches };
}
writeFileSync(new URL('dictionary-picture-candidates.json', root), JSON.stringify(results));
console.log(JSON.stringify({ lookups: Object.keys(cache).length, exactSenseCandidates: Object.values(results).filter(row => row.matches.length).length }));
