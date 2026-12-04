import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'matter'),
  T('double-slit', 'The Double-Slit Experiment', [
    F("What does light pass through in the double-slit experiment?", "two slits", ["a prism", "a lens", "a mirror"], "Light passes through two slits."),
    F("What pattern appears on the screen?", "interference pattern", ["a single dot", "a rainbow", "nothing"], "In the double-slit experiment, an interference pattern appears on the screen."),
    F("What does the experiment show light behaves like?", "a wave", ["a rock", "a liquid", "a gas"], "The experiment shows light behaves like a wave."),
    F("Who first did the experiment in 1801?", "Thomas Young", ["Isaac Newton", "Albert Einstein", "Niels Bohr"], "Thomas Young first performed the double-slit experiment around 1801."),
    F("What happens when you watch which slit electrons pass through?", "the pattern vanishes", ["it gets brighter", "it turns red", "it doubles"], "In the double-slit experiment, when you watch which slit electrons pass through, the pattern vanishes."),
    F("Which physicist called it the only mystery of quantum mechanics?", "Richard Feynman", ["Max Planck", "Erwin Schrödinger", "Paul Dirac"], "Richard Feynman described the double-slit experiment as illustrating the central mystery of quantum mechanics."),
  ]),
  T('origin-of-life', 'The Origin of Life', [
    F("About how old is life on Earth?", "about 3.5 billion years", ["about 6,000 years", "about 1 million years", "about 100 billion years"], "Life on Earth is about 3.5 billion years old."),
    F("Which 1952 experiment made amino acids from simple chemicals?", "Miller–Urey", ["Michelson–Morley", "Avery", "Meselson–Stahl"], "The Miller–Urey experiment, begun in 1952, produced amino acids from simple starting chemicals."),
    F("What did Darwin imagine life began in?", "a warm little pond", ["a volcano", "the sky", "a cave"], "Darwin imagined a warm little pond."),
    F("What are the layered rock mounds made by ancient microbes called?", "stromatolites", ["stalactites", "geodes", "fossils"], "Ancient microbes built stromatolites."),
    F("Which molecule may have come before DNA, in the RNA world idea?", "RNA", ["protein", "fat", "sugar"], "Some origin-of-life researchers think RNA came before DNA as life’s first genetic molecule."),
    F("Where in the deep sea might life have begun?", "hydrothermal vents", ["sandbanks", "coral reefs", "icebergs"], "Life might have begun at hydrothermal vents."),
  ]),
  T('supernovae', 'Supernovae', [
    F("What is a supernova?", "an exploding star", ["a new planet", "a comet", "a moon"], "A supernova is an exploding star."),
    F("Which nebula is left from a supernova seen in 1054?", "Crab Nebula", ["Orion Nebula", "Ring Nebula", "Horsehead Nebula"], "The Crab Nebula is left from a 1054 supernova."),
    F("Which people recorded the 1054 supernova?", "Chinese astronomers", ["Roman priests", "Viking sailors", "Aztec kings"], "Chinese astronomers recorded the 1054 supernova."),
    F("Which elements heavier than iron are forged in supernovae?", "gold and uranium", ["hydrogen", "helium", "carbon only"], "Supernova explosions can forge heavy elements such as gold and uranium."),
    F("Which famous supernova was seen in 1987?", "SN 1987A", ["Kepler's Star", "Tycho's Star", "Vela"], "SN 1987A was seen in 1987."),
    F("Which astronomer saw a supernova in 1572?", "Tycho Brahe", ["Galileo", "Kepler", "Copernicus"], "Tycho Brahe saw a supernova in 1572."),
  ]),
  T('hormones', 'Hormones', [
    F("What are hormones?", "chemical messengers", ["bones", "muscles", "nerves"], "Hormones are chemical messengers."),
    F("Which hormone controls blood sugar?", "insulin", ["adrenaline", "melatonin", "estrogen"], "The hormone insulin controls blood sugar."),
    F("Which organ makes insulin?", "pancreas", ["liver", "heart", "lungs"], "The pancreas makes insulin."),
    F("Which hormone triggers fight or flight?", "adrenaline", ["insulin", "oxytocin", "thyroxine"], "The hormone adrenaline triggers fight or flight."),
    F("Which small gland at the base of the brain is called the master gland?", "pituitary", ["thyroid", "pineal", "adrenal"], "The pituitary is called the master gland."),
    F("Who discovered insulin in 1921?", "Banting and Best", ["Watson and Crick", "Curie", "Fleming"], "Banting and Best discovered insulin in 1921."),
  ]),
  T('acids-bases', 'Acids and Bases', [
    F("Which scale measures how acidic something is?", "pH scale", ["Richter scale", "Kelvin scale", "Mohs scale"], "The pH scale measures acidity."),
    F("What pH is neutral?", "7", ["0", "1", "14"], "On the pH scale of acids and bases, a pH of 7 is neutral."),
    F("What color does litmus turn in acid?", "red", ["blue", "green", "yellow"], "Litmus turns red in acid."),
    F("Which acid is in your stomach?", "hydrochloric acid", ["citric acid", "acetic acid", "sulfuric acid"], "Your stomach holds hydrochloric acid."),
    F("Which acid is in vinegar?", "acetic acid", ["citric acid", "lactic acid", "formic acid"], "Vinegar contains acetic acid."),
    F("Which insect's sting gave formic acid its name?", "ant", ["bee", "wasp", "hornet"], "Formic acid is named after the Latin for ant."),
  ]),
  T('rontgen', 'Wilhelm Röntgen', [
    F("What did Wilhelm Röntgen discover?", "X-rays", ["radio waves", "microwaves", "gamma rays"], "Wilhelm Röntgen discovered X-rays."),
    F("In which year did Röntgen discover X-rays?", "1895", ["1855", "1915", "1935"], "Wilhelm Röntgen discovered X-rays in 1895."),
    F("Whose hand appeared in the first X-ray photo?", "his wife's", ["his own", "his son's", "a patient's"], "The first X-ray photo showed his wife's hand."),
    F("What did his wife say on seeing her X-ray?", "I have seen my death", ["How beautiful", "Is that me?", "Take another"], "Wilhelm Röntgen said I have seen my death."),
    F("Which prize did Röntgen win first, in 1901?", "Nobel Prize in Physics", ["Copley Medal", "Rumford Medal", "Fields Medal"], "Wilhelm Röntgen received the first Nobel Prize in Physics in 1901 for his discovery of X-rays."),
    F("Why did Röntgen call them X-rays?", "they were unknown", ["for his name", "they crossed", "they were tenth"], "Wilhelm Röntgen called them X because they were unknown."),
  ]),
];
