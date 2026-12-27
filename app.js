/* Al-Hikmah web app: the whole Al Hikmah iPhone app (home-v2) for any phone's browser.
   Opened in a browser tab it shows how to install it; opened from the Home Screen it is the app.
   Guest (Home, Donate, More), Parent and Student (Home, Assignments, Settings), splash, liquid
   light/dark switch, light and dark themes, English and Arabic, Give feedback. */
'use strict';

const CFG = window.AH_CONFIG || {};
const VERSION = CFG.version || '2.0';
const SITE = 'https://www.alhikmahinstitute.org/';
const LINKS = {
  creditCard: 'https://payments.madinaapps.com/AHI/all',
  buildingACH: SITE + 'donation-ach/',
  monthly313: SITE + '313-monthly-supporters-al-hikmah/',
  zelle: 'Zelle@alhikmahinstitute.org',
  registration: 'https://forms.gle/mPAzwPmR2fmgYFeF6',
  calendarPDF: SITE + 'wp-content/uploads/2026/07/Al-Hikmah-Institute-Calendar-2026-27.pdf',
  register: 'https://membersv3.madinaapps.com/clients/AHI/login',
  email: 'info@alhikmahinstitute.org',
  phone: '(516) 604-8476',
  tel: 'tel:+15166048476',
  facebook: 'https://www.facebook.com/alhikmahinstituteofficial',
  instagram: 'https://www.instagram.com/alhikmahinstitute/',
  youtube: 'https://www.youtube.com/channel/UCNyCs3I4LRXRFJC-Wvdahrg',
  whatsapp: 'https://whatsapp.com/channel/0029VbCqaKXCMY0JXBrV6o1n',
};
const ls = {
  get: (k, d = null) => { const v = localStorage.getItem(k); return v === null ? d : v; },
  set: (k, v) => localStorage.setItem(k, v),
  json: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  put: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
};
const root = document.documentElement;
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- language: English, or Arabic (right to left) ---------- */
let AR = {};
const SUPP = { // Arabic for words only the web app uses (the rest come from the iPhone app's Arabic file)
  'Institute & Settings': 'المعهد والإعدادات', 'More': 'المزيد', 'See all': 'عرض الكل', 'Support us': 'ادعمنا',
  'New building': 'المبنى الجديد', 'Faculty': 'الهيئة التدريسية',
  'Light': 'فاتح', 'Dark': 'داكن', 'Soft white': 'أبيض ناعم', 'Cream': 'كريمي', 'White': 'أبيض', 'Light theme': 'المظهر الفاتح',
  'A gentle off-white page with white cards.': 'صفحة بيضاء هادئة مع بطاقات بيضاء.', 'A warm cream page, like paper.': 'صفحة كريمية دافئة مثل الورق.',
  'Bright white with grey cards.': 'أبيض ساطع مع بطاقات رمادية.', 'Add to Home Screen': 'أضف إلى الشاشة الرئيسية',
  'Use phone setting': 'استخدم إعداد الهاتف', 'Back': 'رجوع', 'Call us': 'اتصل بنا', 'Email us': 'راسلنا',
  'Follow us': 'تابعنا', 'WhatsApp channel': 'قناة واتساب', 'Announcements from Al Hikmah': 'إعلانات من الحكمة',
  'Include app version and phone model': 'تضمين إصدار التطبيق وطراز الهاتف',
  'Zelle email copied': 'تم نسخ بريد Zelle', 'No connection. Showing the last saved copy.': 'لا يوجد اتصال. يُعرض آخر نسخة محفوظة.',
  'Add Al Hikmah to your Home Screen': 'أضف تطبيق الحكمة إلى شاشتك الرئيسية',
  'Use it in the browser instead': 'استخدمه في المتصفح بدلاً من ذلك', 'Install': 'تثبيت',
  'Website last checked %@.': 'آخر تحقق من الموقع %@.',
  "Light and dark mode follow your phone until you use the switch. Light theme is used when the app is light, Dark theme when it's dark.":
    'يتبع الوضع الفاتح والداكن هاتفك حتى تستخدم المفتاح. يُستخدم المظهر الفاتح عندما يكون التطبيق فاتحاً، والمظهر الداكن عندما يكون داكناً.',
  'Event reminders and live stream alerts are in the iPhone app only.': 'تذكيرات الفعاليات وتنبيهات البث المباشر في تطبيق الآيفون فقط.',
  'Used whenever the app is in light mode. Dark mode uses Dark theme.': 'يُستخدم عندما يكون التطبيق في الوضع الفاتح. الوضع الداكن يستخدم المظهر الداكن.',
  'Used whenever the app is in dark mode.': 'يُستخدم عندما يكون التطبيق في الوضع الداكن.',
  "The app is dark right now. Your choice shows when it's light.": 'التطبيق داكن الآن. سيظهر اختيارك عندما يكون فاتحاً.',
  "The app is light right now. Your choice shows when it's dark.": 'التطبيق فاتح الآن. سيظهر اختيارك عندما يكون داكناً.',
  'Hours': 'الساعات', 'Give feedback sends an idea or a problem straight to the app team.': 'إرسال الملاحظات يوصل فكرة أو مشكلة مباشرة إلى فريق التطبيق.',
  'The whole app, now on the web': 'التطبيق كاملاً، الآن على الويب',
  'Parent and Student homes, Settings, Give feedback, Arabic, and the opening animation.': 'صفحتا ولي الأمر والطالب، الإعدادات، إرسال الملاحظات، العربية، والحركة الافتتاحية.',
  'First web version': 'أول نسخة ويب', 'Home, Donate and More, with the website pages inside the app.': 'الرئيسية والتبرع والمزيد، مع صفحات الموقع داخل التطبيق.',
  'Mission & Vision, Faculty': 'الرسالة والرؤية، الهيئة التدريسية', 'Community Events and the Sisterhood': 'فعاليات المجتمع والأخوات',
  'Programs, curriculum, tuition, registration': 'البرامج، المنهج، الرسوم، التسجيل', 'Mode, appearance, language, feedback': 'الوضع، المظهر، اللغة، الملاحظات',
  'Address, phone and email': 'العنوان والهاتف والبريد', 'Member sign-in and registration': 'دخول الأعضاء والتسجيل',
  'The Al-Hikmah Islamic School': 'مدرسة الحكمة الإسلامية', 'Articles from our writing blog': 'مقالات من مدونتنا', 'Ask our scholars (Q&A and ifta)': 'اسأل علماءنا (سؤال وجواب وإفتاء)',
};
function t(s) { return (root.lang === 'ar' && (AR[s] || SUPP[s])) || s; }
function tf(s, ...args) { let i = 0; return t(s).replace(/%(\d+\$)?(@|lld)/g, () => args[i++] ?? ''); }
async function loadArabic() {
  if (root.lang !== 'ar' || Object.keys(AR).length) return;
  try { AR = await (await fetch('i18n/ar.json')).json(); } catch { AR = {}; }
}

/* ---------- outline icons (like the app's SF Symbols) ---------- */
const ICONS = {
  house: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/>',
  heart: '<path d="M12 20s-7.5-4.6-9.3-9.2C1.4 7.4 3.6 4 7 4c2 0 3.4 1.1 5 3 1.6-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8C19.5 15.4 12 20 12 20z"/>',
  ellipsis: '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
  chev: '<path d="m9 5 7 7-7 7"/>', back: '<path d="m15 5-7 7 7 7"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  building: '<path d="M4 21V5l8-2v18M12 8h8v13M2 21h20M7 8h2M7 12h2M7 16h2M15 12h2M15 16h2"/>',
  card: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6 15h4"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 5a3 3 0 0 1 0 6M18 14c2 .7 3 2.8 3 6"/>',
  school: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',
  books: '<path d="M4 4h4v16H4zM10 4h4v16h-4z"/><path d="m16 5 3.5-1 3 15.5-3.5 1z"/>',
  pencil: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  question: '<path d="M4 5h16v11H9l-5 4z"/><path d="M10 9a2 2 0 1 1 2.5 1.9c-.4.2-.5.5-.5 1.1M12 14v.1"/>',
  envelope: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  personplus: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6.5 6.5-6.5S15.5 16.4 15.5 20M19 8v6M16 11h6"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  share: '<path d="M12 15V3M8 7l4-4 4 4"/><path d="M6 10H5v11h14V10h-1"/>',
  plussq: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  down: '<path d="M12 4v15M6 13l6 6 6-6"/>',
  dots3: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  play: '<rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>',
  camera: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7v.1"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  book: '<path d="M3 5c3-1 6-1 9 1v14c-3-2-6-2-9-1zM21 5c-3-1-6-1-9 1v14c3-2 6-2 9-1z"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.1M4 12h.1M4 18h.1"/>',
  dollar: '<circle cx="12" cy="12" r="9"/><path d="M15 9c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .9-3 2.2 0 3 6 1.6 6 4.6 0 1.3-1.3 2.2-3 2.2-1.4 0-2.6-.6-3-1.6M12 6v1.5M12 16.5V18"/>',
  form: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  family: '<circle cx="8" cy="6" r="2.5"/><circle cx="16" cy="6" r="2.5"/><path d="M5 21v-7l-1-3h8l-1 3v7M13 21v-6l-1-4h8l-1 4v6"/>',
  grad: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5"/>',
  megaphone: '<path d="M3 10v4h3l7 4V6L6 10z"/><path d="M17 9a4 4 0 0 1 0 6M19.5 6.5a8 8 0 0 1 0 11"/>',
  tray: '<path d="M3 13h5l1 3h6l1-3h5"/><path d="M5 5h14l2 8v6H3v-6z"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  chart: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  check: '<path d="m5 12 5 5 9-10"/>', checkc: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  sparkles: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  halfcircle: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
  person2: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14c3 0 5 2.2 5 5"/>',
  warn: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.1"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>', hourglass: '<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M10 2h4"/>', app: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v6M9 11l3 3 3-3"/>',
  desktop: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
};
const icon = (name, cls = '') => `<span class="ico ${cls}" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[name] || ''}</svg></span>`;
const chev = () => icon('chev', 'chev');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeURL = (u) => { try { const x = new URL(u, location.href); return ['https:', 'http:', 'mailto:', 'tel:'].includes(x.protocol) ? x.href : '#'; } catch { return '#'; } };
const ext = (u) => `href="${esc(safeURL(u))}" target="_blank" rel="noopener"`;
const T = (s) => esc(t(s));
const $view = document.getElementById('view');
function haptic() { if (navigator.vibrate) navigator.vibrate(8); }
function toast(msg) { const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg; document.body.append(el); setTimeout(() => el.remove(), 2300); }
const dateLocale = () => (root.lang === 'ar' ? 'ar-u-nu-latn' : 'en-US');

/* ---------- NEW pills: shown on the first open after the update that added the thing ---------- */
const sessionId = sessionStorage.getItem('sid') || String(Date.now());
sessionStorage.setItem('sid', sessionId);
const freshInstall = !ls.get('installed');
if (freshInstall) ls.set('installed', VERSION);
function NEW(id) {
  const key = 'new.' + id, seen = ls.get(key);
  if (!seen) { ls.set(key, freshInstall ? 'install' : sessionId); return freshInstall ? '' : `<span class="new">${T('NEW')}</span>`; }
  return seen === sessionId ? `<span class="new">${T('NEW')}</span>` : '';
}

/* ---------- data from the institute's website (copied every 6 hours into data/site.json) ---------- */
let DATA = ls.json('site', null);
let offline = false;
async function loadData() {
  try {
    const r = await fetch('data/site.json', { cache: 'no-cache' });
    if (!r.ok) throw new Error(r.status);
    DATA = await r.json();
    ls.put('site', DATA);
    offline = false;
  } catch { offline = true; }
  if (!splashRunning) render({ quiet: true });
}

/* ---------- Islamic date: Central Hilal Committee; Parent and Student change it at sunset ---------- */
const dayNum = (d) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
function ummAlQura(d) {
  try {
    const loc = root.lang === 'ar' ? 'ar-u-ca-islamic-umalqura-nu-latn' : 'en-u-ca-islamic-umalqura';
    return new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'long', year: 'numeric' }).format(d).replace(/\s*AH$/, '');
  } catch { return ''; }
}
// Sunset for Bethpage, NY (sunrise equation), so Parent and Student roll the date at Maghrib.
function sunset(date) {
  const lat = 40.744, lng = -73.482, rad = Math.PI / 180;
  const noon = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
  const n = Math.round(noon.getTime() / 864e5 + 2440587.5 - 2451545 + 0.0008);
  const Js = n - lng / 360, M = (357.5291 + 0.98560028 * Js) % 360;
  const C = 1.9148 * Math.sin(M * rad) + 0.02 * Math.sin(2 * M * rad) + 0.0003 * Math.sin(3 * M * rad);
  const L = (M + C + 180 + 102.9372) % 360;
  const Jt = 2451545 + Js + 0.0053 * Math.sin(M * rad) - 0.0069 * Math.sin(2 * L * rad);
  const dec = Math.asin(Math.sin(L * rad) * Math.sin(23.44 * rad));
  const w = Math.acos((Math.sin(-0.833 * rad) - Math.sin(lat * rad) * Math.sin(dec)) / (Math.cos(lat * rad) * Math.cos(dec))) / rad;
  return new Date((Jt + w / 360 - 2440587.5) * 864e5);
}
const HIJRI_AR = { Muharram: 'محرم', Safar: 'صفر', 'Rabi al-Awwal': 'ربيع الأول', 'Rabi ul Awwal': 'ربيع الأول', 'Rabi al-Thani': 'ربيع الآخر', 'Rabi ul Aakhir': 'ربيع الآخر',
  'Jumada al-Ula': 'جمادى الأولى', 'Jumada al-Akhirah': 'جمادى الآخرة', Rajab: 'رجب', Shaban: 'شعبان', "Sha'ban": 'شعبان', Ramadan: 'رمضان', Shawwal: 'شوال',
  "Dhul Qa'dah": 'ذو القعدة', 'Dhul Qadah': 'ذو القعدة', 'Dhul Hijjah': 'ذو الحجة' };
function hijri(atSunset = false) {
  const now = new Date();
  let d = now;
  if (atSunset) { try { if (now > sunset(now)) d = new Date(now.getTime() + 864e5); } catch { /* keep today */ } }
  const s = ls.json('hijriStart', null);
  if (s) {
    const day = dayNum(d) - s.start + 1;
    if (day >= 1 && day <= 30) return `${day} ${root.lang === 'ar' ? (HIJRI_AR[s.month] || s.month) : s.month} ${s.year}`;
  }
  return ummAlQura(d);
}
async function refreshHijri() {
  try {
    const h = await (await fetch('https://hilalcommittee.org/', { cache: 'no-cache' })).text();
    const m = h.match(/class="IDate"[^>]*>\s*(\d{1,2})\s+([^<\d]+?)\s+(\d{4})\s*</);
    if (!m) return;
    ls.put('hijriStart', { start: dayNum(new Date()) - parseInt(m[1], 10) + 1, month: m[2].trim(), year: m[3] });
    document.querySelectorAll('[data-hijri]').forEach((el) => { el.textContent = hijri(el.dataset.hijri === 'sunset'); });
  } catch { /* offline: saved start or Umm al-Qura */ }
}
const gregorian = (opts) => new Date().toLocaleDateString(dateLocale(), opts);

/* ---------- mode: Guest, Parent or Student (switch in Settings, like the test build) ---------- */
const role = () => (['guest', 'parent', 'student'].includes(ls.get('role')) ? ls.get('role') : 'guest');

/* ---------- menu (the app's More tab) ---------- */
const MENU = [
  { id: 'about', title: 'About us', icon: 'info', detail: 'Mission & Vision, Faculty', children: [
    { id: 'mission', title: 'Mission & Vision', icon: 'globe', detail: 'Why Al-Hikmah exists', page: 'mission' },
    { id: 'faculty', title: 'Faculty', icon: 'people', detail: 'Our teachers and their biographies', route: '#/faculty' } ] },
  { id: 'events', title: 'Events', icon: 'calendar', detail: 'Community Events and the Sisterhood', children: [
    { id: 'community', title: 'Community Events', icon: 'people', detail: 'Gatherings for the whole community', page: 'community-events' },
    { id: 'sisterhood', title: 'Al-Hikmah Sisterhood', icon: 'heart', detail: 'Programs for the sisters', page: 'al-hikmah-sisterhood' } ] },
  { id: 'school', title: 'Islamic School', icon: 'school', detail: 'The Al-Hikmah Islamic School', page: 'islamic-school' },
  { id: 'seminary', title: 'Seminary', icon: 'books', detail: 'Programs, curriculum, tuition, registration', children: [
    { id: 'program', title: 'About the Program', icon: 'book', detail: 'The Alimiyyah seminary', page: 'about-the-program' },
    { id: 'curriculum', title: 'Curriculum', icon: 'list', detail: 'What is studied each year', page: 'curriculum' },
    { id: 'tuition', title: 'Tuition & Aids', icon: 'dollar', detail: 'Fees and help with paying', page: 'tuition-aids' },
    { id: 'registration', title: 'Registration', icon: 'form', detail: 'Form for new students', url: LINKS.registration },
    { id: 'calendar', title: 'Academic Calendar', icon: 'calendar', detail: '2026-27 academic calendar (PDF)', url: LINKS.calendarPDF },
    { id: 'seminary-faculty', title: 'Faculty', icon: 'people', detail: 'Our teachers and their biographies', route: '#/faculty' },
    { id: 'intensive', title: 'The Hikmah Intensive', icon: 'bolt', detail: 'One full-time year of Arabic and Islamic studies', page: 'the-hikmah-intensive' },
    { id: 'furqan', title: 'The Furq\u0101n Program', icon: 'book', detail: "After-school Qur'an for high schoolers", page: 'the-furqan-program' },
    { id: 'summer', title: 'Summer Intensive', icon: 'sun', detail: 'Our summer program', page: 'summer-intensive' },
    { id: 'saturday', title: 'Saturday Class', icon: 'calendar', detail: 'Adult Saturday classes', page: 'saturday-class' } ] },
  { id: 'blog', title: 'Writing Blog', icon: 'pencil', detail: 'Articles from our writing blog', page: 'writing-blog' },
  { id: 'ask', title: 'Ask a Question', icon: 'question', detail: 'Ask our scholars (Q&A and ifta)', page: 'q-a-ifta' },
  { id: 'contact', title: 'Contact us', icon: 'envelope', detail: 'Address, phone and email', route: '#/contact' },
  { id: 'register', title: 'Register', icon: 'personplus', detail: 'Member sign-in and registration', url: LINKS.register },
  { id: 'settings', title: 'Settings', icon: 'gear', detail: 'Mode, appearance, language, feedback', route: '#/settings' },
];
const hrefFor = (e) => (e.children ? `href="#/more/${e.id}"` : e.page ? `href="#/page/${e.page}"` : e.route ? `href="${e.route}"` : ext(e.url));

/* ---------- shared pieces ---------- */
function topbar(backHref, label) {
  return `<div class="topbar"><a class="back" href="${backHref}">${icon('back')}<span>${T(label || 'Back')}</span></a></div>`;
}
function navTitle(title, backHref, right = '') {
  return `<div class="navtitle">${backHref ? `<a class="iconbtn" href="${backHref}" aria-label="${T('Back')}">${icon('back', 'chev')}</a>` : '<span></span>'}<h1>${T(title)}</h1>${right || '<span></span>'}</div>`;
}
function empty(sym, title, text, extra = '') {
  return `<div class="empty">${icon(sym)}<h2>${T(title)}</h2><p>${T(text)}</p>${extra}</div>`;
}
const money = (n) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

/* ---------- Guest: Home (v2) ---------- */
function guestHome() {
  const programs = DATA?.programs || [];
  const faculty = DATA?.faculty || [];
  const b = DATA?.building || { raised: 425000, goal: 815000 };
  const pct = Math.round((b.raised / b.goal) * 100);
  const first = programs[0];
  const hold = splashRunning ? ' hold' : '';
  return `
  <header class="home-head">
    <img class="home-logo logo-light${hold}" src="img/logo-wide.png" alt="Al-Hikmah Institute">
    <img class="home-logo logo-dark${hold}" src="img/logo-wide-dark.png" alt="Al-Hikmah Institute">
    <div class="dates-line"><span data-hijri="midnight">${esc(hijri())}</span>&nbsp; · &nbsp;${esc(gregorian({ month: 'long', day: 'numeric', year: 'numeric' }))}</div>
  </header>
  ${first ? `
  <section class="flyers" aria-label="${T('Programs')}">
    <div class="flyer-glow" style="background-image:url('${esc(safeURL(first.image))}')"></div>
    <div class="flyer-track" id="flyers" dir="ltr">
      ${programs.map((p, i) => `<div class="flyer"><img src="${esc(safeURL(p.image))}" alt="${T(p.title)}" ${i ? 'loading="lazy"' : ''}></div>`).join('')}
    </div>
    <div class="dots" aria-hidden="true">${programs.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>
    <div class="program-name" id="pname">${T(first.title)}</div>
    <div class="enroll"><a class="btn" id="enroll" ${ext(first.link)}>${T('Enroll Now')}</a></div>
  </section>` : '<div class="page"><div class="skeleton" style="height:360px;margin-top:28px"></div></div>'}
  <section class="section page" style="padding-top:0">
    <a class="sec-head" href="#/faculty"><h2 class="h-section" style="margin:0">${T('Faculty')}</h2><span class="see">${T('See all')}</span></a>
    <div class="card list">
      ${faculty.length ? faculty.slice(0, 4).map((m) => `<a class="row" href="#/faculty/${encodeURIComponent(m.id)}"><div class="grow"><div class="t">${esc(m.name)}</div><div class="s">${esc(m.role)}</div></div></a>`).join('')
        : '<div class="pad"><div class="skeleton" style="height:120px"></div></div>'}
    </div>
  </section>
  <section class="section page" style="padding-top:0">
    <h2 class="h-section">${T('Support us')}</h2>
    <div class="card pad">
      <div class="bld-top"><b>${T('New building')}</b><b>${pct}%</b></div>
      <div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
      <p class="small muted" style="margin:0 0 16px" dir="ltr">${esc(money(b.raised))} of the ${esc(money(b.goal))} loan is paid off. Help free the building that teaches the next generation.</p>
      <a class="btn wide soft" href="#/donate">${T('Donate Now')}</a>
    </div>
  </section>
  ${offline ? `<div class="note card">${T('No connection. Showing the last saved copy.')}</div>` : ''}`;
}
function wireGuestHome() {
  const track = document.getElementById('flyers');
  if (!track) return;
  const programs = DATA.programs;
  const dots = [...document.querySelectorAll('.dots i')];
  const glow = document.querySelector('.flyer-glow');
  let current = 0;
  const show = (i) => {
    if (i === current || !programs[i]) return;
    current = i;
    dots.forEach((d, k) => d.classList.toggle('on', k === i));
    document.getElementById('pname').textContent = t(programs[i].title);
    document.getElementById('enroll').href = safeURL(programs[i].link);
    glow.style.backgroundImage = `url('${safeURL(programs[i].image)}')`;
  };
  track.addEventListener('scroll', () => show(Math.round(track.scrollLeft / track.clientWidth)), { passive: true });
  let touched = false;
  const timer = setInterval(() => {
    if (!document.body.contains(track)) { clearInterval(timer); return; }
    if (touched || document.hidden || splashRunning) return;
    const next = (current + 1) % programs.length;
    track.scrollTo({ left: next * track.clientWidth, behavior: next ? 'smooth' : 'auto' });
  }, 15000);
  track.addEventListener('touchstart', () => { touched = true; }, { passive: true });
  track.addEventListener('touchend', () => { touched = false; }, { passive: true });
}

/* ---------- Guest: Donate ---------- */
function donateView() {
  const opts = [
    { icon: 'building', title: 'Donation for New Building Project', sub: 'Automatic Withdrawal Authorization',
      text: 'Any contribution you make matters! May Allah Ta\u2019aala bless you and your family for your generous contribution.', button: 'Donate Now', url: LINKS.buildingACH },
    { icon: 'card', title: 'Make a General Donation', sub: '(Card Payment)',
      text: 'Your contribution will help us to maintain and develop the wide range of services we offer.', button: 'General Donation', url: LINKS.creditCard },
    { icon: 'calendar', title: '313 Monthly Supporters', sub: '',
      text: 'Sign up for a one-time or monthly automated donation, which will help us maintain and develop all the services we offer.', button: 'Donate Now', url: LINKS.monthly313 },
  ];
  return `
  <header class="donate-hero"><h1>${T('Donate')}</h1>
    <p dir="ltr">Prophet Mu\u1E25ammad \uFDFA said: \u201CAll\u0101h \uFDFB said: \u2018Spend, O son of \u0100dam, and I shall spend on you.\u2019\u201D (Bukh\u0101r\u012B)</p></header>
  <div class="dcards">
    ${opts.map((o) => `<div class="card dcard">${icon(o.icon)}<h3>${T(o.title)}</h3>${o.sub ? `<div class="sub">${T(o.sub)}</div>` : ''}<p>${T(o.text)}</p><a class="btn wide" ${ext(o.url)}>${T(o.button)}</a></div>`).join('')}
    <div class="card pad zelle"><div><div style="font-weight:600">${T('Zelle')}</div><div class="small muted">${esc(LINKS.zelle)}</div></div><button class="btn" id="copyZelle" style="min-height:40px;padding:0 16px;font-size:15px">${icon('copy')}${T('Copy')}</button></div>
  </div>`;
}

/* ---------- Guest: More and the website pages ---------- */
function moreView(groupId) {
  const group = groupId ? MENU.find((m) => m.id === groupId) : null;
  const entries = group ? group.children : MENU;
  const card = (href, sym, title, detail, badge = '') => `<a class="card mcard" ${href}><span class="tile">${icon(sym)}</span><span class="grow"><div class="t">${T(title)}${badge}</div><div class="s">${T(detail)}</div></span>${chev()}</a>`;
  return `${group ? topbar('#/more', 'More') : ''}
  <div class="page">${group ? '' : `<div class="eyebrow">${T('More')}</div>`}
    <h1 class="h-large">${T(group ? group.title : 'Institute & Settings')}</h1>
    <div class="mcards">
      ${entries.map((e) => card(hrefFor(e), e.icon, e.title, e.detail, e.id === 'settings' ? NEW('2.0.settings') : '')).join('')}
      ${groupId === 'events' ? card(ext(LINKS.whatsapp), 'chat', 'WhatsApp channel', 'Announcements from Al Hikmah') : ''}
    </div></div>`;
}
function parentOf(slug) {
  for (const m of MENU) for (const c of m.children || []) if (c.page === slug) return [`#/more/${m.id}`, m.title];
  return ['#/more', 'More'];
}
function inline(text) {
  const pages = DATA?.pages || {};
  return esc(text).replace(/\[\[([^|\]]+)\|([^\]]*)\]\]/g, (_, href, label) => {
    const raw = href.replace(/&amp;/g, '&');
    const slug = (raw.match(/alhikmahinstitute\.org\/([^/?#]+)\/?$/) || [])[1];
    if (slug && pages[slug]) return `<a href="#/page/${slug}">${label}</a>`;
    if (raw.startsWith('#')) return label;
    return `<a ${ext(raw)}>${label}</a>`;
  });
}
function siteView(slug) {
  const page = DATA?.pages?.[slug];
  const [back, backLabel] = parentOf(slug);
  if (!page) return `${topbar(back, backLabel)}<div class="page"><div class="skeleton" style="height:240px"></div></div>`;
  const norm = (x) => String(x || '').toLowerCase().replace(/[^a-z0-9\u0100-\u024f]/g, '');
  const blocks = page.blocks.filter((b, i) => !(i < 3 && b.t === 'h' && norm(b.x) === norm(page.title)));
  let html = '', inList = false;
  for (const b of blocks) {
    if (b.t !== 'li' && inList) { html += '</ul>'; inList = false; }
    const lvl = Math.min(4, Math.max(2, b.l || 2));
    if (b.t === 'h') html += `<h${lvl}>${esc(b.x)}</h${lvl}>`;
    else if (b.t === 'p') html += `<p>${inline(b.x)}</p>`;
    else if (b.t === 'li') { if (!inList) { html += '<ul>'; inList = true; } html += `<li>${inline(b.x)}</li>`; }
    else if (b.t === 'img') html += `<img src="${esc(safeURL(b.src))}" alt="${esc(b.alt)}" loading="lazy">`;
    else if (b.t === 'btn' && !b.href.startsWith('#')) html += `<p><a class="btn" ${ext(b.href)}>${esc(b.x)}</a></p>`;
  }
  if (inList) html += '</ul>';
  // Website text stays in English, left to right, like the website.
  return `${topbar(back, backLabel)}<article class="page site" dir="ltr" lang="en"><h1 class="h-large">${esc(page.title)}</h1>${html}
    <p class="site-foot">From <a ${ext(page.url)}>alhikmahinstitute.org</a>.</p></article>`;
}
function facultyView() {
  const list = DATA?.faculty || [];
  return `${topbar('#/home', 'Home')}<div class="page"><h1 class="h-large">${T('Faculty')}</h1>
    <div class="card list">${list.map((m) => `<a class="row" href="#/faculty/${encodeURIComponent(m.id)}"><div class="grow"><div class="t">${esc(m.name)}</div><div class="s">${esc(m.role)}</div></div>${chev()}</a>`).join('')}</div></div>`;
}
function teacherView(id) {
  const m = (DATA?.faculty || []).find((x) => x.id === id);
  if (!m) return facultyView();
  const bio = (m.bio || m.summary || '').split(/\n{2,}/).map((p) => `<p>${esc(p)}</p>`).join('');
  return `${topbar('#/faculty', 'Faculty')}<article class="page" dir="ltr" lang="en"><h1 class="h-large">${esc(m.name)}</h1><div class="role">${esc(m.role)}</div><div class="card pad bio">${bio}</div></article>`;
}
function contactView() {
  const row = (href, sym, title, sub) => `<a class="row" ${href}><span class="tile">${icon(sym)}</span><div class="grow"><div class="t">${esc(title)}</div>${sub ? `<div class="s">${T(sub)}</div>` : ''}</div>${sub ? '' : chev()}</a>`;
  return `${topbar('#/more', 'More')}<div class="page"><h1 class="h-large">${T('Contact us')}</h1>
    <div class="card list">${row(`href="${LINKS.tel}"`, 'phone', LINKS.phone, 'Call us')}${row(`href="mailto:${LINKS.email}"`, 'envelope', LINKS.email, 'Email us')}</div>
    <div class="set-label">${T('Follow us')}</div>
    <div class="card list">${row(ext(LINKS.youtube), 'play', t('YouTube'))}${row(ext(LINKS.instagram), 'camera', t('Instagram'))}${row(ext(LINKS.facebook), 'globe', t('Facebook'))}${row(ext(LINKS.whatsapp), 'chat', t('WhatsApp channel'))}</div></div>`;
}

/* ---------- Parent and Student ---------- */
const fmtHours = (h) => (Math.round(h * 10) / 10).toString();
function weekTotal(log) {
  const start = new Date(); start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  return log.filter((e) => new Date(e.date) >= start).reduce((a, e) => a + Number(e.hours || 0), 0);
}
function memberHome() {
  const r = role(), parent = r === 'parent';
  const wd = new Date().getDay();
  const school = wd >= 1 && wd <= 4; // Monday to Thursday, 7 to 2
  const day = gregorian({ weekday: 'long', month: 'long', day: 'numeric' });
  const time = (h) => new Date(2026, 0, 1, h).toLocaleTimeString(dateLocale(), { hour: 'numeric', minute: '2-digit' });
  const code = ls.get('parentLinkCode', '');
  const b = (x) => NEW(`2.0.${r}.${x}`);
  const children = !code ? `
    <div class="card pad"><div class="crow" style="gap:16px"><span class="avatar">${icon('personplus')}</span><div><div class="t">${T('No children linked yet')}${b('children')}</div><div class="s">${T('Link your child with the code from Al Hikmah.')}</div></div></div>
      <a class="btn wide" href="#/m/link" style="margin-top:16px">${T('Link a child')}</a></div>`
    : `<div class="card pad"><div class="crow" style="gap:16px"><span class="avatar">${icon('link')}</span><div><div class="t">${T('Link code')} <span dir="ltr" style="font-family:ui-monospace,monospace">${esc(code)}</span></div><div class="s">${T('Waiting for Al Hikmah to confirm the link.')}</div></div></div>
      <button class="linkbtn" id="unlink" style="color:#D33;margin-top:12px">${T('Remove link code')}</button></div>`;
  const hours = weekTotal(ls.json('studyLog', []));
  const classes = `<a class="card tap" href="#/m/studylog"><div class="crow" style="gap:16px"><span class="avatar">${icon('grad')}</span><div style="flex:1"><div class="t">${T('Student')}${b('classes')}</div><div class="s">${T('Al Hikmah Institute')}</div></div>${chev()}</div>
      <span class="pill">${icon('chart')}${esc(tf('Study hours this week: %@', fmtHours(hours)))}</span></a>`;
  const actions = [
    ['m/calendar', 'calendar', 'Calendar', 'Classes and events'], ['m/announcements', 'megaphone', 'Announcements', 'News from Al Hikmah'],
    ['m/communications', 'envelope', 'Communications', 'Teachers and office'], ['m/behavior', 'shield', 'Behavior', parent ? 'Notes for your children' : 'Notes from teachers'],
  ];
  return `${navTitle(parent ? 'My Family' : 'My Studies', '', `<a class="iconbtn" href="#/m/notifications" aria-label="${T('Notifications')}">${icon('bell')}</a>`)}
  <div class="mstack">
    <div class="card greet"><div class="hi">${T('Assalamu alaikum,')}${b('greeting')}</div><div class="name">${T(parent ? 'Parent' : 'Student')}</div>
      <div class="meta">${esc(day)} · <span data-hijri="sunset">${esc(hijri(true))}</span></div>
      <div class="meta">${icon('building')}${T('Al Hikmah Institute')}</div></div>
    <a class="card tap" href="#/m/calendar"><div class="crow"><span class="isq">${icon('calendar')}</span><div style="flex:1"><div class="t">${T('Today')}${b('today')}</div><div class="s">${esc(day)}</div></div>${chev()}</div>
      <div style="margin-top:12px;font-size:17px">${school ? esc(tf('Classes %@ – %@', time(7), time(14))) : T('No classes today')}</div></a>
    <div class="mh">${T('Forms')}</div>
    <a class="card tap" href="#/m/forms"><div class="crow"><span class="isq">${icon('doc')}</span><div style="flex:1"><div class="t">${T('Forms to complete')}${b('forms')}</div><div class="s">${T('No forms right now')}</div></div>${chev()}</div></a>
    <div class="mh">${T(parent ? 'Children' : 'My classes')}${parent ? ' <small>0</small>' : ''}</div>
    ${parent ? children : classes}
    <div class="card pad" style="margin-top:8px"><div class="crow" style="gap:8px"><span style="color:var(--gold);display:flex">${icon('megaphone')}</span><b style="flex:1;font-size:17px;font-weight:600">${T('Announcements')}${b('announcements')}</b><a class="linkbtn" href="#/m/announcements" style="text-decoration:none">${T('See all')}</a></div>
      <div class="inner" style="margin-top:12px">${icon('tray')}${T('No announcements yet.')}</div></div>
    <div class="mh">${T('Quick actions')}</div>
    <div class="qgrid">${actions.map(([h, sym, title, sub]) => `<a class="card tap" href="#/${h}"><span class="isq">${icon(sym)}</span><div><div class="t">${T(title)}</div><div class="s">${T(sub)}</div></div></a>`).join('')}</div>
  </div>`;
}
function memberPage(p) {
  const parent = role() === 'parent';
  const soon = `<span class="soon">${T('Coming soon')}</span>`;
  switch (p) {
    case 'notifications': return navTitle('Notifications', '#/home') + empty('bell', 'No notifications yet', 'Notifications from Al Hikmah will show here.');
    case 'calendar': return navTitle('Calendar', '#/home') + empty('calendar', 'No upcoming events', 'Class times and events from Al Hikmah will show here.');
    case 'forms': return navTitle('Forms', '#/home') + empty('doc', 'No forms right now', 'Forms from Al Hikmah that need filling in will show here.');
    case 'announcements': return navTitle('Announcements', '#/home') + empty('megaphone', 'No announcements yet', 'News and updates from Al Hikmah will show here.');
    case 'communications': return navTitle('Communications', '#/home') + empty('envelope', 'Communications', 'Messages with teachers and the office are on the way.', soon);
    case 'behavior': return navTitle('Behavior', '#/home') + empty('shield', 'Behavior', parent ? 'Notes from teachers about your children are on the way.' : 'Notes from your teachers are on the way.', soon);
    case 'link': return navTitle('Link a child', '#/home') + `<div class="page" style="padding-top:16px">
        <p class="muted" style="margin:0 4px 16px">${T("Enter the link code from Al Hikmah. Ask the office if you don't have one yet.")}</p>
        <input class="field" id="code" autocomplete="off" autocapitalize="characters" placeholder="${T('Link code')}" dir="ltr">
        <div class="err" id="codeErr" hidden>${T('The code has at least 6 letters or numbers.')}</div>
        <button class="btn wide" id="saveCode" style="margin-top:16px">${T('Link a child')}</button></div>`;
    case 'studylog': {
      const log = ls.json('studyLog', []);
      return navTitle('Study hours', '#/home') + `<div class="page" style="padding-top:12px">
        <div class="card pad"><div class="muted small">${T('This week')}</div><div style="font-size:34px;font-weight:600">${esc(tf('%@ hours', fmtHours(weekTotal(log))))}</div></div>
        <div class="set-label">${T('Add study time')}</div>
        <div style="display:grid;gap:8px"><input class="field" id="subj" placeholder="${T('Subject (e.g. Hadith, Arabic)')}"><input class="field" id="hrs" type="number" min="0.25" max="12" step="0.25" inputmode="decimal" placeholder="${T('Hours')}">
        <button class="btn wide" id="addLog">${icon('plus')}${T('Add')}</button></div>
        <div class="set-label">${T('Sessions')}</div>
        <div class="card">${log.length ? log.slice().reverse().map((e) => `<div class="log-row"><span>${esc(e.subject || '—')}<br><small class="muted">${esc(new Date(e.date).toLocaleDateString(dateLocale(), { weekday: 'short', month: 'short', day: 'numeric' }))}</small></span><b>${esc(tf('%@ h', fmtHours(e.hours)))}</b></div>`).join('')
          : `<div class="pad muted">${T('No study sessions yet. Tap + to add one.')}</div>`}</div>
        <p class="foot">${T('Your study log stays on this phone.')}</p></div>`;
    }
    default: return memberHome();
  }
}
function assignmentsView() {
  const parent = role() === 'parent';
  return navTitle('Assignments', '', `<span class="iconbtn">${NEW('2.0.' + role() + '.assignments')}</span>`) +
    empty('doc', 'No assignments yet', parent ? "Your children's assignments from their teachers will show here." : 'Assignments from your teachers will show here.');
}

/* ---------- Settings ---------- */
const LIGHT = { softWhite: ['Soft white', 'A gentle off-white page with white cards.', '#F6F5F1', '#FFFFFF'], cream: ['Cream', 'A warm cream page, like paper.', '#F8F2E6', '#FFFDF8'], white: ['White', 'Bright white with grey cards.', '#FFFFFF', '#F0F3F5'] };
const DARK = { midnight: ['Midnight (black)', 'Pure black, best on iPhone OLED screens.'], night: ['Night', 'Soft dark grey, gentler contrast.'] };
function settingsView() {
  const a = ls.get('appearance', 'system');
  const isDark = root.dataset.theme === 'dark';
  const r = role(), g = r === 'guest';
  const checked = DATA?.checked ? new Date(DATA.checked).toLocaleString(dateLocale(), { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '—';
  const row = (href, sym, label, val = '', badge = '') => `<a class="grow-row" ${href}>${icon(sym)}<span>${T(label)}${badge}</span>${val ? `<span class="val">${T(val)}</span>` : ''}${chev()}</a>`;
  return `${g ? topbar('#/more', 'More') : navTitle('Settings', '')}<div class="page"${g ? '' : ' style="padding-top:8px"'}>${g ? `<h1 class="h-large">${T('Settings')}</h1>` : ''}
    <div class="card pad"><div class="crow" style="gap:8px;margin-bottom:10px">${icon('person2')}<span>${T('Mode')}</span></div>
      <div class="seg" role="radiogroup">${['guest', 'parent', 'student'].map((m) => `<button role="radio" aria-checked="${r === m}" class="${r === m ? 'on' : ''}" data-role="${m}">${T(m[0].toUpperCase() + m.slice(1))}</button>`).join('')}</div></div>
    <p class="foot">${T("Switch how you use the app. The app opens that mode's home screen.")}</p>

    <div class="card group">
      <div class="grow-row">${icon('globe')}<span style="white-space:nowrap">${T('Language')}${NEW('2.0.language')}</span>
        <div class="seg two" style="margin-inline-start:auto;width:164px;flex:none">${[['en', 'English'], ['ar', 'العربية']].map(([v, l]) => `<button class="${root.lang === v ? 'on' : ''}" data-lang="${v}">${l}</button>`).join('')}</div></div>
      <div class="grow-row">${icon('halfcircle')}<span>${T('Appearance')}</span><button class="dn${isDark ? ' on' : ''}" id="dn" role="switch" aria-checked="${isDark}" aria-label="${T('Dark mode')}"><span class="stars"></span><span class="orb"></span></button></div>
      ${a !== 'system' ? `<button class="grow-row" id="usePhone" style="color:var(--gold)"><span style="width:22px"></span><span>${T('Use phone setting')}</span></button>` : ''}
      ${row('href="#/settings/light"', 'sun', 'Light theme', LIGHT[root.dataset.light]?.[0] || 'Soft white')}
      ${row('href="#/settings/dark"', 'moon', 'Dark theme', DARK[root.dataset.dark]?.[0] || 'Midnight (black)')}
    </div>
    <p class="foot">${T("Light and dark mode follow your phone until you use the switch. Light theme is used when the app is light, Dark theme when it's dark.")}</p>

    <div class="card group">
      ${row('href="#/settings/whatsnew"', 'list', "What's new")}
      ${row('href="#/settings/soon"', 'sparkles', 'Coming soon')}
      ${row('href="#/settings/feedback"', 'envelope', 'Give feedback', '', NEW('2.0.feedback'))}
      ${row('href="#/install"', 'plussq', 'Add to Home Screen')}
    </div>
    <p class="foot">${T('Give feedback sends an idea or a problem straight to the app team.')} ${T('Event reminders and live stream alerts are in the iPhone app only.')}</p>

    <div class="card group">
      <div class="grow-row"><span>${T('Version')}</span><span class="val" dir="ltr">${esc(VERSION)} (web)</span></div>
      <a class="grow-row" ${ext(SITE)}>${icon('globe')}<span>alhikmahinstitute.org</span></a>
    </div>
    <p class="foot">${esc(tf('Website last checked %@.', checked))}</p></div>`;
}
function pickerView(kind) {
  const light = kind === 'light', list = light ? LIGHT : DARK, cur = light ? root.dataset.light : root.dataset.dark;
  const wrongLook = light ? root.dataset.theme === 'dark' : root.dataset.theme === 'light';
  return `${topbar('#/settings', 'Settings')}<div class="page"><h1 class="h-large">${T(light ? 'Light theme' : 'Dark theme')}</h1>
    ${wrongLook ? `<div class="card pad small muted" style="margin-bottom:16px">${T(light ? "The app is dark right now. Your choice shows when it's light." : "The app is light right now. Your choice shows when it's dark.")}</div>` : ''}
    <div class="card group">${Object.entries(list).map(([k, v]) => `<button class="grow-row" data-pick="${k}">${light ? `<span class="swatch" style="background:${v[2]}"><i style="background:${v[3]}"></i></span>` : ''}<span><div>${T(v[0])}</div><div class="small muted">${T(v[1])}</div></span>${cur === k ? icon('check', 'check') : ''}</button>`).join('')}</div>
    <p class="foot">${T(light ? 'Used whenever the app is in light mode. Dark mode uses Dark theme.' : 'Used whenever the app is in dark mode.')}</p></div>`;
}
const CHANGES = [
  { v: '2.0', date: 'December 25, 2026', title: 'The whole app, now on the web', text: 'Parent and Student homes, Settings, Give feedback, Arabic, and the opening animation.' },
  { v: '1.0', date: 'December 25, 2026', title: 'First web version', text: 'Home, Donate and More, with the website pages inside the app.' },
];
function whatsNewView() {
  return `${topbar('#/settings', 'Settings')}<div class="page"><h1 class="h-large">${T("What's new")}</h1>
    <div class="mcards">${CHANGES.map((c) => `<div class="card pad"><div class="eyebrow" dir="ltr" style="text-align:start">${esc(c.v)} · ${esc(c.date)}</div><div style="font-weight:600;font-size:17px;margin:6px 0 4px">${T(c.title)}</div><div class="small muted">${T(c.text)}</div></div>`).join('')}</div></div>`;
}
const SOON = [
  ['megaphone', 'Announcements', 'News and updates from Al Hikmah, posted straight into the app.'], ['bell', 'Notifications', 'A heads-up on your phone when a new event is posted.'],
  ['chat', 'Messages with teachers', 'Students and parents can message their teachers privately.'], ['hourglass', 'Focus time for students', 'Helps students stay off distracting apps during class hours (7am to 2pm) and blocks adult content.'],
  ['timer', 'Time limit alerts', 'Teachers and parents get a notification if a student goes over their screen time limit.'], ['app', 'Ask before downloading', 'Students ask for new apps and a teacher approves.'],
  ['pencil', 'Exam mode', 'Extra focus help during exam season, plus a log of study hours.'], ['family', 'Parent view', 'Parents of students under 18 can link to their child, see their focus settings, requests and teacher messages, and get alerts.'],
  ['calendar', 'Timetables and lessons', 'Class timetables and lesson materials, right in the app.'], ['desktop', 'Staff website', 'A website where Al Hikmah can post events and announcements and manage students.'],
  ['app', 'On the App Store', 'So anyone can download the app.'],
];
function comingSoonView() {
  return `${topbar('#/settings', 'Settings')}<div class="page"><h1 class="h-large">${T('Coming soon')}</h1><p class="muted" style="margin:-8px 0 16px">${T("Here's what we're working on next.")}</p>
    <div class="card list">${SOON.map(([s, a, b]) => `<div class="row" style="align-items:flex-start"><span class="isq">${icon(s)}</span><div class="grow"><div class="t" style="font-weight:600">${T(a)}</div><div class="s">${T(b)}</div></div></div>`).join('')}</div></div>`;
}

/* ---------- Give feedback (same sender as the iPhone app) ---------- */
let fb = { kind: 'idea', message: '', details: true, sent: false, error: '', sending: false };
const feedbackReady = () => !!CFG.feedbackURL;
const deviceText = () => {
  const m = navigator.userAgent.match(/OS (\d+[_\d]*) like Mac/);
  return m ? `iPhone, iOS ${m[1].replace(/_/g, '.')}` : (navigator.userAgentData?.platform || navigator.platform || 'Web');
};
function feedbackView() {
  if (fb.sent) return `${topbar('#/settings', 'Settings')}<div class="page"><h1 class="h-large">${T('Give feedback')}</h1>
    <div class="card sent">${icon('checkc')}<h2 style="margin:12px 0 4px;font-size:20px">${T('Sent')}</h2><p class="muted">${T('Thank you. Your feedback was sent to the Al-Hikmah app team.')}</p><button class="linkbtn" id="fbMore">${T('Send more feedback')}</button></div></div>`;
  const ph = { idea: 'What would make the app better?', problem: 'What went wrong? What were you doing when it happened?', other: 'Write your message' }[fb.kind];
  return `${topbar('#/settings', 'Settings')}<div class="page"><h1 class="h-large">${T('Give feedback')}</h1>
    ${feedbackReady() ? '' : `<div class="card pad small muted" style="margin-bottom:16px;display:flex;gap:8px;align-items:center">${icon('info')}${T("Feedback isn't set up yet.")}</div>`}
    <div class="seg">${['idea', 'problem', 'other'].map((k) => `<button class="${fb.kind === k ? 'on' : ''}" data-kind="${k}">${T(k[0].toUpperCase() + k.slice(1))}</button>`).join('')}</div>
    <p class="foot">${T('Your message goes straight to the Al-Hikmah app team by email.')}</p>
    <textarea class="field" id="fbMsg" maxlength="2000" placeholder="${T(ph)}">${esc(fb.message)}</textarea>
    <div class="count" id="fbCount">${fb.message.length} / 2000</div>
    <div class="card group" style="margin-top:16px"><label class="grow-row"><span>${T('Include app version and phone model')}</span><span class="toggle"><input type="checkbox" id="fbDetails" ${fb.details ? 'checked' : ''}><span></span></span></label></div>
    ${fb.details ? `<p class="foot" dir="ltr" style="text-align:start">${esc(VERSION)} (web) · ${esc(deviceText())}</p>` : '<div style="height:16px"></div>'}
    <button class="btn wide" id="fbSend" ${fb.message.trim() && !fb.sending ? '' : 'disabled'}>${T(fb.sending ? 'Sending…' : 'Send')}</button>
    ${fb.error ? `<div class="err">${T(fb.error)}</div>` : ''}</div>`;
}
async function sendFeedback() {
  if (!feedbackReady()) { fb.error = "Feedback isn't set up yet."; render({ quiet: true }); return; }
  fb.sending = true; fb.error = ''; render({ quiet: true });
  let key = ls.get('feedbackDeviceKey');
  if (!key) { key = (crypto.randomUUID && crypto.randomUUID()) || String(Math.random()).slice(2); ls.set('feedbackDeviceKey', key); }
  const body = { token: CFG.feedbackToken, type: fb.kind, message: fb.message.trim().slice(0, 2000), mode: role(), deviceKey: key };
  if (fb.details) { body.appVersion = VERSION + ' (web)'; body.device = deviceText(); }
  try {
    // text/plain keeps it a "simple" request, which Google Apps Script accepts from a browser.
    const r = await fetch(CFG.feedbackURL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (j.ok) { fb = { kind: fb.kind, message: '', details: fb.details, sent: true, error: '', sending: false }; haptic(); }
    else fb.error = ['rate_limited', 'daily_limit'].includes(j.error) ? "You've sent a lot of feedback recently. Please try again later. Your message is still here." : "Couldn't send right now. Please try again. Your message is still here.";
  } catch { fb.error = "Couldn't send. Check your connection and try again. Your message is still here."; }
  fb.sending = false; render({ quiet: true });
}

/* ---------- install screen (opened in a normal browser tab) ---------- */
const ua = navigator.userAgent;
const isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isAndroid = /Android/.test(ua);
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredPrompt = e; if (document.body.classList.contains('installing')) showInstall(); });
function installHTML() {
  let steps, pointer = '';
  if (isIOS) {
    steps = `
      <li><span class="n">1</span><span class="txt">Tap the <span class="kbd">${icon('share')}Share</span> button.<small>In Safari it's at the bottom of the screen. If you only see <span class="kbd">${icon('dots3')}</span>, tap it first, then Share.</small></span></li>
      <li><span class="n">2</span><span class="txt">Scroll down and tap <span class="kbd">${icon('plussq')}Add to Home Screen</span>.<small>Don't see it? Tap Edit Actions at the bottom of the list and add it.</small></span></li>
      <li><span class="n">3</span><span class="txt">Keep <b>Open as Web App</b> on, then tap <b>Add</b>.</span></li>
      <li><span class="n">4</span><span class="txt">Open <b>Al Hikmah</b> from your Home Screen.</span></li>`;
    pointer = `<div class="pointer">The Share button is down here${icon('down')}</div>`;
  } else if (deferredPrompt) {
    steps = '<li><span class="n">1</span><span class="txt">Tap <b>Install</b> below, then confirm.</span></li><li><span class="n">2</span><span class="txt">Open <b>Al Hikmah</b> from your Home Screen or apps.</span></li>';
  } else if (isAndroid) {
    steps = `<li><span class="n">1</span><span class="txt">Tap the <span class="kbd">${icon('dots3')}</span> menu in Chrome.</span></li><li><span class="n">2</span><span class="txt">Tap <b>Add to Home screen</b> or <b>Install app</b>.</span></li><li><span class="n">3</span><span class="txt">Open <b>Al Hikmah</b> from your Home Screen.</span></li>`;
  } else {
    steps = `<li><span class="n">1</span><span class="txt">Open this page on your iPhone in <b>Safari</b>.<small>${esc(location.href.split('#')[0])}</small></span></li><li><span class="n">2</span><span class="txt">Follow the steps shown there to add it to your Home Screen.</span></li>`;
  }
  return `<img class="logo logo-light" src="img/splash-light.png" alt="Al-Hikmah Institute"><img class="logo logo-dark" src="img/splash-dark.png" alt="Al-Hikmah Institute">
    <h1>${T('Add Al Hikmah to your Home Screen')}</h1>
    <p class="lead">It opens full screen like an app, with programs, faculty, events and donations from the institute.</p>
    <ol class="steps card" dir="ltr">${steps}</ol>
    ${deferredPrompt && !isIOS ? `<button class="btn wide" id="doInstall" style="max-width:400px;margin-top:20px">${T('Install')}</button>` : ''}
    <div class="install-alt"><button id="skipInstall">${T('Use it in the browser instead')}</button></div>${pointer}`;
}
function showInstall() {
  const box = document.getElementById('install');
  box.innerHTML = installHTML(); box.hidden = false;
  document.body.classList.add('installing');
  document.getElementById('skipInstall').onclick = () => { sessionStorage.setItem('skipInstall', '1'); hideInstall(); };
  const b = document.getElementById('doInstall');
  if (b) b.onclick = async () => { deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; showInstall(); };
}
function hideInstall() {
  document.getElementById('install').hidden = true;
  document.body.classList.remove('installing');
  if (location.hash === '#/install') location.hash = '#/home';
  else { render(); startSplash(); }
}

/* ---------- liquid light/dark reveal (Ahmed's default effect) ---------- */
function blobPath(t, ox, oy, end, ripples) {
  const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const radius = e * end, wobble = Math.min(1, radius / 50), N = 90;
  const pts = [];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * 2 * Math.PI;
    let r = radius;
    for (const w of ripples) r += wobble * w.h * Math.sin(w.n * a + w.p + w.d * t * 2 * Math.PI);
    r = Math.max(r, 0);
    pts.push([ox + Math.cos(a) * r, oy + Math.sin(a) * r]);
  }
  const f = (v) => v.toFixed(1);
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 0; i < N; i++) {
    const p0 = pts[(i - 1 + N) % N], p1 = pts[i], p2 = pts[(i + 1) % N], p3 = pts[(i + 2) % N];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)},${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)},${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])},${f(p2[1])}`;
  }
  return d + 'Z';
}
function liquidSwitch(apply, origin) {
  if (!document.startViewTransition || reduceMotion()) { apply(); return; }
  const W = innerWidth, H = innerHeight;
  const ox = origin ? origin.x : W / 2, oy = origin ? origin.y : H / 2;
  const far = Math.max(...[[0, 0], [W, 0], [0, H], [W, H]].map(([x, y]) => Math.hypot(x - ox, y - oy)));
  const ripples = [3, 5, 8, 13].map((n) => ({ n: n + Math.round(Math.random()), h: (5 + Math.random() * 9) * (n > 6 ? 0.5 : 1), p: Math.random() * 2 * Math.PI, d: Math.random() * 5 - 2.5 }));
  const end = far + ripples.reduce((a, r) => a + r.h, 0) + 8;
  const frames = 48, dur = 950;
  const paths = Array.from({ length: frames + 1 }, (_, i) => blobPath(i / frames, ox, oy, end, ripples));
  root.classList.remove('vt-push', 'vt-pop', 'vt-tab');
  const vt = document.startViewTransition(apply);
  vt.ready.then(() => {
    root.animate({ clipPath: paths.map((p) => `path("${p}")`) }, { duration: dur, easing: 'linear', pseudoElement: '::view-transition-new(root)', fill: 'both' });
    // Thin gold rim riding the edge.
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.id = 'rim'; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('width', W); svg.setAttribute('height', H);
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('fill', 'none'); path.setAttribute('stroke', 'rgba(201,168,94,.7)'); path.setAttribute('stroke-width', '2');
    svg.append(path); document.body.append(svg);
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      path.setAttribute('d', paths[Math.round(p * frames)]);
      path.style.opacity = p < 0.1 ? p / 0.1 : p > 0.7 ? (1 - p) / 0.3 : 1;
      if (p < 1) requestAnimationFrame(step); else svg.remove();
    };
    requestAnimationFrame(step);
  }).catch(() => {});
}
function setTheme() {
  const s = ls.get('appearance', 'system');
  const dark = s === 'dark' || (s === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  root.dataset.theme = dark ? 'dark' : 'light';
  root.dataset.light = ls.get('lightTheme', 'softWhite');
  root.dataset.dark = ls.get('darkTheme', 'midnight');
  const bg = getComputedStyle(root).getPropertyValue('--bg').trim() || (dark ? '#000000' : '#F6F5F1');
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', bg));
}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
  if (ls.get('appearance', 'system') === 'system') liquidSwitch(() => { setTheme(); render({ quiet: true }); });
});

/* ---------- splash: starts like the launch screen (the phone's look), ends in the app's look ---------- */
let splashRunning = false;
function startSplash() {
  if (sessionStorage.getItem('splashShown') || document.body.classList.contains('installing')) return;
  sessionStorage.setItem('splashShown', '1');
  const el = document.getElementById('splash');
  const startDark = matchMedia('(prefers-color-scheme: dark)').matches; // the phone's look
  const endDark = root.dataset.theme === 'dark';                        // the app's look
  const hybrid = startDark !== endDark;
  const fly = role() === 'guest' && (location.hash === '' || location.hash === '#/home');
  const d = 3000;
  const endBg = getComputedStyle(root).getPropertyValue('--bg').trim();
  const startLogo = `img/splash-${startDark ? 'dark' : 'light'}.png`;
  splashRunning = true;
  el.innerHTML = `<div class="pg" style="background:${startDark ? '#000' : '#F6F5F1'}"></div><div class="pg2" style="background:${endBg};opacity:0"></div>
    <div class="motto">${['Learn.', 'Reflect.', 'Practice.'].map((w) => `<span>${w}</span>`).join('')}</div>
    <img class="a" src="${startLogo}" alt=""><img class="b" src="img/splash-${endDark ? 'dark' : 'light'}.png" alt="" style="opacity:0">
    <div class="shine" style="-webkit-mask-image:url(${startLogo});mask-image:url(${startLogo})"><i></i></div>
    <img class="wide" src="img/logo-wide${endDark ? '-dark' : ''}.png" alt="">`;
  el.classList.add('show');
  const q = (s) => el.querySelector(s);
  const [pg, pg2, motto, a, b, shine, wide] = ['.pg', '.pg2', '.motto', '.a', '.b', '.shine', '.wide'].map(q);
  const words = [...motto.querySelectorAll('span')];
  const mx = innerWidth / 2, my = innerHeight / 2;
  // Land the logo's emblem on the header's wide-logo emblem (same maths as the iPhone app).
  const vis = [...document.querySelectorAll('.home-logo')].find((i) => i.offsetParent !== null && getComputedStyle(i).display !== 'none');
  let land = null;
  if (fly && vis) {
    const r = vis.getBoundingClientRect();
    const hH = r.height || 88, wideW = hH * (2088 / 892);
    const landSize = (891 / 892 * hH) / (640 / 900);
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    land = { s: landSize / 375, x: cx - wideW / 2 + (380.5 / 2088) * wideW, y: cy + (450 - 370) / 900 * landSize };
    Object.assign(wide.style, { left: `${cx - wideW / 2}px`, top: `${r.top}px`, height: `${hH}px` });
  }
  const A = (node, kf, delay, dur, easing = 'ease-in-out', fill = 'both') => node.animate(kf, { delay, duration: dur, easing, fill });
  const liftKF = land
    ? [{ transform: 'translate(0,0) scale(1)' }, { transform: `translate(${land.x - mx}px,${land.y - my}px) scale(${land.s})` }]
    : [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.94)', opacity: 0 }];
  let done = false;
  const finish = () => {
    if (done) return; done = true;
    el.classList.remove('show'); el.innerHTML = ''; splashRunning = false;
    document.querySelectorAll('.home-logo.hold').forEach((i) => i.classList.remove('hold'));
    maybeWhatsNew();
  };
  if (reduceMotion()) {
    words.forEach((w) => A(w, [{ opacity: 0 }, { opacity: 1 }], 0, 300));
    A(el, [{ opacity: 1 }, { opacity: 0 }], 600, 350);
    setTimeout(finish, 1000);
    return;
  }
  const logos = [a, b];
  const grow = (dur) => logos.forEach((l) => l.animate([{ transform: 'scale(.8)' }, { transform: 'scale(1)' }], { duration: dur, easing: 'ease-in-out', fill: 'backwards' }));
  if (hybrid) {
    // Gold shine and the motto, then page colour, logo colour and the lift move together.
    grow(0.42 * d);
    A(shine.firstElementChild, [{ left: '-120px' }, { left: '375px' }], 0.04 * d, 0.36 * d);
    A(shine, [{ opacity: 0 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }], 0.04 * d, 0.36 * d, 'ease');
    words.forEach((w) => { w.style.opacity = 1; });
    motto.animate([{ opacity: 0 }, { opacity: 1, offset: 0.36 }, { opacity: 1, offset: 0.62 }, { opacity: 0 }], { delay: 0.08 * d, duration: 0.37 * d, fill: 'both' });
    A(pg2, [{ opacity: 0 }, { opacity: 1 }], 0.42 * d, 0.42 * d);
    A(a, [{ opacity: 1 }, { opacity: 0 }], 0.42 * d, 0.42 * d);
    b.animate(land ? [{ opacity: 0 }, { opacity: 1, offset: 0.67 }, { opacity: 0 }] : [{ opacity: 0 }, { opacity: 1 }], { delay: 0.42 * d, duration: land ? 0.44 * d : 0.42 * d, fill: 'both', easing: 'ease-in-out' });
    logos.forEach((l) => l.animate(liftKF, { delay: 0.42 * d, duration: 0.42 * d, easing: 'ease-in-out', fill: 'forwards', composite: 'add' }));
    if (land) A(wide, [{ opacity: 0 }, { opacity: 1 }], 0.70 * d, 0.16 * d);
    A(pg, [{ opacity: 1 }, { opacity: 0 }], 0.72 * d, 0.24 * d, 'ease-out');
    A(pg2, [{ opacity: 1 }, { opacity: 0 }], 0.72 * d, 0.24 * d, 'ease-out', 'forwards');
  } else {
    // Word by word, then the same lift.
    grow(0.38 * d);
    words.forEach((w, i) => A(w, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], (0.2 + 0.12 * i) * d, 0.14 * d, 'ease-out'));
    A(motto, [{ opacity: 1 }, { opacity: 0 }], 0.58 * d, 0.32 * d);
    a.animate(liftKF, { delay: 0.58 * d, duration: 0.32 * d, easing: 'ease-in-out', fill: 'forwards', composite: 'add' });
    if (land) { A(wide, [{ opacity: 0 }, { opacity: 1 }], 0.78 * d, 0.12 * d); A(a, [{ opacity: 1 }, { opacity: 0 }], 0.78 * d, 0.12 * d); }
    A(pg, [{ opacity: 1 }, { opacity: 0 }], 0.72 * d, 0.24 * d, 'ease-out');
  }
  setTimeout(finish, d + 50);
}

/* ---------- What's new pop-up: once after each update ---------- */
function maybeWhatsNew() {
  const seen = ls.get('seenVersion');
  ls.set('seenVersion', VERSION);
  if (!seen || seen === VERSION || freshInstall) return;
  const c = CHANGES[0];
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;inset:0;z-index:150;display:grid;place-items:center;background:rgba(0,0,0,.35);padding:24px';
  box.innerHTML = `<div class="card" style="background:var(--float);max-width:340px;width:100%;padding:20px;border-radius:28px;position:relative">
    <button aria-label="${T('Close')}" style="position:absolute;top:12px;inset-inline-end:12px;width:32px;height:32px;display:grid;place-items:center;color:var(--text2)">${icon('x')}</button>
    <div style="font-weight:600;font-size:20px;margin:4px 0 12px">${T("What's new")}</div><div style="font-weight:600">${T(c.title)}</div><p class="small muted">${T(c.text)}</p>
    <button class="btn wide" style="margin-top:8px">${T('Continue')}</button></div>`;
  box.querySelectorAll('button').forEach((x) => { x.onclick = () => box.remove(); });
  document.body.append(box);
}

/* ---------- router ---------- */
const parse = () => (location.hash || '#/home').slice(2).split('/').map(decodeURIComponent);
let prev = null;
function settingsSub(a) {
  switch (a) {
    case 'light': return pickerView('light');
    case 'dark': return pickerView('dark');
    case 'whatsnew': return whatsNewView();
    case 'soon': return comingSoonView();
    case 'feedback': return feedbackView();
    default: return settingsView();
  }
}
function screen() {
  const [r, a] = parse();
  if (role() === 'guest') {
    switch (r) {
      case 'donate': return [donateView(), 'donate'];
      case 'more': return [moreView(a), 'more'];
      case 'page': return [siteView(a), 'more'];
      case 'faculty': return [a ? teacherView(a) : facultyView(), 'home'];
      case 'contact': return [contactView(), 'more'];
      case 'settings': return [settingsSub(a), 'more'];
      default: return [guestHome(), 'home'];
    }
  }
  switch (r) {
    case 'assignments': return [assignmentsView(), 'assignments'];
    case 'settings': return [settingsSub(a), 'settings'];
    case 'm': return [memberPage(a), 'home'];
    case 'faculty': return [a ? teacherView(a) : facultyView(), 'home'];
    default: return [memberHome(), 'home'];
  }
}
function tabbar(active) {
  const tabs = role() === 'guest' ? [['home', 'house', 'Home'], ['donate', 'heart', 'Donate'], ['more', 'ellipsis', 'More']]
    : [['home', role() === 'parent' ? 'family' : 'grad', 'Home'], ['assignments', 'doc', 'Assignments'], ['settings', 'gear', 'Settings']];
  document.getElementById('tabbar').innerHTML = tabs.map(([id, sym, label]) => `<a href="#/${id}" data-tab="${id}" class="${id === active ? 'on' : ''}">${icon(sym)}<span>${T(label)}</span></a>`).join('');
}
function render(opts = {}) {
  const [r] = parse();
  if (r === 'install') { showInstall(); return; }
  if (root.dataset.mode === 'browser' && !sessionStorage.getItem('skipInstall')) { showInstall(); return; }
  const [html, tab] = screen();
  const draw = () => { $view.innerHTML = html; tabbar(tab); wire(); };
  const depth = parse().filter(Boolean).length;
  const key = location.hash;
  let kind = null;
  if (!opts.quiet && prev && prev.key !== key && document.startViewTransition && !reduceMotion() && !splashRunning) {
    kind = prev.tab !== tab && depth <= 1 && prev.depth <= 1 ? 'tab' : depth > prev.depth ? 'push' : depth < prev.depth ? 'pop' : 'tab';
  }
  prev = { key, tab, depth };
  if (kind) {
    root.classList.remove('vt-push', 'vt-pop', 'vt-tab'); root.classList.add('vt-' + kind);
    document.startViewTransition(draw).finished.finally(() => root.classList.remove('vt-' + kind));
  } else draw();
}
function wire() {
  const [r, a] = parse();
  if (role() === 'guest' && (!r || r === 'home')) wireGuestHome();
  const on = (id, ev, fn) => { const el = document.getElementById(id); if (el) el.addEventListener(ev, fn); };
  on('copyZelle', 'click', async () => { try { await navigator.clipboard.writeText(LINKS.zelle); haptic(); toast(t('Zelle email copied')); } catch { toast(LINKS.zelle); } });
  document.querySelectorAll('[data-role]').forEach((b) => { b.onclick = () => {
    if (b.dataset.role === role()) return;
    haptic(); ls.set('role', b.dataset.role); prev = null;
    const go = () => { location.hash = '#/settings'; render({ quiet: true }); };
    if (document.startViewTransition && !reduceMotion()) { root.classList.add('vt-tab'); document.startViewTransition(go).finished.finally(() => root.classList.remove('vt-tab')); } else go();
  }; });
  document.querySelectorAll('[data-lang]').forEach((b) => { b.onclick = async () => {
    ls.set('lang', b.dataset.lang); root.lang = b.dataset.lang; root.dir = b.dataset.lang === 'ar' ? 'rtl' : 'ltr';
    await loadArabic(); haptic(); render({ quiet: true });
  }; });
  on('dn', 'click', (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const toDark = root.dataset.theme !== 'dark';
    e.currentTarget.classList.toggle('on', toDark);
    haptic();
    setTimeout(() => liquidSwitch(() => { ls.set('appearance', toDark ? 'dark' : 'light'); setTheme(); render({ quiet: true }); },
      { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }), 180);
  });
  on('usePhone', 'click', (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    haptic(); liquidSwitch(() => { ls.set('appearance', 'system'); setTheme(); render({ quiet: true }); }, { x: rect.left + 30, y: rect.top + rect.height / 2 });
  });
  document.querySelectorAll('[data-pick]').forEach((b) => { b.onclick = () => {
    ls.set(a === 'light' ? 'lightTheme' : 'darkTheme', b.dataset.pick); haptic(); setTheme(); render({ quiet: true });
  }; });
  document.querySelectorAll('[data-kind]').forEach((b) => { b.onclick = () => { fb.kind = b.dataset.kind; fb.error = ''; haptic(); render({ quiet: true }); }; });
  on('fbMsg', 'input', (e) => {
    fb.message = e.target.value.slice(0, 2000);
    document.getElementById('fbCount').textContent = `${fb.message.length} / 2000`;
    const s = document.getElementById('fbSend'); if (s) s.disabled = !fb.message.trim() || fb.sending;
  });
  on('fbDetails', 'change', (e) => { fb.details = e.target.checked; render({ quiet: true }); });
  on('fbSend', 'click', sendFeedback);
  on('fbMore', 'click', () => { fb.sent = false; render({ quiet: true }); });
  on('saveCode', 'click', () => {
    const code = document.getElementById('code').value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length < 6) { document.getElementById('codeErr').hidden = false; return; }
    ls.set('parentLinkCode', code); haptic(); location.hash = '#/home';
  });
  on('unlink', 'click', () => { if (confirm(t('Remove the link code?'))) { localStorage.removeItem('parentLinkCode'); render({ quiet: true }); } });
  on('addLog', 'click', () => {
    const h = parseFloat(document.getElementById('hrs').value);
    if (!(h > 0 && h <= 12)) { document.getElementById('hrs').focus(); return; }
    const log = ls.json('studyLog', []);
    log.push({ date: new Date().toISOString(), subject: document.getElementById('subj').value.trim().slice(0, 60), hours: h });
    ls.put('studyLog', log); haptic(); render({ quiet: true });
  });
}

window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
document.getElementById('tabbar').addEventListener('click', (e) => {
  const a = e.target.closest('a'); if (!a) return;
  haptic();
  if (location.hash === a.getAttribute('href')) window.scrollTo({ top: 0, behavior: 'smooth' });
});
let lastCheck = Date.now();
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && Date.now() - lastCheck > 5 * 60 * 1000) { lastCheck = Date.now(); loadData(); refreshHijri(); }
});

(async function boot() {
  await loadArabic();
  setTheme();
  render();
  startSplash();
  loadData();
  refreshHijri();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
