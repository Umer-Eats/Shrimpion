import varieties from './varieties.js';
import themes from './themes.js';
import lauraism from './lauraism.js';
import { rotationSchedule, rotatingCategory } from '../rotation.js';

export const TEA_LIBRARY = [...varieties, ...themes];

/** The Tea category's own pool, drawn from on the original-draw day and in Unlimited. */
export const TEA_STATIC_IDS = ['longjing', 'darjeeling', 'earlgrey', 'afternoontea', 'bostonteaparty', 'teaplant', 'masalachai', 'puerh'];

// The November 28 Tea ascent is the Laura edition: a matcha-themed five plus the two Lauraism cards.
export const LAURA_DATE = '2026-11-28';
const FIXED = {
  [LAURA_DATE]: ['matcha', 'gyokuro', 'chanoyu', 'origins', 'sencha', 'lauraism', 'jaderites'],
};

/** Seven Tea topics for every scheduled date (see rotation.js). */
export function teaSchedule(dates, reserved = {}) {
  return rotationSchedule({ name: 'tea', library: TEA_LIBRARY, extra: lauraism, dates, fixed: FIXED, reserved });
}

export default rotatingCategory({
  id: 'tea',
  name: 'Tea',
  icon: 'icon-tea',
  blurb: 'Leaves, legends and the long history of the world’s favorite brew.',
  randomFrom: '2026-11-29',
  library: TEA_LIBRARY,
  staticIds: TEA_STATIC_IDS,
});
