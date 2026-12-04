import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'assam'),
  T('lemon-balm', 'Lemon Balm Tea', [
    F("Which plant family is lemon balm in?", "mint", ["citrus", "rose", "daisy"], "Lemon balm is in the mint family."),
    F("What is lemon balm tea traditionally used for?", "calming nerves", ["waking up", "losing weight", "building muscle"], "Lemon balm tea is used for calming nerves."),
    F("Which insect loves lemon balm flowers?", "bees", ["ants", "flies", "beetles"], "Lemon balm is loved by bees."),
    F("What is lemon balm's Latin name?", "Melissa officinalis", ["Mentha piperita", "Citrus limon", "Salvia officinalis"], "Lemon Balm Tea’s name is Melissa officinalis."),
    F("What does Melissa mean in Greek?", "honeybee", ["lemon", "calm", "green"], "Melissa means honeybee in Greek."),
    F("Which French liqueur includes lemon balm?", "Chartreuse", ["Cointreau", "Pastis", "Absinthe only"], "The French herbal liqueur Chartreuse is commonly associated with lemon balm, though the complete recipe is secret."),
  ]),
  T('gaba-oolong', 'GABA Oolong', [
    F("Which country invented GABA tea?", "Japan", ["China", "Taiwan", "Korea"], "GABA tea was invented in Japan."),
    F("What gas is GABA tea processed in?", "nitrogen", ["oxygen", "helium", "carbon dioxide"], "GABA Oolong is processed in nitrogen."),
    F("What does GABA stand for?", "gamma-aminobutyric acid", ["green amino base acid", "glucose acid", "gamma basic acid"], "GABA stands for gamma-aminobutyric acid."),
    F("Which island now makes most GABA oolong?", "Taiwan", ["Japan", "Sri Lanka", "Java"], "Most GABA oolong is now made in Taiwan."),
    F("What flavor note is GABA oolong known for?", "fruity and sour", ["smoky", "salty", "minty"], "GABA oolong tastes fruity and sour."),
    F("In which decade was GABA tea invented?", "1980s", ["1950s", "1960s", "2000s"], "GABA Oolong was invented in the 1980s."),
  ]),
  T('pg-tips', 'PG Tips', [
    F("Which country is PG Tips from?", "UK", ["India", "Ireland", "Kenya"], "PG Tips is from the UK."),
    F("What did PG originally stand for?", "Pre-Gest-Tee", ["Pure Gold", "Premium Grade", "Prince George"], "The PG in PG Tips originally stood for Pre-Gest-Tee."),
    F("Which animals starred in PG Tips ads for decades?", "chimpanzees", ["dogs", "cats", "penguins"], "PG Tips’ ads starred chimpanzees."),
    F("Which knitted puppet later fronted the ads?", "Monkey", ["Bear", "Owl", "Duck"], "A knitted puppet called Monkey appeared in later PG Tips television ads."),
    F("What shape tea bag did PG Tips introduce?", "pyramid", ["round", "square", "drawstring"], "PG Tips introduced the pyramid bag."),
    F("Why was it called Pre-Gest-Tee?", "aid digestion", ["royal favorite", "pure leaves", "fast brew"], "PG Tips was sold to aid digestion."),
  ]),
  T('tea-break', 'The Tea Break', [
    F("Which country made the tea break a workplace ritual?", "Britain", ["China", "Japan", "India"], "The tea break became a workplace ritual in Britain."),
    F("Which industry popularized tea breaks in factories?", "textile mills", ["coal mines", "banks", "shipyards"], "Tea breaks became common in workplaces such as British textile mills."),
    F("Which war led factories to add tea breaks for morale?", "World War II", ["Crimean War", "Boer War", "Korean War"], "The Tea Break spread in World War II."),
    F("What is a mid-afternoon tea break called in Australia?", "smoko", ["arvo", "brekkie", "cuppa"], "In Australia, a mid-afternoon tea break is called smoko."),
    F("What is a mid-morning break called in Britain?", "elevenses", ["noonsies", "tenners", "brunch"], "A mid-morning break is called elevenses in Britain."),
    F("Which hobbit loves elevenses?", "Bilbo", ["Sam", "Gandalf", "Frodo only"], "Bilbo loves elevenses."),
  ]),
  T('two-leaves-bud', 'Two Leaves and a Bud', [
    F("What is the classic tea pluck?", "two leaves and a bud", ["one leaf","three stems","a whole branch"], "A classic tea harvest pluck consists of two leaves and a bud from a young tea shoot."),
    F("Why is the bud prized?", "most flavor", ["most caffeine-free", "the biggest", "the cheapest"], "The bud holds the most flavor."),
    F("What is tea containing a high proportion of leaf buds called?", "tippy tea", ["flat tea","stem tea","broken tea"], "Tea containing a high proportion of leaf buds is called tippy tea."),
    F("Which Fujian white tea uses buds alone?", "Silver Needle", ["White Peony","Shou Mei","Gong Mei"], "Silver Needle is a Fujian white tea made from tea buds alone."),
    F("Who usually plucks tea by hand?", "tea pluckers", ["farmers' dogs","machines only","robots"], "Workers called tea pluckers harvest tea leaves by hand."),
    F("Which Mulk Raj Anand novel is titled after the pluck?", "Two Leaves and a Bud", ["Untouchable", "Coolie", "The Sword"], "Mulk Raj Anand wrote Two Leaves and a Bud, a novel titled after the phrase used for plucking the tip of a tea shoot."),
  ]),
  T('podstakannik', 'Podstakannik Glass Holders', [
    F("Which country is the podstakannik from?", "Russia", ["Turkey", "Poland", "Iran"], "The podstakannik is from Russia."),
    F("What does podstakannik mean?", "thing under the glass", ["tea cup", "hot hand", "silver cup"], "Podstakannik Glass Holders means thing under the glass."),
    F("Where are podstakanniki most iconic?", "on trains", ["in temples", "at weddings", "in schools"], "Podstakannik Glass Holders are most iconic on trains."),
    F("What is a podstakannik usually made of?", "metal", ["wood", "plastic", "glass"], "Podstakannik Glass Holders is usually made of metal."),
    F("Which famous train still serves tea in them?", "Trans-Siberian", ["Orient Express", "Shinkansen", "Eurostar"], "Tea in a podstakannik is still served on the Trans-Siberian railway."),
    F("Which Soviet space item was on podstakanniki?", "Sputnik", ["Mir", "Vostok", "Soyuz"], "Many Soviet podstakanniki were decorated with Sputnik."),
  ]),
];
