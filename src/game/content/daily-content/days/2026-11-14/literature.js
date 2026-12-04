import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'oliver'),
  T('shahnameh', 'The Shahnameh', [
    F("Which country's national epic is the Shahnameh?", "Iran", ["India", "Turkey", "Egypt"], "The Shahnameh is Iran's national epic."),
    F("What does Shahnameh mean?", "Book of Kings", ["Book of Songs", "Book of Heroes", "Book of Stars"], "Shahnameh means Book of Kings."),
    F("Who wrote the Shahnameh?", "Ferdowsi", ["Rumi", "Hafez", "Omar Khayyam"], "Ferdowsi wrote the Shahnameh."),
    F("About how long did Ferdowsi spend writing it?", "30 years", ["3 years", "10 years", "60 years"], "Persian poet Ferdowsi spent about 30 years composing the Shahnameh."),
    F("Which great hero of the Shahnameh fights his own son?", "Rostam", ["Sohrab", "Zal", "Kaveh"], "The hero Rostam fights his son."),
    F("Which mythical bird raises the hero Zal?", "Simurgh", ["Phoenix", "Roc", "Griffin"], "In the Shahnameh, the mythical bird Simurgh raises the hero Zal."),
  ]),
  T('thomas-hardy', 'Thomas Hardy', [
    F("Which English region did Hardy call Wessex?", "the South West", ["the North", "London", "East Anglia"], "Wessex is his name for the South West."),
    F("Which Hardy heroine's surname is Durbeyfield?", "Tess", ["Bathsheba", "Sue", "Eustacia"], "Tess Durbeyfield is Thomas Hardy's most famous heroine."),
    F("Which Hardy heroine is courted by Gabriel Oak?", "Bathsheba Everdene", ["Tess Durbeyfield", "Sue Bridehead", "Eustacia Vye"], "Gabriel Oak courts Bathsheba Everdene."),
    F("Which Hardy hero sells his wife at a fair?", "Michael Henchard", ["Jude Fawley", "Angel Clare", "Gabriel Oak"], "Michael Henchard sells his wife at a fair."),
    F("What job did Hardy train for before writing?", "architect", ["doctor", "lawyer", "soldier"], "Thomas Hardy trained as an architect."),
    F("Where was Hardy's heart buried?", "Stinsford", ["Westminster Abbey", "Dorchester", "London"], "Thomas Hardy’s heart was buried at Stinsford."),
  ]),
  T('cyrano', 'Cyrano de Bergerac', [
    F("Who wrote the play Cyrano de Bergerac?", "Edmond Rostand", ["Victor Hugo", "Molière", "Alexandre Dumas"], "Edmond Rostand wrote the play Cyrano de Bergerac."),
    F("What is Cyrano famous for?", "his big nose", ["his height", "his voice", "his wealth"], "Cyrano is famous for his big nose."),
    F("Whom does Cyrano secretly love?", "Roxane", ["Juliet", "Ophelia", "Cosette"], "Cyrano secretly loves Roxane."),
    F("For whom does Cyrano write love letters?", "Christian", ["Valvert", "De Guiche", "Ragueneau"], "Cyrano de Bergerac writes letters for Christian."),
    F("Which country is Cyrano set in?", "France", ["Italy", "Spain", "England"], "Cyrano is set in France."),
    F("What does Cyrano say he keeps unstained at the end?", "his panache", ["his sword", "his hat", "his honor badge"], "Cyrano de Bergerac keeps his panache."),
  ]),
  T('coleridge', 'Samuel Taylor Coleridge', [
    F("Which country was Coleridge from?", "England", ["Scotland", "Ireland", "Wales"], "Samuel Taylor Coleridge was from England."),
    F("Which bird does Coleridge's Ancient Mariner shoot?", "an albatross", ["a gull", "a raven", "a pelican"], "The mariner shoots an albatross and is cursed."),
    F("Which Coleridge poem describes Xanadu?", "Kubla Khan", ["Christabel", "Dejection", "Ode to France"], "Kubla Khan describes Xanadu."),
    F("Who interrupted Coleridge while writing Kubla Khan?", "a person from Porlock", ["his wife", "a postman", "Wordsworth"], "Samuel Taylor Coleridge was interrupted by a person from Porlock."),
    F("Which poet co-wrote Lyrical Ballads with Coleridge?", "William Wordsworth", ["Lord Byron", "John Keats", "Robert Southey"], "William Wordsworth and Samuel Taylor Coleridge collaborated on Lyrical Ballads."),
    F("What line about water comes from the Ancient Mariner?", "nor any drop to drink", ["drink up me hearties", "still waters run deep", "water of life"], "Water, water, every where, nor any drop to drink."),
  ]),
  T('invisible-man', 'The Invisible Man', [
    F("Who wrote The Invisible Man in 1897?", "H. G. Wells", ["Jules Verne", "Bram Stoker", "Arthur Conan Doyle"], "H. G. Wells wrote The Invisible Man in 1897."),
    F("What is the invisible scientist's name?", "Griffin", ["Jekyll", "Moreau", "Frankenstein"], "The scientist who makes himself invisible in H. G. Wells's novel The Invisible Man is called Griffin."),
    F("What does Griffin wrap his face in?", "bandages", ["a mask", "a scarf", "paint"], "Griffin wraps his face in bandages."),
    F("Who wrote a different 1952 novel called Invisible Man?", "Ralph Ellison", ["James Baldwin", "Richard Wright", "Toni Morrison"], "Ralph Ellison wrote Invisible Man in 1952."),
    F("In which village does Wells's story begin?", "Iping", ["Hogsmeade", "Bree", "Sleepy Hollow"], "H. G. Wells's novel The Invisible Man begins in the English village of Iping."),
    F("Why can't Griffin eat in public?", "food shows inside him", ["he has no mouth", "he is ill", "he is shy"], "In The Invisible Man, Griffin avoids eating in public because undigested food shows inside him."),
  ]),
  T('hungry-caterpillar', 'The Very Hungry Caterpillar', [
    F("Who wrote The Very Hungry Caterpillar?", "Eric Carle", ["Dr. Seuss", "Maurice Sendak", "Beatrix Potter"], "Eric Carle wrote The Very Hungry Caterpillar."),
    F("What does the caterpillar turn into?", "a butterfly", ["a moth", "a bee", "a beetle"], "The hungry caterpillar becomes a butterfly at the end of the book."),
    F("On which day does the caterpillar eat through one apple?", "Monday", ["Sunday", "Friday", "Tuesday"], "In The Very Hungry Caterpillar, on Monday he eats through one apple."),
    F("What does the caterpillar build before changing?", "a cocoon", ["a nest", "a web", "a house"], "In The Very Hungry Caterpillar, the caterpillar builds a cocoon before becoming a butterfly."),
    F("What makes the book's pages special?", "holes", ["pop-ups", "sounds", "smells"], "The pages of The Very Hungry Caterpillar have holes eaten through them."),
    F("What does the caterpillar eat to feel better on Sunday?", "a green leaf", ["a cake", "a pear", "a pickle"], "On Sunday, a green leaf makes him feel better."),
  ]),
];
