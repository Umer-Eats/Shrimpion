import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'greatexp'),
  T('ramayana', 'The Ramayana', [
    F("Which country does the Ramayana come from?", "India", ["China", "Persia", "Greece"], "The Ramayana comes from India."),
    F("Who is the hero of the Ramayana?", "Rama", ["Krishna", "Arjuna", "Ravana"], "The hero is Rama."),
    F("Which demon king kidnaps Sita?", "Ravana", ["Kumbhakarna", "Hanuman", "Vibhishana"], "Ravana kidnaps Sita."),
    F("Which monkey god helps Rama?", "Hanuman", ["Ganesha", "Sugriva", "Garuda"], "Hanuman helps Rama."),
    F("Which festival of lights celebrates Rama's return?", "Diwali", ["Holi", "Navratri", "Eid"], "Diwali celebrates his return."),
    F("Which poet is credited with the Ramayana?", "Valmiki", ["Vyasa", "Kalidasa", "Tagore"], "The poet Valmiki is traditionally credited with composing the Sanskrit epic Ramayana."),
  ]),
  T('middlemarch', 'Middlemarch', [
    F("Who wrote Middlemarch?", "George Eliot", ["George Orwell", "Jane Austen", "Charlotte Brontë"], "George Eliot wrote Middlemarch."),
    F("What was George Eliot's real name?", "Mary Ann Evans", ["Mary Shelley", "Anne Brontë", "Elizabeth Gaskell"], "Middlemarch’s real name was Mary Ann Evans."),
    F("Why did Mary Ann Evans use a male pen name?", "to be taken seriously", ["for fun", "to hide debts", "to escape"], "Mary Ann Evans used the male pen name George Eliot to be taken seriously as a novelist."),
    F("Which idealistic heroine marries the dull Casaubon?", "Dorothea Brooke", ["Rosamond Vincy", "Mary Garth", "Celia Brooke"], "Dorothea Brooke marries Casaubon."),
    F("Which young doctor arrives in Middlemarch?", "Tertius Lydgate", ["Fred Vincy", "Will Ladislaw", "Mr. Bulstrode"], "Doctor Tertius Lydgate arrives."),
    F("Which writer called Middlemarch one of the few English novels for grown-up people?", "Virginia Woolf", ["Charles Dickens", "Henry James", "D. H. Lawrence"], "Virginia Woolf called Middlemarch one of the few English novels written for grown-up people."),
  ]),
  T('twelfth-night', 'Twelfth Night', [
    F("Who wrote Twelfth Night?", "William Shakespeare", ["Christopher Marlowe", "Ben Jonson", "John Webster"], "William Shakespeare wrote Twelfth Night."),
    F("Which heroine disguises herself as a man?", "Viola", ["Olivia", "Maria", "Rosalind"], "Viola disguises herself as Cesario."),
    F("In which land is Twelfth Night set?", "Illyria", ["Verona", "Arden", "Athens"], "Twelfth Night is set in Illyria."),
    F("Which steward wears yellow cross-gartered stockings?", "Malvolio", ["Sir Toby", "Feste", "Orsino"], "Malvolio wears yellow stockings."),
    F("Which famous line begins If music be the food of love?", "play on", ["sing on", "go on", "dance on"], "Duke Orsino opens Shakespeare's Twelfth Night with the line If music be the food of love, play on."),
    F("What is the play's subtitle?", "What You Will", ["As You Like It", "Much Ado", "The Shrew"], "Shakespeare’s Twelfth Night has the subtitle What You Will."),
  ]),
  T('robert-burns', 'Robert Burns', [
    F("Which country is Robert Burns the national poet of?", "Scotland", ["Ireland", "Wales", "England"], "Robert Burns is Scotland's national poet."),
    F("Which Burns song is sung at New Year?", "Auld Lang Syne", ["Scotland the Brave", "Danny Boy", "Flower of Scotland"], "Robert Burns’s song Auld Lang Syne is sung at New Year."),
    F("Which night celebrates Burns on January 25th?", "Burns Night", ["Hogmanay", "Bonfire Night", "Twelfth Night"], "Burns Night celebrates Scottish poet Robert Burns on January 25, his birthday."),
    F("Which dish does Burns praise as chieftain of the pudding race?", "haggis", ["porridge", "shortbread", "black pudding"], "Robert Burns praises haggis in a poem."),
    F("Which small animal does Burns address after ploughing up its nest?", "a mouse", ["a bird", "a rabbit", "a hedgehog"], "Robert Burns addressed a mouse in the poem To a Mouse."),
    F("What job did Burns do besides poetry?", "tax collector", ["teacher", "priest", "soldier"], "Robert Burns worked as a tax collector."),
  ]),
  T('martian-chronicles', 'The Martian Chronicles', [
    F("Who wrote The Martian Chronicles?", "Ray Bradbury", ["H. G. Wells", "Isaac Asimov", "Arthur C. Clarke"], "Ray Bradbury wrote The Martian Chronicles."),
    F("Which planet do humans settle in the book?", "Mars", ["Venus", "the Moon", "Jupiter"], "Humans settle Mars."),
    F("How is the book structured?", "linked short stories", ["one long story", "poems", "letters"], "The Martian Chronicles is a set of linked short stories."),
    F("What wipes out most Martians?", "chickenpox", ["war", "floods", "famine"], "In The Martian Chronicles, Earth’s chickenpox wipes out most of the Martians."),
    F("Which other Bradbury novel is about book burning?", "Fahrenheit 451", ["Dandelion Wine", "Something Wicked", "The Illustrated Man"], "Fahrenheit 451 is about book burning."),
    F("In which year was The Martian Chronicles published?", "1950", ["1930", "1970", "1990"], "The Martian Chronicles was published in 1950."),
  ]),
  T('wrinkle-in-time', 'A Wrinkle in Time', [
    F("Who wrote A Wrinkle in Time?", "Madeleine L'Engle", ["Ursula Le Guin", "Judy Blume", "Lois Lowry"], "Madeleine L'Engle wrote A Wrinkle in Time."),
    F("Who is the heroine of A Wrinkle in Time?", "Meg Murry", ["Hermione", "Matilda", "Lyra"], "The heroine of A Wrinkle in Time is Meg Murry."),
    F("Whom is Meg searching for?", "her father", ["her mother", "her dog", "her teacher"], "In A Wrinkle in Time, Meg searches for her father, a scientist lost in space."),
    F("What is a tesseract in the book?", "a wrinkle in time", ["a spaceship", "a sword", "a ring"], "A tesseract is a wrinkle in time."),
    F("What is the giant evil brain called?", "IT", ["HAL", "Big Brother", "the Master"], "In A Wrinkle in Time, the giant evil brain controlling Camazotz is called IT."),
    F("How many Mrs. helpers guide Meg?", "three", ["two", "four", "seven"], "Mrs Whatsit, Who and Which are three helpers."),
  ]),
];
