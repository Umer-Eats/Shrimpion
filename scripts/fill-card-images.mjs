import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { CATEGORY_PACKS, TOPIC_BY_KEY } from '../src/game/content/index.js';
import { PROMPT_STUDY } from '../src/game/content/daily-content/prompt-study.js';
import { isGeneratedImageSource } from './card-image-rules.mjs';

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
for (const [title, files] of Object.entries(read(cache, 'subject-galleries'))) articleFiles[title] = [...new Set([...(articleFiles[title] || []), ...files])];
const fileInfo = { ...read(cache, 'fileinfo'), ...read(cache, 'lead-files-v1') };
for (const [file, record] of Object.entries(read(cache, 'media-credits'))) if (record) fileInfo[file] = record;
const overrides = read(new URL('./', import.meta.url), 'card-image-overrides');
Object.assign(overrides, read(new URL('./', import.meta.url), 'card-image-web-matches'));
Object.assign(overrides, read(new URL('./', import.meta.url), 'card-image-reviewed-web'));
const overrideChecks = read(cache, 'override-image-checks');
for (const [id, picture] of Object.entries(overrides)) {
  if ([403, 404, 410].includes(overrideChecks[picture.u]?.status) || isGeneratedImageSource(picture)) delete overrides[id];
}
const captions = read(new URL('./', import.meta.url), 'card-image-captions');
const remainingSubjects = read(new URL('./', import.meta.url), 'card-image-remaining-subjects');
const onlineReferences = read(new URL('./', import.meta.url), 'card-image-online-references');
const bookCovers = read(cache, 'book-covers');
const nasaIllustrations = read(cache, 'nasa-illustrations');
const speciesPhotos = read(cache, 'species-photos');
const tatePhotos = read(cache, 'tate-photos');
const nounFile = new URL('../node_modules/.cache/december-cards/oewn2025/data.noun', import.meta.url);
const nounSenses = new Map();
if (existsSync(nounFile)) {
  for (const line of readFileSync(nounFile, 'utf8').split(/\r?\n/)) {
    if (!/^\d{8} /.test(line)) continue;
    const [meta, gloss = ''] = line.split(' | ');
    const fields = meta.split(' ');
    const count = parseInt(fields[3], 16);
    const synonyms = Array.from({ length: count }, (_, i) => fields[4 + i * 2]?.replaceAll('_', ' ')).filter(Boolean);
    const definition = gloss.split('; "', 1)[0].trim().replace(/[.;]+$/, '').toLowerCase();
    for (const synonym of synonyms) {
      const senses = nounSenses.get(synonym.toLowerCase()) || [];
      senses.push({ definition, synonyms, lexicalClass: fields[1] });
      nounSenses.set(synonym.toLowerCase(), senses);
    }
  }
}
const cooldown = read(cache, 'wiki-cooldown');
const offline = process.argv.includes('--offline') || Date.now() < (cooldown.until || 0);
let rateLimited = false;
const decemberOnly = process.argv.includes('--december-rewrites');
const photographPass = process.argv.includes('--photos');
const photoUsage = new Map();
const unresolved = [];
const api = 'https://en.wikipedia.org/w/api.php';

function chunks(list, width) {
  return Array.from({ length: Math.ceil(list.length / width) }, (_, i) => list.slice(i * width, (i + 1) * width));
}

async function wiki(params) {
  if (rateLimited) return;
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
      if (response.status === 429) {
        const seconds = Number(response.headers.get('retry-after')) || 1000;
        write(cache, 'wiki-cooldown', { until: Date.now() + seconds * 1000 });
        rateLimited = true;
        console.warn('Wikipedia requested a pause; remaining lookups will use cached sources.');
        return;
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
  let completed = 0;
  await Promise.all(Array.from({ length: 1 }, async () => {
    while (next < queue.length) {
      await action(queue[next++]);
      completed++;
      if (completed % 25 === 0) console.log('  Completed', completed, 'of', queue.length, 'image lookup batches');
      await new Promise(resolve => setTimeout(resolve, 800));
    }
  }));
}

const clean = (text) => text.replace(/<[^>]*>/g, ' ').replace(/&(?:amp|nbsp|quot|#39);/g,
  html => ({ '&amp;': '&', '&nbsp;': ' ', '&quot;': '"', '&#39;': "'" })[html]).replace(/\s+/g, ' ').trim();
const simplify = text => text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const words = text => simplify(text).split(' ')
  .filter(token => token.length > 2 && !/^(the|and|for|from|with|about|after)$/.test(token))
  .map(token => token.length > 6 && token.endsWith('ing') ? token.slice(0, -3) : token);
const cleanTitle = title => title.replace(/[|#<>]/g, '').trim();
const reject = /\b(?:icon|logo|coat of arms|signature|pictogram)\b|disambig|\blogo\b|copyright symbol|ambox|pornograph|genitals|nudity|execution of|ai[- ]generated|midjourney|stable diffusion|Ministry of Railways India\.svg/i;
const flagFile = file => /\bflag\b/i.test(file);
const diagramFile = file => /\.svg$|\b(?:map|diagram|chart|illustration|drawing)\b/i.test(file);
const mediaTitle = title => title.replace(/^File:/i, '').replace(/\.[^.]+$/, '').replace(/_/g, ' ');
const label = title => title.replace(/\s*\([^)]+\)$/, '');
const acceptedAnswer = answer => /\p{L}{3}/u.test(answer) && !/^\d/.test(answer)
  && !/^(?:black|white|green|blue|first|second|third|fourth|unknown|yes|no|true|false|the|it|that|for|to)\b$/i.test(answer)
  && answer.length >= 4;

const anchors = {
  'classic.coins-money': ['Numismatics'],
  'classic.jaconservationwork': ['Conservator-restorer', 'Museum docent', 'Art handler'],
  'classic.jafarmcraft': ['Terrace (earthworks)'],
  'music.hip-hop': ['DJ Kool Herc', 'The Sugarhill Gang'],
  'music.motown': ['Hitsville U.S.A.', 'The Funk Brothers', 'The Supremes'],
  'music.rock-and-roll': ['Alan Freed'],
  'music.grand-ole-opry': ['Grand Ole Opry', 'Ryman Auditorium'],
  'music.heavy-metal': ['Eddie (Iron Maiden)'],
  'music.walkman': ['Walkman', 'Sony Walkman TPS-L2'],
  'music.musical-scales': ['Major scale', 'Pentatonic scale', 'Chromatic scale', 'Solfège'],
  'music.barbershop': ['Barbershop quartet', 'Barbershop music'],
  'music.cumbia': ['Cumbia', 'Selena', 'Peruvian cumbia'],
  'music.calypso': ['Calypso music', 'Soca music', 'Harry Belafonte'],
  'music.mbira': ['Mbira', 'Mbira dzavadzimu'],
  'music.clarinet': ['Clarinet', 'Ligature (instrument)', 'Chalumeau register'],
  'music.celesta': ['Celesta'],
  'music.throat-singing': ['Inuit throat singing', 'Tuvan throat singing'],
  'music.vienna-new-year': ["Vienna New Year's Concert", 'The Blue Danube'],
  'music.carillons': ['Carillon', 'Tsar Bell', 'Liberty Bell'],
  'tea.clippers': ['Cutty Sark'],
  'tea.britishtea': ['Tea in the United Kingdom', 'Tea sandwich'],
  'tea.minttea': ['Maghrebi mint tea'],
  'tea.samovar': ['Samovar'],
  'tea.christmas-tea': ['Mulled wine', 'Cinnamon'],
  'tea.darjeeling-train': ['Darjeeling Himalayan Railway'],
  'tea.jacompressedshapes': ['Compressed tea', 'Pu\'er tea'],
  'tea.jateatermsphysical': ['Tea tasting', 'Tea infusion'],
  'tea.jateaformandgrade': ['Tea leaf grading', 'Black tea'],
 'science.pavlovs-dogs': ['Classical conditioning', 'Ivan Pavlov'],
 'science.john-snow': ['Broad Street cholera outbreak', 'John Snow'],
 'science.voyager': ['Voyager program', 'Voyager Golden Record'],
 'science.smallpox-eradication': ['Eradication of smallpox'],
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
  if (title.includes(' vs. ')) {
    const teamNames = {
      'Vietnam Republic':'South Vietnam', 'Vietnam DR':'North Vietnam',
      'Korea Republic':'South Korea', 'Korea DPR':'North Korea',
      'China PR':'China', 'German DR':'East Germany', 'Germany DR':'East Germany',
      'Soviet Union':'Soviet Union', 'Burma':'Myanmar', 'Zaire':'DR Congo',
      'Taiwan':'Chinese Taipei', 'Guinea Bissau':'Guinea-Bissau',
    };
    return title.split(' vs. ').map(team => team === 'USA' ? "United States men's national soccer team"
      : (teamNames[team] || team) + ' national football team');
  }
  if (/^The Number \d+$/.test(title)) return [title.slice(11) + ' (number)'];
  if (topic.cat === 'movies' && !topic.id?.startsWith('ja')) return [title + ' (film)', title];
  if (topic.cat === 'music' && /(?:winter|archive)-track-/.test(topic.id)) {
    return [title + ' (song)', topic.facts[0].a];
  }
  return [title, title.replace(/^(the|a|an) /i, '')];
}

const plans = CATEGORY_PACKS.map(({ id }) => [id, []]);
const byCategory = Object.fromEntries(plans);

const mathScenes = {
 'Community Garden':'Community gardening','Campus Print Shop':'Printing','Museum Exhibit':'Museum',
 'Library Returns':'Library','Aquarium Tour':'Public aquarium','Farmers’ Market':'Farmers market',
 'School Orchestra':'Orchestra','Bicycle Repair Stand':'Bicycle mechanic','Beach Cleanup':'Beach cleaning',
 'Pottery Studio':'Pottery','Robotics Workshop':'Robot kit','Birdwatching Walk':'Birdwatching',
 'Theater Rehearsal':'Rehearsal','Community Bakery':'Bakery','School Courtyard':'Courtyard',
 'Railway Exhibit':'Model railroading','Art Fair':'Art exhibition','Weather Station Tour':'Weather station',
 'Nature Center':'Nature center','Sailing Club':'Yacht club','School Cafeteria':'Cafeteria',
 'Photography Club':'Photography','Youth Chess Event':'Chess tournament','Winter Clothing Drive':'Used clothing',
 'Town History Walk':'Walking tour','Science Fair':'Science fair','Community Concert':'Concert',
};
const aliases = {
 'Rooibos':'Rooibos','Longjing':'Longjing tea','Sencha':'Sencha','Gyokuro':'Gyokuro','Hojicha':'Hōjicha',
 'Matcha':'Matcha','White Peony':'Bai Mudan','Silver Needle':'Baihao Yinzhen','Raw Pu’er':"Pu'er tea",'Ripe Pu’er':"Pu'er tea",
 'Dian Hong':'Dianhong','Ceylon':'Ceylon tea','Assam':'Assam tea','Darjeeling':'Darjeeling tea',
 'Keemun':'Keemun','Shui Xian':'Shui Xian','Nilgiri':'Nilgiri tea','Tieguanyin':'Tieguanyin',
 'Pi':'Pi','Angles and Circles':'Protractor','Cells':'Cell (biology)',
 'Blood and Circulation':'Circulatory system','DNA':'DNA','The Number e':'E (mathematical constant)',
 'Light':'Light','Sound':'Sound','The Brain':'Human brain','The Heart':'Heart','The Eye':'Human eye',
 'Zero':'0','The Golden Ratio':'Golden ratio','The Pythagorean Theorem':'Pythagorean theorem',
 'Tea Plant':'Camellia sinensis','The Tea Plant':'Camellia sinensis',
 'Lipton and Twinings':'Thomas Lipton','World Languages':'Language',
 'Word Origins':'Etymology','Perfect Numbers':'Perfect number','Prime Numbers':'Prime number',
 'The Möbius Strip':'Möbius strip','Roman Numerals':'Roman numerals',
 'Snowflake Symmetry':'Snowflake','Cicadas and Prime Cycles':'Periodical cicadas',
 'Dark Matter':'Dark matter','Black Holes':'Black hole','Viruses':'Virus',
 'Photons':'Photon','Bacteria':'Bacteria','The Immune System':'Immune system',
 'The Human Genome Project':'Human Genome Project',
 'How Tea Is Made':'Tea processing','Tea Grades':'Tea leaf grading','Herbal “Teas”':'Herbal tea',
 'The Tea Cosy':'Tea cosy','The Chasen Whisk':'Chasen','The Chashaku Scoop':'Chashaku',
 'Tea Infusers':'Infuser','Tea Caddies':'Tea caddy','Tea Eggs':'Tea egg',
 'The Brown Betty Teapot':'Brown Betty (teapot)','Kashmiri Noon Chai':'Noon chai',
 'Tibetan Butter Tea':'Butter tea','Mongolian Salty Milk Tea':'Suutei tsai',
 'The Second Earl Grey':'Charles Grey, 2nd Earl Grey','Lu Yu and The Classic of Tea':'Lu Yu',
 'Robert Fortune, Tea Thief':'Robert Fortune','Samuel Pepys and Tea':'Samuel Pepys',
 'Jonas Hanway\'s War on Tea':'Jonas Hanway','Samuel Johnson the Tea Lover':'Samuel Johnson',
 'Lu Tong\'s Seven Bowls':'Lu Tong','Bodhidharma\'s Tea Legend':'Bodhidharma',
 'Ginger Tea':'Ginger tea','Rose Tea':'Rose tea','Lemongrass Tea':'Cymbopogon',
 'Ginseng Tea':'Ginseng tea','Lady Grey':'Lady Grey (tea)','Irish Breakfast Tea':'Irish breakfast tea',
 'Tea-Leaf Reading':'Tasseography','Tea Pets':'Tea pet','The Matcha Chawan':'Chawan',
 'Jin Jun Mei':'Jin Jun Mei tea','Bai Mudan':'Bai Mudan tea','Baozhong':'Baozhong tea',
 'Builder\'s Tea':'Builder\'s tea','Kill-Green':'Fixation (tea)',
 'Podstakannik Glass Holders':'Podstakannik','Tea Tasters and Cupping':'Tea tasting',
 'Squash':'Squash (sport)','The Six Nations':'Six Nations Championship','The Masters':'Masters Tournament',
 'The Open Championship':'The Open Championship','The Women\'s World Cup':'FIFA Women\'s World Cup',
 'The Maracanã':'Maracanã Stadium','The NHL\'s Original Six':'Original Six',
 'The Amazon':'Amazon rainforest','The Murray':'Murray River','Shackleton\'s Endurance':'Endurance (1912 ship)',
 'The Invention of Calculus':'History of calculus','The Pocket Calculator':'Calculator',
 'Counting Rods':'Counting rods','Exponential Growth and the Chessboard':'Wheat and chessboard problem',
 'Cuneiform Math Tablets':'YBC 7289','The Poincaré Conjecture':'Poincaré conjecture',
 'Pi Approximations in History':'Approximations of π','The Bernoulli Family':'Bernoulli family',
 'Night by Elie Wiesel':'Elie Wiesel','The Bloomsbury Group':'Bloomsbury Group',
 'Reggae and Bob Marley':'Bob Marley','Ragtime and Scott Joplin':'Scott Joplin',
 'Gregorian Chant':'Gregorian chant','The Tabla':'Tabla','Jim Henson and the Muppets':'Jim Henson',
 'Dune the Novel':'Dune (novel)',
 'Queen':'Queen (band)','Prince':'Prince (musician)','Salsa':'Salsa music','Bluegrass':'Bluegrass music',
 'Gunpowder':'Gunpowder tea','Golden Monkey':'Golden monkey tea','Earl Grey':'Earl Grey tea',
 'Heavy Metal':'Heavy metal music','The Kora':'Kora (instrument)','The Koto':'Koto (instrument)',
 'The Ukulele':'Ukulele','The Compact Disc':'Compact disc','The Walkman':'Walkman',
 'Thriller the Album':'Thriller (album)','The Nutcracker':'The Nutcracker','Handel\'s Messiah':'Messiah (Handel)',
 'K-Pop and BTS':'BTS','Oasis and Britpop':'Oasis (band)','Afrobeat and Fela Kuti':'Fela Kuti',
 'The Marvel Cinematic Universe':'Marvel Cinematic Universe','The Lumière Brothers':'Lumière brothers',
 'Harry Potter on Film':'Harry Potter (film series)','Superman on Film':'Superman in film',
 'Spider-Man on Film':'Spider-Man in film','Star Trek on Film':'Star Trek (film franchise)',
 'The MacGuffin':'MacGuffin','Foley Sound':'Foley (filmmaking)','Green Screens':'Chroma key',
 'Hokusai\'s Great Wave':'The Great Wave off Kanagawa','The Moai of Easter Island':'Moai',
 'Venus Flytraps':'Venus flytrap','Hot Air Balloons':'Hot air balloon',
 'Haiku and Bashō':'Matsuo Bashō','Edward Lear\'s Nonsense':'Edward Lear',
 'Shakespeare\'s Sonnets':'Shakespeare\'s sonnets','The Twelve Days of Christmas':'The Twelve Days of Christmas (song)',
};
// Reuse the researched subject index to find concrete names stated in a sentence.
// Word boundaries prevent, for example, a photo of a tit being matched to "title".
const subjectIndex = new Map();
for (const [title, page] of Object.entries(pages)) {
  if (!page?.file || !fileInfo[page.file]?.u || reject.test(page.file)) continue;
  const phrase = simplify(title.replace(/\s*\([^)]*\)$/, ''));
  if (phrase.length < 5 || /^\d|^(?:the|a|an|what|who|which|every|first|second|third|work|works|novel|song|album|film|year|years|number|series|unknown|english)$/.test(phrase)) continue;
  const key = phrase.split(' ')[0];
  const list = subjectIndex.get(key) || [];
  list.push({ title, phrase });
  subjectIndex.set(key, list);
}
function statedSubjects(sentence) {
  const text = ' ' + simplify(sentence) + ' ';
  const matches = new Map();
  for (const word of new Set(text.trim().split(' '))) {
    for (const entry of subjectIndex.get(word) || []) {
      if (text.includes(' ' + entry.phrase + ' ')) matches.set(entry.phrase, entry);
    }
  }
  return [...matches.values()].sort((a, b) => b.phrase.length - a.phrase.length).slice(0, 5);
}
function sentenceSubjects(topic,fact) {
 const entries=[];
 const put=(title,kind='subject',context='')=>{
  if(title?.length>2 && title.length<160) entries.push({title:cleanTitle(title),kind,context});
 };
 const sentence=fact.f;
 for (const title of remainingSubjects[fact.id]?.titles || []) put(title, /^The noun /.test(sentence) ? 'definition-reference' : 'detail', topic.name);
 // These flags were in use during the fixture years. Keep historical teams
 // explicit: the 1960 Taiwan fixture uses the Republic of China flag.
 const fixtureFlags = {
  'sports.winter-soccer-47.2': 'Flag of the Republic of China',
  'sports.winter-soccer-69.2': 'Flag of Burkina Faso',
  'sports.winter-soccer-83.1': 'Flag of Mauritius',
  'sports.winter-soccer-83.2': 'Flag of Mauritius',
  'sports.winter-soccer-83.5': 'Flag of Mauritius',
  'sports.winter-soccer-83.6': 'Flag of Mauritius',
 };
 if (fixtureFlags[fact.id]) put(fixtureFlags[fact.id], 'flag-reference');
 const reviewedSubjects = {
  'classic.greek-monsters.1': 'Medusa', 'classic.greek-monsters.6': 'Minotaur',
  'classic.pirates.2': 'Jolly Roger', 'classic.pirates.3': 'Anne Bonny',
  'classic.dec-rewrite-12-03-5.1': 'Steelyard balance',
  'classic.dec-rewrite-12-03-5.6': 'Groma (surveying)',
  'classic.jaharborparts.1': 'Breakwater (structure)',
  'classic.jaharborparts.5': 'Caisson (water transport)',
  'classic.jaharborparts.6': 'Dolphin (structure)',
  'study.2026-12-23.4': 'Strike plate',
  'music.hip-hop.2': 'DJ Kool Herc', 'music.hip-hop.3': 'The Sugarhill Gang',
  'music.hip-hop.6': 'DJ Kool Herc',
  'music.motown.3': 'The Supremes', 'music.motown.5': 'Hitsville U.S.A.',
  'music.motown.6': 'The Funk Brothers',
  'music.grand-ole-opry.4': 'Ryman Auditorium',
  'music.glastonbury.2': 'Pyramid Stage',
  'music.heavy-metal.4': 'Eddie (Iron Maiden)',
  'music.musical-scales.1': 'Major scale', 'music.musical-scales.2': 'Pentatonic scale',
  'music.musical-scales.3': 'Chromatic scale', 'music.musical-scales.4': 'Solfège',
  'music.musical-scales.6': 'C major',
  'music.sun-records.6': 'Rocket 88',
  'music.cumbia.5': 'Selena', 'music.cumbia.6': 'Peruvian cumbia',
  'music.calypso.3': 'Harry Belafonte', 'music.calypso.6': 'Soca music',
  'music.national-anthems.1': 'Wilhelmus', 'music.national-anthems.2': 'Marcha Real',
  'music.national-anthems.3': 'Kimigayo', 'music.national-anthems.6': 'God Save the King',
  'music.clarinet.2': 'Ligature (instrument)', 'music.clarinet.6': 'Chalumeau register',
  'music.throat-singing.4': 'Inuit throat singing', 'music.throat-singing.6': 'Kargyraa',
  'music.mariachi.3': 'Guitarrón mexicano', 'music.mariachi.5': 'Plaza Garibaldi',
  'music.vienna-new-year.5': 'The Blue Danube',
  'music.carillons.4': 'Tsar Bell', 'music.carillons.5': 'Liberty Bell',
  'music.japluckedstrings.3': 'Oud', 'music.jaorchestralroles.1': 'Conducting',
  'music.jaorchestralroles.5': 'Principal (music)',
  'music.jabeattools.1': 'Sampler (musical instrument)',
  'music.jabeattools.3': 'Music sequencer', 'music.jabeattools.5': 'Vocoder',
  'music.jabeattools.6': 'Ring modulation',
  'music.jafightmusic.1': '1812 Overture', 'music.jafightmusic.3': 'The Planets',
  'music.jamusicsymbols.1': 'Staccato', 'music.jamusicsymbols.2': 'Tenuto',
  'music.jamusicsymbols.3': 'Accent (music)', 'music.jamusicsymbols.5': 'Slur (music)',
  'music.jamsoundcarriers.4': '8-track cartridge',
  'study.2026-11-26.1': 'Moonwalk (dance)',
  'study.2026-11-26.4': 'Tap dance', 'study.2026-11-26.6': '6-step',
  'study.2026-12-09.5': 'Habanera (music)',
  'literature.peter-pan.2': 'Tinker Bell', 'literature.peter-pan.3': 'Captain Hook',
  'literature.king-lear.6': 'The History of King Lear',
  'literature.peter-pan.4': 'Neverland', 'literature.peter-pan.5': 'Captain Hook',
  'literature.pygmalion.3': 'Pygmalion (play)', 'literature.pygmalion.4': 'My Fair Lady',
  'literature.pygmalion.5': 'Pygmalion (mythology)', 'literature.pygmalion.6': 'George Bernard Shaw',
  'literature.gothic-fiction.1': 'The Castle of Otranto',
  'literature.gothic-fiction.4': 'The Mysteries of Udolpho',
  'literature.magic-realism.6': 'Like Water for Chocolate (novel)',
  'literature.modernism.1': 'Ulysses (novel)', 'literature.modernism.3': 'The Waste Land',
  'literature.zhivago.2': 'Doctor Zhivago (novel)', 'literature.zhivago.6': 'Doctor Zhivago (novel)',
  'literature.tintin.1': 'The Adventures of Tintin', 'literature.tintin.3': 'Tintin (character)',
  'literature.tintin.4': 'Snowy (character)', 'literature.tintin.6': 'Explorers on the Moon',
  'literature.bloomsbury.1': 'Bloomsbury Group', 'literature.bloomsbury.3': 'John Maynard Keynes',
  'literature.harlem-renaissance.6': 'Cotton Club',
  'literature.nobel-literature.6': 'Swedish Academy',
  'literature.booker-prize.1': 'Booker Prize', 'literature.booker-prize.4': 'Life of Pi',
  'literature.booker-prize.5': 'International Booker Prize', 'literature.booker-prize.6': 'Booker Prize',
  'literature.first-lines.1': 'Moby-Dick', 'literature.first-lines.2': 'Nineteen Eighty-Four',
  'literature.first-lines.3': 'Pride and Prejudice', 'literature.first-lines.4': 'A Tale of Two Cities',
  'literature.first-lines.5': 'Anna Karenina', 'literature.first-lines.6': 'The Hobbit',
  'literature.pulitzer.2': 'Pulitzer Prize', 'literature.pulitzer.3': 'Pulitzer Prize',
  'literature.pulitzer.4': 'Kendrick Lamar',
  'literature.unfinished-novels.1': 'The Mystery of Edwin Drood',
  'literature.unfinished-novels.2': 'The Castle (novel)',
  'literature.unfinished-novels.4': 'Sanditon', 'literature.unfinished-novels.5': 'The Last Tycoon',
  'literature.jadystopiabooks.4': 'We (novel)',
  'literature.jatitlesplaces.4': 'Cold Mountain (novel)',
  'literature.jafairyroles.4': 'The Twelve Dancing Princesses',
  'literature.jabookframes.2': 'The Decameron',
  'literature.jagraphiclit.1': 'Persepolis (comics)', 'literature.jagraphiclit.2': 'Fun Home',
  'literature.jagraphiclit.3': 'American Born Chinese', 'literature.jagraphiclit.4': 'The Arrival (graphic novel)',
  'literature.jagraphiclit.5': 'Nimona',
  'literature.janovelprofessions.4': 'Still Alice (novel)',
  'literature.janovelprofessions.5': 'The Prime of Miss Jean Brodie (novel)',
  'literature.jajourneysregions.1': 'A Walk in the Woods',
  'literature.jajourneysregions.5': 'Tracks (Davidson book)',
  'study.2026-11-07.4': "His Majesty's Dragon", 'study.2026-11-27.2': 'War Horse (novel)',
  'study.2026-12-20.2': 'Gotham City', 'study.2026-12-20.3': 'Ankh-Morpork',
  'study.2026-12-20.5': 'The Lies of Locke Lamora',
  'study.2026-12-30.2': 'The Voyage of the Narwhal',
 };
 if (reviewedSubjects[fact.id]) put(reviewedSubjects[fact.id]);
 if (topic.key === 'literature.twelve-days') put('The Twelve Days of Christmas (song)', 'detail');
 // Use the full mathematical/scientific term rather than an ambiguous short
 // answer ("mode", "selection", "Ida") or a broad lesson heading.
 const preciseSubjects = topic.cat === 'math' ? [
  [/\bJohn Nash\b/, 'John Forbes Nash Jr.'],
  [/\bgeometric distribution\b/i, 'Geometric distribution'],
  [/\blinear function\b/i, 'Linear function'],
  [/\barithmetic mean\b/i, 'Arithmetic mean'],
  [/\b(?:the |is the )range\b/i, 'Range (statistics)'],
  [/\binduction\b/i, 'Mathematical induction'],
  [/\bcounterexample\b/i, 'Counterexample'],
  [/\bproof by exhaustion\b/i, 'Proof by exhaustion'],
  [/\boctahedron\b/i, 'Octahedron'],
  [/\bproper subset\b/i, 'Subset'],
  [/\bternary system\b/i, 'Ternary numeral system'],
  [/\bbinary system\b/i, 'Binary number'],
  [/\bcombination (?:selects|select)|a combination,/i, 'Combination'],
  [/\bimaginary|i squared\b/i, 'Imaginary number'],
  [/\bscalar\b/i, 'Scalar (mathematics)'],
  [/\bvector is drawn\b/i, 'Euclidean vector'],
  [/\bdeterminant\b/i, 'Determinant'],
  [/\bmatrix multiplication\b/i, 'Matrix multiplication'],
  [/\bJames Webb\b/i, 'James Webb Space Telescope'],
  [/\bdecibels\b/i, 'Decibel'],
  [/\bStar brightness\b/i, 'Apparent magnitude'],
  [/\bduodecimal\b/i, 'Duodecimal'],
  [/\bhyperbolic crochet\b/i, 'Mathematics and fiber arts'],
  [/\bShapley\b/, 'Lloyd Shapley'],
  [/\bsymbol.*greater than\b/i, 'Greater-than sign'],
  [/\bPerelman\b/, 'Grigori Perelman'],
  [/\bZhang\b/, 'Yitang Zhang'],
  [/\bselection sort\b/i, 'Selection sort'],
  [/\bChebyshev distance\b/i, 'Chebyshev distance'],
  [/\bbarycentric coordinate/i, 'Barycentric coordinate system'],
  [/\bpronic number\b/i, 'Pronic number'],
  [/\bHarshad number\b/i, 'Harshad number'],
  [/\bmultiset\b/i, 'Multiset'],
  [/\bcontrapositive|contraposition\b/i, 'Contraposition'],
  [/\bproof by cases\b/i, 'Proof by exhaustion'],
  [/\bextremal principle\b/i, 'Extremal principle'],
  [/\bequal sets\b/i, 'Set (mathematics)'],
  [/\boctal\b/i, 'Octal'],
  [/\bfactoring|common factor\b/i, 'Factorization'],
  [/\bISO week date\b/i, 'ISO week date'],
  [/\bline graph connects\b/i, 'Line chart'],
  [/\bmode identifies\b/i, 'Mode (statistics)'],
  [/\bconstraint specifies\b/i, 'Constraint (mathematics)'],
  [/\bvector has\b/i, 'Euclidean vector'],
  [/\bNavier.Stokes\b/i, 'Navier–Stokes equations'],
  [/\bhalting problem\b/i, 'Halting problem'],
  [/\bfactorial\b/i, 'Factorial'],
  [/\bcombination, order\b/i, 'Combination'],
  [/\bfinger segments\b/i, 'Finger-counting'],
  [/\bMadhava of Sangamagrama\b/, 'Madhava of Sangamagrama'],
  [/\bsexagesimal\b/i, 'Sexagesimal'],
  [/\bKaprekar|6174\b/i, "Kaprekar's routine"],
  [/\bTelstar ball\b/i, 'Adidas Telstar'],
  [/\b37%|secretary problem\b/i, 'Secretary problem'],
  [/\bsoap films\b/i, "Plateau's laws"],
 ] : topic.cat === 'science' ? [
  [/\bCeres\b/, 'Ceres (dwarf planet)'],
  [/\bVesta\b/, '4 Vesta'],
  [/\bNeanderthals\b/, 'Neanderthal'],
  [/\bcatalyst\b/i, 'Catalysis'],
  [/\bDNA uses\b/, 'DNA'],
  [/\bCelera\b/, 'Celera Corporation'],
  [/\bSmell contributes\b/i, 'Olfaction'],
  [/\bdiaphragm\b/i, 'Thoracic diaphragm'],
  [/\bnucleus houses\b/i, 'Cell nucleus'],
  [/\btension pulls\b/i, 'Tension (physics)'],
  [/\bproducer makes\b/i, 'Primary production'],
  [/\bprocess of deposition\b/i, 'Deposition (phase transition)'],
  [/\bpenitente\b/i, 'Penitente (snow formation)'],
  [/\bmutualism\b/i, 'Mutualism (biology)'],
  [/\bhooked bill\b/i, 'Bird of prey'],
  [/\bIda\b.*\bDactyl\b/, '243 Ida'],
  [/\bcaddisfly larva\b/i, 'Caddisfly'],
  [/\bmasking crab\b/i, 'Decorator crab'],
 ] : [];
 for (const [pattern, title] of preciseSubjects) if (pattern.test(sentence)) put(title);
 if (topic.key === 'science.mri') put('Magnetic resonance imaging');
 const namedSubject = sentence.match(/^([\p{Lu}][\p{L}’'-]+(?: [\p{Lu}][\p{L}’'-]+){0,3})\b/u)?.[1];
 if (aliases[topic.name]) put(aliases[topic.name]);
 if (topic.cat === 'classic' && /-element-/.test(topic.id)) put(topic.name + ' (element)');
 if (topic.cat === 'classic' && / created the Tate work /.test(sentence)) {
  const artist = sentence.split(' created the Tate work ')[0];
  const identities = {
   'Wou-ki Zao': 'Zao Wou-Ki', 'Richard Smith': 'Richard Smith (English painter)',
   'Tim Scott': 'Tim Scott (sculptor)', 'John Aldridge': 'John Aldridge (artist)',
   'Sir David Low': 'David Low (cartoonist)', 'Mark Boyle': 'Mark Boyle (artist)',
   'Miroslaw Balka': 'Mirosław Bałka',
  };
  if (identities[artist]) put(identities[artist], 'detail');
 }
 if (/^Who\b/.test(fact.q) && acceptedAnswer(fact.a)) put(fact.a);
 if(topic.id?.startsWith('dec-rewrite-math-')) {
  const scene=topic.name.split(' at the ').at(-1);
  put(mathScenes[scene]||scene,'scenario',scene);
  if(/box|container|bin/.test(sentence))put('Cardboard box','scenario',scene);
  if(/map|route|network|graph/.test(sentence))put(mathScenes[scene]||scene,'scenario',scene);
  return entries;
 }
 if(topic.cat==='tea') {
  if (/\bHawkhurst Gang\b/.test(sentence)) put('Hawkhurst Gang');
  const tea=topic.id?.startsWith('dec-rewrite-tea-')?topic.name.split(' · ').at(-1):null;
  if(tea) put(aliases[tea]||tea,'subject');
  for(const [rx,title] of [
   [/bamboo whisk/,'Chasen'],[/teapot/,'Teapot'],[/infuser basket/,'Infuser'],
   [/fine sieve|fine strainer/,'Sieve'],[/chashaku/,'Chashaku'],[/kitchen scale/,'Weighing scale'],
   [/tea leaves|leaf grade/,'Tea processing'],[/opaque container|airtight container/,'Tea caddy'],
   [/tea cream|clarity|tasting/,'Tea tasting'],[/foam/,'Matcha'],[/lot separation/,'Tea processing'],
  ]) if(rx.test(sentence))put(title,'detail');
 }
 const mammal=sentence.match(/scientific name ([A-Z][a-z]+ [a-z]+)/);
 if(mammal){
   put(mammal[1]);put(fact.a);
   const countries = sentence.match(/is found in (.+?),? and has the scientific name/);
   if (countries) for (const country of countries[1].split(/, | and /)) put(country, 'range-reference', fact.a);
   return entries;
 }
 const film=sentence.match(/^The film (.+?) (?:won|earned|was|by)/);
 const quoted=[...sentence.matchAll(/[“"]([^”"]+)[”"]/g)].map(x=>x[1]);
 if(topic.cat==='movies') {
  const ceremony = sentence.match(/at the (\d{4}) ceremony/);
  if (ceremony && /^The film /.test(sentence)) {
    for (const year of [Number(ceremony[1]) - 1, Number(ceremony[1]) - 2, Number(ceremony[1])]) put(fact.a + ` (${year} film)`);
  }
  if (!topic.id?.startsWith('dec-rewrite-') && /^\d{4}$/.test(topic.facts?.[0].a)) {
    put(topic.name+' ('+topic.facts[0].a+' film)');
  }
  if(/Which film|Which animated film/.test(fact.q)){ put(fact.a+' (film)');put(fact.a); }
  else if(acceptedAnswer(fact.a)&&/Who |Which .*?(?:director|actor|actress|composer)/i.test(fact.q))put(fact.a);
  for(const title of [...quoted,...(film?[film[1]]:[])])put(title+' (film)');
 }
 if(topic.cat==='classic'&&/Tate work/.test(sentence)) {
  put(fact.a);
  for(const title of quoted)put(title+' (painting)');
 }
 if(topic.cat==='literature'&&/^The work /.test(sentence)) {
  const author=sentence.match(/by (.+?) was published/);
  if(author)put(author[1],'detail');
  put(fact.a+' (novel)');put(fact.a);
 }
 if (topic.cat==='literature' && !topic.id?.startsWith('dec-rewrite-')) {
  const author = topic.facts?.map(f=>f.f.match(/(?:was )?written by (.+?)\.$/)).find(Boolean);
  if(author) put(author[1],'detail');
 }
 if(topic.cat==='sports'&&/won Olympic gold/.test(sentence))put(fact.a);
 if (topic.cat === 'sports') {
  const sportsSubjects = {
   'wimbledon.1':'Wimbledon Championships', 'nba-finals.2':'NBA Finals',
   'nba-finals.3':"Larry O'Brien Championship Trophy", 'nba-finals.6':'Magic Johnson',
   'skiing.2':'Slalom skiing', 'skiing.4':'T-bar lift',
   'boston-marathon.3':'Heartbreak Hill (Boston Marathon)',
   'paralympics.1':'Paralympic Games', 'paralympics.3':'Stoke Mandeville Games',
   'paralympics.4':'Ludwig Guttmann', 'paralympics.6':'Goalball',
   'womens-world-cup.1':"1991 FIFA Women's World Cup", 'womens-world-cup.3':"United States women's national soccer team", 'womens-world-cup.6':'Marta (footballer)',
   'canoe-kayak.3':'Canoe slalom', 'canoe-kayak.5':'Kayak roll', 'canoe-kayak.6':'Canoe slalom',
   'seven-summits.1':'Seven Summits', 'shot-discus.3':'Discobolus',
   'shot-discus.4':'Discus throw', 'shot-discus.5':'Discus throw', 'steeplechase.2':'Steeplechase (horse racing)',
   'nfl-draft.1':'NFL draft', 'nfl-draft.2':'College football', 'nfl-draft.3':'Mr. Irrelevant',
   'nfl-draft.5':'1936 NFL draft', 'nfl-draft.6':'NFL Scouting Combine',
   'original-six.1':'Original Six', 'original-six.2':'Montreal Canadiens',
   'original-six.3':'Montreal Canadiens', 'original-six.5':'Original Six', 'original-six.6':'New York Rangers',
   'thanksgiving-football.2':'Dallas Cowboys', 'thanksgiving-football.6':'NFL on Thanksgiving Day',
   'derbies.1':'Old Firm', 'derbies.4':'Superclásico', 'derbies.5':'Merseyside derby',
   'olympic-rings.1':'Olympic symbols', 'olympic-rings.2':'Olympic symbols', 'olympic-rings.4':'Olympic motto',
   'naismith-rules.2':'History of basketball', 'naismith-rules.4':'James Naismith', 'photo-finishes.1':'Photo finish',
   'jabasketroles.5':'Center (basketball)', 'jabaseballcalls.3':'Slider (pitch)', 'jabaseballcalls.5':'Split-finger fastball',
   'jafencingterms.1':'Lunge (fencing)', 'jafencingterms.2':'Parry (fencing)',
   'jafencingterms.3':'Riposte', 'jafencingterms.4':'Feint', 'jafencingterms.5':'Disengage', 'jafencingterms.6':'Flèche (fencing)',
   'jachesscaptures.1':'Rook (chess)', 'jachesscaptures.4':'Pawn (chess)', 'jasoccersignals.4':'Kick-off (association football)',
   'jacricketplayers.1':'Bowling (cricket)', 'jagymnastapparatus.6':'Vault (gymnastics)',
   'jacyclingraces.5':'Madison (cycling)', 'jacyclingraces.6':'Individual pursuit',
  };
  const subject = sportsSubjects[fact.id.replace(/^sports\./, '')];
  if (subject) put(subject, 'detail');
  if (fact.id === 'study.2026-11-05.6') put('Luge', 'detail');
  if (fact.id === 'study.2026-12-07.1') put('Par (score)', 'detail');
  if (fact.id === 'study.2026-12-07.6') put('Ippon', 'detail');
  if (fact.id === 'study.2026-12-17.6') put('Wildwater canoeing', 'detail');
 }
 if(topic.cat==='geography') {
  // Disambiguate short place names and use the actual feature named in the
  // sentence rather than a broad lesson title such as "Borders".
  const geographicSubjects = [
   [/\bMackenzie\b/, 'Mackenzie River'], [/\bIrrawaddy\b/, 'Irrawaddy River'],
   [/\bPo\b.*\b(?:Italy|river)\b/, 'Po (river)'],
   [/\bSognefjord\b/, 'Sognefjord'], [/\bSeven Sisters\b.*\bGeirangerfjord\b/, 'Seven Sisters Waterfall, Norway'],
   [/\bOld Man of Storr\b/, 'The Storr'], [/\bFairy Pools\b/, 'Fairy Pools'],
   [/\bCuillin\b/, 'Cuillin'], [/\bIsle of Skye\b/, 'Isle of Skye'],
   [/\bTasmania\b/, 'Tasmania'], [/\bHobart\b/, 'Hobart'], [/\bK2\b/, 'K2 (mountain)'],
   [/\bWagah\b/, 'Wagah border ceremony'], [/\bBaarle\b/, 'Baarle-Nassau'],
   [/\bCorinth Canal\b/, 'Corinth Canal'], [/\bIsthmus of Panama\b/, 'Panama Canal'],
   [/\bLake Assal\b/, 'Lake Assal (Djibouti)'], [/\bDanakil Depression\b/, 'Danakil Depression'],
   [/\bLongyearbyen\b/, 'Longyearbyen'], [/\bLiechtenstein\b/, 'Liechtenstein'],
   [/\bCzechoslovakia\b/, 'Dissolution of Czechoslovakia'], [/\bUnited Arab Republic\b/, 'United Arab Republic'],
   [/\bPrussia\b/, 'Prussia'], [/\bSardis and the Lydian Tumuli\b/, 'Sardis'],
   [/\bSebastia\b/, 'Sebastia, Nablus'], [/Tak’alik Ab’aj/, 'Takalik Abaj'],
   [/\bJodensavanne\b/, 'Jodensavanne'], [/\bHebron\/Al-Khalil Old Town\b/, 'Old City of Hebron'],
   [/\bChurch of the Nativity\b/, 'Church of the Nativity'], [/\bAt-Turaif District\b/, 'At-Turaif District'],
   [/\bNyamata, Murambi, Gisozi and Bisesero\b/, 'Nyamata Genocide Memorial'],
   [/\bArchaeological Site of Ani\b/, 'Ani'], [/\bGola-Tiwai Complex\b/, 'Tiwai Island'],
   [/Uruq Bani Ma’arid/, "'Uruq Bani Ma'arid"], [/\bShiretoko\b/, 'Shiretoko Peninsula'],
   [/Çatalhöyük/, 'Çatalhöyük'], [/K’gari/, "K'gari"],
   [/\bOld town of Kuldīga\b/, 'Kuldīga'], [/\bHistoric City of Yazd\b/, 'Yazd'],
   [/\bWadi Rum Protected Area\b/, 'Wadi Rum'], [/\bHanseatic Town of Visby\b/, 'Visby'],
   [/\bCoro and its Port\b/, 'Coro, Venezuela'],
  ];
  for (const [pattern, title] of geographicSubjects) if (pattern.test(sentence)) put(title, 'detail');
  const located = sentence.match(/^(.+?) (?:is|lies) in (?:the )?(.+?)(?:, an administrative area| administrative area) of (.+?)\.$/);
  if (located) {
    put(located[1] + ', ' + located[2]);
    put((located[1] + ', ' + located[2]).normalize('NFKD').replace(/\p{M}/gu, ''));
    put(located[1] + ', ' + located[3]);
  }
  for(const title of quoted)put(title);
  const capital=sentence.match(/^(.+?) serves as the capital of (.+?)\.$/);
  if(capital){put(capital[1]+', '+capital[2]);put(capital[1]);}
 }
 if(topic.cat==='music') {
  const recordingTitles = {
    "That's What I Like": "That's What I Like (Bruno Mars song)",
    'Really Love': "Really Love (D'Angelo song)",
    'Miss Independent': 'Miss Independent (Ne-Yo song)',
    'This Land': 'This Land (Gary Clark Jr. song)',
    'Run': 'Run (Foo Fighters song)',
    "Ain't It Fun": "Ain't It Fun (Paramore song)",
    'Lonely Boy': 'Lonely Boy (The Black Keys song)',
  };
  const workName = quoted[0];
  if (/ won the Grammy/.test(sentence) && recordingTitles[workName]) put(recordingTitles[workName]);
  const artist=sentence.match(/” by (.+?) won the Grammy/);
  if(artist) {
    const named = {'Solange':'Solange Knowles','Seal':'Seal (musician)','Fantasia':'Fantasia (singer)','Joe':'Joe (singer)', 'Natalie':'Natalie Alvarado', 'Regard':'Regard (DJ)', 'Drake':'Drake (musician)', 'Future':'Future (rapper)', 'Toto':'Toto (band)', 'Common':'Common (rapper)', 'Beck':'Beck', 'TLC':'TLC (group)'};
    put(named[artist[1]] || artist[1], 'detail');
    // Only split reviewed artist credits. Generic punctuation splitting would
    // break actual group names such as Earth, Wind & Fire.
    const collaborators = {
      'Beyoncé Featuring Jay Z': ['Beyoncé', 'Jay-Z'],
      'Daft Punk Featuring Pharrell Williams & Nile Rodgers': ['Daft Punk', 'Pharrell Williams', 'Nile Rodgers'],
      'Yo-Yo Ma, Stuart Duncan, Edgar Meyer & Chris Thile': ['Yo-Yo Ma', 'Stuart Duncan', 'Edgar Meyer', 'Chris Thile'],
      'Macklemore & Ryan Lewis Featuring Wanz': ['Macklemore & Ryan Lewis', 'Wanz'],
      'Jay-Z & Kanye West': ['Jay-Z', 'Kanye West'],
      'Lady Gaga & Bradley Cooper': ['Lady Gaga', 'Bradley Cooper'],
      'Common & John Legend': ['Common (rapper)', 'John Legend'],
      'Randy Brecker, Wlodek Pawlik Trio & Kalisz Philharmonic': ['Randy Brecker', 'Włodek Pawlik'],
      'Zappa Plays Zappa Featuring Steve Vai & Napoleon Murphy Brock': ['Zappa Plays Zappa', 'Steve Vai', 'Napoleon Murphy Brock'],
      'Asleep At The Wheel Featuring Béla Fleck & Johnny Gimble': ['Asleep at the Wheel', 'Béla Fleck', 'Johnny Gimble'],
      'Santana Featuring Rob Thomas': ['Santana (band)', 'Rob Thomas (musician)'],
      'Bob Seger & The Silver Bullet Band': ['Bob Seger'],
      'The Sesame Street Muppets': ['Sesame Street characters'],
    };
    for (const performer of collaborators[artist[1]] || []) put(performer, 'detail');
  }
  if (/(?:winter|archive)-track-/.test(topic.id)) {
    const named = {'Solange':'Solange Knowles','Seal':'Seal (musician)','Fantasia':'Fantasia (singer)','Joe':'Joe (singer)', 'Natalie':'Natalie Alvarado', 'Regard':'Regard (DJ)', 'Drake':'Drake (musician)', 'Future':'Future (rapper)'};
    put(named[topic.facts[0].a] || topic.facts[0].a, 'detail');
  }
  for(const title of quoted){put(title+' (album)');put(title+' (song)');}
 }
 if(topic.cat==='words') {
  const noun=sentence.match(/^The noun (.+?) means (.*)\.$/);
  if(noun){
    put(noun[1]);
    if (noun[1] === 'cardigan' && /\bcorgi\b/.test(noun[2])) put('Cardigan Welsh Corgi', 'definition-reference', noun[1]);
    if (noun[1] === 'bullterrier' && /\bterrier\b/.test(noun[2])) put('Bull Terrier', 'definition-reference', noun[1]);
    if (noun[1] === 'corgi' && /\bWelsh\b/.test(noun[2])) put('Welsh Corgi', 'definition-reference', noun[1]);
    const definitions = {
      acanthopterygian: 'Acanthopterygii', agnathan: 'Agnatha', azeri: 'Azerbaijan',
      aculeus: 'Thorns, spines, and prickles', acumen: 'Leaf shape', arcdegree: 'Degree (angle)',
      abvolt: 'Volt', anna: 'Indian anna', arroba: 'Arroba', baisa: 'Omani rial',
      armamentarium: 'Surgical instrument', addressograph: 'Addressograph',
      aerodrome: 'Aerodrome', aertex: 'Aertex', afterburner: 'Afterburner',
      barnful: 'Barn', barrowful: 'Wheelbarrow', basinful: 'Bowl', boatload: 'Cargo ship',
      bottleful: 'Bottle', bowlful: 'Bowl', boxful: 'Box', bucketful: 'Bucket', busload: 'Bus',
      canful: 'Tin can', capful: 'Bottle cap', carful: 'Car', cartload: 'Cart', cartonful: 'Carton',
      caseful: 'Packing case', caskful: 'Barrel', crateful: 'Crate', cupful: 'Cup',
    };
    if (definitions[noun[1].toLowerCase()]) put(definitions[noun[1].toLowerCase()], 'definition-reference', noun[1]);
    // Match the whole sense, so a measurement of wood (cordage) cannot receive
    // a rope photograph and a governing board cannot receive timber imagery.
    const concreteSenses = {
      'aquatic|a plant that lives in or on water': 'Aquatic plant',
      'banquet|a ceremonial dinner party for many people': 'Banquet',
      'bibliotheca|a collection of books': 'Book collection',
      'alcazar|any of various Spanish fortresses or palaces built by the Moors': 'Alcázar',
      'alehouse|a tavern where ale is sold': 'Pub',
      'allopatry|the occurrence of related organisms in separate geographical areas with no overlap': 'Allopatric speciation',
      'board|a committee having supervisory powers': 'Board of directors',
      'bookfair|fair organized by publishers or booksellers to promote the sale of books': 'Book fair',
      'anaglyph|moving or still pictures in contrasting colors that appear three-dimensional when superimposed': 'Anaglyph 3D',
      'cicero|a linear unit of the size of type slightly larger than an em': 'Cicero (typography)',
      'anemography|recording anemometrical measurements': 'Anemometer',
      'anemometry|measuring wind speed and direction': 'Anemometer',
      'angioplasty|an operation to repair a damaged blood vessel or unblock a coronary artery': 'Angioplasty',
      'bosk|a small wooded area': 'Grove (nature)',
      'bottler|a manufacturer that makes and bottles beverages': 'Bottling line',
      'angiogram|an X-ray representation of blood vessels made after the injection of a radiopaque substance': 'Angiography',
      'cordage|the amount of wood in an area as measured in cords': 'Cord (unit)',
      'cran|a capacity unit used for measuring fresh herring': 'Cran (unit)',
      'armour|a military unit consisting of armored fighting vehicles': 'Armoured formation',
    };
    const concrete = concreteSenses[noun[1].toLowerCase() + '|' + noun[2]];
    if (concrete) put(concrete, 'definition-reference', noun[1]);
    const sense = (nounSenses.get(noun[1].toLowerCase()) || []).find(sense => sense.definition === noun[2].toLowerCase());
    for (const synonym of sense?.synonyms || []) if (synonym.toLowerCase() !== noun[1].toLowerCase()) put(synonym, 'synonym');
    put(noun[1]+' (architecture)');
  }
  const pronounced=sentence.match(/the word [“"]([^”"]+)/);
  if(pronounced)put(pronounced[1],'language',pronounced[1]);
  if (!pronounced && !noun && acceptedAnswer(fact.a)) put(fact.a);
  if (/CMU’s US English pronunciation/.test(sentence)) {
    const word = sentence.match(/[“"]([^”"]+)[”"]/u)?.[1] || '';
    if (/number of syllables/.test(sentence)) put('Syllable', 'pronunciation-reference', word);
    else if (/syllable bearing the primary stress/.test(sentence)) put('Stress (linguistics)', 'pronunciation-reference', word);
    else {
      const example = sentence.match(/vowel in [“"]([^”"]+)/u)?.[1].replace(/[.!?]+$/, '');
      const vowels = { bet: 'Open-mid front unrounded vowel', sit: 'Near-close near-front unrounded vowel', see: 'Close front unrounded vowel',
        cup: 'Open-mid back unrounded vowel', cat: 'Near-open front unrounded vowel', father: 'Open back unrounded vowel',
        saw: 'Open-mid back rounded vowel', put: 'Near-close near-back rounded vowel', boot: 'Close back rounded vowel',
        bird: 'R-colored vowel', day: 'Diphthong', go: 'Diphthong', boy: 'Diphthong', cow: 'Diphthong' };
      if (vowels[example]) put(vowels[example], 'pronunciation-reference', word);
      put('IPA vowel chart with audio', 'pronunciation-reference', word);
    }
  }
 }
 if (topic.cat === 'math' && /^The Number \d+$/.test(topic.name)) {
   const operation = /doubled/.test(sentence) ? 'Multiplication' : /digits.*add/.test(sentence) ? 'Addition'
     : /squared/.test(sentence) ? 'Square number' : /factors/.test(sentence) ? 'Divisor' : /prime/.test(sentence) ? 'Prime number' : 'Natural number';
   put(operation, 'math-reference', topic.name.replace(/^The Number /, ''));
 }
 if (topic.cat === 'math') {
   const named = { union:'Union (set theory)', intersection:'Intersection (set theory)', subset:'Subset',
     complement:'Complement (set theory)', disjoint:'Disjoint sets', linear:'Linear function', quadratic:'Quadratic function',
     cubic:'Cubic function', exponential:'Exponential function', logarithmic:'Logarithm', sinusoidal:'Sine wave',
     bubble:'Bubble sort', selection:'Selection sort', insertion:'Insertion sort', merge:'Merge sort', quick:'Quicksort', heap:'Heapsort' };
   if (named[fact.a.toLowerCase()]) put(named[fact.a.toLowerCase()], 'math-reference', topic.name);
   if (/graph/.test(sentence) && /^[a-z]+$/.test(fact.a)) put(fact.a + ' graph', 'math-reference', topic.name);
   if (/proof|argument/.test(sentence) && /contradiction|contraposition|induction|direct/.test(fact.a)) {
     put(fact.a === 'direct' ? 'Direct proof' : fact.a === 'induction' ? 'Mathematical induction' : 'Proof by ' + fact.a, 'math-reference', topic.name);
   }
 }
 if(['science','math'].includes(topic.cat) && acceptedAnswer(fact.a) && !/^(?:every|the|its|their|it|a|an|to|by|from|of|not|yes|no)\b/i.test(fact.a)) {
  put(fact.a);
 }
 if(topic.cat==='classic'&&topic.name.startsWith('Earthquake near'))put('Seismometer','instrument');
 if(topic.cat==='classic'&&/-(?:planet)-/.test(topic.id)){
   put(topic.name);put(topic.name.replace(/ [b-z]$/,''),'detail');
   put('Orbit', 'orbit-reference', topic.name);
 }
 if (namedSubject?.includes(' ') && !/^(?:The|A|An|For|In|On|At|By|With|Some|Most|Many|Each|Every|One|Two|Three|Four|Five|Six|Seven|Today|Since|Because|Counting|Rounded|Unlike|When|Before|After|It|Its|They|Their|His|Her|Both|These|Those|This|That)\b/.test(namedSubject)
   && !/ing$/.test(namedSubject) && !(aliases[namedSubject] && aliases[namedSubject] !== namedSubject)) put(namedSubject, 'named-subject');
 return entries;
}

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
  for (const entry of sentenceSubjects(topic,fact)) {
    if (!candidates.some(c=>c.title===entry.title)) candidates.push({...entry,direct:true});
  }
  for (const entry of statedSubjects(fact.f)) {
    if (topic.cat === 'sports' && topic.name.includes(' vs. ')) continue;
    if (!candidates.some(c => c.title === entry.title)) candidates.push({ title: entry.title, direct: false, kind: 'stated' });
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
  if (['movies', 'music', 'literature', 'math', 'tea', 'sports', 'classic', 'geography'].includes(topic.cat)) {
    for (const entry of [...candidates]) {
      const variant = entry.title.replace(/\b(The|A|An|Of|In|On|And|To|For|From|With|By|At)\b/g, (word, offset) => offset ? word.toLowerCase() : word);
      addTitle(variant, entry.direct);
      const sentenceCase = entry.title.replace(/\b[A-Z][a-z]+\b/g, (word, offset) => offset ? word.toLowerCase() : word);
      addTitle(sentenceCase, entry.direct);
    }
  }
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
const gapIds = new Set(Object.values(read(cache, 'unresolved-card-photos')).map(row => row.id));
const networkCategory = process.argv.find(arg => arg.startsWith('--category='))?.slice('--category='.length);
const networkRows = (process.argv.includes('--gaps') ? topics.filter(row => gapIds.has(row.fact.id)) : topics)
  .filter(row => !networkCategory || row.topic.cat === networkCategory);
const lookedUp = [...new Set(networkRows.flatMap(row => row.candidates.map(c => c.title)))];
if (!offline) {
  const mediaTitles = new Set(topics.filter(row => ['movies', 'music', 'literature'].includes(row.topic.cat)).flatMap(row => row.candidates.map(c => c.title)));
  const pending = lookedUp.filter(title => !(title in pages) || (!pages[title] && mediaTitles.has(title) && process.argv.includes('--refresh-media')));
  console.log('Looking up lead pictures for', pending.length, 'article titles');
  await batches(pending, async batch => {
    const result = await wiki({ action: 'query', titles: batch.join('|'), redirects: 1,
      prop: 'pageimages|pageprops|pageterms', ppprop: 'disambiguation', wbptterms: 'description',
      piprop: 'name', pilicense: 'any', pilimit: 40 });
    if (!result) return;
    const alias = Object.fromEntries([...(result.normalized || []), ...(result.redirects || [])].map(item => [item.from, item.to]));
    const files = new Map(result.pages.filter(p => p.pageimage && !p.missing && p.pageprops?.disambiguation === undefined)
      .map(p => [p.title, { title: p.title, file: 'File:' + p.pageimage.replaceAll('_', ' '), description: p.terms?.description?.[0] || '' }]));
    for (const title of batch) {
      let resolved = title;
      for (let i = 0; i < 5 && alias[resolved]; i++) resolved = alias[resolved];
      pages[title] = files.get(resolved) || null;
    }
    write(cache, 'lead-pages-v2', pages);
  });
  write(cache, 'lead-pages-v2', pages);
  if (photographPass) {
    const galleries = read(cache, 'subject-galleries');
    const galleryTitles = [...new Set(networkRows.flatMap(row => row.candidates.slice(0, 2).map(({ title }) => title)))];
    const pendingGalleries = galleryTitles.filter(title => !(title in galleries)
      || (!galleries[title].length && process.argv.includes('--refresh-empty-galleries')));
    console.log('Looking up photo galleries for', pendingGalleries.length, 'subjects');
    await batches(pendingGalleries, async batch => {
      const result = await wiki({ action: 'query', titles: batch.join('|'), redirects: 1, prop: 'images', imlimit: 500 });
      if (!result) return;
      const alias = Object.fromEntries([...(result.normalized || []), ...(result.redirects || [])].map(item => [item.from, item.to]));
      const found = new Map(result.pages.map(page => [page.title, (page.images || []).map(image => image.title)
        .filter(file => /\.(?:jpe?g|png|webp|svg|gif)$/i.test(file) && !reject.test(file))]));
      for (const title of batch) {
        let resolved = title;
        for (let i = 0; i < 5 && alias[resolved]; i++) resolved = alias[resolved];
        galleries[title] = found.get(resolved) || [];
      }
      write(cache, 'subject-galleries', galleries);
    });
    write(cache, 'subject-galleries', galleries);
    for (const [title, files] of Object.entries(galleries)) articleFiles[title] = [...new Set([...(articleFiles[title] || []), ...files])];
  }
  const leadFiles = lookedUp.map(title => pages[title]?.file);
  const galleryFiles = photographPass ? lookedUp.flatMap(title => {
    const target = words(pages[title]?.title || title).filter(word => !['film', 'novel', 'song', 'album', 'biology', 'tea', 'ancient', 'national', 'football', 'team'].includes(word));
    const gallery = articleFiles[title] || [];
    const named = gallery.filter(file => {
      const filename = new Set(words(file));
      return target.length && target.every(word => filename.has(word));
    });
    // Inspect descriptions as well as filenames; "Animal cell NIH" is a micrograph
    // even though the article is called "Cell (biology)".
    return [...new Set([...named.slice(0, 8), ...gallery.slice(0, 12)])];
  }) : [];
  const files = [...new Set([...leadFiles, ...galleryFiles].filter(file => file && (!(file in fileInfo) || (!fileInfo[file] && process.argv.includes('--refresh-missing'))) && !reject.test(file)))];
  console.log('Checking credits for', files.length, 'pictures');
  const known = {};
  await batches(files, async batch => {
    const result = await wiki({ action: 'query', titles: batch.join('|'), prop: 'imageinfo',
      iiprop: 'url|mime|size|extmetadata', iiurlwidth: 480, iilimit: 1,
      iiextmetadatafilter: 'Artist|Credit|LicenseShortName|ImageDescription' });
    if (!result) return;
    const aliases = Object.fromEntries((result.normalized || []).map(item => [item.to, item.from]));
    for (const page of result.pages) {
      const ii = page.imageinfo?.[0];
      const fields = ii?.extmetadata;
      const d = clean(fields?.ImageDescription?.value || '');
      const a = clean(fields?.Artist?.value || '');
      const l = clean(fields?.LicenseShortName?.value || '');
      const acceptable = ii?.thumburl && (ii.mime === 'image/svg+xml' || (ii.width >= 120 && ii.height >= 80)) && /image\/(?:jpeg|webp|png|gif|svg)/.test(ii.mime)
        && !reject.test(page.title + ' ' + d);
      const asked = aliases[page.title] || page.title;
      known[asked] = acceptable ? { u: ii.thumburl, p: ii.descriptionurl, a, l, d } : null;
    }
    write(cache, 'lead-files-v1', { ...read(cache, 'lead-files-v1'), ...known });
  });
  write(cache, 'lead-files-v1', { ...read(cache, 'lead-files-v1'), ...known });
  Object.assign(fileInfo, known);
}

function relatedFile(title, topic, fact, target = {}, allowSourceCredit = false) {
  const lead = pages[title];
  const description = lead?.description || '';
  const literaryContext = topic.cat === 'literature' && new Set([
    'Harlem Renaissance', 'Modernism', 'Bloomsbury Group', 'John Maynard Keynes',
    'Cotton Club', 'Banned Books Week', 'Booker Prize', 'International Booker Prize',
    'Lost Generation', 'Twelve Days of Christmas (song)', 'The Twelve Days of Christmas (song)', 'The History of King Lear',
  ]).has(lead?.title);
  const namedSourcePerson = /\b(author|writer|novelist|poet|photographer)\b/i.test(description)
    && !/\b(novel|book|song|film|movie)\b/i.test(description)
    && (' ' + simplify(fact.f) + ' ').includes(' ' + simplify(label(lead?.title || title)) + ' ');
  const ceremony = topic.cat === 'movies' && /^Which film won the Oscar/.test(fact.q)
    ? Number(fact.q.match(/at the (\d{4}) ceremony/)?.[1]) : 0;
  if (ceremony && description) {
    if (!/\b(film|movie|documentary|short|musical)\b/i.test(description)) return null;
    const releaseYear = Number(description.match(/\b((?:18|19|20)\d{2})\b/)?.[1]);
    if (releaseYear && (releaseYear > ceremony || releaseYear < ceremony - 2)) return null;
  }
  if (topic.cat === 'literature' && /^The work /.test(fact.f) && description) {
    const author = fact.f.match(/ by (.+?) was published/)?.[1];
    const isBook = /\b(novel|book|novella|anthology|collection|memoir|story)\b/i.test(description);
    if (author && isBook && /\bby\b/i.test(description)
      && !words(description).includes(words(author).at(-1))) return null;
  }
  const teaStyle = topic.id?.startsWith('dec-rewrite-tea-') ? topic.name.split(' · ').at(-1) : topic.name;
  if (topic.cat === 'tea' && aliases[teaStyle] && title === teaStyle && aliases[teaStyle] !== title
    && /tea|Bai Mudan|Baihao Yinzhen/i.test(aliases[teaStyle]) && description && !/tea|beverage|drink/i.test(description)) return null;
  if (topic.cat === 'classic' && /-element-/.test(topic.id) && description && !/element|chemi|physic|periodic|atomic|atom|metal|metalloid|gas/i.test(description)) return null;
  if (topic.cat === 'classic' && /Tate work/.test(fact.f) && description
      && !/\b(?:artist|paint\w*|printmak\w*|sculpt\w*|photograph\w*|illustrat\w*|design\w*|engraver|architect|ceramic\w*|artwork|visual|drawing)\b/i.test(description)) return null;
  // Titles such as Chinatown and Sunlight also name places and natural phenomena.
  if (topic.cat === 'movies' && description && !namedSourcePerson && !/\b(film|cinema|television|actor|actress|director|character|theatre|movie|production|filmmak\w*|animation|animator|camera|cinematograph\w*|theatrical|festival|stage|playwright|composer|conductor|musician|producer|screenwriter)\b/i.test(description)) return null;
  if (topic.cat === 'literature' && description && !literaryContext && !/\b(novel\w*|book|poem|poetry|literary|literature|tragedy|comedy|drama\w*|legend\w*|fiction\w*|writer|author|poet\w*|play|tale\w*|story|stories|comic\w*|myth\w*|epic|series|character|journal|publication|publish\w*|playwright|fable\w*|folklore|philosopher|essayist|prize|award)\b/i.test(description)) return null;
  if (topic.cat === 'music' && description && !/\b(music\w*|compos\w*|sing\w*|vocalist|song\w*|single|track|album|band|ensemble|record\w*|instrument\w*|drum\w*|flute|violin|piano|guitar\w*|keyboard|lamellophone|idiophone|DJ|performing arts|sound|symphony|artist|rapper|produc\w*|conductor|poet|opera|dance|dancer|rhythm|jazz|blues|rock|pop|anthem|hymn|festival|saxoph\w*|trombone|orchestra|performer|chant|concert|hall|venue|amphitheat\w*|theat\w*|auditorium|abbess|polymath|synthesizer|company|label|phonograph|gramophone|cassette|audio|electronic\w*|technology|medium|format|disc|streaming|broadcast\w*|television|channel|radio)\b/i.test(description)) return null;
  if (topic.cat === 'words' && /^The noun /.test(fact.f) && description && target.kind !== 'definition-reference') {
    const meaning = fact.f.split(' means ')[1] || '';
    const headword = fact.f.match(/^The noun (.+?) means /)?.[1];
    const senses = nounSenses.get(headword?.toLowerCase()) || [];
    // A unique concrete WordNet sense and the exact same article title are
    // stronger evidence than an accidental shared word in a short description.
    // Polysemous terms such as "acumen" must still pass the sense comparison.
    const exactConcreteSense = senses.length === 1
      && ['05','06','08','13','17','20','27'].includes(senses[0].lexicalClass)
      && senses[0].definition === meaning.replace(/[.;]+$/, '').toLowerCase()
      && simplify(label(lead?.title || title)) === simplify(headword);
    const tokens = new Set(words(description));
    const shared = words(meaning).filter(word => tokens.has(word));
    if (/ · Animals(?: ·|$)/.test(topic.name)
      && /bacter|archae|virus|flowering plant|plant species/i.test(description)
      && !/bacter|archae|virus|plant|prokaryot|microorganism/i.test(meaning)) return null;
    const biologicalSense = / · Plants(?: ·|$)/.test(topic.name)
      ? /\b(?:plant|tree|shrub|grass|herb|fungus|fungi|family|genus|flower\w*|fruit|alga\w*)\b/i.test(description)
      : / · Animals(?: ·|$)/.test(topic.name)
      ? /\b(?:species|family|genus|mammals?|birds?|fish|fishes|animals?|insect\w*|reptiles?|parasites?|crustaceans?|rodents?|arthropods?|hyen\w*)\b/i.test(description) : false;
    if (!shared.length && !biologicalSense && !exactConcreteSense) return null;
  }
  const options = [...new Set([lead?.file,...(articleFiles[title]||[])].filter(Boolean))];
  const wanted = words((lead?.title || title).replace(/\s*\([^)]*\)$/, '')).filter(w=>!['film','novel','album','song','architecture','ancient','national','football','team'].includes(w));
  const original = words(title).filter(w => !['film','novel','album','song','architecture'].includes(w));
  const subjectText = words(fact.f);
  const candidates = options.filter(file=>{
    if (file === 'File:LearTate.jpg' && fact.id !== 'literature.king-lear.6' && !/\bTate\b/.test(fact.f)) return false;
    const image=fileInfo[file];
    if(!image?.u||!image.p||reject.test(file)||isGeneratedImageSource(image)||!/\.(?:jpe?g|png|webp|gif|svg)(?:\?|$)/i.test(image.u))return false;
    if (!image.a && !(allowSourceCredit && file === lead?.file)) return false;
    if (flagFile(file) && !((topic.cat === 'geography' && file === lead?.file
      && /\b(?:country|state|nation|kingdom|republic)\b/i.test(description)
      && !/\b(?:was|were|former|formed|split|before|until|dissolved)\b/i.test(fact.f))
      || ((target.kind === 'flag-reference' || /\bflag\b/i.test(fact.f)) && /\bflag\b/i.test(description) && file === lead?.file))) return false;
    // Embassies abroad and historical coins are incidental country-article
    // illustrations, not views of a country or its landlocked borders.
    if (topic.cat === 'geography') {
      const imageSubject = file + ' ' + (image.d || '');
      if (/\b(?:embassy|consulate)\b/i.test(imageSubject) && !/\b(?:embassy|consulate|diplomat)\b/i.test(fact.f)) return false;
      if (/\b(?:kronen|banknote|coins?|numismatic)\b/i.test(imageSubject)
        && !/\b(?:currency|franc|coin|banknote|dollar|pound|peso|rupee|euro)\b/i.test(fact.f)) return false;
    }
    if (/\b(?:mammal|mollusc|bird|insect|reptile|fish|amphibian|rodent|primate|carnivor|marsupial)\w*\b/i.test(description)
      && /kraken|illustration|painting|drawing|engraving|woodcut|lithograph/i.test(file)) return false;
    if(file===lead?.file)return true;
    const tokens=new Set(words(file+' '+(image.d||'')));
    return (wanted.length && wanted.every(w=>tokens.has(w))) || (original.length && original.every(word => tokens.has(word)));
  });
  candidates.sort((left,right)=>{
    const score=file=>{
      const text=new Set(words(file+' '+(fileInfo[file].d||'')));
      const relevance=subjectText.filter(w=>text.has(w)).length;
      return relevance*3-Math.log2(1+(photoUsage.get(fileInfo[file].p)||0))*6-(flagFile(file)?36:diagramFile(file)?12:0);
    };
    return score(right)-score(left);
  });
  if(candidates.length){
    const file=candidates[0];
    return { file,image:fileInfo[file],canonical:lead?.title||title,description };
  }
  return null;
}

function caption(file, canonical, direct, topic, description = '') {
  if (captions[file]) return captions[file];
  const name = label(canonical);
  if (flagFile(file)) return `${/^flag of /i.test(name) ? name : 'The flag of ' + name} provides a country or regional reference for the card.`;
  const detail = mediaTitle(file).replace(/^File:/i, '').replace(/\s*\((?:cropped|restored|edit|retouched|\s*)\)/gi, '')
    .replace(/\b(?:IMG|DSC|DSCN|PXL)[-_ ]?\d+\w*/ig, '')
    .replace(/\s*[-,]?[\s-]*\b\d{7,}\b/g, '').replace(/\s+/g, ' ').trim();
  if (!direct) return `${name}, a supporting image for ${topic.name}.`;
  const type = /\b(map|plan|diagram|chart|portrait|poster|flag|cover|painting|sculpture)\b/i.exec(detail)?.[0].toLowerCase();
  const descriptionDetail = description.replace(/^\d{3,4}\s+/, '').trim();
  if (type) return `${type[0].toUpperCase() + type.slice(1)} related to ${name}.`;
  if (descriptionDetail.length > 8 && descriptionDetail.length < 171 && !/Wikimedia|^human/i.test(descriptionDetail)) {
    const phrase = descriptionDetail.replace(/[.!?]+$/, '').replace(/^[A-Z](?=[a-z]+ )/, initial => initial.toLowerCase());
    const article = /^[aeiou]/i.test(phrase) ? 'an' : 'a';
    return `${name}, ${/^(?:a|an|the|any|one of)\b/i.test(phrase) ? '' : article + ' '}${phrase}.`;
  }
  const portrait = /portrait|headshot|\b(?:\d{4})\b.*cropped/i.test(file);
  if (portrait) return `A portrait of ${name}.`;
  const scene = /interior|inside/i.test(file) ? 'The interior of' : /exterior|building|facade/i.test(file) ? 'An exterior view of' : 'A view of';
  return `${/\.svg$/i.test(file) ? 'An illustration of' : scene} ${name}.`;
}

function record(row, legacy) {
  const { candidates, fact, topic } = row;
  const contextKinds = new Set(['scenario','detail','definition-reference','pronunciation-reference','math-reference','range-reference','orbit-reference','flag-reference']);
  if (tatePhotos[fact.id]) return tatePhotos[fact.id];
  if (overrides[fact.id] || overrides[topic.key]) return overrides[fact.id] || overrides[topic.key];
  const scientific = fact.f.match(/scientific name ([A-Z][a-z]+ [a-z]+)/)?.[1];
  if (scientific && speciesPhotos[scientific]) return speciesPhotos[scientific];
  for (const target of candidates) {
    const { title, direct } = target;
    if (target.kind === 'pronunciation-reference' && onlineReferences[title]?.length) {
      const references = onlineReferences[title];
      const image = [...references].sort((a, b) => (photoUsage.get(a.u) || 0) - (photoUsage.get(b.u) || 0))[0];
      photoUsage.set(image.u, (photoUsage.get(image.u) || 0) + 1);
      return { ...image, d: image.d + ` Pronunciation reference for “${target.context}”.`, s: title };
    }
    // Prefer the precise subject even when its source does not name a creator.
    // A credited but incidental image from a broader topic is a weaker match.
    const match = relatedFile(title, topic, fact, target, true);
    if (!match) continue;
    const { image, file, canonical, description } = match;
    photoUsage.set(image.p,(photoUsage.get(image.p)||0)+1);
    const author = image.a?.replace(/\S+@\S+/g, '').replace(/\s*\(\s*talk\s*\)/ig, '').trim();
    const hasCreator = author && !/^(?:unknown|unidentified)\b|photographer unknown|creator unknown/i.test(author);
    return { u: image.u.split('?')[0], p: image.p,
      a: hasCreator ? author : (image.p.includes('commons.wikimedia.org') ? 'Wikimedia Commons' : 'Wikipedia') + '; image creator unlisted',
      ...(!hasCreator ? { r: 'Source credit' } : {}),
      l: image.l,
      d: target.kind==='range-reference'
        ? caption(file,canonical,true,topic,description)+` Country reference: ${canonical} is listed in the card’s range information for ${target.context}.`
        : target.kind==='orbit-reference'
        ? caption(file,canonical,true,topic,description)+` An orbital reference diagram for studying ${target.context}; a general schematic.`
        : target.kind==='pronunciation-reference'
        ? caption(file,canonical,true,topic,description)+' Pronunciation reference for “'+target.context+'”.'
        : target.kind==='math-reference'
        ? caption(file,canonical,true,topic,description)+' Reference for the '+canonical.toLowerCase()+' used with '+target.context+' on this card.'
        : target.kind==='scenario'
        ? caption(file,canonical,true,topic,description)+' Setting for the '+target.context+' practice case.'
        : target.kind==='definition-reference'
        ? caption(file,canonical,true,topic,description)+' Subject reference for the word "'+target.context+'"; the image depicts the related object or category.'
        : caption(file, canonical, direct, topic, description),
      s: canonical, ...(flagFile(file) ? { k: 'flag' } : diagramFile(file) ? { k: 'diagram' } : {}), ...(!direct || contextKinds.has(target.kind) ? { c: true } : {}) };
  }
  // Some published covers and posters have no credited designer in their source.
  // Name the source explicitly instead of attributing the image to an invented creator.
  {
    for (const target of candidates) {
      const match = relatedFile(target.title, topic, fact, target, true);
      if (!match || match.image.a) continue;
      return { u: match.image.u.split('?')[0], p: match.image.p,
        a: (match.image.p.includes('commons.wikimedia.org') ? 'Wikimedia Commons' : 'Wikipedia') + '; image creator unlisted', r: 'Source credit', l: match.image.l,
        d: caption(match.file, match.canonical, target.direct, topic, match.description), s: match.canonical,
        ...(!target.direct || contextKinds.has(target.kind) ? { c: true } : {}),
        ...(flagFile(match.file) ? { k: 'flag' } : diagramFile(match.file) ? { k: 'diagram' } : {}) };
    }
  }
  const old = legacy[fact.id];
  if (!old?.u || !old.a || !old.p || reject.test(decodeURIComponent(old.p)) || !/\.(?:jpe?g|png|webp)(?:\?|$)/i.test(old.u)) return null;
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
    const value = record(row, legacy) || bookCovers[row.fact.id] || nasaIllustrations[row.topic.name];
    if (value) entries[row.fact.id] = value;
  }
  // Share a directly matched image only within the same six-card topic, or the same study lesson.
  const siblings = new Map();
  for (const { fact, topic } of rows) {
    if (entries[fact.id]) {
      const list = siblings.get(topic) || [];
      list.push(entries[fact.id]);
      siblings.set(topic, list);
    }
  }
  for (const { fact, topic } of rows) {
    if (entries[fact.id]) continue;
    const sentence = new Set(words(fact.f));
    const relevant = (siblings.get(topic) || []).find(image => {
      const subject = words(image.s || '');
      return subject.length && subject.every(word => sentence.has(word));
    });
    if (relevant) entries[fact.id] = { ...relevant, c: true };
  }
  for (const { fact, topic, candidates } of rows) {
    if (!entries[fact.id]) unresolved.push({ id: fact.id, category, topic: topic.name, sentence: fact.f,
      candidates: candidates.map(({ title }) => title) });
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
write(cache, 'unresolved-card-photos', unresolved);
