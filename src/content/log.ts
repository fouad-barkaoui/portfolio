import { l, projects, type L, type Project } from './content';

/**
 * The learning log: one entry per project, with what it is built with.
 * To add one, copy a block to the END of the list and change it; the ruler,
 * the numbering and the count follow by themselves. Keep the dates in order.
 *
 * date     '2026-11' for a month, or '2026-11-04' for an exact day.
 * project  the id of a case study in content.ts: name, status, technologies
 *          and live link all come from there, so they are written only once.
 * For something without a case study, give `name`, `tech` and `url` instead.
 * In a line, `backticks` make a code chip and [text](https://…) makes a link.
 */
interface LogItem {
  date: string;
  project?: Project['id'];
  name?: L;
  tech?: readonly string[];
  url?: string;
  status?: Project['status'];
  lines: readonly L[];
}

export interface LogEntry {
  date: string;
  project?: Project['id'];
  name: L;
  tech: readonly string[];
  url?: string;
  status: Project['status'];
  lines: readonly L[];
}

const items: readonly LogItem[] = [
  {
    date: '2026-09',
    project: 'sentinel',
    lines: [
      l('A SOC lab you can wire up in 3D: rack, cables, VLANs and a console on every device.', 'مختبر SOC توصّله بنفسك في ثلاثة أبعاد: خزانة وكابلات وVLAN وطرفية على كل جهاز.'),
      l('One HTML file with `Three.js` built in, plus a ten-phase Blue Team roadmap.', 'ملف HTML واحد مدمج فيه `Three.js`، مع خارطة طريق للفريق الأزرق من عشر مراحل.'),
    ],
  },
  {
    date: '2026-09',
    project: 'kanz',
    lines: [
      l('A private workspace for notes, tasks, articles and courses, under one top bar.', 'مساحة عمل خاصة للملاحظات والمهام والمقالات والدورات، تحت شريط علوي واحد.'),
      l('Works offline first, then syncs through `Supabase`, with row-level security on every table.', 'يعمل دون اتصال أولًا ثم يتزامن عبر `Supabase`، مع أمان على مستوى الصفوف في كل جدول.'),
    ],
  },
  {
    date: '2026-09',
    project: 'studio',
    lines: [
      l('An offline resume optimizer: the resume never leaves the computer.', 'محسّن سير ذاتية يعمل دون اتصال: السيرة لا تغادر الحاسوب أبدًا.'),
      l('A local `llama3.2` model runs through `Ollama`, and `pdflatex` builds the final PDF.', 'نموذج `llama3.2` محلي يعمل عبر `Ollama`، و`pdflatex` ينتج ملف PDF النهائي.'),
    ],
  },
  {
    date: '2026-09',
    project: 'assas',
    lines: [
      l('A scanner that reads a whole codebase for threats, bugs and broken security rules.', 'ماسح يقرأ قاعدة الشيفرة كاملة بحثًا عن التهديدات والأخطاء ومخالفات قواعد الأمان.'),
      l('Static analysis and dependency scanning in `Python`, with `Firecrawl` watching live targets.', 'تحليل ثابت وفحص للاعتماديات بـ `Python`، مع `Firecrawl` لمراقبة الأهداف الحيّة.'),
      l('New: a crawler that traces attack paths, and incidents with playbooks and rules for `Elastic` and `Sigma`.', 'جديد: زاحف يتتبّع مسارات الهجوم، وحوادث مع أدلة استجابة وقواعد لـ `Elastic` و`Sigma`.'),
    ],
  },
  {
    date: '2026-10',
    name: l('This portfolio', 'هذا الموقع'),
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Lenis', 'GitHub', 'Vercel', 'Claude Code'],
    status: 'live',
    lines: [
      l('The site you are on, in English and Arabic, prerendered so it reads before any script runs.', 'الموقع الذي تتصفّحه، بالإنجليزية والعربية، ومجهّز مسبقًا ليُقرأ قبل تشغيل أي سكربت.'),
      l('A strict `Content-Security-Policy`: inline scripts only run if their `sha256` hash is on the list.', 'سياسة `Content-Security-Policy` صارمة: لا يعمل أي سكربت مضمّن إلا إذا كانت بصمته `sha256` في القائمة.'),
    ],
  },
  {
    date: '2026-10',
    project: 'prompt',
    lines: [
      l('Reviews AI prompts the way code gets reviewed, entirely in the browser.', 'يراجع أوامر الذكاء الاصطناعي كما تُراجَع الشيفرة، داخل المتصفح بالكامل.'),
      l('11 quality rules and 26 security rules, mapped to the `OWASP Top 10` for LLM applications.', '11 قاعدة جودة و26 قاعدة أمنية، مربوطة بقائمة `OWASP Top 10` لتطبيقات النماذج اللغوية.'),
    ],
  },
  {
    date: '2026-11',
    project: 'windows',
    lines: [
      l('189 Windows commands in 13 chapters, each tagged by how risky it is to run.', '189 أمر ويندوز في 13 فصلًا، وكل أمر يحمل وسمًا يبيّن خطورة تشغيله.'),
      l('A plain static site; a `Python` script builds the 52-page PDF from the same data file.', 'موقع ثابت بسيط، وسكربت `Python` يبني ملف PDF من 52 صفحة من ملف البيانات نفسه.'),
    ],
  },
  {
    date: '2026-11',
    project: 'events',
    lines: [
      l('298 Windows event codes in 20 families, each with a triage priority and collection advice.', '298 رمز حدث في ويندوز ضمن 20 عائلة، لكل منها أولوية فرز ونصيحة للجمع.'),
      l('Every event comes with a `KQL` query ready to paste into Kibana.', 'مع كل حدث استعلام `KQL` جاهز للصق في Kibana.'),
    ],
  },
  {
    date: '2026-12',
    project: 'casefile',
    lines: [
      l('Reads an alert export from any tool, joins related alerts into incidents and scores each with its reasons.', 'يقرأ تنبيهات مُصدَّرة من أي أداة، ويجمع المترابط منها في حوادث، ويقيّم كلًّا منها مع أسبابه.'),
      l('39 detections mapped to `MITRE ATT&CK`, with `ES|QL` to prove each step and a case opened in Elastic.', '39 كشفًا مربوطًا بإطار `MITRE ATT&CK`، مع `ES|QL` لإثبات كل خطوة وحالة تُفتح في Elastic.'),
      l('Response playbooks: a person approves each action, and it is sent through a signed webhook.', 'أدلة استجابة: يوافق شخص على كل إجراء، ثم يُرسَل عبر webhook موقَّع.'),
      l('New: forensics on raw event logs and registry hives, a filled-in shift handover form, and files up to 2 GB.', 'جديد: تحليل جنائي لسجلات الأحداث وملفات الريجستري الخام، واستمارة تسليم مناوبة مملوءة، وملفات حتى 2 غيغابايت.'),
    ],
  },
];

export const log: readonly LogEntry[] = items.map((it) => {
  const p = projects.find((x) => x.id === it.project);
  return {
    date: it.date,
    project: it.project,
    name: it.name ?? l(p?.name ?? '', p?.name ?? ''),
    tech: it.tech ?? p?.tags ?? [],
    url: it.url ?? p?.url,
    status: it.status ?? p?.status ?? 'dev',
    lines: it.lines,
  };
});
