import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('math', 'algebra'),
  T('law-large-numbers', 'The Law of Large Numbers', [
    F("What does the law of large numbers say happens with more trials?", "results near the average", ["results get random", "results grow", "results vanish"], "With more trials, results near the average."),
    F("If you flip a fair coin many times, about what share will be heads?", "half", ["a quarter", "all", "none"], "About half the flips will be heads."),
    F("Who first proved the law of large numbers?", "Jacob Bernoulli", ["Blaise Pascal", "Isaac Newton", "Carl Gauss"], "Jacob Bernoulli gave the first proof of a form of the law of large numbers."),
    F("What is the mistaken belief that a coin is due for heads called?", "gambler's fallacy", ["lucky streak", "hot hand", "coin rule"], "The mistaken belief that a coin is due for heads is called gambler's fallacy."),
    F("Which business relies on the law to set prices?", "insurance", ["bakeries", "barbers", "florists"], "The insurance industry uses the law of large numbers to estimate average losses across many policies."),
    F("Which 1913 Monte Carlo roulette event shows the fallacy?", "black 26 times", ["red 50 times", "zero 10 times", "green 5 times"], "In 1913 the ball landed on black 26 times in a row."),
  ]),
  T('laplace', 'Pierre-Simon Laplace', [
    F("Which country was Laplace from?", "France", ["Germany", "Italy", "England"], "Pierre-Simon Laplace was from France."),
    F("What was Laplace sometimes called?", "the French Newton", ["the Prince of Math", "the Father of Algebra", "the Wizard"], "Pierre-Simon Laplace was called the French Newton."),
    F("Which emperor did Laplace once serve as a minister?", "Napoleon", ["Louis XIV", "Charlemagne", "Louis XVI"], "Pierre-Simon Laplace briefly served Napoleon."),
    F("What did Laplace tell Napoleon he didn't need in his theory?", "God", ["gravity", "math", "the Sun"], "Pierre-Simon Laplace said he had no need of God in his theory."),
    F("What all-knowing being did Laplace imagine?", "Laplace's demon", ["Maxwell's demon", "Zeno's turtle", "Newton's apple"], "Pierre-Simon Laplace imagined Laplace's demon."),
    F("Which huge book on the solar system did Laplace write?", "Celestial Mechanics", ["Principia", "Elements", "Almagest"], "Pierre-Simon Laplace wrote Celestial Mechanics."),
  ]),
  T('millennium-prizes', 'The Millennium Prize Problems', [
    F("How many Millennium Prize Problems are there?", "seven", ["three", "ten", "twenty-three"], "There are seven Millennium Prize Problems."),
    F("Which institute set the problems in 2000?", "Clay Institute", ["MIT", "Fields Institute", "Royal Society"], "The Clay Institute set the Millennium Prize Problems in 2000."),
    F("How many have been solved?", "one", ["none", "three", "all"], "Only one of the Millennium Prize Problems has been solved."),
    F("Which problem was solved by Grigori Perelman?", "Poincaré conjecture", ["P vs NP", "Riemann hypothesis", "Hodge conjecture"], "Perelman solved the Poincaré conjecture."),
    F("What did Perelman do with the prize money?", "turned it down", ["donated it", "spent it", "lost it"], "Grigori Perelman solved the Poincaré conjecture but turned it down when offered the Millennium Prize money."),
    F("Which problem is about fluid flow equations?", "Navier-Stokes", ["Yang-Mills", "Birch-Swinnerton-Dyer", "Hodge"], "Navier-Stokes is about fluid flow."),
  ]),
  T('negative-numbers', 'Negative Numbers', [
    F("What is negative 3 plus 5?", "2", ["-8", "8", "3"], "Negative 3 plus 5 equals 2."),
    F("What is a negative times a negative?", "a positive", ["a negative", "zero", "undefined"], "A negative times a negative gives a positive."),
    F("Which ancient people used red rods for positives and black for negatives?", "Chinese", ["Greeks", "Romans", "Egyptians"], "The ancient Chinese used colored rods."),
    F("Which Indian mathematician gave rules for negatives in 628 AD?", "Brahmagupta", ["Aryabhata", "Bhaskara", "Ramanujan"], "In 628 AD, Indian mathematician Brahmagupta set out rules for arithmetic with negative numbers."),
    F("What did Brahmagupta call negative numbers?", "debts", ["shadows", "ghosts", "holes"], "Brahmagupta called them debts."),
    F("What are negative numbers called in temperature?", "below zero", ["minus heat", "frost points", "cold degrees"], "Temperatures below zero use negative numbers."),
  ]),
  T('archimedean-solids', 'Archimedean Solids', [
    F("How many Archimedean solids are there?", "13", ["5", "7", "20"], "There are 13 Archimedean solids."),
    F("Which classic ball is like a truncated icosahedron?", "soccer ball", ["tennis ball", "golf ball", "rugby ball"], "A soccer ball is like a truncated icosahedron."),
    F("What shapes make a truncated icosahedron?", "pentagons and hexagons", ["squares only", "triangles only", "circles"], "A truncated icosahedron has faces made of pentagons and hexagons."),
    F("Which carbon molecule has the soccer ball shape?", "buckminsterfullerene", ["graphite", "diamond", "graphene"], "The carbon molecule C60, buckminsterfullerene, has the soccer ball shape of a truncated icosahedron."),
    F("Who rediscovered all 13 solids in 1619?", "Johannes Kepler", ["Euclid", "Leonardo da Vinci", "Galileo"], "In 1619, Johannes Kepler published a description of all 13 Archimedean solids."),
    F("Which solid has 6 squares and 8 triangles?", "cuboctahedron", ["icosahedron", "octahedron", "dodecahedron"], "The cuboctahedron has 6 squares and 8 triangles."),
  ]),
  T('permutations', 'Permutations and Combinations', [
    F("How many ways can you arrange 3 books on a shelf?", "6", ["3", "9", "27"], "Three books can be arranged 6 ways."),
    F("What does 5! mean?", "5 factorial", ["5 shouted", "5 squared", "5 halved"], "The sign 5! means 5 factorial."),
    F("What is 5 × 4 × 3 × 2 × 1?", "120", ["25", "60", "720"], "The product 5 × 4 × 3 × 2 × 1, called 5 factorial, equals 120."),
    F("Does order matter in a combination?", "order does not matter", ["always", "sometimes", "only for numbers"], "In a combination, order does not matter: rearranging the selected members does not make a different combination."),
    F("Which famous triangle gives combination numbers?", "Pascal's triangle", ["Penrose triangle", "Bermuda triangle", "Sierpinski triangle"], "The entries in Pascal's triangle give combination numbers for choosing items from a group."),
    F("A combination lock really uses which, by math?", "a permutation", ["a combination", "a factorial", "a fraction"], "Since order matters, a lock really uses a permutation."),
  ]),
];
