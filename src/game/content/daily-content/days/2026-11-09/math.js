import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('math', 'ramanujan'),
  T('pythagorean-triples', 'Pythagorean Triples', [
    F("What is the smallest Pythagorean triple?", "3, 4, 5", ["1, 2, 3", "2, 3, 4", "5, 6, 7"], "The smallest Pythagorean triple is 3, 4, 5."),
    F("What do Pythagorean triples make?", "right triangles", ["circles", "squares", "spirals"], "Pythagorean triples make right triangles."),
    F("Which triple has hypotenuse 13?", "5, 12, 13", ["6, 8, 13", "4, 9, 13", "7, 10, 13"], "The triple 5, 12, 13 has hypotenuse 13."),
    F("Which ancient tablet lists Pythagorean triples?", "Plimpton 322", ["Rosetta Stone", "Rhind Papyrus", "Moscow Papyrus"], "The Babylonian tablet Plimpton 322 lists Pythagorean Triples."),
    F("How did Egyptian builders make right angles with a rope?", "12 equal knots", ["two sticks", "a plumb line", "a compass"], "A rope with 12 equal knots makes a 3-4-5 triangle."),
    F("What are triples with no common factor called?", "primitive", ["prime", "perfect", "pure"], "Pythagorean Triples with no common factor are primitive."),
  ]),
  T('sophie-germain', 'Sophie Germain', [
    F("Which country was Sophie Germain from?", "France", ["Germany", "Italy", "England"], "Sophie Germain was from France."),
    F("Why did Germain use a male pen name?", "women weren't accepted", ["to hide from police", "for fun", "to sell more"], "Germain used a pen name because women weren't accepted."),
    F("What was Germain's male pen name?", "Monsieur LeBlanc", ["Monsieur Dupont", "Monsieur Martin", "Monsieur Germain"], "Sophie Germain wrote as Monsieur LeBlanc."),
    F("Which great mathematician corresponded with her as LeBlanc?", "Carl Friedrich Gauss", ["Isaac Newton", "Leonhard Euler", "René Descartes"], "Sophie Germain corresponded with Carl Friedrich Gauss under the name Monsieur LeBlanc."),
    F("What primes p, where 2p + 1 is also prime, are named after her?", "Sophie Germain primes", ["twin primes", "Mersenne primes", "safe primes"], "Prime numbers p for which 2p + 1 is also prime are called Sophie Germain primes."),
    F("Which famous theorem did Germain make progress on?", "Fermat's Last Theorem", ["Pythagoras", "Goldbach", "Riemann"], "Sophie Germain made progress on Fermat's Last Theorem."),
  ]),
  T('riemann-hypothesis', 'The Riemann Hypothesis', [
    F("What kind of numbers does the Riemann hypothesis concern?", "primes", ["fractions", "negatives", "decimals"], "The Riemann hypothesis concerns the primes."),
    F("Who proposed the hypothesis in 1859?", "Bernhard Riemann", ["Carl Gauss", "Leonhard Euler", "David Hilbert"], "Bernhard Riemann proposed it in 1859."),
    F("How much is the prize for proving it?", "one million dollars", ["one thousand dollars", "ten dollars", "nothing"], "The Clay Institute offers one million dollars."),
    F("Which function is at the heart of the hypothesis?", "zeta function", ["sine function", "gamma function", "log function"], "The Riemann Hypothesis concerns the Riemann zeta function."),
    F("On which line are the important zeros said to lie?", "the critical line", ["the x-axis", "the y-axis", "the unit circle"], "The hypothesis says the zeros lie on the critical line."),
    F("Which Clay list is the Riemann hypothesis on?", "Millennium Problems", ["Hilbert Problems", "Fields List", "Abel List"], "The Riemann Hypothesis is one of the Millennium Problems."),
  ]),
  T('egyptian-fractions', 'Egyptian Fractions', [
    F("What did Egyptian fractions always have on top?", "1", ["2", "0", "10"], "Egyptian fractions always had 1 on top."),
    F("How would Egyptians write 3/4?", "1/2 + 1/4", ["1/3 + 1/3", "3 × 1/4", "1/4 + 1/4"], "Egyptians wrote 3/4 as 1/2 + 1/4."),
    F("Which papyrus contains Egyptian fraction tables?", "Rhind Papyrus", ["Ebers Papyrus", "Turin Papyrus", "Harris Papyrus"], "The Rhind Papyrus contains fraction tables."),
    F("Which eye symbol was used for fractions?", "Eye of Horus", ["Eye of Ra", "Eye of Thoth", "Eye of Isis"], "Parts of the Eye of Horus stood for Egyptian Fractions."),
    F("Which fraction did Egyptians allow despite not having 1 on top?", "2/3", ["3/5", "4/7", "5/9"], "The fraction 2/3 had its own special sign in Egyptian mathematics even though its numerator was greater than 1."),
    F("Which scribe copied the Rhind Papyrus?", "Ahmes", ["Imhotep", "Thoth", "Rameses"], "The scribe Ahmes copied the Rhind Papyrus."),
  ]),
  T('conic-sections', 'Conic Sections', [
    F("Slicing a cone straight across makes which shape?", "circle", ["triangle", "square", "line"], "A straight slice through a cone makes a circle."),
    F("What shape is a planet's orbit?", "ellipse", ["circle", "parabola", "hyperbola"], "A planet's orbit is an ellipse."),
    F("What shape is the path of a thrown ball?", "parabola", ["ellipse", "hyperbola", "circle"], "A thrown ball follows a parabola."),
    F("Which Greek mathematician wrote the great work on conic sections?", "Apollonius", ["Euclid", "Archimedes", "Pythagoras"], "Apollonius wrote the great work on conics."),
    F("Which conic has two separate branches?", "hyperbola", ["parabola", "ellipse", "circle"], "A hyperbola has two separate branches."),
    F("Which astronomer showed orbits are ellipses?", "Johannes Kepler", ["Galileo", "Copernicus", "Tycho Brahe"], "Johannes Kepler showed orbits are ellipses."),
  ]),
  T('modular-arithmetic', 'Modular Arithmetic', [
    F("What is modular arithmetic often called?", "clock arithmetic", ["fast arithmetic", "mental math", "long division"], "Modular arithmetic is called clock arithmetic."),
    F("On a 12-hour clock, what is 10 + 5?", "3", ["15", "5", "1"], "On a 12-hour clock, 10 + 5 is 3."),
    F("What is 17 mod 5?", "2", ["3", "1", "0"], "The remainder of 17 divided by 5 is 2."),
    F("Who introduced modern modular notation in 1801?", "Carl Friedrich Gauss", ["Euler", "Fermat", "Newton"], "Carl Friedrich Gauss introduced modern modular notation in 1801."),
    F("Which secret code system relies on modular arithmetic?", "RSA encryption", ["Morse code", "Braille", "semaphore"], "RSA encryption relies on modular arithmetic."),
    F("Gauss wrote his 1801 number theory book at what age?", "24", ["14", "40", "60"], "Carl Friedrich Gauss was 24 when his number theory book Disquisitiones Arithmeticae was published in 1801."),
  ]),
];
