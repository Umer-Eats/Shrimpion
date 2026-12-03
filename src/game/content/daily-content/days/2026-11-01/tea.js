import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'tieguanyin'),
  T('rooibos', 'Rooibos', [
    F("In which country is rooibos grown?", "South Africa", ["Kenya", "Morocco", "Argentina"], "Rooibos is grown commercially only in South Africa."),
    F("What does rooibos mean in Afrikaans?", "red bush", ["sweet leaf", "sun tea", "bush leaf"], "Rooibos means red bush in Afrikaans."),
    F("How much caffeine does rooibos naturally contain?", "none", ["twice as much as coffee", "the same as green tea", "a little more than black tea"], "Rooibos naturally contains none of the caffeine found in true tea."),
    F("What is finely ground rooibos brewed in an espresso machine called?", "red espresso", ["bush espresso", "cape cappuccino", "rooi shot"], "Finely ground rooibos can be brewed in an espresso machine as red espresso."),
    F("In which mountains around Clanwilliam does rooibos grow wild?", "Cederberg", ["Drakensberg", "Magaliesberg", "Hottentots Holland"], "Rooibos grows wild in the Cederberg mountains around Clanwilliam."),
    F("Which plant genus does rooibos belong to?", "Aspalathus", ["Camellia", "Cyclopia", "Ilex"], "Rooibos comes from Aspalathus linearis, a shrubby legume."),
  ]),
  T('kabusecha', 'Kabusecha', [
    F("What kind of tea is kabusecha?", "green tea", ["black tea", "oolong tea", "herbal tea"], "Kabusecha is a Japanese green tea."),
    F("What is done to kabusecha bushes for a week or two before harvest?", "shaded", ["pruned", "flooded", "smoked"], "Kabusecha bushes are shaded for a week or two before harvest."),
    F("Kabusecha falls between which two teas in shading time and flavor?", "sencha and gyokuro", ["matcha and hojicha", "bancha and kukicha", "genmaicha and sencha"], "Kabusecha falls between sencha and gyokuro in shading time and flavor."),
    F("What does kabuse mean in Japanese?", "covered", ["steamed", "rolled", "young"], "Kabuse means covered, describing the shade cloth over the bushes."),
    F("Shading boosts which amino acid behind tea's savory umami taste?", "L-theanine", ["L-tyrosine", "glutamine", "caffeine"], "Shading the leaves used for kabusecha helps preserve L-theanine, an amino acid that contributes to the tea's savory umami flavor."),
    F("Which Japanese prefecture, home of Ise tea, produces the most kabusecha?", "Mie", ["Shizuoka", "Kagoshima", "Kyoto"], "Mie Prefecture, home of Ise tea, is Japan's leading producer of kabusecha."),
  ]),
  T('sen-no-rikyu', 'Sen no Rikyū', [
    F("Sen no Rikyū is the most celebrated master of which Japanese tradition?", "tea ceremony", ["flower arranging", "calligraphy", "Noh theater"], "Sen no Rikyū is the most celebrated master of the Japanese tea ceremony."),
    F("Which taste for simple, rustic, imperfect beauty did Rikyū champion?", "wabi", ["kawaii", "iki", "miyabi"], "Rikyū championed wabi, a taste for simple, rustic and imperfect beauty."),
    F("Which warlord employed Rikyū but ordered him to commit suicide in 1591?", "Toyotomi Hideyoshi", ["Oda Nobunaga", "Tokugawa Ieyasu", "Takeda Shingen"], "Toyotomi Hideyoshi employed Rikyū as his tea master but ordered him to commit suicide in 1591."),
    F("What is the tiny doorway that makes every guest crawl into the tearoom called?", "nijiriguchi", ["tokonoma", "engawa", "shoji"], "Rikyū popularized the nijiriguchi, a tiny doorway that makes every guest crawl in as an equal."),
    F("Which two-mat tearoom attributed to Rikyū is a National Treasure of Japan?", "Taian", ["Kinkaku", "Shōkintei", "Ginkaku"], "The two-mat Taian tearoom at Myōkian temple, attributed to Rikyū, is a National Treasure of Japan."),
    F("In which merchant port was Rikyū born?", "Sakai", ["Nagasaki", "Hakata", "Kobe"], "Rikyū was born in the merchant port of Sakai, near Osaka."),
  ]),
  T('moroccan-tea-service', 'Moroccan Tea Service', [
    F("Which fresh herb is brewed into Moroccan tea?", "mint", ["basil", "thyme", "sage"], "Moroccan tea is green tea brewed with fresh mint and plenty of sugar."),
    F("Pouring Moroccan tea from high above the glass raises what on top?", "foam", ["steam", "a crust", "a mist"], "Pouring from high above the glass aerates the tea and raises a foam on top."),
    F("Which Chinese green tea is usually used for Moroccan mint tea?", "gunpowder", ["Longjing", "Bi Luo Chun", "Chun Mee"], "Moroccan mint tea is usually made with Chinese gunpowder green tea."),
    F("What is the long-spouted Moroccan teapot called?", "berrad", ["dallah", "samovar", "cezve"], "The Moroccan teapot, called a berrad, has a long curved spout for pouring from a height."),
    F("In which century did tea spread widely across Morocco?", "19th century", ["15th century", "17th century", "20th century"], "Tea spread widely across Morocco in the 19th century, when British merchants sought new markets."),
    F("What nickname is jokingly given to Moroccan mint tea?", "Moroccan whisky", ["desert wine", "Berber beer", "Atlas champagne"], "Moroccan mint tea is jokingly called Moroccan whisky."),
  ]),
  T('opium-wars', 'The Opium Wars and Tea', [
    F("Which country fought China in the First Opium War?", "Britain", ["France", "Portugal", "Russia"], "Britain fought China in the First Opium War from 1839 to 1842."),
    F("British merchants sold opium grown in which colony to pay for Chinese tea?", "India", ["Burma", "Ceylon", "Malaya"], "British merchants sold opium grown in India to pay for China's tea."),
    F("What did Britain mostly pay for Chinese tea with before opium?", "silver", ["gold", "wool", "cotton"], "Before opium, Britain paid for Chinese tea mostly in silver, draining its reserves."),
    F("Which island did China give to Britain in the 1842 Treaty of Nanking?", "Hong Kong", ["Macau", "Taiwan", "Hainan"], "The 1842 Treaty of Nanking handed Hong Kong Island to Britain."),
    F("Which Chinese commissioner destroyed over 1,000 tons of seized opium in 1839?", "Lin Zexu", ["Li Hongzhang", "Zeng Guofan", "Qishan"], "Commissioner Lin Zexu destroyed more than 1,000 tons of seized opium at Humen in 1839."),
    F("Under the Canton System, Western merchants could trade only at which city?", "Guangzhou", ["Shanghai", "Xiamen", "Ningbo"], "Under the Canton System, Western merchants could only trade at Guangzhou, which they called Canton."),
  ]),
  T('uva', 'Uva Tea', [
    F("In which country is Uva tea grown?", "Sri Lanka", ["India", "Kenya", "Indonesia"], "Uva tea is grown in the eastern highlands of Sri Lanka."),
    F("What kind of tea is Uva mostly made into?", "black tea", ["green tea", "oolong tea", "white tea"], "Uva is mostly made into a bright, brisk black tea."),
    F("Which Scottish-born merchant bought estates in Uva in 1890 to sell his own tea?", "Thomas Lipton", ["Thomas Twining", "James Taylor", "Arthur Brooke"], "Thomas Lipton bought estates in Uva in 1890 to sell his own Ceylon tea."),
    F("Which dry winds of July to September give Uva its best teas?", "kachan", ["sirocco", "mistral", "harmattan"], "Uva's best teas come from July to September, when dry kachan winds blow over the hills."),
    F("Which compound gives some Uva teas a wintergreen note?", "methyl salicylate", ["linalool", "geraniol", "caffeine"], "Some Uva teas have a wintergreen note from methyl salicylate."),
    F("Which viewpoint above the Dambatenne estate is named after a tea baron?", "Lipton's Seat", ["Lipton's Chair", "World's End", "Adam's Peak"], "Lipton's Seat, a viewpoint above the Dambatenne estate, is where the tea baron surveyed his gardens."),
  ]),
];
