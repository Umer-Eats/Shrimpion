import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'einstein'),
  T('atoms', 'Atoms', [
    F("Which negatively charged particles surround an atom's nucleus?", "electrons", ["protons", "neutrons", "photons"], "Negatively charged electrons surround an atom's nucleus."),
    F("Which particle in the nucleus has no electric charge?", "neutron", ["proton", "electron", "positron"], "The neutron, found in the nucleus, has no electric charge."),
    F("What does the number of protons in an atom decide?", "element", ["mass", "charge", "color"], "The number of protons in an atom's nucleus decides which element it is."),
    F("Which ancient Greek philosopher said matter is made of indivisible atoms?", "Democritus", ["Aristotle", "Plato", "Thales"], "Democritus proposed that matter is made of tiny indivisible particles he called atoms."),
    F("Who discovered the electron in 1897?", "J. J. Thomson", ["Ernest Rutherford", "James Chadwick", "Niels Bohr"], "J. J. Thomson discovered the electron in 1897 while studying cathode rays."),
    F("Who discovered the neutron in 1932?", "James Chadwick", ["Enrico Fermi", "J. J. Thomson", "Paul Dirac"], "James Chadwick discovered the neutron in 1932."),
  ]),
  T('plate-tectonics', 'Plate Tectonics', [
    F("What are the giant moving slabs of Earth's outer shell called?", "tectonic plates", ["fault blocks", "continental shelves", "magma sheets"], "Earth's outer shell is broken into giant slabs called tectonic plates."),
    F("What forms where two plates pull apart beneath the ocean?", "mid-ocean ridge", ["deep-sea trench", "volcanic arc", "atoll"], "Where plates pull apart beneath the ocean, new crust forms at a mid-ocean ridge."),
    F("What is it called when one plate dives beneath another?", "subduction", ["accretion", "erosion", "convection"], "When one tectonic plate dives beneath another, the process is called subduction."),
    F("Which California fault marks where the Pacific and North American plates slide past each other?", "San Andreas Fault", ["New Madrid Fault", "Wasatch Fault", "Ramapo Fault"], "The San Andreas Fault in California marks where the Pacific and North American plates slide past each other."),
    F("About how fast do most tectonic plates move?", "a few centimeters a year", ["a few meters a year", "a few kilometers a year", "a millimeter a century"], "Most plates move a few centimeters a year, about as fast as fingernails grow."),
    F("Whose 1950s maps revealed a rift valley running along the Mid-Atlantic Ridge?", "Marie Tharp", ["Rachel Carson", "Inge Lehmann", "Mary Anning"], "Marie Tharp's maps of the Atlantic seafloor revealed a rift valley running along the Mid-Atlantic Ridge."),
  ]),
  T('big-bang', 'The Big Bang', [
    F("About how old is the universe?", "13.8 billion years", ["4.6 billion years", "25 billion years", "1 trillion years"], "The universe is about 13.8 billion years old."),
    F("Which two light elements formed in the first minutes after the Big Bang?", "hydrogen and helium", ["carbon and oxygen", "iron and nickel", "neon and argon"], "The first minutes after the Big Bang produced mostly hydrogen and helium."),
    F("Which Belgian priest and physicist proposed the universe began as a primeval atom?", "Georges Lemaître", ["Edwin Hubble", "Fred Hoyle", "George Gamow"], "Georges Lemaître, a Belgian priest and physicist, proposed that the universe began as a primeval atom."),
    F("Which astronomer coined the name Big Bang on BBC radio in 1949, while rejecting the idea?", "Fred Hoyle", ["Carl Sagan", "George Gamow", "Arthur Eddington"], "Fred Hoyle coined the name Big Bang on BBC radio in 1949, though he rejected the theory."),
    F("Which rival theory said the universe has always existed, with new matter appearing?", "steady state", ["big crunch", "multiverse", "cyclic model"], "Hoyle preferred the steady state theory, in which new matter appears as the universe expands."),
    F("What is the proposed burst of extremely fast expansion in the universe's first instant called?", "inflation", ["reionization", "recombination", "nucleosynthesis"], "Cosmic inflation is a proposed burst of extremely fast expansion in the universe's first tiny fraction of a second."),
  ]),
  T('viruses', 'Viruses', [
    F("Which everyday illness is usually caused by rhinoviruses?", "common cold", ["strep throat", "food poisoning", "tetanus"], "The common cold is usually caused by rhinoviruses."),
    F("Which medicines kill bacteria but do nothing against viruses?", "antibiotics", ["antivirals", "vaccines", "antihistamines"], "Doctors don't prescribe antibiotics for viral infections, because they only work on bacteria."),
    F("What must a virus hijack in order to reproduce?", "host cells", ["sunlight", "oxygen", "soil"], "Viruses can only reproduce by hijacking host cells."),
    F("What is the protein shell around a virus's genetic material called?", "capsid", ["nucleus", "cell wall", "flagellum"], "A virus's genetic material is wrapped in a protein shell called a capsid."),
    F("Which plant virus was the first virus discovered, in the 1890s?", "tobacco mosaic virus", ["potato blight", "rabies virus", "cowpox virus"], "The first virus discovered, in the 1890s, was the tobacco mosaic virus, which blotches tobacco leaves."),
    F("What are viruses that infect bacteria called?", "bacteriophages", ["prions", "plasmids", "retroviruses"], "Viruses that infect bacteria are called bacteriophages, or phages."),
  ]),
  T('lightning', 'Lightning', [
    F("What is the sound of air expanding explosively around a lightning bolt?", "thunder", ["sonic boom", "static", "hail"], "The sound of air expanding explosively around a lightning bolt is thunder."),
    F("Whose 1752 kite experiment suggested that lightning is electricity?", "Benjamin Franklin", ["Thomas Edison", "Michael Faraday", "Alessandro Volta"], "Benjamin Franklin's 1752 kite experiment suggested that lightning is electricity."),
    F("Which invention of Franklin's guides lightning safely into the ground?", "lightning rod", ["weather vane", "fuse", "insulator"], "Franklin's lightning rod guides a strike safely down into the ground."),
    F("About how hot can a lightning bolt heat the air?", "30,000 degrees Celsius", ["3,000 degrees Celsius", "300,000 degrees Celsius", "3 million degrees Celsius"], "A lightning bolt can heat the air to about 30,000 degrees Celsius, hotter than the Sun's surface."),
    F("What glassy tubes form when lightning strikes sand?", "fulgurites", ["geodes", "obsidian", "tektites"], "Lightning striking sand can fuse it into glassy tubes called fulgurites."),
    F("Which Venezuelan lake has storms on most nights, called the Catatumbo lightning?", "Lake Maracaibo", ["Lake Titicaca", "Lake Valencia", "Lake Nicaragua"], "Lake Maracaibo in Venezuela has lightning storms on most nights, known as the Catatumbo lightning."),
  ]),
  T('ibn-al-haytham', 'Ibn al-Haytham', [
    F("Ibn al-Haytham is best known for his work on what?", "optics", ["medicine", "astronomy", "algebra"], "Ibn al-Haytham is best known for his work on optics, the science of light and vision."),
    F("In which city did Ibn al-Haytham do much of his work under the Fatimids?", "Cairo", ["Baghdad", "Damascus", "Córdoba"], "Ibn al-Haytham did much of his work in Cairo under the Fatimid caliphate."),
    F("Ibn al-Haytham argued that we see because light does what?", "enters the eye", ["leaves the eye", "bends in air", "stops in the brain"], "Ibn al-Haytham argued that vision happens when light enters the eye, not when the eye sends out rays."),
    F("Which darkened-room device did he use to show that light travels in straight lines?", "camera obscura", ["magic lantern", "periscope", "kaleidoscope"], "Ibn al-Haytham used the camera obscura to show that light travels in straight lines."),
    F("In which modern country was Ibn al-Haytham born, around 965?", "Iraq", ["Egypt", "Iran", "Syria"], "Ibn al-Haytham was born in Basra, in modern Iraq, around 965."),
    F("By which Latinized name did medieval Europeans know Ibn al-Haytham?", "Alhazen", ["Avicenna", "Averroes", "Rhazes"], "Medieval Europeans knew Ibn al-Haytham as Alhazen."),
  ]),
];
