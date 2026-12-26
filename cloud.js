// Cloud save: keeps a learner's progress and code on a server, under a private save code.
// No accounts and no personal data: the code is random, and the server only stores a hash of it.
// Talks to the three database functions in supabase/schema.sql. Switched off unless config.js is filled in.
window.Cloud = (() => {
  'use strict';
  const CFG = window.BUNA_CLOUD || {};
  const URL_OK = /^https:\/\/[^\s/]+\/?$/.test(CFG.url || '') || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/?$/.test(CFG.url || '');
  const KEYV = String(CFG.publishableKey || CFG.anonKey || '').trim();
  const available = !!(URL_OK && KEYV) && !/^sb_secret_/.test(KEYV); // refuse to run with a secret key
  const KEY = 'buna-code.cloud.v1';
  const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no 0/O, 1/I/L, so codes are easy to copy by hand

  let mine = readMine();          // { code } once cloud save is on for this browser
  let state = mine.code ? 'idle' : 'off';
  let lastSaved = null, timer = null, inflight = false, again = false;
  let getP = () => ({}), setP = () => {}, listeners = [];

  function readMine() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function writeMine() { try { mine.code ? localStorage.setItem(KEY, JSON.stringify(mine)) : localStorage.removeItem(KEY); } catch (e) {} }
  function setState(s) { state = s; listeners.forEach(f => { try { f(); } catch (e) {} }); }

  function newCode() {
    const out = [];
    while (out.length < 20) {
      const bytes = crypto.getRandomValues(new Uint8Array(32));
      for (const b of bytes) if (b < 248 && out.length < 20) out.push(ALPHABET[b % 31]); // 248 = 31 * 8, so every letter is equally likely
    }
    return out.join('').match(/.{4}/g).join('-');
  }
  function normalize(input) {
    const s = String(input || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    return s.length === 20 ? s.match(/.{4}/g).join('-') : null;
  }

  async function rpc(fn, args, keepalive) {
    const res = await fetch(CFG.url.replace(/\/$/, '') + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      // New Supabase keys (sb_publishable_...) go only in the apikey header. Older "anon" keys are JWTs and also need Authorization.
      headers: Object.assign({ 'Content-Type': 'application/json', apikey: KEYV }, /^eyJ/.test(KEYV) ? { Authorization: 'Bearer ' + KEYV } : {}),
      body: JSON.stringify(args),
      keepalive: !!keepalive
    });
    const text = await res.text();
    if (!res.ok) {
      let msg = 'HTTP ' + res.status;
      try { msg = JSON.parse(text).message || msg; } catch (e) {}
      const err = new Error(msg); err.status = res.status; throw err;
    }
    return text ? JSON.parse(text) : null;
  }

  // Combine progress from two devices. Finished lessons are joined; for settings, the newer copy wins.
  function merge(a, b) {
    if (!b || typeof b !== 'object') return a;
    if (!a || typeof a !== 'object') return b;
    const newer = (b.updatedAt || 0) > (a.updatedAt || 0) ? b : a, older = newer === a ? b : a;
    const m = Object.assign({}, older, newer);
    m.done = Object.assign({}, a.done, b.done);
    m.xp = Math.max(a.xp || 0, b.xp || 0);
    if ((a.lastDay || '') === (b.lastDay || '')) m.streak = Math.max(a.streak || 0, b.streak || 0);
    else { const w = (a.lastDay || '') > (b.lastDay || '') ? a : b; m.lastDay = w.lastDay; m.streak = w.streak; }
    if ((a.todayDate || '') === (b.todayDate || '')) m.todayXp = Math.max(a.todayXp || 0, b.todayXp || 0);
    else { const w = (a.todayDate || '') > (b.todayDate || '') ? a : b; m.todayDate = w.todayDate; m.todayXp = w.todayXp; }
    m.play = Object.assign({}, older.play, newer.play);
    m.code = Object.assign({}, older.code, newer.code);
    m.drafts = {};
    const da = a.drafts || {}, db = b.drafts || {};
    for (const id of new Set([...Object.keys(da), ...Object.keys(db)])) {
      const x = da[id], y = db[id], d = !x ? y : !y ? x : (y.t || 0) > (x.t || 0) ? y : x;
      if (d && !(m.done[id] && (d.t || 0) < (newer.updatedAt || 0) && !(newer.drafts || {})[id])) m.drafts[id] = d;
    }
    m.updatedAt = Math.max(a.updatedAt || 0, b.updatedAt || 0);
    return m;
  }

  async function push() {
    if (!available || !mine.code) return;
    if (inflight) { again = true; return; }
    inflight = true; clearTimeout(timer); timer = null;
    setState('saving');
    try {
      await rpc('save_progress', { p_code: mine.code, p_data: getP() });
      lastSaved = new Date(); setState('saved');
    } catch (e) {
      setState(!e.status ? 'offline' : 'error');
    }
    inflight = false;
    if (again) { again = false; queue(); }
  }
  function queue() {
    if (!available || !mine.code) return;
    clearTimeout(timer);
    timer = setTimeout(push, 1500);
  }
  async function pull() {
    if (!available || !mine.code) return;
    try {
      const remote = await rpc('load_progress', { p_code: mine.code });
      if (remote) setP(merge(getP(), remote));
      await push();
    } catch (e) { setState(!e.status ? 'offline' : 'error'); }
  }

  function init(get, set) {
    getP = get; setP = set;
    if (!available) return;
    if (mine.code) pull();
    window.addEventListener('online', () => { if (mine.code && state !== 'saved') push(); });
    document.addEventListener('visibilitychange', () => { // save right away when the learner switches away or closes the tab
      if (document.visibilityState === 'hidden' && timer && mine.code) {
        clearTimeout(timer); timer = null;
        rpc('save_progress', { p_code: mine.code, p_data: getP() }, true).catch(() => {});
      }
    });
  }

  async function enable() {
    const code = newCode();
    await rpc('save_progress', { p_code: code, p_data: getP() });
    mine = { code }; writeMine(); lastSaved = new Date(); setState('saved');
    return code;
  }
  async function restore(input) {
    const code = normalize(input);
    if (!code) { const e = new Error('format'); e.kind = 'format'; throw e; }
    const remote = await rpc('load_progress', { p_code: code });
    if (!remote) { const e = new Error('notfound'); e.kind = 'notfound'; throw e; }
    mine = { code }; writeMine();
    setP(merge(getP(), remote));
    await push();
  }
  function forget() { clearTimeout(timer); timer = null; mine = {}; writeMine(); lastSaved = null; setState('off'); }
  async function erase() {
    if (mine.code) await rpc('delete_progress', { p_code: mine.code });
    forget();
  }

  return {
    available, init, queue, push, enable, restore, forget, erase, normalize, merge,
    code: () => mine.code || null,
    state: () => state,
    lastSaved: () => lastSaved,
    onChange: f => listeners.push(f)
  };
})();
