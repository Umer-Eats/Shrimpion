# Shrimpion card guidelines

Every info card belongs to a **topic**: a theme with six facts, ordered from Common Knowledge (ascent 1) to Deep Cut (ascent 6). These rules apply to every category and every date, including dates not written yet.

## What a topic should be

Pick themes a curious person would be glad to learn about:

- art, artists, famous paintings, sculpture and architecture (Art topics: one piece per topic, see [Art](#art))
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
- The answer appears exactly once, verbatim, in the sentence, and is at most 24 characters. Film and book titles may use up to 40 characters to preserve the correct full title; do not replace a title with its country or invent an abbreviation to meet the limit.
- Three distinct distractors of the same kind as the answer (all cities, all years, all painters).
- No question or sentence may repeat anywhere in the game.
- Facts must be true. Check anything you are not sure of against a reliable source.

## Required for every teaching sentence

Every sentence must name the specific person, place, work, event, or concept it teaches. Read the sentence with the topic label, picture, and **Remember** hint hidden. A reader should still know what the fact is about. Name the subject before using a pronoun such as “it,” “they,” or “its.” For example, write “The Coral Triangle has the most coral species of any region on Earth.”

When reviewing a sentence, check words such as “it,” “that,” and “the” for references to the topic label or quiz. Spell out any subject the reader would otherwise have to guess. For example, write “Lychee Black Tea gets its fruity flavor from lychee.” A phrase such as “the tea” can refer back to a tea already named in that same sentence.

The main card sentence must also state the factual context needed to answer the quiz question. Include material details such as a date, place, role, relationship, or distinguishing trait when they help identify the answer. **Remember** is generated from the main sentence by blanking the answer. For example, if a quiz asks which Indonesian islands are a diving destination in the Coral Triangle, the sentence should teach that the Indonesian islands of Raja Ampat are a diving destination in the Coral Triangle.

Apply both rules to Daily, Archive, Unlimited, and Krillion study cards. After editing a sentence, make sure the answer still appears exactly once so the game can highlight, replace, or blank it.

Before adding a date to the schedule, read each quiz question beside its main teaching sentence. Verify that the sentence names the subject, explains why the answer fits, and states every clue the question relies on. For a Krillion-style answer family, verify that each clue selects just one of the offered examples.

## Card photographs

- Match the photograph to the subject named in the main teaching sentence. Do not match on the category label alone or choose a similarly named person, place, film, or species.
- If image research reveals a wrong subject in the card data, correct the question, answer, distractors, and main sentence before matching the image. An Oscar submission country is not a film title. For books with the same title, verify the author and publication year together against a publisher or archive; do not combine metadata from different books.
- Prefer different photographs when several verified views of the same subject are available. Never substitute another subject simply to avoid reuse.
- Flags are welcome where identifying a country or region helps explain the sentence. Label a flag as a flag, give its source and creator credit, and check historical flags against the period described. Prefer a relevant scene or map when the card teaches a physical feature, location, or event that a flag cannot show.
- Identify a supporting image as a **Context image**. A photograph of an author, instrument, location, or worked-case setting must not be described as a photograph of the book, concept, historical event, or fictional scenario itself.
- Write a short descriptive caption. Include the photographer or credited creator and the source-page link below the image. Preserve any available license information in the metadata. If a source does not identify the image creator, label its source credit explicitly and state that the creator is unlisted. Do not use a filename or invent a creator's name as the credit.
- Use an existing online diagram when it explains a concept more clearly than a photograph. Do not create, generate, or use AI-generated images or diagrams. Identify its source and credited creator. Licensing is not a selection requirement for this personal-use project. An illustration must not masquerade as a photograph of a real subject.
- Keep every fact needed for the quiz in the main sentence. A photograph or caption must not be the only place that teaches a required clue.
- Check the image itself, its source description, and its relationship to the card. An automatic title match is a candidate, not proof of an editorial review. Keep unresolved matches visible in the image audit rather than counting category placeholders as reviewed photographs.
- When checking a photo, also reread the main sentence beside the quiz. Name the specific tea, language, work, person, or process in that sentence. A photograph, topic heading, or caption cannot repair an unnamed subject or supply a missing quiz clue.
- Treat rankings and origin stories carefully: date a changing ranking and label a legend or traditional explanation as such. Distinguish a film adaptation from the original book when a scene or custom occurs only in the adaptation.

### Picture rules by category

These rules decide *what* a card's picture shows. `scripts/apply-category-image-rules.mjs` applies them after `fill-card-images.mjs` (both run with `npm run find:images`).

Check a card's existing picture before replacing it. A picture that already shows the card's specific subject stays, even if its title differs from the answer (a photo of *Dodonaea viscosa* on the card for "aalii"). Replace a picture only when it is missing, generic (a "supporting image" or a picture merely "related to" the topic), off-topic (a song, film or band that shares the name), or breaks the rule for its category below. Add a picture where a card has none.

| Category | The picture shows |
| --- | --- |
| **Words** | A specific picture of what the word names, when the card already has one. Otherwise, the place where the word comes from: a map or view of the region of its origin language (Latin → the Roman world, Old Norse → Scandinavia, Nahuatl → the Aztec heartland). Do not use a picture of a loosely related object, a namesake, or a similarly spelled subject. A screenshot of the definition on a dictionary website is the only alternative: a definition card whose origin is unknown shows the category's dictionary picture. |
| **Literature** | The author's portrait, the work's front cover or title page, or a character or scene from the work. Every topic must picture both its author and its cover: in a one-book topic, one card shows the author and another shows the cover; in a topic of several works, each card shows its own work's cover and the first card shows that work's author. Never an adaptation poster or an unrelated "supporting" picture. |
| **Science** | A diagram of the concept, or a picture that directly shows the topic. A scientist's card shows the scientist. An animal card shows the animal itself, never its range map, its country, or its habitat. |
| **Math** | An image of the formula, theorem or diagram the card uses. A mathematician's card shows the mathematician. Do not use a photo of the setting of a worked case (a bakery, an aquarium). |
| **Tea** | The named tea itself (its leaves, liquor or a picked sample of that style). Use a generic process or teaware picture only when the card names no tea. |
| **Animals, anywhere** | A photograph of the animal itself, never a location. |
| **Art** | The art piece itself, its place of origin or current home, or its creator. |

Pictures may come from any source and under any license. Look past Wikipedia lead images: the scripts try a specialist source first and fall back to Wikipedia, then to a Wikimedia Commons file search (`scripts/lib/image-sources.mjs`):

| Subject | First source |
| --- | --- |
| Art pieces | Museum open-access collections: Art Institute of Chicago, The Metropolitan Museum of Art, Cleveland Museum of Art |
| Books | Open Library cover images |
| Animals | iNaturalist taxon photos, matched on the scientific name |
| Everything else | The Wikipedia lead image of the subject's article |

### Definition cards

A definition card teaches what a word means ("The noun bear means …"). Every definition card must also teach the word's origin in its main sentence, for example "Word origin: Old English." Use the earliest attested language in the word's etymology (skip reconstructed proto-languages), checked against [Wiktionary](https://en.wiktionary.org/) or a dictionary. For a word formed in English from existing English parts, say so. The picture shows the place of that origin (see the Words row above). The origin must not repeat the answer, so the answer still appears exactly once.

## Art

Art is a rotating category, like Literature: each topic is one art piece (a painting, sculpture, building, mosaic, print or tapestry), and its six cards build from the famous to the specific. Every art topic covers:

1. **Creator**: who made the piece (or the culture that made it, if the maker is unknown).
2. **Where it is**: the museum, church, site or city that holds the piece today.
3. **Origin**: when and where the piece was made, or what it was made for.
4. **Relevance**: why the piece matters: the movement it started, the record it holds, the influence it had.
5. **Specific detail**: a material, technique, hidden feature, size, or story about the piece.
6. **Deep cut**: something about the creator, the piece's history (a theft, a restoration, a rediscovery) or the place it came from that a fan would know.

Pictures for Art show the piece itself, the place where it was made or is kept, or its creator, matched to what each card teaches: the creator card shows the creator, the location card shows the museum or site, and the other cards show the piece. Art topics live in `src/game/content/daily-content/art/index.js`; their pictures are found by `scripts/find-art-images.mjs`. Art subjects belong to Art: Classic no longer adds new art topics.

## Uniqueness

- A topic never repeats across dates in Classic, Words, Movies, Sports, Geography or Music.
- From November 1, 2026 on, every date has its own seven topics in every category, Tea, Math, Science and Literature included. Hand-written library topics may be used once on a date.
- One subject belongs to one category (Marie Curie is Science, not Classic).

## Where dates live

`src/game/content/daily-content/days/<date>/<category>.js` exports that date's seven topics. After adding files, run `npm run gen:days` to rebuild the index, then `npm run check:content`.

## Sources for the December rewrite

- **Classic** artwork titles, creators, years, and media draw on [Tate's public-domain collection metadata](https://github.com/tategallery/collection).
- **Words** definitions draw on [Open English WordNet 2025](https://en-word.net/downloads). The cards format the licensed definitions as clues and teaching sentences. See the [WordNet attribution and license](https://en-word.net/license).
- **Movies** award and nomination records draw on the [Academy Awards dataset](https://huggingface.co/datasets/ceyyyh/oscar_award_winners). The [official Academy Awards database](https://awardsdatabase.oscars.org/) uses ceremony records and credited film titles.
- **Sports** medal records draw on [120 Years of Olympic History](https://github.com/cstorm125/information_value/tree/master/data/120-years-of-olympic-history-athletes-and-results). The cards use individual gold-medal events with one winner in the source.
- **Geography** uses capital and border data from [Countries](https://github.com/mledoze/countries) and site records from [UNESCO's World Heritage List](https://data.unesco.org/explore/dataset/whc001/). World Heritage facts are adapted from the UNESCO dataset under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- **Music** uses winning recordings from the [Grammy data](https://gist.github.com/urmilareddy99/3d8886e66093e06aeef3e4c7a594bd16), with the [Recording Academy's Grammy Archive](https://www.grammy.com/awards/) as the reference for ceremony numbers and names.
- **Science** mammal names, families, and parts of their ranges use the [American Society of Mammalogists' species data](https://github.com/mammaldiversity/MDDv2_ms/tree/main/mdd2_supplemental_data/SD1).
- **Literature** uses title, author, year, and genre metadata from the [CMU Book Summary Dataset](https://www.cs.cmu.edu/~dbamman/booksummaries.html). The original dataset is available under Creative Commons Attribution-ShareAlike.

### Tea and Math practice cases, December 5–31

- **Tea** uses named styles to teach production, brewing comparisons, tasting, storage, labels, and serving. Sensory notes and brewing trials are presented as sample observations or conditions. Style and production references include [Japan's traditional food guide](https://www.maff.go.jp/e/policies/market/dento_syoku/menu/uzi_tea.html), [Taiwan's Agriculture and Food Agency](https://www.afa.gov.tw/eng/index.php?article_id=22922&code=list&flag=detail&ids=474), and the [Heritage Museum of Asian Art's Chinese tea guide](https://www.heritageasianart.org/chinesetea).
- **Math** uses original worked cases in scaling, geometry, probability, functions, networks, sequences, and optimization. Each measurement or constraint is given in the case. [OpenStax Precalculus](https://openstax.org/details/books/precalculus-2e) provides reference material for functions and sequences.
