/* The Study: 📤 Day summary for Mom (Dec 8, 2026). Loaded by today.html.
   Dylan: "I want a daily summary button added to give info about his day to his mom. A picture / info graphic or something. I'll copy the
   message over to a text. I want it to show his daily stats. I want it to include anything he got 'wrong' / 'missed'."
   Built from what the Today page already loaded for the day it shows (window.DAYSUM_DATA = { day, logs, agenda, S, off }).
   Makes a picture (canvas, 1080 px wide PNG) and a plain-text version. Buttons: 📤 Share (iPhone share sheet → Messages, picture + text),
   🖼️ Copy picture, 📋 Copy text, ⬇️ Save picture.
   "Wrong" = anything not right on his FIRST try (that's how grades work), from the first time he did each assignment; Look & Say and
   other practice/lesson parts that aren't graded are left out. */
(function () {
  const ymdOf = t => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tm = t => new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const cut = (s, n) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
  const cleanTitle = t => String(t || 'Worksheet').replace(/^📄\s*School\s*[\d/]*\s*·\s*/, '').trim();
  const isSchool = r => !!(r.school || /^📄\s*School/.test(r.title || ''));
  const nodot = s => String(s || '').replace(/[.\s]+$/, '');
  const plain = s => String(s || '').replace(/\p{Extended_Pictographic}|\u{FE0F}|\u{200D}/gu, '').replace(/\s+/g, ' ').trim();

  function build() {
    const D = window.DAYSUM_DATA; if (!D) return null;
    const by = k => D.logs.filter(r => r.kind === k).map(r => ({ ...r.data, _t: new Date(r.t).getTime() }));
    const S = D.S || {}, name = ((S.profile && S.profile.name) || 'He').trim();
    const sheetsAll = by('sheet').filter(r => !r.testing).sort((a, b) => a._t - b._t);
    const firsts = []; const seen = new Set();
    sheetsAll.forEach(r => { const k = r.aid || r.id; if (seen.has(k)) return; seen.add(k); firsts.push(r); });
    const redos = sheetsAll.length - firsts.length;
    const gym = firsts.filter(r => r.tool === 'gym'), work = firsts.filter(r => r.tool !== 'gym');
    const fixups = by('fixup'), checks = by('check').filter(r => !r.testing), help = by('help').filter(h => !h.testing);
    const hb = new Map(); help.forEach(h => hb.set(h.id, h)); const H = [...hb.values()];
    const items = ((D.agenda && D.agenda.items) || []).filter(it => !(D.off || {})[it.id]);
    const doneIds = new Set([...sheetsAll.map(r => r.aid), ...fixups.map(f => f.cid)]);
    const done = items.filter(it => it.tool === 'check' ? checks.length : doneIds.has(it.id)).length;
    const rightAll = work.reduce((a, r) => a + (+r.right || 0), 0), ofAll = work.reduce((a, r) => a + (+r.of || 0), 0);
    const avg = ofAll ? Math.round(100 * rightAll / ofAll) : null;   // every graded answer of the day, right the first time
    const checksS = checks.slice().sort((a, b) => (a.t || a._t) - (b.t || b._t)), chk = checksS[0] || null, chkRes = chk ? (chk.results || []) : [];   // Dec 8: his FIRST sight word check of the day (first-try rule)
    const bb = H.filter(h => h.what === 'brainbreak'), breaks = H.filter(h => h.what === 'break'), asks = H.filter(h => !['break', 'break-no', 'brainbreak', 'gpause'].includes(h.what));
    const rd = Object.values((S.reading && S.reading.log) || {}).filter(e => e && !e.del && e.d === D.day);
    const gymLine = gym.map(r => { const g = (r.extra && r.extra.gym) || {}; return `${g.min || ''} min${g.early ? ' (ended early)' : ''}${Array.isArray(g.pauses) ? (g.pauses.length ? ` · paused ${g.pauses.length}× (${Math.round((g.pauseSecs || 0) / 60)} min)` : ' · no pauses') : ''}`; });
    /* what he missed: first try, graded items only */
    const missed = [];
    work.forEach(r => {
      const bad = (r.items || []).filter(x => x && !x.ok && !x.free && !/practice|lesson|learn it|watch/i.test(String(x.part || '')));
      if (!bad.length) return;
      missed.push({ title: cleanTitle(r.title), school: isSchool(r), list: bad.map(x => {
        const q = cut(plain((x.shown && x.shown.text) || x.label || x.word || ''), 80);
        const first = (Array.isArray(x.picks) && x.picks.length ? x.picks[0] : String(x.typed || '').split(' → ')[0]).replace(/\s*✗\s*$/, '');
        return { q, his: cut(plain(first), 40), ans: cut(plain(x.answer || ''), 40), school: !!x.school };
      }) });
    });
    /* Dec 11 (Dylan: "can it tell us if he got the actual quiz answer correct in his fix it assignments so his mom or dad are not left
       wondering… something to say 0/5 actual school assigned quiz answers"): every ACTUAL school quiz question of the day, right the first
       time or not, and for each miss what happened on its 🎯 Fix it (spell.html autoSchoolFix: one try, same day). Fix runs: quiz questions →
       any 🧠 relearn run's Check It (shown.v 2, same question); other tools → schoolfix-auto-<day>~<source id>, the same label. */
    const sheetList = (S.sheets && S.sheets.list) || [], sqOf = aid => { const a = sheetList.find(x => x.id === aid); return (a && a.data && a.data.schoolQ) || []; };
    const isFixRun = r => /^schoolfix-auto-/.test(r.aid || ''), fixOff = !!(D.off || {})['schoolfix-auto-' + D.day];
    const sqHit = (lab, list) => list.some(q => lab === q || lab.startsWith(q + ':') || lab.startsWith(q + ' '));
    const sqQuiz = [];
    work.filter(r => r.tool !== 'relearn' && !isFixRun(r) && !/^📚 Book quiz/.test(r.title || '') && !/^book-/.test(r.aid || '')).forEach(r => {
      const sq = sqOf(r.aid), seenL = new Set(), list = [];
      (r.items || []).forEach(it => { const lab = String(it.label || ''); if (!it || !(it.school || sqHit(lab, sq)) || (r.tool === 'quiz' && it.part !== 'Quiz') || seenL.has(lab)) return; seenL.add(lab);
        let fix = null;
        if (!it.ok) {
          const runs = sheetsAll.filter(f => f._t > r._t && (r.tool === 'quiz' ? f.tool === 'relearn' : f.aid === `schoolfix-auto-${D.day}~${r.aid}`));
          const hits = runs.flatMap(f => (f.items || []).filter(x => x.label === lab && (r.tool === 'quiz' ? x.part === 'Check It' && (x.shown || {}).v === 2 && (!x.answer || !it.answer || x.answer === it.answer) : x.school)));
          fix = hits.length ? (hits[0].ok ? 'fixed' : 'missed') : fixOff ? 'off' : 'notyet';
        }
        list.push({ q: cut(plain((it.shown && it.shown.text) || lab), 80), ok: !!it.ok, fix }); });
      if (list.length) sqQuiz.push({ aid: r.aid || r.id, title: cleanTitle(r.title), list });
    });
    const sqAll = sqQuiz.flatMap(z => z.list), sqC = k => sqAll.filter(x => x.fix === k).length;
    const sq = sqAll.length ? { quizzes: sqQuiz, of: sqAll.length, right: sqAll.filter(x => x.ok).length, missed: sqAll.filter(x => !x.ok).length, fixed: sqC('fixed'), fixMissed: sqC('missed'), notyet: sqC('notyet'), off: sqC('off') } : null;
    if (sq) sq.end = sq.right + sq.fixed;
    if (false && chk) { const bad = chkRes.filter(z => !z.ok); if (bad.length) missed.push({ title: 'Today’s sight words', list: bad.map(z => ({ q: z.word, his: z.typed || '(nothing)', ans: z.word, spell: true })) }); }
    fixups.forEach(f => { const ws = (f.words || []).map(w => w.w || w).filter(Boolean); if (f.grade && f.grade.pct < 100 && ws.length) missed.push({ title: 'Spelling Fix-Up', list: [{ q: `Practiced: ${ws.join(', ')}`, his: '', ans: '', note: `${f.grade.letter} (${f.grade.pct}%)` }] }); });
    /* Dec 8 (Dylan: "break his grades down. Overall grade yes but also per assignment / class"): his work grouped by class
       (today.html SUBJECTS / subjectOf), each with its own % right the first time; 📚 book quizzes count as ELA (reading) */
    const SUBJ = (typeof SUBJECTS !== 'undefined' ? SUBJECTS : []), subj = r => /^📚 Book quiz/.test(r.title || '') ? 'ELA' : r.tool === 'quiz' && /Spelling List/i.test(r.title || '') ? 'Phonics' : (typeof subjectOf === 'function' ? subjectOf('sheet', r.tool) : 'More');
    const groups = new Map();
    work.forEach(r => { const n = subj(r); if (!groups.has(n)) groups.set(n, []); groups.get(n).push({ title: cleanTitle(r.title), school: isSchool(r), right: +r.right || 0, of: +r.of || 0, grade: r.grade, aid: r.aid || r.id }); });
    if (chk) { if (!groups.has('Phonics')) groups.set('Phonics', []); groups.get('Phonics').push({ title: '🔤 Today’s sight words', right: chkRes.filter(z => z.ok).length, of: chkRes.length, aid: '__check' }); }
    const L = p => p >= 90 ? 'A' : p >= 80 ? 'B' : p >= 70 ? 'C' : p >= 60 ? 'D' : 'F';
    const order = [...SUBJ.map(x => x[0]), 'More'];
    const subjects = [...groups.entries()].sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0])).map(([n, its]) => { const r0 = its.reduce((a, x) => a + x.right, 0), o0 = its.reduce((a, x) => a + x.of, 0), pct = o0 ? Math.round(100 * r0 / o0) : null;
      return { name: n, icon: (SUBJ.find(x => x[0] === n) || [, '📁'])[1], right: r0, of: o0, pct, letter: pct == null ? '' : L(pct), items: its }; });
    /* Dec 8 (Dylan: "can we put how much he rushed as well… at the top and in the break down"): taps he made before the page finished
       talking (same count as the Today page's 🏃 Rushing: every saved try today, taps marked over, not blocked) */
    const RS = typeof RUSH_START !== 'undefined' ? RUSH_START : 0, rush = { all: [0, 0] };
    [...sheetsAll, ...fixups.map(f => ({ ...f, tool: 'fixup' })), ...checks.map(c => ({ ...c, tool: 'check', title: '🔤 Today’s sight words' }))].forEach(r => {
      if ((r.t || r._t) < RS) return; const R = STUDY_RUSH(r); if (!R.n) return;   // Dec 11: study-ui.js decides what counts as rushing
      const n = r.tool === 'fixup' || r.tool === 'check' ? 'Phonics' : r.tool === 'gym' ? '' : subj(r), o = R.o;
      rush.all[0] += o; rush.all[1] += R.n; if (n) { rush[n] = rush[n] || [0, 0]; rush[n][0] += o; rush[n][1] += R.n; }
      const ak = 'a:' + (r.tool === 'check' ? '__check' : (r.aid || r.cid || r.id)); rush[ak] = rush[ak] || [0, 0]; rush[ak][0] += o; rush[ak][1] += R.n; });   // Dec 8: each assignment too
    const rp = v => v && v[1] ? Math.round(100 * v[0] / v[1]) : null;
    subjects.forEach(g => { g.rush = rp(rush[g.name]); g.rushN = rush[g.name] || [0, 0]; g.items.forEach(x => { x.rush = rp(rush['a:' + x.aid]); x.rushN = rush['a:' + x.aid] || [0, 0]; }); });
    /* Dec 11 (Dylan: "some way to show if he got an actual quiz assignment corrected on a fix up?"): each school quiz's own row in
       Grades by class shows what it came to after 🎯 Fix it (its grade stays first-try) */
    subjects.forEach(g => g.items.forEach(x => { const z = sqQuiz.find(q => q.aid === x.aid); if (!z) return; const m = z.list.filter(q => !q.ok); if (!m.length) return;
      const f = m.filter(q => q.fix === 'fixed').length; x.fx = { of: z.list.length, end: z.list.filter(q => q.ok).length + f, fixed: f, missed: m.length, again: m.filter(q => q.fix === 'missed').length, notyet: m.filter(q => q.fix === 'notyet').length, off: m.filter(q => q.fix === 'off').length }; }));
    const look = chk && chk.look ? chk.look : null;
    /* Dec 10 (Dylan: "this needs to be put on the daily summary so his mom knows it happens too"): 📺 YouTube time lost for rushing */
    const yt = typeof window.YT_LOST === 'function' && D.day >= (typeof YT_FROM !== 'undefined' ? YT_FROM : '9999') ? window.YT_LOST(D.logs) : null;
    if (yt) yt.first = yt.live[0] || null;
    /* Dec 10: 🎁 reading rewards earned or given that day (rewards.js), so his mom knows too */
    let rw = null; try { if (window.RW && D.S && D.S.reading) { const RX = RW.compute(D.S.reading, D.S.rewards || {}), inDay = t => t && ymdOf(t) === D.day;
      rw = { earned: RX.earned.filter(x => inDay(x.at)), given: RX.earned.filter(x => inDay(x.given)), used: RX.earned.filter(x => inDay(x.used)) };
      if (!rw.earned.length && !rw.given.length && !rw.used.length) rw = null; } } catch (e) { }
    return { sq, rw, yt, look, chkTries: checks.length, rush: rp(rush.all), rushN: rush.all, subjects, day: D.day, name, items: items.length, done, work, gym, gymLine, avg, rightAll, ofAll, chk, chkRes, bb, breaks, asks, rd, missed, redos, letter: avg == null ? '' : avg >= 90 ? 'A' : avg >= 80 ? 'B' : avg >= 70 ? 'C' : avg >= 60 ? 'D' : 'F' };
  }

  function text(X) {
    const dt = new Date(X.day + 'T12:00:00').toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
    const L = [`📚 ${X.name}'s school day · ${dt}`, ''];
    if (X.items) L.push(`✅ Done: ${X.done} of ${X.items} on his list`);
    if (X.avg != null) L.push(`📊 ${X.avg}% right the first time (${X.rightAll} of ${X.ofAll} answers) · ${X.letter}`);
    if (X.sq) L.push(`🎯 Actual school quiz questions: ${X.sq.right} of ${X.sq.of} right the first time`);
    if (X.sq && X.sq.missed) L.push(`🛠️ Corrected on Fix it: ${X.sq.fixed} of ${X.sq.missed}${X.sq.fixMissed ? ` (${X.sq.fixMissed} missed again)` : ''}${X.sq.notyet ? ` (${X.sq.notyet} not done yet)` : ''} · ${X.sq.end} of ${X.sq.of} right in the end`);
    if (X.rw) { const nm = x => `${x.em} ${x.name}`;
      if (X.rw.earned.length) L.push(`🎁 Reading reward earned: ${X.rw.earned.map(x => `${nm(x)} (${x.n} stars ${x.kind === 'w' ? 'this week' : 'this month'})${x.given ? ', given ✓' : ''}`).join('; ')}`);
      const g = X.rw.given.filter(x => !X.rw.earned.includes(x)); if (g.length) L.push(`🎁 Reward given today: ${g.map(nm).join(', ')}`);
      if (X.rw.used.length) L.push(`🎟️ Coupon used today: ${X.rw.used.map(nm).join(', ')}`); }
    if (X.yt) L.push(X.yt.mins ? `📺 YouTube: lost ${X.yt.mins} min of his 1 hour for rushing${X.yt.mins >= 60 ? ' (all of it)' : ` (he gets ${60 - X.yt.mins} min)`}. His iPad told him at ${tm(X.yt.first.t)} when his rushing hit ${X.yt.first.pct}%.` : '📺 YouTube: no time lost for rushing today');
    if (X.rush != null) L.push(`🏃 Rushed: ${X.rush}% of his taps came before the page finished talking (${X.rushN[0]} of ${X.rushN[1]}; lower is better)`);
    if (X.chk) L.push(`🔤 Sight words: ${X.chkRes.filter(z => z.ok).length} of ${X.chkRes.length} spelled right: ${X.chkRes.map(z => z.ok ? `${z.word} ✓` : `${z.word} ✗ (“${z.typed || '—'}”)`).join(', ')}${X.look && X.look.total ? ` · said them out loud ${X.look.heard || 0} of ${X.look.total}` : ''}${X.chkTries > 1 ? ` · first try (did it ${X.chkTries} times)` : ''}`);
    X.gymLine.forEach(g => L.push(`🏃 Gym: ${g}`));
    if (X.rd.length) L.push(`⭐ Read on his own: ${X.rd.map(e => `“${e.title || 'a story'}”${e.again ? ' (again)' : ''}`).join(', ')}`);
    if (X.bb.length) L.push(`🧠 Brain breaks: ${X.bb.length}${X.bb.some(b => b.skipped) ? ` (skipped ${X.bb.filter(b => b.skipped).length})` : ''}`);
    if (X.asks.length) L.push(`🙋 Asked for help ${X.asks.length} time${X.asks.length > 1 ? 's' : ''}`);
    const FXL = f => `🎯 ${f.end === f.of ? '✅ Corrected on Fix it' : f.fixed ? '🟠 Partly corrected on Fix it' : f.notyet || f.off ? '⏳ Not corrected yet' : '❌ Not corrected on Fix it'}: ${f.end}/${f.of} after Fix it (${f.fixed} of ${f.missed} fixed${f.again ? `, ${f.again} missed again` : ''}${f.notyet ? `, ${f.notyet} not done yet` : ''}${f.off ? `, ${f.off} Fix it off` : ''})`;
    const gr = x => x.grade && x.grade.letter ? `${x.grade.letter} (${x.grade.pct}%)` : x.of ? `${x.right} of ${x.of}${x.of ? ` (${Math.round(100 * x.right / x.of)}%)` : ''}` : 'done';
    if (X.subjects.length) { L.push('', 'Grades by class:'); X.subjects.forEach(g => { L.push(`${g.icon} ${g.name}: ${g.pct == null ? 'done' : `${g.letter} (${g.pct}%)`}${g.rush != null ? ` · rushed ${g.rush}%` : ''}`); g.items.forEach(x => { L.push(`   • ${x.school ? '📄 ' : ''}${plain(x.title)}: ${gr(x)}${x.rush != null ? ` · rushed ${x.rush}% (${x.rushN[0]} of ${x.rushN[1]} taps)` : ''}`); if (x.fx) L.push(`      ${FXL(x.fx)}`); }); }); }
    L.push('');
    if (X.sq) { const S2 = X.sq, FX = { fixed: '🎯 Fix it: ✓ got it right', missed: '🎯 Fix it: ✗ missed it again (a grown-up should go over it)', notyet: '🎯 Fix it: ⏳ not done yet', off: '🎯 Fix it: turned off today' };
      L.push(`📄 ACTUAL SCHOOL QUIZ QUESTIONS: ${S2.right}/${S2.of} right the first time`);
      if (S2.missed) L.push(`🎯 Fix it: ${S2.fixed} of ${S2.missed} right${S2.fixMissed ? ` · ${S2.fixMissed} missed again` : ''}${S2.notyet ? ` · ${S2.notyet} not done yet` : ''}${S2.off ? ` · ${S2.off} turned off` : ''}`, `✅ In the end: ${S2.end}/${S2.of} right`);
      S2.quizzes.forEach(z => { L.push(`${plain(z.title)}: ${z.list.filter(x => x.ok).length}/${z.list.length} first try`); z.list.filter(x => !x.ok).forEach(x => L.push(`  – ${x.q} ✗ first try → ${FX[x.fix]}`)); });
      L.push(''); }
    if (X.missed.length) { L.push('❌ What he missed (first try):'); X.missed.forEach(m => { L.push(`${plain(m.title)}${m.school ? ' (school)' : ''}:`); m.list.forEach(x => L.push(x.note ? `  – ${x.q} · ${x.note}` : x.spell ? `  – ${x.school ? '📄 ACTUAL SCHOOL QUIZ QUESTION: ' : ''}${x.q}: he spelled “${x.his}”` : `  – ${x.school ? '📄 ACTUAL SCHOOL QUIZ QUESTION: ' : ''}${x.q}${x.his ? ` He put: ${nodot(x.his)}.` : ''}${x.ans ? ` Answer: ${nodot(x.ans)}.` : ''}`)); }); }
    else if (X.work.length || X.chk) L.push('🌟 Nothing missed. Everything right the first time!');
    return L.join('\n');
  }

  function picture(X) {
    const W = 1080, P = 56, c = document.createElement('canvas'), g = c.getContext('2d');
    const F = (w, s) => `${w} ${s}px Fredoka, "Avenir Next", system-ui, sans-serif`;
    const wrap = (t, x, maxW, font) => { g.font = font; const words = String(t).split(' '), lines = []; let ln = ''; words.forEach(w => { const tt = ln ? ln + ' ' + w : w; if (g.measureText(tt).width > maxW && ln) { lines.push(ln); ln = w; } else ln = tt; }); if (ln) lines.push(ln); return lines; };
    const ops = []; let y = 0; const add = (h, fn) => { const yy = y; ops.push(() => fn(yy)); y += h; };
    const dt = new Date(X.day + 'T12:00:00').toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
    add(190, yy => { const gr = g.createLinearGradient(0, yy, W, yy + 190); gr.addColorStop(0, '#2563EB'); gr.addColorStop(1, '#7C3AED'); g.fillStyle = gr; g.fillRect(0, yy, W, 190);
      g.fillStyle = '#fff'; g.font = F(700, 56); g.fillText(`📚 ${X.name}'s day`, P, yy + 88); g.font = F(500, 32); g.fillStyle = '#E0E7FF'; g.fillText(dt, P, yy + 140); });
    y += 30;
    const tiles = [];
    if (X.items) tiles.push(['✅', `${X.done}/${X.items}`, 'work done', X.done >= X.items ? '#16A34A' : '#D97706']);
    if (X.avg != null) tiles.push(['📊', `${X.avg}% · ${X.letter}`, 'right 1st try', X.avg >= 80 ? '#16A34A' : X.avg >= 60 ? '#D97706' : '#DC2626']);
    if (X.sq) tiles.push(['🎯', `${X.sq.right}/${X.sq.of}`, 'school quiz Qs', X.sq.right === X.sq.of ? '#16A34A' : X.sq.end === X.sq.of ? '#D97706' : '#DC2626']);
    if (X.sq && X.sq.missed) { const f = X.sq; tiles.push(['🛠️', `${f.fixed}/${f.missed}`, f.notyet ? `fixed on Fix it · ${f.notyet} to go` : 'corrected on Fix it', f.fixed === f.missed ? '#16A34A' : f.fixMissed ? '#DC2626' : '#D97706']); }   // Dec 11 (Dylan): button at the top for it too
    if (X.chk) { const ok = X.chkRes.filter(z => z.ok).length; tiles.push(['🔤', `${ok}/${X.chkRes.length}`, 'sight words', ok === X.chkRes.length ? '#16A34A' : '#D97706']); }
    const rcol = p => p <= 10 ? '#16A34A' : p <= 25 ? '#D97706' : '#DC2626';
    if (X.rush != null) tiles.push(['🏃', `${X.rush}%`, `rushed · ${X.rushN[0]} of ${X.rushN[1]} taps`, rcol(X.rush)]);
    if (X.rw && X.rw.earned.length) tiles.push(['🎁', X.rw.earned.map(x => x.em).join(' '), 'Reading reward earned', '#7E22CE']);
    if (X.yt) tiles.push(['📺', X.yt.mins ? `−${X.yt.mins} min` : '0 lost', X.yt.mins ? (X.yt.mins >= 60 ? 'YouTube · all lost' : `YouTube · ${60 - X.yt.mins} min left`) : 'YouTube lost', X.yt.mins ? '#DC2626' : '#16A34A']);
    if (X.gym.length) { const g0 = (X.gym[0].extra && X.gym[0].extra.gym) || {}; tiles.push(['🏃', `${g0.min || ''} min`, g0.pauses && g0.pauses.length ? `gym · paused ${g0.pauses.length}×` : 'gym', '#0891B2']); }
    if (X.rd.length) tiles.push(['⭐', String(X.rd.filter(e => !e.again).length), 'reading stars', '#CA8A04']);
    if (X.bb.length) tiles.push(['🧠', String(X.bb.length), X.bb.some(b => b.skipped) ? `breaks · ${X.bb.filter(b => b.skipped).length} skipped` : 'brain breaks', '#9333EA']);
    const cols = 3, tw = (W - P * 2 - 24 * (cols - 1)) / cols, th = 150;
    for (let i = 0; i < tiles.length; i += cols) add(th + 24, yy => tiles.slice(i, i + cols).forEach((t, j) => { const x = P + j * (tw + 24);
      g.fillStyle = '#F8FAFC'; g.strokeStyle = '#E2E8F0'; g.lineWidth = 3; g.beginPath(); g.roundRect(x, yy, tw, th, 22); g.fill(); g.stroke();
      g.font = F(500, 40); g.fillText(t[0], x + 22, yy + 56); g.fillStyle = t[3]; g.font = F(700, 46); g.fillText(t[1], x + 78, yy + 62); g.fillStyle = '#475569'; g.font = F(500, 26); g.fillText(t[2], x + 24, yy + 116); }));
    y += 10;
    const head = (t, col = '#0F172A') => add(66, yy => { g.fillStyle = col; g.font = F(700, 36); g.fillText(t, P, yy + 44); });
    if (X.subjects.length) {
      head('📝 Grades by class');
      const col = p => p == null ? '#16A34A' : p >= 80 ? '#16A34A' : p >= 60 ? '#D97706' : '#DC2626';
      const chip = (yy, txt, c, big) => { g.font = F(700, big ? 32 : 28); const tw2 = g.measureText(txt).width + 28; g.fillStyle = c; g.beginPath(); g.roundRect(W - P - tw2, yy + 4, tw2, big ? 48 : 42, 22); g.fill(); g.fillStyle = '#fff'; g.fillText(txt, W - P - tw2 + 14, yy + (big ? 39 : 35)); };
      X.subjects.forEach(sb => {
        add(62, yy => { g.fillStyle = '#EEF2FF'; g.beginPath(); g.roundRect(P - 10, yy, W - P * 2 + 20, 56, 14); g.fill(); g.fillStyle = '#1E1B4B'; g.font = F(700, 32); g.fillText(`${sb.icon} ${sb.name}`, P + 6, yy + 39);
          chip(yy, sb.pct == null ? '✓' : `${sb.letter} ${sb.pct}%`, col(sb.pct), true);
          if (sb.rush != null) { g.font = F(700, 32); const cw = g.measureText(sb.pct == null ? '✓' : `${sb.letter} ${sb.pct}%`).width + 28; g.font = F(600, 24); const t2 = `🏃 rushed ${sb.rush}%`, w2 = g.measureText(t2).width; g.fillStyle = rcol(sb.rush); g.fillText(t2, W - P - cw - w2 - 18, yy + 37); } });
        sb.items.forEach(x => { const pct = x.grade && x.grade.pct != null ? x.grade.pct : x.of ? Math.round(100 * x.right / x.of) : null, txt = x.grade && x.grade.letter ? `${x.grade.letter} ${x.grade.pct}%` : x.of ? `${x.right}/${x.of}` : '✓';
          const lines = wrap(`${x.school ? '📄 ' : ''}${x.title}`, P, W - P * 2 - 330, F(500, 28));
          add(Math.max(52, lines.length * 36 + 14), yy => { g.fillStyle = '#1E293B'; g.font = F(500, 28); lines.forEach((l, k) => g.fillText(l, P + 36, yy + 34 + k * 36)); chip(yy, txt, col(pct));
            if (x.rush != null) { g.font = F(700, 28); const cw = g.measureText(txt).width + 28; g.font = F(600, 22); const t2 = `🏃 ${x.rush}%`, w2 = g.measureText(t2).width; g.fillStyle = rcol(x.rush); g.fillText(t2, W - P - cw - w2 - 16, yy + 33); } });
          if (x.fx) { const f = x.fx, ok = f.end === f.of, wait = !f.fixed && (f.notyet || f.off) && !f.again;
            const t = `🎯 ${ok ? '✓ Corrected on Fix it' : f.fixed ? 'Partly corrected on Fix it' : wait ? '⏳ Not corrected yet' : '✗ Not corrected on Fix it'} · ${f.end}/${f.of} after Fix it`, c = ok ? ['#DCFCE7', '#15803D'] : wait || f.fixed ? ['#FEF3C7', '#92400E'] : ['#FEE2E2', '#B91C1C'];
            add(48, yy => { g.font = F(700, 23); const w = g.measureText(t).width + 26; g.fillStyle = c[0]; g.beginPath(); g.roundRect(P + 36, yy + 2, w, 38, 19); g.fill(); g.fillStyle = c[1]; g.fillText(t, P + 49, yy + 29); }); } });
        y += 10; });
      y += 6;
    }
    if (X.chk) {   // Dec 8 (Dylan: "his daily summary didn't include his daily sight words?"): every word, ✓ or ✗ with what he typed
      head('🔤 Today’s sight words');
      const cw = (W - P * 2 - 24) / 3;
      for (let i = 0; i < X.chkRes.length; i += 3) add(66, yy => X.chkRes.slice(i, i + 3).forEach((z, j) => { const x = P + j * (cw + 12);
        g.fillStyle = z.ok ? '#DCFCE7' : '#FEE2E2'; g.beginPath(); g.roundRect(x, yy, cw, 56, 14); g.fill();
        g.fillStyle = z.ok ? '#15803D' : '#B91C1C'; g.font = F(700, 28); g.fillText(`${z.ok ? '✓' : '✗'} ${z.word}`, x + 14, yy + 37);
        if (!z.ok) { g.font = F(600, 22); const t2 = `“${z.typed || '—'}”`; g.fillText(t2, x + cw - g.measureText(t2).width - 12, yy + 36); } }));
      if ((X.look && X.look.total) || X.chkTries > 1) add(44, yy => { g.fillStyle = '#475569'; g.font = F(500, 24); g.fillText([X.look && X.look.total ? `🗣️ Said them out loud ${X.look.heard || 0} of ${X.look.total}` : '', X.chkTries > 1 ? `first try shown (did it ${X.chkTries} times)` : ''].filter(Boolean).join(' · '), P, yy + 30); });
      y += 10;
    }
    if (X.sq) {   // Dec 11 (Dylan): the school's real quiz questions, first try and after 🎯 Fix it, so Mom and Dad aren't left wondering
      const S2 = X.sq; head('📄 Actual school quiz questions');
      const FX = { fixed: ['✓ Fix it: got it right', '#15803D', '#DCFCE7'], missed: ['✗ Fix it: missed again · go over it with him', '#B91C1C', '#FEE2E2'], notyet: ['⏳ Fix it: not done yet', '#92400E', '#FEF3C7'], off: ['Fix it was turned off today', '#475569', '#F1F5F9'] };
      const box = (yy, h, bg, bd) => { g.fillStyle = bg; g.strokeStyle = bd; g.lineWidth = 3; g.beginPath(); g.roundRect(P - 10, yy, W - P * 2 + 20, h, 16); g.fill(); g.stroke(); };
      const lines = [[`${S2.right}/${S2.of}`, 'right the first time', S2.right === S2.of ? '#16A34A' : '#DC2626']];
      if (S2.missed) lines.push([`${S2.fixed}/${S2.missed}`, `right on Fix it${S2.fixMissed ? ` · ${S2.fixMissed} missed again` : ''}${S2.notyet ? ` · ${S2.notyet} not done yet` : ''}${S2.off ? ` · ${S2.off} off` : ''}`, S2.fixed === S2.missed ? '#16A34A' : S2.notyet && !S2.fixMissed ? '#D97706' : '#DC2626'],
        [`${S2.end}/${S2.of}`, 'right in the end', S2.end === S2.of ? '#16A34A' : '#D97706']);
      add(lines.length * 58 + 20, yy => { box(yy, lines.length * 58 + 8, '#FFFBEB', '#F59E0B'); lines.forEach((l, k) => { g.fillStyle = l[2]; g.font = F(700, 40); g.fillText(l[0], P + 10, yy + 50 + k * 58); const w = g.measureText(l[0]).width; g.fillStyle = '#334155'; g.font = F(600, 28); g.fillText(l[1], P + 28 + w, yy + 48 + k * 58); }); });
      S2.quizzes.forEach(z => {
        add(46, yy => { g.fillStyle = '#7C2D12'; g.font = F(700, 28); const t = `📄 ${z.title}`, sc = `${z.list.filter(x => x.ok).length}/${z.list.length} first try`; g.fillText(t, P, yy + 34); g.font = F(700, 26); g.fillText(sc, W - P - g.measureText(sc).width, yy + 34); });
        z.list.filter(x => !x.ok).forEach(x => { const l1 = wrap('✗ ' + x.q, P, W - P * 2 - 30, F(500, 27)), f = FX[x.fix];
          add(l1.length * 34 + 56, yy => { g.fillStyle = '#334155'; g.font = F(500, 27); l1.forEach((l, k) => g.fillText(l, P + 14, yy + 28 + k * 34));
            g.font = F(700, 23); const w = g.measureText(f[0]).width + 26, y2 = yy + l1.length * 34 + 6; g.fillStyle = f[2]; g.beginPath(); g.roundRect(P + 40, y2, w, 38, 19); g.fill(); g.fillStyle = f[1]; g.fillText(f[0], P + 53, y2 + 27); }); });
        y += 6; });
      y += 14;
    }
    if (X.missed.length) {
      head('❌ What he missed (first try)', '#B91C1C');
      X.missed.forEach(m => {
        add(48, yy => { g.fillStyle = '#7F1D1D'; g.font = F(700, 28); g.fillText(`${m.school ? '📄 ' : ''}${m.title}`, P, yy + 34); });
        m.list.forEach(x => { const s = x.note ? `${x.q} · ${x.note}` : x.spell ? `${x.q}: he spelled “${x.his}”` : `${x.q}`;
          const sub = x.note || x.spell ? '' : [x.his ? `He put: ${nodot(x.his)}` : '', x.ans ? `Answer: ${nodot(x.ans)}` : ''].filter(Boolean).join('   ·   ');
          const l1 = wrap('• ' + s, P, W - P * 2 - 20, F(500, 27)), l2 = sub ? wrap(sub, P, W - P * 2 - 50, F(600, 25)) : [];
          if (x.school) add(46, yy => {   // Dec 9 (Dylan): so Mom knows it was the school's real quiz question, not one of ours
            const t = '📄 ACTUAL SCHOOL QUIZ QUESTION'; g.font = F(700, 22); const w = g.measureText(t).width + 26;
            g.fillStyle = '#FEF3C7'; g.strokeStyle = '#D97706'; g.lineWidth = 2; g.beginPath(); g.roundRect(P + 10, yy + 6, w, 36, 18); g.fill(); g.stroke();
            g.fillStyle = '#92400E'; g.fillText(t, P + 23, yy + 31); });
          add(l1.length * 34 + l2.length * 32 + 14, yy => { g.fillStyle = '#334155'; g.font = F(500, 27); l1.forEach((l, k) => g.fillText(l, P + 10, yy + 28 + k * 34));
            g.font = F(600, 25); l2.forEach((l, k) => { g.fillStyle = '#B45309'; g.fillText(l, P + 40, yy + 28 + l1.length * 34 + k * 32); }); }); });
        y += 8; });
    } else if (X.work.length || X.chk) { head('🌟 Nothing missed: all right the first time!', '#15803D'); }
    y += 20; add(60, yy => { g.fillStyle = '#94A3B8'; g.font = F(500, 22); g.fillText(X.rush != null ? '🏃 Rushed = taps before the page finished talking (lower is better) · From The Study' : 'From The Study · thatonedrawer.com', P, yy + 30); });
    c.width = W; c.height = Math.max(600, y); g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, W, c.height); g.textBaseline = 'alphabetic';
    ops.forEach(f => f()); return c;
  }

  async function open() {
    const X = build(); if (!X) return alert('His day hasn’t loaded yet. Try again in a second.');
    const c = picture(X), txt = text(X), url = c.toDataURL('image/png');
    const blob = await new Promise(r => c.toBlob(r, 'image/png')), fname = `${X.name.replace(/[^\w]+/g, '')}-day-${X.day}.png`;
    document.getElementById('dsWrap')?.remove();
    const w = document.createElement('div'); w.id = 'dsWrap';
    w.innerHTML = `<div class="ds-box"><div class="ds-top"><b>📤 Day summary for Mom</b><button type="button" class="btn" id="dsClose">✕ Close</button></div>
      <div class="ds-btns"><button type="button" class="btn primary" id="dsShare">📤 Share (Messages…)</button><button type="button" class="btn" id="dsCopyPic">🖼️ Copy picture</button><button type="button" class="btn" id="dsCopyTxt">📋 Copy text</button><a class="btn" id="dsSave" download="${esc(fname)}" href="${url}" style="text-decoration:none">⬇️ Save picture</a></div>
      <p class="ds-msg" id="dsMsg"></p><img src="${url}" alt="Day summary picture"><textarea readonly rows="10">${esc(txt)}</textarea></div>`;
    document.body.appendChild(w);
    const msg = t => { $('dsMsg').textContent = t; };
    $('dsClose').onclick = () => w.remove();
    $('dsCopyTxt').onclick = async () => { try { await navigator.clipboard.writeText(txt); msg('Text copied. Paste it in your text to her.'); } catch (e) { w.querySelector('textarea').select(); msg('Select-all is on: tap Copy.'); } };
    $('dsCopyPic').onclick = async () => { try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); msg('Picture copied. Paste it in your text to her.'); } catch (e) { msg('This browser can’t copy pictures. Use Share or Save picture.'); } };
    $('dsShare').onclick = async () => { const file = new File([blob], fname, { type: 'image/png' });
      try { if (navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file], text: txt }); else if (navigator.share) await navigator.share({ text: txt }); else msg('Sharing isn’t available here. Use Copy text / Save picture.'); } catch (e) { if (e && e.name !== 'AbortError') msg('Couldn’t share. Use Copy text / Save picture.'); } };
  }
  window.DAYSUM_OPEN = open; window.DAYSUM_BUILD = build; window.DAYSUM_TEXT = text; window.DAYSUM_PICTURE = picture;
  const st = document.createElement('style'); st.textContent = `
    #dsWrap { position:fixed; inset:0; z-index:5000; background:rgba(2,6,23,.75); display:grid; place-items:start center; overflow:auto; padding:20px 10px; }
    #dsWrap .ds-box { width:min(760px,96vw); background:var(--surface,#0F172A); border:1px solid var(--line,#334155); border-radius:18px; padding:14px 16px; }
    #dsWrap .ds-top { display:flex; justify-content:space-between; align-items:center; font-size:20px; margin-bottom:10px; }
    #dsWrap .ds-btns { display:flex; gap:8px; flex-wrap:wrap; } #dsWrap img { width:100%; border-radius:12px; margin:10px 0; display:block; }
    #dsWrap textarea { width:100%; box-sizing:border-box; font:14px/1.4 system-ui,sans-serif; background:transparent; color:inherit; border:1px solid var(--line,#334155); border-radius:10px; padding:8px; }
    #dsWrap .ds-msg { min-height:1.2em; margin:8px 0 0; color:#34D399; font-weight:600; }`; document.head.appendChild(st);
})();
