import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'maofeng'),
  T('guayusa', 'Guayusa', [
    F("What is guayusa?", "a holly leaf", ["a mushroom", "a root", "a flower"], "Guayusa is a holly leaf full of caffeine."),
    F("In which rainforest does guayusa grow?", "Amazon", ["Congo", "Daintree", "Borneo"], "Guayusa grows in the Amazon."),
    F("Which country is guayusa most linked to?", "Ecuador", ["Peru", "Brazil", "Colombia"], "Guayusa is most linked to Ecuador."),
    F("Which people drink guayusa before dawn?", "the Kichwa", ["the Maya", "the Inca", "the Aztec"], "Before dawn, the Kichwa drink guayusa and share dreams."),
    F("What nickname do hunters give guayusa?", "night watchman", ["green gold", "jungle fire", "morning sun"], "Hunters call guayusa the night watchman."),
    F("Which close relative of guayusa is drunk in Argentina?", "yerba mate", ["rooibos", "coca", "guaraná"], "Argentines drink its relative, yerba mate."),
  ]),
  T('awabancha', 'Awabancha', [
    F("In which country is awabancha made?", "Japan", ["China", "Korea", "Taiwan"], "Awabancha is made in Japan."),
    F("What makes awabancha unusual?", "it is fermented", ["it is frozen", "it is smoked", "it is fried"], "Awabancha is unusual because it is fermented by bacteria."),
    F("Which kind of bacteria ferment awabancha?", "lactic acid bacteria", ["yeast", "molds", "salt bacteria"], "Awabancha tea leaves are fermented by lactic acid bacteria."),
    F("On which Japanese island is awabancha made?", "Shikoku", ["Hokkaido", "Kyushu", "Okinawa"], "Awabancha is made on Shikoku."),
    F("In which prefecture is awabancha made?", "Tokushima", ["Kyoto", "Shizuoka", "Nara"], "Awabancha is made in Tokushima."),
    F("When are awabancha leaves picked?", "summer", ["spring", "winter", "autumn"], "Awabancha leaves are picked in summer."),
  ]),
  T('samuel-johnson-tea', 'Samuel Johnson the Tea Lover', [
    F("What famous book did Samuel Johnson write?", "a dictionary", ["a novel", "a cookbook", "an atlas"], "Samuel Johnson wrote a dictionary of English in 1755."),
    F("About how many cups of tea could Johnson drink at once?", "about 25", ["about 2", "about 5", "about 100"], "Johnson could drink about 25 cups at once."),
    F("What did Johnson call himself?", "a hardened tea drinker", ["a coffee hater", "a gin lover", "a water man"], "Johnson called himself a hardened tea drinker."),
    F("Whose attack on tea did Johnson answer?", "Jonas Hanway", ["Samuel Pepys", "John Wesley", "Daniel Defoe"], "Johnson answered Jonas Hanway's attack on tea."),
    F("Which friend wrote a famous biography of Johnson?", "James Boswell", ["Oliver Goldsmith", "Edmund Burke", "David Garrick"], "James Boswell wrote a famous biography of Johnson."),
    F("What did Johnson say a man tired of London is tired of?", "life", ["tea", "work", "love"], "Johnson said a man tired of London is tired of life."),
  ]),
  T('tea-eggs', 'Tea Eggs', [
    F("What are tea eggs boiled in?", "tea and spices", ["milk", "wine", "vinegar"], "Tea eggs are boiled in tea and spices."),
    F("Which country do tea eggs come from?", "China", ["Japan", "India", "Thailand"], "Tea eggs come from China."),
    F("Why are tea egg shells cracked before soaking?", "to marble the egg", ["to cook faster", "to add salt", "to remove them"], "Cooks crack the shells of tea eggs before soaking so the seasoned tea can seep in to marble the egg."),
    F("Which star-shaped spice is used in tea eggs?", "star anise", ["clove", "cinnamon", "cardamom"], "Cooks add star anise to tea eggs."),
    F("Where in Taiwan are tea eggs commonly sold?", "convenience stores", ["temples", "airports only", "schools"], "Taiwanese convenience stores sell tea eggs."),
    F("What sauce gives tea eggs their brown color?", "soy sauce", ["fish sauce", "oyster sauce", "chili sauce"], "Dark soy sauce gives tea eggs their brown color."),
  ]),
  T('meissen', 'Meissen Porcelain', [
    F("In which country is Meissen?", "Germany", ["Austria", "France", "Italy"], "Meissen is in Germany."),
    F("What was special about Meissen porcelain in 1710?", "first in Europe", ["cheapest", "largest", "oldest in the world"], "Meissen’s hard-paste porcelain factory, established in 1710, was the first in Europe to manufacture that type of porcelain."),
    F("Which alchemist helped discover the porcelain secret?", "Johann Böttger", ["Paracelsus", "Isaac Newton", "Nicolas Flamel"], "Johann Böttger helped discover the secret."),
    F("What is Meissen's famous mark?", "crossed swords", ["a crown", "a lion", "an eagle"], "Meissen's famous mark is crossed swords."),
    F("Which ruler kept Böttger locked up to make gold?", "Augustus the Strong", ["Frederick the Great", "Peter the Great", "Charles V"], "Augustus the Strong locked Böttger up."),
    F("Which blue onion pattern is a Meissen classic?", "Zwiebelmuster", ["Willow", "Delft", "Imari"], "The Zwiebelmuster, or onion pattern, is a Meissen classic."),
  ]),
  T('azerbaijani-tea', 'Azerbaijani Tea', [
    F("What kind of glass is Azerbaijani tea served in?", "pear-shaped glass", ["mug", "teacup", "bowl"], "Azerbaijani tea is served in a pear-shaped glass."),
    F("What is often eaten with Azerbaijani tea instead of sugar in it?", "jam", ["bread","cheese","olives"], "Azerbaijani tea is often accompanied by jam eaten separately rather than stirred into the drink."),
    F("What is the Azerbaijani tea house called?", "chaykhana", ["dacha", "kafe", "samovar"], "The Azerbaijani tea house is called chaykhana."),
    F("Which region of Azerbaijan grows tea?", "Lankaran", ["Baku","Ganja","Shaki"], "Azerbaijani tea is grown in the Lankaran region."),
    F("Which sea does Lankaran lie on?", "Caspian Sea", ["Black Sea", "Aral Sea", "Red Sea"], "Lankaran, the heart of Azerbaijani tea growing, lies on the Caspian Sea."),
    F("What does serving tea mean in an Azerbaijani matchmaking visit?", "an answer", ["a greeting","goodbye","a gift"], "During traditional Azerbaijani matchmaking visits, serving sweet tea can mean yes and plain tea can mean no, giving an answer to the marriage proposal."),
  ]),
];
