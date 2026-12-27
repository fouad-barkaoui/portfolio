import { l, type L } from './content';

/**
 * The learning log. To add a day, copy a block to the END of the list and
 * change it: the ruler, the numbering and the counts follow by themselves.
 * Keep the dates in order, one entry per day.
 * In a line, `backticks` make a code chip and [text](https://…) makes a link.
 */
export type LogKind = 'build' | 'security' | 'design';

export interface LogEntry {
  /** YYYY-MM-DD */
  date: string;
  kind: LogKind;
  title: L;
  lines: readonly L[];
}

export const logKinds: Record<LogKind, L> = {
  build: l('Build', 'بناء'),
  security: l('Security', 'أمن'),
  design: l('Design', 'تصميم'),
};

export const log: readonly LogEntry[] = [
  {
    date: '2026-10-04',
    kind: 'security',
    title: l('This portfolio goes live', 'إطلاق هذا الموقع'),
    lines: [
      l('Put the site online with `React`, `TypeScript` and `Vite`, deployed from GitHub to Vercel.', 'نشرت الموقع بـ `React` و`TypeScript` و`Vite`، من GitHub إلى Vercel.'),
      l('Locked it down with a strict `Content-Security-Policy`: inline scripts only run if their `sha256` hash is on the list.', 'أحكمت حمايته بسياسة `Content-Security-Policy` صارمة: لا يعمل أي سكربت مضمّن إلا إذا كانت بصمته `sha256` في القائمة.'),
      l('Added a project brief that asks clients for a security level before any work starts.', 'أضفت نموذج مشروع يسأل العميل عن مستوى الأمان قبل بدء أي عمل.'),
    ],
  },
  {
    date: '2026-10-07',
    kind: 'security',
    title: l('Prompts deserve a review too', 'الأوامر تستحقّ المراجعة أيضًا'),
    lines: [
      l('Published the [Prompt Engine](https://pebyfouad.vercel.app) case study: 11 quality rules and 26 security rules.', 'نشرت دراسة حالة [Prompt Engine](https://pebyfouad.vercel.app): 11 قاعدة جودة و26 قاعدة أمنية.'),
      l('Mapped them to the `OWASP Top 10 for LLM applications`, from prompt injection to secret leakage.', 'ربطتها بقائمة `OWASP Top 10 for LLM applications`، من حقن الأوامر إلى تسريب الأسرار.'),
      l('Rewrote the whole site in plainer words.', 'أعدت كتابة نصوص الموقع بكلمات أبسط.'),
    ],
  },
  {
    date: '2026-11-04',
    kind: 'build',
    title: l('189 Windows commands, sorted by risk', '189 أمر ويندوز مرتّبة حسب الخطورة'),
    lines: [
      l('Added the [Windows Field Manual](https://windows-field-manual.vercel.app) case study, live with screenshots.', 'أضفت دراسة حالة [Windows Field Manual](https://windows-field-manual.vercel.app) مع رابط مباشر ولقطات.'),
      l('Every `PowerShell` command says whether it only reads, changes the system or can do damage.', 'كل أمر `PowerShell` يوضّح إن كان للقراءة فقط أو يغيّر النظام أو قد يسبّب ضررًا.'),
      l('Rebuilt the project switcher, and paused `scroll-snap` during arrow moves so quick clicks never land short.', 'أعدت بناء مبدّل المشاريع، وأوقفت `scroll-snap` أثناء حركة الأسهم حتى لا تتوقّف النقرات السريعة في منتصف الطريق.'),
    ],
  },
  {
    date: '2026-11-07',
    kind: 'design',
    title: l('Motion that follows the scroll', 'حركة تتبع التمرير'),
    lines: [
      l('Tied the section sheets to the page with CSS scroll timelines instead of JavaScript.', 'ربطت صفائح الأقسام بالصفحة عبر CSS scroll timelines بدل JavaScript.'),
      l('Made stickers you can peel off and move, self-hosted so the policy can keep `img-src` closed to other sites.', 'صنعت ملصقات يمكن نزعها وتحريكها، مستضافة ذاتيًا حتى تبقى `img-src` مغلقة أمام المواقع الأخرى.'),
      l('Kept everything still for visitors with `prefers-reduced-motion`, and loaded the Arabic fonts only when someone reads Arabic.', 'أبقيت كل شيء ثابتًا لمن يفعّل `prefers-reduced-motion`، وحمّلت الخطوط العربية فقط عند القراءة بالعربية.'),
    ],
  },
  {
    date: '2026-11-10',
    kind: 'design',
    title: l('Small parts, rebuilt', 'إعادة بناء التفاصيل'),
    lines: [
      l('Turned the header into a bar that condenses into a floating card as you scroll.', 'حوّلت الترويسة إلى شريط ينكمش إلى بطاقة عائمة عند التمرير.'),
      l('Rebuilt the tool logos as one pill of round chips that show their names on hover and keyboard focus.', 'أعدت بناء شعارات الأدوات كشريط من الدوائر تظهر أسماؤها عند المرور أو التنقّل بلوحة المفاتيح.'),
    ],
  },
  {
    date: '2026-11-18',
    kind: 'design',
    title: l('Opening through a lens', 'افتتاحية من خلال عدسة'),
    lines: [
      l('Built the opening lens reveal in pure CSS, so it plays before `React` has loaded.', 'بنيت افتتاحية العدسة بـ CSS خالص، فتعمل قبل تحميل `React`.'),
    ],
  },
  {
    date: '2026-12-26',
    kind: 'design',
    title: l('A face for the brand', 'وجه للعلامة'),
    lines: [
      l('Replaced the big portrait and the old monogram with one small `SVG` character.', 'استبدلت الصورة الكبيرة والشعار القديم بشخصية `SVG` صغيرة واحدة.'),
      l('Turned "back to top" into a lift that rides up with the page.', 'حوّلت زر «إلى الأعلى» إلى مصعد يصعد مع الصفحة.'),
      l('Opened the site with a quote you can skip with a click, a key or a scroll.', 'افتتحت الموقع باقتباس يمكن تخطّيه بنقرة أو مفتاح أو تمرير.'),
    ],
  },
  {
    date: '2026-12-27',
    kind: 'build',
    title: l('A log of its own', 'سجلّ خاص'),
    lines: [
      l('Added this learning log, with a ruler you can drag through the days or move with the arrow keys.', 'أضفت سجلّ التعلّم هذا، بمسطرة تسحبها عبر الأيام أو تحرّكها بمفاتيح الأسهم.'),
      l('Drew a new favicon from the same character, down to `16px`.', 'رسمت أيقونة جديدة للموقع من الشخصية نفسها، حتى مقاس `16px`.'),
    ],
  },
];
