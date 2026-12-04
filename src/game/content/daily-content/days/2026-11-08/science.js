import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'electricity'),
  T('superconductors', 'Superconductors', [
    F("What does a superconductor have none of?", "electrical resistance", ["mass", "color", "heat"], "A superconductor has no electrical resistance."),
    F("Do most superconductors need to be hot or cold?", "very cold", ["very hot", "room temperature", "boiling"], "Most superconductors need to be very cold."),
    F("What do superconductors do to magnets above them?", "levitate them", ["melt them", "attract them", "freeze them"], "Place magnets above a superconductor and it can levitate them."),
    F("Which hospital scanner uses superconducting magnets?", "MRI", ["X-ray", "CT", "ultrasound"], "MRI scanners use superconducting magnets."),
    F("Who discovered superconductivity in 1911?", "Heike Kamerlingh Onnes", ["Albert Einstein", "Marie Curie", "Niels Bohr"], "Heike Kamerlingh Onnes discovered superconductivity in 1911."),
    F("What is the expulsion of magnetic fields by a superconductor called?", "Meissner effect", ["Hall effect", "Doppler effect", "Peltier effect"], "The Meissner effect pushes out magnetic fields."),
  ]),
  T('human-evolution', 'Human Evolution', [
    F("On which continent did humans first evolve?", "Africa", ["Asia", "Europe", "Australia"], "Humans first evolved in Africa."),
    F("What is the scientific name for modern humans?", "Homo sapiens", ["Homo erectus", "Homo habilis", "Homo neanderthalensis"], "The scientific name for modern humans is Homo sapiens."),
    F("What was the famous Australopithecus skeleton found in 1974 called?", "Lucy", ["Ardi", "Toumaï", "Selam"], "The skeleton found in 1974 was nicknamed Lucy."),
    F("Which band's song gave the fossil Lucy her name?", "the Beatles", ["the Rolling Stones", "the Who", "Pink Floyd"], "Lucy was named after a song by the Beatles."),
    F("Which early human first used fire and left Africa?", "Homo erectus", ["Homo sapiens", "Homo habilis", "Lucy"], "Homo erectus was among the first members of the human lineage to leave Africa and has been associated with early evidence of fire use."),
    F("Which tiny human species was found on the island of Flores?", "Homo floresiensis", ["Homo naledi", "Homo luzonensis", "Homo antecessor"], "Homo floresiensis was nicknamed the hobbit."),
  ]),
  T('milky-way', 'The Milky Way', [
    F("What is the Milky Way?", "our galaxy", ["a star", "a planet", "a comet"], "The Milky Way is our galaxy."),
    F("What shape is the Milky Way?", "barred spiral", ["elliptical", "ring", "irregular"], "The Milky Way is a barred spiral galaxy."),
    F("What lies at the center of the Milky Way?", "a black hole", ["a sun", "a planet", "nothing"], "At the center sits a black hole four million times the Sun's mass."),
    F("What is the central black hole called?", "Sagittarius A*", ["Cygnus X-1", "M87*", "Andromeda"], "The central black hole is Sagittarius A*."),
    F("Which large galaxy will collide with the Milky Way?", "Andromeda", ["Triangulum", "Whirlpool", "Sombrero"], "Andromeda will collide with the Milky Way."),
    F("About how long does the Sun take to orbit the galaxy?", "230 million years", ["1 year", "1 million years", "10 billion years"], "The Sun takes about 230 million years to orbit."),
  ]),
  T('sleep', 'Sleep', [
    F("About how many hours of sleep do adults need?", "7 to 9", ["3 to 4", "5 to 6", "11 to 12"], "Adults need about 7 to 9 hours of sleep."),
    F("What does REM stand for?", "rapid eye movement", ["rest every minute", "real energy mode", "relaxed eye muscles"], "In sleep science, REM means rapid eye movement."),
    F("In which sleep stage do most vivid dreams happen?", "REM sleep", ["deep sleep", "light sleep", "awake"], "Most vivid dreams happen in REM sleep."),
    F("Which hormone makes us sleepy at night?", "melatonin", ["adrenaline", "insulin", "cortisol"], "The hormone melatonin makes us sleepy."),
    F("What is the body's daily clock called?", "circadian rhythm", ["heartbeat", "metabolism", "pulse"], "The body's daily clock is the circadian rhythm."),
    F("Which animals sleep with half their brain at a time?", "dolphins", ["dogs", "cats", "horses"], "Many dolphins sleep with half their brain at a time."),
  ]),
  T('hydrothermal-vents', 'Hydrothermal Vents', [
    F("Where are hydrothermal vents found?", "the deep sea floor", ["mountain tops", "deserts", "glaciers"], "Hydrothermal vents are on the deep sea floor."),
    F("What do vents release?", "hot mineral water", ["cold ice", "fresh air", "sand"], "Hydrothermal Vents release hot mineral water."),
    F("What are the black-smoking vents called?", "black smokers", ["white chimneys", "lava tubes", "geysers"], "The Hydrothermal Vents are called black smokers."),
    F("In which year were vents discovered?", "1977", ["1937", "1957", "1997"], "Hydrothermal vents were discovered in 1977."),
    F("What do vent microbes use instead of sunlight?", "chemicals", ["moonlight", "heat only", "nothing"], "Vent microbes use chemicals instead of sunlight."),
    F("Which giant red-plumed worms live at vents?", "giant tube worms", ["earthworms", "flatworms", "bristle worms"], "Red-plumed giant tube worms live at the Hydrothermal Vents."),
  ]),
  T('joule', 'James Prescott Joule', [
    F("What is named after Joule?", "unit of energy", ["unit of length", "unit of mass", "unit of time"], "The James Prescott Joule is the unit of energy."),
    F("Which country was Joule from?", "England", ["Scotland", "France", "Germany"], "James Prescott Joule was from England."),
    F("What was Joule's family business?", "brewing", ["mining", "shipping", "banking"], "Joule's family was in the brewing business."),
    F("What did Joule show heat is a form of?", "energy", ["fluid", "gas", "light"], "James Prescott Joule showed heat is a form of energy."),
    F("What spun in water in Joule's famous experiment?", "a paddle wheel", ["a magnet", "a fan", "a coin"], "In James Prescott Joule’s experiment, a paddle wheel stirred water to warm it."),
    F("Which effect, named for Joule and Thomson, cools expanding gas?", "Joule–Thomson effect", ["Peltier effect", "Seebeck effect", "Doppler effect"], "The James Prescott Joule–Thomson effect cools expanding gas."),
  ]),
];
