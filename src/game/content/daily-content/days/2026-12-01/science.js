import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'wegener'),
  ...lib('science', 'hodgkin'),
  ...lib('science', 'heisenberg'),
  T('geodes', 'Geodes and Crystals', [
    F("What is a hollow rock lined with crystals called?", "geode", ["nodule", "fossil", "pebble"], "Crack one open and a geode shows crystals."),
    F("Which purple quartz often lines geodes?", "amethyst", ["topaz", "garnet", "ruby"], "Many geodes hold amethyst."),
    F("Which Mexican cave holds giant selenite crystals?", "Naica", ["Lechuguilla", "Altamira", "Carlsbad"], "The Naica cave crystals are up to 12 meters."),
    F("Which mineral makes up most geode crystals?", "quartz", ["mica", "feldspar", "salt"], "Most geode crystals are quartz."),
    F("Which US state's official rock is the geode?", "Iowa", ["Utah", "Texas", "Ohio"], "Iowa named the geode its state rock."),
    F("What is a solid geode with no hollow called?", "nodule", ["crystal", "boulder", "core"], "A solid geode with no hollow is called a nodule."),
  ]),
  T('payne-gaposchkin', 'Cecilia Payne-Gaposchkin', [
    F("What did Payne-Gaposchkin show stars are mostly made of?", "hydrogen", ["iron", "carbon", "oxygen"], "Cecilia Payne-Gaposchkin showed stars are mostly hydrogen."),
    F("In which year was her famous thesis?", "1925", ["1895", "1955", "1975"], "Cecilia Payne-Gaposchkin’s thesis came out in 1925."),
    F("Which university did she complete her thesis at?", "Radcliffe", ["Oxford", "Yale", "MIT"], "Cecilia Payne-Gaposchkin earned her PhD from Radcliffe."),
    F("Who wrongly persuaded her to doubt her result?", "Henry Norris Russell", ["Edwin Hubble", "Albert Einstein", "Harlow Shapley"], "Astronomer Henry Norris Russell initially persuaded Cecilia Payne-Gaposchkin to discount her conclusion that stars consist mostly of hydrogen and helium."),
    F("Which country was Payne-Gaposchkin born in?", "England", ["USA", "Russia", "Canada"], "Cecilia Payne-Gaposchkin was born in England."),
    F("What was she the first woman to lead at Harvard?", "a department", ["the orchestra", "a sports team", "the library"], "Cecilia Payne-Gaposchkin became the first woman at Harvard to chair a department."),
  ]),
  T('venus', 'Venus', [
    F("Which is the hottest planet?", "Venus", ["Mercury", "Mars", "Jupiter"], "Thanks to its thick air, Venus is the hottest."),
    F("Which gas makes up most of Venus's air?", "carbon dioxide", ["nitrogen", "oxygen", "methane"], "Venus’ air is mostly carbon dioxide."),
    F("Which way does Venus spin?", "backward", ["forward", "sideways", "not at all"], "Venus spins backward compared to most planets."),
    F("Which is longer on Venus, a day or a year?", "a day", ["a year", "equal", "neither"], "On Venus, a day lasts longer than a year."),
    F("What are Venus's clouds made of?", "sulfuric acid", ["water", "ammonia", "salt"], "Venus’ clouds contain sulfuric acid."),
    F("Which Soviet probes landed on Venus?", "Venera", ["Luna", "Mars", "Vostok"], "The Soviet Venera probes landed on Venus and sent back photos."),
  ]),
  T('peter-higgs', 'Peter Higgs', [
    F("Which particle is named after Peter Higgs?", "Higgs boson", ["Higgs quark", "Higgs muon", "Higgs neutrino"], "The Higgs boson bears his name."),
    F("In which year did Higgs propose his particle?", "1964", ["1924", "1984", "2012"], "Higgs proposed it in 1964, nearly 50 years before its discovery."),
    F("Which lab found the Higgs boson in 2012?", "CERN", ["Fermilab", "NASA", "SLAC"], "CERN announced the discovery of the Higgs boson in 2012."),
    F("Which 27-km ring confirmed Higgs's idea?", "Large Hadron Collider", ["Tevatron", "Hubble", "LIGO"], "Peter Higgs was found at the Large Hadron Collider."),
    F("Which nickname did Higgs dislike for the boson?", "God particle", ["Holy particle", "Magic bit", "Star dust"], "Peter Higgs disliked the nickname God particle."),
    F("Which Belgian shared the 2013 Nobel with Higgs?", "François Englert", ["Robert Brout", "Georges Lemaître", "Paul Dirac"], "Belgian physicist François Englert shared the 2013 Nobel Prize in Physics with Peter Higgs."),
  ]),
];
