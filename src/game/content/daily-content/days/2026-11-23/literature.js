import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'solitude'),
  T('lu-xun', 'Lu Xun', [
    F("Which country was Lu Xun from?", "China", ["Japan", "Korea", "Vietnam"], "Lu Xun was from China."),
    F("Which story by Lu Xun is told by a madman?", "Diary of a Madman", ["The True Story", "Kong Yiji", "Medicine"], "Lu Xun wrote Diary of a Madman."),
    F("Which hapless character did Lu Xun create?", "Ah Q", ["Monkey King", "Lin Daiyu", "Wu Song"], "Lu Xun created Ah Q."),
    F("What did Lu Xun first study in Japan?", "medicine", ["law", "art", "music"], "Lu Xun first studied medicine."),
    F("Which language style did Lu Xun champion?", "vernacular Chinese", ["classical Chinese", "Latin", "Japanese"], "Lu Xun championed vernacular Chinese."),
    F("What is Lu Xun often called?", "father of modern Chinese", ["China's Shakespeare", "the sage", "the poet king"], "Lu Xun is the father of modern Chinese writing."),
  ]),
  T('proust', 'Marcel Proust', [
    F("Which country was Marcel Proust from?", "France", ["Belgium", "Switzerland", "Italy"], "Marcel Proust was from France."),
    F("Which giant novel did Proust write?", "In Search of Lost Time", ["Les Misérables", "Madame Bovary", "The Stranger"], "Marcel Proust wrote In Search of Lost Time, a giant novel."),
    F("Which cake triggers a memory in Proust's novel?", "madeleine", ["croissant", "éclair", "macaron"], "In Marcel Proust’s novel In Search of Lost Time, tasting a madeleine dipped in tea triggers a childhood memory."),
    F("What was Proust's bedroom lined with to block noise?", "cork", ["wool", "lead", "paper"], "Marcel Proust lined it with cork."),
    F("How many volumes is In Search of Lost Time?", "seven", ["three", "five", "twelve"], "Marcel Proust runs seven volumes."),
    F("Which questionnaire is named after Proust?", "Proust Questionnaire", ["Proust Test", "Proust Quiz", "Proust Survey"], "Marcel Proust is the Proust Questionnaire."),
  ]),
  T('hansberry', 'Lorraine Hansberry', [
    F("Which play did Lorraine Hansberry write?", "A Raisin in the Sun", ["Fences", "The Piano Lesson", "Our Town"], "Lorraine Hansberry wrote A Raisin in the Sun."),
    F("Which poet's line gave the play its title?", "Langston Hughes", ["Maya Angelou", "Robert Frost", "Countee Cullen"], "Lorraine Hansberry took the title A Raisin in the Sun from a poem by Langston Hughes."),
    F("Which city is the play set in?", "Chicago", ["New York", "Atlanta", "Detroit"], "Lorraine Hansberry is set in Chicago."),
    F("What was historic about its 1959 Broadway run?", "first by a Black woman", ["first musical", "first in color", "first free show"], "When A Raisin in the Sun opened on Broadway in 1959, it became the first by a Black woman to be produced there, its author being Lorraine Hansberry."),
    F("What is the family's name in the play?", "Younger", ["Walker", "Johnson", "Carter"], "The family at the center of Lorraine Hansberry's A Raisin in the Sun has the surname Younger."),
    F("Which Nina Simone song honors Hansberry?", "Young, Gifted and Black", ["Feeling Good", "Sinnerman", "Four Women"], "Lorraine Hansberry’s song To Be Young, Gifted and Black honors her."),
  ]),
  T('tagore', 'Rabindranath Tagore', [
    F("Which country was Rabindranath Tagore from?", "India", ["Pakistan", "Sri Lanka", "Nepal"], "Rabindranath Tagore was from India."),
    F("In which year did Tagore win the Nobel Prize?", "1913", ["1903", "1923", "1950"], "Rabindranath Tagore won in 1913."),
    F("Which poetry book won Tagore the Nobel?", "Gitanjali", ["Kabuliwala", "Gora", "The Home"], "Rabindranath Tagore’s poetry collection Gitanjali helped bring him the Nobel Prize in Literature."),
    F("How many national anthems did Tagore write?", "two", ["one", "three", "none"], "Rabindranath Tagore wrote two national anthems."),
    F("Which country's anthem is Amar Shonar Bangla?", "Bangladesh", ["India", "Sri Lanka", "Myanmar"], "That anthem belongs to Bangladesh."),
    F("Which university did Tagore found?", "Visva-Bharati", ["Delhi University", "Jadavpur", "Nalanda"], "Rabindranath Tagore founded Visva-Bharati."),
  ]),
  T('nobel-literature', 'The Nobel Prize in Literature', [
    F("Who won the first Nobel Prize in Literature?", "Sully Prudhomme", ["Leo Tolstoy", "Mark Twain", "Rudyard Kipling"], "Sully Prudhomme won the first Nobel Prize in Literature in 1901."),
    F("Which famous Russian was snubbed for the first Nobel?", "Leo Tolstoy", ["Anton Chekhov", "Fyodor Dostoevsky", "Ivan Turgenev"], "Russian novelist Leo Tolstoy was passed over when the first Nobel Prize in Literature went to Sully Prudhomme."),
    F("Which French writer refused the Nobel in 1964?", "Jean-Paul Sartre", ["Albert Camus", "André Gide", "Samuel Beckett"], "French writer Jean-Paul Sartre declined the Nobel Prize in Literature in 1964."),
    F("Which singer-songwriter won in 2016?", "Bob Dylan", ["Leonard Cohen", "Paul Simon", "Joni Mitchell"], "Bob Dylan won the Nobel Prize in Literature in 2016."),
    F("Which British PM won the literature Nobel?", "Winston Churchill", ["Margaret Thatcher", "Tony Blair", "Clement Attlee"], "Winston Churchill won the Nobel Prize in Literature in 1953."),
    F("Which academy chooses the winner?", "Swedish Academy", ["Royal Society", "Norwegian Committee", "French Academy"], "The Swedish Academy chooses the winner of the Nobel Prize in Literature."),
  ]),
  T('banned-books', 'Banned Books', [
    F("Which week celebrates challenged books each fall?", "Banned Books Week", ["Library Week", "Read Week", "Free Book Week"], "Banned Books Week highlights books that have faced challenges or censorship, usually in the fall."),
    F("Which Orwell novel has often been banned?", "Animal Farm", ["Burmese Days", "Coming Up for Air", "Homage to Catalonia"], "The Orwell novel Animal Farm has often been banned."),
    F("Which book-burning novel was itself challenged?", "Fahrenheit 451", ["The Giver", "Brave New World", "1984"], "Fahrenheit 451, a novel about book burning, has itself been challenged in schools."),
    F("Which Joyce novel was banned in the US until 1933?", "Ulysses", ["Dubliners", "Finnegans Wake", "Exiles"], "The Joyce novel Ulysses was banned until 1933."),
    F("Which Salman Rushdie novel brought a fatwa?", "The Satanic Verses", ["Midnight's Children", "Shame", "Fury"], "Salman Rushdie’s novel The Satanic Verses prompted a fatwa against the author."),
    F("Which D. H. Lawrence novel faced a 1960 obscenity trial?", "Lady Chatterley's Lover", ["Sons and Lovers", "Women in Love", "The Rainbow"], "In 1960, publication of D. H. Lawrence’s novel Lady Chatterley's Lover led to an obscenity trial in Britain."),
  ]),
];
