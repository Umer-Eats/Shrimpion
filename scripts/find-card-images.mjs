// Finds a picture for every fact card: `node scripts/find-card-images.mjs`.
//
// 1. Each card gets a list of Wikipedia articles about its subject (the quoted name in the question, the answer,
//    the topic, its sibling answers, then a few broad articles for the category).
// 2. The images on those articles are fetched in batches (50 articles per request).
// 3. Each card takes the best unused image (filename closest to the card's words), so no two cards share one.
// 4. Picked images are checked (real bitmap, big enough, not AI-generated, not explicit) and their author
//    and license are recorded for the credit line. Rejects are replaced and checked again.
// 5. A card left with nothing reuses a picture from its own topic.
//
// Output: public/card-images/<category>.json  { factId: { u: thumb url, p: file page, a: author, l: license } }
// Network responses are cached in node_modules/.cache/card-images, so a rerun only fetches what's new.
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { TOPIC_BY_KEY, CATEGORY_PACKS } from '../src/game/content/index.js';

const OUT_DIR = new URL('../public/card-images/', import.meta.url);
const CACHE_DIR = new URL('../node_modules/.cache/card-images/', import.meta.url);
const API = 'https://en.wikipedia.org/w/api.php';
const UA = 'ShrimpionCardImages/1.0 (personal trivia project; node fetch)';
const MIN_GAP_MS = 350;

const AI = /\b(ai[- ]generated|generated (by|with) ai|midjourney|dall[-·]?e|stable diffusion|generative ai|text-to-image|ai art)\b/i;
const UNSAFE = /\b(nude|nudity|naked|genital|penis|vagina|sexual|pornograph|erotic|corpse|dead bod|autopsy|gore|execution of)\b/i;
const JUNK = /(commons-logo|wiki(pedia|source|quote|data|books|news|species|voyage|tionary)[-_ ]?logo|wiki letter|question[_ ]book|ambox|padlock|oojs|folder[_ ]hexagonal|increase2|decrease2|steady2|red[_ ]pog|lock-|text[_ ]document|crystal[_ ]clear|nuvola|portal-puzzle|p[_ ]vip|disambig|sound-icon|speakerlink|loudspeaker|symbol[_ ](support|oppose|question|neutral|delete|keep|list|book|category)|edit-clear|icon|logo of wiki|blank|placeholder|people icon|cscr-featured|semi-protection|star[_ ]full|star[_ ]empty|arrow|button|\.(ogg|oga|ogv|webm|mid|midi|pdf|djvu|wav|mp3|flac|opus|stl)$)/i;
const STOP = new Set(('a an the of in on at to for by with from and or is are was were be been what which who whom whose how many much ' +
  'does did do this that these those it its his her their into about after before during called named known famous first most ' +
  'often only same than then there when where why also each every listed reported credited week snapshot dataset').split(' '));

const strip = (html = '') => html.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#0?39;/g, '’').replace(/\s+/g, ' ').trim();
const tokens = (text) => String(text).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
  .split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w));

/* ---------- captions: what the picture shows ---------- */
const MAX_CAPTION = 110;
const BOILERPLATE = /^[©(]|copyright|\buser:|made it|from scratch|for documentary purposes|uploaded|this (file|image|photo|picture) (is|was)|self[- ]made|own work|transferred from|original caption|cc[- ]by|creative commons|public domain|licen[cs]e|permission/i;
const ENTITIES = { lt: '<', gt: '>', amp: '&', quot: '"', '#39': "'" };
const tidy = (s) => s.replace(/&(lt|gt|amp|quot|#39);/g, (_, e) => ENTITIES[e]).replace(/\s+([.,;:!?)])/g, '$1').replace(/\(\s+/g, '(').replace(/\s+/g, ' ').trim();
const looksUseful = (s) => !BOILERPLATE.test(s) && s.length >= 4 && (s.match(/\p{L}/gu) || []).length >= s.length * 0.5
  && !/^(own work|unknown|description|photo|image|picture|scan|file)\b/i.test(s) && !/^(img|dsc|dscn|p\d|pict)[\s_-]?\d/i.test(s);
function shorten(s) {
  const first = s.match(/^(.{20,}?[.!?])(\s|$)/)?.[1] ?? s;
  return first.length > MAX_CAPTION ? `${first.slice(0, MAX_CAPTION - 1).replace(/\s+\S*$/, '')}…` : first;
}
/** The file's own description (English part if it has languages), else a tidied file name. */
function caption(html = '', fileTitle = '') {
  const en = html.match(/<div[^>]*(?:class="description en"|lang="en")[^>]*>([\s\S]*?)<\/div>/i)?.[1] ?? html;
  const text = tidy(strip(en))
    .replace(/^(english|en)\s*:\s*/i, '')
    .replace(/\s*(deutsch|français|español|italiano|русский|日本語|中文|polski|português|nederlands)\s*:.*$/i, '')
    .trim();
  if (looksUseful(text)) return shorten(text);
  const name = fileTitle
    .replace(/^File:/, '')
    .replace(/\.\w+$/, '')
    .replace(/[_]+/g, ' ')
    .replace(/\(\d{5,}\)|\b\d{8,}\b|\b(img|dsc|dscn|pict)[ _-]?\d+\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
  return looksUseful(name) ? shorten(tidy(name)) : '';
}

// Captions saved by an earlier run: re-tidy them, falling back to the file name for boilerplate.
function recaption(entry) {
  if (!entry || typeof entry.d !== 'string') return entry;
  const d = tidy(entry.d);
  if (d && !BOILERPLATE.test(d)) return { ...entry, d };
  return { ...entry, d: caption('', decodeURIComponent(entry.p.split('/wiki/')[1] || '')) };
}

/* ---------- network: one request at a time, backing off when Wikipedia asks ---------- */
mkdirSync(CACHE_DIR, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let last = 0;
let requests = 0;
async function api(params) {
  for (let attempt = 0; attempt < 40; attempt++) {
    if (attempt >= 4) last = Math.max(last, Date.now() + Math.min(120000, 5000 * 2 ** (attempt - 4)));
    const wait = last + MIN_GAP_MS - Date.now();
    if (wait > 0) await sleep(wait);
    last = Date.now();
    try {
      const res = await fetch(`${API}?${new URLSearchParams({ format: 'json', formatversion: '2', maxlag: '5', ...params })}`, {
        headers: { 'User-Agent': UA },
      });
      requests++;
      if (res.status === 429 || res.status >= 500) {
        const after = Number(res.headers.get('retry-after')) || 10;
        last = Date.now() + after * 1000;
        continue;
      }
      const json = await res.json();
      if (json.error?.code === 'maxlag') {
        last = Date.now() + 5000;
        continue;
      }
      return json;
    } catch {
      last = Date.now() + 5000 * (attempt + 1);
    }
  }
  throw new Error('Wikipedia kept refusing requests; rerun later to continue.');
}

function loadCache(name) {
  const file = new URL(`${name}.json`, CACHE_DIR);
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
}
const saveCache = (name, data) => writeFileSync(new URL(`${name}.json`, CACHE_DIR), JSON.stringify(data));

/* ---------- which articles describe each card ---------- */
const clean = (s) => String(s).replace(/^(the|a|an) /i, '').replace(/[#<>[\]{}|]/g, '').trim();
const isNumberish = (s) => /^[\d.,%/\s:+\-−–]+$/.test(String(s)) || /^No\. \d+$/.test(String(s));
const isYear = (s) => /^1\d{3}$|^20\d{2}$/.test(String(s));
const quotedIn = (q) => [...q.matchAll(/[“"]([^”"]{2,80})[”"]/g)].map((m) => m[1]);

const CATEGORY_POOL = {
  classic: ['Exoplanet', 'Methods of detecting exoplanets', 'Kepler space telescope', 'Transiting Exoplanet Survey Satellite', 'Hot Jupiter',
    'Super-Earth', 'Planetary system', 'Earthquake', 'Seismometer', 'Plate tectonics', 'Seismology', 'United States Geological Survey',
    'Chemical element', 'Periodic table'],
  words: ['English language', 'Pronunciation', 'Syllable', 'Stress (linguistics)', 'International Phonetic Alphabet', 'Phonetics', 'Dictionary'],
  movies: ['Film', 'Cinema of the United States', 'Hollywood', 'Movie theater', 'Film director', 'Box office'],
  sports: ['Baseball', 'Major League Baseball', 'Baseball park', 'Association football', 'FIFA World Cup', 'Football pitch'],
  geography: ['City', 'Town', 'Administrative division', 'Map', 'World map', 'Cartography'],
  music: ['Billboard Hot 100', 'Popular music', 'Single (music)', 'Phonograph record', 'Recording studio', 'Pop music'],
  tea: ['Tea', 'Tea plant', 'Tea culture', 'Green tea', 'Black tea', 'Tea ceremony'],
  math: ['Mathematics', 'Number', 'Arithmetic', 'Geometry', 'History of mathematics', 'Numeral system'],
  science: ['Science', 'Laboratory', 'Scientific method', 'History of science', 'Physics', 'Biology'],
  literature: ['Literature', 'Novel', 'Book', 'Library', 'English literature', 'Printing press'],
};

// The Laura edition names real people, so never search for them: use neutral tea pictures instead.
const OVERRIDES = {
  'tea.lauraism.1': ['Jade Emperor'], 'tea.lauraism.2': ['Jade carving'], 'tea.lauraism.3': ['Matcha'],
  'tea.lauraism.4': ['Hinamatsuri'], 'tea.lauraism.5': ['Jadeite'], 'tea.lauraism.6': ['Matcha latte', 'Matcha'],
  'tea.jaderites.1': ['Chasen'], 'tea.jaderites.2': ['Japanese tea ceremony'], 'tea.jaderites.3': ['Kettle'],
  'tea.jaderites.4': ['Tea plucking', 'Tea production in Japan'], 'tea.jaderites.5': ['Shincha', 'Sencha'], 'tea.jaderites.6': ['Steeping'],
};

function topicSubjects(topic) {
  const name = topic.name;
  if (/^The Number (\d+)$/.test(name)) return [`${name.slice(11)} (number)`];
  if (/ • (\d{4})$/.test(name)) {
    const [team, year] = name.split(' • ');
    return [`${year} ${team} season`, team];
  }
  if (/^Earthquake near /.test(name)) {
    const place = name.replace(/^Earthquake near .*? of /, '');
    return [place, ...place.split(', ').reverse()];
  }
  if (/ vs\. /.test(name)) return name.split(' vs. ').map((t) => `${t} national football team`);
  if (/ \d+$/.test(name)) return []; // generic names like "World Cities 3"
  if (topic.cat === 'classic' && /^[A-Za-z0-9 .+-]+ [a-z]$/.test(name)) return [name.replace(/ [a-z]$/, ''), name];
  if (topic.cat === 'movies') return [`${name} (film)`, name];
  if (topic.cat === 'music') return [`${name} (song)`];
  return [name];
}

function titlesFor(topic, fact) {
  if (OVERRIDES[fact.id]) return OVERRIDES[fact.id];
  const out = [];
  for (const quoted of quotedIn(fact.q)) {
    if (topic.cat === 'movies') out.push(`${quoted} (film)`);
    if (topic.cat === 'music') out.push(`${quoted} (song)`);
    out.push(topic.cat === 'words' ? quoted[0].toUpperCase() + quoted.slice(1) : quoted);
  }
  const city = fact.q.match(/contains (?:the city of )?(.+?)(?: in (.+?))?\?$/);
  if (city) out.push(city[2] ? `${city[1]}, ${city[2]}` : city[1], city[1]);
  if (topic.cat === 'math' && /^\d+$/.test(fact.a) && Number(fact.a) < 1000) out.push(`${fact.a} (number)`);
  if (!isNumberish(fact.a) && !isYear(fact.a)) out.push(clean(fact.a));
  out.push(...topicSubjects(topic));
  for (const f of topic.facts) if (f !== fact && !isNumberish(f.a)) out.push(clean(f.a));
  out.push(...(CATEGORY_POOL[topic.cat] || []));
  return [...new Set(out.filter((t) => t && t.length < 200))];
}

/* ---------- step 1: plan titles ---------- */
const topics = Object.values(TOPIC_BY_KEY).sort((a, b) => a.key.localeCompare(b.key));
const facts = topics.flatMap((t) => t.facts.map((f) => ({ topic: t, fact: f, titles: titlesFor(t, f) })));
const allTitles = [...new Set(facts.flatMap((x) => x.titles))];
console.log(`${facts.length} cards, ${allTitles.length} candidate articles.`);

/* ---------- step 2: images on each article ---------- */
const articles = loadCache('articles'); // requested title -> [file titles]
const todo = allTitles.filter((t) => !articles[t]);
console.log(`Fetching images for ${todo.length} articles…`);
for (let i = 0; i < todo.length; i += 50) {
  const batch = todo.slice(i, i + 50);
  const found = {}; // final page title -> files
  let cont = {};
  let json;
  do {
    json = await api({ action: 'query', titles: batch.join('|'), redirects: '1', prop: 'images|pageprops', ppprop: 'disambiguation', imlimit: 'max', ...cont });
    for (const page of json.query?.pages || []) {
      if (page.missing || page.invalid || page.pageprops?.disambiguation !== undefined) {
        found[page.title] ??= [];
        continue;
      }
      found[page.title] = [...(found[page.title] || []), ...(page.images || []).map((im) => im.title)];
    }
    cont = json.continue || {};
  } while (json.continue);
  // map what we asked for through normalization and redirects to the final page
  const hop = {};
  for (const n of [...(json.query?.normalized || []), ...(json.query?.redirects || [])]) hop[n.from] = n.to;
  for (const title of batch) {
    let t = title;
    for (let k = 0; k < 3 && hop[t]; k++) t = hop[t];
    articles[title] = (found[t] || []).filter((f) => !JUNK.test(f));
  }
  if ((i / 50) % 20 === 0) {
    saveCache('articles', articles);
    console.log(`  ${Math.min(i + 50, todo.length)}/${todo.length} articles (${requests} requests)`);
  }
}
saveCache('articles', articles);

/* ---------- steps 3–4: assign, check, repeat ---------- */
const info = loadCache('fileinfo'); // file title -> entry | null (rejected)
// Hand-written captions (translations of foreign descriptions, fuller wording for bare ones), keyed by the
// Commons file title the picture's page points at.
const CAPTIONS = JSON.parse(readFileSync(new URL('card-image-captions.json', import.meta.url), 'utf8'));
const pageTitle = (p) => decodeURIComponent(p.split('/wiki/')[1] || '').replace(/_/g, ' ');
for (const [file, entry] of Object.entries(info)) {
  const e = recaption(entry);
  info[file] = e && CAPTIONS[pageTitle(e.p)] ? { ...e, d: CAPTIONS[pageTitle(e.p)] } : e;
}
const pick = new Map(); // factId -> file title
const used = new Set();

// Files that must never be picked (e.g. a photo of a real person that turned up for the Laura edition).
const BLOCKED = new Set(['File:2007 06 19 Maria Kaczynska 07.jpg']);
// The Laura edition is a joke about real people, so keep photos of other real people (news, visits, meetings) off it.
const LAURA_NO_PEOPLE = /kaczy|meeting|president|minister|visit|ambassador|prince|princess|queen|king|portrait|\b(mr|mrs|ms|dr)\b/i;

// Look at the first few articles that still have unused images and take the file whose name best matches
// the card (topic name, answer, question); with no match at all, take the first article's first image.
function choose({ topic, fact, titles }) {
  const want = new Set(tokens(`${topic.name} ${fact.a} ${fact.q}`));
  const score = (f) => tokens(f.replace(/^File:/, '').replace(/\.\w+$/, '')).filter((w) => want.has(w)).length;
  let best = null;
  let bestScore = -1;
  let looked = 0;
  for (const title of titles) {
    const files = (articles[title] || []).filter((f) => !used.has(f) && info[f] !== null && !BLOCKED.has(f)
      && !(OVERRIDES[fact.id] && LAURA_NO_PEOPLE.test(f)));
    if (!files.length) continue;
    for (const f of files) {
      const s = score(f);
      if (s > bestScore) [best, bestScore] = [f, s];
    }
    if (++looked === 3) break;
  }
  return best;
}

for (let round = 1; round <= 8; round++) {
  for (const x of facts) {
    if (pick.has(x.fact.id)) continue;
    const file = choose(x);
    if (file) {
      pick.set(x.fact.id, file);
      used.add(file);
    }
  }
  // entries saved before captions existed (no `d`) are checked again to pick up their description
  const unchecked = [...new Set(pick.values())].filter((f) => !(f in info) || (info[f] && !('d' in info[f])));
  console.log(`Round ${round}: ${pick.size}/${facts.length} cards placed, checking ${unchecked.length} pictures…`);
  for (let i = 0; i < unchecked.length; i += 50) {
    const batch = unchecked.slice(i, i + 50);
    const json = await api({
      action: 'query', titles: batch.join('|'), prop: 'imageinfo', iiprop: 'url|extmetadata|mime|size', iiurlwidth: '480',
      iiextmetadatafilter: 'Artist|LicenseShortName|ImageDescription|Credit|Categories',
    });
    const hop = Object.fromEntries((json.query?.normalized || []).map((n) => [n.to, n.from]));
    for (const page of json.query?.pages || []) {
      const asked = hop[page.title] || page.title;
      const ii = page.imageinfo?.[0];
      const meta = ii?.extmetadata || {};
      const text = `${page.title} ${strip(meta.ImageDescription?.value)} ${strip(meta.Credit?.value)} ${meta.Categories?.value || ''}`;
      const ok = ii?.thumburl && /^image\/(jpeg|png|gif|webp|tiff|svg)/.test(ii.mime) && ii.width >= 200 && ii.height >= 150
        && !AI.test(text) && !UNSAFE.test(text);
      info[asked] = ok
        ? {
          u: ii.thumburl,
          p: ii.descriptionurl,
          a: strip(meta.Artist?.value).slice(0, 80) || 'Unknown author',
          l: strip(meta.LicenseShortName?.value),
          d: caption(meta.ImageDescription?.value, page.title),
        }
        : null;
    }
    for (const f of batch) if (!(f in info)) info[f] = null;
    if ((i / 50) % 20 === 0) {
      saveCache('fileinfo', info);
      console.log(`  ${Math.min(i + 50, unchecked.length)}/${unchecked.length} checked (${requests} requests)`);
    }
  }
  saveCache('fileinfo', info);
  // drop rejected picks so the next round replaces them, and drop picks that are the same file under
  // another name (file redirects), so every card keeps its own picture
  const pages = new Map();
  let dropped = 0;
  for (const [id, file] of pick) {
    if (info[file] === null) {
      pick.delete(id);
      dropped++;
    } else if (info[file] && pages.has(info[file].p) && pages.get(info[file].p) !== file) {
      pick.delete(id);
      BLOCKED.add(file);
      dropped++;
    } else if (info[file]) {
      pages.set(info[file].p, file);
    }
  }
  if (!unchecked.length && !dropped) break;
}

/* ---------- step 5: write, reusing a topic picture where nothing else was found ---------- */
const results = Object.fromEntries(CATEGORY_PACKS.map((c) => [c.id, {}]));
let reused = 0;
let missing = 0;
for (const topic of topics) {
  const own = topic.facts.map((f) => pick.get(f.id)).filter((f) => f && info[f]);
  for (const fact of topic.facts) {
    const file = pick.get(fact.id);
    if (file && info[file]) results[topic.cat][fact.id] = info[file];
    else if (own.length) {
      results[topic.cat][fact.id] = { ...info[own[0]], reused: 1 };
      reused++;
    } else missing++;
  }
}
mkdirSync(OUT_DIR, { recursive: true });
for (const [cat, entries] of Object.entries(results)) writeFileSync(new URL(`${cat}.json`, OUT_DIR), JSON.stringify(entries));
const unique = new Set(Object.values(results).flatMap((r) => Object.values(r).filter((e) => !e.reused).map((e) => e.p)));
console.log(`Done in ${requests} requests: ${facts.length - missing} cards have pictures (${unique.size} unique), ${reused} reuse a picture from their own topic, ${missing} have none.`);
