import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'keemun'),
  T('hibiscus-tea', 'Hibiscus Tea', [
    F("What color is hibiscus tea?", "deep red", ["pale green", "golden", "brown"], "Hibiscus tea brews a deep red."),
    F("What does hibiscus tea taste like?", "tart", ["smoky", "bitter", "salty"], "Hibiscus tea tastes tart, like cranberry."),
    F("Which part of the hibiscus is used for tea?", "calyces", ["roots", "leaves", "stems"], "Hibiscus tea is usually brewed from dried calyces, the cup-like structures that surround the flowers of roselle."),
    F("What is hibiscus tea called in Egypt?", "karkadé", ["shai", "sahlab", "qamar"], "In Egypt, chilled hibiscus tea is called karkadé."),
    F("What is chilled hibiscus drink called in Mexico?", "agua de jamaica", ["horchata", "tamarindo", "atole"], "In Mexico, chilled hibiscus is sold as agua de jamaica."),
    F("What is the hibiscus species used for tea?", "Hibiscus sabdariffa", ["Hibiscus rosa-sinensis", "Hibiscus syriacus", "Hibiscus tiliaceus"], "Tea is made from Hibiscus sabdariffa, also called roselle."),
  ]),
  T('bancha', 'Bancha', [
    F("In which country is bancha grown?", "Japan", ["China", "Korea", "Vietnam"], "Bancha is an everyday green tea from Japan."),
    F("When is bancha usually harvested compared with sencha?", "later in the season", ["earlier in spring", "in winter only", "at night"], "Bancha is picked later in the season than sencha."),
    F("How is bancha's caffeine compared with sencha?", "lower", ["higher", "the same", "zero"], "Bancha has lower caffeine because of its larger, older leaves."),
    F("Which roasted tea is often made from bancha?", "hojicha", ["matcha", "gyokuro", "kukicha"], "Roasting bancha leaves makes hojicha."),
    F("What does ban in bancha often mean?", "ordinary", ["late", "number", "rough"], "Ban is often read as ordinary, making bancha common tea."),
    F("Which Kyoto bancha is made from whole roasted leaves and stems?", "kyobancha", ["kamairicha", "tamaryokucha", "awabancha"], "Kyoto's kyobancha is made from whole leaves and stems, steamed and roasted."),
  ]),
  T('eisai', 'Eisai', [
    F("Eisai helped make tea popular in which country?", "Japan", ["China", "Korea", "India"], "Eisai helped make tea popular in Japan."),
    F("Which kind of tea did Eisai promote?", "powdered green tea", ["black tea", "oolong", "white tea"], "Eisai promoted whisked, powdered green tea."),
    F("Which school of Buddhism did Eisai bring to Japan?", "Rinzai Zen", ["Pure Land", "Shingon", "Tendai"], "Eisai brought Rinzai Zen to Japan."),
    F("What is the title of Eisai's tea book?", "Kissa Yōjōki", ["Cha Jing", "The Book of Tea", "Nanpōroku"], "Eisai wrote Kissa Yōjōki, Drinking Tea for Health."),
    F("Which shogun did Eisai cure of a hangover with tea?", "Minamoto no Sanetomo", ["Ashikaga Takauji", "Minamoto no Yoritomo", "Hōjō Tokimune"], "Eisai treated Minamoto no Sanetomo's hangover with tea in 1214."),
    F("Which Kyoto temple did Eisai found?", "Kennin-ji", ["Kinkaku-ji", "Ryōan-ji", "Tōfuku-ji"], "Eisai founded Kennin-ji, Kyoto's oldest Zen temple."),
  ]),
  T('hk-milk-tea', 'Hong Kong Milk Tea', [
    F("What kind of milk goes into Hong Kong milk tea?", "evaporated milk", ["oat milk", "goat's milk", "skim milk"], "Hong Kong milk tea uses evaporated milk."),
    F("What is the strainer for the tea nicknamed?", "silk stocking", ["cotton sock", "wool mitten", "lace veil"], "The cloth strainer used for Hong Kong milk tea turns brown, earning the nickname silk stocking."),
    F("Where is Hong Kong milk tea served?", "cha chaan teng", ["izakaya", "teahouse only", "hawker centre"], "Milk tea is the staple of the cha chaan teng, a Hong Kong café."),
    F("What is milk tea mixed with coffee called?", "yuenyeung", ["kopi", "teh tarik", "bubble tea"], "Milk tea mixed with coffee is called yuenyeung."),
    F("Which colonial ruler's afternoon tea inspired the drink?", "British", ["Portuguese", "Dutch", "French"], "Hong Kong milk tea grew from the tradition of British afternoon tea during colonial rule."),
    F("Which Hong Kong cultural inventory added milk tea making in 2014?", "intangible heritage", ["World Heritage", "Food Hall of Fame", "Michelin Guide"], "Milk tea making joined Hong Kong's first intangible heritage inventory in 2014."),
  ]),
  T('tea-smuggling', 'Tea Smuggling in Britain', [
    F("Why did tea smuggling boom in 18th-century Britain?", "high taxes", ["bad weather", "low demand", "no ships"], "In eighteenth-century Britain, high taxes made legal tea expensive and helped tea smuggling flourish."),
    F("From which countries was much smuggled tea brought?", "Netherlands and France", ["Spain and Italy", "Russia and Sweden", "Ireland and Scotland"], "Smugglers ran tea in from the Netherlands and France."),
    F("Which act of 1784 cut tea tax and ended mass smuggling?", "Commutation Act", ["Tea Act", "Navigation Act", "Corn Law"], "The Commutation Act of 1784 slashed the tea tax."),
    F("Which prime minister passed the 1784 tax cut?", "William Pitt the Younger", ["Lord North", "Robert Walpole", "Lord Bute"], "In 1784, Prime Minister William Pitt the Younger cut the tea tax from 119 to 12.5 percent."),
    F("What was cheap fake tea made from ash leaves and sheep dung called?", "smouch", ["slop", "dross", "bitty"], "Fraudsters sold smouch, fake tea made from ash leaves and worse."),
    F("Which Kent and Sussex gang was notorious for smuggling tea?", "Hawkhurst Gang", ["Kray Gang", "Peaky Blinders", "Sabini Gang"], "The Hawkhurst Gang was notorious for smuggling tea."),
  ]),
  T('nuwara-eliya', 'Nuwara Eliya Tea', [
    F("In which country is Nuwara Eliya?", "Sri Lanka", ["India", "Nepal", "Kenya"], "Nuwara Eliya is in the central highlands of Sri Lanka."),
    F("What is Nuwara Eliya famous for, among Sri Lankan tea regions?", "highest", ["lowest", "oldest", "largest"], "Nuwara Eliya is the highest of Sri Lanka's tea regions."),
    F("What is Nuwara Eliya's nickname, from its colonial style?", "Little England", ["Little India", "New Scotland", "Tea Town"], "Nuwara Eliya is nicknamed Little England."),
    F("How is Nuwara Eliya tea often described?", "light and delicate", ["dark and malty", "smoky", "sweet and thick"], "Nuwara Eliya tea is often called light and delicate, like champagne."),
    F("Which famous Sri Lankan peak is near the tea region?", "Pidurutalagala", ["Adam's Peak", "Knuckles", "Namunukula"], "Pidurutalagala, Sri Lanka's highest mountain, rises near the tea-growing town of Nuwara Eliya."),
    F("Which lake in Nuwara Eliya is named after a British governor of Ceylon?", "Lake Gregory", ["Lake Victoria", "Lake Albert", "Lake Beira"], "Lake Gregory in Nuwara Eliya was built in 1873 and named for a British governor of Ceylon."),
  ]),
];
