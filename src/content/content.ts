/**
 * Every word on the site lives here, in English and Arabic, so content updates
 * never touch layout. Source of truth: extended-portfolio-prompt.md (section 2,
 * "Verified content"). Do not add jobs, dates, numbers, clients or certificates
 * that are not confirmed by Fouad.
 *
 * In bilingual strings, <b>…</b> renders as <strong>. Tool and brand names stay
 * in Latin script in both languages.
 */

export type Lang = 'en' | 'ar';
/** A string in both languages. */
export type L = Readonly<Record<Lang, string>>;

export const l = (en: string, ar: string): L => ({ en, ar });

/* ── Identity ─────────────────────────────────────────────────────────── */

export const identity = {
  name: 'Fouad Barkaoui',
  nameDisplay: ['FOUAD', 'BARKAOUI'] as const,
  nameLocal: l('Fouad Barkaoui', 'فؤاد البركاوي'),
  email: 'fouadbr2001@gmail.com',
  timeZone: 'Africa/Casablanca',
  country: l('Morocco', 'المغرب'),
  languages: l('Darija · Arabic · French · English', 'الدارجة · العربية · الفرنسية · الإنجليزية'),
  oneLine: l(
    'SOC analyst and fullstack developer. Vibe coder and prompt engineer.',
    'محلّل SOC ومطوّر ويب متكامل، مبرمج بأسلوب Vibe Coding ومهندس أوامر',
  ),
  promise: l(
    'I turn ideas into working products: fast, clean and <b>secure by default</b>.',
    'أحوّل الأفكار إلى منتجات تعمل فعلًا: بسرعة وإتقان، و<b>آمنة منذ البداية</b>.',
  ),
  roles: [
    l('Beginner SOC Analyst', 'محلّل SOC مبتدئ'),
    l('Fullstack Web Developer', 'مطوّر ويب متكامل'),
    l('Programmer', 'مبرمج'),
    l('Vibe Coder', 'مبرمج بأسلوب Vibe Coding'),
    l('Prompt Engineer', 'مهندس أوامر الذكاء الاصطناعي'),
    l('Problem Solver', 'بارع في حلّ المشكلات'),
    l('Analytical Thinker', 'مفكّر تحليلي'),
    l('Cybersecurity Enthusiast', 'شغوف بالأمن السيبراني'),
    l('Fast, Curious Learner', 'متعلّم سريع وفضولي'),
  ],
} as const;

/* ── Bio ──────────────────────────────────────────────────────────────── */

export const bio: readonly L[] = [
  l(
    "I'm <b>Fouad Barkaoui</b>, a <b>beginner SOC analyst</b> and <b>fullstack web developer</b> from Morocco.",
    'أنا <b>فؤاد البركاوي</b>، <b>محلّل SOC مبتدئ</b> و<b>مطوّر ويب متكامل</b> من المغرب.',
  ),
  l(
    'A <b>programmer</b>, <b>vibe coder</b> and <b>prompt engineer</b> who turns ideas into working products: fast, clean and <b>secure by default</b>.',
    '<b>مبرمج</b> و<b>Vibe Coder</b> و<b>مهندس أوامر للذكاء الاصطناعي</b>، أحوّل الأفكار إلى منتجات تعمل فعلًا: بسرعة وإتقان، و<b>آمنة منذ البداية</b>.',
  ),
  l(
    'My edge is <b>problem solving</b>: I break big, messy problems into small steps, stay curious, and keep learning how systems get built and how they get attacked.',
    'نقطة قوّتي هي <b>حلّ المشكلات</b>: أفكّك المشكلات الكبيرة والمعقّدة إلى خطوات صغيرة، وأحافظ على فضولي، وأواصل تعلّم كيف تُبنى الأنظمة وكيف تتعرّض للهجوم.',
  ),
];

/** "How I work" — only claims already in the bio. */
export const howIWork: readonly { title: L; line: L }[] = [
  {
    title: l('Break the problem down', 'تفكيك المشكلة'),
    line: l('Big, messy problems become small, clear steps.', 'المشكلات الكبيرة والمعقّدة تصبح خطوات صغيرة وواضحة.'),
  },
  {
    title: l('Build fast with AI', 'البناء بسرعة مع الذكاء الاصطناعي'),
    line: l('Vibe coding and prompt engineering turn ideas into working products.', 'الـ Vibe Coding وهندسة الأوامر يحوّلان الأفكار إلى منتجات تعمل.'),
  },
  {
    title: l('Secure by default', 'آمن منذ البداية'),
    line: l('Built knowing how systems get built, and how they get attacked.', 'أبني وأنا أعرف كيف تُبنى الأنظمة وكيف تتعرّض للهجوم.'),
  },
  {
    title: l('Ship and measure', 'الإطلاق والقياس'),
    line: l('Put real products online, then keep learning from them.', 'منتجات حقيقية على الإنترنت، ثم مواصلة التعلّم منها.'),
  },
];

/* ── Projects (case studies) ─────────────────────────────────────────── */

export type ProjectStatus = 'dev' | 'live' | 'local';

export interface Project {
  id: 'casefile' | 'kanz' | 'windows' | 'events' | 'prompt' | 'studio' | 'sentinel' | 'assas';
  name: string;
  role: L;
  kind: L;
  where: L;
  status: ProjectStatus;
  /** YYYY-MM */
  start: string;
  url?: string;
  problem: L;
  does: readonly L[];
  built: L;
  security: readonly L[];
  statusNote: L;
  tags: readonly string[];
  /** Features that work today. */
  shipped?: readonly L[];
}

export const projects: readonly Project[] = [
  {
    id: 'casefile',
    name: 'Casefile',
    role: l('Creator & Security Developer', 'المُنشئ ومطوّر الأمن'),
    kind: l('Own tool · SOC investigations', 'أداة خاصة · تحقيقات SOC'),
    where: l('Morocco (Remote)', 'المغرب (عن بُعد)'),
    status: 'local',
    start: '2026-12',
    problem: l('A security alert rarely says what happened. An analyst has to pull the facts out of raw logs, work out who did what and how it ended, then write it all up as a case, usually while the next alert is waiting.', 'نادرًا ما يقول التنبيه الأمني ما الذي حدث فعلًا. على المحلّل أن يستخرج الوقائع من سجلات خام، ويفهم من فعل ماذا وكيف انتهى الأمر، ثم يكتب كل ذلك في ملف حالة، بينما ينتظره التنبيه التالي.'),
    does: [
      l('Drop a CSV export from any security tool and the investigation starts. It works out what each column holds, in English or French, and also reads single alerts, raw logs and screenshots. Text files can be up to 2 GB.', 'أفلت ملف CSV مُصدَّرًا من أي أداة أمنية فيبدأ التحقيق. يفهم ما يحمله كل عمود، بالإنجليزية أو الفرنسية، ويقرأ أيضًا التنبيهات المفردة والسجلات الخام ولقطات الشاشة. ويمكن أن يصل حجم الملف النصي إلى 2 غيغابايت.'),
      l('Joins related alerts into incidents, scores each one with every point for and against, says what to do first, and sets the noise aside with a reason.', 'يجمع التنبيهات المترابطة في حوادث، ويقيّم كلًّا منها مع كل نقطة لها وعليها، ويقول ما يجب فعله أولًا، ويضع الضجيج جانبًا مع ذكر السبب.'),
      l('Tells the story: who did it, how, and how it ended, each from evidence in the input. When the logs do not say, it answers "not known yet".', 'يروي القصة: من فعلها وكيف وكيف انتهت، وكل جواب من دليل في المدخلات. وحين لا تقول السجلات، يجيب «غير معروف بعد».'),
      l('Gives each incident a response playbook: before acting, contain, clean up, recover, close. Steps such as isolating a machine or blocking an address can be sent to your own tools once a person approves them.', 'يعطي كل حادث دليل استجابة: قبل التصرّف، الاحتواء، التنظيف، الاستعادة، الإغلاق. ويمكن إرسال خطوات مثل عزل جهاز أو حجب عنوان إلى أدواتك بعد أن يوافق عليها شخص.'),
      l('Forensics: takes raw evidence from one or many machines (event logs, registry hives, change journals, Entra ID exports) and answers nine questions, such as whose credentials were stolen, which way the attacker moved and where they could come back from. Each answer says if it is proven, likely or possible, and shows the records behind it.', 'التحليل الجنائي: يأخذ الأدلة الخام من جهاز أو عدّة أجهزة (سجلات الأحداث، وملفات الريجستري، وسجلات التغييرات، وتصديرات Entra ID) ويجيب عن تسعة أسئلة، مثل: بيانات دخول مَن سُرقت، وأي طريق سلكه المهاجم، ومن أين قد يعود. وكل جواب يقول إن كان مُثبتًا أو مرجّحًا أو ممكنًا، ويعرض السجلات التي بُني عليها.'),
      l('Fills in the shift handover form: alerts by severity, false positives, incidents opened and closed, and what the next operator must follow up. Any cell can be corrected before printing.', 'يملأ استمارة تسليم المناوبة: التنبيهات حسب الخطورة، والإنذارات الكاذبة، والحوادث المفتوحة والمغلقة، وما على المشغّل التالي متابعته. ويمكن تصحيح أي خانة قبل الطباعة.'),
      l('Matches 39 detections to MITRE ATT&CK, ten of which need many events to show, and opens the finished case in Elastic with its evidence, timeline and next checks.', 'يطابق 39 كشفًا مع MITRE ATT&CK، عشرة منها لا تظهر إلا عبر أحداث كثيرة، ويفتح الحالة المكتملة في Elastic مع أدلتها وخطها الزمني وفحوصاتها التالية.'),
    ],
    built: l('Python with its standard library only, so there is nothing to install and it runs on an isolated network. The investigation engine is plain JavaScript in the page: fixed rules, no AI model, so the same file always gives the same answer. Screenshots are read on the machine by a bundled copy of Tesseract. It talks to Elasticsearch and Kibana through their APIs, and to response tools through a signed webhook.', 'Python بمكتبته القياسية فقط، فلا شيء للتثبيت ويعمل على شبكة معزولة. محرّك التحقيق JavaScript خالصة داخل الصفحة: قواعد ثابتة دون نموذج ذكاء اصطناعي، فالملف نفسه يعطي دائمًا الجواب نفسه. وتُقرأ لقطات الشاشة على الجهاز نفسه بنسخة مرفقة من Tesseract. ويتّصل بـ Elasticsearch وKibana عبر واجهاتهما، وبأدوات الاستجابة عبر webhook موقَّع.'),
    security: [
      l('No action is ever sent without a person. An approval asks for a name, works once, for that action on that target, within ten minutes.', 'لا يُرسَل أي إجراء دون موافقة شخص. تطلب الموافقة اسمًا، وتعمل مرّة واحدة، لذلك الإجراء على ذلك الهدف، خلال عشر دقائق.'),
      l('Response starts in dry run, never touches protected names such as domain controllers, is limited per hour and logs before it sends.', 'تبدأ الاستجابة في وضع التجربة، ولا تمسّ أبدًا الأسماء المحمية مثل وحدات التحكّم بالنطاق، ولها حدّ في الساعة، وتُسجّل قبل أن ترسل.'),
      l('Web lookups run only when you press the button. Private addresses, internal names, accounts and machine names are blocked twice: in the page and in the program.', 'عمليات البحث على الويب تعمل فقط عندما تضغط الزر. العناوين الخاصة والأسماء الداخلية والحسابات وأسماء الأجهزة محجوبة مرّتين: في الصفحة وفي البرنامج.'),
      l('It names accounts and addresses, never the person behind them, and a source that did not answer is never counted as clean.', 'يذكر الحسابات والعناوين لا الشخص الذي خلفها، والمصدر الذي لم يُجب لا يُحسَب سليمًا أبدًا.'),
    ],
    statusNote: l('Working since 12.2026 and still growing. It runs on the analyst\'s own machine; the hosted version sits behind a login, so there is no public link. Detection is a fixed list of rules: no match does not mean safe, and the tool says so.', 'يعمل منذ 12.2026 وما زال ينمو. يعمل على جهاز المحلّل نفسه، والنسخة المستضافة خلف تسجيل دخول، لذلك لا يوجد رابط عام. الكشف قائمة ثابتة من القواعد: عدم المطابقة لا يعني الأمان، والأداة تقول ذلك.'),
    tags: ['Python', 'JavaScript', 'Elasticsearch', 'Kibana', 'ES|QL', 'MITRE ATT&CK', 'Digital forensics', 'Tesseract OCR'],
    shipped: [
      l('CSV exports and logs up to 2 GB, read inside the browser', 'ملفات CSV وسجلات حتى 2 غيغابايت، تُقرأ داخل المتصفح'),
      l('Forensics: nine answers from raw evidence files', 'التحليل الجنائي: تسعة أجوبة من ملفات الأدلة الخام'),
      l('Shift handover form, filled in and ready to print', 'استمارة تسليم المناوبة، مملوءة وجاهزة للطباعة'),
      l('Incidents scored with stated reasons, noise set aside', 'حوادث مقيَّمة بأسباب معلنة، والضجيج جانبًا'),
      l('Response playbooks with approve, undo and a log', 'أدلة استجابة مع الموافقة والتراجع وسجلّ'),
      l('Remembers how earlier cases ended when scoring new ones', 'يتذكّر كيف انتهت الحالات السابقة عند تقييم الجديدة'),
      l('Next checks ready to paste as KQL and ES|QL', 'فحوصات تالية جاهزة للصق بصيغتي KQL وES|QL'),
      l('Saved cases to reopen, print, delete or send to Elastic', 'حالات محفوظة يمكن إعادة فتحها أو طباعتها أو حذفها أو إرسالها إلى Elastic'),
    ],
  },
  {
    id: 'kanz',
    name: 'Kanz',
    role: l('Founder & Fullstack Developer', 'المؤسس والمطوّر المتكامل'),
    kind: l('Own product', 'منتج خاص'),
    where: l('Morocco (Remote)', 'المغرب (عن بُعد)'),
    status: 'live',
    start: '2026-09',
    url: 'https://kanz-workspace.vercel.app',
    problem: l(
      'Notes, tasks, articles, courses, docs and analytics usually live in separate apps. Kanz keeps them together in one private place.',
      'الملاحظات والمهام والمقالات والدورات والوثائق والتحليلات تعيش عادةً في تطبيقات منفصلة. كنز يجمعها في مكان واحد خاص.',
    ),
    does: [
      l(
        'A private workspace that keeps notes, tasks, articles, courses, docs and analytics in one place, under a single top bar: Plan, Library, Workspace and Insight.',
        'مساحة عمل خاصة تجمع الملاحظات والمهام والمقالات والدورات والوثائق والتحليلات في مكان واحد، تحت شريط علوي واحد: التخطيط والمكتبة ومساحة العمل والرؤى.',
      ),
      l('Google sign-in, team invites and roles, and a private contact inbox.', 'تسجيل الدخول عبر Google، ودعوات الفريق والأدوار، وصندوق رسائل خاص للتواصل.'),
      l(
        'Designed the brand end to end: the KANZ wordmark, the star icon and the founder page.',
        'صمّمت الهوية البصرية من البداية إلى النهاية: شعار KANZ الكتابي، وأيقونة النجمة، وصفحة المؤسس.',
      ),
    ],
    built: l(
      'A React + TypeScript app built with Vite and Tailwind CSS. It works offline first on the device, then syncs through Supabase (PostgreSQL). Deployed on Vercel, built with Claude Code.',
      'تطبيق React + TypeScript مبنيّ بـ Vite وTailwind CSS. يعمل دون اتصال أولًا على الجهاز، ثم يتزامن عبر Supabase (PostgreSQL). منشور على Vercel، ومبنيّ بمساعدة Claude Code.',
    ),
    security: [
      l('Row-level security on every table, so each row is guarded in the database itself.', 'أمان على مستوى الصفوف في كل جدول، فكل صفّ محميّ داخل قاعدة البيانات نفسها.'),
      l('Google sign-in, so identity is handled by a trusted provider.', 'تسجيل الدخول عبر Google، والهوية يتولّاها مزوّد موثوق.'),
      l('Team roles decide who can see and change what.', 'أدوار الفريق تحدّد من يرى ماذا ومن يعدّل ماذا.'),
      l('Offline first: work stays on the device until you choose to sync.', 'دون اتصال أولًا: يبقى عملك على الجهاز حتى تختار المزامنة.'),
    ],
    statusNote: l(
      'Live since 09.2026 and still growing. New features are announced in the in-app News feed.',
      'متاح منذ 09.2026 وما زال ينمو. تُعلَن الميزات الجديدة في صفحة الأخبار داخل التطبيق.',
    ),
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Vercel', 'Claude Code'],
    shipped: [
      l('English / Arabic with full right-to-left layout', 'الإنجليزية / العربية مع تخطيط كامل من اليمين إلى اليسار'),
      l('Light, dark and system theme', 'مظهر فاتح وداكن وحسب النظام'),
      l('News feed', 'صفحة الأخبار'),
      l('Salary Planner: admin beta and an animated public preview', 'مخطّط الراتب: نسخة تجريبية للمشرف + معاينة عامة متحرّكة'),
      l('Medications catalog (Pro)', 'كتالوج الأدوية (Pro)'),
      l('Cookie and terms onboarding', 'ترحيب بملفات تعريف الارتباط والشروط'),
      l('Home page that opens every tool, and search with Ctrl K', 'صفحة رئيسية تفتح كل الأدوات، وبحث بـ Ctrl K'),
      l('Settings page for theme, language and account', 'صفحة إعدادات للمظهر واللغة والحساب'),
    ],
  },
  {
    id: 'windows',
    name: 'Windows Field Manual',
    role: l('Author & Developer', 'المؤلف والمطوّر'),
    kind: l('Own project · Reference manual', 'مشروع خاص · دليل مرجعي'),
    where: l('Morocco (Remote)', 'المغرب (عن بُعد)'),
    status: 'live',
    start: '2026-11',
    url: 'https://windows-field-manual.vercel.app',
    problem: l(
      'Windows troubleshooting advice is scattered across forum threads full of copy-paste commands. They rarely say what a command changes, what its output means, or which ones can break the machine.',
      'نصائح إصلاح ويندوز مبعثرة بين مواضيع المنتديات المليئة بأوامر تُنسَخ وتُلصَق. وقلّما تقول ما الذي يغيّره الأمر، أو ماذا تعني نتيجته، أو أي الأوامر قد تعطّل الجهاز.',
    ),
    does: [
      l(
        '189 investigation commands in 13 chapters and 70 sections, for Windows 10 and 11, in Windows PowerShell 5.1 and PowerShell 7. Every card shows the command, what it does and a "pro move" for reading the result.',
        '189 أمر فحص في 13 فصلًا و70 قسمًا، لويندوز 10 و11، بـ Windows PowerShell 5.1 وPowerShell 7. كل بطاقة تعرض الأمر وما يفعله و«نصيحة محترف» لقراءة النتيجة.',
      ),
      l(
        'Every command is tagged before you can copy it: Read-only (146), Changes system (36, make a restore point first) or Danger (7, can lose data or break boot), plus an Admin tag when it needs an elevated terminal.',
        'كل أمر يحمل وسمًا قبل أن تنسخه: للقراءة فقط (146) أو يغيّر النظام (36، أنشئ نقطة استعادة أولًا) أو خطر (7، قد يفقدك بيانات أو يعطّل الإقلاع)، مع وسم «مسؤول» حين يحتاج طرفية مرفوعة الصلاحيات.',
      ),
      l(
        '8 symptom playbooks (slow PC, blue screens, full disk, failing Windows Update, no network, a PC you think was compromised, sleep and battery, a device that stopped working): ordered paths through the cards.',
        '8 مسارات حسب العَرَض (جهاز بطيء، شاشات زرقاء، قرص ممتلئ، فشل تحديث ويندوز، لا إنترنت، جهاز تشكّ بأنه مخترَق، النوم والبطارية، جهاز توقّف عن العمل): طرق مرتّبة عبر البطاقات.',
      ),
      l(
        'A filter box and a Ctrl K palette that jumps to any card, section, playbook, event ID or stop code. Copy buttons, a link to every card, and "practiced" checkboxes with progress saved in your browser.',
        'مربع تصفية ولوحة أوامر Ctrl K تنتقل إلى أي بطاقة أو قسم أو مسار أو رقم حدث أو رمز إيقاف. أزرار نسخ ورابط لكل بطاقة وخانات «جرّبتُه» مع تقدّم محفوظ في متصفحك.',
      ),
      l(
        'A read-only daily health-check script that snapshots startup entries, scheduled tasks, services, drivers, listening ports, local admins and installed programs, then lists what is new or removed since the last run. Also a seven-week training plan and a printable A4 edition.',
        'سكربت فحص صحي يومي للقراءة فقط يلتقط لقطة لعناصر بدء التشغيل والمهام المجدولة والخدمات والتعريفات والمنافذ المفتوحة والمسؤولين المحليين والبرامج المثبّتة، ثم يعرض ما أُضيف أو أُزيل منذ التشغيل السابق. وخطة تدريب من سبعة أسابيع ونسخة A4 للطباعة.',
      ),
    ],
    built: l(
      'A plain static site: HTML, CSS and JavaScript, with no framework, no build step and no dependencies. All content sits in one data file that the page renders, and a Python script (WeasyPrint) rebuilds the 52-page PDF from that same file, so the web and print editions stay identical. Light, dark and system themes, from 320 px phones to wide screens, plus a print stylesheet. Hosted as a static site on Vercel.',
      'موقع ثابت بسيط: HTML وCSS وJavaScript، دون إطار عمل ودون خطوة بناء ودون اعتماديات. كل المحتوى في ملف بيانات واحد تعرضه الصفحة، وسكربت Python (WeasyPrint) يعيد بناء ملف PDF من 52 صفحة من الملف نفسه، فتبقى نسخة الويب ونسخة الطباعة متطابقتين. سمات فاتحة وداكنة وتلقائية، من هواتف بعرض 320 بكسل إلى الشاشات العريضة، مع تنسيق للطباعة. مستضاف كموقع ثابت على Vercel.',
    ),
    security: [
      l(
        'The risk tag comes first. Anything that changes the system or can lose data says so before you run it, and the "Change" cards tell you to make a restore point.',
        'وسم الخطورة يأتي أولًا. أي أمر يغيّر النظام أو قد يفقدك بيانات يقول ذلك قبل أن تشغّله، وبطاقات «يغيّر النظام» تطلب منك إنشاء نقطة استعادة.',
      ),
      l(
        'The health-check script changes nothing on the PC. It only writes its own reports and snapshots, and deletes only its own files older than 90 days.',
        'سكربت الفحص الصحي لا يغيّر شيئًا في الجهاز. يكتب تقاريره ولقطاته فقط، ويحذف ملفاته هو فقط إذا تجاوز عمرها 90 يومًا.',
      ),
      l(
        'The script is served as a plain-text download, so a browser never runs it. The page also sends no data anywhere: a strict Content-Security-Policy with connect-src and form-action locked down, no framing, nosniff, and camera, microphone and location blocked.',
        'يُقدَّم السكربت كملف نصي للتنزيل فلا يشغّله المتصفح. والصفحة لا ترسل أي بيانات: سياسة أمان محتوى صارمة تقيّد connect-src وform-action، ومنع التضمين، وnosniff، وحجب الكاميرا والميكروفون والموقع.',
      ),
    ],
    statusNote: l(
      'Live since 11.2026, version 1.1.0. The commands are written from documentation and can differ slightly between Windows builds, and the site says so. The command cards are drawn by JavaScript, so they need it switched on.',
      'متاح منذ 11.2026، الإصدار 1.1.0. الأوامر مكتوبة من التوثيق الرسمي وقد تختلف قليلًا بين إصدارات ويندوز، والموقع يذكر ذلك. وبطاقات الأوامر ترسمها JavaScript، فتحتاج إلى تفعيلها.',
    ),
    tags: ['PowerShell', 'Windows', 'Event logs', 'JavaScript', 'Python', 'Vercel'],
    shipped: [
      l('13 chapters, 70 sections, 189 command cards', '13 فصلًا و70 قسمًا و189 بطاقة أوامر'),
      l('8 symptom playbooks', '8 مسارات حسب العَرَض'),
      l('Filter, Ctrl K palette and risk, shell and admin filters', 'تصفية ولوحة Ctrl K وفلاتر الخطورة والصدفة والمسؤول'),
      l('Copy buttons, card links and saved progress', 'أزرار نسخ وروابط للبطاقات وتقدّم محفوظ'),
      l('Daily health-check script with change detection', 'سكربت فحص صحي يومي مع كشف التغييرات'),
      l('52-page printable PDF built from the same data', 'ملف PDF للطباعة من 52 صفحة مبني من البيانات نفسها'),
    ],
  },
  {
    id: 'events',
    name: 'Windows Event Families',
    role: l('Author & Developer', 'المؤلف والمطوّر'),
    kind: l('Own project · SOC reference', 'مشروع خاص · مرجع SOC'),
    where: l('Morocco (Remote)', 'المغرب (عن بُعد)'),
    status: 'live',
    start: '2026-11',
    url: 'https://windows-events.vercel.app',
    problem: l('Windows writes hundreds of different event codes. Collect them all and the SIEM drowns in noise; collect too few and the attack is not there when you look for it.', 'يكتب ويندوز مئات رموز الأحداث المختلفة. اجمعها كلها فيغرق نظام SIEM في الضجيج، واجمع القليل منها فلن تجد الهجوم حين تبحث عنه.'),
    does: [
      l('298 event codes from Windows Security, System, Sysmon, Defender, BitLocker and PowerShell, grouped into 20 families.', '298 رمز حدث من Windows Security وSystem وSysmon وDefender وBitLocker وPowerShell، مجمّعة في 20 عائلة.'),
      l('Every event has a triage priority (12 High, 93 Medium, 193 Low), a collection tier and the volume to expect.', 'لكل حدث أولوية فرز (12 عالية و93 متوسطة و193 منخفضة) ومستوى جمع والحجم المتوقّع.'),
      l('Open an event for analyst guidance, its provider and channel, and a Kibana query ready to copy.', 'افتح أي حدث لتجد إرشادًا للمحلّل ومزوّده وقناته واستعلام Kibana جاهزًا للنسخ.'),
    ],
    built: l('One HTML file with plain JavaScript and the reference data inside it: no framework and no build step. Hosted as a static site on Vercel. The same data also drives a Kibana dashboard.', 'ملف HTML واحد مع JavaScript خالصة والبيانات المرجعية بداخله: دون إطار عمل ودون خطوة بناء. مستضاف كموقع ثابت على Vercel. والبيانات نفسها تشغّل لوحة Kibana.'),
    security: [
      l('Queries match the provider together with the code, because the same number means different things in different logs.', 'تطابق الاستعلامات المزوّد مع الرمز معًا، لأن الرقم نفسه يعني أشياء مختلفة في سجلات مختلفة.'),
      l('Priority is labelled as an analyst\'s triage level, so nobody confuses it with the Windows event level.', 'الأولوية معلَّمة بأنها مستوى فرز يحدّده المحلّل، حتى لا يخلطها أحد بمستوى الحدث في ويندوز.'),
      l('High-volume events are marked for tuning before anyone forwards them to a SIEM.', 'الأحداث كثيرة الحجم معلَّمة لضبطها قبل إرسالها إلى نظام SIEM.'),
    ],
    statusNote: l('Live since 11.2026, schema 1.0. The reference data was last verified on 20 November 2026.', 'متاح منذ 11.2026، المخطّط 1.0. آخر تحقّق من البيانات المرجعية كان في 20 نوفمبر 2026.'),
    tags: ['Windows', 'Sysmon', 'Event logs', 'Kibana', 'JavaScript', 'Vercel'],
    shipped: [
      l('20 families with their High, Medium and Low split', '20 عائلة مع توزيع الأولويات'),
      l('Search and filters by priority, channel, tier and volume', 'بحث وتصفية حسب الأولوية والقناة والمستوى والحجم'),
      l('A ready-to-paste KQL query for every event', 'استعلام KQL جاهز لكل حدث'),
    ],
  },
  {
    id: 'prompt',
    name: 'Prompt Engine',
    role: l('Founder & Developer', 'المؤسس والمطوّر'),
    kind: l('Own product · PEbyFOUAD', 'منتج خاص · PEbyFOUAD'),
    where: l('Morocco (Remote)', 'المغرب (عن بُعد)'),
    status: 'live',
    start: '2026-10',
    url: 'https://pebyfouad.vercel.app',
    problem: l(
      'The prompts behind AI apps are often written like quick notes. Goals are vague, nobody owns the review, numbers get guessed, and some rules leak secrets or leave the door open to prompt injection. Nobody reviews them the way they review code.',
      'الأوامر التي تشغّل تطبيقات الذكاء الاصطناعي تُكتب غالبًا كملاحظات سريعة. الأهداف غامضة، ولا أحد مسؤول عن المراجعة، والأرقام تُخمَّن، وبعض القواعد تسرّب أسرارًا أو تفتح الباب لحقن الأوامر. ولا أحد يراجعها كما يراجع الشيفرة.',
    ),
    does: [
      l(
        'You paste a prompt and a crawler reads it section by section (Role, Objective, Context, Roles, Rules, Review, Start), marking vague words, unsourced claims, tasks with no owner and permission to guess, right where they appear.',
        'تلصق أمرًا فيقرؤه زاحف قسمًا بقسم (الدور، الهدف، السياق، الأدوار، القواعد، المراجعة، البداية)، ويعلّم الكلمات الغامضة والادعاءات بلا مصدر والمهام بلا مسؤول والإذن بالتخمين في مكانها.',
      ),
      l(
        '11 prompt-quality rules and 26 security rules: direct and indirect injection, jailbreaks, prompt and secret leakage, and risky or conflicting rules, mapped to the OWASP Top 10 for LLM applications (2025).',
        '11 قاعدة لجودة الأمر و26 قاعدة أمنية: الحقن المباشر وغير المباشر، وكسر الحماية، وتسريب الأمر والأسرار، والقواعد الخطرة أو المتعارضة، مربوطة بقائمة OWASP لأخطر عشر ثغرات في تطبيقات النماذج اللغوية (2025).',
      ),
      l(
        'Gives a spec score per section and overall, ranked fixes (P1 to P3) with the points each one is worth, and a security verdict.',
        'يعطي درجة لكل قسم ودرجة إجمالية، وإصلاحات مرتّبة (P1 إلى P3) مع النقاط التي يضيفها كل إصلاح، وحكمًا أمنيًا.',
      ),
      l(
        'Rebuilds the prompt in a clean 7-section format with [brackets] left for you to fill, then crawls the new version until it scores 90 or more.',
        'يعيد بناء الأمر بصيغة واضحة من 7 أقسام مع [أقواس] تملؤها بنفسك، ثم يقرأ النسخة الجديدة حتى تبلغ 90 أو أكثر.',
      ),
      l(
        'Its rule is "ask, don\'t guess": every flag becomes a question for the author, and the "guessed" counter always stays at zero.',
        'قاعدته «اسأل ولا تخمّن»: كل علامة تصبح سؤالًا لكاتب الأمر، ويبقى عدّاد «التخمين» دائمًا عند الصفر.',
      ),
    ],
    built: l(
      'Plain HTML, CSS and JavaScript with no framework and no build step. A detection engine handles sections, rules, scoring and the rewrite; a canvas draws the crawler; a separate phone layer adds a tab bar, docked actions and a bottom sheet. A Python tool validates the labeled test set, splits it and measures each rule. Hosted as a static site on Vercel.',
      'HTML وCSS وJavaScript خالصة، دون إطار عمل ودون خطوة بناء. محرّك الكشف يتولّى الأقسام والقواعد والتقييم وإعادة الصياغة، وCanvas يرسم الزاحف، وطبقة خاصة بالهاتف تضيف شريط تبويب وأزرارًا مثبّتة ولوحة سفلية. أداة Python تتحقّق من مجموعة الاختبار المصنّفة وتقسّمها وتقيس كل قاعدة. مستضاف كموقع ثابت على Vercel.',
    ),
    security: [
      l('Everything runs in the browser. The prompt you paste is never sent anywhere.', 'كل شيء يعمل في المتصفح. الأمر الذي تلصقه لا يُرسَل إلى أي مكان.'),
      l(
        'A strict Content-Security-Policy: scripts only from its own origin, no framing, no form posts, plus HSTS and nosniff.',
        'سياسة أمان محتوى صارمة: سكربتات من مصدره فقط، ومنع التضمين وإرسال النماذج، إضافةً إلى HSTS وnosniff.',
      ),
      l(
        'Every finding carries one rule ID and a severity from Info to Critical, from a written taxonomy that also lists the false-positive traps for each rule.',
        'كل نتيجة تحمل معرّف قاعدة واحدًا ودرجة خطورة من Info إلى Critical، من تصنيف مكتوب يذكر أيضًا فخاخ الإنذار الكاذب لكل قاعدة.',
      ),
      l(
        'The test set includes hand-written safe look-alikes, such as a user asking about prompt injection, so false positives get measured too.',
        'تتضمّن مجموعة الاختبار نماذج آمنة مكتوبة يدويًا تشبه الهجمات، مثل مستخدم يسأل عن حقن الأوامر، حتى تُقاس الإنذارات الكاذبة أيضًا.',
      ),
    ],
    statusNote: l(
      'Live since 10.2026 on taxonomy v1.1. The score formula is still v0 and not calibrated. Next: measure every rule on a labeled test set of about 1,500 prompts, then add a classifier and an LLM judge for reworded attacks.',
      'متاح منذ 10.2026 بإصدار التصنيف 1.1. معادلة الدرجة ما زالت v0 وغير معايَرة. الخطوة التالية: قياس كل قاعدة على مجموعة اختبار مصنّفة من نحو 1,500 أمر، ثم إضافة مصنِّف ونموذج حَكَم للهجمات المعاد صياغتها.',
    ),
    tags: ['JavaScript', 'Canvas', 'Python', 'OWASP LLM Top 10', 'Prompt engineering', 'Vercel'],
    shipped: [
      l('Section parser and one shared finding format', 'محلّل للأقسام وصيغة موحّدة للنتائج'),
      l('Crawler view with a live log, coverage radar and counters', 'عرض الزاحف مع سجل مباشر ورادار تغطية وعدّادات'),
      l('Report with ranked fixes and a security verdict', 'تقرير بإصلاحات مرتّبة وحكم أمني'),
      l('Enhanced prompt and a re-crawl loop', 'أمر محسّن وحلقة إعادة القراءة'),
      l('Copy the full report as JSON', 'نسخ التقرير كاملًا بصيغة JSON'),
      l('Phone layout and install to home screen', 'تخطيط للهاتف وتثبيت على الشاشة الرئيسية'),
    ],
  },
  {
    id: 'studio',
    name: 'Resume Studio',
    role: l('Creator & Developer', 'المُنشئ والمطوّر'),
    kind: l('Own tool · local AI', 'أداة خاصة · ذكاء اصطناعي محلي'),
    where: l('Morocco', 'المغرب'),
    status: 'local',
    start: '2026-09',
    problem: l(
      'Most resumes are rejected by an applicant tracking system before a person reads them, and the online fixers want you to upload your resume to their servers.',
      'تُرفض معظم السير الذاتية من نظام تتبّع المتقدّمين (ATS) قبل أن يقرأها أي إنسان، والأدوات التي تعد بإصلاحها تطلب رفع سيرتك إلى خوادمها.',
    ),
    does: [
      l(
        'A 100% offline resume optimizer: a local AI runs four focused passes: ATS diagnostic, recruiter keyword scan, XYZ bullet rewrite, LaTeX assembly.',
        'محسّن سير ذاتية يعمل دون اتصال بالكامل: ذكاء اصطناعي محلي ينفّذ أربع مراحل مركّزة: تشخيص ATS، ومسح كلمات المجنِّدين، وإعادة صياغة النقاط بصيغة XYZ، وتجميع LaTeX.',
      ),
      l(
        'An instant parse check with no AI: text layer, contact details, section headings, dates, share of quantified lines and buzzwords.',
        'فحص فوري للقراءة دون ذكاء اصطناعي: طبقة النص، وبيانات التواصل، وعناوين الأقسام، والتواريخ، ونسبة الأسطر المقيسة بالأرقام، والكلمات الرنّانة.',
      ),
      l(
        'Never invents numbers: missing figures become [estimate] markers you must confirm, and image-only PDFs are recovered with offline OCR instead of guessed.',
        'لا يخترع الأرقام أبدًا: الأرقام الناقصة تصبح علامات [estimate] يجب تأكيدها، وملفات PDF المصوّرة تُقرأ بالتعرّف الضوئي دون اتصال بدل التخمين.',
      ),
      l(
        'Builds two PDFs: a marked copy that highlights every new, rewritten or keyword line against the original, and a clean one to send.',
        'يُنتج ملفّي PDF: نسخة مُعلَّمة تُبرز كل سطر جديد أو مُعاد صياغته أو كلمة مفتاحية مقارنةً بالأصل، ونسخة نظيفة للإرسال.',
      ),
      l(
        'Runs from the terminal (drag a resume onto start.bat) or from a local web dashboard with a guide, glossary and Ctrl+K command palette.',
        'يعمل من الطرفية (اسحب السيرة إلى start.bat) أو من لوحة ويب محلية مع دليل ومسرد ولوحة أوامر Ctrl+K.',
      ),
    ],
    built: l(
      'Python with FastAPI and Uvicorn, pypdf for parsing, a local LLM through Ollama (llama3.2) with streamed answers, and pdflatex for the PDF. The dashboard is vanilla HTML, CSS and JavaScript with zero CDN dependencies.',
      'Python مع FastAPI وUvicorn، وpypdf لقراءة الملفات، ونموذج لغوي محلي عبر Ollama (llama3.2) بإجابات متدفّقة، وpdflatex لإنتاج PDF. اللوحة مبنيّة بـ HTML وCSS وJavaScript خالصة دون أي اعتماد على CDN.',
    ),
    security: [
      l('Listens on 127.0.0.1 only. The resume never leaves the computer.', 'يستمع على 127.0.0.1 فقط. السيرة الذاتية لا تغادر الحاسوب أبدًا.'),
      l(
        'Blocks DNS rebinding and cross-site requests: foreign Host or Origin headers get a 403, and every response carries a CSP and anti-framing headers.',
        'يصدّ هجمات DNS rebinding والطلبات العابرة للمواقع: أي ترويسة Host أو Origin غريبة تُرفض بـ 403، وكل استجابة تحمل CSP وترويسات تمنع التضمين.',
      ),
      l(
        'A LaTeX safety gate refuses file and shell primitives and unknown packages, so a booby-trapped job description cannot make the model write hostile LaTeX.',
        'بوّابة أمان لـ LaTeX ترفض أوامر الملفات والصدفة والحزم غير المعروفة، فلا يستطيع وصف وظيفي مفخّخ دفع النموذج إلى كتابة LaTeX عدائي.',
      ),
      l('pdflatex runs with shell escape off and paranoid file access; uploads and text fields have hard size limits.', 'يعمل pdflatex مع تعطيل shell escape ووصول متشدّد إلى الملفات؛ وللرفع والحقول النصية حدود حجم صارمة.'),
    ],
    statusNote: l(
      'Working end to end since 09.2026 on a laptop CPU. About 1 to 2 minutes per stage, using half the processor so the PC stays usable.',
      'يعمل من البداية إلى النهاية منذ 09.2026 على معالج حاسوب محمول. نحو دقيقة إلى دقيقتين لكل مرحلة، باستخدام نصف المعالج ليبقى الحاسوب قابلًا للاستعمال.',
    ),
    tags: ['Python', 'FastAPI', 'Ollama', 'llama3.2', 'pypdf', 'LaTeX', 'OCR', 'Prompt engineering'],
    shipped: [
      l('Terminal mode and web dashboard, sharing one session', 'وضع الطرفية ولوحة الويب، بجلسة واحدة مشتركة'),
      l('Marked vs clean PDF compare view with a change summary', 'عرض مقارنة بين PDF المُعلَّم والنظيف مع ملخّص التغييرات'),
      l('Offline OCR for scanned or image-only resumes', 'تعرّف ضوئي دون اتصال للسير الممسوحة أو المصوّرة'),
      l('Every run saved as Markdown, LaTeX and PDF reports', 'كل تشغيل محفوظ كتقارير Markdown وLaTeX وPDF'),
      l('One-step MiKTeX install and a compile-only mode', 'تثبيت MiKTeX بخطوة واحدة ووضع للبناء فقط'),
    ],
  },
  {
    id: 'sentinel',
    name: 'Sentinel Ops Console',
    role: l('Creator & Developer', 'المُنشئ والمطوّر'),
    kind: l('Own project · SOC lab simulator', 'مشروع خاص · محاكي مختبر SOC'),
    where: l('Morocco', 'المغرب'),
    status: 'local',
    start: '2026-09',
    problem: l('Learning how a SOC is wired usually means buying hardware or reading diagrams. Neither lets you make mistakes for free.', 'تعلّم كيفية توصيل مركز عمليات أمنية يعني عادةً شراء عتاد أو قراءة مخطّطات، ولا يتيح لك أيٌّ منهما أن تخطئ مجانًا.'),
    does: [
      l('A 3D lab in the browser: a rack with firewall, switches, servers and storage, a monitor and an analyst workstation.', 'مختبر ثلاثي الأبعاد في المتصفح: خزانة فيها جدار ناري ومبدّلات وخوادم وتخزين، وشاشة ومحطة عمل للمحلّل.'),
      l('Drag components in from a library, reorder the rack, and connect ports with the right cable: fiber, Cat6a, Cat6 or Cat5e.', 'اسحب المكوّنات من مكتبة، وأعد ترتيب الخزانة، ووصّل المنافذ بالكابل المناسب: ألياف أو Cat6a أو Cat6 أو Cat5e.'),
      l('Click a device to set its address and VLAN, switch it on, or open a simulated console on it.', 'انقر على جهاز لضبط عنوانه وشبكة VLAN الخاصة به، أو لتشغيله، أو لفتح طرفية محاكاة عليه.'),
      l('A ten-phase Blue Team roadmap, from networking basics to a home lab, with a lesson behind every module.', 'خارطة طريق للفريق الأزرق من عشر مراحل، من أساسيات الشبكات إلى مختبر منزلي، مع درس خلف كل وحدة.'),
    ],
    built: l('A single HTML file with Three.js built into it. Open it in a browser and it runs, with no server and no install.', 'ملف HTML واحد مدمج فيه Three.js. افتحه في المتصفح فيعمل، دون خادم ودون تثبيت.'),
    security: [
      l('Everything is simulated: the consoles never touch a real machine or network.', 'كل شيء محاكاة: الطرفيات لا تلمس أي جهاز أو شبكة حقيقية.'),
      l('The firewall sits between the uplink and the rest of the kit, so the layout itself teaches where traffic gets inspected.', 'يقع الجدار الناري بين الوصلة الخارجية وبقية العتاد، فالتصميم نفسه يعلّم أين تُفحص حركة البيانات.'),
    ],
    statusNote: l('Working since 09.2026 as a local file. It is not hosted, so there is no public link yet.', 'يعمل منذ 09.2026 كملف محلي. ليس مستضافًا، لذلك لا يوجد رابط عام بعد.'),
    tags: ['Three.js', 'JavaScript', 'Networking', 'pfSense', 'SOC lab'],
    shipped: [
      l('3D rack with drag, reorder and cabling', 'خزانة ثلاثية الأبعاد مع السحب وإعادة الترتيب والتوصيل'),
      l('Device panels with interfaces, addressing and telemetry', 'لوحات للأجهزة مع الواجهات والعنونة والقياسات'),
      l('Simulated device consoles', 'طرفيات محاكاة للأجهزة'),
      l('Ten-phase Blue Team roadmap', 'خارطة طريق للفريق الأزرق من عشر مراحل'),
    ],
  },
  {
    id: 'assas',
    name: 'ASSAS',
    role: l('Founder & Security Developer', 'المؤسس ومطوّر الأمن'),
    kind: l('Own SaaS', 'منصة SaaS خاصة'),
    where: l('Morocco (Remote)', 'المغرب (عن بُعد)'),
    status: 'dev',
    start: '2026-09',
    problem: l(
      'Security checks are scattered across tools and checklists. ASSAS scans a whole codebase and reports every finding in one place.',
      'فحوصات الأمان متفرّقة بين الأدوات وقوائم التحقّق. ASSAS يفحص قاعدة الشيفرة كاملة ويجمع كل النتائج في مكان واحد.',
    ),
    does: [
      l('A SaaS that scans a full codebase for threats, bugs and violations of security rules.', 'منصة SaaS تفحص قاعدة الشيفرة بالكامل بحثًا عن التهديدات والأخطاء ومخالفات قواعد الأمان.'),
      l(
        'Checks authentication, encryption, session handling, input validation, rate limiting and error handling.',
        'تتحقّق من المصادقة والتشفير وإدارة الجلسات والتحقّق من المدخلات وتحديد معدّل الطلبات ومعالجة الأخطاء.',
      ),
      l(
        'Covers logging, backups, monitoring and dependency scanning, then reports every finding in one place.',
        'تغطّي السجلات والنسخ الاحتياطي والمراقبة وفحص الاعتماديات، ثم تجمع كل النتائج في مكان واحد.',
      ),
      l(
        'A crawler starts where an attacker starts, at the routes and pages, and follows the data through functions and files to the dangerous call. Every step is kept as proof.',
        'زاحف يبدأ من حيث يبدأ المهاجم، من المسارات والصفحات، ويتتبّع البيانات عبر الدوال والملفات حتى الاستدعاء الخطير. وكل خطوة محفوظة كدليل.',
      ),
      l(
        'Joins findings into incidents with a priority, the MITRE ATT&CK techniques, a response playbook, and detection rules to import in Elastic or any SIEM that reads Sigma.',
        'يجمع النتائج في حوادث لها أولوية وتقنيات MITRE ATT&CK ودليل استجابة وقواعد كشف تُستورد في Elastic أو أي نظام SIEM يقرأ Sigma.',
      ),
      l(
        'Monitors live targets with Firecrawl, crawling sites to catch new exposures as they appear.',
        'تراقب الأهداف الحيّة عبر Firecrawl، فتزحف على المواقع لرصد أي نقاط انكشاف جديدة فور ظهورها.',
      ),
    ],
    built: l(
      'Python with static analysis and dependency scanning, REST APIs and Docker, built as a multi-tenant cloud service, one workspace per team.',
      'Python مع التحليل الثابت وفحص الاعتماديات، وواجهات REST APIs وDocker، مبنيّة كخدمة سحابية متعدّدة المستأجرين، بمساحة عمل مستقلّة لكل فريق.',
    ),
    security: [
      l('One workspace per team: each tenant\'s code and findings stay in their own space.', 'مساحة عمل لكل فريق: شيفرة كل مستأجر ونتائجه تبقى في مساحته الخاصة.'),
      l('Checks the basics attackers go for first: auth, sessions, input, rate limits.', 'تفحص الأساسيات التي يستهدفها المهاجمون أولًا: المصادقة والجلسات والمدخلات وحدود الطلبات.'),
      l('Watches the dependency tree, not only your own code.', 'تراقب شجرة الاعتماديات، لا شيفرتك وحدها.'),
      l('The code is only read, never run. The detection rules it writes arrive switched off, so a person reviews them first.', 'تُقرأ الشيفرة فقط ولا تُشغَّل أبدًا. وقواعد الكشف التي يكتبها تصل معطّلة، ليراجعها شخص أولًا.'),
      l('Keeps watching after launch: live targets are crawled for new exposures.', 'تواصل المراقبة بعد الإطلاق: تُزحف الأهداف الحيّة لرصد نقاط انكشاف جديدة.'),
    ],
    statusNote: l(
      'In development since 09.2026. The diagram is a concept, not the final architecture.',
      'قيد التطوير منذ 09.2026. المخطّط تصوّر مبدئي وليس البنية النهائية.',
    ),
    tags: ['Python', 'Static analysis', 'Taint tracking', 'Dependency scanning', 'MITRE ATT&CK', 'Sigma', 'Firecrawl', 'REST APIs', 'Docker', 'SaaS'],
    shipped: [
      l('A security grade and a release gate on every scan', 'درجة أمان وبوّابة إطلاق مع كل فحص'),
      l('121 detection rules, listed against a security checklist', '121 قاعدة كشف، مرتّبة وفق قائمة تحقّق أمنية'),
      l('A crawler that walks an attack path step by step', 'زاحف يمشي على مسار الهجوم خطوة بخطوة'),
      l('Incidents with response playbooks', 'حوادث مع أدلة استجابة'),
      l('Exports for Elastic, Sigma and CACAO', 'تصدير إلى Elastic وSigma وCACAO'),
      l('Repository map: each folder\'s share of the total risk', 'خريطة المستودع: حصّة كل مجلّد من إجمالي المخاطر'),
      l('Report builder: mark findings up by hand, export as PNG or PDF', 'منشئ التقارير: تعليم النتائج يدويًا وتصديرها PNG أو PDF'),
      l('Offline install from bundled wheels, no internet needed', 'تثبيت دون اتصال من حزم مرفقة، لا حاجة إلى الإنترنت'),
    ],
  },
];

/** Arabic labels for the two non-brand ASSAS tags. */
export const tagLabels: Record<string, L> = {
  'Static analysis': l('Static analysis', 'التحليل الثابت'),
  'Taint tracking': l('Taint tracking', 'تتبّع البيانات غير الموثوقة'),
  'Dependency scanning': l('Dependency scanning', 'فحص الاعتماديات'),
  'Prompt engineering': l('Prompt engineering', 'هندسة الأوامر'),
  'Digital forensics': l('Digital forensics', 'التحليل الجنائي الرقمي'),
  Canvas: l('Canvas', 'Canvas'),
};

/* ── Security corner — learning path / labs, not job titles ──────────── */

export const security: readonly { id: string; kind: L; title: L; line: L; tools: readonly string[] }[] = [
  {
    id: 'soc',
    kind: l('Learning path', 'مسار تعلّم'),
    title: l('SOC monitoring', 'المراقبة في مركز العمليات الأمنية'),
    line: l('Collecting, searching and visualising logs to spot what doesn\'t belong.', 'جمع السجلات والبحث فيها وعرضها بصريًا لرصد ما لا ينبغي أن يكون هناك.'),
    tools: ['ELK Stack', 'OpenSearch', 'Kibana'],
  },
  {
    id: 'cti',
    kind: l('Learning path', 'مسار تعلّم'),
    title: l('Threat intel & OSINT', 'استخبارات التهديدات وOSINT'),
    line: l('Reading threat intelligence and open sources to understand who attacks, and how.', 'قراءة استخبارات التهديدات والمصادر المفتوحة لفهم من يهاجم، وكيف.'),
    tools: ['CTI', 'OSINT', 'Firecrawl'],
  },
  {
    id: 'attack',
    kind: l('Practice', 'تطبيق'),
    title: l('MITRE ATT&CK mapping', 'الربط بإطار MITRE ATT&CK'),
    line: l('Placing what happens on a system onto ATT&CK tactics and techniques.', 'وضع ما يحدث على النظام ضمن تكتيكات وتقنيات ATT&CK.'),
    tools: ['MITRE ATT&CK'],
  },
  {
    id: 'kali',
    kind: l('Labs', 'مختبرات'),
    title: l('Offensive labs', 'مختبرات هجومية'),
    line: l('Hands-on work in Kali Linux, learning how attacks work to defend against them.', 'عمل تطبيقي على Kali Linux: تعلّم كيف تعمل الهجمات للدفاع ضدّها.'),
    tools: ['Kali Linux'],
  },
];

/** The 14 MITRE ATT&CK Enterprise tactics, in order (public framework). */
export const attackTactics = [
  'Reconnaissance',
  'Resource Development',
  'Initial Access',
  'Execution',
  'Persistence',
  'Privilege Escalation',
  'Defense Evasion',
  'Credential Access',
  'Discovery',
  'Lateral Movement',
  'Collection',
  'Command and Control',
  'Exfiltration',
  'Impact',
] as const;

/* ── Stack (grouped exactly like the brief) ──────────────────────────── */

export interface StackGroup {
  id: string;
  group: L;
  items: readonly { name: string; label?: L; usedIn?: readonly Project['id'][] }[];
}

export const stack: readonly StackGroup[] = [
  {
    id: 'security',
    group: l('Security', 'الأمن'),
    items: [
      { name: 'ELK Stack', usedIn: ['casefile'] },
      { name: 'OpenSearch' },
      { name: 'Kibana', usedIn: ['casefile', 'events'] },
      { name: 'Threat intel (CTI)', label: l('Threat intel (CTI)', 'استخبارات التهديدات (CTI)') },
      { name: 'OSINT' },
      { name: 'Firecrawl', usedIn: ['assas'] },
    ],
  },
  {
    id: 'languages',
    group: l('Languages', 'لغات البرمجة'),
    items: [
      { name: 'Python', usedIn: ['casefile', 'studio', 'prompt', 'assas', 'windows'] },
      { name: 'TypeScript', usedIn: ['kanz'] },
      { name: 'JavaScript', usedIn: ['casefile', 'windows', 'events', 'prompt', 'sentinel'] },
      { name: 'PowerShell', usedIn: ['windows'] },
      { name: 'SQL' },
    ],
  },
  {
    id: 'frontend',
    group: l('Frontend', 'الواجهة الأمامية'),
    items: [{ name: 'React', usedIn: ['kanz'] }, { name: 'Vite', usedIn: ['kanz'] }, { name: 'Tailwind CSS', usedIn: ['kanz'] }, { name: 'Three.js', usedIn: ['sentinel'] }],
  },
  {
    id: 'backend',
    group: l('Backend & data', 'الخلفية والبيانات'),
    items: [
      { name: 'REST APIs', usedIn: ['studio', 'assas'] },
      { name: 'FastAPI', usedIn: ['studio'] },
      { name: 'Supabase', usedIn: ['kanz'] },
      { name: 'PostgreSQL', usedIn: ['kanz'] },
      { name: 'IndexedDB' },
    ],
  },
  {
    id: 'infra',
    group: l('Infra & tools', 'البنية التحتية والأدوات'),
    items: [
      { name: 'Kali Linux' },
      { name: 'Docker', usedIn: ['assas'] },
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Vercel', usedIn: ['kanz', 'prompt', 'windows', 'events'] },
      { name: 'Ollama', usedIn: ['studio'] },
      { name: 'LaTeX', usedIn: ['studio'] },
      { name: 'Claude' },
    ],
  },
];

/* ── Built with (logo wall) ──────────────────────────────────────────── */

/**
 * Each entry is one chip in the "Built with" row. The mark is, in order: an
 * official file in src/assets/logos/<slug>.svg (see the README there), the
 * mark Simple Icons ships for it, or the short text label. Never a redrawn logo.
 */
export interface BuiltWithItem {
  name: string;
  slug: string;
  url: string;
  /** Shown inside the chip when there is no mark to use. */
  short?: string;
}

export const builtWith: readonly BuiltWithItem[] = [
  { name: 'Supabase', slug: 'supabase', url: 'https://supabase.com' },
  { name: 'Claude', slug: 'claude', url: 'https://claude.ai' },
  { name: 'Claude Code', slug: 'claude-code', url: 'https://claude.com/claude-code' },
  { name: 'Vercel', slug: 'vercel', url: 'https://vercel.com' },
  { name: 'GitHub', slug: 'github', url: 'https://github.com' },
  { name: 'MITRE ATT&CK', slug: 'mitre-attack', url: 'https://attack.mitre.org', short: 'ATT&CK' },
];

/* ── Socials ─────────────────────────────────────────────────────────── */

export type SocialStatus = 'soon' | 'building' | 'inProgress';

export interface Social {
  id: 'resume' | 'github' | 'linkedin' | 'instagram';
  name: L;
  handle: L;
  url?: string;
  status?: SocialStatus;
  note?: L;
}

export const socials: readonly Social[] = [
  {
    id: 'resume',
    name: l('Resume', 'السيرة الذاتية'),
    handle: l('PDF · on its way', 'PDF · في الطريق'),
    status: 'soon',
    note: l('Need it now? Ask me by email.', 'تحتاجها الآن؟ اطلبها عبر البريد.'),
  },
  {
    id: 'github',
    name: l('GitHub', 'GitHub'),
    handle: l('fouad-barkaoui', 'fouad-barkaoui'),
    url: 'https://github.com/fouad-barkaoui',
    status: 'building',
    note: l('The code of this site is public here, with more on the way.', 'شيفرة هذا الموقع متاحة هنا للجميع، والمزيد في الطريق.'),
  },
  {
    id: 'linkedin',
    name: l('LinkedIn', 'LinkedIn'),
    handle: l('fouad-barkaoui', 'fouad-barkaoui'),
    url: 'https://www.linkedin.com/in/fouad-barkaoui/',
    status: 'inProgress',
    note: l('Still being put together.', 'ما زلت أجهّزه.'),
  },
  {
    id: 'instagram',
    name: l('Instagram', 'Instagram'),
    handle: l('@heyfouad', '@heyfouad'),
    url: 'https://www.instagram.com/heyfouad/',
  },
];

/* ── Empty on purpose ────────────────────────────────────────────────── */

export type SlotId = 'role' | 'internship' | 'position' | 'certificate' | 'award' | 'program';

/** One kind of entry a panel will hold once there is something true to put in it. */
export interface Slot {
  id: SlotId;
  title: L;
  text: L;
}

export const soon: Readonly<Record<'experience' | 'recognition', readonly Slot[]>> = {
  experience: [
    {
      id: 'role',
      title: l('Roles', 'الوظائف'),
      text: l("Jobs I've held, and what I was trusted with.", 'الوظائف التي شغلتها وما أُسند إليّ فيها.'),
    },
    {
      id: 'internship',
      title: l('Internships', 'التدريبات'),
      text: l('Placements, and what each one taught me.', 'فترات التدريب وما تعلّمته في كلّ منها.'),
    },
    {
      id: 'position',
      title: l('Positions', 'المناصب'),
      text: l('Posts and responsibilities along the way.', 'المهامّ والمسؤوليات التي تولّيتها.'),
    },
  ],
  recognition: [
    {
      id: 'certificate',
      title: l('Certificates', 'الشهادات'),
      text: l('Exams passed and courses completed.', 'الاختبارات التي اجتزتها والدورات التي أتممتها.'),
    },
    {
      id: 'award',
      title: l('Awards', 'الجوائز'),
      text: l('Prizes, rankings and competition results.', 'الجوائز والتصنيفات ونتائج المسابقات.'),
    },
    {
      id: 'program',
      title: l('Programs', 'البرامج'),
      text: l('Bootcamps, cohorts and training tracks.', 'المعسكرات التدريبية والمسارات التعليمية.'),
    },
  ],
};

/* ── Motto — Fouad's own line ────────────────────────────────────────── */

export const motto = {
  lead: l('Inspired by the fear of', 'يُلهمني الخوف من أن أكون'),
  big: l('being average.', 'شخصًا عاديًا.'),
} as const;

/* ── Interface strings ───────────────────────────────────────────────── */

export const ui = {
  skip: l('Skip to content', 'انتقل إلى المحتوى'),
  nav: {
    about: l('About', 'نبذة'),
    work: l('Work', 'المشاريع'),
    security: l('Security', 'الأمن'),
    log: l('Log', 'السجل'),
    stack: l('Stack', 'الأدوات'),
    contact: l('Contact', 'تواصل'),
  },
  menu: l('Menu', 'القائمة'),
  close: l('Close', 'إغلاق'),
  langSwitch: l('العربية', 'English'),
  langSwitchAria: l('Read this page in Arabic', 'اقرأ هذه الصفحة بالإنجليزية'),
  themeToLight: l('Switch to light theme', 'التبديل إلى المظهر الفاتح'),
  themeToDark: l('Switch to dark theme', 'التبديل إلى المظهر الداكن'),
  writeToMe: l('Write to me', 'راسلني'),
  seeWork: l('See the work', 'شاهد الأعمال'),
  greeting: {
    morning: l('Good morning', 'صباح الخير'),
    afternoon: l('Good afternoon', 'طاب يومك'),
    evening: l('Good evening', 'مساء الخير'),
  },
  inMorocco: l('in Morocco', 'في المغرب'),
  localTime: l('Local time', 'التوقيت المحلي'),
  notes: {
    sayHi: l('say hi', 'قل مرحبًا'),
    basics: l('the basics', 'الأساسيات'),
    building: l("what I'm building", 'ما أبنيه الآن'),
    practise: l('what I practise', 'ما أتدرّب عليه'),
    log: l('drag the ruler', 'اسحب المسطرة'),
    tools: l('my daily tools', 'أدواتي اليومية'),
    thanks: l('big thanks', 'شكرًا جزيلًا'),
    worked: l("where I've worked", 'أين عملت'),
    milestones: l('milestones', 'محطّات'),
    findMe: l('find me here', 'تجدني هنا'),
  },
  section: {
    about: l('About', 'نبذة'),
    howIWork: l('How I work', 'طريقة عملي'),
    projects: l('Projects', 'المشاريع'),
    security: l('Security corner', 'ركن الأمن'),
    securitySub: l(
      'What I practise: a learning path and hands-on labs. These are not job titles.',
      'ما أتدرّب عليه: مسار تعلّم ومختبرات تطبيقية، لا مسمّيات وظيفية.',
    ),
    log: l('Learning log', 'سجل التعلّم'),
    logSub: l('The projects I created, and the technologies behind each one.', 'المشاريع التي أنشأتها، والتقنيات وراء كل منها.'),
    stack: l('Stack', 'الأدوات والتقنيات'),
    stackSub: l('What I use, and which project each tool runs in. Pick either side to trace it.', 'ما أستخدمه، وفي أي مشروع تعمل كل أداة. اختر من أي جانب لتتبّع الروابط.'),
    builtWith: l('Built with', 'بُني باستخدام'),
    builtWithSub: l('The tools, platforms and frameworks behind my work.', 'الأدوات والمنصّات والأُطر التي يقوم عليها عملي.'),
    experience: l('Experience', 'الخبرة'),
    recognition: l('Recognition', 'الشهادات والتقدير'),
    contact: l('Write to me', 'راسلني'),
    contactSub: l(
      'Hiring for a SOC role, need a fullstack builder, or just want to talk security? My inbox is open.',
      'توظيف لدور في SOC، أو حاجة إلى مطوّر متكامل، أو رغبة في الحديث عن الأمن؟ بريدي مفتوح.',
    ),
    socials: l('Socials', 'حساباتي'),
  },
  overview: {
    role: l('Role', 'الدور'),
    based: l('Based in', 'المقرّ'),
    time: l('Local time', 'التوقيت'),
    languages: l('Languages', 'اللغات'),
    email: l('Email', 'البريد'),
  },
  /** Subject line when someone asks for the resume. */
  resumeSubject: 'Resume request',
  copyEmail: l('Copy email address', 'نسخ عنوان البريد الإلكتروني'),
  copied: l('Copied', 'تم النسخ'),
  copiedLive: l('Email address copied to clipboard', 'تم نسخ البريد الإلكتروني إلى الحافظة'),
  project: {
    problem: l('The problem', 'المشكلة'),
    does: l('What it does', 'ماذا يفعل'),
    built: l('How it is built', 'كيف بُني'),
    security: l('Security decisions', 'قرارات الأمان'),
    status: l('Status & next', 'الحالة والخطوة التالية'),
    shipped: l('Shipped so far', 'ما تمّ إطلاقه حتى الآن'),
    working: l('Working today', 'يعمل اليوم'),
    screens: l('Screens from the live app', 'لقطات من التطبيق الفعلي'),
    screensScan: l('Screens from its scans', 'لقطات من فحوصاته'),
    screensApp: l('Screens from the app', 'لقطات من التطبيق'),
    screensSamples: l('Screens on its built-in sample data', 'لقطات على بيانات العيّنة المرفقة'),
    screensSample: l('Screens from a run on a sample resume', 'لقطات من تشغيل على سيرة ذاتية تجريبية'),
    statusLocal: l('Works offline', 'يعمل دون اتصال'),
    zoom: l('View larger', 'عرض بحجم أكبر'),
    carousel: l('carousel', 'عرض متتابع'),
    slide: l('project', 'مشروع'),
    nextProject: l('Next project', 'المشروع التالي'),
    prevProject: l('Previous project', 'المشروع السابق'),
    nextProjectAria: l('Next project', 'المشروع التالي'),
    swipe: l('Swipe to switch projects', 'اسحب للتنقّل بين المشاريع'),
    prev: l('Previous screenshot', 'اللقطة السابقة'),
    next: l('Next screenshot', 'اللقطة التالية'),
    visit: l('Visit', 'زيارة'),
    since: l('since', 'منذ'),
    present: l('present', 'حتى الآن'),
    statusLive: l('Live', 'متاح الآن'),
    statusDev: l('In development', 'قيد التطوير'),
    concept: l('Concept diagram, in development', 'مخطّط مبدئي، قيد التطوير'),
    architecture: l('Architecture sketch', 'رسم تخطيطي للبنية'),
  },
  status: {
    soon: l('Soon', 'قريبًا'),
    building: l('Building', 'قيد البناء'),
    inProgress: l('In progress', 'قيد الإعداد'),
  },
  attackCaption: l('The 14 ATT&CK Enterprise tactics, the map I learn to place activity on.', 'تكتيكات ATT&CK الأربعة عشر للمؤسسات، الخريطة التي أتعلّم وضع النشاط عليها.'),
  hire: {
    badge: l('Open to work', 'متاح للعمل'),
    badgeRoles: l('SOC analyst & fullstack roles', 'أدوار محلّل SOC والتطوير المتكامل'),
    title: l('Hiring? Here is what you need to know.', 'توظّف؟ إليك ما تحتاج معرفته.'),
    looking: l('Looking for', 'أبحث عن'),
    roles: [l('Junior SOC analyst', 'محلّل SOC مبتدئ'), l('Fullstack web developer', 'مطوّر ويب متكامل')],
    based: l('Based in Morocco', 'مقيم في المغرب'),
    proof: l('Work you can check', 'أعمال يمكنك الاطّلاع عليها'),
    proofs: [
      { id: 'case-casefile', text: l('Built a SOC tool that investigates alerts, reads raw evidence and plans the response', 'بنيت أداة SOC تحقّق في التنبيهات وتقرأ الأدلة الخام وتخطّط للاستجابة'), name: 'Casefile' },
      { id: 'case-kanz', text: l('Shipped a live product end to end', 'أطلقت منتجًا حيًّا من البداية إلى النهاية'), name: 'Kanz' },
      { id: 'case-windows', text: l('Wrote a 189-command Windows troubleshooting manual with risk labels', 'ألّفت دليلًا من 189 أمرًا لإصلاح ويندوز مع وسوم للخطورة'), name: 'Windows Field Manual' },
      { id: 'case-prompt', text: l('Built a prompt security scanner mapped to OWASP for LLMs', 'بنيت ماسحًا أمنيًا للأوامر مربوطًا بـ OWASP للنماذج اللغوية'), name: 'Prompt Engine' },
      { id: 'case-studio', text: l('Built an offline AI tool with a real security model', 'بنيت أداة ذكاء اصطناعي تعمل دون اتصال بنموذج أمان حقيقي'), name: 'Resume Studio' },
      { id: 'case-assas', text: l('Building a codebase security scanner', 'أبني ماسحًا أمنيًا لقواعد الشيفرة'), name: 'ASSAS' },
    ],
    resume: l('Resume on request. Ask by email.', 'السيرة الذاتية عند الطلب. اطلبها عبر البريد.'),
    email: l('Email me', 'راسلني بالبريد'),
  },
  home: l('Fouad Barkaoui, back to the top', 'فؤاد البركاوي، العودة إلى الأعلى'),
  index: {
    title: l('Index', 'الفهرس'),
    open: l('Page index', 'فهرس الصفحة'),
    progress: l('Reading progress', 'تقدّم القراءة'),
    top: l('Back to top', 'العودة إلى الأعلى'),
    current: l('current section', 'القسم الحالي'),
  },
  stack: {
    runsIn: l('Runs in', 'يعمل في'),
    toolkit: l('Part of my toolkit', 'ضمن أدواتي'),
    builtWith: l('Built with', 'مبني باستخدام'),
  },
  log: {
    prev: l('Earlier entry', 'المدخل السابق'),
    next: l('Later entry', 'المدخل التالي'),
    caseStudy: l('Case study', 'دراسة الحالة'),
    ruler: l('Log entries by date', 'مدخلات السجل حسب التاريخ'),
  },
  footer: {
    label: l('Find me online', 'تجدني على الإنترنت'),
  },
  stickers: {
    hint: l('psst, drag me', 'اسحبني'),
  },
  marquee: {
    pause: l('Pause the moving band', 'إيقاف الشريط المتحرّك'),
    play: l('Play the moving band', 'تشغيل الشريط المتحرّك'),
    pauseTape: l('Pause the moving tape', 'إيقاف الشريطين المتحرّكين'),
  },
  meta: {
    title: l('Fouad Barkaoui · SOC analyst & fullstack developer', 'فؤاد البركاوي · محلّل SOC ومطوّر ويب متكامل'),
    description: l(
      'Fouad Barkaoui, a security-minded builder from Morocco, open to SOC analyst and fullstack roles. Projects: Casefile, Kanz, Windows Field Manual, Windows Event Families, Prompt Engine and more.',
      'فؤاد البركاوي، مطوّر من المغرب يفكّر بعقلية أمنية، ومتاح لأدوار محلّل SOC والتطوير المتكامل. المشاريع: كنز وWindows Field Manual وPrompt Engine وResume Studio وASSAS.',
    ),
  },
} as const;

/* ── Architecture sketches (labels only; tool names stay Latin) ──────── */

export interface DiagramNode {
  title: L;
  items: readonly (string | L)[];
  accent?: boolean;
}
export interface Diagram {
  lanes: readonly { label: L; nodes: readonly DiagramNode[] }[];
  /** Label on the arrow between lane n and n+1. */
  links: readonly L[];
  frame?: L;
  foot: L;
}

export const diagrams: Record<Project['id'], Diagram> = {
  casefile: {
    lanes: [
      {
        label: l('Input', 'المدخلات'),
        nodes: [
          { title: l('Alerts or logs', 'تنبيهات أو سجلات'), items: ['CSV · Kibana JSON', 'Windows · sshd · syslog'] },
          { title: l('Screenshot', 'لقطة شاشة'), items: [l('read on the machine', 'تُقرأ على الجهاز')] },
          { title: l('Raw evidence', 'أدلة خام'), items: [l('event logs · registry', 'سجلات الأحداث · الريجستري')] },
        ],
      },
      {
        label: l('On the machine', 'على الجهاز'),
        nodes: [
          { title: l('Engine', 'المحرّك'), items: [l('39 detections · ATT&CK', '39 كشفًا · ATT&CK'), l('alerts joined and scored', 'تنبيهات مجمّعة ومقيَّمة')], accent: true },
          { title: l('One question', 'سؤال واحد'), items: [l('what the logs cannot say', 'ما لا تقوله السجلات')] },
          { title: l('Forensics', 'التحليل الجنائي'), items: [l('nine answers with proof', 'تسعة أجوبة مع الدليل')] },
        ],
      },
      {
        label: l('Output', 'المخرجات'),
        nodes: [
          { title: l('Case in Elastic', 'حالة في Elastic'), items: [l('evidence · timeline · recap', 'أدلة · خط زمني · خلاصة')], accent: true },
          { title: l('Response playbook', 'دليل الاستجابة'), items: [l('a person approves', 'يوافق عليه شخص')] },
          { title: l('Shift handover', 'تسليم المناوبة'), items: [l('filled-in form', 'استمارة مملوءة')] },
        ],
      },
    ],
    links: [l('read', 'قراءة'), l('open', 'فتح')],
    foot: l('Python standard library · JavaScript · no install', 'مكتبة Python القياسية · JavaScript · دون تثبيت'),
  },
  events: {
    lanes: [
      {
        label: l('Reference data', 'البيانات المرجعية'),
        nodes: [
          { title: l('298 event codes', '298 رمز حدث'), items: ['Security · System · Sysmon', 'Defender · PowerShell'], accent: true },
          { title: l('Analyst fields', 'حقول المحلّل'), items: [l('priority · tier · volume', 'أولوية · مستوى · حجم')] },
        ],
      },
      {
        label: l('What it gives', 'ما يقدّمه'),
        nodes: [
          { title: l('Explorer', 'المستكشف'), items: [l('20 families · filters', '20 عائلة · تصفية')] },
          { title: l('Event sheet', 'بطاقة الحدث'), items: [l('guidance · KQL to copy', 'إرشاد · KQL للنسخ')], accent: true },
          { title: l('Kibana dashboard', 'لوحة Kibana'), items: [l('same data', 'البيانات نفسها')] },
        ],
      },
    ],
    links: [l('drives', 'تشغّل')],
    foot: l('One HTML file · static on Vercel', 'ملف HTML واحد · موقع ثابت على Vercel'),
  },
  sentinel: {
    lanes: [
      {
        label: l('Build the kit', 'ابنِ العتاد'),
        nodes: [
          { title: l('Component library', 'مكتبة المكوّنات'), items: [l('firewall · switches · servers', 'جدار ناري · مبدّلات · خوادم')] },
          { title: l('Four cable types', 'أربعة أنواع كابلات'), items: ['SFP+ · Cat6a · Cat6 · Cat5e'] },
        ],
      },
      {
        label: l('Run it', 'شغّله'),
        nodes: [
          { title: l('3D topology', 'طوبولوجيا ثلاثية الأبعاد'), items: [l('ports · VLANs · power', 'منافذ · VLAN · طاقة')], accent: true },
          { title: l('Simulated console', 'طرفية محاكاة'), items: [l('one per device', 'لكل جهاز')] },
          { title: l('Roadmap', 'خارطة الطريق'), items: [l('ten phases', 'عشر مراحل')] },
        ],
      },
    ],
    links: [l('wire up', 'توصيل')],
    foot: l('One HTML file · Three.js built in', 'ملف HTML واحد · Three.js مدمجة'),
  },
  kanz: {
    lanes: [
      {
        label: l('On the device', 'على الجهاز'),
        nodes: [
          { title: l('Kanz app', 'تطبيق كنز'), items: ['React · TypeScript', 'Vite · Tailwind CSS'] },
          { title: l('Offline-first store', 'تخزين محلي أولًا'), items: [l('works without a connection', 'يعمل دون اتصال')] },
        ],
      },
      {
        label: l('In the cloud', 'في السحابة'),
        nodes: [
          { title: l('Supabase Auth', 'Supabase Auth'), items: [l('Google sign-in', 'تسجيل الدخول عبر Google'), l('team invites & roles', 'دعوات الفريق والأدوار')] },
          {
            title: l('PostgreSQL', 'PostgreSQL'),
            items: [l('row-level security on every table', 'أمان على مستوى الصفوف في كل جدول')],
            accent: true,
          },
        ],
      },
    ],
    links: [l('sync', 'مزامنة')],
    foot: l('Hosted on Vercel · built with Claude Code', 'مستضاف على Vercel · مبنيّ بمساعدة Claude Code'),
  },
  windows: {
    lanes: [
      {
        label: l('One source file', 'ملف مصدر واحد'),
        nodes: [
          { title: l('Content data', 'بيانات المحتوى'), items: [l('13 chapters · 189 cards', '13 فصلًا · 189 بطاقة'), l('8 playbooks · plan · tables', '8 مسارات · خطة · جداول')], accent: true },
          { title: l('Risk tags', 'وسوم الخطورة'), items: [l('Read-only · Change · Danger', 'للقراءة · تغيير · خطر'), l('Admin · Core 22', 'مسؤول · Core 22')] },
        ],
      },
      {
        label: l('What it produces', 'ما ينتجه'),
        nodes: [
          { title: l('Web manual', 'دليل الويب'), items: [l('filter · Ctrl K palette', 'تصفية · لوحة Ctrl K'), l('copy · links · saved progress', 'نسخ · روابط · تقدّم محفوظ')] },
          { title: l('Printable PDF', 'ملف PDF للطباعة'), items: [l('52 pages A4', '52 صفحة A4'), 'WeasyPrint'] },
          { title: l('Health script', 'سكربت الفحص'), items: ['PC-HealthCheck.ps1', l('read-only · change detection', 'للقراءة فقط · كشف التغييرات')], accent: true },
        ],
      },
    ],
    links: [l('builds', 'يُنتج')],
    foot: l('Plain HTML, CSS and JavaScript · no build step · static on Vercel', 'HTML وCSS وJavaScript خالصة · دون خطوة بناء · موقع ثابت على Vercel'),
  },
  prompt: {
    frame: l('Your browser: the prompt is never sent anywhere', 'متصفحك: الأمر لا يُرسَل إلى أي مكان'),
    lanes: [
      {
        label: l('Input', 'المدخلات'),
        nodes: [
          { title: l('Your prompt', 'أمرك'), items: [l('system or task prompt', 'أمر نظام أو أمر مهمة')] },
          { title: l('Reference format', 'الصيغة المرجعية'), items: [l('optional 7-section template', 'قالب اختياري من 7 أقسام')] },
        ],
      },
      {
        label: l('Engine', 'المحرّك'),
        nodes: [
          { title: l('Section parser', 'محلّل الأقسام'), items: [l('Role → Start', 'من الدور إلى البداية')] },
          { title: l('Rules', 'القواعد'), items: [l('11 quality', '11 للجودة'), l('26 security · OWASP LLM', '26 أمنية · OWASP LLM')], accent: true },
          { title: l('Spec score', 'درجة المواصفات'), items: [l('per section and total', 'لكل قسم وإجمالية')] },
        ],
      },
      {
        label: l('Output', 'المخرجات'),
        nodes: [
          { title: l('Report', 'التقرير'), items: [l('P1–P3 fixes', 'إصلاحات P1–P3'), l('security verdict', 'حكم أمني')] },
          { title: l('Enhanced prompt', 'أمر محسّن'), items: [l('re-crawl until 90+', 'إعادة القراءة حتى 90+')], accent: true },
        ],
      },
    ],
    links: [l('crawl', 'قراءة'), l('report', 'تقرير')],
    foot: l('Plain JavaScript · Canvas · static on Vercel', 'JavaScript خالصة · Canvas · موقع ثابت على Vercel'),
  },
  studio: {
    frame: l('Your computer: 127.0.0.1 only, nothing leaves it', 'حاسوبك: 127.0.0.1 فقط، لا شيء يغادره'),
    lanes: [
      {
        label: l('Inputs', 'المدخلات'),
        nodes: [
          { title: l('Resume', 'السيرة الذاتية'), items: ['PDF · .docx · .txt', l('OCR for scanned PDFs', 'تعرّف ضوئي للملفات الممسوحة')] },
          { title: l('Target role', 'الدور المستهدف'), items: [l('+ optional job description', '+ وصف وظيفي اختياري')] },
        ],
      },
      {
        label: l('Local pipeline', 'المعالجة المحلية'),
        nodes: [
          { title: l('Parse check', 'فحص القراءة'), items: [l('deterministic, no AI', 'حتمي، دون ذكاء اصطناعي')] },
          {
            title: l('4 prompt stages', '4 مراحل أوامر'),
            items: [l('diagnose · keywords', 'تشخيص · كلمات مفتاحية'), l('XYZ rewrite · LaTeX', 'إعادة صياغة XYZ · LaTeX'), 'Ollama · llama3.2'],
          },
          { title: l('LaTeX safety gate', 'بوّابة أمان LaTeX'), items: [l('no shell, no file access', 'لا صدفة ولا وصول إلى الملفات')], accent: true },
        ],
      },
      {
        label: l('Output', 'المخرجات'),
        nodes: [{ title: l('Two PDFs', 'ملفّا PDF'), items: [l('marked: every change', 'مُعلَّم: كل تغيير'), l('clean: the one to send', 'نظيف: للإرسال')], accent: true }],
      },
    ],
    links: [l('stream', 'تدفّق'), l('pdflatex', 'pdflatex')],
    foot: l('Python · FastAPI · vanilla JS dashboard · zero CDN', 'Python · FastAPI · لوحة JS خالصة · دون CDN'),
  },
  assas: {
    frame: l('Team workspace: multi-tenant, one per team', 'مساحة عمل الفريق: متعدّدة المستأجرين، واحدة لكل فريق'),
    lanes: [
      {
        label: l('Inputs', 'المدخلات'),
        nodes: [
          { title: l('Codebase', 'قاعدة الشيفرة'), items: [l('the full project', 'المشروع كاملًا')] },
          { title: l('Live targets', 'الأهداف الحيّة'), items: [l('sites to watch', 'مواقع للمراقبة')] },
        ],
      },
      {
        label: l('Scan engine', 'محرّك الفحص'),
        nodes: [
          { title: l('Static analysis', 'التحليل الثابت'), items: ['Python'] },
          { title: l('Dependency scanning', 'فحص الاعتماديات'), items: [l('the whole dependency tree', 'شجرة الاعتماديات كاملة')] },
          {
            title: l('Security rules', 'قواعد الأمان'),
            items: [
              l('auth · encryption · sessions', 'المصادقة · التشفير · الجلسات'),
              l('input validation · rate limiting', 'التحقّق من المدخلات · حدود الطلبات'),
              l('error handling', 'معالجة الأخطاء'),
              l('logging · backups · monitoring', 'السجلات · النسخ الاحتياطي · المراقبة'),
            ],
          },
          { title: l('Crawler', 'الزاحف'), items: ['Firecrawl', l('new exposures', 'نقاط انكشاف جديدة')] },
        ],
      },
      {
        label: l('Output', 'المخرجات'),
        nodes: [{ title: l('One report', 'تقرير واحد'), items: [l('every finding in one place', 'كل النتائج في مكان واحد'), 'REST APIs'], accent: true }],
      },
    ],
    links: [l('scan', 'فحص'), l('report', 'تقرير')],
    foot: l('Packaged with Docker · cloud SaaS', 'مُعبّأ بـ Docker · خدمة SaaS سحابية'),
  },
};

/* ── Real screenshots of the live Kanz app (src/assets/kanz) ─────────── */

/** A screenshot shown under a case study; `wide` spans the full row. */
export interface Screen {
  id: string;
  wide?: boolean;
  caption: L;
  alt: L;
}

export const kanzScreens = [
  {
    id: 'kanz-home' as const,
    wide: true,
    caption: { en: 'The new home page: dark theme', ar: 'الصفحة الرئيسية الجديدة: المظهر الداكن' },
    alt: {
      en: 'Kanz home page in dark theme: a top bar with Home, Plan, Library, Workspace and Insight, and a list that opens Tasks, Notebook, SaveIt, Habits & Goals, Calendar and Docs Storage.',
      ar: 'الصفحة الرئيسية في كنز بالمظهر الداكن: شريط علوي فيه الرئيسية والتخطيط والمكتبة ومساحة العمل والرؤى، وقائمة تفتح المهام والدفتر وSaveIt والعادات والأهداف والتقويم وتخزين الوثائق.',
    },
  },
  {
    id: 'arabic-rtl' as const,
    caption: { en: 'Arabic: full right-to-left layout', ar: 'العربية: تخطيط كامل من اليمين إلى اليسار' },
    alt: {
      en: 'The News page in Arabic, with the top bar and every card mirrored right to left.',
      ar: 'صفحة الأخبار بالعربية، مع الشريط العلوي وكل البطاقات معكوسة من اليمين إلى اليسار.',
    },
  },
  {
    id: 'salary-light' as const,
    caption: { en: 'Salary Planner public preview: light theme', ar: 'المعاينة العامة لمخطّط الراتب: المظهر الفاتح' },
    alt: {
      en: 'Salary Planner preview in light theme: an animated demo where a monthly salary of MAD 12,000 is split with a 50/30/20 rule.',
      ar: 'معاينة مخطّط الراتب بالمظهر الفاتح: عرض متحرّك يُقسَّم فيه راتب شهري قدره 12,000 درهم وفق قاعدة 50/30/20.',
    },
  },
  {
    id: 'kanz-settings' as const,
    caption: { en: 'Settings: theme, language and account', ar: 'الإعدادات: المظهر واللغة والحساب' },
    alt: {
      en: 'Kanz Settings page with tabs for General, Workspace, Security & access and Notifications, and menus to choose the theme and the language.',
      ar: 'صفحة الإعدادات في كنز مع تبويبات عام ومساحة العمل والأمان والوصول والإشعارات، وقوائم لاختيار المظهر واللغة.',
    },
  },
] satisfies readonly Screen[];

/* ── Casefile, on its own bundled samples (src/assets/casefile) ───────── */

export const casefileScreens = [
  {
    id: 'casefile-forensics' as const,
    wide: true,
    caption: { en: 'Forensics: nine answers from raw evidence (made-up case)', ar: 'التحليل الجنائي: تسعة أجوبة من أدلة خام (حالة مختلقة)' },
    alt: { en: 'The Forensics page for a made-up case: 15 files and 586 records from 3 machines. It lists the nine answers, starting with stolen credentials, Kerberos tickets, a silenced sensor and the loss of the domain.', ar: 'صفحة التحليل الجنائي لحالة مختلقة: 15 ملفًا و586 سجلًا من 3 أجهزة. تعرض الأجوبة التسعة، بدءًا ببيانات الدخول المسروقة وتذاكر Kerberos ومستشعر أُسكت وفقدان النطاق.' },
  },
  {
    id: 'casefile-investigation' as const,
    wide: true,
    caption: { en: 'A day of alerts: 58 read, one likely attack', ar: 'يوم من التنبيهات: قُرئ 58، وهجوم واحد محتمل' },
    alt: { en: 'The Investigation tab for a CSV sample: 58 alerts read, 12 belong to 2 incidents. The worst, ransomware being prepared on SRV-FILES-01 and WS-FIN-042, scores 97 with its attack steps and what to do first.', ar: 'تبويب التحقيق لعيّنة CSV: قُرئ 58 تنبيهًا، 12 منها تنتمي إلى حادثين. أسوؤهما، تحضير لبرمجية فدية على SRV-FILES-01 وWS-FIN-042، بتقييم 97 مع خطوات الهجوم وما يجب فعله أولًا.' },
  },
  {
    id: 'casefile-path' as const,
    caption: { en: 'The attacker\'s path across computers', ar: 'مسار المهاجم عبر الأجهزة' },
    alt: { en: 'The path answer in Forensics: WS-014, SRV-FILE, SRV-APP, then DC01. The clock of SRV-APP was 47 minutes ahead and is corrected, and each step is marked proven or likely.', ar: 'جواب المسار في التحليل الجنائي: WS-014 ثم SRV-FILE ثم SRV-APP ثم DC01. كانت ساعة SRV-APP متقدّمة 47 دقيقة فصُحّحت، وكل خطوة موسومة بأنها مُثبتة أو مرجّحة.' },
  },
  {
    id: 'casefile-response' as const,
    caption: { en: 'Response playbook, in dry run', ar: 'دليل الاستجابة في وضع التجربة' },
    alt: { en: 'The Response tab with a ransomware playbook: tell the team, keep the machines on, then isolate SRV-FILES-01 with a warning that it is a server. Each action has a Review button.', ar: 'تبويب الاستجابة مع دليل برمجية الفدية: أبلغ الفريق، أبقِ الأجهزة مشغّلة، ثم اعزل SRV-FILES-01 مع تحذير بأنه خادم. ولكل إجراء زر مراجعة.' },
  },
  {
    id: 'casefile-shift' as const,
    caption: { en: 'Shift handover form, filled in', ar: 'استمارة تسليم المناوبة مملوءة' },
    alt: { en: 'The Shift handover tab: a form in French with 58 alerts counted by severity, false positives, false negatives marked as not determined, incidents opened and closed, and a comment on each row.', ar: 'تبويب تسليم المناوبة: استمارة بالفرنسية فيها 58 تنبيهًا محسوبًا حسب الخطورة، والإنذارات الكاذبة، والهجمات الفائتة موسومة بأنها غير محدّدة، والحوادث المفتوحة والمغلقة، مع تعليق على كل صف.' },
  },
] satisfies readonly Screen[];

/* ── Windows Event Families, the live site (src/assets/events) ────────── */

export const eventsScreens = [
  {
    id: 'events-home' as const,
    wide: true,
    caption: { en: '298 event codes at a glance', ar: '298 رمز حدث في نظرة' },
    alt: { en: 'Windows Event Families home: 298 event codes, 20 families, 7 providers, 5 log channels and 12 high-priority events, with charts for triage priority, collection tier, channels and volume.', ar: 'الصفحة الرئيسية لـ Windows Event Families: 298 رمز حدث و20 عائلة و7 مزوّدين و5 قنوات و12 حدثًا عالي الأولوية، مع رسوم للأولوية ومستوى الجمع والقنوات والحجم.' },
  },
  {
    id: 'events-event' as const,
    wide: true,
    caption: { en: 'One event: 4625, failed logon', ar: 'حدث واحد: 4625، فشل تسجيل الدخول' },
    alt: { en: 'The detail panel for event 4625: analyst guidance about brute force, its priority, tier, volume, provider and channel, and a Kibana query with a Copy button.', ar: 'لوحة تفاصيل الحدث 4625: إرشاد للمحلّل عن هجمات التخمين، وأولويته ومستواه وحجمه ومزوّده وقناته، واستعلام Kibana مع زر نسخ.' },
  },
] satisfies readonly Screen[];

/* ── Sentinel Ops Console, the real file (src/assets/sentinel) ────────── */

export const sentinelScreens = [
  {
    id: 'sentinel-lab' as const,
    wide: true,
    caption: { en: 'The lab, with the firewall selected', ar: 'المختبر مع تحديد الجدار الناري' },
    alt: { en: 'A 3D rack of six devices beside a monitor and an analyst workstation. The firewall is selected and its panel shows power, interfaces, address and VLAN.', ar: 'خزانة ثلاثية الأبعاد من ستة أجهزة بجانب شاشة ومحطة عمل. الجدار الناري محدّد وتعرض لوحته الطاقة والواجهات والعنوان وVLAN.' },
  },
  {
    id: 'sentinel-library' as const,
    caption: { en: 'Drag parts from the library', ar: 'اسحب القطع من المكتبة' },
    alt: { en: 'The component library open over the lab: firewall, core and access switches, servers, aggregator, NAS and patch panels.', ar: 'مكتبة المكوّنات مفتوحة فوق المختبر: جدار ناري ومبدّلات وخوادم ومجمِّع وتخزين ولوحات توصيل.' },
  },
  {
    id: 'sentinel-console' as const,
    caption: { en: 'A console on any device', ar: 'طرفية على أي جهاز' },
    alt: { en: 'A simulated console session on a device, answering the help and show interfaces commands.', ar: 'جلسة طرفية محاكاة على جهاز، تردّ على أمرَي help وshow interfaces.' },
  },
  {
    id: 'sentinel-roadmap' as const,
    caption: { en: 'The Blue Team roadmap', ar: 'خارطة طريق الفريق الأزرق' },
    alt: { en: 'The Blue Team Roadmap page, from zero to SOC analyst, with phase 1, Networking Fundamentals, open.', ar: 'صفحة خارطة طريق الفريق الأزرق، من الصفر إلى محلّل SOC، والمرحلة الأولى «أساسيات الشبكات» مفتوحة.' },
  },
] satisfies readonly Screen[];

/* ── Windows Field Manual, the live site (src/assets/windows) ─────────── */

export const windowsScreens = [
  {
    id: 'windows-home' as const,
    wide: true,
    caption: { en: 'Home: 189 commands, 13 chapters, 8 playbooks', ar: 'الرئيسية: 189 أمرًا و13 فصلًا و8 مسارات' },
    alt: {
      en: 'Windows Engineer Field Manual home page: a filter box, risk and shell filters, the 13 chapters in the sidebar, a sample elevated PowerShell window, counts of 13 chapters, 70 sections, 189 command cards and 8 playbooks, and the Read-only, Changes system, Danger and Admin legend.',
      ar: 'الصفحة الرئيسية لـ Windows Engineer Field Manual: مربع تصفية وفلاتر الخطورة والصدفة، والفصول الثلاثة عشر في الشريط الجانبي، ونافذة PowerShell مرفوعة الصلاحيات كمثال، وأعداد 13 فصلًا و70 قسمًا و189 بطاقة و8 مسارات، ومفتاح الوسوم: للقراءة فقط ويغيّر النظام وخطر ومسؤول.',
    },
  },
  {
    id: 'windows-card' as const,
    wide: true,
    caption: { en: 'Command cards: risk tag, what it does, pro move', ar: 'بطاقات الأوامر: وسم الخطورة وما يفعله ونصيحة محترف' },
    alt: {
      en: 'Chapter 02, Reliability and Crash Forensics: cards for crash triage, hardware-reported errors and "Who restarted my PC?", each with the command, a Copy button, Read-only and Core 22 tags, a "What it does" line and a "Pro move" line.',
      ar: 'الفصل 02، الموثوقية وتحليل الأعطال: بطاقات لفرز الأعطال وأخطاء العتاد و«من أعاد تشغيل جهازي؟»، كل منها مع الأمر وزر نسخ ووسمَي للقراءة فقط وCore 22 وسطر «ما يفعله» وسطر «نصيحة محترف».',
    },
  },
  {
    id: 'windows-playbook' as const,
    caption: { en: 'Start from a symptom', ar: 'ابدأ من العَرَض' },
    alt: {
      en: 'Eight symptom playbooks as cards, with "Blue screens or random reboots" open to show its ordered steps through the cards, starting with crash triage.',
      ar: 'ثمانية مسارات حسب العَرَض على شكل بطاقات، ومسار «شاشات زرقاء أو إعادة تشغيل عشوائية» مفتوح ليُظهر خطواته المرتّبة عبر البطاقات، تبدأ بفرز الأعطال.',
    },
  },
  {
    id: 'windows-palette' as const,
    caption: { en: 'Ctrl K: jump to a card or an event ID', ar: 'Ctrl K: انتقل إلى بطاقة أو رقم حدث' },
    alt: {
      en: 'The command palette with "4625" typed: it finds the event ID entry for logon success and failure, and the card "Failed and successful logons".',
      ar: 'لوحة الأوامر وقد كُتب فيها «4625»: تجد مدخل رقم الحدث لنجاح الدخول وفشله، وبطاقة «عمليات الدخول الناجحة والفاشلة».',
    },
  },
  {
    id: 'windows-mobile' as const,
    caption: { en: 'On a phone, in dark and light', ar: 'على الهاتف، داكنًا وفاتحًا' },
    alt: {
      en: 'Two phone screens side by side: the dark home page with the three start buttons, and a light-theme command card with the code block, tags and notes.',
      ar: 'شاشتا هاتف جنبًا إلى جنب: الصفحة الرئيسية الداكنة مع أزرار البدء الثلاثة، وبطاقة أوامر بالسمة الفاتحة مع كتلة الشيفرة والوسوم والملاحظات.',
    },
  },
] satisfies readonly Screen[];

/* ── Prompt Engine, the live app (src/assets/prompt) ───────────────────── */

export const promptScreens = [
  {
    id: 'prompt-crawl' as const,
    wide: true,
    caption: { en: 'The crawler reading the Rules section', ar: 'الزاحف يقرأ قسم القواعد' },
    alt: {
      en: 'Prompt Engine crawl view: section clusters around a crawler, flagged words labelled vague, claim or missing, with a crawl log, section bars, a coverage radar and a live spec score of 36 below.',
      ar: 'عرض القراءة في Prompt Engine: مجموعات الأقسام حول الزاحف، وكلمات معلَّمة بأنها غامضة أو ادعاء أو ناقصة، مع سجل القراءة وأشرطة الأقسام ورادار التغطية ودرجة مباشرة قدرها 36 في الأسفل.',
    },
  },
  {
    id: 'prompt-paste' as const,
    caption: { en: 'Paste a prompt', ar: 'الصق أمرًا' },
    alt: {
      en: 'The start screen: "Paste a prompt. Watch it get read." with the example prompt loaded and chips showing 5 of 7 sections found.',
      ar: 'شاشة البداية: «الصق أمرًا. شاهده يُقرأ.» مع تحميل المثال وشارات تُظهر العثور على 5 من 7 أقسام.',
    },
  },
  {
    id: 'prompt-report' as const,
    caption: { en: 'Report: score 57 and ranked fixes', ar: 'التقرير: درجة 57 وإصلاحات مرتّبة' },
    alt: {
      en: 'The report: spec score 57, needs work, a bar per section, and the first recommendations, each with its rule ID, what to do and the points it adds.',
      ar: 'التقرير: درجة 57 وتحتاج عملًا، شريط لكل قسم، وأولى التوصيات، كل منها مع معرّف القاعدة وما يجب فعله والنقاط التي يضيفها.',
    },
  },
  {
    id: 'prompt-flow' as const,
    caption: { en: 'User flow page', ar: 'صفحة مسار المستخدم' },
    alt: {
      en: 'The user flow page: the steps from launch to a finished prompt at a glance, then each step with what you do and what the app does.',
      ar: 'صفحة مسار المستخدم: الخطوات من التشغيل إلى أمر جاهز بنظرة واحدة، ثم كل خطوة مع ما تفعله أنت وما يفعله التطبيق.',
    },
  },
] satisfies readonly Screen[];

/* ── Resume Studio on a fictional sample resume (src/assets/studio) ─────── */

export const studioScreens = [
  {
    id: 'studio-compare' as const,
    wide: true,
    caption: { en: 'Stage 4: marked and clean PDFs side by side', ar: 'المرحلة 4: ملفّا PDF المُعلَّم والنظيف جنبًا إلى جنب' },
    alt: {
      en: 'Resume Studio, Stage 4 compare view: a summary of 5 new lines, 4 rewritten, 3 keywords added and 5 estimates to verify, above the marked PDF with coloured changes and the clean PDF ready to send.',
      ar: 'Resume Studio، عرض المقارنة في المرحلة 4: ملخّص بـ 5 أسطر جديدة و4 معاد صياغتها و3 كلمات مفتاحية مضافة و5 تقديرات للتحقّق، فوق ملف PDF المُعلَّم بالألوان والملف النظيف الجاهز للإرسال.',
    },
  },
  {
    id: 'studio-home' as const,
    wide: true,
    caption: { en: 'Home: the four-stage pipeline, all done', ar: 'الرئيسية: المراحل الأربع مكتملة' },
    alt: {
      en: 'Resume Studio home: "Make your resume readable to every ATS", with four coloured stage cards (ATS Diagnostic, Keyword Scan, XYZ Rewrite, LaTeX & PDF), each marked Done.',
      ar: 'الصفحة الرئيسية لـ Resume Studio: «اجعل سيرتك مقروءة لكل نظام ATS»، مع أربع بطاقات ملوّنة للمراحل (تشخيص ATS ومسح الكلمات وإعادة صياغة XYZ وLaTeX وPDF)، وكلها مكتملة.',
    },
  },
  {
    id: 'studio-parse' as const,
    caption: { en: 'Parse check: instant, no AI', ar: 'فحص القراءة: فوري ودون ذكاء اصطناعي' },
    alt: {
      en: 'Parse check: 7 of 10 checks passed, with OK, WARN and FAIL rows for text layer, contact details, section headings, dates, quantified lines and buzzwords.',
      ar: 'فحص القراءة: 7 من 10 فحوصات ناجحة، مع صفوف OK وWARN وFAIL لطبقة النص وبيانات التواصل وعناوين الأقسام والتواريخ والأسطر المقيسة والكلمات الرنّانة.',
    },
  },
  {
    id: 'studio-keywords' as const,
    caption: { en: 'Stage 2: recruiter keyword scan', ar: 'المرحلة 2: مسح كلمات المجنِّدين' },
    alt: {
      en: 'Keyword scan for a SOC Analyst role: a ranked table of the top keywords, each marked as missing, buried or present in the resume.',
      ar: 'مسح الكلمات المفتاحية لدور محلّل SOC: جدول مرتّب لأهم الكلمات، وكل منها معلّم كناقص أو مدفون أو موجود في السيرة.',
    },
  },
  {
    id: 'studio-xyz' as const,
    caption: { en: 'Stage 3: XYZ bullets with [estimate] markers', ar: 'المرحلة 3: نقاط XYZ مع علامات [estimate]' },
    alt: {
      en: 'XYZ Bullet Rewriter: experience bullets rewritten as result, metric and method, with highlighted "estimate, verify before sending" markers where a number is missing.',
      ar: 'معيد صياغة النقاط بصيغة XYZ: نقاط الخبرة مكتوبة كنتيجة ومقياس وطريقة، مع علامات «estimate، تحقّق قبل الإرسال» مظلّلة حيث ينقص الرقم.',
    },
  },
] satisfies readonly Screen[];

/* ── Real screenshots of an ASSAS scan (src/assets/assas) ──────────────── */

export const assasScreens = [
  {
    id: 'assas-cover' as const,
    wide: true,
    caption: { en: 'The verdict, with the code drawn as a web', ar: 'الحكم، مع رسم الشيفرة كشبكة' },
    alt: {
      en: 'ASSAS report on the HeyfouadKit repository: passes the release gate with grade A, 91.3 out of 100, and 0 critical, 0 high, 3 medium, 8 low and 7 info findings. The code graph is drawn as a web with the crawler at its centre.',
      ar: 'تقرير ASSAS لمستودع HeyfouadKit: يجتاز بوّابة الإطلاق بالدرجة A، بنتيجة 91.3 من 100، مع 0 حرجة و0 عالية و3 متوسطة و8 منخفضة و7 معلوماتية. رسم الشيفرة على شكل شبكة والزاحف في وسطها.',
    },
  },
  {
    id: 'assas-crawler' as const,
    wide: true,
    caption: { en: 'The crawler on an attack path (demo app with planted bugs)', ar: 'الزاحف على مسار هجوم (تطبيق تجريبي بثغرات مزروعة)' },
    alt: {
      en: 'The crawler follows request data through main.py and catalog.py to db.py, where it reaches the database query. A list on the left shows the attack paths found.',
      ar: 'الزاحف يتتبّع بيانات الطلب عبر main.py وcatalog.py حتى db.py، حيث تصل إلى استعلام قاعدة البيانات. وقائمة على اليسار تعرض مسارات الهجوم المكتشفة.',
    },
  },
  {
    id: 'assas-incidents' as const,
    caption: { en: 'Incidents, with the path as proof', ar: 'الحوادث، مع المسار كدليل' },
    alt: {
      en: 'The Incidents section for the demo app: five attack paths, the first being database theft through an injectable query, with its response time, MITRE ATT&CK techniques and each step of the path.',
      ar: 'قسم الحوادث للتطبيق التجريبي: خمسة مسارات هجوم، أولها سرقة قاعدة البيانات عبر استعلام قابل للحقن، مع زمن الاستجابة وتقنيات MITRE ATT&CK وكل خطوة من المسار.',
    },
  },
  {
    id: 'assas-playbook' as const,
    caption: { en: 'Response playbook for each incident', ar: 'دليل استجابة لكل حادث' },
    alt: {
      en: 'The Playbook tab of the incident: steps to contain, eradicate and recover, each with the team that owns it.',
      ar: 'تبويب دليل الاستجابة للحادث: خطوات الاحتواء والإزالة والاستعادة، ولكل خطوة الفريق المسؤول عنها.',
    },
  },
  {
    id: 'assas-detections' as const,
    caption: { en: 'Detection rules ready for Elastic', ar: 'قواعد كشف جاهزة لـ Elastic' },
    alt: {
      en: 'The Detections tab: an EQL rule for SQL injection attempts on the /search route and a threshold rule for bursts of server errors.',
      ar: 'تبويب قواعد الكشف: قاعدة EQL لمحاولات حقن SQL على المسار /search، وقاعدة عتبة لموجات أخطاء الخادم.',
    },
  },
] satisfies readonly Screen[];
