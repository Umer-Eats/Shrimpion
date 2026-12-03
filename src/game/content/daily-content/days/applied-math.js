import { F, T } from '../../helpers.js';

// Each row anchors seven different case studies. The measurements are stipulated
// in the case itself, so players can solve the model from the card alone.
const settings = [
  ['Community Garden', 'seed packets', 'planted beds', 'garden plots', 'paths through the garden', 6, 4],
  ['Campus Print Shop', 'paper bundles', 'print jobs', 'printer stations', 'routes between printers', 8, 5],
  ['Museum Exhibit', 'display stands', 'gallery labels', 'exhibit rooms', 'doors between rooms', 7, 6],
  ['Library Returns', 'returns carts', 'book batches', 'library branches', 'delivery routes', 9, 4],
  ['Aquarium Tour', 'admission passes', 'visitor groups', 'aquarium halls', 'passages between halls', 5, 8],
  ['Farmers’ Market', 'produce crates', 'market stalls', 'produce stands', 'aisles between stalls', 7, 5],
  ['School Orchestra', 'music folders', 'rehearsal groups', 'practice rooms', 'corridors between rooms', 8, 6],
  ['Bicycle Repair Stand', 'repair kits', 'service appointments', 'repair stands', 'connections between work areas', 9, 7],
  ['Beach Cleanup', 'supply bags', 'cleanup teams', 'beach zones', 'paths between zones', 5, 6],
  ['Pottery Studio', 'clay portions', 'pottery batches', 'studio tables', 'walkways between tables', 7, 8],
  ['Robotics Workshop', 'sensor kits', 'test runs', 'workstations', 'network links between stations', 8, 7],
  ['Birdwatching Walk', 'field cards', 'bird surveys', 'observation points', 'trails between viewing points', 6, 8],
  ['Theater Rehearsal', 'script sets', 'rehearsal sessions', 'stages', 'corridors between stages', 9, 5],
  ['Community Bakery', 'dough portions', 'oven batches', 'bakery stations', 'paths through the bakery', 6, 7],
  ['School Courtyard', 'planter trays', 'volunteer tasks', 'courtyard entrances', 'walkways between entrances', 8, 4],
  ['Railway Exhibit', 'model trains', 'demonstration runs', 'railway stations', 'tracks between stations', 9, 8],
  ['Art Fair', 'artwork crates', 'delivery slots', 'display booths', 'aisles connecting booths', 5, 7],
  ['Weather Station Tour', 'measurement kits', 'observations', 'weather instruments', 'connections between instruments', 7, 9],
  ['Nature Center', 'activity packs', 'workshop groups', 'activity rooms', 'doorways connecting rooms', 8, 9],
  ['Sailing Club', 'supply boxes', 'training outings', 'boat docks', 'water routes between docks', 6, 9],
  ['School Cafeteria', 'serving trays', 'lunch batches', 'serving stations', 'lanes between stations', 5, 9],
  ['Photography Club', 'lens cases', 'photo assignments', 'shooting locations', 'routes between locations', 9, 6],
  ['Youth Chess Event', 'chess sets', 'match sessions', 'playing tables', 'connections between registration tables', 5, 4],
  ['Winter Clothing Drive', 'donation boxes', 'pickup appointments', 'drop-off points', 'routes between drop-off points', 7, 7],
  ['Town History Walk', 'guide booklets', 'walking tours', 'historic stops', 'streets between historic stops', 8, 8],
  ['Science Fair', 'project boards', 'judging sessions', 'project stations', 'paths between exhibit stations', 6, 6],
  ['Community Concert', 'seat markers', 'entry groups', 'venue entrances', 'walkways connecting entrances', 9, 9],
];

const choicesFor = (answer, choices) => [...new Set(choices.map(String))]
  .filter((value) => value.toLowerCase() !== String(answer).toLowerCase()).slice(0, 3);

function named(question, answer, alternatives, sentence) {
  return F(question, answer, choicesFor(answer, alternatives), sentence);
}

function measured(question, value, unit, alternatives, explanation) {
  const format = (amount) => `${amount} ${unit}`;
  return named(question, format(value), alternatives.map(format), explanation(format(value)));
}

const probabilities = ['complement', 'independence', 'conditional probability', 'mutually exclusive', 'without replacement', 'expected count', 'equally likely'];
const functions = ['intercept', 'slope', 'domain', 'range', 'breakpoint', 'step function', 'inverse function'];
const graphs = ['vertex', 'edge', 'degree', 'connected component', 'bridge edge', 'cycle', 'tree', 'shortest path'];

function proportions({ title, items, runs, a, b }) {
  const setup = 'the '+title+' supply model';
  const ordered = a + b;
  const weight = a * (a + b) + b * (a + b + 2);
  const comparison = a * ordered + 2 * b;
  return [
    measured(`How many ${items} are needed in ${setup} for ${ordered} equal groups at ${a} per group?`, a*ordered, items,
      [ordered, a*ordered+b, b*ordered+1], (answer) =>
        `The order for ${ordered} equal groups in ${setup} needs ${answer} because the requirement scales at ${a} per group.`),
    measured(`How many ${items} does each group get in ${setup} if a fixed supply of ${a*ordered} is shared evenly across ${a} groups?`, ordered, items,
      [ordered+b, a*ordered, ordered*2], (answer) =>
        `An equal split of a fixed supply of ${a*ordered} in ${setup} gives each of the ${a} groups ${answer}.`),
    measured(`What is the total stock in ${setup} if ${a*ordered} are allocated to ${runs} and a fixed reserve adds ${2*b}?`, comparison, items,
      [a*ordered, comparison+b, 2*comparison], (answer) =>
        `The total stock in ${setup} is ${answer} when ${a*ordered} are allocated to ${runs} and a fixed reserve adds ${2*b}.`),
    measured(`By what factor does floor area grow in the ${title} supply area when both sides of its footprint are multiplied by ${a}?`, a**2, 'times',
      [a, a**3, a**2+b], (answer) =>
        `The rectangular ${title} supply footprint becomes ${answer} as large in area when both side lengths are multiplied by ${a}, because area scales in two dimensions.`),
    measured(`By what factor does a ${title} container's volume grow when all three dimensions are multiplied by ${b}?`, b**3, 'times',
      [b, b**2, b**3+a], (answer) =>
        `The ${title} container holds ${answer} as much when all three dimensions are multiplied by ${b}, because volume scales in three dimensions.`),
    measured(`In ${setup}, the first ${a} groups average ${ordered} each and the next ${b} groups average ${ordered+2} each, so what is the combined total?`, weight, items,
      [weight+ordered, weight+b, weight-a], (answer) =>
        `The combined total in ${setup} is ${answer}, using ${ordered} for each of the first ${a} groups and ${ordered+2} for each of the next ${b} groups before computing any overall mean.`),
  ];
}

function layouts({ title, places, items, a, b }) {
  const setup = 'the '+title+' layout';
  const height = a + 1;
  const perimeter = 2*(a+b);
  const area = a*b;
  const boxSurface = 2*(area+a*height+b*height);
  const boxVolume = area*height;
  return [
    measured(`How much edging surrounds a rectangle measuring ${a} by ${b} meters in ${setup}?`, perimeter, 'm',
      [a+b, perimeter+a, 2*perimeter], answer =>
        `The ${a}-by-${b}-meter rectangle in ${setup} needs ${answer} of edging because the boundary runs along two lengths and two widths.`),
    measured(`How much floor covering does a ${a}-by-${b}-meter rectangular space in ${setup} need?`, area, 'm²',
      [area+b, area-a, 2*area], answer =>
        `A ${a}-by-${b}-meter room in ${setup} needs ${answer} of floor covering because a rectangle’s area is its length multiplied by its width.`),
    measured(`How much wrapping covers all six faces of a ${a}-by-${b}-by-${height}-centimeter ${title} box?`, boxSurface, 'cm²',
      [boxSurface/2, boxSurface+area, 2*boxSurface], answer =>
        `A ${a}-by-${b}-by-${height}-centimeter ${title} box needs ${answer} of wrapping because every distinct rectangular face has an identical opposite face.`),
    measured(`How much space is inside a ${a}-by-${b}-by-${height}-centimeter ${title} box for ${items}?`, boxVolume, 'cm³',
      [boxVolume+area, boxVolume-area, 2*boxVolume], answer =>
        `The ${a}-by-${b}-by-${height}-centimeter ${title} box for ${items} holds ${answer} because volume accounts for the number of layers above its rectangular base.`),
    named(`What is the exact diagonal distance in meters across the ${a}-by-${b}-meter ${title} rectangle?`, `√${a*a+b*b} m`,
      [`√${area} m`, `√${a*a+b*b+area} m`, `${perimeter} m`],
      `The diagonal across the ${a}-by-${b}-meter ${title} rectangle is √${a*a+b*b} m because it forms a right triangle with the two side lengths as legs.`),
    measured(`At a scale of one centimeter to ${b} meters on a ${title} map, how far apart are two ${places} drawn ${a} centimeters apart?`, area, 'm',
      [area+b, area-a, 2*area], answer =>
        `Two ${places} shown ${a} centimeters apart on the ${title} map stand ${answer} apart in reality when one map centimeter represents ${b} meters.`),
  ];
}

function sampling({ title, items, runs, a, b }) {
  const n=a+b;
  const population=`${a} marked and ${b} unmarked ${items}`;
  return [
    named(`With ${population} at the ${title}, what is the chance of drawing an unmarked item on one random draw?`, `${b}/${n}`,
      [`${b}/${n+1}`, `${b-1}/${n}`, `${n-1}/${n}`],
      `From ${population} at the ${title}, one random draw has probability ${b}/${n} of producing an unmarked item because exactly ${b} of the ${n} possible items are unmarked.`),
    named(`For two random draws with replacement from ${population} at the ${title}, what is the chance of drawing two marked items?`, `${a*a}/${n*n}`,
      [`${a}/${n}`, `${a*(a-1)}/${n*(n-1)}`, `${a*a}/${n*(n-1)}`],
      `Two random draws with replacement from ${population} at the ${title} give a ${a*a}/${n*n} chance of drawing two marked items, because the two draw probabilities are multiplied.`),
    named(`Given ${population} at the ${title}, what is the chance that the next random draw is marked after one marked item is drawn and kept?`, `${a-1}/${n-1}`,
      [`${a}/${n}`, `${a-1}/${n}`, `${a}/${n-1}`],
      `For the ${title} stock of ${population}, keeping one randomly drawn marked item changes the next draw’s marked probability to ${a-1}/${n-1} because one marked item and one total item are removed.`),
    named(`At the ${title}, an entry may be chosen from either of two separate lists with ${a} and ${b} available ${runs}, so how many choices are there?`, `${n} choices`,
      [`${a*b} choices`, `${n+1} choices`, `${n-1} choices`],
      `The ${title} has ${n} choices for one selection from either of two nonoverlapping lists of ${runs} with ${a} and ${b} entries, because the counts of exclusive alternatives add.`),
    named(`How is the ${title} sample taken when an item is kept out of the supply after each draw?`, 'without replacement', probabilities,
      `The ${title} sample of ${items} is taken without replacement when each drawn item is kept out of the supply before the next draw, so the counts governing the next probability may change.`),
    measured(`How many marked results should the ${title} expect over ${n*2} random trials with replacement if the chance of a marked draw is ${a}/${n}?`, a*2, 'marked results',
      [a, n*2, 2*a+1], answer =>
        `The ${title} expects ${answer} over ${n*2} random trials with replacement at a marked probability of ${a}/${n}, because expectation is the trial count multiplied by the success probability.`),
  ];
}

function models({ title, items, runs, a, b }) {
  const after = a*b+b;
  const slots = a+1;
  const missing = a*(b+2)+b;
  const bins = Math.ceil(missing/a);
  return [
    measured(`What reserve of ${items} is built into the ${title} model y = ${a}x + ${b} when x = 0?`, b, items,
      [0, a+b, a*b], answer =>
        `The ${title} model y = ${a}x + ${b} gives a reserve of ${answer} when x = 0, so the constant term describes the starting stock.`),
    measured(`What total of ${items} does the ${title} model y = ${a}x + ${b} give after ${b} batches?`, after, items,
      [a*b, after+a, after+a+b], answer =>
        `The ${title} model y = ${a}x + ${b} predicts ${answer} after ${b} batches, combining the fixed reserve with the items added by those batches.`),
    measured(`How many input values can the ${title} model use if the allowed counts of ${runs} are the whole numbers from 0 through ${a}?`, slots, 'inputs',
      [a, a+2, 2*a], answer =>
        `The ${title} model allows ${answer} for counts of ${runs} from 0 through ${a} because both endpoints of the domain are included.`),
    measured(`How many batches does the ${title} need in y = ${a}x + ${b} to reach a total of ${missing} ${items}?`, b+2, 'batches',
      [b, b+3, a+b+2], answer =>
        `The ${title} model y = ${a}x + ${b} reaches ${missing} ${items} after ${answer}, since the starting reserve must be subtracted before dividing by the batch size.`),
    named(`What kind of input is ${b} for the ${title} service model if the per-session supply rate changes once ${b} ${runs} have finished?`, 'breakpoint', functions,
      `The ${title} service model has a breakpoint at ${b} completed ${runs}, where the per-session supply rate changes.`),
    measured(`How many bins does the ${title} need for ${missing} ${items} if each bin holds at most ${a}?`, bins, 'bins',
      [bins-1, bins+1, bins+2], answer =>
        `The ${title} needs ${answer} for ${missing} ${items} at a capacity of ${a} per bin, because even a partly filled final bin counts.`),
  ];
}

function networks({ title, places, routes, a, b }) {
  const n = a + b;
  return [
    named('What graph object represents one of the '+places+' in a '+title+' network map?', 'vertex', graphs,
      'A vertex in the '+title+' network map represents one of the '+places+'.'),
    measured(`How many links create a single closed route around ${n} distinct stops at the ${title}?`, n, 'links',
      [n-1,n+1,2*n], answer =>
        `A single cycle through ${n} distinct stops at the ${title} uses ${answer}, including the closing connection back to the first stop.`),
    measured(`How many edge endpoints appear in the ${title} route graph if the diagram shows ${n} two-ended routes?`, 2*n, 'endpoints',
      [n,n+1,3*n], answer =>
        `The ${title} route graph with ${n} two-ended routes has ${answer} when endpoints are counted with multiplicity, since each route contributes two.`),
    measured(`The ${title} listed two groups of ${a} and ${b} connected stops and no routes between the groups, so what is the size of the combined network if one link is added between groups?`, n, 'connected stops',
      [a,b===a?n+1:b,n+2], answer =>
        `A link between the two separately connected groups of ${a} and ${b} stops at the ${title} creates one component with ${answer}.`),
    named('What is one of the '+routes+' called when deleting it separates part of the '+title+' network from the rest?', 'bridge edge', graphs,
      'A bridge edge in the '+title+' network is a route whose deletion increases the number of disconnected groups.'),
    measured(`How many links connect ${n} stops at the ${title} if all stops are reachable and the route graph has no cycles?`,n-1,'links',
      [n,n+1,2*n-1],answer=>
        `An acyclic connected route graph for the ${title} with ${n} stops has ${answer}, since a tree has one fewer edge than vertices.`),
  ];
}

function progression({ title, items, runs, a, b }) {
  const expected=a+b*5;
  const sum=3*(a+expected);
  const geometry=a*b*b;
  return [
    measured(`What does the sixth weekly delivery to the ${title} contain if the first contains ${a} ${items} and each delivery increases by ${b}?`, expected, items,
      [expected+b,expected-b,expected+a+b],answer=>
        `The sixth ${title} delivery contains ${answer} when the first delivery has ${a} and every step adds ${b}, because only five increases occur between the first and sixth deliveries.`),
    measured(`How many ${runs} does the ${title} have in round three if round one has ${a} and every round multiplies the previous count by ${b}?`,geometry,runs,
      [a*b,geometry*b,geometry+b],answer=>
        `Round three at the ${title} has ${answer} if round one has ${a} and every round multiplies the preceding count by ${b}, so the factor is applied twice.`),
    measured(`What is the total of the first six ${title} deliveries if the opening delivery has ${a} ${items} and each next delivery contains ${b} more?`,sum,items,
      [sum+expected,sum-expected,sum+b],answer=>
        `The first six ${title} deliveries total ${answer} when they form a sequence starting at ${a} and increasing by ${b}, because opposite terms pair into three equal subtotals.`),
    named(`What type of rule lets the ${title} find delivery n directly from ${a} + ${b}(n − 1) without knowing any intervening delivery counts?`, 'explicit formula',
      ['explicit formula','recursive rule','inverse function','constant sequence'],
      `The ${title} delivery rule ${a} + ${b}(n − 1) is an explicit formula because it gives the count for any week n directly, without using an intervening count.`),
    named(`If the ${title} starts with ${a} ${items} and its rule is to add ${b} to the preceding week, what form of rule is given?`, 'recursive rule', ['recursive rule','explicit formula','inverse function','constant sequence'],
      `The ${title} uses a recursive rule for weekly inventory because it begins with ${a} ${items} and defines each later count as the preceding count plus ${b}.`),
    measured(`What is the average weekly count at the ${title} across six weeks if the first count is ${a} ${items} and each following week adds ${b}?`,sum/6,'per week',
      [expected,a,expected/2],answer=>
        `The ${title} averages ${answer} across the six weeks when its first count is ${a} ${items} and the count rises by ${b} each week, since the mean of this arithmetic sequence is halfway between its first and last terms.`),
  ];
}

function optimization({ title, items, runs, a, b }) {
  const cap = a*b+2;
  const value = 3*a+2*b;
  return [
    measured(`How many full groups can the ${title} supply from ${cap} ${items} if each group needs exactly ${a}?`, b, 'groups',
      [b-1,b+1,b+2],answer=>
        `The ${title} can supply ${answer} from ${cap} ${items} at ${a} per group, because the leftover two items cannot supply one more full group.`),
    measured(`A ${title} scoring rule gives three points to each of ${a} first-priority tasks and two to each of ${b} second-priority tasks, so what is the score for finishing them all?`, value, 'points',
      [value+a,value+a+b,value+2],answer=>
        `The ${title} plan earns ${answer} for completing ${a} tasks worth three points each and ${b} tasks worth two points each, because the objective adds each count times its weight.`),
    measured(`How many ${items} remain unallocated at the ${title} with a capacity of ${cap} and ${a*b-1} already assigned?`, 3, 'unallocated',
      [1,2,4],answer=>
        `The ${title} has ${answer} when ${a*b-1} of its maximum ${cap} ${items} are already assigned, so the capacity limit has slack.`),
    named(`The ${title} plan is limited to ${b} ${runs} and schedules exactly ${b}; which type of limit is active?`, 'binding constraint',
      ['binding constraint','loose upper bound','objective function','unrelated condition'],
      `The ${title} limit of ${b} ${runs} is a binding constraint for a plan that schedules exactly that many.`),
    measured(`With time for at most ${a} groups and enough ${items} for up to ${a+1} groups, what is the ${title} maximum under both limits?`, a, 'groups',
      [a-1,a+1,a+2],answer=>
        `The ${title} maximum is ${answer} when time permits that many and the supply of ${items} can support ${a+1}, because the tighter limit sets the boundary.`),
    named(`Which ${title} option is dominated if option A uses ${a+1} packs for ${b} ${runs} while option B uses ${a} packs for ${b+1}, with no other differences?`, 'option A',
      ['option B','both options','neither option','option A'],
      `In the ${title} comparison, option A is dominated because its ${a+1} packs produce ${b} ${runs} while its competitor uses ${a} packs to produce ${b+1}.`),
  ];
}

const strands = [
  ['scales', 'Rates and Scaling', proportions],
  ['layout', 'Geometry of a Layout', layouts],
  ['sample', 'Sampling and Events', sampling],
  ['model', 'Reading a Function Model', models],
  ['network', 'Connections and Routes', networks],
  ['progression', 'Sequences Over Time', progression],
  ['decisions', 'Choosing a Feasible Plan', optimization],
];

export function appliedMath(day) {
  return strands.map(([slug, label, create], index) => {
    const [title, items, runs, places, routes, a, b] = settings[(day + index * 4) % settings.length];
    return T('dec-rewrite-math-'+slug+'-'+title.toLowerCase().replace(/[^a-z]+/g, '-'),
      label+' at the '+title, create({ title, items, runs, places, routes, a, b }));
  });
}
