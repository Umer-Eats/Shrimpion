import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'gulliver'),
  ...lib('literature', 'dorian'),
  T('narayan', 'R. K. Narayan', [
    F("Which country was R. K. Narayan from?", "India", ["Sri Lanka", "Pakistan", "Nepal"], "R. K. Narayan was from India."),
    F("Which fictional town are Narayan's stories set in?", "Malgudi", ["Macondo", "Yoknapatawpha", "Wessex"], "R. K. Narayan’s stories are set in Malgudi."),
    F("Which novel by Narayan follows a tour guide?", "The Guide", ["Swami and Friends", "The English Teacher", "Mr. Sampath"], "R. K. Narayan wrote The Guide."),
    F("Which English novelist helped publish Narayan?", "Graham Greene", ["E. M. Forster", "George Orwell", "Evelyn Waugh"], "English novelist Graham Greene helped R. K. Narayan get his early books published."),
    F("Which cartoonist brother illustrated Narayan's books?", "R. K. Laxman", ["Mario Miranda", "Abu Abraham", "Shankar"], "R. K. Laxman, a cartoonist and brother of R. K. Narayan, illustrated some of Narayan’s books."),
    F("Which TV series adapted Narayan's stories?", "Malgudi Days", ["Swami Days", "Indian Tales", "Village Life"], "The TV series Malgudi Days adapted stories by R. K. Narayan."),
  ]),
  T('grass', 'Günter Grass', [
    F("Which country was Günter Grass from?", "Germany", ["Austria", "Poland", "Switzerland"], "Günter Grass was from Germany."),
    F("Which novel by Grass features a boy who stops growing?", "The Tin Drum", ["Cat and Mouse", "Dog Years", "The Flounder"], "Günter Grass wrote The Tin Drum."),
    F("What does Oskar beat in The Tin Drum?", "a drum", ["a pot", "a bell", "a table"], "Oskar beats a drum."),
    F("What can Oskar shatter with his scream?", "glass", ["stone", "wood", "metal"], "Günter Grass’ scream shatters glass."),
    F("In which year did Grass win the Nobel?", "1999", ["1979", "1989", "2009"], "Günter Grass won in 1999."),
    F("Which city was Grass born in?", "Danzig", ["Berlin", "Hamburg", "Munich"], "Günter Grass was born in Danzig, now Gdańsk."),
  ]),
  T('werther', 'The Sorrows of Young Werther', [
    F("Who wrote The Sorrows of Young Werther?", "Goethe", ["Schiller", "Heine", "Kafka"], "Goethe wrote The Sorrows of Young Werther."),
    F("What form is Werther written in?", "letters", ["poems", "a diary", "plays"], "The Sorrows of Young Werther is written in letters."),
    F("Whom does Werther love?", "Lotte", ["Gretchen", "Effi", "Clara"], "Werther loves Lotte."),
    F("Which color outfit became a fashion craze?", "blue coat, yellow vest", ["red cloak", "black suit", "green hat"], "Fans wore a blue coat, yellow vest."),
    F("Which literary movement is Werther part of?", "Sturm und Drang", ["Romanticism only", "Realism", "Modernism"], "The Sorrows of Young Werther is part of Sturm und Drang."),
    F("How old was Goethe when Werther was published?", "24", ["18", "35", "50"], "Goethe was 24 when The Sorrows of Young Werther was published."),
  ]),
  T('rossetti', 'Christina Rossetti', [
    F("Which poem by Christina Rossetti features goblin fruit sellers?", "Goblin Market", ["The Goblin King", "Fairy Fruit", "The Orchard"], "Christina Rossetti wrote Goblin Market."),
    F("Which Christmas carol did Rossetti write?", "In the Bleak Midwinter", ["Silent Night", "O Holy Night", "Away in a Manger"], "Christina Rossetti wrote In the Bleak Midwinter."),
    F("Which art movement was Rossetti's brother part of?", "Pre-Raphaelites", ["Impressionists", "Cubists", "Fauves"], "Christina Rossetti’s brother was among the Pre-Raphaelites."),
    F("What was her brother's name?", "Dante Gabriel", ["William Morris", "John Millais", "Edward Burne-Jones"], "Christina Rossetti’s brother was Dante Gabriel Rossetti."),
    F("Which poem by Christina Rossetti asks the reader to think of her after she is gone?", "Remember", ["Echo", "Song", "Uphill"], "Christina Rossetti opens her poem Remember by asking the reader to think of her after she is gone."),
    F("Which city was Rossetti from?", "London", ["Florence", "Paris", "Edinburgh"], "Christina Rossetti was from London."),
  ]),
  T('hunchback', 'The Hunchback of Notre-Dame', [
    F("Who wrote The Hunchback of Notre-Dame?", "Victor Hugo", ["Alexandre Dumas", "Émile Zola", "Gustave Flaubert"], "Victor Hugo wrote The Hunchback of Notre-Dame."),
    F("What is the hunchback's name?", "Quasimodo", ["Frollo", "Phoebus", "Clopin"], "The hunchback's name is Quasimodo."),
    F("Which dancer does Quasimodo love?", "Esmeralda", ["Fleur", "Cosette", "Fantine"], "Quasimodo loves Esmeralda."),
    F("What is Quasimodo's job?", "bell-ringer", ["gardener", "priest", "guard"], "In The Hunchback of Notre-Dame, Quasimodo is the cathedral’s bell-ringer."),
    F("What is the novel's French title?", "Notre-Dame de Paris", ["Le Bossu", "La Cathédrale", "Les Cloches"], "The Hunchback of Notre-Dame’s French title is Notre-Dame de Paris."),
    F("What did Hugo's novel help save?", "the cathedral", ["the Seine", "the Louvre", "Versailles"], "The Hunchback of Notre-Dame helped save the cathedral."),
  ]),
];
