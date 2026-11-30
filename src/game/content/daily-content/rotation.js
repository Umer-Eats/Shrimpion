import { rngFor, shuffle } from '../../rng.js';

const TOPICS_PER_DAY = 7;
const DAY = 86400000;
const dayIndex = (date) => Math.round(Date.parse(`${date}T00:00:00Z`) / DAY);

/**
 * Seven topics a day for a category whose hand-written library is smaller than 7 × the number of days.
 * Topics come back around: each pick is the topic whose nearest other appearance is furthest away.
 *  - library:  the rotating topics
 *  - extra:    topics that only appear on fixed days (like a special edition)
 *  - fixed:    { date: [topic ids] } days with a hand-picked lineup
 *  - reserved: { date: [topic ids] } days drawn elsewhere (like the original-draw day) to keep clear of
 */
export function rotationSchedule({ name, library, extra = [], dates, fixed = {}, reserved = {}, cap = null }) {
  const byId = Object.fromEntries([...library, ...extra].map((t) => [t.id, t]));
  const uses = new Map(); // topic id -> day indexes
  const use = (id, date) => uses.set(id, [...(uses.get(id) || []), dayIndex(date)]);
  for (const [date, ids] of Object.entries({ ...reserved, ...fixed })) ids.forEach((id) => use(id, date));

  const order = shuffle(library.map((t) => t.id), rngFor(`${name}|rotation`));
  const rank = new Map(order.map((id, i) => [id, i]));
  const gap = (id, d) => Math.min(Infinity, ...(uses.get(id) || []).map((u) => Math.abs(u - d)));

  const schedule = {};
  for (const date of [...dates].sort()) {
    if (fixed[date]) {
      schedule[date] = fixed[date].map((id) => byId[id]);
      continue;
    }
    const d = dayIndex(date);
    const ranked = [...order].sort((a, b) => gap(b, d) - gap(a, d) || rank.get(a) - rank.get(b));
    const picks = cap ? capped(ranked, cap) : ranked.slice(0, TOPICS_PER_DAY);
    picks.forEach((id) => use(id, date));
    schedule[date] = shuffle(picks, rngFor(`${name}|${date}`)).map((id) => byId[id]);
  }
  return schedule;
}

// The best-ranked seven, taking at most `cap.max` topics from any one `cap.group(id)`.
function capped(ranked, cap) {
  const counts = new Map();
  const picks = [];
  for (const id of ranked) {
    const group = cap.group(id);
    if (group !== null && (counts.get(group) || 0) >= cap.max) continue;
    if (group !== null) counts.set(group, (counts.get(group) || 0) + 1);
    picks.push(id);
    if (picks.length === TOPICS_PER_DAY) break;
  }
  return picks;
}

/** A category pack whose own pool (for the original-draw day and Unlimited) is a few library topics. */
export function rotatingCategory({ id, name, icon, blurb, randomFrom, library, staticIds }) {
  const byId = Object.fromEntries(library.map((t) => [t.id, t]));
  return { id, name, icon, blurb, randomFrom, topics: staticIds.map((key) => byId[key]) };
}
