import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'musketeers'),
  T('adichie', 'Chimamanda Ngozi Adichie', [
    F("Which country is Chimamanda Ngozi Adichie from?", "Nigeria", ["Ghana", "Kenya", "Senegal"], "Adichie is from Nigeria."),
    F("Which novel by Adichie is set in the Biafran War?", "Half of a Yellow Sun", ["Purple Hibiscus", "Americanah", "Things Fall Apart"], "She wrote Half of a Yellow Sun."),
    F("Which novel follows Ifemelu to America?", "Americanah", ["Purple Hibiscus", "Homegoing", "Open City"], "Ifemelu's story is Americanah."),
    F("Which TED talk by Adichie became a book?", "All Be Feminists", ["A Single Story", "Lean In", "Dear Ijeawele"], "Her talk We Should All Be Feminists became a book."),
    F("Which pop star sampled Adichie's talk?", "Beyoncé", ["Rihanna", "Adele", "Taylor Swift"], "Beyoncé sampled it."),
    F("Which was Adichie's first novel?", "Purple Hibiscus", ["Americanah", "Half of a Yellow Sun", "Zikora"], "Her first was Purple Hibiscus."),
  ]),
  T('thomas-mann', 'Thomas Mann', [
    F("Which country was Thomas Mann from?", "Germany", ["Austria", "Switzerland", "Czechia"], "Mann was from Germany."),
    F("Which novel by Mann is set in a Swiss sanatorium?", "The Magic Mountain", ["Buddenbrooks", "Doctor Faustus", "Death in Venice"], "He wrote The Magic Mountain."),
    F("Which novella by Mann is set in Venice?", "Death in Venice", ["The Magic Mountain", "Tonio Kröger", "Mario"], "He wrote Death in Venice."),
    F("Which family saga won Mann fame?", "Buddenbrooks", ["The Forsytes", "Middlemarch", "The Leopard"], "Buddenbrooks won him fame."),
    F("In which year did Mann win the Nobel Prize?", "1929", ["1909", "1949", "1959"], "He won in 1929."),
    F("Which country did Mann flee to from the Nazis?", "USA", ["UK", "Sweden", "Brazil"], "He fled to the USA."),
  ]),
  T('antigone', 'Antigone', [
    F("Which tragedian wrote Antigone around 441 BC?", "Sophocles", ["Euripides", "Aeschylus", "Homer"], "Sophocles wrote Antigone."),
    F("What does Antigone insist on doing for her brother?", "burying him", ["avenging him", "freeing him", "crowning him"], "She insists on burying him."),
    F("Which king forbids the burial?", "Creon", ["Oedipus", "Theseus", "Agamemnon"], "King Creon forbids it."),
    F("Who is Antigone's father?", "Oedipus", ["Creon", "Laius", "Jason"], "Her father is Oedipus."),
    F("Which city is Antigone set in?", "Thebes", ["Athens", "Sparta", "Troy"], "It is set in Thebes."),
    F("Which French playwright rewrote Antigone in 1944?", "Jean Anouilh", ["Jean Cocteau", "Jean Racine", "Jean Genet"], "Jean Anouilh rewrote it."),
  ]),
  T('mabinogion', 'The Mabinogion', [
    F("Which country's tales are in the Mabinogion?", "Wales", ["Ireland", "Scotland", "Brittany"], "The tales come from Wales."),
    F("Which legendary king appears in the Mabinogion?", "Arthur", ["Lear", "Macbeth", "Cole"], "King Arthur appears."),
    F("Who translated the Mabinogion into English in the 1840s?", "Lady Charlotte Guest", ["Lady Gregory", "Lady Wilde", "Lady Byron"], "Lady Charlotte Guest translated it."),
    F("Which woman is made from flowers in the tales?", "Blodeuwedd", ["Rhiannon", "Branwen", "Arianrhod"], "Blodeuwedd is made from flowers."),
    F("Which woman rides a white horse no one can catch?", "Rhiannon", ["Branwen", "Blodeuwedd", "Olwen"], "Rhiannon rides it."),
    F("How many branches are in the core Mabinogi?", "four", ["two", "seven", "twelve"], "The core has four branches."),
  ]),
  T('penguin-books', 'Penguin Books', [
    F("Who founded Penguin Books?", "Allen Lane", ["Victor Gollancz", "John Murray", "Jonathan Cape"], "Allen Lane founded Penguin."),
    F("In which year did Penguin launch?", "1935", ["1905", "1955", "1975"], "Penguin launched in 1935."),
    F("What was cheap about early Penguins?", "paperbacks", ["hardbacks", "e-books", "audio"], "They were cheap paperbacks."),
    F("How much did early Penguins cost?", "sixpence", ["a pound", "a shilling", "a penny"], "They cost sixpence."),
    F("Where did Lane get the idea, waiting for a train?", "Exeter station", ["King's Cross", "Paddington", "Victoria"], "He had the idea at Exeter station."),
    F("Which colour meant fiction on Penguin covers?", "orange", ["green", "blue", "red"], "Fiction had orange covers."),
  ]),
  T('unfinished-novels', 'Unfinished Novels', [
    F("Which Dickens mystery was left unfinished?", "Edwin Drood", ["Bleak House", "Little Dorrit", "Our Mutual Friend"], "He left The Mystery of Edwin Drood unfinished."),
    F("Which Kafka novel was published unfinished?", "The Castle", ["The Trial only", "Metamorphosis", "Amerika only"], "The Castle was left unfinished."),
    F("Which friend refused to burn Kafka's manuscripts?", "Max Brod", ["Franz Werfel", "Martin Buber", "Felice Bauer"], "Max Brod refused."),
    F("Which Austen novel was left unfinished?", "Sanditon", ["Persuasion", "Emma", "Mansfield Park"], "Sanditon was left unfinished."),
    F("Which Fitzgerald novel about Hollywood was unfinished?", "The Last Tycoon", ["Tender Is the Night", "The Beautiful and Damned", "This Side of Paradise"], "The Last Tycoon was unfinished."),
    F("Which Chaucer work stops partway?", "The Canterbury Tales", ["Troilus", "Parliament of Fowls", "The Book of the Duchess"], "The Canterbury Tales stops partway."),
  ]),
];
