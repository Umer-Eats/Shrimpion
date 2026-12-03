import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'quixote'),
  T('beowulf', 'Beowulf', [
    F("In which language was Beowulf written?", "Old English", ["Latin", "Old Norse", "Middle English"], "Beowulf was written in Old English."),
    F("Which monster does Beowulf fight first?", "Grendel", ["Smaug", "Fafnir", "the Minotaur"], "Beowulf fights the monster Grendel first."),
    F("Whom does Beowulf fight after Grendel?", "Grendel's mother", ["Grendel's father", "a giant", "a witch"], "After Grendel, Beowulf battles Grendel's mother in her lair."),
    F("Which beast kills Beowulf at the end?", "a dragon", ["a serpent", "a wolf", "a troll"], "Old Beowulf dies fighting a dragon."),
    F("What is the name of the Danish king's mead hall?", "Heorot", ["Valhalla", "Camelot", "Asgard"], "Grendel attacks the mead hall Heorot."),
    F("Which famous Irish poet translated Beowulf in 1999?", "Seamus Heaney", ["W. B. Yeats", "Louis MacNeice", "Paul Muldoon"], "Seamus Heaney's 1999 translation of Beowulf became a bestseller."),
  ]),
  T('ulysses-joyce', "James Joyce's Ulysses", [
    F("In which city is Ulysses set?", "Dublin", ["London", "Paris", "Belfast"], "James Joyce's Ulysses is set in Dublin."),
    F("Over how much time does Ulysses take place?", "one day", ["one week", "one year", "a lifetime"], "James Joyce's Ulysses takes place over one day, 16 June 1904."),
    F("What is the annual celebration of Ulysses on June 16 called?", "Bloomsday", ["Joyce Day", "Dublin Day", "Leopold Day"], "Fans of James Joyce's Ulysses celebrate Bloomsday every June 16."),
    F("Who is the main character of Ulysses?", "Leopold Bloom", ["Stephen Dedalus", "Buck Mulligan", "Blazes Boylan"], "Leopold Bloom is the main character of James Joyce's novel Ulysses."),
    F("Which Greek epic does Ulysses mirror?", "the Odyssey", ["the Iliad", "the Aeneid", "Medea"], "James Joyce's Ulysses mirrors the Odyssey."),
    F("What is the final word of Ulysses?", "Yes", ["No", "Home", "Love"], "James Joyce's Ulysses ends Molly Bloom's monologue with the word Yes."),
  ]),
  T('midsummer', "A Midsummer Night's Dream", [
    F("Who wrote A Midsummer Night's Dream?", "Shakespeare", ["Marlowe", "Jonson", "Spenser"], "Shakespeare wrote A Midsummer Night's Dream."),
    F("Which mischievous fairy causes much of the confusion?", "Puck", ["Ariel", "Tinker Bell", "Peaseblossom"], "The mischievous fairy Puck causes much of the confusion."),
    F("Into what animal's head is Bottom's head transformed?", "donkey", ["pig", "horse", "goat"], "Puck turns Bottom's head into a donkey's."),
    F("Who is the fairy queen?", "Titania", ["Hermia", "Helena", "Hippolyta"], "Titania, the fairy queen, falls in love with Bottom."),
    F("Who is the fairy king?", "Oberon", ["Theseus", "Lysander", "Demetrius"], "Oberon, the fairy king, quarrels with Titania."),
    F("In which city is the play set?", "Athens", ["Rome", "Verona", "Venice"], "A Midsummer Night’s Dream is set in and around Athens."),
  ]),
  T('langston-hughes', 'Langston Hughes', [
    F("Which New York neighborhood's renaissance was Langston Hughes central to?", "Harlem", ["Brooklyn", "Greenwich Village", "the Bronx"], "Langston Hughes was central to the Harlem Renaissance."),
    F("Which kind of music strongly shaped Hughes's poems?", "jazz and blues", ["opera", "country", "classical"], "Langston Hughes drew on the rhythms of jazz and blues."),
    F("Which Hughes poem asks what happens to a dream deferred?", "Harlem", ["Mother to Son", "Let America Be America Again", "I, Too"], "Hughes's poem Harlem asks what happens to a dream deferred."),
    F("Which poem begins I, too, sing America?", "I, Too", ["Song of Myself", "America", "Theme for English B"], "Langston Hughes’ poem I, Too begins I, too, sing America."),
    F("Which poem, written at 17 on a train over the Mississippi, made Hughes's name?", "Negro Speaks of Rivers", ["The Weary Blues", "Dream Variations", "Mother to Son"], "Hughes wrote The Negro Speaks of Rivers at 17 on a train over the Mississippi."),
    F("In which US state was Hughes born?", "Missouri", ["Ohio", "Kansas", "New York"], "Langston Hughes was born in Joplin, Missouri, in 1901."),
  ]),
  T('raymond-chandler', 'Raymond Chandler', [
    F("What kind of novels did Raymond Chandler write?", "detective", ["romance", "science fiction", "fantasy"], "Raymond Chandler wrote hard-boiled detective novels."),
    F("Who is Chandler's private eye?", "Philip Marlowe", ["Sam Spade", "Mike Hammer", "Lew Archer"], "Raymond Chandler's private eye is Philip Marlowe."),
    F("In which city are most of his novels set?", "Los Angeles", ["New York", "Chicago", "San Francisco"], "Most of Chandler's novels are set in Los Angeles."),
    F("Which Chandler novel was filmed with Humphrey Bogart in 1946?", "The Big Sleep", ["Farewell, My Lovely", "The Long Goodbye", "The High Window"], "Raymond Chandler’s novel The Big Sleep was filmed with Bogart in 1946."),
    F("What job did Chandler have before writing?", "oil executive", ["policeman", "lawyer", "newspaper editor"], "Raymond Chandler was an oil executive before turning to fiction."),
    F("Which Billy Wilder film did Chandler co-write?", "Double Indemnity", ["Sunset Boulevard", "The Apartment", "Some Like It Hot"], "Raymond Chandler co-wrote Double Indemnity with Billy Wilder."),
  ]),
  T('peter-pan', 'Peter Pan', [
    F("Who wrote Peter Pan?", "J. M. Barrie", ["Lewis Carroll", "Kenneth Grahame", "A. A. Milne"], "J. M. Barrie wrote Peter Pan."),
    F("What is the name of Peter's fairy companion?", "Tinker Bell", ["Twinkle", "Silvermist", "Rosetta"], "The name of Peter's fairy companion is Tinker Bell."),
    F("Which pirate is Peter's enemy?", "Captain Hook", ["Long John Silver", "Blackbeard", "Captain Kidd"], "Peter's enemy is the pirate Captain Hook."),
    F("Where does Peter Pan live?", "Neverland", ["Wonderland", "Oz", "Narnia"], "Peter Pan lives in Neverland."),
    F("Which animal swallowed a clock and chases Hook?", "crocodile", ["shark", "whale", "alligator"], "A crocodile that swallowed a clock chases Hook."),
    F("Which London hospital did Barrie give the Peter Pan rights to?", "Great Ormond Street", ["St Thomas'", "Guy's", "Royal London"], "Barrie gave the rights to Great Ormond Street Hospital in 1929."),
  ]),
];
