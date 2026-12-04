import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'nilgiri'),
  T('lemongrass', 'Lemongrass Tea', [
    F("What kind of plant is lemongrass?", "a grass", ["a tree", "a vine", "a herb bush"], "Lemongrass is a grass."),
    F("Which cuisine uses lemongrass most?", "Thai", ["French", "Mexican", "Greek"], "Thai cooking uses lemongrass more than any other cuisine."),
    F("Which compound gives lemongrass its lemon smell?", "citral", ["menthol", "caffeine", "tannin"], "The compound citral gives it the lemon smell."),
    F("Which insect repellent oil comes from a lemongrass relative?", "citronella", ["neem", "tea tree", "eucalyptus"], "Repellent citronella comes from a relative."),
    F("Which part of lemongrass is used for tea?", "stalks and leaves", ["roots", "flowers", "seeds"], "Tea uses stalks and leaves."),
    F("Which Brazilian name does lemongrass tea go by?", "capim-santo", ["mate", "guaraná", "boldo"], "In Brazil, lemongrass tea is called capim-santo."),
  ]),
  T('ruby-18', 'Ruby 18 Sun Moon Lake', [
    F("Which island is Ruby 18 tea from?", "Taiwan", ["Japan", "Sri Lanka", "Java"], "Ruby 18 comes from Taiwan."),
    F("What type of tea is Ruby 18?", "black tea", ["green tea", "oolong", "white tea"], "Ruby 18 is a black tea."),
    F("Which lake is Ruby 18 named after?", "Sun Moon Lake", ["West Lake", "Lake Toba", "Lake Biwa"], "Ruby 18 is associated with Taiwan’s tea-growing area around Sun Moon Lake."),
    F("Which flavor note is Ruby 18 famous for?", "cinnamon and mint", ["smoke", "salt", "chocolate only"], "Ruby 18 Sun Moon Lake has cinnamon and mint notes."),
    F("Which two plants were crossed to make Ruby 18?", "Burmese and Taiwanese", ["Assam and Darjeeling", "Ceylon and Kenyan", "Yunnan and Japanese"], "Breeders developed the Ruby 18 tea cultivar by crossing Burmese and Taiwanese wild tea."),
    F("What is Ruby 18's other name?", "Hong Yu", ["Hong Cha", "Bai Hao", "Dong Ding"], "Ruby 18 Sun Moon Lake is also called Hong Yu."),
  ]),
  T('yorkshire-tea', 'Yorkshire Tea', [
    F("Which company makes Yorkshire Tea?", "Taylors of Harrogate", ["Twinings", "Tetley", "Lipton"], "The British company Taylors of Harrogate makes Yorkshire Tea."),
    F("Which famous tea room company is linked to Taylors?", "Bettys", ["Fortnum's", "Harrods", "Lyons"], "Taylors is linked to Bettys."),
    F("In which year was Yorkshire Tea launched?", "1977", ["1907", "1947", "1997"], "Yorkshire Tea launched in 1977."),
    F("What is Yorkshire Tea's motto?", "Let's Have a Proper Brew", ["Keep Calm", "Tea Time", "Strong Stuff"], "Yorkshire Tea’s motto is Let's Have a Proper Brew."),
    F("Which kind of water is Yorkshire Gold blended for?", "hard water", ["soft water", "sea water", "spring water"], "Yorkshire Tea sells a blend formulated for hard water."),
    F("Which blend is Yorkshire Tea's premium?", "Yorkshire Gold", ["Yorkshire Red", "Yorkshire Royal", "Yorkshire Black"], "The premium is Yorkshire Gold."),
  ]),
  T('tea-ww2', 'Tea in World War II', [
    F("Which country bought a large share of the available world tea supply in 1942?", "Britain", ["USA","Germany","Russia"], "Britain bought a large share of the world’s available tea in 1942 to maintain wartime supplies."),
    F("How much tea did a British adult get per week on ration?", "2 ounces", ["1 pound","10 ounces","none"], "During World War II, a British adult's weekly tea ration was 2 ounces."),
    F("Which vehicles served tea to troops and bombed towns?", "tea wagons", ["tea trains", "tea ships", "tea planes"], "Mobile tea wagons served hot drinks to troops and to people in towns damaged by bombing."),
    F("Which charity ran mobile tea canteens?", "the WVS", ["the RSPCA","Oxfam","the Scouts"], "During World War II, the WVS (Women's Voluntary Services) ran mobile tea canteens."),
    F("Which tank feature did the British add to make tea?", "a boiling vessel", ["a kettle drum","a tea chest","a samovar"], "British tanks were fitted with a boiling vessel to heat water for tea and food."),
    F("In which year did British tea rationing end?", "1952", ["1945","1948","1960"], "British tea rationing ended in 1952."),
  ]),
  T('withering', 'Withering', [
    F("What does withering remove from tea leaves?", "moisture", ["caffeine","color","flavor"], "Withering removes moisture from freshly harvested tea leaves."),
    F("Which step usually follows withering in traditional black-tea processing?", "rolling", ["drinking","planting","bagging"], "In traditional black-tea processing, withering the harvested tea leaves is usually followed by rolling."),
    F("Why are leaves withered?", "to soften them", ["to color them", "to sweeten them", "to kill bugs"], "Tea makers wither freshly picked leaves to soften them by reducing their moisture before further processing."),
    F("Which tea type typically relies heavily on long withering?", "white tea", ["green tea","matcha","pu-erh"], "The processing of white tea typically relies heavily on long withering of the harvested tea leaves."),
    F("Where are leaves spread to wither?", "on racks", ["in pots","in bags","on roads"], "Harvested tea leaves can be spread on racks to wither."),
    F("Which Japanese tea is generally steamed promptly rather than undergoing prolonged withering?", "sencha", ["Assam","Darjeeling","Keemun"], "Japanese sencha is generally steamed promptly after harvest rather than undergoing prolonged withering."),
  ]),
  T('indonesian-tea', 'Indonesian Tea', [
    F("Which island grows most of Indonesia's tea?", "Java", ["Bali", "Borneo", "Sumatra"], "Java grows most of Indonesia's tea."),
    F("Which colonial power brought tea to Indonesia?", "the Dutch", ["the British", "the Portuguese", "the Spanish"], "Tea was brought by the Dutch."),
    F("Which jasmine bottled tea is hugely popular in Indonesia?", "Teh Botol", ["Lipton Ice", "Arizona", "Snapple"], "Teh Botol is hugely popular."),
    F("What does teh mean in Indonesian?", "tea", ["sugar", "milk", "cup"], "Teh means tea in Indonesian."),
    F("How do Indonesians often drink tea?", "very sweet", ["salty", "with butter", "unsweetened only"], "Indonesian Tea often drink it very sweet."),
    F("Which hot tea with ginger is served in Java?", "wedang jahe", ["teh tarik", "chai", "masala"], "Javanese wedang jahe is ginger tea."),
  ]),
];
