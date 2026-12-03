import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('math', 'gauss'),
  T('logarithms', 'Logarithms', [
    F("A logarithm answers the question: to what power must a base be raised to give a number. What is the log base 10 of 1,000?", "3", ["2", "10", "100"], "The log base 10 of 1,000 is 3, because ten cubed is 1,000."),
    F("Logarithms turn multiplication into which simpler operation?", "addition", ["subtraction", "division", "squaring"], "Logarithms turn multiplication into addition: log(ab) = log a + log b."),
    F("Which Scottish mathematician published the first table of logarithms in 1614?", "John Napier", ["Henry Briggs", "Isaac Newton", "John Wallis"], "John Napier published the first table of logarithms in 1614."),
    F("Which calculating tool, used until the 1970s, works by sliding logarithmic scales?", "slide rule", ["abacus", "astrolabe", "sector"], "The slide rule multiplies numbers by sliding two logarithmic scales against each other."),
    F("What is the logarithm with base e called?", "natural logarithm", ["common logarithm", "binary logarithm", "prime logarithm"], "The natural logarithm uses the base e, about 2.718."),
    F("Which mathematician introduced base-10 logarithms after visiting Napier?", "Henry Briggs", ["William Oughtred", "Edmund Gunter", "Johannes Kepler"], "Henry Briggs visited Napier in 1615 and introduced base-10 logarithms."),
  ]),
  T('eratosthenes', 'Eratosthenes', [
    F("What did Eratosthenes famously measure around 240 BC?", "Earth's circumference", ["the Moon's distance", "the speed of light", "the Sun's size"], "Around 240 BC, Eratosthenes measured Earth's circumference with remarkable accuracy."),
    F("Which famous library did Eratosthenes run?", "Library of Alexandria", ["Library of Pergamum", "Library of Nineveh", "House of Wisdom"], "Eratosthenes was chief librarian of the Library of Alexandria."),
    F("Which simple algorithm by Eratosthenes finds prime numbers?", "the sieve", ["the ladder", "the wheel", "the net"], "Eratosthenes’ prime-finding method, the sieve, crosses out multiples to leave only primes."),
    F("To measure the Earth, he compared shadows in Alexandria and which southern town?", "Syene", ["Memphis", "Thebes", "Meroë"], "Eratosthenes compared shadows at noon in Alexandria and Syene, today's Aswan."),
    F("Which field did Eratosthenes help found and give its name?", "geography", ["astronomy", "cartography", "geology"], "Eratosthenes coined the word geography and wrote one of the first books on it."),
    F("Which nickname, meaning second-best, did rivals give Eratosthenes?", "Beta", ["Deuteros", "Omega", "Secundus"], "Rivals nicknamed Eratosthenes Beta, the second Greek letter, suggesting he was second-best at everything."),
  ]),
  T('zeno', "Zeno's Paradoxes", [
    F("Which fast Greek hero can never catch a tortoise in Zeno's paradox?", "Achilles", ["Hercules", "Perseus", "Hermes"], "In Zeno's paradox, swift Achilles can never catch a tortoise with a head start."),
    F("Zeno's paradoxes claim to show that what is impossible?", "motion", ["infinity", "zero", "time travel"], "Zeno's paradoxes argue that motion is impossible."),
    F("Which paradox says a flying arrow is motionless at every instant?", "the arrow", ["the stadium", "the millet seed", "the dichotomy"], "In the arrow paradox, a flying arrow is motionless at every single instant."),
    F("Which paradox says you must reach halfway before reaching the end, forever?", "dichotomy", ["arrow", "stadium", "Achilles"], "The dichotomy paradox says you must first cover half the distance, then half the rest, forever."),
    F("Which branch of math resolves the paradoxes by summing infinitely many terms?", "calculus", ["geometry", "topology", "statistics"], "Modern calculus resolves the paradoxes: 1/2 + 1/4 + 1/8 + ... sums to exactly 1."),
    F("Which Greek city was Zeno from?", "Elea", ["Athens", "Miletus", "Samos"], "Zeno came from Elea in southern Italy and defended his teacher Parmenides."),
  ]),
  T('roman-numerals', 'Roman Numerals', [
    F("Which Roman numeral stands for 10?", "X", ["V", "L", "I"], "In Roman numerals, X stands for 10."),
    F("Which Roman numeral stands for 100?", "C", ["M", "D", "L"], "C stands for 100, from the Latin centum."),
    F("How is 4 usually written in Roman numerals?", "IV", ["IIII", "VI", "IIV"], "Four is usually written IV, one less than five."),
    F("Which number was missing entirely from the Roman numeral system?", "zero", ["one", "ten", "one thousand"], "The Roman system had no symbol for zero."),
    F("What is MCMLXXXIV in ordinary numbers?", "1984", ["1964", "1894", "2984"], "MCMLXXXIV means 1984: M, CM, L, XXX and IV."),
    F("On many clock faces, how is four often written instead of IV?", "IIII", ["IIV", "IVV", "VI"], "Many clock faces show four as IIII, a tradition called the watchmaker's four."),
  ]),
  T('tessellations', 'Tessellations', [
    F("What is a pattern of shapes covering a surface with no gaps called?", "tessellation", ["fractal", "mosaic", "spiral"], "A tessellation covers a surface with repeated shapes, leaving no gaps or overlaps."),
    F("Which shape do bees use in their honeycomb?", "hexagon", ["square", "triangle", "octagon"], "Bees build honeycomb from hexagon cells."),
    F("How many regular polygons can tile a flat plane by themselves?", "three", ["two", "four", "six"], "Only three regular polygons tile a plane alone: triangles, squares and hexagons."),
    F("Which Dutch artist was famous for tessellations of birds, fish and lizards?", "M. C. Escher", ["Piet Mondrian", "Rembrandt", "Vermeer"], "M. C. Escher filled his prints with interlocking birds, fish and lizards."),
    F("Which Spanish palace inspired Escher with its tiled patterns?", "Alhambra", ["Escorial", "Alcázar of Seville", "Royal Palace of Madrid"], "Escher's 1936 visit to the Alhambra inspired his tessellations."),
    F("Which mathematician found a pair of shapes that tile the plane but never repeat?", "Roger Penrose", ["John Conway", "Benoit Mandelbrot", "Martin Gardner"], "Roger Penrose found tiles that cover the plane without ever repeating."),
  ]),
  T('konigsberg-bridges', 'The Seven Bridges of Königsberg', [
    F("How many bridges were in the famous Königsberg puzzle?", "seven", ["five", "six", "nine"], "The puzzle asked whether you could cross all seven bridges exactly once."),
    F("Was it possible to cross every bridge exactly once?", "no", ["yes", "only on foot", "only in winter"], "Euler showed that the answer to whether a walk could use each of Königsberg’s seven bridges exactly once was no, helping found graph theory."),
    F("Which branch of math did the Königsberg solution found?", "graph theory", ["set theory", "game theory", "number theory"], "Euler's solution to the Königsberg bridge problem laid the foundations of graph theory, the mathematics of points and connections."),
    F("What is Königsberg called today?", "Kaliningrad", ["Gdańsk", "Riga", "Vilnius"], "Königsberg is today the Russian city of Kaliningrad."),
    F("Which river flows through the city, around its islands?", "Pregel", ["Vistula", "Oder", "Neman"], "The Pregel river divided Königsberg into four land masses joined by bridges."),
    F("A walk using every edge exactly once is named after whom?", "Euler", ["Hamilton", "Gauss", "Kant"], "A path using every edge exactly once is called an Euler path."),
  ]),
];
