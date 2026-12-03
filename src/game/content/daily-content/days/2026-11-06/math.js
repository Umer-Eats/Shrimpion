import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('math', 'lovelace'),
  T('binomial-theorem', 'The Binomial Theorem', [
    F("The binomial theorem expands powers of expressions with how many terms?", "two", ["one", "three", "four"], "A binomial is an expression with two terms, like a + b."),
    F("What does (a + b)² expand to?", "a² + 2ab + b²", ["a² + b²", "2a + 2b", "a² + ab + b²"], "The square (a + b)² expands to a² + 2ab + b²."),
    F("Which triangle of numbers gives the binomial coefficients?", "Pascal's triangle", ["Sierpiński triangle", "Penrose triangle", "Reuleaux triangle"], "Pascal's triangle gives the binomial coefficients."),
    F("Who generalized the binomial theorem to fractional powers?", "Isaac Newton", ["Blaise Pascal", "Euler", "Fermat"], "Isaac Newton generalized the binomial theorem to fractional powers."),
    F("Which Persian mathematician knew the binomial coefficients around 1100?", "Omar Khayyam", ["Al-Khwarizmi", "Avicenna", "Al-Biruni"], "Omar Khayyam knew the binomial coefficients around 1100."),
    F("Which Chinese mathematician's triangle of 1303 predates Pascal's?", "Zhu Shijie", ["Liu Hui", "Qin Jiushao", "Yang Hui"], "Zhu Shijie published the triangle in 1303."),
  ]),
  T('brahmagupta', 'Brahmagupta', [
    F("From which country was Brahmagupta?", "India", ["Persia", "China", "Greece"], "Brahmagupta was a mathematician from India."),
    F("Which number did Brahmagupta give rules for as a number in its own right?", "zero", ["pi", "one", "infinity"], "Brahmagupta gave the first rules for zero as a number."),
    F("In which century did Brahmagupta write his great work?", "7th century", ["1st century", "12th century", "15th century"], "Brahmagupta wrote his great work in the 7th century."),
    F("What kind of numbers did Brahmagupta call debts?", "negative numbers", ["fractions", "primes", "decimals"], "Brahmagupta called negative numbers debts and positive ones fortunes."),
    F("Brahmagupta's formula finds the area of which shapes drawn inside a circle?", "quadrilaterals", ["triangles", "hexagons", "ellipses"], "Brahmagupta’s formula finds the area of quadrilaterals inscribed in a circle."),
    F("What is the name of his 628 treatise?", "Brāhmasphuṭasiddhānta", ["Aryabhatiya", "Lilavati", "Siddhanta Shiromani"], "Brahmagupta’s 628 treatise is the Brāhmasphuṭasiddhānta."),
  ]),
  T('chaos-theory', 'Chaos Theory', [
    F("What effect describes a butterfly's wings causing a distant storm?", "butterfly effect", ["domino effect", "ripple effect", "snowball effect"], "The butterfly effect describes small changes having huge results."),
    F("Who discovered chaos while modeling weather in 1961?", "Edward Lorenz", ["Benoit Mandelbrot", "Henri Poincaré", "John Nash"], "Edward Lorenz discovered chaos while modeling weather in 1961."),
    F("What tiny change did Lorenz make that changed his weather forecast?", "rounding a number", ["adding wind", "changing the date", "a new computer"], "By rounding a number from six digits to three, he changed the whole forecast."),
    F("What shape is the famous Lorenz attractor?", "butterfly wings", ["a spiral", "a circle", "a square"], "The Lorenz attractor looks like butterfly wings."),
    F("Which simple swinging device can behave chaotically?", "double pendulum", ["single pendulum", "spring", "seesaw"], "A double pendulum swings in a chaotic, unpredictable way."),
    F("Which French mathematician glimpsed chaos in the three-body problem in 1890?", "Henri Poincaré", ["Joseph Lagrange", "Pierre Laplace", "Joseph Fourier"], "French mathematician Henri Poincaré glimpsed chaotic behavior in the three-body problem in his work published in 1890."),
  ]),
  T('hindu-arabic-numerals', 'Hindu-Arabic Numerals', [
    F("Where did our 0–9 number system first develop?", "India", ["Arabia", "Rome", "Egypt"], "Our 0–9 number system first developed in India."),
    F("What base does the Hindu-Arabic system use?", "base 10", ["base 2", "base 12", "base 60"], "The Hindu-Arabic system uses base 10."),
    F("What key idea lets a digit's value depend on its position?", "place value", ["prime value", "face value", "base value"], "With place value, the same digit can mean 5, 50 or 500."),
    F("Which Italian popularized these numerals in Europe in 1202?", "Fibonacci", ["Galileo", "Pacioli", "Cardano"], "Fibonacci popularized the numerals in his 1202 book Liber Abaci."),
    F("Why did some European cities ban the new numerals at first?", "easy to forge", ["too hard", "religious reasons", "too foreign"], "Some European cities initially restricted Hindu-Arabic numerals as easy to forge because, for instance, a written 0 could be altered into a 6."),
    F("Which pope is said to have helped bring the numerals to Europe around 1000?", "Sylvester II", ["Gregory I", "Urban II", "Innocent III"], "Pope Sylvester II, a scholar, helped spread them around 1000."),
  ]),
  T('knot-theory', 'Knot Theory', [
    F("What does knot theory study?", "mathematical knots", ["sailing knots", "string art", "rope strength"], "Knot theory studies mathematical knots, closed loops in space."),
    F("What is the simplest knot, a plain loop, called?", "unknot", ["trefoil", "figure eight", "bowline"], "The simplest knot, a plain loop, is the unknot."),
    F("What is the simplest true knot, with three crossings, called?", "trefoil", ["figure eight", "unknot", "granny"], "The simplest true knot, with three crossings, is called trefoil."),
    F("Which physicist thought atoms were knots in the ether?", "Lord Kelvin", ["Niels Bohr", "Max Planck", "Michael Faraday"], "Lord Kelvin proposed that atoms were knots in the ether."),
    F("Which molecule in cells can get tangled into knots?", "DNA", ["water", "salt", "glucose"], "Enzymes untangle knots in DNA."),
    F("Which knot invariant did Vaughan Jones discover in 1984?", "Jones polynomial", ["Alexander polynomial", "Conway number", "Kelvin index"], "Vaughan Jones discovered the Jones polynomial in 1984."),
  ]),
  T('goldbach', "Goldbach's Conjecture", [
    F("Goldbach's conjecture says every even number over 2 is the sum of what?", "two primes", ["two squares", "three primes", "two odds"], "The Goldbach's Conjecture says every even number over 2 is the sum of two primes."),
    F("Has Goldbach's conjecture been proved?", "not yet", ["yes, in 1900", "yes, by Euler", "disproved"], "The Goldbach's Conjecture has not yet been proved."),
    F("To whom did Goldbach write about it in 1742?", "Euler", ["Gauss", "Newton", "Fermat"], "Goldbach wrote to Euler about it in 1742."),
    F("What is 10 written as a sum of two primes?", "3 + 7", ["2 + 8", "1 + 9", "4 + 6"], "Goldbach’s conjecture can be illustrated by writing 10 as the sum of two primes, 3 + 7."),
    F("Which publisher offered a million dollars for a proof in 2000?", "Faber and Faber", ["Penguin", "Random House", "HarperCollins"], "In 2000, publisher Faber and Faber offered a million dollars for a proof of Goldbach’s conjecture to promote a novel."),
    F("Which weaker version was proved by Harald Helfgott in 2013?", "ternary Goldbach", ["strong Goldbach", "binary Goldbach", "twin Goldbach"], "Harald Helfgott proved the ternary Goldbach Goldbach's Conjecture in 2013."),
  ]),
];
