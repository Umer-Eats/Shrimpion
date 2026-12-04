import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'littlewomen'),
  T('thousand-and-one-nights', 'One Thousand and One Nights', [
    F("Who tells the stories in One Thousand and One Nights?", "Scheherazade", ["Aladdin", "Sinbad", "Shahryar"], "Scheherazade tells the stories."),
    F("Why does Scheherazade tell stories every night?", "to stay alive", ["for gold", "to sleep", "for fun"], "Scheherazade tells stories to stay alive."),
    F("Which sailor makes seven voyages in the Nights?", "Sinbad", ["Aladdin", "Ali Baba", "Hassan"], "Sinbad the Sailor makes seven voyages."),
    F("Who says Open Sesame?", "Ali Baba", ["Aladdin", "Sinbad", "Scheherazade"], "Ali Baba says Open Sesame."),
    F("How many thieves are in the Ali Baba story?", "forty", ["seven", "twelve", "a hundred"], "Ali Baba faces forty thieves."),
    F("Which Frenchman added Aladdin to the collection?", "Antoine Galland", ["Victor Hugo", "Jules Verne", "Voltaire"], "Antoine Galland added Aladdin in his translation."),
  ]),
  T('beat-generation', 'The Beat Generation', [
    F("Which Beat novel is about road trips across America?", "On the Road", ["Howl", "Naked Lunch", "The Dharma Bums"], "The Beat novel On the Road is about road trips."),
    F("Who wrote On the Road?", "Jack Kerouac", ["Allen Ginsberg", "William S. Burroughs", "Neal Cassady"], "Jack Kerouac wrote On the Road."),
    F("Which Beat poem begins I saw the best minds of my generation?", "Howl", ["Kaddish", "America", "Sunflower Sutra"], "Howl begins I saw the best minds of my generation."),
    F("Who wrote Howl?", "Allen Ginsberg", ["Jack Kerouac", "Gregory Corso", "Lawrence Ferlinghetti"], "Allen Ginsberg wrote Howl."),
    F("On what did Kerouac type On the Road in one go?", "a scroll", ["napkins", "postcards", "a notebook"], "Jack Kerouac typed On the Road in one go on a scroll of taped paper."),
    F("Which San Francisco bookstore published Howl?", "City Lights", ["Strand", "Powell's", "Shakespeare and Company"], "City Lights published Howl."),
  ]),
  T('pygmalion', 'Pygmalion', [
    F("Who wrote Pygmalion?", "George Bernard Shaw", ["Oscar Wilde", "Noël Coward", "J. M. Barrie"], "George Bernard Shaw wrote Pygmalion."),
    F("Which flower girl learns to speak like a lady?", "Eliza Doolittle", ["Mary Poppins","Cosette","Jane Eyre"], "Eliza Doolittle is the flower girl who learns to speak like a lady in George Bernard Shaw's play Pygmalion."),
    F("Which professor teaches Eliza?", "Henry Higgins", ["Colonel Pickering","Alfred Doolittle","Freddy Hill"], "Professor Henry Higgins teaches Eliza Doolittle in George Bernard Shaw's play Pygmalion."),
    F("Which musical is based on Pygmalion?", "My Fair Lady", ["Oliver!", "Cats", "Gigi"], "My Fair Lady is based on Pygmalion."),
    F("In Greek myth, what does Pygmalion's statue do?", "comes to life", ["breaks","sings","vanishes"], "In the Greek myth of Pygmalion, the sculptor's statue comes to life."),
    F("Which prize did Shaw win for the film of Pygmalion?", "Oscar", ["Tony","Emmy","BAFTA"], "George Bernard Shaw won an Oscar for the screenplay of the film adaptation of Pygmalion."),
  ]),
  T('percy-shelley', 'Percy Bysshe Shelley', [
    F("Which country was Percy Shelley from?", "England", ["Scotland", "Ireland", "Wales"], "Percy Percy Bysshe Shelley was from England."),
    F("Which poem describes a ruined statue of a king of kings?", "Ozymandias", ["To a Skylark", "Mont Blanc", "Adonais"], "Ozymandias describes a ruined statue."),
    F("Which famous novelist was Shelley's wife?", "Mary Shelley", ["Jane Austen", "Emily Brontë", "George Eliot"], "Mary Shelley was his wife."),
    F("Which wind did Shelley write an ode to?", "the West Wind", ["the North Wind", "the East Wind", "the Sea Breeze"], "Percy Bysshe Shelley wrote Ode to the West Wind."),
    F("How did Shelley die in 1822?", "drowned", ["in a duel", "of fever", "in a fall"], "Percy Bysshe Shelley drowned in a boating accident in 1822."),
    F("Which poet friend attended Shelley's beach cremation?", "Lord Byron", ["John Keats", "William Wordsworth", "Robert Southey"], "Lord Byron attended his cremation."),
  ]),
  T('war-of-the-worlds', 'The War of the Worlds', [
    F("Who wrote The War of the Worlds?", "H. G. Wells", ["Jules Verne", "Arthur C. Clarke", "Isaac Asimov"], "H. G. Wells wrote The War of the Worlds."),
    F("From which planet do the invaders come?", "Mars", ["Venus", "Jupiter", "the Moon"], "The invaders come from Mars."),
    F("What finally defeats the Martians?", "germs", ["bombs", "soldiers", "water"], "Earthly germs finally defeat the Martians."),
    F("Who broadcast a famous radio version in 1938?", "Orson Welles", ["Walt Disney", "Alfred Hitchcock", "Bing Crosby"], "Orson Welles broadcast it in 1938."),
    F("What do the Martians walk around in?", "tripods", ["robots", "tanks", "spaceships"], "The Martians stride around in tripods."),
    F("In which country does the novel's invasion begin?", "England", ["USA", "France", "Russia"], "The invasion begins in England."),
  ]),
  T('black-beauty', 'Black Beauty', [
    F("Which animal tells the story of Black Beauty?", "a horse", ["a dog", "a cat", "a donkey"], "Black Beauty is told by a horse."),
    F("Who wrote Black Beauty?", "Anna Sewell", ["Beatrix Potter", "Enid Blyton", "Louisa May Alcott"], "Anna Sewell wrote Black Beauty."),
    F("In which year was Black Beauty published?", "1877", ["1827", "1907", "1937"], "Black Beauty was published in 1877."),
    F("What was Sewell's aim in writing Black Beauty?", "kindness to horses", ["teaching riding", "racing tips", "farming"], "Black Beauty wanted to teach kindness to horses."),
    F("What cruel strap did the book help end?", "the bearing rein", ["the bridle", "the saddle", "the stirrup"], "The book helped end the bearing rein."),
    F("What is Black Beauty's white mark on his forehead called?", "a star", ["a blaze", "a stripe", "a snip"], "Black Beauty has a star of white on his forehead."),
  ]),
];
