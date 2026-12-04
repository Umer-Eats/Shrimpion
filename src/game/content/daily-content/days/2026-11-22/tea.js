import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'genmaicha'),
  T('mate-de-coca', 'Mate de Coca', [
    F("Which plant's leaves make mate de coca?", "coca", ["mate", "tea", "mint"], "The Andean drink known as mate de Coca is brewed from coca leaves."),
    F("Which mountains is mate de coca linked to?", "the Andes", ["the Alps", "the Rockies", "the Himalayas"], "Mate de coca is drunk in the Andes."),
    F("Which problem is mate de coca said to ease?", "altitude sickness", ["sunburn", "toothache", "seasickness"], "Travelers in the Andes drink mate de coca to ease altitude sickness."),
    F("Which countries allow it legally?", "Peru and Bolivia", ["USA and Canada", "UK and France", "Japan and China"], "Mate de Coca is legal in Peru and Bolivia."),
    F("Which Inca-era practice used coca leaves?", "chewing", ["smoking", "burning", "painting"], "The old way was chewing the leaves."),
    F("Is mate de coca the same as cocaine?", "no", ["yes", "only in bags", "only strong"], "The mild leaf tea? The answer is no."),
  ]),
  T('lishan', 'Lishan Oolong', [
    F("Which island grows Lishan oolong?", "Taiwan", ["Japan", "Hainan", "Sri Lanka"], "Lishan oolong comes from Taiwan."),
    F("What does Lishan mean?", "Pear Mountain", ["Lion Hill", "Rain Peak", "Jade Mount"], "Lishan means Pear Mountain."),
    F("What kind of tea is Lishan?", "high mountain oolong", ["black tea", "white tea", "pu-erh"], "Lishan Oolong is a high mountain oolong."),
    F("Why does high altitude improve the tea?", "slow growth", ["more sun", "warmer nights", "salty soil"], "Cool air brings slow growth and sweetness."),
    F("What shape are Lishan leaves rolled into?", "tight balls", ["needles", "flat blades", "bricks"], "Lishan Oolong are rolled into tight balls."),
    F("Which other fruit orchards grow on Lishan?", "apples and pears", ["bananas", "mangoes", "coconuts"], "Lishan Oolong’s slopes grow apples and pears."),
  ]),
  T('wedgwood', 'Wedgwood', [
    F("Which English potter founded Wedgwood?", "Josiah Wedgwood", ["Thomas Minton", "Josiah Spode", "John Doulton"], "English potter Josiah Wedgwood founded the company that bears his surname."),
    F("Which blue stoneware with white reliefs made Wedgwood famous?", "Jasperware", ["Delftware", "Blue Willow", "Majolica"], "Wedgwood is famous for Jasperware."),
    F("Which Russian empress ordered a 944-piece Wedgwood set?", "Catherine the Great", ["Elizabeth", "Anna", "Alexandra"], "Russian empress Catherine the Great ordered Wedgwood’s Frog Service, a set often counted as 944 pieces."),
    F("Which famous scientist was Josiah Wedgwood's grandson?", "Charles Darwin", ["Isaac Newton", "Michael Faraday", "Joseph Lister"], "Charles Darwin was the grandson of the potter Josiah Wedgwood."),
    F("Which anti-slavery medallion did Wedgwood make?", "Am I Not a Man", ["Free at Last", "Liberty Now", "Abolition"], "Wedgwood made the Am I Not a Man medallion."),
    F("Which Staffordshire area is called the Potteries?", "Stoke-on-Trent", ["Birmingham", "Leeds", "Bristol"], "Wedgwood worked in Stoke-on-Trent."),
  ]),
  T('lyons-corner-houses', 'Lyons Corner Houses', [
    F("Which city had the Lyons Corner Houses?", "London", ["Paris", "Dublin", "Glasgow"], "The Lyons Corner Houses were in London."),
    F("What were Lyons waitresses nicknamed?", "Nippies", ["Bunnies", "Lyonesses", "Teabirds"], "Lyons waitresses were Nippies."),
    F("Which future prime minister worked as a Lyons chemist?", "Margaret Thatcher", ["Winston Churchill", "Harold Wilson", "Tony Blair"], "Future prime minister Margaret Thatcher worked as a research chemist for J. Lyons and Co."),
    F("Which pioneering business computer did Lyons build?", "LEO", ["ENIAC", "UNIVAC", "Colossus"], "Lyons built LEO."),
    F("What did a Lyons Corner House offer on many floors?", "restaurants", ["hotels", "shops only", "cinemas"], "A Lyons Corner House held several restaurants on its many floors."),
    F("In which decade did the last Corner House close?", "1970s", ["1930s", "1950s", "1990s"], "The last one closed in the 1970s."),
  ]),
  T('bing-cha', 'Bing Cha Tea Cakes', [
    F("What shape is a bing cha tea cake?", "round disc", ["square", "ball", "triangle"], "Bing cha is a round disc."),
    F("Which tea is most often pressed into bing cha?", "pu-erh", ["sencha", "Earl Grey", "chamomile"], "The round compressed tea cakes called bing cha are commonly made with pu-erh."),
    F("How much does a standard bing cha weigh?", "357 grams", ["10 grams", "100 grams", "1 kilogram"], "A standard cake is 357 grams."),
    F("How many cakes are wrapped together in a tong?", "seven", ["three", "ten", "twelve"], "A tong bundles seven cakes."),
    F("What is the paper slip inside a tea cake called?", "neifei", ["menu", "label", "receipt"], "The paper slip pressed inside a bing cha tea cake is called the neifei."),
    F("Which tool breaks off pieces from a tea cake?", "a tea knife", ["a hammer", "scissors", "a spoon"], "Drinkers use a tea knife."),
  ]),
  T('chilean-tea', 'Chilean Tea Drinking', [
    F("What do Chileans call their afternoon tea?", "once", ["merienda", "high tea", "té"], "Chilean afternoon tea is called once."),
    F("What does once mean in Spanish?", "eleven", ["one","tea","evening"], "Chile's afternoon tea meal is called once, the Spanish word for eleven."),
    F("Which drink is said to be the secret behind the name once?", "aguardiente", ["wine","coffee","mate"], "One traditional story links the name of Chilean once to aguardiente, a word with 11 letters."),
    F("Which country is among the highest consumers of tea per person in South America?", "Chile", ["Brazil","Argentina","Peru"], "In South America, Chile is among the countries with the highest tea consumption per person."),
    F("Which crusty bread is commonly served at Chilean once?", "marraqueta", ["baguette","tortilla","pita"], "Crusty marraqueta bread is commonly served at Chilean once."),
    F("Which sweet spread is served at once?", "manjar", ["jam","honey","Nutella"], "Caramel-like manjar is served as a sweet spread at Chilean once."),
  ]),
];
