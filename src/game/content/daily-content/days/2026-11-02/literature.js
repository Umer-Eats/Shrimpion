import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'frankenstein'),
  T('iliad', 'The Iliad', [
    F("Which war is the Iliad about?", "the Trojan War", ["the Persian Wars", "the Peloponnesian War", "the Punic Wars"], "The Iliad tells of a few weeks in the final year of the Trojan War."),
    F("Which hero's anger is the subject of the Iliad?", "Achilles", ["Odysseus", "Ajax", "Diomedes"], "The Iliad opens by singing of the rage of Achilles."),
    F("Which Trojan prince does Achilles kill?", "Hector", ["Paris", "Aeneas", "Priam"], "Achilles kills Hector and drags his body behind his chariot."),
    F("Whose abduction by Paris started the Trojan War?", "Helen", ["Andromache", "Cassandra", "Briseis"], "In Greek myth, the Trojan War began after Paris took Helen from Sparta to Troy."),
    F("Which close friend's death drives Achilles back into battle?", "Patroclus", ["Nestor", "Menelaus", "Phoenix"], "The death of Patroclus drives Achilles back into battle."),
    F("Which German businessman excavated the site of Troy in the 1870s?", "Heinrich Schliemann", ["Arthur Evans", "Howard Carter", "Carl Blegen"], "Heinrich Schliemann excavated Hisarlik in Turkey, believing it was Troy."),
  ]),
  T('tom-sawyer', 'The Adventures of Tom Sawyer', [
    F("Who wrote The Adventures of Tom Sawyer?", "Mark Twain", ["Herman Melville", "Jack London", "Washington Irving"], "Mark Twain published The Adventures of Tom Sawyer in 1876."),
    F("Which chore does Tom trick friends into doing for him?", "whitewashing a fence", ["sweeping the porch", "chopping wood", "washing dishes"], "Tom tricks his friends into whitewashing a fence and even paying for the privilege."),
    F("Who is Tom's friend, the son of the town drunk?", "Huckleberry Finn", ["Joe Harper", "Sid Sawyer", "Ben Rogers"], "Tom's friend Huckleberry Finn is the son of the town drunk."),
    F("In which fictional Missouri town is the novel set?", "St. Petersburg", ["Hannibal", "Springfield", "Jackson"], "Tom lives in St. Petersburg, a fictional town on the Mississippi."),
    F("Which villain do Tom and Huck see commit murder in a graveyard?", "Injun Joe", ["Muff Potter", "Pap Finn", "the Duke"], "Tom and Huck witness Injun Joe commit murder in a graveyard."),
    F("Which real town was the model for the novel's setting?", "Hannibal", ["Natchez", "Cairo", "St. Louis"], "Mark Twain modeled the town in The Adventures of Tom Sawyer on Hannibal, Missouri, where he grew up."),
  ]),
  T('king-lear', 'King Lear', [
    F("Who wrote King Lear?", "Shakespeare", ["Marlowe", "Jonson", "Kyd"], "Shakespeare wrote King Lear around 1606."),
    F("How many daughters does King Lear have?", "three", ["two", "four", "five"], "King Lear divides his kingdom between his three daughters."),
    F("Which daughter refuses to flatter Lear and is banished?", "Cordelia", ["Goneril", "Regan", "Ophelia"], "In King Lear, Cordelia refuses to flatter her father, King Lear, and is banished and disinherited."),
    F("Where does Lear wander, mad, during a great storm?", "on a heath", ["in a forest", "on a beach", "in a castle"], "Lear rages on a heath during a great storm."),
    F("Which nobleman is blinded in the play?", "Gloucester", ["Kent", "Albany", "Cornwall"], "The Earl of Gloucester is blinded by Cornwall and Regan."),
    F("Which happy ending did Nahum Tate give the play in 1681?", "Cordelia lives", ["Lear regains the throne", "Edmund repents", "the sisters reconcile"], "In Tate's 1681 version Cordelia lives and marries Edgar, and it was staged for 150 years."),
  ]),
  T('walt-whitman', 'Walt Whitman', [
    F("What is Walt Whitman's famous poetry collection?", "Leaves of Grass", ["Songs of Innocence", "Spoon River", "Howl"], "Walt Whitman spent his life revising Leaves of Grass."),
    F("Which poem begins I celebrate myself?", "Song of Myself", ["I Hear America Singing", "O Captain! My Captain!", "Crossing Brooklyn Ferry"], "Song of Myself opens with I celebrate myself, and sing myself."),
    F("Which president's death is mourned in O Captain! My Captain!?", "Abraham Lincoln", ["George Washington", "Ulysses Grant", "James Garfield"], "O Captain! My Captain! mourns Abraham Lincoln."),
    F("What poetic form, without rhyme or meter, did Whitman champion?", "free verse", ["blank verse", "sonnets", "haiku"], "Whitman championed free verse, poetry without fixed rhyme or meter."),
    F("What job did Whitman do in Civil War hospitals?", "nursing volunteer", ["surgeon", "chaplain", "cook"], "Whitman cared for wounded soldiers as a nursing volunteer in Washington."),
    F("In which year did Whitman self-publish the first edition of his collection?", "1855", ["1835", "1865", "1875"], "Whitman self-published the first edition of Leaves of Grass in 1855."),
  ]),
  T('agatha-christie', 'Agatha Christie', [
    F("Which Belgian detective did Agatha Christie create?", "Hercule Poirot", ["Jules Maigret", "Arsène Lupin", "Father Brown"], "Agatha Christie created the Belgian detective Hercule Poirot."),
    F("Which elderly village sleuth did Christie create?", "Miss Marple", ["Mrs. Bradley", "Miss Silver", "Mrs. Hudson"], "Christie's elderly sleuth Miss Marple solves crimes from her village."),
    F("On which train does a famous Christie murder take place?", "Orient Express", ["Flying Scotsman", "Blue Train", "Trans-Siberian"], "Poirot solves a murder aboard the snowbound Orient Express."),
    F("Which Christie play has run in London since 1952?", "The Mousetrap", ["Witness for the Prosecution", "Black Coffee", "The Hollow"], "The Mousetrap has run in London since 1952, the longest run of any play."),
    F("For how many days did Christie mysteriously vanish in 1926?", "11", ["3", "30", "60"], "Christie vanished for 11 days in 1926 and was found at a Harrogate hotel."),
    F("What job gave Christie her expert knowledge of poisons?", "pharmacy dispenser", ["nurse", "chemist's clerk", "lab cleaner"], "Working as a pharmacy dispenser in WWI gave Christie her knowledge of poisons."),
  ]),
  T('grimm', "Grimm's Fairy Tales", [
    F("What nationality were the Brothers Grimm?", "German", ["Danish", "Dutch", "Austrian"], "Jacob and Wilhelm Grimm were German scholars who collected folk tales."),
    F("In which tale do two children find a witch's gingerbread house?", "Hansel and Gretel", ["Little Red Riding Hood", "Rapunzel", "The Elves and the Shoemaker"], "In Hansel and Gretel, two children find a witch's gingerbread house."),
    F("Which girl lets down her long hair from a tower?", "Rapunzel", ["Cinderella", "Snow White", "Briar Rose"], "Rapunzel lets down her long hair so the witch can climb the tower."),
    F("Whose name must the miller's daughter guess?", "Rumpelstiltskin", ["Tom Thumb", "Iron Hans", "the Frog King"], "The miller's daughter must guess Rumpelstiltskin's name to keep her child."),
    F("In which year did the first volume of Grimm's tales appear?", "1812", ["1697", "1835", "1857"], "The first volume of the Grimms' tales appeared in 1812."),
    F("What did Jacob Grimm also study, giving his name to a law of sound change?", "linguistics", ["botany", "astronomy", "law"], "Jacob Grimm also worked in linguistics; Grimm's law describes sound changes in Germanic languages."),
  ]),
];
