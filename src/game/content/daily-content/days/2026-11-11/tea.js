import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'dianhong'),
  T('sobacha', 'Sobacha', [
    F("What is sobacha made from?", "roasted buckwheat", ["rice", "barley", "green tea"], "Sobacha is made from roasted buckwheat."),
    F("Which country drinks sobacha?", "Japan", ["China", "Korea", "Vietnam"], "Sobacha is drunk in Japan."),
    F("Which noodles are made from the same grain?", "soba", ["udon", "ramen", "somen"], "Japanese soba noodles use buckwheat too."),
    F("Does sobacha contain caffeine?", "none", ["a lot", "a little", "same as coffee"], "Sobacha, Japanese buckwheat tea, contains none of the caffeine in tea leaves."),
    F("What kind of flavor does sobacha have?", "nutty", ["sour", "salty", "bitter"], "Sobacha has a nutty flavor."),
    F("Which variety, called dattan, gives a bright yellow tea?", "Tartary buckwheat", ["common buckwheat", "wild barley", "brown rice"], "Tartary buckwheat gives a bright yellow tea."),
  ]),
  T('chun-mee', 'Chun Mee', [
    F("What kind of tea is Chun Mee?", "green tea", ["black tea", "white tea", "oolong"], "Chun Mee is a green tea."),
    F("What does Chun Mee mean?", "precious eyebrows", ["spring rain", "golden needle", "jade leaf"], "Chun Mee means precious eyebrows."),
    F("Why is it called precious eyebrows?", "curved leaf shape", ["its color", "its taste", "its smell"], "Chun Mee’s curved leaf shape looks like eyebrows."),
    F("Which country makes Chun Mee?", "China", ["Japan", "India", "Kenya"], "Chun Mee is made in China."),
    F("Which province mainly makes Chun Mee?", "Jiangxi", ["Yunnan", "Fujian", "Sichuan"], "Jiangxi province mainly makes Chun Mee."),
    F("Which part of the world imports much Chun Mee?", "North Africa", ["Scandinavia", "South America", "Australia"], "North Africa imports much Chun Mee."),
  ]),
  T('lu-tong', "Lu Tong's Seven Bowls", [
    F("Who was Lu Tong?", "a Chinese poet", ["a Japanese monk", "an Indian king", "a British trader"], "Lu Tong was a Chinese poet."),
    F("In which dynasty did Lu Tong live?", "Tang", ["Song", "Ming", "Qing"], "Lu Tong lived in the Tang dynasty."),
    F("How many bowls of tea does Lu Tong's poem describe?", "seven", ["three", "five", "ten"], "Lu Tong's Seven Bowls’ poem describes seven bowls."),
    F("What does the seventh bowl make him feel?", "a breeze under his arms", ["sleepy", "hungry", "sad"], "The seventh bowl makes a breeze under his arms."),
    F("What does the third bowl do to the poet?", "searches his mind", ["makes him dance", "cures his cold", "makes him sing"], "The third bowl searches his mind for words."),
    F("What is Lu Tong's poem often called in English?", "Seven Bowls of Tea", ["Ode to Tea", "The Tea Song", "Bowl Poem"], "Lu Tong's Seven Bowls is often called Seven Bowls of Tea."),
  ]),
  T('ochazuke', 'Ochazuke', [
    F("What is ochazuke?", "tea poured over rice", ["tea cake", "tea noodles", "tea soup only"], "Ochazuke is tea poured over rice."),
    F("Which country is ochazuke from?", "Japan", ["China", "Korea", "Thailand"], "Ochazuke is from Japan."),
    F("Which pickled fruit is a common ochazuke topping?", "umeboshi", ["kimchi", "olive", "lemon"], "Pickled plum, umeboshi, is a common topping."),
    F("Which fish is a common ochazuke topping?", "salmon", ["tuna", "cod", "eel"], "Grilled salmon is a common topping."),
    F("When is ochazuke often eaten?", "as a late snack", ["at weddings", "at breakfast only", "at festivals"], "Ochazuke is often eaten as a late snack."),
    F("In Kyoto, what does offering bubuzuke hint to a guest?", "time to leave", ["stay longer", "eat more", "come again"], "Offering bubuzuke hints it's time to leave."),
  ]),
  T('tea-cosy', 'The Tea Cosy', [
    F("What does a tea cosy do?", "keeps the pot warm", ["cools tea", "holds sugar", "strains leaves"], "A tea cosy keeps the pot warm."),
    F("In which country did the tea cosy become popular?", "Britain", ["China", "Japan", "India"], "The tea cosy became popular in Britain."),
    F("What is a tea cosy usually made of?", "fabric", ["metal", "glass", "wood"], "A tea cosy is usually made of fabric."),
    F("In which century did tea cosies become popular?", "19th century", ["15th century", "17th century", "21st century"], "Tea cosies became popular in the 19th century."),
    F("Which knitted style is common for tea cosies?", "wool", ["silk", "leather", "nylon"], "Many tea cosies are knitted from wool."),
    F("What do tea purists say a cosy can do to tea?", "stew it", ["freeze it", "sweeten it", "clear it"], "Some tea purists say keeping brewed tea too hot under a cosy can stew it."),
  ]),
  T('lotus-tea', 'Vietnamese Lotus Tea', [
    F("Which country is famous for lotus tea?", "Vietnam", ["Thailand", "Japan", "India"], "Vietnam is famous for lotus tea."),
    F("What is lotus tea scented with?", "lotus flowers", ["roses", "jasmine", "mint"], "Lotus tea is scented with lotus flowers."),
    F("Where is green tea placed to absorb the scent?", "inside the flowers", ["in a jar", "under water", "in the sun"], "Tea is placed inside the flowers overnight."),
    F("Which Hanoi lake is famous for its lotus?", "West Lake", ["Hoan Kiem", "Truc Bach", "Ba Be"], "Hanoi's West Lake is famous for its lotus."),
    F("Is real lotus tea cheap or expensive?", "very expensive", ["very cheap", "free", "average"], "Real lotus tea is very expensive."),
    F("What is the Vietnamese name for lotus tea?", "trà sen", ["trà xanh", "trà đá", "trà gừng"], "In Vietnamese, lotus tea is trà sen."),
  ]),
];
