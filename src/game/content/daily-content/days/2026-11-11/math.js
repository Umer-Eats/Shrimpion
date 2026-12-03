import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('math', 'hypatia'),
  T('euler-polyhedron', "Euler's Polyhedron Formula", [
    F("What does Euler's polyhedron formula relate?", "faces, edges, vertices", ["sides and angles", "area and volume", "radius and height"], "Euler's polyhedron formula relates faces, edges, vertices."),
    F("What is V − E + F for any convex polyhedron?", "2", ["0", "1", "3"], "For any convex polyhedron, V − E + F equals 2."),
    F("How many vertices does a cube have?", "8", ["6", "12", "4"], "A cube has 8 vertices."),
    F("How many edges does a cube have?", "12", ["6", "8", "10"], "A cube has 12 edges."),
    F("Which Swiss mathematician gave the formula?", "Leonhard Euler", ["Johann Bernoulli", "Jakob Steiner", "Euclid"], "Leonhard Euler gave the Euler's Polyhedron Formula."),
    F("Which French thinker noted the formula about a century earlier?", "René Descartes", ["Pascal", "Fermat", "Lagrange"], "René Descartes noted the Euler's Polyhedron Formula first."),
  ]),
  T('cardano', 'Gerolamo Cardano', [
    F("Which country was Cardano from?", "Italy", ["France", "Spain", "Greece"], "Gerolamo Cardano was from Italy."),
    F("Which kind of equation did Cardano publish a solution for?", "cubic", ["linear", "quadratic", "quartic only"], "Gerolamo Cardano published the cubic solution."),
    F("Whose secret cubic method did Cardano publish?", "Tartaglia", ["Fibonacci", "Bombelli", "Ferrari"], "Gerolamo Cardano published Tartaglia's secret method."),
    F("What was Cardano's other profession?", "doctor", ["lawyer", "priest", "sailor"], "Cardano was also a doctor."),
    F("Which mechanical joint is named after Cardano?", "Cardan shaft", ["ball joint", "hinge", "piston"], "The mechanical joint known as a Cardan shaft takes its name from Gerolamo Cardano."),
    F("Which subject did Cardano write an early book on, from gambling?", "probability", ["algebra", "geometry", "calculus"], "Gerolamo Cardano wrote an early book on probability."),
  ]),
  T('p-vs-np', 'P versus NP', [
    F("Which field is P versus NP from?", "computer science", ["biology", "chemistry", "geology"], "P versus NP is from computer science."),
    F("P vs NP asks if easy-to-check problems are also easy to...?", "solve", ["state", "draw", "name"], "P versus NP asks if easy-to-check problems are also easy to solve."),
    F("How much is the prize for solving P vs NP?", "one million dollars", ["ten dollars", "a billion dollars", "nothing"], "Solving P vs NP would win the Clay Institute's one million dollars."),
    F("Which puzzle is an example of an NP problem?", "Sudoku", ["tic-tac-toe", "counting", "adding"], "Solving Sudoku is an example of an NP problem."),
    F("Who first formally stated the problem in 1971?", "Stephen Cook", ["Alan Turing", "John Nash", "Donald Knuth"], "Stephen Cook formally posed the P versus NP question in his 1971 paper about computational complexity."),
    F("What would break if P = NP?", "most encryption", ["the internet", "calculators", "time"], "If P = NP, most encryption could break."),
  ]),
  T('ishango-bone', 'The Ishango Bone', [
    F("What is the Ishango bone?", "an ancient tally stick", ["a dinosaur bone", "a weapon", "a flute"], "The Ishango bone is an ancient tally stick."),
    F("In which modern country was the Ishango bone found?", "DR Congo", ["Egypt", "Kenya", "South Africa"], "The Ishango Bone was found in DR Congo."),
    F("About how old is the Ishango bone?", "20,000 years", ["2,000 years", "200 years", "2 million years"], "The Ishango bone is about 20,000 years old."),
    F("What is carved on the Ishango bone?", "notches", ["pictures", "letters", "maps"], "Rows of notches are carved on the bone."),
    F("Which kind of numbers do some think the notches show?", "primes", ["fractions", "negatives", "decimals"], "Some think the notches show primes."),
    F("Which animal's bone is it?", "baboon", ["mammoth", "lion", "horse"], "The Ishango Bone is a baboon's leg bone."),
  ]),
  T('cycloid', 'The Cycloid', [
    F("A point on the rim of what traces a cycloid?", "a rolling wheel", ["a falling stone", "a spinning top", "a swinging pendulum"], "A point on the rim of a rolling wheel traces a cycloid."),
    F("What is the fastest slide between two points called?", "brachistochrone", ["tautochrone", "catenary", "parabola"], "The fastest slide between two points is called brachistochrone."),
    F("What shape is the brachistochrone curve?", "cycloid", ["straight line", "circle", "parabola"], "The fastest curve is a cycloid."),
    F("What was the cycloid nicknamed due to arguments over it?", "Helen of Geometers", ["Apple of Discord", "Queen of Curves", "Devil's Curve"], "The Cycloid was called the Helen of Geometers."),
    F("Which Dutch scientist used the cycloid for a better pendulum clock?", "Christiaan Huygens", ["Antonie van Leeuwenhoek", "Simon Stevin", "Willem Blaeu"], "Christiaan Huygens used the cycloid to improve his pendulum clock."),
    F("Which mathematician posed the brachistochrone challenge in 1696?", "Johann Bernoulli", ["Isaac Newton", "Leibniz", "Euler"], "In 1696, Johann Bernoulli posed the brachistochrone challenge about the fastest path between two points under gravity."),
  ]),
  T('benfords-law', "Benford's Law", [
    F("Which first digit is most common in real-life data?", "1", ["5", "9", "0"], "In real data, 1 is the most common first digit."),
    F("About how often does 1 lead in Benford's law?", "30 percent", ["11 percent", "50 percent", "90 percent"], "The digit 1 leads about 30 percent of the time."),
    F("Who is Benford's law named after?", "Frank Benford", ["Simon Newcomb", "Carl Gauss", "John Benford"], "Benford's law is named after Frank Benford."),
    F("Who noticed the pattern first, from worn log tables?", "Simon Newcomb", ["Frank Benford", "John Napier", "Henry Briggs"], "Simon Newcomb first published the observation behind Benford’s law after noticing that the earlier pages of logarithm tables were more worn."),
    F("What do investigators use Benford's law to catch?", "fraud", ["speeding", "theft", "spies"], "Investigators use it to catch fraud."),
    F("Which digit is least common first?", "9", ["1", "5", "7"], "The digit 9 is least common first."),
  ]),
];
