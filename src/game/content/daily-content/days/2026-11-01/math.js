import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('math', 'euler'),
  T('squaring-circle', 'Squaring the Circle', [
    F("Which two tools are allowed in classical Greek geometric constructions?", "compass and straightedge", ["ruler and protractor", "compass and protractor", "string and pins"], "Classical Greek constructions allow only a compass and straightedge."),
    F("Squaring the circle means building a square with the same what as a given circle?", "area", ["perimeter", "diagonal", "radius"], "Squaring the circle means constructing a square with the same area as a given circle."),
    F("Which classical problem asks you to split any angle into three equal parts?", "angle trisection", ["doubling the cube", "squaring the circle", "angle bisection"], "The problem of angle trisection asks for splitting any angle into three equal parts using only the classical tools."),
    F("Doubling the cube is also named after which island's oracle?", "Delos", ["Delphi", "Rhodes", "Crete"], "Doubling the cube is called the Delian problem, after an oracle on Delos that demanded a doubled altar."),
    F("Who proved in 1882 that pi is transcendental, making circle-squaring impossible?", "Ferdinand von Lindemann", ["Felix Klein", "David Hilbert", "Georg Cantor"], "Ferdinand von Lindemann proved in 1882 that pi is transcendental, so the circle cannot be squared."),
    F("Which French mathematician proved in 1837 that a general angle cannot be trisected?", "Pierre Wantzel", ["Évariste Galois", "Joseph Liouville", "Augustin Cauchy"], "Pierre Wantzel proved in 1837 that a general angle cannot be trisected and a cube cannot be doubled with these tools."),
  ]),
  T('quadratic-formula', 'The Quadratic Formula', [
    F("What is the highest power of the unknown in a quadratic equation?", "x squared", ["x cubed", "x to the fourth", "x to the first"], "In a quadratic equation, the highest power of the unknown is x squared."),
    F("In the quadratic formula, what is −b ± √(b² − 4ac) divided by?", "2a", ["a", "4a", "2b"], "The quadratic formula is x = (−b ± √(b² − 4ac)) ÷ 2a."),
    F("What is the expression b² − 4ac called?", "discriminant", ["determinant", "coefficient", "derivative"], "The expression b² − 4ac is called the discriminant."),
    F("How many real solutions does a quadratic with a negative discriminant have?", "zero", ["one", "two", "infinitely many"], "A quadratic with a negative discriminant has zero real solutions."),
    F("Which technique is used to derive the quadratic formula?", "completing the square", ["factoring by grouping", "synthetic division", "long division"], "The quadratic formula can be derived by completing the square."),
    F("Which Indian mathematician gave an early general rule for solving quadratics in 628?", "Brahmagupta", ["Aryabhata", "Bhaskara II", "Mahavira"], "Brahmagupta gave an early general rule for solving quadratic equations in 628."),
  ]),
  T('archimedes', 'Archimedes', [
    F("What did Archimedes supposedly shout after a discovery in his bath?", "Eureka", ["Bravo", "Alleluia", "Euoi"], "Archimedes supposedly ran through the streets shouting Eureka after a discovery in his bath."),
    F("On which island was Archimedes' home city of Syracuse?", "Sicily", ["Crete", "Sardinia", "Rhodes"], "Archimedes lived in Syracuse on the island of Sicily."),
    F("Which water-lifting device named after Archimedes turns a helix inside a tube?", "screw", ["wheel", "pump", "siphon"], "The Archimedes screw lifts water by turning a helix inside a tube."),
    F("Which pair of shapes did Archimedes want carved on his tomb?", "sphere and cylinder", ["circle and square", "cone and pyramid", "triangle and circle"], "Archimedes asked for a sphere and cylinder on his tomb, celebrating his proof about their volumes."),
    F("Which Roman general's army captured Syracuse when Archimedes was killed in 212 BC?", "Marcellus", ["Scipio", "Fabius", "Pompey"], "Archimedes was killed in 212 BC when the Roman army of Marcellus captured Syracuse."),
    F("What is a reused parchment, like the prayer book that hid Archimedes' Method, called?", "palimpsest", ["codex", "scroll", "incunable"], "Archimedes' Method was found beneath a medieval prayer book, a reused parchment called a palimpsest."),
  ]),
  T('monty-hall', 'The Monty Hall Problem', [
    F("How many doors does the Monty Hall problem start with?", "three", ["two", "four", "five"], "The Monty Hall problem starts with three doors, one hiding a car."),
    F("After the host reveals a goat, what should you do to improve your chances?", "switch", ["stick", "flip a coin", "pick again at random"], "Your best move in the Monty Hall problem is to switch doors."),
    F("What is the chance of winning the car if you switch?", "two-thirds", ["one-half", "one-third", "three-quarters"], "Switching wins the car with a probability of two-thirds."),
    F("Which game show, hosted by Monty Hall, inspired the puzzle?", "Let's Make a Deal", ["The Price Is Right", "Deal or No Deal", "Wheel of Fortune"], "The Monty Hall puzzle takes its name from the host of the game show Let's Make a Deal."),
    F("Whose 1990 magazine answer to the puzzle drew thousands of angry letters?", "Marilyn vos Savant", ["Martin Gardner", "Ann Landers", "Abigail Van Buren"], "Marilyn vos Savant's 1990 Parade column on the problem drew thousands of letters insisting she was wrong."),
    F("Which famous mathematician reportedly doubted the answer until he saw a simulation?", "Paul Erdős", ["John Nash", "Richard Feynman", "Kurt Gödel"], "Even Paul Erdős reportedly refused to accept the answer until he saw a computer simulation."),
  ]),
  T('abacus', 'The Abacus', [
    F("What do you slide along rods to count on an abacus?", "beads", ["pegs", "tiles", "cards"], "An abacus counts by sliding beads along rods."),
    F("What is the Japanese abacus called?", "soroban", ["suanpan", "schoty", "kendama"], "The Japanese abacus is called the soroban."),
    F("What is the Chinese abacus, with two beads above the bar and five below, called?", "suanpan", ["soroban", "schoty", "quipu"], "The Chinese abacus, the suanpan, traditionally has two beads above the bar and five below."),
    F("Which country's abacus, the schoty, has rows of ten beads and no dividing bar?", "Russia", ["Japan", "Turkey", "Poland"], "Russia's abacus, the schoty, has rows of ten beads and no dividing bar."),
    F("What is the skill of calculating at speed with an imagined abacus called?", "anzan", ["juku", "zazen", "kaizen"], "Skilled students practice anzan, calculating at high speed with an imagined abacus."),
    F("What is the marble counting board found on a Greek island in 1846 called?", "Salamis Tablet", ["Ishango Bone", "Rhind Tablet", "Delos Board"], "The Salamis Tablet, a marble counting board found in 1846, is the oldest counting board known to survive."),
  ]),
  T('magic-squares', 'Magic Squares', [
    F("In a magic square, every row, column and main diagonal has the same what?", "sum", ["product", "difference", "average"], "In a magic square, every row, column and main diagonal adds up to the same sum."),
    F("What is the magic constant of the 3×3 square made from 1 to 9?", "15", ["12", "18", "45"], "The 3×3 magic square made from 1 to 9 has a magic constant of 15."),
    F("Which ancient Chinese magic square appeared on a turtle's shell in legend?", "Lo Shu", ["Ba Gua", "Tai Ji", "Yin Yang"], "Legend says the Lo Shu square appeared on the shell of a turtle rising from the Luo River."),
    F("Which Albrecht Dürer engraving contains a 4×4 magic square?", "Melencolia I", ["Saint Jerome in His Study", "Knight, Death and the Devil", "Adam and Eve"], "Albrecht Dürer's engraving Melencolia I contains a 4×4 magic square."),
    F("Which year can be read in the bottom row of Dürer's magic square?", "1514", ["1471", "1500", "1528"], "The middle cells of the bottom row of Dürer's square read 15 and 14, giving the year 1514."),
    F("Which Barcelona church has a magic square that sums to 33 on its Passion façade?", "Sagrada Família", ["Barcelona Cathedral", "Santa Maria del Mar", "Montserrat Abbey"], "The Passion façade of the Sagrada Família has a magic square summing to 33, the age Jesus is traditionally said to have died."),
  ]),
];
