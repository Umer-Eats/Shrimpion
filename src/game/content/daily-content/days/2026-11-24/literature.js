import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'thingsfall'),
  T('soyinka', 'Wole Soyinka', [
    F("Which country is Wole Soyinka from?", "Nigeria", ["Ghana", "Kenya", "South Africa"], "Wole Soyinka is from Nigeria."),
    F("In which year did Soyinka win the Nobel Prize?", "1986", ["1976", "1996", "2006"], "Wole Soyinka won in 1986."),
    F("What was historic about Soyinka's Nobel?", "first African winner", ["youngest ever", "first playwright", "refused"], "Wole Soyinka was the first African winner."),
    F("Which play is about a king's horseman's ritual death?", "King's Horseman", ["The Lion and the Jewel", "Kongi's Harvest", "The Road"], "Wole Soyinka wrote Death and the King's Horseman."),
    F("Which people's myths shape Soyinka's work?", "Yoruba", ["Igbo", "Zulu", "Maasai"], "Yoruba myths shape his work."),
    F("Why was Soyinka jailed in the 1960s?", "Nigerian Civil War", ["theft", "a riot", "his poems"], "Wole Soyinka was jailed during the Nigerian Civil War."),
  ]),
  T('camus', 'Albert Camus', [
    F("Where was Albert Camus born?", "Algeria", ["France", "Morocco", "Tunisia"], "Albert Camus born was in Algeria."),
    F("Which novel begins Mother died today?", "The Stranger", ["The Plague", "The Fall", "Nausea"], "Albert Camus’s The Stranger begins, “Mother died today.”"),
    F("Which novel by Camus is about an epidemic in Oran?", "The Plague", ["The Stranger", "The Fall", "Blindness"], "Albert Camus wrote The Plague."),
    F("Which myth did Camus use for life's absurdity?", "Sisyphus", ["Icarus", "Prometheus", "Narcissus"], "Albert Camus used Sisyphus."),
    F("Which philosophy is Camus linked to?", "absurdism", ["stoicism", "utilitarianism", "idealism"], "Albert Camus is linked to absurdism."),
    F("How did Camus die in 1960?", "a car crash", ["a duel", "illness", "a fall"], "Albert Camus died in a car crash in 1960."),
  ]),
  T('our-town', 'Our Town', [
    F("Who wrote the play Our Town?", "Thornton Wilder", ["Arthur Miller", "Eugene O'Neill", "Tennessee Williams"], "Thornton Wilder wrote the play Our Town."),
    F("What is the town in Our Town called?", "Grover's Corners", ["Bedford Falls", "Springfield", "Hill Valley"], "The town in Our Town is called Grover's Corners."),
    F("Who narrates the play?", "the Stage Manager", ["Emily", "George", "the Mayor"], "Our Town is narrated by the Stage Manager."),
    F("What is unusual about the play's set?", "almost no scenery", ["a real house", "a revolving stage", "water"], "Our Town uses almost no scenery."),
    F("Which US state is Grover's Corners in?", "New Hampshire", ["Maine", "Ohio", "Vermont"], "Our Town is in New Hampshire."),
    F("Which prize did Our Town win in 1938?", "Pulitzer Prize", ["Tony Award", "Nobel Prize", "Obie"], "In 1938, Our Town won the Pulitzer Prize."),
  ]),
  T('octavio-paz', 'Octavio Paz', [
    F("Which country was Octavio Paz from?", "Mexico", ["Spain", "Argentina", "Chile"], "Octavio Paz was from Mexico."),
    F("Which essay book by Paz explores Mexican identity?", "Labyrinth of Solitude", ["One Hundred Years", "Pedro Páramo", "Artemio Cruz"], "Octavio Paz wrote The Labyrinth of Solitude."),
    F("In which year did Paz win the Nobel Prize?", "1990", ["1970", "1980", "2000"], "Octavio Paz won in 1990."),
    F("Which country was Paz ambassador to?", "India", ["Japan", "France", "Egypt"], "Octavio Paz was ambassador to India."),
    F("Why did Paz resign as ambassador in 1968?", "the Tlatelolco massacre", ["a scandal", "ill health", "a coup"], "Octavio Paz resigned as Mexico’s ambassador to India in 1968 in protest over the Tlatelolco massacre."),
    F("Which long poem by Paz has 584 lines?", "Sunstone", ["Moonstone", "Firestone", "Rainstone"], "Octavio Paz’s long poem Sunstone has 584 lines."),
  ]),
  T('booker-prize', 'The Booker Prize', [
    F("Which country awards the Booker Prize?", "UK", ["USA", "Canada", "Ireland"], "The Booker is awarded in the UK."),
    F("Which novel won the Booker of Bookers?", "Midnight's Children", ["Wolf Hall", "Life of Pi", "The Remains of the Day"], "Salman Rushdie’s novel Midnight's Children won the Booker of Bookers anniversary award."),
    F("Who won the Booker twice for Thomas Cromwell novels?", "Hilary Mantel", ["Margaret Atwood", "Ian McEwan", "Julian Barnes"], "Hilary Mantel won the Booker Prize twice for her Thomas Cromwell novels."),
    F("Which novel about a boy and a tiger won in 2002?", "Life of Pi", ["The Jungle Book", "Tiger Bay", "The White Tiger"], "Life of Pi won the Booker Prize in 2002."),
    F("Which Booker is for translated fiction?", "International Booker", ["Global Booker", "World Booker", "Euro Booker"], "The International Booker covers translation."),
    F("Which year did the Booker open to American writers?", "2014", ["2000", "1990", "2020"], "The Booker Prize opened to Americans in 2014."),
  ]),
  T('first-lines', 'Famous First Lines', [
    F("Which novel begins Call me Ishmael?", "Moby-Dick", ["Treasure Island","Robinson Crusoe","The Old Man and the Sea"], "Moby-Dick begins with the words Call me Ishmael."),
    F("Which novel begins It was a bright cold day in April?", "1984", ["Brave New World","Animal Farm","Fahrenheit 451"], "George Orwell's novel 1984 begins with the words It was a bright cold day in April."),
    F("Which novel begins with a truth about a single man?", "Pride and Prejudice", ["Emma","Jane Eyre","Middlemarch"], "Pride and Prejudice opens by asserting that a wealthy single man must need a wife."),
    F("Which novel begins It was the best of times?", "A Tale of Two Cities", ["Great Expectations","Bleak House","Oliver Twist"], "A Tale of Two Cities opens with the words It was the best of times."),
    F("Which novel begins about happy and unhappy families?", "Anna Karenina", ["War and Peace","Middlemarch","Madame Bovary"], "Anna Karenina opens by contrasting happy families, which are alike, with unhappy families, each unhappy in a different way."),
    F("Which novel begins In a hole in the ground?", "The Hobbit", ["Watership Down","Wind in the Willows","The Borrowers"], "The Hobbit opens with the words In a hole in the ground there lived a hobbit."),
  ]),
];
