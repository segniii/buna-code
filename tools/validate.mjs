// Checks every lesson in lessons/*.js:
//  - choice answers point at a real option, fill answers are among the tokens
//  - every code solution runs without errors and prints the expected output
//  - starter code does NOT already pass (so learners have to write something)
//  - learn-step examples and order-step programs run without errors
// Run with: npm install && npm run validate   (needs Node 18+ and python3)
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: {} }; vm.createContext(ctx);
const lessonDir = path.join(root, 'lessons');
for (const f of fs.readdirSync(lessonDir).filter(f => f.endsWith('.js')).sort()) vm.runInContext(fs.readFileSync(path.join(lessonDir, f), 'utf8'), ctx, { filename: f });
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'buna-')); // code that writes files does it here
const TRACKS = ctx.window.TRACKS;
const fmtSqlResults = require(path.join(root, 'sql-format.js'));
const WebCheck = require(path.join(root, 'web-check.js'));
const JAVA_JAR = path.join(root, 'vendor', 'buna-java', fs.readdirSync(path.join(root, 'vendor', 'buna-java')).find(f => /^bunarun.*\.jar$/.test(f)));
let javaRuns = 0;
const norm = s => String(s ?? '').replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').trim();

let SQL = null, webR = null;
// HTML and CSS: render with jsdom and measure the step's check rules.
let JSDOM = null;
function webMeasure(code, rules) {
  JSDOM ??= require('jsdom').JSDOM;
  const dom = new JSDOM(code);
  return WebCheck.measureAll(dom.window.document, dom.window, rules);
}

async function run(lang, code, setup) {
  if (lang === 'html' || lang === 'css') { require('jsdom'); return { out: '' }; }
  try {
    if (lang === 'java') { // the same helper the browser uses, run on a real JDK
      const n = ++javaRuns, src = path.join(work, `Main-${n}.src`), res = path.join(work, `res-${n}.txt`);
      fs.writeFileSync(src, code);
      execFileSync('java', ['-cp', JAVA_JAR, 'BunaRun', src, res], { stdio: ['ignore', 'pipe', 'pipe'], timeout: 20000 });
      const text = fs.readFileSync(res, 'utf8'), kind = text[0], body = text.slice(2);
      if (kind === 'O') return { out: body };
      return { error: kind === 'E' ? body : body.split('\u0001').pop() };
    }
    if (lang === 'python') return { out: execFileSync('python3', ['-I', '-c', code], { cwd: work, stdio: ['ignore', 'pipe', 'pipe'] }).toString() };
    if (lang === 'javascript') return { out: execFileSync(process.execPath, ['-e', code], { cwd: work, stdio: ['ignore', 'pipe', 'pipe'] }).toString() };
    if (lang === 'sql') {
      SQL ??= await require('sql.js')();
      const db = new SQL.Database();
      try { if (setup) db.exec(setup); const r = db.exec(code); return { out: r.length ? fmtSqlResults(r) : 'Query ran. No rows returned.' }; }
      finally { db.close(); }
    }
    if (lang === 'r') {
      if (!webR) { const { WebR } = await import('webr'); webR = new WebR(); await webR.init(); }
      const sh = await new webR.Shelter();
      try {
        await webR.evalRVoid('rm(list = ls(all.names = TRUE))');
        const r = await sh.captureR(code, { withAutoprint: true, captureStreams: true, captureConditions: true });
        return { out: r.output.filter(o => o.type === 'stdout' || o.type === 'stderr').map(o => o.data).join('\n') };
      } finally { await sh.purge(); }
    }
  } catch (e) { return { error: String(e.stderr || e.message || e).trim().split('\n').slice(-2).join(' ') }; }
  return { error: 'unknown language ' + lang };
}

let problems = 0, count = 0;
const ids = new Set();
const bad = (where, msg) => { problems++; console.log(`✗ ${where}: ${msg}`); };
const en = v => (v && typeof v === 'object' && !Array.isArray(v)) ? v.en : v;

for (const t of TRACKS) for (const u of t.units) for (const l of u.lessons) {
  count++;
  if (ids.has(l.id)) bad(l.id, 'duplicate lesson id'); ids.add(l.id);
  let prevSolution = null; // guided projects: a "carry" step starts from the previous step's code
  for (const [i, s] of l.steps.entries()) {
    const where = `${l.id} step ${i + 1} (${s.type})`;
    const lang = s.lang || t.lang, setup = s.setup || l.setup || t.setup || '';
    if (s.type === 'choice' && !(s.answer >= 0 && s.answer < s.options.length)) bad(where, 'answer is not a valid option index');
    if (s.type === 'fill') {
      const blanks = s.template.split('___').length - 1;
      if (blanks !== s.answer.length) bad(where, `${blanks} blanks but ${s.answer.length} answers`);
      if (!s.answer.every(a => s.tokens.includes(a))) bad(where, 'an answer is missing from tokens');
    }
    if (s.type === 'learn' && s.code) { const r = await run(lang, s.code, setup); if (r.error) bad(where, 'example fails: ' + r.error); }
    if (s.type === 'order') {
      const prog = lang === 'java' ? `public class Main {\n    public static void main(String[] args) {\n${s.lines.join('\n')}\n    }\n}\n` : s.lines.join('\n');
      const r = await run(lang, prog, setup); if (r.error) bad(where, 'program fails: ' + r.error);
    }
    if (s.type === 'code' && (lang === 'html' || lang === 'css')) {
      if (!Array.isArray(s.check) || !s.check.length) { bad(where, 'HTML/CSS code steps need check rules'); continue; }
      if (!en(s.hint)) bad(where, 'missing hint');
      const starter = s.carry ? prevSolution : (s.starter || '');
      if (s.carry && prevSolution == null) bad(where, 'carry step has no earlier code step');
      const want = webMeasure(s.solution, s.check), got = webMeasure(starter, s.check);
      want.forEach((v, k) => { if (v === null || v === '' || v === 0) bad(where, `check ${k + 1} (${JSON.stringify(s.check[k])}) finds nothing in the solution`); });
      if (WebCheck.firstMismatch(got, want) < 0) bad(where, 'starter code already passes the checks');
      if (s.carry && !s.solution.startsWith(prevSolution.trimEnd()) && lang === 'html') bad(where, 'solution should extend the previous step\'s solution');
      prevSolution = s.solution;
      continue;
    }
    if (s.type === 'code') {
      if (!s.solution) { bad(where, 'missing solution'); continue; }
      if (!en(s.hint)) bad(where, 'missing hint');
      const sol = await run(lang, s.solution, setup);
      if (sol.error) { bad(where, 'solution fails: ' + sol.error); continue; }
      if (!norm(sol.out)) bad(where, 'solution prints nothing');
      if (s.expect != null && norm(sol.out) !== norm(s.expect)) bad(where, `solution prints ${JSON.stringify(norm(sol.out))}, expected ${JSON.stringify(s.expect)}`);
      if (s.carry && prevSolution == null) bad(where, 'carry step has no earlier code step');
      const starter = s.carry ? prevSolution : (s.starter || '');
      const st = await run(lang, starter, setup);
      if (!st.error && norm(st.out) === norm(sol.out)) bad(where, 'starter code already passes');
      // In most languages new code goes at the end. In Java, new methods go above main, so that check doesn't apply.
      if (s.carry && lang !== 'java' && !s.solution.startsWith(prevSolution.trimEnd())) bad(where, 'solution should extend the previous step\'s solution');
      prevSolution = s.solution;
    }
  }
}
if (webR) webR.close();
console.log(problems ? `\n${problems} problem(s) in ${count} lessons.` : `All ${count} lessons look good.`);
process.exit(problems ? 1 : 0);
