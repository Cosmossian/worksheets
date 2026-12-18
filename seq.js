/* The Study: Put in Order (order the events). Added Dec 10, 2026 for the 12/10/26 school day.
   Loaded after venn.js by index.html and do.html.
   From Stride "The Eagle on the Moon (B): Make Connections" (cut out the pictures, put them in the order they happen, glue them in order).
   One event per line, IN THE RIGHT ORDER:   🧑‍🚀 | Neil and Buzz climbed into a small ship called the Eagle.
   The picture before | is optional (an emoji). The cards are shuffled on screen.
   On screen he hears "What happens first?", taps the card, and it moves into box 1; then "What happens next?" … "What happens last?".
   Every card has a 🔊 that reads just that card (it doesn't pick it). A wrong card shakes ("Not yet, that happens later") and he tries
   again (graded = right the first time, one mark per box). Printed: the cards to cut out and numbered boxes to glue them in. */

function SQ_parse(s) {
  return L_lines(s).map(l => {
    const i = l.indexOf('|'); const emo = i >= 0 ? l.slice(0, i).trim() : '', t = (i >= 0 ? l.slice(i + 1) : l).trim();
    return t ? { emo, t } : null;
  }).filter(Boolean);
}
const SQ_ORD = (k, n) => k === 0 ? 'first' : k === n - 1 ? 'last' : 'next';
const SQ_NUM = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'];

Object.assign(LT, {
  seqorder: {
    name: 'Put in Order', cls: 'ela',
    help: 'Put events from a story or article in the order they happen. On screen the cards are mixed up; he hears “What happens first?” and taps the card, then next, then last. Each card has a speaker to hear it. Printed: cards to cut out and numbered boxes to glue them in.',
    schools: {
      '2026-12-10': { note: 'Same five cards as the school sheet “The Eagle on the Moon” (B): Make Connections, word for word, in the order they happen. On screen he taps them in order instead of cutting and gluing. The pictures are emoji, not the sheet’s pictures.', set: () => ({ heading: 'Make Connections: The Eagle on the Moon', inst: 'Put the pictures in the order that they happen in “The Eagle on the Moon.”',
        items: [
          '🧑‍🚀 | Neil and Buzz climbed into a small ship called the Eagle.',
          '🚀 | Soon, the Eagle was on its way to the moon.',
          '⚠️ | Then something went wrong. The Eagle was heading straight for some rocks.',
          '⛽ | Neil took charge. He steered the ship away from the rocks. But, he had to hurry. The Eagle was running out of fuel.',
          '🌕 | He found a safe spot to land just in time. The Eagle was on the moon.'
        ].join('\n') }) },
      '2026-12-18': { note: 'For K12 Science 3.07 The Water Cycle, “Water Cycle Review” (on the school page he drags the labels onto a picture so all three steps are in order). Here he puts the steps of the water cycle in order, starting with the sun warming the water. The card wording and pictures are ours; he tells it in his own words in “The Water Cycle: Show What You Know”.', set: () => ({ heading: 'Water Cycle Review', inst: 'Put the steps of the water cycle in order. Start with the sun warming the water.',
        items: [
          '☀️ | Evaporation: the sun warms the water. It turns into water vapor and goes up into the air.',
          '☁️ | Condensation: high in the sky the water vapor cools and turns into tiny drops. The drops make clouds.',
          '🌧️ | Precipitation: the drops get big and heavy and fall as rain, snow, sleet, or hail.',
          '🌊 | The water collects in oceans, lakes, and rivers. Then the cycle starts again!'
        ].join('\n') }) },
      '2026-12-17': { note: 'Same four fact boxes as the school sheet “Dreaming of the Stars” (B): Make Connections, word for word, in the order they happened on Neil deGrasse Tyson’s time line (1958, 1980, 1991, 2001). On screen he taps them in order instead of cutting and gluing. The pictures are emoji; the sheet’s boxes have no pictures.', set: () => ({ heading: 'Make Connections: Dreaming of the Stars', inst: 'Create a time line of Neil deGrasse Tyson’s life. Put the facts in the order they happened.',
        items: [
          '👶 | 1958 Neil is born in New York City.',
          '🎓 | 1980 Neil graduates from Harvard University.',
          '🔭 | 1991 Neil studies astrophysics and graduates from Columbia University.',
          '🚀 | 2001 President Bush asks Neil to research space exploration.'
        ].join('\n') }) }
    },
    own: () => ({ heading: 'Put in Order: Planting a Seed', inst: 'Put the pictures in the order that they happen.', items: '🕳️ | Dig a hole in the dirt.\n🌰 | Put the seed in the hole.\n💧 | Water the seed.\n🌱 | A little plant grows!' }),
    fields: () => [
      { k: 'heading', label: 'Title', type: 'text' },
      { k: 'inst', label: 'What to do', type: 'text' },
      { k: 'items', label: 'Events, in the right order', type: 'area', rows: 7, help: 'One per line, first to last: 🚀 | Soon, the Eagle was on its way to the moon. The emoji before | is optional. They get mixed up on his screen.' }
    ],
    acts: () => [],
    title: c => (c.heading || '').trim() || 'Put in Order',
    data: c => ({ heading: LT.seqorder.title(c), inst: (c.inst || '').trim(), items: SQ_parse(c.items) }),
    check: d => d.items.length >= 2 ? '' : 'Type at least 2 events, one per line, in the order they happen.'
  }
});
L_IDS.push('seqorder');
L_CLASS_OF.seqorder = 'ela';

LT.seqorder.print = (d, exact) => {
  const mix = d.items.map((x, k) => [x, (k * 7 + 3) % d.items.length]).sort((a, b) => a[1] - b[1]).map(a => a[0]);
  const card = x => `<div style="border:2px dashed #94A3B8;border-radius:10px;padding:8px 10px;font:600 17px Andika,sans-serif;text-align:center;min-height:96px">${x.emo ? `<div style="font-size:34px">${L_esc(x.emo)}</div>` : ''}${L_esc(x.t)}</div>`;
  const boxes = d.items.map((_, k) => `<div style="border:3px solid #2563EB;border-radius:10px;min-height:96px;position:relative"><b style="position:absolute;top:4px;left:8px;font:700 22px Fredoka,sans-serif;color:#2563EB">${k + 1}</b></div>`).join('');
  return L_sheetOf(nameDate() + title(d.heading, d.inst || 'Cut out the pictures. Glue them in the order that they happen.', star('#2563EB'), star('#F59E0B'))
    + `<div style="font:600 16px Andika,sans-serif;margin:4px 20px">✂️ Cut out each picture:</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:0 20px">${mix.map(card).join('')}</div>`
    + `<div style="font:600 16px Andika,sans-serif;margin:14px 20px 4px">Glue them in order:</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:0 20px">${boxes}</div>`, exact, { gap: 12 });
};

LT.seqorder.run = () => {
  const d = SD, P = /quiz/i.test(d.heading) ? 'Quiz' : 'Put in Order', n = d.items.length;
  let order = L_shuf(d.items.map((_, k) => k)); if (n > 2 && order.every((k, j) => k === j)) order = [...order.slice(1), order[0]];   // never already in order
  const placed = [];   // item indexes, in the boxes
  const say1 = k => say(d.items[k].t, 0.88);
  const card = k => { const x = d.items[k]; return `<button type="button" class="sq-card" data-k="${k}"><span class="s-chsnd" data-s="${k}" role="button" aria-label="Hear it">🔊</span>${x.emo ? `<span class="sq-emo">${L_esc(x.emo)}</span>` : ''}<span class="sq-t">${L_esc(x.t)}</span></button>`; };
  const boxes = () => d.items.map((_, j) => { const k = placed[j]; return `<div class="sq-box${k != null ? ' on' : ''}${j === placed.length ? ' now' : ''}"><b>${j + 1}</b>${k != null ? `${d.items[k].emo ? `<span class="sq-emo">${L_esc(d.items[k].emo)}</span>` : ''}<span class="sq-t">${L_esc(d.items[k].t)}</span>` : ''}</div>`; }).join('');
  const doOne = async s => {
    const want = s, ord = SQ_ORD(s, n), q = `What happens ${ord}?`, left = order.filter(k => !placed.includes(k)), tries = [];
    app.innerHTML = L_exactTag() + head(L_esc(d.inst || 'Put them in order.')) + L_count(s, n, 'Box')
      + `<div class="sq-boxes" id="sqB">${boxes()}</div><div class="sq-ask"><b>${SQ_NUM[s] ? `${L_esc(SQ_NUM[s])}: ` : ''}${L_esc(q)}</b><button type="button" class="btn small" id="hearQ">${SPK}Hear it again</button></div>
        <div class="message" id="msg">Tap 🔊 on a card to hear it. Then tap the card that happens ${L_esc(ord)}.</div><div class="sq-cards" id="sqC">${left.map(card).join('')}</div>`;
    const sq = () => say(s === 0 ? `${q} Tap the speaker on a card to hear it. Then tap the card that happens first.` : left.length === 1 ? `${q} Tap the last card.` : `${q} What happens after: ${d.items[placed[s - 1]].t}`, 0.9);
    $('hearQ').onclick = sq; sq();
    await new Promise(res => {
      $('sqC').onclick = e => {
        const h = e.target.closest('.s-chsnd'); if (h) { e.stopPropagation(); return say1(+h.dataset.s); }
        const b = e.target.closest('.sq-card'); if (!b || b.classList.contains('nope')) return; const k = +b.dataset.k; tries.push(k);
        if (k === want) { $('sqC').onclick = null; b.classList.add('good'); placed.push(k); $('sqB').innerHTML = boxes();
          const m = s === n - 1 ? 'Yes! That happens last.' : `Yes! That happens ${ord}.`; setMsg(m, 'good'); fb(m, 1); nextUp(1500).then(res); }
        else { b.classList.add('nope'); shakeEl(b); const m = `Not yet! That happens later. Listen again: what happens ${ord}?`; setMsg(m, 'try'); fb(m, 0.95);
          setTimeout(() => { if (b.isConnected) b.classList.remove('nope'); }, 1800); }
      };
    });
    const T = k => d.items[k].t;
    mark(P, `${SQ_NUM[s] || s + 1}: ${q}`, tries.length === 1, tries.map((k, j) => T(k) + (j === tries.length - 1 ? '' : ' ✗')).join(' → '), T(want), null,
      { text: `${q} (box ${s + 1} of ${n})`, choices: left.map(T) }, tries.map(T));
  };
  PARTS = [{ name: P, run: async () => {
    await each(n, s => new Promise(async done => { await doOne(s); done(); }));
    app.innerHTML = head('Your order') + `<div class="sq-boxes done">${boxes()}</div>`;
    partDone(firstTry(P) + '.');
  } }];
  return { intro: `${d.heading}. Put the events in the order that they happen!` };
};

if (L_IN_DO) { const st = document.createElement('style'); st.textContent = `
  .sq-boxes { display:grid; grid-template-columns:repeat(auto-fit,minmax(130px,1fr)); gap:8px; width:min(900px,96vw); margin:6px auto 10px; }
  .sq-box { position:relative; min-height:70px; border:3px dashed #475569; border-radius:14px; padding:22px 8px 6px; text-align:center; font:600 15px Andika,sans-serif; color:var(--ink); }
  .sq-box b { position:absolute; top:3px; left:8px; font:700 18px Fredoka,sans-serif; color:#93C5FD; }
  .sq-box.now { border-color:var(--study,#3B82F6); box-shadow:0 0 0 4px rgba(59,130,246,.25); } .sq-box.on { border-style:solid; border-color:var(--good); background:#0E2A1F; }
  .sq-box .sq-emo { display:block; font-size:26px; }
  .sq-ask { display:flex; align-items:center; justify-content:center; gap:12px; flex-wrap:wrap; font:700 28px Fredoka,sans-serif; margin:4px 0; }
  .sq-cards { display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:12px; width:min(900px,96vw); margin:10px auto; }
  .sq-card { position:relative; display:flex; flex-direction:column; align-items:center; gap:4px; padding:12px 12px 14px 52px; min-height:120px; background:#fff; color:#1F2937; border:4px solid #CBD5E1; border-radius:18px; font:600 21px Andika,sans-serif; text-align:left; cursor:pointer; touch-action:manipulation; }
  .sq-card .s-chsnd { position:absolute; top:10px; left:8px; display:inline-grid; place-items:center; width:40px; height:40px; border-radius:50%; background:#1E3A5F; color:#fff; font-size:20px; }
  .sq-card .sq-emo { font-size:40px; } .sq-card.good { border-color:var(--good); box-shadow:0 0 0 5px rgba(34,197,94,.3); } .sq-card.nope { opacity:.5; }
`; document.head.appendChild(st); }
