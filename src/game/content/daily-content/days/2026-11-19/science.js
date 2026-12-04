import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'hubble'),
  T('barometer', 'The Barometer', [
    F("What does a barometer measure?", "air pressure", ["temperature", "humidity", "wind speed"], "A barometer measures air pressure."),
    F("Which Italian invented the mercury barometer in 1643?", "Evangelista Torricelli", ["Galileo Galilei", "Alessandro Volta", "Enrico Fermi"], "Evangelista Torricelli invented the mercury barometer in 1643."),
    F("Which liquid metal filled early barometers?", "mercury", ["water", "oil", "lead"], "The Barometer were filled with mercury."),
    F("What does falling pressure usually signal?", "stormy weather", ["sunshine", "snow only", "nothing"], "Falling pressure warns of stormy weather."),
    F("Which scientist carried a barometer up a mountain to prove air thins?", "Blaise Pascal", ["Robert Boyle", "Isaac Newton", "René Descartes"], "Blaise Pascal had one carried up a peak."),
    F("What is a barometer without liquid called?", "aneroid", ["digital", "mercury", "hydrometer"], "A barometer without liquid is called aneroid."),
  ]),
  T('tu-youyou', 'Tu Youyou', [
    F("Which country is Tu Youyou from?", "China", ["Japan", "Vietnam", "Korea"], "Tu Youyou is from China."),
    F("Which disease did Tu Youyou's discovery fight?", "malaria", ["polio", "measles", "cholera"], "Tu Youyou’s drug fights malaria."),
    F("Which drug did she discover?", "artemisinin", ["quinine", "penicillin", "aspirin"], "Tu Youyou discovered artemisinin."),
    F("Which plant does the drug come from?", "sweet wormwood", ["willow", "foxglove", "poppy"], "Tu Youyou comes from sweet wormwood."),
    F("Where did Tu find the idea for the drug?", "ancient Chinese texts", ["a dream", "a lab accident", "a jungle"], "Tu Youyou searched ancient Chinese texts."),
    F("Which prize did Tu win in 2015?", "Nobel Prize", ["Fields Medal", "Lasker Award", "Wolf Prize"], "Tu Youyou won the Nobel Prize in 2015."),
  ]),
  T('lhc', 'The Large Hadron Collider', [
    F("What shape is the Large Hadron Collider's tunnel?", "a ring", ["a straight line", "a square", "a spiral"], "The collider is shaped like a ring."),
    F("About how long is the LHC ring?", "27 km", ["2 km", "100 km", "500 km"], "The ring is about 27 km around."),
    F("Which organization runs the LHC?", "CERN", ["NASA", "ESA", "MIT"], "CERN runs the collider."),
    F("Which two countries does the LHC tunnel cross?", "France and Switzerland", ["Italy and Austria", "Germany and France", "Spain and France"], "The Large Hadron Collider crosses France and Switzerland."),
    F("What does the LHC smash together?", "protons", ["planets", "molecules", "cars"], "The Large Hadron Collider smashes protons head-on."),
    F("What keeps the LHC magnets superconducting?", "liquid helium", ["ice water", "liquid oxygen", "dry ice"], "The Large Hadron Collider’s magnets are chilled by liquid helium."),
  ]),
  T('optical-illusions', 'Optical Illusions', [
    F("Which illusion has two lines that look unequal due to arrow ends?", "Müller-Lyer", ["Ponzo", "Ebbinghaus", "Zöllner"], "The Müller-Lyer uses arrow ends."),
    F("Which 2015 viral photo was blue-black or white-gold?", "the dress", ["the shoe", "the hat", "the scarf"], "In 2015, the dress in a viral photograph looked blue and black to some viewers and white and gold to others."),
    F("Which drawing is both a vase and two faces?", "Rubin's vase", ["Penrose triangle", "Necker cube", "Kanizsa square"], "Rubin's vase is an optical illusion that can be seen as either a vase or two faces in profile."),
    F("Which impossible shape cannot exist in 3D?", "Penrose triangle", ["cube", "pyramid", "cone"], "The Penrose triangle is an optical illusion that cannot exist in 3D."),
    F("Which Dutch artist drew impossible staircases?", "M. C. Escher", ["Rembrandt", "Vermeer", "Mondrian"], "Dutch artist M. C. Escher drew impossible staircases, including a loop in Ascending and Descending."),
    F("Why does the Moon look bigger near the horizon?", "a brain illusion", ["it is closer", "air magnifies", "it grows"], "The Moon illusion is a brain illusion."),
  ]),
  T('carbon', 'Carbon', [
    F("What is carbon's atomic number?", "6", ["1", "8", "12"], "Carbon's atomic number is 6."),
    F("Which soft form of carbon is in pencils?", "graphite", ["diamond", "coal", "soot"], "Pencils hold graphite, a soft form of carbon."),
    F("Which carbon form is one atom thick?", "graphene", ["graphite", "fullerene", "charcoal"], "A single layer of carbon atoms is graphene."),
    F("Which carbon ball molecule is named after an architect?", "buckminsterfullerene", ["graphene", "nanotube", "diamondoid"], "The carbon buckyball is buckminsterfullerene, named after an architect."),
    F("Which carbon isotope helps date ancient remains?", "carbon-14", ["carbon-12", "carbon-13", "carbon-16"], "Archaeologists date with carbon-14."),
    F("What is the chemistry of carbon compounds called?", "organic chemistry", ["inorganic chemistry", "physics", "geology"], "The chemistry of carbon compounds is called organic chemistry."),
  ]),
  T('shen-kuo', 'Shen Kuo', [
    F("Which country was Shen Kuo from?", "China", ["Japan", "Korea", "Persia"], "Shen Kuo was from China."),
    F("Which dynasty did Shen Kuo serve?", "Song", ["Tang", "Han", "Ming"], "Shen Kuo served the Song dynasty."),
    F("Which navigation device did he first describe clearly?", "magnetic compass", ["astrolabe", "sextant", "telescope"], "Chinese scholar Shen Kuo gave an early detailed description of the magnetic compass and its use for navigation."),
    F("What did Shen Kuo discover about compass needles?", "magnetic declination", ["gravity", "electricity", "light speed"], "Shen Kuo noticed magnetic declination."),
    F("What was his famous book of notes called?", "Dream Pool Essays", ["Book of Odes", "Analects", "Art of War"], "Shen Kuo wrote the Dream Pool Essays."),
    F("Which printing method did Shen Kuo record Bi Sheng inventing?", "movable type", ["woodblock", "lithography", "screen print"], "Shen Kuo recorded movable type."),
  ]),
];
