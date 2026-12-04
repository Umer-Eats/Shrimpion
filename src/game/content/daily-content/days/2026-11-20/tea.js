import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'alishan'),
  T('jiaogulan', 'Jiaogulan', [
    F("What is jiaogulan's popular nickname?", "immortality herb", ["golden leaf", "dragon tea", "sky herb"], "Jiaogulan is called the immortality herb."),
    F("Which plant family is jiaogulan in?", "cucumber family", ["rose family", "mint family", "tea family"], "Jiaogulan belongs to the cucumber family."),
    F("Which famous root's compounds does jiaogulan share?", "ginseng", ["ginger", "licorice", "turmeric"], "Jiaogulan shares compounds with ginseng."),
    F("Does jiaogulan contain caffeine?", "no", ["yes", "a lot", "double"], "Jiaogulan is a herbal tea, so no."),
    F("What kind of plant is jiaogulan?", "a climbing vine", ["a tree", "a shrub", "a grass"], "Jiaogulan grows as a climbing vine."),
    F("How does jiaogulan taste?", "sweet then bitter", ["salty", "sour", "spicy"], "Jiaogulan tastes sweet then bitter."),
  ]),
  T('liuan-basket', "Liu'an Basket Tea", [
    F("What is Liu'an Basket Tea stored in?", "bamboo baskets", ["clay jars", "tin cans", "paper bags"], "Liu'an Basket Tea is aged in bamboo baskets."),
    F("Which Chinese province is Liu'an in?", "Anhui", ["Yunnan", "Fujian", "Hunan"], "Liu'an is in Anhui."),
    F("What type of tea is Liu'an Basket Tea?", "dark tea", ["green tea", "white tea", "yellow tea"], "Liu'an Basket Tea is an aged dark tea."),
    F("What lines the bamboo baskets?", "bamboo leaves", ["paper", "cloth", "straw"], "The baskets are lined with bamboo leaves."),
    F("Where was it traditionally sold to cool the body?", "Southeast Asia", ["Siberia", "Europe", "Tibet"], "In Southeast Asia, Liu An basket tea was traditionally sold as a drink believed to cool the body."),
    F("Which famous Liu'an green tea is unrelated?", "Liu'an Guapian", ["Longjing", "Biluochun", "Huangshan Maofeng"], "Liu'an Guapian is a green tea."),
  ]),
  T('twinings', 'Twinings on the Strand', [
    F("In which city is the Twinings shop on the Strand?", "London", ["Bath", "Edinburgh", "Dublin"], "The Twinings tea shop on the Strand is in London."),
    F("In which year did Thomas Twining open his shop?", "1706", ["1606", "1806", "1906"], "Thomas Twining opened in 1706."),
    F("What did the shop first sell besides tea?", "coffee", ["beer", "wine", "chocolate only"], "The Twinings shop on the Strand began as a coffee house before becoming known for tea."),
    F("What is special about the shop's logo?", "oldest in continuous use", ["it's a lion", "it's gold", "it moves"], "Twinings on the Strand’s logo is the oldest in continuous use."),
    F("Which blend is Twinings famous for?", "Earl Grey", ["Lapsang only", "Rooibos", "Jasmine"], "Twinings is famous for Earl Grey."),
    F("How long has the shop stood at the same address?", "over 300 years", ["50 years", "100 years", "1,000 years"], "Twinings on the Strand has stood there over 300 years."),
  ]),
  T('tea-dances', 'Tea Dances', [
    F("When were tea dances usually held?", "afternoon", ["midnight", "dawn", "noon only"], "Tea dances were held in the afternoon."),
    F("Which dance craze from Argentina drove tea dances in 1913?", "tango", ["waltz", "polka", "salsa"], "In 1913, tango teas swept London."),
    F("Which London hotel was famous for tea dances?", "the Waldorf", ["the Savoy only", "the Hilton", "the Ritz Carlton"], "London's tea dances thrived at the Waldorf."),
    F("What was served with music at a tea dance?", "tea and cakes", ["wine and cheese", "beer", "nothing"], "Guests had tea and cakes."),
    F("Which French word is used for a tea dance?", "thé dansant", ["bal masqué", "soirée", "café"], "In French, a tea dance is a thé dansant."),
    F("Which instrument group often played tea dances?", "a palm court orchestra", ["a rock band", "a brass band", "a DJ"], "Music came from a palm court orchestra."),
  ]),
  T('tenmoku', 'Tenmoku Bowls', [
    F("Which country first made tenmoku bowls?", "China", ["Japan", "Korea", "Vietnam"], "The tea bowls later known in Japan as tenmoku were first made in China."),
    F("What color is a classic tenmoku glaze?", "dark brown-black", ["white","pale green","pink"], "A classic tenmoku tea-bowl glaze is dark brown-black."),
    F("Which Chinese mountain gave tenmoku its Japanese name?", "Tianmu", ["Tai","Hua","Emei"], "The Japanese name tenmoku for dark-glazed tea bowls comes from Mount Tianmu in China."),
    F("Which glittering tenmoku looks like a starry sky?", "yohen", ["celadon","raku","shino"], "The rare tenmoku tea bowls with star-like iridescent glaze patterns are called yohen."),
    F("How many intact yohen tenmoku bowls survive?", "three", ["one","ten","fifty"], "Only three intact yohen tenmoku tea bowls are known to survive."),
    F("Which dynasty perfected tenmoku for whisked tea?", "Song", ["Tang", "Ming", "Qing"], "During China’s Song dynasty, dark-glazed bowls now called tenmoku in Japan became prized for serving whisked tea."),
  ]),
  T('rize', 'Rize Tea Gardens', [
    F("Which country is Rize in?", "Turkey", ["Georgia", "Iran", "Greece"], "Rize is in Turkey."),
    F("Which sea coast is Rize on?", "Black Sea", ["Mediterranean", "Aegean", "Caspian"], "Rize sits on the Black Sea."),
    F("What kind of glass is Turkish tea served in?", "tulip-shaped glass", ["mug", "bowl", "teacup"], "Turkish black tea, including tea grown in Rize, is commonly served in a tulip-shaped glass."),
    F("Which double teapot is used in Turkey?", "çaydanlık", ["samovar", "kyusu", "gaiwan"], "In Turkey, tea is brewed in a çaydanlık, a double teapot."),
    F("Which country drinks the most tea per person?", "Turkey", ["UK", "China", "India"], "Per person, Turkey drinks the most."),
    F("In which decade did Rize's tea industry take off?", "1940s", ["1840s", "1890s", "1990s"], "Rize Tea Gardens took off in the 1940s."),
  ]),
];
