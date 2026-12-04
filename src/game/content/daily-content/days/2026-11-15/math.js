import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('math', 'averages'),
  T('standard-deviation', 'Standard Deviation', [
    F("What does standard deviation measure?", "spread of data", ["the average", "the largest value", "the total"], "Standard deviation measures the spread of data."),
    F("Which Greek letter stands for standard deviation?", "sigma", ["pi", "delta", "alpha"], "The Greek letter sigma is often used to represent a population’s standard deviation."),
    F("Which curve has most data within one standard deviation?", "bell curve", ["flat line", "spiral", "zigzag"], "In a bell curve, about 68% lie within one."),
    F("Who coined the term standard deviation in 1894?", "Karl Pearson", ["Carl Gauss", "Francis Galton", "Florence Nightingale"], "Karl Pearson coined the term standard deviation in 1894."),
    F("What is the square of the standard deviation called?", "variance", ["median", "mode", "range"], "The square of the standard deviation is called the variance."),
    F("What business method aims for very few defects, named after sigma?", "Six Sigma", ["Lean", "Kaizen", "Agile"], "The business method Six Sigma takes its name from the statistical symbol sigma and aims to reduce defects."),
  ]),
  T('kovalevskaya', 'Sofia Kovalevskaya', [
    F("Which country was Sofia Kovalevskaya from?", "Russia", ["Poland", "Sweden", "Germany"], "Sofia Kovalevskaya was from Russia."),
    F("What was she the first woman in Europe to earn in math?", "a doctorate", ["a medal", "a bridge", "a ship"], "Sofia Kovalevskaya was the first woman to earn a doctorate in mathematics in Europe."),
    F("In which Swedish city was she a professor?", "Stockholm", ["Uppsala", "Gothenburg", "Malmö"], "Sofia Kovalevskaya was a professor in Stockholm."),
    F("What did Kovalevskaya see on her childhood bedroom walls?", "calculus notes", ["maps", "paintings", "wallpaper only"], "Sofia Kovalevskaya’s walls were papered with calculus notes."),
    F("Which French prize did she win in 1888?", "Prix Bordin", ["Nobel Prize", "Abel Prize", "Fields Medal"], "In 1888, the French Academy of Sciences awarded Sofia Kovalevskaya the Prix Bordin."),
    F("What spinning object did her prize-winning work describe?", "a spinning top", ["a planet", "a wheel", "a coin"], "Sofia Kovalevskaya described a spinning top."),
  ]),
  T('russells-paradox', "Russell's Paradox", [
    F("Which British thinker found Russell's paradox?", "Bertrand Russell", ["Alfred Whitehead", "Isaac Newton", "Alan Turing"], "British philosopher Bertrand Russell identified the set-theory contradiction now known as Russell’s paradox."),
    F("What does the paradox concern?", "sets", ["triangles", "prime numbers", "fractions"], "The Russell's Paradox concerns sets."),
    F("Who shaves the barber who shaves all who don't shave themselves?", "no consistent answer", ["the barber", "his wife", "a friend"], "Russell’s paradox shows that there is no consistent answer to whether the set of all sets that exclude themselves contains itself."),
    F("In which year did Russell find the paradox?", "1901", ["1801", "1951", "1999"], "Russell found it in 1901."),
    F("Whose book on logic did the paradox upset?", "Gottlob Frege", ["Georg Cantor", "Euclid", "Leibniz"], "The Russell's Paradox upset Gottlob Frege's work."),
    F("Which huge book did Russell write with Whitehead?", "Principia Mathematica", ["Elements", "Principia", "Ars Magna"], "The Russell's Paradox wrote Principia Mathematica, a huge book with Whitehead."),
  ]),
  T('equals-sign', 'The Equals Sign', [
    F("Who invented the equals sign?", "Robert Recorde", ["Isaac Newton", "René Descartes", "Euclid"], "Robert Recorde invented the equals sign."),
    F("In which year was the equals sign introduced?", "1557", ["1057", "1757", "1857"], "Robert Recorde introduced the equals sign in 1557."),
    F("Why did Recorde choose two parallel lines?", "nothing is more equal", ["they looked nice", "for speed", "by accident"], "Robert Recorde said nothing is more equal than two parallels."),
    F("Which country was Robert Recorde from?", "Wales", ["Scotland", "Ireland", "France"], "Robert Recorde was from Wales."),
    F("How long were Recorde's first equals signs?", "very long", ["very short", "dotted", "curved"], "Robert Recorde’s first signs were very long."),
    F("What does the symbol ≠ mean?", "not equal", ["about equal", "greater", "less"], "The symbol ≠ means not equal."),
  ]),
  T('map-projections', 'Map Projections', [
    F("What does a map projection do?", "flatten the globe", ["measure height", "show weather", "find north"], "A projection helps flatten the globe."),
    F("Which famous projection makes Greenland look huge?", "Mercator", ["Robinson", "Peters", "Winkel"], "The Mercator projection makes Greenland look huge."),
    F("What was the Mercator map designed for?", "sea navigation", ["tourism", "schools", "war"], "Map Projections was designed for sea navigation."),
    F("Which country was Gerardus Mercator from?", "Flanders", ["Italy", "Spain", "Portugal"], "Gerardus Mercator was from Flanders."),
    F("Which projection shows true area sizes?", "Gall-Peters", ["Mercator", "Polar", "Gnomonic"], "Gall-Peters shows true areas."),
    F("Which mathematician proved no flat map can be perfect?", "Carl Gauss", ["Euler", "Newton", "Leibniz"], "Carl Gauss proved no flat map can be perfect."),
  ]),
  T('fermats-little', "Fermat's Little Theorem", [
    F("Which country was Pierre de Fermat from?", "France", ["Italy", "Spain", "Germany"], "Pierre de Fermat was from France."),
    F("What was Fermat's day job?", "lawyer", ["doctor", "soldier", "banker"], "Fermat worked as a lawyer."),
    F("Which kind of numbers is the little theorem about?", "primes", ["fractions", "negatives", "decimals"], "The Fermat's Little Theorem is about primes."),
    F("What is 2 to the 7th, minus 2, divisible by?", "7", ["3", "5", "9"], "Since 2^p − 2 is divisible by p, 126 is divisible by 7."),
    F("Which modern technology uses Fermat's little theorem?", "encryption", ["engines", "cameras", "paint"], "Some public-key encryption methods use modular arithmetic results related to Fermat’s little theorem."),
    F("Which mathematician first published a proof of it?", "Leonhard Euler", ["Gauss", "Newton", "Pascal"], "Leonhard Euler published an early proof of Fermat’s little theorem."),
  ]),
];
