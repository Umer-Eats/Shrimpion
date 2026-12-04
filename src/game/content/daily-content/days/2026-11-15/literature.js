import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'anna'),
  T('aeneid', 'The Aeneid', [
    F("Who wrote the Aeneid?", "Virgil", ["Homer", "Ovid", "Horace"], "Virgil wrote the Aeneid."),
    F("Which language is the Aeneid written in?", "Latin", ["Greek", "Italian", "Hebrew"], "The Aeneid is written in Latin."),
    F("From which burning city does Aeneas flee?", "Troy", ["Carthage", "Athens", "Sparta"], "Aeneas flees burning Troy."),
    F("Which queen of Carthage loves Aeneas?", "Dido", ["Helen", "Cleopatra", "Penelope"], "Queen Dido loves Aeneas."),
    F("Whose ancestor does Aeneas become?", "the Romans", ["the Greeks", "the Egyptians", "the Persians"], "Aeneas becomes ancestor of the Romans."),
    F("Which emperor did Virgil write the Aeneid for?", "Augustus", ["Nero", "Julius Caesar", "Trajan"], "Virgil wrote the Aeneid during the reign of the Roman emperor Augustus."),
  ]),
  T('brothers-karamazov', 'The Brothers Karamazov', [
    F("Who wrote The Brothers Karamazov?", "Fyodor Dostoevsky", ["Leo Tolstoy", "Anton Chekhov", "Ivan Turgenev"], "Fyodor Dostoevsky wrote The Brothers Karamazov."),
    F("How many legitimate Karamazov brothers are there?", "three", ["two", "four", "five"], "In The Brothers Karamazov, Fyodor Karamazov has three legitimate sons."),
    F("Which crime is at the center of the novel?", "a father's murder", ["a bank robbery", "a kidnapping", "a fraud"], "At the Brothers Karamazov’s center is a father's murder."),
    F("Which brother is a gentle monk novice?", "Alyosha", ["Dmitri", "Ivan", "Smerdyakov"], "Alyosha is the gentle novice."),
    F("Which famous chapter features a Spanish church official?", "The Grand Inquisitor", ["The Overcoat", "The Nose", "The Gambler"], "The Grand Inquisitor features that official."),
    F("Which country is the novel set in?", "Russia", ["Poland", "Germany", "France"], "The Brothers Karamazov is set in Russia."),
  ]),
  T('moliere', 'Molière', [
    F("Which country was Molière from?", "France", ["Italy", "Spain", "Belgium"], "Molière was from France."),
    F("What kind of plays is Molière famous for?", "comedies", ["tragedies", "operas", "mysteries"], "Molière is famous for comedies."),
    F("Which Molière play mocks a religious hypocrite?", "Tartuffe", ["The Miser", "The Misanthrope", "Don Juan"], "Tartuffe mocks a hypocrite."),
    F("Which Molière play is about a man who hoards money?", "The Miser", ["Tartuffe", "The Imaginary Invalid", "The Learned Ladies"], "The Miser is about hoarding money."),
    F("What was Molière's real name?", "Jean-Baptiste Poquelin", ["Jean Racine", "Pierre Corneille", "François Villon"], "Molière’s real name was Jean-Baptiste Poquelin."),
    F("How did Molière die?", "after playing a sick man", ["in a duel", "at sea", "in prison"], "Molière fell ill and died after playing a sick man on stage."),
  ]),
  T('ts-eliot', 'T. S. Eliot', [
    F("Which long Eliot poem begins April is the cruellest month?", "The Waste Land", ["Four Quartets", "Prufrock", "The Hollow Men"], "T. S. Eliot’s The Waste Land begins April is the cruellest month."),
    F("Which hit musical is based on Eliot's cat poems?", "Cats", ["Les Misérables", "Evita", "Chicago"], "The musical Cats is based on his poems."),
    F("In which country was Eliot born?", "USA", ["England", "Ireland", "Canada"], "T. S. Eliot was born in the USA."),
    F("Which country did Eliot move to and become a citizen of?", "England", ["France", "Ireland", "Scotland"], "Eliot became a citizen of England."),
    F("Which prize did Eliot win in 1948?", "Nobel Prize", ["Pulitzer", "Booker", "Oscar"], "T. S. Eliot won the Nobel Prize in 1948."),
    F("In The Hollow Men, the world ends not with a bang but a...?", "whimper", ["sigh", "song", "scream"], "The world ends not with a bang but a whimper."),
  ]),
  T('gothic-fiction', 'Gothic Fiction', [
    F("Which novel is often called the first Gothic novel?", "The Castle of Otranto", ["Dracula", "Frankenstein", "Rebecca"], "The Castle of Otranto is often called the first."),
    F("Which Irish author wrote Dracula in 1897?", "Bram Stoker", ["Mary Shelley", "Edgar Allan Poe", "Robert Louis Stevenson"], "Bram Stoker wrote Dracula in 1897."),
    F("Which settings are typical of Gothic fiction?", "castles and ruins", ["beaches", "offices", "spaceships"], "Gothic tales favor castles and ruins."),
    F("Which Ann Radcliffe novel is a Gothic classic?", "The Mysteries of Udolpho", ["Emma", "Evelina", "Pamela"], "The Ann Radcliffe novel The Mysteries of Udolpho is a classic."),
    F("Which Jane Austen novel spoofs Gothic fiction?", "Northanger Abbey", ["Persuasion", "Emma", "Mansfield Park"], "Northanger Abbey spoofs Gothic fiction."),
    F("Which American wrote The Fall of the House of Usher?", "Edgar Allan Poe", ["Washington Irving", "Nathaniel Hawthorne", "H. P. Lovecraft"], "Edgar Allan Poe wrote The Fall of the House of Usher."),
  ]),
  T('the-giver', 'The Giver', [
    F("Who wrote The Giver?", "Lois Lowry", ["Suzanne Collins", "Madeleine L'Engle", "Katherine Paterson"], "Lois Lowry wrote The Giver."),
    F("What is the boy hero of The Giver called?", "Jonas", ["Gabriel", "Asher", "Thomas"], "The boy hero of The Giver is called Jonas."),
    F("What job is Jonas given?", "Receiver of Memory", ["Nurturer", "Pilot", "Elder"], "In The Giver, Jonas becomes the Receiver of Memory."),
    F("What can't most people in Jonas's community see?", "colors", ["faces", "the sky", "words"], "In The Giver, most people in Jonas’s community cannot see colors."),
    F("What is the word for being sent away, really death?", "release", ["retire", "rest", "relocate"], "Being sent away is called release."),
    F("Which baby does Jonas save?", "Gabriel", ["Lily", "Fiona", "Rosemary"], "Jonas saves baby Gabriel."),
  ]),
];
