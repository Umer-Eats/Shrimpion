import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'hojicha'),
  T('lemon-verbena', 'Lemon Verbena', [
    F("What does lemon verbena tea taste like?", "lemony", ["minty", "smoky", "salty"], "Lemon verbena tastes strongly lemony."),
    F("Which continent is lemon verbena native to?", "South America", ["Asia", "Africa", "Europe"], "Lemon verbena is native to South America."),
    F("Which country often drinks it as hierba luisa?", "Peru", ["Japan", "Kenya", "Norway"], "In Peru it is hierba luisa."),
    F("Which Spanish queen is it said to be named after?", "Maria Luisa", ["Isabella", "Joanna", "Victoria"], "Lemon Verbena honors Queen Maria Luisa."),
    F("Does lemon verbena contain caffeine?", "no", ["yes", "a little", "a lot"], "Plain lemon verbena tea contains no caffeine because it is an herbal infusion."),
    F("Which French name is lemon verbena known by?", "verveine", ["tilleul", "camomille", "menthe"], "In France, lemon verbena is verveine."),
  ]),
  T('tibetan-brick-tea', 'Tibetan Brick Tea', [
    F("What is pressed into bricks for Tibetan tea?", "dark tea", ["green tea", "matcha", "herbs"], "Bricks are made of dark tea."),
    F("What is mixed into Tibetan butter tea?", "yak butter and salt", ["sugar and milk", "honey and lemon", "mint"], "Tibetan butter tea is traditionally brewed from brick tea and mixed with yak butter and salt."),
    F("What is Tibetan butter tea called?", "po cha", ["chai", "matcha", "boba"], "Butter tea is po cha."),
    F("What long tube is used to churn butter tea?", "a chandong", ["a samovar", "a kyusu", "a gaiwan"], "Tibetan butter tea is churned in a chandong, a long cylindrical container with a plunger."),
    F("Which Chinese province made bricks for Tibet?", "Sichuan", ["Fujian", "Zhejiang", "Guangdong"], "Many bricks came from Sichuan."),
    F("What were tea bricks once used as besides drinking?", "money", ["building blocks", "toys", "fuel"], "Tea bricks served as money."),
  ]),
  T('tea-race-1866', 'The Great Tea Race of 1866', [
    F("What kind of ships raced in the Great Tea Race?", "clipper ships", ["steamships", "galleons", "rowboats"], "Fast clipper ships raced."),
    F("From which country did the clippers race?", "China", ["India", "Japan", "Ceylon"], "The clippers in the Great Tea Race of 1866 raced from China."),
    F("To which city did the clippers race?", "London", ["Liverpool", "Amsterdam", "New York"], "The clippers in the Great Tea Race of 1866 raced to London."),
    F("Which two clippers arrived on the same tide?", "Ariel and Taeping", ["Cutty Sark and Thermopylae", "Fiery Cross and Serica", "Taitsing and Ariel"], "In the Great Tea Race of 1866, Ariel and Taeping arrived on the same tide."),
    F("About how many days did the race take?", "99", ["30", "60", "200"], "The race took about 99 days."),
    F("Which famous clipper survives in Greenwich?", "Cutty Sark", ["Ariel", "Thermopylae", "Taeping"], "The Cutty Sark survives at Greenwich."),
  ]),
  T('willow-tearooms', 'The Willow Tearooms', [
    F("Which Scottish city has the Willow Tearooms?", "Glasgow", ["Edinburgh", "Aberdeen", "Dundee"], "The Willow Tearooms are in Glasgow."),
    F("Which architect designed the Willow Tearooms?", "Charles Mackintosh", ["Robert Adam", "Alexander Thomson", "Basil Spence"], "Glasgow architect Charles Mackintosh designed the Willow Tearooms, including their interiors and furnishings."),
    F("Which businesswoman commissioned the tearooms?", "Kate Cranston", ["Margaret Macdonald", "Mary Slessor", "Elsie Inglis"], "Glasgow businesswoman Kate Cranston commissioned the Willow Tearooms."),
    F("What does Sauchiehall, the street's name, mean?", "alley of willows", ["river road", "high street", "green hill"], "Sauchiehall, the street's name, means alley of willows."),
    F("Which room is the tearooms' most famous?", "Salon de Luxe", ["Willow Hall", "Glass Room", "Blue Parlor"], "The Willow Tearooms’ jewel is the Salon de Luxe."),
    F("Which art style are the tearooms an example of?", "Art Nouveau", ["Baroque", "Gothic", "Brutalism"], "The Willow Tearooms show Glasgow's Art Nouveau."),
  ]),
  T('celadon', 'Celadon', [
    F("What color is celadon glaze?", "pale jade green", ["deep red", "pure white", "black"], "Celadon is pale jade green."),
    F("Which country first made celadon?", "China", ["Japan", "Korea", "Vietnam"], "Celadon began in China."),
    F("Which Korean dynasty made famous celadon?", "Goryeo", ["Joseon", "Silla", "Baekje"], "Goryeo celadon is famous."),
    F("Which inlay technique made Korean celadon special?", "sanggam", ["kintsugi", "raku", "sgraffito"], "The inlay technique is sanggam."),
    F("Which stone was celadon made to imitate?", "jade", ["marble", "pearl", "ruby"], "Celadon imitates jade."),
    F("Which French shepherd character gave celadon its name?", "Céladon", ["Pierrot", "Cyrano", "Arlequin"], "A shepherd named Céladon wore that color."),
  ]),
  T('irish-tea', 'Irish Tea Culture', [
    F("Which country drinks among the most tea per person in the world?", "Ireland", ["Spain", "Italy", "France"], "In tea drunk per person, Ireland ranks near the top of the world."),
    F("What is a strong Irish tea often called?", "builder's strength", ["weak cup", "green brew", "iced"], "A strong Irish tea often is called builder's strength."),
    F("Which two Irish tea brands are rivals?", "Barry's and Lyons", ["Tetley and Twinings", "Lipton and Yorkshire", "PG and Typhoo"], "Barry's and Lyons are rival Irish tea brands."),
    F("Which tea makes up most Irish breakfast blends?", "Assam", ["Darjeeling", "Sencha", "Keemun"], "Assam dominates Irish breakfast tea blends."),
    F("What do Irish people say instead of let's have tea?", "put the kettle on", ["brew it up", "steep a pot", "tea time"], "Irish Tea Culture say put the kettle on."),
    F("What does Irish wet the tea mean?", "make a pot of tea", ["spill tea", "add milk", "drink cold tea"], "The Irish expression wet the tea means to make a pot of tea."),
  ]),
];
