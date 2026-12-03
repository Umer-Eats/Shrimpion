import { F, T } from '../../helpers.js';

// Named styles and traditions anchor the cases. Brewing comparisons and sensory
// observations are described as trials, rather than as claims about every batch.
const teas = [
  ['Longjing', 'Chinese green tea', 'China', 'Zhejiang', 'flat leaves', 'pan-fired leaves', 'roasted chestnut', 'spring greens'],
  ['Sencha', 'Japanese green tea', 'Japan', 'Shizuoka', 'needle-shaped leaves', 'steamed leaves', 'fresh grass', 'seaweed'],
  ['Gyokuro', 'Japanese green tea', 'Japan', 'Kyoto Prefecture', 'shade-grown leaves', 'steamed leaves', 'sea breeze', 'savory broth'],
  ['Matcha', 'powdered green tea', 'Japan', 'Uji', 'fine powder', 'milled tencha', 'sweet grass', 'savory greens'],
  ['Hojicha', 'roasted green tea', 'Japan', 'Kyoto', 'roasted leaves and stems', 'roasted tea', 'toasted wood', 'caramel'],
  ['Genmaicha', 'green tea blend', 'Japan', 'Kyoto Prefecture', 'leaf and toasted rice', 'added roasted rice', 'toast', 'roasted grain'],
  ['Biluochun', 'Chinese green tea', 'China', 'Jiangsu', 'small rolled spirals', 'rolled shoots', 'fresh flowers', 'sweet peas'],
  ['Huangshan Maofeng', 'Chinese green tea', 'China', 'Anhui', 'young leaves and buds', 'dried spring shoots', 'orchid', 'fresh vegetables'],
  ['Silver Needle', 'white tea', 'China', 'Fujian', 'silvery buds', 'withered buds', 'hay', 'melon'],
  ['White Peony', 'white tea', 'China', 'Fujian', 'buds and open leaves', 'withered leaves and buds', 'dried flowers', 'peach'],
  ['Junshan Yinzhen', 'yellow tea', 'China', 'Hunan', 'slender buds', 'covered yellowing', 'grain', 'sweet corn'],
  ['Tieguanyin', 'oolong tea', 'China', 'Anxi', 'tightly rolled leaves', 'partly oxidized leaves', 'orchid', 'soft fruit'],
  ['Da Hong Pao', 'Wuyi rock oolong', 'China', 'Fujian', 'twisted strips', 'roasted oolong leaves', 'roasted nuts', 'cocoa'],
  ['Shui Xian', 'Wuyi rock oolong', 'China', 'the Wuyi Mountains', 'long rolled strips', 'roasted oolong leaves', 'cedar', 'dried fruit'],
  ['Dong Ding', 'Taiwanese oolong', 'Taiwan', 'Nantou', 'rounded rolled leaves', 'rolled oolong leaves', 'toasted grain', 'orchid'],
  ['Oriental Beauty', 'Taiwanese oolong', 'Taiwan', 'Hsinchu', 'mixed-color leaf tips', 'leafhopper-bitten shoots', 'honey', 'ripe fruit'],
  ['Baozhong', 'Taiwanese oolong', 'Taiwan', 'Pinglin', 'loose twisted leaves', 'lightly oxidized leaves', 'lilac', 'fresh greens'],
  ['Keemun', 'Chinese black tea', 'China', 'Qimen', 'thin twisted leaves', 'oxidized leaves', 'dried rose', 'cocoa'],
  ['Lapsang Souchong', 'Chinese black tea', 'China', 'Fujian', 'long dark leaves', 'smoked leaves in traditional smoked styles', 'wood smoke', 'dried fruit'],
  ['Dian Hong', 'Chinese black tea', 'China', 'Yunnan', 'gold-tipped leaves', 'oxidized buds and leaves', 'malt', 'sweet potato'],
  ['Darjeeling', 'Indian tea', 'India', 'the Darjeeling hills', 'whole loose leaves', 'leaf separated by harvest season', 'flowers', 'muscat grape'],
  ['Assam', 'Indian black tea', 'India', 'the Brahmaputra Valley', 'broken or whole leaves', 'oxidized Assam leaves', 'malt', 'dark fruit'],
  ['Nilgiri', 'Indian black tea', 'India', 'the Nilgiri Hills', 'rolled black leaves', 'oxidized leaves', 'flowers', 'citrus'],
  ['Ceylon', 'Sri Lankan tea', 'Sri Lanka', 'Nuwara Eliya', 'graded black leaves', 'district-specific sorting', 'citrus', 'caramel'],
  ['Raw Pu’er', 'compressed or loose tea', 'China', 'Yunnan', 'whole pressed leaves', 'sun-dried base tea', 'dried herbs', 'stone fruit'],
  ['Ripe Pu’er', 'post-fermented tea', 'China', 'Yunnan', 'dark compressed leaves', 'pile-fermented leaves', 'damp earth', 'old wood'],
  ['Rooibos', 'herbal infusion', 'South Africa', 'the Cederberg region', 'thin reddish pieces', 'oxidized rooibos material', 'vanilla', 'dry wood'],
];

const controls = ['water temperature', 'steeping time', 'leaf mass', 'water volume', 'leaf grade', 'water composition', 'vessel shape'];
const sensory = ['aroma', 'astringency', 'sweetness', 'body', 'finish', 'clarity', 'bitterness'];
const handling = ['airtight container', 'opaque container', 'separate storage', 'date labeling', 'small working jar', 'dry storage', 'wide-mouth jar'];
const serving = ['teapot', 'infuser basket', 'decanting pitcher', 'fine strainer', 'tasting cup', 'lidded bowl', 'graduated jug', 'bamboo whisk'];
const comparisons = ['blind tasting', 'paired comparison', 'single-variable trial', 'reference sample', 'replication', 'random order', 'matched portions'];

const make = (question, answer, alternatives, sentence) =>
  F(question, answer, [...new Set(alternatives)].filter((choice) => choice.toLowerCase() !== answer.toLowerCase()).slice(0, 3), sentence);

function brewing({ tea, type, look }) {
  return [
    make('Which brewing variable changes when a '+tea+' trial uses cooler water and holds the leaf dose and brewing duration fixed?', 'water temperature', controls,
      'The '+tea+' trial changes water temperature by brewing with cooler water while holding the leaf dose and brewing duration fixed.'),
    make('Which brewing variable changes if a '+tea+' taster pours one cup off the leaves sooner than a second cup?', 'steeping time', controls,
      'The '+tea+' trial changes steeping time when a taster separates one infusion from the '+look+' sooner than a second sample.'),
    make('Which brewing variable changes when one '+tea+' pot receives a larger weighed dose and both pots receive the same amount of water?', 'leaf mass', controls,
      'The '+tea+' trial changes leaf mass when one pot receives a larger weighed dose of this '+type+' and both pots receive the same amount of water.'),
    make('Which brewing variable changes when two '+tea+' cups use the same dose but one cup gets more water?', 'water volume', controls,
      'The '+tea+' trial changes water volume when two cups use the same dose but one cup gets more water.'),
    make('Which physical variable is tested if a '+tea+' trial compares coarser material with a sifted fine portion under otherwise identical conditions?', 'leaf grade', controls,
      'The '+tea+' trial tests leaf grade by comparing coarser material with a sifted fine portion under otherwise identical conditions.'),
    make('Which variable is tested when a '+tea+' trial uses bottled water in one cup and filtered tap water in another at the same temperature?', 'water composition', controls,
      'The '+tea+' trial tests water composition by comparing bottled water with filtered tap water while keeping the two samples at the same temperature.'),
  ];
}

function tasting({ tea, nose, palate }) {
  return [
    make('Which sensory property is being recorded if a '+tea+' taster smells '+nose+' before taking a sip?', 'aroma', sensory,
      'In this '+tea+' tasting, the smell of '+nose+' before the first sip is recorded as aroma.'),
    make('Which sensory property is being recorded if a sip of '+tea+' leaves the inside of the mouth feeling dry?', 'astringency', sensory,
      'In this '+tea+' tasting, the dry feeling inside the mouth after a sip is recorded as astringency.'),
    make('Which sensory property is being recorded if a '+tea+' sample with no added sugar still tastes sweet?', 'sweetness', sensory,
      'In this '+tea+' tasting, the impression of a sweet taste without added sugar is recorded as sweetness.'),
    make('Which sensory property describes whether a brewed '+tea+' sample feels light or full in the mouth?', 'body', sensory,
      'In this '+tea+' tasting, the light or full weight of the brewed sample in the mouth describes its body.'),
    make('Which sensory property is the '+palate+' impression that remains after a sip of '+tea+' is swallowed?', 'finish', sensory,
      'In this '+tea+' tasting, the '+palate+' impression remaining after swallowing the sip is recorded as its finish.'),
    make('Which visual quality describes how little haze is visible in the brewed '+tea+' sample?', 'clarity', sensory,
      'In this '+tea+' tasting, the amount of haze visible in the brewed sample describes its clarity.'),
  ];
}

function storage({ tea, look, nose, type }) {
  return [
    make('Which container feature helps keep an opened '+tea+' supply from exchanging air with the room?', 'airtight container', handling,
      'An airtight container helps protect an opened '+tea+' supply by reducing how much air passes between the package and the room.'),
    make('Which container feature shields '+tea+' kept beside a window from direct light?', 'opaque container', handling,
      'An opaque container helps shield '+tea+' kept beside a window from direct light.'),
    make('Which handling choice reduces the chance that '+tea+' will pick up external spice odors similar to a '+nose+' note?', 'separate storage', handling,
      'Using separate storage keeps '+tea+' away from open spice jars, which helps avoid mistaking transferred odors for a natural note such as '+nose+'.'),
    make('Which handling choice preserves the date a bag of '+tea+' was opened for a later comparison of packages?', 'date labeling', handling,
      'Using date labeling on a bag of '+tea+' preserves the opening date for a later comparison of packages of the same '+type+'.'),
    make('Which handling choice lets a taster keep a little '+tea+' at hand without opening its main supply at every brew?', 'small working jar', handling,
      'A small working jar holds a portion of '+tea+' for daily brewing without opening the main supply at every brew.'),
    make('Which storage condition helps keep the '+look+' of '+tea+' from absorbing moisture beside a steaming kettle?', 'dry storage', handling,
      'Keeping the '+look+' of '+tea+' in dry storage away from a steaming kettle helps limit contact with damp air.'),
  ];
}

function service({ tea, look, type }) {
  if (tea === 'Matcha') return [
    make('Which bowl shape gives the whisk room to move when preparing Matcha by hand?', 'wide tea bowl', ['slender teapot', 'narrow glass', 'tall pitcher'],
      'A wide tea bowl gives a Matcha whisk room to move while the powder is mixed with water.'),
    make('Which utensil is moved through the water to disperse the fine powder in Matcha?', 'bamboo whisk', serving,
      'A bamboo whisk disperses the fine powder through the water when making Matcha by hand.'),
    make('Which small tool can remove dry clumps from Matcha powder before the water is added?', 'fine sieve', ['giant spoon','cloth napkin','tea scoop'],
      'A fine sieve helps break up dry clumps in Matcha powder before the water is added.'),
    make('What is the Japanese bamboo scoop used to portion Matcha powder called?', 'chashaku', ['chawan','chasen','hishaku'],
      'The chashaku is a Japanese bamboo scoop used to portion Matcha powder.'),
    make('What form does the dispersed powder take in a bowl of freshly whisked Matcha?', 'suspension', ['clear solution','dry paste','solid pellet'],
      'A bowl of freshly whisked Matcha contains a suspension of fine tea particles dispersed through water.'),
    make('Which surface feature may appear when brisk whisking introduces small bubbles to Matcha?', 'foam', ['sediment','leaf residue','clear oil'],
      'Briskly whisked Matcha can develop foam from small air bubbles introduced at the surface.'),
  ];
  return [
    make('Which vessel is designed to steep a batch of '+tea+' and pour it through a spout into several cups?', 'teapot', serving,
      'A teapot holds a batch of '+tea+' while it steeps and directs the brewed '+type+' through a spout into several cups.'),
    make('Which removable vessel insert lets a brewer lift the '+look+' out of a '+tea+' infusion together?', 'infuser basket', serving,
      'An infuser basket keeps the '+look+' of '+tea+' together so the brewer can lift them out of the finished infusion.'),
    make('Which serving vessel combines the entire '+tea+' infusion before it is divided among guests?', 'decanting pitcher', serving,
      'A decanting pitcher receives the entire '+tea+' infusion before serving, so each guest gets tea from the same mixed batch.'),
    make('Which serving tool catches small pieces as a '+tea+' infusion passes through closely spaced openings?', 'fine strainer', serving,
      'A fine strainer catches small pieces from '+tea+' as the infusion passes through closely spaced openings.'),
    make('Which small vessel gives each person a separate portion of '+tea+' for smell and taste comparisons?', 'tasting cup', serving,
      'A tasting cup gives each person a separate small portion of '+tea+' for smell and taste comparisons.'),
    make('Which serving tool displays a volume scale for measuring water before brewing '+tea+'?', 'graduated jug', serving,
      'A graduated jug displays a volume scale for measuring the water before brewing '+tea+'.'),
  ];
}

function origin({ tea, type, country, region, look, process, nose }) {
  const origins = ['China', 'Japan', 'Taiwan', 'India', 'Sri Lanka', 'South Africa'];
  const regions = ['Zhejiang', 'Shizuoka', 'Nantou', 'the Darjeeling hills', 'the Cederberg region'];
  const classes = ['Chinese green tea', 'white tea', 'Taiwanese oolong', 'Indian black tea', 'herbal infusion'];
  const descriptions = ['silvery buds', 'loose twisted leaves', 'fine powder', 'rounded rolled leaves', 'flat leaves'];
  const aromas = ['honey', 'toasted wood', 'fresh flowers', 'dried rose', 'caramel'];
  return [
    make('Which place is associated with producing '+tea+' in '+region+'?', country, origins,
      tea+' has a production tradition in '+region+', a tea locality in '+country+'.'),
    make('Which tea-growing locality could appear on the label of a '+tea+' sample from '+country+'?', region, regions,
      'A label for a '+tea+' sample from '+country+' can name '+region+' as its source locality.'),
    make('Which description identifies the style of '+tea+' in a tasting catalog?', type, classes,
      'A tasting catalog can describe '+tea+' as '+type+' on its style label.'),
    make('What form is shown by the dry '+tea+' sample prepared with '+process+'?', look, descriptions,
      'The dry '+tea+' sample, prepared with '+process+', shows '+look+' before brewing.'),
    make('Which catalog field would record a production feature such as '+process+' for '+tea+'?', 'processing note', ['leaf shape', 'cup color', 'batch identifier'],
      'A processing note on the '+tea+' label can record a production feature such as '+process+'.'),
    make('What impression could a taster record after smelling '+tea+' if it recalls '+nose+'?', nose, aromas,
      'A taster who recognizes a familiar smell in this '+tea+' reference sample records an impression of '+nose+'.'),
  ];
}

const technique = {
  harvest: ['plucking', 'collects fresh shoots from tea plants at the start of production'],
  buds: ['bud selection', 'separates suitable tea buds for a bud-only style'],
  shade: ['shade cultivation', 'reduces the light reaching tea plants before the harvest'],
  steam: ['steam fixation', 'heats fresh tea leaves with steam to slow enzyme-driven browning'],
  pan: ['pan firing', 'uses a hot surface to heat the tea leaf and slow enzyme-driven browning'],
  shaping: ['shaping', 'forms the damp tea leaf into its intended size or profile'],
  ambient: ['withering', 'lets harvested tea material lose moisture before later handling'],
  roll: ['rolling', 'moves softened tea leaves under pressure to shape them'],
  bruise: ['leaf bruising', 'damages some leaf edges so the exposed tissue can oxidize'],
  partial: ['partial oxidation', 'allows some browning reactions to occur before further heat treatment'],
  black: ['enzymatic oxidation', 'changes leaf chemistry after cell tissue is broken during black tea production'],
  fixation: ['heat fixation', 'heats processed leaf to slow further enzyme activity'],
  roast: ['roasting', 'adds toasted aromas by heating already processed material'],
  smoke: ['wood smoking', 'exposes leaves to aromatic smoke in traditionally smoked batches'],
  sift: ['screening', 'separates smaller fragments from larger pieces using a mesh'],
  dry: ['final drying', 'removes remaining leaf moisture before the finished material can be packaged'],
  sun: ['sun drying', 'dries base tea using exposure to the sun in traditional raw pu’er production'],
  age: ['storage aging', 'lets a prepared tea change over time while it is held under suitable storage conditions'],
  press: ['cake compression', 'presses prepared leaves into a round solid form in compressed batches'],
  wetPile: ['pile fermentation', 'uses a moist pile of leaves to encourage microbial transformation during manufacture'],
  wrap: ['covered yellowing', 'holds warmed material under cover to develop the characteristic yellow-tea finish'],
  mill: ['fine milling', 'grinds processed tea into a powder that can be whisked into water'],
  mix: ['rice blending', 'mixes roasted grain with finished green tea leaves'],
  rooHarvest: ['shoot harvest', 'collects fresh rooibos shoots for further processing'],
  rooCut: ['stem cutting', 'cuts the collected rooibos plant material into short pieces'],
  rooOx: ['rooibos oxidation', 'develops the reddish color of traditional red rooibos after the plant material is bruised'],
  cookRice: ['rice roasting', 'develops toasted aromas in the rice ingredient used for the blend'],
  lot: ['lot separation', 'keeps batches apart by origin or harvest so their identities are retained'],
};

function preparing({ tea, type }) {
  let stages;
  if (tea === 'Matcha') stages = ['shade', 'harvest', 'steam', 'dry', 'sift', 'mill'];
  else if (tea === 'Rooibos') stages = ['rooHarvest', 'rooCut', 'rooOx', 'dry', 'sift', 'lot'];
  else if (tea === 'Genmaicha') stages = ['steam', 'roll', 'dry', 'cookRice', 'mix', 'lot'];
  else if (tea === 'Ripe Pu’er') stages = ['harvest', 'fixation', 'roll', 'wetPile', 'dry', 'press'];
  else if (tea === 'Raw Pu’er') stages = ['harvest', 'fixation', 'roll', 'sun', 'press', 'age'];
  else if (tea === 'Lapsang Souchong') stages = ['harvest', 'ambient', 'roll', 'black', 'smoke', 'lot'];
  else if (tea === 'Junshan Yinzhen') stages = ['buds', 'pan', 'wrap', 'shaping', 'dry', 'lot'];
  else if (type === 'white tea') stages = [tea === 'Silver Needle' ? 'buds' : 'harvest', 'ambient', 'dry', 'sift', 'lot', 'age'];
  else if (type.includes('oolong')) stages = ['harvest', 'ambient', 'bruise', 'partial', 'fixation', type.includes('rock') ? 'roast' : 'shaping'];
  else if (type.includes('black tea') || tea === 'Ceylon' || tea === 'Darjeeling') stages = ['harvest', 'ambient', 'roll', 'black', 'dry', 'lot'];
  else if (tea === 'Hojicha') stages = ['harvest', 'steam', 'roll', 'dry', 'sift', 'roast'];
  else if (type.includes('Japanese')) stages = [tea === 'Gyokuro' ? 'shade' : 'harvest', 'steam', 'roll', 'shaping', 'dry', 'lot'];
  else stages = ['harvest', 'pan', 'shaping', 'dry', 'sift', 'lot'];

  const alternatives = stages.map((stage) => technique[stage][0]);
  return stages.map((stage) => {
    const [answer, description] = technique[stage];
    return make(`Which step in a ${tea} processing demonstration ${description}?`, answer, alternatives,
      `In a ${tea} processing demonstration, ${answer} ${description}.`);
  });
}

function trials({ tea, type, nose, palate }) {
  return [
    make('What design hides the labels on two '+tea+' samples to reduce the effect of label expectations?', 'blind tasting', comparisons,
      'The '+tea+' comparison uses blind tasting when the labels are hidden so the taster’s expectations about each label have less influence.'),
    make('What design asks a taster to compare two '+tea+' samples directly for a stronger '+nose+' note?', 'paired comparison', comparisons,
      'A paired comparison asks which of two '+tea+' samples has a stronger '+nose+' note by judging the samples against each other.'),
    make('What design compares two batches of '+tea+' where only the time in contact with water is deliberately changed?', 'single-variable trial', comparisons,
      'The '+tea+' experiment is a single-variable trial when the brewer changes only the time in contact with water.'),
    make('What is a familiar '+type+' called when it is served alongside a '+tea+' test batch to provide a stable point of comparison?', 'reference sample', comparisons,
      'A familiar '+type+' used as a stable comparison for a '+tea+' test batch is a reference sample.'),
    make('What improves confidence when the same '+tea+' brewing comparison is conducted several times and new potfuls are prepared each time?', 'replication', comparisons,
      'The '+tea+' trial uses replication when the same brewing comparison is conducted several times with independently prepared potfuls.'),
    make('What design choice varies whether each '+tea+' sample is served first or second so position does not always favor the same '+palate+' impression?', 'random order', comparisons,
      'The '+tea+' comparison uses random order to vary which sample is served first or second, so serving position does not consistently favor the same '+palate+' impression.'),
  ];
}

const strands = [
  ['brew', 'A Controlled Brew', brewing],
  ['tasting', 'Observations in the Cup', tasting],
  ['storage', 'Keeping Leaves Fresh', storage],
  ['service', 'From Pot to Cup', service],
  ['label', 'Reading a Tea Label', origin],
  ['process', 'From Leaf to Lot', preparing],
  ['trial', 'Comparing Two Infusions', trials],
];

export function appliedTea(day) {
  return strands.map(([slug, title, create], index) => {
    const [tea, type, country, region, look, process, nose, palate] = teas[(day + index * 4) % teas.length];
    return T('dec-rewrite-tea-'+slug+'-'+tea.toLowerCase().replace(/[^a-z]+/g, '-'),
      title+' · '+tea, create({ tea, type, country, region, look, process, nose, palate }));
  });
}
