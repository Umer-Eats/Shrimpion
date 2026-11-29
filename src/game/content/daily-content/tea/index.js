import { rngFor, shuffle } from '../../../rng.js';
import varieties from './varieties.js';
import themes from './themes.js';
import lauraism from './lauraism.js';

const TOPICS_PER_DAY = 7;
const DAY = 86400000;
const dayIndex = (date) => Math.round(Date.parse(`${date}T00:00:00Z`) / DAY);

export const TEA_LIBRARY = [...varieties, ...themes];
const BY_ID = Object.fromEntries([...TEA_LIBRARY, ...lauraism].map((t) => [t.id, t]));

/** The Tea category's own pool, drawn from on the original-draw day and in Unlimited. */
export const TEA_STATIC_IDS = ['longjing', 'darjeeling', 'earlgrey', 'afternoontea', 'bostonteaparty', 'teaplant', 'masalachai', 'puerh'];

// Today's Tea ascent is the Laura edition: a matcha-themed five plus the two Lauraism cards.
export const LAURA_DATE = '2026-11-28';
const FIXED = {
  [LAURA_DATE]: ['matcha', 'gyokuro', 'chanoyu', 'origins', 'sencha', 'lauraism', 'jaderites'],
};

/**
 * Seven Tea topics for every scheduled date. The library is smaller than 7 × the number of days,
 * so topics come back around: each pick is the topic whose nearest other appearance is furthest away.
 * `reserved` maps dates that use other topics (like the original-draw day) to their topic ids.
 */
export function teaSchedule(dates, reserved = {}) {
  const uses = new Map(); // topic id -> day indexes
  const use = (id, date) => uses.set(id, [...(uses.get(id) || []), dayIndex(date)]);
  for (const [date, ids] of Object.entries({ ...reserved, ...FIXED })) ids.forEach((id) => use(id, date));

  const order = shuffle(TEA_LIBRARY.map((t) => t.id), rngFor('tea|rotation'));
  const rank = new Map(order.map((id, i) => [id, i]));
  const gap = (id, d) => Math.min(Infinity, ...(uses.get(id) || []).map((u) => Math.abs(u - d)));

  const schedule = {};
  for (const date of [...dates].sort()) {
    if (FIXED[date]) {
      schedule[date] = FIXED[date].map((id) => BY_ID[id]);
      continue;
    }
    const d = dayIndex(date);
    const picks = [...order]
      .sort((a, b) => gap(b, d) - gap(a, d) || rank.get(a) - rank.get(b))
      .slice(0, TOPICS_PER_DAY);
    picks.forEach((id) => use(id, date));
    schedule[date] = shuffle(picks, rngFor(`tea|${date}`)).map((id) => BY_ID[id]);
  }
  return schedule;
}

export default {
  id: 'tea',
  name: 'Tea',
  icon: 'icon-tea',
  blurb: 'Leaves, legends and the long history of the world’s favorite brew.',
  topics: TEA_STATIC_IDS.map((id) => BY_ID[id]),
};
