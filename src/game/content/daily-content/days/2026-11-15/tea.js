import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'fuzhuan'),
  T('chrysanthemum-tea', 'Chrysanthemum Tea', [
    F("What is chrysanthemum tea made from?", "dried flowers", ["roots", "seeds", "bark"], "Chrysanthemum tea is made from dried flowers."),
    F("Which country drinks the most chrysanthemum tea?", "China", ["France", "Mexico", "Kenya"], "China drinks the most chrysanthemum tea."),
    F("Which sweetener is often added to chrysanthemum tea?", "rock sugar", ["honey only", "maple syrup", "salt"], "People often add rock sugar to chrysanthemum tea."),
    F("Which fruit is often paired with chrysanthemum in tea?", "goji berries", ["bananas", "grapes", "apples"], "Chrysanthemum Tea is often paired with goji berries."),
    F("Which flower is Japan's imperial symbol?", "chrysanthemum", ["cherry blossom", "lotus", "plum"], "Japan's imperial seal is a chrysanthemum."),
    F("Which Chinese city's chrysanthemums are most prized?", "Hangzhou", ["Beijing", "Harbin", "Lhasa"], "Hangzhou's chrysanthemums are prized."),
  ]),
  T('enshi-yulu', 'Enshi Yulu', [
    F("What kind of tea is Enshi Yulu?", "green tea", ["black tea", "oolong", "pu-erh"], "Enshi Yulu is a green tea."),
    F("What does Yulu mean?", "jade dew", ["golden bud", "silver needle", "red robe"], "Enshi Yulu means jade dew."),
    F("How is Enshi Yulu unusual among Chinese green teas?", "it is steamed", ["it is roasted", "it is smoked", "it is fermented"], "A distinguishing feature of Enshi Yulu among Chinese green teas is that it is steamed."),
    F("Which Chinese province makes Enshi Yulu?", "Hubei", ["Anhui", "Zhejiang", "Yunnan"], "Enshi Yulu is made in Hubei."),
    F("Which country's teas usually use steaming?", "Japan", ["India", "Kenya", "Turkey"], "Steaming is usual in Japan."),
    F("What shape are Enshi Yulu leaves?", "pine needles", ["balls", "curls", "flat blades"], "Enshi Yulu’s leaves look like pine needles."),
  ]),
  T('james-taylor', 'James Taylor of Loolecondera', [
    F("Which country did James Taylor start tea growing in?", "Sri Lanka", ["India", "Kenya", "China"], "James Taylor of Loolecondera started tea growing in Sri Lanka."),
    F("What was Sri Lanka called in Taylor's day?", "Ceylon", ["Siam", "Burma", "Formosa"], "James Taylor was then called Ceylon."),
    F("Which crop did tea replace in Ceylon?", "coffee", ["rice", "cotton", "rubber"], "In Ceylon, James Taylor’s tea replaced coffee after a leaf blight wiped out the island’s plantations."),
    F("What disease destroyed Ceylon's coffee?", "coffee rust", ["blight", "mildew", "locusts"], "The fungal disease coffee rust devastated Ceylon’s coffee plantations, encouraging a shift to tea."),
    F("Which country was James Taylor from?", "Scotland", ["England", "Ireland", "Wales"], "James Taylor was from Scotland."),
    F("In which year did Taylor plant his first tea field?", "1867", ["1767", "1907", "1947"], "James Taylor planted his first field in 1867."),
  ]),
  T('tea-leaf-reading', 'Tea-Leaf Reading', [
    F("What is tea-leaf reading also called?", "tasseography", ["astrology", "palmistry", "numerology"], "Tea-leaf reading is also called tasseography."),
    F("What does a tea-leaf reader look at?", "leaves left in a cup", ["the steam", "the teapot", "the saucer only"], "Tea-Leaf Reading look at leaves left in a cup."),
    F("What kind of tea is needed for reading?", "loose leaf", ["bagged", "instant", "iced"], "Tea-Leaf Reading needs loose leaf tea."),
    F("What does an anchor shape supposedly mean?", "stability", ["danger", "travel", "money"], "An anchor shape supposedly means stability."),
    F("Which nearby part of the cup supposedly shows the near future?", "the rim", ["the base", "the handle", "the saucer"], "Leaves near the rim show the near future."),
    F("In which Harry Potter class do students read tea leaves?", "Divination", ["Potions", "Charms", "Herbology"], "Tea-Leaf Reading read tea leaves in Divination."),
  ]),
  T('chashaku', 'The Chashaku Scoop', [
    F("What is a chashaku used for?", "scooping matcha", ["stirring", "pouring", "cutting"], "A chashaku is for scooping matcha."),
    F("What is a chashaku usually made of?", "bamboo", ["metal", "plastic", "stone"], "The Chashaku Scoop is usually made of bamboo."),
    F("Which country's tea ceremony uses the chashaku?", "Japan", ["China", "India", "Turkey"], "The chashaku bamboo scoop is used in Japan’s tea ceremony."),
    F("Which tea master is said to have carved his own chashaku?", "Sen no Rikyū", ["Lu Yu", "Eisai", "Kūkai"], "The tea master Sen no Rikyū is said to have carved his own chashaku scoop."),
    F("What is a poetic name given to a chashaku called?", "a mei", ["a haiku", "a kanji", "a koan"], "Each chashaku can be given a mei."),
    F("About how many scoops of matcha go into a usucha bowl?", "one and a half", ["five", "ten", "half"], "About one and a half scoops go into usucha."),
  ]),
  T('uzbek-chaikhanas', 'Uzbek Chaikhanas', [
    F("What is a chaikhana?", "a teahouse", ["a bakery","a mosque","a market"], "An Uzbek chaikhana is a teahouse."),
    F("Which kind of tea is most popular in Uzbekistan?", "green tea", ["black tea", "white tea", "pu-erh"], "Uzbeks most often drink green tea."),
    F("What is the raised platform for sitting in a chaikhana called?", "a tapchan", ["a divan","a sofa","a kang"], "In Uzbek chaikhanas, guests may sit on a tapchan, a raised platform furnished with cushions."),
    F("Why do Uzbek hosts pour tea back into the pot three times?", "to mix it", ["for luck", "to cool it", "to clean it"], "Uzbek hosts can pour brewed tea back into the pot three times to mix it before serving."),
    F("Why does a host fill a guest's cup only partly?", "to keep serving", ["to save tea", "for luck", "it's rude to"], "In Uzbek tea hospitality, filling a guest’s cup only partly can signal that the host wants to keep serving fresh tea."),
    F("Which famous rice dish is often eaten at chaikhanas?", "plov", ["sushi", "paella", "risotto"], "The famous rice dish plov is often eaten at Uzbek chaikhanas."),
  ]),
];
