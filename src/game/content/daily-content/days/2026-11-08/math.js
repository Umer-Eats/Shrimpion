import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('math', 'fermat'),
  T('normal-distribution', 'The Normal Distribution', [
    F("What shape is the normal distribution curve?", "bell", ["square", "spiral", "triangle"], "The normal distribution is a bell curve."),
    F("Where is the peak of a normal curve?", "at the mean", ["at the edges", "at zero", "at the end"], "A normal curve peaks at the mean."),
    F("About what share of data falls within one standard deviation of the mean?", "68 percent", ["50 percent", "95 percent", "99 percent"], "About 68 percent falls within one standard deviation."),
    F("Which German mathematician is the curve also named after?", "Gauss", ["Euler", "Leibniz", "Riemann"], "The curve is named after Carl Friedrich Gauss."),
    F("Which board with falling balls shows the bell curve?", "Galton board", ["pinball", "abacus", "Plinko only"], "A Galton board shows balls forming a bell curve."),
    F("What is the 68–95–99.7 rule also called?", "empirical rule", ["golden rule", "Pareto rule", "rule of thumb"], "The empirical rule for normal distributions says roughly 68%, 95%, and 99.7% of values fall within one, two, and three standard deviations of the mean."),
  ]),
  T('omar-khayyam', 'Omar Khayyam', [
    F("From which country was Omar Khayyam?", "Persia", ["Egypt", "India", "Greece"], "Omar Khayyam was from Persia."),
    F("Besides math, what was Khayyam famous for writing?", "poetry", ["plays", "novels", "songs"], "Omar Khayyam is also famous for poetry."),
    F("What is Khayyam's famous book of poems called?", "Rubaiyat", ["Shahnameh", "Masnavi", "Divan"], "Omar Khayyam's famous book of poems is called the Rubaiyat."),
    F("Which kind of equations did Khayyam solve with geometry?", "cubic equations", ["linear equations", "differential equations", "quadratic only"], "Omar Khayyam solved cubic equations with geometry."),
    F("Which calendar did Khayyam help reform?", "Persian calendar", ["Julian calendar", "Chinese calendar", "Mayan calendar"], "Omar Khayyam helped reform the Persian calendar."),
    F("Who translated the Rubaiyat into English in 1859?", "Edward FitzGerald", ["Richard Burton", "Lord Byron", "Alfred Tennyson"], "Edward FitzGerald translated the Rubaiyat in 1859."),
  ]),
  T('godel-incompleteness', "Gödel's Incompleteness Theorems", [
    F("Who proved the incompleteness theorems?", "Kurt Gödel", ["Alan Turing", "David Hilbert", "Bertrand Russell"], "Kurt Gödel proved the incompleteness theorems, which revealed limits to what formal arithmetic can prove."),
    F("In which year were the theorems published?", "1931", ["1901", "1951", "1971"], "The paper in which Kurt Gödel published his two incompleteness theorems appeared in 1931."),
    F("According to Gödel's incompleteness results, some true arithmetic statements cannot be what within the relevant formal system?", "proved", ["written","counted","read"], "Kurt Gödel's incompleteness results show that every consistent, effectively axiomatized formal system strong enough for arithmetic has some true arithmetic statements that cannot be proved within that system."),
    F("Which famous mathematician's program did Gödel's work upset?", "David Hilbert", ["Euclid", "Newton", "Gauss"], "Kurt Gödel's incompleteness theorems challenged the program of David Hilbert to put mathematics on a complete and provably consistent footing."),
    F("With which famous friend did Gödel walk at Princeton?", "Albert Einstein", ["John Nash", "Alan Turing", "Richard Feynman"], "Kurt Gödel and his friend Albert Einstein took regular walks together at Princeton."),
    F("Which famous book links Gödel, Escher and Bach?", "Gödel, Escher, Bach", ["The Emperor's New Mind", "A Brief History of Time", "Flatland"], "Douglas Hofstadter's book Gödel, Escher, Bach explores common patterns in the mathematician's logic, the artist's images, and the composer's music."),
  ]),
  T('napiers-bones', "Napier's Bones", [
    F("What were Napier's bones used for?", "multiplication", ["measuring", "music", "medicine"], "Napier's bones helped with multiplication."),
    F("Which country was John Napier from?", "Scotland", ["England", "Ireland", "Wales"], "John Napier was from Scotland."),
    F("What mathematical tool did Napier invent?", "logarithms", ["calculus", "decimals", "algebra"], "Napier invented logarithms."),
    F("What were the best sets of Napier's bones made from?", "ivory", ["wood only", "steel", "glass"], "The best sets were made of ivory, giving the name bones."),
    F("Which punctuation mark did Napier help make popular in numbers?", "decimal point", ["comma", "colon", "slash"], "Napier helped popularize the decimal point."),
    F("What was Napier rumored to be, by locals?", "a sorcerer", ["a king", "a pirate", "a monk"], "Locals rumored Napier was a sorcerer with a black rooster."),
  ]),
  T('penrose-tiling', 'Penrose Tiling', [
    F("Who discovered Penrose tiling?", "Roger Penrose", ["Lionel Penrose", "M. C. Escher", "Benoit Mandelbrot"], "Roger Penrose discovered the Penrose Tiling."),
    F("Does a Penrose tiling ever repeat?", "never", ["always", "every ten tiles", "once"], "A Penrose tiling never repeats."),
    F("Which two shapes are in one Penrose set?", "kites and darts", ["squares and circles", "hexagons", "stars only"], "One Penrose set uses kites and darts."),
    F("Which number appears often in Penrose tiling?", "golden ratio", ["pi", "e", "zero"], "The golden ratio appears often in Penrose tiling."),
    F("Which materials, found in 1982, have Penrose-like patterns?", "quasicrystals", ["diamonds", "salts", "plastics"], "Found in 1982, quasicrystals have Penrose-like patterns."),
    F("Which prize did Roger Penrose win in 2020?", "Nobel Prize in Physics", ["Fields Medal", "Abel Prize", "Turing Award"], "Penrose won the 2020 Nobel Prize in Physics for black hole work."),
  ]),
  T('twin-primes', 'Twin Primes', [
    F("What are prime pairs that differ by 2 called?", "twin primes", ["cousin primes", "double primes", "sexy primes"], "Prime pairs differing by 2 are twin primes."),
    F("Which pair is a twin prime pair?", "11 and 13", ["9 and 11", "13 and 15", "15 and 17"], "The pair 11 and 13 are twin primes."),
    F("Is it known whether there are infinitely many twin primes?", "not yet", ["yes, proven", "no, disproven", "only up to 100"], "Whether there are infinitely many is not yet known."),
    F("Which mathematician made a breakthrough on prime gaps in 2013?", "Yitang Zhang", ["Terence Tao", "Andrew Wiles", "Grigori Perelman"], "Yitang Zhang made a breakthrough on prime gaps in 2013."),
    F("Where did Zhang once work before his breakthrough?", "a Subway shop", ["a bank", "an airline", "a taxi firm"], "Struggling for work, Zhang once worked at a Subway shop."),
    F("What are primes that differ by 4 called?", "cousin primes", ["twin primes", "sexy primes", "kissing primes"], "Twin Primes that differ by 4 are cousin primes."),
  ]),
];
