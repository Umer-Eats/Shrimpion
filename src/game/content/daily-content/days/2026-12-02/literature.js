import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'scarlet'),
  ...lib('literature', 'matilda'),
  ...lib('literature', 'narnia'),
  ...lib('literature', 'sense'),
  T('isabel-allende', 'Isabel Allende', [
    F("Which country is Isabel Allende linked to?", "Chile", ["Peru", "Argentina", "Colombia"], "Isabel Allende is linked to Chile."),
    F("Which family saga was Allende's first novel?", "The House of the Spirits", ["One Hundred Years", "Paula", "Eva Luna"], "Isabel Allende’s first novel, The House of the Spirits, is a multigenerational family saga."),
    F("Which Chilean president was Allende's relative?", "Salvador Allende", ["Pinochet", "Bachelet", "Piñera"], "Chilean president Salvador Allende was a cousin of author Isabel Allende’s father."),
    F("Which memoir did Allende write for her dying daughter?", "Paula", ["Eva Luna", "Zorro", "Inés"], "Isabel Allende began her memoir Paula as a letter to her gravely ill daughter, who later died."),
    F("Which masked hero did Allende write a novel about?", "Zorro", ["Batman", "Robin Hood", "Lone Ranger"], "Isabel Allende wrote a novel about the masked hero Zorro."),
    F("Which day does Allende start every new book?", "January 8", ["January 1", "Easter", "her birthday"], "Isabel Allende traditionally starts each new book on January 8."),
  ]),
  T('truman-capote', 'Truman Capote', [
    F("Which nonfiction book about a Kansas murder did Capote write?", "In Cold Blood", ["The Executioner's Song", "Helter Skelter", "Zodiac"], "Truman Capote’s nonfiction book In Cold Blood recounts the murder of a Kansas family."),
    F("Which childhood friend of Capote wrote To Kill a Mockingbird?", "Harper Lee", ["Flannery O'Connor", "Carson McCullers", "Eudora Welty"], "Truman Capote’s childhood friend Harper Lee wrote To Kill a Mockingbird."),
    F("Which character in Mockingbird is based on Capote?", "Dill", ["Jem", "Boo", "Atticus"], "The character Dill in To Kill a Mockingbird was based on a young Truman Capote."),
    F("What did Capote call In Cold Blood's new form?", "nonfiction novel", ["crime diary", "true story", "news novel"], "Truman Capote described In Cold Blood as a nonfiction novel."),
    F("Which famous party did Capote throw in 1966?", "Black and White Ball", ["Gold Ball", "Masked Gala", "Red Party"], "In 1966, Truman Capote threw the Black and White Ball in New York City."),
    F("Which actor won an Oscar playing Capote?", "Philip Seymour Hoffman", ["Toby Jones", "Daniel Day-Lewis", "Sean Penn"], "Philip Seymour Hoffman won the Best Actor Oscar for playing Truman Capote in the film Capote."),
  ]),
  T('twelve-days', 'The Twelve Days of Christmas', [
    F("What gift comes on the first day of Christmas?", "a partridge", ["two doves", "a swan", "a goose"], "In the carol The Twelve Days of Christmas, the true love gives a partridge in a pear tree on the first day of Christmas."),
    F("How many gifts are given in total in the song?", "364", ["78", "12", "100"], "The Twelve Days of Christmas counts 364 gifts in total when the repeated gifts in every verse are included."),
    F("What does my true love give on the fifth day?", "five gold rings", ["five swans", "five geese", "five lords"], "On the fifth day in The Twelve Days of Christmas, the true love gives five gold rings."),
    F("When do the Twelve Days of Christmas start?", "December 25", ["December 1", "December 12", "January 1"], "The Twelve Days of Christmas start on December 25."),
    F("Which feast ends the Twelve Days?", "Epiphany", ["Easter", "Advent", "Lent"], "The Twelve Days of Christmas end at Epiphany."),
    F("What kind of birds are the four calling birds?", "blackbirds", ["robins", "doves", "parrots"], "Early lyrics for The Twelve Days of Christmas list four colly birds, meaning blackbirds, where later versions list four calling birds."),
  ]),
];
