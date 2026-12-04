import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'goodall'),
  T('energy-conservation', 'The Conservation of Energy', [
    F("Can energy be created or destroyed?", "no", ["yes", "only created", "only destroyed"], "Can energy be created or destroyed? The law of conservation says no, it only changes form."),
    F("Which law of thermodynamics states energy is conserved?", "first law", ["second law", "third law", "zeroth law"], "The Conservation of Energy is the first law."),
    F("What does a falling ball's height energy turn into?", "kinetic energy", ["chemical energy", "nuclear energy", "light"], "Potential turns into kinetic energy."),
    F("Which English brewer measured heat as a form of energy?", "James Joule", ["James Watt", "Michael Faraday", "Isaac Newton"], "English brewer James Joule carried out experiments measuring the relationship between mechanical work and heat."),
    F("Which German doctor first proposed energy conservation?", "Julius Mayer", ["Hermann Helmholtz", "Max Planck", "Robert Koch"], "German physician Julius Mayer was one of the first scientists to formulate the principle of conservation of energy."),
    F("Which machine that runs forever would break this law?", "perpetual motion", ["windmill", "dynamo", "steam engine"], "A perpetual motion machine that produced work indefinitely without an energy source would violate the law of conservation of energy."),
  ]),
  T('allergies', 'Allergies', [
    F("What is an allergy?", "an immune overreaction", ["a virus", "a bacteria", "a vitamin lack"], "An allergy is an immune overreaction."),
    F("Which chemical causes allergy itching and sneezing?", "histamine", ["insulin", "dopamine", "adrenaline"], "Allergy itching and sneezing are triggered by histamine."),
    F("What is hay fever an allergy to?", "pollen", ["hay", "dust", "fur"], "Hay fever is an allergy to pollen."),
    F("Which severe allergic reaction can be life-threatening?", "anaphylaxis", ["asthma", "eczema", "hives"], "The life-threatening allergic reaction is anaphylaxis."),
    F("Which pen-like injector treats severe reactions?", "EpiPen", ["inhaler", "syringe pump", "nebulizer"], "For severe allergic reactions, an EpiPen injects adrenaline."),
    F("Which tiny creatures in house dust cause allergies?", "dust mites", ["ants", "fleas", "lice"], "Many allergies come from dust mites."),
  ]),
  T('jwst', 'The James Webb Space Telescope', [
    F("Which kind of light does James Webb mainly see?", "infrared", ["X-rays", "ultraviolet", "radio"], "Webb mainly sees infrared."),
    F("In which year did James Webb launch?", "2021", ["2011", "2016", "2024"], "Webb launched in 2021."),
    F("What is Webb's mirror coated with?", "gold", ["silver", "copper", "aluminum only"], "The James Webb Space Telescope’s mirror is coated with gold."),
    F("How many hexagon segments make Webb's mirror?", "18", ["6", "12", "36"], "The James Webb Space Telescope has 18 hexagon segments."),
    F("Where does Webb orbit?", "a point beyond the Moon", ["low Earth orbit", "around Mars", "on the Moon"], "The James Webb Space Telescope orbits a point beyond the Moon called L2."),
    F("What protects Webb from the Sun's heat?", "a sunshield", ["a dome", "water", "a cave"], "The James Webb Space Telescope hides behind a sunshield the size of a tennis court."),
  ]),
  T('seeds', 'Seeds', [
    F("What grows inside a seed?", "an embryo plant", ["a fruit", "a flower", "a root only"], "A seed holds an embryo plant."),
    F("What is the sprouting of a seed called?", "germination", ["pollination", "photosynthesis", "fertilization"], "The sprouting of a seed is called germination."),
    F("Which Arctic vault stores seeds for emergencies?", "Svalbard Seed Vault", ["Kew Seed Bank", "Doomsday Dome", "Arctic Ark"], "The Arctic Svalbard Seed Vault stores backup seeds in case existing collections are lost or damaged."),
    F("Which plant has the largest seed?", "coco de mer", ["coconut", "avocado", "mango"], "The coco de mer has the largest seed."),
    F("How old was the oldest seed ever sprouted?", "about 2,000 years", ["10 years", "200 years", "1 million years"], "A date palm seed about 2,000 years old sprouted."),
    F("Which seeds spin like helicopters?", "sycamore seeds", ["acorns", "pine nuts", "beans"], "Winged sycamore seeds spin as they fall."),
  ]),
  T('noble-gases', 'Noble Gases', [
    F("Why are noble gases called noble?", "they rarely react", ["they are rare", "they are royal", "they glow"], "Noble gases are noble because they rarely react."),
    F("Which noble gas lights up red signs?", "neon", ["argon", "helium", "xenon"], "Glowing red signs use the noble gas neon."),
    F("Which noble gas makes balloons float?", "helium", ["neon", "argon", "radon"], "Floating balloons use helium."),
    F("Which noble gas is the most common in air?", "argon", ["neon", "helium", "krypton"], "The most common noble gas in air is argon."),
    F("Which radioactive noble gas can build up in basements?", "radon", ["xenon", "krypton", "neon"], "Radioactive radon can build up indoors."),
    F("Which Scottish chemist discovered several noble gases?", "William Ramsay", ["Joseph Black", "James Dewar", "John Dalton"], "Scottish chemist William Ramsay helped discover several noble gases, including argon, neon, krypton, and xenon."),
  ]),
  T('dian-fossey', 'Dian Fossey', [
    F("Which animals did Dian Fossey study?", "mountain gorillas", ["chimpanzees", "orangutans", "elephants"], "Primatologist Dian Fossey studied mountain gorillas in the wild."),
    F("In which country was Fossey's research camp?", "Rwanda", ["Kenya", "Uganda", "Congo only"], "Dian Fossey’s camp was in Rwanda."),
    F("Which book did Fossey write?", "Gorillas in the Mist", ["In the Shadow of Man", "Born Free", "My Family"], "Dian Fossey wrote Gorillas in the Mist."),
    F("Which scientist mentored Fossey, Goodall and Galdikas?", "Louis Leakey", ["David Attenborough", "Richard Dawkins", "Jane Goodall"], "Louis Leakey mentored Dian Fossey, Jane Goodall and Biruté Galdikas."),
    F("Which actress played Fossey in the 1988 film?", "Sigourney Weaver", ["Meryl Streep", "Jodie Foster", "Glenn Close"], "Sigourney Weaver played Dian Fossey in the 1988 film."),
    F("What was the name of Fossey's favorite gorilla?", "Digit", ["Koko", "Harambe", "Bobo"], "Dian Fossey’s favorite gorilla was Digit."),
  ]),
];
