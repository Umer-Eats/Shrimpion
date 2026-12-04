import classic from './classic.js';
import words from './words.js';
import movies from './movies.js';
import sports from './sports.js';
import geography from './geography.js';
import music from './music.js';
import tea from './daily-content/tea/index.js';
import math from './daily-content/math/index.js';
import science from './daily-content/science/index.js';
import literature from './daily-content/literature/index.js';
import art from './daily-content/art/index.js';
import { DAILY_CONTENT, REPLACED_DAILY_CONTENT } from './daily-content/index.js';

// The launch categories. Their pool and order decide every ascent drawn before per-date packs
// existed, so categories added later (like Tea) stay out of it.
export const LEGACY_PACKS = [classic, words, movies, sports, geography, music];
export const CATEGORY_PACKS = [...LEGACY_PACKS, tea, math, science, literature, art];
export const LEGACY_CATEGORY_IDS = new Set(LEGACY_PACKS.map((c) => c.id));

export const RANDOM_CATEGORY = {
  id: 'random',
  name: 'Daily Random',
  icon: 'icon-dice',
  blurb: 'A mix from every category. Same seven topics for everyone today.',
};

export const CATEGORIES = [RANDOM_CATEGORY, ...CATEGORY_PACKS];
export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

function identifyTopics(cat, topics) {
  return topics.map((t) => ({
    ...t,
    key: `${cat.id}.${t.id}`,
    cat: cat.id,
    catName: cat.name,
    facts: t.facts.map((f, i) => ({
      ...f,
      id: `${cat.id}.${t.id}.${i + 1}`,
      level: i + 1,
      topic: t.name,
      cat: cat.id,
    })),
  }));
}

// Keep the original pool and its ordering for legacy daily ascents.
export const ALL_TOPICS = LEGACY_PACKS.flatMap((cat) => identifyTopics(cat, cat.topics));
const NEWER_TOPICS = CATEGORY_PACKS.filter((cat) => !LEGACY_CATEGORY_IDS.has(cat.id)).flatMap((cat) => identifyTopics(cat, cat.topics));
export const DAILY_TOPICS_BY_DATE = Object.fromEntries(
  Object.entries(DAILY_CONTENT).map(([date, packs]) => [
    date,
    CATEGORY_PACKS.flatMap((cat) => identifyTopics(cat, packs[cat.id] ?? [])),
  ]),
);

const replacedTopics = REPLACED_DAILY_CONTENT.flatMap((packs) =>
  CATEGORY_PACKS.flatMap((cat) => identifyTopics(cat, packs[cat.id] ?? [])),
);
const knownTopics = [...ALL_TOPICS, ...NEWER_TOPICS, ...replacedTopics, ...Object.values(DAILY_TOPICS_BY_DATE).flat()];
export const TOPIC_BY_KEY = Object.fromEntries(knownTopics.map((t) => [t.key, t]));
export const FACT_BY_ID = Object.fromEntries(knownTopics.flatMap((t) => t.facts.map((f) => [f.id, f])));

export function topicsFor(catId) {
  if (!catId || catId === 'random') return ALL_TOPICS;
  return [...ALL_TOPICS, ...NEWER_TOPICS].filter((t) => t.cat === catId);
}

export function categoryName(id) {
  return CATEGORY_BY_ID[id]?.name ?? 'Daily Random';
}

export const LEVELS = [
  'Common Knowledge',
  'Lesser Known',
  'Curious',
  'Obscure',
  'Niche',
  'Deep Cut',
];
