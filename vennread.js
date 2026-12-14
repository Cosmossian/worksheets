/* The Study: Read a Venn Diagram (Math). Added Dec 14, 2026 for the 12/14/26 school day.
   Loaded after venn.js by index.html and do.html.
   From Stride "Data Questions (A): Read Venn Diagrams" (animals and things in the air; toppings people like on their hamburgers, 3 circles)
   and the school quiz "2.08 Quiz: Reading Venn Diagrams" (animals that breathe air and animals that swim).
   The Venn diagram (venn.js) is for sorting details; this one is for READING a diagram: count what's in a circle, in the middle, compare.

   Diagrams ("Diagrams" box): a header line [name] Circle | Circle (| Circle), then one line per part:
     Animals = 🐱 cat, 🐭 mouse          (only in the Animals circle)
     Animals + In the air = 🐦 bird      (in the middle of those two)
     Cheese = person×5                   (5 people; ×5 repeats any item)
   Questions ("Questions" box), one per line, each starting with its diagram's name:
     air: How many animals are there? = 7 // why (he types the number)
     air: Which is more? | animals | things in the air | animals // why (he taps one)
     air: !Make up your own question about this Venn diagram. Say it out loud. (recorded, not graded)
   He can tap the pictures as he counts them (a ring shows; Clear my taps starts over). Graded = right the first time.
   School quiz questions (schoolQ) never show the answer; a 🎯 fix-it uses the "fix" map (practice, then the school question last). */

const VR_P = { L: [215, 200], R: [385, 200], r: 165 };
const VR_3 = { A: [220, 215], B: [380, 215], C: [300, 355], r: 155 };
// where each part's pictures go: x, y (center), columns, spacing
const VR_SPOT2 = { '0': [140, 200, 2, 66, 62], '1': [460, 200, 2, 66, 62], '01': [300, 200, 1, 0, 62] };
const VR_SPOT3 = { '0': [140, 172, 2, 52, 50], '1': [460, 172, 3, 44, 50], '2': [300, 445, 4, 44, 46], '01': [300, 128, 3, 34, 50], '02': [228, 318, 1, 0, 50], '12': [372, 318, 1, 0, 50], '012': [300, 262, 2, 34, 50] };
const VR_COL = ['#3B82F6', '#F59E0B', '#22C55E'];

const VR_key = s => String(s || '').toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
function VR_item(t) {
  t = t.trim(); const m = t.match(/^(.*?)\s*[×x\*]\s*(\d+)$/i); let n = 1; if (m) { t = m[1].trim(); n = Math.min(12, +m[2]); }
  const em = (t.match(/^[^A-Za-z0-9]+/) || [''])[0].trim(), label = t.slice((t.match(/^[^A-Za-z0-9]+/) || [''])[0].length).trim();
  const person = !em && /^(person|people)$/i.test(label);
  return Array.from({ length: n }, () => ({ em, label: person ? '' : label, person }));
}
function VR_parseBoards(s) {
  const B = {}; let cur = null;
  L_lines(s).forEach(l => {
    const h = l.match(/^\[([^\]]+)\]\s*(.*)$/);
    if (h) { cur = { name: h[1].trim().toLowerCase(), circles: h[2].split('|').map(x => x.trim()).filter(Boolean).slice(0, 3), parts: {} }; B[cur.name] = cur; return; }
    if (!cur) return; const i = l.indexOf('='); if (i < 0) return;
    const ks = l.slice(0, i).split('+').map(x => cur.circles.findIndex(c => VR_key(c) === VR_key(x))).filter(k => k >= 0);
    if (!ks.length) return; const k = [...new Set(ks)].sort().join('');
    cur.parts[k] = (cur.parts[k] || []).concat(...L_list(l.slice(i + 1)).map(VR_item));
  });
  return B;
}
function VR_parseProbs(s) {
  return L_lines(s).map(l => {
    const m = l.match(/^([A-Za-z0-9_-]+)\s*:\s*(.+)$/); if (!m) return null;
    let q = m[2], why = ''; const w = q.indexOf('//'); if (w >= 0) { why = q.slice(w + 2).trim(); q = q.slice(0, w).trim(); }
    const board = m[1].toLowerCase();
    if (q.startsWith('!')) return { board, kind: 'say', q: q.slice(1).trim(), why };
    const eq = q.match(/^(.*?)\s*=\s*(\d+)\s*$/); if (eq) return { board, kind: 'num', q: eq[1].trim(), n: +eq[2], why };
    const p = q.split('|').map(x => x.trim()).filter(Boolean); if (p.length < 4) return null;
    const choices = p.slice(1, -1), ans = p[p.length - 1];
    return { board, kind: 'pick', q: p[0], choices, answer: choices.find(c => VR_key(c) === VR_key(ans)) || choices[0], why };
  }).filter(Boolean);
}
const VR_person = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-12" r="6" fill="#38BDF8"/><path d="M-7 -4 h14 v13 h-3 v10 h-3 v-10 h-2 v10 h-3 v-10 h-3z" fill="#38BDF8"/></g>`;
function VR_svg(b, opts = {}) {
  if (!b) return '';
  const three = b.circles.length === 3, W = 600, H = three ? 560 : 400, tap = opts.tap;
  const C = three ? [VR_3.A, VR_3.B, VR_3.C] : [VR_P.L, VR_P.R], r = three ? VR_3.r : VR_P.r, SP = three ? VR_SPOT3 : VR_SPOT2;
  let n = 0, its = '';
  Object.entries(b.parts).forEach(([k, list]) => {
    const sp = SP[k]; if (!sp) return; const [cx, cy, cols0, dx, dy] = sp, cols = Math.min(cols0, list.length) || 1, rows = Math.ceil(list.length / cols);
    list.forEach((it, j) => {
      const row = Math.floor(j / cols), inRow = Math.min(cols, list.length - row * cols), col = j % cols;
      const x = cx + (col - (inRow - 1) / 2) * dx, y = cy + (row - (rows - 1) / 2) * dy;
      const body = it.person ? VR_person(x, y + 4, 1.2) : `<text x="${x}" y="${y + (it.label ? 4 : 12)}" text-anchor="middle" font-size="${it.em ? 34 : 15}" ${it.em ? '' : 'font-family="Andika, sans-serif" font-weight="700" fill="#1F2937"'}>${it.em ? L_esc(it.em) : L_esc(it.label)}</text>${it.em && it.label ? `<text x="${x}" y="${y + 22}" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="12" fill="${opts.print ? '#334155' : '#475569'}">${L_esc(it.label)}</text>` : ''}`;
      its += `<g class="vr-it" data-i="${n++}"${tap ? ' style="cursor:pointer"' : ''}><circle class="vr-ring" cx="${x}" cy="${y}" r="${it.person ? 20 : 25}" fill="${tap ? 'rgba(0,0,0,0)' : 'none'}" stroke="none"/>${body}</g>`;
    });
  });
  const lab = three ? [[118, 40, 'start'], [482, 40, 'end'], [300, 546, 'middle']] : [[120, 26, 'middle'], [480, 26, 'middle']];
  return `<svg class="vr-svg" viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${opts.w || 560}px;display:block;margin:0 auto" role="img" aria-label="Venn diagram: ${L_esc(b.circles.join(', '))}">
    ${C.map((c, i) => `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="${VR_COL[i]}" fill-opacity="${opts.print ? 0 : 0.10}" stroke="${opts.print ? '#1F2937' : VR_COL[i]}" stroke-width="4"/>`).join('')}
    ${b.circles.map((nm, i) => `<text x="${lab[i][0]}" y="${lab[i][1]}" text-anchor="${lab[i][2]}" font-family="Fredoka, sans-serif" font-weight="700" font-size="26" fill="${opts.print ? '#1F2937' : VR_COL[i]}">${L_esc(nm)}</text>`).join('')}
    ${its}</svg>`;
}

Object.assign(LT, {
  vennread: {
    name: 'Read a Venn Diagram', cls: 'math',
    help: 'Answer questions about a Venn diagram: how many are in a circle (the middle counts too!), how many are in the middle, how many more. On screen he can tap each picture as he counts it, then types the number or taps the answer. Make-up-your-own questions are said out loud (recorded).',
    schools: {
      '2026-12-14': { note: 'Same two Venn diagrams and 7 questions as the school sheet “Data Questions (A): Read Venn Diagrams”. Page 1: animals and things in the air (cat, mouse, sheep, fish, rabbit; bird and bat in the middle; airplane, helicopter, hot air balloon): 7 animals, 2 more animals than things in the air. Page 2: toppings people like on their hamburgers, 3 circles with the same number of people in each part as the sheet: ketchup has the most (13; cheese 11, lettuce 8), 8 people like lettuce, 3 more like cheese than lettuce. Questions 3 and 7 (make up your own question) are said out loud and recorded for you. The pictures are emoji, not the sheet’s drawings.', set: () => ({ heading: 'Read Venn Diagrams', inst: 'Use the Venn diagram to answer each question.',
        boards: [
          '[air] Animals | In the air',
          'Animals = 🐱 cat, 🐭 mouse, 🐑 sheep, 🐟 fish, 🐰 rabbit',
          'Animals + In the air = 🐦 bird, 🦇 bat',
          'In the air = ✈️ airplane, 🚁 helicopter, 🎈 hot air balloon',
          '[burger] Cheese | Ketchup | Lettuce',
          'Cheese = person×5', 'Cheese + Ketchup = person×3', 'Ketchup = person×7', 'Cheese + Ketchup + Lettuce = person×2',
          'Cheese + Lettuce = person×1', 'Ketchup + Lettuce = person×1', 'Lettuce = person×4'
        ].join('\n'),
        probs: [
          'air: How many animals are there? = 7 // Count every animal in the Animals circle, and the middle counts too: 5 + 2 = 7. The airplane, helicopter and balloon are not animals.',
          'air: How many more animals than things in the air are there? = 2 // There are 7 animals and 5 things in the air (the bird and the bat count for both). 7 − 5 = 2 more.',
          'air: !Make up your own question about this Venn diagram. Say it out loud.',
          'burger: Circle the topping the most people like. | 🧀 Cheese | 🍅 Ketchup | 🥬 Lettuce | 🍅 Ketchup // Count everyone inside each circle, the parts where circles overlap too. Ketchup: 13. Cheese: 11. Lettuce: 8. Ketchup has the most.',
          'burger: How many people like lettuce? = 8 // Count every person inside the Lettuce circle, the overlapping parts too: 4 + 1 + 1 + 2 = 8.',
          'burger: How many more people like cheese than lettuce? = 3 // 11 people like cheese and 8 like lettuce. 11 − 8 = 3 more.',
          'burger: !Make up your own question about this Venn diagram. Say it out loud.'
        ].join('\n') }) }
    },
    own: () => ({ heading: 'Read a Venn Diagram', inst: 'Use the Venn diagram to answer each question.', boards: '[pets] Has fur | Lives in water\nHas fur = 🐶 dog, 🐱 cat, 🐹 hamster\nHas fur + Lives in water = 🦦 otter\nLives in water = 🐟 fish, 🐢 turtle', probs: 'pets: How many animals have fur? = 4\npets: How many animals live in water? = 3\npets: !Make up your own question about this Venn diagram. Say it out loud.' }),
    fields: () => [
      { k: 'heading', label: 'Title', type: 'text', help: 'Put “Quiz” in the title to make it a quiz on his day (after the worksheets).' },
      { k: 'inst', label: 'What to do', type: 'text' },
      { k: 'boards', label: 'Diagrams', type: 'area', rows: 8, help: 'A line [name] Circle | Circle (| Circle, up to 3), then one line per part: Animals = 🐱 cat, 🐭 mouse. Middle parts: Animals + In the air = 🐦 bird. person×5 = 5 people.' },
      { k: 'probs', label: 'Questions', type: 'area', rows: 7, help: 'One per line, starting with the diagram’s name. air: How many animals are there? = 7 (types the number). air: Which? | choice | choice | answer (taps one). air: !Make up your own question. (says it, recorded). Add // and why (said after a wrong answer).' }
    ],
    acts: () => [],
    title: c => (c.heading || '').trim() || 'Read a Venn Diagram',
    data: c => ({ heading: LT.vennread.title(c), inst: (c.inst || '').trim(), boards: VR_parseBoards(c.boards), probs: VR_parseProbs(c.probs), schoolQ: L_lines(c.schoolQ || '') }),
    check: d => !Object.keys(d.boards).length ? 'Type a diagram: a line like [pets] Has fur | Lives in water, then its parts.' : !d.probs.length ? 'Type a question, like “pets: How many animals have fur? = 4”.' : (d.probs.find(p => !d.boards[p.board]) ? `There’s no diagram named “${d.probs.find(p => !d.boards[p.board]).board}”.` : '')
  }
});
L_IDS.push('vennread');
L_CLASS_OF.vennread = 'math';

LT.vennread.print = (d, exact) => {
  const groups = []; d.probs.forEach((p, i) => { const g = groups.at(-1); if (g && g.board === p.board) g.qs.push([i, p]); else groups.push({ board: p.board, qs: [[i, p]] }); });
  return L_sheetOf(nameDate() + title(d.heading, d.inst || 'Use the Venn diagram.', star('#3B82F6'), star('#F59E0B'))
    + groups.map(g => `<div style="padding:4px 20px">${VR_svg(d.boards[g.board], { w: 420, print: true })}</div><div style="display:flex;flex-direction:column;gap:14px;padding:6px 24px 12px">${g.qs.map(([i, p]) => `<div style="font:600 20px Andika,sans-serif"><b style="color:#2563EB">${i + 1}.</b> ${L_esc(p.q)} ${p.kind === 'num' ? '<span style="display:inline-block;width:70px;border-bottom:2px solid #2563EB"></span>' : p.kind === 'pick' ? `<div style="margin:6px 0 0 26px;display:flex;gap:28px">${p.choices.map(c => `<span>○ ${L_esc(c)}</span>`).join('')}</div>` : ''}</div>`).join('')}</div>`).join(''), exact, { gap: 10 });
};

LT.vennread.run = () => {
  const d = SD, P = /quiz/i.test(d.heading) ? 'Quiz' : 'Venn Diagram', run = Date.now().toString(36);
  const isSchool = q => typeof L_isSchoolQ === 'function' && L_isSchoolQ(q);
  const NR = () => SD.fixOf ? L_FIXMISS : L_NOREVEAL;
  const doOne = async (x, i, n) => {
    window.L_CUR_I = i;
    const b = d.boards[x.board], sch = x.kind !== 'say' && isSchool(x.q);
    app.innerHTML = L_exactTag() + head(L_esc(x.q)) + L_count(i, n, 'Question') + `<div id="vrD">${VR_svg(b, { tap: true, w: b && b.circles.length === 3 ? 420 : 470 })}</div>`
      + `<div class="row" style="justify-content:center;gap:10px"><button class="btn" id="hearQ">${SPK}Hear the question</button>${x.kind !== 'say' ? '<button class="btn" id="vrClear">↺ Clear my taps</button>' : ''}</div><div class="message" id="msg">${x.kind === 'say' ? '' : 'Tap each one as you count it.'}</div><div id="lsSay"></div><div id="io"></div>`;
    const sq = () => say(x.q + (x.kind === 'pick' ? ' ' + x.choices.map(c => c.replace(/^[^A-Za-z0-9]+/, '')).join(', or ') : ''), 0.9); $('hearQ').onclick = sq; sq();
    let taps = 0;
    $('vrD').onclick = e => { const g = e.target.closest('.vr-it'); if (!g || x.kind === 'say') return; g.classList.toggle('on'); taps++; };
    if ($('vrClear')) $('vrClear').onclick = () => app.querySelectorAll('.vr-it.on').forEach(g => g.classList.remove('on'));
    const pic = VR_svg(b, { w: 300 });
    if (x.kind === 'say') {
      await L_mic(); setMsg('Make up a question about the diagram. Say it out loud! 🗣️');
      const r = await L_read({ minMs: 2000, label: 'I said my question 🗣️', nudge: 'I’m listening… say your question!' }); stopMic();
      mark(P, x.q, true, '', '', null, { text: x.q, html: pic, clips: L_keepClip('vennread', run, i, r.clip) }, [r.heard ? 'said a question (microphone heard him)' : 'tapped the button']); L_free();
      setMsg('Great question!', 'good'); fb('Great question!', 1); await nextUp(1200); return;
    }
    if (x.kind === 'num') {
      const r = await L_numpad(x.n, { hint: x.why ? 'Not quite. ' + (x.why.split('.')[0]) + '. Count again!' : 'Not quite. Count again: the middle counts too!', once: sch });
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
        bt.classList.add('wrong'); bt.disabled = true; const m = `Not that one. ${x.why ? x.why.split('.')[0] + '.' : 'Count each circle again.'} Try again!`; setMsg(m, 'try'); fb(m, 0.92);
      };
    });
    mark(P, x.q, picks.length === 1 && picks[0] === x.answer, picks.map(c => c + (c === x.answer ? '' : ' ✗')).join(' → '), x.answer, null, { ...(nr ? { noReveal: true, ...(SD.fixOf ? { flag: true } : {}) } : {}), text: x.q, why: x.why, html: pic, choices: x.choices, taps }, picks);
  };
  PARTS = [{ name: P, run: async () => {
    await each(d.probs.length, i => new Promise(async done => { await doOne(d.probs[i], i, d.probs.length); done(); }));
    partDone(firstTry(P) + '.');
  } }];
  return { intro: `${d.heading}! Look at each circle. Remember: the middle part belongs to both circles, so count it for each one.` };
};

if (L_IN_DO) { const st = document.createElement('style'); st.textContent = `
  #vrD { width:fit-content; max-width:96vw; margin:4px auto; background:#fff; border-radius:18px; padding:6px; touch-action:manipulation; }
  .vr-it.on .vr-ring { stroke:#E11D48; stroke-width:4; fill:rgba(225,29,72,.10); }
`; document.head.appendChild(st); }
