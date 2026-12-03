import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'sun'),
  T('schrodingers-cat', "Schrödinger's Cat", [
    F("In the thought experiment, what animal is in the box?", "a cat", ["a dog", "a mouse", "a bird"], "Schrödinger imagined a cat in a box."),
    F("Which field of physics does Schrödinger's cat illustrate?", "quantum mechanics", ["thermodynamics", "optics", "acoustics"], "The cat illustrates quantum mechanics."),
    F("According to the puzzle, what is the cat until observed?", "alive and dead", ["asleep", "hungry", "invisible"], "Until observed, the cat is both alive and dead."),
    F("Which country was Erwin Schrödinger from?", "Austria", ["Germany", "Switzerland", "Denmark"], "Erwin Schrödinger was from Austria."),
    F("In which year did Schrödinger describe the cat?", "1935", ["1905", "1925", "1955"], "Schrödinger described the cat in 1935."),
    F("What is being in two states at once called?", "superposition", ["entanglement", "tunneling", "decay"], "Being in two states at once is superposition."),
  ]),
  T('tardigrades', 'Tardigrades and Extremophiles', [
    F("What are tardigrades also called?", "water bears", ["sea monkeys", "moss piglets only", "sand fleas"], "Tardigrades are also called water bears."),
    F("About how big are tardigrades?", "under 1 mm", ["1 cm", "1 m", "10 cm"], "Tardigrades are under 1 mm long."),
    F("Where have tardigrades survived for days?", "outer space", ["the Sun", "lava", "a black hole"], "Tardigrades have survived in outer space."),
    F("What is a creature that thrives in extreme conditions called?", "extremophile", ["omnivore", "parasite", "endotherm"], "A creature that thrives in extreme environmental conditions is known as an extremophile."),
    F("What is the dried-out survival state of tardigrades called?", "tun", ["cyst", "spore", "egg"], "Tardigrades curl into a dried-out tun."),
    F("Which hot springs park gave a key enzyme for DNA tests?", "Yellowstone", ["Rotorua", "Iceland", "Kamchatka"], "Microbes from Yellowstone gave an enzyme used in DNA tests."),
  ]),
  T('star-life-cycle', 'The Life Cycle of Stars', [
    F("In what kind of cloud are stars born?", "nebula", ["comet tail", "black hole", "galaxy core"], "Stars are born in a nebula."),
    F("What will the Sun become when it swells near its end?", "red giant", ["black hole", "neutron star", "supernova"], "The Sun will swell into a red giant."),
    F("What small, hot remnant will the Sun leave behind?", "white dwarf", ["neutron star", "pulsar", "quasar"], "The Sun will leave a white dwarf."),
    F("What do the biggest stars collapse into?", "black holes", ["planets", "moons", "comets"], "The biggest stars collapse into black holes."),
    F("What is a fast-spinning neutron star that beams radio waves?", "pulsar", ["quasar", "nova", "magnetar"], "A pulsar is a spinning neutron star."),
    F("Who discovered the first pulsar in 1967?", "Jocelyn Bell Burnell", ["Vera Rubin", "Henrietta Leavitt", "Cecilia Payne"], "Jocelyn Bell Burnell discovered the first pulsar in 1967."),
  ]),
  T('teeth', 'Teeth', [
    F("What is the hardest substance in the body?", "tooth enamel", ["bone", "nail", "cartilage"], "Your tooth enamel is the hardest substance in the body."),
    F("How many adult teeth do people usually have?", "32", ["20", "28", "36"], "Adults usually have 32 teeth."),
    F("How many baby teeth do children have?", "20", ["10", "24", "32"], "Children have 20 baby teeth."),
    F("Which teeth are used for tearing food?", "canines", ["molars", "incisors", "premolars"], "Pointed canines are used for tearing food."),
    F("What are the last molars to come in called?", "wisdom teeth", ["milk teeth", "fangs", "baby molars"], "The last molars are wisdom teeth."),
    F("Which mineral is added to water to strengthen teeth?", "fluoride", ["iron", "salt", "chlorine"], "Many towns add fluoride to water to strengthen teeth."),
  ]),
  T('nitrogen-cycle', 'The Nitrogen Cycle', [
    F("What fraction of air is nitrogen?", "about 78 percent", ["about 21 percent", "about 50 percent", "about 1 percent"], "Air is about 78 percent nitrogen."),
    F("Which plants host nitrogen-fixing bacteria in their roots?", "legumes", ["cacti", "mosses", "ferns"], "Beans and other legumes host nitrogen-fixing bacteria."),
    F("What natural event can fix nitrogen from the air?", "lightning", ["rain", "wind", "snow"], "Bolts of lightning can fix nitrogen."),
    F("What process makes ammonia fertilizer from air?", "Haber process", ["Bessemer process", "Solvay process", "Contact process"], "The Haber process makes ammonia from air."),
    F("What do farmers add to fields to supply nitrogen?", "fertilizer", ["sand", "salt", "lime"], "Farmers add fertilizer to supply nitrogen."),
    F("What bumps on legume roots hold the bacteria?", "nodules", ["tubers", "bulbs", "spores"], "The bacteria live in root nodules."),
  ]),
  T('lord-kelvin', 'Lord Kelvin', [
    F("What temperature scale is named after Lord Kelvin?", "Kelvin", ["Celsius", "Fahrenheit", "Rankine"], "The absolute temperature scale is named for the physicist Lord Kelvin."),
    F("Where does the Kelvin scale start?", "absolute zero", ["freezing water", "boiling water", "room temperature"], "Zero on the Lord Kelvin scale is absolute zero."),
    F("What was Lord Kelvin's real name?", "William Thomson", ["William Kelvin", "James Watt", "John Kelvin"], "Lord Kelvin's real name was William Thomson."),
    F("Which country was Lord Kelvin from?", "Britain", ["France", "Germany", "USA"], "Lord Kelvin was from Britain."),
    F("Which undersea cable did Kelvin help lay?", "transatlantic telegraph", ["Channel Tunnel", "Suez Canal", "Panama Canal"], "Lord Kelvin helped lay the transatlantic telegraph cable."),
    F("Which Glasgow river is the title Kelvin named after?", "River Kelvin", ["River Clyde", "River Tay", "River Forth"], "The title comes from the River Kelvin in Glasgow."),
  ]),
];
