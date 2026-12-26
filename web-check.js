// Checks for HTML and CSS lessons. Shared by the app (in the browser) and tools/validate.mjs (in jsdom).
// A rule looks at one part of the page; the learner's page passes when every rule gives the same
// value on their page as on the lesson's solution. Rules:
//   { sel: 'li', count: true }        how many elements match
//   { sel: 'h1', text: true }         the text of the first match (spaces tidied)
//   { sel: 'a', attr: 'href' }        an attribute of the first match
//   { sel: 'h1', css: 'color' }       a computed style of the first match
(function (root) {
  function measure(doc, win, rule) {
    const all = doc.querySelectorAll(rule.sel), el = all[0];
    if (rule.count) return all.length;
    if (!el) return null;
    if (rule.text) return (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (rule.attr) return el.hasAttribute(rule.attr) ? el.getAttribute(rule.attr).trim() : null;
    if (rule.css) return win.getComputedStyle(el).getPropertyValue(rule.css).trim();
    return null;
  }
  function measureAll(doc, win, rules) { return rules.map(r => measure(doc, win, r)); }
  // Returns the index of the first rule whose value differs, or -1 when everything matches.
  function firstMismatch(got, want) {
    for (let i = 0; i < want.length; i++) if (String(got[i]) !== String(want[i])) return i;
    return -1;
  }
  const api = { measure, measureAll, firstMismatch };
  root.WebCheck = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof self !== 'undefined' ? self : globalThis);
