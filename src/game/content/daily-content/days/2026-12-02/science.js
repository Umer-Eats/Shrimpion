import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'brahe'),
  ...lib('science', 'mcclintock'),
  ...lib('science', 'leavitt'),
  ...lib('science', 'boyle'),
  T('mercury-planet', 'Mercury the Planet', [
    F("Which planet is closest to the Sun?", "Mercury", ["Venus", "Mars", "Earth"], "The closest planet is Mercury."),
    F("How many Earth days is a year on Mercury?", "88", ["30", "365", "225"], "A Mercury year lasts 88 days."),
    F("Does Mercury have any moons?", "none", ["one", "two", "dozens"], "Mercury has none."),
    F("Which NASA probe orbited Mercury from 2011?", "MESSENGER", ["Voyager", "Cassini", "Juno"], "MESSENGER orbited it."),
    F("Which culture's messenger god gave Mercury its name?", "Roman", ["Greek", "Norse", "Egyptian"], "Mercury the Planet is named after the Roman messenger god."),
    F("Whose orbit puzzled astronomers until Einstein explained it?", "Mercury's", ["Pluto's", "Venus's", "Mars's"], "The odd shift in Mercury's orbit backed general relativity."),
  ]),
  T('snowflakes', 'Snowflakes', [
    F("What controls a snowflake's shape most?", "temperature", ["wind", "altitude", "light"], "Above all, temperature controls its shape."),
    F("What does every snowflake form around?", "a dust speck", ["a raindrop", "a hailstone", "a bubble"], "Each forms around a dust speck."),
    F("What is the chart of snowflake shapes called?", "Nakaya diagram", ["Bentley chart", "Kepler graph", "Koch table"], "The Nakaya diagram maps snowflake shapes."),
    F("Which Japanese physicist made the first artificial snowflakes?", "Ukichiro Nakaya", ["Hideki Yukawa", "Kiyoshi Ito", "Sumio Iijima"], "Ukichiro Nakaya made them."),
    F("Why does snow look white?", "light scattering", ["it is white ice", "salt", "cold air"], "Snowflakes is light scattering that makes snow white."),
    F("What shape is a classic snowflake arm called?", "dendrite", ["needle", "plate", "column"], "A branching arm is a dendrite."),
  ]),
  T('gertrude-elion', 'Gertrude Elion', [
    F("Which prize did Gertrude Elion win in 1988?", "Nobel Prize", ["Pulitzer", "Fields", "Turing"], "Gertrude Elion won the Nobel Prize."),
    F("What kind of scientist was Elion?", "pharmacologist", ["astronomer", "geologist", "physicist"], "Gertrude Elion was a pharmacologist."),
    F("Which drug did Elion develop for leukemia?", "6-MP", ["aspirin", "insulin", "penicillin"], "Gertrude Elion developed 6-MP."),
    F("Which drug did Elion's team make for herpes?", "acyclovir", ["AZT", "Tamiflu", "quinine"], "Gertrude Elion developed acyclovir."),
    F("What did Elion never earn despite her Nobel?", "a PhD", ["a degree", "a job", "a patent"], "Gertrude Elion never earned a PhD."),
    F("Which family member's death drove her to science?", "grandfather", ["sister", "aunt", "teacher"], "Gertrude Elion’s grandfather's death from cancer drove her."),
  ]),
];
