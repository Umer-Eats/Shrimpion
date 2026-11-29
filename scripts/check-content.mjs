// Validates trivia content: run with `npm run check:content`.
import { ALL_TOPICS, CATEGORIES, CATEGORY_PACKS, DAILY_TOPICS_BY_DATE } from '../src/game/content/index.js';
import { DAILY_CONTENT } from '../src/game/content/daily-content/index.js';
import { dailyPlan, LAST_LEGACY_DATE, TOPICS_PER_DIVE } from '../src/game/plan.js';
import { addDays, EPOCH } from '../src/game/daily.js';

let problems = 0;
const warn = (msg) => {
  problems++;
  console.log('✗', msg);
};

const normalize = (text) => text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
// Rotating categories (Tea) reuse topics across dates, so count each topic once.
const ROTATING = new Set(['tea']);
const MIN_TEA_GAP_DAYS = 7;
const topics = [...new Map([...ALL_TOPICS, ...Object.values(DAILY_TOPICS_BY_DATE).flat()].map((t) => [t.key, t])).values()];
const topicIds = new Set();
const facts = new Map();
const questions = new Map();

for (const t of topics) {
  if (topicIds.has(t.key)) warn(`${t.key}: repeated topic ID`);
  topicIds.add(t.key);
  if (t.facts.length !== 6) warn(`${t.key}: expected 6 facts, got ${t.facts.length}`);
  for (const f of t.facts) {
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
    if (f.a.length > 24) warn(`${f.id}: answer longer than 24 chars (${f.a})`);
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

const topicDates = new Map();
const dates = [...Object.keys(DAILY_CONTENT), LAST_LEGACY_DATE].sort();
const end = dates.at(-1);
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

// Tea: topics may return, but never within a week, and the Laura edition only appears on its own day.
const teaDays = new Map();
const DAY_MS = 86400000;
for (let date = EPOCH; date <= end; date = addDays(date, 1)) {
  const plan = dailyPlan(date, 'tea');
  if (!plan) {
    warn(`${date}: missing tea daily plan`);
    continue;
  }
  for (const key of plan.blocks[0].topics) teaDays.set(key, [...(teaDays.get(key) || []), date]);
  for (const { id } of CATEGORIES) {
    if (id === 'tea') continue;
    const leaked = dailyPlan(date, id).blocks[0].topics.filter((key) => key.startsWith('tea.lauraism') || key.startsWith('tea.jaderites'));
    if (leaked.length) warn(`${date}: Laura edition leaked into ${id}`);
  }
}
let teaMinGap = Infinity;
for (const [key, days] of teaDays) {
  if ((key === 'tea.lauraism' || key === 'tea.jaderites') && days.join() !== '2026-11-28') warn(`${key} appears on ${days.join(', ')}`);
  for (let i = 1; i < days.length; i++) {
    const gap = Math.round((Date.parse(days[i]) - Date.parse(days[i - 1])) / DAY_MS);
    teaMinGap = Math.min(teaMinGap, gap);
    if (gap < MIN_TEA_GAP_DAYS) warn(`${key} repeats after only ${gap} days (${days[i - 1]} → ${days[i]})`);
  }
}
console.log(`Tea: ${teaDays.size} topics across the schedule, closest repeat ${teaMinGap} days apart.`);

console.log(`${topics.length} topics, ${facts.size} distinct facts, ${questions.size} distinct questions, ${dates.length} non-repeating daily ascents, ${problems} problem(s).`);
process.exit(problems ? 1 : 0);
