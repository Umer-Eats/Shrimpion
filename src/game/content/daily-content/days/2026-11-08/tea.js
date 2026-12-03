import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'biluochun'),
  T('yaupon', 'Yaupon Holly', [
    F("What is yaupon?", "a holly plant", ["a mushroom", "a seaweed", "a spice"], "Yaupon is a holly plant."),
    F("Which caffeine plant is native to North America?", "yaupon", ["tea", "coffee", "cacao"], "North America's native caffeine plant is yaupon."),
    F("Which peoples made a strong yaupon drink called black drink?", "Native Americans", ["Vikings", "Romans", "Mongols"], "Native Americans made a strong yaupon brew called black drink."),
    F("Where does yaupon grow wild?", "the southeastern US", ["Alaska", "Scotland", "Mongolia"], "Yaupon grows wild in the southeastern US."),
    F("What unfortunate scientific name did yaupon get?", "Ilex vomitoria", ["Ilex tea", "Ilex bitter", "Ilex poison"], "Yaupon was named Ilex vomitoria."),
    F("Which South American drink comes from a holly relative?", "yerba mate", ["rooibos", "chicha", "guaraná"], "The drink yerba mate comes from a Yaupon Holly relative."),
  ]),
  T('kagoshima', 'Kagoshima', [
    F("In which country is Kagoshima?", "Japan", ["China", "Korea", "Taiwan"], "Kagoshima is in Japan."),
    F("On which Japanese island is Kagoshima?", "Kyushu", ["Honshu", "Hokkaido", "Shikoku"], "Kagoshima is on Kyushu."),
    F("Which active volcano overlooks Kagoshima?", "Sakurajima", ["Fuji", "Aso", "Unzen"], "Sakurajima overlooks Kagoshima."),
    F("What rank does Kagoshima hold in Japanese tea?", "a top producer", ["the oldest", "the rarest", "the smallest"], "Kagoshima is a top producer of Japanese tea."),
    F("Which shaded green tea is made in Kagoshima?", "kabusecha", ["matcha", "bancha", "hojicha"], "Kagoshima makes shaded kabusecha."),
    F("What is a famous tea grown on Kagoshima's Chiran plain?", "Chiran tea", ["Uji tea", "Sayama tea", "Yame tea"], "Chiran tea is grown on Kagoshima's Chiran plain."),
  ]),
  T('hanway', "Jonas Hanway's War on Tea", [
    F("Which object did Jonas Hanway make popular in London?", "the umbrella", ["the top hat", "the cane", "the pocket watch"], "Hanway made the umbrella popular in London."),
    F("What did Hanway say tea did to people?", "made them weak", ["made them rich", "made them tall", "made them happy"], "Hanway said tea made them weak."),
    F("In which year did Hanway write his Essay on Tea?", "1756", ["1656", "1856", "1956"], "Hanway wrote his Essay on Tea in 1756."),
    F("Which writer answered Hanway with a defense of tea?", "Samuel Johnson", ["Jonathan Swift", "Daniel Defoe", "Alexander Pope"], "Samuel Johnson defended tea."),
    F("Which charity did Hanway help found for abandoned children?", "Foundling Hospital", ["Red Cross", "Barnardo's", "Salvation Army"], "Hanway helped found the Foundling Hospital."),
    F("What did Hanway blame tea for among servants?", "laziness", ["crime", "illness", "rudeness"], "Hanway blamed tea for laziness among servants."),
  ]),
  T('laphet', 'Laphet', [
    F("What is laphet?", "pickled tea leaves", ["tea cakes", "tea wine", "tea soup"], "Laphet is pickled tea leaves."),
    F("Which country is laphet from?", "Myanmar", ["Thailand", "Laos", "Vietnam"], "Laphet is from Myanmar."),
    F("What is the famous laphet salad called?", "laphet thoke", ["som tam", "larb", "gado-gado"], "The famous laphet salad is called laphet thoke."),
    F("What crunchy items are mixed into laphet salad?", "fried beans and nuts", ["croutons", "chips", "puffed rice only"], "Laphet salad has fried beans and nuts."),
    F("When was laphet traditionally offered?", "as a peace offering", ["at funerals only", "at breakfast", "never"], "Laphet was traditionally offered as a peace offering."),
    F("In which compartmented lacquer dish is laphet served?", "a lacquer tray", ["a teapot", "a gourd", "a basket"], "Laphet is served in a lacquer tray with compartments."),
  ]),
  T('willow-pattern', 'The Willow Pattern', [
    F("What color is the classic Willow pattern?", "blue and white", ["red and gold", "green and yellow", "black and white"], "The classic Willow pattern is blue and white."),
    F("What type of tableware shows the Willow pattern?", "china plates", ["glass cups", "steel pans", "wood bowls"], "The pattern appears on china plates."),
    F("Which country's style did the Willow pattern imitate?", "China", ["Japan", "India", "Persia"], "The Willow Pattern imitates porcelain from China."),
    F("In which country was the Willow pattern actually designed?", "England", ["China", "Japan", "Netherlands"], "The pattern was designed in England."),
    F("What do the two lovers become at the end of the Willow legend?", "doves", ["trees", "stars", "fish"], "The lovers become doves."),
    F("Which English potter is credited with the pattern around 1790?", "Thomas Minton", ["Josiah Wedgwood", "Josiah Spode", "John Doulton"], "English potter Thomas Minton is often credited with helping develop the Willow pattern around 1790."),
  ]),
  T('georgian-tea', 'Georgian Tea', [
    F("Which Georgia grows tea near the Black Sea?", "Georgia, the country", ["the US state", "Russia", "Turkey"], "Georgia, the country in the Caucasus, has cultivated tea near the Black Sea."),
    F("Which empire's market did Georgian tea mostly supply?", "Soviet Union", ["British Empire", "Ottoman Empire", "Chinese Empire"], "Georgian tea mostly supplied the Soviet Union."),
    F("Which Chinese tea master helped start Georgian tea in the 1890s?", "Lau Jin Jao", ["Lu Yu", "Robert Fortune", "Zheng He"], "Lau Jin Jao helped start Georgian tea."),
    F("Which sea coast does Georgian tea grow near?", "Black Sea", ["Caspian Sea", "Red Sea", "Baltic Sea"], "Georgian tea grows near the Black Sea."),
    F("What happened to Georgian tea after the Soviet fall?", "it collapsed", ["it grew", "it doubled", "it moved"], "After the Soviet fall, much of it collapsed."),
    F("Which Georgian region is the heart of tea growing?", "Guria", ["Kakheti", "Svaneti", "Tusheti"], "Guria is the heart of Georgian tea growing."),
  ]),
];
