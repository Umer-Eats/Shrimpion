import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'rfranklin'),
  T('pendulums', 'Pendulums', [
    F("Who noticed a swinging cathedral lamp kept steady time?", "Galileo", ["Newton", "Kepler", "Hooke"], "Galileo timed a swinging lamp."),
    F("What sets a pendulum's swing time?", "its length", ["its weight", "its color", "its shape"], "The swing time depends on its length."),
    F("Which pendulum showed Earth rotates?", "Foucault pendulum", ["Newton's cradle", "metronome", "Huygens pendulum"], "The Foucault pendulum showed Earth turns."),
    F("In which Paris building was that pendulum hung in 1851?", "Panthéon", ["Louvre", "Notre-Dame", "Eiffel Tower"], "In 1851, Léon Foucault hung a pendulum in the Panthéon in Paris to demonstrate the Earth’s rotation."),
    F("Which desk toy uses swinging steel balls?", "Newton's cradle", ["yo-yo", "slinky", "fidget spinner"], "Steel balls click in Newton's cradle."),
    F("Which musical timing device uses a pendulum?", "metronome", ["tuning fork", "harp", "cymbal"], "A metronome uses an upside-down pendulum."),
  ]),
  T('john-snow', 'John Snow and Cholera', [
    F("Which disease did John Snow study?", "cholera", ["smallpox", "plague", "malaria"], "Snow studied cholera."),
    F("In which city did Snow trace an outbreak in 1854?", "London", ["Paris", "Dublin", "Manchester"], "In 1854, John Snow traced a cholera outbreak in London to the Broad Street water pump."),
    F("Which street's water pump did Snow blame?", "Broad Street", ["Baker Street", "Fleet Street", "Oxford Street"], "John Snow blamed the Broad Street pump."),
    F("What did Snow have removed to stop the outbreak?", "the pump handle", ["the well", "the pipes", "the roof"], "To stop the 1854 cholera outbreak, John Snow had officials remove the pump handle."),
    F("What did most doctors then blame for cholera?", "bad air", ["water", "food", "animals"], "In John Snow’s time, most doctors blamed cholera on bad air, or miasma."),
    F("Which field of science counts Snow as a founder?", "epidemiology", ["genetics", "botany", "geology"], "John Snow helped found epidemiology."),
  ]),
  T('quarks', 'Quarks', [
    F("Which particles are made of three quarks?", "protons and neutrons", ["electrons", "photons", "neutrinos"], "Quarks build protons and neutrons."),
    F("How many types, or flavors, of quarks are there?", "six", ["two", "three", "eight"], "Physicists classify quarks into six flavors."),
    F("Which novel gave quarks their name?", "Finnegans Wake", ["Ulysses", "Moby-Dick", "Alice in Wonderland"], "Quarks got their name from James Joyce’s novel Finnegans Wake."),
    F("Which physicist named the quark?", "Murray Gell-Mann", ["Richard Feynman", "Niels Bohr", "Paul Dirac"], "Murray Gell-Mann named the quark."),
    F("Which particles glue quarks together?", "gluons", ["photons", "electrons", "bosons only"], "Quarks are held by gluons."),
    F("Which quark is the heaviest?", "top quark", ["up quark", "strange quark", "down quark"], "The top quark is the heaviest."),
  ]),
  T('circadian-rhythms', 'Circadian Rhythms', [
    F("About how long is a circadian rhythm?", "24 hours", ["12 hours", "one week", "one month"], "A circadian rhythm lasts about 24 hours."),
    F("Which pea-sized brain gland releases the sleep hormone?", "pineal gland", ["thyroid", "pituitary", "adrenal gland"], "The sleep hormone comes from the pineal gland."),
    F("What is the strongest cue that resets the body clock?", "light", ["food", "noise", "temperature"], "Bright light resets the clock."),
    F("What is the tiredness of crossing time zones called?", "jet lag", ["burnout", "insomnia", "sleep debt"], "Crossing zones causes jet lag."),
    F("Which plant opens and closes leaves on a daily rhythm?", "mimosa", ["cactus", "fern", "moss"], "The mimosa folds its leaves daily."),
    F("For what discovery was the 2017 Nobel in medicine given?", "body clock genes", ["DNA shape", "insulin", "vaccines"], "The 2017 Nobel Prize in Physiology or Medicine recognized discoveries about body clock genes involved in circadian rhythms."),
  ]),
  T('water-properties', "Water's Strange Properties", [
    F("Why does ice float on water?", "it is less dense", ["it is heavier", "air bubbles only", "salt"], "Ice floats on water because it is less dense."),
    F("At what temperature is water densest?", "4°C", ["0°C", "10°C", "100°C"], "Water is densest at 4°C."),
    F("What kind of bonds make water molecules stick together?", "hydrogen bonds", ["ionic bonds", "metal bonds", "magnets"], "Water molecules cling by hydrogen bonds."),
    F("What lets insects walk on water?", "surface tension", ["oil", "wind", "salt"], "Insects like pond skaters walk on water thanks to surface tension."),
    F("Which effect lets water climb up thin tubes?", "capillary action", ["osmosis", "convection", "evaporation"], "Water rises in tubes by capillary action."),
    F("What is water often called because it dissolves so much?", "universal solvent", ["liquid gold", "pure base", "magic acid"], "Water is the universal solvent."),
  ]),
  T('avicenna', 'Avicenna', [
    F("Which country was Avicenna from, as it is today?", "Uzbekistan", ["Egypt", "Spain", "Iraq"], "Avicenna was born near Bukhara in Uzbekistan."),
    F("Which giant medical book did Avicenna write?", "Canon of Medicine", ["Book of Healing", "Almagest", "Elements"], "Avicenna wrote the Canon of Medicine, a giant medical book."),
    F("For how long was the Canon used in European universities?", "about 600 years", ["about 10 years", "about 50 years", "about 2,000 years"], "Avicenna was taught for about 600 years."),
    F("What is Avicenna's name in Persian?", "Ibn Sina", ["Ibn Rushd", "Al-Razi", "Al-Biruni"], "Avicenna's name in Persian is Ibn Sina."),
    F("Which practice did he recommend to test new drugs?", "clinical trials", ["prayer", "guesswork", "dreams"], "Avicenna set rules much like clinical trials."),
    F("Which thought experiment has a man floating in the air?", "Floating Man", ["Brain in a Vat", "Ship of Theseus", "Cave"], "Avicenna’s Floating Man argues for the soul."),
  ]),
];
