import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'rutherford'),
  T('mri', 'MRI Scans', [
    F("What do the M and R in MRI stand for?", "magnetic resonance", ["medical radio", "multi-ray", "molecular ray"], "MRI is magnetic resonance imaging."),
    F("What does an MRI use instead of X-rays?", "magnets", ["sound", "light", "heat"], "An MRI uses strong magnets."),
    F("Which atoms in the body does MRI track?", "hydrogen", ["carbon", "iron", "oxygen"], "MRI tracks hydrogen in water."),
    F("Why must you remove metal before an MRI?", "the strong magnet", ["static", "heat", "radiation"], "MRI Scans is pulled by the strong magnet."),
    F("Why are MRI machines so loud?", "vibrating coils", ["fans", "motors", "alarms"], "MRI machines are loud because of their vibrating coils."),
    F("Which two scientists won the 2003 Nobel for MRI?", "Lauterbur and Mansfield", ["Watson and Crick", "Curie and Becquerel", "Banting and Best"], "The scientists Lauterbur and Mansfield shared the 2003 Nobel Prize in Physiology or Medicine for discoveries that made MRI possible."),
  ]),
  T('ultrasound', 'Ultrasound', [
    F("What does ultrasound use to make images?", "sound waves", ["X-rays", "magnets", "light"], "Ultrasound uses sound waves."),
    F("Why can't humans hear ultrasound?", "too high pitched", ["too quiet", "too low", "too slow"], "Ultrasound is too high pitched for us."),
    F("Which animals use ultrasound to hunt?", "bats", ["owls", "cats", "eagles"], "Hunting bats find prey with ultrasound echoes."),
    F("What is the gel for in an ultrasound scan?", "removes air gaps", ["cools skin", "numbs skin", "adds color"], "The gel for in an ultrasound scan is removes air gaps."),
    F("Which scan is ultrasound most famous for?", "pregnancy scans", ["brain scans", "bone scans", "lung scans"], "Ultrasound is famous for pregnancy scans."),
    F("Which navy technology inspired ultrasound?", "sonar", ["radar", "laser", "GPS"], "Ultrasound grew out of sonar."),
  ]),
  T('gagarin', 'Yuri Gagarin', [
    F("What was Yuri Gagarin the first to do?", "fly in space", ["walk on the Moon", "orbit Mars", "build a rocket"], "Yuri Gagarin was first to fly in space."),
    F("In which year did Gagarin fly?", "1961", ["1957", "1965", "1969"], "Yuri Gagarin flew in 1961."),
    F("What was Gagarin's spacecraft called?", "Vostok 1", ["Soyuz 1", "Sputnik 1", "Mir"], "Yuri Gagarin flew Vostok 1."),
    F("What did Gagarin say at liftoff?", "Poyekhali!", ["Hello Earth!", "Onward!", "Goodbye!"], "Yuri Gagarin said Poyekhali! meaning Let's go."),
    F("About how long was Gagarin's flight?", "108 minutes", ["10 minutes", "3 hours", "1 day"], "Yuri Gagarin lasted 108 minutes."),
    F("What is April 12 celebrated as in Russia?", "Cosmonautics Day", ["Moon Day", "Rocket Day", "Star Day"], "Russia celebrates Cosmonautics Day on April 12, the anniversary of Yuri Gagarin’s first flight into space."),
  ]),
  T('bird-migration', 'Bird Migration', [
    F("Which bird has the longest migration?", "Arctic tern", ["albatross", "swallow", "goose"], "The Arctic tern migrates farthest."),
    F("Which bird flies nonstop from Alaska to New Zealand?", "bar-tailed godwit", ["Arctic tern", "swift", "stork"], "The bar-tailed godwit flies nonstop."),
    F("Which sense helps birds navigate by Earth's field?", "magnetic sense", ["smell", "hearing", "taste"], "Migrating birds can use a magnetic sense to orient themselves by Earth’s magnetic field."),
    F("What shape do geese fly in to save energy?", "V formation", ["circle", "line", "square"], "Geese fly V formation in to save energy."),
    F("What do birds navigate by at night?", "the stars", ["the Moon only", "city lights", "the wind"], "At night they navigate by the stars."),
    F("What is a bird's restless urge to migrate called?", "Zugunruhe", ["Wanderlust", "Fernweh", "Heimweh"], "A bird's restless urge to migrate is called Zugunruhe."),
  ]),
  T('rust', 'Rust and Corrosion', [
    F("Which metal rusts?", "iron", ["gold", "aluminum", "copper"], "Rust forms on iron."),
    F("What two things does iron need to rust?", "water and oxygen", ["salt and sun", "heat and light", "air and dust"], "Rusting needs water and oxygen."),
    F("What is rust chemically?", "iron oxide", ["iron sulfide", "iron chloride", "iron carbonate"], "Rust is iron oxide."),
    F("Which metal coats steel to stop rust in galvanizing?", "zinc", ["tin", "lead", "silver"], "Galvanizing coats steel with zinc."),
    F("What green layer forms on copper?", "patina", ["rust", "verdigris only", "moss"], "Copper forms a green patina."),
    F("Which statue is green from copper patina?", "Statue of Liberty", ["Christ the Redeemer", "David", "The Thinker"], "The Statue of Liberty is green because weathering formed a patina on its copper exterior."),
  ]),
  T('maathai', 'Wangari Maathai', [
    F("Which country was Wangari Maathai from?", "Kenya", ["Uganda", "Tanzania", "Ethiopia"], "Wangari Maathai was from Kenya."),
    F("Which movement did Maathai found?", "Green Belt Movement", ["Earth First", "Greenpeace", "Tree People"], "Wangari Maathai founded the Green Belt Movement."),
    F("What did her movement plant?", "trees", ["crops", "flowers", "grass"], "Wangari Maathai’s movement planted trees."),
    F("Which prize did Maathai win in 2004?", "Nobel Peace Prize", ["Pulitzer Prize", "Booker Prize", "Templeton Prize"], "In 2004, Wangari Maathai won the Nobel Peace Prize."),
    F("What was historic about her Nobel?", "first African woman", ["youngest ever", "shared with UN", "refused it"], "Wangari Maathai was the first African woman to win the Nobel Peace Prize."),
    F("Which degree was Maathai the first East African woman to earn?", "a PhD", ["a law degree", "an MBA", "an MD"], "Wangari Maathai was first to earn a PhD."),
  ]),
];
