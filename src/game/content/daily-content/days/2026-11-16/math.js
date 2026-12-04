import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('math', 'units'),
  T('regression-to-mean', 'Regression to the Mean', [
    F("What does regression to the mean say extreme results tend to do?", "move toward average", ["get more extreme", "stay the same", "disappear"], "Regression to the means move toward average say extreme results tend to do."),
    F("Who first described regression to the mean?", "Francis Galton", ["Karl Pearson", "Carl Gauss", "Ronald Fisher"], "Francis Galton described regression to the mean while studying inherited traits such as height."),
    F("What did Galton study when he found it?", "family heights", ["coin flips", "stars", "weather"], "Francis Galton studied family heights across generations."),
    F("Which magazine cover is jokingly said to jinx athletes?", "Sports Illustrated", ["Time", "Vogue", "Rolling Stone"], "The Sports Illustrated jinx is regression at work."),
    F("Very tall parents tend to have children who are...?", "less tall", ["taller", "shorter than average", "the same"], "Very tall parents’ children tend to be less tall."),
    F("Which kind of mistake does ignoring regression cause?", "false cause", ["rounding error", "typo", "unit error"], "Regression to the Mean can lead to a false cause."),
  ]),
  T('cantor', 'Georg Cantor', [
    F("Which country did Georg Cantor work in?", "Germany", ["Russia", "Denmark", "France"], "Georg Cantor worked in Germany."),
    F("What branch of math did Cantor create?", "set theory", ["calculus", "geometry", "algebra"], "Georg Cantor created set theory."),
    F("What did Cantor show about infinities?", "some are bigger", ["all are equal", "none exist", "they are small"], "Georg Cantor showed some are bigger than others."),
    F("Which Hebrew letter did Cantor use for infinite sizes?", "aleph", ["beth", "gimel", "shin"], "Georg Cantor used aleph for infinite sizes."),
    F("Which proof shows real numbers can't be listed?", "diagonal argument", ["pigeonhole proof", "induction", "contradiction table"], "Georg Cantor’s diagonal argument proves that the real numbers cannot all be arranged in a list."),
    F("Which mathematician called Cantor's work a paradise?", "David Hilbert", ["Kurt Gödel", "Henri Poincaré", "Leopold Kronecker"], "David Hilbert described the mathematical world opened up by set theory as Cantor's paradise."),
  ]),
  T('traveling-salesman', 'The Traveling Salesman Problem', [
    F("What does the traveling salesman problem seek?", "the shortest route", ["the cheapest hotel", "the fastest car", "the best map"], "The Traveling Salesman Problem seeks the shortest route through all cities."),
    F("What must the salesman do at the end?", "return home", ["sell everything", "stop anywhere", "fly"], "The salesman must return home."),
    F("Why is the problem hard for many cities?", "too many routes", ["no maps", "no roads", "bad weather"], "For a large instance of the traveling salesman problem, there are too many routes to check by brute force."),
    F("Which delivery industry cares about this problem?", "parcel delivery", ["painting", "baking", "farming"], "Firms in parcel delivery care about short routes."),
    F("Which tiny creatures can solve route puzzles in experiments?", "slime molds", ["ants only", "bees only", "worms"], "In experiments, slime molds can find short routes."),
    F("What kind of answer do most real solvers give?", "a near-best route", ["a random route", "the worst route", "no route"], "Real solvers give a near-best route."),
  ]),
  T('math-symbols', 'Mathematical Symbols', [
    F("What does the sideways-8 symbol stand for?", "infinity", ["zero", "eight", "a loop"], "The sideways-8 symbol ∞ stands for infinity, a notation introduced by John Wallis in 1655."),
    F("Which English mathematician first used ∞ in print?", "John Wallis", ["Isaac Newton", "Leonhard Euler", "René Descartes"], "English mathematician John Wallis introduced the infinity symbol ∞ in print in 1655."),
    F("Who popularized π for the circle constant?", "Leonhard Euler", ["Archimedes", "Euclid", "Gauss"], "Leonhard Euler popularized π as the symbol for the circle constant."),
    F("What does the symbol Σ mean in math?", "sum", ["product","difference","square root"], "The uppercase Greek letter sigma (Σ) means sum when adding a series of terms."),
    F("Which operation does the radical sign √ show?", "square root", ["divide", "times", "minus"], "The symbol √ means square root."),
    F("Which comparison does the arrow-like symbol > show?", "greater than", ["less than", "equal to", "not equal"], "The open side faces the bigger number, so > means greater than."),
  ]),
  T('symmetry', 'Symmetry', [
    F("How many lines of symmetry does a square have?", "4", ["2", "6", "8"], "A square has 4 lines of symmetry."),
    F("How many lines of symmetry does a circle have?", "infinitely many", ["one", "two", "four"], "A circle has infinitely many lines of symmetry."),
    F("What is symmetry where a shape looks the same after turning called?", "rotational", ["reflective", "sliding", "mirror"], "Turning symmetry is rotational."),
    F("Which kind of symmetry does a butterfly have?", "bilateral", ["radial", "rotational", "none"], "A butterfly has bilateral symmetry."),
    F("Which kind of symmetry does a starfish have?", "radial", ["bilateral", "none", "spiral"], "A starfish has radial symmetry."),
    F("Which Moorish palace shows all 17 wallpaper symmetry groups?", "the Alhambra", ["Versailles", "Taj Mahal", "Topkapı"], "Tilework in the Alhambra is said to show all 17."),
  ]),
  T('amicable-numbers', 'Amicable Numbers', [
    F("Which pair is the smallest pair of amicable numbers?", "220 and 284", ["6 and 28", "12 and 24", "100 and 200"], "The smallest pair is 220 and 284."),
    F("The proper divisors of 220 add up to what?", "284", ["220", "200", "300"], "The divisors of 220 add up to 284."),
    F("What is a number whose divisors add to itself called?", "perfect", ["amicable", "prime", "square"], "A number whose divisors add to itself is called perfect."),
    F("Which is the smallest perfect number?", "6", ["1", "12", "28"], "The smallest perfect number is 6."),
    F("Which ancient Greek school studied amicable numbers?", "Pythagoreans", ["Stoics", "Epicureans", "Sophists"], "The ancient Greek Pythagoreans are traditionally associated with the study of amicable numbers."),
    F("Which 16-year-old found the pair 1184 and 1210 in 1866?", "Nicolò Paganini", ["Carl Gauss", "Évariste Galois", "Blaise Pascal"], "In 1866, the 16-year-old Nicolò Paganini found the amicable pair 1184 and 1210."),
  ]),
];
