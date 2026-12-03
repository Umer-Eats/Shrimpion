import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('math', 'percent'),
  T('simpsons-paradox', "Simpson's Paradox", [
    F("What can happen to a trend when groups are combined, in Simpson's paradox?", "it reverses", ["it doubles", "it vanishes", "it stays"], "When groups combine, a trend can flip: it reverses."),
    F("Which British statistician described the paradox in 1951?", "Edward Simpson", ["Ronald Fisher", "Karl Pearson", "Thomas Bayes"], "Edward Simpson described it in 1951."),
    F("Which university's 1973 admissions became a famous example?", "Berkeley", ["Harvard", "Oxford", "Yale"], "Admissions at Berkeley seemed biased overall but not by department."),
    F("Which medical comparison is a classic example?", "kidney stone treatments", ["flu vaccines", "heart transplants", "dental fillings"], "Two kidney stone treatments show the paradox."),
    F("What hidden factor causes Simpson's paradox?", "a lurking variable", ["a typo", "rounding", "a small sample"], "It is caused by a lurking variable."),
    F("Which sport's batting averages show the paradox?", "baseball", ["cricket", "golf", "tennis"], "Two baseball players' averages can flip."),
  ]),
  T('paul-erdos', 'Paul Erdős', [
    F("Which country was Paul Erdős from?", "Hungary", ["Poland", "Austria", "Russia"], "Erdős was from Hungary."),
    F("What did Erdős famously live without?", "a home", ["a phone", "money", "friends"], "He traveled for decades without a home."),
    F("What is a mathematician's distance from Erdős in co-authorship called?", "Erdős number", ["Paul index", "Hungarian score", "proof rank"], "Each has an Erdős number."),
    F("Which drink did Erdős say turned into theorems?", "coffee", ["tea", "wine", "milk"], "He said mathematicians turn coffee into theorems."),
    F("What did Erdős call the imagined book of perfect proofs?", "The Book", ["The Bible", "The Code", "The Scroll"], "God keeps the best proofs in The Book."),
    F("About how many papers did Erdős publish?", "1,500", ["150", "500", "5,000"], "He published around 1,500 papers."),
  ]),
  T('card-shuffling', 'Card Shuffling', [
    F("How many cards are in a standard deck?", "52", ["48", "54", "56"], "A standard deck has 52 cards."),
    F("How many riffle shuffles mix a deck well?", "seven", ["two", "twenty", "one hundred"], "About seven riffle shuffles mix it."),
    F("Which mathematician and magician proved the seven-shuffle rule?", "Persi Diaconis", ["Martin Gardner", "Paul Erdős", "John Conway"], "Persi Diaconis proved it."),
    F("What is the shuffle that splits a deck and interleaves it perfectly?", "faro shuffle", ["overhand", "riffle", "pile"], "A perfect faro shuffle interleaves cards."),
    F("How many perfect out-shuffles restore a 52-card deck?", "eight", ["four", "twelve", "52"], "After eight perfect out-shuffles, it returns."),
    F("A well-shuffled deck's order is most likely what?", "never seen before", ["sorted", "repeated", "reversed"], "Its order has probably never seen before in history."),
  ]),
  T('mechanical-calculators', 'Mechanical Calculators', [
    F("Which ancient bead counting tool came first?", "abacus", ["slide rule", "sextant", "astrolabe"], "The abacus came first."),
    F("Which French teen built an adding machine in 1642?", "Blaise Pascal", ["René Descartes", "Pierre Fermat", "Joseph Fourier"], "Blaise Pascal built the Pascaline."),
    F("Which German improved it to multiply?", "Gottfried Leibniz", ["Carl Gauss", "Johannes Kepler", "Isaac Newton"], "Gottfried Leibniz built a stepped reckoner."),
    F("Whose Difference Engine was designed in the 1820s?", "Charles Babbage", ["Alan Turing", "George Boole", "John Napier"], "Charles Babbage designed it."),
    F("Who wrote the first program for Babbage's engine?", "Ada Lovelace", ["Grace Hopper", "Mary Somerville", "Emmy Noether"], "Ada Lovelace wrote the first program."),
    F("Which pocket tool used logarithms before calculators?", "slide rule", ["compass", "abacus", "protractor"], "Engineers used a slide rule."),
  ]),
  T('radians', 'Radians', [
    F("How many radians are in a full circle?", "2π", ["π", "360", "4π"], "A full circle is 2π radians."),
    F("How many degrees equal pi radians?", "180", ["90", "360", "45"], "A half circle is 180 degrees, or pi radians."),
    F("One radian is the angle where the arc equals what?", "the radius", ["the diameter", "the area", "the chord"], "The arc equals the radius."),
    F("About how many degrees is one radian?", "57", ["45", "60", "90"], "One radian is about 57 degrees."),
    F("Who first coined the word radian?", "James Thomson", ["Isaac Newton", "Leonhard Euler", "Carl Gauss"], "James Thomson coined it in 1873."),
    F("Why do scientists prefer radians in calculus?", "simpler formulas", ["bigger numbers", "tradition only", "easier to say"], "Radians give simpler formulas."),
  ]),
  T('sieve-eratosthenes', 'The Sieve of Eratosthenes', [
    F("What does the Sieve of Eratosthenes find?", "prime numbers", ["square numbers", "even numbers", "fractions"], "The sieve finds prime numbers."),
    F("What does the sieve do to multiples of each prime?", "crosses them out", ["doubles them", "adds them", "circles them"], "It crosses them out."),
    F("Which great library did Eratosthenes run?", "Alexandria", ["Pergamon", "Athens", "Babylon"], "He ran the library at Alexandria."),
    F("What did Eratosthenes famously measure?", "Earth's circumference", ["the Moon", "the Sun", "the sea"], "He measured Earth's circumference."),
    F("What did he use in two cities to measure Earth?", "shadows", ["ships", "stars", "rivers"], "He compared shadows in two cities."),
    F("What was Eratosthenes' nickname, meaning second best?", "Beta", ["Alpha", "Gamma", "Delta"], "Rivals nicknamed him Beta."),
  ]),
];
