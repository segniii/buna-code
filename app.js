(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const app = $('#app');
const KEY = 'buna-code.progress.v1';
const pad = n => String(n).padStart(2, '0');
const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const dayDiff = (a, b) => Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 864e5);
const shuffle = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const norm = s => String(s == null ? '' : s).replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').trim();

const LANG = { python: 'Python', javascript: 'JavaScript', r: 'R', sql: 'SQL', html: 'HTML', css: 'CSS', java: 'Java' };
const TAG = { python: 'py', javascript: 'js', r: 'R', sql: 'sql', html: '&lt;/&gt;', css: 'css', java: 'java' };
const INDENT = { python: '    ', javascript: '  ', r: '  ', sql: '  ', html: '  ', css: '  ', java: '    ' };
const WEB = { html: true, css: true }; // these render as a live page preview instead of printed output
const PLAY_LANGS = ['python', 'javascript', 'r', 'sql', 'html', 'java'];

/* ---------------- pictures ---------------- */
// Everything is drawn by hand as SVG. The jebena's own center (0,0) is the middle of its round body, which is
// 200 units wide; the sini's (0,0) is the middle of its rim. The opening pour (see "opening pour") uses both.
// Shared paints, added to the page once.
const PAINTS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <radialGradient id="jbody" cx=".34" cy=".28" r=".82"><stop offset="0" stop-color="#7a5a4d"/><stop offset=".28" stop-color="#452e27"/><stop offset=".68" stop-color="#23140f"/><stop offset="1" stop-color="#120907"/></radialGradient>
  <linearGradient id="jneck"><stop offset="0" stop-color="#1b0f0c"/><stop offset=".28" stop-color="#6d5045"/><stop offset=".5" stop-color="#38241e"/><stop offset="1" stop-color="#130a08"/></linearGradient>
  <linearGradient id="jspout" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d5045"/><stop offset=".45" stop-color="#2e1c17"/><stop offset="1" stop-color="#150b09"/></linearGradient>
  <radialGradient id="jshine"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <radialGradient id="jteal"><stop offset="0" stop-color="#1c8a78" stop-opacity=".6"/><stop offset="1" stop-color="#1c8a78" stop-opacity="0"/></radialGradient>
  <linearGradient id="scup"><stop offset="0" stop-color="#e9e6e0"/><stop offset=".25" stop-color="#ffffff"/><stop offset=".62" stop-color="#f7f5f1"/><stop offset="1" stop-color="#bccfcd"/></linearGradient>
  <radialGradient id="ssaucer"><stop offset="0" stop-color="#0b4f50"/><stop offset=".55" stop-color="#14777a"/><stop offset="1" stop-color="#2a9b99"/></radialGradient>
  <radialGradient id="scoffee"><stop offset="0" stop-color="#4a2415"/><stop offset=".72" stop-color="#5f3019"/><stop offset="1" stop-color="#b57a45"/></radialGradient>
  <clipPath id="sinside"><ellipse rx="54" ry="12"/></clipPath>
  <clipPath id="jclip"><circle r="100"/></clipPath>
</defs></svg>`;

// The jebena: dark glossy clay, tall flared neck, side handle, low spout, cut lines and dots, red patterned stopper.
const JEBENA = `
  <path d="M20-152C52-206 128-188 114-122C109-98 98-82 80-60" fill="none" stroke="#160c0a" stroke-width="21" stroke-linecap="round"/>
  <path d="M28-161C58-198 112-184 107-128" fill="none" stroke="#7a5d51" stroke-width="5" stroke-linecap="round" opacity=".75"/>
  <path d="M-78-52C-98-42-113-39-130-42Q-139-35-132-24C-114-17-100 0-80 26Z" fill="url(#jspout)"/>
  <ellipse cx="-133" cy="-33" rx="4" ry="8.5" transform="rotate(-14 -133 -33)" fill="#0b0504" stroke="#7a5d51" stroke-width="1.5"/>
  <circle r="100" fill="url(#jbody)"/>
  <g clip-path="url(#jclip)">
    <ellipse cx="74" cy="34" rx="26" ry="66" transform="rotate(26 74 34)" fill="url(#jteal)" opacity=".7"/>
    <ellipse cx="-62" cy="-58" rx="34" ry="30" fill="url(#jteal)"/>
    <g fill="none" stroke="#a58675" stroke-width="1.8" opacity=".75">
      <path d="M-64-74Q0-42 64-74M-70-69Q0-35 70-69"/>
      <path d="M-98-22Q0 26 98-22M-99-14Q0 35 99-14"/>
      <path d="M-86-50Q0 0 86-50" opacity=".6"/>
      <path d="M-83-47L-72-13L-58-36L-44 0L-29-28L-14 7L0-25L14 7L29-28L44 0L58-36L72-13L83-47" stroke-linejoin="round"/>
    </g>
    <g fill="#c9a995" opacity=".8">${[[-72, -30], [-58, -18], [-44, -17], [-29, -9], [-14, -11], [0, -4], [14, -11], [29, -9], [44, -17], [58, -18], [72, -30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.9"/><circle cx="${x - 3.5}" cy="${y + (Math.round((x + 72) / 14) % 2 ? 6 : -6)}" r="1.4"/><circle cx="${x + 3.5}" cy="${y + (Math.round((x + 72) / 14) % 2 ? 6 : -6)}" r="1.4"/>`).join('')}</g>
    <path d="M-70 66Q0 108 72 62" fill="none" stroke="#7a5d51" stroke-width="3" opacity=".45"/>
  </g>
  <ellipse cx="-40" cy="-56" rx="30" ry="15" transform="rotate(-36 -40 -56)" fill="url(#jshine)"/>
  <ellipse cx="-56" cy="38" rx="9" ry="24" transform="rotate(24 -56 38)" fill="url(#jshine)" opacity=".5"/>
  <path d="M-60-79C-32-92-22-128-25-165C-27-186-33-198-40-206L40-206C33-198 27-186 25-165C22-128 32-92 60-79Q0-48-60-79Z" fill="url(#jneck)"/>
  <path d="M-43-87Q0-66 43-87M-33-96Q0-81 33-96M-29-104Q0-90 29-104M-27-112Q0-99 27-112" fill="none" stroke="#a58675" stroke-width="1.7" opacity=".7"/>
  <ellipse cy="-206" rx="40" ry="10.5" fill="#0d0605" stroke="#7a5d51" stroke-width="2.5"/>
  <path d="M-26-203L-29-219L-7-268L24-222L25-203Q0-192-26-203Z" fill="#c3163a"/>
  <path d="M-7-268L-29-219L-10-212Z" fill="#e2385c"/><path d="M-7-268L24-222L10-211Z" fill="#a10f2c"/>
  <path d="M-10-212L10-211L6-197L-8-197Z" fill="#d92a4e"/>
  <path d="M-15-240L-21-226L-13-222ZM2-246L13-231L5-224ZM-20-216L-12-211L-15-202ZM13-216L21-219L21-206Z" fill="#12463a"/>
  <path d="M-8-240L-3-230L-7-220L-11-229Z" fill="#e8c98d"/>
  <path d="M-39-204A40 10.5 0 0 0 39-204" fill="none" stroke="#8a6b5d" stroke-width="3.5" stroke-linecap="round"/>`;

// The sini: a small cup with no handle. Green tulips and dark red leaves on white, on a teal saucer.
const tulip = (x, k) => `<g transform="translate(${x} 0) scale(${k} 1)"><path d="M-7 25Q-9 38 0 40Q9 38 7 25L3.5 30L0 24L-3.5 30Z" fill="#dff0e6" stroke="#14805c" stroke-width="2" stroke-linejoin="round"/><path d="M0 40V62M-5 46H5M-5 51H5M-4 56H4" stroke="#7d1420" stroke-width="2" stroke-linecap="round"/></g>`;
const leaf = (x, k) => `<path d="M0 25Q7 41 0 58Q-7 41 0 25Z" transform="translate(${x} 0) scale(${k} 1)" fill="#7d1420"/>`;
const SINI = `
  <ellipse cy="79" rx="90" ry="21" fill="#d8c8ae"/>
  <ellipse cy="74" rx="90" ry="21" fill="#f3e9d8"/><ellipse cy="73" rx="85" ry="18.5" fill="url(#ssaucer)"/>
  <ellipse cy="74" rx="52" ry="10" fill="none" stroke="#7fd0c6" stroke-width="1.5" opacity=".5"/>
  <ellipse cx="8" cy="76" rx="42" ry="8" fill="#062f31" opacity=".55"/>
  <path d="M-58 0C-55 28-43 53-28 70Q0 81 28 70C43 53 55 28 58 0Z" fill="url(#scup)" stroke="#a48b6d" stroke-width="1"/>
  ${tulip(-37, .7)}${leaf(-20, .85)}${tulip(0, 1)}${leaf(20, .85)}${tulip(37, .7)}
  <path d="M-57 7A57.5 14 0 0 0 57 7" fill="none" stroke="#8a4a35" stroke-width="1.6"/>
  <ellipse rx="58" ry="14" fill="#fff" stroke="#a48b6d" stroke-width="1"/><ellipse rx="54" ry="12" fill="#cfc6b8"/>
  <g clip-path="url(#sinside)"><ellipse class="brew" rx="54" ry="12" fill="url(#scoffee)"/>
    <g class="foam" fill="#d8a670" opacity=".8"><circle cx="-34" cy="2" r="2"/><circle cx="-26" cy="6" r="1.4"/><circle cx="30" cy="-4" r="1.8"/><circle cx="38" cy="1" r="1.3"/><circle cx="12" cy="7" r="1.5"/><circle cx="-8" cy="-7" r="1.3"/></g></g>`;

// The same cup with fewer, bolder details, for small sizes.
const miniSini = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cy="74" rx="86" ry="20" fill="#14777a" stroke="#f3e9d8" stroke-width="6"/>
  <path d="M-58 0C-55 28-43 53-28 70Q0 81 28 70C43 53 55 28 58 0Z" fill="#fff" stroke="#4a2415" stroke-width="7" stroke-linejoin="round"/>
  <path d="M-11 24Q-13 42 0 45Q13 42 11 24L5 32L0 23L-5 32Z" fill="#14805c"/><path d="M0 44V63" stroke="#7d1420" stroke-width="6" stroke-linecap="round"/>
  <path d="M-30 23Q-19 40-24 56Q-37 42-30 23ZM30 23Q19 40 24 56Q37 42 30 23Z" fill="#b3121d"/>
  <ellipse rx="58" ry="14" fill="#5f3019" stroke="#4a2415" stroke-width="7"/></g>`;

// Woven grass ring that the round-bottomed jebena stands on. The front half is separate so the pot can sit inside it.
const ringBand = (front) => {
  const c = ['#c3163a', '#e8d3a4', '#14805c', '#e8d3a4', '#c3163a', '#e8d3a4', '#5b2a5e', '#e8d3a4'];
  let out = '';
  for (let i = 0; i < 24; i++) {
    const a = Math.PI * (front ? i : i + 24) / 24, b = a + Math.PI / 24 + .01;
    const pt = (t, rx, ry, dy) => `${(rx * Math.cos(t)).toFixed(1)} ${(ry * Math.sin(t) + dy).toFixed(1)}`;
    out += `<path d="M${pt(a, 72, 17, 0)}L${pt(b, 72, 17, 0)}L${pt(b, 76, 19, 24)}L${pt(a, 76, 19, 24)}Z" fill="${c[Math.floor(i / 2) % 8]}" stroke="#6b3b24" stroke-opacity=".35" stroke-width="1"/>`;
  }
  return out;
};
const RING_FRONT = ringBand(true);
// A round backdrop edged like the tibeb: red points and gold beads.
const halo = (() => {
  let tri = '', dots = '';
  for (let i = 0; i < 48; i++) {
    const p = (k, r) => { const a = Math.PI * 2 * k / 48; return `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`; };
    tri += `M${p(i, 142)}L${p(i + .5, 154)}L${p(i + 1, 142)}Z`;
    const [x, y] = p(i, 153).split(' '); dots += `<circle cx="${x}" cy="${y}" r="1.7"/>`;
  }
  return `<g transform="translate(210 162)"><circle r="136" fill="var(--sun)"/><circle r="139" fill="none" stroke="#b3121d" stroke-width="8"/><circle r="139" fill="none" stroke="#e3c48c" stroke-width="2.4" stroke-dasharray="2.4 6.7" stroke-linecap="round"/><path d="${tri}" fill="#b3121d"/><g fill="#c9a565">${dots}</g></g>`;
})();

const ICON = {
  logo: `<svg viewBox="0 0 48 48" aria-hidden="true">${miniSini(24, 19, .265)}<path d="M18 12c-2-2.5 2-4 0-7M24 12c-2-2.5 2-4 0-7M30 12c-2-2.5 2-4 0-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".45"/></svg>`,
  bean: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="12" rx="7" ry="9.5" transform="rotate(30 12 12)" fill="#6b3b24"/><path d="M8.5 18.5c3-3.5 0-8.5 7-13" stroke="#d9a07a" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 2 4 14h7l-1.5 8L19 10h-7z" fill="#c9a565"/></svg>',
  cloud: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18h10.5a4 4 0 0 0 .4-8 6 6 0 0 0-11.6 1.5A3.3 3.3 0 0 0 7 18z" fill="#fff" stroke="#b3121d" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.5 13.5l2 2 3.5-4" fill="none" stroke="#b3121d" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  flag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M6 4h12l-3 4 3 4H6z" fill="#e3c48c" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  big: `<svg viewBox="0 0 120 120" aria-hidden="true"><g transform="translate(60 48) scale(.62)">${SINI}</g><path d="M46 28c-5-6 5-9 0-17M60 26c-5-6 5-9 0-17M74 28c-5-6 5-9 0-17" fill="none" stroke="var(--muted)" stroke-width="3" stroke-linecap="round" opacity=".6"/></svg>`,
  // Coffee ceremony: the jebena on its woven ring, a full sini, and fresh grass on the floor.
  ceremony: `<svg viewBox="0 -30 420 360" aria-hidden="true">${halo}
  <path d="M34 300c20-10 40-6 60-14M66 310c18-12 34-6 50-18M306 306c22-10 40-4 64-16M336 312c14-8 28-4 46-14" stroke="#14805c" stroke-width="4" stroke-linecap="round" fill="none"/>
  <ellipse cx="210" cy="284" rx="172" ry="25" fill="#5a3320"/><ellipse cx="210" cy="278" rx="172" ry="25" fill="#8d5a36"/><ellipse cx="210" cy="277" rx="160" ry="21" fill="none" stroke="#b98654" stroke-width="2"/>
  <g transform="translate(270 262) scale(.72)">${ringBand(false)}</g>
  <g class="mv" data-part="jebena" transform="translate(270 191) scale(.8)">${JEBENA}</g>
  <g class="ringfront" transform="translate(270 262) scale(.72)">${RING_FRONT}</g>
  <g class="mv" data-part="sini" transform="translate(118 217) scale(.8)">${SINI}</g>
  <path class="steam mv" d="M100 196c-7-9 7-14 0-26M118 192c-7-9 7-14 0-26M136 196c-7-9 7-14 0-26" fill="none" stroke="#a48b6d" stroke-width="3.5" stroke-linecap="round"/>
</svg>`
};

const SQL_TRACK = TRACKS.find(t => t.lang === 'sql');
const SAMPLES = {
  python: '# Made-up walk scores. Change the numbers and press Run.\nblocks = {"Piassa": 0.82, "Bole": 0.64, "Merkato": 0.91}\n\nfor name, score in blocks.items():\n    bar = "#" * int(score * 20)\n    print(f"{name:<10}{bar} {score}")\n',
  javascript: '// Edit me and press Run\nconst trips = [12, 25, 8, 31];\nconst total = trips.reduce((a, b) => a + b, 0);\nconsole.log("Total minutes:", total);\nconsole.log("Average:", (total / trips.length).toFixed(1));\n',
  r: '# Made-up monthly rainfall in mm. Edit me and press Run.\nrain <- c(Jun = 60, Jul = 210, Aug = 230, Sep = 120)\nsummary(rain)\nfor (m in names(rain)) cat(m, strrep("#", rain[m] %/% 10), "\\n")\n',
  sql: '-- The practice tables "cafes" and "orders" are loaded here.\nSELECT city, COUNT(*) AS cafes, SUM(seats) AS seats\nFROM cafes\nGROUP BY city\nORDER BY seats DESC;\n',
  html: '<!-- Edit me and press Run to see your page -->\n<style>\n  body { font-family: sans-serif; padding: 16px; }\n  h1 { color: #078930; }\n  .menu li { margin: 4px 0; }\n</style>\n<h1>Abol House</h1>\n<p>Fresh buna, three rounds a day.</p>\n<ul class="menu">\n  <li>Buna: 40 birr</li>\n  <li>Macchiato: 60 birr</li>\n</ul>\n',
  java: '// Edit me and press Run. Java needs a class called Main.\npublic class Main {\n    public static void main(String[] args) {\n        String[] rounds = {"Abol", "Tona", "Baraka"};\n        for (int i = 0; i < rounds.length; i++) {\n            System.out.println("Round " + (i + 1) + ": " + rounds[i]);\n        }\n    }\n}\n'
};

/* ---------------- progress ---------------- */
// drafts: lessons in progress, so learners can leave and come back. code: learners' passing code, per lesson.
const fresh = () => ({ done: {}, xp: 0, streak: 0, lastDay: null, goal: 30, todayXp: 0, todayDate: today(), track: TRACKS[0].id, play: {}, playLang: 'python', ui: 'en', drafts: {}, code: {}, updatedAt: 0 });
// Saved progress can come from someone else (a cloud save code they shared), so never trust its shape: numbers must be
// numbers, text must be text, and anything unknown is dropped. Nothing in it can add HTML to the page.
function clean(p) {
  const f = fresh(), obj = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  const num = (v, max = 1e7) => { const n = Math.floor(Number(v)); return n > 0 ? Math.min(n, max) : 0; };
  const day = v => (/^\d{4}-\d\d-\d\d$/.test(v) ? String(v) : null);
  const map = (o, fn) => Object.fromEntries(Object.entries(obj(o)).filter(([k]) => /^[\w-]{1,80}$/.test(k) && k !== '__proto__').map(([k, v]) => [k, fn(v)]).filter(([, v]) => v != null));
  const text = v => (typeof v === 'string' ? v : null);
  const ints = a => (Array.isArray(a) ? a.map(v => (v == null ? null : num(v))) : undefined);
  const step = s => { // the state of one exercise
    s = obj(s);
    const foot = obj(s.foot), out = { phase: s.phase === 'next' ? 'next' : 'answer', sel: s.sel == null ? null : num(s.sel), tries: num(s.tries), ok: s.ok == null ? null : !!s.ok };
    for (const k of ['tokens', 'lines']) if (Array.isArray(s[k])) out[k] = s[k].map(String);
    for (const k of ['fill', 'order']) if (Array.isArray(s[k])) out[k] = ints(s[k]);
    if (typeof s.code === 'string') out.code = s.code;
    if (foot.kind) out.foot = { kind: foot.kind === 'good' ? 'good' : 'bad', n: num(foot.n) };
    return out;
  };
  p = obj(p);
  return {
    done: map(p.done, v => (v ? true : null)), xp: num(p.xp), streak: num(p.streak, 1e5), lastDay: day(p.lastDay),
    goal: [10, 30, 50].includes(p.goal) ? p.goal : f.goal, todayXp: num(p.todayXp), todayDate: day(p.todayDate) || f.todayDate,
    track: TRACKS.some(t => t.id === p.track) ? p.track : f.track, play: map(p.play, text), playLang: PLAY_LANGS.includes(p.playLang) ? p.playLang : f.playLang,
    ui: LANGS.some(l => l.id === p.ui) ? p.ui : f.ui, code: map(p.code, c => map(c, text)), updatedAt: num(p.updatedAt, Date.now() + 864e5),
    drafts: map(p.drafts, d => (d = obj(d), !Array.isArray(d.queue) || !Array.isArray(d.hist) ? null
      : { t: num(d.t, Date.now() + 864e5), n: num(d.n), queue: ints(d.queue), pos: num(d.pos), done: num(d.done), mistakes: num(d.mistakes),
          hist: d.hist.map(h => ({ i: num(obj(h).i), st: step(obj(h).st) })), st: step(d.st), codeBy: map(d.codeBy, text) }))
  };
}
function load() { try { const p = JSON.parse(localStorage.getItem(KEY)); if (p && p.done) return clean(p); } catch (e) {} return fresh(); }
function save(touch = true) {
  if (touch) P.updatedAt = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {}
  if (touch && window.Cloud) Cloud.queue(); // copy to the cloud too, if the learner turned cloud save on
}
function rollDay() { const t = today(); if (P.todayDate !== t) { P.todayDate = t; P.todayXp = 0; } if (P.lastDay && dayDiff(P.lastDay, t) > 1) P.streak = 0; }
function addXp(n) {
  rollDay(); const t = today();
  P.xp += n; P.todayXp += n;
  if (P.lastDay !== t) { P.streak = P.lastDay && dayDiff(P.lastDay, t) === 1 ? P.streak + 1 : 1; P.lastDay = t; }
  save();
}
let P = load(); rollDay(); save(false);

/* ---------------- language ---------------- */
const T = () => STRINGS[P.ui] || STRINGS.en;
const tx = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[P.ui] || v.en || '') : v; // pick a lesson field's translation
const applyLang = () => { document.documentElement.lang = P.ui; };
applyLang();

const flat = t => t.units.flatMap(u => u.lessons);
const trackOf = id => TRACKS.find(t => flat(t).some(l => l.id === id));
const nextOf = t => flat(t).find(l => !P.done[l.id]);
let view = 'landing', L = null, busy = false;

/* ---------------- shared pieces ---------------- */
function rstat(lang) {
  if (WEB[lang]) return '';
  const s = Runner.state(lang);
  if (lang === 'java' && s === 'loading') return T().javaLoading;
  return lang === 'javascript' || s === 'idle' ? '' : T().eng[s](LANG[lang]);
}
Runner.onStatus = lang => document.querySelectorAll(`.rstat[data-lang="${lang}"]`).forEach(el => { el.textContent = rstat(lang); });
// Extra keys for phones and tablets: their keyboards have no Tab key and hide most symbols.
const KEYS = {
  python: [['Tab', '    '], ':', '(', ')', '"', '[', ']', '=', '#', '{', '}'],
  javascript: [['Tab', '  '], '(', ')', '{', '}', ';', '"', '[', ']', '=', '=>', '.'],
  r: [['Tab', '  '], '<-', '(', ')', '"', '$', '[', ']', '{', '}', '%%', '#'],
  sql: [['Tab', '  '], '*', ',', ';', "'", '(', ')', '=', '>', '<', '%'],
  html: [['Tab', '  '], '<', '>', '/', '"', '=', '{', '}', ':', ';', '#', '.'],
  java: [['Tab', '    '], '(', ')', '{', '}', ';', '"', '[', ']', '=', '.', '+']
};
KEYS.css = KEYS.html;
const keyRow = lang => `<div class="keyrow" role="toolbar" aria-label="Code keys">${(KEYS[lang] || []).map(k => {
  const [label, ins] = Array.isArray(k) ? k : [k, k];
  return `<button type="button" class="key" data-ins="${esc(ins)}" aria-label="Insert ${esc(label)}">${esc(label)}</button>`;
}).join('')}</div>`;
const runBar = (lang, act) => `<div class="runbar"><button class="run" data-act="${act}">${esc(T().run(LANG[lang]))}</button><span class="rstat" data-lang="${lang}">${esc(rstat(lang))}</span></div>`;
const langSeg = () => `<div class="seg" role="group" aria-label="${esc(T().language)}">${LANGS.map(l => `<button data-ui="${l.id}" class="${P.ui === l.id ? 'on' : ''}" lang="${l.id}">${esc(l.label)}</button>`).join('')}</div>`;
const brand = () => `<button class="brand" data-go="landing" aria-label="Buna Code ${esc(T().home)}">${ICON.logo}<span>Buna Code</span></button>`;

function sidebar(active) {
  rollDay();
  const S = T(), pct = Math.min(100, Math.round(P.todayXp / P.goal * 100));
  return `<aside class="side"><div class="tibeb edge" aria-hidden="true"></div>
  ${brand()}
  ${langSeg()}
  <nav class="tracks">
  <button class="trk" data-go="landing"><span class="tag home">${ICON.logo}</span><span><b>${esc(S.home)}</b></span></button>
  <button class="navlbl linkish2" data-go="catalog">${esc(S.courses)}</button>
  ${TRACKS.map(t => {
    const f = flat(t), d = f.filter(l => P.done[l.id]).length;
    return `<button class="trk ${t.id === active ? 'on' : ''}" data-track="${t.id}"><span class="tag ${t.lang}">${TAG[t.lang]}</span><span><b>${esc(tx(t.name))}</b><small>${esc(S.lessonsOf(d, f.length))}</small></span></button>`;
  }).join('')}
  <button class="trk ${active === 'play' ? 'on' : ''}" data-go="playground"><span class="tag play">&gt;_</span><span><b>${esc(S.playground)}</b><small>${esc(S.runAny)}</small></span></button>
  ${Cloud.available ? `<button class="trk ${active === 'cloud' ? 'on' : ''}" data-go="cloud"><span class="tag home">${ICON.cloud}</span><span><b>${esc(S.cloud)}</b><small class="cloudstat">${esc(cloudLine())}</small></span></button>` : ''}</nav>
  <div class="stats">
    <div class="st">${ICON.bean}<div><b>${P.streak}</b> <span>${esc(S.streak)}</span></div></div>
    <div class="st">${ICON.bolt}<div><b>${P.xp}</b> <span>${esc(S.totalXp)}</span></div></div>
    <div class="goal"><small><span>${esc(S.today)}: ${P.todayXp} / ${P.goal} XP</span>${P.todayXp >= P.goal ? `<span>${esc(S.goalMet)}</span>` : ''}</small><div class="bar"><i style="width:${pct}%"></i></div></div>
    <div class="seg" role="group" aria-label="${esc(S.dailyGoal)}">${[10, 30, 50].map(g => `<button data-goal="${g}" class="${P.goal === g ? 'on' : ''}">${g} XP</button>`).join('')}</div>
  </div>
  <button class="linkbtn" data-act="reset">${esc(S.reset)}</button>
  </aside>`;
}

function confirmBox(msg, okLabel, onOk) {
  const v = document.createElement('div'); v.className = 'veil';
  v.innerHTML = `<div class="dlg" role="dialog" aria-modal="true"><p>${esc(msg)}</p><div class="row" style="justify-content:flex-end"><button class="ghost" data-x="no">${esc(T().cancel)}</button><button class="btn" data-x="yes">${esc(okLabel)}</button></div></div>`;
  document.body.appendChild(v);
  const close = () => v.remove();
  v.addEventListener('click', e => { const b = e.target.closest('[data-x]'); if (e.target === v || (b && b.dataset.x === 'no')) close(); else if (b && b.dataset.x === 'yes') { close(); onOk(); } });
  v.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') close(); });
  v.querySelector('[data-x="no"]').focus();
}

/* ---------------- home page ---------------- */
function landing() {
  view = 'landing'; L = null; Stats.view('home');
  const S = T();
  const started = TRACKS.find(t => t.id === P.track) || TRACKS[0];
  const resume = Object.keys(P.done).length ? nextOf(started) : null;
  app.innerHTML = `<div class="landing">
  <div class="tibeb edge" aria-hidden="true"></div>
  <header class="topbar">${brand()}<nav class="topnav"><button class="linkish" data-go="catalog">${esc(S.courses)}</button><button class="linkish" data-go="playground">${esc(S.playground)}</button>${Cloud.available ? `<button class="linkish" data-go="cloud">${esc(S.cloud)}</button>` : ''}${langSeg()}</nav></header>
  <section class="hero2">
    <div class="hcopy pop"><h1>${esc(S.heroTitle)}</h1><p>${esc(S.heroSub)}</p>
      <div class="row start">${resume
        ? `<button class="btn" data-start="${resume.id}">${esc(S.cont)}: ${esc(tx(resume.title))}</button>`
        : `<button class="btn" data-go="catalog">${esc(S.startBtn)}</button>`}<button class="ghost" data-go="playground">${esc(S.playBtn)}</button></div>
    </div>
    <button class="hpic" data-act="pour" aria-label="${esc(S.pourAgain)}" title="${esc(S.pourAgain)}">${ICON.ceremony}</button>
  </section>
  <div class="tibeb edge up" aria-hidden="true"></div>
  <section class="band alt"><h2>${esc(S.howTitle)}</h2>
    <div class="how">${S.how.map((h, i) => `<div><span class="hnum c${i}">${i + 1}</span><h3>${esc(h[0])}</h3><p>${esc(h[1])}</p></div>`).join('')}</div>
  </section>
  ${window.BUNA_OPEN_FOR_CONTRIBUTORS ? `<section class="band open"><div><h2>${esc(S.openTitle)}</h2><p>${esc(S.openText)}</p><p class="hint">${esc(S.openHow)}</p></div></section>` : ''}
  <footer class="foot"><p>Buna Code · ${esc(S.footer)}</p><p class="credit">${esc(S.javaCredit)} <a href="https://cheerpj.com/" target="_blank" rel="noopener">Built with CheerpJ</a></p><div class="tibeb edge up" aria-hidden="true"></div></footer>
  </div>`;
  window.scrollTo(0, 0);
}

/* ---------------- opening pour ---------------- */
// When the site opens, a big jebena pours a sini full, then both glide to their places in the home page picture.
// Any click, key press or scroll skips ahead. Learners who ask their device for less motion don't see it.
// One clock drives everything: draw(t) sets the whole picture for a moment t, in milliseconds.
let pouring = false;
function pour() {
  if (pouring || !$('.hpic') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  pouring = true;
  const TILT = -36, LIP = [-132, -25], GO = 2750, END = 3750;
  const v = document.createElement('div');
  v.className = 'pour'; v.setAttribute('aria-hidden', 'true');
  v.innerHTML = `<div class="pourbg"><div class="tibeb edge"></div><div class="tibeb edge up"></div></div><svg>
    <g data-k="sini">${SINI}</g><g data-k="stream"><path class="s1" fill="none" stroke="#5f3019" stroke-linecap="round"/><path class="s2" fill="none" stroke="#d08a2c" stroke-linecap="round"/><ellipse class="rip" fill="none" stroke="#d8a670"/></g>
    <g data-k="jebena">${JEBENA}</g><g data-k="ring">${RING_FRONT}</g></svg>`;
  document.body.appendChild(v);
  document.body.classList.add('pouring');
  const el = k => $(`[data-k="${k}"]`, v), bg = $('.pourbg', v), brew = $('.brew', v), foam = $('.foam', v);
  const jeb = el('jebena'), cup = el('sini'), stream = el('stream'), ring = el('ring');
  const s1 = $('.s1', v), s2 = $('.s2', v), rip = $('.rip', v);

  const span = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const settle = x => 1 - Math.pow(1 - x, 3);
  const mix = (a, b, k) => a + (b - a) * k;
  const put = (g, x, y, s, r = 0) => g.setAttribute('transform', `translate(${x} ${y}) scale(${s}) rotate(${r})`);
  // Where a part sits in the page's own picture right now, in screen pixels.
  const spot = sel => { const m = $(sel) && $(sel).getScreenCTM(); return m && { x: m.e, y: m.f, s: m.a }; };

  function draw(t) {
    const W = innerWidth, H = innerHeight, S = Math.min(W * .86 / 325, H * .74 / 500);
    // Big pose: the pot's middle, and the cup right under the spout.
    const jx = W / 2 + 55 * S, jy = H / 2 - 28 * S;
    const rad = TILT * Math.PI / 180;
    const lip = r => [LIP[0] * Math.cos(r) - LIP[1] * Math.sin(r), LIP[0] * Math.sin(r) + LIP[1] * Math.cos(r)];
    const full = lip(rad), cx = jx + full[0] * S, cy = jy + 170 * S;

    const inn = settle(span(t, 0, 600)), cupIn = settle(span(t, 200, 750)), go = ease(span(t, GO, END));
    const tilt = TILT * (ease(span(t, 650, 1150)) - ease(span(t, 2350, 2850)));
    const toJ = spot('.hpic [data-part="jebena"]'), toC = spot('.hpic [data-part="sini"]'), toR = spot('.hpic .ringfront');
    const arc = Math.sin(go * Math.PI) * -24 * S;

    const j = { x: jx, y: jy + (1 - inn) * 60 * S, s: S * mix(.8, 1, inn) }, c = { x: cx, y: cy + (1 - cupIn) * 90 * S, s: S };
    if (toJ && toC) {
      put(jeb, mix(j.x, toJ.x, go), mix(j.y, toJ.y, go) + arc, mix(j.s, toJ.s, go), tilt);
      put(cup, mix(c.x, toC.x, go), mix(c.y, toC.y, go) + arc, mix(c.s, toC.s, go));
    } else { put(jeb, j.x, j.y, j.s, tilt); put(cup, c.x, c.y, c.s); v.style.opacity = 1 - go; } // the learner left the home page
    jeb.style.opacity = span(t, 0, 250); cup.style.opacity = span(t, 200, 450);
    ring.style.opacity = toR ? span(t, END - 300, END - 60) : 0;
    if (toR) put(ring, toR.x, toR.y, toR.s);
    bg.style.opacity = 1 - ease(span(t, GO + 50, END - 250));

    // The coffee rises from the bottom of the cup to the rim.
    const lvl = span(t, 1300, 2400), k = mix(.5, 1, lvl), dy = mix(15, 0, lvl);
    brew.setAttribute('transform', `translate(0 ${dy}) scale(${k})`); brew.style.opacity = span(t, 1270, 1340);
    foam.style.opacity = span(t, 2000, 2400) * .8;

    // The stream leaves the lip, reaches the coffee, then its tail follows it down.
    const p = lip(tilt * Math.PI / 180), x0 = jx + p[0] * S, y0 = jy + p[1] * S, y1 = cy + dy * .5 * S;
    const head = Math.pow(span(t, 1110, 1290), 1.6), tail = Math.pow(span(t, 2370, 2530), 1.6);
    const on = t > 1110 && t < 2530; stream.style.opacity = on ? 1 : 0;
    if (on) {
      const a = mix(y0, y1, tail), b = mix(y0, y1, head), w = Math.sin(t / 70) * .9 * S, xa = mix(x0, cx, tail);
      const d = `M${xa} ${a}C${cx - 2 * S} ${mix(a, b, .2)} ${cx + w} ${mix(a, b, .6)} ${cx} ${b}`;
      s1.setAttribute('d', d); s2.setAttribute('d', d);
      s1.setAttribute('stroke-width', 6.5 * S); s2.setAttribute('stroke-width', 2.4 * S);
      const q = (t % 420) / 420;
      rip.setAttribute('cx', cx); rip.setAttribute('cy', y1); rip.setAttribute('rx', (6 + 22 * q) * S * k); rip.setAttribute('ry', (1.5 + 5 * q) * S * k);
      rip.setAttribute('stroke-width', 1.5 * S); rip.style.opacity = head === 1 ? 1 - q : 0;
    }
  }

  let last = null, t = 0;
  const skip = () => { if (t < GO) t = GO; };
  const inputs = ['pointerdown', 'keydown', 'wheel', 'touchmove'];
  const stop = () => { pouring = false; v.remove(); document.body.classList.remove('pouring'); inputs.forEach(n => removeEventListener(n, skip, true)); };
  inputs.forEach(n => addEventListener(n, skip, { capture: true, passive: true }));
  const tick = now => {
    t += last == null ? 0 : Math.min(50, now - last); last = now; // a slow phone plays it slower instead of skipping
    if (t >= END) return stop();
    if (t >= GO) v.style.pointerEvents = 'none'; // the page is showing again, so let taps through
    try { draw(t); } catch (e) { return stop(); } // never leave the page covered
    requestAnimationFrame(tick);
  };
  draw(0); requestAnimationFrame(tick);
}

/* ---------------- all courses ---------------- */
function catalog() {
  view = 'catalog'; L = null; Stats.view('courses');
  const S = T();
  app.innerHTML = `<div class="shell">${sidebar('catalog')}<main class="main">
  <header class="hero pop"><h1>${esc(S.coursesTitle)}</h1><p>${esc(S.catalogIntro)}</p></header>
    <div class="cgrid">${TRACKS.map(t => {
      const f = flat(t), d = f.filter(l => P.done[l.id]).length, proj = f.find(l => l.project);
      return `<button class="ccard" data-track="${t.id}"><span class="tag ${t.lang}">${TAG[t.lang]}</span><b>${esc(tx(t.name))}</b><span class="cdesc">${esc(tx(t.blurb))}</span>
        <span class="cmeta">${esc(S.lessonsN(f.length))}${proj ? ` · ${esc(S.projectLabel)}: ${esc(tx(proj.title))}` : ''}</span>
        <span class="bar"><i style="width:${Math.round(d / f.length * 100)}%"></i></span></button>`;
    }).join('')}</div>
  </main></div>`;
  window.scrollTo(0, 0);
}

/* ---------------- course page ---------------- */
function home() {
  view = 'course'; L = null;
  const S = T(), t = TRACKS.find(x => x.id === P.track) || TRACKS[0];
  const f = flat(t), d = f.filter(l => P.done[l.id]).length, next = f.findIndex(l => !P.done[l.id]);
  if (t.lang === 'java') Runner.warm('java'); // start getting Java ready while the learner picks a lesson
  Stats.view('course/' + t.id);
  let i = 0;
  app.innerHTML = `<div class="shell">${sidebar(t.id)}<main class="main">
   <header class="hero pop"><h1>${esc(tx(t.name))}</h1><p>${esc(tx(t.blurb))}</p>
    ${S.contentNote ? `<p class="note">${esc(S.contentNote)}${window.BUNA_OPEN_FOR_CONTRIBUTORS && S.contentInvite ? ' ' + esc(S.contentInvite) : ''}</p>` : ''}
    <div class="bar" role="progressbar" aria-valuenow="${d}" aria-valuemax="${f.length}"><i style="width:${Math.round(d / f.length * 100)}%"></i></div>
    ${next >= 0 ? `<button class="btn" data-start="${f[next].id}">${esc(d ? S.cont : S.start)}: ${esc(tx(f[next].title))}</button>` : `<p>${S.courseDone}</p>`}
   </header>
   ${t.units.map((u, ui) => `<section class="unit"><h2>${esc(tx(u.title))} <small>${esc(S.unit(ui + 1))}</small></h2><ol class="menu">${u.lessons.map(l => {
     const idx = i++, st = P.done[l.id] ? 'done' : idx === next ? 'cur' : 'lock';
     const nCode = l.steps.filter(s => s.type === 'code').length;
     const draft = st !== 'lock' && !!(P.drafts || {})[l.id];
     const num = st === 'done' ? '✓' : l.project ? ICON.flag : idx + 1;
     return `<li class="${st}${l.project ? ' proj' : ''}"><button class="item" data-start="${l.id}" ${st === 'lock' ? 'disabled' : ''}><span class="num">${num}</span><span>${l.project ? `<em class="plabel">${esc(S.projectLabel)}</em>` : ''}<b>${esc(tx(l.title))}</b><small>${esc(S.steps(l.steps.length, nCode))}</small></span><span class="pill${draft ? ' inprog' : ''}">${esc(draft ? S.inProgress : st === 'done' ? S.done : st === 'cur' ? S.upNext : S.locked)}</span></button></li>`;
   }).join('')}</ol></section>`).join('')}
  </main></div>`;
  window.scrollTo(0, 0);
}

/* ---------------- lesson player ---------------- */
// L.st is the state of the step being answered. L.hist keeps every finished step so the learner can look back.
const langOf = s => s.lang || L.tr.lang;
const setupOf = s => s.setup || L.lesson.setup || L.tr.setup || '';
const curIdx = () => L.queue[L.pos];
function shown() { // the step on screen: the current one, or an earlier one while looking back
  if (L.view == null) return { i: curIdx(), st: L.st, review: false };
  const h = L.hist[L.view]; return { i: h.i, st: h.st, review: true };
}
const stepAt = i => L.lesson.steps[i];

function starterFor(i) {
  const s = stepAt(i);
  if (!s.carry) return s.starter || '';
  for (let j = i - 1; j >= 0; j--) if (stepAt(j).type === 'code') return L.codeBy[j] != null ? L.codeBy[j] : stepAt(j).solution;
  return s.starter || '';
}
function newState(i) {
  const s = stepAt(i), st = { phase: 'answer', sel: null, tries: 0, ok: null };
  if (s.type === 'fill') { st.tokens = shuffle(s.tokens); st.fill = Array(s.template.split('___').length - 1).fill(null); }
  if (s.type === 'order') { st.lines = shuffle(s.lines); if (st.lines.join('\n') === s.lines.join('\n')) st.lines.reverse(); st.order = []; }
  if (s.type === 'code') st.code = starterFor(i);
  return st;
}

function startLesson(id) {
  const tr = trackOf(id); if (!tr) return home();
  const lesson = flat(tr).find(l => l.id === id);
  if (tr.lang !== 'javascript' && !WEB[tr.lang]) Runner.warm(tr.lang);
  const d = (P.drafts || {})[id];
  if (d && draftFits(d, lesson)) {
    L = { lesson, tr, queue: d.queue, pos: d.pos, done: d.done, total: lesson.steps.length, mistakes: d.mistakes, hist: d.hist, view: null, codeBy: d.codeBy || {}, st: d.st };
  } else {
    L = { lesson, tr, queue: lesson.steps.map((_, i) => i), pos: 0, done: 0, total: lesson.steps.length, mistakes: 0, hist: [], view: null, codeBy: {} };
    L.st = newState(0);
  }
  view = 'lesson';
  Stats.view('lesson/' + id);
  Stats.event(d && draftFits(d, lesson) ? 'lesson-resume/' + id : 'lesson-start/' + id);
  renderStep();
}

// A saved draft is only reused if it still matches the lesson (lessons can change between versions).
function draftFits(d, lesson) {
  try {
    const n = lesson.steps.length, ok = i => Number.isInteger(i) && i >= 0 && i < n;
    if (d.n !== n || !Array.isArray(d.queue) || !d.queue.every(ok) || !(d.pos >= 0 && d.pos < d.queue.length)) return false;
    if (!Array.isArray(d.hist) || !d.hist.every(h => ok(h.i) && h.st)) return false;
    const s = lesson.steps[d.queue[d.pos]], st = d.st;
    if (!st || !st.phase) return false;
    if (s.type === 'fill') return Array.isArray(st.tokens) && Array.isArray(st.fill) && st.tokens.length === s.tokens.length;
    if (s.type === 'order') return Array.isArray(st.lines) && st.lines.length === s.lines.length && Array.isArray(st.order);
    if (s.type === 'code') return typeof st.code === 'string';
    return true;
  } catch (e) { return false; }
}
function saveDraft() {
  if (!L || view !== 'lesson') return;
  P.drafts = P.drafts || {};
  P.drafts[L.lesson.id] = { t: Date.now(), n: L.total, queue: L.queue, pos: L.pos, done: L.done, mistakes: L.mistakes, hist: L.hist, st: L.st, codeBy: L.codeBy };
  save();
}
let draftTimer = null;
const saveDraftSoon = () => { clearTimeout(draftTimer); draftTimer = setTimeout(saveDraft, 800); };

function renderStep() {
  const S = T(), { i, review } = shown(), s = stepAt(i);
  const canBack = L.hist.length > 0 && (L.view == null || L.view > 0);
  app.innerHTML = `<div class="lesson"><div class="tibeb thin" aria-hidden="true"></div>
    <div class="ltop"><button class="x" data-act="quit" aria-label="${esc(S.leaveAria)}">✕</button><button class="x" data-act="back" aria-label="${esc(S.prevStep)}" title="${esc(S.prevStep)}" ${canBack ? '' : 'disabled'}>←</button><div class="bar" role="progressbar" aria-valuenow="${L.done}" aria-valuemax="${L.total}"><i style="width:${L.done / L.total * 100}%"></i></div><span class="lname">${L.lesson.project ? `${esc(S.projectLabel)}: ` : ''}${esc(tx(L.lesson.title))}</span></div>
    <div class="stage pop ${review ? 'reviewing' : ''}" id="stage"></div>
    <footer class="lfoot" id="foot"></footer></div>`;
  drawStage(); drawFoot();
  window.scrollTo(0, 0);
  if (s.type === 'code') {
    const ta = $('.ed'); wireEditor(ta, langOf(s));
    if (!review && L.st.phase === 'answer') { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
  }
  if (!review) saveDraft();
}

function drawStage() {
  const S = T(), { i, st, review } = shown(), s = stepAt(i), lang = langOf(s), el = $('#stage');
  const retry = !review && L.queue.indexOf(i) < L.pos;
  const kick = review ? S.kick.review : retry ? S.kick.retry : (L.lesson.project && s.type === 'code') ? S.projectStep : S.kick[s.type];
  const done = st.phase === 'next';
  let h = `<div class="kicker">${esc(kick)}</div><h2>${s.type === 'learn' ? esc(tx(s.title)) : tx(s.q)}</h2>`;
  if (s.type === 'learn') {
    h += `<div class="prose">${tx(s.text)}</div>`;
    if (s.code) h += `<div class="codebox"><pre class="code">${esc(s.code)}</pre>${runBar(lang, 'runlearn')}</div>${outBox(lang)}`;
  } else if (s.type === 'choice') {
    if (s.code) h += `<pre class="code">${esc(s.code)}</pre>`;
    h += `<div class="opts">${s.options.map((o, k) => {
      let c = '';
      if (done) c = k === s.answer ? 'right' : k === st.sel ? 'wrong' : '';
      else if (k === st.sel) c = 'sel';
      return `<button class="opt ${c}" data-opt="${k}"><span class="k">${k + 1}</span>${s.mono ? `<code>${esc(tx(o))}</code>` : esc(tx(o))}</button>`;
    }).join('')}</div>`;
  } else if (s.type === 'fill') {
    const parts = s.template.split('___');
    const val = k => review ? s.answer[k] : st.fill[k] != null ? st.tokens[st.fill[k]] : null;
    h += `<pre class="code">${parts.map((p, k) => esc(p) + (k < parts.length - 1
      ? `<button class="slot ${val(k) != null ? 'full' : ''}" data-slot="${k}" aria-label="Blank ${k + 1}">${val(k) != null ? esc(val(k)) : ''}</button>` : '')).join('')}</pre>`;
    if (!review) h += `<div class="bank">${st.tokens.map((t, k) => `<button class="tok ${st.fill.includes(k) ? 'used' : ''}" data-tok="${k}">${esc(t)}</button>`).join('')}</div>`;
  } else if (s.type === 'order') {
    const built = review ? s.lines : st.order.map(k => st.lines[k]);
    h += `<div class="built" data-empty="${esc(S.builtEmpty)}">${built.map((ln, k) => `<button class="tok" data-built="${k}">${esc(ln)}</button>`).join('')}</div>`;
    if (!review) h += `<div class="lines">${st.lines.map((ln, k) => `<button class="tok ${st.order.includes(k) ? 'used' : ''}" data-bank="${k}">${esc(ln)}</button>`).join('')}</div>`;
  } else if (s.type === 'code') {
    if (s.text) h += `<div class="prose">${tx(s.text)}</div>`;
    if (s.carry && !review) h += `<p class="note">${esc(S.carryNote)}</p>`;
    h += `<div class="codebox"><textarea class="ed" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="${esc(S.editor)}" ${review || done ? 'readonly' : ''}>${esc(st.code)}</textarea>${review || done ? '' : keyRow(lang)}${runBar(lang, 'runcode')}</div>${outBox(lang)}`;
  }
  el.innerHTML = h;
  el.classList.toggle('locked', done || review);
}

function drawFoot(kind, html) {
  const S = T(), { i, st, review } = shown(), s = stepAt(i), f = $('#foot');
  if (review) {
    f.className = 'lfoot review';
    f.innerHTML = `<div class="in"><div class="fb"><span class="hint">${esc(S.reviewing)}</span></div><div class="acts"><button class="ghost" data-act="back" ${L.view > 0 ? '' : 'disabled'}>← ${esc(S.prevStep)}</button><button class="btn" id="primary" data-act="forward">${esc(S.nextStep)} →</button></div></div>`;
    return;
  }
  f.className = 'lfoot' + (kind ? ' ' + kind : st.foot ? ' ' + st.foot.kind : '');
  if (!html && st.foot) html = footHtml(s, st); // keep feedback when coming back from looking at an earlier step
  const act = (st.phase === 'next' || s.type === 'learn') ? 'continue' : 'check';
  const key = s.type === 'code' ? 'Ctrl + Enter' : 'Enter';
  const n = s.type === 'choice' && st.phase === 'answer' ? s.options.length : 0;
  const sol = s.type === 'code' && st.phase === 'answer' && st.tries >= 2 ? `<button class="ghost" data-act="solution">${esc(S.showSolution)}</button>` : '';
  f.innerHTML = `<div class="in"><div class="fb" aria-live="polite">${html || `<span class="hint keys">${esc(S.keys(n, key, act))}</span>`}</div><div class="acts">${sol}<button class="btn" id="primary" data-act="primary">${esc(act === 'check' ? S.check : S.cont)}</button></div></div>`;
  refreshPrimary();
}
// Feedback is rebuilt from the lesson each time. Saved progress only remembers whether it was good or bad (and which praise).
function footHtml(s, st) {
  const S = T(), why = s.why ? `<p>${tx(s.why)}</p>` : '';
  if (st.foot.kind === 'good') return `<strong>${esc(S.praise[st.foot.n % S.praise.length])}</strong>${why}`;
  const ans = s.type === 'fill' ? s.template.split('___').reduce((a, p, k) => a + s.answer[k - 1] + p) : s.type === 'order' ? s.lines.join('\n') : '';
  return `<strong>${esc(S.notQuite)}</strong>${ans ? `<pre class="code sm">${esc(ans)}</pre>` : ''}${why}<p class="hint">${esc(S.comesBack)}</p>`;
}
function feedback(kind) { L.st.foot = { kind, n: Math.floor(Math.random() * 1000) }; drawFoot(kind); }

function refreshPrimary() {
  const b = $('#primary'); if (!b || !L || L.view != null) return;
  const s = stepAt(curIdx()), st = L.st; let ok = !busy;
  if (st.phase === 'answer') {
    if (s.type === 'choice') ok = ok && st.sel != null;
    if (s.type === 'fill') ok = ok && !st.fill.includes(null);
    if (s.type === 'order') ok = ok && st.order.length === st.lines.length;
  }
  b.disabled = !ok;
}

async function primary() {
  const b = $('#primary'); if (!L || !b || b.disabled || busy) return;
  if (L.view != null) return forward();
  const s = stepAt(curIdx());
  if (s.type === 'learn' && L.st.phase === 'answer') { L.done++; L.st.phase = 'next'; return advance(); }
  if (L.st.phase === 'next') return advance();
  busy = true; refreshPrimary();
  try { await check(); } finally {
    busy = false; refreshPrimary();
    const pb = $('#primary'); if (L && L.st.phase === 'next' && pb) pb.focus();
  }
}

function advance() {
  L.hist.push({ i: curIdx(), st: L.st });
  L.pos++;
  if (L.pos >= L.queue.length) return finish();
  L.st = newState(curIdx());
  renderStep();
}
function back() { if (!L || !L.hist.length) return; if (L.view == null) L.view = L.hist.length - 1; else if (L.view > 0) L.view--; else return; renderStep(); }
function forward() { if (!L || L.view == null) return; L.view++; if (L.view >= L.hist.length) L.view = null; renderStep(); }

// A code step's expected output: its "expect" field if it has one, otherwise whatever its solution prints.
const wantCache = {};
async function expected(s, i) {
  if (s.expect != null) return { out: s.expect };
  const k = L.lesson.id + ':' + i;
  if (wantCache[k] == null) { const r = await Runner.run(langOf(s), s.solution, setupOf(s)); if (r.error) return r; wantCache[k] = r.out; }
  return { out: wantCache[k] };
}

async function check() {
  const S = T(), i = curIdx(), s = stepAt(i), st = L.st; let ok = false;
  if (s.type === 'choice') ok = st.sel === s.answer;
  else if (s.type === 'fill') {
    ok = st.fill.every((ti, k) => st.tokens[ti] === s.answer[k]);
  } else if (s.type === 'order') {
    ok = st.order.map(k => st.lines[k]).join('\n') === s.lines.join('\n');
  } else if (s.type === 'code' && WEB[langOf(s)]) {
    const r = await webCheck(s, $('.ed').value);
    if (view !== 'lesson' || !L || L.st !== st || L.view != null) return;
    if (r.fail) {
      st.tries++; if (st.tries === 1) L.mistakes++;
      return drawFoot('bad', `<strong>${esc(S.notYet)}</strong><p>${esc(r.fail)}</p><p class="hint">${esc(S.hint)}: ${esc(tx(s.hint))}</p>`);
    }
    L.codeBy[i] = st.code;
    ok = true;
    $('.ed').readOnly = true;
  } else if (s.type === 'code') {
    const r = await runCode(langOf(s), $('.ed').value, setupOf(s));
    if (view !== 'lesson' || !L || L.st !== st || L.view != null) return;
    const want = r.error ? { out: '' } : await expected(s, i);
    if (want.error) return drawFoot('bad', `<strong>${esc(S.notYet)}</strong><p>${esc(want.error)}</p>`);
    ok = !r.error && norm(r.out) === norm(want.out);
    if (!ok) {
      st.tries++; if (st.tries === 1) L.mistakes++;
      const show = t => esc(t).replace(/\n/g, ' ⏎ ');
      const w = norm(want.out), multi = w.includes('\n');
      const why = r.error ? `<p>${esc(S.codeErr)}</p>`
        : multi ? `<p>${esc(S.expectedBlock)}</p><pre class="code sm">${esc(w)}</pre>`
        : `<p>${S.expectedGot(show(w), show(norm(r.out) || S.nothing))}</p>`;
      return drawFoot('bad', `<strong>${esc(S.notYet)}</strong>${why}<p class="hint">${esc(S.hint)}: ${esc(tx(s.hint))}</p>`);
    }
    L.codeBy[i] = st.code;
    $('.ed').readOnly = true;
  }
  st.phase = 'next'; st.ok = ok;
  if (s.type === 'code') $('#stage').classList.add('locked'); else drawStage();
  if (ok) { L.done++; feedback('good'); }
  else {
    L.mistakes++; L.queue.push(i);
    feedback('bad');
  }
  const bar = $('.ltop .bar i'); if (bar) bar.style.width = (L.done / L.total * 100) + '%';
  const bb = $('[data-act="back"]'); if (bb) bb.disabled = !L.hist.length;
  saveDraft();
}

function finish() {
  const S = T(), id = L.lesson.id, first = !P.done[id], proj = !!L.lesson.project;
  const xp = first ? (proj ? 30 : 10) + (L.mistakes === 0 ? 5 : 0) : 3;
  P.done[id] = true;
  if (Object.keys(L.codeBy).length) { P.code = P.code || {}; P.code[id] = Object.assign({}, L.codeBy); }
  if (P.drafts) delete P.drafts[id];
  addXp(xp);
  const nx = nextOf(L.tr);
  const acc = Math.round(L.total / (L.total + L.mistakes) * 100);
  const courseDone = proj && !nx;
  Stats.event((first ? 'lesson-done/' : 'lesson-redo/') + id);
  if (courseDone && first) Stats.event('course-done/' + L.tr.id);
  view = 'finish';
  app.innerHTML = `<div class="finish pop ${courseDone ? 'grad' : ''}">${courseDone ? '<div class="tibeb edge" aria-hidden="true"></div>' : ''}${ICON.big}
   <h1>${esc(courseDone ? S.courseComplete : L.mistakes === 0 ? S.flawless : S.complete)}</h1>
   <p class="sub">${esc(courseDone ? S.finishedCourse(tx(L.tr.name)) : tx(L.lesson.title))}</p>
   <div class="cards"><div><b>+${xp}</b><span>${esc(S.xpEarned)}</span></div><div><b>${acc}%</b><span>${esc(S.accuracy)}</span></div><div><b>${P.streak}</b><span>${esc(S.streak)}</span></div></div>
   <div class="row">${nx ? `<button class="btn" data-start="${nx.id}">${esc(S.next)}: ${esc(tx(nx.title))}</button>` : courseDone ? `<button class="btn" data-go="landing">${esc(S.otherCourse)}</button>` : ''}<button class="ghost" data-go="home">${esc(S.back)}</button></div>
   ${Cloud.available && !Cloud.code() ? `<button class="linkbtn" data-go="cloud">${esc(S.cloudNudge)}</button>` : ''}</div>`;
  L = null;
  const b = $('.finish .row button'); if (b) b.focus();
}

function quit() { // the lesson is saved as a draft, so learners can leave any time and continue later
  clearTimeout(draftTimer);
  if (L) saveDraft();
  home();
}

/* ---------------- HTML and CSS: live preview and checks ---------------- */
// The preview is a sandboxed frame without scripts, so learners' pages can't run code; the app can still read it.
const outBox = lang => WEB[lang] ? '<div class="out preview" id="out"></div>' : '<pre class="out" id="out"></pre>';
function renderInto(holder, code) {
  return new Promise(resolve => {
    const f = document.createElement('iframe');
    f.setAttribute('sandbox', 'allow-same-origin');
    f.setAttribute('title', 'Preview');
    f.className = 'pframe';
    // Wait for the learner's page itself, not the blank page an iframe starts with.
    f.onload = () => { let u = ''; try { u = f.contentDocument.URL; } catch (e) {} if (u === 'about:srcdoc') resolve(f); };
    f.srcdoc = code;
    holder.replaceChildren(f);
  });
}
async function showPreview(code) {
  const out = $('#out'); if (!out) return { out: '', error: null };
  const f = await renderInto(out, code);
  try { const h = f.contentDocument.documentElement.scrollHeight; f.style.height = Math.min(Math.max(h + 8, 160), 520) + 'px'; } catch (e) {}
  return { out: '', error: null, frame: f };
}
let hiddenBox = null;
async function measureCode(code, rules) {
  if (!hiddenBox) { hiddenBox = document.createElement('div'); hiddenBox.className = 'hiddenframe'; hiddenBox.setAttribute('aria-hidden', 'true'); document.body.appendChild(hiddenBox); }
  const f = await renderInto(hiddenBox, code);
  return WebCheck.measureAll(f.contentDocument, f.contentWindow, rules);
}
const tagOf = sel => sel.replace(/^\./, 'class "').replace(/^([a-z][a-z0-9]*)/i, '<$1>') + (sel.startsWith('.') ? '"' : '');
async function webCheck(s, code) {
  await showPreview(code);
  const want = await measureCode(s.solution, s.check);
  const got = await measureCode(code, s.check);
  const k = WebCheck.firstMismatch(got, want);
  if (k < 0) return {};
  const S = T(), r = s.check[k], name = tagOf(r.sel);
  if (r.count) return { fail: S.webCount(name, want[k], got[k]) };
  if (got[k] === null && !r.count) return { fail: S.webMissing(name) };
  if (r.text) return { fail: S.webText(name, want[k]) };
  if (r.attr) return { fail: S.webAttr(name, r.attr, want[k]) };
  // Show colors the way learners write them (#DA121A), not as rgb(...).
  const hex = v => String(v).replace(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/g, (_, ...c) => '#' + c.slice(0, 3).map(n => (+n).toString(16).padStart(2, '0')).join('').toUpperCase());
  return { fail: S.webCss(name, r.css, hex(want[k])) };
}

/* ---------------- running code ---------------- */
async function runCode(lang, code, setup) {
  if (WEB[lang]) return showPreview(code);
  const S = T(), out = $('#out'); if (!out) return { out: '', error: null };
  out.className = 'out';
  out.textContent = lang !== 'javascript' && Runner.state(lang) !== 'ready' ? (lang === 'java' ? S.javaStarting : S.starting(LANG[lang])) : S.running;
  const r = await Runner.run(lang, code, setup);
  const o = $('#out');
  if (o) { o.textContent = [r.out, r.error].filter(Boolean).join('\n') || S.noOutput; o.classList.toggle('err', !!r.error); }
  return r;
}

function wireEditor(ta, lang) {
  const unit = INDENT[lang] || '  ';
  const ins = t => { if (!document.execCommand('insertText', false, t)) ta.setRangeText(t, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); };
  ta.addEventListener('keydown', e => {
    if (ta.readOnly) return;
    if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); ins(unit); }
    else if (e.key === 'Enter' && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      const v = ta.value, p = ta.selectionStart, line = v.slice(v.lastIndexOf('\n', p - 1) + 1, p);
      let ind = line.match(/^[ \t]*/)[0];
      if (/[:{(\[]\s*$/.test(line)) ind += unit;
      ins('\n' + ind);
    }
  });
  ta.addEventListener('input', () => { if (L && L.view == null && L.st) { L.st.code = ta.value; saveDraftSoon(); } });
}

/* ---------------- playground ---------------- */
function playground() {
  view = 'play'; L = null;
  const S = T(), lang = PLAY_LANGS.includes(P.playLang) ? P.playLang : 'python';
  P.playLang = lang;
  Stats.view('playground/' + lang);
  if (lang !== 'javascript' && !WEB[lang]) Runner.warm(lang);
  const code = P.play && P.play[lang] != null ? P.play[lang] : SAMPLES[lang];
  app.innerHTML = `<div class="shell">${sidebar('play')}<main class="main">
   <header class="hero pop"><h1>${esc(S.playground)}</h1><p>${esc(S.playIntro)}</p></header>
   <div class="ptop"><div class="seg" role="group" aria-label="Language">${PLAY_LANGS.map(l => `<button data-plang="${l}" class="${l === lang ? 'on' : ''}">${l === 'html' ? 'HTML & CSS' : LANG[l]}</button>`).join('')}</div><button class="linkbtn" data-act="sample">${esc(S.loadExample)}</button></div>
   <div class="codebox"><textarea class="ed big" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="${esc(S.editor)}">${esc(code)}</textarea>${keyRow(lang)}${runBar(lang, 'playrun')}</div>
   <div class="pout">${outBox(lang)}</div>
  </main></div>`;
  const ta = $('.ed'); wireEditor(ta, lang); ta.addEventListener('input', savePlay);
}
function savePlay() { const ta = $('.ed'); if (view === 'play' && ta) { P.play = P.play || {}; P.play[P.playLang] = ta.value; save(); } }
const playSetup = () => P.playLang === 'sql' && SQL_TRACK ? SQL_TRACK.setup : '';

/* ---------------- cloud save ---------------- */
let cloudMsg = null, cloudShowRestore = false;
function cloudLine() {
  const S = T(), st = Cloud.state();
  if (!Cloud.code()) return S.cloudOff;
  if (st === 'saving') return S.cloudSaving;
  if (st === 'offline') return S.cloudOffline;
  if (st === 'error') return S.cloudError;
  const t = Cloud.lastSaved();
  return t ? S.cloudSavedAt(t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })) : S.cloudOnShort;
}
function cloudErr(e) {
  const S = T();
  if (e && e.kind === 'format') return S.cloudErrFormat;
  if (e && e.kind === 'notfound') return S.cloudErrNotFound;
  if (e && !e.status) return S.cloudErrNetwork;
  return S.cloudErrServer;
}
function cloudBusy(on) { document.querySelectorAll('.cloudpage button').forEach(b => { b.disabled = on; }); }
function cloudMsgShow() {
  const el = $('#cloudmsg'); if (!el || !cloudMsg) return;
  el.className = 'cmsg ' + (cloudMsg.err ? 'bad' : 'good'); el.textContent = cloudMsg.err || cloudMsg.ok;
}
function cloudPage() {
  view = 'cloud'; L = null; Stats.view('cloud-save');
  const S = T(), code = Cloud.code();
  const restoreForm = `<form class="restore" data-form="restore"><label for="cloudcode">${esc(S.cloudHave)}</label>
    <div class="row start"><input id="cloudcode" class="codein" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD-EFGH-JKMN-PQRS-TUVW" maxlength="29"><button class="btn" type="submit">${esc(S.cloudRestore)}</button></div></form>`;
  app.innerHTML = `<div class="shell">${sidebar('cloud')}<main class="main cloudpage">
   <header class="hero pop"><h1>${esc(S.cloud)}</h1><p>${esc(S.cloudIntro)}</p></header>
   <p id="cloudmsg" class="cmsg" role="status" aria-live="polite"></p>
   ${code ? `
   <section class="ccard2">
     <div class="cstatus"><span class="dot ${Cloud.state()}"></span><span class="cloudstat">${esc(cloudLine())}</span><button class="linkbtn" data-act="cloudSaveNow">${esc(S.cloudSaveNow)}</button></div>
     <h2>${esc(S.cloudYourCode)}</h2>
     <div class="codebox2"><span class="savecode">${esc(code)}</span><button class="ghost" data-act="cloudCopy">${esc(S.cloudCopy)}</button></div>
     <p class="warn">${esc(S.cloudWarn)}</p>
   </section>
   ${cloudShowRestore ? `<section class="ccard2">${restoreForm}<p class="hint">${esc(S.cloudSwitchNote)}</p></section>` : ''}
   <div class="row start cactions">${cloudShowRestore ? '' : `<button class="ghost" data-act="cloudOther">${esc(S.cloudOther)}</button>`}<button class="ghost" data-act="cloudForget">${esc(S.cloudForget)}</button><button class="ghost danger" data-act="cloudErase">${esc(S.cloudErase)}</button></div>`
   : `
   <div class="cgrid2">
     <section class="ccard2"><h2>${esc(S.cloudNew)}</h2><p>${esc(S.cloudNewText)}</p><button class="btn" data-act="cloudOn">${esc(S.cloudTurnOn)}</button></section>
     <section class="ccard2">${restoreForm}<p class="hint">${esc(S.cloudHaveText)}</p></section>
   </div>`}
   <p class="hint cprivacy">${esc(S.cloudPrivacy)}</p>
  </main></div>`;
  cloudMsgShow();
}
Cloud.onChange(() => { document.querySelectorAll('.cloudstat').forEach(el => { el.textContent = cloudLine(); }); const d = $('.cstatus .dot'); if (d) d.className = 'dot ' + Cloud.state(); });
app.addEventListener('submit', e => { if (e.target.closest('[data-form="restore"]')) { e.preventDefault(); act.cloudRestore(); } });

/* ---------------- events ---------------- */
const act = {
  primary, quit, back, forward, pour,
  runlearn: () => { const s = stepAt(shown().i); runCode(langOf(s), s.code, setupOf(s)); },
  runcode: () => { const s = stepAt(shown().i); runCode(langOf(s), $('.ed').value, setupOf(s)); },
  solution: () => { const ta = $('.ed'); ta.value = stepAt(curIdx()).solution; L.st.code = ta.value; ta.focus(); },
  playrun: () => { savePlay(); runCode(P.playLang, $('.ed').value, playSetup()); },
  sample: () => { $('.ed').value = SAMPLES[P.playLang]; savePlay(); },
  reset: () => confirmBox(T().resetQ, T().reset, () => { const ui = P.ui; P = fresh(); P.ui = ui; save(); home(); }),
  cloudOn: async () => {
    cloudBusy(true);
    try { await Cloud.enable(); cloudMsg = { ok: T().cloudOnDone }; } catch (e) { cloudMsg = { err: cloudErr(e) }; }
    cloudPage();
  },
  cloudRestore: async () => {
    const v = ($('#cloudcode') || {}).value;
    cloudBusy(true);
    try { await Cloud.restore(v); cloudMsg = { ok: T().cloudRestored }; } catch (e) { cloudMsg = { err: cloudErr(e) }; }
    cloudPage();
  },
  cloudCopy: async () => {
    try { await navigator.clipboard.writeText(Cloud.code()); cloudMsg = { ok: T().cloudCopied }; }
    catch (e) { const el = $('.savecode'); if (el) { const r = document.createRange(); r.selectNodeContents(el); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); } cloudMsg = { ok: T().cloudSelect }; }
    cloudMsgShow();
  },
  cloudSaveNow: () => { Cloud.push(); },
  cloudOther: () => { cloudShowRestore = true; cloudPage(); },
  cloudForget: () => confirmBox(T().cloudForgetQ, T().cloudForget, () => { Cloud.forget(); cloudMsg = null; cloudPage(); }),
  cloudErase: () => confirmBox(T().cloudEraseQ, T().cloudErase, async () => {
    try { await Cloud.erase(); cloudMsg = { ok: T().cloudErased }; } catch (e) { cloudMsg = { err: cloudErr(e) }; }
    cloudPage();
  })
};

const rerender = () => (view === 'play' ? playground() : view === 'landing' ? landing() : view === 'cloud' ? cloudPage() : view === 'catalog' ? catalog() : home());

app.addEventListener('pointerdown', e => { if (e.target.closest('[data-ins]')) e.preventDefault(); }); // keep the editor focused
app.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  const d = b.dataset;
  if (d.ins != null) {
    const ta = $('.ed'); if (!ta || ta.readOnly) return;
    ta.focus(); ta.setRangeText(d.ins, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input'));
    return;
  }
  if (d.track) { P.track = d.track; save(); home(); }
  else if (d.ui) { P.ui = d.ui; save(); applyLang(); rerender(); }
  else if (d.go === 'landing') landing();
  else if (d.go === 'home') home();
  else if (d.go === 'playground') playground();
  else if (d.go === 'catalog') catalog();
  else if (d.go === 'cloud') cloudPage();
  else if (d.start) startLesson(d.start);
  else if (d.goal) { P.goal = +d.goal; save(); rerender(); }
  else if (d.plang) { savePlay(); P.playLang = d.plang; save(); playground(); }
  else if (d.act && act[d.act]) act[d.act]();
  else if (L && L.view == null && L.st.phase === 'answer') {
    const st = L.st;
    if ('opt' in d) st.sel = +d.opt;
    else if ('tok' in d) { const k = st.fill.indexOf(null), t = +d.tok; if (k < 0 || st.fill.includes(t)) return; st.fill[k] = t; }
    else if ('slot' in d) st.fill[+d.slot] = null;
    else if ('bank' in d) { const t = +d.bank; if (st.order.includes(t)) return; st.order.push(t); }
    else if ('built' in d) st.order.splice(+d.built, 1);
    else return;
    drawStage(); refreshPrimary(); saveDraftSoon();
  }
});

document.addEventListener('keydown', e => {
  const inEd = e.target.classList && e.target.classList.contains('ed');
  const mod = e.metaKey || e.ctrlKey;
  if (view === 'play') { if (mod && e.key === 'Enter') { e.preventDefault(); act.playrun(); } return; }
  if (view !== 'lesson' || !L) return;
  if (e.key === 'Enter') {
    if (inEd && !mod && !e.target.readOnly) return;
    const t = e.target;
    if (!mod && t.matches && t.matches('.opt, .tok, .slot, .x, .ghost')) return; // let Enter press the focused button
    e.preventDefault(); primary(); return;
  }
  if (inEd) return;
  if (e.key === 'Escape') quit();
  else if (e.key === 'ArrowLeft' && e.altKey) back();
  else if (/^[1-9]$/.test(e.key) && L.view == null && stepAt(curIdx()).type === 'choice' && L.st.phase === 'answer') {
    const k = +e.key - 1;
    if (k < stepAt(curIdx()).options.length) { L.st.sel = k; drawStage(); refreshPrimary(); }
  }
});

// Cloud save: share the progress object with the sync module. Remote changes are merged in, then shown.
Cloud.init(() => P, merged => {
  P = clean(merged); save(false); applyLang();
  if (['landing', 'course', 'play', 'cloud', 'catalog'].includes(view)) rerender();
});
document.body.insertAdjacentHTML('afterbegin', PAINTS);
landing();
pour();
})();
