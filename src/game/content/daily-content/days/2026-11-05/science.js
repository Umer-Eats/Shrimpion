import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'clouds'),
  T('nuclear-fusion', 'Nuclear Fusion', [
    F("What powers the Sun?", "nuclear fusion", ["burning coal", "nuclear fission", "magnetism"], "The Sun is powered by nuclear fusion."),
    F("Which element fuses into helium in the Sun?", "hydrogen", ["oxygen", "carbon", "iron"], "In the Sun, hydrogen fuses into helium."),
    F("Which doughnut-shaped machine holds hot plasma for fusion?", "tokamak", ["cyclotron", "reactor pile", "centrifuge"], "A tokamak holds hot plasma in a doughnut-shaped magnetic field."),
    F("Which international fusion project is being built in France?", "ITER", ["CERN", "JET", "NIF"], "The ITER fusion project is being built in southern France."),
    F("Which American lab, the National ___ Facility, achieved fusion ignition in 2022?", "Ignition", ["Fermilab", "Los Alamos", "Oak Ridge"], "The National Ignition Facility got more energy out than its lasers put in, in December 2022."),
    F("Which equation shows why fusion releases energy?", "E = mc²", ["F = ma", "PV = nRT", "V = IR"], "Einstein's E = mc² shows how lost mass becomes energy."),
  ]),
  T('ice-ages', 'Ice Ages', [
    F("What covered much of the land during ice ages?", "ice sheets", ["forests", "deserts", "oceans"], "During ice ages, huge ice sheets covered much of the land."),
    F("Which woolly animal roamed during the last ice age?", "mammoth", ["giraffe", "camel", "hippo"], "The woolly mammoth roamed during the last ice age."),
    F("When did the last glacial period end?", "about 11,700 years ago", ["about 1,000 years ago", "about 1 million years ago", "about 100 years ago"], "The last glacial period ended about 11,700 years ago."),
    F("Which cycles in Earth's orbit help trigger ice ages?", "Milankovitch cycles", ["sunspot cycles", "El Niño cycles", "lunar cycles"], "The Milankovitch cycles in Earth's orbit help trigger ice ages."),
    F("Which land bridge did ice-age sea levels open between Asia and America?", "Beringia", ["Doggerland", "Sundaland", "Sahul"], "Low seas opened Beringia, a land bridge from Asia to America."),
    F("Which Swiss-born scientist first argued for a great ice age, in 1837?", "Louis Agassiz", ["Jean de Charpentier", "Horace de Saussure", "Charles Lyell"], "Swiss-born scientist Louis Agassiz presented his theory of a great ice age in 1837."),
  ]),
  T('comets-meteors', 'Comets and Meteor Showers', [
    F("What are comets mostly made of?", "ice and dust", ["iron", "gas only", "lava"], "Comets are mostly made of ice and dust."),
    F("Which comet returns about every 76 years?", "Halley's Comet", ["Hale-Bopp", "Comet NEOWISE", "Comet Encke"], "Halley's Comet comes back about every 76 years and was last seen in 1986."),
    F("What is a meteor that reaches the ground called?", "meteorite", ["meteoroid", "asteroid", "comet"], "A meteor that reaches the ground is a meteorite."),
    F("Which August meteor shower comes from comet Swift-Tuttle?", "Perseids", ["Leonids", "Geminids", "Orionids"], "The Perseids come from comet Swift-Tuttle."),
    F("What is the glowing cloud around a comet's nucleus called?", "coma", ["halo", "corona", "tail"], "A comet's coma is the glowing cloud around its nucleus."),
    F("Which shower comes from an asteroid, 3200 Phaethon, not a comet?", "Geminids", ["Perseids", "Lyrids", "Quadrantids"], "The Geminids come from the asteroid 3200 Phaethon."),
  ]),
  T('the-eye', 'The Eye', [
    F("Which part of the eye controls how much light enters?", "iris", ["lens", "retina", "cornea"], "The iris controls how much light enters the eye."),
    F("What is the black hole in the center of the eye?", "pupil", ["iris", "lens", "sclera"], "The pupil is the opening in the center of the eye."),
    F("Which cells in the retina detect color?", "cones", ["rods", "neurons", "pixels"], "In the retina, cones detect color."),
    F("Which cells help us see in dim light?", "rods", ["cones", "lenses", "irises"], "The rods in the retina let the eye detect light when conditions are too dim for normal color vision."),
    F("What is the spot where the optic nerve leaves the eye called?", "blind spot", ["macula", "fovea", "sclera"], "Where the optic nerve leaves the eye there is a blind spot."),
    F("Which animal has the most complex color vision, with up to 16 types of photoreceptors?", "mantis shrimp", ["eagle", "octopus", "chameleon"], "The mantis shrimp has up to 16 types of photoreceptors."),
  ]),
  T('greenhouse-effect', 'The Greenhouse Effect', [
    F("What does the greenhouse effect do to Earth?", "keeps it warm", ["cools it", "lights it", "spins it"], "The greenhouse effect keeps it warm enough for life, trapping heat on Earth."),
    F("Which gas from burning fuels is the main human-made greenhouse gas?", "carbon dioxide", ["oxygen", "nitrogen", "helium"], "Burning fuels releases carbon dioxide, the main human-made greenhouse gas."),
    F("Which gas from cows and wetlands is also a strong greenhouse gas?", "methane", ["argon", "neon", "ozone only"], "Cows and wetlands give off methane, a strong greenhouse gas."),
    F("Which planet has a runaway greenhouse effect?", "Venus", ["Mars", "Mercury", "Jupiter"], "Venus has a runaway greenhouse effect."),
    F("Which Swedish scientist calculated CO2 warming in 1896?", "Svante Arrhenius", ["Anders Celsius", "Alfred Nobel", "Carl Linnaeus"], "Svante Arrhenius calculated warming from CO2 in 1896."),
    F("Which American woman showed in 1856 that CO2 traps heat?", "Eunice Foote", ["Marie Curie", "Ada Lovelace", "Rachel Carson"], "Eunice Foote showed in 1856 that CO2 traps the Sun's heat."),
  ]),
  T('cavendish', 'Henry Cavendish', [
    F("Which gas did Henry Cavendish discover in 1766?", "hydrogen", ["oxygen", "nitrogen", "helium"], "Henry Cavendish discovered hydrogen in 1766."),
    F("What did Cavendish call hydrogen?", "inflammable air", ["fire air", "light air", "dead air"], "Henry Cavendish called hydrogen inflammable air."),
    F("What did Cavendish famously weigh in 1798?", "the Earth", ["the Moon", "the Sun", "air"], "Henry Cavendish weighed the Earth in 1798."),
    F("What was Cavendish famously like?", "very shy", ["very loud", "very rich only", "very tall"], "Henry Cavendish was very shy and avoided women and strangers."),
    F("Which famous Cambridge lab is named after him?", "Cavendish Laboratory", ["Clarendon Laboratory", "Mond Laboratory", "Royal Institution"], "The Cavendish Laboratory at Cambridge is named after his family."),
    F("Which instrument did Cavendish use to weigh the Earth?", "torsion balance", ["pendulum", "barometer", "spring scale"], "Cavendish used a torsion balance to measure Earth's density."),
  ]),
];
