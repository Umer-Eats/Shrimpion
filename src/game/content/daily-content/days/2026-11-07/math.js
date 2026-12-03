import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('math', 'infinity'),
  T('bayes-theorem', "Bayes' Theorem", [
    F("What does Bayes' theorem help update?", "probabilities", ["angles", "areas", "speeds"], "Bayes' theorem updates probabilities with new evidence."),
    F("Who was Thomas Bayes?", "an English minister", ["a French king", "a German doctor", "an Italian painter"], "Thomas Bayes was an English minister and mathematician."),
    F("Who published Bayes' work after his death in 1763?", "Richard Price", ["Isaac Newton", "Pierre Laplace", "Adam Smith"], "Thomas Bayes's friend Richard Price presented Bayes's work on probability for publication in 1763 after Bayes died."),
    F("Which French mathematician developed Bayes' idea further?", "Pierre-Simon Laplace", ["René Descartes", "Blaise Pascal", "Joseph Fourier"], "Pierre-Simon Laplace developed the idea further."),
    F("Which everyday tech uses Bayes' theorem to sort email?", "spam filters", ["calculators", "printers", "keyboards"], "Many spam filters use Bayes' theorem."),
    F("What is the starting belief in Bayes' theorem called?", "the prior", ["the posterior", "the mean", "the median"], "Your starting belief is the prior, updated into the posterior."),
  ]),
  T('aryabhata', 'Aryabhata', [
    F("From which country was Aryabhata?", "India", ["China", "Persia", "Egypt"], "Aryabhata was a mathematician from India."),
    F("In which century did Aryabhata live?", "5th century", ["1st century", "10th century", "15th century"], "Aryabhata lived in the 5th century."),
    F("What did Aryabhata say explained the daily motion of stars?", "Earth spins", ["stars move", "the Sun moves", "the sky turns"], "Aryabhata said Earth spins on its axis."),
    F("What was India's first satellite named after him in 1975?", "Aryabhata", ["Chandrayaan", "Mangalyaan", "Bhaskara"], "India launched its first satellite in 1975 and named it Aryabhata after the Indian mathematician and astronomer."),
    F("What value did Aryabhata give for pi?", "3.1416", ["3", "3.14159265", "22"], "Aryabhata gave pi as about 3.1416."),
    F("What is Aryabhata's great book called?", "Aryabhatiya", ["Lilavati", "Bijaganita", "Sulba Sutras"], "Aryabhata’s great book is the Aryabhatiya."),
  ]),
  T('prisoners-dilemma', "The Prisoner's Dilemma", [
    F("Which field of math studies strategy like the prisoner's dilemma?", "game theory", ["number theory", "geometry", "calculus"], "The field of game theory studies strategy like the prisoner's dilemma."),
    F("In the dilemma, what are the two prisoners each tempted to do?", "betray", ["escape", "confess together", "stay silent"], "Each prisoner is tempted to betray the other."),
    F("Which strategy of copying your rival's last move won a famous tournament?", "tit for tat", ["always betray", "always cooperate", "random"], "The strategy tit for tat won Robert Axelrod’s iterated prisoner’s dilemma tournament by cooperating first, then copying the other player’s previous move."),
    F("Who organized the famous 1980 computer tournament?", "Robert Axelrod", ["John Nash", "John von Neumann", "Alan Turing"], "Robert Axelrod organized the 1980 tournament."),
    F("Which mathematician from A Beautiful Mind studied such games?", "John Nash", ["Alan Turing", "Kurt Gödel", "Paul Erdős"], "John Nash, of A Beautiful Mind, studied such games."),
    F("At which think tank was the prisoner's dilemma first studied in 1950?", "RAND Corporation", ["MIT", "Bell Labs", "Princeton"], "The dilemma was first studied at the RAND Corporation in 1950."),
  ]),
  T('slide-rule', 'The Slide Rule', [
    F("What did a slide rule help people do?", "calculate", ["draw", "measure only", "write"], "A slide rule helped people calculate quickly."),
    F("Which kind of math made the slide rule possible?", "logarithms", ["fractions", "geometry", "algebra"], "The slide rule works using logarithms."),
    F("Who invented the slide rule around 1620?", "William Oughtred", ["John Napier", "Isaac Newton", "Henry Briggs"], "William Oughtred invented the slide rule around 1620."),
    F("What replaced slide rules in the 1970s?", "pocket calculators", ["computers", "abacuses", "phones"], "In the 1970s, pocket calculators replaced slide rules."),
    F("Which space missions carried slide rules as backups?", "Apollo", ["Mercury only", "Shuttle", "Voyager"], "Apollo astronauts carried slide rules as backups."),
    F("What is the sliding middle strip of a slide rule called?", "the slide", ["the cursor", "the stock", "the scale"], "The middle strip, the slide, moves between the fixed stock."),
  ]),
  T('non-euclidean', 'Non-Euclidean Geometry', [
    F("Which Greek's geometry does non-Euclidean geometry break from?", "Euclid", ["Pythagoras", "Archimedes", "Thales"], "Non-euclidean geometry departs from the system laid down by Euclid, such as by changing the parallel postulate."),
    F("Which of Euclid's postulates does it change?", "the parallel postulate", ["the first", "the circle postulate", "the angle postulate"], "Non-Euclidean Geometry changes the parallel postulate."),
    F("On which surface do triangles have angles adding to more than 180°?", "a sphere", ["a plane", "a cube", "a cylinder"], "On a sphere, triangle angles add to more than 180°."),
    F("Which Russian mathematician published hyperbolic geometry in 1829?", "Nikolai Lobachevsky", ["Andrey Markov", "Pafnuty Chebyshev", "Sofia Kovalevskaya"], "Nikolai Lobachevsky published hyperbolic Non-Euclidean Geometry in 1829."),
    F("Which Hungarian also discovered it, while his father warned him off?", "János Bolyai", ["Paul Erdős", "Farkas Bolyai", "John von Neumann"], "The Hungarian mathematician János Bolyai independently developed non-Euclidean geometry despite his father's warning to give up the problem."),
    F("Which theory of Einstein's uses curved space?", "general relativity", ["special relativity", "quantum theory", "string theory"], "Einstein's general relativity describes gravity as curved spacetime."),
  ]),
  T('triangular-numbers', 'Triangular Numbers', [
    F("What are 1, 3, 6, 10, 15 called?", "triangular numbers", ["square numbers", "prime numbers", "cube numbers"], "The numbers 1, 3, 6, 10, 15 are triangular numbers."),
    F("What is the next triangular number after 10?", "15", ["12", "14", "16"], "After 10, the next triangular number is 15."),
    F("What is the 100th triangular number, the sum of 1 to 100?", "5050", ["5000", "10,000", "4950"], "The 100th triangular number, the sum of 1 to 100 is 5050."),
    F("Which young mathematician famously added 1 to 100 in seconds?", "Carl Friedrich Gauss", ["Leonhard Euler", "Isaac Newton", "Blaise Pascal"], "Young Carl Friedrich Gauss added 1 to 100 in seconds."),
    F("Which bowling setup has 10 pins in a triangle?", "tenpin bowling", ["skittles", "bocce", "croquet"], "In tenpin bowling, 10 pins form a triangle."),
    F("Gauss proved every number is the sum of at most how many triangular numbers?", "three", ["two", "four", "five"], "Gauss proved every number is a sum of at most three triangular numbers."),
  ]),
];
