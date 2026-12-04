import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'wuthering'),
  T('journey-to-the-west', 'Journey to the West', [
    F("Which country does Journey to the West come from?", "China", ["Japan", "India", "Korea"], "Journey to the West comes from China."),
    F("Which monkey hero stars in Journey to the West?", "Sun Wukong", ["Hanuman", "Zhu Bajie", "Sha Wujing"], "The Monkey King Sun Wukong is a central hero in Journey to the West."),
    F("Which country does the monk travel to?", "India", ["Tibet", "Japan", "Persia"], "The monk travels to India."),
    F("What does the monk seek in India?", "Buddhist scriptures", ["gold", "a princess", "medicine"], "The monk seeks Buddhist scriptures."),
    F("Which pig character joins the journey?", "Zhu Bajie", ["Sun Wukong", "Sha Wujing", "Tang Sanzang"], "Zhu Bajie, a pig, joins the journey."),
    F("What is the Monkey King's magic staff able to do?", "change size", ["fly", "talk", "heal"], "The Monkey King’s magic staff can change size."),
  ]),
  T('james-baldwin', 'James Baldwin', [
    F("In which New York neighborhood was Baldwin born?", "Harlem", ["Brooklyn", "Bronx", "Queens"], "James Baldwin was born in Harlem."),
    F("What did Baldwin do as a teenager, drawn on in his first novel?", "preach", ["box", "farm", "sail"], "Baldwin used to preach as a teen, as his first novel recalls."),
    F("To which country did Baldwin move in 1948?", "France", ["England", "Italy", "Mexico"], "James Baldwin moved to France in 1948."),
    F("Which Baldwin book is a letter to his nephew about race?", "The Fire Next Time", ["Notes of a Native Son", "No Name in the Street", "Nobody Knows My Name"], "The Fire Next Time begins with a letter to his nephew."),
    F("Which director adapted Baldwin's If Beale Street Could Talk?", "Barry Jenkins", ["Spike Lee", "Ava DuVernay", "Jordan Peele"], "Barry Jenkins adapted If Beale Street Could Talk in 2018."),
    F("Which 2016 documentary used Baldwin's unfinished book?", "I Am Not Your Negro", ["13th", "Selma", "Eyes on the Prize"], "The 2016 documentary I Am Not Your Negro draws on James Baldwin’s unfinished book Remember This House."),
  ]),
  T('importance-of-being-earnest', 'The Importance of Being Earnest', [
    F("Who wrote The Importance of Being Earnest?", "Oscar Wilde", ["George Bernard Shaw", "Noël Coward", "J. M. Barrie"], "Oscar Wilde wrote The Importance of Being Earnest."),
    F("In what object was baby Jack found?", "a handbag", ["a basket", "a box", "a trunk"], "Jack was found in a handbag."),
    F("At which London station was the handbag left?", "Victoria Station", ["Paddington", "King's Cross", "Waterloo"], "The handbag was left at Victoria Station."),
    F("Which formidable aunt says A handbag?", "Lady Bracknell", ["Miss Prism", "Gwendolen", "Cecily"], "In The Importance of Being Earnest, Lady Bracknell exclaims A handbag?"),
    F("What is Algernon's imaginary sick friend called?", "Bunbury", ["Earnest", "Jack", "Chasuble"], "Algernon's imaginary sick friend is called Bunbury."),
    F("What kind of sandwiches does Algernon eat?", "cucumber", ["ham", "egg", "cheese"], "Algernon eats all the cucumber sandwiches."),
  ]),
  T('wordsworth', 'William Wordsworth', [
    F("Which flowers did Wordsworth see in I Wandered Lonely as a Cloud?", "daffodils", ["roses", "tulips", "daisies"], "William Wordsworth saw a host of golden daffodils."),
    F("Which English region did Wordsworth love and live in?", "Lake District", ["Cornwall", "Yorkshire", "Kent"], "William Wordsworth lived in the Lake District."),
    F("Which poet friend wrote Lyrical Ballads with Wordsworth?", "Samuel Taylor Coleridge", ["Lord Byron", "John Keats", "Percy Shelley"], "Wordsworth and Samuel Taylor Coleridge wrote Lyrical Ballads."),
    F("Which movement did Lyrical Ballads help start?", "Romanticism", ["Modernism", "Realism", "Classicism"], "Lyrical Ballads helped start Romanticism."),
    F("What was Wordsworth's title from 1843?", "Poet Laureate", ["Lord", "Knight", "Bishop"], "Wordsworth became Poet Laureate in 1843."),
    F("Which long autobiographical poem did Wordsworth write?", "The Prelude", ["The Excursion", "The Recluse", "Tintern Abbey"], "William Wordsworth's life poem is The Prelude."),
  ]),
  T('lovecraft', 'H. P. Lovecraft', [
    F("Which genre did H. P. Lovecraft write?", "horror", ["romance", "comedy", "westerns"], "H. P. Lovecraft wrote horror."),
    F("Which tentacled monster did Lovecraft create?", "Cthulhu", ["Godzilla", "Kraken", "Leviathan"], "H. P. Lovecraft created Cthulhu."),
    F("In which US state did Lovecraft live?", "Rhode Island", ["Maine", "Vermont", "New York"], "H. P. Lovecraft lived in Rhode Island."),
    F("What is Lovecraft's fictional book of dark magic?", "Necronomicon", ["Grimoire", "Book of Shadows", "Codex Gigas"], "H. P. Lovecraft’s fictional dark book is the Necronomicon."),
    F("What is Lovecraft's fictional university town?", "Arkham", ["Gotham", "Castle Rock", "Derry"], "H. P. Lovecraft's fictional university town is Arkham."),
    F("What kind of horror is Lovecraft known for?", "cosmic horror", ["slasher", "gothic romance", "ghost stories"], "H. P. Lovecraft is known for cosmic horror."),
  ]),
  T('heidi', 'Heidi', [
    F("In which country is Heidi set?", "Switzerland", ["Austria", "Germany", "Italy"], "Heidi is set in Switzerland."),
    F("Who wrote Heidi?", "Johanna Spyri", ["Louisa May Alcott", "Frances Hodgson Burnett", "Selma Lagerlöf"], "Johanna Spyri wrote Heidi."),
    F("With whom does Heidi live in the mountains?", "her grandfather", ["her aunt", "her mother", "a shepherd"], "Heidi lives with her grandfather."),
    F("Which goat-herd boy is Heidi's friend?", "Peter", ["Hans", "Klaus", "Franz"], "Peter the goat-herd is Heidi's friend."),
    F("To which city is Heidi taken as a companion?", "Frankfurt", ["Zurich", "Berlin", "Vienna"], "Heidi is taken to Frankfurt."),
    F("What does Clara learn to do in the mountains?", "walk", ["swim", "read", "sing"], "Clara learns to walk again in the mountains."),
  ]),
];
