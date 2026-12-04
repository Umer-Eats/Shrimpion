// Adds each definition card's word origin (docs/card-guidelines.md, "Definition cards").
// Reads Wiktionary etymologies for every "The noun X means …" sentence in days/*/words.js,
// saves them to scripts/word-origins.json, and appends "Word origin: …" to the sentence.
//   node scripts/find-word-origins.mjs            fetch missing origins, then rewrite sentences
//   node scripts/find-word-origins.mjs --offline  rewrite sentences from the saved origins only
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const days = new URL('../src/game/content/daily-content/days/', import.meta.url);
const store = new URL('./word-origins.json', import.meta.url);
const DEFINITION = /^The (?:noun|verb|adjective|adverb) (.+?) means /;

// Wiktionary language codes seen in English etymologies.
export const LANGUAGES = {
  en: 'English', enm: 'Middle English', ang: 'Old English', 'en-early': 'Early Modern English', sco: 'Scots',
  la: 'Latin', 'la-lat': 'Late Latin', 'la-med': 'Medieval Latin', 'la-new': 'New Latin', 'la-vul': 'Vulgar Latin', 'la-ecc': 'Ecclesiastical Latin', 'LL.': 'Late Latin', 'ML.': 'Medieval Latin', 'NL.': 'New Latin', 'VL.': 'Vulgar Latin', 'la-cla': 'Classical Latin', 'la-old': 'Old Latin',
  grc: 'Ancient Greek', 'grc-koi': 'Koine Greek', el: 'Greek', gkm: 'Byzantine Greek', 'grc-att': 'Attic Greek',
  fr: 'French', frm: 'Middle French', fro: 'Old French', xno: 'Anglo-Norman', 'fro-nor': 'Old Northern French', 'frm-nor': 'Middle French', nrf: 'Norman', 'fro-pic': 'Picard Old French', pro: 'Old Occitan', oc: 'Occitan',
  non: 'Old Norse', is: 'Icelandic', da: 'Danish', sv: 'Swedish', no: 'Norwegian', nb: 'Norwegian', nn: 'Norwegian', fo: 'Faroese',
  nl: 'Dutch', dum: 'Middle Dutch', odt: 'Old Dutch', af: 'Afrikaans', fy: 'West Frisian', ofs: 'Old Frisian', nds: 'Low German', gml: 'Middle Low German', osx: 'Old Saxon', 'nds-de': 'Low German',
  de: 'German', gmh: 'Middle High German', goh: 'Old High German', yi: 'Yiddish', got: 'Gothic',
  it: 'Italian', es: 'Spanish', pt: 'Portuguese', ca: 'Catalan', ro: 'Romanian', osp: 'Old Spanish',
  ga: 'Irish', sga: 'Old Irish', mga: 'Middle Irish', gd: 'Scottish Gaelic', cy: 'Welsh', wlm: 'Middle Welsh', br: 'Breton', kw: 'Cornish', 'cel-gau': 'Gaulish', xtg: 'Gaulish',
  ar: 'Arabic', fa: 'Persian', pal: 'Middle Persian', peo: 'Old Persian', he: 'Hebrew', hbo: 'Biblical Hebrew', arc: 'Aramaic', syc: 'Classical Syriac', akk: 'Akkadian', egy: 'Egyptian', cop: 'Coptic',
  tr: 'Turkish', ota: 'Ottoman Turkish', sa: 'Sanskrit', hi: 'Hindi', ur: 'Urdu', 'hi-ur': 'Hindustani', bn: 'Bengali', ta: 'Tamil', te: 'Telugu', ml: 'Malayalam', kn: 'Kannada', mr: 'Marathi', pi: 'Pali', pra: 'Prakrit',
  zh: 'Chinese', cmn: 'Mandarin', yue: 'Cantonese', nan: 'Hokkien', 'nan-hok': 'Hokkien', ja: 'Japanese', ko: 'Korean', ms: 'Malay', id: 'Indonesian', jv: 'Javanese', tl: 'Tagalog', vi: 'Vietnamese', th: 'Thai', mn: 'Mongolian', bo: 'Tibetan',
  ru: 'Russian', pl: 'Polish', cs: 'Czech', sk: 'Slovak', uk: 'Ukrainian', sh: 'Serbo-Croatian', hu: 'Hungarian', fi: 'Finnish', et: 'Estonian', lt: 'Lithuanian', lv: 'Latvian', cu: 'Old Church Slavonic', orv: 'Old East Slavic', sq: 'Albanian', hy: 'Armenian', ka: 'Georgian', bg: 'Bulgarian', se: 'Northern Sami',
  nah: 'Nahuatl', nci: 'Classical Nahuatl', qu: 'Quechua', tpw: 'Old Tupi', gn: 'Guarani', tnq: 'Taíno', crb: 'Island Carib', car: 'Carib', arw: 'Arawak',
  oj: 'Ojibwe', cr: 'Cree', mic: "Mi'kmaq", nv: 'Navajo', del: 'Delaware', unm: 'Unami', wam: 'Massachusett', nrn: 'Narragansett', pim: 'Powhatan',
  sw: 'Swahili', zu: 'Zulu', xh: 'Xhosa', ha: 'Hausa', yo: 'Yoruba', wo: 'Wolof', ki: 'Kikuyu', mg: 'Malagasy', kg: 'Kongo', ln: 'Lingala', ff: 'Fula', am: 'Amharic',
  haw: 'Hawaiian', mi: 'Maori', sm: 'Samoan', to: 'Tongan', xdk: 'Dharug', wbp: 'Warlpiri', gup: 'Gunwinggu',
  iu: 'Inuktitut', kl: 'Greenlandic', ypk: 'Yupik', phn: 'Phoenician', ett: 'Etruscan', eu: 'Basque',
  ak: 'Akan', 'cel-gae': 'Goidelic', frk: 'Frankish', ltc: 'Late Middle Chinese', och: 'Old Chinese', gmq: 'North Germanic', sem: 'Semitic', ceb: 'Cebuano',
  'fa-cls': 'Classical Persian', tup: 'Tupi', 'la-eme': 'Early Medieval Latin', mul: 'scientific Latin', 'mul-tax': 'scientific Latin', qwc: 'Classical Quechua',
  'qsb-ibe': 'Iberian', gul: 'Gullah', ojp: 'Old Japanese', okm: 'Middle Korean', 'ar-cla': 'Classical Arabic', 'grc-dor': 'Doric Greek', 'grc-ion': 'Ionic Greek',
  mfe: 'Mauritian Creole', ht: 'Haitian Creole', pap: 'Papiamento', srn: 'Sranan Tongo', tpi: 'Tok Pisin', hif: 'Fiji Hindi', fj: 'Fijian', ty: 'Tahitian',
  'la-ren': 'Renaissance Latin', 'sai-car': 'Carib', shi: 'Tashelhit', alg: 'Algonquian', arz: 'Egyptian Arabic', lng: 'Lombardic', cel: 'Celtic',
  aaq: 'Eastern Abnaki', miq: 'Miskito', mnk: 'Mandinka', gem: 'Germanic',
  ku: 'Kurdish', ps: 'Pashto', uz: 'Uzbek', kk: 'Kazakh', tt: 'Tatar', xal: 'Kalmyk', 'gem-bur': 'Burgundian',
};

// Templates that name a source language as their second argument.
const SOURCE = /^(?:inh|inh\+|inherited|bor|bor\+|borrowed|der|der\+|derived|lbor|learned borrowing|slbor|ubor|obor|calque|cal|clq|sl|semantic loan|psm|phono-semantic matching|uder|bor-lite|der-lite|inh-lite)$/;
const FORMATION = /^(?:affix|af|compound|com|suffix|suf|prefix|pre|confix|con|blend|clipping|clip|back-formation|back-form|bf|univerbation|univ|abbreviation|abbrev|initialism|acronym|surf|surface analysis)$/;

function etymologyText(wikitext) {
  const english = wikitext.split(/(?:^|\n)==English==\n/)[1]?.split(/\n==[^=]/)[0];
  if (!english) return null;
  const section = english.match(/===Etymology(?: 1)?===\n([\s\S]*?)(?=\n===)/);
  return section ? section[1] : null;
}

// The first sentence chain of the etymology: stop at cognates, compare-notes and lists.
function chain(text) {
  const first = text.split(/\n\s*\n|\{\{col-top|\bCognate with\b|\b[Cc]ompare\b|\b[Dd]oublet of\b|\{\{doublet\|/)[0];
  return first.replace(/\{\{(?:etymon|root|dercat|PIE root)\|[^}]*\}\}/g, '');
}

function templates(text) {
  return [...text.matchAll(/\{\{([^{}|]+)\|([^{}]*)\}\}/g)].map(([, name, args]) => [name.trim(), args.split('|').map((a) => a.trim())]);
}

export function parseOrigin(wikitext) {
  const text = etymologyText(wikitext);
  if (!text) return null;
  const first = chain(text);
  const parts = templates(first);
  const languages = parts.filter(([name, args]) => SOURCE.test(name) && args[0] === 'en' && args[1]).map(([, args]) => args[1]);
  const usable = languages.filter((code) => !/-pro$/.test(code));
  const lead = first.split(/\{\{(?:inh|bor|der|lbor|inh\+|bor\+|der\+)\|/).slice(0, 2).join(' ');
  const hedged = /\b(?:possibly|perhaps|probably|uncertain|unknown|unclear|maybe|likely)\b/i.test(lead) || /\{\{unc\|/.test(first);
  if (usable.length) {
    const code = usable.at(-1);
    return LANGUAGES[code] ? { code, language: LANGUAGES[code], hedged } : { code, unknownCode: true };
  }
  // Newer entries give the chain only in {{etymon|en|word<ety:inh<enm:…<ety:bor<fro:…>>>}}.
  const etymon = text.match(/\{\{etymon\|en\|([^}]*)\}\}/)?.[1];
  const steps = etymon ? [...etymon.matchAll(/:(?:inh|bor|der|lbor|calque|slbor)<([a-z][a-z-]*):/g)].map((m) => m[1]).filter((c) => !/-pro$/.test(c)) : [];
  if (steps.length) {
    const code = steps.at(-1);
    return LANGUAGES[code] ? { code, language: LANGUAGES[code], hedged } : { code, unknownCode: true };
  }
  // {{ety|en|:af|account|-ancy}} and {{etymon|en|:com|a|b}} name an English formation.
  const ety = text.match(/\{\{(?:ety|etymon)\|en\|:(af|affix|com|compound|suf|pre|blend|clip|bf|back-form)\|([^}]*)\}\}/);
  if (ety) {
    const pieces = ety[2].split('|').filter((a) => a && !a.includes('=')).map((a) => a.replace(/\[\[|\]\]/g, '').split('<')[0]);
    if (/^(?:clip)$/.test(ety[1]) && pieces[0]) return { code: 'en', language: 'English', formed: `shortened in English from ${pieces[0]}` };
    if (/^(?:bf|back-form)$/.test(ety[1]) && pieces[0]) return { code: 'en', language: 'English', formed: `back-formed in English from ${pieces[0]}` };
    if (pieces.length >= 2) return { code: 'en', language: 'English', formed: `formed in English from ${pieces.join(' + ')}` };
  }
  const formation = parts.find(([name, args]) => FORMATION.test(name) && args[0] === 'en');
  if (formation) {
    const [name, args] = formation;
    const pieces = args.slice(1).filter((a) => a && !a.includes('=')).map((a) => a.replace(/\[\[|\]\]/g, '').split('<')[0]);
    if (/^(?:clipping|clip)$/.test(name) && pieces[0]) return { code: 'en', language: 'English', formed: `shortened in English from ${pieces[0]}` };
    if (/^(?:abbreviation|abbrev|initialism|acronym)$/.test(name)) return { code: 'en', language: 'English', formed: 'an English abbreviation' };
    if (/^(?:back-formation|back-form|bf)$/.test(name) && pieces[0]) return { code: 'en', language: 'English', formed: `back-formed in English from ${pieces[0]}` };
    if (pieces.length >= 2) return { code: 'en', language: 'English', formed: `formed in English from ${pieces.join(' + ')}` };
  }
  return null;
}

export function originPhrase(stored) {
  // Codes learned after a word was saved resolve here, without a new lookup.
  const origin = stored?.unknownCode && LANGUAGES[stored.code] ? { ...stored, language: LANGUAGES[stored.code] } : stored;
  if (!origin?.language) return null;
  if (origin.formed) return `Word origin: ${origin.formed}.`;
  return `Word origin: ${origin.hedged ? 'probably ' : ''}${origin.language}.`;
}

export function definitionCards() {
  const cards = [];
  for (const date of readdirSync(days).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))) {
    const file = new URL(`${date}/words.js`, days);
    if (!existsSync(file)) continue;
    const text = readFileSync(file, 'utf8');
    for (const match of text.matchAll(/F\(("(?:[^"\\]|\\.)*"), ("(?:[^"\\]|\\.)*"), \[[^\]]*\], ("(?:[^"\\]|\\.)*")\)/g)) {
      const answer = JSON.parse(match[2]);
      const sentence = JSON.parse(match[3]);
      if (sentence.match(DEFINITION)?.[1] === answer) cards.push({ date, file, answer, sentence, literal: match[3] });
    }
  }
  return cards;
}

export const readOrigins = () => (existsSync(store) ? JSON.parse(readFileSync(store, 'utf8')) : {});

async function wiktionary(titles) {
  // A batch's text can exceed one response: Wiktionary then sends the rest behind `continue`.
  const pages = {};
  let more = {};
  for (let round = 0; round < 40; round++) {
    const url = 'https://en.wiktionary.org/w/api.php?action=query&prop=revisions&rvprop=content&rvslots=main&format=json&formatversion=2&redirects=1&titles='
      + encodeURIComponent(titles.join('|')) + Object.entries(more).map(([k, v]) => `&${k}=${encodeURIComponent(v)}`).join('');
    const json = await wiktionaryPage(url);
    const redirects = Object.fromEntries((json.query?.redirects || []).map((r) => [r.to, r.from]));
    const normalized = Object.fromEntries((json.query?.normalized || []).map((n) => [n.to, n.from]));
    for (const p of json.query?.pages || []) {
      const content = p.revisions?.[0]?.slots?.main?.content;
      if (p.missing || !content) continue;
      const asked = redirects[p.title] ?? p.title;
      pages[normalized[asked] ?? asked] = content;
    }
    if (!json.continue) return pages;
    more = json.continue;
  }
  return pages;
}

async function wiktionaryPage(url) {
  for (let attempt = 0; attempt < 8; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': 'ShrimpionCardBuilder/1.0 (educational trivia game)' } });
    if (res.status === 429) {
      // Wikimedia's rate limit: wait as long as it asks.
      await new Promise((r) => setTimeout(r, (Number(res.headers.get('retry-after')) || 30) * 1000 + 1000));
      continue;
    }
    if (res.ok) return res.json();
    await new Promise((r) => setTimeout(r, 2000 * (attempt + 1)));
  }
  throw new Error('Wiktionary request failed');
}

async function lookUp(words, origins) {
  for (let i = 0; i < words.length; i += 16) {
    const batch = words.slice(i, i + 16);
    const variants = (w) => [w, w[0].toUpperCase() + w.slice(1), w.toUpperCase()];
    const pages = await wiktionary([...new Set(batch.flatMap(variants))]);
    for (const word of batch) {
      origins[word] = variants(word).map((title) => pages[title] && parseOrigin(pages[title])).find(Boolean) ?? { missing: true };
    }
    process.stdout.write(`\r${Math.min(i + 16, words.length)}/${words.length} words looked up`);
    writeFileSync(store, JSON.stringify(Object.fromEntries(Object.entries(origins).sort()), null, 1) + '\n');
    await new Promise((r) => setTimeout(r, 2500));
  }
  process.stdout.write('\n');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const origins = readOrigins();
  const cards = definitionCards();
  if (!process.argv.includes('--offline')) {
    const todo = [...new Set(cards.map((c) => c.answer))].filter((w) => !origins[w] || (process.argv.includes('--retry') && origins[w].missing));
    if (todo.length) await lookUp(todo, origins);
    writeFileSync(store, JSON.stringify(Object.fromEntries(Object.entries(origins).sort()), null, 1) + '\n');
  }

  // Rewrite sentences, replacing any older origin note.
  const byFile = new Map();
  let added = 0;
  const without = [];
  for (const card of cards) {
    const phrase = originPhrase(origins[card.answer]);
    const base = card.sentence.replace(/ Word origin: .*$/, '');
    const next = phrase && `${base} ${phrase}`.split(card.answer).length === 2 ? `${base} ${phrase}` : base;
    if (next === base) without.push(card.answer);
    else added++;
    if (next === card.sentence) continue;
    const text = byFile.get(card.file.href) ?? readFileSync(card.file, 'utf8');
    byFile.set(card.file.href, text.replace(card.literal, JSON.stringify(next)));
  }
  for (const [href, text] of byFile) writeFileSync(new URL(href), text);
  console.log(`${cards.length} definition cards: ${added} teach an origin, ${without.length} have none on Wiktionary.`);
  if (without.length) console.log('Without an origin:', [...new Set(without)].join(', '));
  const unknown = Object.entries(origins).filter(([, o]) => o.unknownCode).map(([w, o]) => `${w}:${o.code}`);
  if (unknown.length) console.log('Unknown language codes:', unknown.join(', '));
}
