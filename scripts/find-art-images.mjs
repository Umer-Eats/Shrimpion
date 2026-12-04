// Pictures for the Art category (docs/card-guidelines.md, "Art"): each card shows the piece itself,
// its creator, the place that holds it, or the place it came from, as its fact's tag says.
// A piece's own photo comes from a museum's open-access collection when one holds it (Art Institute of
// Chicago, the Met, Cleveland); everything else uses the Wikipedia lead image, then a Commons search. Writes
// public/card-images/subjects-art.json. Run: node scripts/find-art-images.mjs
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { ARTWORKS, artFacts } from '../src/game/content/daily-content/art/index.js';
import { cache, loadLeadImages } from './lib/wiki-lead-images.mjs';
import { commonsSearch, museumArt, saveSources } from './lib/image-sources.mjs';

const out = new URL('../public/card-images/subjects-art.json', import.meta.url);
const titles = [...new Set(ARTWORKS.flatMap((a) => Object.values(a.wiki)))];
const leadOf = await loadLeadImages(titles);
const museum = {};
for (const art of ARTWORKS) museum[art.id] = await museumArt(art.name, art.by);
const searched = {};
for (const title of titles.filter((t) => !leadOf(t))) searched[title] = await commonsSearch(title);
saveSources();
// The picture for one role of an artwork: a museum photo of the piece, its Wikipedia lead image, or a Commons match.
const imageFor = (art, role) => {
  if (role === 'piece' && museum[art.id]) return { ...museum[art.id], article: art.name };
  const title = art.wiki[role];
  const lead = leadOf(title);
  if (lead) return lead;
  return searched[title] ? { ...searched[title], article: title.replace(/ \(.*\)$/, '') } : null;
};

const cards = {};
const pictures = [];
const index = new Map();
const missing = [];
const ROLE = { creator: 'creator', place: 'place', origin: 'origin', piece: 'piece' };
for (const art of ARTWORKS) {
  artFacts(art).forEach(({ tag }, i) => {
    const id = `art.${art.id}.${i + 1}`;
    // A card falls back to the piece, then its creator or home, when its own subject has no picture.
    const roles = [ROLE[tag], 'piece', 'creator', 'place', 'origin'].filter((role, n, all) => art.wiki[role] && all.indexOf(role) === n);
    for (const role of roles) {
      const info = imageFor(art, role);
      if (!info) continue;
      const lead = info;
      const key = `${role}|${art.wiki[role]}`;
      if (!index.has(key)) {
        const what = role === 'piece' ? `${art.name}${art.by ? `, by ${art.by}` : ''}.`
          : role === 'creator' ? `${lead.article}, creator of ${art.name}.`
            : role === 'place' ? `${lead.article}, where ${art.name} is kept today.`
              : `${lead.article}, part of the origin of ${art.name}.`;
        index.set(key, pictures.length);
        pictures.push({
          u: info.u, p: info.p,
          a: info.a || 'Wikimedia Commons; image creator unlisted',
          ...(info.a ? {} : { r: 'Source credit' }),
          l: info.l,
          d: what,
          s: lead.article,
          ...(role === 'piece' ? {} : { c: true }),
        });
      }
      cards[id] = index.get(key);
      break;
    }
    if (!(id in cards)) missing.push(id);
  });
}
// The Art Institute's image server challenges browsers that load its images from other sites,
// so its photos are saved into public/card-images/art/ and served with the game.
const localDir = new URL('../public/card-images/art/', import.meta.url);
mkdirSync(localDir, { recursive: true });
for (const pic of pictures.filter((p) => p.u.includes('artic.edu/iiif/'))) {
  const name = `aic-${pic.p.split('/').pop()}.jpg`;
  const target = new URL(name, localDir);
  if (!existsSync(target)) {
    const res = await fetch(pic.u, { headers: { 'User-Agent': 'Mozilla/5.0 (ShrimpionCardBuilder/1.0)' } });
    if (!res.ok) { console.log(`Could not save ${pic.u}: ${res.status}`); continue; }
    writeFileSync(target, Buffer.from(await res.arrayBuffer()));
  }
  pic.u = `card-images/art/${name}`;
}
writeFileSync(out, JSON.stringify({ cards, pictures }));
console.log(`subjects-art.json: ${Object.keys(cards).length} cards, ${pictures.length} pictures.`);
if (missing.length) console.log('Without a picture:', missing.join(', '));
console.log('Piece photos from museums:', Object.values(museum).filter(Boolean).map((m) => m.source).reduce((n, s) => ({ ...n, [s]: (n[s] || 0) + 1 }), {}));
const noLead = titles.filter((t) => !cache[t]?.file && !searched[t]);
if (noLead.length) console.log('Subjects without any picture:', noLead.join(', '));
