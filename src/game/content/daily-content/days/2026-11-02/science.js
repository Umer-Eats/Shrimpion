import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'galileo'),
  T('periodic-table', 'The Periodic Table', [
    F("What does the periodic table organize?", "chemical elements", ["planets", "animal species", "rocks"], "The periodic table organizes the chemical elements."),
    F("Which element comes first in the periodic table?", "hydrogen", ["helium", "oxygen", "carbon"], "Element number one, hydrogen, is the lightest and most common element."),
    F("Which Russian chemist published the periodic table in 1869?", "Dmitri Mendeleev", ["Mikhail Lomonosov", "Ivan Pavlov", "Alexander Butlerov"], "Dmitri Mendeleev arranged the known elements by weight and left gaps for missing ones in 1869."),
    F("What is the column of unreactive gases like neon and argon called?", "noble gases", ["halogens", "alkali metals", "lanthanides"], "Neon, argon and their neighbors form the noble gases, which rarely react."),
    F("Which element did Mendeleev predict as eka-aluminium before it was found?", "gallium", ["germanium", "scandium", "indium"], "Mendeleev predicted eka-aluminium, later found in 1875 as gallium."),
    F("Which Swedish village gave its name to four elements?", "Ytterby", ["Uppsala", "Falun", "Kiruna"], "The village of Ytterby gave its name to yttrium, terbium, erbium and ytterbium."),
  ]),
  T('hurricanes', 'Hurricanes', [
    F("What is the calm center of a hurricane called?", "the eye", ["the core", "the hub", "the funnel"], "At the center of a hurricane lies the eye, an area of calm."),
    F("What do hurricanes need to form?", "warm ocean water", ["cold air", "mountains", "dry land"], "Hurricanes draw their energy from warm ocean water."),
    F("What are hurricanes called in the western Pacific?", "typhoons", ["monsoons", "cyclones", "tornadoes"], "In the western Pacific, hurricanes are called typhoons."),
    F("Which scale rates hurricanes from Category 1 to 5?", "Saffir–Simpson", ["Richter", "Fujita", "Beaufort"], "The Saffir–Simpson scale rates hurricanes from Category 1 to 5."),
    F("Which way do hurricanes spin in the Northern Hemisphere?", "counterclockwise", ["clockwise", "they don't spin", "it varies"], "Northern Hemisphere hurricanes spin counterclockwise because of the Coriolis effect."),
    F("Which hurricane in 1900 killed thousands in Galveston, Texas?", "Galveston Hurricane", ["Hurricane Andrew", "Hurricane Camille", "Labor Day Hurricane"], "The Galveston Hurricane of 1900 is the deadliest natural disaster in US history."),
  ]),
  T('saturn-rings', "Saturn's Rings", [
    F("What are Saturn's rings mostly made of?", "ice", ["gas", "dust", "lava"], "Saturn's rings are made mostly of chunks of water ice."),
    F("Who first saw Saturn's rings through a telescope in 1610, without knowing what they were?", "Galileo", ["Kepler", "Newton", "Huygens"], "In 1610, Galileo was the first to observe Saturn’s rings through a telescope, though he could not recognize what they were."),
    F("Which Dutch scientist first described the rings correctly in 1659?", "Christiaan Huygens", ["Antonie van Leeuwenhoek", "Willebrord Snell", "Hugo Grotius"], "Christiaan Huygens first described Saturn's ring correctly in 1659."),
    F("What is the largest gap in Saturn's rings called?", "Cassini Division", ["Huygens Gap", "Encke Gap", "Keeler Gap"], "The Cassini Division is the largest gap in Saturn's rings."),
    F("About how thick are Saturn's main rings in most places?", "about 10 meters", ["about 10 kilometers", "about 1,000 kilometers", "about 1 centimeter"], "Saturn's main rings are only about 10 meters thick in most places."),
    F("Which spacecraft ended its mission by diving into Saturn in 2017?", "Cassini", ["Voyager 1", "Pioneer 11", "Juno"], "The Cassini probe ended its mission by diving into Saturn in 2017."),
  ]),
  T('blood-circulation', 'Blood and Circulation', [
    F("Which organ pumps blood around the body?", "heart", ["liver", "lungs", "kidneys"], "The heart pumps blood around the body."),
    F("Which blood vessels carry blood away from the heart?", "arteries", ["veins", "capillaries", "nerves"], "Thick-walled arteries carry blood away from the heart under high pressure."),
    F("Which protein in red blood cells carries oxygen?", "hemoglobin", ["insulin", "keratin", "collagen"], "Red blood cells carry oxygen with the iron-rich protein hemoglobin."),
    F("Which English doctor described the circulation of blood in 1628?", "William Harvey", ["Edward Jenner", "Thomas Sydenham", "John Hunter"], "William Harvey described the circulation of blood in 1628."),
    F("Which Austrian scientist discovered the ABO blood groups in 1901?", "Karl Landsteiner", ["Robert Koch", "Paul Ehrlich", "Sigmund Freud"], "Karl Landsteiner discovered the ABO blood groups in 1901."),
    F("Which Arab physician described the lung circulation centuries before Harvey?", "Ibn al-Nafis", ["Avicenna", "Al-Razi", "Ibn Rushd"], "Ibn al-Nafis described pulmonary circulation in the 13th century."),
  ]),
  T('rainbows', 'Rainbows', [
    F("What two things do you need to see a rainbow?", "sunlight and raindrops", ["moonlight and fog", "wind and clouds", "snow and ice"], "A rainbow needs sunlight and raindrops, with the Sun behind you."),
    F("Which color is on the outside of a main rainbow?", "red", ["violet", "blue", "green"], "In a main rainbow, red is on the outside and violet on the inside."),
    F("What happens to the colors in a secondary rainbow?", "reversed", ["doubled", "faded to white", "unchanged"], "In a secondary rainbow, the color order is reversed."),
    F("Who used a prism to show white light is made of colors?", "Isaac Newton", ["Robert Hooke", "René Descartes", "Galileo Galilei"], "Isaac Newton showed with a prism that white light is a mix of colors."),
    F("What is the darker band between a main and secondary rainbow called?", "Alexander's band", ["Newton's gap", "Descartes's band", "the shadow arc"], "The dark band between the two bows is called Alexander's band."),
    F("What is a rainbow formed by fog instead of rain called?", "fogbow", ["mistbow", "cloudbow", "moonbow"], "A fogbow forms in tiny fog droplets and is nearly white."),
  ]),
  T('robert-hooke', 'Robert Hooke', [
    F("Which tiny units of life did Robert Hooke name?", "cells", ["atoms", "genes", "germs"], "Hooke named cells after the small rooms of monks, seeing them in cork."),
    F("What material was Hooke looking at when he saw cells?", "cork", ["leaf", "skin", "bread"], "Hooke saw the cells in a thin slice of cork."),
    F("What was Hooke's famous 1665 book of microscope drawings called?", "Micrographia", ["Principia", "Opticks", "Sidereus Nuncius"], "Robert Hooke’s 1665 book Micrographia was full of detailed microscope drawings."),
    F("Hooke's law describes how what stretches?", "a spring", ["a rubber band only", "a rope", "a muscle"], "Hooke's law says that how far a spring stretches is proportional to the force."),
    F("Which famous scientist was Hooke's bitter rival?", "Isaac Newton", ["Robert Boyle", "Edmond Halley", "Christopher Wren"], "Hooke quarreled bitterly with Isaac Newton over light and gravity."),
    F("Which giant insect drawing in Micrographia shocked readers?", "flea", ["ant", "fly", "louse"], "A huge fold-out drawing of a flea astonished Micrographia's readers."),
  ]),
];
