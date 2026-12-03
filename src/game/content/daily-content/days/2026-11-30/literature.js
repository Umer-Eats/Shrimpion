import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'littleprince'),
  ...lib('literature', 'oldman'),
  T('rushdie', 'Salman Rushdie', [
    F("Which city was Salman Rushdie born in?", "Bombay", ["Delhi", "Karachi", "London"], "Rushdie was born in Bombay."),
    F("Which novel by Rushdie won the 1981 Booker?", "Midnight's Children", ["Shame", "The Moor's Last Sigh", "Fury"], "Rushdie's Midnight's Children won in 1981."),
    F("At what moment are the midnight's children born?", "India's independence", ["New Year", "a solar eclipse", "the moon landing"], "They are born at India's independence."),
    F("Which children's book did Rushdie write for his son?", "Haroun", ["Luka", "Grimus", "Fury"], "He wrote Haroun and the Sea of Stories."),
    F("Which 2024 memoir is about surviving an attack?", "Knife", ["Joseph Anton", "Victory City", "Shame"], "His memoir is Knife."),
    F("Which pen name did Rushdie use in hiding?", "Joseph Anton", ["John Smith", "Saleem Sinai", "Haroun"], "He used Joseph Anton."),
  ]),
  T('murakami', 'Haruki Murakami', [
    F("Which country is Haruki Murakami from?", "Japan", ["Korea", "China", "Taiwan"], "Murakami is from Japan."),
    F("Which Murakami novel is named after a Beatles song?", "Norwegian Wood", ["Hey Jude", "Yesterday", "Let It Be"], "He wrote Norwegian Wood."),
    F("Which business did Murakami run before writing?", "a jazz bar", ["a bookshop", "a café", "a record store"], "He ran a jazz bar."),
    F("Which sport does Murakami write a memoir about?", "running", ["swimming", "baseball", "cycling"], "He wrote about running."),
    F("Which animal appears often in Murakami's books?", "cats", ["dogs", "horses", "fish"], "Lost cats appear often."),
    F("Which three-volume novel by Murakami echoes Orwell's 1984?", "1Q84", ["Kafka on the Shore", "IQ84", "After Dark"], "He wrote 1Q84."),
  ]),
  T('candide', 'Candide', [
    F("Who wrote Candide?", "Voltaire", ["Rousseau", "Diderot", "Montesquieu"], "Voltaire wrote Candide."),
    F("Which tutor says all is for the best?", "Pangloss", ["Martin", "Cacambo", "Cunégonde"], "Pangloss says all is for the best."),
    F("Which philosophy does Candide mock?", "optimism", ["stoicism", "nihilism", "cynicism"], "It mocks optimism."),
    F("What is Candide's final advice?", "cultivate our garden", ["love your enemy", "seek gold", "trust no one"], "He says we must cultivate our garden."),
    F("Which real disaster appears in Candide?", "Lisbon earthquake", ["Great Fire of London", "Black Death", "Vesuvius"], "The Lisbon earthquake appears."),
    F("Which golden land does Candide visit?", "El Dorado", ["Atlantis", "Shangri-La", "Utopia"], "He visits El Dorado."),
  ]),
  T('ebb', 'Elizabeth Barrett Browning', [
    F("Which sonnet begins How do I love thee?", "Sonnet 43", ["Sonnet 18", "Sonnet 116", "Sonnet 1"], "It is Sonnet 43."),
    F("Which poet did Elizabeth Barrett marry?", "Robert Browning", ["Lord Byron", "Percy Shelley", "John Keats"], "She married Robert Browning."),
    F("Which Italian city did the Brownings settle in?", "Florence", ["Rome", "Venice", "Naples"], "They settled in Florence."),
    F("What were Sonnets from the Portuguese really?", "love poems to Robert", ["translations", "travel diaries", "songs"], "They were love poems to Robert."),
    F("Which dog did Virginia Woolf write a biography of?", "Flush", ["Fido", "Max", "Rover"], "Woolf wrote about Flush, her spaniel."),
    F("Why did the couple elope?", "her father forbade it", ["poverty", "war", "illness"], "They eloped because her father forbade it."),
  ]),
  T('library-of-congress', 'The Library of Congress', [
    F("Which city is the Library of Congress in?", "Washington, D.C.", ["New York", "Boston", "Philadelphia"], "It is in Washington, D.C."),
    F("Whose personal library restarted it after 1814?", "Thomas Jefferson", ["George Washington", "John Adams", "Ben Franklin"], "Thomas Jefferson sold his library."),
    F("What destroyed the first collection in 1814?", "British troops", ["a flood", "an earthquake", "termites"], "British troops burned it."),
    F("What is the library's rank among libraries by items?", "largest", ["second", "tenth", "smallest"], "It is the largest library."),
    F("Which famous Bible does it hold?", "Gutenberg Bible", ["King James first", "Book of Kells", "Codex Sinaiticus"], "It holds a Gutenberg Bible."),
    F("Which national poet role does the library appoint?", "Poet Laureate", ["Poet General", "Chief Poet", "Bard"], "It appoints the Poet Laureate."),
  ]),
];
