import { F, T } from '../../helpers.js';

/** Each entry teaches a different member of the same answer family. */
export function family(id, name, kind, entries) {
  const facts = entries.map(([answer, description, subject = answer], index) => {
    const distractors = [1, 2, 3].map((offset) => entries[(index + offset) % entries.length][0]);
    return F(`Which ${kind} ${description}?`, answer, distractors, `${subject} ${description}.`);
  });
  return T(id, name, facts);
}
