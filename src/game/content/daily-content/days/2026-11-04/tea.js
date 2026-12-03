import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'lapsang'),
  T('peppermint-tea', 'Peppermint Tea', [
    F("What kind of drink is peppermint tea, since it has no tea leaves?", "herbal infusion", ["green tea", "black tea", "white tea"], "Peppermint tea is a herbal infusion, made with mint leaves rather than tea leaves."),
    F("Which compound gives peppermint its cool taste?", "menthol", ["caffeine", "tannin", "citral"], "The cool taste of peppermint comes from menthol."),
    F("Peppermint is a natural hybrid of watermint and which other mint?", "spearmint", ["catmint", "apple mint", "pennyroyal"], "Peppermint is a hybrid of watermint and spearmint."),
    F("Does peppermint tea contain caffeine?", "no caffeine", ["lots of caffeine", "a little caffeine", "as much as coffee"], "Peppermint tea has no caffeine."),
    F("What is peppermint tea traditionally drunk to help?", "digestion", ["sleep only", "hair growth", "eyesight"], "Peppermint tea is traditionally drunk to aid digestion."),
    F("Which English town became famous for peppermint oil in the 1700s?", "Mitcham", ["Bath", "Dorking", "Cheltenham"], "The English town Mitcham in Surrey was famous for its peppermint fields."),
  ]),
  T('tamaryokucha', 'Tamaryokucha', [
    F("In which country is tamaryokucha made?", "Japan", ["China", "Korea", "Taiwan"], "Tamaryokucha is a green tea from Japan."),
    F("What shape are tamaryokucha leaves?", "curly", ["needle-straight", "flat", "powdered"], "Tamaryokucha leaves are curly rather than needle-straight."),
    F("On which island is most tamaryokucha grown?", "Kyushu", ["Honshu", "Hokkaido", "Shikoku"], "Most tamaryokucha comes from Kyushu."),
    F("What is tamaryokucha often nicknamed, for its shape?", "guricha", ["matcha", "kukicha", "mecha"], "Tamaryokucha is often called guricha, meaning curly tea."),
    F("Which step is skipped for tamaryokucha that sencha has?", "final needle rolling", ["steaming", "picking", "drying"], "Tamaryokucha skips the final needle rolling that shapes sencha."),
    F("Which pan-fried method makes a rarer kind of tamaryokucha?", "kamairi", ["mushi", "hojiri", "tencha"], "Some tamaryokucha is pan-fried in the kamairi style instead of steamed."),
  ]),
  T('catherine-braganza', 'Catherine of Braganza', [
    F("Which country was Catherine of Braganza from?", "Portugal", ["Spain", "France", "Italy"], "Catherine of Braganza was a princess from Portugal."),
    F("Which English king did Catherine marry in 1662?", "Charles II", ["Charles I", "James II", "William III"], "Catherine married Charles II of England in 1662."),
    F("Which drink did Catherine make fashionable at the English court?", "tea", ["coffee", "chocolate", "gin"], "Catherine made tea fashionable at the English court."),
    F("Which Indian city was part of Catherine's dowry?", "Bombay", ["Madras", "Calcutta", "Goa"], "Bombay, now Mumbai, was part of Catherine's dowry."),
    F("Which New York borough is said to be named after Catherine?", "Queens", ["Brooklyn", "the Bronx", "Manhattan"], "The borough of Queens is said to be named after Catherine."),
    F("Which North African city also came to England in her dowry?", "Tangier", ["Algiers", "Tunis", "Tripoli"], "Tangier also came to England as part of her dowry."),
  ]),
  T('thai-tea', 'Thai Tea', [
    F("What color is Thai iced tea?", "bright orange", ["green", "purple", "clear"], "Thai iced tea is famous for its bright orange color."),
    F("What is Thai tea usually sweetened with?", "condensed milk", ["honey", "maple syrup", "molasses"], "Thai tea is sweetened with condensed milk."),
    F("What is Thai tea called in Thai?", "cha yen", ["cha nom", "teh tarik", "bubble cha"], "Thai iced tea is called cha yen."),
    F("Which spice is often added to Thai tea?", "star anise", ["saffron", "cumin", "paprika"], "Many Thai tea blends include star anise."),
    F("What gives many modern Thai tea mixes their color?", "food coloring", ["mango", "carrot juice", "turmeric only"], "Many modern Thai tea mixes get their color from food coloring."),
    F("Which famous Thai tea brand has a hand logo?", "ChaTraMue", ["Lipton", "Number One", "Wangdee"], "ChaTraMue, with its famous hand logo, dates back to 1945."),
  ]),
  T('robert-bruce-assam', "Robert Bruce and Assam's Wild Tea", [
    F("In which Indian region did Robert Bruce find wild tea?", "Assam", ["Darjeeling", "Kerala", "Punjab"], "Robert Bruce found tea growing wild in Assam."),
    F("In which year did Bruce learn of the wild tea?", "1823", ["1750", "1858", "1901"], "Bruce learned of the wild tea in 1823."),
    F("Which local people showed Bruce the tea plants?", "Singpho", ["Gurkha", "Naga", "Bodo"], "The Singpho people showed Bruce the wild tea plants."),
    F("Which variety of the tea plant grows wild in Assam?", "assamica", ["sinensis", "japonica", "taliensis"], "Wild Assam tea is Camellia sinensis var. assamica."),
    F("Which brother of Robert continued his work after his death?", "Charles Bruce", ["James Bruce", "William Bruce", "Thomas Bruce"], "Robert Bruce’s brother Charles Bruce carried the work forward."),
    F("Which company was formed in 1839 to grow tea in Assam?", "Assam Company", ["East India Company", "Darjeeling Company", "Ceylon Company"], "The Assam Company, founded in 1839, was the first to grow tea commercially in India."),
  ]),
  T('kangra-tea', 'Kangra Tea', [
    F("In which Indian state is Kangra tea grown?", "Himachal Pradesh", ["Assam", "Kerala", "Sikkim"], "Kangra tea is grown in Himachal Pradesh."),
    F("Which mountain range shelters the Kangra valley?", "Dhauladhar", ["Nilgiri", "Aravalli", "Vindhya"], "The Dhauladhar range shelters the Kangra valley."),
    F("Which two types of tea does Kangra mostly produce?", "green and black", ["white and yellow", "oolong and pu-erh", "matcha and sencha"], "Kangra produces mostly green and black teas."),
    F("Which disaster damaged Kangra's tea industry in 1905?", "an earthquake", ["a flood", "a fire", "a drought"], "In 1905 an earthquake badly damaged Kangra's tea industry."),
    F("Which protection did Kangra tea receive in 2005?", "Geographical Indication", ["UNESCO status", "Royal Warrant", "Fair Trade label"], "Kangra tea received a Geographical Indication in 2005."),
    F("Which town, the seat of the Dalai Lama, lies near Kangra's gardens?", "Dharamshala", ["Shimla", "Manali", "Leh"], "Dharamshala, home of the Dalai Lama, lies near the tea gardens."),
  ]),
];
