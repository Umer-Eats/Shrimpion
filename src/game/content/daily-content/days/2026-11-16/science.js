import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'mendeleev'),
  T('entropy', 'Entropy', [
    F("What does entropy measure?", "disorder", ["speed", "mass", "color"], "Entropy measures disorder."),
    F("Which law of thermodynamics says entropy rises?", "second law", ["first law", "third law", "zeroth law"], "The second law says entropy rises."),
    F("Which way does heat flow on its own?", "hot to cold", ["cold to hot", "up only", "it doesn't"], "Heat flows from hot to cold."),
    F("Which German physicist coined the word entropy?", "Rudolf Clausius", ["Max Planck", "Ludwig Boltzmann", "Albert Einstein"], "Rudolf Clausius coined the word entropy."),
    F("Whose entropy formula is carved on his tombstone?", "Ludwig Boltzmann", ["Rudolf Clausius", "James Maxwell", "Josiah Gibbs"], "Ludwig Boltzmann's formula is on his tombstone."),
    F("What is the idea that entropy gives time its direction called?", "arrow of time", ["time loop", "time dilation", "big crunch"], "The arrow of time is the idea that time has a direction, reflected in the tendency of entropy to increase."),
  ]),
  T('semmelweis', 'Ignaz Semmelweis', [
    F("Which country was Ignaz Semmelweis from?", "Hungary", ["Austria", "Germany", "Poland"], "Ignaz Semmelweis was from Hungary."),
    F("What did Semmelweis urge doctors to do?", "wash their hands", ["wear masks", "use gloves", "boil water"], "Ignaz Semmelweis urged doctors to wash their hands."),
    F("Which disease of new mothers did handwashing cut?", "childbed fever", ["smallpox", "cholera", "typhus"], "Ignaz Semmelweis showed that doctors’ handwashing cut childbed fever."),
    F("What did Semmelweis have doctors wash with?", "chlorine solution", ["soap only", "vinegar", "alcohol"], "Ignaz Semmelweis used a chlorine solution."),
    F("How did other doctors react to his idea?", "they rejected it", ["they loved it", "they ignored germs", "they gave prizes"], "When Ignaz Semmelweis advocated handwashing, many other doctors reacted badly: they rejected it."),
    F("What is rejecting new evidence by habit now called?", "Semmelweis reflex", ["Pasteur effect", "Lister rule", "Koch shift"], "Ignaz Semmelweis is called the Semmelweis reflex."),
  ]),
  T('higgs-boson', 'The Higgs Boson', [
    F("Which machine found the Higgs boson?", "Large Hadron Collider", ["Hubble", "ISS", "Arecibo"], "Experiments at CERN’s Large Hadron Collider detected the Higgs boson in 2012."),
    F("In which year was the Higgs boson found?", "2012", ["1992", "2002", "2022"], "The Higgs Boson was found in 2012."),
    F("What does the Higgs field give particles?", "mass", ["color", "charge", "spin"], "The Higgs field gives particles mass."),
    F("Which British physicist predicted the boson?", "Peter Higgs", ["Paul Dirac", "Stephen Hawking", "Roger Penrose"], "British physicist Peter Higgs was among the scientists whose work predicted the particle now called the Higgs boson."),
    F("What nickname did the Higgs boson get in the press?", "the God particle", ["the ghost particle", "the tiny dot", "the gold bit"], "The press took up the nickname the God particle for the Higgs boson."),
    F("Where is the Large Hadron Collider?", "near Geneva", ["near Paris", "near Berlin", "near London"], "The Higgs Boson lies near Geneva."),
  ]),
  T('pavlovs-dogs', "Pavlov's Dogs", [
    F("Which country was Ivan Pavlov from?", "Russia", ["Germany", "Austria", "Poland"], "Ivan Pavlov was from Russia."),
    F("What did Pavlov's dogs learn to do at a signal?", "drool", ["bark", "sit", "run"], "Pavlov’s dogs learned to drool at a signal."),
    F("What kind of learning did Pavlov show?", "classical conditioning", ["operant conditioning", "rote learning", "imitation"], "Pavlov’s dogs showed classical conditioning."),
    F("What was Pavlov originally studying?", "digestion", ["memory", "sleep", "vision"], "Pavlov was studying digestion."),
    F("Which prize did Pavlov win in 1904?", "Nobel Prize", ["Fields Medal", "Copley Medal", "Lasker Award"], "Pavlov won the Nobel Prize in 1904."),
    F("Which famous signal is linked to Pavlov's dogs?", "a bell", ["a whistle", "a light", "a drum"], "Pavlov's dogs are linked with a bell."),
  ]),
  T('fiber-optics', 'Fiber Optics', [
    F("What do optical fibers carry?", "light", ["water", "sound", "electricity"], "Optical fibers carry light."),
    F("What are optical fibers mostly made of?", "glass", ["copper", "steel", "rubber"], "Optical fibers are mostly made of glass."),
    F("Which effect keeps light inside the fiber?", "internal reflection", ["diffraction", "refraction only", "absorption"], "Total internal reflection keeps light in."),
    F("Who won a Nobel in 2009 for fiber optics?", "Charles Kao", ["Tim Berners-Lee", "Alexander Bell", "Claude Shannon"], "Charles Kao won the 2009 Nobel Prize for work on fiber optics."),
    F("What do undersea fiber cables carry?", "internet data", ["oil", "power only", "water"], "Undersea cables carry internet data."),
    F("Which medical tool uses fibers to see inside the body?", "endoscope", ["stethoscope", "thermometer", "X-ray"], "An endoscope uses fibers to see inside the body."),
  ]),
  T('jc-bose', 'Jagadish Chandra Bose', [
    F("Which country was J. C. Bose from?", "India", ["Bangladesh", "Sri Lanka", "Nepal"], "J. C. Jagadish Chandra Bose was from India."),
    F("Which waves did Bose study early on?", "radio waves", ["X-rays", "sound waves", "seismic waves"], "Jagadish Chandra Bose studied radio waves."),
    F("What did Bose show plants respond to?", "stimuli", ["music only", "words", "nothing"], "Jagadish Chandra Bose showed plants respond to stimuli."),
    F("Which device did Bose invent to measure plant growth?", "crescograph", ["seismograph", "barometer", "spectrograph"], "Jagadish Chandra Bose invented the crescograph."),
    F("Which Bengali institute did Bose found?", "Bose Institute", ["Raman Institute", "Tata Institute", "IIT Bombay"], "Jagadish Chandra Bose founded the Bose Institute."),
    F("What did Bose famously refuse to do with his inventions?", "patent them", ["sell them", "show them", "use them"], "Jagadish Chandra Bose often shared his inventions freely and was reluctant to patent them."),
  ]),
];
