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
     [pets] picture Pets cols 6 // Use the picture graph.   (Dec 16: picture graph / pictograph; cols = boxes in each row, optional)
     🐱 cats = 4                            (a picture-graph row: its picture, then how many; the row's picture is repeated)
     🥁 drums = 3 ✖                         (a pictograph row: the number, then the mark drawn in each box)
     key ✖ = 1 instrument                   (the key line under a pictograph)
     [clothes] bar Donated Clothes max 10 // Use the bar graph.   (Dec 17: bar graph; max = top of the number scale, optional)
     🩳 shorts = 6 #BAE6FD                  (a bar: its picture, then how tall; a color is optional)
   Questions: the same as Read a Venn Diagram (board: question = 11 / board: q | choice | choice | answer // why / board: !say it).
   He can tap each tally mark or picture as he counts it (it turns red; Clear my taps starts over). Graded = right the first time.

   Dec 18, 2026 (the school's "2.14 Unit Checkpoint: Data Online Checkpoint" and the "Data Offline Checkpoint" sheet):
     [pets] things // Look at the animals.   (a picture of mixed-up things to count; rows 🐹 guinea pigs = 4)
     [muffins] venn Chocolate chips | Nuts  (a Venn diagram, rows like Read a Venn Diagram: Chocolate chips + Nuts = 🧁×3)
     [rooms] groups // …                     (groups to sort into: Kitchen = ☕ coffee maker, 🍞 toaster)
   New questions:
     rooms: @sort Move the items to sort them…        (tap a thing, then the group it goes in; Check when all are sorted)
     shelf: @make The top shelf has 1 book…           (a tally chart / picture graph / bar graph starts empty; + and − on each row)
     objtally: @make[school] Make a tally chart…      ([name] = a picture shown above it to count from)
     pets: Which bar graph matches? | #ga | #gb | #gc | #gc   (choices that start with # are charts, shown as pictures)
   School quiz questions (schoolQ) never show the answer; a 🎯 fix-it uses the "fix" map (practice, then the school question last). */

const CR_COL = ['#3B82F6', '#EF4444', '#16A34A', '#F59E0B'];
function CR_parseBoards(s) {
  const B = {}; let cur = null;
  L_lines(s).forEach(l => {
    const h = l.match(/^\[([^\]]+)\]\s*(tally|tchart|t-chart|picture|pictograph|bar|things|venn|groups)?\s*(.*)$/i);
    if (h) { let t = h[3] || '', cap = '', cols = 0; const w = t.indexOf('//'); if (w >= 0) { cap = t.slice(w + 2).trim(); t = t.slice(0, w).trim(); }
      const cm = t.match(/\s*\b(?:cols|max)\s+(\d+)\s*$/i); if (cm) { cols = Math.min(20, +cm[1]); t = t.slice(0, cm.index); }
      const k = (h[2] || '').toLowerCase();
      cur = { name: h[1].trim().toLowerCase(), kind: k === 'tally' ? 'tally' : /^pic/.test(k) ? 'picture' : k === 'bar' ? 'bar' : k === 'things' ? 'things' : k === 'venn' ? 'venn' : k === 'groups' ? 'groups' : 'tchart', title: t.trim(), cap, cols, rows: [] };
      if (cur.kind === 'venn') { cur.circles = cur.title.split('|').map(x => x.trim()).filter(Boolean).slice(0, 3); cur.parts = {}; cur.title = ''; }
      B[cur.name] = cur; return; }
    if (!cur) return;
    if (cur.kind === 'venn') {   // Dec 18: like Read a Venn Diagram
      const i = l.indexOf('='); if (i < 0) return;
      const ks = l.slice(0, i).split('+').map(x => cur.circles.findIndex(c => VR_key(c) === VR_key(x))).filter(k => k >= 0); if (!ks.length) return;
      const k = [...new Set(ks)].sort().join(''); cur.parts[k] = (cur.parts[k] || []).concat(...L_list(l.slice(i + 1)).map(VR_item)); return;
    }
    if (cur.kind === 'things') { const i = l.indexOf('='); if (i < 0) return; const it = VR_item(l.slice(0, i))[0]; cur.rows.push({ em: it.em, label: it.label, n: Math.min(20, parseInt(l.slice(i + 1), 10) || 0) }); return; }
    if (cur.kind === 'picture' && /^key\b/i.test(l)) { const m = l.replace(/^key\s*:?\s*/i, '').split('='); cur.key = { mk: (m[0] || '').trim(), says: (m[1] || '').trim() }; return; }
    const i = l.indexOf('='); if (i < 0) return;
    const left = l.slice(0, i).trim(), right = l.slice(i + 1).trim();
    if (cur.kind === 'picture') { const n = Math.min(14, parseInt(right, 10) || 0), it = VR_item(left)[0], mk = right.replace(/^\s*\d+\s*/, '').trim(); cur.rows.push({ em: it.em, label: it.label, n, mk: mk || it.em || '●' }); return; }
    if (cur.kind === 'bar') { const n = Math.min(20, parseInt(right, 10) || 0), it = VR_item(left)[0], cm = right.match(/#[0-9a-f]{3,6}\b/i); cur.rows.push({ em: it.em, label: it.label, n, col: cm ? cm[0] : '' }); return; }
    if (cur.kind === 'tally') { const n = Math.min(30, parseInt(right, 10) || 0); const it = VR_item(left)[0]; cur.rows.push({ em: it.em, label: it.label, n }); }
    else cur.rows.push({ head: left, items: [].concat(...L_list(right).map(VR_item)).slice(0, 12) });
  });
  return B;
}
/* Dec 18: @sort / @make questions; # choices are charts (anything else: like Read a Venn Diagram) */
function CR_parseProbs(s) {
  return L_lines(s).map(l => {
    const m = l.match(/^([A-Za-z0-9_-]+)\s*:\s*@(sort|make)\s*(?:\[([^\]]+)\])?\s*(.*)$/i);
    if (!m) { const p = VR_parseProbs(l)[0]; if (p && p.kind === 'pick' && p.choices.every(c => c.startsWith('#'))) { p.pics = true; p.choices = p.choices.map(c => c.slice(1).trim().toLowerCase()); p.answer = p.answer.replace(/^#/, '').trim().toLowerCase(); } return p || null; }
    let q = m[4], why = ''; const w = q.indexOf('//'); if (w >= 0) { why = q.slice(w + 2).trim(); q = q.slice(0, w).trim(); }
    return { board: m[1].toLowerCase(), kind: m[2].toLowerCase(), q, why, ...(m[3] ? { src: m[3].trim().toLowerCase() } : {}) };
  }).filter(Boolean);
}
const CR_rowName = r => r.head || [r.em, r.label].filter(Boolean).join(' ');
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
  if (b.kind === 'venn') return VR_svg(b, opts);   // Dec 18
  if (b.kind === 'things') {   // Dec 18: a picture of mixed-up things to count (the same spots every time)
    const all = []; b.rows.forEach(r => { for (let j = 0; j < r.n; j++) all.push(r); });
    let h = [...b.name].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 17); const rnd = () => (h = (h * 1103515245 + 12345) >>> 0) / 4294967296;
    const N = all.length, C = Math.max(3, Math.ceil(Math.sqrt(N * 1.7))), R = Math.ceil(N / C) + (N > 6 ? 1 : 0), CW = 84, RH = 80, W = C * CW + 16, H = R * RH + 16;
    const cells = Array.from({ length: C * R }, (_, j) => j).map(j => [j, rnd()]).sort((a, b2) => a[1] - b2[1]).map(a => a[0]).slice(0, N);
    const items = all.map(r => [r, rnd()]).sort((a, b2) => a[1] - b2[1]).map(a => a[0]);
    let g = `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="14" fill="#fff" stroke="#CBD5E1" stroke-width="2"/>`;
    items.forEach((r, k) => {
      const c = cells[k], x = 8 + (c % C) * CW + CW / 2 + (rnd() - 0.5) * 22, y = 8 + Math.floor(c / C) * RH + RH / 2 + (rnd() - 0.5) * 16, rot = Math.round((rnd() - 0.5) * 50);
      g += `<g class="vr-it" data-i="${k}"${tap ? ' style="cursor:pointer"' : ''}><circle class="vr-ring" cx="${x}" cy="${y}" r="31" fill="${tap ? 'rgba(0,0,0,0)' : 'none'}" stroke="none"/>${r.em ? `<text x="${x}" y="${y + 14}" text-anchor="middle" font-size="40" transform="rotate(${rot} ${x} ${y})">${L_esc(r.em)}</text>` : `<text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="16" fill="#1F2937">${L_esc(r.label)}</text>`}</g>`;
    });
    return `<svg class="cr-svg" viewBox="0 0 ${W} ${H}" style="width:${Math.min(opts.w || 460, W)}px;max-width:94vw;height:auto;display:block;margin:0 auto" role="img" aria-label="A picture of ${L_esc(b.rows.map(r => r.label || r.em).join(', '))}">${g}</svg>`;
  }
  if (b.kind === 'groups') {   // Dec 18: the boxes to sort into (printed sheet; on screen it's buttons)
    const CW = 170, W = b.rows.length * CW + 8, H = 150;
    let g = ''; b.rows.forEach((c, i) => { const x = 4 + i * CW; g += `<rect x="${x + 4}" y="4" width="${CW - 8}" height="${H - 8}" rx="10" fill="#fff" stroke="${ink}" stroke-width="2" stroke-dasharray="7 5"/><text x="${x + CW / 2}" y="34" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="22" fill="${ink}">${L_esc(c.head)}</text>`; });
    return `<svg class="cr-svg" viewBox="0 0 ${W} ${H}" style="width:${Math.min(opts.w || 520, W)}px;max-width:94vw;height:auto;display:block;margin:0 auto">${g}</svg>`;
  }
  if (b.kind === 'picture') {
    const nc = Math.max(b.cols || 0, ...b.rows.map(r => r.n), 3), CW = 64, LW = 92, RH = 74, TH = b.title ? 54 : 0, W = LW + nc * CW + 4, KH = b.key ? 46 : 0, H = TH + b.rows.length * RH + 4 + KH;
    let g = '', k = 0;
    if (b.title) g += `<rect x="2" y="2" width="${W - 4}" height="${TH}" fill="${opts.print ? '#fff' : '#DCFCE7'}" stroke="${ink}" stroke-width="2.5"/><text x="${W / 2}" y="${TH / 2 + 11}" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="28" fill="${ink}">${L_esc(b.title)}</text>`;
    b.rows.forEach((r, i) => {
      const y = 2 + TH + i * RH, ym = y + RH / 2;
      g += `<rect x="2" y="${y}" width="${LW}" height="${RH}" fill="${opts.print ? '#fff' : '#F0FDF4'}" stroke="${ink}" stroke-width="2.5"/>`;
      g += `<text x="${2 + LW / 2}" y="${ym + (r.em && r.label ? 2 : r.em ? 14 : 6)}" text-anchor="middle" font-size="${r.em ? 38 : 16}" ${r.em ? '' : 'font-family="Andika, sans-serif" font-weight="700" fill="#1F2937"'}>${L_esc(r.em || r.label)}</text>${r.em && r.label ? `<text x="${2 + LW / 2}" y="${ym + 28}" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="12" fill="#475569">${L_esc(r.label)}</text>` : ''}`;
      for (let c = 0; c < nc; c++) {
        const x = 2 + LW + c * CW, cx = x + CW / 2;
        g += `<rect x="${x}" y="${y}" width="${CW}" height="${RH}" fill="#fff" stroke="${ink}" stroke-width="2"/>`;
        if (c < r.n) { const xm = /^[✖✕×x❌]$/i.test(r.mk); g += `<g class="vr-it" data-i="${k++}"${tap ? ' style="cursor:pointer"' : ''}><circle class="vr-ring" cx="${cx}" cy="${ym}" r="28" fill="${tap ? 'rgba(0,0,0,0)' : 'none'}" stroke="none"/>${xm ? `<path d="M${cx - 17} ${ym - 17}L${cx + 17} ${ym + 17}M${cx + 17} ${ym - 17}L${cx - 17} ${ym + 17}" stroke="#1E3A8A" stroke-width="8" stroke-linecap="round"/>` : `<text x="${cx}" y="${ym + 13}" text-anchor="middle" font-size="36">${L_esc(r.mk)}</text>`}</g>`; }
      }
    });
    if (b.key) { const ky = TH + b.rows.length * RH + 4 + KH / 2, xm = /^[✖✕×x❌]$/i.test(b.key.mk), kx = W - 250;
      g += `<text x="${kx}" y="${ky + 8}" text-anchor="end" font-family="Andika, sans-serif" font-weight="700" font-size="22" fill="${opts.print ? ink : '#1F2937'}">Key: Each</text>${xm ? `<path d="M${kx + 8} ${ky - 13}L${kx + 34} ${ky + 13}M${kx + 34} ${ky - 13}L${kx + 8} ${ky + 13}" stroke="#1E3A8A" stroke-width="7" stroke-linecap="round"/>` : `<text x="${kx + 21}" y="${ky + 10}" text-anchor="middle" font-size="28">${L_esc(b.key.mk)}</text>`}<text x="${kx + 44}" y="${ky + 8}" font-family="Andika, sans-serif" font-weight="700" font-size="22" fill="#1F2937">= ${L_esc(b.key.says)}</text>`;
      g = `<rect x="2" y="${TH + b.rows.length * RH + 2}" width="${W - 4}" height="${KH}" fill="#fff"/>` + g; }
    return `<svg class="cr-svg" viewBox="0 0 ${W} ${H}" style="width:${Math.min(opts.w || 560, W)}px;max-width:94vw;height:auto;display:block;margin:0 auto" role="img" aria-label="Picture graph${b.title ? ': ' + L_esc(b.title) : ''}">${g}</svg>`;
  }
  if (b.kind === 'bar') {   // Dec 17: a bar graph like the Stride sheets: number scale on the left, one column per bar, a picture under each
    const BC = ['#BAE6FD', '#D9F99D', '#FBCFE8', '#FDE68A', '#DDD6FE', '#99F6E4'];
    const top = Math.max(b.cols || 0, ...b.rows.map(r => r.n), 5), CW = 96, CH = 34, AX = 44, TH = b.title ? 46 : 14, PH = 70, W = AX + b.rows.length * CW + 6, H = TH + top * CH + PH + 6;
    const y0 = TH + top * CH + 2;   // the line at 0
    let g = '', k = 0;
    if (b.title) g += `<rect x="${AX}" y="2" width="${b.rows.length * CW}" height="${TH}" fill="${opts.print ? '#fff' : '#ECFDF5'}" stroke="${ink}" stroke-width="2.5"/><text x="${AX + b.rows.length * CW / 2}" y="${TH / 2 + 10}" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="${Math.min(26, Math.floor(b.rows.length * CW / (b.title.length * 0.6)))}" fill="${ink}">${L_esc(b.title)}</text>`;
    b.rows.forEach((r, i) => {
      const x = AX + i * CW, col = r.col || BC[i % BC.length];
      for (let v = 0; v < top; v++) {
        const y = y0 - (v + 1) * CH, on = v < r.n;
        g += on ? `<g class="vr-it cr-bar" data-i="${k++}"${tap ? ' style="cursor:pointer"' : ''}><rect class="cr-blk" x="${x}" y="${y}" width="${CW}" height="${CH}" fill="${col}" stroke="${ink}" stroke-width="1.6"/></g>` : `<rect x="${x}" y="${y}" width="${CW}" height="${CH}" fill="#fff" stroke="${ink}" stroke-width="1.6"/>`;
      }
      g += `<rect x="${x}" y="${y0}" width="${CW}" height="${PH}" fill="#fff" stroke="${ink}" stroke-width="2"/><text x="${x + CW / 2}" y="${y0 + (r.em && r.label ? 40 : 48)}" text-anchor="middle" font-size="${r.em ? 40 : 18}" ${r.em ? '' : 'font-family="Andika, sans-serif" font-weight="700" fill="#1F2937"'}>${L_esc(r.em || r.label)}</text>${r.em && r.label ? `<text x="${x + CW / 2}" y="${y0 + 62}" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="13" fill="#475569">${L_esc(r.label)}</text>` : ''}`;
    });
    g += `<rect x="${AX}" y="${TH + 2}" width="${b.rows.length * CW}" height="${top * CH + PH}" fill="none" stroke="${ink}" stroke-width="2.5"/>`;
    for (let v = 0; v <= top; v++) g += `<text x="${AX - 10}" y="${y0 - v * CH + 8}" text-anchor="end" font-family="Georgia, serif" font-size="22" fill="${opts.print ? ink : '#1F2937'}">${v}</text>`;
    return `<svg class="cr-svg" viewBox="-4 0 ${W + 4} ${H}" style="width:${Math.min(opts.w || 420, W)}px;max-width:94vw;height:auto;display:block;margin:0 auto" role="img" aria-label="Bar graph${b.title ? ': ' + L_esc(b.title) : ''}">${g}</svg>`;
  }
  if (b.kind === 'tally') {
    const maxN = Math.max(5, b.cols || 0, ...b.rows.map(r => r.n)), tw = Math.ceil(maxN / 5) * 66 + 20, W = 130 + tw, RH = 86, TH = b.title ? 58 : 0, H = TH + b.rows.length * RH + 4;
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
    help: 'Answer questions about a tally chart, a T-chart, a picture graph / pictograph or a bar graph: how many in all, which has the most, how many more or fewer. A tally with a line across is 5. On screen he can tap each tally mark or picture as he counts it, then types the number or taps the answer. Make-up-your-own questions are said out loud (recorded).',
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
        ].join('\n') }) },
      '2026-12-16': { note: 'Same picture graph and 3 questions as the school sheet “Data Questions (C): Read Picture Graphs and Pictographs”: the Plants graph (7 flowers, 2 trees, 10 boxes in a row). 9 plants in all; 5 more flowers than trees. Question 3 (make up your own question) is said out loud and recorded for you. The pictures are emoji, not the sheet’s drawings.', set: () => ({ heading: 'Read Picture Graphs and Pictographs', inst: 'Use the picture graph to answer each question.',
        boards: [
          '[plants] picture Plants cols 10 // Use the picture graph of plants in a garden.',
          '🌸 flowers = 7',
          '🌳 trees = 2'
        ].join('\n'),
        probs: [
          'plants: How many plants are in the garden? = 9 // Count all the pictures: 7 flowers + 2 trees = 9 plants.',
          'plants: How many more flowers than trees are in the garden? = 5 // Flowers: 7. Trees: 2. 7 − 2 = 5 more.',
          'plants: !Make up your own question about this picture graph. Say it aloud.'
        ].join('\n') }) },
      '2026-12-18': { note: 'The school’s “Data Offline Checkpoint” (3 questions, 15 points, for you to score and send to the teacher), on screen. 1: the fruit picture (4 oranges, 6 limes, 3 lemons): he fills in the Fruits pictograph with triangles (+ and − on each row). 2: the Farm Animals tally chart (4 cows, 8 chickens, 6 pigs): he makes the bar graph. 3: Kiki’s buttons T-chart (7 circles, 3 squares, 5 triangles): how many triangles (5) and how many more circles than squares (4). It’s a checkpoint, so a miss shows no answer. Limes are 🍈 (there is no lime emoji); the printed copy is ours, not the school’s page.', set: () => ({ heading: 'Data Offline Checkpoint', inst: 'Solve the problems.',
        schoolQ: 'Draw triangles to complete the pictograph.\nThis tally chart shows how many cows, chickens, and pigs are on a farm. Use the tally chart to make a bar graph.\nHow many buttons are triangles?\nHow many more buttons are circles than squares?',
        boards: [
          '[fruitpic] things // Look at the fruit.',
          '🍊 oranges = 4',
          '🍈 limes = 6',
          '🍋 lemons = 3',
          '[fruits] picture Fruits cols 10',
          '🍊 oranges = 4 ▲',
          '🍈 limes = 6 ▲',
          '🍋 lemons = 3 ▲',
          'key ▲ = 1 fruit',
          '[farmtally] tally Farm Animals // This tally chart shows how many cows, chickens, and pigs are on a farm.',
          '🐄 cows = 4',
          '🐔 chickens = 8',
          '🐖 pigs = 6',
          '[farmbar] bar Animals on a Farm max 10',
          '🐄 cows = 4 #FDE68A',
          '🐔 chickens = 8 #FBCFE8',
          '🐖 pigs = 6 #BAE6FD',
          '[buttons] tchart // This T-chart shows how many circle, square, and triangle buttons that Kiki has.',
          'Circle = 🟢×7',
          'Square = 🟦×3',
          'Triangle = 🔺×5'
        ].join('\n'),
        probs: [
          'fruits: @make[fruitpic] Draw triangles to complete the pictograph. // Count each kind of fruit in the picture. Put one triangle in its row for each one: oranges 4, limes 6, lemons 3.',
          'farmbar: @make[farmtally] This tally chart shows how many cows, chickens, and pigs are on a farm. Use the tally chart to make a bar graph. // Count the tally marks in each row (a tally with a line across is 5). Make each bar that tall: cows 4, chickens 8, pigs 6.',
          'buttons: How many buttons are triangles? = 5',
          'buttons: How many more buttons are circles than squares? = 4'
        ].join('\n') }) },
      '2026-12-17': { note: 'Same two bar graphs and 8 questions as the school sheet “Data Questions (D): Read Bar Graphs”. Page 1: Donated Clothes (6 shorts, 4 shirts): 6 shorts, 2 more shorts than shirts, 10 in all. Page 2: Favorite Weather (sun 10, rain 8, snow 1): snow is liked by the fewest, 8 like rain, 9 like rain or snow. Questions 4 and 8 (make up your own question) are said out loud and recorded for you. The pictures are emoji, not the sheet’s drawings.', set: () => ({ heading: 'Read Bar Graphs', inst: 'Use the bar graph to answer each question.',
        boards: [
          '[clothes] bar Donated Clothes max 10 // Use this bar graph of clothes that James donates.',
          '🩳 shorts = 6 #BAE6FD',
          '👕 shirts = 4 #CFE8C4',
          '[weather] bar Favorite Weather max 10 // Use this bar graph of favorite weather.',
          '☀️ sun = 10 #FCE7B2',
          '🌧️ rain = 8 #BAE6FD',
          '❄️ snow = 1 #DDD6FE'
        ].join('\n'),
        probs: [
          'clothes: How many shorts does James donate? = 6 // The top of the shorts bar lines up with 6.',
          'clothes: How many more shorts than shirts does James donate? = 2 // Shorts: 6. Shirts: 4. 6 − 4 = 2 more.',
          'clothes: How many clothing items does James donate in all? = 10 // In all means put them together. Shorts 6 + shirts 4 = 10.',
          'clothes: !Make up your own question about this bar graph. Say it aloud.',
          'weather: Which type of weather do the fewest people like? | ☀️ sun | 🌧️ rain | ❄️ snow | ❄️ snow // Fewest means the smallest number. Snow has the shortest bar: only 1 person.',
          'weather: How many people like rain? = 8 // The top of the rain bar lines up with 8.',
          'weather: How many people like rain or snow? = 9 // Rain 8 + snow 1 = 9.',
          'weather: !Make up your own question about this bar graph. Say it aloud.'
        ].join('\n') }) }
    },
    own: () => ({ heading: 'Read a Chart', inst: 'Use the chart to answer each question.', boards: '[pets] tally Pets // This tally chart shows the pets in a class.\n🐶 dogs = 4\n🐱 cats = 7\n🐟 fish = 2', probs: 'pets: How many cats are there? = 7\npets: Which pet is there the most of? | 🐶 dogs | 🐱 cats | 🐟 fish | 🐱 cats\npets: How many more dogs than fish are there? = 2\npets: !Make up your own question about this tally chart. Say it out loud.' }),
    fields: () => [
      { k: 'heading', label: 'Title', type: 'text', help: 'Put “Quiz” in the title to make it a quiz on his day (after the worksheets).' },
      { k: 'inst', label: 'What to do', type: 'text' },
      { k: 'boards', label: 'Charts', type: 'area', rows: 8, help: 'Tally chart: a line [name] tally Title // what it shows, then one row per line: 🍓 strawberries = 5. T-chart: [name] tchart // what it shows, then one column per line: Animals = 📘×6 or Cold = 🥤 iced tea, 🧃 juice. Picture graph: [name] picture Pets cols 6 // what it shows, then rows like 🐱 cats = 4; pictograph rows like 🥁 drums = 3 ✖ and a line key ✖ = 1 instrument. Bar graph: [name] bar Title max 10 // what it shows, then one bar per line: 🩳 shorts = 6 (add a color like #BAE6FD if you want).' },
      { k: 'probs', label: 'Questions', type: 'area', rows: 7, help: 'One per line, starting with the chart’s name. pets: How many cats? = 7 (types the number). pets: Which? | choice | choice | answer (taps one). pets: !Make up your own question. (says it, recorded). Add // and why (said after a wrong answer).' }
    ],
    acts: () => [],
    title: c => (c.heading || '').trim() || 'Read a Chart',
    data: c => ({ heading: LT.chartread.title(c), inst: (c.inst || '').trim(), boards: CR_parseBoards(c.boards), probs: CR_parseProbs(c.probs), schoolQ: L_lines(c.schoolQ || '') }),
    check: d => !Object.keys(d.boards).length ? 'Type a chart: a line like [pets] tally Pets, then its rows.' : !d.probs.length ? 'Type a question, like “pets: How many cats are there? = 7”.' : (d.probs.find(p => !d.boards[p.board]) ? `There’s no chart named “${d.probs.find(p => !d.boards[p.board]).board}”.` : d.probs.find(p => (p.src && !d.boards[p.src]) || (p.pics && p.choices.some(c => !d.boards[c]))) ? 'A question uses a chart name that isn’t in the Charts box.' : d.probs.find(p => p.kind === 'sort' && d.boards[p.board].kind !== 'groups') ? '@sort needs a groups chart.' : d.probs.find(p => p.kind === 'make' && !['tally', 'picture', 'bar'].includes(d.boards[p.board].kind)) ? '@make needs a tally chart, picture graph or bar graph.' : '')
  }
});
L_IDS.push('chartread');
L_CLASS_OF.chartread = 'math';

LT.chartread.print = (d, exact) => {
  const groups = []; d.probs.forEach((p, i) => { const g = groups.at(-1); if (g && g.board === p.board && !['sort', 'make'].includes(p.kind) && !['sort', 'make'].includes(g.qs[0][1].kind) && !p.pics) g.qs.push([i, p]); else groups.push({ board: p.board, qs: [[i, p]] }); });
  const cap = b => b && b.cap ? `<div style="padding:2px 24px;font:700 19px Andika,sans-serif;color:#2563EB">${L_esc(b.cap)}</div>` : '';
  const pw = b => !b ? 330 : b.kind === 'picture' ? 520 : b.kind === 'bar' ? 300 : b.kind === 'venn' ? 420 : b.kind === 'things' ? 400 : 330;
  const Q = (i, p, extra = '') => `<div style="font:600 20px Andika,sans-serif;padding:6px 24px"><b style="color:#2563EB">${i + 1}.</b> ${L_esc(p.q)}${extra}</div>`;
  return L_sheetOf(nameDate() + title(d.heading, d.inst || 'Use the chart.', star('#3B82F6'), star('#EF4444'))
    + groups.map(g => { const b = d.boards[g.board], [i0, p0] = g.qs[0];
      if (p0.kind === 'sort') { const its = b.rows.flatMap(r => r.items).map(it => [it, (CR_rowName(it).length * 7) % 11]).sort((a, z) => a[1] - z[1]).map(a => a[0]);   // Dec 18
        return Q(i0, p0) + `<div style="padding:4px 20px">${CR_svg(b, { print: true, w: 520 })}</div><div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;padding:4px 20px 12px">${its.map(it => `<span style="border:2px dashed #94A3B8;border-radius:10px;padding:4px 12px;font:600 18px Andika,sans-serif">${L_esc(CR_rowName(it))}</span>`).join('')}</div>`; }
      if (p0.kind === 'make') { const src = p0.src && d.boards[p0.src], empty = { ...b, cols: Math.max(b.cols || 0, ...b.rows.map(r => r.n)), rows: b.rows.map(r => ({ ...r, n: 0 })) };
        return Q(i0, p0) + (src ? cap(src) + `<div style="padding:4px 20px">${CR_svg(src, { print: true, w: pw(src) })}</div>` : '') + `<div style="padding:4px 20px 12px">${CR_svg(empty, { print: true, w: pw(b) })}</div>`; }
      if (p0.pics) return cap(b) + `<div style="padding:4px 20px">${CR_svg(b, { print: true, w: pw(b) })}</div>` + Q(i0, p0) + `<div style="display:flex;gap:14px;justify-content:center;padding:4px 20px 12px">${p0.choices.map((c, k) => `<div style="text-align:center;font:700 18px Andika,sans-serif">○ ${k + 1}${CR_svg(d.boards[c], { print: true, w: 180 })}</div>`).join('')}</div>`;
      return `${cap(b)}<div style="padding:4px 20px">${CR_svg(b, { print: true, w: pw(b) })}</div><div style="display:flex;flex-direction:column;gap:14px;padding:6px 0 12px">${g.qs.map(([i, p]) => Q(i, p, p.kind === 'num' ? ' <span style="display:inline-block;width:70px;border-bottom:2px solid #2563EB"></span>' : p.kind === 'pick' ? `<div style="margin:6px 0 0 26px;display:flex;gap:28px">${p.choices.map(c => `<span>○ ${L_esc(c)}</span>`).join('')}</div>` : '')).join('')}</div>`; }).join(''), exact, { gap: 10 });
};

LT.chartread.run = () => {
  const d = SD, P = /quiz|checkpoint/i.test(d.heading) ? 'Quiz' : 'Read a Chart', run = Date.now().toString(36);
  const isSchool = q => typeof L_isSchoolQ === 'function' && L_isSchoolQ(q);
  const NR = () => SD.fixOf ? L_FIXMISS : L_NOREVEAL;
  const capOf = b => b && b.cap ? `<div class="cr-cap">${L_esc(b.cap)}</div>` : '';
  const wOf = b => !b ? 420 : b.kind === 'tally' ? 430 : b.kind === 'picture' ? 600 : b.kind === 'bar' ? 400 : b.kind === 'venn' ? 520 : b.kind === 'things' ? 460 : 420;
  /* Dec 18: @sort. Tap a thing, then the box it goes in. Check when everything is sorted. Wrong ones go back (school: one check, no answer). */
  const doSort = async (x, i, n, b, sch) => {
    const items = L_shuf(b.rows.flatMap((r, g) => r.items.map(it => ({ ...it, g })))), at = items.map(() => -1), tries = []; let sel = -1;
    app.innerHTML = L_exactTag() + head(L_esc(x.q)) + L_count(i, n, 'Question') + `<div class="row" style="justify-content:center"><button class="btn" id="hearQ">${SPK}Hear the question</button></div><div id="crG" class="cr-groups"></div><div class="message" id="msg">Tap a picture, then tap the box it goes in.</div><div id="crT" class="cr-tray"></div><div id="io"><div class="row acts"><button class="btn big primary" id="crChk" disabled>Check ✓</button></div></div>`;
    const sq = () => say(x.q, 0.9); $('hearQ').onclick = sq; sq();
    const btn = (it, k) => `<button class="cr-thing${sel === k ? ' sel' : ''}" data-k="${k}">${it.em ? `<span>${L_esc(it.em)}</span>` : ''}${L_esc(it.label)}</button>`;
    const draw = () => {
      $('crG').innerHTML = b.rows.map((r, g) => `<div class="cr-grp${sel >= 0 ? ' ready' : ''}" data-g="${g}"><div class="cr-gh"><span class="s-chsnd" data-hs="${g}">🔊</span>${L_esc(r.head)}</div><div class="cr-gin">${items.map((it, k) => at[k] === g ? btn(it, k) : '').join('')}</div></div>`).join('');
      $('crT').innerHTML = items.map((it, k) => at[k] < 0 ? btn(it, k) : '').join('') || '<span style="opacity:.7">All sorted! Tap Check.</span>';
      $('crChk').disabled = at.some(v => v < 0);
    };
    draw();
    let done = false;
    app.onclick = e => {
      if (done) return;
      const hs = e.target.closest('[data-hs]'); if (hs) { e.stopPropagation(); say(b.rows[+hs.dataset.hs].head, 0.9); return; }
      const t = e.target.closest('.cr-thing'), g0 = e.target.closest('.cr-grp');
      if (g0 && sel >= 0 && (!t || +t.dataset.k !== sel)) { at[sel] = +g0.dataset.g; sel = -1; draw(); return; }   // a thing is picked: a tap anywhere in a box puts it there
      if (t) { const k = +t.dataset.k; if (at[k] >= 0) at[k] = -1; sel = sel === k ? -1 : k; say(items[k].label || '', 0.95); draw(); return; }
      const gb = e.target.closest('.cr-grp'); if (gb && sel >= 0) { at[sel] = +gb.dataset.g; sel = -1; draw(); }
    };
    let ok = false;
    for (;;) {
      await new Promise(r => { $('crChk').onclick = r; });
      const wrong = items.map((it, k) => at[k] !== it.g ? k : -1).filter(k => k >= 0);
      tries.push(items.map((it, k) => `${CR_rowName(it)} → ${b.rows[at[k]].head}`).join('; '));
      if (!wrong.length) { ok = tries.length === 1; done = true; draw(); setMsg(ok ? 'Yes! Everything is in the right place! ⭐' : 'Yes! You sorted them all!', 'good'); fb('Yes!', 1); if (ok) confetti(); await nextUp(1500); break; }
      if (sch) { done = true; $('crChk').disabled = true; const m = SD.fixOf ? L_FIXMISS : L_NOREVEAL; setMsg(m, 'try'); fb(m, 0.95); await nextUp(2000); break; }
      wrong.forEach(k => { at[k] = -1; }); sel = -1; draw(); shakeEl($('crT'));
      const m = `${wrong.length === 1 ? 'One is' : wrong.length + ' are'} not in the right box yet. ${x.why ? x.why + ' ' : ''}Try ${wrong.length === 1 ? 'it' : 'those'} again!`; setMsg(m, 'try'); fb(m, 0.92);
    }
    app.onclick = null;
    const ans = b.rows.map(r => `${r.head}: ${r.items.map(CR_rowName).join(', ')}`).join(' · ');
    mark(P, x.q, ok, tries[0], ans, null, { ...(!ok && sch ? { noReveal: true, ...(SD.fixOf ? { flag: true } : {}) } : {}), text: x.q, why: x.why }, tries);
  };
  /* Dec 18: @make. The chart starts empty; + and − on each row (a picture to count from can be shown above it). */
  const doMake = async (x, i, n, b, sch) => {
    const src = x.src && d.boards[x.src], tgt = b.rows.map(r => r.n), cnt = b.rows.map(() => 0), tries = [], top = Math.max(b.cols || 0, ...tgt, b.kind === 'tally' ? 6 : 5);
    const shown = () => ({ ...b, cols: top, rows: b.rows.map((r, k) => ({ ...r, n: cnt[k] })) });
    const what = b.kind === 'tally' ? 'tally marks' : b.kind === 'bar' ? 'boxes' : 'pictures';
    app.innerHTML = L_exactTag() + head(L_esc(x.q)) + L_count(i, n, 'Question') + capOf(b) + (src ? `${capOf(src)}<div id="crS" class="cr-src">${CR_svg(src, { tap: true, w: wOf(src) - 60 })}</div>` : '')
      + `<div class="row" style="justify-content:center;gap:10px"><button class="btn" id="hearQ">${SPK}Hear the question</button>${src ? '<button class="btn" id="crClear">↺ Clear my taps</button>' : ''}</div>`
      + `<div class="cr-make"><div id="crD"></div><div id="crM" class="cr-mrows"></div></div><div class="message" id="msg">${src ? 'Count each kind in the picture (tap them!). Then ' : ''}Use + and − to put the right number of ${what} in each row.</div><div id="io"><div class="row acts"><button class="btn big primary" id="crChk">Check ✓</button></div></div>`;
    const sq = () => say(x.q, 0.9); $('hearQ').onclick = sq; sq();
    if (src) { $('crS').onclick = e => { const g = e.target.closest('.vr-it, .cr-it'); if (g) g.classList.toggle('on'); }; $('crClear').onclick = () => app.querySelectorAll('#crS .on').forEach(g => g.classList.remove('on')); }
    const draw = (bad = []) => {
      $('crD').innerHTML = CR_svg(shown(), { w: b.kind === 'bar' ? 330 : b.kind === 'picture' ? 520 : 400 });
      $('crM').innerHTML = b.rows.map((r, k) => `<div class="cr-mrow${bad.includes(k) ? ' bad' : ''}"><span class="cr-mlab">${L_esc(CR_rowName(r))}</span><button class="cr-pm" data-k="${k}" data-d="-1" aria-label="one less">−</button><b>${cnt[k]}</b><button class="cr-pm" data-k="${k}" data-d="1" aria-label="one more">+</button></div>`).join('');
    };
    draw();
    let live = true;
    $('crM').onclick = e => { const p = e.target.closest('.cr-pm'); if (!p || !live) return; const k = +p.dataset.k; cnt[k] = Math.max(0, Math.min(top, cnt[k] + +p.dataset.d)); draw(); };
    let ok = false;
    for (;;) {
      await new Promise(r => { $('crChk').onclick = r; });
      tries.push(b.rows.map((r, k) => `${CR_rowName(r)} ${cnt[k]}`).join(', '));
      const bad = tgt.map((t, k) => cnt[k] !== t ? k : -1).filter(k => k >= 0);
      if (!bad.length) { ok = tries.length === 1; live = false; setMsg(ok ? 'Yes! Your chart is just right! ⭐' : 'Yes! Your chart is right now!', 'good'); fb('Yes! Your chart is right!', 1); if (ok) confetti(); await nextUp(1600); break; }
      if (sch) { live = false; $('crChk').disabled = true; const m = SD.fixOf ? L_FIXMISS : L_NOREVEAL; setMsg(m, 'try'); fb(m, 0.95); await nextUp(2000); break; }
      draw(bad); shakeEl($('crM'));
      const r0 = b.rows[bad[0]], m = `Look again at the ${CR_rowName(r0).replace(/^[^A-Za-z]+/, '') || 'row'} row${bad.length > 1 ? ' and the others with a red line' : ''}. ${tries.length >= 2 && x.why ? x.why + ' ' : 'Count again! '}`;
      setMsg(m, 'try'); fb(m, 0.92);
    }
    const ans = b.rows.map(r => `${CR_rowName(r)} ${r.n}`).join(', ');
    mark(P, x.q, ok, tries[0], ans, null, { ...(!ok && sch ? { noReveal: true, ...(SD.fixOf ? { flag: true } : {}) } : {}), text: x.q, why: x.why, html: CR_svg(shown(), { w: 260 }) }, tries);
  };
  const doOne = async (x, i, n) => {
    window.L_CUR_I = i;
    const b = d.boards[x.board], sch = x.kind !== 'say' && isSchool(x.q), tally = b && b.kind === 'tally', picg = b && b.kind === 'picture', bar = b && b.kind === 'bar';
    if (x.kind === 'sort') return doSort(x, i, n, b, sch);
    if (x.kind === 'make') return doMake(x, i, n, b, sch);
    app.innerHTML = L_exactTag() + head(L_esc(x.q)) + L_count(i, n, 'Question') + (b && b.cap ? `<div class="cr-cap">${L_esc(b.cap)}</div>` : '') + `<div id="crD">${CR_svg(b, { tap: true, w: x.pics ? 300 : wOf(b) })}</div>`
      + `<div class="row" style="justify-content:center;gap:10px"><button class="btn" id="hearQ">${SPK}Hear the question</button>${x.kind !== 'say' ? '<button class="btn" id="crClear">↺ Clear my taps</button>' : ''}</div><div class="message" id="msg">${x.kind === 'say' ? '' : bar ? 'Find the top of the bar, then look across to the number. You can tap each box to count it!' : tally ? 'Tap each tally mark as you count it. A line across is 5!' : picg && b.key ? 'Tap each mark as you count it. Each one is 1!' : 'Tap each picture as you count it.'}</div><div id="lsSay"></div><div id="io"></div>`;
    const sq = () => say((b && b.cap && i === d.probs.findIndex(p => p.board === x.board) ? b.cap + ' ' : '') + x.q + (x.kind === 'pick' && !x.pics ? ' ' + x.choices.map(c => c.replace(/^[^A-Za-z0-9]+/, '')).join(', or ') : ''), 0.9); $('hearQ').onclick = sq; sq();
    let taps = 0;
    $('crD').onclick = e => { const g = e.target.closest('.cr-it, .vr-it'); if (!g || x.kind === 'say') return; g.classList.toggle('on'); taps++; };
    if ($('crClear')) $('crClear').onclick = () => app.querySelectorAll('#crD .on').forEach(g => g.classList.remove('on'));
    const pic = CR_svg(b, { w: picg ? 340 : bar ? 240 : 280 });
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
    const ch = x.pics ? x.choices.slice() : L_shuf(x.choices), picks = []; let nr = false;   // Dec 18: chart choices stay in the school's order (1st, 2nd, 3rd graph)
    $('io').innerHTML = x.pics ? `<div class="cr-pics" id="ch">${ch.map((c, j) => `<button data-c="${j}"><b>${j + 1}</b>${CR_svg(d.boards[c], { w: 165 })}</button>`).join('')}</div>`
      : `<div class="ls-choices${ch.length <= 3 ? ' row2' : ''}" id="ch">${ch.map((c, j) => `<button data-c="${j}"><span class="s-chsnd" data-s="${j}" title="Hear it">🔊</span>${L_esc(c)}</button>`).join('')}</div>`;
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
    const nm = c => x.pics ? `graph ${x.choices.indexOf(c) + 1}` : c;
    mark(P, x.q, picks.length === 1 && picks[0] === x.answer, picks.map(c => nm(c) + (c === x.answer ? '' : ' ✗')).join(' → '), nm(x.answer), null, { ...(nr ? { noReveal: true, ...(SD.fixOf ? { flag: true } : {}) } : {}), text: x.q, why: x.why, html: pic, choices: x.pics ? x.choices.map(nm) : x.choices, taps }, picks.map(nm));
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
  #crD .cr-bar.on .cr-blk { stroke:#E11D48; stroke-width:4; filter:brightness(.88); }
  .cr-cap { text-align:center; font:700 19px Andika, sans-serif; color:#FDE68A; margin:2px 12px 4px; }
  #crS { width:fit-content; max-width:96vw; margin:4px auto; background:#fff; border-radius:18px; padding:6px; touch-action:manipulation; }
  #crS .vr-it.on .vr-ring { stroke:#E11D48; stroke-width:4; fill:rgba(225,29,72,.10); }
  .cr-make { display:flex; flex-wrap:wrap; gap:12px; justify-content:center; align-items:center; }
  .cr-make #crD { margin:0; }
  .cr-mrows { display:flex; flex-direction:column; gap:8px; }
  .cr-mrow { display:flex; align-items:center; gap:10px; background:var(--surface-2); border:3px solid var(--line); border-radius:16px; padding:6px 10px; font:700 20px Fredoka, sans-serif; }
  .cr-mrow.bad { border-color:#F87171; }
  .cr-mrow b { min-width:34px; text-align:center; font-size:28px; }
  .cr-mlab { min-width:130px; }
  .cr-pm { width:56px; height:56px; border-radius:14px; border:3px solid var(--line); background:#0F172A; color:var(--ink); font:700 32px Fredoka, sans-serif; cursor:pointer; touch-action:manipulation; }
  .cr-groups { display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin:6px auto; }
  .cr-grp { flex:1 1 200px; max-width:300px; min-height:150px; border:3px dashed #64748B; border-radius:18px; background:var(--surface-2); padding:6px; cursor:pointer; touch-action:manipulation; }
  .cr-grp.ready { border-color:#FACC15; }
  .cr-gh { font:700 24px Fredoka, sans-serif; text-align:center; display:flex; align-items:center; justify-content:center; gap:6px; }
  .cr-gin { display:flex; flex-wrap:wrap; gap:6px; justify-content:center; margin-top:6px; }
  .cr-tray { display:flex; flex-wrap:wrap; gap:10px; justify-content:center; margin:6px auto; min-height:90px; }
  .cr-thing { display:flex; flex-direction:column; align-items:center; font:700 17px Fredoka, sans-serif; border:3px solid var(--line); background:#0F172A; color:var(--ink); border-radius:16px; padding:6px 12px; cursor:pointer; touch-action:manipulation; }
  .cr-thing span { font-size:44px; line-height:1.1; }
  .cr-thing.sel { border-color:#FACC15; background:#3B2F0E; transform:scale(1.06); }
  .cr-pics { display:flex; gap:12px; justify-content:center; flex-wrap:wrap; }
  .cr-pics button { background:#fff; border:4px solid var(--line); border-radius:18px; padding:6px; cursor:pointer; touch-action:manipulation; position:relative; }
  .cr-pics button b { position:absolute; top:4px; left:10px; font:700 26px Fredoka, sans-serif; color:#1E3A8A; }
  .cr-pics button.right { border-color:var(--good); } .cr-pics button.wrong { border-color:#F87171; opacity:.6; }
`; document.head.appendChild(st); }
