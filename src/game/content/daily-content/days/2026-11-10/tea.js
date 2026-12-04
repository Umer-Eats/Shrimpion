import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'anjibaicha'),
  T('mugicha', 'Mugicha', [
    F("What is mugicha made from?", "roasted barley", ["green tea", "rice", "corn"], "Mugicha is made from roasted barley."),
    F("Which country drinks mugicha?", "Japan", ["China", "India", "Thailand"], "Mugicha is drunk in Japan."),
    F("When is mugicha most often drunk?", "summer", ["winter", "spring", "autumn"], "Mugicha is most often drunk cold in summer."),
    F("How much caffeine does mugicha contain?", "none", ["a lot", "a little", "same as coffee"], "Being barley, mugicha contains none."),
    F("What is the Korean version of barley tea called?", "boricha", ["oksusu cha", "nokcha", "yuja cha"], "The Korean version of barley tea is called boricha."),
    F("How is mugicha often stored in Japanese homes?", "chilled in the fridge", ["in jars", "frozen", "dried"], "Families keep jugs chilled in the fridge."),
  ]),
  T('gunpowder-tea', 'Gunpowder Tea', [
    F("What kind of tea is gunpowder tea?", "green tea", ["black tea", "white tea", "herbal tea"], "Gunpowder tea is a green tea."),
    F("Why is it called gunpowder tea?", "pellet-shaped leaves", ["it explodes", "smoky taste", "military use"], "Gunpowder tea’s pellet-shaped leaves look like gunpowder."),
    F("Which country makes gunpowder tea?", "China", ["Japan", "India", "Kenya"], "Gunpowder tea is made in China."),
    F("In which Chinese province is gunpowder tea mainly made?", "Zhejiang", ["Yunnan", "Fujian", "Sichuan"], "Gunpowder tea is mainly made in Zhejiang."),
    F("Which North African mint tea is made with gunpowder tea?", "Moroccan mint tea", ["Egyptian karkade", "Libyan shai", "Tunisian pine tea"], "Moroccan mint tea is made with gunpowder."),
    F("What is the Chinese name for gunpowder tea, meaning pearl tea?", "zhu cha", ["long jing", "bi luo", "mao jian"], "Gunpowder tea’s Chinese name, zhu cha, means pearl tea."),
  ]),
  T('nice-cup-of-tea', 'A Nice Cup of Tea', [
    F("Who wrote the essay A Nice Cup of Tea?", "George Orwell", ["Charles Dickens", "Virginia Woolf", "Oscar Wilde"], "George Orwell wrote A Nice Cup of Tea."),
    F("In which year was the essay published?", "1946", ["1906", "1926", "1966"], "The essay was published in 1946."),
    F("How many rules did Orwell give for tea?", "eleven", ["three", "seven", "twenty"], "Orwell gave eleven rules."),
    F("Which kind of tea did Orwell insist on?", "Indian or Ceylon", ["Chinese green", "herbal", "instant"], "Orwell insisted on Indian or Ceylon tea."),
    F("What did Orwell say to pour first, tea or milk?", "tea first", ["milk first", "together", "no milk"], "Orwell said pour tea first, then milk."),
    F("Which famous Orwell novel came out in 1949?", "Nineteen Eighty-Four", ["Animal Farm", "Burmese Days", "Coming Up for Air"], "Nineteen Eighty-Four came out in 1949."),
  ]),
  T('tea-smoked-duck', 'Tea-Smoked Duck', [
    F("What is the duck marinated in before smoking?", "spices and wine", ["milk", "honey only", "vinegar"], "The bird is marinated in spices and wine first."),
    F("Which Chinese province is tea-smoked duck from?", "Sichuan", ["Guangdong", "Fujian", "Hunan"], "Tea-smoked duck is from Sichuan."),
    F("Which two things are burned to smoke the duck?", "tea leaves and wood", ["coal", "paper", "straw"], "The Tea-Smoked Duck is smoked over tea leaves and wood."),
    F("What kind of wood is often used?", "camphor wood", ["oak", "pine", "maple"], "Cooks smoking tea-smoked duck often use camphor wood with the tea leaves."),
    F("What is the Chinese name of the dish?", "zhangcha ya", ["peking ya", "jiang ya", "kao ya"], "In Chinese, tea-smoked duck is called zhangcha ya."),
    F("After smoking, how is the duck finished?", "steamed and fried", ["boiled", "raw", "baked only"], "The Tea-Smoked Duck is then steamed and fried."),
  ]),
  T('brown-betty', 'The Brown Betty Teapot', [
    F("What color is a classic Brown Betty teapot?", "brown", ["blue", "white", "green"], "A Brown Betty is glazed brown."),
    F("In which country is the Brown Betty made?", "England", ["China", "Japan", "Scotland"], "The Brown Betty is made in England."),
    F("Which English area's red clay is used?", "Stoke-on-Trent", ["Cornwall", "Kent", "Yorkshire"], "Red clay from Stoke-on-Trent is used."),
    F("What glaze gives the Brown Betty its color?", "Rockingham glaze", ["celadon", "tenmoku", "majolica"], "The Brown Betty Teapot’s color comes from Rockingham glaze."),
    F("Why is the Brown Betty's round shape good for tea?", "leaves swirl freely", ["it stays cold", "it pours slowly", "it is light"], "The Brown Betty Teapot’s round body lets the leaves swirl freely."),
    F("What does red clay do better than other clays?", "keeps heat", ["looks shiny", "weighs less", "costs less"], "Red clay keeps heat well."),
  ]),
  T('iranian-tea', 'Iranian Tea', [
    F("What is tea called in Iran?", "chai", ["cha", "té", "shai only"], "In Iran, tea is called chai."),
    F("How do many Iranians sweeten tea?", "sugar cube in the mouth", ["honey","syrup","no sugar"], "Many Iranian tea drinkers hold a sugar cube in the mouth while sipping tea."),
    F("Which northern Iranian province grows tea?", "Gilan", ["Fars","Kerman","Isfahan"], "Gilan province in northern Iran grows tea."),
    F("Which sea lies near Iran's tea gardens?", "Caspian Sea", ["Persian Gulf","Red Sea","Arabian Sea"], "Iran's tea gardens lie near the Caspian Sea."),
    F("Who helped establish tea cultivation in Iran around 1900?", "Kashef al-Saltaneh", ["Reza Shah","Nasir al-Din","Abbas Mirza"], "Around 1900, Kashef al-Saltaneh helped establish tea cultivation in Iran."),
    F("What is the saffron rock sugar served with tea called?", "nabat", ["gaz","sohan","baklava"], "The saffron rock sugar served with Iranian tea is called nabat."),
  ]),
];
