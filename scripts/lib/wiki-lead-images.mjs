// Wikipedia lead images with their Commons credit, cached in node_modules/.cache/card-images.
// Used by find-art-images.mjs and apply-category-image-rules.mjs.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const dir = new URL('../../node_modules/.cache/card-images/', import.meta.url);
mkdirSync(dir, { recursive: true });
const cacheFile = new URL('wiki-lead-images.json', dir);
export const cache = existsSync(cacheFile) ? JSON.parse(readFileSync(cacheFile, 'utf8')) : {};
export const saveCache = () => writeFileSync(cacheFile, JSON.stringify(cache));
const AGENT = { 'User-Agent': 'ShrimpionCardBuilder/1.0 (educational trivia game)' };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(host, params) {
  const url = `https://${host}/w/api.php?` + new URLSearchParams({ format: 'json', formatversion: '2', ...params });
  for (let attempt = 0; attempt < 8; attempt++) {
    const res = await fetch(url, { headers: AGENT }).catch(() => null);
    if (res?.status === 429) { await wait((Number(res.headers.get('retry-after')) || 30) * 1000 + 1000); continue; }
    if (res?.ok) return res.json();
    await wait(2000 * (attempt + 1));
  }
  throw new Error(`${host} request failed`);
}

const plain = (html = '') => html.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, '’').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

// Resolve titles (following redirects) to { article, file, disambiguation }.
async function leadFiles(titles) {
  const todo = [...new Set(titles)].filter((t) => t && !(t in cache));
  for (let i = 0; i < todo.length; i += 40) {
    const batch = todo.slice(i, i + 40);
    const json = await api('en.wikipedia.org', { action: 'query', prop: 'pageimages|pageprops', ppprop: 'disambiguation', piprop: 'name', pilicense: 'any', redirects: '1', titles: batch.join('|') });
    const back = {};
    for (const n of json.query?.normalized || []) back[n.to] = n.from;
    for (const r of json.query?.redirects || []) back[r.to] = back[r.from] ?? r.from;
    for (const page of json.query?.pages || []) {
      const asked = back[page.title] ?? page.title;
      cache[asked] = page.missing ? { missing: true } : { article: page.title, file: page.pageimage ?? null, disambiguation: 'disambiguation' in (page.pageprops || {}) };
    }
    for (const t of batch) if (!(t in cache)) cache[t] = { missing: true };
    if ((i / 40) % 10 === 9) saveCache();
    await wait(800);
  }
}

async function fileInfo(files) {
  const todo = [...new Set(files)].filter((f) => f && !cache[`File:${f}`]);
  for (let i = 0; i < todo.length; i += 40) {
    const batch = todo.slice(i, i + 40);
    for (const host of ['commons.wikimedia.org', 'en.wikipedia.org']) {
      const missing = batch.filter((f) => !cache[`File:${f}`]);
      if (!missing.length) break;
      const json = await api(host, { action: 'query', prop: 'imageinfo', iiprop: 'url|extmetadata', iiurlwidth: '640', titles: missing.map((f) => `File:${f}`).join('|') });
      for (const page of json.query?.pages || []) {
        const info = page.imageinfo?.[0];
        if (!info) continue;
        const meta = info.extmetadata || {};
        cache[`File:${page.title.replace(/^File:/, '').replace(/ /g, '_')}`] = {
          u: info.thumburl || info.url, p: info.descriptionurl,
          a: plain(meta.Artist?.value), l: plain(meta.LicenseShortName?.value),
          d: plain(meta.ImageDescription?.value).slice(0, 220),
        };
      }
      await wait(800);
    }
    if ((i / 40) % 10 === 9) saveCache();
  }
}

// Look up every title, then return lead(title) → { article, file, u, p, a, l, d } or null.
export async function loadLeadImages(titles) {
  await leadFiles(titles);
  await fileInfo(titles.map((t) => cache[t]?.file).filter(Boolean));
  saveCache();
  return (title) => {
    const lead = cache[title];
    if (!lead?.file || lead.disambiguation) return null;
    const info = cache[`File:${lead.file}`];
    return info ? { article: lead.article, file: lead.file, ...info } : null;
  };
}

// A picture entry in the subjects-<cat>.json shape.
export function picture(lead, description, extra = {}) {
  return {
    u: lead.u, p: lead.p,
    a: lead.a || 'Wikimedia Commons; image creator unlisted',
    ...(lead.a ? {} : { r: 'Source credit' }),
    l: lead.l, d: description, s: lead.article,
    ...(/^Flag_of/i.test(lead.file) ? { k: 'flag' } : {}),
    ...extra,
  };
}
