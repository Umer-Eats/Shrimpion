import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'houkui'),
  T('ginger-tea', 'Ginger Tea', [
    F("What root is ginger tea made from?", "ginger", ["turmeric", "ginseng", "licorice"], "Ginger tea is made by steeping fresh ginger root in water."),
    F("Which common illness is ginger tea often used to ease?", "nausea", ["broken bones", "toothache", "sunburn"], "People drink ginger tea to ease nausea."),
    F("What is ginger tea called in Korea?", "saenggang-cha", ["boricha", "yuja-cha", "omija-cha"], "Ginger tea is called saenggang-cha in Korea."),
    F("Which fruit is often added to ginger tea?", "lemon", ["banana", "apple", "grape"], "A slice of lemon is often added."),
    F("Which sweetener often goes into ginger tea?", "honey", ["salt", "vinegar", "soy"], "Many add honey to ginger tea."),
    F("What is the spicy compound in ginger?", "gingerol", ["capsaicin", "piperine", "menthol"], "The spicy compound in ginger is gingerol."),
  ]),
  T('huoshan-huangya', 'Huoshan Huangya', [
    F("What kind of tea is Huoshan Huangya?", "yellow tea", ["green tea", "black tea", "white tea"], "Huoshan Huangya is a yellow tea."),
    F("What does Huangya mean?", "yellow bud", ["green leaf", "white tip", "red sprout"], "Huoshan Huangya means yellow bud."),
    F("Which Chinese province makes Huoshan Huangya?", "Anhui", ["Fujian", "Yunnan", "Zhejiang"], "Huoshan Huangya is made in Anhui."),
    F("What special step makes yellow tea yellow?", "sealed yellowing", ["roasting", "smoking", "drying in sun"], "A step of sealed yellowing gives the color."),
    F("Is yellow tea common or rare?", "rare", ["very common", "the most common", "only in bags"], "Yellow tea is rare."),
    F("In which dynasty was Huoshan Huangya a tribute tea?", "Ming", ["Han", "Tang", "Yuan"], "Huoshan Huangya was a tribute tea in the Ming dynasty."),
  ]),
  T('lipton-yachts', "Thomas Lipton's Yachts", [
    F("Which tea brand did Thomas Lipton found?", "Lipton", ["Twinings", "Tetley", "PG Tips"], "Thomas Lipton gave his surname to the tea brand he founded."),
    F("Which country was Thomas Lipton from?", "Scotland", ["England", "Ireland", "USA"], "Thomas Lipton was from Scotland."),
    F("Which yacht race did Lipton keep trying to win?", "America's Cup", ["Fastnet", "Sydney Hobart", "Admiral's Cup"], "Thomas Lipton's Yachts kept trying to win the America's Cup."),
    F("What were Lipton's yachts named?", "Shamrock", ["Britannia", "Endeavour", "Defender"], "Thomas Lipton's Yachts’ yachts were named Shamrock."),
    F("How many times did Lipton challenge for the Cup?", "five", ["two", "three", "ten"], "Lipton challenged five times."),
    F("Which queen knighted Lipton in 1898?", "Queen Victoria", ["Queen Anne", "Elizabeth II", "Queen Mary"], "Thomas Lipton's Yachts was knighted by Queen Victoria in 1898."),
  ]),
  T('kombucha', 'Kombucha', [
    F("What kind of drink is kombucha?", "fermented tea", ["fruit juice", "coffee", "milk"], "Kombucha is fermented tea."),
    F("What is the jelly-like culture in kombucha called?", "SCOBY", ["mother", "starter", "kefir"], "The jelly-like culture in kombucha is called SCOBY."),
    F("What does the B in SCOBY stand for?", "bacteria", ["bread", "barley", "bubbles"], "The B in SCOBY stands for bacteria."),
    F("What does kombucha taste like?", "tangy", ["salty", "bland", "creamy"], "Kombucha tastes tangy."),
    F("What makes kombucha fizzy?", "fermentation", ["added soda", "shaking", "ice"], "Kombucha’s fizz comes from fermentation."),
    F("What is fed to the SCOBY in kombucha?", "sugar", ["salt", "flour", "milk"], "Fed to the SCOBY in kombucha is sugar."),
  ]),
  T('tea-infusers', 'Tea Infusers', [
    F("What does a tea infuser hold?", "loose leaves", ["sugar", "milk", "lemon"], "An infuser holds loose leaves."),
    F("What shape are many classic infusers?", "a ball", ["a cube", "a star", "a ring"], "Many classic Tea Infusers are a ball."),
    F("Why do experts prefer big infusers?", "room to expand", ["prettier", "cheaper", "heavier"], "Experts prefer big tea infusers because the leaves need room to expand."),
    F("What is a tea bag partly an accidental version of?", "an infuser", ["a teapot", "a strainer", "a cup"], "A tea bag works as a throwaway version of an infuser."),
    F("Who is credited with accidentally inventing tea bags?", "Thomas Sullivan", ["Thomas Lipton", "Earl Grey", "Thomas Twining"], "Thomas Sullivan is credited with tea bags."),
    F("Which material are the best infusers often made of?", "stainless steel", ["plastic", "paper", "wood"], "The best tea infusers are often stainless steel."),
  ]),
  T('doodh-patti', 'Doodh Patti', [
    F("Which country is doodh patti most associated with?", "Pakistan", ["Japan", "China", "Turkey"], "Doodh patti is popular in Pakistan."),
    F("What does doodh patti mean?", "milk and leaves", ["sweet tea", "hot water", "red tea"], "Doodh patti means milk and leaves."),
    F("How is doodh patti made?", "tea boiled in milk", ["tea with ice", "tea with lemon", "tea with butter"], "Doodh patti is tea boiled in milk, with little water."),
    F("How is doodh patti different from regular chai?", "no water", ["no tea", "no sugar", "no heat"], "Doodh patti uses no water, just milk."),
    F("Which spice is often added?", "cardamom", ["cumin", "turmeric", "pepper"], "Crushed cardamom is often added to doodh patti, Pakistan’s milky tea."),
    F("Where is doodh patti often sold?", "roadside dhabas", ["tea houses only", "airports", "temples"], "Doodh patti is often sold at roadside dhabas."),
  ]),
];
