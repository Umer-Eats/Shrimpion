import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('math', 'percent'),
  T('simpsons-paradox', "Simpson's Paradox", [
    F("What can happen to a trend when groups are combined, in Simpson's paradox?", "it reverses", ["it doubles", "it vanishes", "it stays"], "When groups combine, a trend can flip: it reverses."),
    F("Which British statistician described the paradox in 1951?", "Edward Simpson", ["Ronald Fisher", "Karl Pearson", "Thomas Bayes"], "Edward Simpson described it in 1951."),
    F("Which university's 1973 admissions became a famous example?", "Berkeley", ["Harvard", "Oxford", "Yale"], "The 1973 graduate admissions statistics at UC Berkeley became a famous example of Simpson’s paradox because the overall figures gave a different impression from department-level figures."),
    F("Which medical comparison is a classic example?", "kidney stone treatments", ["flu vaccines", "heart transplants", "dental fillings"], "Two kidney stone treatments show the Simpson's Paradox."),
    F("What hidden factor causes Simpson's paradox?", "a lurking variable", ["a typo", "rounding", "a small sample"], "Simpson's paradox is caused by a lurking variable."),
    F("Which sport's batting averages show the paradox?", "baseball", ["cricket", "golf", "tennis"], "In Simpson’s paradox, two baseball players’ batting averages can flip when years are combined."),
  ]),
  T('paul-erdos', 'Paul Erdős', [
    F("Which country was Paul Erdős from?", "Hungary", ["Poland", "Austria", "Russia"], "Paul Erdős was from Hungary."),
    F("What did Erdős famously live without?", "a home", ["a phone", "money", "friends"], "Paul Erdős traveled for decades without a home."),
    F("What is a mathematician's distance from Erdős in co-authorship called?", "Erdős number", ["Paul index", "Hungarian score", "proof rank"], "Each has an Paul Erdős number."),
    F("Which drink did Erdős say turned into theorems?", "coffee", ["tea", "wine", "milk"], "Paul Erdős said mathematicians turn coffee into theorems."),
    F("What did Erdős call the imagined book of perfect proofs?", "The Book", ["The Bible", "The Code", "The Scroll"], "Paul Erdős said God keeps the best proofs in The Book."),
    F("About how many papers did Erdős publish?", "1,500", ["150", "500", "5,000"], "Paul Erdős published around 1,500 papers."),
  ]),
  T('card-shuffling', 'Card Shuffling', [
    F("How many cards are in a standard deck?", "52", ["48", "54", "56"], "A standard deck has 52 cards."),
    F("How many riffle shuffles mix a deck well?", "seven", ["two", "twenty", "one hundred"], "About seven riffle shuffles are enough to mix a standard 52-card deck well under a common mathematical model."),
    F("Which mathematician and magician proved the seven-shuffle rule?", "Persi Diaconis", ["Martin Gardner", "Paul Erdős", "John Conway"], "Persi Diaconis proved the seven-shuffle rule."),
    F("What is the shuffle that splits a deck and interleaves it perfectly?", "faro shuffle", ["overhand", "riffle", "pile"], "A perfect faro shuffle interleaves cards."),
    F("How many perfect out-shuffles restore a 52-card deck?", "eight", ["four", "twelve", "52"], "Exactly eight perfect out-shuffles restore a 52-card deck to its starting order."),
    F("A well-shuffled deck's order is most likely what?", "never seen before", ["sorted", "repeated", "reversed"], "Card Shuffling’s order has probably never seen before in history."),
  ]),
  T('mechanical-calculators', 'Mechanical Calculators', [
    F("Which ancient bead counting tool came first?", "abacus", ["slide rule", "sextant", "astrolabe"], "Among calculating tools, the abacus came first."),
    F("Which French teen built an adding machine in 1642?", "Blaise Pascal", ["René Descartes", "Pierre Fermat", "Joseph Fourier"], "Blaise Pascal built the Pascaline in 1642."),
    F("Which German improved it to multiply?", "Gottfried Leibniz", ["Carl Gauss", "Johannes Kepler", "Isaac Newton"], "Gottfried Leibniz built a stepped reckoner, a mechanical calculator that could multiply."),
    F("Whose Difference Engine was designed in the 1820s?", "Charles Babbage", ["Alan Turing", "George Boole", "John Napier"], "Charles Babbage designed the Difference Engine in the 1820s to automate the calculation of mathematical tables."),
    F("Who wrote the first program for Babbage's engine?", "Ada Lovelace", ["Grace Hopper", "Mary Somerville", "Emmy Noether"], "Ada Lovelace wrote the first program for Babbage's engine."),
    F("Which pocket tool used logarithms before calculators?", "slide rule", ["compass", "abacus", "protractor"], "Before electronic calculators, engineers used a slide rule."),
  ]),
  T('radians', 'Radians', [
    F("How many radians are in a full circle?", "2π", ["π", "360", "4π"], "A full circle is 2π radians."),
    F("How many degrees equal pi radians?", "180", ["90", "360", "45"], "A half circle is 180 degrees, or pi radians."),
    F("One radian is the angle where the arc equals what?", "the radius", ["the diameter", "the area", "the chord"], "One radian is the angle at which the arc equals the radius."),
    F("About how many degrees is one radian?", "57", ["45", "60", "90"], "One radian is about 57 degrees."),
    F("Who first coined the word radian?", "James Thomson", ["Isaac Newton", "Leonhard Euler", "Carl Gauss"], "James Thomson coined the term radian and used it in print in 1873."),
    F("Why do scientists prefer radians in calculus?", "simpler formulas", ["bigger numbers", "tradition only", "easier to say"], "Radians give simpler formulas."),
  ]),
  T('sieve-eratosthenes', 'The Sieve of Eratosthenes', [
    F("What does the Sieve of Eratosthenes find?", "prime numbers", ["square numbers", "even numbers", "fractions"], "The sieve finds prime numbers."),
    F("What does the sieve do to multiples of each prime?", "crosses them out", ["doubles them", "adds them", "circles them"], "The Sieve of Eratosthenes crosses them out."),
    F("Which great library did Eratosthenes run?", "Alexandria", ["Pergamon", "Athens", "Babylon"], "Eratosthenes ran the library at Alexandria."),
    F("What did Eratosthenes famously measure?", "Earth's circumference", ["the Moon", "the Sun", "the sea"], "Eratosthenes measured Earth's circumference."),
    F("What did he use in two cities to measure Earth?", "shadows", ["ships", "stars", "rivers"], "Eratosthenes compared shadows in two cities."),
    F("What was Eratosthenes' nickname, meaning second best?", "Beta", ["Alpha", "Gamma", "Delta"], "According to an ancient account, some contemporaries nicknamed Eratosthenes Beta, suggesting he was second best in many fields."),
  ]),
];
