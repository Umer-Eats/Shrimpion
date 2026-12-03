import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'crime'),
  T('divine-comedy', 'The Divine Comedy', [
    F("Who wrote The Divine Comedy?", "Dante Alighieri", ["Petrarch", "Boccaccio", "Virgil"], "Dante Alighieri wrote The Divine Comedy."),
    F("What is the first part of the Divine Comedy called?", "Inferno", ["Purgatorio", "Paradiso", "Vita Nuova"], "The first part is Inferno, a journey through Hell."),
    F("Which Roman poet guides Dante through Hell?", "Virgil", ["Ovid", "Horace", "Homer"], "The Roman poet Virgil guides Dante through Hell."),
    F("How many circles of Hell does Dante describe?", "nine", ["seven", "ten", "twelve"], "Dante describes nine circles of Hell."),
    F("Who guides Dante through Paradise?", "Beatrice", ["Laura", "Fiammetta", "Francesca"], "Beatrice guides Dante through Paradise."),
    F("What is the innermost circle of Hell made of?", "ice", ["fire", "mud", "stone"], "The innermost circle is frozen ice, where Satan is trapped."),
  ]),
  T('song-of-solomon', 'Song of Solomon (novel)', [
    F("Who wrote the 1977 novel Song of Solomon?", "Toni Morrison", ["Alice Walker", "Maya Angelou", "Zora Neale Hurston"], "Toni Morrison wrote Song of Solomon in 1977."),
    F("What is the hero of Song of Solomon nicknamed?", "Milkman", ["Guitar", "Pilate", "Macon"], "The hero, Macon Dead III, is nicknamed Milkman."),
    F("Which prize did Morrison win in 1993?", "Nobel Prize", ["Booker Prize", "Pulitzer Prize only", "Hugo Award"], "Morrison won the Nobel Prize in Literature in 1993."),
    F("What does Milkman's ancestor Solomon reportedly do?", "fly", ["swim", "sing", "vanish"], "Legend says his ancestor Solomon could fly back to Africa."),
    F("Which Morrison novel won the Pulitzer Prize in 1988?", "Beloved", ["Jazz", "Sula", "Paradise"], "Beloved won Morrison the Pulitzer Prize in 1988."),
    F("What is Milkman's aunt, born without a navel, named?", "Pilate", ["Ruth", "Hagar", "Corinthians"], "Milkman's aunt, born without a navel, named is Pilate."),
  ]),
  T('waiting-for-godot', 'Waiting for Godot', [
    F("Who wrote Waiting for Godot?", "Samuel Beckett", ["Harold Pinter", "Eugène Ionesco", "Jean Genet"], "Samuel Beckett wrote Waiting for Godot."),
    F("Does Godot ever arrive?", "no", ["yes, at the end", "yes, in act one", "only as a voice"], "Waiting for Godot never arrives, and the answer is no."),
    F("What are the two main tramps called?", "Vladimir and Estragon", ["Pozzo and Lucky", "Hamm and Clov", "Nagg and Nell"], "The two tramps are Vladimir and Estragon."),
    F("In which language did Beckett first write the play?", "French", ["English", "Irish", "German"], "Samuel Beckett first wrote Waiting for Godot in French."),
    F("Which type of theater is Godot famous for?", "Theatre of the Absurd", ["kitchen-sink drama", "melodrama", "farce"], "Godot is a landmark of the Theatre of the Absurd."),
    F("Which prison staged a famous 1957 performance of Godot?", "San Quentin", ["Alcatraz", "Sing Sing", "Folsom"], "Inmates at San Quentin saw Godot in 1957 and understood it at once."),
  ]),
  T('sylvia-plath', 'Sylvia Plath', [
    F("Which Plath novel follows a young woman's breakdown?", "The Bell Jar", ["Ariel", "The Colossus", "Mrs Dalloway"], "The Bell Jar follows Esther Greenwood's breakdown."),
    F("Which poetry collection was published after Plath's death?", "Ariel", ["The Colossus", "Crossing the Water", "Winter Trees"], "Ariel was published in 1965, after her death."),
    F("Which English poet was Plath's husband?", "Ted Hughes", ["Philip Larkin", "Seamus Heaney", "W. H. Auden"], "The poet Ted Hughes was Sylvia Plath's husband."),
    F("Which country was Plath from?", "United States", ["England", "Canada", "Ireland"], "Sylvia Plath was from the United States."),
    F("Which prize did Plath win posthumously in 1982?", "Pulitzer Prize", ["Nobel Prize", "Booker Prize", "T. S. Eliot Prize"], "Sylvia Plath won the Pulitzer Prize posthumously in 1982."),
    F("Which poem begins You do not do, you do not do?", "Daddy", ["Lady Lazarus", "Morning Song", "Tulips"], "Sylvia Plath’s poem Daddy begins You do not do, you do not do."),
  ]),
  T('isaac-asimov', 'Isaac Asimov', [
    F("Which genre is Isaac Asimov famous for?", "science fiction", ["romance", "westerns", "horror"], "Isaac Asimov is famous for science fiction."),
    F("How many laws of robotics did Asimov create?", "three", ["two", "four", "five"], "Isaac Asimov created three laws of robotics."),
    F("Which series follows the fall of a Galactic Empire?", "Foundation", ["Dune", "Hyperion", "Culture"], "The Foundation series follows the fall of a Galactic Empire."),
    F("Which story collection introduced the laws of robotics?", "I, Robot", ["The Caves of Steel", "Nightfall", "The Gods Themselves"], "I, Robot gathered Asimov's robot stories."),
    F("About how many books did Asimov write or edit?", "about 500", ["about 50", "about 100", "about 2,000"], "Isaac Asimov wrote or edited about 500 books."),
    F("What is the fictional science of predicting history in Foundation?", "psychohistory", ["chronology", "futurology", "astrology"], "Hari Seldon invents psychohistory to predict the future."),
  ]),
  T('wind-in-the-willows', 'The Wind in the Willows', [
    F("Who wrote The Wind in the Willows?", "Kenneth Grahame", ["A. A. Milne", "Beatrix Potter", "Roald Dahl"], "Kenneth Grahame wrote The Wind in the Willows."),
    F("Which animal loves boating on the river?", "Ratty", ["Mole", "Badger", "Toad"], "Ratty is the water vole who loves boating in The Wind in the Willows."),
    F("Which reckless animal is obsessed with motor cars?", "Toad", ["Mole", "Ratty", "Badger"], "Mr. Toad is obsessed with motor cars."),
    F("What is the name of Toad's grand house?", "Toad Hall", ["Toad Manor", "Toad Castle", "Toad Lodge"], "Toad lives at Toad Hall."),
    F("Which animals take over Toad Hall?", "weasels and stoats", ["foxes", "rats", "ferrets only"], "The weasels and stoats take over Toad Hall."),
    F("Where did Kenneth Grahame work by day?", "the Bank of England", ["the British Museum", "a shipyard", "Oxford University"], "Grahame was a secretary at the Bank of England."),
  ]),
];
