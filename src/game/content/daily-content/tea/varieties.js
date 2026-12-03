import { F, T } from '../../helpers.js';
import { rngFor, shuffle } from '../../../rng.js';

// Named teas. Each gets its country, its type and (when it has one clear home) its region
// from the row, plus hand-written facts. Facts run from easiest (level 1) to deepest (level 6).

const TYPES = ['green', 'black', 'oolong', 'white', 'yellow', 'dark'];
const COUNTRIES = ['China', 'Japan', 'India', 'Sri Lanka', 'Kenya', 'South Korea', 'Vietnam', 'Taiwan', 'Nepal'];
const REGIONS = {
  China: ['Zhejiang', 'Fujian', 'Yunnan', 'Anhui', 'Hunan', 'Jiangsu', 'Guangdong', 'Guangxi', 'Henan', 'Sichuan'],
  Taiwan: ['Nantou', 'Hsinchu', 'Chiayi', 'Taitung'],
};
// Oolongs and other styles cross the strait, and Darjeeling-style teas grow in Nepal,
// so those countries never appear as wrong answers for each other.
const NEVER_WITH = { China: ['Taiwan'], Taiwan: ['China'], India: ['Nepal'] };

const three = (answer, pool, seed) => shuffle(pool.filter((x) => x !== answer), rngFor(seed)).slice(0, 3);

/** name, type, country, region (null when there's no single clear one), hand-written facts. */
const V = (id, name, type, country, region, custom) => {
  const countryFact = F(
    `Which country is ${name} tea from?`,
    country,
    three(country, COUNTRIES.filter((c) => !(NEVER_WITH[country] || []).includes(c)), `${id}|country`),
    `${name} is a tea from ${country}.`,
  );
  const typeFact = F(`What type of tea is ${name}?`, type, three(type, TYPES, `${id}|type`), `${name} is a ${type} tea.`);
  const regionFact = region
    ? F(`Where in ${country} is ${name} mainly grown?`, region, three(region, REGIONS[country], `${id}|region`),
        `${name} is mainly grown in ${region}, ${country}.`)
    : null;
  const facts = region
    ? [countryFact, typeFact, custom[0], regionFact, custom[1], custom[2]]
    : [countryFact, typeFact, ...custom];
  return T(id, name, facts);
};

export default [
  /* ---------- China ---------- */
  V('longjing', 'Longjing', 'green', 'China', 'Zhejiang', [
    F('What is Longjing called in English?', 'Dragon Well', ['Iron Goddess', 'Silver Needle', 'Golden Monkey'],
      'Longjing is known in English as Dragon Well tea.'),
    F('Longjing leaves are pressed by hand in a hot wok until they are what shape?', 'flat', ['curled', 'spiral', 'ball-shaped'],
      'Longjing leaves are pressed by hand in a hot wok until they are smooth and flat.'),
    F('Longjing picked before which spring festival is prized as the finest?', 'Qingming', ['Lantern Festival', 'Dragon Boat Festival', 'Mid-Autumn Festival'],
      'Longjing picked before the Qingming festival in early April, called Mingqian, is the most prized.'),
  ]),
  V('tieguanyin', 'Tieguanyin', 'oolong', 'China', 'Fujian', [
    F('What does Tieguanyin mean in English?', 'Iron Goddess of Mercy', ['Golden Monkey King', 'Jade Dragon Pearl', 'Silver Lotus Needle'],
      'Tieguanyin translates as “Iron Goddess of Mercy”.'),
    F('Tieguanyin leaves are tightly rolled into what shape?', 'balls', ['needles', 'flat blades', 'spirals'],
      'Tieguanyin leaves are tightly rolled into small balls that unfurl when brewed.'),
    F('Tieguanyin first came from which county in Fujian?', 'Anxi', ['Fuding', 'Zhenghe', 'Shouning'],
      'Tieguanyin originated in Anxi County, in the hills of southern Fujian.'),
  ]),
  V('dahongpao', 'Da Hong Pao', 'oolong', 'China', 'Fujian', [
    F('What does Da Hong Pao mean?', 'Big Red Robe', ['Golden Dragon Cloak', 'Jade Silk Gown', 'Little Green Hat'],
      'Da Hong Pao means “Big Red Robe”.'),
    F('Da Hong Pao is a famous Wuyi oolong of which cliff-grown style?', 'rock tea', ['cloud tea', 'river tea', 'forest tea'],
      'Da Hong Pao is the most famous yancha, or rock tea, grown on the Wuyi cliffs.'),
    F('Traditionally, how many original Da Hong Pao “mother bushes” grow on the Wuyi cliffs?', 'six', ['sixty', 'two', 'twelve'],
      'The original Da Hong Pao mother bushes, traditionally counted as six, have not been harvested since 2006.'),
  ]),
  V('puerh', 'Pu-erh', 'dark', 'China', 'Yunnan', [
    F('Pu-erh is often pressed into what round shape for aging?', 'cakes', ['pyramids', 'cubes', 'rings'],
      'Pu-erh is often pressed into round cakes, called bing, and aged for years.'),
    F('Which style of pu-erh is made by wet-piling, a fast fermentation developed in the 1970s?', 'ripe', ['raw', 'green', 'smoked'],
      'Pu-erh made by wet-piling, a fast fermentation developed in the 1970s, is called ripe or shou pu-erh.'),
    F('Pu-erh was carried to Tibet and traded for horses along which ancient route?', 'Tea Horse Road', ['Silk Road', 'Spice Route', 'Amber Road'],
      'Pu-erh was carried to Tibet and swapped for horses along the Tea Horse Road.'),
  ]),
  V('keemun', 'Keemun', 'black', 'China', 'Anhui', [
    F('Keemun is a traditional base of which classic breakfast blend?', 'English Breakfast', ['Irish Breakfast', 'Russian Caravan', 'Scottish Breakfast'],
      'Keemun is a traditional base of English Breakfast blends.'),
    F('In which decade was Keemun black tea first made?', '1870s', ['1720s', '1920s', '1950s'],
      'Keemun black tea was first made in the 1870s by a former civil servant who had learned the craft in Fujian.'),
    F('Keemun’s fruity aroma is often compared to which flower?', 'orchid', ['rose', 'lavender', 'tulip'],
      'Keemun is prized for a fruity, wine-like aroma often compared to orchid.'),
  ]),
  V('lapsang', 'Lapsang Souchong', 'black', 'China', 'Fujian', [
    F('Lapsang Souchong gets its smoky flavor from drying over fires of which wood?', 'pine', ['oak', 'hickory', 'cherry'],
      'Lapsang Souchong is dried over smoky pine fires.'),
    F('In Chinese, Lapsang Souchong is called Zhengshan what?', 'Xiaozhong', ['Maofeng', 'Yinzhen', 'Maojian'],
      'In Chinese, Lapsang Souchong is called Zhengshan Xiaozhong.'),
    F('Lapsang Souchong is often called the world’s first what?', 'black tea', ['green tea', 'iced tea', 'tea bag'],
      'Lapsang Souchong is often called the world’s first black tea, first made in the Wuyi Mountains.'),
  ]),
  V('silverneedle', 'Bai Hao Yinzhen', 'white', 'China', 'Fujian', [
    F('What is Bai Hao Yinzhen called in English?', 'Silver Needle', ['Golden Needle', 'Jade Needle', 'White Peony'],
      'Bai Hao Yinzhen is known in English as Silver Needle.'),
    F('Bai Hao Yinzhen is made only from what part of the tea plant?', 'buds', ['stems', 'flowers', 'old leaves'],
      'Bai Hao Yinzhen is made only from unopened buds covered in fine white hairs.'),
    F('Which Fujian town is most famous for Bai Hao Yinzhen?', 'Fuding', ['Anxi', 'Hangzhou', 'Menghai'],
      'The town of Fuding in Fujian is the most famous home of Bai Hao Yinzhen.'),
  ]),
  V('baimudan', 'Bai Mudan', 'white', 'China', 'Fujian', [
    F('What is Bai Mudan called in English?', 'White Peony', ['Red Lotus', 'Silver Orchid', 'Golden Lily'],
      'Bai Mudan is known in English as White Peony.'),
    F('Bai Mudan is made from one bud and how many young leaves?', 'two', ['five', 'seven', 'ten'],
      'Bai Mudan is made from one bud and two young leaves.'),
    F('Which white tea is made from larger, later-picked leaves than Bai Mudan?', 'Shou Mei', ['Yinzhen', 'Maofeng', 'Junshan'],
      'Shou Mei, a white tea made from larger, later-picked leaves, ranks below Bai Mudan.'),
  ]),
  V('junshan', 'Junshan Yinzhen', 'yellow', 'China', 'Hunan', [
    F('Junshan Yinzhen grows on an island in which lake?', 'Dongting Lake', ['West Lake', 'Taihu Lake', 'Poyang Lake'],
      'Junshan Yinzhen grows on Junshan Island in Dongting Lake.'),
    F('Brewed in a glass, Junshan Yinzhen buds famously do what?', 'stand upright', ['spin in circles', 'dissolve', 'float sideways'],
      'Brewed in a glass, Junshan Yinzhen buds famously stand upright and bob up and down.'),
    F('Yellow tea’s slow, wrapped “sealed yellowing” step is called what in Chinese?', 'men huang', ['sha qing', 'rou nian', 'wo dui'],
      'Junshan Yinzhen goes through men huang, a slow sealed yellowing step.'),
  ]),
  V('biluochun', 'Bi Luo Chun', 'green', 'China', 'Jiangsu', [
    F('Bi Luo Chun leaves are rolled into tight what?', 'spirals', ['balls', 'flat blades', 'bricks'],
      'Bi Luo Chun leaves are rolled into tight spirals like tiny snail shells.'),
    F('Bi Luo Chun’s old local name meant what?', 'Scary Fragrance', ['Sleepy Dragon', 'Morning Cloud', 'Silver Rain'],
      'Bi Luo Chun was once called Xia Sha Ren Xiang, or “Scary Fragrance”, for its overwhelming scent.'),
    F('Bi Luo Chun is traditionally grown between rows of which fruit trees?', 'peach', ['mango', 'banana', 'coconut'],
      'Bi Luo Chun is traditionally grown between peach, plum and apricot trees.'),
  ]),
  V('maofeng', 'Huangshan Maofeng', 'green', 'China', 'Anhui', [
    F('Huangshan, which gives Huangshan Maofeng its name, means what?', 'Yellow Mountain', ['Mount Emei', 'Mount Tai', 'Mount Hua'],
      'Huangshan means Yellow Mountain, the peak that gives Huangshan Maofeng its name.'),
    F('Maofeng roughly translates as what?', 'Fur Peak', ['Cloud Leaf', 'Silver Tip', 'Dragon Claw'],
      'Maofeng means “Fur Peak”, after the fine hairs on its buds.'),
    F('Huangshan Maofeng was created during which Chinese dynasty?', 'Qing', ['Tang', 'Song', 'Ming'],
      'Huangshan Maofeng was created during the Qing dynasty, in the late 1800s.'),
  ]),
  V('anjibaicha', 'Anji Bai Cha', 'green', 'China', 'Zhejiang', [
    F('Why is Anji Bai Cha called a “white” tea?', 'pale leaves', ['white flowers', 'added milk', 'white clay pots'],
      'Anji Bai Cha is called white tea for its pale leaves, though it is processed like a green tea.'),
    F('Anji Bai Cha is unusually rich in which calming amino acid?', 'L-theanine', ['lysine', 'glycine', 'tryptophan'],
      'Anji Bai Cha is unusually rich in L-theanine, giving it a sweet, brothy taste.'),
    F('In cool spring weather, the Anji Bai Cha plant makes very little of what?', 'chlorophyll', ['caffeine', 'sugar', 'pollen'],
      'In cool spring weather the Anji Bai Cha plant makes little chlorophyll, so its young leaves come out pale.'),
  ]),
  V('dianhong', 'Dian Hong', 'black', 'China', 'Yunnan', [
    F('Dian Hong is prized for having many what?', 'golden buds', ['silver hairs', 'red stems', 'purple leaves'],
      'Dian Hong is prized for its many golden buds.'),
    F('In Chinese, black teas like Dian Hong are called what color tea?', 'red', ['brown', 'gold', 'purple'],
      'In China, black teas like Dian Hong are called hong cha, meaning red tea.'),
    F('In which decade did Dian Hong production begin?', '1930s', ['1830s', '1880s', '1980s'],
      'Dian Hong production began in the 1930s.'),
  ]),
  V('dancong', 'Fenghuang Dan Cong', 'oolong', 'China', 'Guangdong', [
    F('Dan Cong means “single” what?', 'bush', ['leaf', 'root', 'valley'],
      'Dan Cong means “single bush”, since each batch was once picked from one tree.'),
    F('Fenghuang Dan Cong grows on a mountain named after which bird?', 'phoenix', ['crane', 'eagle', 'peacock'],
      'Fenghuang means phoenix, and Fenghuang Dan Cong grows on Phoenix Mountain.'),
    F('The famous Dan Cong style Mi Lan Xiang is named for what aroma?', 'honey orchid', ['rose jasmine', 'plum blossom', 'cinnamon pear'],
      'Mi Lan Xiang means “honey orchid fragrance”, the most famous Dan Cong style.'),
  ]),
  V('houkui', 'Taiping Houkui', 'green', 'China', 'Anhui', [
    F('Houkui means what?', 'Monkey Chief', ['Tiger Claw', 'Cloud Dragon', 'River King'],
      "Taiping Houkui means “Monkey Chief”."),
    F('Taiping Houkui’s long leaves are pressed flat between what?', 'mesh screens', ['hot stones', 'wooden boards', 'steel rollers'],
      'Taiping Houkui’s long leaves are pressed flat between mesh screens.'),
    F('Taiping Houkui won a gold medal at a world’s fair in which year?', '1915', ['1851', '1889', '1937'],
      'Taiping Houkui won a gold medal at the 1915 Panama-Pacific Exposition.'),
  ]),
  V('liubao', 'Liu Bao', 'dark', 'China', 'Guangxi', [
    F('Liu Bao was famously drunk by tin miners in which country?', 'Malaysia', ['Thailand', 'Bolivia', 'Australia'],
      'Liu Bao was famously drunk by tin miners in Malaysia.'),
    F('Liu Bao is traditionally packed and aged in large baskets made of what?', 'bamboo', ['steel', 'clay', 'glass'],
      'Liu Bao is traditionally packed and aged in large bamboo baskets.'),
    F('Aged Liu Bao is prized for the aroma of which nut?', 'betel nut', ['almond', 'walnut', 'chestnut'],
      'Aged Liu Bao is prized for its betel nut aroma.'),
  ]),
  V('fuzhuan', 'Fu Zhuan', 'dark', 'China', 'Hunan', [
    F('Fu Zhuan is pressed into what shape?', 'brick', ['ball', 'cone', 'ring'],
      'Fu Zhuan is pressed into a brick.'),
    F('Fu Zhuan is prized for yellow specks nicknamed what?', 'golden flowers', ['silver stars', 'red threads', 'jade dots'],
      'Fu Zhuan is prized for yellow specks nicknamed golden flowers.'),
    F('Fu Zhuan’s golden flowers are a helpful fungus called Eurotium what?', 'cristatum', ['niger', 'oryzae', 'vulgaris'],
      'The golden flowers in Fu Zhuan are a helpful fungus, Eurotium cristatum.'),
  ]),
  V('jinjunmei', 'Jin Jun Mei', 'black', 'China', 'Fujian', [
    F('Jin Jun Mei means what?', 'Golden Eyebrow', ['Silver Whisker', 'Red Lantern', 'Jade Feather'],
      'Jin Jun Mei means “Golden Eyebrow”.'),
    F('Jin Jun Mei is made almost entirely from what?', 'tiny buds', ['old leaves', 'stems', 'flowers'],
      'Jin Jun Mei is made almost entirely from tiny buds.'),
    F('In which year was Jin Jun Mei created?', '2005', ['1905', '1955', '1985'],
      'Jin Jun Mei was created in 2005, making it one of China’s newest famous teas.'),
  ]),
  V('maojian', 'Xinyang Maojian', 'green', 'China', 'Henan', [
    F('Maojian means what?', 'Hairy Tip', ['Silver Leaf', 'Cloud Bud', 'Dragon Tail'],
      'Maojian means “Hairy Tip”, after its downy buds.'),
    F('Xinyang Maojian leaves are rolled into what shape?', 'thin needles', ['tight balls', 'flat blades', 'spirals'],
      'Xinyang Maojian leaves are rolled into straight, thin needles.'),
    F('Compared with most Chinese green teas, Xinyang Maojian grows unusually far in which direction?', 'north', ['south', 'east', 'west'],
      'Xinyang Maojian is grown unusually far north for a famous Chinese green tea.'),
  ]),

  /* ---------- Taiwan ---------- */
  V('dongding', 'Dong Ding', 'oolong', 'Taiwan', 'Nantou', [
    F('Dong Ding means what?', 'Frozen Summit', ['Iron Peak', 'Cloud Valley', 'Jade Ridge'],
      'Dong Ding means “Frozen Summit”.'),
    F('Legend says Dong Ding’s first bushes came from which Chinese mountains in 1855?', 'Wuyi Mountains', ['Huangshan', 'Emei Mountains', 'Taihang Mountains'],
      'Legend says Dong Ding’s first bushes were brought from the Wuyi Mountains in 1855.'),
    F('Traditional Dong Ding is finished over charcoal in what way?', 'roasted', ['smoked', 'steamed', 'frozen'],
      'Traditional Dong Ding is medium-oxidized and charcoal roasted.'),
  ]),
  V('orientalbeauty', 'Oriental Beauty', 'oolong', 'Taiwan', 'Hsinchu', [
    F('Which insect bites Oriental Beauty leaves, giving it a honey flavor?', 'leafhoppers', ['aphids', 'ladybugs', 'termites'],
      'Tea leafhoppers bite Oriental Beauty leaves, giving it a honeyed flavor.'),
    F('Oriental Beauty is one of the most heavily what of all oolongs?', 'oxidized', ['steamed', 'smoked', 'salted'],
      'Oriental Beauty is one of the most heavily oxidized oolongs, up to about 70%.'),
    F('Oriental Beauty is nicknamed what kind of tea, after a farmer whose story of its price wasn’t believed?', 'Braggart', ['Beggar', 'Bishop', 'Bandit'],
      'Oriental Beauty is nicknamed Braggart tea, after a farmer whose story of its high price nobody believed.'),
  ]),
  V('alishan', 'Alishan', 'oolong', 'Taiwan', 'Chiayi', [
    F('Alishan is a famous example of which oolong style, grown above 1,000 m?', 'high mountain', ['lowland', 'river valley', 'coastal'],
      'Alishan is a famous high mountain oolong, grown above 1,000 m.'),
    F('Alishan’s mountains are famous for sunrise views over a sea of what?', 'clouds', ['sand', 'tulips', 'ice'],
      'Alishan is famous for sunrise views over a sea of clouds.'),
    F('From which decade were most Alishan tea gardens planted?', '1980s', ['1880s', '1920s', '1950s'],
      'Most Alishan tea gardens were planted from the 1980s onward.'),
  ]),

  /* ---------- Japan ---------- */
  V('sencha', 'Sencha', 'green', 'Japan', null, [
    F('Japanese teas like sencha are kept green by which heat step instead of pan-firing?', 'steaming', ['smoking', 'roasting', 'sun-drying'],
      'Sencha leaves are kept green by steaming instead of pan-firing.'),
    F('Japan’s top tea-growing prefecture, famous for sencha, is what?', 'Shizuoka', ['Hokkaido', 'Okinawa', 'Aomori'],
      'Shizuoka is Japan’s top tea-growing prefecture and famous for sencha.'),
    F('The first sencha harvest of spring is sold as what?', 'shincha', ['bancha', 'hojicha', 'kukicha'],
      'The first sencha harvest of spring is sold as shincha, meaning “new tea”.'),
    F('Fukamushi, or deep-steamed sencha, is steamed about how long compared with regular sencha?', 'twice as long', ['half as long', 'ten times as long', 'a tenth as long'],
      'Fukamushi sencha is steamed about twice as long as regular sencha.'),
  ]),
  V('gyokuro', 'Gyokuro', 'green', 'Japan', null, [
    F('What does Gyokuro mean?', 'jade dew', ['green rain', 'silver mist', 'morning cloud'],
      'Gyokuro means “jade dew”.'),
    F('Gyokuro bushes are shaded for about how long before harvest?', 'three weeks', ['three days', 'three months', 'one year'],
      'Gyokuro bushes are shaded for about three weeks before harvest.'),
    F('Shading boosts which savory taste in Gyokuro?', 'umami', ['sourness', 'saltiness', 'spiciness'],
      'Shading boosts the savory taste called umami in Gyokuro.'),
    F('Which area of Fukuoka is one of Japan’s top Gyokuro regions?', 'Yame', ['Sayama', 'Ureshino', 'Chiran'],
      'Yame in Fukuoka is one of Japan’s top Gyokuro regions.'),
  ]),
  V('matcha', 'Matcha', 'green', 'Japan', null, [
    F('What bamboo tool is used to whisk matcha?', 'chasen', ['chashaku', 'chawan', 'kyusu'],
      'Matcha is whisked with a bamboo whisk called a chasen.'),
    F('Which town near Kyoto is historically famous for matcha?', 'Uji', ['Nara', 'Kobe', 'Sapporo'],
      'Uji, near Kyoto, is historically famous for matcha.'),
    F('Matcha is stone-ground from which shaded leaf?', 'tencha', ['sencha', 'bancha', 'kukicha'],
      'Matcha is stone-ground from tencha, shaded leaves with the stems and veins removed.'),
    F('Which Zen monk is credited with bringing powdered tea to Japan in 1191?', 'Eisai', ['Kukai', 'Saicho', 'Ikkyu'],
      'The Zen monk Eisai is credited with bringing powdered tea to Japan in 1191.'),
  ]),
  V('hojicha', 'Hojicha', 'green', 'Japan', null, [
    F('Hojicha is green tea that has been what?', 'roasted', ['smoked', 'frozen', 'salted'],
      'Hojicha is green tea roasted until reddish-brown.'),
    F('In which city was hojicha first roasted, in the 1920s?', 'Kyoto', ['Tokyo', 'Osaka', 'Sapporo'],
      'Hojicha was first roasted in Kyoto in the 1920s.'),
    F('Hojicha is often made from which later-harvest tea?', 'bancha', ['gyokuro', 'tencha', 'shincha'],
      'Hojicha is often made from bancha, a later-harvest tea.'),
    F('Thanks to its low bitterness and caffeine, hojicha is a popular tea at what time of day?', 'evening', ['sunrise', 'breakfast', 'noon'],
      'Hojicha is low in bitterness and caffeine, so it is a popular evening tea.'),
  ]),
  V('genmaicha', 'Genmaicha', 'green', 'Japan', null, [
    F('Genmaicha is green tea mixed with roasted what?', 'brown rice', ['barley', 'corn', 'soybeans'],
      'Genmaicha blends green tea with roasted brown rice.'),
    F('Genmaicha is nicknamed what, because some rice grains pop?', 'popcorn tea', ['rice cake tea', 'snow tea', 'firework tea'],
      'Genmaicha is nicknamed popcorn tea because some rice grains pop while roasting.'),
    F('Rice was originally added to genmaicha to do what?', 'stretch the tea', ['sweeten it', 'color it', 'thicken it'],
      'Rice was originally added to genmaicha to stretch the tea and make it cheaper.'),
    F('Genmaicha usually uses which everyday green tea as its base?', 'bancha', ['gyokuro', 'tencha', 'kabusecha'],
      'Genmaicha is usually made with bancha, an everyday green tea.'),
  ]),
  V('kukicha', 'Kukicha', 'green', 'Japan', null, [
    F('Kukicha is made mostly from which part of the tea plant?', 'stems', ['buds', 'roots', 'flowers'],
      'Kukicha is made mostly from tea stems and stalks.'),
    F('Kukicha is also known as what?', 'twig tea', ['leaf tea', 'root tea', 'bark tea'],
      'Kukicha is also known as twig tea.'),
    F('Kukicha made from gyokuro or fine sencha stems is called what?', 'karigane', ['shincha', 'hojicha', 'bancha'],
      'Kukicha made from gyokuro or fine sencha stems is called karigane.'),
    F('Kukicha is a staple of which diet, popularized by George Ohsawa?', 'macrobiotic', ['ketogenic', 'paleo', 'Atkins'],
      'Kukicha is a staple of the macrobiotic diet.'),
  ]),

  /* ---------- South Asia ---------- */
  V('darjeeling', 'Darjeeling', 'black', 'India', null, [
    F('Darjeeling is often called the what of teas?', 'champagne', ['caviar', 'whisky', 'diamond'],
      'Darjeeling is often called the champagne of teas.'),
    F('Darjeeling grows in the foothills of which mountains?', 'Himalayas', ['Andes', 'Alps', 'Urals'],
      'Darjeeling is grown in the foothills of the Himalayas.'),
    F('Darjeeling’s light, floral spring harvest is called the what?', 'first flush', ['final flush', 'monsoon flush', 'winter flush'],
      'Darjeeling’s spring harvest, the first flush, is light and floral.'),
    F('Second flush Darjeeling is famous for which grape-like flavor?', 'muscatel', ['merlot', 'raisin', 'grapefruit'],
      'Second flush Darjeeling is famous for its muscatel flavor.'),
  ]),
  V('assam', 'Assam', 'black', 'India', null, [
    F('Assam tea grows on the plains of which river?', 'Brahmaputra', ['Ganges', 'Indus', 'Mekong'],
      'Assam tea grows on the plains of the Brahmaputra River.'),
    F('Assam tea comes from a large-leaf variety of the tea plant called var. what?', 'assamica', ['sinensis', 'japonica', 'arabica'],
      'Assam tea comes from the large-leaf Camellia sinensis var. assamica.'),
    F('Which Scotsman is credited with finding wild tea plants in Assam in 1823?', 'Robert Bruce', ['James Cook', 'David Livingstone', 'Robert Fortune'],
      'Robert Bruce is credited with finding wild tea plants in Assam in 1823.'),
    F('CTC, a method used for much Assam tea, stands for crush, tear and what?', 'curl', ['cut', 'cure', 'cool'],
      'CTC processing means crush, tear, curl.'),
  ]),
  V('nilgiri', 'Nilgiri', 'black', 'India', null, [
    F('Nilgiri means what?', 'Blue Mountains', ['Red Hills', 'Green Valley', 'White Peaks'],
      'Nilgiri means “Blue Mountains”.'),
    F('Nilgiri tea is mainly grown in which Indian state?', 'Tamil Nadu', ['Assam', 'West Bengal', 'Punjab'],
      'Nilgiri tea is mainly grown in the state of Tamil Nadu.'),
    F('Nilgiri is popular for which drink, because it stays clear when chilled?', 'iced tea', ['bubble tea', 'chai', 'kombucha'],
      'Nilgiri is popular for iced tea because it stays clear when chilled.'),
    F('Prized Nilgiri “frost teas” are picked in which season?', 'winter', ['spring', 'summer', 'autumn'],
      'Prized Nilgiri “frost teas” are picked in winter.'),
  ]),
  V('ceylon', 'Ceylon', 'black', 'Sri Lanka', null, [
    F('Sri Lanka turned to tea after disease wiped out which crop in the 1870s?', 'coffee', ['cocoa', 'sugar', 'cotton'],
      'Sri Lanka turned to tea after leaf rust wiped out its coffee in the 1870s.'),
    F('Genuine Ceylon tea packs carry a logo of which animal holding a sword?', 'lion', ['tiger', 'elephant', 'peacock'],
      'Genuine Ceylon tea carries a logo of a lion holding a sword.'),
    F('Which Sri Lankan district is famous for high-grown Ceylon tea?', 'Nuwara Eliya', ['Jaffna', 'Trincomalee', 'Batticaloa'],
      'Nuwara Eliya is famous for high-grown Ceylon tea.'),
    F('Which Scottish planter started Sri Lanka’s first commercial tea estate in 1867?', 'James Taylor', ['Thomas Lipton', 'Robert Bruce', 'Robert Fortune'],
      'James Taylor started Sri Lanka’s first commercial tea estate, Loolecondera, in 1867.'),
  ]),

  /* ---------- Korea ---------- */
  V('sejak', 'Sejak', 'green', 'South Korea', null, [
    F('Sejak is named after the small leaves’ resemblance to what?', 'sparrow tongues', ['fish scales', 'cat ears', 'rice grains'],
      'Sejak is named for leaves as small as sparrow tongues.'),
    F('What is the Korean way of tea called?', 'darye', ['chado', 'gongfu', 'chanoyu'],
      'The Korean way of tea is called darye, meaning tea etiquette.'),
    F('Which Korean county is famous for wild-grown tea like Sejak?', 'Hadong', ['Pocheon', 'Gangneung', 'Andong'],
      'Hadong County is famous for wild-grown Korean tea like Sejak.'),
    F('Ujeon, the earliest Korean green tea, is picked before which seasonal day in April?', 'Gogu', ['Chuseok', 'Dano', 'Seollal'],
      'Ujeon, the earliest Korean green tea, is picked before Gogu, around April 20.'),
  ]),
];
