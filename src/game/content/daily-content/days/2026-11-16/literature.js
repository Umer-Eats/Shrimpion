import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'lotr'),
  T('metamorphoses', "Ovid's Metamorphoses", [
    F("Who wrote the Metamorphoses?", "Ovid", ["Virgil", "Homer", "Horace"], "Ovid wrote the Metamorphoses."),
    F("What is the Metamorphoses about?", "transformations", ["wars", "kings", "voyages"], "Ovid's Metamorphoses is about transformations."),
    F("Which youth falls in love with his reflection?", "Narcissus", ["Adonis", "Orpheus", "Icarus"], "Narcissus loves his reflection."),
    F("Which nymph turns into a laurel tree to escape Apollo?", "Daphne", ["Echo", "Io", "Arachne"], "Daphne turns into a laurel tree."),
    F("Which weaver is turned into a spider?", "Arachne", ["Penelope", "Medusa", "Pandora"], "Arachne is turned into a spider."),
    F("Which emperor exiled Ovid to the Black Sea?", "Augustus", ["Nero", "Tiberius", "Caligula"], "Augustus exiled Ovid."),
  ]),
  T('chekhov', 'Anton Chekhov', [
    F("Which country was Anton Chekhov from?", "Russia", ["Poland", "Ukraine", "Austria"], "Anton Chekhov was from Russia."),
    F("What was Chekhov's other profession?", "doctor", ["lawyer", "soldier", "priest"], "Chekhov was also a doctor."),
    F("Which Chekhov play ends with an orchard being cut down?", "The Cherry Orchard", ["The Seagull", "Uncle Vanya", "Three Sisters"], "Anton Chekhov’s The Cherry Orchard ends with the orchard being cut down."),
    F("Which Chekhov play features a stuffed bird?", "The Seagull", ["Ivanov", "The Bear", "The Proposal"], "The Seagull features a stuffed bird."),
    F("What is Chekhov's gun?", "a rule of storytelling", ["a real weapon", "a play", "a toy"], "Anton Chekhov's gun is a rule of storytelling."),
    F("Which three women long to go to Moscow?", "Three Sisters", ["Little Women", "Pride and Prejudice", "Lady Macbeth"], "The Three Sisters long for Moscow."),
  ]),
  T('greek-tragedy', 'Greek Tragedy', [
    F("Which city was the home of Greek tragedy?", "Athens", ["Sparta", "Rome", "Troy"], "Greek tragedy was born in Athens."),
    F("Which god's festival hosted the tragedy contests?", "Dionysus", ["Zeus", "Apollo", "Athena"], "Greek tragedy contests were held at the festival of Dionysus."),
    F("Which group sang and commented in Greek tragedy?", "the chorus", ["the band", "the crowd", "the priests"], "In each play, the chorus sang and commented."),
    F("Who wrote Antigone?", "Sophocles", ["Euripides", "Aeschylus", "Aristophanes"], "Sophocles wrote Antigone about a defiant sister."),
    F("Who wrote Medea?", "Euripides", ["Sophocles", "Aeschylus", "Homer"], "Euripides wrote Medea."),
    F("Who wrote the Oresteia trilogy?", "Aeschylus", ["Sophocles", "Euripides", "Plato"], "Aeschylus wrote the Oresteia trilogy."),
  ]),
  T('seamus-heaney', 'Seamus Heaney', [
    F("Which country was Seamus Heaney from?", "Ireland", ["Scotland", "Wales", "England"], "Seamus Heaney was from Ireland."),
    F("Which prize did Heaney win in 1995?", "Nobel Prize", ["Booker", "Pulitzer", "Costa"], "Heaney won the Nobel Prize in 1995."),
    F("Which Heaney poem compares a pen to a spade?", "Digging", ["Blackberry-Picking", "Mid-Term Break", "Follower"], "In Digging, a pen is like a spade."),
    F("Which Old English epic did Heaney translate?", "Beowulf", ["The Seafarer", "The Wanderer", "Caedmon's Hymn"], "Seamus Heaney translated Beowulf."),
    F("What were Heaney's last words to his wife, in Latin?", "Noli timere", ["Carpe diem", "Veni vidi vici", "Ave atque vale"], "Seamus Heaney’s last words to his wife were a text in Latin, Noli timere, meaning don’t be afraid."),
    F("On what kind of land did Heaney grow up?", "a farm", ["a city", "an island", "a mine"], "Seamus Heaney grew up on a farm."),
  ]),
  T('magic-realism', 'Magic Realism', [
    F("What does magic realism mix?", "magic and everyday life", ["sci-fi and horror", "poems and plays", "facts and maps"], "Magic realism mixes magic and everyday life."),
    F("Which region is magic realism most linked to?", "Latin America", ["Scandinavia", "East Asia", "North America"], "Magic realism is most linked to Latin America."),
    F("Which Argentine wrote stories of labyrinths and mirrors?", "Jorge Luis Borges", ["Julio Cortázar", "Pablo Neruda", "Octavio Paz"], "Jorge Luis Borges wrote stories of labyrinths and mirrors."),
    F("Which Juan Rulfo novel is set in a town of ghosts?", "Pedro Páramo", ["Aura", "Ficciones", "Hopscotch"], "Juan Rulfo's Pedro Páramo is set in a town of ghosts."),
    F("Who wrote The House of the Spirits?", "Isabel Allende", ["Laura Esquivel", "Gabriel García Márquez", "Mario Vargas Llosa"], "Isabel Allende wrote The House of the Spirits."),
    F("Which novel mixes cooking and magic, by Laura Esquivel?", "Like Water for Chocolate", ["Chocolat", "Pedro Páramo", "Aura"], "Like Water for Chocolate mixes cooking and magic."),
  ]),
  T('anne-frank', 'The Diary of Anne Frank', [
    F("In which city did Anne Frank hide?", "Amsterdam", ["Berlin", "Paris", "Brussels"], "Anne Frank hid in Amsterdam."),
    F("What did Anne Frank call her hiding place?", "the Secret Annex", ["the Attic", "the Cellar", "the Den"], "Anne Frank called the hidden rooms where she and her family lived the Secret Annex."),
    F("What name did Anne give her diary?", "Kitty", ["Molly", "Lucy", "Annie"], "Anne called her diary Kitty."),
    F("For about how long did Anne's family hide?", "two years", ["two months", "five years", "ten years"], "Anne Frank hid for about two years."),
    F("Who arranged the publication of Anne Frank's diary after World War II?", "her father Otto", ["her sister", "a teacher", "a soldier"], "Anne Frank's diary was published after World War II thanks to the efforts of her father Otto."),
    F("On which birthday did Anne receive the diary?", "13th", ["10th", "12th", "16th"], "Anne Frank received it on her 13th birthday."),
  ]),
];
