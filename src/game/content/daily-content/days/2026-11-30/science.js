import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'carson'),
  ...lib('science', 'halley'),
  T('sinkholes', 'Sinkholes', [
    F("Which rock most often dissolves to form sinkholes?", "limestone", ["granite", "basalt", "slate"], "Most sinkholes form in limestone."),
    F("Which US state is most famous for sinkholes?", "Florida", ["Arizona", "Maine", "Ohio"], "Florida is a US state well known for sinkholes, which form where water dissolves underground limestone."),
    F("What is a water-filled sinkhole in Mexico called?", "cenote", ["lagoon", "fjord", "oasis"], "A natural sinkhole filled with groundwater is called a cenote in Mexico’s Yucatán Peninsula."),
    F("Which huge sinkhole in Belize is a dive site?", "Great Blue Hole", ["Devil's Pit", "Dean's Hole", "Big Dip"], "The Great Blue Hole is a dive site."),
    F("Which car museum lost Corvettes to a sinkhole?", "National Corvette Museum", ["Petersen Museum", "Ford Museum", "Porsche Museum"], "A 2014 sinkhole swallowed eight Corvettes at the National Corvette Museum."),
    F("What is a landscape full of sinkholes called?", "karst", ["tundra", "steppe", "savanna"], "A landscape full of sinkholes is called karst."),
  ]),
  T('hibernation', 'Hibernation', [
    F("What drops sharply during hibernation?", "body temperature", ["weight only", "hair", "eyesight"], "In hibernation, body temperature drops sharply."),
    F("Which small mammal is a classic hibernator?", "dormouse", ["rabbit", "squirrel only", "rat"], "The dormouse is a classic hibernator."),
    F("Do bears truly hibernate?", "a lighter torpor", ["yes, deeply", "no sleep at all", "only cubs"], "Bears do not truly hibernate; they enter a lighter torpor."),
    F("Which bird is known to hibernate?", "common poorwill", ["robin", "penguin", "eagle"], "The common poorwill hibernates."),
    F("What is summer dormancy called?", "estivation", ["hibernation", "migration", "torpor"], "Summer dormancy is estivation."),
    F("Which tiny animal survives freezing as a tun?", "tardigrade", ["ant", "spider", "snail"], "The tardigrade survives freezing by curling into a dried-out tun."),
  ]),
  T('annie-jump-cannon', 'Annie Jump Cannon', [
    F("Which university's observatory did Annie Jump Cannon work at?", "Harvard", ["Yale", "Princeton", "Columbia"], "Annie Jump Cannon worked at Harvard."),
    F("What did Cannon classify?", "stars", ["fossils", "plants", "rocks"], "Annie Jump Cannon classified stars."),
    F("Which star class order did Cannon create?", "OBAFGKM", ["ABCDEFG", "XYZW", "MKGFABO"], "Annie Jump Cannon created OBAFGKM."),
    F("Which mnemonic helps remember OBAFGKM?", "Oh Be A Fine Girl", ["Old Big Apples", "Only Bright Stars", "Our Best Astronomers"], "Students say Oh Be A Fine Girl."),
    F("About how many stars did Cannon classify?", "350,000", ["3,500", "35,000", "3.5 million"], "Annie Jump Cannon classified about 350,000."),
    F("What were Cannon and her colleagues called?", "Harvard Computers", ["Star Girls", "Sky Clerks", "Telescope Team"], "Annie Jump Cannon and her colleagues were called the Harvard Computers."),
  ]),
  T('bioluminescence', 'Bioluminescence', [
    F("Which insect glows to attract mates?", "firefly", ["moth", "bee", "beetle only"], "The firefly glows to attract mates."),
    F("Which molecule makes living light?", "luciferin", ["chlorophyll", "melanin", "keratin"], "Living light comes from luciferin."),
    F("Which deep-sea fish uses a glowing lure?", "anglerfish", ["tuna", "cod", "salmon"], "The anglerfish uses a glowing lure."),
    F("Which plankton make waves glow blue at night?", "dinoflagellates", ["krill", "copepods", "diatoms"], "Glowing waves come from dinoflagellates."),
    F("Which New Zealand caves are lit by glowing larvae?", "Waitomo Caves", ["Jenolan Caves", "Mammoth Cave", "Blue Grotto"], "New Zealand’s Waitomo Caves are lit by bioluminescent larvae."),
    F("Which color is most common in sea bioluminescence?", "blue", ["red", "yellow", "white"], "The most common color of marine bioluminescence is blue."),
  ]),
  T('boltzmann', 'Ludwig Boltzmann', [
    F("Which country was Ludwig Boltzmann from?", "Austria", ["Germany", "Switzerland", "Hungary"], "Ludwig Boltzmann was from Austria."),
    F("Which constant is named after Boltzmann?", "Boltzmann constant", ["Planck constant", "Avogadro constant", "Gas constant"], "The Boltzmann constant, named for Ludwig Boltzmann, relates temperature to energy at the particle scale."),
    F("Which quantity's equation is on Boltzmann's tomb?", "entropy", ["energy", "mass", "charge"], "Ludwig Boltzmann’s tomb shows the entropy equation."),
    F("Which field did Boltzmann found?", "statistical mechanics", ["quantum optics", "relativity", "geology"], "Ludwig Boltzmann founded statistical mechanics."),
    F("Which tiny things did Boltzmann's opponents doubt?", "atoms", ["cells", "germs", "stars"], "Ludwig Boltzmann’s opponents doubted atoms."),
    F("Which city has Boltzmann's grave?", "Vienna", ["Graz", "Munich", "Prague"], "Ludwig Boltzmann’s grave is in Vienna."),
  ]),
];
