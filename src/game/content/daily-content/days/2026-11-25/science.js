import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'bohr'),
  T('xray-crystallography', 'X-Ray Crystallography', [
    F("What does X-ray crystallography reveal?", "atomic structure", ["temperature", "color", "age"], "X-ray crystallography reveals atomic structure."),
    F("Which father and son won the 1915 Nobel for it?", "the Braggs", ["the Curies", "the Huxleys", "the Darwins"], "In 1915, the Braggs, a father and son, shared the Nobel Prize in Physics for using X-rays to analyze crystal structures."),
    F("Whose Photo 51 showed DNA's shape?", "Rosalind Franklin", ["Dorothy Hodgkin", "Marie Curie", "Lise Meitner"], "Rosalind Franklin’s X-ray crystallography produced Photo 51, which showed DNA’s shape."),
    F("Which shape did Photo 51 reveal?", "double helix", ["single strand", "triple helix", "ring"], "Photo 51 was an X-ray diffraction image that provided evidence for DNA’s double helix shape."),
    F("Who solved insulin's structure with it?", "Dorothy Hodgkin", ["Rosalind Franklin", "Barbara McClintock", "Gertrude Elion"], "Dorothy Hodgkin solved insulin."),
    F("What pattern do X-rays make through a crystal?", "diffraction pattern", ["rainbow", "shadow", "hologram"], "X-Ray Crystallography make a diffraction pattern."),
  ]),
  T('fever', 'Fever', [
    F("What is normal body temperature in Celsius?", "37", ["35", "39", "40"], "Normal body temperature is about 37 °C; a fever runs higher."),
    F("Which part of the brain sets body temperature?", "hypothalamus", ["cerebellum", "cortex", "brainstem"], "The hypothalamus helps regulate body temperature and can raise the temperature set point during a fever."),
    F("Why does the body raise its temperature?", "fight infection", ["burn fat", "grow faster", "sleep better"], "Fever helps fight infection."),
    F("What are fever-causing substances called?", "pyrogens", ["antigens", "enzymes", "hormones"], "Fever are called pyrogens."),
    F("Why do you shiver when a fever starts?", "to make heat", ["to cool down", "from fear", "from hunger"], "At the start of a fever, you shiver to make heat."),
    F("Which German doctor made 37 °C the standard?", "Carl Wunderlich", ["Robert Koch", "Rudolf Virchow", "Paul Ehrlich"], "German physician Carl Wunderlich helped establish 37 °C as the traditional reference for normal body temperature."),
  ]),
  T('tereshkova', 'Valentina Tereshkova', [
    F("What was Valentina Tereshkova the first woman to do?", "fly in space", ["walk on the Moon", "command the ISS", "spacewalk"], "Valentina Tereshkova was the first woman to fly in space."),
    F("In which year did Tereshkova fly?", "1963", ["1957", "1961", "1969"], "Valentina Tereshkova flew in 1963."),
    F("Which country was Tereshkova from?", "Soviet Union", ["USA", "Poland", "China"], "Tereshkova was from the Soviet Union."),
    F("What was Tereshkova's hobby before space?", "skydiving", ["chess", "ballet", "rowing"], "Valentina Tereshkova’s hobby was skydiving."),
    F("What was her radio call sign?", "Chaika", ["Vostok", "Zarya", "Sokol"], "Valentina Tereshkova’s call sign was Chaika, seagull."),
    F("Which spacecraft did Tereshkova fly?", "Vostok 6", ["Soyuz 1", "Vostok 1", "Voskhod 2"], "Valentina Tereshkova flew Vostok 6."),
  ]),
  T('fungi', 'Fungi', [
    F("Are fungi plants or animals?", "neither", ["plants", "animals", "both"], "Fungi are neither, but a kingdom of their own."),
    F("Which fungus helped make penicillin?", "Penicillium", ["Aspergillus", "yeast", "truffle"], "Penicillin came from the fungus Penicillium."),
    F("Which fungus makes bread rise?", "yeast", ["mold", "mushroom", "truffle"], "Bread rises thanks to yeast."),
    F("Where is the largest living organism, a fungus?", "Oregon", ["Brazil", "Siberia", "Congo"], "A giant honey fungus lives in Oregon."),
    F("What are fungal underground threads called?", "mycelium", ["roots", "spores", "hyphae only"], "A fungus’s underground threads form a network called mycelium."),
    F("What do fungi release to reproduce?", "spores", ["seeds", "eggs", "pollen"], "Fungi release spores."),
  ]),
  T('fireworks-chemistry', 'Fireworks Chemistry', [
    F("Which element makes fireworks red?", "strontium", ["sodium", "copper", "barium"], "Fireworks get their red color from compounds of the element strontium."),
    F("Which element makes fireworks green?", "barium", ["copper", "strontium", "calcium"], "Fireworks get their green color from barium."),
    F("Which element makes fireworks blue?", "copper", ["cobalt", "sodium", "lithium"], "Fireworks get their blue color from copper."),
    F("Which element makes yellow?", "sodium", ["sulfur", "gold", "zinc"], "Fireworks get their yellow color from sodium."),
    F("Which country invented fireworks?", "China", ["India", "Italy", "Persia"], "Fireworks were invented in China."),
    F("Which color is hardest to make in fireworks?", "blue", ["red", "green", "white"], "The hardest color is blue."),
  ]),
  T('cuvier', 'Georges Cuvier', [
    F("Which country was Georges Cuvier from?", "France", ["Germany", "Britain", "Italy"], "Georges Cuvier was from France."),
    F("Which idea did Cuvier prove?", "extinction", ["evolution", "gravity", "plate tectonics"], "Georges Cuvier proved extinction happened."),
    F("Which animals did Cuvier compare to show extinction?", "mammoths and elephants", ["dogs and wolves", "cats and lions", "horses and zebras"], "Georges Cuvier compared mammoths and elephants."),
    F("What is Cuvier called?", "father of paleontology", ["father of genetics", "father of zoology", "father of botany"], "Georges Cuvier is the father of paleontology."),
    F("Which flying reptile did Cuvier name?", "pterodactyl", ["dinosaur", "plesiosaur", "ichthyosaur"], "Georges Cuvier named the pterodactyl."),
    F("Which theory of sudden disasters did Cuvier favor?", "catastrophism", ["uniformitarianism", "Lamarckism", "creationism"], "Georges Cuvier favored catastrophism."),
  ]),
];
