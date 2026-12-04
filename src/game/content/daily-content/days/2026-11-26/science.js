import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'turing'),
  T('doppler', 'The Doppler Effect', [
    F("What changes as an ambulance passes by?", "siren pitch", ["siren color", "loudness only", "speed"], "The Doppler effect makes an ambulance’s siren pitch drop as it passes."),
    F("Which Austrian physicist described the effect?", "Christian Doppler", ["Ernst Mach", "Ludwig Boltzmann", "Erwin Schrödinger"], "Austrian physicist Christian Doppler described the shift in a wave’s observed frequency caused by motion between a source and an observer."),
    F("What happens to light from galaxies moving away?", "redshift", ["blueshift", "greenshift", "no change"], "The Doppler Effect’s light shows redshift."),
    F("What does redshift tell us about the universe?", "it is expanding", ["it is shrinking", "it is flat", "it is still"], "Redshift in distant galaxies tells astronomers the universe is not fixed in size: it is expanding."),
    F("Which weather tool uses the Doppler effect?", "Doppler radar", ["barometer", "anemometer", "rain gauge"], "Doppler radar tracks storms."),
    F("Which musicians on a train tested Doppler's idea?", "trumpeters", ["drummers", "singers", "violinists"], "Christoph Buys Ballot tested the Doppler effect with trumpeters playing on a moving train."),
  ]),
  T('prions', 'Prions', [
    F("What are prions?", "misfolded proteins", ["viruses", "bacteria", "fungi"], "Prions are misfolded proteins."),
    F("Which cattle disease is caused by prions?", "mad cow disease", ["foot-and-mouth", "anthrax", "rabies"], "Prions cause mad cow disease."),
    F("Who won a Nobel for discovering prions?", "Stanley Prusiner", ["Kary Mullis", "Jonas Salk", "Barry Marshall"], "Stanley Prusiner won a Nobel Prize for discovering prions, infectious agents made of protein."),
    F("Which organ do prion diseases attack?", "brain", ["heart", "liver", "lungs"], "Prions attack the brain."),
    F("Which disease spread in Papua New Guinea by funeral rites?", "kuru", ["ebola", "malaria", "polio"], "The prion disease kuru spread in Papua New Guinea through funeral rites."),
    F("Why are prions hard to destroy?", "they resist heat", ["they hide", "they mutate", "they are tiny"], "Prions are hard to destroy because they resist heat that kills germs."),
  ]),
  T('sally-ride', 'Sally Ride', [
    F("What was Sally Ride the first American woman to do?", "go to space", ["walk on the Moon", "fly a jet", "command the ISS"], "Sally Ride was the first American woman to go to space."),
    F("In which year did Sally Ride fly?", "1983", ["1973", "1993", "1963"], "Sally Ride flew in 1983."),
    F("Which shuttle did Ride fly on?", "Challenger", ["Columbia", "Discovery", "Atlantis"], "Sally Ride flew on Challenger."),
    F("What was Ride's academic field?", "physics", ["biology", "chemistry", "medicine"], "Sally Ride studied physics."),
    F("Which sport did Ride play at a national level?", "tennis", ["golf", "swimming", "soccer"], "Sally Ride played tennis."),
    F("Which disasters did Ride investigate?", "both shuttle losses", ["Apollo 13", "Skylab", "Mir"], "Sally Ride investigated both shuttle losses."),
  ]),
  T('lichen', 'Lichen', [
    F("What two partners make a lichen?", "fungus and alga", ["moss and fern", "plant and insect", "bacterium and virus"], "A lichen is a fungus and alga."),
    F("What do lichens tell scientists about air?", "its pollution", ["its temperature", "its humidity", "its age"], "Lichen reveal its pollution."),
    F("Which Arctic animal eats lichen in winter?", "reindeer", ["polar bear", "walrus", "arctic fox"], "Herds of reindeer eat lichen."),
    F("Which lichen is called reindeer moss?", "Cladonia", ["Usnea", "Lecanora", "Xanthoria"], "Reindeer moss is Cladonia."),
    F("Which lab dye comes from lichens?", "litmus", ["iodine", "indigo", "henna"], "The indicator litmus comes from lichens."),
    F("How fast do many lichens grow?", "very slowly", ["very fast", "overnight", "weekly"], "Many lichens grow very slowly."),
  ]),
  T('soap', 'Soap', [
    F("What are soaps made from?", "fats and alkali", ["sugar and salt", "sand and water", "oil and vinegar"], "Soap is made from fats and alkali."),
    F("What is soap-making called?", "saponification", ["fermentation", "oxidation", "distillation"], "Soap is called saponification."),
    F("Which part of soap grabs grease?", "the tail", ["the head", "the salt", "the scent"], "A soap molecule grabs grease with the tail, the oil-loving end of the molecule."),
    F("Which city is famous for olive oil soap?", "Aleppo", ["Paris", "Rome", "Athens"], "Aleppo soap is famous."),
    F("Why does soap kill some viruses?", "breaks their fat layer", ["freezes them", "starves them", "poisons them"], "Soap breaks their fat layer."),
    F("Which ancient people made soap first?", "Babylonians", ["Romans", "Vikings", "Aztecs"], "The Babylonians made soap first."),
  ]),
  T('fermi', 'Enrico Fermi', [
    F("Which country was Enrico Fermi from?", "Italy", ["Germany", "Hungary", "Austria"], "Enrico Fermi was from Italy."),
    F("What did Fermi build in 1942?", "first nuclear reactor", ["first bomb", "first rocket", "first computer"], "In 1942, Enrico Fermi’s team built the first nuclear reactor, Chicago Pile-1."),
    F("Where was Fermi's reactor built?", "under a Chicago stadium", ["in a desert", "on a ship", "in a mine"], "Enrico Fermi was built under a Chicago stadium."),
    F("What famous question did Fermi ask about aliens?", "Where is everybody?", ["Are we alone?", "Who's there?", "Why not?"], "Enrico Fermi asked Where is everybody?"),
    F("Which element is named after Fermi?", "fermium", ["einsteinium", "curium", "nobelium"], "Element 100, fermium, was named after physicist Enrico Fermi."),
    F("Which kind of quick estimate is named after Fermi?", "Fermi problem", ["Fermi guess", "Fermi rule", "Fermi law"], "A rough estimate is a Enrico Fermi problem."),
  ]),
];
