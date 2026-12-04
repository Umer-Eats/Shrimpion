// Validates trivia content: run with `npm run check:content`.
import { ALL_TOPICS, CATEGORIES, CATEGORY_PACKS, DAILY_TOPICS_BY_DATE } from '../src/game/content/index.js';
import { DAILY_CONTENT } from '../src/game/content/daily-content/index.js';
import { PROMPT_STUDY } from '../src/game/content/daily-content/prompt-study.js';
import { dailyPlan, LAST_LEGACY_DATE, TOPICS_PER_DIVE } from '../src/game/plan.js';
import { addDays, EPOCH } from '../src/game/daily.js';

let problems = 0;
const warn = (msg) => {
  problems++;
  console.log('✗', msg);
};

const normalize = (text) => text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const startsWithUnnamedSubject = (sentence) => {
  const text = sentence.trim();
  return /^(?:(?:in|on|at|after|before|during|by|from|for|to)\s+)?(?:he|she|it|they|his|her|its|their)(?![\p{L}\p{N}])/iu.test(text)
    || /^(?:this|that|these|those)\s+(?:is|are|was|were)\b/iu.test(text)
    || /^(?:the|this|that)\s+(?:tea|film|book|novel|poem|song|band|group|race|event|sport|island|city|trophy|method|project|war)\s+(?:is|are|was|were|has|had|began|ended|starts|started|runs)\b/iu.test(text);
};
const yearsIn = (text) => new Set(text.match(/\b(?:1[4-9]|20)\d{2}\b/g));

// These clues previously exposed information missing from the main teaching text.
const requiredTeachingDetails = new Map([
  ['math.cicadas.1', [/\bcicadas\b/i, /\bevery 17 years\b/i]],
  ['math.cicadas.2', [/\bcicadas?\b/i, /\b13\b/, /\b17\b/, /\bprime\b/i]],
  ['math.cicadas.6', [/\bcicadas\b/i, /\b13\b/, /\b17\b/, /\b2024\b/]],
  ['literature.twelve-days.1', [/\bfirst day of Christmas\b/i, /\ba partridge in a pear tree\b/i]],
  ['literature.twelve-days.3', [/\bThe Twelve Days of Christmas\b/i, /\bfifth day\b/i, /\bfive gold rings\b/i]],
  ['tea.lychee-tea.1', [/\bLychee Black Tea\b/i]],
  ['tea.lychee-tea.2', [/\bLychee Black Tea\b/i]],
  ['tea.lychee-tea.3', [/\bLychee Black Tea\b/i]],
]);
// Rotating categories (Tea, Math, Science, Literature) reuse topics across dates, so count each topic once.
const ROTATING = new Set(['tea', 'math', 'science', 'literature', 'art']);
const MIN_ROTATION_GAP_DAYS = 7;
const topics = [...new Map([...ALL_TOPICS, ...Object.values(DAILY_TOPICS_BY_DATE).flat()].map((t) => [t.key, t])).values()];
const topicIds = new Set();
const facts = new Map();
const questions = new Map();

// From November 1 onward, a year supplied by the question must also
// appear in what the player learns. Check the plans so the original draw is included.
const reviewedFactIds = new Set();
for (const [date, lineup] of Object.entries(DAILY_TOPICS_BY_DATE)) {
  if (date < '2026-11-01') continue;
  for (const t of lineup) {
    for (const f of t.facts) reviewedFactIds.add(f.id);
  }
}
for (const { id } of CATEGORIES) {
  const plan = dailyPlan(LAST_LEGACY_DATE, id);
  for (const key of plan.blocks[0].topics) {
    const t = topics.find((topic) => topic.key === key);
    for (const f of t?.facts ?? []) reviewedFactIds.add(f.id);
  }
}

for (const t of topics) {
  if (topicIds.has(t.key)) warn(`${t.key}: repeated topic ID`);
  topicIds.add(t.key);
  if (t.facts.length !== 6) warn(`${t.key}: expected 6 facts, got ${t.facts.length}`);
  for (const f of t.facts) {
    if (t.cat === 'movies' && /^Which film won the Oscar/.test(f.q)
      && /(?:International Feature|Foreign Language) Film/.test(f.q)
      && /^(?:Brazil|United Kingdom|Germany|Japan|Denmark|South Korea|Mexico|Chile)$/.test(f.a)) {
      warn(`${f.id}: use the winning film title, not the submitting country`);
    }
    if (startsWithUnnamedSubject(f.f)) warn(`${f.id}: name the subject in the teaching sentence`);
    for (const detail of requiredTeachingDetails.get(f.id) ?? []) {
      if (!detail.test(f.f)) warn(`${f.id}: missing teaching detail ${detail.source}`);
    }
    if (reviewedFactIds.has(f.id)) {
      const years = yearsIn(f.f);
      for (const year of yearsIn(f.q)) {
        if (!years.has(year)) warn(`${f.id}: teach the question’s year ${year}`);
      }
    }
    for (const [label, text, seen] of [['fact', f.f, facts], ['question', f.q, questions]]) {
      const key = normalize(text);
      if (!key) warn(`${f.id}: empty ${label}`);
      if (seen.has(key)) warn(`${f.id}: ${label} repeats ${seen.get(key)}`);
      seen.set(key, f.id);
    }
    const count = f.f.split(f.a).length - 1;
    if (count !== 1) warn(`${f.id}: answer "${f.a}" appears ${count}x in fact`);
    if (f.d.length !== 3) warn(`${f.id}: needs 3 distractors`);
    for (const d of f.d) {
      if (d.toLowerCase() === f.a.toLowerCase()) warn(`${f.id}: distractor equals answer`);
    }
    if (new Set(f.d.map((d) => d.toLowerCase())).size !== 3) warn(`${f.id}: duplicate distractors`);
    const answerLimit = ['movies', 'literature'].includes(t.cat) ? 40 : 24;
    if (f.a.length > answerLimit) warn(`${f.id}: answer longer than ${answerLimit} chars (${f.a})`);
  }
}

for (const [date, packs] of Object.entries(DAILY_CONTENT)) {
  const parsed = new Date(`${date}T00:00:00Z`);
  const valid = Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
  if (!valid || date < EPOCH || date === LAST_LEGACY_DATE) warn(`${date}: invalid scheduled date`);

  const categoryIds = CATEGORY_PACKS.map((category) => category.id);
  for (const id of Object.keys(packs)) {
    if (!categoryIds.includes(id)) warn(`${date}: unknown category ${id}`);
  }
  for (const id of categoryIds) {
    if (packs[id]?.length !== TOPICS_PER_DIVE) warn(`${date}: ${id} needs exactly ${TOPICS_PER_DIVE} topics`);
  }

  const allowed = new Set(DAILY_TOPICS_BY_DATE[date].map((topic) => topic.key));
  for (const { id } of CATEGORIES) {
    const selected = dailyPlan(date, id).blocks[0].topics;
    if (new Set(selected).size !== TOPICS_PER_DIVE || selected.some((topic) => !allowed.has(topic))) {
      warn(`${date}: ${id} needs ${TOPICS_PER_DIVE} distinct topics from this date`);
    }
  }
}

// These dates have original Tea and Math packs. Keep the legacy rotations out of Daily.
const rewrittenTopics = new Set();
for (let date = '2026-12-05'; date <= '2026-12-31'; date = addDays(date, 1)) {
  for (const category of ['tea', 'math']) {
    const topics = DAILY_CONTENT[date]?.[category] ?? [];
    if (topics.length !== TOPICS_PER_DIVE || topics.some(({ id }) => !id.startsWith(`dec-rewrite-${category}-`))) {
      warn(`${date}: ${category} must use the seven rewritten topics`);
    }
    for (const { id } of topics) {
      if (rewrittenTopics.has(id)) warn(`${date}: rewritten topic ${id} already appeared`);
      rewrittenTopics.add(id);
    }
  }
}

const topicDates = new Map();
const dates = [...Object.keys(DAILY_CONTENT), LAST_LEGACY_DATE].sort();
const end = dates.at(-1);
const studyDates = Object.keys(PROMPT_STUDY).sort();
const studyTitles = new Set();
for (let date = EPOCH; date <= studyDates.at(-1); date = addDays(date, 1)) {
  const lesson = PROMPT_STUDY[date];
  if (!lesson) warn(`${date}: missing prompt study lesson`);
}
for (const [date, lesson] of Object.entries(PROMPT_STUDY)) {
  if (!dates.includes(date)) warn(`${date}: prompt study needs a daily ascent date`);
  if (!CATEGORY_PACKS.some(({ id }) => id === lesson.category)) warn(`${date}: invalid prompt study category`);
  const title = normalize(lesson.title);
  if (!title || studyTitles.has(title)) warn(`${date}: missing or repeated prompt study title`);
  studyTitles.add(title);
  if (lesson.cards.length !== 6) warn(`${date}: prompt study needs six cards`);
  const answers = new Set();
  for (const [index, { question, answer, sentence }] of lesson.cards.entries()) {
    const id = `${date} prompt study card ${index + 1}`;
    if (startsWithUnnamedSubject(sentence)) warn(`${id}: name the subject in the teaching sentence`);
    const years = yearsIn(sentence);
    for (const year of yearsIn(question)) {
      if (!years.has(year)) warn(`${id}: teach the question’s year ${year}`);
    }
    for (const [label, text, seen] of [['sentence', sentence, facts], ['question', question, questions]]) {
      const key = normalize(text);
      if (!key) warn(`${id}: empty ${label}`);
      if (seen.has(key)) warn(`${id}: ${label} repeats ${seen.get(key)}`);
      seen.set(key, id);
    }
    const answerKey = normalize(answer);
    if (!answerKey || answers.has(answerKey)) warn(`${id}: missing or repeated answer`);
    answers.add(answerKey);
    if (sentence.split(answer).length !== 2) warn(`${id}: answer must appear once in the sentence`);
  }
}
for (let date = EPOCH; date <= end; date = addDays(date, 1)) {
  for (const { id } of CATEGORIES) {
    const plan = dailyPlan(date, id);
    if (!plan) {
      warn(`${date}: missing ${id} daily plan`);
      continue;
    }
    for (const key of plan.blocks[0].topics) {
      if (ROTATING.has(key.split('.')[0])) continue; // checked below
      const previousDate = topicDates.get(key);
      if (previousDate && previousDate !== date) warn(`${date}: ${key} already appeared on ${previousDate}`);
      topicDates.set(key, date);
    }
  }
}

// Rotating categories: topics may return, but never within a week.
// Tea's Laura edition only appears in its own day's Tea ascent.
const DAY_MS = 86400000;
const LAURA = new Set(['tea.lauraism', 'tea.jaderites']);
for (const cat of ROTATING) {
  const days = new Map();
  for (let date = EPOCH; date <= end; date = addDays(date, 1)) {
    const plan = dailyPlan(date, cat);
    if (!plan) {
      warn(`${date}: missing ${cat} daily plan`);
      continue;
    }
    for (const key of plan.blocks[0].topics) days.set(key, [...(days.get(key) || []), date]);
    if (cat !== 'tea') continue;
    for (const { id } of CATEGORIES) {
      if (id === 'tea') continue;
      if (dailyPlan(date, id).blocks[0].topics.some((key) => LAURA.has(key))) warn(`${date}: Laura edition leaked into ${id}`);
    }
  }
  let minGap = Infinity;
  for (const [key, seen] of days) {
    if (LAURA.has(key) && seen.join() !== '2026-11-28') warn(`${key} appears on ${seen.join(', ')}`);
    for (let i = 1; i < seen.length; i++) {
      const gap = Math.round((Date.parse(seen[i]) - Date.parse(seen[i - 1])) / DAY_MS);
      minGap = Math.min(minGap, gap);
      if (gap < MIN_ROTATION_GAP_DAYS) warn(`${key} repeats after only ${gap} days (${seen[i - 1]} → ${seen[i]})`);
    }
  }
  console.log(`${cat}: ${days.size} topics across the schedule, closest repeat ${minGap} days apart.`);
}

console.log(`${topics.length} topics, ${studyDates.length} prompt study lessons, ${facts.size} distinct facts, ${questions.size} distinct questions, ${dates.length} non-repeating daily ascents, ${problems} problem(s).`);
process.exit(problems ? 1 : 0);
