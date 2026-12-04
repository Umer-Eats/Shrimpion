import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { TOPIC_BY_KEY } from '../src/game/content/index.js';

// These are sense-specific search targets, not automatic card assignments.
// For example, the bellbird clue means Procnias, not New Zealand bellbirds;
// the butcherbird clue means shrikes, not Australian Cracticus species.
const taxa = {
  agama: 'Agama', barrelfish: 'Hyperoglyphe perciformis', barunduki: 'Eutamias sibiricus',
  bignoniad: 'Bignoniaceae', bellbird: 'Procnias', beroe: 'Beroe', bluegrass: 'Poa',
  boarfish: 'Capros aper', centaury: 'Centaurium', brotula: 'Brotula',
  chichipe: 'Polaskia chichipe', bullhead: 'Cottus gobio', butcherbird: 'Laniidae',
  caracara: 'Caracara', cazique: 'Cacicus', cephalochordate: 'Cephalochordata',
  crazyweed: 'Oxytropis lambertii', cucurbit: 'Cucurbitaceae', epidendron: 'Epidendrum',
  cornstalk: 'Zea mays', beanstalk: 'Phaseolus vulgaris', bruin: 'Ursus arctos',
};
const root = new URL('../node_modules/.cache/card-images/', import.meta.url);
const output = new URL('word-taxon-candidates.json', root);
const found = existsSync(output) ? JSON.parse(readFileSync(output, 'utf8')) : {};
const gaps = JSON.parse(readFileSync(new URL('unresolved-card-photos.json', root), 'utf8'));
const facts = Object.values(TOPIC_BY_KEY).flatMap(topic => topic.facts);
let checked = 0;
for (const row of gaps.filter(row => row.category === 'words')) {
  const fact = facts.find(fact => fact.id === row.id);
  const noun = fact?.f.match(/^The noun (.+?) means /)?.[1];
  const name = taxa[noun];
  if (!name || row.id in found) continue;
  try {
    const response = await fetch('https://api.inaturalist.org/v1/taxa?' + new URLSearchParams({ q: name, per_page: 5 }), {
      signal: AbortSignal.timeout(12000), headers: { 'User-Agent': 'ShrimpionCardImages/2.0 (https://shrimpion.io/)' },
    });
    if (response.status === 429) {
      console.log('iNaturalist requested a pause. Completed candidates are saved.');
      break;
    }
    if (!response.ok) { console.log(name, response.status); continue; }
    const data = await response.json();
    const taxon = data.results?.find(taxon => taxon.name.toLowerCase() === name.toLowerCase());
    const photo = taxon?.default_photo;
    found[row.id] = photo?.medium_url && photo.attribution_name?.trim() && !photo.flags?.length ? {
      id: row.id, noun, sentence: fact.f, scientificName: taxon.name, rank: taxon.rank,
      u: photo.medium_url, p: `https://www.inaturalist.org/photos/${photo.id}`,
      taxonSource: `https://www.inaturalist.org/taxa/${taxon.id}`,
      a: photo.attribution_name.replace(/\s+/g, ' ').trim(),
      ...(photo.license_code ? { l: photo.license_code.toUpperCase() } : {}),
    } : null;
    writeFileSync(output, JSON.stringify(found));
    console.log(++checked, noun, found[row.id] ? 'candidate saved for review' : 'no exact photograph');
  } catch (error) { console.log(name, error.message); }
  await new Promise(resolve => setTimeout(resolve, 1100));
}
console.log(Object.values(found).filter(Boolean).length + ' exact-taxon candidates; visual review required before assignment');
