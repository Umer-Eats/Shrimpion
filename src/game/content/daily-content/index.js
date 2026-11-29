import classic from './2026-11-28-classic.js';
import words from './2026-11-28-words.js';
import movies from './2026-11-28-movies.js';
import sports from './2026-11-28-sports.js';
import geography from './2026-11-28-geography.js';
import music from './2026-11-28-music.js';
import { WINTER_CONTENT } from './january/index.js';
import { ARCHIVE_CONTENT, ORIGINAL_DRAW_DATE } from './archive/index.js';
import { teaSchedule, TEA_STATIC_IDS } from './tea/index.js';

// Append new dates with fresh topics. Published packs are used to rebuild Archive reviews.
const LEGACY_CONTENT = {
  ...ARCHIVE_CONTENT,
  '2026-11-28': { classic, words, movies, sports, geography, music },
  ...WINTER_CONTENT,
};

// Tea joined on November 28, 2026 with its own topics for every date, Archive included.
// The original-draw day uses Tea's own pool, so those topics are kept clear of its neighbours.
const TEA = teaSchedule(Object.keys(LEGACY_CONTENT), { [ORIGINAL_DRAW_DATE]: TEA_STATIC_IDS });

export const DAILY_CONTENT = Object.fromEntries(
  Object.entries(LEGACY_CONTENT).map(([date, packs]) => [date, { ...packs, tea: TEA[date] }]),
);
