// Turns sql.js query results into a plain-text table.
// Shared by the in-browser SQL runner and tools/validate.mjs, so expected and actual output always match.
(function (root) {
  function fmtSqlResults(results) {
    const cell = v => v === null ? 'NULL'
      : typeof v === 'number' && !Number.isInteger(v) ? String(Math.round(v * 1e6) / 1e6)
      : String(v);
    return results.map(({ columns, values }) => {
      const rows = values.map(r => r.map(cell));
      const w = columns.map((c, i) => Math.max(c.length, ...rows.map(r => r[i].length)));
      const line = r => r.map((v, i) => v.padEnd(w[i])).join(' | ').replace(/\s+$/, '');
      return [line(columns), w.map(n => '-'.repeat(n)).join('-+-'), ...rows.map(line),
        `(${rows.length} row${rows.length === 1 ? '' : 's'})`].join('\n');
    }).join('\n\n');
  }
  root.fmtSqlResults = fmtSqlResults;
  if (typeof module !== 'undefined' && module.exports) module.exports = fmtSqlResults;
})(typeof self !== 'undefined' ? self : globalThis);
