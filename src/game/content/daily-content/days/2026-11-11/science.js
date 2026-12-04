import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'microbes'),
  T('speed-of-light', 'The Speed of Light', [
    F("About how fast does light travel?", "300,000 km per second", ["300 km per second", "3,000 km per hour", "30 km per second"], "Light travels about 300,000 km per second."),
    F("About how long does moonlight take to reach Earth?", "about 1 second", ["8 minutes", "1 hour", "1 day"], "Moonlight reaches Earth in about 1 second."),
    F("What letter stands for the speed of light in E = mc²?", "c", ["e", "m", "s"], "Einstein used the letter c for light's speed."),
    F("What is the distance light travels in a year called?", "light-year", ["parsec", "astronomical unit", "light-mile"], "The distance light travels in a year is a light-year."),
    F("Which Danish astronomer first measured light's speed using Jupiter's moons?", "Ole Rømer", ["Tycho Brahe", "Niels Bohr", "Hans Ørsted"], "Danish astronomer Ole Rømer made the first quantitative estimate of light’s speed by timing eclipses of Jupiter’s moon Io."),
    F("Can anything with mass travel at the speed of light?", "no", ["yes", "only electrons", "only in space"], "Nothing with mass can travel at the speed of light, so the answer is no."),
  ]),
  T('dolly-the-sheep', 'Dolly the Sheep', [
    F("What was Dolly the first of?", "cloned mammal", ["robot animal", "talking animal", "space animal"], "Dolly was the first cloned mammal from an adult cell."),
    F("In which country was Dolly cloned?", "Scotland", ["England", "USA", "Japan"], "Dolly was cloned in Scotland."),
    F("In which year was Dolly born?", "1996", ["1986", "2001", "2006"], "Dolly was born in 1996."),
    F("Which institute created Dolly?", "Roslin Institute", ["Pasteur Institute", "Max Planck Institute", "Wellcome Trust"], "The Roslin Institute created Dolly."),
    F("Which singer was Dolly named after?", "Dolly Parton", ["Dolly Shepherd", "Dolly Varden", "Dolly Madison"], "Dolly was named after Dolly Parton."),
    F("From which type of cell was Dolly cloned?", "a mammary cell", ["a skin cell", "a blood cell", "a bone cell"], "Dolly was cloned from a mammary cell."),
  ]),
  T('pulsars', 'Pulsars', [
    F("What is a pulsar?", "a spinning neutron star", ["a new planet", "a comet", "a black hole"], "Every pulsar is a spinning neutron star sweeping beams across space."),
    F("What do pulsars send out like lighthouses?", "beams of radiation", ["sound waves", "rocks", "light only"], "Pulsars send out beams of radiation."),
    F("What was the first pulsar jokingly nicknamed?", "LGM-1", ["Alien-1", "Beacon-1", "Star-1"], "The first pulsar was nicknamed LGM-1, Little Green Men."),
    F("Which famous album cover shows pulsar signals?", "Unknown Pleasures", ["The Dark Side of the Moon", "OK Computer", "Abbey Road"], "Unknown Pleasures by Joy Division shows pulsar signals."),
    F("How fast can the fastest pulsars spin?", "over 700 times a second", ["once a day", "once an hour", "10 times a second"], "The fastest pulsars spin over 700 times a second."),
    F("Which spacecraft carried a map using pulsars?", "Pioneer 10", ["Voyager 2", "Apollo 11", "Hubble"], "Pioneer 10 carried a pulsar map."),
  ]),
  T('vitamins', 'Vitamins', [
    F("Which vitamin does sunlight help your body make?", "vitamin D", ["vitamin A", "vitamin C", "vitamin K"], "Sunlight helps your body make vitamin D."),
    F("Which vitamin is plentiful in oranges?", "vitamin C", ["vitamin B12", "vitamin D", "vitamin E"], "Oranges are rich in vitamin C."),
    F("Which disease did sailors get without vitamin C?", "scurvy", ["rickets", "beriberi", "pellagra"], "Without vitamin C, sailors got scurvy."),
    F("Which vitamin helps you see in the dark?", "vitamin A", ["vitamin B", "vitamin C", "vitamin K"], "Eating vitamin A helps night vision."),
    F("Which vitamin helps blood clot?", "vitamin K", ["vitamin C", "vitamin D", "vitamin E"], "Your body needs vitamin K to clot blood."),
    F("What nickname did British sailors get from eating limes?", "limeys", ["citrus boys", "green men", "sour tars"], "British sailors were nicknamed limeys."),
  ]),
  T('catalysts-enzymes', 'Catalysts and Enzymes', [
    F("What does a catalyst do to a chemical reaction?", "speeds it up", ["stops it", "makes it cold", "changes color"], "A catalyst speeds it up."),
    F("Is a catalyst used up in a reaction?", "never", ["always", "half the time", "only in water"], "A catalyst is never used up in a reaction."),
    F("What are biological catalysts called?", "enzymes", ["hormones", "vitamins", "minerals"], "Biological catalysts are enzymes."),
    F("Which enzyme in saliva breaks down starch?", "amylase", ["pepsin", "lipase", "trypsin"], "The enzyme amylase in saliva breaks down starch."),
    F("Which car part uses catalysts to clean exhaust?", "catalytic converter", ["radiator", "muffler", "alternator"], "A catalytic converter cleans exhaust."),
    F("Which model describes how an enzyme fits its target?", "lock and key", ["hammer and nail", "cup and saucer", "pen and ink"], "The lock and key model describes enzymes."),
  ]),
  T('hertz', 'Heinrich Hertz', [
    F("Which country was Heinrich Hertz from?", "Germany", ["Austria", "France", "Denmark"], "Heinrich Hertz was from Germany."),
    F("What did Hertz prove existed in 1887?", "radio waves", ["X-rays", "atoms", "electrons"], "In 1887, Heinrich Hertz experimentally demonstrated that radio waves exist."),
    F("What unit is named after Hertz?", "frequency", ["power", "force", "energy"], "The Heinrich Hertz is the unit of frequency."),
    F("What does one hertz mean?", "one cycle per second", ["one meter", "one volt", "one watt"], "One hertz means one cycle per second."),
    F("What did Hertz say his discovery was useful for?", "nothing", ["radio", "TV", "phones"], "Hertz said it was of no use, really, nothing."),
    F("Which effect where light knocks out electrons did Hertz notice?", "photoelectric effect", ["Doppler effect", "greenhouse effect", "Hall effect"], "Heinrich Hertz first noticed the photoelectric effect."),
  ]),
];
