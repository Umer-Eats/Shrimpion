import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'charlotte'),
  T('decameron', 'The Decameron', [
    F("Who wrote The Decameron?", "Giovanni Boccaccio", ["Dante Alighieri", "Petrarch", "Machiavelli"], "Giovanni Boccaccio wrote The Decameron."),
    F("Which disaster do the storytellers flee?", "the Black Death", ["a war", "a flood", "a famine"], "The Decameron flee the Black Death."),
    F("Which city do they leave?", "Florence", ["Rome", "Venice", "Milan"], "The Decameron leave Florence for the hills."),
    F("How many stories are in The Decameron?", "100", ["10", "50", "1,001"], "The Decameron holds 100 stories."),
    F("What does Decameron mean in Greek?", "ten days", ["ten tales", "ten friends", "ten nights"], "In Greek, the name Decameron means ten days."),
    F("Which English poet borrowed from it for The Canterbury Tales?", "Chaucer", ["Milton", "Spenser", "Shakespeare"], "Chaucer borrowed The Decameron’s frame for The Canterbury Tales."),
  ]),
  T('pushkin', 'Alexander Pushkin', [
    F("Which country is Alexander Pushkin's national poet?", "Russia", ["Ukraine", "Poland", "Georgia"], "Alexander Pushkin is the national poet of Russia."),
    F("Which verse novel by Pushkin is about a bored dandy?", "Eugene Onegin", ["Boris Godunov", "Ruslan", "The Gypsies"], "Eugene Onegin is his verse novel."),
    F("How did Pushkin die?", "in a duel", ["in battle", "of plague", "at sea"], "Alexander Pushkin was killed in a duel."),
    F("Which great-grandfather of Pushkin was born in Africa?", "Abram Gannibal", ["Peter Lefort", "Ivan Mazepa", "Count Orlov"], "Alexander Pushkin’s great-grandfather was Abram Gannibal."),
    F("Which Pushkin poem is about a statue chasing a man?", "The Bronze Horseman", ["The Stone Guest", "Poltava", "The Prophet"], "In The Bronze Horseman a statue gives chase."),
    F("Which Tchaikovsky opera is based on Pushkin's card story?", "The Queen of Spades", ["Swan Lake", "Iolanta", "Mazeppa"], "The Queen of Spades is based on his story."),
  ]),
  T('marlowe', 'Christopher Marlowe', [
    F("Which play by Marlowe has a man sell his soul?", "Doctor Faustus", ["Tamburlaine", "Edward II", "The Jew of Malta"], "Doctor Faustus sells his soul."),
    F("Which Greek beauty's face launched a thousand ships, in Marlowe?", "Helen", ["Medea", "Penelope", "Cassandra"], "Helen's face launched a thousand ships."),
    F("Which playwright was Marlowe's rival and contemporary?", "Shakespeare", ["Ben Jonson", "Thomas Kyd", "John Webster"], "Christopher Marlowe was a rival of Shakespeare."),
    F("How did Marlowe die in 1593?", "stabbed in a tavern", ["of plague", "in battle", "hanged"], "In 1593, Christopher Marlowe was fatally stabbed in a tavern or private lodging in Deptford."),
    F("Which secret job may Marlowe have had?", "spy", ["pirate", "monk", "banker"], "Christopher Marlowe may have worked as a spy."),
    F("Which Mongol-style conqueror stars in a Marlowe play?", "Tamburlaine", ["Genghis", "Attila", "Kublai"], "Tamburlaine conquers in his play."),
  ]),
  T('john-donne', 'John Donne', [
    F("What kind of poet was John Donne?", "metaphysical", ["Romantic", "Victorian", "Beat"], "John Donne led the metaphysical poets."),
    F("Which Donne line says no man is an island?", "No man is an island", ["Death be not proud", "Go and catch", "Batter my heart"], "John Donne wrote No man is an island."),
    F("For whom does the bell toll, according to Donne?", "it tolls for thee", ["for the king", "for the dead", "for the church"], "The bell, it tolls for thee."),
    F("Which London cathedral was Donne dean of?", "St Paul's", ["Westminster", "Canterbury", "York Minster"], "John Donne was dean of St Paul's."),
    F("Which insect unites lovers in a Donne poem?", "a flea", ["a bee", "a moth", "an ant"], "In John Donne’s poem The Flea, a flea bites both lovers, and the speaker argues that their blood mingles inside the insect."),
    F("Which compass image did Donne use for lovers?", "a drawing compass", ["a ship's compass", "a map", "a clock"], "John Donne compared two lovers to a drawing compass."),
  ]),
  T('modernism', 'Modernism', [
    F("Which Irish novel set in one day is a key modernist work?", "Ulysses", ["Dubliners", "Dracula", "Finnegans Wake"], "James Joyce’s modernist novel Ulysses takes place in Dublin in one day."),
    F("Which technique shows thoughts flowing freely?", "stream of consciousness", ["flashback", "rhyme", "allegory"], "Modernists used stream of consciousness."),
    F("Which T. S. Eliot poem begins April is the cruellest month?", "The Waste Land", ["Prufrock", "Four Quartets", "The Hollow Men"], "Eliot's 1922 The Waste Land opens with April."),
    F("Which Virginia Woolf novel follows a London party day?", "Mrs Dalloway", ["Orlando", "The Waves", "To the Lighthouse"], "Virginia Woolf’s Mrs Dalloway follows a London woman preparing a party."),
    F("Which poet told writers to make it new?", "Ezra Pound", ["W. B. Yeats", "Robert Frost", "Langston Hughes"], "The modernist poet Ezra Pound urged writers to make it new."),
    F("Which war shaped much modernist writing?", "World War I", ["Crimean War", "Boer War", "Cold War"], "World War I shook the writers of modernism."),
  ]),
  T('maus', 'Maus', [
    F("What form is Maus told in?", "graphic novel", ["poem", "play", "film"], "Maus is a graphic novel."),
    F("Who created Maus?", "Art Spiegelman", ["Alan Moore", "Neil Gaiman", "Marjane Satrapi"], "Art Spiegelman created Maus."),
    F("Which animals represent Jews in Maus?", "mice", ["cats", "pigs", "dogs"], "In Art Spiegelman’s Maus, Jews are drawn as mice."),
    F("Which animals represent Nazis in Maus?", "cats", ["mice", "frogs", "dogs"], "In Art Spiegelman’s Maus, Nazis are drawn as cats."),
    F("Whose story does Maus tell?", "the author's father", ["a soldier", "a king", "a spy"], "Maus recounts how Vladek Spiegelman, the author's father, survived the Holocaust."),
    F("Which prize did Maus win in 1992?", "Pulitzer Prize", ["Booker Prize", "Nobel Prize", "Hugo Award"], "In 1992, Maus won a special Pulitzer Prize."),
  ]),
];
