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

## Prepare players for Krillion prompts

Shrimpion should help players recall several valid answers to a broad prompt, including an uncommon answer they can confidently explain. Use past [Krillion Daily Dives](https://krillion.io/archive) and the [November prompt archive](https://hints4today.com/krillion-archive/november-2026/) to find recurring prompt patterns. Write original Shrimpion lessons and questions, and verify the examples against reliable sources for the subject.

When planning each new day, include topics that build this skill across the category packs. Alternate between broad families and families with a clear condition, such as a location, time period, award, physical trait, or spelling pattern. Keep the existing topic and fact uniqueness rules across dates.

| Prompt pattern | What the cards can teach |
| --- | --- |
| Name a member of a broad group | In Geography, pair each capital city with its country. In Classic, pair each obscure kitchen tool with its use. |
| Name an example that meets a condition | In Science, pair animal names with native ranges or distinguishing traits. In Words, pair unfamiliar words with meanings and the spelling pattern that groups them. |
| Recall a credit, result, or milestone | In Movies, pair adaptations with their source books. In Music, pair tracks with artists and albums. In Sports, pair athletes with events and results. |

For these topics, use the six cards to teach different valid examples, starting with familiar ones and ending with harder-to-recall examples. Include what makes each example fit in the teaching sentence. Write each quiz question with a clue that selects a single example, such as the country attached to a capital or the author attached to a source novel. A player who remembers the answer and the qualifying fact should be able to use both on a differently worded prompt.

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

## Required for every teaching sentence

Every sentence must name the specific person, place, work, event, or concept it teaches. Read the sentence with the topic label, picture, and **Remember** hint hidden. A reader should still know what the fact is about. Name the subject before using a pronoun such as “it,” “they,” or “its.” For example, write “The Coral Triangle has the most coral species of any region on Earth.”

When reviewing a sentence, check words such as “it,” “that,” and “the” for references to the topic label or quiz. Spell out any subject the reader would otherwise have to guess. For example, write “Lychee Black Tea gets its fruity flavor from lychee.” A phrase such as “the tea” can refer back to a tea already named in that same sentence.

The main card sentence must also state the factual context needed to answer the quiz question. Include material details such as a date, place, role, relationship, or distinguishing trait when they help identify the answer. **Remember** is generated from the main sentence by blanking the answer. For example, if a quiz asks which Indonesian islands are a diving destination in the Coral Triangle, the sentence should teach that the Indonesian islands of Raja Ampat are a diving destination in the Coral Triangle.

Apply both rules to Daily, Archive, Unlimited, and Krillion study cards. After editing a sentence, make sure the answer still appears exactly once so the game can highlight, replace, or blank it.

Before adding a date to the schedule, read each quiz question beside its main teaching sentence. Verify that the sentence names the subject, explains why the answer fits, and states every clue the question relies on. For a Krillion-style answer family, verify that each clue selects just one of the offered examples.

## Uniqueness

- A topic never repeats across dates in Classic, Words, Movies, Sports, Geography or Music.
- From November 1, 2026 on, every date has its own seven topics in every category, Tea, Math, Science and Literature included. Hand-written library topics may be used once on a date.
- One subject belongs to one category (Marie Curie is Science, not Classic).

## Where dates live

`src/game/content/daily-content/days/<date>/<category>.js` exports that date's seven topics. After adding files, run `npm run gen:days` to rebuild the index, then `npm run check:content`.
