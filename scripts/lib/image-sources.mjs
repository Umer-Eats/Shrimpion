// Card pictures from sources beyond Wikipedia lead images: museum open-access collections for art,
// Open Library for book covers, iNaturalist for animals, and a Wikimedia Commons file search as a
// last resort. Each lookup returns { u, p, a, l, s } (image, page, credit, license, subject) or null.
// Results are cached in node_modules/.cache/card-images/image-sources.json.
// Used by find-art-images.mjs and apply-category-image-rules.mjs.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const dir = new URL('../../node_modules/.cache/card-images/', import.meta.url);
mkdirSync(dir, { recursive: true });
const cacheFile = new URL('image-sources.json', dir);
const cache = existsSync(cacheFile) ? JSON.parse(readFileSync(cacheFile, 'utf8')) : {};
let unsaved = 0;
export const saveSources = () => { writeFileSync(cacheFile, JSON.stringify(cache)); unsaved = 0; };
const HEADERS = { 'User-Agent': 'ShrimpionCardBuilder/1.0 (educational trivia game)' };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const last = {};

// One request at a polite pace per host, retrying rate limits and brief outages.
async function getJson(url, gap = 1100) {
  const host = new URL(url).host;
  const since = Date.now() - (last[host] || 0);
  if (since < gap) await wait(gap - since);
  for (let attempt = 0; attempt < 6; attempt++) {
    last[host] = Date.now();
    const res = await fetch(url, { headers: HEADERS }).catch(() => null);
    if (res?.status === 429) { await wait((Number(res.headers.get('retry-after')) || 20) * 1000 + 1000); continue; }
    if (res?.ok) return res.json().catch(() => null);
    if (res && res.status >= 400 && res.status < 500) return null;
    await wait(2000 * (attempt + 1));
  }
  return null;
}

async function cached(key, look) {
  if (key in cache) return cache[key];
  const value = await look().catch(() => null);
  cache[key] = value ?? null;
  if (++unsaved >= 20) saveSources();
  return cache[key];
}

const norm = (s = '') => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/^the |^a |^an /, '').replace(/[^a-z0-9]+/g, ' ').trim();
const sameTitle = (a, b) => { const x = norm(a), y = norm(b); return !!x && !!y && (x === y || x.startsWith(`${y} `) || y.startsWith(`${x} `)); };
const surname = (name = '') => norm(name).split(' ').filter((w) => w.length > 2).at(-1) || norm(name);
const byArtist = (wanted, found) => !wanted || norm(found).includes(surname(wanted));
const plain = (html = '') => html.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, '’').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

// Art Institute of Chicago, then the Met, then the Cleveland Museum of Art.
export function museumArt(title, artist) {
  return cached(`art|${title}|${artist || ''}`, async () => {
    const aic = await getJson(`https://api.artic.edu/api/v1/artworks/search?q=${encodeURIComponent(title)}&fields=id,title,artist_title,image_id,is_public_domain&limit=8`);
    const hit = aic?.data?.find((d) => d.image_id && sameTitle(d.title, title) && byArtist(artist, d.artist_title));
    if (hit) return { u: `https://www.artic.edu/iiif/2/${hit.image_id}/full/843,/0/default.jpg`, p: `https://www.artic.edu/artworks/${hit.id}`, a: `${hit.artist_title || 'Unknown artist'} · Art Institute of Chicago`, l: hit.is_public_domain ? 'Public domain' : 'Art Institute of Chicago', s: hit.title, source: 'Art Institute of Chicago' };

    const met = await getJson(`https://collectionapi.metmuseum.org/public/collection/v1.1/search?hasImages=true&q=${encodeURIComponent(title)}&limit=6`);
    for (const id of met?.objectIDs?.slice(0, 6) || []) {
      const o = await getJson(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`);
      if (o?.primaryImageSmall && sameTitle(o.title, title) && byArtist(artist, o.artistDisplayName)) {
        return { u: o.primaryImageSmall, p: o.objectURL, a: `${o.artistDisplayName || 'Unknown artist'} · The Metropolitan Museum of Art`, l: o.isPublicDomain ? 'Public domain' : 'The Metropolitan Museum of Art', s: o.title, source: 'The Met' };
      }
    }

    const cma = await getJson(`https://openaccess-api.clevelandart.org/api/artworks/?q=${encodeURIComponent(title)}&has_image=1&limit=6`);
    const c = cma?.data?.find((d) => d.images?.web?.url && sameTitle(d.title, title) && byArtist(artist, d.creators?.[0]?.description));
    if (c) return { u: c.images.web.url, p: c.url, a: `${c.creators?.[0]?.description?.split('(')[0].trim() || 'Unknown artist'} · Cleveland Museum of Art`, l: c.share_license_status === 'CC0' ? 'CC0' : 'Cleveland Museum of Art', s: c.title, source: 'Cleveland Museum of Art' };
    return null;
  });
}

// A book's cover from Open Library.
export function bookCover(title, author) {
  return cached(`book|${title}|${author || ''}`, async () => {
    const q = `title=${encodeURIComponent(title)}${author ? `&author=${encodeURIComponent(author)}` : ''}`;
    const json = await getJson(`https://openlibrary.org/search.json?${q}&limit=5&fields=key,title,cover_i,author_name,first_publish_year`);
    const doc = json?.docs?.find((d) => d.cover_i && sameTitle(d.title, title) && (!author || (d.author_name || []).some((n) => byArtist(author, n))));
    if (!doc) return null;
    return { u: `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg`, p: `https://openlibrary.org${doc.key}`, a: 'Open Library', l: 'Cover image', s: doc.title, source: 'Open Library' };
  });
}

// A species photo from iNaturalist, only when the taxon name matches exactly.
export function speciesPhoto(name) {
  return cached(`taxon|${name}`, async () => {
    const json = await getJson(`https://api.inaturalist.org/v1/taxa?q=${encodeURIComponent(name)}&per_page=5`);
    const t = json?.results?.find((r) => r.default_photo?.medium_url && (norm(r.name) === norm(name) || norm(r.preferred_common_name) === norm(name)));
    if (!t) return null;
    const photo = t.default_photo;
    return {
      u: photo.medium_url.replace('/medium.', '/large.'), p: `https://www.inaturalist.org/taxa/${t.id}`,
      a: `${photo.attribution} · iNaturalist`, l: (photo.license_code || 'all rights reserved').toUpperCase(),
      s: t.preferred_common_name ? `${t.preferred_common_name} (${t.name})` : t.name, source: 'iNaturalist',
    };
  });
}

// The best-matching image file on Wikimedia Commons for a search phrase.
export function commonsSearch(query) {
  return cached(`commons|${query}`, async () => {
    const json = await getJson('https://commons.wikimedia.org/w/api.php?' + new URLSearchParams({
      action: 'query', format: 'json', formatversion: '2', generator: 'search', gsrnamespace: '6', gsrlimit: '5',
      gsrsearch: `${query} filetype:bitmap`, prop: 'imageinfo', iiprop: 'url|extmetadata', iiurlwidth: '640',
    }), 800);
    const page = (json?.query?.pages || []).sort((a, b) => a.index - b.index).find((p) => p.imageinfo?.[0]);
    if (!page) return null;
    const info = page.imageinfo[0];
    const meta = info.extmetadata || {};
    return { u: info.thumburl || info.url, p: info.descriptionurl, a: plain(meta.Artist?.value) || 'Wikimedia Commons', l: plain(meta.LicenseShortName?.value), s: query, source: 'Wikimedia Commons' };
  });
}
