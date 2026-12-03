import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('math', 'calculus'),
  T('number-e', 'The Number e', [
    F("Which constant, about 2.718, is the base of natural logarithms?", "Euler's number", ["pi", "the golden ratio", "Planck's constant"], "Euler's number, about 2.718, is the base of natural logarithms."),
    F("Which type of growth is described by e?", "exponential", ["linear", "constant", "logarithmic only"], "The constant e describes exponential growth and decay."),
    F("Which banking problem led to the discovery of e?", "compound interest", ["currency exchange", "loan defaults", "taxes"], "Jacob Bernoulli found e while studying compound interest in 1683."),
    F("Is e a rational number?", "irrational", ["rational", "a whole number", "a fraction"], "The constant e is irrational; its digits never end or repeat."),
    F("Whose famous identity links e, i, pi, 1 and 0?", "Euler", ["Gauss", "Newton", "Fermat"], "Euler's identity links e, i, pi, 1 and 0."),
    F("Which Swiss mathematician found e while studying interest in 1683?", "Jacob Bernoulli", ["Daniel Bernoulli", "Leonhard Euler", "Johann Bernoulli"], "Jacob Bernoulli found the constant in 1683."),
  ]),
  T('emmy-noether', 'Emmy Noether', [
    F("In which country was Emmy Noether born?", "Germany", ["Austria", "Hungary", "Poland"], "Emmy Noether was born in Germany in 1882."),
    F("Which branch of math did Noether transform?", "abstract algebra", ["geometry", "statistics", "calculus"], "Emmy Noether transformed abstract algebra."),
    F("Noether's theorem links symmetries in physics to what?", "conservation laws", ["black holes", "light speed", "gravity waves"], "Emmy Noether's theorem links symmetries to conservation laws."),
    F("Which physicist called her a creative mathematical genius?", "Albert Einstein", ["Niels Bohr", "Max Planck", "Werner Heisenberg"], "Albert Einstein called her a creative mathematical genius."),
    F("At which university did Noether teach for years without pay?", "Göttingen", ["Berlin", "Munich", "Heidelberg"], "Emmy Noether lectured at Göttingen for years without pay."),
    F("To which US college did Noether flee in 1933?", "Bryn Mawr", ["Princeton", "Harvard", "Vassar"], "Noether fled the Nazis in 1933 and taught at Bryn Mawr."),
  ]),
  T('fractals', 'Fractals', [
    F("What are shapes that repeat their pattern at every scale called?", "fractals", ["polygons", "spirals", "vectors"], "Shapes that repeat their pattern at every scale are called fractals."),
    F("Which vegetable is a famous natural fractal?", "romanesco broccoli", ["carrot", "potato", "cucumber"], "Each floret of romanesco broccoli is a smaller copy of the whole."),
    F("Who coined the word fractal in 1975?", "Benoit Mandelbrot", ["John Conway", "Alan Turing", "Roger Penrose"], "Benoit Mandelbrot coined the word fractal in 1975."),
    F("Which snowflake-shaped fractal has an infinite perimeter?", "Koch snowflake", ["Sierpinski snowflake", "Cantor flake", "Julia star"], "The Koch snowflake has an infinite perimeter but a finite area."),
    F("Mandelbrot's famous paper asked how long is the coast of which country?", "Britain", ["Norway", "Chile", "Japan"], "Mandelbrot asked how long the coast of Britain is, finding it depends on the ruler."),
    F("Which triangle fractal removes the middle triangle again and again?", "Sierpiński triangle", ["Pascal's triangle", "Penrose triangle", "Reuleaux triangle"], "The Sierpiński triangle removes middle triangles again and again."),
  ]),
  T('mayan-numerals', 'Mayan Numerals', [
    F("Which civilization used dots and bars for numbers?", "Maya", ["Aztec", "Inca", "Olmec only"], "The Maya used dots and bars to write numbers."),
    F("What value did a bar have in Mayan numerals?", "five", ["one", "ten", "twenty"], "In Mayan numerals, a bar meant five."),
    F("What base did the Maya count in?", "base 20", ["base 10", "base 12", "base 60"], "The Maya counted in base 20."),
    F("Which symbol did the Maya use for zero?", "a shell", ["a circle", "a dot", "a cross"], "The Maya used a shell to mean zero."),
    F("Which long calendar cycle ended famously in 2012?", "b'ak'tun", ["k'atun", "tun", "winal"], "A b'ak'tun cycle of the Long Count ended in December 2012."),
    F("Which surviving Maya book contains astronomical tables?", "Dresden Codex", ["Madrid Codex only", "Popol Vuh", "Codex Mendoza"], "The Dresden Codex contains Maya tables tracking Venus."),
  ]),
  T('four-color-theorem', 'The Four Color Theorem', [
    F("How many colors are enough to color any map so neighbors differ?", "four", ["three", "five", "six"], "Any flat map can be colored with four colors so no neighbors match."),
    F("In which year was the four color theorem proved?", "1976", ["1852", "1931", "1999"], "The four color theorem was proved in 1976."),
    F("What helped prove the theorem, causing controversy?", "a computer", ["a calculator", "a slide rule", "an abacus"], "The 1976 proof relied on a computer checking many cases."),
    F("Who first posed the problem in 1852 while coloring a map of England?", "Francis Guthrie", ["Augustus De Morgan", "Arthur Cayley", "Lewis Carroll"], "Francis Guthrie first posed the four-color problem in 1852 while coloring a map of England’s counties."),
    F("Which two mathematicians proved the theorem?", "Appel and Haken", ["Hardy and Littlewood", "Erdős and Rényi", "Cayley and Sylvester"], "At the University of Illinois, mathematicians Appel and Haken proved the four-color theorem with computer assistance."),
    F("What does the Illinois postmark celebrate?", "Four colors suffice", ["Math is beautiful", "Proof complete", "We did it"], "Illinois franked mail with the words Four colors suffice."),
  ]),
  T('factorials', 'Factorials', [
    F("What symbol is used for a factorial?", "exclamation mark", ["hash sign", "percent sign", "ampersand"], "A factorial is written with an exclamation mark, as in 5!"),
    F("What is 5 factorial?", "120", ["25", "60", "720"], "Five factorial equals 120, the product 5 × 4 × 3 × 2 × 1."),
    F("What is 0 factorial defined as?", "1", ["0", "undefined", "infinity"], "Zero factorial is defined as 1, the number of ways to arrange nothing."),
    F("Factorials count the ways to do what with objects?", "arrange them", ["add them", "weigh them", "divide them"], "Factorials count the ways to arrange them, for any set of objects in a row."),
    F("Roughly how many ways can a deck of 52 cards be shuffled?", "8 × 10^67", ["52 million", "1 trillion", "52 squared"], "There are 52!, about 8 × 10^67, ways to shuffle a deck."),
    F("Which French mathematician introduced the ! notation in 1808?", "Christian Kramp", ["Joseph Fourier", "Pierre Laplace", "Adrien Legendre"], "Christian Kramp introduced the ! notation in 1808."),
  ]),
];
