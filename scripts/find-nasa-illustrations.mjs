import { existsSync, readFileSync, writeFileSync } from 'node:fs';
const root = new URL('../node_modules/.cache/card-images/', import.meta.url);
const output = new URL('nasa-illustrations.json', root);
const pictures = existsSync(output) ? JSON.parse(readFileSync(output, 'utf8')) : {};
const rows = JSON.parse(readFileSync(new URL('unresolved-card-photos.json', root), 'utf8'));
const planets = [...new Set(rows.filter(row => row.category === 'classic' && /\.winter-planet-/.test(row.id)).map(row => row.topic))];
const normalize = text => text.toLowerCase().replace(/[^a-z0-9]/g, '');
let next = 0;
await Promise.all(Array.from({ length: 3 }, async () => {
  while (next < planets.length) {
    const name = planets[next++];
    if (name in pictures) continue;
    const url = 'https://science.nasa.gov/exoplanet-catalog/' + name.toLowerCase().replaceAll(' ', '-') + '/';
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (!response.ok) continue;
      const html = await response.text();
      const heading = html.match(/<h1\b[^>]*>([^]*?)<\/h1>/i)?.[1].replace(/<[^>]*>/g, '').trim();
      const image = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)/i)?.[1]?.replaceAll('&amp;', '&');
      if (normalize(heading || '') === normalize(name) && image && /neptunelike|gasgiant|superearth|terrestrial|exo-explore|\/planets\//i.test(image)) {
        pictures[name] = { u: image, p: response.url, a: 'NASA', r: 'Source credit',
          d: `NASA’s catalog illustration for ${name}; an illustrative representation of the exoplanet.`, s: name, k: 'illustration', c: true };
      }
      writeFileSync(output, JSON.stringify(pictures));
    } catch (error) { console.warn(name + ': ' + error.message); }
  }
}));
console.log(`${Object.keys(pictures).length} illustrations matched to exact NASA planet catalog pages`);
