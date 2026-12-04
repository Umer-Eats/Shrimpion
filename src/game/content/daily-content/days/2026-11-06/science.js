import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'blackholes'),
  T('lasers', 'Lasers', [
    F("What kind of light does a laser produce?", "a narrow beam", ["a wide glow", "a flicker", "a cloud"], "A laser produces a narrow beam of light."),
    F("In which year was the first working laser built?", "1960", ["1930", "1975", "1990"], "The first working laser was built in 1960."),
    F("Who built the first working laser?", "Theodore Maiman", ["Charles Townes", "Arthur Schawlow", "Gordon Gould"], "Theodore Maiman built the first working laser."),
    F("What crystal did Maiman's first laser use?", "ruby", ["diamond", "quartz", "sapphire"], "Maiman's first laser used a ruby crystal."),
    F("Which everyday devices read discs with lasers?", "CD players", ["radios", "kettles", "toasters"], "CD players read discs with lasers."),
    F("Which mirrors did Apollo astronauts leave on the Moon for laser ranging?", "retroreflectors", ["solar panels", "telescopes", "flags"], "Apollo astronauts left retroreflectors on the Moon for laser ranging."),
  ]),
  T('fossils', 'Fossils', [
    F("What are fossils?", "remains of ancient life", ["new rocks", "crystals", "meteorites"], "Fossils are the remains of ancient life preserved in rock."),
    F("What kind of rock are most fossils found in?", "sedimentary", ["igneous", "metamorphic", "volcanic"], "Most fossils are found in sedimentary rock."),
    F("What is a scientist who studies fossils called?", "paleontologist", ["archaeologist", "geologist", "botanist"], "A paleontologist studies fossils."),
    F("What is fossilized tree resin that can trap insects called?", "amber", ["jet", "coral", "pearl"], "Tree resin hardens into amber, sometimes trapping insects."),
    F("Which English fossil hunter found the first complete ichthyosaur?", "Mary Anning", ["Gideon Mantell", "Richard Owen", "William Buckland"], "Mary Anning found the first complete ichthyosaur skeleton."),
    F("What are fossilized dinosaur droppings called?", "coprolites", ["gastroliths", "trackways", "burrows"], "Fossilized droppings are called coprolites."),
  ]),
  T('asteroids', 'Asteroids', [
    F("Between which two planets is the main asteroid belt?", "Mars and Jupiter", ["Earth and Mars", "Jupiter and Saturn", "Venus and Earth"], "The main asteroid belt is between Mars and Jupiter."),
    F("What wiped out the dinosaurs 66 million years ago?", "an asteroid impact", ["a flood", "an ice age", "a plague"], "About 66 million years ago, an asteroid impact helped trigger the extinction of all non-avian dinosaurs."),
    F("Where is the dinosaur-killing crater?", "Mexico", ["Russia", "Australia", "Canada"], "The Chicxulub crater lies in Mexico."),
    F("Which NASA mission crashed into an asteroid to change its orbit in 2022?", "DART", ["OSIRIS-REx", "Dawn", "Lucy"], "NASA's DART mission crashed into an asteroid in 2022."),
    F("Which mission brought samples from asteroid Bennu in 2023?", "OSIRIS-REx", ["Hayabusa2", "DART", "Psyche"], "OSIRIS-REx brought samples from Bennu in 2023."),
    F("Which country's Hayabusa missions returned asteroid samples first?", "Japan", ["China", "Russia", "India"], "Japan's Hayabusa missions returned asteroid samples first."),
  ]),
  T('immune-system', 'The Immune System', [
    F("What does the immune system protect us from?", "germs", ["sunlight", "noise", "heat"], "The immune system protects us from germs."),
    F("Which blood cells fight infection?", "white blood cells", ["red blood cells", "platelets", "plasma"], "Your white blood cells fight infection."),
    F("What proteins attack specific germs?", "antibodies", ["hormones", "enzymes", "vitamins"], "Your antibodies attack specific germs."),
    F("Who developed the first vaccine, against smallpox, in 1796?", "Edward Jenner", ["Louis Pasteur", "Robert Koch", "Jonas Salk"], "Edward Jenner developed the first vaccine, against smallpox, in 1796."),
    F("Which disease did Jenner use to protect against smallpox?", "cowpox", ["chickenpox", "measles", "flu"], "Jenner used cowpox to protect against smallpox."),
    F("What Latin word for cow gives us the word vaccine?", "vacca", ["bos", "taurus", "vitulus"], "The word vaccine comes from the Latin vacca, cow."),
  ]),
  T('tides', 'Tides', [
    F("What mainly causes the tides?", "the Moon's gravity", ["wind", "earthquakes", "the Sun's heat"], "Tides are mainly caused by the Moon's gravity."),
    F("About how many high tides happen each day in most places?", "two", ["one", "four", "six"], "Most places get two high tides a day."),
    F("What are the extra-high tides at new and full moon called?", "spring tides", ["neap tides", "king tides only", "storm tides"], "Extra-high spring tides come at new and full moon."),
    F("What are the weaker tides at quarter moons called?", "neap tides", ["spring tides", "slack tides", "ebb tides"], "Weaker neap tides come at quarter moons."),
    F("Which Canadian bay has the highest tides in the world?", "Bay of Fundy", ["Hudson Bay", "James Bay", "Ungava Bay"], "The Bay of Fundy has the highest tides in the world."),
    F("What is a wave that travels up a river with the incoming tide called?", "tidal bore", ["tsunami", "rip current", "seiche"], "A tidal bore surges up a river with the incoming tide."),
  ]),
  T('priestley', 'Joseph Priestley', [
    F("Which gas did Priestley famously isolate in 1774?", "oxygen", ["nitrogen", "hydrogen", "helium"], "Joseph Priestley isolated oxygen in 1774."),
    F("What did Priestley call oxygen?", "dephlogisticated air", ["fire air", "vital air", "pure air"], "Joseph Priestley called oxygen dephlogisticated air."),
    F("Which fizzy drink did Priestley invent?", "soda water", ["lemonade", "ginger beer", "cola"], "Priestley invented soda water in 1767."),
    F("Which material did Priestley name for rubbing out pencil marks?", "rubber", ["eraser", "gum", "latex"], "Priestley named rubber for its use rubbing out pencil marks."),
    F("To which country did Priestley flee in 1794?", "United States", ["France", "Canada", "Netherlands"], "Joseph Priestley fled to the United States in 1794."),
    F("What happened to Priestley's Birmingham home in 1791?", "a mob burned it", ["a flood", "an earthquake", "a fire from lab work"], "During Birmingham’s 1791 riots, Joseph Priestley lost his home when a mob burned it down."),
  ]),
];
