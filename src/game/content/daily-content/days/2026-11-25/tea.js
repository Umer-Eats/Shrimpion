import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'nilgiri'),
  T('lemongrass', 'Lemongrass Tea', [
    F("What kind of plant is lemongrass?", "a grass", ["a tree", "a vine", "a herb bush"], "Lemongrass is a grass."),
    F("Which cuisine uses lemongrass most?", "Thai", ["French", "Mexican", "Greek"], "Thai cooking uses it most."),
    F("Which compound gives lemongrass its lemon smell?", "citral", ["menthol", "caffeine", "tannin"], "The compound citral gives it the lemon smell."),
    F("Which insect repellent oil comes from a lemongrass relative?", "citronella", ["neem", "tea tree", "eucalyptus"], "Repellent citronella comes from a relative."),
    F("Which part of lemongrass is used for tea?", "stalks and leaves", ["roots", "flowers", "seeds"], "Tea uses stalks and leaves."),
    F("Which Brazilian name does lemongrass tea go by?", "capim-santo", ["mate", "guaraná", "boldo"], "In Brazil it is capim-santo."),
  ]),
  T('ruby-18', 'Ruby 18 Sun Moon Lake', [
    F("Which island is Ruby 18 tea from?", "Taiwan", ["Japan", "Sri Lanka", "Java"], "Ruby 18 comes from Taiwan."),
    F("What type of tea is Ruby 18?", "black tea", ["green tea", "oolong", "white tea"], "Ruby 18 is a black tea."),
    F("Which lake is Ruby 18 named after?", "Sun Moon Lake", ["West Lake", "Lake Toba", "Lake Biwa"], "It is named after Sun Moon Lake."),
    F("Which flavor note is Ruby 18 famous for?", "cinnamon and mint", ["smoke", "salt", "chocolate only"], "It has cinnamon and mint notes."),
    F("Which two plants were crossed to make Ruby 18?", "Burmese and Taiwanese", ["Assam and Darjeeling", "Ceylon and Kenyan", "Yunnan and Japanese"], "It crossed Burmese and Taiwanese wild tea."),
    F("What is Ruby 18's other name?", "Hong Yu", ["Hong Cha", "Bai Hao", "Dong Ding"], "It is also called Hong Yu."),
  ]),
  T('yorkshire-tea', 'Yorkshire Tea', [
    F("Which company makes Yorkshire Tea?", "Taylors of Harrogate", ["Twinings", "Tetley", "Lipton"], "Taylors of Harrogate makes it."),
    F("Which famous tea room company is linked to Taylors?", "Bettys", ["Fortnum's", "Harrods", "Lyons"], "Taylors is linked to Bettys."),
    F("In which year was Yorkshire Tea launched?", "1977", ["1907", "1947", "1997"], "It launched in 1977."),
    F("What is Yorkshire Tea's motto?", "Let's Have a Proper Brew", ["Keep Calm", "Tea Time", "Strong Stuff"], "Its motto is Let's Have a Proper Brew."),
    F("Which kind of water is Yorkshire Gold blended for?", "hard water", ["soft water", "sea water", "spring water"], "There is a blend for hard water."),
    F("Which blend is Yorkshire Tea's premium?", "Yorkshire Gold", ["Yorkshire Red", "Yorkshire Royal", "Yorkshire Black"], "The premium is Yorkshire Gold."),
  ]),
  T('tea-ww2', 'Tea in World War II', [
    F("Which country bought nearly all the world's tea in 1942?", "Britain", ["USA", "Germany", "Russia"], "In 1942 Britain bought nearly all of it."),
    F("How much tea did a British adult get per week on ration?", "2 ounces", ["1 pound", "10 ounces", "none"], "Adults got 2 ounces a week."),
    F("Which vehicles served tea to troops and bombed towns?", "tea wagons", ["tea trains", "tea ships", "tea planes"], "Mobile tea wagons served them."),
    F("Which charity ran mobile tea canteens?", "the WVS", ["the RSPCA", "Oxfam", "the Scouts"], "Canteens were run by the WVS."),
    F("Which tank feature did the British add to make tea?", "a boiling vessel", ["a kettle drum", "a tea chest", "a samovar"], "British tanks got a boiling vessel."),
    F("In which year did British tea rationing end?", "1952", ["1945", "1948", "1960"], "Rationing ended in 1952."),
  ]),
  T('withering', 'Withering', [
    F("What does withering remove from tea leaves?", "moisture", ["caffeine", "color", "flavor"], "Withering removes moisture."),
    F("Which step usually follows withering?", "rolling", ["drinking", "planting", "bagging"], "Withering is followed by rolling."),
    F("Why are leaves withered?", "to soften them", ["to color them", "to sweeten them", "to kill bugs"], "It is done to soften them."),
    F("Which tea type is withered for the longest?", "white tea", ["green tea", "matcha", "pu-erh"], "Long withering makes white tea."),
    F("Where are leaves spread to wither?", "on racks", ["in pots", "in bags", "on roads"], "Leaves wither on racks."),
    F("Which tea skips withering and is steamed instead?", "sencha", ["Assam", "Darjeeling", "Keemun"], "Japanese sencha is steamed fresh."),
  ]),
  T('indonesian-tea', 'Indonesian Tea', [
    F("Which island grows most of Indonesia's tea?", "Java", ["Bali", "Borneo", "Sumatra"], "Most grows on Java."),
    F("Which colonial power brought tea to Indonesia?", "the Dutch", ["the British", "the Portuguese", "the Spanish"], "Tea was brought by the Dutch."),
    F("Which jasmine bottled tea is hugely popular in Indonesia?", "Teh Botol", ["Lipton Ice", "Arizona", "Snapple"], "Teh Botol is hugely popular."),
    F("What does teh mean in Indonesian?", "tea", ["sugar", "milk", "cup"], "Teh means tea."),
    F("How do Indonesians often drink tea?", "very sweet", ["salty", "with butter", "unsweetened only"], "They often drink it very sweet."),
    F("Which hot tea with ginger is served in Java?", "wedang jahe", ["teh tarik", "chai", "masala"], "Javanese wedang jahe is ginger tea."),
  ]),
];
