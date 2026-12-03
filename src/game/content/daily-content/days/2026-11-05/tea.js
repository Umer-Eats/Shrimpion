import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'silverneedle'),
  T('honeybush', 'Honeybush', [
    F("In which country does honeybush grow?", "South Africa", ["Australia", "Chile", "Kenya"], "Honeybush grows in South Africa."),
    F("Why is honeybush called honeybush?", "honey-scented flowers", ["bees live in it", "it is sticky", "it is golden"], "Honeybush is named for its honey-scented flowers."),
    F("Does honeybush contain caffeine?", "no", ["yes, lots", "yes, a little", "only when brewed long"], "Honeybush has no caffeine, so it suits bedtime."),
    F("Which plant genus is honeybush?", "Cyclopia", ["Aspalathus", "Camellia", "Ilex"], "Honeybush belongs to the genus Cyclopia."),
    F("Which nearby South African herbal tea is honeybush often compared with?", "rooibos", ["mate", "chamomile", "hibiscus"], "Honeybush is often compared with rooibos."),
    F("Which region on the coast is honeybush's main home?", "Eastern and Western Cape", ["KwaZulu-Natal", "Limpopo", "Gauteng"], "Honeybush grows mainly in the Eastern and Western Cape."),
  ]),
  T('kamairicha', 'Kamairicha', [
    F("How is kamairicha processed?", "pan-fired", ["steamed", "smoked", "fermented"], "Kamairicha is pan-fired rather than steamed."),
    F("In which country is kamairicha made?", "Japan", ["China", "Korea", "Vietnam"], "Kamairicha is a rare green tea made in Japan."),
    F("Which country's green tea method does kamairicha follow?", "China", ["India", "Korea", "Sri Lanka"], "Kamairicha follows the pan-firing method of China."),
    F("On which island is most kamairicha made?", "Kyushu", ["Honshu", "Hokkaido", "Shikoku"], "Most kamairicha is made on Kyushu."),
    F("Which prefecture's Ureshino is famous for kamairicha?", "Saga", ["Shizuoka", "Kyoto", "Mie"], "Ureshino in Saga is famous for kamairicha."),
    F("What does kamairi mean?", "pan-roasted", ["steamed", "rolled", "shaded"], "Kamairi means pan-roasted in Japanese."),
  ]),
  T('murata-juko', 'Murata Jukō', [
    F("Murata Jukō is called the founder of which tradition?", "the tea ceremony", ["haiku", "bonsai", "Noh theater"], "Murata Jukō is called the founder of the tea ceremony."),
    F("Which simple aesthetic did Jukō bring to tea?", "wabi", ["kawaii", "iki", "bling"], "Murata Jukō brought the aesthetic of wabi to tea."),
    F("Which Zen master did Jukō study with?", "Ikkyū", ["Dōgen", "Eisai", "Hakuin"], "Murata Jukō studied Zen with the eccentric monk Ikkyū."),
    F("In which century did Jukō live?", "15th", ["12th", "17th", "19th"], "Murata Jukō lived in the 15th century."),
    F("Which shogun did Jukō serve as tea master?", "Ashikaga Yoshimasa", ["Tokugawa Ieyasu", "Oda Nobunaga", "Minamoto Yoritomo"], "Jukō served as tea master to Ashikaga Yoshimasa."),
    F("How big was Jukō's ideal tearoom, in tatami mats?", "four and a half", ["two", "eight", "twelve"], "Jukō favored a tearoom of four and a half tatami mats."),
  ]),
  T('noon-chai', 'Kashmiri Noon Chai', [
    F("What color is Kashmiri noon chai?", "pink", ["green", "black", "blue"], "Kashmiri noon chai is famous for its pink color."),
    F("What does noon mean in Kashmiri?", "salt", ["midday", "milk", "pink"], "Noon means salt in Kashmiri."),
    F("Which ingredient helps turn the tea pink?", "baking soda", ["beetroot", "rose water", "food dye"], "A pinch of baking soda helps turn the tea pink."),
    F("What is noon chai also called?", "sheer chai", ["masala chai", "kahwa", "teh tarik"], "Noon Kashmiri Noon Chai also is called sheer chai."),
    F("What kind of pot is noon chai traditionally brewed in?", "samovar", ["kettle", "teapot", "yixing pot"], "Noon Kashmiri Noon Chai is traditionally brewed in a samovar."),
    F("Which other Kashmiri drink is green tea with saffron and almonds?", "kahwa", ["sulaimani", "lassi", "sherbet"], "The other famous brew, kahwa, is green tea with saffron and almonds."),
  ]),
  T('commutation-act', 'The Commutation Act', [
    F("In which year was the Commutation Act passed?", "1784", ["1773", "1815", "1840"], "The Commutation Act was passed in 1784."),
    F("Which country passed the Commutation Act?", "Britain", ["France", "USA", "China"], "The Commutation Act was passed in Britain."),
    F("What did the act do to tea tax?", "cut it", ["doubled it", "abolished tea", "taxed milk"], "The act cut it sharply, from about 119 to 12.5 percent."),
    F("What illegal trade did the act nearly wipe out?", "smuggling", ["piracy", "slavery", "opium"], "The act nearly wiped out smuggling."),
    F("Which tax was raised to replace the lost revenue?", "window tax", ["salt tax", "beer tax", "hat tax"], "Britain raised the window tax to replace revenue lost when the Commutation Act cut the tax on tea."),
    F("Which company's tea sales soared after the act?", "East India Company", ["Hudson's Bay Company", "Dutch East India Company", "Royal African Company"], "The East India Company's tea sales soared after the act."),
  ]),
  T('munnar-tea', 'Munnar Tea', [
    F("In which Indian state is Munnar?", "Kerala", ["Assam", "Tamil Nadu", "Karnataka"], "Munnar is in Kerala."),
    F("In which mountain range is Munnar?", "Western Ghats", ["Himalayas", "Eastern Ghats", "Aravallis"], "Munnar lies in the Western Ghats."),
    F("Which rare flower blooms around Munnar once every 12 years?", "neelakurinji", ["lotus", "orchid", "rose"], "The neelakurinji blooms around Munnar once every 12 years."),
    F("Which national park near Munnar protects the Nilgiri tahr?", "Eravikulam", ["Periyar", "Kaziranga", "Silent Valley"], "Eravikulam National Park protects the Nilgiri tahr."),
    F("Which company's Kanan Devan estates dominate Munnar?", "Tata", ["Lipton", "Brooke Bond", "Twinings"], "Tata's Kanan Devan estates dominate Munnar."),
    F("What is the highest peak in South India, near Munnar?", "Anamudi", ["Doddabetta", "Mullayanagiri", "Kudremukh"], "Anamudi, near Munnar, is South India's highest peak."),
  ]),
];
