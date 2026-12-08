/* The Study: Venn Diagram (compare two things). Added Dec 8, 2026 for the 12/8/26 school day.
   Loaded after length.js by index.html and do.html.
   From Stride "Planets (B): Make Connections: Planets" (compare Earth and Saturn: cut out each detail and glue it in the Venn diagram).
   One detail per line:  made of rock | Earth // Earth is made of rock. Saturn is a big ball of gas.
   The answer after | is the left name, the right name, or "both". The words after // are said when he puts it in the wrong place.
   On screen one detail card at a time is read to him; he taps where it goes (in the circles, or the big buttons under them).
   A wrong place shakes, tells him why, and he tries again (graded = right the first time). Printed: the Venn diagram and cards to cut out. */

const VN_PLANET = {
  earth: (s = 54) => `<svg width="${s}" height="${s}" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27" fill="#3B82F6"/><path d="M14 18 q8 -6 14 0 q4 6 -3 10 q-7 3 -4 10 q-6 -2 -9 -9 q-1 -6 2 -11z M36 34 q8 -4 12 3 q-2 8 -9 9 q-5 -4 -3 -12z M34 10 q6 0 10 5 q-5 2 -9 0z" fill="#22C55E"/><circle cx="30" cy="30" r="27" fill="none" stroke="#1E3A8A" stroke-width="2"/></svg>`,
  saturn: (s = 54) => `<svg width="${Math.round(s * 1.5)}" height="${s}" viewBox="0 0 90 60" aria-hidden="true"><ellipse cx="45" cy="30" rx="42" ry="11" fill="none" stroke="#C8A165" stroke-width="5" transform="rotate(-14 45 30)"/><circle cx="45" cy="30" r="20" fill="#E9C46A"/><path d="M27 24 h36 M26 31 h38 M28 38 h34" stroke="#D4A24C" stroke-width="3"/><path d="M5 35 Q45 52 85 25" fill="none" stroke="#C8A165" stroke-width="5" transform="rotate(-6 45 30)"/></svg>`
};
const VN_pic = (name, s = 38) => { const n = String(name || '').toLowerCase(); return VN_PLANET[n] ? VN_PLANET[n](s) : ''; };

function VN_parse(s, left, right) {
  const L = String(left || '').trim().toLowerCase(), R = String(right || '').trim().toLowerCase();
  return L_lines(s).map(l => {
    let why = ''; const w = l.indexOf('//'); if (w >= 0) { why = l.slice(w + 2).trim(); l = l.slice(0, w); }
    const i = l.lastIndexOf('|'); if (i < 0) return null;
    const t = l.slice(0, i).trim(), a = l.slice(i + 1).trim().toLowerCase();
    const where = a === 'both' ? 'both' : a === L ? 'left' : a === R ? 'right' : '';
    return t && where ? { t, where, why } : null;
  }).filter(Boolean);
}

/* the diagram: viewBox 600 × 360, left circle (215,195) r 165, right (385,195) r 165 */
const VN_C = { L: [215, 195], R: [385, 195], r: 165 };
const VN_X = { left: 128, both: 300, right: 472 };
function VN_svg(d, placed, opts = {}) {   // placed = { left: [text], both: [...], right: [...] }
  const fs = opts.fs || 17, col = opts.print ? { left: '#1D4ED8', both: '#7C3AED', right: '#B45309' } : { left: '#93C5FD', both: '#C4B5FD', right: '#FCD34D' };
  const chips = ['left', 'both', 'right'].map(k => (placed[k] || []).map((t, j) => `<text x="${VN_X[k]}" y="${150 + j * (fs + 12)}" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="${fs}" fill="${col[k]}">${L_esc(t)}</text>`).join('')).join('');
  return `<svg class="vn-svg" viewBox="0 0 600 370" width="100%" style="max-width:${opts.w || 640}px;display:block;margin:0 auto" role="img" aria-label="Venn diagram: ${L_esc(d.left)} and ${L_esc(d.right)}">
    <circle cx="${VN_C.L[0]}" cy="${VN_C.L[1]}" r="${VN_C.r}" fill="#3B82F6" fill-opacity=".13" stroke="#3B82F6" stroke-width="4"/>
    <circle cx="${VN_C.R[0]}" cy="${VN_C.R[1]}" r="${VN_C.r}" fill="#F59E0B" fill-opacity=".13" stroke="#F59E0B" stroke-width="4"/>
    <text x="${VN_X.left - 10}" y="88" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="26" fill="${col.left}">${L_esc(d.left)}</text>
    <text x="${VN_X.right + 10}" y="88" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="26" fill="${col.right}">${L_esc(d.right)}</text>
    <text x="300" y="104" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="22" fill="${col.both}">Both</text>
    ${chips}</svg>`;
}
const VN_where = (d, k) => k === 'both' ? 'Both' : k === 'left' ? d.left : d.right;

Object.assign(LT, {
  venn: {
    name: 'Venn Diagram', cls: 'ela',
    help: 'Compare two things in a Venn diagram: details that go with only one go in its circle, details that go with both go in the middle. On screen each detail is read to him and he taps where it goes. Printed: the diagram and the detail cards to cut out and glue.',
    schools: {
      '2026-12-08': { note: 'Same six details as the school sheet “Planets” (B): Make Connections: Planets (compare Earth and Saturn). Earth: made of rock, has one moon, has life on it. Saturn: made of gas, has rings. Both: orbits the sun. On screen he taps where each one goes instead of cutting and gluing. The planet pictures are our own drawings.', set: () => ({ heading: 'Make Connections: Planets', inst: 'Compare Earth and Saturn. Put each detail in the correct part of the Venn diagram.', left: 'Earth', right: 'Saturn',
        items: [
          'made of rock | Earth // Earth is made of rock. Saturn is a giant ball of gas, so you could not stand on it.',
          'has one moon | Earth // Earth has just one moon: our moon! Saturn has lots and lots of moons.',
          'made of gas | Saturn // Saturn is made of gas. Earth is made of rock.',
          'has life on it | Earth // Earth is the only planet we know of with life on it: people, animals and plants!',
          'orbits the sun | both // Every planet orbits (goes around) the sun. Earth and Saturn both do, so it goes in the middle: Both.',
          'has rings | Saturn // Saturn has big rings around it. Earth has no rings.'
        ].join('\n') }) }
    },
    own: () => ({ heading: 'Compare: Cats and Dogs', inst: 'Put each detail in the correct part of the Venn diagram.', left: 'Cats', right: 'Dogs', items: 'meow | Cats\nbark | Dogs\nhave fur | both\nwag their tails when happy | Dogs' }),
    fields: () => [
      { k: 'heading', label: 'Title', type: 'text' },
      { k: 'inst', label: 'What to do', type: 'text' },
      { k: 'left', label: 'Left circle', type: 'text' },
      { k: 'right', label: 'Right circle', type: 'text' },
      { k: 'items', label: 'Details', type: 'area', rows: 7, help: 'One per line: made of rock | Earth. After | type the left name, the right name, or both. Add // and why it goes there (said if he puts it in the wrong place).' }
    ],
    acts: () => [],
    title: c => (c.heading || '').trim() || 'Venn Diagram',
    data: c => ({ heading: LT.venn.title(c), inst: (c.inst || '').trim(), left: (c.left || '').trim() || 'Left', right: (c.right || '').trim() || 'Right', items: VN_parse(c.items, c.left, c.right) }),
    check: d => d.items.length >= 2 ? '' : 'Type at least 2 details, like “made of rock | Earth”. After | use the left name, the right name, or both.'
  }
});
L_IDS.push('venn');
L_CLASS_OF.venn = 'ela';

LT.venn.print = (d, exact) => {
  const cards = d.items.map(x => `<div style="border:2px dashed #94A3B8;border-radius:10px;padding:10px 12px;font:600 20px Andika,sans-serif;text-align:center">${L_esc(x.t)}</div>`).join('');
  return L_sheetOf(nameDate() + title(d.heading, d.inst || 'Cut out each detail and glue it in the correct part of the Venn diagram.', star('#3B82F6'), star('#F59E0B'))
    + `<div style="padding:4px 20px">${VN_svg(d, {}, { w: 600, print: true })}</div><div style="font:600 16px Andika,sans-serif;margin:6px 20px">✂️ Cut out each detail:</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:0 20px">${cards}</div>`, exact, { gap: 12 });
};

LT.venn.run = () => {
  const d = SD, P = /quiz/i.test(d.heading) ? 'Quiz' : 'Venn Diagram';
  const placed = { left: [], both: [], right: [] };
  const inC = (x, y, c) => (x - c[0]) ** 2 + (y - c[1]) ** 2 <= VN_C.r ** 2;
  const doOne = async (x, i, n) => {
    const tries = [];
    app.innerHTML = L_exactTag() + head(d.inst || 'Where does it go?') + L_count(i, n, 'Detail')
      + `<div class="vn-wrap"><div class="vn-card" id="vnCard"><span>${L_esc(x.t)}</span><button type="button" class="btn small" id="vnHear">🔊</button></div>
        <div id="vnD">${VN_svg(d, placed, { w: 500 })}</div>
        <div class="vn-btns" id="vnB"><button type="button" class="vn-b l" data-w="left">${VN_pic(d.left) || ''}<b>${L_esc(d.left)}</b><small>only</small></button><button type="button" class="vn-b m" data-w="both"><b>Both</b><small>${L_esc(d.left)} and ${L_esc(d.right)}</small></button><button type="button" class="vn-b r" data-w="right">${VN_pic(d.right) || ''}<b>${L_esc(d.right)}</b><small>only</small></button></div></div>
        <div class="message" id="msg">Is it true for ${L_esc(d.left)}? For ${L_esc(d.right)}? For both? Tap where it goes.</div>`;
    const read = () => say(`${x.t}. Is it ${d.left}, ${d.right}, or both?`, 0.9);
    $('vnHear').onclick = read; read();
    await new Promise(res => {
      const pick = (k, el) => {
        tries.push(k);
        if (k === x.where) {
          placed[k].push(x.t); $('vnD').innerHTML = VN_svg(d, placed, { w: 500 }); $('vnB').onclick = null; $('vnD').onclick = null;
          const msg = k === 'both' ? `Yes! Both ${d.left} and ${d.right}: ${x.t}.` : `Yes! Only ${VN_where(d, k)}: ${x.t}.`;
          setMsg(msg, 'good'); fb('Yes!', 1); nextUp(1700).then(res);
        } else {
          if (el) shakeEl(el); else shakeEl($('vnD'));
          setMsg(`Not ${k === 'both' ? 'both' : VN_where(d, k) + ' only'}. ${x.why || 'Think again: is it true for one of them, or for both?'} Try again.`, 'try');
          say(`${x.why || 'Not there. Think again.'} Try again.`, 0.92);
        }
      };
      $('vnB').onclick = e => { const b = e.target.closest('.vn-b'); if (b) pick(b.dataset.w, b); };
      $('vnD').onclick = e => { const sv = $('vnD').querySelector('svg'), r = sv.getBoundingClientRect(); const px = (e.clientX - r.left) * 600 / r.width, py = (e.clientY - r.top) * 370 / r.height;
        const a = inC(px, py, VN_C.L), b = inC(px, py, VN_C.R); if (!a && !b) return; pick(a && b ? 'both' : a ? 'left' : 'right', null); };
    });
    const nm = k => VN_where(d, k);
    mark(P, `Where does “${x.t}” go?`, tries.length === 1, tries.map((k, j) => nm(k) + (j === tries.length - 1 ? '' : ' ✗')).join(' → '), nm(x.where), null,
      { text: `Where does “${x.t}” go: ${d.left}, ${d.right}, or Both?`, choices: [d.left, 'Both', d.right] }, tries.map(nm));
  };
  const order = L_shuf(d.items.map((_, k) => k));
  PARTS = [{ name: P, run: async () => {
    await each(order.length, i => new Promise(async done => { await doOne(d.items[order[i]], i, order.length); done(); }));
    app.innerHTML = head('Your Venn diagram') + `<div id="vnD">${VN_svg(d, placed)}</div>`;
    partDone(firstTry(P) + '.');
  } }];
  return { intro: `${d.heading}. Let’s compare ${d.left} and ${d.right}!` };
};

if (L_IN_DO) { const st = document.createElement('style'); st.textContent = `
  .vn-wrap { width:min(760px,96vw); margin:8px auto; }
  .vn-card { display:flex; align-items:center; justify-content:center; gap:12px; margin:4px auto 8px; padding:8px 20px; max-width:520px; background:#fff; color:#1F2937; border:4px dashed #8B5CF6; border-radius:18px; font:700 30px Andika,sans-serif; box-shadow:0 4px 0 rgba(0,0,0,.15); }
  #vnD { cursor:pointer; touch-action:manipulation; }
  .vn-btns { display:grid; grid-template-columns:1fr 1fr 1fr; gap:12px; margin-top:10px; }
  .vn-b { display:flex; flex-direction:column; align-items:center; justify-content:center; gap:2px; padding:6px; min-height:96px; border-radius:16px; border:4px solid; background:var(--surface,#fff); color:inherit; cursor:pointer; touch-action:manipulation; font:inherit; }
  .vn-b b { font:700 22px Fredoka,sans-serif; } .vn-b svg { display:block; } .vn-b small { font:600 14px Andika,sans-serif; opacity:.8; }
  .vn-b.l { border-color:#3B82F6; } .vn-b.m { border-color:#8B5CF6; justify-content:center; } .vn-b.r { border-color:#F59E0B; }
`; document.head.appendChild(st); }
