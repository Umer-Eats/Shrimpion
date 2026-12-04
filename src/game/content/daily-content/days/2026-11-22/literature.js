import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'fahrenheit'),
  T('red-chamber', 'Dream of the Red Chamber', [
    F("Which country is Dream of the Red Chamber from?", "China", ["Japan", "Korea", "Vietnam"], "Dream of the Red Chamber is one of China's Four Classic Novels."),
    F("Who wrote Dream of the Red Chamber?", "Cao Xueqin", ["Luo Guanzhong", "Wu Cheng'en", "Lu Xun"], "Cao Xueqin wrote Dream of the Red Chamber."),
    F("Which family's decline does it follow?", "the Jia family", ["the Wang family", "the Li family", "the Ming family"], "Dream of the Red Chamber follows the Jia family."),
    F("Who is the novel's young hero?", "Jia Baoyu", ["Sun Wukong", "Liu Bei", "Song Jiang"], "The young hero of Dream of the Red Chamber is Jia Baoyu."),
    F("Which dynasty is the novel set in?", "Qing", ["Tang", "Song", "Han"], "Dream of the Red Chamber is set in the Qing dynasty."),
    F("What is the study of this one novel called?", "Redology", ["Sinology", "Mingology", "Chamberism"], "Dream of the Red Chamber’s study is called Redology."),
  ]),
  T('madame-bovary', 'Madame Bovary', [
    F("Who wrote Madame Bovary?", "Gustave Flaubert", ["Émile Zola", "Honoré de Balzac", "Victor Hugo"], "Gustave Flaubert wrote Madame Bovary."),
    F("What is Madame Bovary's first name?", "Emma", ["Anna", "Marie", "Jeanne"], "The title character in Gustave Flaubert’s Madame Bovary has the first name Emma."),
    F("What is Emma's husband's job?", "country doctor", ["lawyer", "banker", "priest"], "In Madame Bovary, Emma’s husband Charles is a country doctor."),
    F("Why was Flaubert put on trial in 1857?", "obscenity", ["treason", "theft", "debt"], "Gustave Flaubert was put on trial for obscenity in 1857 over the publication of Madame Bovary."),
    F("How does Emma Bovary die?", "arsenic", ["a duel", "drowning", "a fall"], "Madame Bovary takes arsenic."),
    F("Which famous line did Flaubert supposedly say about Emma?", "Madame Bovary, c'est moi", ["L'état, c'est moi", "Je pense donc je suis", "C'est la vie"], "Madame Bovary said Madame Bovary, c'est moi."),
  ]),
  T('peer-gynt', 'Peer Gynt', [
    F("Who wrote the play Peer Gynt?", "Henrik Ibsen", ["August Strindberg", "Knut Hamsun", "Bjørnson"], "Henrik Ibsen wrote the play Peer Gynt."),
    F("Which country is Peer Gynt set in?", "Norway", ["Sweden", "Denmark", "Iceland"], "Peer Gynt is set in Norway."),
    F("Which creatures does Peer meet in the mountain hall?", "trolls", ["elves", "dwarfs", "giants"], "Peer meets trolls in the mountain hall."),
    F("Which patient woman waits for Peer all his life?", "Solveig", ["Ingrid", "Anitra", "Åse"], "In Henrik Ibsen’s Peer Gynt, Solveig waits faithfully for Peer through his long years away."),
    F("Which vegetable does Peer peel to find his self?", "an onion", ["a potato", "a carrot", "a turnip"], "Peer Gynt peels an onion, finding no core."),
    F("Who is the mysterious Button Moulder's job to melt Peer into?", "a new button", ["a coin", "a bell", "a statue"], "Peer Gynt wants to melt Peer into a new button."),
  ]),
  T('lorca', 'Federico García Lorca', [
    F("Which country was Federico García Lorca from?", "Spain", ["Mexico", "Argentina", "Portugal"], "Federico García Lorca was from Spain."),
    F("Which Spanish city was Lorca from?", "Granada", ["Seville", "Madrid", "Barcelona"], "Federico García Lorca was from Granada."),
    F("Which Lorca play is about a jealous mother and daughters?", "Bernarda Alba", ["Yerma", "Blood Wedding", "Mariana Pineda"], "In Federico García Lorca’s The House of Bernarda Alba, a controlling mother rules her daughters."),
    F("Which Lorca tragedy ends with two men killing each other?", "Blood Wedding", ["Yerma", "Bernarda Alba", "Doña Rosita"], "Blood Wedding ends in tragedy."),
    F("Which musical style shaped Lorca's Poem of the Deep Song?", "flamenco", ["opera", "jazz", "fado"], "Federico García Lorca draws on flamenco."),
    F("Which war took Lorca's life in 1936?", "Spanish Civil War", ["World War I", "Napoleonic War", "Rif War"], "Federico García Lorca was killed in 1936 near the start of the Spanish Civil War."),
  ]),
  T('pen-names', 'Pen Names', [
    F("What was Mark Twain's real name?", "Samuel Clemens", ["Henry James", "Bret Harte", "Ambrose Bierce"], "Mark Twain was Samuel Clemens."),
    F("Which male pen name did Mary Ann Evans use?", "George Eliot", ["George Sand", "Currer Bell", "Acton Bell"], "Mary Ann Evans published her novels under the male pen name George Eliot."),
    F("What was George Orwell's real name?", "Eric Blair", ["Aldous Huxley", "Evelyn Waugh", "Graham Greene"], "George Orwell was the pen name of Eric Blair."),
    F("Which pen name did Charlotte Brontë use?", "Currer Bell", ["Ellis Bell", "Acton Bell", "George Eliot"], "Charlotte Brontë published Jane Eyre under the pen name Currer Bell."),
    F("Which pen name did J. K. Rowling use for detective novels?", "Robert Galbraith", ["Richard Bachman", "Lemony Snicket", "Dr. Seuss"], "Pen Names writes as Robert Galbraith."),
    F("Which pen name did Stephen King use for some novels?", "Richard Bachman", ["Robert Galbraith", "Peter Straub", "Dean Koontz"], "Stephen King wrote some novels under the pen name Richard Bachman."),
  ]),
  T('issa', 'Kobayashi Issa', [
    F("Which country was Kobayashi Issa from?", "Japan", ["China", "Korea", "Vietnam"], "Kobayashi Issa was from Japan."),
    F("What kind of poems did Issa write?", "haiku", ["sonnets", "epics", "limericks"], "Kobayashi Issa wrote haiku."),
    F("What does the pen name Issa mean?", "a cup of tea", ["one leaf", "a frog", "a bell"], "The pen name Kobayashi Issa means a cup of tea."),
    F("Which small creatures did Issa write about with tenderness?", "insects and frogs", ["lions", "dragons", "whales"], "Kobayashi Issa wrote tenderly of insects and frogs."),
    F("About how many haiku did Issa write?", "over 20,000", ["about 100", "about 500", "exactly 1,000"], "Kobayashi Issa wrote over 20,000 haiku."),
    F("Which great haiku poets come before Issa in the classic trio?", "Bashō and Buson", ["Shiki and Santōka", "Ryōkan and Sōgi", "Kikaku and Ransetsu"], "Kobayashi Issa follows Bashō and Buson."),
  ]),
];
