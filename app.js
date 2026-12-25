/* Al-Hikmah web app: the Guest side of the iPhone app, for any phone's browser.
   Opened in a browser tab it shows how to install it; opened from the Home Screen it is the app. */
'use strict';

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

/* ---------- outline icons (like the app's SF Symbols) ---------- */
const ICONS = {
  house: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/>',
  heart: '<path d="M12 20s-7.5-4.6-9.3-9.2C1.4 7.4 3.6 4 7 4c2 0 3.4 1.1 5 3 1.6-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8C19.5 15.4 12 20 12 20z"/>',
  ellipsis: '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
  chev: '<path d="m9 5 7 7-7 7"/>',
  back: '<path d="m15 5-7 7 7 7"/>',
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
};
const icon = (name) => `<span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[name] || ''}</svg></span>`;
document.querySelectorAll('[data-icon]').forEach((el) => { el.outerHTML = icon(el.dataset.icon); });

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeURL = (u) => { try { const x = new URL(u, location.href); return ['https:', 'http:', 'mailto:', 'tel:'].includes(x.protocol) ? x.href : '#'; } catch { return '#'; } };
const ext = (u) => `href="${esc(safeURL(u))}" target="_blank" rel="noopener"`;
const $view = document.getElementById('view');

function haptic() { if (navigator.vibrate) navigator.vibrate(8); }
function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.append(t); setTimeout(() => t.remove(), 2300); }

/* ---------- data: copied from the institute's site by a scheduled job (data/site.json) ---------- */
let DATA = null;
try { DATA = JSON.parse(localStorage.getItem('site') || 'null'); } catch { DATA = null; }
let loadFailed = false;
async function loadData() {
  try {
    const r = await fetch('data/site.json', { cache: 'no-cache' });
    if (!r.ok) throw new Error(r.status);
    DATA = await r.json();
    localStorage.setItem('site', JSON.stringify(DATA));
    loadFailed = false;
  } catch { loadFailed = !DATA; }
  render();
}

/* ---------- dates: Islamic date from the Central Hilal Committee, like the app ---------- */
const HIJRI_MONTHS = ['Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 'Jumada al-Ula', 'Jumada al-Thani', 'Rajab', 'Shaban', 'Ramadan', 'Shawwal', 'Dhul Qadah', 'Dhul Hijjah'];
const dayKey = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const dayNum = (d) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);

function ummAlQura(d) {
  try {
    return new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' })
      .format(d).replace(/\s*AH$/, '');
  } catch { return ''; }
}
function hijriToday() {
  const now = new Date();
  try {
    const s = JSON.parse(localStorage.getItem('hijriStart') || 'null'); // {start: dayNum of the 1st, month, year}
    if (s) {
      const day = dayNum(now) - s.start + 1;
      if (day >= 1 && day <= 30) return `${day} ${s.month} ${s.year}`;
    }
  } catch { /* fall through */ }
  return ummAlQura(now);
}
async function refreshHijri() {
  try {
    const r = await fetch('https://hilalcommittee.org/', { cache: 'no-cache' });
    const h = await r.text();
    const m = h.match(/class="IDate"[^>]*>\s*(\d{1,2})\s+([^<\d]+?)\s+(\d{4})\s*</);
    if (!m) return;
    const day = parseInt(m[1], 10);
    localStorage.setItem('hijriStart', JSON.stringify({ start: dayNum(new Date()) - day + 1, month: m[2].trim(), year: m[3] }));
    const el = document.querySelector('.hijri-text');
    if (el) el.textContent = hijriToday();
  } catch { /* offline: keep the saved start or Umm al-Qura */ }
}

/* ---------- menu (same order as the app's More tab) ---------- */
const MENU = [
  { id: 'about', title: 'About us', icon: 'info', detail: 'Mission & Vision, Faculty', children: [
    { id: 'mission', title: 'Mission & Vision', icon: 'globe', detail: 'Why Al-Hikmah exists', page: 'mission' },
    { id: 'faculty', title: 'Faculty', icon: 'people', detail: 'Our teachers and their biographies', route: '#/faculty' },
  ] },
  { id: 'events', title: 'Events', icon: 'calendar', detail: 'Community Events and the Sisterhood', children: [
    { id: 'community', title: 'Community Events', icon: 'people', detail: 'Gatherings for the whole community', page: 'community-events' },
    { id: 'sisterhood', title: 'Al-Hikmah Sisterhood', icon: 'heart', detail: 'Programs for the sisters', page: 'al-hikmah-sisterhood' },
  ] },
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
    { id: 'saturday', title: 'Saturday Class', icon: 'calendar', detail: 'Adult Saturday classes', page: 'saturday-class' },
  ] },
  { id: 'blog', title: 'Writing Blog', icon: 'pencil', detail: 'Articles from our writing blog', page: 'writing-blog' },
  { id: 'ask', title: 'Ask a Question', icon: 'question', detail: 'Ask our scholars (Q&A and ifta)', page: 'q-a-ifta' },
  { id: 'contact', title: 'Contact us', icon: 'envelope', detail: 'Address, phone and email', route: '#/contact' },
  { id: 'register', title: 'Register', icon: 'personplus', detail: 'Member sign-in and registration', url: LINKS.register },
  { id: 'settings', title: 'Settings', icon: 'gear', detail: 'Appearance and installing the app', route: '#/settings' },
];

const hrefFor = (e) => e.children ? `href="#/more/${e.id}"` : e.page ? `href="#/page/${e.page}"` : e.route ? `href="${e.route}"` : ext(e.url);

/* ---------- screens ---------- */
function topbar(backHref, label = 'Back') {
  return `<div class="topbar"><a class="back" href="${backHref}">${icon('back')}<span>${esc(label)}</span></a></div>`;
}

function homeView() {
  const programs = DATA?.programs || [];
  const faculty = DATA?.faculty || [];
  const b = DATA?.building || { raised: 425000, goal: 815000 };
  const pct = Math.round((b.raised / b.goal) * 100);
  const money = (n) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  const today = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const first = programs[0];
  return `
  <header class="home-head">
    <img class="home-logo logo-light" src="img/logo-wide.png" alt="Al-Hikmah Institute">
    <img class="home-logo logo-dark" src="img/logo-wide-dark.png" alt="Al-Hikmah Institute">
    <div class="dates"><span>${esc(today)}</span><span class="hijri">${icon('moon')}<span class="hijri-text">${esc(hijriToday())}</span></span></div>
  </header>
  ${programs.length ? `
  <section class="flyers" aria-label="Programs">
    <div class="flyer-glow" style="background-image:url('${esc(safeURL(first.image))}')"></div>
    <div class="flyer-track" id="flyers">
      ${programs.map((p, i) => `<div class="flyer" data-i="${i}"><img src="${esc(safeURL(p.image))}" alt="${esc(p.title)}" ${i ? 'loading="lazy"' : ''}></div>`).join('')}
    </div>
    <div class="dots" aria-hidden="true">${programs.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>
    <div class="program-name" id="pname">${esc(first.title)}</div>
    <div class="enroll"><a class="btn" id="enroll" ${ext(first.link)}>Enroll Now</a></div>
  </section>` : `<div class="page"><div class="skeleton" style="height:360px;margin-top:28px"></div></div>`}

  <section class="section page" style="padding-top:0">
    <a class="link-head" href="#/faculty"><h2 class="h-section" style="margin:0">Meet the faculty</h2>${icon('chev').replace('class="ico"', 'class="ico chev"')}</a>
    <div class="card list" style="margin-top:12px">
      ${faculty.length ? faculty.map((m) => `<a class="row" href="#/faculty/${encodeURIComponent(m.id)}"><div class="grow"><div class="t">${esc(m.name)}</div><div class="s">${esc(m.role)}</div></div>${icon('chev').replace('class="ico"', 'class="ico chev"')}</a>`).join('')
        : '<div class="pad"><div class="skeleton" style="height:120px"></div></div>'}
    </div>
  </section>

  <section class="section page" style="padding-top:0">
    <h2 class="h-section">Support us</h2>
    <div class="card pad">
      <div class="bld-top"><b>New building</b><span>${pct}%</span></div>
      <div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
      <p class="small muted" style="margin:0 0 16px">${money(b.raised)} of the ${money(b.goal)} loan is paid off. Help free the building that teaches the next generation.</p>
      <a class="btn wide" href="#/donate">${icon('heart')}Donate Now</a>
    </div>
  </section>
  ${loadFailed ? '<div class="note card">No connection. Pull down or reopen to try again.</div>' : ''}`;
}

function wireHome() {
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
    document.getElementById('pname').textContent = programs[i].title;
    document.getElementById('enroll').href = safeURL(programs[i].link);
    glow.style.backgroundImage = `url('${safeURL(programs[i].image)}')`;
  };
  track.addEventListener('scroll', () => show(Math.round(track.scrollLeft / track.clientWidth)), { passive: true });
  // 15 s auto-swipe that pauses while touched, like the app.
  let touched = false, timer;
  const arm = () => { clearInterval(timer); timer = setInterval(() => {
    if (touched || document.hidden || !document.body.contains(track)) return;
    const next = (current + 1) % programs.length;
    track.scrollTo({ left: next * track.clientWidth, behavior: next ? 'smooth' : 'auto' });
  }, 15000); };
  track.addEventListener('touchstart', () => { touched = true; }, { passive: true });
  track.addEventListener('touchend', () => { touched = false; arm(); }, { passive: true });
  arm();
}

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
  <header class="donate-hero">
    <h1>Donate</h1>
    <p>Prophet Mu\u1E25ammad \uFDFA said: \u201CAll\u0101h \uFDFB said: \u2018Spend, O son of \u0100dam, and I shall spend on you.\u2019\u201D (Bukh\u0101r\u012B)</p>
  </header>
  <div class="dcards">
    ${opts.map((o) => `<div class="card dcard">${icon(o.icon)}<h3>${esc(o.title)}</h3>${o.sub ? `<div class="sub">${esc(o.sub)}</div>` : ''}<p>${esc(o.text)}</p><a class="btn wide" ${ext(o.url)}>${esc(o.button)}</a></div>`).join('')}
    <div class="card pad zelle"><div><div style="font-weight:600">Zelle</div><div class="small muted">${esc(LINKS.zelle)}</div></div><button class="btn" id="copyZelle" style="min-height:40px;padding:0 16px;font-size:15px">${icon('copy')}Copy</button></div>
  </div>`;
}

function moreView(groupId) {
  const group = groupId ? MENU.find((m) => m.id === groupId) : null;
  const entries = group ? group.children : MENU;
  return `
  ${group ? topbar('#/more', 'More') : ''}
  <div class="page">
    ${group ? '' : '<div class="eyebrow">More</div>'}
    <h1 class="h-large">${esc(group ? group.title : 'Institute & Settings')}</h1>
    <div class="mcards">
      ${entries.map((e) => `<a class="card mcard" ${hrefFor(e)}><span class="tile">${icon(e.icon)}</span><span class="grow"><div class="t">${esc(e.title)}</div><div class="s">${esc(e.detail)}</div></span>${icon('chev').replace('class="ico"', 'class="ico chev"')}</a>`).join('')}
      ${groupId === 'events' ? `<a class="card mcard" ${ext(LINKS.whatsapp)}><span class="tile">${icon('chat')}</span><span class="grow"><div class="t">WhatsApp channel</div><div class="s">Announcements from Al Hikmah</div></span>${icon('chev').replace('class="ico"', 'class="ico chev"')}</a>` : ''}
    </div>
  </div>`;
}

function parentOf(slug) {
  for (const m of MENU) for (const c of m.children || []) if (c.page === slug) return [`#/more/${m.id}`, m.title];
  return ['#/more', 'More'];
}

// Website links that have a page in the app open here; everything else opens in the browser.
function inline(text) {
  const pages = DATA?.pages || {};
  return esc(text).replace(/\[\[([^|\]]+)\|([^\]]*)\]\]/g, (_, href, label) => {
    const raw = href.replace(/&amp;/g, '&');
    const slug = (raw.match(/alhikmahinstitute\.org\/([^/?#]+)\/?$/) || [])[1];
    if (slug && pages[slug]) return `<a href="#/page/${slug}">${label}</a>`;
    if (raw === '#' || raw.startsWith('#')) return label;
    return `<a ${ext(raw)}>${label}</a>`;
  });
}

function siteView(slug) {
  const page = DATA?.pages?.[slug];
  const [back, backLabel] = parentOf(slug);
  if (!page) return `${topbar(back, backLabel)}<div class="page"><div class="skeleton" style="height:240px"></div></div>`;
  let html = '', inList = false;
  const norm = (x) => String(x || '').toLowerCase().replace(/[^a-z0-9\u0100-\u024f]/g, '');
  const blocks = page.blocks.filter((b, i) => !(i < 3 && b.t === 'h' && norm(b.x) === norm(page.title)));
  for (const b of blocks) {
    if (b.t !== 'li' && inList) { html += '</ul>'; inList = false; }
    if (b.t === 'h') html += `<h${Math.min(4, Math.max(2, b.l))}>${esc(b.x)}</h${Math.min(4, Math.max(2, b.l))}>`;
    else if (b.t === 'p') html += `<p>${inline(b.x)}</p>`;
    else if (b.t === 'li') { if (!inList) { html += '<ul>'; inList = true; } html += `<li>${inline(b.x)}</li>`; }
    else if (b.t === 'img') html += `<img src="${esc(safeURL(b.src))}" alt="${esc(b.alt)}" loading="lazy">`;
    else if (b.t === 'btn' && !b.href.startsWith('#')) html += `<p><a class="btn" ${ext(b.href)}>${esc(b.x)}</a></p>`;
  }
  if (inList) html += '</ul>';
  return `${topbar(back, backLabel)}<article class="page site"><h1 class="h-large">${esc(page.title)}</h1>${html}
    <p class="site-foot">From <a ${ext(page.url)}>alhikmahinstitute.org</a>.</p></article>`;
}

function facultyView() {
  const list = DATA?.faculty || [];
  return `${topbar('#/home', 'Home')}<div class="page"><h1 class="h-large">Faculty</h1>
    <div class="card list">${list.map((m) => `<a class="row" href="#/faculty/${encodeURIComponent(m.id)}"><div class="grow"><div class="t">${esc(m.name)}</div><div class="s">${esc(m.role)}</div></div>${icon('chev').replace('class="ico"', 'class="ico chev"')}</a>`).join('')}</div></div>`;
}

function teacherView(id) {
  const m = (DATA?.faculty || []).find((x) => x.id === id);
  if (!m) return facultyView();
  const bio = (m.bio || m.summary || '').split(/\n{2,}/).map((p) => `<p>${esc(p)}</p>`).join('');
  return `${topbar('#/faculty', 'Faculty')}<article class="page"><h1 class="h-large">${esc(m.name)}</h1><div class="role">${esc(m.role)}</div><div class="card pad bio">${bio}</div></article>`;
}

function contactView() {
  return `${topbar('#/more', 'More')}<div class="page"><h1 class="h-large">Contact us</h1>
    <div class="card list">
      <a class="row" href="${LINKS.tel}"><span class="tile">${icon('phone')}</span><div class="grow"><div class="t">${esc(LINKS.phone)}</div><div class="s">Call us</div></div></a>
      <a class="row" href="mailto:${LINKS.email}"><span class="tile">${icon('envelope')}</span><div class="grow"><div class="t">${esc(LINKS.email)}</div><div class="s">Email us</div></div></a>
    </div>
    <div class="set-label">Follow us</div>
    <div class="card list">
      <a class="row" ${ext(LINKS.youtube)}><span class="tile">${icon('play')}</span><div class="grow t">YouTube</div>${icon('chev').replace('class="ico"', 'class="ico chev"')}</a>
      <a class="row" ${ext(LINKS.instagram)}><span class="tile">${icon('camera')}</span><div class="grow t">Instagram</div>${icon('chev').replace('class="ico"', 'class="ico chev"')}</a>
      <a class="row" ${ext(LINKS.facebook)}><span class="tile">${icon('globe')}</span><div class="grow t">Facebook</div>${icon('chev').replace('class="ico"', 'class="ico chev"')}</a>
      <a class="row" ${ext(LINKS.whatsapp)}><span class="tile">${icon('chat')}</span><div class="grow t">WhatsApp channel</div>${icon('chev').replace('class="ico"', 'class="ico chev"')}</a>
    </div></div>`;
}

function settingsView() {
  const a = localStorage.getItem('appearance') || 'system';
  const checked = DATA?.checked ? new Date(DATA.checked).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '—';
  return `${topbar('#/more', 'More')}<div class="page"><h1 class="h-large">Settings</h1>
    <div class="set-label">Appearance</div>
    <div class="seg" role="radiogroup" aria-label="Appearance">
      ${[['system', 'Automatic'], ['light', 'Light'], ['dark', 'Dark']].map(([v, l]) => `<button role="radio" aria-checked="${a === v}" class="${a === v ? 'on' : ''}" data-appearance="${v}">${l}</button>`).join('')}
    </div>
    <div class="set-label">App</div>
    <div class="card list">
      <a class="row" href="#/install"><span class="tile">${icon('plussq')}</span><div class="grow"><div class="t">Add to Home Screen</div><div class="s">How to install this app on your phone</div></div>${icon('chev').replace('class="ico"', 'class="ico chev"')}</a>
      <a class="row" ${ext(SITE)}><span class="tile">${icon('globe')}</span><div class="grow"><div class="t">alhikmahinstitute.org</div><div class="s">The institute's website</div></div>${icon('chev').replace('class="ico"', 'class="ico chev"')}</a>
    </div>
    <p class="small muted" style="margin:16px 4px">Website last checked ${esc(checked)}.</p></div>`;
}

/* ---------- install screen ---------- */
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
    steps = `<li><span class="n">1</span><span class="txt">Tap <b>Install</b> below, then confirm.</span></li>
      <li><span class="n">2</span><span class="txt">Open <b>Al Hikmah</b> from your Home Screen or apps.</span></li>`;
  } else if (isAndroid) {
    steps = `<li><span class="n">1</span><span class="txt">Tap the <span class="kbd">${icon('dots3')}</span> menu in Chrome.</span></li>
      <li><span class="n">2</span><span class="txt">Tap <b>Add to Home screen</b> or <b>Install app</b>.</span></li>
      <li><span class="n">3</span><span class="txt">Open <b>Al Hikmah</b> from your Home Screen.</span></li>`;
  } else {
    steps = `<li><span class="n">1</span><span class="txt">Open this page on your iPhone in <b>Safari</b>.<small>${esc(location.href.split('#')[0])}</small></span></li>
      <li><span class="n">2</span><span class="txt">Follow the steps shown there to add it to your Home Screen.</span></li>`;
  }
  return `
    <img class="logo logo-light" src="img/logo-square.png" alt="Al-Hikmah Institute">
    <img class="logo logo-dark" src="img/logo-wide-dark.png" alt="Al-Hikmah Institute" style="width:260px;margin-top:40px">
    <h1>Add Al Hikmah to your Home Screen</h1>
    <p class="lead">It opens full screen like an app, with programs, faculty, events and donations from the institute.</p>
    <ol class="steps card">${steps}</ol>
    ${deferredPrompt && !isIOS ? '<button class="btn wide" id="doInstall" style="max-width:400px;margin-top:20px">Install</button>' : ''}
    <div class="install-alt"><button id="skipInstall">Use it in the browser instead</button></div>
    ${pointer}`;
}

function showInstall() {
  const box = document.getElementById('install');
  box.innerHTML = installHTML();
  box.hidden = false;
  document.body.classList.add('installing');
  document.getElementById('skipInstall').onclick = () => { sessionStorage.setItem('skipInstall', '1'); hideInstall(); };
  const b = document.getElementById('doInstall');
  if (b) b.onclick = async () => { deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; showInstall(); };
}
function hideInstall() {
  document.getElementById('install').hidden = true;
  document.body.classList.remove('installing');
  if (location.hash === '#/install') location.hash = '#/home'; else render();
}

/* ---------- router ---------- */
let lastTab = 'home';
function render() {
  const parts = (location.hash || '#/home').slice(2).split('/').map(decodeURIComponent);
  const [r, a] = parts;
  if (r === 'install') { showInstall(); return; }
  if (document.documentElement.dataset.mode === 'browser' && !sessionStorage.getItem('skipInstall')) { showInstall(); return; }
  let html, tab = r;
  switch (r) {
    case 'donate': html = donateView(); break;
    case 'more': html = moreView(a); break;
    case 'page': html = siteView(a); tab = 'more'; break;
    case 'faculty': html = a ? teacherView(a) : facultyView(); tab = lastTab === 'more' ? 'more' : 'home'; break;
    case 'contact': html = contactView(); tab = 'more'; break;
    case 'settings': html = settingsView(); tab = 'more'; break;
    default: html = homeView(); tab = 'home';
  }
  lastTab = tab;
  $view.innerHTML = html;
  document.querySelectorAll('#tabbar a').forEach((t) => t.classList.toggle('on', t.dataset.tab === tab));
  if (tab === 'home' && (!r || r === 'home')) wireHome();
  const z = document.getElementById('copyZelle');
  if (z) z.onclick = async () => { try { await navigator.clipboard.writeText(LINKS.zelle); haptic(); toast('Zelle email copied'); } catch { toast(LINKS.zelle); } };
  document.querySelectorAll('[data-appearance]').forEach((btn) => btn.onclick = () => { localStorage.setItem('appearance', btn.dataset.appearance); applyTheme(); haptic(); render(); });
}

function applyTheme() {
  const s = localStorage.getItem('appearance') || 'system';
  const dark = s === 'dark' || (s === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', dark ? '#000000' : '#F6F5F1'));
}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);

let lastPath = location.hash;
window.addEventListener('hashchange', () => {
  const sameScreen = lastPath === location.hash;
  lastPath = location.hash;
  render();
  if (!sameScreen) window.scrollTo(0, 0);
});
document.getElementById('tabbar').addEventListener('click', (e) => {
  const a = e.target.closest('a'); if (!a) return;
  haptic();
  if (location.hash === a.getAttribute('href')) window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Re-check when the app comes back after a while (like the app's 5-minute rule).
let lastCheck = Date.now();
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && Date.now() - lastCheck > 5 * 60 * 1000) { lastCheck = Date.now(); loadData(); refreshHijri(); }
});

render();
loadData();
refreshHijri();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
