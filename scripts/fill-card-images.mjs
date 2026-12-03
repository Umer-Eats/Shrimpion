import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { CATEGORY_PACKS, TOPIC_BY_KEY } from '../src/game/content/index.js';
import { PROMPT_STUDY } from '../src/game/content/daily-content/prompt-study.js';

const out = new URL('../public/card-images/', import.meta.url);
const cache = new URL('../node_modules/.cache/card-images/', import.meta.url);
mkdirSync(cache, { recursive: true });
const read = (base, name) => {
  const path = new URL(name + '.json', base);
  return existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : {};
};
const write = (base, name, value) => writeFileSync(new URL(name + '.json', base), JSON.stringify(value));
const pages = read(cache, 'lead-pages-v2');
const articleFiles = read(cache, 'articles');
const fileInfo = { ...read(cache, 'fileinfo'), ...read(cache, 'lead-files-v1') };
const overrides = read(new URL('./', import.meta.url), 'card-image-overrides');
const captions = read(new URL('./', import.meta.url), 'card-image-captions');
const offline = process.argv.includes('--offline');
const decemberOnly = process.argv.includes('--december-rewrites');
const api = 'https://en.wikipedia.org/w/api.php';

function chunks(list, width) {
  return Array.from({ length: Math.ceil(list.length / width) }, (_, i) => list.slice(i * width, (i + 1) * width));
}

async function wiki(params) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(api + '?' + new URLSearchParams({ format: 'json', formatversion: 2, maxlag: 5, ...params }), {
        headers: { 'User-Agent': 'ShrimpionCardImages/2.0 (https://shrimpion.io/)' },
        signal: AbortSignal.timeout(10000),
      });
      if (response.ok) {
        const result = await response.json();
        if (!result.error) return result.query;
      }
      const retry = Number(response.headers.get('retry-after'));
      if (retry) await new Promise(resolve => setTimeout(resolve, Math.min(retry, 15) * 1000));
    } catch (error) {
      if (attempt === 2) console.warn('Image lookup failed:', error.message);
    }
    await new Promise(resolve => setTimeout(resolve, 500 * (attempt + 1)));
  }
}

async function batches(items, action) {
  const queue = chunks(items, 40);
  let next = 0;
  await Promise.all(Array.from({ length: 3 }, async () => {
    while (next < queue.length) {
      await action(queue[next++]);
      await new Promise(resolve => setTimeout(resolve, 350));
    }
  }));
}

const clean = (text) => text.replace(/<[^>]*>/g, ' ').replace(/&(?:amp|nbsp|quot|#39);/g,
  html => ({ '&amp;': '&', '&nbsp;': ' ', '&quot;': '"', '&#39;': "'" })[html]).replace(/\s+/g, ' ').trim();
const simplify = text => text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const words = text => simplify(text).split(' ').filter(token => token.length > 2 && !/^(the|and|for|from|with|about|after)$/.test(token));
const cleanTitle = title => title.replace(/^(the|a|an) /i, '').replace(/[|#<>]/g, '').trim();
const reject = /disambig|\blogo\b|copyright symbol|ambox|pornograph|genitals|nudity|execution of|ai[- ]generated|midjourney|stable diffusion|Ministry of Railways India\.svg/i;
const mediaTitle = title => title.replace(/^File:/i, '').replace(/\.[^.]+$/, '').replace(/_/g, ' ');
const label = title => title.replace(/\s*\([^)]+\)$/, '');
const acceptedAnswer = answer => /\p{L}{3}/u.test(answer) && !/^\d/.test(answer)
  && !/^(?:black|white|green|blue|first|second|third|fourth|unknown|yes|no|true|false|the|it|that|for|to)\b$/i.test(answer)
  && answer.length >= 4;

const anchors = {
  'tea.clippers': ['Cutty Sark'],
  'tea.britishtea': ['Tea in the United Kingdom', 'Tea sandwich'],
  'tea.minttea': ['Maghrebi mint tea'],
  'tea.samovar': ['Samovar'],
  'tea.christmas-tea': ['Mulled wine', 'Cinnamon'],
  'tea.darjeeling-train': ['Darjeeling Himalayan Railway'],
  'tea.jacompressedshapes': ['Compressed tea', 'Pu\'er tea'],
  'tea.jateatermsphysical': ['Tea tasting', 'Tea infusion'],
  'tea.jateaformandgrade': ['Tea leaf grading', 'Black tea'],
  'math.cicadas': ['Periodical cicadas', 'Magicicada'],
  'math.ham-sandwich': ['Ham sandwich theorem'],
  'math.gregorian-calendar': ['Gregorian calendar'],
  'math.snowflake-symmetry': ['Snowflake'],
  'geography.unusual-borders': ['Baarle-Nassau', 'Baarle-Hertog'],
};

function topicTitles(topic) {
  const title = topic.name;
  if (/\b(?:World Cities|English Pronunciation|Cities and Regions|Pronunciation Workshop) \d+$/.test(title)) return [];
  if (title.startsWith('Earthquake near ')) {
    const place = title.replace(/^Earthquake near (?:.*? of )?/, '');
    return [place, place.split(',').at(-1).trim()];
  }
  const season = title.match(/^(.+?)\s+[·•]\s+(\d{4})$/);
  if (season) return [season[1]];
  if (title.includes(' vs. ')) return title.split(' vs. ').map(team => team + ' national football team');
  if (/^The Number \d+$/.test(title)) return [title.slice(11) + ' (number)'];
  if (topic.cat === 'movies' && !topic.id?.startsWith('ja')) return [title + ' (film)', title];
  if (topic.cat === 'music' && /(?:winter|archive)-track-/.test(topic.id)) {
    return [title + ' (song)', topic.facts[0].a];
  }
  return [title, cleanTitle(title)];
}

const plans = CATEGORY_PACKS.map(({ id }) => [id, []]);
const byCategory = Object.fromEntries(plans);

function add(topic, fact, family = false) {
  const candidates = [];
  const addTitle = (text, direct = true) => {
    if (text && text.length < 160 && !candidates.some(entry => entry.title === text)) candidates.push({ title: text, direct });
  };
  if (topic.id?.startsWith('dec-rewrite-tea-')) {
    const style = topic.name.split(' · ').at(-1);
    if (style === 'Raw Pu’er' || style === 'Ripe Pu’er') addTitle("Pu'er tea", false);
    else if (style === 'Silver Needle') addTitle('Baihao Yinzhen');
    else if (style === 'White Peony') addTitle('Bai Mudan');
    else addTitle(style);
  }
  for (const title of anchors[topic.key] || []) addTitle(title, false);
  const city = fact.q.match(/contains (?:the city of )?(.+?)(?: in (.+?))?\?$/);
  if (city) {
    if (city[2]) addTitle(city[1] + ', ' + city[2]);
    addTitle(city[1]);
  }
  if (family && acceptedAnswer(fact.a)) {
    const answer = cleanTitle(fact.a);
    const type = topic.cat === 'movies' ? 'film' : topic.cat === 'music' && /song/i.test(topic.name) ? 'song' : '';
    if (type) addTitle(answer + ' (' + type + ')');
    addTitle(answer);
  }
  const names = topicTitles(topic);
  for (const name of names) addTitle(name, !topic.name.startsWith('Earthquake near ') && !topic.name.includes(' vs. '));
  for (const match of fact.q.matchAll(/[“"]([^”"]+)[”"]/g)) {
    if (topic.cat === 'movies') addTitle(match[1] + ' (film)');
    if (topic.cat === 'words') {
      if (!names.length && /^[\p{L}-]{4,}$/u.test(match[1])) addTitle(match[1]);
    } else addTitle(match[1]);
  }
  if (!family && (city || /awards|capitals|mountains|bridges|cities|islands|inventors|instruments/i.test(topic.name))
      && acceptedAnswer(fact.a)) addTitle(cleanTitle(fact.a));
  byCategory[topic.cat].push({ candidates, fact, topic });
}
for (const topic of Object.values(TOPIC_BY_KEY)) {
  const rewrite = topic.id.startsWith('dec-rewrite-');
  if (decemberOnly && !rewrite) continue;
  const family = rewrite || (/^ja[a-z]/.test(topic.id) && !['jaderites', 'jaders'].includes(topic.id));
  for (const fact of topic.facts) add(topic, fact, family);
}
for (const [date, lesson] of decemberOnly ? [] : Object.entries(PROMPT_STUDY)) {
  const topic = { cat: lesson.category, name: lesson.title };
  lesson.cards.forEach((card, i) => add(topic, { id: `study.${date}.${i + 1}`, q: card.question, a: card.answer, f: card.sentence }, true));
}

const topics = plans.flatMap(([, group]) => group);
const lookedUp = [...new Set(topics.flatMap(row => row.candidates.map(c => c.title)))];
if (!offline) {
  const pending = lookedUp.filter(title => !(title in pages));
  console.log('Looking up lead pictures for', pending.length, 'article titles');
  await batches(pending, async batch => {
    const result = await wiki({ action: 'query', titles: batch.join('|'), redirects: 1,
      prop: 'pageimages|pageprops|pageterms', ppprop: 'disambiguation', wbptterms: 'description',
      piprop: 'name', pilicense: 'free', pilimit: 40 });
    if (!result) return;
    const alias = Object.fromEntries([...(result.normalized || []), ...(result.redirects || [])].map(item => [item.from, item.to]));
    const files = new Map(result.pages.filter(p => p.pageimage && !p.missing && p.pageprops?.disambiguation === undefined)
      .map(p => [p.title, { title: p.title, file: 'File:' + p.pageimage.replaceAll('_', ' '), description: p.terms?.description?.[0] || '' }]));
    for (const title of batch) {
      let resolved = title;
      for (let i = 0; i < 5 && alias[resolved]; i++) resolved = alias[resolved];
      pages[title] = files.get(resolved) || null;
    }
  });
  write(cache, 'lead-pages-v2', pages);
  const files = [...new Set(lookedUp.map(title => pages[title]?.file).filter(file => file && !(file in fileInfo) && !reject.test(file)))];
  console.log('Checking credits for', files.length, 'pictures');
  const known = {};
  await batches(files, async batch => {
    const result = await wiki({ action: 'query', titles: batch.join('|'), prop: 'imageinfo',
      iiprop: 'url|mime|size|extmetadata', iiurlwidth: 480, iilimit: 1,
      iiextmetadatafilter: 'Artist|LicenseShortName|ImageDescription' });
    if (!result) return;
    const aliases = Object.fromEntries((result.normalized || []).map(item => [item.to, item.from]));
    for (const page of result.pages) {
      const ii = page.imageinfo?.[0];
      const fields = ii?.extmetadata;
      const d = clean(fields?.ImageDescription?.value || '');
      const a = clean(fields?.Artist?.value || '');
      const l = clean(fields?.LicenseShortName?.value || '');
      const acceptable = ii?.thumburl && ii.width >= 180 && ii.height >= 120 && /image\/(?:jpeg|webp|png|gif|svg)/.test(ii.mime)
        && l && !reject.test(page.title + ' ' + d);
      const asked = aliases[page.title] || page.title;
      known[asked] = acceptable ? { u: ii.thumburl, p: ii.descriptionurl, a, l, d } : null;
    }
  });
  write(cache, 'lead-files-v1', { ...read(cache, 'lead-files-v1'), ...known });
  Object.assign(fileInfo, known);
}

function relatedFile(title, topic) {
  const lead = pages[title];
  const description = lead?.description || '';
  // Titles such as Chinatown and Sunlight also name places and natural phenomena.
  if (topic.cat === 'movies' && description && !/\b(film|cinema|television|actor|actress|director|character|theatre|movie|production|filmmak\w*|animation|camera|cinematograph\w*|theatrical|festival|stage|playwright)\b/i.test(description)) return null;
  if (topic.cat === 'literature' && description && !/\b(novel|book|poem|poetry|literary|writer|author|poet|play|tale|story|stories|comic|myth|epic|series|character|journal|publication|Publisher|playwright|fable|folklore)\b/i.test(description)) return null;
  if (lead && fileInfo[lead.file] && !reject.test(lead.file)) return { file: lead.file, image: fileInfo[lead.file], canonical: lead.title, description };
  const wanted = words(title);
  if (!wanted.length) return null;
  for (const file of articleFiles[title] || []) {
    const image = fileInfo[file];
    if (!image || reject.test(file)) continue;
    const filename = new Set(words(mediaTitle(file)));
    if (wanted.every(word => filename.has(word))) return { file, image, canonical: title };
  }
  return null;
}

function caption(file, canonical, direct, topic, description = '') {
  if (captions[file]) return captions[file];
  const name = label(canonical);
  const detail = mediaTitle(file).replace(/^File:/i, '').replace(/\s*\((?:cropped|restored|edit|retouched|\s*)\)/gi, '')
    .replace(/\b(?:IMG|DSC|DSCN|PXL)[-_ ]?\d+\w*/ig, '')
    .replace(/\s*[-,]?[\s-]*\b\d{7,}\b/g, '').replace(/\s+/g, ' ').trim();
  if (!direct) return `${name}, pictured here as context for ${topic.name}.`;
  const type = /\b(map|plan|diagram|chart|portrait|poster|flag|cover|painting|sculpture)\b/i.exec(detail)?.[0].toLowerCase();
  const descriptionDetail = description.replace(/^\d{3,4}\s+/, '').trim();
  if (type) return `${type[0].toUpperCase() + type.slice(1)} showing ${name}.`;
  if (descriptionDetail.length > 8 && descriptionDetail.length < 71 && !/Wikimedia|^type of|^human/i.test(descriptionDetail)) {
    const phrase = descriptionDetail.replace(/[.!?]+$/, '').replace(/^[A-Z](?=[a-z]+ )/, initial => initial.toLowerCase());
    const article = /^[aeiou]/i.test(phrase) ? 'an' : 'a';
    return `${name}, ${/^(?:a|an|the|one of)\b/i.test(phrase) ? '' : article + ' '}${phrase}.`;
  }
  return `Image of ${name}.`;
}

function record(row, legacy) {
  const { candidates, fact, topic } = row;
  if (overrides[fact.id] || overrides[topic.key]) return overrides[fact.id] || overrides[topic.key];
  for (const { title, direct } of candidates) {
    const match = relatedFile(title, topic);
    if (!match) continue;
    const { image, file, canonical, description } = match;
    const author = image.a?.replace(/\S+@\S+/g, '').replace(/\s*\(\s*talk\s*\)/ig, '').trim();
    return { u: image.u.split('?')[0], p: image.p, a: author || 'Wikimedia Commons contributors',
      l: image.l, d: caption(file, canonical, direct, topic, description), ...(!direct && { c: true }) };
  }
  const old = legacy[fact.id];
  if (!old?.u || !old.a || !old.p) return null;
  const subject = words(topic.name).filter(word => !/^(?:weather|pronunciation|english|world|cities)$/.test(word));
  if (!subject.some(word => words(mediaTitle(decodeURIComponent(old.p))).includes(word))) return null;
  return { ...old, u: old.u.split('?')[0], d: caption('File:' + decodeURIComponent(old.p.split('/').at(-1)).replaceAll('_', ' '), topic.name, true, topic) };
}

let total = 0;
for (const [category, rows] of plans) {
  const legacy = read(out, category);
  const previous = decemberOnly ? read(out, 'subjects-' + category) : {};
  const entries = Object.fromEntries(Object.entries(previous.cards ?? {}).map(([id, index]) => [id, previous.pictures[index]]));
  for (const row of rows) {
    const value = record(row, legacy);
    if (value) entries[row.fact.id] = value;
  }
  // Share a directly matched image only within the same six-card topic, or the same study lesson.
  const siblings = new Map();
  for (const { fact, topic } of rows) if (entries[fact.id]) siblings.set(topic, entries[fact.id]);
  for (const { fact, topic } of rows) {
    if (!entries[fact.id] && siblings.has(topic)) entries[fact.id] = { ...siblings.get(topic), c: true };
  }
  const pictures = [];
  const positions = new Map();
  const cards = {};
  for (const [id, picture] of Object.entries(entries)) {
    const key = JSON.stringify(picture);
    if (!positions.has(key)) {
      positions.set(key, pictures.length);
      pictures.push(picture);
    }
    cards[id] = positions.get(key);
  }
  write(out, 'subjects-' + category, { cards, pictures });
  const covered = rows.filter(({ fact }) => entries[fact.id]).length;
  total += covered;
  console.log(category + ':', covered + '/' + rows.length, 'sourced pictures');
}
console.log(total + '/' + topics.length, 'cards with a sourced picture');
