import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'potter'),
  T('sappho', 'Sappho', [
    F("Which Greek island was Sappho from?", "Lesbos", ["Crete", "Rhodes", "Delos"], "Sappho lived on Lesbos."),
    F("What kind of poetry did Sappho write?", "lyric", ["epic", "satire", "drama"], "Sappho wrote lyric poems to the lyre."),
    F("Which ancient thinker called Sappho the tenth Muse?", "Plato", ["Aristotle", "Socrates", "Homer"], "Plato called her the tenth Muse."),
    F("How much of Sappho's poetry survives?", "mostly fragments", ["all of it", "none", "one book"], "Of her nine books, mostly fragments survive."),
    F("Which poetic stanza is named after Sappho?", "Sapphic stanza", ["sonnet", "haiku", "ode"], "The Sapphic stanza bears her name."),
    F("On what were some Sappho fragments found in Egypt?", "mummy wrappings", ["clay tablets", "stone walls", "coins"], "Some fragments of Sappho’s poems turned up on mummy wrappings in Egypt."),
  ]),
  T('gogol', 'Nikolai Gogol', [
    F("Which country was Nikolai Gogol born in, as it is today?", "Ukraine", ["Russia", "Poland", "Belarus"], "Nikolai Gogol was born in Ukraine."),
    F("Which Gogol novel is about buying dead serfs?", "Dead Souls", ["The Overcoat", "The Nose", "Taras Bulba"], "Nikolai Gogol’s novel Dead Souls is about buying dead serfs."),
    F("Which body part runs away in a Gogol story?", "the nose", ["the ear", "the hand", "the eye"], "In The Nose, the nose runs away."),
    F("Which Gogol story about a clerk's coat inspired many writers?", "The Overcoat", ["The Cloak", "The Hat", "The Scarf"], "Many Russian writers say they came out of Nikolai Gogol’s The Overcoat."),
    F("Which Gogol play is about a fake official?", "The Government Inspector", ["The Seagull", "The Bear", "The Proposal"], "Nikolai Gogol’s The Government Inspector mocks officials."),
    F("What did Gogol burn before he died?", "the sequel", ["his letters", "his house", "his diary"], "Nikolai Gogol burned the sequel to Dead Souls."),
  ]),
  T('aristophanes', 'Aristophanes', [
    F("What kind of plays did Aristophanes write?", "comedies", ["tragedies", "histories", "operas"], "Aristophanes wrote comedies."),
    F("Which city's politics did Aristophanes mock?", "Athens", ["Sparta", "Corinth", "Thebes"], "Aristophanes mocked the leaders of Athens."),
    F("In Lysistrata, how do women stop the war?", "a sex strike", ["a hunger strike", "a battle", "a vote"], "The women in Aristophanes's Lysistrata use a sex strike to press the men to end the Peloponnesian War."),
    F("Which Aristophanes play has a chorus of birds building a city?", "The Birds", ["The Wasps", "The Frogs", "The Clouds"], "In Aristophanes’s The Birds, the birds build Cloudcuckooland."),
    F("Which philosopher is mocked in The Clouds?", "Socrates", ["Plato", "Aristotle", "Pythagoras"], "Aristophanes’s The Clouds mocks Socrates."),
    F("Which play sends Dionysus to the underworld for a poet?", "The Frogs", ["The Birds", "The Knights", "Peace"], "In The Frogs, Dionysus fetches a poet."),
  ]),
  T('dylan-thomas', 'Dylan Thomas', [
    F("Which country was Dylan Thomas from?", "Wales", ["Ireland", "Scotland", "England"], "Dylan Thomas was from Wales."),
    F("Which line urges rage against the dying of the light?", "Do not go gentle", ["Fern Hill", "And death shall have", "Poem in October"], "Dylan Thomas addresses his dying father in Do not go gentle and urges him to rage against the dying of the light."),
    F("Which radio play is set in a Welsh town called Llareggub?", "Under Milk Wood", ["The Doctor", "Return Journey", "Fern Hill"], "Under Milk Wood is set in Llareggub."),
    F("What does Llareggub spell backwards?", "a rude phrase", ["a place", "his name", "a river"], "The place name Llareggub in Dylan Thomas’s play spells a rude phrase backward."),
    F("In which city did Dylan Thomas die?", "New York", ["London", "Swansea", "Paris"], "Dylan Thomas died in New York in 1953."),
    F("Which famous singer may have taken his name from Thomas?", "Bob Dylan", ["Bob Marley", "Dylan Moran", "Tom Jones"], "Bob Dylan may have borrowed the name."),
  ]),
  T('romanticism', 'Romanticism', [
    F("What did Romantic writers prize above reason?", "emotion", ["logic", "money", "duty"], "Romanticism prized emotion and nature."),
    F("Which 1798 book by Wordsworth and Coleridge launched English Romanticism?", "Lyrical Ballads", ["Songs of Innocence", "Don Juan", "Endymion"], "William Wordsworth and Samuel Taylor Coleridge’s 1798 collection Lyrical Ballads helped launch English Romanticism."),
    F("Which Romantic poet wrote Ode to a Nightingale?", "John Keats", ["Lord Byron", "Percy Shelley", "William Blake"], "John Keats wrote Ode to a Nightingale."),
    F("Which poet wrote Ozymandias?", "Percy Shelley", ["John Keats", "Lord Byron", "Wordsworth"], "Percy Shelley wrote Ozymandias."),
    F("Where did Byron die while helping a war of independence?", "Greece", ["Italy", "Spain", "Turkey"], "The Romantic poet Lord Byron died in Greece, helping its war of independence."),
    F("Which Romantic poet wrote about a host of golden daffodils?", "William Wordsworth", ["John Keats", "Samuel Coleridge", "Robert Burns"], "William Wordsworth wrote of a host of golden daffodils."),
  ]),
  T('night-wiesel', 'Night by Elie Wiesel', [
    F("What is Night about?", "the Holocaust", ["the Blitz", "the gulags", "a shipwreck"], "Night is a memoir of the Holocaust."),
    F("Which camp was Elie Wiesel sent to first?", "Auschwitz", ["Dachau", "Treblinka", "Belsen"], "Elie Wiesel recounts in Night that he was deported first to Auschwitz and later sent to Buchenwald."),
    F("Who was with Elie through the camps?", "his father", ["his mother", "his sister", "his teacher"], "Night by Elie Wiesel stayed with his father."),
    F("Which country was Wiesel's hometown in when he was deported?", "Hungary", ["Poland", "Austria", "Czechia"], "Night by Elie Wiesel’s hometown was then in Hungary."),
    F("Which prize did Wiesel win in 1986?", "Nobel Peace Prize", ["Booker Prize", "Pulitzer Prize", "Nobel Literature"], "Elie Wiesel, the author of Night, won the Nobel Peace Prize in 1986."),
    F("In what language was Night first written?", "Yiddish", ["English", "French", "Hebrew"], "Night by Elie Wiesel was first written in Yiddish."),
  ]),
];
