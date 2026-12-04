import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'dancong'),
  T('oksusu-cha', 'Oksusu-cha', [
    F("What is oksusu-cha made from?", "roasted corn", ["roasted rice", "barley", "ginseng"], "Oksusu-cha is made from roasted corn."),
    F("Which country drinks oksusu-cha?", "Korea", ["Japan", "China", "Mongolia"], "Oksusu-cha is drunk in Korea."),
    F("Does oksusu-cha contain caffeine?", "no caffeine", ["lots", "a little", "as much as coffee"], "Oksusu-cha, Korean corn tea, has no caffeine."),
    F("What does oksusu mean in Korean?", "corn", ["tea", "barley", "water"], "In Korean, oksusu means corn."),
    F("What is a related tea made from corn silk called?", "oksusu-suyeom-cha", ["boricha", "hyeonmi-cha", "yuja-cha"], "A related tea made from corn silk is called oksusu-suyeom-cha."),
    F("What flavor does corn tea have?", "sweet and nutty", ["sour", "salty", "spicy"], "Oksusu-cha, Korean corn tea, tastes sweet and nutty."),
  ]),
  T('luan-guapian', "Lu'an Guapian", [
    F("What kind of tea is Lu'an Guapian?", "green tea", ["black tea", "oolong", "pu-erh"], "Lu'an Guapian is a green tea."),
    F("What does Guapian mean?", "melon seed", ["dragon well", "silver needle", "iron goddess"], "Guapian means melon seed, for its leaf shape."),
    F("Which Chinese province makes Lu'an Guapian?", "Anhui", ["Zhejiang", "Fujian", "Yunnan"], "China’s Anhui province produces the green tea Lu’an Guapian."),
    F("What is unusual about the leaves used?", "no buds or stems", ["only buds", "only stems", "roasted twice"], "Lu'an Guapian uses leaves with no buds or stems."),
    F("Which list of famous Chinese teas includes Lu'an Guapian?", "Ten Famous Teas", ["Five Great Teas", "Seven Treasures", "Hundred Leaves"], "Lu'an Guapian is on the list of Ten Famous Teas."),
    F("What heat source was traditionally used to finish it?", "charcoal", ["gas", "sunlight", "steam"], "Lu'an Guapian was traditionally finished over charcoal."),
  ]),
  T('bodhidharma-legend', "Bodhidharma's Tea Legend", [
    F("Who was Bodhidharma?", "a Buddhist monk", ["an emperor", "a farmer", "a merchant"], "Bodhidharma was a Buddhist monk."),
    F("Which school of Buddhism is Bodhidharma linked to?", "Zen", ["Theravada", "Tibetan", "Pure Land"], "Bodhidharma is linked to Zen."),
    F("In the legend, what did Bodhidharma cut off?", "his eyelids", ["his hair", "his beard", "his finger"], "Bodhidharma's Tea Legend cut off his eyelids to stay awake."),
    F("What grew where his eyelids fell?", "tea plants", ["roses", "bamboo", "rice"], "Where they fell, tea plants grew."),
    F("How long did Bodhidharma meditate facing a wall, by legend?", "nine years", ["nine days", "nine months", "ninety years"], "Bodhidharma's Tea Legend meditated facing a wall for nine years."),
    F("Which Chinese temple is Bodhidharma linked to?", "Shaolin", ["Lingyin", "White Horse", "Jokhang"], "Bodhidharma is linked to the Shaolin Temple."),
  ]),
  T('wagashi', 'Wagashi', [
    F("What are wagashi?", "Japanese sweets", ["Chinese teacups", "tea leaves", "Korean breads"], "Wagashi are Japanese sweets."),
    F("Which drink are wagashi often eaten with?", "matcha", ["coffee", "sake", "milk"], "Wagashi are often eaten with matcha."),
    F("Which sweet bean paste fills many wagashi?", "anko", ["miso", "natto", "tofu"], "Many wagashi are filled with anko."),
    F("What is the chewy rice cake used in many wagashi called?", "mochi", ["onigiri", "senbei", "dango"], "The chewy rice cake used in many wagashi is called mochi."),
    F("What do the shapes of wagashi often reflect?", "the seasons", ["the weather", "the stars", "the news"], "Wagashi shapes often reflect the seasons."),
    F("What are dry, pressed sugar wagashi called?", "higashi", ["namagashi", "yokan", "daifuku"], "Pressed sugar wagashi are higashi."),
  ]),
  T('teacups-saucers', 'Teacups and Saucers', [
    F("What were the first Chinese teacups like?", "bowls without handles", ["mugs", "glasses", "tins"], "The first teacups were bowls without handles."),
    F("Why were handles added to teacups?", "hot tea", ["decoration", "to stack", "to pour"], "Handles were added because hot tea burned fingers."),
    F("What did some people once drink tea from?", "the saucer", ["a spoon", "a shoe", "a hat"], "People once cooled and drank tea from the saucer."),
    F("Which English potter made famous jasperware?", "Josiah Wedgwood", ["Josiah Spode", "Thomas Minton", "John Doulton"], "Josiah Wedgwood made famous jasperware."),
    F("Which German town made Europe's first true porcelain?", "Meissen", ["Dresden", "Berlin", "Munich"], "Meissen made Europe's first true porcelain."),
    F("What is fine porcelain with animal bone ash called?", "bone china", ["stoneware", "earthenware", "terracotta"], "Fine porcelain made with animal bone ash is called bone china."),
  ]),
  T('shan-tuyet', 'Shan Tuyet Tea', [
    F("Which country grows Shan Tuyet tea?", "Vietnam", ["Laos", "Thailand", "China"], "Shan Tuyet tea grows in Vietnam."),
    F("What does Shan Tuyet mean?", "snow", ["mountain", "jade", "dragon"], "In the name Shan Tuyet, Tuyet means snow, a reference to the white down on the tea buds."),
    F("Where do Shan Tuyet trees grow?", "high mountains", ["river valleys", "beaches", "cities"], "Shan Tuyet tea trees grow in high mountains."),
    F("How old can wild Shan Tuyet trees be?", "hundreds of years", ["ten years", "fifty years", "two years"], "Wild trees can be hundreds of years old."),
    F("Which ethnic group harvests much Shan Tuyet?", "the Hmong", ["the Kinh", "the Cham", "the Khmer"], "Much Shan Tuyet tea is harvested by the Hmong in Vietnam’s northern mountains."),
    F("Which region of Vietnam is known for Shan Tuyet?", "Ha Giang", ["Mekong Delta", "Da Nang", "Hue"], "Vietnam’s Ha Giang region is known for producing Shan Tuyet tea."),
  ]),
];
