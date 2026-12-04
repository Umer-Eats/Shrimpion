import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'kukicha'),
  T('lapacho', 'Lapacho', [
    F("What part of the tree is lapacho tea made from?", "inner bark", ["leaves", "roots", "flowers"], "Lapacho is made from inner bark."),
    F("Which continent is lapacho from?", "South America", ["Africa", "Asia", "Australia"], "Lapacho comes from South America."),
    F("What color are the lapacho tree's flowers?", "pink", ["white", "blue", "black"], "The lapacho’s flowers are bright pink."),
    F("What is lapacho also called?", "pau d'arco", ["rooibos", "yerba", "honeybush"], "Lapacho is also called pau d'arco."),
    F("Does lapacho contain caffeine?", "no", ["yes", "a lot", "only when aged"], "Lapacho has no caffeine at all."),
    F("What does pau d'arco mean in Portuguese?", "bow stick", ["red tree", "sacred bark", "pink flower"], "The Portuguese name pau d’arco means bow stick, referring to wood historically used to make bows."),
  ]),
  T('baozhong', 'Baozhong', [
    F("Which island is Baozhong tea from?", "Taiwan", ["Hainan", "Okinawa", "Java"], "Baozhong comes from Taiwan."),
    F("What type of tea is Baozhong?", "lightly oxidized oolong", ["black tea", "green tea", "pu-erh"], "Baozhong is a lightly oxidized oolong."),
    F("What does Baozhong mean?", "wrapped kind", ["green dragon", "high mountain", "spring bud"], "Baozhong means wrapped kind."),
    F("What was Baozhong originally wrapped in?", "paper", ["leaves", "cloth", "bamboo"], "Baozhong was wrapped in paper."),
    F("What shape are Baozhong leaves?", "long twisted strips", ["tight balls", "flat needles", "bricks"], "Baozhong’s leaves are long twisted strips."),
    F("Which district near Taipei is famous for Baozhong?", "Pinglin", ["Alishan", "Lishan", "Muzha"], "The Pinglin district near Taipei is renowned for its Baozhong tea."),
  ]),
  T('tetley', 'Tetley', [
    F("Which country did Tetley tea start in?", "England", ["India", "Scotland", "Ireland"], "Tetley started in England."),
    F("What were the Tetley brothers first selling?", "salt", ["coffee", "sugar", "spice"], "The Tetley first sold salt."),
    F("In which year did Tetley bring tea bags to Britain?", "1953", ["1903", "1933", "1973"], "Tetley brought tea bags to Britain in 1953."),
    F("What shape tea bag did Tetley launch in 1989?", "round", ["square", "pyramid", "triangle"], "Tetley launched round tea bags in 1989."),
    F("Which Indian company bought Tetley in 2000?", "Tata", ["Reliance", "Infosys", "Mahindra"], "The Indian company Tata acquired the British tea company Tetley in 2000."),
    F("Who were the cartoon mascots in Tetley ads?", "Tetley Tea Folk", ["Tea Gnomes", "Tea Fairies", "Brew Crew"], "The mascots were the Tetley Tea Folk."),
  ]),
  T('bettys', 'Bettys Café Tea Rooms', [
    F("Which English county is Bettys from?", "Yorkshire", ["Kent", "Devon", "Cornwall"], "Bettys is in Yorkshire."),
    F("Which town has the original Bettys?", "Harrogate", ["York", "Leeds", "Bath"], "The original Bettys Café Tea Rooms is in Harrogate."),
    F("Which country was Bettys' founder from?", "Switzerland", ["France", "Austria", "Germany"], "Bettys’ founder, Frederick Belmont, came from Switzerland."),
    F("In which year did Bettys open?", "1919", ["1819", "1869", "1969"], "Bettys opened in 1919."),
    F("Which famous liner inspired Bettys York café design?", "Queen Mary", ["Titanic", "Lusitania", "Mauretania"], "Queen Mary inspired Bettys York café design."),
    F("Which giant teapot-shaped cake is a Bettys classic?", "Fat Rascal", ["Eccles cake", "Bakewell tart", "Victoria sponge"], "The Fat Rascal is a Bettys classic."),
  ]),
  T('aged-tea', 'Aged Tea', [
    F("Which Chinese tea is famous for aging like wine?", "pu-erh", ["sencha", "jasmine", "matcha"], "Good pu-erh ages like wine."),
    F("Which Yunnan city gave pu-erh its name?", "Pu'er", ["Kunming", "Dali", "Lijiang"], "The Yunnan city of Pu'er gave its name to pu-erh tea."),
    F("What shapes is pu-erh often pressed into?", "cakes", ["balls only", "sticks", "sheets"], "Aged pu-erh tea is often pressed into cakes."),
    F("Which aged white tea is prized in China?", "aged Shou Mei", ["aged sencha", "aged Earl Grey", "aged chai"], "Old aged Shou Mei is prized."),
    F("Which tea is aged inside a hollowed citrus?", "tangerine pu-erh", ["lemon chai", "orange sencha", "lime oolong"], "Citrus-cased tangerine pu-erh is aged in the fruit."),
    F("Which aged oolong is re-roasted over years?", "aged Tieguanyin", ["aged Assam", "aged Darjeeling", "aged gyokuro"], "Oolong like aged Tieguanyin is re-roasted."),
  ]),
  T('billy-tea', 'Billy Tea', [
    F("Which country is billy tea linked to?", "Australia", ["Canada", "Ireland", "India"], "Billy tea is linked to Australia."),
    F("What is a billy?", "a tin can pot", ["a teapot", "a mug", "a kettle drum"], "A billy is a tin can pot."),
    F("Where is billy tea brewed?", "over a campfire", ["on a stove", "in a microwave", "in the sun"], "Billy tea is brewed over a campfire."),
    F("Which leaf is sometimes added to billy tea?", "gum leaf", ["mint leaf", "bay leaf", "basil leaf"], "Australian bushmen sometimes added a gum leaf to billy tea."),
    F("Which song mentions waiting till his billy boiled?", "Waltzing Matilda", ["Advance Australia Fair", "Home Among the Gum Trees", "Down Under"], "The Australian song Waltzing Matilda includes a line about waiting until a billy, or camp kettle, boils."),
    F("How do bushmen mix the leaves without a spoon?", "swinging the billy", ["shaking a bag", "blowing", "stirring with a stick only"], "Australian bushmen mix by swinging the billy."),
  ]),
];
