// Lets a per-date file reuse a hand-written library topic by id, e.g. ...lib('science', 'dna').
import { TEA_LIBRARY } from '../tea/index.js';
import { MATH_LIBRARY } from '../math/index.js';
import { SCIENCE_LIBRARY } from '../science/index.js';
import { LITERATURE_LIBRARY } from '../literature/index.js';

const LIBRARIES = { tea: TEA_LIBRARY, math: MATH_LIBRARY, science: SCIENCE_LIBRARY, literature: LITERATURE_LIBRARY };

export function lib(cat, ...ids) {
  return ids.map((id) => {
    const topic = LIBRARIES[cat].find((t) => t.id === id);
    if (!topic) throw new Error(`No ${cat} library topic "${id}"`);
    return topic;
  });
}
