import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'crusoe'),
  T('mahfouz', 'Naguib Mahfouz', [
    F("Which country was Naguib Mahfouz from?", "Egypt", ["Lebanon", "Morocco", "Syria"], "Naguib Mahfouz was from Egypt."),
    F("Which trilogy by Mahfouz is set in Cairo?", "Cairo Trilogy", ["Nile Trilogy", "Desert Trilogy", "Pharaoh Trilogy"], "Naguib Mahfouz wrote the Cairo Trilogy."),
    F("In which year did Mahfouz win the Nobel?", "1988", ["1968", "1978", "1998"], "Naguib Mahfouz won in 1988."),
    F("What was historic about his Nobel?", "first Arabic writer", ["youngest", "shared", "refused"], "Naguib Mahfouz was the first Arabic writer to win."),
    F("Which Cairo novel by Mahfouz is named after an alley?", "Midaq Alley", ["Palace Walk", "Sugar Street", "The Thief"], "Naguib Mahfouz wrote Midaq Alley."),
    F("Which café was Mahfouz famous for visiting?", "Café Riche", ["Café de Flore", "Café Central", "Les Deux Magots"], "Naguib Mahfouz frequented Café Riche."),
  ]),
  T('hesse', 'Hermann Hesse', [
    F("Which country was Hermann Hesse born in?", "Germany", ["Austria", "Switzerland", "Netherlands"], "Hermann Hesse born was in Germany."),
    F("Which novel by Hesse is about the Buddha's time?", "Siddhartha", ["Demian", "Steppenwolf", "Narcissus"], "Hermann Hesse wrote Siddhartha."),
    F("Which novel by Hesse has a lone wolf-man?", "Steppenwolf", ["Siddhartha", "Demian", "Rosshalde"], "Hermann Hesse wrote Steppenwolf."),
    F("Which rock band took its name from Hesse's book?", "Steppenwolf", ["The Doors", "Jethro Tull", "Pink Floyd"], "The band Steppenwolf took the name."),
    F("Which novel by Hesse is about an intellectual game?", "The Glass Bead Game", ["The Chess Game", "The Card Game", "The Word Game"], "Hermann Hesse wrote The Glass Bead Game."),
    F("Which country did Hesse later live and die in?", "Switzerland", ["Germany", "Italy", "India"], "Hermann Hesse died in Switzerland."),
  ]),
  T('euripides', 'Euripides', [
    F("Which city did Euripides write for?", "Athens", ["Sparta", "Thebes", "Corinth"], "Euripides wrote for Athens."),
    F("Which play by Euripides is about a mother's revenge on Jason?", "Medea", ["Electra", "Antigone", "Alcestis"], "Euripides’ play Medea follows a mother’s revenge on Jason."),
    F("Which play is about the god Dionysus's revenge?", "The Bacchae", ["The Frogs", "The Clouds", "The Birds"], "Euripides wrote The Bacchae."),
    F("Which comic playwright mocked Euripides in The Frogs?", "Aristophanes", ["Menander", "Sophocles", "Plato"], "Comic playwright Aristophanes mocked Euripides in his play The Frogs."),
    F("How many of Euripides's plays survive?", "about 18", ["3", "50", "100"], "Of his plays, about 18 survive."),
    F("Which plot device is Euripides famous for?", "deus ex machina", ["flashback", "twist ending", "chorus line"], "Euripides is famous for deus ex machina."),
  ]),
  T('akhmatova', 'Anna Akhmatova', [
    F("Which country was Anna Akhmatova from?", "Russia", ["Ukraine", "Poland", "Belarus"], "Anna Akhmatova was from Russia."),
    F("Which poem by Akhmatova mourns Stalin's purges?", "Requiem", ["Elegy", "Lament", "Rosary"], "Anna Akhmatova wrote Requiem."),
    F("Which city is Akhmatova most linked to?", "St. Petersburg", ["Moscow", "Kyiv", "Odessa"], "Anna Akhmatova is linked to St. Petersburg."),
    F("What happened to Akhmatova's son?", "he was imprisoned", ["he became tsar", "he fled abroad", "he was a spy"], "Anna Akhmatova’s son Lev Gumilyov was persecuted under Stalin: he was imprisoned."),
    F("How did Akhmatova save Requiem from censors?", "friends memorized it", ["she hid it", "she sent it abroad", "she burned it"], "To keep Requiem safe from Soviet censors, Anna Akhmatova’s friends memorized it instead of keeping written copies."),
    F("Which poetic movement was Akhmatova part of?", "Acmeism", ["Futurism", "Symbolism", "Imagism"], "Anna Akhmatova was part of Acmeism."),
  ]),
  T('shakespeare-company', 'Shakespeare and Company', [
    F("Which city is Shakespeare and Company in?", "Paris", ["London", "Dublin", "New York"], "Shakespeare and Company is in Paris."),
    F("Who founded the original shop in 1919?", "Sylvia Beach", ["Gertrude Stein", "Anaïs Nin", "Djuna Barnes"], "Sylvia Beach founded the original shop in 1919."),
    F("Which novel did Sylvia Beach first publish?", "Ulysses", ["The Sun Also Rises", "Nightwood", "Tropic of Cancer"], "Sylvia Beach published Ulysses."),
    F("What are guests who sleep in the shop called?", "Tumbleweeds", ["Bookworms", "Drifters", "Pilgrims"], "Guests who sleep in Shakespeare and Company are called Tumbleweeds."),
    F("Who reopened the shop under the name in 1951?", "George Whitman", ["Walt Whitman", "Ernest Hemingway", "Henry Miller"], "George Whitman opened his Paris bookshop in 1951 and later renamed it Shakespeare and Company."),
    F("Which cathedral faces the shop?", "Notre-Dame", ["Sacré-Cœur", "Chartres", "Saint-Denis"], "Shakespeare and Company faces Notre-Dame."),
  ]),
  T('forgeries', 'Literary Forgeries', [
    F("Which teen poet faked medieval poems as Thomas Rowley?", "Thomas Chatterton", ["John Keats", "Percy Shelley", "Robert Burns"], "Teenage poet Thomas Chatterton wrote pseudo-medieval poems under the invented name Thomas Rowley."),
    F("Which forged diaries fooled a magazine in 1983?", "Hitler Diaries", ["Napoleon Diaries", "Lincoln Diaries", "Stalin Diaries"], "In 1983, the German magazine Stern published the forged Hitler Diaries as if they were authentic."),
    F("Which Scottish poet faked the epics of Ossian?", "James Macpherson", ["Walter Scott", "Robert Burns", "James Hogg"], "Scottish poet James Macpherson presented his Ossian poems as translations of ancient Gaelic epics."),
    F("Who forged Shakespeare plays in the 1790s?", "William Henry Ireland", ["John Payne Collier", "Thomas Wise", "Edmond Malone"], "William Henry Ireland forged documents and plays he attributed to Shakespeare in the 1790s."),
    F("Who faked a Howard Hughes autobiography and was jailed?", "Clifford Irving", ["Truman Capote", "Gore Vidal", "Norman Mailer"], "Clifford Irving faked a Howard Hughes autobiography and was jailed."),
    F("Which fake Aboriginal memoir was exposed in 1997?", "My Own Sweet Time", ["The Songlines", "Follow the Rabbit-Proof Fence", "Mutant Message"], "My Own Sweet Time, marketed as an Aboriginal woman’s memoir, was exposed as a fabrication in 1997."),
  ]),
];
