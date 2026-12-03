import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('math', 'euclid'),
  T('trigonometry', 'Trigonometry', [
    F("Trigonometry studies the sides and angles of which shape?", "triangles", ["circles", "squares", "spirals"], "Trigonometry studies the relationship between the sides and angles of triangles."),
    F("In a right triangle, sine equals the opposite side divided by which side?", "hypotenuse", ["adjacent", "base", "median"], "In a right triangle, sine is the opposite side over the hypotenuse."),
    F("What memory aid helps students remember sine, cosine and tangent?", "SOH CAH TOA", ["PEMDAS", "FOIL", "BODMAS"], "The memory aid SOH CAH TOA helps recall the three main ratios."),
    F("What is the sine of 90 degrees?", "1", ["0", "0.5", "infinite"], "The sine of 90 degrees is 1."),
    F("Which Greek astronomer made the first known table of chords, an early trig table?", "Hipparchus", ["Ptolemy", "Aristarchus", "Euclid"], "Hipparchus made the first known table of chords in the 2nd century BC."),
    F("The word sine comes from a Latin mistranslation of a Sanskrit word for what?", "bowstring", ["arrow", "shadow", "wave"], "Sine comes from a Latin mistranslation of the Sanskrit jya, bowstring."),
  ]),
  T('al-khwarizmi', 'Al-Khwarizmi', [
    F("Which branch of math gets its name from al-Khwarizmi's book?", "algebra", ["geometry", "calculus", "statistics"], "The word algebra comes from al-jabr, in the title of al-Khwarizmi's book."),
    F("Which word for a step-by-step procedure comes from al-Khwarizmi's name?", "algorithm", ["logarithm", "arithmetic", "formula"], "The word algorithm comes from a Latin form of al-Khwarizmi's name."),
    F("In which city did al-Khwarizmi work at the House of Wisdom?", "Baghdad", ["Cairo", "Damascus", "Córdoba"], "Al-Khwarizmi worked at the House of Wisdom in Baghdad."),
    F("Which number system did his book help spread to Europe?", "Hindu-Arabic numerals", ["Roman numerals", "Greek numerals", "Mayan numerals"], "Al-Khwarizmi’s work helped spread Hindu-Arabic numerals to Europe."),
    F("What does al-jabr mean?", "restoring", ["counting", "balancing", "measuring"], "Al-jabr means restoring, moving terms across an equation."),
    F("Which region, south of the Aral Sea, does his name come from?", "Khwarazm", ["Bactria", "Sogdia", "Persis"], "Al-Khwarizmi’s name means from Khwarazm, a region south of the Aral Sea."),
  ]),
  T('birthday-paradox', 'The Birthday Paradox', [
    F("The birthday paradox is about the chance that two people share what?", "a birthday", ["a name", "a hometown", "a height"], "The paradox asks how likely it is that two people share a birthday."),
    F("How many people are needed for a better than 50 percent chance of a shared birthday?", "23", ["50", "183", "366"], "With just 23 people, the chance of a shared birthday passes 50 percent."),
    F("With 70 people, the chance of a shared birthday is about what?", "99.9 percent", ["50 percent", "70 percent", "85 percent"], "With 70 people, the chance rises to about 99.9 percent."),
    F("Why does the result surprise people?", "pairs add up fast", ["birthdays cluster", "leap years", "rounding errors"], "The Birthday Paradox surprises because pairs add up fast: 23 people make 253 pairs."),
    F("Which kind of computer attack is named after the paradox?", "birthday attack", ["leap attack", "party attack", "calendar attack"], "A birthday attack exploits the paradox to find collisions in hash functions."),
    F("How many people guarantee a shared birthday, counting February 29?", "367", ["365", "366", "400"], "Even counting February 29 as a possible birthday, 367 people guarantee that at least two share a birthday by the pigeonhole principle."),
  ]),
  T('babylonian-math', 'Babylonian Mathematics', [
    F("The Babylonians counted in base 60. Which time unit still reflects this?", "minutes", ["days", "weeks", "years"], "The Babylonian base-60 counting system is still reflected in the 60 minutes in an hour and 60 seconds in each minute."),
    F("How many degrees are in a circle, a Babylonian legacy?", "360", ["100", "400", "60"], "The circle's 360 degrees are a Babylonian legacy."),
    F("What is the base-60 number system called?", "sexagesimal", ["decimal", "duodecimal", "vigesimal"], "The base-60 number system is called sexagesimal."),
    F("What were Babylonian math records written on?", "clay tablets", ["papyrus", "bamboo", "parchment"], "Babylonian math survives on clay tablets."),
    F("Which famous tablet lists Pythagorean triples a thousand years before Pythagoras?", "Plimpton 322", ["YBC 7289", "Rhind Papyrus", "Moscow Papyrus"], "The tablet Plimpton 322 lists Pythagorean triples."),
    F("Which tablet shows the square root of 2 accurate to six decimal places?", "YBC 7289", ["Plimpton 322", "Ishango Bone", "Salamis Tablet"], "YBC 7289, at Yale, shows root 2 accurate to about six decimals."),
  ]),
  T('mobius-strip', 'The Möbius Strip', [
    F("How many sides does a Möbius strip have?", "one", ["two", "three", "zero"], "A Möbius strip has just one side, and a single edge."),
    F("How do you make a Möbius strip from a paper strip?", "add a half-twist", ["fold it twice", "cut a hole", "tie a knot"], "To make one, add a half-twist to a strip before joining the ends."),
    F("What happens when you cut a Möbius strip down the middle?", "one longer loop", ["two loops", "it falls apart", "a triangle"], "Cutting down the middle makes one longer loop, not two."),
    F("Which country was August Möbius from?", "Germany", ["Austria", "Switzerland", "Netherlands"], "August Möbius was a mathematician and astronomer from Germany, in Saxony."),
    F("Which symbol uses a Möbius-like loop of three arrows?", "recycling symbol", ["infinity sign", "yin and yang", "peace sign"], "The recycling symbol is drawn as a Möbius-like loop of arrows."),
    F("Which German mathematician discovered the strip in the same year, 1858?", "Johann Listing", ["Bernhard Riemann", "Felix Klein", "Karl Weierstrass"], "Johann Listing discovered the strip independently in 1858."),
  ]),
  T('perfect-numbers', 'Perfect Numbers', [
    F("A perfect number equals the sum of its proper what?", "divisors", ["digits", "squares", "multiples"], "A perfect number equals the sum of its proper divisors."),
    F("What is the smallest perfect number?", "6", ["1", "4", "12"], "The smallest perfect number is 6, the sum of 1, 2 and 3."),
    F("What is the second perfect number?", "28", ["12", "24", "36"], "The second perfect number is 28 = 1 + 2 + 4 + 7 + 14."),
    F("Which kind of prime is linked to every even perfect number?", "Mersenne prime", ["twin prime", "Sophie Germain prime", "Fermat prime"], "Each even perfect number comes from a Mersenne prime."),
    F("Has anyone ever found an odd perfect number?", "not yet", ["yes, one", "yes, two", "yes, infinitely many"], "Odd perfect numbers have not yet been found, but nobody has proved they can't exist."),
    F("Which ancient Christian writer said God created the world in six days because 6 is perfect?", "Augustine", ["Origen", "Aquinas", "Jerome"], "Augustine wrote that God made the world in six days because 6 is perfect."),
  ]),
];
