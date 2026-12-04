import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'kepler'),
  T('microwaves', 'Microwaves', [
    F("What do microwave ovens heat in food?", "water molecules", ["metal", "salt", "air"], "Microwaves heat the water molecules."),
    F("Who discovered microwave cooking by accident?", "Percy Spencer", ["Thomas Edison", "Nikola Tesla", "Guglielmo Marconi"], "Percy Spencer discovered microwave cooking by accident."),
    F("What melted in Spencer's pocket?", "a chocolate bar", ["a candle", "a coin", "a crayon"], "In Microwaves’ pocket, a chocolate bar melted."),
    F("Which military device was Spencer working on?", "radar", ["sonar", "jet engine", "rocket"], "Microwaves was working on radar."),
    F("What did Spencer pop next, as a test?", "popcorn", ["eggs", "rice", "beans"], "Microwaves tested it next with popcorn."),
    F("Which signal from the early universe is made of microwaves?", "cosmic background", ["sunlight", "starlight", "aurora"], "The cosmic background glows in microwaves."),
  ]),
  T('human-genome', 'The Human Genome Project', [
    F("What did the Human Genome Project map?", "human DNA", ["the brain", "the stars", "bones"], "The Human Genome Project mapped human DNA."),
    F("In which year was the project declared complete?", "2003", ["1983", "1993", "2013"], "The Human Genome Project was declared complete in 2003."),
    F("About how many genes do humans have?", "20,000", ["2,000", "200,000", "2 million"], "Humans have about 20,000 genes."),
    F("What are the four DNA letters?", "A, C, G, T", ["A, B, C, D", "W, X, Y, Z", "A, E, I, O"], "The Human Genome Project read DNA’s four letters: A, C, G, T."),
    F("Which private company raced the public project?", "Celera", ["Google", "IBM", "Pfizer"], "Celera competed with the publicly funded Human Genome Project to sequence the human genome."),
    F("Who led Celera's effort?", "Craig Venter", ["Francis Collins", "James Watson", "Eric Lander"], "Craig Venter led the private company Celera in the race to read the human genome."),
  ]),
  T('gravitational-waves', 'Gravitational Waves', [
    F("What are gravitational waves ripples in?", "spacetime", ["water", "air", "light"], "Gravitational waves are ripples in spacetime."),
    F("Who predicted gravitational waves in 1916?", "Albert Einstein", ["Isaac Newton", "Stephen Hawking", "Max Planck"], "Albert Einstein predicted gravitational waves in 1916 from general relativity."),
    F("Which observatory first detected them in 2015?", "LIGO", ["Hubble", "Arecibo", "Kepler"], "In 2015, LIGO made the first direct detection of gravitational waves."),
    F("What crash caused the first detected waves?", "two black holes", ["two stars", "a comet", "a supernova"], "The first directly detected gravitational waves came from two black holes merging."),
    F("What sound did scientists turn the signal into?", "a chirp", ["a bang", "a hum", "a click"], "Scientists turned the first gravitational-wave signal into a sound: a chirp."),
    F("In which year did the discovery win a Nobel Prize?", "2017", ["2015", "2020", "2010"], "Gravitational Waves won the Nobel Prize in 2017."),
  ]),
  T('organ-transplants', 'Organ Transplants', [
    F("Which organ was first successfully transplanted, in 1954?", "kidney", ["heart", "lung", "liver"], "The first successful human organ transplant used a kidney in 1954."),
    F("Why did the 1954 transplant work so well?", "identical twins", ["new drugs", "robots", "luck"], "The successful 1954 kidney transplant used identical twins as donor and recipient, so the recipient’s immune system did not reject the organ as foreign."),
    F("Who performed the first human heart transplant?", "Christiaan Barnard", ["Joseph Murray", "Michael DeBakey", "Denton Cooley"], "Christiaan Barnard performed the first human heart transplant."),
    F("In which country was the first heart transplant done?", "South Africa", ["USA", "UK", "France"], "The first human-to-human heart transplant was performed in South Africa in 1967."),
    F("What does the body try to do to a new organ?", "reject it", ["copy it", "shrink it", "ignore it"], "The immune system can recognize a transplanted organ as foreign and try to reject it."),
    F("Which drug from a fungus helped stop rejection?", "cyclosporine", ["penicillin", "aspirin", "insulin"], "The drug cyclosporine helped stop rejection."),
  ]),
  T('rubber', 'Rubber', [
    F("Where does natural rubber come from?", "tree sap", ["oil", "rocks", "seaweed"], "Natural rubber comes from tree sap."),
    F("Which continent did rubber trees come from?", "South America", ["Africa", "Asia", "Australia"], "Rubber trees came from South America."),
    F("What process makes rubber strong, using sulfur?", "vulcanization", ["fermentation", "distillation", "oxidation"], "Heating rubber with sulfur to make it strong is called vulcanization."),
    F("Who discovered vulcanization?", "Charles Goodyear", ["Henry Ford", "John Dunlop", "Thomas Hancock"], "Charles Goodyear discovered vulcanization."),
    F("Which ancient people played a game with rubber balls?", "Olmecs", ["Romans", "Vikings", "Celts"], "The Olmecs played with rubber balls."),
    F("What did early rubber get used for that gave it its English name?", "erasing pencil", ["tires", "boots", "balls"], "Rubber could rub out marks, erasing pencil."),
  ]),
  T('chandrasekhar', 'Subrahmanyan Chandrasekhar', [
    F("Which country was Chandrasekhar born in?", "India", ["Pakistan", "Sri Lanka", "USA"], "Subrahmanyan Chandrasekhar born was in India."),
    F("What is the maximum mass of a white dwarf star called?", "Chandrasekhar limit", ["Roche limit", "Hayflick limit", "speed limit"], "The Chandrasekhar limit is the maximum mass a stable white dwarf can support, about 1.4 times the Sun’s mass."),
    F("What does the limit decide about dying stars?", "if they collapse", ["their color", "their age", "their speed"], "Subrahmanyan Chandrasekhar decides if they collapse."),
    F("Which NASA X-ray telescope is named after him?", "Chandra", ["Hubble", "Spitzer", "Kepler"], "NASA’s Chandra X-ray Observatory honors the Nobel Prize-winning astrophysicist who calculated the maximum stable mass of a white dwarf."),
    F("Which prize did Chandrasekhar win in 1983?", "Nobel Prize", ["Fields Medal", "Abel Prize", "Crafoord"], "Subrahmanyan Chandrasekhar won the Nobel Prize in 1983."),
    F("Which famous scientist was his uncle?", "C. V. Raman", ["Homi Bhabha", "Ramanujan", "J. C. Bose"], "Subrahmanyan Chandrasekhar’s uncle was C. V. Raman."),
  ]),
];
