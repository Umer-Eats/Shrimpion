import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'huckfinn'),
  T('mahabharata', 'The Mahabharata', [
    F("Which country does the Mahabharata come from?", "India", ["China", "Persia", "Greece"], "The Mahabharata comes from India."),
    F("What makes the Mahabharata famous for its size?", "longest epic poem", ["shortest poem", "oldest book", "first novel"], "The Mahabharata is the world's longest epic poem."),
    F("Which two families fight in the Mahabharata?", "Pandavas and Kauravas", ["Montagues and Capulets", "Greeks and Trojans", "Starks and Lannisters"], "In the Mahabharata, the Pandavas and Kauravas fight."),
    F("Which sacred text is part of the Mahabharata?", "Bhagavad Gita", ["Rig Veda", "Ramayana", "Upanishads"], "The sacred Hindu text Bhagavad Gita is part of the Mahabharata."),
    F("Which god advises Arjuna in the Gita?", "Krishna", ["Rama", "Shiva", "Indra"], "Krishna advises Arjuna."),
    F("Which sage is said to have composed the Mahabharata?", "Vyasa", ["Valmiki", "Kalidasa", "Tulsidas"], "The sage Vyasa is traditionally credited with composing the Mahabharata."),
  ]),
  T('uncle-toms-cabin', "Uncle Tom's Cabin", [
    F("Who wrote Uncle Tom's Cabin?", "Harriet Beecher Stowe", ["Louisa May Alcott", "Mark Twain", "Frederick Douglass"], "Harriet Beecher Stowe wrote Uncle Tom's Cabin."),
    F("Which practice did the novel attack?", "slavery", ["child labor", "war", "drinking"], "The novel attacked slavery."),
    F("In which year was Uncle Tom's Cabin published?", "1852", ["1812", "1882", "1902"], "Uncle Tom's Cabin was published in 1852."),
    F("Which enslaved mother escapes across an icy river?", "Eliza", ["Topsy", "Eva", "Chloe"], "Eliza escapes across the icy Ohio River."),
    F("Which cruel plantation owner buys Tom?", "Simon Legree", ["Augustine St. Clare", "Mr. Shelby", "Haley"], "Simon Legree buys Tom."),
    F("Which president supposedly called Stowe the little woman who started a war?", "Abraham Lincoln", ["Ulysses Grant", "Andrew Johnson", "James Buchanan"], "According to a popular but unverified story, Abraham Lincoln called Harriet Beecher Stowe the little woman who started a war."),
  ]),
  T('tennessee-williams', 'Tennessee Williams', [
    F("What did Tennessee Williams mostly write?", "plays", ["poems", "novels", "songs"], "Tennessee Williams mostly wrote plays."),
    F("Which Williams play features Blanche DuBois?", "A Streetcar Named Desire", ["The Glass Menagerie", "Summer and Smoke", "Orpheus Descending"], "Blanche appears in A Streetcar Named Desire."),
    F("Which Williams play has glass animal figurines?", "The Glass Menagerie", ["Cat on a Hot Tin Roof", "Sweet Bird of Youth", "Baby Doll"], "Tennessee Williams’s play The Glass Menagerie has glass animal figurines."),
    F("Which play features Maggie the Cat?", "Cat on a Hot Tin Roof", ["The Rose Tattoo", "Suddenly, Last Summer", "Camino Real"], "Maggie appears in Cat on a Hot Tin Roof."),
    F("What was Tennessee Williams's real first name?", "Thomas", ["Tennyson", "William", "Theodore"], "Tennessee Williams’ real first name was Thomas."),
    F("In which city is A Streetcar Named Desire set?", "New Orleans", ["Memphis", "St. Louis", "Atlanta"], "A Streetcar Named Desire is set in New Orleans."),
  ]),
  T('william-blake', 'William Blake', [
    F("Which country was William Blake from?", "England", ["Scotland", "Ireland", "Wales"], "William Blake was from England."),
    F("Which Blake poem asks who could frame thy fearful symmetry?", "The Tyger", ["The Lamb", "London", "Jerusalem"], "The Tyger asks about fearful symmetry."),
    F("Which Blake collection pairs with Songs of Experience?", "Songs of Innocence", ["Lyrical Ballads", "Paradise Lost", "Leaves of Grass"], "William Blake wrote Songs of Innocence and Experience."),
    F("Besides poetry, what was Blake's art?", "painting and engraving", ["sculpture", "music", "architecture"], "William Blake was also a master of painting and engraving."),
    F("Which Blake poem became an English anthem?", "Jerusalem", ["The Tyger", "London", "The Sick Rose"], "William Blake’s poem Jerusalem became an anthem."),
    F("Which famous Blake image shows a god measuring with a compass?", "The Ancient of Days", ["Newton", "The Ghost of a Flea", "The Great Red Dragon"], "The Ancient of Days shows a god with a compass."),
  ]),
  T('dune-novel', 'Dune the Novel', [
    F("Who wrote Dune?", "Frank Herbert", ["Isaac Asimov", "Arthur C. Clarke", "Ray Bradbury"], "Frank Herbert wrote Dune."),
    F("What is the desert planet in Dune called?", "Arrakis", ["Tatooine", "Caladan", "Giedi Prime"], "The desert planet in Dune is called Arrakis."),
    F("What valuable substance comes only from Arrakis?", "spice", ["gold", "water", "oil"], "The spice comes only from Arrakis."),
    F("What is the hero of Dune called?", "Paul Atreides", ["Luke Skywalker", "Duncan Idaho", "Leto"], "The hero of Dune is called Paul Atreides."),
    F("What giant creatures live under the sands?", "sandworms", ["dragons", "sharks", "spiders"], "Giant sandworms live under the sands."),
    F("What do the Fremen call the giant worms?", "Shai-Hulud", ["Mahdi", "Muad'Dib", "Kwisatz"], "The Fremen call them Shai-Hulud."),
  ]),
  T('charlie-chocolate', 'Charlie and the Chocolate Factory', [
    F("Who wrote Charlie and the Chocolate Factory?", "Roald Dahl", ["Enid Blyton", "C. S. Lewis", "Dr. Seuss"], "Roald Dahl wrote Charlie and the Chocolate Factory."),
    F("Who owns the chocolate factory?", "Willy Wonka", ["Mr. Bucket", "Mr. Slugworth", "Augustus Gloop"], "Willy Wonka owns the factory."),
    F("What does Charlie find to win a factory tour?", "a Golden Ticket", ["a silver coin", "a map", "a key"], "Charlie finds a Golden Ticket."),
    F("Which small workers run the factory?", "Oompa-Loompas", ["elves", "gnomes", "Minions"], "Oompa-Loompas run the factory."),
    F("Which greedy boy falls into the chocolate river?", "Augustus Gloop", ["Mike Teavee", "Veruca Salt", "Grandpa Joe"], "In Charlie and the Chocolate Factory, Augustus Gloop falls into Willy Wonka's chocolate river."),
    F("What does Violet Beauregarde turn into?", "a blueberry", ["a gumball", "a lemon", "a cherry"], "Violet turns into a blueberry."),
  ]),
];
