import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'oliver'),
  T('shahnameh', 'The Shahnameh', [
    F("Which country's national epic is the Shahnameh?", "Iran", ["India", "Turkey", "Egypt"], "The Shahnameh is Iran's national epic."),
    F("What does Shahnameh mean?", "Book of Kings", ["Book of Songs", "Book of Heroes", "Book of Stars"], "Shahnameh means Book of Kings."),
    F("Who wrote the Shahnameh?", "Ferdowsi", ["Rumi", "Hafez", "Omar Khayyam"], "Ferdowsi wrote it."),
    F("About how long did Ferdowsi spend writing it?", "30 years", ["3 years", "10 years", "60 years"], "He spent about 30 years writing it."),
    F("Which great hero of the Shahnameh fights his own son?", "Rostam", ["Sohrab", "Zal", "Kaveh"], "The hero Rostam fights his son."),
    F("Which mythical bird raises the hero Zal?", "Simurgh", ["Phoenix", "Roc", "Griffin"], "The Simurgh raises Zal."),
  ]),
  T('thomas-hardy', 'Thomas Hardy', [
    F("Which English region did Hardy call Wessex?", "the South West", ["the North", "London", "East Anglia"], "Wessex is his name for the South West."),
    F("Which Hardy heroine's surname is Durbeyfield?", "Tess", ["Bathsheba", "Sue", "Eustacia"], "Tess Durbeyfield is Hardy's most famous heroine."),
    F("Which Hardy heroine is courted by Gabriel Oak?", "Bathsheba Everdene", ["Tess Durbeyfield", "Sue Bridehead", "Eustacia Vye"], "Gabriel Oak courts Bathsheba Everdene."),
    F("Which Hardy hero sells his wife at a fair?", "Michael Henchard", ["Jude Fawley", "Angel Clare", "Gabriel Oak"], "Michael Henchard sells his wife at a fair."),
    F("What job did Hardy train for before writing?", "architect", ["doctor", "lawyer", "soldier"], "Hardy trained as an architect."),
    F("Where was Hardy's heart buried?", "Stinsford", ["Westminster Abbey", "Dorchester", "London"], "His heart was buried at Stinsford."),
  ]),
  T('cyrano', 'Cyrano de Bergerac', [
    F("Who wrote the play Cyrano de Bergerac?", "Edmond Rostand", ["Victor Hugo", "Molière", "Alexandre Dumas"], "Edmond Rostand wrote it."),
    F("What is Cyrano famous for?", "his big nose", ["his height", "his voice", "his wealth"], "Cyrano is famous for his big nose."),
    F("Whom does Cyrano secretly love?", "Roxane", ["Juliet", "Ophelia", "Cosette"], "Cyrano secretly loves Roxane."),
    F("For whom does Cyrano write love letters?", "Christian", ["Valvert", "De Guiche", "Ragueneau"], "He writes letters for Christian."),
    F("Which country is Cyrano set in?", "France", ["Italy", "Spain", "England"], "Cyrano is set in France."),
    F("What does Cyrano say he keeps unstained at the end?", "his panache", ["his sword", "his hat", "his honor badge"], "He keeps his panache."),
  ]),
  T('coleridge', 'Samuel Taylor Coleridge', [
    F("Which country was Coleridge from?", "England", ["Scotland", "Ireland", "Wales"], "Coleridge was from England."),
    F("Which bird does Coleridge's Ancient Mariner shoot?", "an albatross", ["a gull", "a raven", "a pelican"], "The mariner shoots an albatross and is cursed."),
    F("Which Coleridge poem describes Xanadu?", "Kubla Khan", ["Christabel", "Dejection", "Ode to France"], "Kubla Khan describes Xanadu."),
    F("Who interrupted Coleridge while writing Kubla Khan?", "a person from Porlock", ["his wife", "a postman", "Wordsworth"], "He was interrupted by a person from Porlock."),
    F("Which poet co-wrote Lyrical Ballads with Coleridge?", "William Wordsworth", ["Lord Byron", "John Keats", "Robert Southey"], "William Wordsworth co-wrote it."),
    F("What line about water comes from the Ancient Mariner?", "nor any drop to drink", ["drink up me hearties", "still waters run deep", "water of life"], "Water, water, every where, nor any drop to drink."),
  ]),
  T('invisible-man', 'The Invisible Man', [
    F("Who wrote The Invisible Man in 1897?", "H. G. Wells", ["Jules Verne", "Bram Stoker", "Arthur Conan Doyle"], "H. G. Wells wrote The Invisible Man."),
    F("What is the invisible scientist's name?", "Griffin", ["Jekyll", "Moreau", "Frankenstein"], "The scientist is called Griffin."),
    F("What does Griffin wrap his face in?", "bandages", ["a mask", "a scarf", "paint"], "Griffin wraps his face in bandages."),
    F("Who wrote a different 1952 novel called Invisible Man?", "Ralph Ellison", ["James Baldwin", "Richard Wright", "Toni Morrison"], "Ralph Ellison wrote Invisible Man in 1952."),
    F("In which village does Wells's story begin?", "Iping", ["Hogsmeade", "Bree", "Sleepy Hollow"], "The story begins in Iping."),
    F("Why can't Griffin eat in public?", "food shows inside him", ["he has no mouth", "he is ill", "he is shy"], "Until digested, food shows inside him."),
  ]),
  T('hungry-caterpillar', 'The Very Hungry Caterpillar', [
    F("Who wrote The Very Hungry Caterpillar?", "Eric Carle", ["Dr. Seuss", "Maurice Sendak", "Beatrix Potter"], "Eric Carle wrote it."),
    F("What does the caterpillar turn into?", "a butterfly", ["a moth", "a bee", "a beetle"], "At the end, it becomes a butterfly."),
    F("On which day does the caterpillar eat through one apple?", "Monday", ["Sunday", "Friday", "Tuesday"], "On Monday he eats one apple."),
    F("What does the caterpillar build before changing?", "a cocoon", ["a nest", "a web", "a house"], "He builds a cocoon."),
    F("What makes the book's pages special?", "holes", ["pop-ups", "sounds", "smells"], "The pages have holes eaten through."),
    F("What does the caterpillar eat to feel better on Sunday?", "a green leaf", ["a cake", "a pear", "a pickle"], "On Sunday, a green leaf makes him feel better."),
  ]),
];
