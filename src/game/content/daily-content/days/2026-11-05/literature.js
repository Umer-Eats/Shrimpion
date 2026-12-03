import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'warpeace'),
  T('canterbury-tales', 'The Canterbury Tales', [
    F("Who wrote The Canterbury Tales?", "Geoffrey Chaucer", ["William Langland", "John Gower", "Thomas Malory"], "Geoffrey Chaucer wrote The Canterbury Tales."),
    F("Where are Chaucer's pilgrims traveling to?", "Canterbury", ["London", "Rome", "York"], "Chaucer's pilgrims travel to the shrine of Thomas Becket at Canterbury."),
    F("What do the pilgrims do to pass the time?", "tell stories", ["sing songs", "play chess", "pray"], "The pilgrims tell stories in a contest."),
    F("Which pilgrim has had five husbands?", "the Wife of Bath", ["the Prioress", "the Nun", "the Miller"], "Chaucer's pilgrim the Wife of Bath has had five husbands."),
    F("In which inn do the pilgrims gather?", "the Tabard", ["the George", "the Swan", "the White Hart"], "The pilgrims gather at the Tabard Inn in Southwark."),
    F("Which saint's shrine are the pilgrims visiting?", "Thomas Becket", ["Saint Swithun", "Saint Augustine", "Saint Alban"], "The pilgrims visit the shrine of Thomas Becket."),
  ]),
  T('kafka', 'Franz Kafka', [
    F("In which Kafka story does a man wake up as a giant insect?", "The Metamorphosis", ["The Trial", "The Castle", "Amerika"], "In The Metamorphosis, Gregor Samsa wakes up as a giant insect."),
    F("In which city did Kafka live?", "Prague", ["Vienna", "Berlin", "Budapest"], "Kafka lived in Prague."),
    F("Which Kafka novel follows Josef K., arrested for an unknown crime?", "The Trial", ["The Castle", "The Judgment", "Amerika"], "In The Trial, Josef K. is arrested for an unknown crime."),
    F("What did Kafka ask his friend Max Brod to do with his writings?", "burn them", ["publish them", "sell them", "bury them"], "Kafka asked Max Brod to burn them, but Brod published them instead."),
    F("What was Kafka's day job?", "insurance clerk", ["lawyer in court", "teacher", "doctor"], "Kafka worked as an insurance clerk."),
    F("What does Kafkaesque describe?", "nightmarish bureaucracy", ["sweet romance", "silly comedy", "epic adventure"], "Kafkaesque describes nightmarish bureaucracy."),
  ]),
  T('the-tempest', 'The Tempest', [
    F("Who wrote The Tempest?", "Shakespeare", ["Marlowe", "Webster", "Jonson"], "Shakespeare wrote The Tempest."),
    F("Which magician rules the island?", "Prospero", ["Merlin", "Oberon", "Faustus"], "In Shakespeare's The Tempest, the magician Prospero rules the island where the shipwrecked passengers come ashore."),
    F("Who is Prospero's daughter?", "Miranda", ["Juliet", "Viola", "Rosalind"], "Prospero's daughter is Miranda."),
    F("Which spirit serves Prospero?", "Ariel", ["Puck", "Caliban", "Banquo"], "The spirit Ariel serves Prospero."),
    F("Which line about a brave new world comes from The Tempest?", "O brave new world", ["All the world's a stage", "To be or not to be", "Now is the winter"], "Miranda says O brave new world, that has such people in't!"),
    F("What does Prospero do with his book at the end?", "drowns it", ["burns it", "gives it away", "hides it"], "Prospero promises he drowns it, giving up his magic book."),
  ]),
  T('maya-angelou', 'Maya Angelou', [
    F("Angelou's famous memoir is I Know Why the ___ Sings. What fills the blank?", "Caged Bird", ["Mockingbird", "Nightingale", "Blackbird"], "I Know Why the Caged Bird Sings is Angelou's famous memoir."),
    F("Which Angelou poem begins You may write me down in history?", "Still I Rise", ["Phenomenal Woman", "Caged Bird", "Alone"], "Still I Rise begins You may write me down in history."),
    F("At whose 1993 inauguration did Angelou read a poem?", "Bill Clinton", ["Barack Obama", "Jimmy Carter", "George Bush"], "Maya Angelou read On the Pulse of Morning at Bill Clinton’s 1993 inauguration."),
    F("Which job did Angelou do in 1944, becoming San Francisco's first Black woman in that role?", "streetcar conductor", ["firefighter", "police officer", "pilot"], "In 1944, Maya Angelou became San Francisco’s first Black woman to work as a streetcar conductor."),
    F("For how many years was Angelou mute as a child?", "about five", ["one", "ten", "fifteen"], "After trauma, Maya Angelou was mute for about five years."),
    F("Which country did Angelou live in during the early 1960s, working as a journalist?", "Ghana", ["Nigeria", "Kenya", "Egypt"], "Angelou lived and worked as a journalist in Ghana in the early 1960s."),
  ]),
  T('stephen-king', 'Stephen King', [
    F("What genre is Stephen King most famous for?", "horror", ["romance", "westerns", "poetry"], "Stephen King is most famous for horror."),
    F("Which King novel features a clown called Pennywise?", "It", ["Carrie", "Misery", "Cujo"], "Stephen King’s horror novel It features a clown named Pennywise who haunts the town of Derry."),
    F("In which US state are many King stories set?", "Maine", ["Vermont", "Ohio", "Oregon"], "Many King stories are set in Maine, his home state."),
    F("What was King's first published novel?", "Carrie", ["The Shining", "Salem's Lot", "The Stand"], "Carrie, from 1974, was King's first published novel."),
    F("Who rescued Carrie from the trash?", "his wife Tabitha", ["his agent", "his mother", "his editor"], "After Stephen King discarded the Carrie manuscript, his wife Tabitha rescued it from the trash."),
    F("Under which pen name did King publish several novels?", "Richard Bachman", ["Robert Galbraith", "Ed McBain", "Mark Twain"], "Stephen King published several novels as Richard Bachman."),
  ]),
  T('winnie-the-pooh', 'Winnie-the-Pooh', [
    F("Who wrote Winnie-the-Pooh?", "A. A. Milne", ["Kenneth Grahame", "Beatrix Potter", "Lewis Carroll"], "A. A. Milne wrote Winnie-the-Pooh."),
    F("What does Pooh love to eat?", "honey", ["jam", "berries", "cake"], "Winnie-the-Pooh loves honey."),
    F("What is the boy in the stories called?", "Christopher Robin", ["Peter", "Tom", "Robin Hood"], "The boy who visits the Hundred Acre Wood in the Winnie-the-Pooh stories is Christopher Robin."),
    F("Which gloomy donkey loses his tail?", "Eeyore", ["Piglet", "Tigger", "Rabbit"], "The gloomy donkey Eeyore loses his tail."),
    F("Which forest do the characters live in?", "Hundred Acre Wood", ["Sherwood Forest", "Wild Wood", "Dark Wood"], "The characters live in the Hundred Acre Wood."),
    F("Which Canadian bear at London Zoo inspired Pooh's name?", "Winnipeg", ["Toronto", "Calgary", "Ottawa"], "Pooh was named after Winnipeg, a black bear at London Zoo."),
  ]),
];
