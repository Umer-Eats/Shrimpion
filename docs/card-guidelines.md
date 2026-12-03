# Shrimpion card guidelines

Every info card belongs to a **topic**: a theme with six facts, ordered from Common Knowledge (ascent 1) to Deep Cut (ascent 6). These rules apply to every category and every date, including dates not written yet.

## What a topic should be

Pick themes a curious person would be glad to learn about:

- art, artists, famous paintings, sculpture and architecture
- geography: places, landmarks, rivers, straits, deserts, islands, borders
- specific historical events, empires, expeditions, inventions and the people behind them
- engineering designs and their history (bridges, canals, engines, ships, aircraft)
- math formulas, theorems and paradoxes, and who found them
- science topics and their history
- niche themes that are fun to know (deep-sea creatures, dead languages, lost cities)

The theme lists from the Krillion daily game (krilliongame.com/krillion-answers) are a good model. They use broad, recognizable families like "a strait", "one of the Seven Wonders", "a dead language", "a Best Picture winner" or "a former Soviet republic". The obvious member is easy and the deep cut is a real find.

## What a topic must not be

- Raw dataset rows: an earthquake's magnitude or epicenter, an exoplanet's orbital period, a team's stolen-base total, a song's chart position in one week, or a town's province.
- Arithmetic about an arbitrary number ("What is 65 doubled?").
- Anything a reader would call random: a number or date with no story behind it.

A number is fine when it is famous or meaningful: the year of an event, the height of Everest, the speed of light.

## The six facts

1. **Common Knowledge**: something most people know or half-know.
2. **Lesser Known**: a step deeper, still widely taught.
3. **Curious**: a surprising detail that makes the topic memorable.
4. **Obscure**: a name, place or date that fans of the subject know.
5. **Niche**: a specialist's detail.
6. **Deep Cut**: a real find, like the Mausoleum at Halicarnassus among the Seven Wonders.

Format rules (checked by `npm run check:content`):

- `F(question, answer, [three distractors], sentence)`.
- The answer appears exactly once, verbatim, in the sentence, and is at most 24 characters.
- Three distinct distractors of the same kind as the answer (all cities, all years, all painters).
- No question or sentence may repeat anywhere in the game.
- Facts must be true. Check anything you are not sure of against a reliable source.

## Uniqueness

- A topic never repeats across dates in Classic, Words, Movies, Sports, Geography or Music.
- From November 1, 2026 on, every date has its own seven topics in every category, Tea, Math, Science and Literature included. Hand-written library topics may be used once on a date.
- One subject belongs to one category (Marie Curie is Science, not Classic).

## Where dates live

`src/game/content/daily-content/days/<date>/<category>.js` exports that date's seven topics. After adding files, run `npm run gen:days` to rebuild the index, then `npm run check:content`.
