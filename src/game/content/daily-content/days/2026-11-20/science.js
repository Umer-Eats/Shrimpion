import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'hawking'),
  T('magdeburg-hemispheres', 'The Magdeburg Hemispheres', [
    F("What did the Magdeburg hemispheres demonstrate?", "air pressure", ["gravity", "magnetism", "heat"], "The Magdeburg Hemispheres showed the force of air pressure."),
    F("What was pumped out of the joined hemispheres?", "air", ["water", "oil", "sand"], "In the Magdeburg hemispheres demo, all the air inside was pumped out."),
    F("Which animals failed to pull the hemispheres apart?", "horses", ["oxen", "elephants", "dogs"], "In the Magdeburg hemispheres demonstration, teams of horses could not pull apart the evacuated metal hemispheres."),
    F("Which mayor of Magdeburg ran the experiment?", "Otto von Guericke", ["Robert Boyle", "Blaise Pascal", "Christiaan Huygens"], "Otto von Guericke, mayor of Magdeburg, demonstrated the force of air pressure with two evacuated hemispheres."),
    F("What device did Guericke invent for the demo?", "vacuum pump", ["steam engine", "barometer", "telescope"], "Otto von Guericke invented the vacuum pump."),
    F("In which year was the famous demo for the emperor?", "1654", ["1554", "1754", "1854"], "Otto von Guericke showed the Magdeburg hemispheres to the emperor in 1654."),
  ]),
  T('placebo', 'The Placebo Effect', [
    F("What is a placebo?", "a fake treatment", ["a real drug", "a vitamin", "a surgery"], "A placebo is a fake treatment."),
    F("What does placebo mean in Latin?", "I shall please", ["I shall heal", "I am false", "sugar pill"], "Placebo means I shall please in Latin."),
    F("What is the harmful opposite of placebo called?", "nocebo", ["antibo", "maledo", "dolor"], "The Placebo Effect’s harmful twin is the nocebo."),
    F("What kind of trial hides who gets the real drug?", "double-blind", ["open", "single-person", "random-free"], "In a double-blind drug trial, both participants and relevant study staff are kept unaware of who receives the drug and who receives the placebo."),
    F("Can placebos work even if patients know they're fake?", "sometimes, yes", ["never", "always", "only for pain"], "Studies say placebos can work even when patients know they’re fake: sometimes, yes."),
    F("Which pill color is often felt as calming in studies?", "blue", ["red", "yellow", "black"], "Patients often find blue pills calming."),
  ]),
  T('exoplanets', 'Exoplanets', [
    F("What is an exoplanet?", "a planet beyond our Sun", ["a moon", "a comet", "a dwarf star"], "Exoplanets is a planet beyond our Sun."),
    F("Which star had the first exoplanet found around a Sun-like star?", "51 Pegasi", ["Proxima Centauri", "Sirius", "Vega"], "The first confirmed exoplanet orbiting a Sun-like star was discovered around 51 Pegasi."),
    F("In which year was 51 Pegasi b found?", "1995", ["1975", "1985", "2005"], "Astronomers announced the discovery of 51 Pegasi b in 1995."),
    F("Which space telescope found thousands of exoplanets?", "Kepler", ["Hubble", "Chandra", "Spitzer"], "The Kepler telescope found thousands."),
    F("What is the zone where water could be liquid called?", "habitable zone", ["dead zone", "hot zone", "ice zone"], "Exoplanets is the habitable zone."),
    F("What dip in starlight reveals a planet passing?", "a transit", ["an eclipse only", "a flare", "a wobble only"], "A dip in starlight as an exoplanet passes is called a transit."),
  ]),
  T('pollination', 'Pollination', [
    F("Which insect is the most famous pollinator?", "bee", ["ant", "beetle", "fly"], "The best-known pollinator is the bee."),
    F("Which part of a flower makes pollen?", "stamen", ["pistil", "petal", "sepal"], "In a flower, pollen comes from the stamen."),
    F("Which flower part receives pollen?", "stigma", ["anther", "petal", "stem"], "In pollination, pollen lands on the flower’s stigma."),
    F("Which mammals pollinate some flowers at night?", "bats", ["mice", "cats", "rabbits"], "Night flowers rely on bats."),
    F("Which crops are pollinated by wind?", "grasses and grains", ["apples", "cherries", "melons"], "Wind pollinates grasses and grains."),
    F("Which orchid tricks wasps by looking like a female?", "bee orchid", ["moth orchid", "lady slipper", "vanilla"], "The bee orchid mimics a female insect."),
  ]),
  T('oxygen-discovery', 'The Discovery of Oxygen', [
    F("Which English chemist reported oxygen in 1774?", "Joseph Priestley", ["Humphry Davy", "John Dalton", "Henry Cavendish"], "In 1774, English chemist Joseph Priestley isolated the gas now called oxygen by heating mercury oxide."),
    F("What did Priestley call the gas?", "dephlogisticated air", ["fire air", "life gas", "pure air"], "Joseph Priestley called the gas now known as oxygen dephlogisticated air."),
    F("Which Swedish chemist found oxygen even earlier?", "Carl Scheele", ["Anders Celsius", "Jöns Berzelius", "Alfred Nobel"], "The Swedish chemist Carl Scheele found oxygen before Joseph Priestley."),
    F("Who named the gas oxygen?", "Antoine Lavoisier", ["Robert Boyle", "John Dalton", "Isaac Newton"], "The name came from Antoine Lavoisier in 1777."),
    F("What does oxygen mean in Greek?", "acid maker", ["life giver", "air former", "fire starter"], "Oxygen means acid maker in Greek."),
    F("Which animal did Priestley keep alive in a jar of oxygen?", "a mouse", ["a frog", "a bird", "a rat"], "In oxygen, a mouse lived longer."),
  ]),
  T('mary-leakey', 'Mary Leakey', [
    F("Which field of science did Mary Leakey work in?", "paleoanthropology", ["astronomy", "chemistry", "botany"], "Mary Leakey worked in paleoanthropology."),
    F("In which country did Mary Leakey find the Laetoli footprints?", "Tanzania", ["Kenya", "Ethiopia", "Uganda"], "Mary Leakey found the Laetoli footprints in Tanzania."),
    F("About how old are the Laetoli footprints?", "3.6 million years", ["3,600 years", "36,000 years", "36 million years"], "Mary Leakey are 3.6 million years old."),
    F("What did the footprints prove early humans did?", "walked upright", ["used fire", "made tools", "talked"], "The Laetoli footprints showed early humans walked upright."),
    F("Who was Mary Leakey's famous husband?", "Louis Leakey", ["Richard Leakey", "Donald Johanson", "Raymond Dart"], "Mary Leakey was married to Louis Leakey."),
    F("Which gorge did the Leakeys excavate for decades?", "Olduvai", ["Rift", "Kalambo", "Sterkfontein"], "Mary and Louis Leakey dug at Olduvai."),
  ]),
];
