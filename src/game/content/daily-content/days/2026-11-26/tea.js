import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'ceylon'),
  T('rose-hip', 'Rose Hip Tea', [
    F("What is a rose hip?", "the rose's fruit", ["the rose's root", "a thorn", "a petal"], "A rose hip is the rose's fruit."),
    F("Which vitamin made rose hip syrup a wartime staple?", "vitamin C", ["vitamin A", "vitamin D", "vitamin K"], "Rose hip syrup was a wartime staple because it is rich in vitamin C."),
    F("Why did Britain collect rose hips in WWII?", "citrus shortages", ["for perfume", "for dye", "for medals"], "Rose hips were collected due to citrus shortages."),
    F("What color is rose hip tea?", "red", ["green", "blue", "yellow"], "Rose hip tea is red."),
    F("Which itchy prank used rose hip seeds?", "itching powder", ["sneezing powder", "stink bombs", "whoopee cushions"], "Rose hips’ seed hairs made itching powder."),
    F("Which tea is often blended with rose hip?", "hibiscus", ["matcha", "pu-erh", "Assam"], "Rose Hip Tea is often blended with hibiscus."),
  ]),
  T('honey-black', 'Honey Black Tea', [
    F("Which island is famous for honey black tea?", "Taiwan", ["Java", "Sri Lanka", "Hainan"], "Honey black tea comes from Taiwan."),
    F("Which insect bites the leaves to create the honey flavor?", "leafhopper", ["bee", "ant", "aphid"], "Honey Black Tea gets its distinctive aroma from tea leaves nibbled by a leafhopper."),
    F("Does honey black tea contain honey?", "no", ["yes", "a little", "only in Taiwan"], "Despite the honey aroma that gives this black tea its name, honey black tea contains no added honey."),
    F("Which oolong is also made with bitten leaves?", "Oriental Beauty", ["Tieguanyin", "Dong Ding", "Da Hong Pao"], "Oriental Beauty is also bitten."),
    F("Why must honey black tea farms avoid pesticides?", "to keep the insects", ["for flavor", "for color", "for law"], "Farms avoid them to keep the insects."),
    F("Which Taiwanese county is known for Oriental Beauty?", "Hsinchu", ["Nantou", "Taipei", "Hualien"], "Hsinchu County in Taiwan is known for producing Oriental Beauty tea."),
  ]),
  T('brooke-bond', 'Brooke Bond', [
    F("Which city did Brooke Bond start in?", "Manchester", ["London", "Glasgow", "Leeds"], "Brooke Bond started in Manchester."),
    F("Who founded Brooke Bond?", "Arthur Brooke", ["John Bond", "Thomas Lipton", "Richard Twining"], "Arthur Brooke founded Brooke Bond."),
    F("Was there a Mr. Bond?", "no", ["yes", "two", "his son"], "There was no Mr. Brooke Bond, just a nice ring."),
    F("What collectibles came in Brooke Bond tea packs?", "picture cards", ["toys", "stamps", "coins"], "Packs came with picture cards."),
    F("Which Brooke Bond brand is huge in India?", "Red Label", ["Yellow Label", "Gold Label", "Blue Label"], "Red Label is huge in India."),
    F("Which company now owns Brooke Bond?", "Unilever", ["Tata", "Nestlé", "Associated British Foods"], "Unilever was a longtime owner of Brooke Bond before selling many of its tea brands."),
  ]),
  T('english-breakfast', 'English Breakfast Tea', [
    F("Which type of tea is English Breakfast?", "black tea blend", ["green tea", "herbal tea", "oolong"], "English Breakfast Tea is a black tea blend."),
    F("Which country may English Breakfast have been named in?", "Scotland", ["Ireland", "India", "USA"], "English Breakfast Tea may have been named in Scotland."),
    F("Which three teas are common in the blend?", "Assam, Ceylon, Kenyan", ["Darjeeling, Matcha, Sencha", "Oolong, Pu-erh, White", "Rooibos, Mint, Chamomile"], "English Breakfast Tea often blends Assam, Ceylon, Kenyan."),
    F("How is English Breakfast usually served?", "with milk", ["with lemon only", "iced", "with salt"], "English Breakfast Tea is usually served with milk."),
    F("Which tea is stronger, Irish or English Breakfast?", "Irish Breakfast", ["English Breakfast", "same", "neither"], "Irish Breakfast is stronger."),
    F("Which Chinese tea was in early English Breakfast blends?", "Keemun", ["Longjing", "Pu-erh", "Jasmine"], "Early blends used Keemun."),
  ]),
  T('kill-green', 'Kill-Green', [
    F("What does the kill-green step stop?", "oxidation", ["growth","drying","rolling"], "The kill-green step heats tea leaves to stop enzyme-driven oxidation."),
    F("Which tea type depends most on kill-green?", "green tea", ["black tea", "pu-erh only", "herbal tea"], "Kill-green defines green tea."),
    F("How do Chinese makers usually kill green?", "pan-firing", ["freezing","salting","sun only"], "Chinese green-tea makers commonly use pan-firing for the kill-green step."),
    F("How do Japanese makers usually kill green?", "steaming", ["pan-firing","baking","smoking"], "Japanese green-tea makers commonly use steaming for the kill-green step."),
    F("What is the Chinese term for kill-green?", "shaqing", ["wulong", "gongfu", "maocha"], "The Chinese term for kill-green is shaqing."),
    F("What does the kill-green step inactivate in tea leaves?", "enzymes", ["caffeine","water only","color"], "The kill-green step heats tea leaves to inactivate enzymes that drive oxidation."),
  ]),
  T('charleston-tea', 'Charleston Tea Garden', [
    F("Which US state is the Charleston Tea Garden in?", "South Carolina", ["North Carolina", "Georgia", "Florida"], "The Charleston Tea Garden is in South Carolina."),
    F("Which island is the tea garden on?", "Wadmalaw Island", ["Hilton Head", "Kiawah", "Sullivan's"], "Charleston Tea Garden is on Wadmalaw Island."),
    F("What is the tea garden's brand of tea?", "American Classic", ["Southern Gold", "Carolina Black", "Dixie Tea"], "Charleston Tea Garden’s brand is American Classic."),
    F("Which company once owned the tea garden?", "Bigelow", ["Lipton", "Twinings", "Tetley"], "Bigelow formerly owned the Charleston Tea Garden on Wadmalaw Island."),
    F("What machine harvests the garden's tea?", "the Green Giant", ["the Picker", "the Leaf Bot", "the Combine"], "The Charleston Tea Garden uses a mechanical harvester known as the Green Giant to gather tea leaves."),
    F("Which drink was served at the White House from this tea?", "iced tea", ["chai", "matcha", "bubble tea"], "Charleston Tea Garden’s tea became White House iced tea."),
  ]),
];
