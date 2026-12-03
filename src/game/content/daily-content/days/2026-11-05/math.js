import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('math', 'goldenratio'),
  T('imaginary-numbers', 'Imaginary Numbers', [
    F("What is the square root of −1 called?", "imaginary unit", ["real unit", "zero", "natural unit"], "The square root of −1 is called the imaginary unit."),
    F("What is i squared?", "negative one", ["zero", "ten", "i"], "By definition, i squared equals negative one."),
    F("What is a number with a real and an imaginary part called?", "complex number", ["irrational number", "prime number", "transcendental number"], "A complex number has a real part and an imaginary part."),
    F("Who coined the term imaginary, meaning it as an insult?", "René Descartes", ["Isaac Newton", "Euler", "Gauss"], "René Descartes coined the term imaginary, meaning it dismissively."),
    F("Which Italian first used imaginary numbers to solve cubics in 1545?", "Gerolamo Cardano", ["Niccolò Tartaglia", "Rafael Bombelli", "Fibonacci"], "Italian mathematician Gerolamo Cardano used imaginary numbers in his discussion of cubic equations in Ars Magna in 1545."),
    F("Which letter do electrical engineers use instead, to avoid confusion with current?", "j", ["k", "z", "q"], "Engineers write j, since i already stands for electric current."),
  ]),
  T('descartes', 'René Descartes', [
    F("What is Descartes's famous phrase, I think, therefore I am, in Latin?", "Cogito, ergo sum", ["Veni, vidi, vici", "Carpe diem", "Ad astra"], "Descartes wrote Cogito, ergo sum: I think, therefore I am."),
    F("Which coordinate system is named after Descartes?", "Cartesian", ["polar", "spherical", "Euclidean"], "The Cartesian coordinate system is named after René Descartes."),
    F("What nationality was Descartes?", "French", ["Dutch", "Swiss", "Italian"], "René Descartes was a French philosopher and mathematician."),
    F("Which insect on his ceiling is said to have inspired coordinates?", "a fly", ["a spider", "a bee", "a moth"], "Legend says watching a fly on the ceiling inspired his coordinates."),
    F("For which queen did Descartes move to Stockholm?", "Christina of Sweden", ["Elizabeth I", "Catherine the Great", "Anne of Austria"], "Descartes moved to Stockholm to tutor Queen Christina of Sweden."),
    F("What early-morning duty may have hastened Descartes's death in 1650?", "5 a.m. lessons", ["night watch", "cold baths", "mass at dawn"], "Giving Sweden’s Queen Christina 5 a.m. lessons during the winter may have contributed to René Descartes’s death in 1650."),
  ]),
  T('game-theory', 'Game Theory', [
    F("What does game theory study?", "strategic decisions", ["board game history", "video games", "sports rules"], "Game theory studies strategic decisions between players."),
    F("Which famous game shows why two people might not cooperate?", "prisoner's dilemma", ["Monty Hall problem", "tragedy of the commons", "hawk-dove game"], "The prisoner's dilemma shows why two people might not cooperate."),
    F("Which mathematician, subject of A Beautiful Mind, won a Nobel for game theory?", "John Nash", ["John von Neumann", "Alan Turing", "Kurt Gödel"], "John Nash won the 1994 Nobel in economics for game theory."),
    F("What is a game where one player's gain is another's loss called?", "zero-sum", ["fixed-sum", "positive-sum", "equal-sum"], "In a zero-sum game, one player's gain is another's loss."),
    F("Which mathematician co-wrote the 1944 book founding game theory?", "John von Neumann", ["John Nash", "Claude Shannon", "Norbert Wiener"], "John von Neumann co-wrote Theory of Games and Economic Behavior in 1944."),
    F("Which simple strategy won Robert Axelrod's 1980 tournaments?", "tit for tat", ["always cheat", "always cooperate", "random"], "The strategy tit for tat won both of Robert Axelrod’s computer tournaments reported in 1980."),
  ]),
  T('rhind-papyrus', 'The Rhind Papyrus', [
    F("Which ancient civilization made the Rhind Papyrus?", "Egypt", ["Babylon", "Greece", "China"], "The Rhind Papyrus comes from ancient Egypt."),
    F("What subject is the Rhind Papyrus about?", "math", ["medicine", "poetry", "law"], "The Rhind Papyrus is a collection of math problems."),
    F("Which museum holds most of the Rhind Papyrus?", "British Museum", ["Louvre", "Egyptian Museum", "Met Museum"], "Most of the Rhind Papyrus is in the British Museum."),
    F("Which scribe copied the papyrus around 1550 BC?", "Ahmes", ["Imhotep", "Thoth", "Ptahhotep"], "The scribe Ahmes copied the mathematical text known as the Rhind Papyrus around 1550 BC."),
    F("What kind of fractions did Egyptians mostly use?", "unit fractions", ["decimals", "percentages", "mixed fractions"], "Egyptians wrote fractions as sums of unit fractions, like 1/2 + 1/4."),
    F("Who bought the papyrus in Luxor in 1858?", "Alexander Rhind", ["Howard Carter", "Flinders Petrie", "Henry Salt"], "The Scottish lawyer Alexander Rhind bought the Rhind Papyrus in Luxor in 1858."),
  ]),
  T('topology', 'Topology', [
    F("In topology, a coffee mug is the same as which object?", "a donut", ["a ball", "a cube", "a spoon"], "In topology, a coffee mug and a donut are the same shape, each with one hole."),
    F("Topology is nicknamed what kind of geometry?", "rubber-sheet geometry", ["soft geometry", "elastic algebra", "stretch math"], "Topology is nicknamed rubber-sheet geometry, since stretching doesn't change it."),
    F("What is the topologist's word for a donut shape?", "torus", ["sphere", "cylinder", "cone"], "A donut shape is called a torus."),
    F("Which famous conjecture about 3D shapes did Grigori Perelman prove?", "Poincaré conjecture", ["Riemann hypothesis", "Goldbach conjecture", "Hodge conjecture"], "Grigori Perelman proved the Poincaré conjecture in 2003."),
    F("What prize money did Perelman refuse for his proof?", "one million dollars", ["ten thousand dollars", "one billion dollars", "no money was offered"], "Perelman refused one million dollars from the Clay Institute."),
    F("Which one-sided bottle can't exist in 3D without crossing itself?", "Klein bottle", ["Möbius flask", "Euler jar", "Gauss jug"], "A Klein bottle has no inside or outside."),
  ]),
  T('mersenne-primes', 'Mersenne Primes', [
    F("A Mersenne prime is one less than a power of which number?", "2", ["3", "10", "e"], "A Mersenne prime has the form 2 to the n, minus one."),
    F("Which French monk studied these primes in the 1600s?", "Marin Mersenne", ["Blaise Pascal", "Pierre de Fermat", "René Descartes"], "Marin Mersenne, a French monk, studied these Mersenne Primes."),
    F("What is the smallest Mersenne prime?", "3", ["1", "2", "7"], "The smallest Mersenne prime is 3, which is 2² − 1."),
    F("What kind of record are big Mersenne primes usually?", "largest known primes", ["fastest primes", "oldest primes", "even primes"], "Most of the largest known primes are Mersenne primes."),
    F("Which volunteer computing project hunts for them?", "GIMPS", ["SETI@home", "Folding@home", "BOINC Primes"], "The GIMPS project has found many record Mersenne primes."),
    F("In the project name GIMPS, what does the I stand for?", "Internet", ["Integer", "Infinite", "Index"], "GIMPS stands for Great Internet Mersenne Prime Search."),
  ]),
];
