import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('math', 'bases'),
  T('math-of-music', 'The Mathematics of Music', [
    F("What ratio of string lengths gives an octave?", "2 to 1", ["3 to 2", "4 to 3", "5 to 4"], "An octave comes from a ratio of 2 to 1."),
    F("Which Greek thinker linked music to number ratios?", "Pythagoras", ["Euclid", "Plato", "Archimedes"], "Pythagoras linked music to ratios."),
    F("What ratio gives a perfect fifth?", "3 to 2", ["2 to 1", "5 to 3", "9 to 8"], "A perfect fifth is 3 to 2."),
    F("How many semitones are in an octave?", "12", ["7", "8", "10"], "An octave has 12 semitones."),
    F("What tuning splits the octave into equal steps?", "equal temperament", ["just tuning", "mean tone", "Pythagorean"], "In music, splitting the octave into equal steps is called equal temperament."),
    F("What frequency is the tuning note A above middle C?", "440 Hz", ["220 Hz", "261 Hz", "512 Hz"], "The tuning note A is 440 Hz."),
  ]),
  T('fourier', 'Joseph Fourier', [
    F("Which country was Joseph Fourier from?", "France", ["Germany", "Italy", "Belgium"], "Joseph Fourier was from France."),
    F("What can any wave be broken into, as Fourier showed?", "sine waves", ["squares", "triangles", "circles"], "Any wave can be broken into sine waves."),
    F("What did Fourier study that led to his series?", "heat flow", ["planets", "sound only", "light"], "Joseph Fourier studied heat flow."),
    F("Which effect did Fourier first describe in the 1820s?", "greenhouse effect", ["Doppler effect", "butterfly effect", "photoelectric"], "Joseph Fourier first described the greenhouse effect."),
    F("Whose expedition to Egypt did Fourier join?", "Napoleon", ["Nelson", "Caesar", "Alexander"], "Joseph Fourier joined Napoleon's expedition."),
    F("Which modern technology uses Fourier transforms?", "MP3 compression", ["steam engines", "pencils", "bicycles"], "MP3 compression uses Joseph Fourier transforms."),
  ]),
  T('hilberts-problems', "Hilbert's 23 Problems", [
    F("How many problems did Hilbert list in 1900?", "23", ["7", "10", "100"], "David Hilbert’s famous list of mathematical problems from 1900 contains 23 entries."),
    F("In which city did Hilbert present his problems?", "Paris", ["Berlin", "Vienna", "London"], "Hilbert's 23 Problems presented them in Paris."),
    F("Which of Hilbert's problems is still unsolved and famous?", "Riemann hypothesis", ["Fermat's theorem", "four color", "Poincaré"], "The Riemann hypothesis, one of Hilbert’s 23 problems, remains unsolved."),
    F("Who showed Hilbert's dream of complete math was impossible?", "Kurt Gödel", ["Alan Turing", "Emmy Noether", "John von Neumann"], "Kurt Gödel showed it was impossible."),
    F("Which German city was Hilbert's home university?", "Göttingen", ["Munich", "Heidelberg", "Bonn"], "Hilbert worked at Göttingen."),
    F("What is engraved on Hilbert's tombstone?", "We must know", ["Eureka", "QED", "I think"], "Hilbert's 23 Problems says We must know, we will know."),
  ]),
  T('decimals-stevin', 'Decimals and Simon Stevin', [
    F("Which country was Simon Stevin from?", "Flanders", ["Italy", "Spain", "Scotland"], "Simon Stevin was from Flanders."),
    F("Which kind of fractions did Stevin popularize in 1585?", "decimal fractions", ["unit fractions", "Roman fractions", "mixed numbers"], "In 1585, Simon Stevin published a booklet that popularized decimal fractions."),
    F("What was Stevin's 1585 booklet called?", "De Thiende", ["Elements", "Principia", "Algebra"], "Simon Stevin’s 1585 booklet about decimal fractions was called De Thiende, or The Tenth."),
    F("What does 0.5 equal as a fraction?", "one half", ["one fifth", "five", "one tenth"], "The decimal 0.5 is one half."),
    F("Which Scottish mathematician popularized the decimal point?", "John Napier", ["Isaac Newton", "Colin Maclaurin", "James Gregory"], "John Napier popularized the decimal point."),
    F("What land-sailing vehicle did Stevin build?", "a sail wagon", ["a submarine", "a balloon", "a glider"], "Stevin built a sail wagon for the prince."),
  ]),
  T('spirals', 'Spirals', [
    F("Which sea creature's shell is a famous spiral?", "nautilus", ["oyster", "clam", "starfish"], "The nautilus shell is a famous spiral."),
    F("Which spiral grows by the golden ratio?", "golden spiral", ["Archimedean spiral", "flat spiral", "Fermat's spiral"], "The golden spiral grows by the golden ratio."),
    F("Which spiral has evenly spaced turns, like a coiled rope?", "Archimedean spiral", ["golden spiral", "log spiral", "helix"], "The Archimedean spiral has even turns."),
    F("Which mathematician wanted a log spiral on his tombstone?", "Jacob Bernoulli", ["Leonhard Euler", "Archimedes", "Fibonacci"], "Jacob Bernoulli wanted it on his tombstone."),
    F("What did the stonemason carve on Bernoulli's grave by mistake?", "an Archimedean spiral", ["a circle", "a golden spiral", "a star"], "The mason carved an Archimedean spiral."),
    F("Which flower shows spiral seed patterns?", "sunflower", ["rose", "tulip", "daisy"], "The sunflower shows spiral patterns."),
  ]),
  T('square-numbers', 'Square Numbers', [
    F("What is 7 squared?", "49", ["14", "42", "56"], "Seven squared is 49."),
    F("What is the square root of 144?", "12", ["11", "14", "72"], "The square root of 144 is 12."),
    F("What do you get by adding odd numbers starting from 1?", "square numbers", ["primes", "cubes", "evens"], "Adding consecutive odd numbers starting with 1 produces square numbers."),
    F("What is a number that is both a square and a cube, after 1?", "64", ["16", "27", "100"], "The number 64 is the first positive integer after 1 that is both a perfect square and a perfect cube."),
    F("Which square number is the first that has three digits?", "100", ["81", "121", "99"], "The first three-digit square is 100."),
    F("Who proved every number is a sum of four squares?", "Joseph-Louis Lagrange", ["Euler", "Fermat", "Gauss"], "Joseph-Louis Lagrange proved in 1770 that every whole number is a sum of four squares."),
  ]),
];
