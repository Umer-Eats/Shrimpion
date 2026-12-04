import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'lesmis'),
  T('ngugi', "Ngũgĩ wa Thiong'o", [
    F("Which country is Ngũgĩ wa Thiong'o from?", "Kenya", ["Uganda", "Tanzania", "Nigeria"], "Ngũgĩ wa Thiong'o is from Kenya."),
    F("Which language did Ngũgĩ switch to writing in?", "Gikuyu", ["Swahili", "French", "Zulu"], "Ngũgĩ wa Thiong'o switched to Gikuyu."),
    F("Which essay book argues for African languages?", "Decolonising the Mind", ["Things Fall Apart", "Petals of Blood", "Weep Not, Child"], "Ngũgĩ wa Thiong'o wrote Decolonising the Mind."),
    F("Which was Ngũgĩ's first novel?", "Weep Not, Child", ["Petals of Blood", "Wizard of the Crow", "The River Between"], "Ngũgĩ wa Thiong'o’s first was Weep Not, Child."),
    F("Where did Ngũgĩ write a novel on toilet paper?", "in prison", ["on a ship", "in a hospital", "in exile"], "Ngũgĩ wa Thiong'o wrote his novel Devil on the Cross on toilet paper while in prison."),
    F("Which name did Ngũgĩ drop?", "James", ["John", "Peter", "Paul"], "Ngũgĩ wa Thiong'o dropped the name James."),
  ]),
  T('de-beauvoir', 'Simone de Beauvoir', [
    F("Which country was Simone de Beauvoir from?", "France", ["Belgium", "Canada", "Switzerland"], "Simone de Beauvoir was from France."),
    F("Which book on women did de Beauvoir write?", "The Second Sex", ["A Room of One's Own", "The Feminine Mystique", "Sexual Politics"], "Simone de Beauvoir wrote The Second Sex."),
    F("Which philosopher was de Beauvoir's partner?", "Jean-Paul Sartre", ["Albert Camus", "Michel Foucault", "Martin Heidegger"], "Simone de Beauvoir’s partner was Jean-Paul Sartre."),
    F("Which famous line opens part two of The Second Sex?", "One is not born a woman", ["I think therefore I am", "Hell is other people", "Man is born free"], "The second volume of Simone de Beauvoir’s The Second Sex opens with the line “One is not born a woman,” which continues by saying that one becomes one."),
    F("Which prize did her novel The Mandarins win?", "Prix Goncourt", ["Nobel Prize", "Booker Prize", "Prix Femina"], "Simone de Beauvoir won the Prix Goncourt."),
    F("Which philosophy is de Beauvoir linked to?", "existentialism", ["stoicism", "pragmatism", "empiricism"], "Simone de Beauvoir is linked to existentialism."),
  ]),
  T('salome', 'Salome', [
    F("Who wrote the play Salome?", "Oscar Wilde", ["George Bernard Shaw", "W. B. Yeats", "Henrik Ibsen"], "Oscar Wilde wrote the play Salome."),
    F("Which language did Wilde first write Salome in?", "French", ["English", "Latin", "Greek"], "Oscar Wilde originally wrote his play Salome in French."),
    F("Which dance does Salome perform?", "Dance of the Seven Veils", ["Tarantella", "Can-can", "Bolero"], "Salome performs the Dance of the Seven Veils."),
    F("Whose head does Salome demand?", "John the Baptist", ["Herod", "Pilate", "Judas"], "Salome demands John the Baptist's head."),
    F("Which artist illustrated Wilde's Salome?", "Aubrey Beardsley", ["Gustav Klimt", "Alphonse Mucha", "William Morris"], "Aubrey Beardsley illustrated Wilde's Salome."),
    F("Which composer turned Salome into an opera?", "Richard Strauss", ["Giacomo Puccini", "Richard Wagner", "Claude Debussy"], "Richard Strauss turned Oscar Wilde’s Salome into an opera."),
  ]),
  T('mistral', 'Gabriela Mistral', [
    F("Which country was Gabriela Mistral from?", "Chile", ["Argentina", "Peru", "Mexico"], "Gabriela Mistral was from Chile."),
    F("In which year did Mistral win the Nobel Prize?", "1945", ["1925", "1965", "1985"], "Gabriela Mistral won in 1945."),
    F("What was historic about Mistral's Nobel?", "first Latin American", ["first woman", "youngest", "refused"], "Gabriela Mistral was the first Latin American winner."),
    F("What was Mistral's job before fame?", "teacher", ["nurse", "lawyer", "journalist"], "Gabriela Mistral was a teacher."),
    F("Which country invited Mistral to reform education?", "Mexico", ["Spain", "Cuba", "Brazil"], "Mexico invited Chilean poet and educator Gabriela Mistral to help reform its education system."),
    F("Which Chilean banknote shows Mistral?", "5,000 pesos", ["1,000 pesos", "10,000 pesos", "500 pesos"], "Gabriela Mistral is on the 5,000 pesos note."),
  ]),
  T('pulitzer', 'The Pulitzer Prize', [
    F("Which publisher founded the Pulitzer Prize?", "Joseph Pulitzer", ["William Hearst", "Henry Luce", "Adolph Ochs"], "Joseph Pulitzer founded the Pulitzer Prize."),
    F("Which university runs the Pulitzer Prize?", "Columbia", ["Harvard", "Yale", "Princeton"], "Columbia runs the Pulitzer Prize."),
    F("In which year was the first Pulitzer given?", "1917", ["1901", "1927", "1937"], "The first Pulitzer Prize was given in 1917."),
    F("Which rapper won a Pulitzer for music?", "Kendrick Lamar", ["Jay-Z", "Kanye West", "Drake"], "Kendrick Lamar won a Pulitzer Prize for music."),
    F("Who won four Pulitzers for poetry?", "Robert Frost", ["Emily Dickinson", "Walt Whitman", "Langston Hughes"], "Robert Frost is the only poet to win four Pulitzer Prizes for poetry."),
    F("Which Hemingway novel won the 1953 Pulitzer?", "The Old Man and the Sea", ["The Sun Also Rises", "A Farewell to Arms", "For Whom the Bell Tolls"], "Ernest Hemingway’s novel The Old Man and the Sea won the 1953 Pulitzer Prize for Fiction."),
  ]),
  T('utopia', 'Utopia by Thomas More', [
    F("Who wrote Utopia?", "Thomas More", ["Francis Bacon", "Erasmus", "John Milton"], "Thomas More wrote Utopia."),
    F("In which year was Utopia published?", "1516", ["1416", "1616", "1716"], "Utopia by Thomas More was published in 1516."),
    F("Which language was Utopia written in?", "Latin", ["English", "Greek", "French"], "Utopia by Thomas More was written in Latin."),
    F("What does utopia mean in Greek?", "no place", ["good land", "perfect city", "far island"], "Utopia means no place in Greek."),
    F("Which king had Thomas More executed?", "Henry VIII", ["Henry VII", "Edward VI", "James I"], "Henry VIII had Thomas More, author of Utopia, executed."),
    F("What is an imagined bad society called?", "dystopia", ["utopia", "arcadia", "Eden"], "An imagined bad society is called dystopia."),
  ]),
];
