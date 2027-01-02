// Runs learner code without freezing the app, and stops code that runs too long.
//   Python     -> Pyodide in a Web Worker (downloads about 10 MB the first time; pandas adds about 15 MB when a lesson imports it)
//   JavaScript -> a worker inside a locked-down frame, see js-sandbox.html (works offline)
//   SQL        -> SQLite via sql.js, bundled in vendor/ (works offline)
//   R          -> webR, which runs its own worker (downloads about 30 MB the first time)
//   Java       -> CheerpJ, a Java runtime for the browser ("Built with CheerpJ"), plus our helper jar in vendor/buna-java
//   HTML/CSS   -> rendered by the app itself in a sandboxed preview (see web-check.js)
// To host the engines yourself (for offline classrooms), change the URLs below.
window.Runner = (() => {
  'use strict';
  const PY_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
  const R_URLS = ['https://cdn.jsdelivr.net/npm/webr@0.6.1/dist/', 'https://webr.r-wasm.org/v0.6.1/']; // tried in order
  const HERE = new URL('.', location.href).href;
  const JS_SANDBOX = HERE + 'js-sandbox.html' + new URL(document.currentScript.src).search; // same ?v= as this file
  const MAX_OUT = 200000; // characters of output shown, so a runaway program can't freeze the page
  const SQL_URL = HERE + 'vendor/sql.js/';
  const LIMIT = { python: 5000, javascript: 5000, sql: 5000, r: 10000 };
  const CJ_URL = 'https://cjrtnc.leaningtech.com/5.0/loader.js'; // CheerpJ 5, free for open-source projects with a "Built with CheerpJ" credit
  const JAVA_JAR = '/app' + new URL('vendor/buna-java/bunarun-2.jar', location.href).pathname; // bump the number whenever the jar is rebuilt, so browsers don't use an old cached copy

  const pySrc = `
importScripts('${PY_URL}pyodide.js');
let py;
// Python can call the browser through "import js", so first take away what reaches data saved by this website.
const lockDown = () => {
  for (let o = self; o && o !== Object.prototype; o = Object.getPrototypeOf(o))
    for (const k of ['indexedDB', 'caches', 'BroadcastChannel', 'Worker', 'webkitRequestFileSystem', 'webkitRequestFileSystemSync', 'webkitResolveLocalFileSystemURL', 'webkitResolveLocalFileSystemSyncURL']) delete o[k];
  delete WorkerNavigator.prototype.storage; delete WorkerNavigator.prototype.locks;
};
const ready = loadPyodide({ indexURL: '${PY_URL}' })
  .then(p => { lockDown(); py = p; postMessage({ type: 'ready' }); })
  .catch(e => postMessage({ type: 'fail', error: String(e && e.message || e) }));
onmessage = async (e) => {
  await ready;
  if (!py) return;
  const out = [];
  py.setStdout({ batched: s => out.push(s) });
  py.setStderr({ batched: s => out.push(s) });
  try { await py.loadPackagesFromImports(e.data.code); } catch (err) {} // e.g. pandas, downloaded once
  postMessage({ type: 'started', id: e.data.id });
  const g = py.globals.get('dict')();
  try {
    await py.runPythonAsync(e.data.code, { globals: g });
    postMessage({ type: 'done', id: e.data.id, out: out.join('\\n') });
  } catch (err) {
    postMessage({ type: 'done', id: e.data.id, out: out.join('\\n'), error: String(err && err.message || err) });
  } finally { g.destroy(); }
};`;

  const sqlSrc = `
importScripts('${SQL_URL}sql-wasm.js', '${HERE}sql-format.js');
let SQL;
const ready = initSqlJs({ locateFile: f => '${SQL_URL}' + f })
  .then(s => { SQL = s; postMessage({ type: 'ready' }); })
  .catch(e => postMessage({ type: 'fail', error: String(e && e.message || e) }));
onmessage = async (e) => {
  await ready;
  if (!SQL) return;
  const db = new SQL.Database();
  try {
    if (e.data.setup) db.exec(e.data.setup);
    const res = db.exec(e.data.code);
    postMessage({ type: 'done', id: e.data.id, out: res.length ? fmtSqlResults(res) : 'Query ran. No rows returned.' });
  } catch (err) {
    postMessage({ type: 'done', id: e.data.id, out: '', error: 'SQL error: ' + (err && err.message || err) });
  } finally { db.close(); }
};`;

  const SRC = { python: pySrc, sql: sqlSrc };
  const FAIL = {
    python: 'The Python engine could not load. It downloads once per session, so check your internet connection.',
    r: 'The R engine could not load. It downloads once per session, so check your internet connection.',
    sql: 'The SQL engine could not start. Open the app with the start script (see README).',
    javascript: 'The JavaScript runner could not start.',
    java: 'The Java engine could not load. It downloads once per session, so check your internet connection.'
  };
  const W = {};
  const WEBLANG = { html: 1, css: 1 };
  let seq = 0;
  const api = { onStatus: null };
  const status = lang => { try { api.onStatus && api.onStatus(lang); } catch (e) {} };
  const wake = st => st.waiters.splice(0).forEach(f => f());

  function cleanPy(msg) {
    const lines = msg.trim().split('\n');
    const i = lines.findIndex(l => l.includes('File "<exec>"'));
    return (i >= 0 ? lines.slice(i) : lines.slice(-1)).map(l => l.replace('File "<exec>"', 'Your code')).join('\n');
  }

  /* ---- worker-based engines: Python, SQL ---- */
  function makeWorker(lang) {
    const st = { w: null, state: 'loading', waiters: [], pending: null };
    W[lang] = st;
    try { st.w = new Worker(URL.createObjectURL(new Blob([SRC[lang]], { type: 'text/javascript' }))); }
    catch (e) { st.state = 'failed'; status(lang); return st; }
    st.w.onmessage = (e) => {
      const m = e.data;
      if (m.type === 'ready') { st.state = 'ready'; status(lang); wake(st); }
      else if (m.type === 'fail') { st.state = 'failed'; status(lang); wake(st); }
      else if (m.type === 'started' && st.pending && st.pending.id === m.id) st.pending.start();
      else if (m.type === 'done' && st.pending && st.pending.id === m.id) {
        clearTimeout(st.pending.timer);
        const done = st.pending.resolve; st.pending = null;
        done({ out: m.out || '', error: m.error ? (lang === 'python' ? cleanPy(m.error) : m.error) : null });
      }
    };
    st.w.onerror = (ev) => {
      if (ev && ev.preventDefault) ev.preventDefault();
      if (st.state !== 'ready') { st.state = 'failed'; status(lang); wake(st); }
    };
    status(lang);
    return st;
  }

  async function runWorker(lang, code, setup) {
    const st = W[lang] || makeWorker(lang);
    if (st.state === 'loading') await new Promise(r => st.waiters.push(r));
    if (st.state === 'failed') { if (st.w) st.w.terminate(); delete W[lang]; return { out: '', error: FAIL[lang] }; }
    if (st.pending) return { out: '', error: 'Still running the previous code…' };
    return new Promise(resolve => {
      const id = ++seq;
      // The time limit starts once the code itself starts (Python may first download packages such as pandas).
      const start = () => {
        st.pending.timer = setTimeout(() => {
          st.w.terminate(); delete W[lang]; st.pending = null;
          resolve({ out: '', error: `Stopped after ${LIMIT[lang] / 1000} seconds. Is there a loop that never ends?` });
          if (lang === 'python') makeWorker('python'); // reload in the background
        }, LIMIT[lang]);
      };
      st.pending = { id, resolve, timer: null, start };
      st.w.postMessage({ id, code, setup: setup || '' });
      if (lang !== 'python') start();
    });
  }

  /* ---- JavaScript, in the locked-down frame (js-sandbox.html) ---- */
  function makeJS() {
    const st = { state: 'loading', pending: null };
    W.javascript = st;
    const f = st.frame = document.createElement('iframe');
    f.setAttribute('sandbox', 'allow-scripts'); // never add allow-same-origin here
    f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1; f.className = 'hiddenframe';
    st.ready = new Promise(resolve => {
      const settle = s => { if (st.state === 'loading') { clearTimeout(timer); st.state = s; status('javascript'); resolve(); } };
      const timer = setTimeout(() => settle('failed'), 15000);
      st.listen = e => {
        if (e.source !== f.contentWindow || !e.data) return; // only trust our own frame
        const m = e.data;
        if (m.type === 'ready') settle('ready');
        else if (m.type === 'done' && st.pending && st.pending.id === m.id) st.pending.finish(m);
      };
    });
    addEventListener('message', st.listen);
    f.src = JS_SANDBOX;
    document.body.appendChild(f);
    return st;
  }
  function dropJS(st) { removeEventListener('message', st.listen); st.frame.remove(); if (W.javascript === st) delete W.javascript; }
  async function runJS(code) {
    const st = W.javascript || makeJS();
    await st.ready;
    if (st.state === 'failed') { dropJS(st); return { out: '', error: FAIL.javascript }; }
    if (st.pending) return { out: '', error: 'Still running the previous code…' };
    return new Promise(resolve => {
      const id = ++seq, limit = LIMIT.javascript;
      const finish = m => {
        clearTimeout(backup); st.pending = null;
        resolve(m.timeout ? { out: '', error: `Stopped after ${limit / 1000} seconds. Is there a loop that never ends?` } : { out: m.out, error: m.error || null });
      };
      const backup = setTimeout(() => { dropJS(st); finish({ timeout: true }); }, limit + 2000); // the frame stops code itself; this is in case it can't
      st.pending = { id, finish };
      st.frame.contentWindow.postMessage({ id, code: String(code), limit }, '*'); // '*' because a sandboxed frame has no address of its own
    });
  }

  /* ---- R via webR ---- */
  function makeR() {
    const st = { state: 'loading', busy: false };
    W.r = st; status('r');
    st.ready = (async () => {
      st.state = 'failed';
      for (const base of R_URLS) {
        try {
          const mod = await import(base + 'webr.js');
          st.webR = new mod.WebR({ baseUrl: base });
          await st.webR.init();
          st.state = 'ready'; break;
        } catch (e) { console.warn('webR did not load from ' + base, e); }
      }
      status('r');
    })();
    return st;
  }

  async function runR(code) {
    const st = W.r || makeR();
    await st.ready;
    if (st.state === 'failed') { delete W.r; return { out: '', error: FAIL.r }; }
    if (st.busy) return { out: '', error: 'Still running the previous code…' };
    st.busy = true;
    let timer;
    const timeout = new Promise(res => { timer = setTimeout(() => res('timeout'), LIMIT.r); });
    const job = (async () => {
      const sh = await new st.webR.Shelter();
      try {
        await st.webR.evalRVoid('rm(list = ls(all.names = TRUE))');
        const r = await sh.captureR(code, { withAutoprint: true, captureStreams: true, captureConditions: true });
        const out = [];
        for (const o of r.output) {
          if (o.type === 'stdout' || o.type === 'stderr') out.push(o.data);
          else if (o.type === 'warning' || o.type === 'message') {
            try { const m = (await (await o.data.get('message')).toArray())[0]; out.push((o.type === 'warning' ? 'Warning: ' : '') + String(m).replace(/\n$/, '')); } catch (e) {}
          }
        }
        return { out: out.join('\n'), error: null };
      } catch (e) {
        return { out: '', error: String(e && e.message || e).replace(/^Error in `eval\(ei, envir\)`: /, 'Error: ') };
      } finally { try { await sh.purge(); } catch (e) {} }
    })();
    const res = await Promise.race([job, timeout]);
    clearTimeout(timer); st.busy = false;
    if (res === 'timeout') {
      try { st.webR.close(); } catch (e) {}
      delete W.r; makeR();
      return { out: '', error: `Stopped after ${LIMIT.r / 1000} seconds. Is there a loop that never ends?` };
    }
    return res;
  }

  /* ---- Java via CheerpJ ---- */
  function loadScript(src) {
    return new Promise((ok, fail) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = fail; document.head.appendChild(s); });
  }
  // The helper jar is loaded once as a library. BunaRun.run(code) keeps the Java compiler in memory
  // between runs, so only the very first compile is slow, and we do that one in the background.
  function makeJava() {
    const st = { state: 'loading', busy: false };
    W.java = st; status('java');
    st.ready = (async () => {
      try {
        await loadScript(CJ_URL);
        await window.cheerpjInit({ version: 17, status: 'none' });
        const lib = await window.cheerpjRunLibrary(JAVA_JAR);
        st.runner = await lib.BunaRun;
        await javaRun(st, 'public class Main { public static void main(String[] a) { System.out.println(1 + 1); } }');
        st.state = 'ready';
      } catch (e) { console.warn('CheerpJ did not load', e); st.state = 'failed'; }
      status('java');
    })();
    return st;
  }
  async function runJava(code) {
    const st = W.java || makeJava();
    await st.ready;
    if (st.state === 'failed') { delete W.java; return { out: '', error: FAIL.java }; }
    if (st.busy) return { out: '', error: 'Still running the previous code…' };
    return javaRun(st, code);
  }
  async function javaRun(st, code) {
    st.busy = true;
    try {
      const text = String(await st.runner.run(code));
      const kind = text[0], body = text.slice(2);
      if (kind === 'O') return { out: body, error: null };
      if (kind === 'E') return { out: '', error: body };
      const cut = body.indexOf('\u0001');
      return { out: cut >= 0 ? body.slice(0, cut) : body, error: cut >= 0 ? body.slice(cut + 1) : 'Your program crashed.' };
    } catch (e) {
      return { out: '', error: 'Java could not run this code. ' + (e && e.message ? e.message : '') };
    } finally { st.busy = false; }
  }

  const clip = v => { const s = v == null ? '' : String(v); return s.length > MAX_OUT + 100 ? s.slice(0, MAX_OUT) + '\n… (output cut here)' : s; };
  api.warm = lang => { if (!W[lang]) lang === 'javascript' ? makeJS() : lang === 'r' ? makeR() : lang === 'java' ? makeJava() : WEBLANG[lang] ? null : makeWorker(lang); };
  api.state = lang => (W[lang] ? W[lang].state : 'idle');
  api.run = async (lang, code, setup) => {
    const r = await (lang === 'javascript' ? runJS(code) : lang === 'r' ? runR(code) : lang === 'java' ? runJava(code) : runWorker(lang, code, setup));
    return { out: clip(r.out), error: r.error ? clip(r.error) : null };
  };
  return api;
})();
