// Anonymous visitor counting with GoatCounter (https://www.goatcounter.com).
// No cookies and no personal data: it counts screens viewed and a few events, like "started a lesson".
// Switched off unless config.js sets window.BUNA_ANALYTICS.goatcounter.
window.Stats = (() => {
  'use strict';
  const url = String((window.BUNA_ANALYTICS || {}).goatcounter || '').trim();
  const on = /^https:\/\/[a-z0-9-]+\.goatcounter\.com\/count$/.test(url);
  let ready = false, last = '';
  const waiting = [];

  if (on) {
    window.goatcounter = { no_onload: true }; // the app counts its own screens, since it never changes page
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.dataset.goatcounter = url;
    s.onload = () => { ready = true; waiting.splice(0).forEach(send); };
    document.head.appendChild(s);
  }
  function send(v) { try { window.goatcounter.count(v); } catch (e) {} }
  function hit(v) { if (!on) return; ready ? send(v) : waiting.push(v); }

  return {
    // A screen, e.g. view('course/python') shows up as /buna-code/course/python.
    view(path) {
      if (path === last) return; // don't count the same screen twice when it only re-draws
      last = path;
      hit({ path: '/buna-code/' + path, title: document.title });
    },
    // Something a learner did, e.g. event('lesson-done/py-hello').
    event(name) { hit({ path: name, title: name, event: true }); }
  };
})();
