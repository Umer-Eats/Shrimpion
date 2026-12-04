import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'maojian'),
  T('rose-tea', 'Rose Tea', [
    F("What is rose tea made from?", "rose buds", ["rose hips only", "rose leaves", "rose stems"], "Rose tea is made from dried rose buds."),
    F("Which fruit of the rose is also brewed as tea?", "rose hips", ["rose seeds", "rose thorns", "rose roots"], "Many brew rose hips for tea."),
    F("Which vitamin are rose hips rich in?", "vitamin C", ["vitamin D", "vitamin B12", "vitamin K"], "Rose hips are rich in vitamin C."),
    F("Which tea is often blended with rose petals in China?", "black tea", ["matcha", "rooibos", "yerba mate"], "Rose petals scent black tea."),
    F("Which country's rose valley grows roses for oil?", "Bulgaria", ["Norway", "Chile", "Japan"], "Bulgaria has a famous rose valley."),
    F("Does pure rose tea contain caffeine?", "no", ["yes", "a lot", "only cold"], "Pure rose tea has no caffeine."),
  ]),
  T('shou-mei', 'Shou Mei', [
    F("Which type of tea is Shou Mei?", "white tea", ["green tea", "black tea", "oolong"], "Shou Mei is a white tea."),
    F("What does Shou Mei mean?", "long life eyebrow", ["white peony", "silver needle", "jade leaf"], "Shou Mei’s name means long life eyebrow."),
    F("Which Chinese province makes Shou Mei?", "Fujian", ["Yunnan", "Zhejiang", "Anhui"], "Shou Mei comes from Fujian."),
    F("Which leaves make Shou Mei?", "later, larger leaves", ["buds only", "stems only", "roots"], "Shou Mei uses later, larger leaves."),
    F("Which white tea is made only of buds?", "Silver Needle", ["Shou Mei", "White Peony", "Gong Mei"], "Silver Needle uses only buds."),
    F("How does Shou Mei taste compared to Silver Needle?", "bolder", ["sweeter only", "sourer", "saltier"], "Shou Mei is bolder and fruitier."),
  ]),
  T('qianlong-tea', 'Emperor Qianlong and Tea', [
    F("Which Chinese dynasty did Emperor Qianlong rule?", "Qing", ["Ming","Tang","Song"], "Emperor Qianlong ruled China during the Qing dynasty."),
    F("Which Hangzhou green tea did Qianlong honor?", "Longjing", ["Biluochun", "Maofeng", "Gunpowder"], "The Qianlong Emperor honored Longjing tea."),
    F("How many Longjing bushes did Qianlong name imperial?", "18", ["8","12","88"], "According to the tea tradition, Emperor Qianlong designated 18 Longjing tea bushes in Hangzhou as imperial bushes."),
    F("What do finger bows express in the Qianlong tea legend?", "thanks for tea", ["calling for food","counting money","starting a game"], "In the Qianlong tea legend, finger bows express thanks for tea served by the emperor."),
    F("Why did Qianlong's servants use finger bows in the tea legend?", "to preserve the disguise", ["to show anger","to ask for more","to say goodbye"], "In the tea legend, Emperor Qianlong's servants replaced kneeling with finger bows to preserve the disguise of the emperor when he served tea."),
    F("What did Emperor Qianlong reportedly say he could not go a day without?", "tea", ["rice","salt","wine"], "Emperor Qianlong reportedly said that he could not go a day without tea."),
  ]),
  T('high-low-tea', 'High Tea versus Low Tea', [
    F("Which tea was the dainty one for the upper class?", "low tea", ["high tea", "cream tea", "builder's tea"], "Afternoon tea was low tea, at low tables."),
    F("Why was it called low tea?", "low armchairs", ["low prices", "low steam", "low leaves"], "Afternoon tea was also called low tea because it could be served around low armchairs and tables in a sitting room."),
    F("Who was high tea originally for?", "working people", ["royalty", "children only", "monks"], "High tea fed working people."),
    F("When was high tea traditionally eaten?", "early evening", ["breakfast", "midnight", "noon"], "High tea was traditionally eaten in the early evening as a substantial meal."),
    F("Which duchess is credited with afternoon tea?", "Anna of Bedford", ["Kate of York", "Mary of Kent", "Jane of Devon"], "Anna of Bedford started afternoon tea."),
    F("What does a cream tea include with scones?", "clotted cream", ["whipped cream", "ice cream", "butter only"], "High Tea versus Low Tea comes with clotted cream and jam."),
  ]),
  T('kyusu', 'The Kyusu', [
    F("Which country is the kyusu teapot from?", "Japan", ["China", "Korea", "India"], "The kyusu is from Japan."),
    F("Where is the handle on a classic kyusu?", "on the side", ["on top", "on the back", "no handle"], "The handle sticks out on the side."),
    F("Which tea is the kyusu mainly used for?", "green tea", ["black tea", "masala chai", "rooibos"], "The kyusu brews green tea."),
    F("Which Japanese town is famous for red clay kyusu?", "Tokoname", ["Kyoto", "Arita", "Uji"], "The Japanese town Tokoname makes red clay kyusu."),
    F("What catches leaves inside the kyusu spout?", "a built-in strainer", ["a cloth", "a sieve bag", "nothing"], "The Kyusu has a built-in strainer."),
    F("Which Japanese green tea is commonly brewed in a kyusu?", "sencha", ["matcha", "hojicha powder", "genmaicha bag"], "The usual kyusu tea is sencha."),
  ]),
  T('ataya', 'Mauritanian Ataya', [
    F("Which region drinks ataya tea?", "West Africa", ["East Asia", "Scandinavia", "South America"], "Mauritanian Ataya is drunk across West Africa."),
    F("Which tea is used for ataya?", "gunpowder green", ["Earl Grey", "matcha", "rooibos"], "Mauritanian Ataya uses gunpowder green tea."),
    F("Which herb is often added to ataya?", "mint", ["basil", "thyme", "sage"], "Fresh mint is often added to Mauritanian ataya."),
    F("How many rounds of ataya are traditionally served?", "three", ["one", "two", "seven"], "Mauritanian Ataya comes in three rounds."),
    F("How is ataya poured to make foam?", "from high up", ["through a cloth", "very slowly", "into bowls"], "Mauritanian Ataya is poured from high up."),
    F("What do the three rounds of ataya represent?", "life, love and death", ["sun, moon and stars", "past, now and future", "earth, sea and sky"], "The rounds stand for life, love and death."),
  ]),
];
