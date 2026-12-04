import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'teahorseroad'),
  ...lib('tea', 'songtea'),
  T('russian-caravan', 'Russian Caravan Tea', [
    F("Which animals carried tea to Russia?", "camels", ["horses", "yaks", "elephants"], "Tea was carried by camels."),
    F("Which flavor is Russian Caravan known for?", "smoky", ["sweet", "salty", "floral"], "Russian Caravan Tea is known for a smoky taste."),
    F("Which smoky tea is often in the blend?", "Lapsang souchong", ["Earl Grey", "Darjeeling", "Matcha"], "Russian Caravan Tea often includes Lapsang souchong."),
    F("Where did the smoky flavor supposedly come from?", "campfires", ["barrels", "spices", "wood carts"], "Legend says Russian Caravan tea got its smoky flavor from campfires along the way."),
    F("Which border town traded tea for Russian furs?", "Kyakhta", ["Harbin", "Irkutsk", "Ulan Bator"], "Kyakhta traded tea for furs."),
    F("About how long did the caravan journey take?", "over a year", ["a week", "a month", "ten years"], "Russian Caravan Tea took over a year."),
  ]),
  T('prince-of-wales', 'Prince of Wales Blend', [
    F("Which company makes Prince of Wales tea?", "Twinings", ["Fortnum & Mason", "Harrods", "Whittard"], "Twinings produces a black tea blend marketed as Prince of Wales tea."),
    F("Which prince commissioned the blend in 1921?", "Edward VIII", ["Charles III", "George V", "Albert"], "Prince of Wales tea is traditionally said to have been created in 1921 for the future Edward VIII."),
    F("Which Chinese province's tea is in the blend?", "Anhui", ["Yunnan", "Fujian", "Sichuan"], "Prince of Wales Blend uses Anhui tea."),
    F("Which famous Anhui black tea is related?", "Keemun", ["Dian Hong", "Lapsang", "Jin Jun Mei"], "The Prince of Wales blend is related to Keemun, a black tea from Anhui."),
    F("What flavor does Prince of Wales tea have?", "mild and smooth", ["very smoky", "salty", "fruity"], "Prince of Wales Blend is mild and smooth."),
    F("What did Edward VIII famously give up in 1936?", "the throne", ["tea", "his title", "his lands"], "In 1936, Edward VIII abdicated the throne."),
  ]),
  T('dilmah', 'Dilmah', [
    F("Which country is Dilmah from?", "Sri Lanka", ["India", "Kenya", "China"], "Dilmah is from Sri Lanka."),
    F("Who founded Dilmah?", "Merrill J. Fernando", ["Thomas Lipton", "Arthur Brooke", "Richard Twining"], "Merrill J. Fernando founded Dilmah."),
    F("Where do Dilmah's names come from?", "his sons' names", ["villages", "rivers", "gods"], "The name comes from his sons' names."),
    F("What was Dilmah's big idea?", "tea packed at origin", ["cheap tea", "flavored tea", "tea bags"], "Dilmah sold tea packed at origin."),
    F("What is Dilmah's famous slogan?", "Do try it!", ["Taste the Best", "Tea Time", "Pure Ceylon"], "Dilmah’s famous slogan is Do try it!"),
    F("Which charity does Dilmah fund?", "MJF Foundation", ["Tea Aid", "Leaf Trust", "Ceylon Care"], "Dilmah funds the MJF Foundation."),
  ]),
  T('yabukita', 'The Yabukita Cultivar', [
    F("Which country grows Yabukita?", "Japan", ["China", "Korea", "Taiwan"], "Yabukita grows in Japan."),
    F("What share of Japan's tea fields is Yabukita?", "about 75%", ["about 5%", "about 25%", "all"], "The Yabukita Cultivar covers about 75%."),
    F("Which prefecture is Yabukita from?", "Shizuoka", ["Kyoto", "Kagoshima", "Uji"], "The Yabukita Cultivar comes from Shizuoka."),
    F("What does Yabukita mean?", "north of bamboo grove", ["green leaf", "spring tea", "mountain bush"], "The Yabukita Cultivar means north of bamboo grove."),
    F("Which tea is mostly made from Yabukita?", "sencha", ["oolong", "pu-erh", "black tea"], "The Yabukita cultivar is widely used to produce Japanese sencha."),
    F("Who bred Yabukita?", "Hikosaburo Sugiyama", ["Eisai", "Sen no Rikyu", "Okakura"], "Japanese tea grower Hikosaburo Sugiyama developed the Yabukita tea cultivar."),
  ]),
  T('darye', 'Korean Darye', [
    F("What is darye?", "Korean tea ceremony", ["a tea plant", "a cup", "a festival"], "Korean Darye is the Korean tea ceremony."),
    F("Which tea is most used in darye?", "green tea", ["black tea", "pu-erh", "oolong"], "Korean Darye mostly uses green tea."),
    F("What does darye emphasize?", "simplicity", ["speed", "luxury", "competition"], "Korean Darye emphasizes simplicity."),
    F("Which Korean monk wrote the Dongdasong tea poem?", "Cho-ui", ["Wonhyo", "Jinul", "Uisang"], "The Korean Buddhist monk Cho-ui wrote the Dongdasong, a poem in praise of Korean tea."),
    F("Which dynasty saw tea flourish in Korea?", "Goryeo", ["Joseon","Silla","Baekje"], "Korean tea culture flourished during the Goryeo dynasty."),
    F("Which rustic pottery can be used for the Korean tea ceremony, darye?", "buncheong", ["celadon only","porcelain","terra cotta"], "Rustic buncheong pottery can be used for the Korean tea ceremony, darye."),
  ]),
];
