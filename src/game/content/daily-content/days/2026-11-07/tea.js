import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'junshan'),
  T('tulsi', 'Tulsi', [
    F("What is tulsi also called in English?", "holy basil", ["sweet basil", "Thai basil", "wild mint"], "Tulsi is also called holy basil."),
    F("In which country is tulsi sacred?", "India", ["China", "Japan", "Egypt"], "Tulsi is sacred in India."),
    F("Which Hindu god is tulsi especially linked to?", "Vishnu", ["Shiva", "Ganesha", "Brahma"], "Tulsi is linked to the god Vishnu."),
    F("In which traditional medicine system is tulsi used?", "Ayurveda", ["acupuncture", "homeopathy", "naturopathy"], "Tulsi is widely used in Ayurveda."),
    F("Where do many Hindu homes grow a tulsi plant?", "in the courtyard", ["on the roof", "in the kitchen", "by the gate"], "Many Hindu homes keep a tulsi plant in the courtyard."),
    F("What is the ceremonial wedding of the tulsi plant called?", "Tulsi Vivah", ["Tulsi Puja", "Tulsi Diwali", "Tulsi Holi"], "The ceremonial wedding of the tulsi plant is called Tulsi Vivah."),
  ]),
  T('shizuoka', 'Shizuoka', [
    F("In which country is Shizuoka?", "Japan", ["China", "Korea", "Taiwan"], "Shizuoka is in Japan."),
    F("In 2025, which prefecture had Japan's largest tea-growing area?", "Shizuoka", ["Kagoshima","Mie","Kyoto"], "Shizuoka had Japan's largest tea-growing area in 2025."),
    F("Which famous mountain overlooks Shizuoka's tea fields?", "Mount Fuji", ["Mount Aso", "Mount Ontake", "Mount Haku"], "Mount Fuji overlooks Shizuoka's tea fields."),
    F("Which green tea is Shizuoka best known for?", "sencha", ["matcha", "gyokuro", "hojicha"], "Shizuoka is best known for sencha."),
    F("Which plateau did former samurai turn into tea farms?", "Makinohara", ["Nasu","Kirishima","Akiyoshidai"], "Former samurai helped turn the Makinohara plateau in Shizuoka into tea farms."),
    F("What is deep-steamed sencha called?", "fukamushi", ["asamushi", "kabusecha", "tamaryokucha"], "Deep-steamed sencha is called fukamushi."),
  ]),
  T('garway', "Thomas Garway's Coffee House", [
    F("In which city did Thomas Garway sell tea?", "London", ["Bristol", "Edinburgh", "Dublin"], "Thomas Garway sold tea in London."),
    F("In which year did Garway first advertise tea for sale?", "1657", ["1557", "1757", "1857"], "Garway first advertised tea in 1657."),
    F("What kind of shop did Garway run?", "coffee house", ["pub", "grocery", "pharmacy"], "Garway ran a coffee house."),
    F("What did Garway's poster claim tea could cure?", "many illnesses", ["nothing", "only colds", "only headaches"], "Thomas Garway's Coffee House's poster claimed tea cured many illnesses."),
    F("Which famous London coffee house became an insurance market?", "Lloyd's", ["Garraway's", "Twinings", "Button's"], "Lloyd's coffee house became an insurance market."),
    F("Which London street was Garway's coffee house near?", "Exchange Alley", ["Fleet Street", "Downing Street", "Baker Street"], "Garway's coffee house stood in Exchange Alley."),
  ]),
  T('mongolian-milk-tea', 'Mongolian Salty Milk Tea', [
    F("What is Mongolian milk tea called?", "suutei tsai", ["po cha", "chai", "noon chai"], "Mongolian milk tea is called suutei tsai."),
    F("Is Mongolian milk tea sweet or salty?", "salty", ["sweet", "sour", "spicy"], "Mongolian milk tea is salty."),
    F("What form of compressed tea is often used?", "brick tea", ["loose leaf", "tea bags", "powder"], "Mongolian salty milk tea is often made from compressed brick tea."),
    F("What traditional home is the tea served in?", "ger", ["igloo", "tipi", "hut"], "Mongolian milk tea is traditionally served to guests in a ger, a portable home also called a yurt."),
    F("What do people sometimes add to make the tea a meal?", "dumplings and millet", ["chocolate", "fruit", "ice"], "People add dumplings and millet to make a meal."),
    F("Which milk besides cow's is used in the tea?", "yak or camel", ["goat only", "sheep only", "horse only"], "Herders also use yak or camel milk."),
  ]),
  T('tea-caddies', 'Tea Caddies', [
    F("What is a tea caddy used for?", "storing tea", ["boiling water", "pouring tea", "drinking tea"], "A tea caddy is used for storing tea."),
    F("Why did many tea caddies have locks?", "tea was expensive", ["to hide letters", "for safety", "for decoration"], "Because tea was expensive, many Tea Caddies had locks."),
    F("From which Malay word does caddy come?", "kati", ["teh", "cawan", "daun"], "The word caddy comes from kati, a Malay weight."),
    F("Who kept the key to the tea caddy in a grand house?", "the lady of the house", ["the butler", "the cook", "the maid"], "In grand houses, the lady of the house kept the key."),
    F("Why did many caddies have two compartments?", "green and black tea", ["sugar and salt", "hot and cold", "old and new"], "Two compartments held green and black tea."),
    F("What was often in the middle of a two-part caddy?", "a mixing bowl", ["a clock", "a mirror", "a candle"], "Often a mixing bowl sat in the middle for blending."),
  ]),
  T('malawi-tea', 'Malawi Tea', [
    F("On which continent is Malawi?", "Africa", ["Asia", "South America", "Europe"], "Malawi is in Africa."),
    F("In which region of Malawi is most tea grown?", "Shire Highlands", ["Lake Malawi", "Nyika Plateau", "Lower Shire"], "Most tea is grown in the Shire Highlands."),
    F("Malawi was the first African country to do what?", "grow tea commercially", ["export to China", "brew iced tea", "ban tea"], "Malawi was the first African country to grow tea commercially."),
    F("In which decade did commercial tea growing start in Malawi?", "1890s", ["1790s", "1950s", "1990s"], "Commercial tea growing started in Malawi in the 1890s."),
    F("Which Malawi district is the center of tea growing?", "Mulanje", ["Lilongwe", "Mzuzu", "Zomba"], "Mulanje district is the center of tea growing."),
    F("What tea plant variety do Malawi breeders develop?", "clones", ["hybrids only", "wild bushes", "imported seeds"], "Malawi's tea breeders develop tea clones, which let growers reproduce plants with useful traits."),
  ]),
];
