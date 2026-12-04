import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'leeuwenhoek'),
  ...lib('science', 'planck'),
  T('ball-lightning', 'Ball Lightning', [
    F("What does ball lightning look like?", "a glowing sphere", ["a bolt", "a sheet", "a cloud"], "Ball lightning looks like a glowing sphere."),
    F("How long does ball lightning usually last?", "a few seconds", ["an hour", "a day", "a millisecond"], "Ball lightning lasts a few seconds."),
    F("When is ball lightning usually seen?", "during thunderstorms", ["on sunny days", "in snow", "at sunrise"], "Ball lightning is seen during thunderstorms."),
    F("Which Russian scientist died studying lightning?", "Georg Richmann", ["Mikhail Lomonosov", "Dmitri Mendeleev", "Ivan Pavlov"], "Physicist Georg Richmann was killed in St. Petersburg while conducting an experiment involving atmospheric electricity."),
    F("Where was ball lightning first recorded on spectrometer?", "China", ["USA", "Russia", "Brazil"], "Ball lightning was first recorded in China."),
    F("Which element showed up in that ball lightning?", "silicon", ["gold", "neon", "helium"], "The recorded spectrum of ball lightning showed silicon from the soil."),
  ]),
  T('monarch-migration', 'Monarch Butterfly Migration', [
    F("Which country do eastern monarchs winter in?", "Mexico", ["Brazil", "Cuba", "Canada"], "Eastern monarchs winter in Mexico."),
    F("Which plant do monarch caterpillars eat?", "milkweed", ["clover", "nettle", "dandelion"], "Monarch caterpillars eat milkweed."),
    F("Why are monarchs poisonous to birds?", "milkweed toxins", ["bright wings", "spines", "bad smell"], "Monarch butterflies store milkweed toxins."),
    F("Which butterfly mimics the monarch?", "viceroy", ["swallowtail", "painted lady", "blue morpho"], "The viceroy butterfly resembles the monarch in its bright orange-and-black warning pattern."),
    F("Which trees do monarchs cluster on in Mexico?", "oyamel firs", ["palms", "oaks", "pines"], "Monarch butterflies cluster on oyamel firs."),
    F("How many generations make the round trip?", "about four", ["one", "two", "ten"], "Monarch Butterfly Migration takes about four generations."),
  ]),
  T('vera-rubin', 'Vera Rubin', [
    F("What did Vera Rubin find evidence for?", "dark matter", ["black holes", "exoplanets", "neutron stars"], "Vera Rubin found evidence for dark matter."),
    F("What did Rubin measure in galaxies?", "rotation speeds", ["colors", "ages", "temperatures"], "Vera Rubin measured rotation speeds."),
    F("Which giant telescope in Chile is named after her?", "Rubin Observatory", ["Rubin Array", "Vera Telescope", "Rubin Dish"], "A major astronomical observatory in Chile, the Vera C. Rubin Observatory, is named for the astronomer Vera Rubin."),
    F("Which college refused Rubin because she was a woman?", "Princeton", ["Harvard", "Yale", "MIT"], "Princeton did not accept women into its graduate astronomy program when Vera Rubin was seeking admission."),
    F("Why did galaxy edges puzzle Rubin?", "they spun too fast", ["they were empty", "they were hot", "they were blue"], "Vera Rubin was puzzled that stars at galaxy edges orbited as if they spun too fast."),
    F("Which scientist gave Rubin her first telescope interest?", "her father", ["Einstein", "Hubble", "Sagan"], "Astronomer Vera Rubin became interested in telescopes as a child with encouragement from her father."),
  ]),
  T('chlorophyll', 'Chlorophyll', [
    F("What color light does chlorophyll reflect?", "green", ["red", "blue", "violet"], "Chlorophyll reflects green."),
    F("Which metal sits at chlorophyll's center?", "magnesium", ["iron", "copper", "zinc"], "At the center sits magnesium."),
    F("Which blood molecule is chlorophyll's cousin?", "hemoglobin", ["insulin", "collagen", "keratin"], "Blood's hemoglobin is its cousin, with iron."),
    F("Where in the cell is chlorophyll found?", "chloroplasts", ["nucleus", "ribosomes", "mitochondria"], "Chlorophyll is found in chloroplasts."),
    F("Why do leaves turn red and yellow in fall?", "chlorophyll breaks down", ["they get cold", "they get wet", "they dry out"], "In fall chlorophyll breaks down."),
    F("What does chlorophyll mean in Greek?", "green leaf", ["light eater", "sun drink", "plant blood"], "Chlorophyll means green leaf."),
  ]),
  T('alfred-nobel', 'Alfred Nobel', [
    F("Which country was Alfred Nobel from?", "Sweden", ["Norway", "Denmark", "Finland"], "Alfred Nobel was from Sweden."),
    F("What did Alfred Nobel invent?", "dynamite", ["the rifle", "the cannon", "TNT"], "Alfred Nobel invented dynamite."),
    F("Which misprinted obituary changed Nobel's life?", "merchant of death", ["king of bombs", "lord of fire", "dynamite man"], "Alfred Nobel called him the merchant of death."),
    F("Which prize is awarded in Oslo, not Stockholm?", "Peace Prize", ["Physics", "Chemistry", "Literature"], "The Peace Prize is awarded in Oslo."),
    F("Which element is named after Nobel?", "nobelium", ["nobelite", "swedium", "alfredium"], "The element nobelium is named in honor of Alfred Nobel."),
    F("On which date are Nobel Prizes awarded?", "December 10", ["January 1", "July 4", "October 1"], "Nobel Prizes are awarded December 10."),
  ]),
];
