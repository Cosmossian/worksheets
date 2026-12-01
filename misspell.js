/* ✏️ Words he misspelled (Dec 1, 2026). Dylan: "he doesn't need spelling fix up for the school assigned work… stop auto assigning that
   for all activities now. Just keep track somewhere of what he's misspelling for me, that can be something we do on the next day
   instead of immediately on the same day… or something I pick to add. Like a button on the assignment."
   He picked: both (an automatic Fix-Up the next day + a button), sight word quiz misses go to the next day too, and the same-day
   🛠️ Extra help Fix it stops.
   Nothing new is stored: the misspellings come from the results that are already saved (worksheets' `missed`, sight word quizzes'
   wrong words, Fix-Up practice tests' wrong words). A word counts as fixed once he spells it right on a later Fix-Up practice test
   (or a Fix it's Spell It). Used by spell.html (his day + Parent Review) and index.html (Review Child's Day). */
(function () {
  const ymdOf = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const clean = s => String(s || '').trim().toLowerCase();
  const okWord = w => /^[a-z][a-z' -]*$/.test(w);
  const addDays = (ds, n) => { const d = new Date(ds + 'T12:00:00'); d.setDate(d.getDate() + n); return ymdOf(d); };
  /* every misspelling, grouped by word: { w: { w, misses: [{ w, his, t, day, from, kind }], last, his: [...], fixedAt } } */
  function collect({ sheets = [], checks = [], fixups = [] }) {
    const ev = [], fixes = [];
    sheets.filter(r => r && !r.testing).forEach(r => {
      if (String(r.aid || '').startsWith('daily-')) return;   // the practice right before the sight word quiz: the quiz is the check
      (r.missed || []).forEach(m => { const w = clean(m.word), his = clean(m.typed); if (okWord(w)) ev.push({ w, his: his !== w ? his : '', t: r.t, from: r.title || 'a worksheet', kind: 'sheet', aid: r.aid }); });
      if (r.tool === 'fixit') (r.items || []).filter(x => x.part === 'Spell It' && x.ok).forEach(x => fixes.push({ w: clean(x.word), t: r.t }));
    });
    checks.filter(c => c && !c.testing).forEach(c => (c.results || []).forEach(x => { const w = clean(x.word); if (!okWord(w)) return; if (x.ok) return; ev.push({ w, his: clean(x.typed), t: c.t, from: 'Sight word quiz', kind: 'check' }); }));
    fixups.filter(f => f).forEach(f => (f.test || []).forEach(x => { const w = clean(x.word); if (!okWord(w)) return; if (x.ok) fixes.push({ w, t: f.t }); else ev.push({ w, his: clean(x.typed), t: f.t, from: 'Spelling Fix-Up practice test', kind: 'fixup' }); }));
    const by = {};
    ev.forEach(e => { e.day = ymdOf(e.t); (by[e.w] = by[e.w] || { w: e.w, misses: [] }).misses.push(e); });
    Object.values(by).forEach(g => {
      g.misses.sort((a, b) => a.t - b.t); g.last = g.misses[g.misses.length - 1];
      const f = fixes.filter(x => x.w === g.w && x.t > g.last.t); g.fixedAt = f.length ? Math.max(...f.map(x => x.t)) : 0;
      g.his = [...new Set(g.misses.map(m => m.his).filter(h => h && h !== g.w))];
    });
    return by;
  }
  /* the words for day ds's automatic Fix-Up: missed on the 7 days before ds, not fixed since, not already on a Fix-Up a grown-up made
     for ds (skip = those words). Newest first, at most 6 (a Fix-Up holds 6). */
  function nextDay(by, ds, skip = []) {
    const from = addDays(ds, -7), sk = new Set(skip.map(clean));
    return Object.values(by).filter(g => !g.fixedAt && g.last.day < ds && g.last.day >= from && !sk.has(g.w))
      .sort((a, b) => b.last.t - a.last.t).slice(0, 6).map(g => ({ w: g.w, his: g.his[g.his.length - 1] || '' }));
  }
  window.MISSPELL = { collect, nextDay, ymdOf, addDays, AUTO_TITLE: '✏️ Fix-Up: words from yesterday', START: '2026-12-02' };
})();
