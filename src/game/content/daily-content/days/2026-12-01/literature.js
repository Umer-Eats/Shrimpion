import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'beloved'),
  ...lib('literature', 'handmaid'),
  ...lib('literature', 'animalfarm'),
  T('ishiguro', 'Kazuo Ishiguro', [
    F("Which country was Kazuo Ishiguro born in?", "Japan", ["China", "England", "Korea"], "Kazuo Ishiguro born was in Japan."),
    F("Which novel follows the butler Stevens?", "The Remains of the Day", ["Never Let Me Go", "Klara and the Sun", "Atonement"], "Stevens narrates The Remains of the Day."),
    F("Which novel is set at the school Hailsham?", "Never Let Me Go", ["The Buried Giant", "Atonement", "Saturday"], "Hailsham is the school in Never Let Me Go."),
    F("Which prize did Ishiguro win in 2017?", "Nobel Prize", ["Pulitzer", "Booker only", "Hugo"], "Kazuo Ishiguro won the Nobel Prize in 2017."),
    F("What kind of being narrates Klara and the Sun?", "an AI friend", ["a ghost", "a cat", "a tree"], "In Kazuo Ishiguro’s Klara and the Sun, the narrator Klara is an AI friend."),
    F("Who starred as the butler in the film?", "Anthony Hopkins", ["Michael Caine", "Ian McKellen", "Ralph Fiennes"], "Anthony Hopkins played the butler Stevens in the film of The Remains of the Day."),
  ]),
  T('borges', 'Jorge Luis Borges', [
    F("Which country was Jorge Luis Borges from?", "Argentina", ["Chile", "Spain", "Mexico"], "Jorge Luis Borges was from Argentina."),
    F("Which story imagines a library of every possible book?", "The Library of Babel", ["The Aleph", "The Garden", "Funes"], "The Library of Babel holds every book."),
    F("Which national institution did Borges direct?", "National Library", ["University", "Senate", "Museum"], "Jorge Luis Borges directed the National Library."),
    F("Which sense did Borges lose in later life?", "sight", ["hearing", "smell", "taste"], "Jorge Luis Borges lost his sight in later life."),
    F("Which story is about a point that holds all points?", "The Aleph", ["The Zahir", "Ficciones", "The Mirror"], "Jorge Luis Borges’s story The Aleph is about a point that holds all points."),
    F("Which story collection from 1944 made Borges famous?", "Ficciones", ["Labyrinths", "El Hacedor", "Dreamtigers"], "Ficciones, Jorge Luis Borges’s 1944 collection of short stories, helped establish his literary reputation."),
  ]),
  T('jabberwocky', 'Jabberwocky', [
    F("Which book contains the poem Jabberwocky?", "Looking-Glass", ["Wonderland", "Snark", "Sylvie and Bruno"], "Jabberwocky appears in Through the Looking-Glass."),
    F("Which word from Jabberwocky blends chuckle and snort?", "chortle", ["galumph", "frabjous", "burble"], "Lewis Carroll coined chortle, a blend of chuckle and snort, in Jabberwocky."),
    F("What weapon slays the Jabberwock?", "vorpal sword", ["golden axe", "magic spear", "silver bow"], "In Lewis Carroll's poem Jabberwocky, the hero slays the Jabberwock with a vorpal sword."),
    F("Which egghead explains the poem to Alice?", "Humpty Dumpty", ["the Cheshire Cat", "the White Knight", "the Red Queen"], "In Through the Looking-Glass, Humpty Dumpty explains some invented words in Jabberwocky to Alice."),
    F("What did Carroll call words like slithy?", "portmanteau", ["acronym", "palindrome", "spoonerism"], "Carroll called them portmanteau words."),
    F("Which word means wildly happy in the poem?", "frabjous", ["mimsy", "slithy", "uffish"], "O frabjous day! means a happy day."),
  ]),
  T('hound-baskervilles', 'The Hound of the Baskervilles', [
    F("Who wrote The Hound of the Baskervilles?", "Arthur Conan Doyle", ["Agatha Christie", "Wilkie Collins", "G.K. Chesterton"], "The Hound of the Baskervilles was written by Arthur Conan Doyle."),
    F("Which moor is the novel set on?", "Dartmoor", ["Exmoor", "Bodmin", "Yorkshire Moors"], "The Hound of the Baskervilles takes place on Dartmoor."),
    F("What does the legend say haunts the Baskervilles?", "a giant hound", ["a ghost", "a witch", "a wolf"], "In the legend told in The Hound of the Baskervilles, a giant hound haunts the Baskerville family."),
    F("Who does Holmes send ahead to Baskerville Hall?", "Watson", ["Lestrade", "Mycroft", "Mrs. Hudson"], "Holmes sends Watson ahead."),
    F("What made the hound glow?", "phosphorus", ["paint", "moonlight", "fire"], "The villain in The Hound of the Baskervilles made the dog appear to glow by coating it with phosphorus."),
    F("Which escaped convict hides out on the moor?", "Selden", ["Stapleton", "Barrymore", "Moriarty"], "The convict Selden is the butler's wife's brother."),
  ]),
];
