import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'hunger'),
  T('rumi', 'Rumi', [
    F("In which language did Rumi mostly write?", "Persian", ["Arabic", "Turkish", "Urdu"], "Rumi wrote mostly in Persian."),
    F("Which Turkish city is Rumi buried in?", "Konya", ["Istanbul", "Ankara", "Bursa"], "Rumi is buried in Konya."),
    F("Which spinning dancers follow Rumi's order?", "whirling dervishes", ["belly dancers", "flamenco", "sufi singers"], "The Mevlevi order associated with Rumi is known for its spinning dancers, often called whirling dervishes."),
    F("What is Rumi's great long poem called?", "Masnavi", ["Rubaiyat", "Shahnameh", "Divan of Hafez"], "Rumi's great long poem is called the Masnavi."),
    F("Which mystic friend transformed Rumi's life?", "Shams of Tabriz", ["Hafez", "Attar", "Saadi"], "The mystic Shams of Tabriz profoundly influenced the life and poetry of Rumi."),
    F("Which branch of Islam is Rumi linked to?", "Sufism", ["Shia only", "Wahhabism", "Ismailism"], "Rumi was a master of Sufism."),
  ]),
  T('zhivago', 'Doctor Zhivago', [
    F("Who wrote Doctor Zhivago?", "Boris Pasternak", ["Leo Tolstoy", "Anton Chekhov", "Mikhail Bulgakov"], "Boris Pasternak wrote Doctor Zhivago."),
    F("Which revolution forms part of the historical backdrop to Doctor Zhivago?", "Russian Revolution", ["French Revolution","Chinese Revolution","Cuban Revolution"], "The Russian Revolution forms part of the historical backdrop to Boris Pasternak's novel Doctor Zhivago."),
    F("Where was the novel first published in 1957?", "Italy", ["Russia", "France", "USA"], "Boris Pasternak’s Doctor Zhivago was first published in Italy in 1957 after the manuscript was smuggled out of the Soviet Union."),
    F("What is Zhivago's love's name?", "Lara", ["Natasha", "Anna", "Sonya"], "Doctor Zhivago’s love is Lara."),
    F("Which prize was Pasternak forced to decline?", "Nobel Prize", ["Booker Prize","Lenin Prize","Pulitzer"], "Boris Pasternak, the author of Doctor Zhivago, was forced to decline the Nobel Prize."),
    F("Which agency secretly printed copies of Doctor Zhivago to spread the novel?", "CIA", ["MI6","KGB","Mossad"], "The CIA secretly printed copies of Boris Pasternak's novel Doctor Zhivago to help circulate the book."),
  ]),
  T('ben-jonson', 'Ben Jonson', [
    F("Which playwright was Ben Jonson a friend and rival of?", "Shakespeare", ["Marlowe", "Milton", "Chaucer"], "Ben Jonson knew Shakespeare well."),
    F("Which Jonson comedy is about a greedy fox?", "Volpone", ["The Alchemist", "Epicoene", "Bartholomew Fair"], "Ben Jonson’s comedy Volpone is named for its greedy hero, the fox."),
    F("Which Jonson play is about con men and a fake gold maker?", "The Alchemist", ["Volpone", "Every Man", "The Devil Is an Ass"], "Ben Jonson’s The Alchemist follows con men and a fake gold maker."),
    F("What did Jonson call Shakespeare, praising him?", "not of an age", ["the bard", "sweet swan", "king of words"], "Ben Jonson said he was not of an age, but for all time."),
    F("Which official post did Jonson effectively hold first?", "Poet Laureate", ["Master of Revels", "Lord Chancellor", "Archbishop"], "Ben Jonson is seen as the first Poet Laureate."),
    F("How is Jonson buried in Westminster Abbey?", "standing upright", ["lying down", "in a wall", "at sea"], "Ben Jonson was buried standing upright."),
  ]),
  T('basho', 'Haiku and Bashō', [
    F("Which country does haiku come from?", "Japan", ["China", "Korea", "India"], "Haiku comes from Japan."),
    F("How many syllables does a traditional haiku have?", "17", ["14", "21", "10"], "A traditional haiku has 17 syllables."),
    F("Which season word is required in haiku?", "kigo", ["koan", "kanji", "kami"], "In haiku, the required season word is called kigo."),
    F("Which animal jumps into an old pond in Bashō's famous haiku?", "a frog", ["a fish", "a bird", "a cat"], "In Bashō's famous haiku, a frog jumps into an old pond and breaks the silence with a splash."),
    F("What tree gave Bashō his pen name?", "banana tree", ["cherry tree", "pine tree", "plum tree"], "A banana tree gave Bashō his pen name."),
    F("Which travel diary did Bashō write?", "The Narrow Road", ["The Pillow Book", "Tale of Genji", "Essays in Idleness"], "Matsuo Bashō wrote The Narrow Road to the Deep North."),
  ]),
  T('lost-generation', 'The Lost Generation', [
    F("Which war shaped the Lost Generation?", "World War I", ["World War II", "Vietnam", "Korea"], "The Lost Generation came of age in World War I."),
    F("Who coined the phrase Lost Generation?", "Gertrude Stein", ["Ernest Hemingway", "Ezra Pound", "Sylvia Beach"], "Gertrude Stein coined the phrase Lost Generation."),
    F("Which city did many of them live in during the 1920s?", "Paris", ["London", "Rome", "Vienna"], "In the 1920s, many writers of the Lost Generation lived in Paris."),
    F("Which Hemingway novel uses the phrase as an epigraph?", "The Sun Also Rises", ["A Farewell to Arms", "The Old Man and the Sea", "For Whom the Bell Tolls"], "The Sun Also Rises, a novel by Ernest Hemingway, uses the phrase “lost generation” in an epigraph."),
    F("Which Paris bookshop was a hub for these writers?", "Shakespeare and Company", ["Waterstones", "Strand", "Foyles"], "The Paris bookshop Shakespeare and Company became a meeting place for Lost Generation writers."),
    F("Which Gatsby author was part of the group?", "F. Scott Fitzgerald", ["John Steinbeck", "William Faulkner", "Sinclair Lewis"], "F. Scott Fitzgerald, author of The Great Gatsby, was associated with the Lost Generation."),
  ]),
  T('tintin', 'Tintin', [
    F("Which country is Tintin from?", "Belgium", ["France", "Switzerland", "Netherlands"], "Tintin is from Belgium."),
    F("Who created Tintin?", "Hergé", ["Goscinny", "Uderzo", "Moebius"], "Hergé created Tintin."),
    F("What is Tintin's job?", "reporter", ["detective", "pilot", "sailor"], "Tintin is a reporter."),
    F("What is Tintin's dog called?", "Snowy", ["Milou only", "Rex", "Pluto"], "Tintin’s dog is Snowy."),
    F("Which captain swears colorful curses?", "Captain Haddock", ["Captain Nemo", "Captain Hook", "Captain Flint"], "In Tintin, Captain Haddock swears blistering barnacles."),
    F("Which adventure takes Tintin to the Moon?", "Explorers on the Moon", ["Tintin in Tibet", "The Black Island", "Red Rackham"], "Tintin walks on it in Explorers on the Moon."),
  ]),
];
