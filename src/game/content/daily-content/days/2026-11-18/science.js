import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'faraday'),
  T('buoyancy', 'Buoyancy', [
    F("Which Greek shouted Eureka after discovering buoyancy?", "Archimedes", ["Euclid", "Pythagoras", "Aristotle"], "Archimedes shouted Eureka."),
    F("Where was Archimedes when he had his idea?", "in the bath", ["at sea", "in a temple", "in a garden"], "Buoyancy had it while in the bath."),
    F("Which king's crown did Archimedes test?", "Hiero", ["Croesus", "Midas", "Darius"], "Buoyancy tested King Hiero's crown."),
    F("A floating object displaces water equal to its what?", "weight", ["color", "length", "age"], "Buoyancy displaces its own weight of water."),
    F("Why is it easier to float in the Dead Sea?", "salty water", ["warm water", "shallow water", "calm water"], "Buoyancy’s very salty water is denser."),
    F("What organ helps fish control buoyancy?", "swim bladder", ["gills", "liver", "fins"], "A fish’s swim bladder controls its buoyancy."),
  ]),
  T('scurvy-lind', 'Scurvy and James Lind', [
    F("Which vitamin's lack causes scurvy?", "vitamin C", ["vitamin A", "vitamin D", "vitamin K"], "Scurvy is caused by lack of vitamin C."),
    F("Who was struck by scurvy on long voyages?", "sailors", ["farmers", "miners", "monks"], "Scurvy struck sailors on long voyages, who went months without fresh fruit or vegetables."),
    F("Which Scottish naval surgeon ran a trial against scurvy in 1747?", "James Lind", ["John Snow", "Joseph Lister", "Edward Jenner"], "The Scottish naval surgeon James Lind ran a trial against scurvy aboard HMS Salisbury in 1747."),
    F("Which fruits worked best in Lind's trial?", "oranges and lemons", ["apples", "bananas", "grapes"], "In James Lind’s 1747 scurvy trial, the sailors given oranges and lemons recovered fastest."),
    F("Which nickname did British sailors get from citrus?", "limeys", ["tars", "jacks", "salts"], "British sailors were nicknamed limeys because the Royal Navy gave them lime juice to prevent scurvy."),
    F("Why is Lind's test famous in medicine?", "early controlled trial", ["first vaccine", "first surgery", "first X-ray"], "James Lind’s test of scurvy treatments is remembered as an early controlled trial."),
  ]),
  T('neutrinos', 'Neutrinos', [
    F("What charge does a neutrino have?", "none", ["positive", "negative", "double"], "A neutrino has none."),
    F("About how many neutrinos pass through you every second?", "trillions", ["ten", "hundreds", "none"], "Every second, trillions pass through you."),
    F("Where do most neutrinos reaching Earth come from?", "the Sun", ["the Moon", "volcanoes", "lightning"], "Most neutrinos reaching Earth come from the Sun."),
    F("Which physicist first proposed the neutrino?", "Wolfgang Pauli", ["Enrico Fermi", "Paul Dirac", "Niels Bohr"], "Physicist Wolfgang Pauli first proposed the particle now called the neutrino to account for missing energy in beta decay."),
    F("What does neutrino mean in Italian?", "little neutral one", ["big ghost", "tiny light", "fast one"], "Neutrinos means little neutral one."),
    F("Where is the IceCube neutrino detector?", "South Pole", ["Greenland", "Siberia", "Alaska"], "IceCube is buried at the South Pole."),
  ]),
  T('taste-smell', 'Taste and Smell', [
    F("How many basic tastes are usually counted?", "five", ["three", "four", "ten"], "There are five basic tastes."),
    F("Which savory taste was named in Japan?", "umami", ["kokumi", "salty", "sour"], "The taste umami was named in Japan."),
    F("Who named umami?", "Kikunae Ikeda", ["Hideki Yukawa", "Shinya Yamanaka", "Akira Yoshino"], "Kikunae Ikeda named umami."),
    F("How much of flavor comes from smell?", "most of it", ["none", "a little", "exactly half"], "Smell contributes strongly to the flavor you perceive while eating, often accounting for most of it."),
    F("Is the tongue map with zones for each taste true?", "it's a myth", ["yes, exactly", "only for sweet", "only in children"], "The tongue map with zones for each taste: it's a myth."),
    F("What is losing your sense of smell called?", "anosmia", ["amnesia", "anemia", "aphasia"], "Losing your sense of smell is called anosmia."),
  ]),
  T('hydrogen', 'Hydrogen', [
    F("Which element is the lightest?", "hydrogen", ["helium", "lithium", "oxygen"], "The lightest element is hydrogen."),
    F("What is hydrogen's atomic number?", "1", ["2", "6", "8"], "Hydrogen’s atomic number is 1."),
    F("Which airship burned in 1937?", "Hindenburg", ["Graf Zeppelin", "R101", "Akron"], "The Hindenburg burned in 1937."),
    F("Who named hydrogen, meaning water-maker?", "Antoine Lavoisier", ["Henry Cavendish", "Joseph Priestley", "John Dalton"], "Antoine Lavoisier named hydrogen, meaning water-maker."),
    F("Who described hydrogen as a distinct gas called inflammable air in 1766?", "Henry Cavendish", ["Robert Boyle", "Isaac Newton", "Marie Curie"], "In 1766, Henry Cavendish described hydrogen as a distinct gas, which he called inflammable air."),
    F("Which process in stars fuses hydrogen?", "nuclear fusion", ["fission", "combustion", "rusting"], "Stars shine by nuclear fusion of hydrogen."),
  ]),
  T('zhang-heng', 'Zhang Heng', [
    F("Which country was Zhang Heng from?", "China", ["Japan", "Korea", "India"], "Zhang Heng was from China."),
    F("What kind of device did Zhang Heng invent in 132 AD?", "seismoscope", ["telescope", "compass", "clock"], "In 132 AD, Zhang Heng built a seismoscope to indicate the direction of distant earthquakes."),
    F("What dropped from dragon mouths to signal an earthquake?", "a bronze ball", ["water", "a flag", "sand"], "In a quake, a bronze ball dropped into a toad's mouth."),
    F("Which animals caught the balls on his device?", "toads", ["birds", "fish", "tigers"], "The falling balls in Zhang Heng’s earthquake detector were caught by bronze toads."),
    F("Which dynasty did Zhang Heng serve?", "Han", ["Tang", "Ming", "Qin"], "Zhang Heng served the Han dynasty."),
    F("What did Zhang say causes lunar eclipses?", "Earth's shadow", ["a dragon", "clouds", "the Sun"], "Zhang Heng said Earth's shadow blocks the light."),
  ]),
];
