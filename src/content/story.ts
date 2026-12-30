/** "My story", the picture book: every word on its two pages, in EN + AR. */
import type { L } from './content';

const l = (en: string, ar: string): L => ({ en, ar });

export const story = {
  open: l('My story', 'حكايتي'),
  close: l('Close the story', 'إغلاق الحكاية'),
  turn: l('scroll to turn the page', 'مرّر لتقلب الصفحة'),
  work: l('see what he builds now', 'شاهد ما يبنيه الآن'),
  home: {
    label: l('Ouarzazate', 'ورزازات'),
    before: l('it starts at the door of the desert,', 'تبدأ الحكاية على باب الصحراء،'),
    after: l(
      'in <b>Ouarzazate, Morocco,</b> with a boy who wanted to know how things work.',
      'في <b>ورزازات، المغرب،</b> مع فتى أراد أن يعرف كيف تعمل الأشياء.',
    ),
    alt: l(
      'Painting of an earthen kasbah in Ouarzazate, with palm trees, pink oleander and the snowy Atlas behind it.',
      'لوحة لقصبة طينية في ورزازات، مع النخيل وأزهار الدفلى وجبال الأطلس المكسوّة بالثلج خلفها.',
    ),
  },
  computer: {
    label: l('2017, the computer', '2017، الحاسوب'),
    line: l('in <b>2017</b>, he sat down at a <b>computer.</b>', 'في <b>2017</b>، جلس أمام <b>الحاسوب.</b>'),
    aside: l(
      'he has been learning how systems get built, and how they get attacked, ever since.',
      'ومنذ ذلك الحين وهو يتعلّم كيف تُبنى الأنظمة، وكيف تتعرّض للهجوم.',
    ),
    alt: l(
      'Painting of Fouad at a wooden desk with a computer full of code, a stack of books and a glass of mint tea.',
      'لوحة لفؤاد أمام مكتب خشبي عليه حاسوب مليء بالشيفرة، وكتب، وكأس شاي بالنعناع.',
    ),
  },
} as const;
