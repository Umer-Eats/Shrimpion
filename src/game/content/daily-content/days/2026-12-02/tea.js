import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'clippers'),
  ...lib('tea', 'britishtea'),
  ...lib('tea', 'minttea'),
  ...lib('tea', 'samovar'),
  T('christmas-tea', 'Christmas Spiced Teas', [
    F("Which bark spice is common in Christmas tea?", "cinnamon", ["nutmeg", "anise", "mace"], "Christmas tea is often flavored with cinnamon, a spice made from tree bark."),
    F("Which nail-shaped spice is in holiday tea?", "clove", ["cardamom", "pepper", "allspice"], "The nail-shaped clove is a spice that adds warmth to Christmas tea blends."),
    F("Which star-shaped spice is in spiced tea?", "star anise", ["cumin", "turmeric", "paprika"], "The spice star anise has pointed pods that give some Christmas teas a licorice-like flavor."),
    F("Which dried fruit peel is in Christmas tea?", "orange peel", ["apple peel", "pear peel", "plum skin"], "Dried orange peel gives Christmas tea a citrus flavor."),
    F("What is mulled tea heated with?", "spices", ["salt", "ice", "milk only"], "Mulled tea is warmed with spices."),
    F("Which German spiced winter drink inspires tea blends?", "Glühwein", ["Schnapps", "Radler", "Kölsch"], "The German spiced winter drink Glühwein can inspire the flavor of Christmas tea blends."),
  ]),
  T('lychee-tea', 'Lychee Black Tea', [
    F("Which fruit flavors lychee black tea?", "lychee", ["mango", "peach", "plum"], "Lychee Black Tea gets its fruity flavor from lychee."),
    F("Which Chinese province is lychee tea from?", "Guangdong", ["Yunnan", "Fujian", "Sichuan"], "Lychee Black Tea is traditionally associated with Guangdong province in southern China."),
    F("How is lychee flavor added to the tea?", "scenting", ["boiling", "spraying", "freezing"], "The traditional scenting of Lychee Black Tea gives the black tea leaves the aroma of lychee fruit."),
    F("Which emperor's concubine loved lychees?", "Yang Guifei", ["Wu Zetian", "Cixi", "Xi Shi"], "Yang Guifei, a consort of the Tang emperor Xuanzong, was famous for her love of lychees."),
    F("What does lychee tea taste of?", "floral sweetness", ["smoke", "salt", "bitterness"], "Lychee Black Tea tastes of floral sweetness."),
    F("Is lychee tea black or green?", "black", ["green", "white", "yellow"], "Lychee Black Tea is a black tea."),
  ]),
  T('darjeeling-train', "Darjeeling's Toy Train", [
    F("What is the Darjeeling Himalayan Railway nicknamed?", "Toy Train", ["Tea Train", "Hill Express", "Cloud Rail"], "The Darjeeling Himalayan Railway is known as the Toy Train."),
    F("How wide is the Toy Train's track?", "2 feet", ["4 feet", "6 feet", "1 foot"], "The Darjeeling Himalayan Railway's Toy Train runs on tracks just 2 feet wide."),
    F("Which loop is famous on the Darjeeling line?", "Batasia Loop", ["Ghum Loop", "Kurseong Loop", "Tiger Loop"], "The Batasia Loop on the Darjeeling Himalayan Railway circles a Gorkha war memorial."),
    F("What powers the oldest Toy Train engines?", "steam", ["diesel", "electric", "horses"], "The oldest locomotives on the Darjeeling Himalayan Railway, also called the Toy Train, run on steam."),
    F("Which UNESCO list did the railway join in 1999?", "World Heritage", ["Memory of the World", "Biosphere", "Intangible"], "The Darjeeling Himalayan Railway joined UNESCO’s World Heritage List in 1999."),
    F("Which station is the highest on the line?", "Ghum", ["Siliguri", "Kurseong", "Sukna"], "Ghum is the highest station on the Darjeeling Himalayan Railway."),
  ]),
];
