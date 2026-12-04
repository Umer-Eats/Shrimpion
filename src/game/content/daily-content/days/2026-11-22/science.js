import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'linnaeus'),
  T('friction', 'Friction', [
    F("What force slows things sliding over a surface?", "friction", ["gravity", "magnetism", "buoyancy"], "Sliding is slowed by friction."),
    F("What does friction turn motion into?", "heat", ["light", "sound only", "water"], "Friction turns motion into heat, which is why rubbing your hands warms them."),
    F("Which liquid reduces friction in engines?", "oil", ["water", "juice", "milk"], "Engines use oil to reduce friction."),
    F("Why is ice slippery?", "low friction", ["high gravity", "magnetism", "it's sticky"], "Ice is slippery due to low friction."),
    F("Which Renaissance artist first studied friction laws?", "Leonardo da Vinci", ["Michelangelo", "Raphael", "Botticelli"], "Renaissance artist Leonardo da Vinci recorded some of the earliest known studies of friction laws."),
    F("What is the kind of friction that stops things starting to move?", "static friction", ["kinetic friction", "fluid friction", "rolling friction"], "Getting started fights static friction."),
  ]),
  T('antibiotic-resistance', 'Antibiotic Resistance', [
    F("What do antibiotics kill?", "bacteria", ["viruses", "fungi only", "cancer"], "Antibiotics kill bacteria."),
    F("Do antibiotics work against the common cold?", "no", ["yes", "sometimes", "only in winter"], "Because colds are caused by viruses, antibiotics are no help against the common cold."),
    F("Which drug-resistant bacterium is known as MRSA?", "Staphylococcus aureus", ["E. coli", "Salmonella", "Streptococcus"], "MRSA is resistant Staphylococcus aureus."),
    F("Who warned about resistance in his Nobel speech?", "Alexander Fleming", ["Louis Pasteur", "Robert Koch", "Joseph Lister"], "Alexander Fleming warned of antibiotic resistance in his 1945 Nobel speech."),
    F("What process lets bacteria evolve resistance?", "natural selection", ["hibernation", "photosynthesis", "magnetism"], "Antibiotic Resistance arises by natural selection."),
    F("Why should you finish an antibiotic course?", "to kill all the bacteria", ["to save money", "to taste it", "for vitamins"], "Finishing helps to kill all the bacteria."),
  ]),
  T('voyager', 'The Voyager Probes', [
    F("In which year were the Voyager probes launched?", "1977", ["1967", "1987", "1997"], "Both Voyager probes launched in 1977."),
    F("What golden item does each Voyager carry?", "a golden record", ["a golden flag", "a golden key", "a golden coin"], "Each Voyager probe carries a golden record of sounds and images from Earth."),
    F("Which famous photo of Earth did Voyager 1 take?", "Pale Blue Dot", ["Blue Marble", "Earthrise", "Pillars"], "Voyager 1 took the Pale Blue Dot photograph of Earth from the outer solar system."),
    F("Which astronomer led the golden record project?", "Carl Sagan", ["Neil Tyson", "Edwin Hubble", "Stephen Hawking"], "Astronomer Carl Sagan led the team that chose the contents of the Voyager Golden Record."),
    F("What has Voyager 1 entered beyond the Sun's bubble?", "interstellar space", ["a black hole", "the Oort cloud center", "Mars orbit"], "Voyager 1 crossed the heliopause, the boundary of the Sun’s solar-wind bubble, and entered interstellar space."),
    F("Which two outer planets did only Voyager 2 visit?", "Uranus and Neptune", ["Jupiter and Saturn", "Mars and Venus", "Pluto and Eris"], "Only Voyager 2 visited Uranus and Neptune."),
  ]),
  T('tree-rings', 'Tree Rings', [
    F("What does one tree ring usually show?", "one year", ["one month", "one decade", "one day"], "Each ring shows one year."),
    F("What is dating with tree rings called?", "dendrochronology", ["carbon dating", "stratigraphy", "astrology"], "Tree-ring dating is dendrochronology."),
    F("What do wide rings usually mean?", "good growing years", ["drought", "fire", "cold"], "Wide Tree Rings mean good growing years."),
    F("Which pine species has trees nearly 5,000 years old?", "bristlecone", ["redwood", "Scots pine", "cedar"], "Some Great Basin bristlecone pines are nearly 5,000 years old, as shown by their growth rings."),
    F("What tool takes a core sample without cutting a tree down?", "increment borer", ["chainsaw", "axe", "drill press"], "To count a tree’s rings without cutting it down, scientists use an increment borer."),
    F("Which American astronomer founded tree-ring science?", "Andrew Douglass", ["Edwin Hubble", "Percival Lowell", "Carl Sagan"], "Andrew Douglass founded tree-ring science."),
  ]),
  T('diamond-graphite', 'Diamonds and Graphite', [
    F("What do diamond and graphite have in common?", "both pure carbon", ["both metals", "both liquids", "both glass"], "Diamonds and Graphite are both pure carbon."),
    F("What are different forms of one element called?", "allotropes", ["isotopes", "ions", "compounds"], "Diamond and graphite are allotropes, different forms of the element carbon."),
    F("Which conducts electricity: diamond or graphite?", "graphite", ["diamond", "both", "neither"], "Only graphite conducts electricity."),
    F("Why is graphite slippery?", "its layers slide", ["it's wet", "it's oily", "it's magnetic"], "Graphite is slippery because its layers slide."),
    F("What conditions turn carbon into diamond deep underground?", "heat and pressure", ["cold and wind", "water and salt", "light"], "Diamonds form under heat and pressure."),
    F("Which lab method grows diamonds from gas?", "vapor deposition", ["smelting", "casting", "baking"], "Lab diamonds grow by chemical vapor deposition."),
  ]),
  T('cousteau', 'Jacques Cousteau', [
    F("Which country was Jacques Cousteau from?", "France", ["Monaco", "Belgium", "Canada"], "Jacques Cousteau was from France."),
    F("Which breathing device did Cousteau co-invent?", "the Aqua-Lung", ["the snorkel", "the submarine", "the wetsuit"], "Jacques Cousteau co-invented the Aqua-Lung."),
    F("What was the name of Cousteau's research ship?", "Calypso", ["Nautilus", "Beagle", "Endurance"], "Jacques Cousteau’s ship was Calypso."),
    F("Which red hat did Cousteau always wear?", "a red beanie", ["a cap", "a fedora", "a beret"], "Jacques Cousteau wore a red beanie."),
    F("Which 1956 documentary won Cousteau the Palme d'Or?", "The Silent World", ["Blue Planet", "Ocean Deep", "Under the Sea"], "Jacques Cousteau and Louis Malle’s 1956 documentary The Silent World won the Palme d’Or at Cannes."),
    F("Which Wes Anderson film parodies Cousteau?", "The Life Aquatic", ["Rushmore", "Moonrise Kingdom", "Isle of Dogs"], "Wes Anderson’s film The Life Aquatic with Steve Zissou parodies the style and persona of ocean explorer Jacques Cousteau."),
  ]),
];
