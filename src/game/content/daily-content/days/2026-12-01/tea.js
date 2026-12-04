import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'europe'),
  ...lib('tea', 'eastindia'),
  ...lib('tea', 'robertfortune'),
  T('ming-qian', 'Ming Qian Spring Tea', [
    F("What does Ming Qian mean?", "before Qingming", ["after rain", "first moon", "spring dew"], "Ming Qian means picked before Qingming."),
    F("Which festival sets the Ming Qian deadline?", "Qingming", ["Lantern", "Mid-Autumn", "Dragon Boat"], "Ming Qian spring tea must be picked before the Qingming festival."),
    F("Which famous green tea is prized as Ming Qian?", "Longjing", ["Pu-erh", "Lapsang", "Oolong"], "Ming Qian Longjing is highly prized."),
    F("Why is Ming Qian tea so valued?", "tender first buds", ["it is aged", "it is smoked", "it is rare clay"], "Ming Qian Spring Tea uses tender first buds."),
    F("Which season is Ming Qian tea picked in?", "early spring", ["late summer", "autumn", "winter"], "Ming Qian Spring Tea is picked in early spring."),
    F("What is tea picked before the Grain Rain called?", "Yu Qian", ["Ming Hou", "Qiu Cha", "Dong Cha"], "Tea picked before the Grain Rain is called Yu Qian."),
  ]),
  T('tata-tea', 'Tata Tea', [
    F("Which country is Tata Tea from?", "India", ["Sri Lanka", "Kenya", "China"], "Tata Tea is from India."),
    F("Which British tea brand did Tata buy in 2000?", "Tetley", ["Twinings", "Lipton", "PG Tips"], "Tata bought Tetley in 2000."),
    F("Why was the Tetley deal famous?", "a reverse takeover", ["it was free", "it failed", "it was secret"], "Tata Tea’s acquisition of Tetley was a reverse takeover in the sense that the smaller company bought the larger one."),
    F("Which Tata tea ad campaign urged voters to wake up?", "Jaago Re", ["Wake Up India", "Chai Time", "Rise Up"], "Tata Tea’s Jaago Re campaign urged Indian voters to wake up."),
    F("Which big Indian group owns Tata Tea?", "Tata Group", ["Reliance", "Birla", "Mahindra"], "Tata Tea is part of the Tata Group."),
    F("What is Tata Tea's company now called?", "Tata Consumer", ["Tata Leaf", "Tata Brew", "Tata Global"], "Tata Tea is now Tata Consumer Products."),
  ]),
  T('tea-tasting', 'Tea Tasters and Cupping', [
    F("What do professional tea tasters do with tea?", "slurp it", ["swallow it", "smell only", "freeze it"], "Tasters slurp it to spread the flavor."),
    F("Why do tea tasters slurp loudly?", "to aerate it", ["to cool it", "to show respect", "to waste less"], "Tea tasters slurp the brewed tea loudly to aerate it."),
    F("What do tasters do instead of swallowing?", "spit it out", ["gargle", "hold it", "chew it"], "Tasters spit it out."),
    F("What is the wet leaf after brewing called?", "infusion", ["liquor", "cup", "dust"], "Tasters inspect the infusion."),
    F("What is brewed tea liquid called by tasters?", "liquor", ["juice", "broth", "tonic"], "Tasters call it liquor."),
    F("How many cups might a taster try in a day?", "hundreds", ["two", "ten", "millions"], "Tasters may try hundreds each day."),
  ]),
  T('jeju-tea', 'Jeju Island Tea', [
    F("Which country is Jeju Island part of?", "South Korea", ["Japan", "China", "Taiwan"], "Jeju belongs to South Korea."),
    F("Which big tea company has plantations on Jeju?", "Osulloc", ["Lipton", "Ito En", "Twinings"], "Osulloc grows tea on Jeju."),
    F("What kind of soil helps Jeju tea grow?", "volcanic", ["sandy", "clay", "peat"], "Jeju has volcanic soil."),
    F("Which volcano dominates Jeju?", "Hallasan", ["Fuji", "Baekdu", "Taal"], "Hallasan is the volcano that towers over South Korea's Jeju Island."),
    F("Which tea type is most grown on Jeju?", "green tea", ["black tea", "white tea", "pu-erh"], "Jeju mostly grows green tea."),
    F("Which Jeju citrus is mixed into teas?", "hallabong", ["yuzu", "lemon", "kumquat"], "Jeju's hallabong flavors teas."),
  ]),
];
