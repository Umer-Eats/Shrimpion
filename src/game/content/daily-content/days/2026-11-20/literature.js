import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'flies'),
  T('rubaiyat', 'The Rubaiyat of Omar Khayyam', [
    F("Which country was Omar Khayyam from?", "Persia", ["Egypt", "India", "Turkey"], "Khayyam lived in Persia around 1100."),
    F("What is a four-line verse like a rubai called?", "quatrain", ["sonnet", "couplet", "haiku"], "A rubai is a Persian quatrain."),
    F("Who made the famous English version in 1859?", "Edward FitzGerald", ["Richard Burton", "Alfred Tennyson", "Robert Browning"], "In 1859, Edward FitzGerald published his English rendering of the Rubáiyát of Omar Khayyám."),
    F("Which items does a famous line pair with a jug of wine?", "a loaf of bread", ["a rose", "a sword", "a lamp"], "A jug of wine, a loaf of bread, and thou."),
    F("Besides poetry, what was Khayyam famous for?", "mathematics", ["painting", "war", "music"], "Omar Khayyam was also famous for mathematics."),
    F("What did Khayyam help reform for the Persian empire?", "the calendar", ["the coins", "the army", "the alphabet"], "Omar Khayyam helped reform the calendar."),
  ]),
  T('master-margarita', 'The Master and Margarita', [
    F("Who wrote The Master and Margarita?", "Mikhail Bulgakov", ["Boris Pasternak", "Leo Tolstoy", "Ivan Turgenev"], "Mikhail Bulgakov wrote The Master and Margarita."),
    F("Which city does the Devil visit in the novel?", "Moscow", ["Kyiv", "St Petersburg", "Paris"], "The Devil visits Moscow."),
    F("What kind of animal is the Devil's sidekick Behemoth?", "a giant cat", ["a dog", "a raven", "a goat"], "In The Master and Margarita, the Devil’s sidekick Behemoth is a giant cat."),
    F("Which Roman governor's story is told within the novel?", "Pontius Pilate", ["Julius Caesar", "Nero", "Herod"], "The Master and Margarita retells Pontius Pilate."),
    F("Which famous line says manuscripts don't burn?", "Manuscripts don't burn", ["Words never die", "Ink is forever", "Books will live"], "In The Master and Margarita, Woland says Manuscripts don't burn."),
    F("When was the novel finally published in full?", "after Bulgakov's death", ["in 1900", "before WWI", "never"], "The Master and Margarita appeared after Bulgakov's death."),
  ]),
  T('the-crucible', 'The Crucible', [
    F("Who wrote The Crucible?", "Arthur Miller", ["Tennessee Williams", "Eugene O'Neill", "Edward Albee"], "Arthur Miller wrote The Crucible."),
    F("Which trials is The Crucible set during?", "Salem witch trials", ["Nuremberg trials", "Scopes trial", "Dreyfus affair"], "The Crucible is set during the Salem witch trials."),
    F("Which 1950s hunt was the play really about?", "McCarthyism", ["Prohibition", "the Space Race", "civil rights"], "The Crucible was really about McCarthyism."),
    F("Which girl leads the accusers?", "Abigail Williams", ["Mary Warren", "Betty Parris", "Ann Putnam"], "In Arthur Miller’s The Crucible, Abigail Williams leads the girls who accuse others of witchcraft."),
    F("Which farmer refuses to sign a false confession?", "John Proctor", ["Giles Corey", "Reverend Hale", "Thomas Putnam"], "In The Crucible, John Proctor refuses to sign a false confession."),
    F("What does Proctor refuse to give up at the end?", "his name", ["his farm", "his wife", "his faith"], "John Proctor cries that he cannot give up his name."),
  ]),
  T('shakespeare-sonnets', "Shakespeare's Sonnets", [
    F("How many sonnets did Shakespeare write?", "154", ["14","100","200"], "The collection known as Shakespeare's Sonnets contains 154 poems."),
    F("How many lines does a sonnet have?", "14", ["10", "12", "16"], "A sonnet has 14 lines."),
    F("Which sonnet asks Shall I compare thee to a summer's day?", "Sonnet 18", ["Sonnet 1", "Sonnet 116", "Sonnet 130"], "Shakespeare’s Sonnet 18 begins, “Shall I compare thee to a summer’s day?”"),
    F("Which mysterious woman appears in later sonnets?", "the Dark Lady", ["the Fair Maid", "the Red Queen", "the White Lady"], "The later Shakespeare's Sonnets address the Dark Lady."),
    F("Which young man do the early sonnets address?", "the Fair Youth", ["the Dark Prince","the Rival Poet","the King"], "Many of Shakespeare's early sonnets address the young man known as the Fair Youth."),
    F("Which sonnet says My mistress' eyes are nothing like the sun?", "Sonnet 130", ["Sonnet 18","Sonnet 29","Sonnet 73"], "Shakespeare's Sonnet 130 opens with My mistress' eyes are nothing like the sun, mocking exaggerated poetic praise."),
  ]),
  T('bloomsbury', 'The Bloomsbury Group', [
    F("Which city's district gave the Bloomsbury Group its name?", "London", ["Oxford", "Cambridge", "Edinburgh"], "Bloomsbury is in London."),
    F("Which novelist was a central member?", "Virginia Woolf", ["Jane Austen", "George Eliot", "Doris Lessing"], "Novelist Virginia Woolf was a central member of the Bloomsbury Group."),
    F("Which economist belonged to the group?", "John Maynard Keynes", ["Adam Smith", "Karl Marx", "Milton Friedman"], "The economist John Maynard Keynes belonged to the Bloomsbury Group."),
    F("Which painter was Virginia Woolf's sister?", "Vanessa Bell", ["Dora Carrington", "Gwen John", "Frida Kahlo"], "Virginia Woolf’s sister was Vanessa Bell."),
    F("Which A Passage to India author was linked to the group?", "E. M. Forster", ["D. H. Lawrence", "George Orwell", "Evelyn Waugh"], "E. M. Forster, author of A Passage to India, was associated with the Bloomsbury Group."),
    F("Which Eminent Victorians biographer was a member?", "Lytton Strachey", ["Leonard Woolf", "Clive Bell", "Roger Fry"], "Lytton Strachey, who wrote Eminent Victorians, was a member of the Bloomsbury Group."),
  ]),
  T('asterix', 'Asterix', [
    F("Which country is Asterix from?", "France", ["Belgium", "Italy", "Switzerland"], "Asterix comics come from France."),
    F("What gives the Gauls super strength?", "a magic potion", ["spinach", "a sword", "a ring"], "Asterix drink a magic potion."),
    F("Which big friend of Asterix carries menhirs?", "Obelix", ["Getafix", "Dogmatix", "Vitalstatistix"], "Obelix carries menhirs."),
    F("Why doesn't Obelix get to drink the potion?", "he fell in as a baby", ["he hates it", "it's banned", "he's allergic"], "In Asterix, Obelix gets no magic potion because he fell in as a baby."),
    F("Which empire are the Gauls resisting?", "Roman", ["Greek", "Persian", "Egyptian"], "Asterix resist the Roman Empire."),
    F("Who wrote the original Asterix stories?", "René Goscinny", ["Hergé", "Albert Uderzo", "Morris"], "René Goscinny wrote the original Asterix stories."),
  ]),
];
