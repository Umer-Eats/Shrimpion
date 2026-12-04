import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('math', 'pascal'),
  T('herons-formula', "Heron's Formula", [
    F("What does Heron's formula find?", "a triangle's area", ["a circle's area", "a cube's volume", "an angle"], "Heron's formula finds a triangle's area."),
    F("What do you need to know to use Heron's formula?", "the three sides", ["one angle", "the height", "the radius"], "To use Heron’s formula for a triangle’s area, you only need the three sides."),
    F("What is half the perimeter called in Heron's formula?", "semiperimeter", ["radius", "median", "altitude"], "Half the perimeter is called semiperimeter in Heron's formula."),
    F("In which ancient city did Heron work?", "Alexandria", ["Athens", "Rome", "Babylon"], "Heron worked in Alexandria."),
    F("Which steam-powered spinning device did Heron describe?", "aeolipile", ["water clock", "orrery", "astrolabe"], "Heron described the aeolipile, a steam engine."),
    F("Which coin machine did Heron invent?", "vending machine", ["cash register", "slot machine", "coin press"], "Heron invented a vending machine for holy water."),
  ]),
  T('evariste-galois', 'Évariste Galois', [
    F("Which country was Galois from?", "France", ["Germany", "Italy", "Switzerland"], "Évariste Galois was from France."),
    F("At what age did Galois die?", "20", ["30", "40", "50"], "Galois died at 20."),
    F("How did Galois die?", "in a duel", ["of illness", "in battle", "in a fall"], "Galois died in a duel."),
    F("Which field of math did Galois help create?", "group theory", ["calculus", "statistics", "geometry"], "Galois helped create group theory."),
    F("Which equations did Galois show have no general formula?", "quintic", ["linear", "quadratic", "cubic"], "Galois showed quintic equations have no general formula."),
    F("What did Galois famously do the night before his duel?", "wrote down his math", ["prayed", "fled", "slept"], "On the night before his duel, Évariste Galois wrote down his math in a letter."),
  ]),
  T('poincare-conjecture', 'The Poincaré Conjecture', [
    F("Which field of math is the Poincaré conjecture in?", "topology", ["algebra", "statistics", "arithmetic"], "The Poincaré conjecture is in topology."),
    F("Who proved the Poincaré conjecture?", "Grigori Perelman", ["Andrew Wiles", "Terence Tao", "John Nash"], "Grigori Perelman proved the Poincaré conjecture."),
    F("Which prize did Perelman turn down in 2006?", "Fields Medal", ["Nobel Prize", "Abel Prize", "Wolf Prize"], "Grigori Perelman turned down the Fields Medal in 2006 after proving the Poincaré conjecture."),
    F("How much prize money did Perelman refuse?", "one million dollars", ["ten dollars", "one thousand dollars", "a billion dollars"], "Perelman refused one million dollars."),
    F("What shape does the conjecture concern?", "sphere", ["cube", "torus", "cone"], "The conjecture concerns the sphere."),
    F("Which Millennium Problem is the only one solved?", "Poincaré conjecture", ["Riemann hypothesis", "P vs NP", "Hodge conjecture"], "The Poincaré conjecture is the only one of the seven Millennium Prize Problems that has been solved."),
  ]),
  T('antikythera', 'The Antikythera Mechanism', [
    F("What is the Antikythera mechanism often called?", "the first computer", ["the first clock", "the first engine", "the first robot"], "The Antikythera Mechanism is often called the first computer."),
    F("Where was the Antikythera mechanism found?", "a shipwreck", ["a temple", "a tomb", "a cave"], "The Antikythera Mechanism was found in a shipwreck."),
    F("Which country's island gave the mechanism its name?", "Greece", ["Italy", "Turkey", "Cyprus"], "Antikythera is an island of Greece."),
    F("What did the mechanism predict?", "eclipses", ["earthquakes", "tides", "weather"], "The Antikythera Mechanism predicted eclipses."),
    F("What are the mechanism's parts made of?", "bronze gears", ["wooden pegs", "glass lenses", "iron rods"], "The Antikythera Mechanism is made of bronze gears."),
    F("Which games did the mechanism track the timing of?", "Olympic Games", ["Roman games", "Pythian only", "Gladiator games"], "The Antikythera Mechanism tracked the timing of the Olympic Games."),
  ]),
  T('catenary', 'The Catenary', [
    F("What shape does a hanging chain make?", "catenary", ["parabola", "circle", "ellipse"], "A hanging chain makes a catenary."),
    F("Which Latin word for chain gave the catenary its name?", "catena", ["corda", "linea", "virga"], "The name comes from Latin catena, chain."),
    F("Which famous arch in St. Louis is a catenary shape?", "Gateway Arch", ["Arc de Triomphe", "Marble Arch", "Delicate Arch"], "The Gateway Arch is a catenary shape."),
    F("Which architect used upside-down catenaries for the Sagrada Família?", "Antoni Gaudí", ["Le Corbusier", "Frank Lloyd Wright", "Zaha Hadid"], "Antoni Gaudí used hanging chain models, upside-down catenaries, to design the Sagrada Família."),
    F("Which famous scientist wrongly thought a hanging chain was a parabola?", "Galileo", ["Newton", "Kepler", "Euler"], "Galileo wrongly thought it was a parabola."),
    F("Which scientist wrote that an arch is a hanging chain upside down?", "Robert Hooke", ["Isaac Newton", "Christopher Wren", "Edmond Halley"], "Robert Hooke said an arch is a hanging chain inverted."),
  ]),
  T('collatz', 'The Collatz Conjecture', [
    F("In the Collatz rule, what do you do to an even number?", "halve it", ["double it", "add one", "square it"], "If the current number in the Collatz sequence is even, halve it."),
    F("In the Collatz rule, what do you do to an odd number?", "triple it and add one", ["halve it", "add two", "subtract one"], "In the Collatz conjecture, for an odd number you triple it and add one."),
    F("Which number does the conjecture say you always reach?", "1", ["0", "2", "10"], "The conjecture says you always reach 1."),
    F("What is the Collatz conjecture also called?", "3n + 1 problem", ["2n problem", "odd-even problem", "ladder problem"], "The Collatz Conjecture is also called the 3n + 1 problem."),
    F("How many steps does 27 take to reach 1?", "111", ["7", "27", "500"], "Starting from 27 takes 111 steps to reach 1."),
    F("Which mathematician said math isn't ready for such problems?", "Paul Erdős", ["Terence Tao", "John Conway", "Kurt Gödel"], "Paul Erdős said math isn't ready for such problems."),
  ]),
];
