// Applies the "Picture rules by category" in docs/card-guidelines.md after fill-card-images has run:
//   words       definition cards keep a specific picture of what the word names; a missing or generic one
//               becomes the place the word comes from (or the dictionary image when the origin is unknown)
//   literature  each topic pictures its author and its cover; other cards may keep characters and scenes
//   science     an animal card shows the animal, never the countries it lives in
//   math        a worked case shows the formula or diagram for its idea, not the venue in its story
//   tea         a card that names a tea shows that tea, not a teapot or a generic leaf
// Run: node scripts/apply-category-image-rules.mjs [category ...]
import { readFileSync, writeFileSync } from 'node:fs';
import { TOPIC_BY_KEY } from '../src/game/content/index.js';
import { readOrigins } from './find-word-origins.mjs';
import { loadLeadImages, picture } from './lib/wiki-lead-images.mjs';
import { bookCover, commonsSearch, saveSources, speciesPhoto } from './lib/image-sources.mjs';

const only = process.argv.slice(2);
const topicsOf = (cat) => Object.values(TOPIC_BY_KEY).filter((t) => t.cat === cat);
const file = (cat) => new URL(`../public/card-images/subjects-${cat}.json`, import.meta.url);
const strip = (s) => s.replace(/[“”"]/g, '').trim();

// Subjects that are never the point of a card, in any category.
const OFF_TOPIC = /\((?:song|album|band|musician|film|TV series|novel series|video game|magazine|company|rapper|singer)\)$/;

// Where each language was spoken, for "show the origin of the word". Any other language uses its own article.
const HOMELAND = {
  Latin: 'Ancient Rome', 'Late Latin': 'Late Roman Empire', 'Medieval Latin': 'Medieval Latin', 'New Latin': 'New Latin', 'Early Medieval Latin': 'Medieval Latin',
  'Renaissance Latin': 'Renaissance Latin', 'scientific Latin': 'Botanical Latin',
  'Ancient Greek': 'Ancient Greece', Greek: 'Greece', 'Byzantine Greek': 'Byzantine Empire', 'Doric Greek': 'Doric Greek', 'Ionic Greek': 'Ionia',
  'Old French': 'Kingdom of France', 'Middle French': 'Kingdom of France', French: 'France', 'Anglo-Norman': 'Anglo-Norman England', 'Old Northern French': 'Normandy',
  'Old English': 'Anglo-Saxons', 'Middle English': 'Kingdom of England', English: 'England', 'Early Modern English': 'Kingdom of England',
  'Old Norse': 'Scandinavia', 'North Germanic': 'Scandinavia', Frankish: 'Francia', Germanic: 'Germanic peoples',
  Dutch: 'Netherlands', 'Middle Dutch': 'Low Countries', 'Middle Low German': 'Hanseatic League', German: 'Germany', 'Middle High German': 'Holy Roman Empire', 'Old High German': 'Holy Roman Empire',
  Italian: 'Italy', Spanish: 'Spain', Portuguese: 'Portugal', Catalan: 'Catalonia', Occitan: 'Occitania', Provençal: 'Provence',
  Arabic: 'Arabian Peninsula', 'Classical Arabic': 'Arabian Peninsula', 'Egyptian Arabic': 'Egypt', Persian: 'Iran', 'Classical Persian': 'Iran', 'Middle Persian': 'Sasanian Empire',
  Hebrew: 'Land of Israel', Aramaic: 'Aramaic', Turkish: 'Turkey', 'Ottoman Turkish': 'Ottoman Empire',
  Sanskrit: 'Ancient India', Hindi: 'India', Urdu: 'Pakistan', Tamil: 'Tamil Nadu', Malay: 'Malay Archipelago', Japanese: 'Japan', 'Old Japanese': 'Japan',
  Chinese: 'China', 'Mandarin': 'China', Cantonese: 'Guangdong', 'Late Middle Chinese': 'Tang dynasty', 'Old Chinese': 'Zhou dynasty', 'Middle Korean': 'Joseon',
  Russian: 'Russia', Polish: 'Poland', Czech: 'Czech Republic', Hungarian: 'Hungary', Finnish: 'Finland', Swedish: 'Sweden', Danish: 'Denmark', Norwegian: 'Norway', Icelandic: 'Iceland',
  Irish: 'Ireland', 'Scottish Gaelic': 'Scottish Highlands', Welsh: 'Wales', Goidelic: 'Ireland', Celtic: 'Celts', 'Scots': 'Scotland',
  Nahuatl: 'Aztec Empire', 'Classical Nahuatl': 'Aztec Empire', 'Classical Quechua': 'Inca Empire', Quechua: 'Andes', Tupi: 'Brazil', Carib: 'Caribbean',
  Algonquian: 'Algonquian peoples', Akan: 'Ghana', Mandinka: 'Mali Empire', Swahili: 'Swahili coast', Afrikaans: 'South Africa', Zulu: 'KwaZulu-Natal',
  Hawaiian: 'Hawaii', Maori: 'New Zealand', Tahitian: 'Tahiti', Fijian: 'Fiji', 'Tok Pisin': 'Papua New Guinea', Cebuano: 'Cebu', Tagalog: 'Philippines',
};

const ORIGIN_DEFINITION = /^The (?:noun|verb|adjective|adverb) (.+?) means /;

// A picture from an earlier pass that is missing or only loosely tied to its card.
const WEAK = (pic) => !pic?.u || /supporting image|\brelated to\b/i.test(pic.d || '');

function wordsTargets(current) {
  const origins = readOrigins();
  const out = [];
  for (const topic of topicsOf('words')) {
    for (const fact of topic.facts) {
      const word = fact.f.match(ORIGIN_DEFINITION)?.[1];
      if (!word || word !== fact.a) continue;
      // A specific picture of the thing the word names is kept; only missing or generic pictures change.
      const now = current(fact.id);
      if (!WEAK(now) && !/the source of the word/.test(now.d)) continue;
      const origin = origins[word.toLowerCase()] ?? origins[word];
      const language = origin?.language;
      if (!language) { if (now?.u) out.push({ id: fact.id, drop: true }); continue; }
      const place = HOMELAND[language];
      const titles = [place, `${language} language`, language].filter(Boolean);
      out.push({ id: fact.id, titles, describe: (lead) => `${lead.article}, the home of ${language}, the source of the word “${word}.”`, context: true });
    }
  }
  return out;
}

const BOOK_LINE = /^The work “?(.+?)”? by (.+?) was (?:published|written|first published)/;

// Characters and scenes may stay, but every literature topic pictures its author and its cover at least once:
// a single-book topic gives one card to the author and one to the cover; a multi-book topic shows each
// work's cover and gives its first card to that work's author.
const WHO_WROTE = /^(?:Who wrote|Which (?:author|writer|poet|playwright|novelist)\b|Who is the author)/i;

function literatureTargets(current) {
  const out = [];
  for (const topic of topicsOf('literature')) {
    const books = topic.facts.map((f) => strip(f.f).match(BOOK_LINE));
    if (books.some(Boolean)) {
      topic.facts.forEach((fact, i) => {
        const book = books[i];
        if (!book) return;
        const [, work, author] = book;
        const describe = (lead) => lead.article === author ? `${author}, author of ${work}.` : `${work}, by ${author}.`;
        if (i === 0) out.push({ id: fact.id, titles: [author], last: () => bookCover(work, author), describe });
        else out.push({ id: fact.id, first: () => bookCover(work, author), titles: [`${work} (novel)`, `${work} (book)`, `${work} (poem)`, `${work} (play)`, work, author], describe });
      });
      continue;
    }
    const counts = {};
    for (const f of topic.facts) { const s = current(f.id)?.s; if (s) counts[s] = (counts[s] || 0) + 1; }
    const usual = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    const asked = topic.facts.find((f) => WHO_WROTE.test(f.q));
    const named = topic.facts.map((f) => f.f.match(/\bby ([A-Z][\w.'’ -]+?)(?: was| in |,|\.)/)?.[1]).find(Boolean);
    const author = asked?.a || named || (usual?.[1] >= 3 ? usual[0] : null);
    const authorCard = asked || topic.facts.find((f) => author && f.f.includes(author)) || topic.facts[0];
    const work = topic.name;
    const describe = (lead) => author === work ?`${lead.article}, the writer this topic is about.`
      : author && lead.article === author ? `${author}, author of ${work}.` : `${work}${author ? `, by ${author}` : ''}.`;
    const cover = (id) => ({ id, first: () => bookCover(work, author), titles: [`${work} (novel)`, `${work} (book)`, `${work} (poem)`, `${work} (play)`, work], describe });
    // Only add what the topic lacks: a card already showing the author or the work counts.
    const shows = (f, name) => { const s = current(f.id)?.s || ''; return !!name && (s === name || s.startsWith(name) || (current(f.id)?.d || '').startsWith(name)); };
    const hasAuthor = author && topic.facts.some((f) => shows(f, author));
    const hasCover = topic.facts.some((f) => shows(f, work) || / cover|first edition|title page/i.test(current(f.id)?.d || '') && shows(f, work.split(':')[0]));
    const free = (f) => f !== authorCard && !(author && shows(f, author));
    const coverAt = hasCover ? null : topic.facts.find((f) => free(f) && /\b(?:published|first edition|title|subtitle)\b/i.test(f.f)) || topic.facts.find(free);
    if (author && !hasAuthor) out.push({ id: authorCard.id, titles: [author], last: () => bookCover(work, author), describe });
    for (const fact of topic.facts) {
      if (author && !hasAuthor && fact === authorCard) continue;
      const s = current(fact.id)?.s;
      if (fact === coverAt || !s || OFF_TOPIC.test(s) || WEAK(current(fact.id))) out.push(cover(fact.id));
    }
  }
  return out;
}

// Range maps and locator maps, which Wikipedia often leads with for little-known species.
const MAP_FILE = /range|_area\b|area\.(?:png|svg|jpg)|distribution|_map\b|map\.(?:png|svg|jpg)|locator|location/i;
const plainName = (s) => s.toLowerCase().replace(/[’']/g, "'");

function scienceTargets(current) {
  const out = [];
  for (const topic of topicsOf('science')) {
    for (const fact of topic.facts) {
      const latin = fact.f.match(/scientific name ([A-Z][a-z]+ [a-z-]+)/)?.[1];
      const family = topic.name.match(/^([A-Z][a-z]+idae)\b/)?.[1];
      if (!latin) continue;
      const s = current(fact.id)?.s;
      if (s && (s === latin || plainName(s) === plainName(fact.a)) && !MAP_FILE.test(decodeURIComponent(current(fact.id).u))) continue;
      out.push({ id: fact.id, first: () => speciesPhoto(latin), titles: [latin, fact.a.charAt(0).toUpperCase() + fact.a.slice(1), latin.split(' ')[0]], reject: (l) => MAP_FILE.test(l.file), last: async () => (await speciesPhoto(latin.split(' ')[0])) || [await commonsSearch(latin)].find((c) => c && !MAP_FILE.test(decodeURIComponent(c.u))) || (family && await speciesPhoto(family)), describe: (lead) => [latin, fact.a].some((n) => plainName(lead.article).includes(plainName(n))) ? `The ${fact.a} (${latin}).` : (family && plainName(lead.article).includes(plainName(family))) || !lead.article.includes(latin.split(' ')[0]) ? `A relative from the family ${family || latin.split(' ')[0]}, standing in for the ${fact.a}.` : `A close relative in the genus ${latin.split(' ')[0]}, standing in for the ${fact.a}.` });
    }
  }
  return out;
}

const CASE_IDEAS = [
  [/^Rates and Scaling/, 'Proportionality (mathematics)'],
  [/^Geometry of a Layout/, 'Area'],
  [/^Sampling and Events/, 'Probability'],
  [/^Reading a Function Model/, 'Linear equation'],
  [/^Connections and Routes/, 'Graph theory'],
  [/^Sequences Over Time/, 'Arithmetic progression'],
  [/^Choosing a Feasible Plan/, 'Linear programming'],
];

function mathTargets(current) {
  const out = [];
  for (const topic of topicsOf('math')) {
    const idea = CASE_IDEAS.find(([re]) => re.test(topic.name))?.[1];
    for (const fact of topic.facts) {
      const s = current(fact.id)?.s;
      if (idea) { out.push({ id: fact.id, titles: [idea], describe: (lead) => `${lead.article}, the idea this worked case uses.`, kind: 'diagram' }); continue; }
      if (s && !OFF_TOPIC.test(s) && s !== topic.name) continue;
      if (/^-?[\d.,/ ]+$/.test(fact.a)) continue;
      const term = fact.a.charAt(0).toUpperCase() + fact.a.slice(1);
      out.push({ id: fact.id, titles: [`${term} (mathematics)`, `${term} (geometry)`, term], describe: (lead) => `${lead.article}, the answer to this card.`, kind: 'diagram' });
    }
  }
  return out;
}

const GENERIC_TEA = /^(?:Tea|Tea processing|Teapot|Kettle|Leaf|Tea tasting|Cultivar|Brewing|Flower|Green tea|Black tea|Oolong|White tea|Yellow tea|Herbal tea|Camellia sinensis|Tea leaf grading)$/;

function teaTargets(current, pictures) {
  const teas = [...new Set(pictures.map((p) => p.s).filter((s) => s && !GENERIC_TEA.test(s)))]
    .filter((s) => / tea$|cha$|^Matcha$|^Sencha$|^Keemun$|^Gyokuro$|^Tieguanyin$|^Da Hong Pao$|^Biluochun$|^Dianhong$|^Rooibos$|^Shui Xian$|^Baihao Yinzhen$|^Dongfang meiren$|^Junshan Yinzhen$|^Huangshan Maofeng$|^Lapsang souchong$/.test(s));
  const names = teas.map((s) => [s, s.replace(/ tea$/, '')]).sort((a, b) => b[1].length - a[1].length);
  const out = [];
  for (const topic of topicsOf('tea')) {
    for (const fact of topic.facts) {
      const s = current(fact.id)?.s;
      if (s && !GENERIC_TEA.test(s) && !OFF_TOPIC.test(s)) continue;
      const named = names.find(([, n]) => new RegExp(`\\b${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(fact.f) || n.toLowerCase() === topic.name.toLowerCase());
      if (!named) continue;
      out.push({ id: fact.id, titles: [named[0]], last: () => commonsSearch(named[0]), describe: (lead) => `${lead.article}, the tea this card names.` });
    }
  }
  return out;
}

const RULES = { words: wordsTargets, literature: literatureTargets, science: scienceTargets, math: mathTargets, tea: teaTargets };

for (const cat of Object.keys(RULES).filter((c) => !only.length || only.includes(c))) {
  const data = JSON.parse(readFileSync(file(cat), 'utf8'));
  const current = (id) => data.pictures[data.cards[id]];
  const targets = RULES[cat](current, data.pictures);
  const lead = await loadLeadImages(targets.flatMap((t) => t.titles || []));
  const byKey = new Map(data.pictures.map((p, i) => [`${p.u}|${p.d}`, i]));
  let changed = 0, dropped = 0, unresolved = 0;
  const sources = {};
  for (const target of targets) {
    if (target.drop) {
      if (target.id in data.cards) { delete data.cards[target.id]; dropped++; }
      continue;
    }
    // The specialist source first (Open Library, iNaturalist), then Wikipedia, then a last-resort search.
    const extra = { ...(target.context ? { c: true } : {}), ...(target.kind ? { k: target.kind } : {}) };
    const early = target.first && await target.first();
    const found = early ? null : target.titles.map(lead).find((l) => l && !target.reject?.(l));
    const late = early || found ? null : target.last && await target.last();
    const outside = early || late;
    if (!outside && !found) { unresolved++; continue; }
    const pic0 = outside
      ? { u: outside.u, p: outside.p, a: outside.a, l: outside.l, d: target.describe({ article: outside.s }), s: outside.s, ...extra }
      : picture(found, target.describe(found), extra);
    // A title ending in a period ("V.") would otherwise end the caption with two.
    const pic = { ...pic0, d: pic0.d.replace(/([^.])\.\.$/, '$1.') };
    sources[outside ? outside.source : 'Wikipedia'] = (sources[outside ? outside.source : 'Wikipedia'] || 0) + 1;
    const key = `${pic.u}|${pic.d}`;
    if (!byKey.has(key)) { byKey.set(key, data.pictures.length); data.pictures.push(pic); }
    if (data.cards[target.id] !== byKey.get(key)) { data.cards[target.id] = byKey.get(key); changed++; }
  }
  // Drop pictures no card uses any more, and renumber.
  const used = [...new Set(Object.values(data.cards))].sort((a, b) => a - b);
  const remap = new Map(used.map((old, i) => [old, i]));
  const result = { cards: Object.fromEntries(Object.entries(data.cards).map(([id, i]) => [id, remap.get(i)])), pictures: used.map((i) => data.pictures[i]) };
  writeFileSync(file(cat), JSON.stringify(result));
  console.log(`${cat}: ${targets.length} cards checked, ${changed} pictures changed, ${dropped} fall back to the dictionary picture, ${unresolved} kept (no picture found). Sources: ${JSON.stringify(sources)}`);
  saveSources();
}
