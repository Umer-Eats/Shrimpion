import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'jinjunmei'),
  T('osmanthus-tea', 'Osmanthus Tea', [
    F("What gives osmanthus tea its scent?", "small golden flowers", ["rose petals", "orange peel", "pine needles"], "Osmanthus tea is scented by small golden flowers."),
    F("What does osmanthus smell like?", "apricots", ["mint", "smoke", "vanilla only"], "Osmanthus smells like apricots."),
    F("Which Chinese city is famous for osmanthus trees?", "Guilin", ["Harbin", "Lhasa", "Urumqi"], "The Chinese city Guilin means osmanthus forest."),
    F("In which season does osmanthus bloom?", "autumn", ["spring", "summer", "winter"], "Osmanthus blooms in autumn."),
    F("Which festival is linked to osmanthus wine?", "Mid-Autumn Festival", ["Dragon Boat Festival", "Lantern Festival", "Qingming"], "Osmanthus wine is linked to the Mid-Autumn Festival."),
    F("Which tea is often blended with osmanthus?", "oolong", ["matcha", "pu-erh only", "rooibos"], "Osmanthus is often blended with oolong."),
  ]),
  T('lushan-yunwu', 'Lushan Yunwu', [
    F("What kind of tea is Lushan Yunwu?", "green tea", ["black tea", "white tea", "oolong"], "Lushan Yunwu is a green tea."),
    F("What does Yunwu mean?", "cloud and mist", ["jade dew", "dragon well", "silver tip"], "Lushan Yunwu means cloud and mist."),
    F("Which mountain is Lushan Yunwu grown on?", "Mount Lu", ["Mount Tai", "Mount Huang", "Mount Wuyi"], "Lushan Yunwu is grown on Mount Lu."),
    F("Which province is Mount Lu in?", "Jiangxi", ["Fujian", "Yunnan", "Zhejiang"], "Mount Lu, home of Lushan Yunwu tea, is in Jiangxi."),
    F("Why are misty mountains good for tea?", "shade and moisture", ["cold air", "strong winds", "snow"], "On Mount Lu, mist brings Lushan Yunwu tea shade and moisture."),
    F("Which famous poet wrote about Mount Lu's waterfall?", "Li Bai", ["Du Fu", "Lu Tong", "Su Shi"], "Li Bai wrote about Mount Lu's waterfall."),
  ]),
  T('kukai-saicho', 'Kūkai and Saichō', [
    F("Which country were Kūkai and Saichō from?", "Japan", ["China", "Korea", "India"], "Kūkai and Saichō were monks from Japan."),
    F("Where did they travel to study Buddhism?", "China", ["India", "Tibet", "Korea"], "Kūkai and Saichō traveled to China."),
    F("What did they bring back besides teachings?", "tea seeds", ["silk", "rice", "porcelain"], "The Buddhist monks Kūkai and Saichō are traditionally said to have brought tea seeds and religious teachings back to Japan from China."),
    F("In which century did they travel?", "9th century", ["5th century", "12th century", "15th century"], "Kūkai and Saichō traveled in the 9th century."),
    F("On which mountain did Saicho found Enryakuji temple?", "Mount Hiei", ["Mount Fuji","Mount Koya","Mount Aso"], "The Buddhist monk Saicho founded Enryakuji temple on Mount Hiei in Japan."),
    F("On which mountain did Kukai establish a Buddhist monastic center?", "Mount Kōya", ["Mount Hiei","Mount Fuji","Mount Takao"], "The Buddhist monk Kukai established a monastic center on Mount Kōya in Japan."),
  ]),
  T('cream-tea', 'Cream Tea', [
    F("What is served with a cream tea?", "scones", ["muffins", "crumpets", "toast"], "A cream tea comes with scones."),
    F("What kind of cream goes on the scones?", "clotted cream", ["whipped cream", "sour cream", "ice cream"], "Scones get clotted cream."),
    F("Which two English counties argue about cream tea?", "Devon and Cornwall", ["Kent and Sussex", "York and Lancaster", "Essex and Suffolk"], "The English counties of Devon and Cornwall are known for disagreeing over whether cream or jam goes on a cream-tea scone first."),
    F("In Cornwall, what goes on the scone first?", "jam", ["cream", "butter", "honey"], "In Cornwall, jam goes on first."),
    F("In Devon, what goes on the scone first?", "cream", ["jam", "butter", "honey"], "In Devon, the cream goes first."),
    F("Which abbey is said to have served the first cream tea?", "Tavistock Abbey", ["Westminster Abbey", "Bath Abbey", "Whitby Abbey"], "Tavistock Abbey is said to be first."),
  ]),
  T('tetsubin', 'The Tetsubin', [
    F("What is a tetsubin made of?", "cast iron", ["clay", "glass", "silver"], "A tetsubin is made of cast iron."),
    F("Which country is the tetsubin from?", "Japan", ["China", "Korea", "India"], "The tetsubin is from Japan."),
    F("What was a tetsubin originally used for?", "boiling water", ["brewing beer", "cooking rice", "storing tea"], "The Tetsubin was first used for boiling water."),
    F("Which Japanese region is famous for iron kettles?", "Iwate", ["Okinawa", "Hokkaido", "Kyushu"], "Iwate is famous for iron kettles."),
    F("What is the bumpy surface pattern called?", "arare", ["sakura", "nami", "kame"], "The bumpy surface pattern is called arare."),
    F("What mineral is said to come from tetsubin water?", "iron", ["calcium", "zinc", "salt"], "Water from it is said to gain iron."),
  ]),
  T('egyptian-shai', 'Egyptian Shai', [
    F("What is tea called in Egypt?", "shai", ["chai", "cha", "té"], "In Egypt, tea is called shai."),
    F("Which herb is often added to Egyptian tea?", "mint", ["basil","thyme","dill"], "Egyptian tea drinkers often add mint to tea."),
    F("How much sugar do many Egyptian tea drinkers traditionally add?", "a lot", ["none","a pinch","only honey"], "Many Egyptian tea drinkers traditionally add a lot of sugar to tea."),
    F("What is tea with mint called in Egyptian Arabic?", "shai bil na'na", ["shai bil laban", "karkade", "sahlab"], "Tea with mint is called shai bil na'na in Egyptian Arabic."),
    F("Which red hibiscus drink is popular in Egypt?", "karkade", ["sahlab","sobia","tamarind"], "The red hibiscus drink popular in Egypt is called karkade."),
    F("Which strong black tea do Upper Egyptians brew?", "saidi tea", ["koshary","fuul","zaatar"], "The strong black tea traditionally brewed in Upper Egypt is called saidi tea."),
  ]),
];
