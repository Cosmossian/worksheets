/* The Study: Read a Chart (Math). Added Dec 15, 2026 for the 12/15/26 school day.
   Loaded after vennread.js by index.html and do.html (it uses VR_item, VR_parseProbs, VR_key from vennread.js).
   From Stride "Data Questions (B): Read Charts" (a tally chart of berries Natalie picks; a T-chart of Claire's books)
   and the school quiz "2.09 Quiz: Reading Charts" (a tally chart of fruits; a T-chart of cold and hot drinks).

   Charts ("Charts" box): a header line, then one line per row (tally) or column (T-chart):
     [berries] tally Berries // Use the tally chart of berries that Natalie picks.     (title after the kind; // the line said above it)
     🍓 strawberries = 5                    (a tally row: picture, then the number of tally marks)
     [books] tchart // Use the T-chart of books that Claire has.
     Animals = 📘×6                         (a T-chart column: its heading, then its pictures; ×6 repeats one)
     Cold = 🥤 iced tea, 🧃 juice          (several different pictures)
   Questions: the same as Read a Venn Diagram (board: question = 11 / board: q | choice | choice | answer // why / board: !say it).
   He can tap each tally mark or picture as he counts it (it turns red; Clear my taps starts over). Graded = right the first time.
   School quiz questions (schoolQ) never show the answer; a 🎯 fix-it uses the "fix" map (practice, then the school question last). */

const CR_COL = ['#3B82F6', '#EF4444', '#16A34A', '#F59E0B'];
function CR_parseBoards(s) {
  const B = {}; let cur = null;
  L_lines(s).forEach(l => {
    const h = l.match(/^\[([^\]]+)\]\s*(tally|tchart|t-chart)?\s*(.*)$/i);
    if (h) { let t = h[3] || '', cap = ''; const w = t.indexOf('//'); if (w >= 0) { cap = t.slice(w + 2).trim(); t = t.slice(0, w).trim(); }
      cur = { name: h[1].trim().toLowerCase(), kind: /^tally$/i.test(h[2] || '') ? 'tally' : 'tchart', title: t.trim(), cap, rows: [] }; B[cur.name] = cur; return; }
    if (!cur) return; const i = l.indexOf('='); if (i < 0) return;
    const left = l.slice(0, i).trim(), right = l.slice(i + 1).trim();
    if (cur.kind === 'tally') { const n = Math.min(30, parseInt(right, 10) || 0); const it = VR_item(left)[0]; cur.rows.push({ em: it.em, label: it.label, n }); }
    else cur.rows.push({ head: left, items: [].concat(...L_list(right).map(VR_item)).slice(0, 12) });
  });
  return B;
}
/* tally marks for n: bundles of 4 lines with a slash = 5 */
function CR_tally(n, x0, yMid, start, tap) {
  let g = '', x = x0, k = start;
  for (let b = 0; b < Math.ceil(n / 5); b++) {
    const m = Math.min(5, n - b * 5), bx = x;
    for (let j = 0; j < Math.min(4, m); j++) {
      const lx = bx + j * 12;
      g += `<g class="cr-it" data-i="${k++}"${tap ? ' style="cursor:pointer"' : ''}><rect x="${lx - 6}" y="${yMid - 24}" width="12" height="48" fill="rgba(0,0,0,0)"/><line class="cr-mk" x1="${lx}" y1="${yMid - 20}" x2="${lx}" y2="${yMid + 20}" stroke="#1F2937" stroke-width="3.5" stroke-linecap="round"/></g>`;
    }
    if (m === 5) g += `<g class="cr-it" data-i="${k++}"${tap ? ' style="cursor:pointer"' : ''}><rect x="${bx - 8}" y="${yMid - 6}" width="54" height="12" fill="rgba(0,0,0,0)"/><line class="cr-mk" x1="${bx - 6}" y1="${yMid - 14}" x2="${bx + 44}" y2="${yMid + 14}" stroke="#1F2937" stroke-width="3.5" stroke-linecap="round"/></g>`;
    x += m === 5 ? 66 : m * 12 + 14;
  }
  return { g, k };
}
function CR_svg(b, opts = {}) {
  if (!b) return '';
  const tap = opts.tap, ink = '#1F2937';
  if (b.kind === 'tally') {
    const maxN = Math.max(5, ...b.rows.map(r => r.n)), tw = Math.ceil(maxN / 5) * 66 + 20, W = 130 + tw, RH = 86, TH = b.title ? 58 : 0, H = TH + b.rows.length * RH + 4;
    let g = '', k = 0;
    if (b.title) g += `<rect x="2" y="2" width="${W - 4}" height="${TH}" fill="${opts.print ? '#fff' : '#F5E8F5'}" stroke="${ink}" stroke-width="2.5"/><text x="${W / 2}" y="${TH / 2 + 12}" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="30" fill="${ink}">${L_esc(b.title)}</text>`;
    b.rows.forEach((r, i) => {
      const y = 2 + TH + i * RH, ym = y + RH / 2;
      g += `<rect x="2" y="${y}" width="120" height="${RH}" fill="${opts.print ? '#fff' : '#FDF2F8'}" stroke="${ink}" stroke-width="2.5"/><rect x="122" y="${y}" width="${W - 124}" height="${RH}" fill="#fff" stroke="${ink}" stroke-width="2.5"/>`;
      g += `<text x="62" y="${ym + (r.label ? 6 : 15)}" text-anchor="middle" font-size="${r.em ? 44 : 18}" ${r.em ? '' : 'font-family="Andika, sans-serif" font-weight="700" fill="#1F2937"'}>${L_esc(r.em || r.label)}</text>${r.em && r.label ? `<text x="62" y="${ym + 32}" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="13" fill="#475569">${L_esc(r.label)}</text>` : ''}`;
      const t = CR_tally(r.n, 146, ym, k, tap); g += t.g; k = t.k;
    });
    return `<svg class="cr-svg" viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${opts.w || Math.min(470, W)}px;display:block;margin:0 auto" role="img" aria-label="Tally chart${b.title ? ': ' + L_esc(b.title) : ''}">${g}</svg>`;
  }
  const cols = b.rows, CW = 150, W = cols.length * CW + 8, lab = cols.some(c => c.items.some(it => it.label)), DY = lab ? 68 : 52, HH = 54;
  const maxN = Math.max(1, ...cols.map(c => c.items.length)), H = HH + 14 + maxN * DY + 8;
  let g = '', k = 0;
  cols.forEach((c, i) => {
    const cx = 4 + i * CW + CW / 2;
    g += `<text x="${cx}" y="38" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="${c.head.length > 9 ? 22 : 26}" fill="${opts.print ? ink : CR_COL[i % CR_COL.length]}">${L_esc(c.head)}</text>`;
    if (i) g += `<line x1="${4 + i * CW}" y1="6" x2="${4 + i * CW}" y2="${H - 4}" stroke="${ink}" stroke-width="2.5"/>`;
    c.items.forEach((it, j) => {
      const y = HH + 14 + j * DY + DY / 2;
      g += `<g class="vr-it" data-i="${k++}"${tap ? ' style="cursor:pointer"' : ''}><circle class="vr-ring" cx="${cx}" cy="${y - (it.label ? 4 : 0)}" r="${it.label ? 31 : 27}" fill="${tap ? 'rgba(0,0,0,0)' : 'none'}" stroke="none"/><text x="${cx}" y="${y + (it.label ? 6 : 13)}" text-anchor="middle" font-size="${it.em ? 38 : 16}" ${it.em ? '' : 'font-family="Andika, sans-serif" font-weight="700" fill="#1F2937"'}>${L_esc(it.em || it.label)}</text>${it.em && it.label ? `<text x="${cx}" y="${y + 28}" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="12" fill="#475569">${L_esc(it.label)}</text>` : ''}</g>`;
    });
  });
  g += `<line x1="4" y1="${HH}" x2="${W - 4}" y2="${HH}" stroke="${ink}" stroke-width="2.5"/>`;
  return `<svg class="cr-svg" viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${opts.w || Math.min(470, W)}px;display:block;margin:0 auto" role="img" aria-label="T-chart: ${L_esc(cols.map(c => c.head).join(', '))}">${g}</svg>`;
}

Object.assign(LT, {
  chartread: {
    name: 'Read a Chart', cls: 'math',
    help: 'Answer questions about a tally chart or a T-chart: how many in all, which has the most, how many more or fewer. A tally with a line across is 5. On screen he can tap each tally mark or picture as he counts it, then types the number or taps the answer. Make-up-your-own questions are said out loud (recorded).',
    schools: {
      '2026-12-15': { note: 'Same two charts and 7 questions as the school sheet “Data Questions (B): Read Charts”. Page 1: the tally chart of berries Natalie picks (5 strawberries, 6 blueberries): 11 berries in all, she picks the most blueberries, 1 fewer strawberry than blueberries. Page 2: the T-chart of Claire’s books (6 animals, 2 plants, 5 people): 5 books about people, 3 more about people than plants. Questions 4 and 7 (make up your own question) are said out loud and recorded for you. The pictures are emoji, not the sheet’s drawings.', set: () => ({ heading: 'Read Charts', inst: 'Use the chart to answer each question.',
        boards: [
          '[berries] tally Berries // Use the tally chart of berries that Natalie picks.',
          '🍓 strawberries = 5',
          '🫐 blueberries = 6',
          '[books] tchart // Use the T-chart of books that Claire has. She has books about animals, plants, and people.',
          'Animals = 📘×6',
          'Plants = 📕×2',
          'People = 📗×5'
        ].join('\n'),
        probs: [
          'berries: How many berries does Natalie pick? = 11 // Count all the tally marks. A tally with a line across is 5. Strawberries 5 + blueberries 6 = 11.',
          'berries: Circle the berry Natalie picks the most. | 🍓 strawberries | 🫐 blueberries | 🫐 blueberries // Blueberries have 6 tally marks (5 and 1 more). Strawberries have 5. 6 is more than 5.',
          'berries: How many fewer strawberries than blueberries does Natalie pick? = 1 // There are 5 strawberries and 6 blueberries. 6 − 5 = 1 fewer.',
          'berries: !Make up your own question about this tally chart. Say it aloud.',
          'books: How many books about people does Claire have? = 5 // Count the books under People: 5.',
          'books: How many more books about people than plants does Claire have? = 3 // People: 5 books. Plants: 2 books. 5 − 2 = 3 more.',
          'books: !Make up your own question about this T-chart. Say it aloud.'
        ].join('\n') }) }
    },
    own: () => ({ heading: 'Read a Chart', inst: 'Use the chart to answer each question.', boards: '[pets] tally Pets // This tally chart shows the pets in a class.\n🐶 dogs = 4\n🐱 cats = 7\n🐟 fish = 2', probs: 'pets: How many cats are there? = 7\npets: Which pet is there the most of? | 🐶 dogs | 🐱 cats | 🐟 fish | 🐱 cats\npets: How many more dogs than fish are there? = 2\npets: !Make up your own question about this tally chart. Say it out loud.' }),
    fields: () => [
      { k: 'heading', label: 'Title', type: 'text', help: 'Put “Quiz” in the title to make it a quiz on his day (after the worksheets).' },
      { k: 'inst', label: 'What to do', type: 'text' },
      { k: 'boards', label: 'Charts', type: 'area', rows: 8, help: 'Tally chart: a line [name] tally Title // what it shows, then one row per line: 🍓 strawberries = 5. T-chart: [name] tchart // what it shows, then one column per line: Animals = 📘×6 or Cold = 🥤 iced tea, 🧃 juice.' },
      { k: 'probs', label: 'Questions', type: 'area', rows: 7, help: 'One per line, starting with the chart’s name. pets: How many cats? = 7 (types the number). pets: Which? | choice | choice | answer (taps one). pets: !Make up your own question. (says it, recorded). Add // and why (said after a wrong answer).' }
    ],
    acts: () => [],
    title: c => (c.heading || '').trim() || 'Read a Chart',
    data: c => ({ heading: LT.chartread.title(c), inst: (c.inst || '').trim(), boards: CR_parseBoards(c.boards), probs: VR_parseProbs(c.probs), schoolQ: L_lines(c.schoolQ || '') }),
    check: d => !Object.keys(d.boards).length ? 'Type a chart: a line like [pets] tally Pets, then its rows.' : !d.probs.length ? 'Type a question, like “pets: How many cats are there? = 7”.' : (d.probs.find(p => !d.boards[p.board]) ? `There’s no chart named “${d.probs.find(p => !d.boards[p.board]).board}”.` : '')
  }
});
L_IDS.push('chartread');
L_CLASS_OF.chartread = 'math';

LT.chartread.print = (d, exact) => {
  const groups = []; d.probs.forEach((p, i) => { const g = groups.at(-1); if (g && g.board === p.board) g.qs.push([i, p]); else groups.push({ board: p.board, qs: [[i, p]] }); });
  return L_sheetOf(nameDate() + title(d.heading, d.inst || 'Use the chart.', star('#3B82F6'), star('#EF4444'))
    + groups.map(g => { const b = d.boards[g.board]; return `${b && b.cap ? `<div style="padding:2px 24px;font:700 19px Andika,sans-serif;color:#2563EB">${L_esc(b.cap)}</div>` : ''}<div style="padding:4px 20px">${CR_svg(b, { w: 330, print: true })}</div><div style="display:flex;flex-direction:column;gap:14px;padding:6px 24px 12px">${g.qs.map(([i, p]) => `<div style="font:600 20px Andika,sans-serif"><b style="color:#2563EB">${i + 1}.</b> ${L_esc(p.q)} ${p.kind === 'num' ? '<span style="display:inline-block;width:70px;border-bottom:2px solid #2563EB"></span>' : p.kind === 'pick' ? `<div style="margin:6px 0 0 26px;display:flex;gap:28px">${p.choices.map(c => `<span>○ ${L_esc(c)}</span>`).join('')}</div>` : ''}</div>`).join('')}</div>`; }).join(''), exact, { gap: 10 });
};

LT.chartread.run = () => {
  const d = SD, P = /quiz/i.test(d.heading) ? 'Quiz' : 'Read a Chart', run = Date.now().toString(36);
  const isSchool = q => typeof L_isSchoolQ === 'function' && L_isSchoolQ(q);
  const NR = () => SD.fixOf ? L_FIXMISS : L_NOREVEAL;
  const doOne = async (x, i, n) => {
    window.L_CUR_I = i;
    const b = d.boards[x.board], sch = x.kind !== 'say' && isSchool(x.q), tally = b && b.kind === 'tally';
    app.innerHTML = L_exactTag() + head(L_esc(x.q)) + L_count(i, n, 'Question') + (b && b.cap ? `<div class="cr-cap">${L_esc(b.cap)}</div>` : '') + `<div id="crD">${CR_svg(b, { tap: true, w: tally ? 430 : 420 })}</div>`
      + `<div class="row" style="justify-content:center;gap:10px"><button class="btn" id="hearQ">${SPK}Hear the question</button>${x.kind !== 'say' ? '<button class="btn" id="crClear">↺ Clear my taps</button>' : ''}</div><div class="message" id="msg">${x.kind === 'say' ? '' : tally ? 'Tap each tally mark as you count it. A line across is 5!' : 'Tap each picture as you count it.'}</div><div id="lsSay"></div><div id="io"></div>`;
    const sq = () => say((b && b.cap && i === d.probs.findIndex(p => p.board === x.board) ? b.cap + ' ' : '') + x.q + (x.kind === 'pick' ? ' ' + x.choices.map(c => c.replace(/^[^A-Za-z0-9]+/, '')).join(', or ') : ''), 0.9); $('hearQ').onclick = sq; sq();
    let taps = 0;
    $('crD').onclick = e => { const g = e.target.closest('.cr-it, .vr-it'); if (!g || x.kind === 'say') return; g.classList.toggle('on'); taps++; };
    if ($('crClear')) $('crClear').onclick = () => app.querySelectorAll('#crD .on').forEach(g => g.classList.remove('on'));
    const pic = CR_svg(b, { w: 280 });
    if (x.kind === 'say') {
      await L_mic(); setMsg('Make up a question about the chart. Say it out loud! 🗣️');
      const r = await L_read({ minMs: 2000, label: 'I said my question 🗣️', nudge: 'I’m listening… say your question!' }); stopMic();
      mark(P, x.q, true, '', '', null, { text: x.q, html: pic, clips: L_keepClip('chartread', run, i, r.clip) }, [r.heard ? 'said a question (microphone heard him)' : 'tapped the button']); L_free();
      setMsg('Great question!', 'good'); fb('Great question!', 1); await nextUp(1200); return;
    }
    if (x.kind === 'num') {
      const r = await L_numpad(x.n, { hint: x.why ? 'Not quite. ' + (x.why.split('.')[0]) + '. Count again!' : (tally ? 'Not quite. Count again: a tally with a line across is 5!' : 'Not quite. Count again!'), once: sch });
      if (!r.ok && !r.noReveal && x.why) { $('io').insertAdjacentHTML('afterbegin', `<div class="s-why">💡 ${L_esc(x.why)}</div>`); }
      mark(P, x.q, r.ok, r.typed, String(x.n), null, { ...(r.noReveal ? { noReveal: true, ...(SD.fixOf ? { flag: true } : {}) } : {}), text: x.q, why: x.why, html: pic, taps }, r.attempts);
      return;
    }
    const ch = L_shuf(x.choices), picks = []; let nr = false;
    $('io').innerHTML = `<div class="ls-choices${ch.length <= 3 ? ' row2' : ''}" id="ch">${ch.map((c, j) => `<button data-c="${j}"><span class="s-chsnd" data-s="${j}" title="Hear it">🔊</span>${L_esc(c)}</button>`).join('')}</div>`;
    await new Promise(res => {
      $('ch').onclick = e => {
        const hs = e.target.closest('.s-chsnd'); if (hs) { say(ch[+hs.dataset.s].replace(/^[^A-Za-z0-9]+/, ''), 0.9); return; }
        const bt = e.target.closest('[data-c]'); if (!bt || bt.disabled) return; const c = ch[+bt.dataset.c]; picks.push(c);
        if (c === x.answer) { bt.classList.add('right'); $('ch').onclick = null; $('ch').querySelectorAll('button').forEach(z => z.disabled = true); const m = picks.length === 1 ? 'Yes! Right the first time! ⭐' : 'Yes! You got it!'; setMsg(m, 'good'); fb('Yes!', 1); if (picks.length === 1) confetti(); nextUp(1500).then(res); return; }
        shakeEl(bt);
        if (sch) { nr = true; $('ch').onclick = null; $('ch').querySelectorAll('button').forEach(z => z.disabled = true); setMsg(NR(), 'try'); fb(NR(), 0.95); nextUp(2000).then(res); return; }
        bt.classList.add('wrong'); bt.disabled = true; const m = `Not that one. ${x.why ? x.why.split('.')[0] + '.' : 'Count again.'} Try again!`; setMsg(m, 'try'); fb(m, 0.92);
      };
    });
    mark(P, x.q, picks.length === 1 && picks[0] === x.answer, picks.map(c => c + (c === x.answer ? '' : ' ✗')).join(' → '), x.answer, null, { ...(nr ? { noReveal: true, ...(SD.fixOf ? { flag: true } : {}) } : {}), text: x.q, why: x.why, html: pic, choices: x.choices, taps }, picks);
  };
  PARTS = [{ name: P, run: async () => {
    await each(d.probs.length, i => new Promise(async done => { await doOne(d.probs[i], i, d.probs.length); done(); }));
    partDone(firstTry(P) + '.');
  } }];
  const anyTally = Object.values(d.boards).some(b => b.kind === 'tally');
  return { intro: `${d.heading}! Look carefully at each chart.${anyTally ? ' Remember: a tally with a line across is 5.' : ''}` };
};

if (L_IN_DO) { const st = document.createElement('style'); st.textContent = `
  #crD { width:fit-content; max-width:96vw; margin:4px auto; background:#fff; border-radius:18px; padding:8px; touch-action:manipulation; }
  #crD .vr-it.on .vr-ring { stroke:#E11D48; stroke-width:4; fill:rgba(225,29,72,.10); }
  #crD .cr-it.on .cr-mk { stroke:#E11D48; stroke-width:5; }
  .cr-cap { text-align:center; font:700 19px Andika, sans-serif; color:#FDE68A; margin:2px 12px 4px; }
`; document.head.appendChild(st); }
