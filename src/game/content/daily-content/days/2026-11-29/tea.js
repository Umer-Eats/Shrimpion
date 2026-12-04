import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'sejak'),
  ...lib('tea', 'luyu'),
  T('lady-grey', 'Lady Grey', [
    F("Which company created Lady Grey tea?", "Twinings", ["Tetley", "Lipton", "Ahmad"], "Twinings created Lady Grey."),
    F("Which fruits are added to Lady Grey?", "orange and lemon", ["apple and pear", "berry and cherry", "lime and mango"], "Lady Grey adds orange and lemon."),
    F("Which tea is Lady Grey a milder version of?", "Earl Grey", ["English Breakfast", "Darjeeling", "Assam"], "Lady Grey is a milder Earl Grey."),
    F("Which country was Lady Grey first made for?", "Norway", ["Sweden", "Ireland", "Japan"], "Lady Grey was first made for Norway."),
    F("In which decade was Lady Grey launched?", "1990s", ["1950s", "1970s", "2000s"], "Lady Grey was launched in the 1990s."),
    F("Whose wife is Lady Grey named after?", "Earl Grey's", ["King George's", "Lord Nelson's", "Duke Wellington's"], "Lady Grey is named after Earl Grey's wife."),
  ]),
  T('irish-breakfast', 'Irish Breakfast Tea', [
    F("Which tea dominates Irish Breakfast blends?", "Assam", ["Darjeeling", "Ceylon", "Keemun"], "Irish Breakfast Tea is often based on strong Assam black tea."),
    F("Which country drinks the most tea per person in Europe?", "Ireland", ["UK", "Turkey", "Russia"], "Ireland drinks the most tea per person in Europe."),
    F("Which fruit cake is eaten with Irish tea at Halloween?", "barmbrack", ["scone", "soda bread", "porter cake"], "Halloween tea comes with barmbrack."),
    F("Which city is Barry's Tea from?", "Cork", ["Dublin", "Galway", "Limerick"], "Barry's Tea comes from Cork."),
    F("How is Irish Breakfast tea usually served?", "strong with milk", ["with lemon", "black", "iced"], "Irish Breakfast tea is served strong with milk."),
    F("Which famous café chain is Ireland's tea institution?", "Bewley's", ["Costa", "Starbucks", "Insomnia"], "Bewley's is Ireland's institution."),
  ]),
  T('mariage-freres', 'Mariage Frères', [
    F("Which city is Mariage Frères from?", "Paris", ["Lyon", "Nice", "Brussels"], "Mariage Frères is from Paris."),
    F("In which year was Mariage Frères founded?", "1854", ["1754", "1904", "1954"], "Mariage Frères was founded in 1854."),
    F("Which famous blend is Mariage Frères known for?", "Marco Polo", ["Earl Grey", "Jasmine", "Darjeeling"], "Mariage Frères’ famous blend is Marco Polo."),
    F("What does Frères mean?", "brothers", ["friends", "family", "fathers"], "Mariage Frères means brothers."),
    F("What do Mariage Frères tea rooms also serve?", "tea-infused food", ["coffee only", "wine", "burgers"], "Mariage Frères tea rooms serve tea-infused food."),
    F("Which shape are Mariage Frères tins?", "black cylinders", ["red cubes", "gold boxes", "white bags"], "Mariage Frères’ tins are black cylinders."),
  ]),
  T('shading', 'Shading Tea Bushes', [
    F("Which tea comes from shaded bushes?", "matcha", ["sencha", "Assam", "Darjeeling"], "Powdered matcha comes from shaded Shading Tea Bushes."),
    F("Which amino acid rises when tea is shaded?", "L-theanine", ["caffeine", "tannin", "glucose"], "Shading raises L-theanine."),
    F("Which shaded leaf tea is Japan's finest?", "gyokuro", ["bancha", "hojicha", "genmaicha"], "Japan’s finest shaded leaf tea is gyokuro."),
    F("About how long are gyokuro bushes shaded?", "three weeks", ["three days", "three months", "a year"], "Gyokuro bushes are shaded about three weeks."),
    F("What color do shaded leaves become?", "deeper green", ["yellow", "red", "brown"], "Shaded tea leaves become deeper green."),
    F("What is the shaded leaf before grinding into matcha called?", "tencha", ["sencha", "kukicha", "bancha"], "The shaded leaf before grinding into matcha is called tencha."),
  ]),
  T('hawaii-tea', 'Hawaii-Grown Tea', [
    F("Which US state grows tea commercially besides South Carolina?", "Hawaii", ["Florida", "California", "Texas"], "Hawaii also grows tea."),
    F("Which Hawaiian island has the most tea farms?", "Big Island", ["Oahu", "Maui", "Kauai"], "Hawaii’s Big Island has the most tea farms."),
    F("What soil helps Hawaiian tea?", "volcanic soil", ["sandy soil", "clay", "peat"], "Some tea gardens in Hawaii grow their plants in volcanic soil."),
    F("Which volcano village is known for tea farms?", "Volcano", ["Hilo", "Kona", "Lahaina"], "The village of Volcano has farms."),
    F("Why is Hawaiian tea expensive?", "small hand-picked lots", ["import taxes", "gold flakes", "rare animals"], "Hawaii-Grown Tea comes in small hand-picked lots."),
    F("Which famous Hawaiian crop grows near the tea?", "Kona coffee", ["pineapple only", "sugarcane", "vanilla"], "Kona coffee grows nearby."),
  ]),
];
