import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'fleming'),
  T('ultraviolet', 'Ultraviolet Light', [
    F("What does ultraviolet light from the Sun cause on skin?", "sunburn", ["frostbite", "freckles only", "rashes"], "Too much UV Ultraviolet Light causes sunburn."),
    F("Which vitamin does UV light help us make?", "vitamin D", ["vitamin C", "vitamin A", "vitamin B12"], "UV Ultraviolet Light helps us make vitamin D."),
    F("Which layer of the atmosphere blocks much UV?", "ozone layer", ["ionosphere", "troposphere", "cloud layer"], "The ozone layer of the atmosphere blocks much of the Sun’s ultraviolet light."),
    F("Which animals can see ultraviolet light?", "bees", ["dogs", "cats", "humans"], "Insects such as bees can see ultraviolet light."),
    F("Who discovered ultraviolet light in 1801?", "Johann Ritter", ["William Herschel", "Isaac Newton", "Thomas Young"], "Johann Ritter discovered ultraviolet light in 1801."),
    F("What do lights called black lights give off?", "ultraviolet", ["infrared", "X-rays", "microwaves"], "So-called black lights give off ultraviolet."),
  ]),
  T('crispr', 'CRISPR', [
    F("What does CRISPR let scientists edit?", "genes", ["photos", "videos", "rocks"], "CRISPR lets scientists edit genes."),
    F("Which organisms first used CRISPR as a defense?", "bacteria", ["plants", "fungi", "humans"], "Many bacteria use CRISPR as a natural defense against viruses, long before scientists adapted the system for editing genes."),
    F("Which protein acts as CRISPR's scissors?", "Cas9", ["insulin", "hemoglobin", "keratin"], "Cas9 acts as the scissors."),
    F("Which two scientists won the 2020 Nobel for CRISPR?", "Doudna and Charpentier", ["Watson and Crick", "Curie and Curie", "Banting and Best"], "Doudna and Charpentier won the 2020 Nobel Prize in Chemistry for the CRISPR gene-editing tool."),
    F("Which blood disease got the first CRISPR treatment approval?", "sickle cell disease", ["hemophilia", "leukemia", "anemia"], "The first approval was for sickle cell disease."),
    F("Which Spanish scientist first studied CRISPR repeats?", "Francisco Mojica", ["Severo Ochoa", "Santiago Ramón y Cajal", "Margarita Salas"], "Spanish scientist Francisco Mojica was among the first researchers to study CRISPR repeats."),
  ]),
  T('dark-energy', 'Dark Energy', [
    F("What is dark energy thought to do to the universe?", "speed up its expansion", ["shrink it", "stop it", "heat it"], "Dark energy is thought to speed up its expansion."),
    F("In which year was the speeding-up expansion discovered?", "1998", ["1928", "1968", "2018"], "Dark Energy was discovered in 1998."),
    F("Which exploding stars revealed dark energy?", "supernovae", ["pulsars", "quasars", "comets"], "Observations of distant Type Ia supernovae showed that the expansion of the universe is accelerating, providing evidence for dark energy."),
    F("About how much of the universe is dark energy?", "68 percent", ["5 percent", "27 percent", "95 percent"], "Dark energy is about 68 percent of the universe."),
    F("Which constant did Einstein call his biggest blunder?", "cosmological constant", ["speed of light", "Planck constant", "gravity constant"], "Dark Energy called the cosmological constant a blunder."),
    F("What possible end of the universe could dark energy cause?", "the Big Rip", ["the Big Bang", "the Big Freeze only", "the Big Crunch"], "Dark energy might cause the Big Rip."),
  ]),
  T('blood-types', 'Blood Types', [
    F("Which blood type is the universal donor?", "O negative", ["AB positive", "A positive", "B negative"], "O negative is the universal donor."),
    F("Which blood type is the universal recipient?", "AB positive", ["O negative", "A negative", "B positive"], "AB positive is the universal recipient."),
    F("Who discovered the ABO blood groups?", "Karl Landsteiner", ["Louis Pasteur", "William Harvey", "Robert Koch"], "Karl Landsteiner discovered the ABO blood groups."),
    F("What does the plus or minus in a blood type refer to?", "Rh factor", ["iron level", "sugar level", "age"], "Blood Types refers to the Rh factor."),
    F("Which monkey gave the Rh factor its name?", "rhesus monkey", ["howler monkey", "spider monkey", "capuchin"], "The Rh factor in blood types is named after the rhesus monkey, in which it was first studied."),
    F("Which is the most common blood type worldwide?", "O positive", ["AB negative", "B negative", "A negative"], "O positive is the most common blood type worldwide."),
  ]),
  T('nylon', 'Nylon', [
    F("What kind of material is nylon?", "synthetic fiber", ["natural fiber", "metal", "glass"], "Nylon is a synthetic fiber."),
    F("Which company invented nylon?", "DuPont", ["Bayer", "3M", "Dow"], "DuPont invented nylon."),
    F("Who led the team that invented nylon?", "Wallace Carothers", ["Leo Baekeland", "Charles Goodyear", "Roy Plunkett"], "Wallace Carothers led the research team at DuPont that developed nylon."),
    F("Which clothing item made nylon famous in 1940?", "stockings", ["coats", "hats", "shoes"], "In 1940, nylon stockings caused a craze."),
    F("Which material did nylon replace in WWII parachutes?", "silk", ["cotton", "wool", "linen"], "Nylon replaced silk in parachutes."),
    F("What was the first nylon product sold in 1938?", "a toothbrush", ["a rope", "a tent", "a sock"], "One of the first nylon products sold commercially in 1938 was a toothbrush with synthetic bristles."),
  ]),
  T('paul-dirac', 'Paul Dirac', [
    F("Which country was Paul Dirac from?", "England", ["Germany", "Austria", "France"], "Paul Dirac was from England."),
    F("What prediction grew out of Dirac's 1928 electron equation?", "antimatter", ["black holes", "quarks", "neutrinos"], "In 1928, Paul Dirac introduced the electron equation that led to the prediction of antimatter."),
    F("What was the first antiparticle found?", "positron", ["neutron", "proton", "photon"], "The positron, predicted by Paul Dirac, was the first antiparticle found."),
    F("Which equation is named after Dirac?", "Dirac equation", ["Wave equation", "Field equation", "Rate equation"], "The Paul Dirac equation describes electrons."),
    F("What was Dirac famous for in conversation?", "saying very little", ["telling jokes", "singing", "shouting"], "Paul Dirac was famous for saying very little."),
    F("Which prize did Dirac share with Schrödinger in 1933?", "Nobel Prize in Physics", ["Fields Medal", "Wolf Prize", "Copley Medal"], "In 1933, Paul Dirac shared the Nobel Prize in Physics with Erwin Schrödinger."),
  ]),
];
