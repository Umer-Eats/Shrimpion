import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'dahongpao'),
  T('chamomile', 'Chamomile', [
    F("Which part of the chamomile plant is used to make tea?", "flowers", ["roots", "seeds", "bark"], "For chamomile tea, the small flowers are picked and dried whole."),
    F("Chamomile looks most like which small flower?", "daisy", ["rose", "tulip", "lily"], "Chamomile's white petals and yellow center look like a small daisy."),
    F("What is chamomile tea best known for helping with?", "sleep", ["energy", "focus", "appetite"], "Chamomile tea is a traditional bedtime drink, popular as an aid to sleep."),
    F("What does the name chamomile mean in Greek?", "earth apple", ["sun flower", "white star", "sleep herb"], "Chamomile comes from Greek words meaning earth apple, after its apple-like scent."),
    F("Which Beatrix Potter rabbit is given chamomile tea after a fright?", "Peter Rabbit", ["Benjamin Bunny", "Flopsy", "Cottontail"], "After chamomile’s adventure, Peter Rabbit is put to bed with a dose of chamomile tea."),
    F("Which blue oil gives chamomile essential oil its color?", "chamazulene", ["azulene blue", "bisabolol", "apigenin"], "Chamomile oil gets its deep blue color from chamazulene."),
  ]),
  T('shincha', 'Shincha', [
    F("What does shincha mean in Japanese?", "new tea", ["fresh leaf", "spring water", "green tea"], "Shincha means new tea, the first harvest of the year."),
    F("In which season is shincha picked?", "spring", ["summer", "autumn", "winter"], "Shincha is picked in spring, from the first flush of the year."),
    F("What kind of tea is shincha?", "sencha", ["matcha", "hojicha", "genmaicha"], "Shincha is the first sencha of the season."),
    F("Which day, the 88th after spring begins, is lucky for picking tea?", "Hachijū-hachiya", ["Setsubun", "Tanabata", "Obon"], "Tea picked on Hachijū-hachiya, the 88th night after spring begins, is said to bring good luck."),
    F("Why is shincha sweeter than later harvests?", "more amino acids", ["added sugar", "longer roasting", "shading with straw"], "Shincha is sweet because the young leaves hold more amino acids and less bitterness."),
    F("Which southern prefecture usually sends Japan's earliest shincha?", "Kagoshima", ["Shizuoka", "Kyoto", "Saitama"], "Kagoshima's warm climate usually sends Japan's earliest shincha to market."),
  ]),
  T('book-of-tea', 'The Book of Tea', [
    F("In which language was The Book of Tea written?", "English", ["Japanese", "Chinese", "French"], "The Book of Tea was written in English to explain Japanese culture to the West."),
    F("Who wrote The Book of Tea?", "Okakura Kakuzō", ["Sen no Rikyū", "Lu Yu", "Eisai"], "Okakura Kakuzō wrote The Book of Tea in 1906."),
    F("In which year was The Book of Tea published?", "1906", ["1868", "1922", "1945"], "The Book of Tea was published in New York in 1906."),
    F("What does the book call teaism?", "a cult of beauty", ["a medicine", "a religion of war", "a trade"], "Okakura describes teaism as a cult of beauty found amid the ordinary facts of daily life."),
    F("Which Boston museum did Okakura work for?", "Museum of Fine Arts", ["Isabella Stewart Gardner Museum", "Harvard Art Museums", "Peabody Essex Museum"], "Okakura worked at Boston's Museum of Fine Arts, curating its Asian art."),
    F("Which Boston art patron was Okakura's close friend?", "Isabella Stewart Gardner", ["Mary Cassatt", "Amy Lowell", "Edith Wharton"], "Okakura was a close friend of the patron Isabella Stewart Gardner."),
  ]),
  T('teh-tarik', 'Teh Tarik', [
    F("What does teh tarik mean in Malay?", "pulled tea", ["sweet tea", "milk tea", "hot tea"], "Teh tarik means pulled tea in Malay."),
    F("Which country names teh tarik as its national drink?", "Malaysia", ["Indonesia", "Thailand", "Singapore"], "Teh tarik is widely seen as Malaysia's national drink."),
    F("Teh tarik is black tea mixed with which kind of milk?", "condensed milk", ["coconut milk", "oat milk", "goat's milk"], "Teh tarik mixes strong black tea with condensed milk."),
    F("Why is teh tarik poured back and forth between cups?", "to cool and froth it", ["to sweeten it", "to strain it", "to color it"], "Teh tarik is poured back and forth between cups to cool and froth it."),
    F("Which community's mamak stalls made teh tarik popular?", "Indian Muslim", ["Peranakan", "Hakka", "Javanese"], "Indian Muslim mamak stalls popularized teh tarik across Malaysia."),
    F("What is teh tarik made with ginger called?", "teh halia", ["teh o", "teh peng", "teh c"], "Teh tarik with ginger is called teh halia."),
  ]),
  T('tea-bricks', 'Tea Bricks as Currency', [
    F("What were tea bricks made of?", "pressed tea leaves", ["clay and tea", "dried rice", "salted butter"], "Tea bricks were blocks of pressed tea leaves."),
    F("In which region were tea bricks used as money into the 20th century?", "Tibet", ["Japan", "India", "Egypt"], "Tibet used tea bricks as money into the 20th century."),
    F("Which drink do Tibetans make from tea, butter and salt?", "butter tea", ["chai", "milk tea", "barley tea"], "Tibetans churn tea with butter and salt to make butter tea."),
    F("What did China trade tea for along the Tea Horse Road?", "horses", ["silver", "silk", "salt"], "China traded tea for Tibetan horses along the Tea Horse Road."),
    F("Which Siberian people still valued tea bricks as currency in the 1800s?", "Buryats", ["Yakuts", "Evenks", "Chukchi"], "The Buryats around Lake Baikal valued tea bricks as currency in the 1800s."),
    F("Which pressed dark tea from Hunan is famous for its golden flower fungus?", "Fu brick", ["Pu-erh cake", "Liu Bao", "Qing brick"], "Hunan's Fu brick tea is prized for its golden flower fungus."),
  ]),
  T('dimbula', 'Dimbula Tea', [
    F("In which country is Dimbula tea grown?", "Sri Lanka", ["India", "China", "Kenya"], "Dimbula tea comes from the western highlands of Sri Lanka."),
    F("Dimbula grows on which side of Sri Lanka's central hills?", "western", ["eastern", "northern", "southern"], "Dimbula grows on the western slopes of the central hills."),
    F("Which monsoon brings Dimbula's best tea season?", "northeast", ["southwest", "northwest", "southeast"], "Dimbula's best teas come in the dry season of the northeast monsoon."),
    F("Which crop was grown in Dimbula before tea?", "coffee", ["rubber", "cinnamon", "cocoa"], "Dimbula grew coffee until a leaf rust killed the crops in the 1870s."),
    F("What disease destroyed Ceylon's coffee crop, leading to tea?", "coffee rust", ["blight", "mildew", "root rot"], "A fungal disease called coffee rust destroyed Ceylon's coffee in the 1870s."),
    F("Which Scottish planter grew Ceylon's first commercial tea in 1867?", "James Taylor", ["Thomas Lipton", "Robert Fortune", "Charles Bruce"], "James Taylor planted Ceylon's first commercial tea at Loolecondera in 1867."),
  ]),
];
