import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('math', 'solids'),
  T('compound-interest', 'Compound Interest', [
    F("What is interest earned on interest called?", "compound interest", ["simple interest", "flat interest", "tax"], "Interest on interest is compound interest."),
    F("What is the rule for how long money takes to double?", "Rule of 72", ["Rule of 10", "Rule of 100", "Rule of 3"], "The Rule of 72 estimates doubling time."),
    F("At 6% a year, about how many years to double your money?", "12", ["6", "20", "72"], "At 6% a year, money doubles in about 12 years."),
    F("Which constant, about 2.718, arises from continuous compounding?", "Euler's number", ["pi", "golden ratio", "Planck's constant"], "Continuous compounding at a unit annual rate yields Euler's number, approximately 2.718."),
    F("Who discovered e while studying compound interest?", "Jacob Bernoulli", ["Isaac Newton", "Euclid", "John Napier"], "Jacob Bernoulli found e from compound interest."),
    F("Who is said to have called compound interest the eighth wonder?", "Albert Einstein", ["Isaac Newton", "Warren Buffett", "Ben Franklin"], "The quote is often credited to Albert Einstein."),
  ]),
  T('leibniz', 'Gottfried Leibniz', [
    F("Which country was Gottfried Leibniz from?", "Germany", ["France", "England", "Italy"], "Gottfried Leibniz was from Germany."),
    F("Which branch of math did Leibniz invent alongside Newton?", "calculus", ["algebra", "geometry", "statistics"], "Gottfried Leibniz invented calculus alongside Newton."),
    F("Which number system using only 0 and 1 did Leibniz study?", "binary", ["decimal", "Roman", "base 12"], "Gottfried Leibniz studied binary notation, which represents numbers using only the digits 0 and 1."),
    F("Which Latin word inspired Leibniz's integral sign?", "summa", ["totus", "integer", "numerus"], "Gottfried Leibniz’s long S stands for summa, meaning sum."),
    F("What did Leibniz build that could multiply?", "a calculator", ["a telescope", "a clock", "a printing press"], "Gottfried Leibniz built a calculator that could multiply."),
    F("Which ancient Chinese book did Leibniz link to binary?", "I Ching", ["Tao Te Ching", "Analects", "Art of War"], "Gottfried Leibniz linked binary to the I Ching."),
  ]),
  T('hilberts-hotel', "Hilbert's Hotel", [
    F("How many rooms does Hilbert's Hotel have?", "infinitely many", ["100", "a million", "none"], "Hilbert's Hotel has infinitely many rooms."),
    F("Can a full Hilbert's Hotel fit a new guest?", "yes", ["no", "only on Sundays", "only one"], "The answer for Hilbert’s Hotel is yes, it can fit a new guest even when every room is occupied."),
    F("To fit one new guest, where does each guest move?", "the next room", ["the lobby", "room one", "the roof"], "Each guest moves to the next room, freeing room 1."),
    F("Which mathematician invented the hotel puzzle?", "David Hilbert", ["Georg Cantor", "Kurt Gödel", "Bertrand Russell"], "David Hilbert invented the Hilbert's Hotel puzzle."),
    F("Who developed the math of infinite sets the hotel shows?", "Georg Cantor", ["Euclid", "Euler", "Gauss"], "Georg Cantor developed the math of infinite sets the Hilbert's Hotel shows."),
    F("Where does each guest go to fit infinitely many newcomers?", "double their room number", ["room one", "the lobby", "the roof"], "Each guest moves to double their room number."),
  ]),
  T('quipu', 'The Quipu', [
    F("What is a quipu made of?", "knotted strings", ["clay tablets", "carved wood", "beads"], "A quipu is made of knotted strings."),
    F("Which empire used the quipu?", "Inca", ["Aztec", "Maya", "Olmec"], "The Inca used the quipu."),
    F("What did the quipu mostly record?", "numbers", ["songs", "maps", "pictures"], "The quipu mostly recorded numbers."),
    F("Which number base did quipus use?", "base 10", ["base 2", "base 12", "base 60"], "Quipus used base 10."),
    F("What were the quipu keepers called?", "quipucamayocs", ["scribes", "priests", "amautas"], "The quipu keepers were called quipucamayocs."),
    F("Which material were most quipus made from?", "cotton", ["silk", "gold", "leather"], "Most quipus were made from cotton or wool."),
  ]),
  T('koch-snowflake', 'The Koch Snowflake', [
    F("What kind of shape is the Koch snowflake?", "fractal", ["circle", "cube", "pyramid"], "The Koch snowflake is a fractal."),
    F("Which shape does the Koch snowflake start from?", "triangle", ["square", "circle", "hexagon"], "The Koch Snowflake starts from a triangle."),
    F("How long is the Koch snowflake's edge?", "infinitely long", ["one meter", "zero", "pi"], "The Koch Snowflake’s edge is infinitely long."),
    F("Is the Koch snowflake's area finite?", "yes", ["no", "it's zero", "it changes"], "The Koch Snowflake’s area stays finite, so yes."),
    F("Which Swedish mathematician described the snowflake?", "Helge von Koch", ["Benoit Mandelbrot", "Niels Abel", "Sophus Lie"], "Helge von Koch described it in 1904."),
    F("Who coined the word fractal?", "Benoit Mandelbrot", ["Helge von Koch", "Gaston Julia", "Georg Cantor"], "Benoit Mandelbrot coined the word fractal."),
  ]),
  T('pigeonhole', 'The Pigeonhole Principle', [
    F("If 10 pigeons share 9 holes, what must happen?", "one hole holds two", ["one flies away", "nothing", "all fit"], "If 10 pigeons share 9 holes, at least one hole holds two or more pigeons."),
    F("Who first stated the principle, as the drawer principle?", "Peter Dirichlet", ["Leonhard Euler", "Euclid", "Pierre de Fermat"], "Peter Dirichlet stated the pigeonhole principle as the drawer principle."),
    F("In a group of 367 people, what must two people share?", "a birthday", ["a name", "an age", "a height"], "In 367 people, two share a birthday."),
    F("How many socks guarantee a pair from two colors?", "three", ["two", "four", "ten"], "Pulling three socks guarantees a pair."),
    F("What is the principle called in German?", "Schubfachprinzip", ["Taubenprinzip", "Lochprinzip", "Kastenregel"], "The principle is called Schubfachprinzip in German."),
    F("Do two Londoners have the same number of hairs?", "certainly", ["never", "rarely", "unknown"], "With millions of Londoners, certainly two share a hair count."),
  ]),
];
