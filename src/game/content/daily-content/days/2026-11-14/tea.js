import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'liubao'),
  T('ginseng-tea', 'Ginseng Tea', [
    F("Which part of the ginseng plant is used for tea?", "the root", ["the leaf", "the flower", "the seed"], "Ginseng tea uses the root."),
    F("Which country is most famous for ginseng?", "Korea", ["Brazil", "Egypt", "Italy"], "Korea is most famous for ginseng."),
    F("What does ginseng's name roughly mean?", "person root", ["gold root", "life leaf", "red stem"], "Ginseng's name roughly means person root, for its shape."),
    F("What is steamed and dried ginseng called?", "red ginseng", ["white ginseng", "blue ginseng", "black tea"], "Steamed, dried ginseng is red ginseng."),
    F("Which North American state grows much ginseng?", "Wisconsin", ["Florida", "Arizona", "Texas"], "Wisconsin grows much ginseng."),
    F("What flavor does ginseng tea have?", "earthy and bitter", ["sweet and fruity", "sour", "salty"], "Ginseng tea tastes earthy and bitter."),
  ]),
  T('mengding-ganlu', 'Mengding Ganlu', [
    F("What kind of tea is Mengding Ganlu?", "green tea", ["black tea", "oolong", "white tea"], "Mengding Ganlu is a green tea."),
    F("What does Ganlu mean?", "sweet dew", ["green cloud", "spring water", "jade leaf"], "Mengding Ganlu means sweet dew."),
    F("Which mountain is it grown on?", "Mount Meng", ["Mount Wuyi", "Mount Huang", "Mount Emei"], "Mengding Ganlu is grown on Mount Meng."),
    F("In which province is Mount Meng?", "Sichuan", ["Yunnan", "Fujian", "Anhui"], "Mount Meng is in Sichuan."),
    F("Who is said to have planted tea there 2,000 years ago?", "Wu Lizhen", ["Lu Yu", "Shennong", "Bodhidharma"], "Legend says Wu Lizhen planted tea on Mount Mengding around 2,000 years ago."),
    F("What shape are its leaves rolled into?", "curls", ["balls", "needles", "flat blades"], "Mengding Ganlu’s leaves are rolled into tight curls."),
  ]),
  T('second-earl-grey', 'The Second Earl Grey', [
    F("What job did the 2nd Earl Grey hold?", "Prime Minister", ["King", "Admiral", "Bishop"], "Earl Grey was Prime Minister."),
    F("Which country did Earl Grey lead?", "Britain", ["France", "India", "China"], "Earl Grey led Britain."),
    F("Which flavor is in Earl Grey tea?", "bergamot", ["vanilla", "mint", "cinnamon"], "Earl Grey tea is flavored with bergamot."),
    F("Which act ending slavery in the empire passed under him?", "Slavery Abolition Act", ["Corn Laws", "Magna Carta", "Factory Act"], "The Slavery Abolition Act passed in 1833."),
    F("Which big 1832 voting reform passed under Grey?", "Great Reform Act", ["Bill of Rights", "Act of Union", "Poor Law"], "The Great Reform Act passed in 1832."),
    F("Which tea company claims the original Earl Grey recipe?", "Twinings", ["Lipton", "Tetley", "PG Tips"], "Twinings claims the original recipe."),
  ]),
  T('bubble-tea-toppings', 'Bubble Tea Toppings', [
    F("What are the chewy balls in bubble tea made from?", "tapioca", ["rice", "jelly", "corn"], "The chewy balls in bubble tea made from are tapioca."),
    F("What are bubble tea's chewy tapioca balls also called?", "boba", ["mochi", "dango", "pearls of jade"], "The tapioca pearls used in bubble tea are commonly called boba."),
    F("What are juice-filled toppings that pop called?", "popping boba", ["bursting jelly", "juice drops", "fizz balls"], "Juice-filled Bubble Tea Toppings are popping boba."),
    F("Which jelly from coconut is a common topping?", "nata de coco", ["agar", "grass jelly", "aloe"], "The bubble-tea topping nata de coco is a chewy jelly made by fermenting coconut water."),
    F("Which dark herbal jelly is a common topping?", "grass jelly", ["mint jelly", "coffee jelly", "tea jelly"], "Dark grass jelly, made from an herb, is used as a bubble-tea topping."),
    F("What is the wide straw for bubble tea made to fit?", "the pearls", ["ice", "foam", "lids"], "The wide straw fits the pearls."),
  ]),
  T('chasen', 'The Chasen Whisk', [
    F("What is a chasen used for?", "whisking matcha", ["stirring soup", "brushing hair", "painting"], "A chasen is used for whisking matcha."),
    F("What is a chasen made from?", "bamboo", ["metal", "plastic", "wood"], "A chasen is made from one piece of bamboo."),
    F("Which country uses the chasen in its tea ceremony?", "Japan", ["China","India","Korea"], "Japan uses the bamboo chasen whisk to prepare matcha in its tea ceremony."),
    F("Which Japanese town is famous for making chasen?", "Takayama", ["Kyoto","Osaka","Nara"], "Takayama in Nara Prefecture, Japan, is famous for making bamboo chasen tea whisks."),
    F("About how many tines does a common chasen have?", "80 to 100", ["5","20","500"], "A common bamboo chasen tea whisk has 80 to 100 tines."),
    F("In what motion is matcha whisked?", "a W or M shape", ["a circle","a straight line","a figure 8"], "Matcha tea is whisked with a chasen in a W or M shape."),
  ]),
  T('afghan-tea', 'Afghan Tea and Qaimaq', [
    F("What is qaimaq?", "thick clotted cream", ["a spice", "a teapot", "a cake"], "Qaimaq is thick clotted cream."),
    F("Which country is famous for qaimaq chai?", "Afghanistan", ["Japan", "Peru", "Norway"], "Afghanistan is famous for qaimaq chai."),
    F("What color does qaimaq chai turn?", "pink", ["green", "blue", "black"], "Qaimaq chai turns pink."),
    F("What makes the tea turn pink?", "baking soda", ["food dye", "beetroot", "roses"], "A pinch of baking soda helps give Afghan pink milk tea its characteristic color."),
    F("Which Afghan sweet is often eaten with tea?", "sugared almonds", ["chocolate", "gummy bears", "toffee"], "With tea, people eat sugared almonds."),
    F("What is a teahouse called in Afghanistan?", "chaikhana", ["dhaba", "kissaten", "café"], "In Afghanistan a teahouse is a chaikhana."),
  ]),
];
