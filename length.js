/* The Study: Order by Length (Math). Added Dec 7, 2026 for the 12/7/26 school day.
   Loaded after make10.js by index.html and do.html.
   From Stride "Work with Length (A): Order by Length" and the school quiz "4.01 Quiz: Ordering by Length".
   One problem per line:
     shortest to longest | carrot 6, green onion 7, celery 9
     tallest to shortest | tree 8, tree 6, tree 7
   The words before | say the order (shortest/longest/tallest). Each item is a name and a length (any size units; only which is bigger
   matters). Items lying down line up on the same start line; standing items stand on the same ground line.
   He taps them in order and each one gets its number (1, 2, 3). A wrong tap shakes, and he tries again (graded = no wrong taps).
   A line that starts with "pick:" (pick: tallest to shortest | man 9, girl 7, boy 5) shows three groups and he picks the one that is
   in that order (the school quiz's question 2). "top:" (top: shortest to longest | …) has him stack them with the first one on top. */

const LN_WORDS = { shortest: 'short', longest: 'long', tallest: 'tall' };
function LN_parseDir(s) {
  const m = String(s).toLowerCase().match(/(shortest|longest|tallest)\s+to\s+(shortest|longest|tallest)/);
  if (!m) return null;
  return { first: m[1], last: m[2], up: m[1] !== 'shortest', tall: /tall/.test(m[0]) };   // up = biggest first
}
function LN_parse(s) {
  return L_lines(s).map(l => {
    let kind = 'order'; const km = l.match(/^\s*(pick|top)\s*:\s*/i); if (km) { kind = km[1].toLowerCase(); l = l.slice(km[0].length); }
    const i = l.indexOf('|'); if (i < 0) return null;
    const dir = LN_parseDir(l.slice(0, i)); if (!dir) return null;
    const items = l.slice(i + 1).split(',').map(t => { const m = t.trim().match(/^(.*?)\s+(\d+(?:\.\d+)?)$/); return m ? { name: m[1].trim().toLowerCase(), len: +m[2] } : null; }).filter(Boolean);
    return items.length >= 2 ? { kind, dir, items } : null;
  }).filter(Boolean);
}
/* the right order (indexes) */
const LN_sorted = x => x.items.map((_, k) => k).sort((a, b) => x.dir.up ? x.items[b].len - x.items[a].len : x.items[a].len - x.items[b].len);
const LN_ok = x => new Set(x.items.map(t => t.len)).size === x.items.length;

/* our own drawings. Lying-down items: width = length; standing items: height = length. u = pixels per unit */
const LN_COL = { blue: '#2E5AAC', yellow: '#F5C518', red: '#E03131', orange: '#F59F00', green: '#74B816', pink: '#F06595', purple: '#7048E8' };
function LN_art(it, u, k = 0) {
  const n = it.name, L = it.len * u;
  const col = Object.keys(LN_COL).find(c => n.includes(c));
  if (/pencil/.test(n)) { const c = LN_COL[col || 'yellow'], w = Math.max(40, L), h = 22;
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-label="${L_esc(n)}"><rect x="0" y="3" width="14" height="16" rx="4" fill="#F783AC"/><rect x="12" y="3" width="8" height="16" fill="#ADB5BD"/><rect x="20" y="3" width="${w - 44}" height="16" fill="${c}"/><rect x="20" y="3" width="${w - 44}" height="5" fill="#fff" opacity=".25"/><path d="M${w - 24} 3 L${w - 2} 11 L${w - 24} 19 Z" fill="#F4D9B0"/><path d="M${w - 9} 8.3 L${w - 2} 11 L${w - 9} 13.7 Z" fill="#212529"/></svg>`; }
  if (/crayon/.test(n)) { const c = LN_COL[col || 'green'], w = Math.max(40, L), h = 26;
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-label="${L_esc(n)}"><rect x="0" y="4" width="${w - 22}" height="18" rx="3" fill="${c}"/><rect x="10" y="4" width="5" height="18" fill="#000" opacity=".18"/><rect x="${w - 36}" y="4" width="5" height="18" fill="#000" opacity=".18"/><path d="M${w - 22} 6 L${w - 2} 11 L${w - 2} 15 L${w - 22} 20 Z" fill="${c}"/></svg>`; }
  if (/chalk/.test(n)) { const w = Math.max(30, L), h = 26; return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-label="${L_esc(n)}"><rect x="0" y="3" width="${w}" height="20" rx="8" fill="#C5EAF2"/></svg>`; }
  if (/carrot/.test(n)) { const w = Math.max(60, L), h = 46; return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-label="carrot"><path d="M0 14 l18 7 M2 34 l16 -8 M0 24 h20" stroke="#40C057" stroke-width="5" stroke-linecap="round"/><path d="M20 10 Q30 6 40 10 L${w} 23 L40 36 Q30 40 20 36 Z" fill="#FD7E14"/>${[0.4, 0.6, 0.8].map(f => `<line x1="${20 + (w - 20) * f}" y1="${16 + 4 * f}" x2="${20 + (w - 20) * f}" y2="${30 - 4 * f}" stroke="#E8590C" stroke-width="2"/>`).join('')}</svg>`; }
  if (/onion/.test(n)) { const w = Math.max(60, L), h = 30; return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-label="green onion"><path d="M0 9 L${w - 40} 12 M0 15 L${w - 40} 15 M2 21 L${w - 40} 18" stroke="#51CF66" stroke-width="5" stroke-linecap="round"/><path d="M${w - 44} 10 L${w - 14} 11 Q${w - 6} 15 ${w - 14} 19 L${w - 44} 20 Z" fill="#F1F3F5" stroke="#CED4DA"/><path d="M${w - 10} 15 l9 -5 M${w - 10} 15 l10 0 M${w - 10} 15 l9 5" stroke="#E9C46A" stroke-width="2"/></svg>`; }
  if (/celery/.test(n)) { const w = Math.max(60, L), h = 34; return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-label="celery"><path d="M0 8 q14 4 26 9 M0 26 q14 -4 26 -9 M2 17 h24" stroke="#94D82D" stroke-width="6" stroke-linecap="round"/><rect x="24" y="9" width="${w - 24}" height="16" rx="4" fill="#A9E34B"/><line x1="30" y1="14" x2="${w - 4}" y2="14" stroke="#82C91E" stroke-width="2"/><line x1="30" y1="20" x2="${w - 4}" y2="20" stroke="#82C91E" stroke-width="2"/></svg>`; }
  /* standing things */
  if (/tree/.test(n)) { const H = Math.max(70, L), w = 110, top = H - Math.min(H * 0.55, 70); return `<svg width="${w}" height="${H}" viewBox="0 0 ${w} ${H}" aria-label="tree"><rect x="${w / 2 - 6}" y="${top - 6}" width="12" height="${H - top + 6}" fill="#A0522D"/><g fill="#8BC34A">${[[30, 34], [55, 22], [80, 34], [38, 54], [72, 54]].map(([x, y]) => `<circle cx="${x}" cy="${y * (top / 80)}" r="${Math.min(24, top / 3)}"/>`).join('')}</g></svg>`; }
  if (/bottle/.test(n)) { const c = LN_COL[col || ['yellow', 'red', 'blue'][k % 3]], H = Math.max(60, L), w = 70; return `<svg width="${w}" height="${H}" viewBox="0 0 ${w} ${H}" aria-label="${L_esc(n)}"><rect x="27" y="0" width="16" height="9" rx="2" fill="${c}"/><path d="M24 9 h22 l12 ${Math.min(26, H / 5)} v${H - 9 - Math.min(26, H / 5) - 6} q0 6 -6 6 h-34 q-6 0 -6 -6 v${-(H - 9 - Math.min(26, H / 5) - 6)} z" fill="#D0EBFF"/><rect x="18" y="${9 + Math.min(26, H / 5) + 4}" width="34" height="${H - 9 - Math.min(26, H / 5) - 12}" rx="4" fill="${c}" opacity=".85"/></svg>`; }
  if (/(man|woman|dad|mom|girl|boy|kid|person)/.test(n)) {   // a simple person, scaled to the height
    const H = Math.max(60, L), s = H / 100, shirt = /woman|mom|girl/.test(n) ? '#F76707' : /boy|kid/.test(n) ? '#C2703D' : '#7950F2', w = Math.round(H * 0.6);
    return `<svg width="${w}" height="${H}" viewBox="0 0 60 100" aria-label="${L_esc(n)}"><circle cx="30" cy="13" r="11" fill="#C68642"/><path d="M19 10 q11 -12 22 0" fill="#212529"/>${/woman|mom|girl/.test(n) ? '<path d="M18 8 q-4 14 2 22 M42 8 q4 14 -2 22" stroke="#212529" stroke-width="4" fill="none"/>' : ''}<rect x="16" y="26" width="28" height="36" rx="6" fill="${shirt}"/><rect x="18" y="60" width="11" height="36" fill="${/woman|mom|girl/.test(n) ? '#0B7285' : '#66D9E8'}"/><rect x="31" y="60" width="11" height="36" fill="${/woman|mom|girl/.test(n) ? '#0B7285' : '#66D9E8'}"/></svg>`; }
  return `<svg width="${Math.max(30, L)}" height="20" aria-label="${L_esc(n)}"><rect width="${Math.max(30, L)}" height="20" rx="6" fill="#748FFC"/></svg>`;
}
const LN_standing = it => /tree|bottle|man|woman|dad|mom|girl|boy|kid|person/.test(it.name);


/* Dec 7, 2026 (Dylan: "I want to see it how he sees it and what he answered with"): a picture of his screen for Parent Review and
   ▶ Replay (shown.html), with each thing where it was on his screen and what he did with it. Inline styles only (spell.html shows it). */
const LN_ORD = n => n + (['th', 'st', 'nd', 'rd'][((n % 100) - 20) % 10] || ['th', 'st', 'nd', 'rd'][n % 100] || 'th');
function LN_tag(t) { return `<span style="display:inline-block;margin:2px 3px;padding:2px 8px;border-radius:999px;font:700 14px Fredoka,sans-serif;${t.ok ? 'background:#D3F9D8;color:#2B8A3E;border:2px solid #40C057' : 'background:#FFE3E3;color:#C92A2A;border:2px solid #FA5252'}">${LN_ORD(t.n)} tap ${t.ok ? '✓' : '✗'}</span>`; }
function LN_pic(x, pos, taps, nums) {   // pos = screen order (item indexes); taps = [{k, ok, n}]; nums = number he gave each
  const tall = x.dir.tall, U = tall ? 16 : 30;
  const one = k => { const my = taps.filter(t => t.k === k), num = nums[k];
    const badge = `<span style="display:inline-grid;place-items:center;min-width:38px;height:38px;border:3px solid ${num ? '#2F9E44' : '#3B82F6'};border-radius:8px;font:700 22px Fredoka,sans-serif;color:#2F9E44;background:${num ? '#EBFBEE' : '#fff'}">${num || ''}</span>`;
    const tags = my.length ? my.map(LN_tag).join('') : '<span style="font:600 13px Andika,sans-serif;color:#868E96">(numbered for him)</span>';
    return tall ? `<div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;min-width:96px">${LN_art(x.items[k], U, k)}<div style="font:600 13px Andika,sans-serif;color:#495057">${L_esc(x.items[k].name)}</div>${badge}<div style="text-align:center">${tags}</div></div>`
      : `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">${LN_art(x.items[k], U, k)}${badge}<span style="font:600 13px Andika,sans-serif;color:#495057">${L_esc(x.items[k].name)}</span>${tags}</div>`; };
  return `<div style="display:flex;${tall ? 'gap:18px;align-items:flex-end;justify-content:center;border-bottom:3px solid #ADB5BD;padding:6px 6px 0' : 'flex-direction:column;gap:10px;border-left:3px dashed #ADB5BD;padding:4px 0'}">${pos.map(one).join('')}</div>`;
}
function LN_picGroups(groups, picks) {   // pick: the 3 groups as he saw them, with what he picked
  return `<div style="display:flex;flex-direction:column;gap:8px;align-items:flex-start">${groups.map((g, k) => { const my = picks.filter(p => p.k === k);
    return `<div style="display:flex;align-items:center;gap:10px"><div style="display:flex;align-items:flex-end;gap:10px;padding:6px 12px;border:3px solid ${my.some(p => p.ok) ? '#40C057' : my.length ? '#FA5252' : '#CED4DA'};border-radius:12px">${g.g.map((t, j) => LN_art(t, 9, j)).join('')}</div>${my.map(LN_tag).join('')}${g.ok && !my.length ? '<span style="font:600 13px Andika,sans-serif;color:#2B8A3E">(the right one)</span>' : ''}</div>`; }).join('')}</div>`;
}

Object.assign(LT, {
  lenorder: {
    name: 'Order by Length', cls: 'math',
    help: 'Put 3 things in order by how long or tall they are: shortest to longest, longest to shortest, shortest to tallest, tallest to shortest. On screen he taps them in order and each gets its number 1, 2, 3. They always start from the same line, so he can compare.',
    schools: {
      '2026-12-07': { note: 'Same four problems as the school sheet “Work with Length (A): Order by Length” (vegetables shortest to longest, pencil/crayon/chalk longest to shortest, trees shortest to tallest, bottles tallest to shortest). He taps them in order and they get the numbers 1 to 3. The pictures are our own drawings, at the same sizes as the sheet.', set: () => ({ heading: 'Order by Length', probs: 'shortest to longest | carrot 7, green onion 6.5, celery 9\nlongest to shortest | yellow pencil 8.5, green crayon 5.5, chalk 6\nshortest to tallest | tree 9, tree 6, tree 7.5\ntallest to shortest | yellow bottle 4, red bottle 6, blue bottle 8.5' }) }
    },
    own: () => ({ heading: 'Order by Length', probs: 'shortest to longest | red pencil 8, blue pencil 5, yellow pencil 6.5\ntallest to shortest | tree 6, tree 9, tree 7.5' }),
    fields: () => [
      { k: 'heading', label: 'Title', type: 'text', help: 'Put “Quiz” in the title to make it a quiz on his day (after the worksheets).' },
      { k: 'probs', label: 'Problems', type: 'area', rows: 6, help: 'One per line: shortest to longest | carrot 7, green onion 6, celery 9. Orders: shortest to longest, longest to shortest, shortest to tallest, tallest to shortest. Things: pencil, crayon, chalk, carrot, green onion, celery (lying down); tree, bottle, man, woman, boy, girl (standing); add a color like red/blue/yellow. Start with “top:” to stack them with the first one on top, or “pick:” to pick which group is in order.' }
    ],
    acts: () => [],
    title: c => (c.heading || '').trim() || 'Order by Length',
    data: c => ({ heading: LT.lenorder.title(c), probs: LN_parse(c.probs), schoolQ: L_lines(c.schoolQ || '') }),
    check: d => !d.probs.length ? 'Type a problem, like “shortest to longest | carrot 7, green onion 6, celery 9”.' : (d.probs.some(x => !LN_ok(x)) ? 'Each thing in a problem needs a different length.' : '')
  }
});
L_IDS.push('lenorder');
L_CLASS_OF.lenorder = 'math';

LT.lenorder.print = (d, exact) => {
  const one = (x, i) => { const u = x.dir.tall ? 16 : 40;
    const it = x.items.map((t, k) => x.dir.tall ? `<div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:6px">${LN_art(t, u, k)}<span style="display:inline-block;width:70px;border-bottom:2px solid #2563EB;height:24px"></span></div>` : `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;border-left:2px dashed #94A3B8">${LN_art(t, u, k)}<span style="display:inline-block;width:70px;border-bottom:2px solid #2563EB;height:24px"></span></div>`).join('');
    return `<div><div style="font:600 22px Andika,sans-serif;margin-bottom:8px"><b style="color:#2563EB">${i + 1}.</b> Order ${x.kind === 'pick' ? 'pick the group from' : 'them from'} ${x.dir.first} to ${x.dir.last}.</div><div style="display:flex;${x.dir.tall ? 'gap:30px;align-items:flex-end;border-bottom:2px solid #1F2937;padding-left:30px' : 'flex-direction:column;gap:14px;padding-left:30px'}">${it}</div></div>`; };
  return L_sheetOf(nameDate() + title(d.heading, 'Order the items with the numbers 1 to 3.', star('#2563EB'), star('#F59E0B'))
    + `<div style="display:flex;flex-direction:column;gap:26px;padding:6px 20px">${d.probs.map(one).join('')}</div>`, exact, { gap: 12 });
};

LT.lenorder.run = () => {
  const d = SD;
  const P = /quiz/i.test(d.heading) ? 'Quiz' : 'Order by Length';
  const doOne = async (x, i, n) => {
    const right = LN_sorted(x), U = x.dir.tall ? 26 : 52;
    const ask = `Order them from ${x.dir.first} to ${x.dir.last}.`;
    const lineUp = x.dir.tall ? 'They all stand on the same ground line, so look at the tops.' : 'They all start at the same line, so look at where they end.';
    if (x.kind === 'pick') {   // three groups; which one is in this order?
      const asc = [...x.items].sort((a, b) => a.len - b.len), want = x.dir.up ? [...asc].reverse() : asc;
      const wrong1 = [want[1], want[0], want[2]], wrong2 = [want[0], want[2], want[1]];
      const groups = L_shuf([{ g: want, ok: true }, { g: wrong1 }, { g: wrong2 }]);
      app.innerHTML = L_exactTag() + head(`Which group is in order from ${x.dir.first} to ${x.dir.last}?`) + L_count(i, n, 'Question')
        + `<div class="ln-groups" id="lnG">${groups.map((g, k) => `<button class="ln-grp" data-k="${k}">${g.g.map((t, j) => `<span>${LN_art(t, 13, j)}</span>`).join('')}</button>`).join('')}</div><div class="message" id="msg"></div>`;
      say(`Which group is in order from ${x.dir.first} to ${x.dir.last}? The ${x.dir.first} one comes first.`, 0.9);
      const picks = [], tp = []; await new Promise(res => { $('lnG').onclick = e => { const b = e.target.closest('.ln-grp'); if (!b || b.classList.contains('nope')) return; const g = groups[+b.dataset.k]; picks.push(g.ok ? 'right group' : 'wrong group'); tp.push({ k: +b.dataset.k, ok: !!g.ok, n: tp.length + 1 });
        if (g.ok) { b.classList.add('good'); $('lnG').onclick = null; setMsg(`Yes! ${x.dir.first[0].toUpperCase() + x.dir.first.slice(1)} first, then smaller and smaller.`.replace('smaller and smaller', x.dir.up ? 'shorter and shorter' : 'taller and taller'), 'good'); fb('Yes!', 1); nextUp(1600).then(res); }
        else { b.classList.add('nope'); shakeEl(b); setMsg(`Look at the first one. Is it the ${x.dir.first}? Then the next, then the last. Try again.`, 'try'); fb('Not that one. Try again.', 1); } }; });
      const gName = g => g.g.map(t => t.name).join(', ');
      mark(P, `Which group is ${x.dir.first} to ${x.dir.last}?`, picks.length === 1, tp.map(t => gName(groups[t.k]) + (t.ok ? '' : ' ✗')).join(' → '), gName(groups.find(g => g.ok)), null,
        { text: `Which group is in order from ${x.dir.first} to ${x.dir.last}?`, html: LN_picGroups(groups, tp), ln: { kind: 'pick', taps: tp.map(t => ({ w: gName(groups[t.k]), ok: t.ok })) } }, tp.map(t => gName(groups[t.k])));
      return;
    }
    // order / top: tap them in order
    const pos = L_shuf(x.items.map((_, k) => k));
    if (pos.every((k, j) => k === right[j])) pos.reverse();   // don't start already in order
    const nums = {}; let nx = 0; const wrongs = [], tp = [], pos0 = [...pos];
    const box = k => `<button class="ln-it${x.dir.tall ? ' tall' : ''}" data-k="${k}"><span class="ln-n">${nums[k] || ''}</span><span class="ln-art">${LN_art(x.items[k], U, k)}</span></button>`;
    const draw = () => { $('lnB').innerHTML = pos.map(box).join(''); };
    app.innerHTML = L_exactTag() + head(ask) + L_count(i, n, 'Problem')
      + `<div class="ln-board${x.dir.tall ? ' tall' : ''}" id="lnB"></div><div class="message" id="msg">${x.kind === 'top' ? `Tap the ${x.dir.first} first. It goes on top.` : `Tap the ${x.dir.first} one first. It gets number 1.`}</div>`;
    draw();
    say(`${ask} Tap the ${x.dir.first} one first. ${lineUp}`, 0.9);
    await new Promise(res => { $('lnB').onclick = e => { const b = e.target.closest('.ln-it'); if (!b) return; const k = +b.dataset.k; if (nums[k]) return;
      tp.push({ k, ok: k === right[nx], n: tp.length + 1 });
      if (k === right[nx]) { nx++; nums[k] = nx; if (x.kind === 'top') { pos.splice(pos.indexOf(k), 1); pos.splice(nx - 1, 0, k); } draw(); fb(String(nx), 1.05);
        if (nx === right.length - 1) { const last = right[nx]; nx++; nums[last] = nx; if (x.kind === 'top') { pos.splice(pos.indexOf(last), 1); pos.push(last); } draw(); }
        if (nx === right.length) { $('lnB').onclick = null; setMsg(`You did it! ${x.dir.first[0].toUpperCase() + x.dir.first.slice(1)} to ${x.dir.last}.`, 'good'); fb(`You did it! ${x.dir.first} to ${x.dir.last}.`, 0.95); nextUp(1800).then(res); }
        else setMsg(`Now which is the ${x.dir.first} of the ones left? It gets number ${nx + 1}.`); }
      else { wrongs.push(x.items[k].name); shakeEl(b); setMsg(`Not that one yet. Which is the ${x.dir.first} of the ones left? ${lineUp}`, 'try'); fb('Look again.', 1); } }; });
    const dup = new Set(x.items.map(t => t.name)).size < x.items.length, asc = x.items.map((_, k) => k).sort((a, b) => x.items[a].len - x.items[b].len);
    const SZ = x.dir.tall ? ['shortest', 'middle', 'tallest'] : ['shortest', 'middle', 'longest'];
    const nm = k => dup && x.items.length === 3 ? `${SZ[asc.indexOf(k)]} ${x.items[k].name}` : x.items[k].name;   // three trees: say which tree
    const order = [...tp.filter(t => t.ok).map(t => t.k), ...right.filter(k => !tp.some(t => t.ok && t.k === k))];   // the last one is numbered for him
    mark(P, `Order ${x.items.map(t => t.name).join(', ')} from ${x.dir.first} to ${x.dir.last}`, !wrongs.length, tp.map(t => nm(t.k) + (t.ok ? '' : ' ✗')).join(' → '), right.map(nm).join(', '), null,
      { text: `${ask}${x.kind === 'top' ? ' The first one goes on top.' : ''}`, html: LN_pic(x, pos0, tp, nums), ln: { kind: x.kind, taps: tp.map(t => ({ w: nm(t.k), ok: t.ok })) } }, [tp.map(t => nm(t.k) + (t.ok ? '' : ' ✗')).join(' → ')]);
  };
  PARTS = [{ name: P, run: async () => {
    await each(d.probs.length, i => new Promise(async done => { await doOne(d.probs[i], i, d.probs.length); done(); }));
    partDone(firstTry(P) + '.');
  } }];
  return { intro: `${d.heading}: shortest, longest, tallest! Put them in order.` };
};

if (L_IN_DO) { const st = document.createElement('style'); st.textContent = `
  .ln-board { display:flex; flex-direction:column; align-items:flex-start; gap:14px; margin:14px auto; padding:10px 10px 10px 0; border-left:4px dashed #94A3B8; width:min(760px,94vw); }
  .ln-board.tall { flex-direction:row; align-items:flex-end; justify-content:center; gap:34px; border-left:none; border-bottom:4px solid #94A3B8; padding:10px 10px 0; }
  .ln-it { display:flex; align-items:center; gap:12px; background:transparent; border:3px solid transparent; border-radius:14px; padding:6px 10px 6px 0; cursor:pointer; touch-action:manipulation; color:inherit; font:inherit; }
  .ln-board:not(.tall) .ln-it { padding:6px 0; border-top-left-radius:0; border-bottom-left-radius:0; } .ln-board:not(.tall) .ln-n { order:2; }
  .ln-it.tall { flex-direction:column-reverse; padding:6px 8px 0; }
  .ln-it:hover { border-color:var(--line); } .ln-art svg { display:block; }
  .ln-n { display:inline-grid; place-items:center; min-width:52px; height:52px; border:3px solid #3B82F6; border-radius:10px; font:700 30px Fredoka,sans-serif; }
  .ln-n:not(:empty) { border-color:var(--good); color:var(--good); background:var(--good-bg); }
  .ln-groups { display:flex; flex-direction:column; gap:14px; align-items:center; margin:12px 0; }
  .ln-grp { display:flex; align-items:flex-end; gap:16px; padding:10px 18px; background:#fff; border:4px solid #CBD5E1; border-radius:16px; cursor:pointer; touch-action:manipulation; }
  .ln-grp.good { border-color:var(--good); box-shadow:0 0 0 5px rgba(34,197,94,.3); } .ln-grp.nope { opacity:.45; }
`; document.head.appendChild(st); }
