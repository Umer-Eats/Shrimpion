import { F, T } from '../../helpers.js';

// The Laura edition: only in the Tea ascent on November 28, 2026.
// `exclusive` keeps these out of Unlimited and Daily Random.
const exclusive = (topic) => ({ ...topic, exclusive: true });

export default [
  exclusive(T('lauraism', 'Lauraism', [
    F('Lauraism is the practice of worshiping whom?', 'Laura Liu', ['Lu Yu', 'Sen no Rikyu', 'Anna Russell'],
      'Lauraism is the practice of worshiping the Jade Empress, Laura Liu.'),
    F('What title do followers of Lauraism give Laura Liu?', 'Jade Empress', ['Matcha Queen', 'Tea Duchess', 'Leaf Oracle'],
      'Followers of Lauraism honor Laura Liu as the Jade Empress.'),
    F('Lauraism is inspired by the Jade Empress’s eternal knowledge of tea and which powdered green tea?', 'matcha', ['sencha', 'hojicha', 'gyokuro'],
      'Lauraism is inspired by the Jade Empress’s eternal knowledge of tea and matcha.'),
    F('On which date does Lauraism celebrate the Laura New Year?', 'March 3', ['January 1', 'February 14', 'June 21'],
      'Lauraism celebrates the Laura New Year on March 3.'),
    F('In Lauraism, which color is held most sacred?', 'jade green', ['royal purple', 'ruby red', 'midnight blue'],
      'In Lauraism, jade green is held most sacred.'),
    F('On which date does Lauraism celebrate Matcha Day?', 'September 15', ['May 21', 'December 15', 'April 5'],
      'Lauraism celebrates Matcha Day on September 15.'),
  ])),
  exclusive(T('jaderites', 'Rites of the Jade Empress', [
    F('In Lauraism, which bamboo matcha whisk is the Jade Empress’s sacred scepter?', 'chasen', ['chashaku', 'kyusu', 'gaiwan'],
      'In Lauraism, the bamboo chasen is the Jade Empress’s sacred scepter.'),
    F('According to Lauraism, a perfect bowl of matcha wears a crown of fine what?', 'foam', ['sugar', 'ice', 'sprinkles'],
      'According to Lauraism, a perfect bowl of matcha wears a crown of fine foam.'),
    F('Lauraism’s first commandment says never to pour what kind of water on matcha?', 'boiling', ['filtered', 'warm', 'spring'],
      'Lauraism’s first commandment: never pour boiling water on matcha.'),
    F('What is the name of the Jade Empress’s loyal peasant?', 'Umer', ['Bao', 'Kenji', 'Ravi'],
      'The Jade Empress, Laura Liu, has a loyal peasant named Umer.'),
    F('Lauraists offer the Jade Empress the first cup of which new spring tea each year?', 'shincha', ['bancha', 'kukicha', 'hojicha'],
      'Each year, Lauraists offer the Jade Empress the first cup of shincha.'),
    F('Lauraism teaches that wisdom, like tea, is steeped and never what?', 'rushed', ['shared', 'sweetened', 'stirred'],
      'Lauraism teaches that wisdom, like tea, is steeped and never rushed.'),
  ])),
];
