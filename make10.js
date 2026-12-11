/* The Study: Add by Making 10 (Math) and Magazine Page (ELA). Added Dec 3, 2026 for the 12/3/26 school day.
   Loaded after skills.js by index.html and do.html.
   - Add by Making 10 (make10), from Stride "Addition Strategies (D): Add by Making 10" and the school quiz "5.04 Adding by Making 10".
     One problem per line, with a word in front that says what kind:
       fill: 7          7 + _ = 10. He taps the empty boxes of the ten-frame to fill it, then types the missing number.
       tens: 10 + 5     two ten-frames; he adds.
       frames: 9 + 3    make a 10 with ten-frames: he taps dots in the second frame to move them into the first until it's full, then adds.
       bond: 8 + 9      break the second number apart (number bond): 8 needs 2 → 9 is 2 and 7 → 10 + 7.
       left: 7 + 8      □ + □ + 8: break the FIRST number apart so the 8 makes a 10 (5 + 2 + 8 → 15).
       right: 9 + 6     9 + □ + □: break the second number apart (9 + 1 + 5 → 15).
       add: 4 + 10      just add.
   - Magazine Page (magazine), from Stride "Make Connections: By the Light of the Moon" (B): cut out five text features and glue them on
     a page. On screen he drags each piece (title, heading, text, photo, caption) to where it goes on his page, then names each one. */

const M10_KINDS = {
  fill: { part: 'Fill the Ten-Frame', sub: 'How many more make 10? Fill the ten-frame.' },
  tens: { part: 'Ten and Some More', sub: 'Use the ten-frames to add.' },
  frames: { part: 'Make a 10 with Ten-Frames', sub: 'Move dots to fill the first ten-frame. Then add.' },
  bond: { part: 'Make a 10', sub: 'Break a number apart to make a 10. Then add.' },
  left: { part: 'Make a 10', sub: 'Break a number apart to make a 10. Then add.' },
  right: { part: 'Make a 10', sub: 'Break a number apart to make a 10. Then add.' },
  add: { part: 'Add', sub: 'Add.' },
  learn: { part: 'Learn: Make 10', sub: '' },
  partner: { part: 'Make 10 Partners', sub: 'How many more make 10?' }   // Dec 3: the daily warm-up (peek at the ten-frame if he needs it)   // Dec 3: a short lesson (make-10 partners, count the empty boxes, ten and some more)
};
/* Dec 3, 2026 (Dylan, after a C on the Making 10 quiz: "give him learning material to help and then requiz him on the same concepts
   (in the same assignment)"): a line `learn: 10` is a short lesson; a line `quiz:` splits the problems. Everything before it is
   Practice (not graded, more help: the ten-frames open by themselves), everything after it is the Quiz (graded). */
function M10_parse(s) {
  let q = false;
  const out = L_lines(s).map(l => {
    if (/^\s*quiz\s*:?\s*$/i.test(l)) { q = true; return null; }
    const m = l.match(/^\s*([a-z]+)\s*:\s*(.*)$/i), kind = m ? m[1].toLowerCase() : 'add', n = L_ints(m ? m[2] : l);
    if (!M10_KINDS[kind]) return null;
    if (kind === 'learn') return { kind, a: 0, b: 0, sum: 0, quiz: q };
    const x = M10_one(kind, n); if (x) x.quiz = q; return x;
  }).filter(Boolean);
  if (out.some(x => x.quiz)) out.forEach(x => { if (!x.quiz && x.kind !== 'learn') x.practice = true; });
  return out;
}
function M10_one(kind, n) {
  {
    if (kind === 'partner') return n.length && n[0] >= 1 && n[0] <= 9 ? { kind, a: n[0], b: 10 - n[0], sum: 10 } : null;
    if (kind === 'fill') return n.length && n[0] >= 0 && n[0] <= 10 ? { kind, a: n[0], b: 10 - n[0], sum: 10 } : null;
    if (n.length < 2) return null;
    const [a, b] = n; return { kind, a, b, sum: a + b };
  }
}
/* the two parts the number is broken into, in the order the boxes sit on the sheet */
function M10_split(x) {
  if (x.kind === 'left') return [x.a - (10 - x.b), 10 - x.b];      // 7 + 8 → 5 + 2 + 8
  return [10 - x.a, x.b - (10 - x.a)];                              // 8 + 9 → 8 + 2 + 7 (bond under the 9); 9 + 6 → 9 + 1 + 5
}
const M10_ok = x => x.kind === 'learn' || x.kind === 'partner' || x.kind === 'fill' || x.kind === 'add' || x.kind === 'tens' ? true
  : x.kind === 'left' ? x.b < 10 && x.a > 10 - x.b && x.a <= 10 : x.a < 10 && x.b > 10 - x.a && x.b <= 10;

/* a ten-frame (2 rows of 5). cells: array of '' | 'a' | 'b' */
function M10_frame(cells, { id = '', tap = false, small = false } = {}) {
  return `<div class="m10-tf${small ? ' sm' : ''}"${id ? ` id="${id}"` : ''}>${Array.from({ length: 10 }, (_, k) => `<${tap ? 'button type="button"' : 'span'} class="c" data-k="${k}">${cells[k] ? `<i class="${cells[k]}"></i>` : ''}</${tap ? 'button' : 'span'}>`).join('')}</div>`;
}
const M10_cells = (n, cls = 'a') => Array.from({ length: 10 }, (_, k) => k < n ? cls : '');

/* printed ten-frame / boxes */
const M10_pFrame = (n, col = '#5EC8C8', n2 = 0, col2 = '#F28B82') => `<div style="display:inline-grid;grid-template-columns:repeat(5,34px);border:2px solid #1F2937;background:#fff">${Array.from({ length: 10 }, (_, k) => `<div style="height:34px;border:1px solid #1F2937;display:grid;place-items:center">${k < n ? `<span style="width:24px;height:24px;border-radius:50%;background:${col}"></span>` : k < n + n2 ? `<span style="width:24px;height:24px;border-radius:50%;background:${col2}"></span>` : ''}</div>`).join('')}</div>`;
const M10_pBox = (w = 44) => `<span style="display:inline-block;width:${w}px;height:${w}px;border:2px solid #2563EB;vertical-align:middle"></span>`;

Object.assign(LT, {
  make10: {
    name: 'Add by Making 10', cls: 'math',
    help: 'Making a 10 to add. Fill a ten-frame (7 + _ = 10), add with two ten-frames (10 + 5), move dots to fill a ten-frame then add (9 + 3), and break a number apart to make a 10 (8 + 9 = 8 + 2 + 7 = 17). On screen he taps the boxes and dots and types each number.',
    schools: {
      '2026-12-03': { note: 'Same problems as the school sheet “Addition Strategies (D): Add by Making 10” (1–10), in the same kinds: fill the ten-frame, add with ten-frames, make a 10 with ten-frames, the number bonds, and the □ + □ + 8 / 9 + □ + □ boxes.', set: () => ({ heading: 'Add by Making 10', probs: 'fill: 7\nfill: 4\ntens: 10 + 5\ntens: 9 + 10\nframes: 9 + 3\nframes: 6 + 7\nbond: 8 + 9\nbond: 7 + 4\nleft: 7 + 8\nright: 9 + 6' }) }
    },
    own: () => ({ heading: 'Add by Making 10', probs: 'fill: 6\ntens: 10 + 4\nframes: 8 + 5\nbond: 9 + 4\nleft: 6 + 8\nright: 7 + 6\nadd: 3 + 10' }),
    fields: () => [
      { k: 'heading', label: 'Title', type: 'text', help: 'Put “Quiz” in the title to make it a quiz on his day (after the worksheets).' },
      { k: 'probs', label: 'Problems', type: 'area', rows: 10, help: 'One per line. fill: 7 (7 + _ = 10) · tens: 10 + 5 · frames: 9 + 3 (move dots into the first ten-frame) · bond: 8 + 9 (break the 9 apart) · left: 7 + 8 (□ + □ + 8) · right: 9 + 6 (9 + □ + □) · add: 4 + 10' }
    ],
    acts: () => [],
    title: c => (c.heading || '').trim() || 'Add by Making 10',
    data: c => ({ heading: LT.make10.title(c), probs: M10_parse(c.probs), schoolQ: L_list(c.schoolQ || '') }),   // schoolQ: the school quiz's own problems, like "4 + 7" (Parent Review tags them)
    check: d => {
      if (!d.probs.length) return 'Type some problems, like “bond: 8 + 9”.';
      const bad = d.probs.filter(x => !M10_ok(x));
      return bad.length ? `These can’t make a 10 that way: ${bad.map(x => `${x.kind}: ${x.a} + ${x.b}`).join('; ')}.` : '';
    }
  }
});
L_IDS.push('make10');
L_CLASS_OF.make10 = 'math';

LT.make10.print = (d, exact) => {
  let n = 0;
  const num = () => `<b style="color:#2563EB;font:700 22px Fredoka,sans-serif;width:36px;display:inline-block">${++n}.</b>`;
  const eq = t => `<span style="font:700 28px Fredoka,sans-serif">${t}</span>`;
  const one = x => {
    if (x.kind === 'fill') return `<div>${num()}${eq(`${x.a} + ${L_blank(60)} = 10`)}<div style="margin:8px 36px">${M10_pFrame(x.a)}</div></div>`;
    if (x.kind === 'tens') return `<div>${num()}${eq(`${x.a} + ${x.b} = ${L_blank(70)}`)}<div style="margin:8px 36px;display:flex;gap:12px">${M10_pFrame(Math.min(10, x.a))}${M10_pFrame(Math.min(10, x.b), '#F28B82')}</div></div>`;
    if (x.kind === 'frames') return `<div>${num()}${eq(`${x.a} + ${x.b} = ${L_blank(70)}`)}<div style="margin:8px 36px;display:flex;gap:12px">${M10_pFrame(x.a)}${M10_pFrame(0)}</div><div style="margin:0 36px;font:400 15px Andika,sans-serif;color:#475569">${x.b} more: draw them to make a 10 first.</div></div>`;
    if (x.kind === 'bond') return `<div>${num()}${eq(`${x.a} + ${x.b} = `)}${M10_pBox()}<div style="margin:4px 0 0 92px"><svg width="70" height="30"><line x1="35" y1="2" x2="12" y2="28" stroke="#1F2937" stroke-width="2"/><line x1="35" y1="2" x2="58" y2="28" stroke="#1F2937" stroke-width="2"/></svg><div style="display:flex;gap:16px">${M10_pBox()}${M10_pBox()}</div></div></div>`;
    if (x.kind === 'left') return `<div>${num()}${eq(`${x.a} + ${x.b}`)}<div style="margin:8px 36px;font:700 26px Fredoka,sans-serif">${M10_pBox()} + ${M10_pBox()} + ${x.b}</div><div style="margin:0 36px 0 90px">${M10_pBox()}</div></div>`;
    if (x.kind === 'right') return `<div>${num()}${eq(`${x.a} + ${x.b}`)}<div style="margin:8px 36px;font:700 26px Fredoka,sans-serif">${x.a} + ${M10_pBox()} + ${M10_pBox()}</div><div style="margin:0 36px 0 90px">${M10_pBox()}</div></div>`;
    return `<div>${num()}${eq(`${x.a} + ${x.b} = ${L_blank(70)}`)}</div>`;
  };
  const per = 6, pages = [];
  for (let i = 0; i < d.probs.length; i += per) pages.push(d.probs.slice(i, i + per));
  return pages.map((pg, k) => L_sheetOf((k ? nameDate() : nameDate() + title(d.heading, 'Addition Strategies', star('#16A34A'), star('#2563EB')) + L_h(1, '#2563EB', 'Make a 10 to add. Show your work.'))
    + `<div style="display:grid;grid-template-columns:1fr 1fr;gap:26px 24px;padding:6px 16px">${pg.map(one).join('')}</div>`, exact, { gap: 14 })).join('');
};

LT.make10.run = () => {
  const d = SD;
  if (!Array.isArray(d.probs) && d.src) d.probs = M10_parse(d.src);   // Dec 4: 🔢 Math Fix-Up (made in Parent Review) sends the problem lines
  /* Dec 4 (careful mode, Math Fix-Up): before each number pad, a 3-second "Look carefully…" bar, so he looks at the problem (and the
     ten-frame) before he can answer */
  let thinkN = 0;
  const think = async () => { const io = $('io'); if (!io) return; io.insertAdjacentHTML('afterbegin', '<div class="m10-think" id="m10think">🤔 Look carefully first… <i><b></b></i></div>');
    if (thinkN++ < 2) say('Take your time. Look carefully first.', 0.92); await wait(3000); const t = $('m10think'); if (t) t.remove(); };
  const eqHtml = (x, boxes = {}) => {   // the problem, with its boxes (filled ones show their number; `now` = the box he's on)
    const bx = (k, w = '') => `<span class="m10-bx${boxes.now === k ? ' now' : ''}${boxes[k] != null ? ' f' : ''}${w}">${boxes[k] != null ? boxes[k] : ''}</span>`;
    if (x.kind === 'fill' || x.kind === 'partner') return `<div class="ls-add">${x.a}<i>+</i>${bx('m')}<i>=</i>10</div>`;
    if (x.kind === 'bond') return `<div class="m10-eqw"><div class="ls-add">${x.a}<i>+</i><span class="m10-top">${x.b}</span><i>=</i>${bx('s')}</div><div class="m10-bond"><svg viewBox="0 0 120 44" width="120" height="44"><line x1="60" y1="2" x2="22" y2="42"/><line x1="60" y1="2" x2="98" y2="42"/></svg><div>${bx('p0')}${bx('p1')}</div></div></div>`;
    if (x.kind === 'left') return `<div class="m10-eqw"><div class="ls-add sm">${x.a}<i>+</i>${x.b}</div><div class="ls-add">${bx('p0')}<i>+</i>${bx('p1')}<i>+</i>${x.b}</div><div class="ls-add">${bx('s')}</div></div>`;
    if (x.kind === 'right') return `<div class="m10-eqw"><div class="ls-add sm">${x.a}<i>+</i>${x.b}</div><div class="ls-add">${x.a}<i>+</i>${bx('p0')}<i>+</i>${bx('p1')}</div><div class="ls-add">${bx('s')}</div></div>`;
    return `<div class="ls-add">${x.a}<i>+</i>${x.b}<i>=</i>${bx('s')}</div>`;
  };
  const kindOf = x => (x.practice ? 'p:' : x.quiz ? 'q:' : '') + (['bond', 'left', 'right'].includes(x.kind) ? 'split' : x.kind);
  const groups = [];
  d.probs.forEach(x => { const g = groups.at(-1); if (g && kindOf(g.list[0]) === kindOf(x)) g.list.push(x); else groups.push({ list: [x] }); });
  const used = {};
  const partName = x => { const base = (x.practice ? 'Practice: ' : x.quiz ? 'Quiz: ' : '') + M10_KINDS[x.kind].part; used[base] = (used[base] || 0) + 1; return used[base] > 1 ? `${base} (${used[base]})` : base; };

  // the number he types shows right in the box he's on (the numpad's own display is hidden by CSS while a box is lit)
  let curSchool = false;   // Dec 11 (Dylan: no school quiz tells him the answer): a school problem gets one try, no answer
  const NP = async (ans, o) => { if (d.careful) await think(); const pr = L_numpad(ans, { ...(o || {}), once: curSchool }), nbs = [...app.querySelectorAll('.m10-bx.now')], nb = nbs[0], ns = $('nshow');
    if (nb && ns) new MutationObserver(() => { nbs.forEach(b => { b.textContent = ns.textContent; b.classList.toggle('ok', ns.classList.contains('ok')); }); if (!ns.textContent && !ns.classList.contains('ok')) { nb.classList.remove('shake'); void nb.offsetWidth; } }).observe(ns, { childList: true, subtree: true, attributes: true });
    return pr; };
  const mark0 = (...a) => mark(...a);   // the page's mark (doOne shadows the name)
  const doOne = async (x, P, i, n) => {
    const mark = (...a) => { mark0(...a); if (x.practice || x.kind === 'learn') L_free(); };   // practice isn't graded
    if (x.kind === 'learn') return M10_learn(mark, P);
    curSchool = !x.practice && typeof L_isSchoolQ === 'function' && [`${x.a} + ${x.b}`, `${x.a} + ? = 10`, `${x.a} + _ = 10`].some(L_isSchoolQ);
    const top = (sub, boxes, extra = '') => { app.innerHTML = L_exactTag() + head(sub) + L_count(i, n, 'Problem') + eqHtml(x, boxes) + extra + '<div id="io"></div>'; };
    if (x.kind === 'partner') {
      top(M10_KINDS.partner.sub, { now: 'm' }, `<div class="row acts"><button class="btn" id="peek">👀 Peek at the ten-frame</button></div><div id="pk"></div>`);
      let peeked = false; if (x.practice) setTimeout(() => { const pb = $('peek'); if (pb) pb.click(); }, 0); $('peek').onclick = () => { peeked = true; $('peek').remove(); $('pk').innerHTML = `<div class="m10-row">${M10_frame(M10_cells(x.a))}</div><div class="message">Count the empty boxes!</div>`; };
      say(`${x.a} and what make 10?`, 0.9);
      const r = await NP(x.b, { hint: 'Count the empty boxes on the ten-frame. Try again.' });
      mark(P, `${x.a} + ? = 10`, r.ok, r.typed, String(x.b), null, { text: `${x.a} and what make 10?${peeked ? ' (he peeked at the ten-frame)' : ''}` }, r.attempts);
      return;
    }
    if (x.kind === 'fill') {
      top(M10_KINDS.fill.sub, { now: 'm' }, `<div class="m10-row">${M10_frame(M10_cells(x.a), { id: 'tf', tap: true })}</div><div class="message" id="msg0">Tap the empty boxes to fill the ten-frame.</div>`);
      say(`${x.a} plus what makes 10? Tap the empty boxes to fill the ten-frame.`, 0.9);
      let added = 0;
      await new Promise(res => { $('tf').onclick = e => { const c = e.target.closest('.c'); if (!c || c.querySelector('i')) return; added++; c.innerHTML = '<i class="b pop"></i>'; fb(String(added), 1.05);
        if (x.a + added === 10) { $('tf').onclick = null; $('msg0').textContent = `You filled it! ${x.a} and ${added} more make 10.`; $('msg0').className = 'message good'; nextUp(1300).then(res); } }; });
      say(`So, ${x.a} plus what makes 10?`, 0.9);
      const r = await NP(x.b, { hint: 'Count the dots you added. Try again.' });
      mark(P, `${x.a} + _ = 10`, r.ok, r.typed, String(x.b), null, { text: `${x.a} + ? = 10 (he filled the ten-frame first)`, html: M10_frame([...M10_cells(x.a), ...[]].map((c, k) => k < x.a ? 'a' : 'b'), { small: true }) }, r.attempts);
      return;
    }
    if (x.kind === 'tens' || x.kind === 'add') {
      const fr = x.kind === 'tens' ? `<div class="m10-row">${M10_frame(M10_cells(Math.min(10, x.a)), { small: false })}${M10_frame(M10_cells(Math.min(10, x.b), 'b'))}</div>` : '';
      top(M10_KINDS[x.kind].sub, { now: 's' }, fr);
      say(`What is ${x.a} plus ${x.b}?`, 0.9);
      const r = await NP(x.sum, { hint: x.kind === 'tens' ? 'One ten-frame is full: that’s 10. Count on from 10. Try again.' : (x.a < 10 && x.b < 10 && x.sum > 10) ? `Make a 10 first: ${Math.max(x.a, x.b)} needs ${10 - Math.max(x.a, x.b)} more. Try again.` : 'Count on from the bigger number. Try again.' });
      mark(P, `${x.a} + ${x.b}`, r.ok, r.typed, String(x.sum), null, { text: `${x.a} + ${x.b}${x.kind === 'tens' ? ' (with two ten-frames)' : ''}` }, r.attempts);
      return;
    }
    if (x.kind === 'frames') {
      const A = M10_cells(x.a), B = M10_cells(x.b, 'b'), need = 10 - x.a;
      top(M10_KINDS.frames.sub, { now: 's' }, `<div class="m10-row" id="m10f">${M10_frame(A, { id: 'tfA' })}${M10_frame(B, { id: 'tfB', tap: true })}</div><div class="message" id="msg0">Tap a dot in the second ten-frame to move it into the first one.</div>`);
      say(`${x.a} plus ${x.b}. Make a 10! Tap a dot in the second ten-frame to move it into the first one.`, 0.9);
      let moved = 0;
      await new Promise(res => { $('tfB').onclick = e => { const c = e.target.closest('.c'); if (!c || !c.querySelector('i')) return;
        c.innerHTML = ''; const to = $('tfA').querySelector(`[data-k="${x.a + moved}"]`); to.innerHTML = '<i class="b pop"></i>'; moved++; fb(String(x.a + moved), 1.05);
        if (moved === need) { $('tfB').onclick = null; const rest = x.b - need; $('msg0').textContent = `10! Now it’s 10 + ${rest}.`; $('msg0').className = 'message good'; say(`You made a 10! Now it's 10 plus ${rest}.`, 0.92); nextUp(2200).then(res); } }; });
      const r = await NP(x.sum, { hint: `10 and ${x.b - need} more. Try again.` });
      mark(P, `${x.a} + ${x.b}`, r.ok, r.typed, String(x.sum), null, { text: `${x.a} + ${x.b}: he moved ${need} dot${need > 1 ? 's' : ''} to make a 10, then added 10 + ${x.b - need}.` }, r.attempts);
      return;
    }
    // bond / left / right: the part that makes 10 first, then the rest, then the answer
    const [p0, p1] = M10_split(x), boxes = {};
    const tenWith = x.kind === 'left' ? x.b : x.a, broken = x.kind === 'left' ? x.a : x.b;
    const tenBox = x.kind === 'left' ? 'p1' : 'p0', restBox = x.kind === 'left' ? 'p0' : 'p1';
    const tenPart = x.kind === 'left' ? p1 : p0, restPart = x.kind === 'left' ? p0 : p1;
    const help = `<button class="btn ls-help" id="m10help">🆘 Show me ten-frames</button><div id="m10hb"></div>`;
    const wire = () => { const b = $('m10help'); if (b) b.onclick = () => { helped = true; b.remove(); $('m10hb').innerHTML = `<div class="m10-row">${M10_frame(M10_cells(tenWith), { small: true })}${M10_frame(M10_cells(broken, 'b'), { small: true })}</div>`; fb(`${tenWith} needs ${10 - tenWith} more to make 10.`, 0.95); }; };
    let helped = false;
    /* Dec 3 (he got confused splitting the number): each step also shows as its own little number sentence, with the same lit box */
    const stepL = (n, t, eq) => `<div class="m10-step"><small>Step ${n} of 3</small><b>${t}</b><div class="ls-add sm">${eq}</div></div>`, B = '<span class="m10-bx now"></span>';
    boxes.now = tenBox; top(M10_KINDS[x.kind].sub, boxes, stepL(1, `How many more does ${tenWith} need to make 10?`, `${tenWith}<i>+</i>${B}<i>=</i>10`) + help); wire(); if (x.practice) { const hb = $('m10help'); if (hb) hb.click(); }   // practice: ten-frames open
    say(`${x.a} plus ${x.b}. How many more does ${tenWith} need to make 10?`, 0.9);
    const r1 = await NP(tenPart, { hint: `Count up from ${tenWith} to 10. Try again.` });
    mark(P, `${x.a} + ${x.b}: ${tenWith} needs ? to make 10`, r1.ok, r1.typed, String(tenPart), null, { text: `${x.a} + ${x.b}: how many more does ${tenWith} need to make 10?` }, r1.attempts);
    boxes[tenBox] = tenPart; boxes.now = restBox; top(`Break ${broken} apart: ${tenPart} and what?`, boxes, stepL(2, `Break ${broken} apart. ${tenPart} and what make ${broken}?`, `${broken}<i>=</i>${tenPart}<i>+</i>${B}`) + (helped ? '' : help)); if (!helped) wire();
    say(`${broken} is ${tenPart} and what?`, 0.9);
    const r2 = await NP(restPart, { hint: `Start at ${tenPart} and count up to ${broken}. Try again.` });
    mark(P, `${x.a} + ${x.b}: ${broken} is ${tenPart} and ?`, r2.ok, r2.typed, String(restPart), null, { text: `${x.a} + ${x.b}: ${broken} is ${tenPart} and what?` }, r2.attempts);
    boxes[restBox] = restPart; boxes.now = 's'; top(`10 + ${restPart}. What is ${x.a} + ${x.b}?`, boxes, stepL(3, 'Now add the 10 and the rest.', `10<i>+</i>${restPart}<i>=</i>${B}`));
    say(`Now you have 10 plus ${restPart}. So ${x.a} plus ${x.b} is?`, 0.9);
    const r3 = await NP(x.sum, { hint: `10 and ${restPart} more. Try again.` });
    mark(P, `${x.a} + ${x.b}`, r3.ok, r3.typed, String(x.sum), null, { text: `${x.a} + ${x.b} = 10 + ${restPart}${helped ? ' (he opened the ten-frames to help)' : ''}` }, r3.attempts);
  };
  PARTS = groups.map(g => { const P = partName(g.list[0]); return { name: P, run: async () => {
    await each(g.list.length, i => new Promise(async done => { await doOne(g.list[i], P, i, g.list.length); done(); }));
    partDone(g.list[0].kind === 'learn' ? 'Lesson done! Now you try.' : firstTry(P) + '.');
  } }; });
  const hasQ = d.probs.some(x => x.quiz);
  return { intro: hasQ ? `${d.heading}: first learn it, then practice, then a quiz!` : `${d.heading}: make a 10 to add!` };
};
/* the lesson: 1) make-10 partners, 2) count the empty boxes (4 needs 6, 8 needs 2), 3) ten and some more (10 + 4 = 14) */
async function M10_learn(mark, P) {
  /* Dec 3, 3:30 PM: he got "stuck for 5 minutes" here (last thing said "12"). Now: no wait on the voice can last more than a few seconds
     (sayT), each screen shows "Step N of 4" (so the stuck check sees him moving on), and if anything goes wrong the lesson just ends. */
  const sayT = (t, rate = 0.9, cap = 2500 + t.length * 90) => Promise.race([say(t, rate), wait(cap)]);
  let stepN = 0;
  try {
  const nextBtn = (t = 'Next →') => new Promise(r => { $('io').innerHTML = `<div class="row acts"><button class="btn big primary" id="lnx">${t}</button></div>`; $('lnx').onclick = r; });
  const scr = (sub, html) => { stepN++; app.innerHTML = L_exactTag() + head(sub) + `<div class="count">Step ${stepN} of 4</div>` + html + '<div class="message" id="msg"></div><div id="io"></div>'; };
  // 1. partners
  scr('Make-10 partners: these pairs always make 10.', `<div class="m10-pairs">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<div class="m10-pair" style="animation-delay:${n * 0.25}s">${M10_frame([...M10_cells(n)].map((c, k) => k < n ? 'a' : 'b'), { small: true })}<b>${n} + ${10 - n}</b></div>`).join('')}</div>`);
  setMsg('Blue dots + red dots = 10. Every time!');
  await sayT('These pairs make 10. One and nine. Two and eight. Three and seven. Four and six. Five and five. Six and four. Seven and three. Eight and two. Nine and one.', 0.85);
  await nextBtn();
  // 2. count the empty boxes
  for (const n of [4, 8]) {
    scr('How many more make 10? Count the EMPTY boxes!', `<div class="ls-add">${n}<i>+</i><span class="m10-bx now">?</span><i>=</i>10</div><div class="m10-row">${M10_frame(M10_cells(n), { id: 'lf' })}</div>`);
    setMsg(`${n} dots. Let’s count the empty boxes.`); await sayT(`${n} dots. How many more make 10? Count the empty boxes with me.`, 0.9);
    for (let k = n; k < 10; k++) { const c = $('lf').children[k]; c.innerHTML = `<i class="b pop"></i><span class="m10-num">${k - n + 1}</span>`; sayT(String(k - n + 1), 1); await wait(1000); }
    app.querySelector('.m10-bx').textContent = String(10 - n); app.querySelector('.m10-bx').classList.add('ok');
    setMsg(`${n} needs ${10 - n} more to make 10!`, 'good'); await sayT(`${n} needs ${10 - n} more to make 10. ${n} and ${10 - n} make 10.`, 0.9);
    await nextBtn();
  }
  // 3. ten and some more
  scr('Ten and some more: a full ten-frame is 10.', `<div class="ls-add">10<i>+</i>4<i>=</i><span class="m10-bx now" id="lt">?</span></div><div class="m10-row">${M10_frame(M10_cells(10))}${M10_frame(M10_cells(0), { id: 'l4' })}</div>`);
  setMsg('A full ten-frame is 10. Now count on: 11, 12, 13, 14.'); await sayT('A full ten frame is 10. Don’t count it again! Start at 10 and count on.', 0.9);
  for (let k = 0; k < 4; k++) { $('l4').children[k].innerHTML = '<i class="b pop"></i>'; $('lt').textContent = String(11 + k); sayT(String(11 + k), 1); await wait(1000); }
  $('lt').classList.add('ok'); setMsg('10 + 4 = 14. Ten and four is fourteen!', 'good'); await sayT('Ten plus four is fourteen. Ten and some more is a teen number!', 0.9);
  await nextBtn('I’m ready to practice →');
  } catch (e) { console.warn('make10 lesson', e); }
  mark(P, 'Watched the lesson', true, '', '', null, { text: 'He watched the Make 10 lesson: make-10 partners, counting the empty boxes (4 needs 6, 8 needs 2), and 10 + 4 = 14.' }, ['watched']);
}

/* ---------------- Magazine Page ---------------- */
const MG_KINDS = ['title', 'heading', 'text', 'photo', 'caption'];
const MG_NAME = { title: 'Title', heading: 'Heading', text: 'Text', photo: 'Photo', caption: 'Caption' };
const MG_WHY = {
  title: 'The title is the name of the whole article. It is big and at the very top.',
  heading: 'A heading tells what one part is about. It sits right above that part’s text.',
  text: 'The text is the sentences that tell the facts.',
  photo: 'A photo is a picture of the real thing.',
  caption: 'A caption is the words under a photo. It tells about the photo.'
};
function MG_rover(w = 320) {   // our own drawing: an astronaut driving a moon rover
  return `<svg class="mg-pic" viewBox="0 0 320 170" width="${w}" aria-label="An astronaut driving a moon rover"><rect width="320" height="170" fill="#0B1026"/>${[[20, 20], [60, 44], [110, 16], [170, 30], [240, 14], [290, 40], [210, 54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`).join('')}
    <circle cx="280" cy="30" r="14" fill="#3B82F6"/><path d="M270 26 q6 -6 14 0 q-2 8 -10 8 z" fill="#22C55E"/>
    <path d="M0 110 Q80 96 160 108 T320 104 V170 H0 Z" fill="#9CA3AF"/><ellipse cx="60" cy="140" rx="18" ry="5" fill="#6B7280"/><ellipse cx="250" cy="150" rx="24" ry="6" fill="#6B7280"/>
    <rect x="96" y="96" width="140" height="22" rx="6" fill="#E5E7EB" stroke="#374151" stroke-width="3"/><rect x="108" y="84" width="40" height="14" fill="#CBD5E1" stroke="#374151" stroke-width="2"/>
    <line x1="210" y1="96" x2="222" y2="60" stroke="#374151" stroke-width="3"/><path d="M206 52 q16 -10 32 2 q-16 6 -32 -2 z" fill="#FCD34D" stroke="#374151" stroke-width="2"/>
    <circle cx="168" cy="70" r="15" fill="#F8FAFC" stroke="#374151" stroke-width="3"/><path d="M160 66 h16 v8 h-16 z" fill="#F59E0B" stroke="#374151" stroke-width="2"/><rect x="155" y="84" width="26" height="14" rx="4" fill="#F8FAFC" stroke="#374151" stroke-width="3"/>
    ${[112, 150, 188, 222].map(x => `<circle cx="${x}" cy="124" r="15" fill="#4B5563" stroke="#111827" stroke-width="3"/><circle cx="${x}" cy="124" r="5" fill="#D1D5DB"/>`).join('')}</svg>`;
}
/* Dec 3, 2026 (Dylan, after he put the caption in the heading spot and the heading in the text spot: "fix it moving forward"):
   each empty spot is a faint outline of what goes there, with no words: the title = one big bar in the middle, a heading = one
   medium bar on the left, text = many thin lines, the photo = a picture frame, a caption = one short thin line hugging the photo. */
function MG_ghost(k) {
  if (k === 'title') return '<span class="mg-gh t"><i></i></span>';
  if (k === 'heading') return '<span class="mg-gh h"><i></i></span>';
  if (k === 'text') return '<span class="mg-gh x"><i></i><i></i><i></i><i></i><i style="width:60%"></i></span>';
  if (k === 'photo') return '<span class="mg-gh p"><svg viewBox="0 0 120 70" width="150"><rect x="2" y="2" width="116" height="66" rx="6" fill="none" stroke="#CBD5E1" stroke-width="4"/><circle cx="34" cy="24" r="9" fill="#CBD5E1"/><path d="M8 64 L44 34 L66 52 L84 38 L114 64 Z" fill="#CBD5E1"/></svg></span>';
  return '<span class="mg-gh c"><i></i></span>';
}
const MG_parse = s => L_lines(s).map(l => { const i = l.indexOf('|'); if (i < 0) return null; const k = l.slice(0, i).trim().toLowerCase(), t = l.slice(i + 1).trim(); return MG_KINDS.includes(k) ? { k, t } : null; }).filter(Boolean);
const MG_piece = (p, big = false) => p.k === 'photo' ? `<span class="mg-p photo">${MG_rover(big ? 300 : 210)}</span>` : `<span class="mg-p ${p.k}">${L_esc(p.t)}</span>`;

Object.assign(LT, {
  magazine: {
    name: 'Magazine Page', cls: 'ela',
    help: 'Text features: title, heading, text, photo and caption. He puts each piece where it goes on his own magazine page (drag it, or tap it and tap the spot), then names each one. The page is saved for you in Parent Review.',
    schools: {
      '2026-12-03': { note: 'Same five text features as the school sheet “Make Connections: By the Light of the Moon” (B): cut out and glue them to make a magazine page. On screen he places each one on his page, then names it (title, heading, text, photo, caption). The moon rover picture is our own drawing.', set: () => ({ heading: 'Make Connections: My Magazine Page', pieces: 'title | Astronauts on the Moon\nheading | Dressed Just Right\ntext | Astronauts must wear special suits when they walk on the moon. These suits are called space suits. Space suits keep astronauts warm when the moon gets very cold. The suits also keep astronauts cool when the moon gets very hot. Space suits have air for astronauts to breathe and a way for them to talk to the spacecraft.\nphoto | moon rover\ncaption | A special car was built for astronauts to drive on the moon. It is called a moon rover.', name: true }) }
    },
    own: () => ({ heading: 'My Magazine Page', pieces: 'title | Astronauts on the Moon\nheading | Dressed Just Right\ntext | Astronauts wear space suits on the moon. The suits keep them safe.\nphoto | moon rover\ncaption | A moon rover is a car for the moon.', name: true }),
    fields: () => [
      { k: 'heading', label: 'Title of the sheet', type: 'text' },
      { k: 'pieces', label: 'The text features', type: 'area', rows: 7, help: 'One per line: title | words, heading | words, text | words, photo | moon rover, caption | words. The photo is our moon rover drawing.' },
      { k: 'name', label: 'Then he names each text feature', type: 'check' }
    ],
    acts: () => [],
    title: c => (c.heading || '').trim() || 'My Magazine Page',
    data: c => { const ps = MG_parse(c.pieces); return { heading: LT.magazine.title(c), pieces: MG_KINDS.map(k => ps.find(p => p.k === k)).filter(Boolean), name: !!c.name }; },
    check: d => d.pieces.length >= 2 ? '' : 'Type at least two pieces, like “title | Astronauts on the Moon”.'
  }
});
L_IDS.push('magazine');
L_CLASS_OF.magazine = 'ela';

LT.magazine.print = (d, exact) => L_sheetOf(nameDate() + title(d.heading, 'Cut out the text features. Glue them on a blank sheet of paper to make your own magazine page.', star('#7C3AED'), star('#EA580C'))
  + `<div style="display:flex;flex-direction:column;gap:16px;padding:6px 20px">${d.pieces.map(p => `<div style="border:2px dashed #475569;padding:10px 14px;${p.k === 'title' ? 'font:700 34px Fredoka,sans-serif;color:#9A3412' : p.k === 'heading' ? 'font:700 24px Fredoka,sans-serif;color:#C2410C;align-self:flex-start' : 'font:400 20px/1.5 Andika,sans-serif'}">✂️ ${p.k === 'photo' ? MG_rover(300) : L_esc(p.t)}</div>`).join('')}</div>`, exact, { gap: 12 });

LT.magazine.run = () => {
  const d = SD, P = d.pieces, slots = P.map(p => p.k), placed = new Set();
  const page = (hl = null) => `<div class="mg-page" id="mgPage">${slots.map((k, i) => `<div class="mg-slot ${k}${placed.has(i) ? ' in' : ''}${hl === i ? ' hl' : ''}" data-h="${i}">${placed.has(i) ? MG_piece(P[i]) : MG_ghost(k)}</div>`).join('')}</div>`;
  const placeP = async () => {
    const order = L_shuf(P.map((_, i) => i));
    await each(order.length, j => new Promise(async done => {
      const i = order[j], p = P[i];
      app.innerHTML = L_exactTag() + head('Put each piece where it goes on your magazine page.') + L_count(j, order.length, 'Piece') + page() + '<div id="io"></div>';
      const hint = p.k === 'title' ? 'The title goes at the very top. It names the whole page.' : p.k === 'heading' ? 'A heading goes right above the text it tells about.' : p.k === 'text' ? 'The text goes under its heading.' : p.k === 'photo' ? 'The photo goes above its caption.' : 'A caption goes right under its photo.';
      say(p.k === 'photo' ? 'Where does this picture go?' : `Where does this go? ${p.k === 'text' ? '' : p.t}`, 0.92);
      const picks = await L_dragTo(p.k === 'photo' ? 'the photo' : p.t, '.mg-slot:not(.in)', i, hint, { html: MG_piece(p), sayIt: false, names: slots.map(k => MG_NAME[k] + ' spot'), prompt: 'Drag it to its spot on the page, or tap it and then tap the spot.' });
      placed.add(i);
      mark('Make the Page', `Where the ${MG_NAME[p.k].toLowerCase()} goes`, picks.length === 1, picks[0], MG_NAME[p.k] + ' spot', null, { text: `Where does this piece go? (${MG_NAME[p.k]}: ${p.k === 'photo' ? 'the moon rover photo' : p.t})` }, picks);
      done();
    }));
    app.innerHTML = L_exactTag() + head('Your magazine page!') + page() + '<div class="message good" id="msg">You made a magazine page! 📰</div><div class="row acts"><button class="btn big primary" id="mgNx">Next →</button></div>';
    confetti(); fb('You made your own magazine page!', 0.95);
    await new Promise(r => { $('mgNx').onclick = r; });
    partDone(firstTry('Make the Page') + '.');
  };
  const nameP = async () => {
    const names = MG_KINDS.filter(k => slots.includes(k)).map(k => MG_NAME[k]);
    await each(P.length, i => new Promise(async done => {
      const p = P[i];
      app.innerHTML = L_exactTag() + head('What is this part called?') + L_count(i, P.length, 'Part') + page(i) + '<div id="io"></div>';
      setTimeout(() => { const el = app.querySelector('.mg-slot.hl'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60);
      say(`Look at the part with the yellow glow. What is it called? ${names.join(', ')}?`, 0.9);
      const r = await L_choose(names, MG_NAME[p.k], { row: true, hint: 'Not quite. ' + MG_WHY[p.k] });
      $('io').insertAdjacentHTML('beforeend', `<div class="s-why" style="margin-top:10px">💡 ${L_esc(MG_WHY[p.k])}</div>`);
      fb(MG_WHY[p.k], 0.92);
      mark('Name the Text Features', `What is this called? (${MG_NAME[p.k]})`, r.ok, r.typed, MG_NAME[p.k], null, { text: `What is this part called? ${p.k === 'photo' ? '(the moon rover photo)' : `“${p.t.slice(0, 60)}${p.t.length > 60 ? '…' : ''}”`}`, choices: names }, r.picks);
      await wait(2600); done();
    }));
    partDone(firstTry('Name the Text Features') + '.');
  };
  PARTS = [{ name: 'Make the Page', run: placeP }];
  if (d.name) PARTS.push({ name: 'Name the Text Features', run: nameP });
  return { intro: `${d.heading}: put the title, heading, text, photo and caption on your own magazine page!` };
};

if (L_IN_DO) { const st = document.createElement('style'); st.textContent = `
  .m10-row { display:flex; gap:18px; justify-content:center; flex-wrap:wrap; margin:14px 0; }
  .m10-tf { display:inline-grid; grid-template-columns:repeat(5,58px); border:3px solid var(--ink); border-radius:6px; overflow:hidden; background:var(--surface-2); }
  .m10-tf.sm { grid-template-columns:repeat(5,34px); } .m10-tf.sm .c { height:34px; } .m10-tf.sm i { width:22px; height:22px; }
  .m10-tf .c { height:58px; border:1px solid var(--line); display:grid; place-items:center; background:transparent; padding:0; font:inherit; color:inherit; }
  .m10-tf button.c { cursor:pointer; touch-action:manipulation; } .m10-tf button.c:not(:has(i)):hover { background:var(--surface); }
  .m10-tf i { display:block; width:40px; height:40px; border-radius:50%; background:#5EC8C8; } .m10-tf i.b { background:#F28B82; }
  .m10-tf i.pop { animation: m10pop .35s ease-out; } @keyframes m10pop { from { transform:scale(0); } to { transform:scale(1); } }
  #app:has(.m10-bx.now) #nshow { display:none; } .m10-bx.ok { border-color:var(--good); color:var(--good); background:var(--good-bg); }
  .m10-bx { display:inline-grid; place-items:center; min-width:72px; height:76px; padding:0 6px; border:4px solid #3B82F6; border-radius:10px; color:var(--ink); font:inherit; }
  .m10-bx.now { border-color:var(--try); background:var(--try-bg); box-shadow:0 0 0 4px rgba(245,158,11,.25); } .m10-bx.f { border-color:var(--good); color:var(--good); }
  .m10-pairs { display:grid; grid-template-columns:repeat(3, auto); gap:10px 18px; justify-content:center; margin:10px 0; }
  .m10-pair { display:flex; flex-direction:column; align-items:center; gap:4px; animation:m10pop .4s ease-out both; } .m10-pair b { font:700 22px Fredoka,sans-serif; }
  .m10-tf .c { position:relative; } .m10-num { position:absolute; font:700 20px Fredoka,sans-serif; color:#fff; }
  .m10-think { margin:8px auto; text-align:center; font:600 18px Fredoka,sans-serif; } .m10-think i { display:block; width:220px; height:10px; margin:6px auto 0; border-radius:99px; background:var(--surface-2); overflow:hidden; } .m10-think b { display:block; height:100%; width:0; background:var(--try); animation:m10fill 3s linear forwards; } @keyframes m10fill { to { width:100%; } }
  .m10-step { margin:12px auto 4px; padding:10px 18px; border:3px solid var(--try); border-radius:16px; background:var(--try-bg); display:flex; flex-direction:column; align-items:center; gap:4px; max-width:560px; }
  .m10-step small { font:600 14px Fredoka,sans-serif; color:var(--muted); } .m10-step b { font:700 clamp(18px,2.6vw,24px) Fredoka,sans-serif; text-align:center; }
  .m10-step .m10-bx { min-width:58px; height:60px; }
  .m10-eqw .ls-add { font-size:clamp(30px,5vw,44px); } .m10-eqw .m10-bx { min-width:58px; height:60px; } .m10-eqw { gap:2px; }
  .m10-step { margin:8px auto 2px; padding:6px 16px; } .m10-step .ls-add { font-size:clamp(28px,4.4vw,40px); }
  .m10-eqw { display:flex; flex-direction:column; align-items:center; gap:6px; } .ls-add.sm { font-size:clamp(28px,5vw,40px); opacity:.85; }
  .m10-top { position:relative; } .m10-bond { display:flex; flex-direction:column; align-items:center; margin-left:120px; }
  .m10-bond svg line { stroke:var(--ink); stroke-width:3; } .m10-bond > div { display:flex; gap:20px; font:700 clamp(34px,6vw,52px) Fredoka,sans-serif; }
  .mg-page { background:#FFFBF2; color:#1F2937; border:3px solid #CBD5E1; border-radius:12px; padding:14px; max-width:640px; margin:10px auto; display:flex; flex-direction:column; gap:10px; }
  .mg-slot { border:3px dashed #94A3B8; border-radius:10px; min-height:54px; display:grid; place-items:center; padding:6px 10px; transition:background .2s; }
  .mg-slot.text { min-height:110px; } .mg-slot.photo { min-height:130px; } .mg-slot.heading { align-self:flex-start; width:60%; } .mg-slot.caption { min-height:40px; }
  .mg-slot.over { background:#DBEAFE; border-color:#3B82F6; } .mg-slot.in { border-style:solid; border-color:transparent; }
  .mg-slot.hl { border-color:#F59E0B; border-style:solid; box-shadow:0 0 0 6px rgba(245,158,11,.35); background:#FEF3C7; }
  .mg-gh { display:flex; flex-direction:column; gap:7px; width:100%; } .mg-gh i { display:block; border-radius:6px; background:#E2E8F0; }
  .mg-gh.t { align-items:center; } .mg-gh.t i { width:70%; height:26px; background:#FED7AA; }
  .mg-gh.h i { width:55%; height:18px; background:#FDE2C4; }
  .mg-gh.x i { width:100%; height:8px; }
  .mg-gh.p { align-items:center; } .mg-gh.c { align-items:center; } .mg-gh.c i { width:70%; height:7px; }
  .mg-slot.photo:not(.in) + .mg-slot.caption, .mg-slot.photo + .mg-slot.caption { margin-top:-10px; border-top-style:none; border-top-left-radius:0; border-top-right-radius:0; }
  .mg-slot.photo:has(+ .mg-slot.caption) { border-bottom-left-radius:0; border-bottom-right-radius:0; }
  .mg-slot.photo { background:#F8FAFC; } .mg-slot.caption { background:#F8FAFC; }
  .mg-p { display:block; color:#1F2937; } .mg-p.title { font:700 clamp(26px,4.4vw,38px) Fredoka,sans-serif; color:#9A3412; text-align:center; }
  .mg-p.heading { font:700 clamp(20px,3vw,26px) Fredoka,sans-serif; color:#C2410C; } .mg-p.text { font:400 clamp(16px,2.3vw,20px)/1.5 Andika,sans-serif; }
  .mg-p.caption { font:400 italic clamp(15px,2.1vw,18px)/1.4 Andika,sans-serif; } .mg-p.photo svg { display:block; max-width:100%; height:auto; border-radius:8px; }
  .ls-bubble .mg-p { max-width:min(80vw,560px); } .ls-bubble .mg-p.text { font-size:15px; }
`; document.head.appendChild(st); }
