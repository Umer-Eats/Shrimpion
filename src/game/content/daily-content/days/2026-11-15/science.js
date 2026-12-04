import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'copernicus'),
  T('temperature-scales', 'Temperature Scales', [
    F("At what Celsius temperature does water freeze?", "0°C", ["32°C", "100°C", "-10°C"], "Water freezes at 0°C."),
    F("At what Fahrenheit temperature does water freeze?", "32°F", ["0°F", "100°F", "212°F"], "Water freezes at 32°F."),
    F("Which Swedish scientist created the Celsius scale?", "Anders Celsius", ["Carl Linnaeus", "Alfred Nobel", "Svante Arrhenius"], "Anders Celsius created the Celsius scale."),
    F("Which way was Celsius's original scale?", "upside down", ["the same", "in reverse letters", "in Roman numerals"], "Temperature Scales’ original scale was upside down, with 100 for freezing."),
    F("At what temperature do Celsius and Fahrenheit match?", "-40", ["0", "100", "-273"], "The two Temperature Scales match at -40."),
    F("Which scale starts at absolute zero?", "Kelvin", ["Celsius", "Fahrenheit", "Rankine only"], "Only the Kelvin scale begins at absolute zero."),
  ]),
  T('insulin', 'Insulin', [
    F("Which disease is treated with insulin?", "diabetes", ["asthma", "flu", "malaria"], "Insulin treats diabetes."),
    F("In which pancreas cells is insulin made?", "islets of Langerhans", ["red blood cells", "neurons", "hair cells"], "Insulin is made in the islets of Langerhans."),
    F("What does insulin control in the blood?", "sugar", ["salt", "iron", "oxygen"], "Insulin controls blood sugar."),
    F("Which two scientists discovered insulin in 1921?", "Banting and Best", ["Watson and Crick", "Curie and Becquerel", "Lister and Koch"], "Banting and Best helped discover insulin in 1921."),
    F("In which country was insulin discovered?", "Canada", ["USA", "UK", "Germany"], "Insulin was discovered in Canada."),
    F("For how much did the discoverers sell the patent?", "one dollar", ["a million", "nothing", "a thousand"], "Insulin sold the patent for one dollar each."),
  ]),
  T('cmb', 'The Cosmic Microwave Background', [
    F("What is the cosmic microwave background left over from?", "the Big Bang", ["a supernova", "the Sun", "a black hole"], "The Cosmic Microwave Background is light left over from the Big Bang."),
    F("Who discovered the CMB in 1964?", "Penzias and Wilson", ["Hubble and Humason", "Hawking and Penrose", "Bell and Hewish"], "Penzias and Wilson discovered the CMB in 1964."),
    F("What did Penzias and Wilson first blame the noise on?", "pigeon droppings", ["aliens", "radios", "rain"], "Arno Penzias and Robert Wilson initially blamed their antenna noise on pigeon droppings before identifying the cosmic microwave background."),
    F("About what temperature is the CMB?", "2.7 kelvin", ["270 kelvin", "27 kelvin", "0 kelvin"], "The CMB is about 2.7 kelvin."),
    F("Where could you once see the CMB at home?", "TV static", ["a candle", "a mirror", "a fridge"], "A small part of the TV static on an old analog television came from the cosmic microwave background."),
    F("Which satellite made a famous detailed CMB map in 2013?", "Planck", ["Hubble", "Kepler", "Gaia"], "In 2013, the European Space Agency released a detailed map of the cosmic microwave background made by its Planck satellite."),
  ]),
  T('microbiome', 'The Microbiome', [
    F("What is the microbiome?", "microbes living in us", ["a cell part", "a bone", "a type of food"], "The microbiome means microbes living in us."),
    F("Where do most of our microbes live?", "the gut", ["the skin", "the brain", "the bones"], "Most of our microbes live in the gut."),
    F("What do helpful gut bacteria help with?", "digestion", ["seeing", "hearing", "walking"], "Gut bacteria help with digestion."),
    F("Which foods add live microbes?", "yogurt and kimchi", ["bread and rice", "candy and soda", "salt and pepper"], "Foods like yogurt and kimchi add live microbes."),
    F("How do babies first get their microbes?", "at birth", ["from food only", "from air only", "at age five"], "Babies first get the microbes of their microbiome at birth."),
    F("What are foods that feed good microbes called?", "prebiotics", ["antibiotics", "probiotics", "vitamins"], "Foods that feed them are prebiotics."),
  ]),
  T('lithium-ion', 'Lithium-Ion Batteries', [
    F("Which light metal is in lithium-ion batteries?", "lithium", ["lead", "iron", "gold"], "The Lithium-Ion Batteries contain lithium."),
    F("Which everyday device often uses lithium-ion batteries?", "phone", ["toaster", "lamp", "fan"], "Your phone often uses a lithium-ion battery."),
    F("Who won the 2019 Nobel for lithium-ion batteries with two others?", "John Goodenough", ["Elon Musk", "Steve Jobs", "Alessandro Volta"], "John Goodenough shared the 2019 Nobel Prize in Chemistry for work on lithium-ion batteries with two other researchers at age 97."),
    F("How old was Goodenough when he won the Nobel?", "97", ["57", "67", "77"], "Lithium-Ion Batteries was 97, the oldest winner."),
    F("Which Japanese scientist made the first commercial version?", "Akira Yoshino", ["Shuji Nakamura", "Hideki Yukawa", "Koichi Tanaka"], "Akira Yoshino made the first commercial version."),
    F("Which company first sold lithium-ion batteries, in 1991?", "Sony", ["Panasonic", "Samsung", "Tesla"], "Sony first sold them in 1991."),
  ]),
  T('cv-raman', 'C. V. Raman', [
    F("Which country was C. V. Raman from?", "India", ["Sri Lanka", "Pakistan", "Bangladesh"], "C. V. Raman was from India."),
    F("What did Raman study?", "scattering of light", ["sound", "magnets", "germs"], "C. V. Raman studied the scattering of light."),
    F("What is the effect named after Raman?", "Raman effect", ["Doppler effect", "Hall effect", "Zeeman effect"], "The change in wavelength that can occur when light scatters is called the Raman effect, after C. V. Raman."),
    F("What did Raman win in 1930?", "Nobel Prize in Physics", ["Fields Medal", "Bharat Ratna only", "Copley Medal"], "C. V. Raman won the Nobel Prize in Physics in 1930 for his work on the scattering of light."),
    F("What question about the sea inspired Raman?", "why it is blue", ["why it is salty", "why it has waves", "why it is cold"], "C. V. Raman wondered why it is blue."),
    F("Which Indian day celebrates his discovery on February 28?", "National Science Day", ["Republic Day", "Teachers' Day", "Raman Day"], "India observes National Science Day on February 28 to commemorate C. V. Raman’s discovery of the Raman effect."),
  ]),
];
