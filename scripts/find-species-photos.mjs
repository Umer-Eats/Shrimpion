import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { TOPIC_BY_KEY } from '../src/game/content/index.js';

const root = new URL('../node_modules/.cache/card-images/', import.meta.url);
const path = new URL('species-photos.json', root);
const photos = existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : {};
const unresolved = JSON.parse(readFileSync(new URL('unresolved-card-photos.json', root), 'utf8'));
const wanted = new Set(unresolved.map(card => card.id));
const facts = Object.values(TOPIC_BY_KEY).flatMap(topic => topic.facts).filter(fact => wanted.has(fact.id));
let done = 0;
for (const fact of facts) {
  const scientific = fact.f.match(/scientific name ([A-Z][a-z]+ [a-z]+)/)?.[1];
  if (!scientific || scientific in photos) continue;
  try {
    const response = await fetch('https://api.inaturalist.org/v1/taxa?' + new URLSearchParams({ q: scientific, per_page: 5 }), {
      signal: AbortSignal.timeout(12000), headers: { 'User-Agent': 'ShrimpionCardImages/2.0 (https://shrimpion.io/)' },
    });
    if (!response.ok) continue;
    const result = await response.json();
    // Never accept a related taxon, genus-level picture, or approximate name match.
    const taxon = result.results?.find(taxon => taxon.name.toLowerCase() === scientific.toLowerCase());
    const photo = taxon?.default_photo;
    photos[scientific] = photo?.medium_url && photo.attribution_name?.trim() && !photo.flags?.length ? {
      u: photo.medium_url, p: `https://www.inaturalist.org/photos/${photo.id}`,
      a: photo.attribution_name.replace(/\s+/g, ' ').trim(), ...(photo.license_code ? { l: photo.license_code.toUpperCase() } : {}),
      d: `${fact.a[0].toUpperCase() + fact.a.slice(1)} (${scientific}), the species named in this card.`,
      s: scientific,
    } : null;
    writeFileSync(path, JSON.stringify(photos));
    if (++done % 20 === 0) console.log(`Checked ${done} additional species; ${Object.values(photos).filter(Boolean).length} exact photos found`);
  } catch (error) {
    console.warn(scientific + ': ' + error.message);
  }
  // Stay below the source's recommended request rate.
  await new Promise(resolve => setTimeout(resolve, 1100));
}
console.log(`${Object.values(photos).filter(Boolean).length} exact species photographs saved`);
