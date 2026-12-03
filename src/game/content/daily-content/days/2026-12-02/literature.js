import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'scarlet'),
  ...lib('literature', 'matilda'),
  ...lib('literature', 'narnia'),
  ...lib('literature', 'sense'),
  T('isabel-allende', 'Isabel Allende', [
    F("Which country is Isabel Allende linked to?", "Chile", ["Peru", "Argentina", "Colombia"], "Isabel Allende is linked to Chile."),
    F("Which family saga was Allende's first novel?", "The House of the Spirits", ["One Hundred Years", "Paula", "Eva Luna"], "Isabel Allende’s first novel was The House of the Spirits."),
    F("Which Chilean president was Allende's relative?", "Salvador Allende", ["Pinochet", "Bachelet", "Piñera"], "Salvador Allende was her father's cousin."),
    F("Which memoir did Allende write for her dying daughter?", "Paula", ["Eva Luna", "Zorro", "Inés"], "Isabel Allende wrote Paula for her daughter."),
    F("Which masked hero did Allende write a novel about?", "Zorro", ["Batman", "Robin Hood", "Lone Ranger"], "Isabel Allende wrote a novel about Zorro."),
    F("Which day does Allende start every new book?", "January 8", ["January 1", "Easter", "her birthday"], "Isabel Allende always starts on January 8."),
  ]),
  T('truman-capote', 'Truman Capote', [
    F("Which nonfiction book about a Kansas murder did Capote write?", "In Cold Blood", ["The Executioner's Song", "Helter Skelter", "Zodiac"], "Truman Capote wrote In Cold Blood."),
    F("Which childhood friend of Capote wrote To Kill a Mockingbird?", "Harper Lee", ["Flannery O'Connor", "Carson McCullers", "Eudora Welty"], "Harper Lee was his friend."),
    F("Which character in Mockingbird is based on Capote?", "Dill", ["Jem", "Boo", "Atticus"], "Dill is based on Truman Capote."),
    F("What did Capote call In Cold Blood's new form?", "nonfiction novel", ["crime diary", "true story", "news novel"], "Truman Capote called it a nonfiction novel."),
    F("Which famous party did Capote throw in 1966?", "Black and White Ball", ["Gold Ball", "Masked Gala", "Red Party"], "Truman Capote threw the Black and White Ball."),
    F("Which actor won an Oscar playing Capote?", "Philip Seymour Hoffman", ["Toby Jones", "Daniel Day-Lewis", "Sean Penn"], "Philip Seymour Hoffman won for it."),
  ]),
  T('twelve-days', 'The Twelve Days of Christmas', [
    F("What gift comes on the first day of Christmas?", "a partridge", ["two doves", "a swan", "a goose"], "The Twelve Days of Christmas is a partridge in a pear tree."),
    F("How many gifts are given in total in the song?", "364", ["78", "12", "100"], "Adding them all gives 364."),
    F("What does my true love give on the fifth day?", "five gold rings", ["five swans", "five geese", "five lords"], "Day five brings five gold rings."),
    F("When do the Twelve Days of Christmas start?", "December 25", ["December 1", "December 12", "January 1"], "The Twelve Days of Christmas start on December 25."),
    F("Which feast ends the Twelve Days?", "Epiphany", ["Easter", "Advent", "Lent"], "The Twelve Days of Christmas end at Epiphany."),
    F("What kind of birds are the four calling birds?", "blackbirds", ["robins", "doves", "parrots"], "The four calling birds were once colly birds, or blackbirds."),
  ]),
];
