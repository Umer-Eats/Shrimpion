import classic from './2026-11-28-classic.js';
import words from './2026-11-28-words.js';
import movies from './2026-11-28-movies.js';
import sports from './2026-11-28-sports.js';
import geography from './2026-11-28-geography.js';
import music from './2026-11-28-music.js';
import { WINTER_CONTENT } from './january/index.js';
import { ARCHIVE_CONTENT, ORIGINAL_DRAW_DATE } from './archive/index.js';
import { teaSchedule, TEA_STATIC_IDS } from './tea/index.js';
import { mathSchedule, MATH_STATIC_IDS } from './math/index.js';
import { scienceSchedule, SCIENCE_STATIC_IDS } from './science/index.js';
import { literatureSchedule, LITERATURE_STATIC_IDS } from './literature/index.js';
import { artSchedule, ART_STATIC_IDS } from './art/index.js';
import { DAYS } from './days/index.js';

// Append new dates with fresh topics. Published packs are used to rebuild Archive reviews.
const LEGACY_CONTENT = {
  ...ARCHIVE_CONTENT,
  '2026-11-28': { classic, words, movies, sports, geography, music },
  ...WINTER_CONTENT,
};

// Tea joined on November 28, 2026 with its own topics for every date, Archive included.
// The original-draw day uses Tea's own pool, so those topics are kept clear of its neighbours.
const DATES = [...new Set([...Object.keys(LEGACY_CONTENT), ...Object.keys(DAYS)])].sort();
const isDecemberRewrite = (date) => date >= '2026-12-03' && date <= '2027-01-01';
// Dates with a hand-written lineup (days/) skip the rotation, and its topics count as used on that date
// so the rotation keeps clear of them on nearby dates.
const rotating = (cat, statics) => {
  const reserved = { [ORIGINAL_DRAW_DATE]: statics };
  for (const [date, packs] of Object.entries(DAYS)) {
    if (!isDecemberRewrite(date) && packs[cat]) reserved[date] = packs[cat].map((t) => t.id);
  }
  return [DATES.filter((date) => isDecemberRewrite(date) || !DAYS[date]?.[cat]), reserved];
};
const TEA = teaSchedule(...rotating('tea', TEA_STATIC_IDS));
// Math, Science and Literature joined on November 29, 2026 the same way.
const MATH = mathSchedule(...rotating('math', MATH_STATIC_IDS));
const SCIENCE = scienceSchedule(...rotating('science', SCIENCE_STATIC_IDS));
const LITERATURE = literatureSchedule(...rotating('literature', LITERATURE_STATIC_IDS));

// Art joined on December 5, 2026; every scheduled date gets a rotation so Archive and Unlimited work.
const ART = artSchedule(...rotating('art', ART_STATIC_IDS));

const legacyPacks = (date) => ({
  ...LEGACY_CONTENT[date], tea: TEA[date], math: MATH[date], science: SCIENCE[date], literature: LITERATURE[date], art: ART[date],
});

// Saved runs store their topic IDs. Keep replaced packs resolvable for those runs.
export const REPLACED_DAILY_CONTENT = DATES.filter(isDecemberRewrite).map((date) => {
  const original = legacyPacks(date);
  return Object.fromEntries(Object.keys(DAYS[date] ?? {}).map((category) => [category, original[category]]));
});

// From November 1, 2026 every date gets hand-written topics (docs/card-guidelines.md); a category's
// file in days/<date>/ replaces the older generated lineup for that date.
export const DAILY_CONTENT = Object.fromEntries(
  DATES.map((date) => [
    date,
    { ...legacyPacks(date), ...DAYS[date] },
  ]),
);
