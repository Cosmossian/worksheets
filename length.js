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
/* Dec 8, 2026 (Stride "Work with Length (B): Compare Lengths" + school quiz "4.02 Comparing Lengths"): compare each thing to the same key.
     key: longer | key 14.5 | caterpillar 10.5, leaf 17
   = "Circle the longer item": each thing is shown next to the key (same start line / same ground line), he taps the one that is longer
   (or shorter / taller) than the key. Exactly one of them has to be. */
function LN_parseKey(l) {
  const p = l.split('|').map(x => x.trim()); if (p.length < 3) return null;
  const w = (p[0].toLowerCase().match(/longer|shorter|taller/) || [])[0]; if (!w) return null;
  const one = t => { const m = String(t).trim().match(/^(.*?)\s+(\d+(?:\.\d+)?)$/); return m ? { name: m[1].trim().toLowerCase(), len: +m[2] } : null; };
  const key = one(p[1]), items = p[2].split(',').map(one).filter(Boolean); if (!key || items.length < 2) return null;
  const tall = w === 'taller' || LN_standing(key), want = w === 'shorter' ? -1 : 1;
  return { kind: 'key', word: w, key, items, dir: { tall, first: w, last: w, up: want > 0 }, ans: items.map((t, k) => k).filter(k => Math.sign(items[k].len - key.len) === want) };
}
function LN_parse(s) {
  return L_lines(s).map(l => {
    const kk = l.match(/^\s*key\s*:\s*/i); if (kk) return LN_parseKey(l.slice(kk[0].length));
    let kind = 'order'; const km = l.match(/^\s*(pick|top)\s*:\s*/i); if (km) { kind = km[1].toLowerCase(); l = l.slice(km[0].length); }
    const i = l.indexOf('|'); if (i < 0) return null;
    const dir = LN_parseDir(l.slice(0, i)); if (!dir) return null;
    const items = l.slice(i + 1).split(',').map(t => { const m = t.trim().match(/^(.*?)\s+(\d+(?:\.\d+)?)$/); return m ? { name: m[1].trim().toLowerCase(), len: +m[2] } : null; }).filter(Boolean);
    return items.length >= 2 ? { kind, dir, items } : null;
  }).filter(Boolean);
}
/* the right order (indexes) */
const LN_sorted = x => x.items.map((_, k) => k).sort((a, b) => x.dir.up ? x.items[b].len - x.items[a].len : x.items[a].len - x.items[b].len);
const LN_ok = x => x.kind === 'key' ? x.ans.length === 1 : new Set(x.items.map(t => t.len)).size === x.items.length;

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
  return LN_art2(it, u, k) || `<svg width="${Math.max(30, L)}" height="20" aria-label="${L_esc(n)}"><rect width="${Math.max(30, L)}" height="20" rx="6" fill="#748FFC"/></svg>`;
}
/* Dec 8, 2026: more drawings for Compare Lengths (key, caterpillar, leaf, ticket, screw, pen; bowling pin, pitcher, lamp, vase of
   flowers, flower pot / plant, dog, table). Same rule: lying things are as wide as their length, standing things as tall. */
function LN_art2(it, u, k = 0) {
  const n = it.name, L = it.len * u, A = (w, h, body) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-label="${L_esc(n)}">${body}</svg>`;
  if (/\bkey\b/.test(n)) { const w = Math.max(50, L), h = 34, r = 15;
    return A(w, h, `<circle cx="${r + 1}" cy="17" r="${r}" fill="#B8B8C0" stroke="#868E96" stroke-width="2"/><circle cx="${r - 3}" cy="17" r="4" fill="#fff"/><path d="M${2 * r - 1} 12 H${w - 2} V22 H${w - 8} l-3 6 l-3 -6 h-3 l-3 6 l-3 -6 h-3 l-3 6 l-3 -6 H${2 * r - 1} Z" fill="#B8B8C0" stroke="#868E96" stroke-width="2"/>`); }
  if (/caterpillar/.test(n)) { const w = Math.max(50, L), h = 36, segs = Math.max(4, Math.round((w - 26) / 15)), sw = (w - 26) / segs;
    return A(w, h, Array.from({ length: segs }, (_, j) => `<circle cx="${8 + j * sw + sw / 2}" cy="${21 + (j % 2 ? -2 : 1)}" r="${sw / 2 + 4}" fill="${j % 2 ? '#40C057' : '#2F9E44'}"/><circle cx="${8 + j * sw + sw / 2}" cy="${14 + (j % 2 ? -2 : 1)}" r="2.5" fill="#FCC419"/>`).join('')
      + `<circle cx="${w - 13}" cy="16" r="12" fill="#69DB7C"/><circle cx="${w - 9}" cy="13" r="4" fill="#fff"/><circle cx="${w - 8}" cy="13" r="2" fill="#212529"/><path d="M${w - 16} 5 l-3 -5 M${w - 9} 5 l2 -5" stroke="#2F9E44" stroke-width="2"/>`); }
  if (/leaf/.test(n)) { const w = Math.max(50, L), h = 44, s = Math.min(26, w * 0.18);
    return A(w, h, `<path d="M2 22 Q${(w - s) * 0.45} -6 ${w - s} 22 Q${(w - s) * 0.45} 50 2 22 Z" fill="#51CF66" stroke="#2B8A3E" stroke-width="2"/><path d="M2 22 H${w - 2}" stroke="#D3F9D8" stroke-width="3"/>${[0.25, 0.45, 0.65].map(f => `<path d="M${(w - s) * f} 22 l${w * 0.08} -9 M${(w - s) * f} 22 l${w * 0.08} 9" stroke="#D3F9D8" stroke-width="2"/>`).join('')}`); }
  if (/ticket/.test(n)) { const w = Math.max(50, L), h = 40;
    return A(w, h, `<path d="M0 2 H${w} V14 a6 6 0 0 0 0 12 V38 H0 V26 a6 6 0 0 0 0 -12 Z" fill="#FCC419" stroke="#E67700" stroke-width="2"/><rect x="10" y="9" width="${w - 20}" height="22" fill="none" stroke="#5C3D00" stroke-width="2"/><text x="${w / 2}" y="25" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="11" font-weight="700" fill="#5C3D00">ADMIT ONE</text>`); }
  if (/screw/.test(n)) { const w = Math.max(50, L), h = 40, hw = 14, tips = Math.max(4, Math.round((w - hw - 14) / 12));
    return A(w, h, `<path d="M0 20 L${w - hw - 6} 13 L${w - hw - 6} 27 Z" fill="#ADB5BD"/>` + Array.from({ length: tips }, (_, j) => { const x = 8 + j * ((w - hw - 20) / tips), g = 3 + 4 * (j / tips); return `<path d="M${x} ${20 - g} l6 ${-3} l2 ${2 * g + 6} l-6 ${-3} z" fill="#868E96"/>`; }).join('')
      + `<rect x="${w - hw - 6}" y="4" width="${hw + 6}" height="32" rx="3" fill="#868E96"/><line x1="${w - hw + 2}" y1="8" x2="${w - hw + 2}" y2="32" stroke="#495057" stroke-width="3"/>`); }
  if (/\bpen\b/.test(n)) { const w = Math.max(50, L), h = 26;
    return A(w, h, `<rect x="0" y="6" width="${w - 26}" height="14" rx="5" fill="#1C4E8C"/><rect x="${w * 0.18}" y="2" width="${w * 0.3}" height="5" rx="2" fill="#ADB5BD"/><rect x="${w - 34}" y="6" width="10" height="14" fill="#E9ECEF"/><path d="M${w - 26} 7 L${w - 2} 13 L${w - 26} 19 Z" fill="#CED4DA"/><circle cx="${w - 3}" cy="13" r="2" fill="#212529"/>`); }
  /* standing things */
  if (/bowling|\bpin\b/.test(n)) { const H = Math.max(60, L), w = Math.round(H * 0.42), c = w / 2;
    return A(w, H, `<path d="M${c} 2 C${c + w * 0.22} 2 ${c + w * 0.2} ${H * 0.22} ${c + w * 0.12} ${H * 0.32} C${c + w * 0.5} ${H * 0.5} ${c + w * 0.45} ${H * 0.85} ${c + w * 0.3} ${H} H${c - w * 0.3} C${c - w * 0.45} ${H * 0.85} ${c - w * 0.5} ${H * 0.5} ${c - w * 0.12} ${H * 0.32} C${c - w * 0.2} ${H * 0.22} ${c - w * 0.22} 2 ${c} 2 Z" fill="#F1F3F5" stroke="#ADB5BD" stroke-width="2"/><rect x="${c - w * 0.16}" y="${H * 0.24}" width="${w * 0.32}" height="${H * 0.035}" fill="#C92A2A"/><rect x="${c - w * 0.17}" y="${H * 0.3}" width="${w * 0.34}" height="${H * 0.035}" fill="#C92A2A"/>`); }
  if (/pitcher|jug/.test(n)) { const H = Math.max(40, L), w = Math.round(H * 0.95);
    return A(w, H, `<path d="M${w * 0.18} ${H * 0.12} L${w * 0.04} 2 H${w * 0.72} Q${w * 0.72} ${H * 0.4} ${w * 0.78} ${H * 0.6} Q${w * 0.82} ${H} ${w * 0.6} ${H} H${w * 0.22} Q0 ${H} ${w * 0.08} ${H * 0.6} Q${w * 0.18} ${H * 0.35} ${w * 0.18} ${H * 0.12} Z" fill="#99E9F2" stroke="#3BC9DB" stroke-width="2"/><path d="M${w * 0.72} ${H * 0.2} q${w * 0.3} 0 ${w * 0.22} ${H * 0.25} q-${w * 0.06} ${H * 0.15} -${w * 0.2} ${H * 0.2}" fill="none" stroke="#3BC9DB" stroke-width="${Math.max(4, H * 0.08)}"/>`); }
  if (/lamp/.test(n)) { const H = Math.max(60, L), w = Math.round(H * 0.55), c = w / 2;
    return A(w, H, `<path d="M${c - w * 0.22} 2 H${c + w * 0.22} L${w - 2} ${H * 0.5} H2 Z" fill="#B197FC" stroke="#7950F2" stroke-width="2"/><rect x="${c - 4}" y="${H * 0.5}" width="8" height="${H * 0.42}" fill="#8C6A5D"/><ellipse cx="${c}" cy="${H * 0.66}" rx="7" ry="5" fill="#8C6A5D"/><rect x="${c - w * 0.3}" y="${H - 8}" width="${w * 0.6}" height="8" rx="3" fill="#8C6A5D"/>`); }
  if (/vase/.test(n)) { const H = Math.max(60, L), w = Math.round(H * 0.55), c = w / 2, vh = H * 0.42;
    const fl = [[-0.3, 0.08], [0, 0.02], [0.28, 0.12], [-0.12, 0.2], [0.18, 0.26]];
    return A(w, H, fl.map(([dx, y]) => `<path d="M${c} ${H - vh + 6} L${c + dx * w} ${H * y + 10}" stroke="#5C940D" stroke-width="3"/>`).join('') + fl.map(([dx, y]) => `<path d="M${c + dx * w - 9} ${H * y + 12} l0 -10 l5 5 l4 -9 l4 9 l5 -5 l0 10 q-9 7 -18 0z" fill="#FF6B6B" stroke="#E03131" stroke-width="1"/>`).join('')
      + `<path d="M${c - w * 0.07} ${H - vh} h${w * 0.14} v${vh * 0.28} q${w * 0.3} ${vh * 0.2} ${w * 0.22} ${vh * 0.55} q-${w * 0.05} ${vh * 0.17} -${w * 0.29} ${vh * 0.17} q-${w * 0.24} 0 -${w * 0.29} -${vh * 0.17} q-${w * 0.08} -${vh * 0.35} ${w * 0.22} -${vh * 0.55} z" fill="#4DABF7" stroke="#1864AB" stroke-width="2"/>`); }
  if (/plant|flower|pot/.test(n)) { const H = Math.max(50, L), w = Math.round(Math.max(60, H * 0.6)), c = w / 2, ph = Math.min(40, H * 0.38);
    const tall = H > 120, stem = H - ph;
    return A(w, H, (tall ? `<path d="M${c} ${H - ph} V${H * 0.1}" stroke="#7B4B2A" stroke-width="5"/><path d="M${c} ${stem * 0.6} l-${w * 0.3} -${stem * 0.2} M${c} ${stem * 0.4} l${w * 0.3} -${stem * 0.18} M${c} ${stem * 0.75} l${w * 0.28} -${stem * 0.12}" stroke="#7B4B2A" stroke-width="3"/>` + [[c, H * 0.1], [c - w * 0.3, stem * 0.4], [c + w * 0.3, stem * 0.22], [c + w * 0.28, stem * 0.63], [c - w * 0.15, stem * 0.25], [c + w * 0.12, stem * 0.5]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="5" fill="#40C057" transform="rotate(-30 ${x} ${y})"/>`).join('')
      : `<ellipse cx="${c}" cy="${H - ph - stem * 0.35}" rx="${w * 0.45}" ry="${stem * 0.42}" fill="#51CF66"/>` + [[-0.22, 0.55], [0.18, 0.45], [0, 0.7], [0.28, 0.75]].map(([dx, f]) => `<circle cx="${c + dx * w}" cy="${H - ph - stem * f}" r="${Math.max(4, w * 0.07)}" fill="#F783AC"/>`).join(''))
      + `<path d="M${c - w * 0.36} ${H - ph} h${w * 0.72} l-${w * 0.08} ${ph} h-${w * 0.56} z" fill="${tall ? '#5C5F66' : '#C2703D'}"/><rect x="${c - w * 0.4}" y="${H - ph}" width="${w * 0.8}" height="${ph * 0.22}" fill="${tall ? '#495057' : '#A65A2A'}"/>`); }
  if (/dog|puppy/.test(n)) { const H = Math.max(50, L), w = Math.round(H * 0.95);
    return A(w, H, `<g transform="scale(${w / 100} ${H / 100})"><ellipse cx="58" cy="72" rx="26" ry="24" fill="#D4A15A"/><path d="M80 80 q16 -6 14 -24" stroke="#D4A15A" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="40" y="78" width="10" height="22" rx="4" fill="#C08A45"/><rect x="62" y="80" width="10" height="20" rx="4" fill="#C08A45"/><circle cx="40" cy="36" r="22" fill="#D4A15A"/><path d="M22 22 q-14 6 -10 32 q8 2 12 -10z M56 20 q14 4 12 30 q-8 2 -12 -10z" fill="#8B5A2B"/><circle cx="33" cy="34" r="3.5" fill="#212529"/><circle cx="48" cy="34" r="3.5" fill="#212529"/><ellipse cx="40" cy="45" rx="6" ry="4" fill="#212529"/><path d="M38 50 q2 10 6 8 q2 -4 -1 -8z" fill="#F783AC"/></g>`); }
  /* Dec 11, 2026 (school quiz "4.05 Work with Length"): fork, spoon, knife (lying down), logs */
  if (/fork/.test(n)) { const w = Math.max(60, L), h = 30;
    return A(w, h, `<rect x="0" y="12" width="${w * 0.62}" height="7" rx="3.5" fill="#A5D8FF" stroke="#4DABF7"/><path d="M${w * 0.6} 9 Q${w * 0.7} 6 ${w * 0.76} 5 H${w - 1} M${w * 0.76} 12 H${w - 1} M${w * 0.76} 19 H${w - 1} M${w * 0.6} 22 Q${w * 0.7} 25 ${w * 0.76} 26 H${w - 1}" stroke="#4DABF7" stroke-width="3" fill="none"/><path d="M${w * 0.6} 9 Q${w * 0.7} 5 ${w * 0.78} 5 V26 Q${w * 0.7} 26 ${w * 0.6} 22 Z" fill="#A5D8FF"/>`); }
  if (/spoon/.test(n)) { const w = Math.max(60, L), h = 30;
    return A(w, h, `<rect x="0" y="12" width="${w * 0.7}" height="7" rx="3.5" fill="#A5D8FF" stroke="#4DABF7"/><ellipse cx="${w * 0.84}" cy="15" rx="${w * 0.15}" ry="12" fill="#A5D8FF" stroke="#4DABF7" stroke-width="1.5"/>`); }
  if (/knife/.test(n)) { const w = Math.max(60, L), h = 30;
    return A(w, h, `<rect x="0" y="10" width="${w * 0.45}" height="10" rx="5" fill="#A5D8FF" stroke="#4DABF7"/><path d="M${w * 0.45} 10 H${w * 0.9} Q${w} 12 ${w - 1} 17 Q${w * 0.9} 20 ${w * 0.45} 20 Z" fill="#D0EBFF" stroke="#4DABF7"/>`); }
  if (/\blog\b/.test(n)) { const w = Math.max(70, L), h = 56, c = /red/.test(n) ? ['#8C3B3B', '#6B2A2A'] : /orange/.test(n) ? ['#E0892E', '#B8661A'] : ['#7B4A26', '#5A3418'];
    return A(w, h, `<rect x="4" y="8" width="${w - 26}" height="${h - 14}" rx="8" fill="${c[0]}"/><path d="M14 20 H${w * 0.5} M24 34 H${w * 0.7} M10 44 H${w * 0.4}" stroke="${c[1]}" stroke-width="3" stroke-linecap="round"/><ellipse cx="${w - 22}" cy="${h / 2 + 1}" rx="18" ry="${h / 2 - 7}" fill="#E8C48A" stroke="${c[1]}" stroke-width="3"/><ellipse cx="${w - 22}" cy="${h / 2 + 1}" rx="9" ry="${h / 4 - 3}" fill="none" stroke="#C29A5B" stroke-width="2"/>`); }
  if (/table/.test(n)) { const H = Math.max(50, L), w = Math.round(H * 1.1), c = w / 2;
    return A(w, H, `<ellipse cx="${c}" cy="9" rx="${w / 2 - 2}" ry="7" fill="#C8975F" stroke="#8B5A2B" stroke-width="2"/><path d="M${c - 9} 16 q-10 ${H * 0.3} 0 ${H * 0.45} q-14 ${H * 0.15} 0 ${H * 0.3} h18 q14 -${H * 0.15} 0 -${H * 0.3} q10 -${H * 0.15} 0 -${H * 0.45} z" fill="#A0703F"/><ellipse cx="${c}" cy="${H - 7}" rx="${w * 0.34}" ry="6" fill="#8B5A2B"/>`); }
  return '';
}
const LN_standing = it => /tree|bottle|man|woman|dad|mom|girl|boy|kid|person|bowling|\bpin\b|pitcher|jug|lamp|vase|plant|flower|pot|dog|puppy|table/.test(it.name);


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
function LN_picKey(x, pos, taps) {   // key: each thing next to the key, as he saw them, with what he tapped
  const tall = x.dir.tall, U = tall ? 16 : 30;
  return `<div style="display:flex;${tall ? 'gap:18px;align-items:flex-end' : 'flex-direction:column;gap:10px'}">${pos.map(k => { const my = taps.filter(t => t.k === k), ok = x.ans.includes(k);
    const pair = tall ? `<div style="display:flex;align-items:flex-end;gap:8px;border-bottom:3px solid #ADB5BD">${LN_art(x.key, U)}${LN_art(x.items[k], U, k)}</div>` : `<div style="display:flex;flex-direction:column;gap:4px;border-left:3px dashed #ADB5BD">${LN_art(x.key, U)}${LN_art(x.items[k], U, k)}</div>`;
    return `<div style="display:flex;${tall ? 'flex-direction:column;align-items:center' : 'align-items:center'};gap:8px;padding:6px 10px;border:3px solid ${my.some(t => t.ok) ? '#40C057' : my.length ? '#FA5252' : '#CED4DA'};border-radius:12px">${pair}<span style="font:600 13px Andika,sans-serif;color:#495057">${L_esc(x.items[k].name)}${ok && !my.length ? ' (the right one)' : ''}</span>${my.map(LN_tag).join('')}</div>`; }).join('')}</div>`;
}
function LN_picGroups(groups, picks) {   // pick: the 3 groups as he saw them, with what he picked
  return `<div style="display:flex;flex-direction:column;gap:8px;align-items:flex-start">${groups.map((g, k) => { const my = picks.filter(p => p.k === k);
    return `<div style="display:flex;align-items:center;gap:10px"><div style="display:flex;align-items:flex-end;gap:10px;padding:6px 12px;border:3px solid ${my.some(p => p.ok) ? '#40C057' : my.length ? '#FA5252' : '#CED4DA'};border-radius:12px">${g.g.map((t, j) => LN_art(t, 9, j)).join('')}</div>${my.map(LN_tag).join('')}${g.ok && !my.length ? '<span style="font:600 13px Andika,sans-serif;color:#2B8A3E">(the right one)</span>' : ''}</div>`; }).join('')}</div>`;
}

Object.assign(LT, {
  lenorder: {
    name: 'Order by Length', cls: 'math',
    help: 'Put 3 things in order by how long or tall they are (shortest to longest, tallest to shortest…), or compare things to the same key (which is longer, shorter or taller). On screen he taps them in order and each gets its number 1, 2, 3, or taps the one that is longer/shorter/taller. They always start from the same line, so he can compare.',
    schools: {
      '2026-12-07': { note: 'Same four problems as the school sheet “Work with Length (A): Order by Length” (vegetables shortest to longest, pencil/crayon/chalk longest to shortest, trees shortest to tallest, bottles tallest to shortest). He taps them in order and they get the numbers 1 to 3. The pictures are our own drawings, at the same sizes as the sheet.', set: () => ({ heading: 'Order by Length', probs: 'shortest to longest | carrot 7, green onion 6.5, celery 9\nlongest to shortest | yellow pencil 8.5, green crayon 5.5, chalk 6\nshortest to tallest | tree 9, tree 6, tree 7.5\ntallest to shortest | yellow bottle 4, red bottle 6, blue bottle 8.5' }) },
      '2026-12-08': { note: 'Same four problems as the school sheet “Work with Length (B): Compare Lengths”. 1–2: compare the key to the caterpillar and the leaf (circle the longer), then the ticket and the screw (circle the shorter). 3–4: compare the bowling pin to the pitcher and the lamp (circle the taller), then the vase of flowers and the flower pot (circle the shorter). On screen each thing is shown next to the same key or bowling pin, and he taps the answer. The pictures are our own drawings, at the same sizes as the sheet.', set: () => ({ heading: 'Compare Lengths', probs: 'key: longer | key 6 | caterpillar 4.4, leaf 7\nkey: shorter | key 6 | ticket 3.3, screw 6.8\nkey: taller | bowling pin 6 | pitcher 2.6, lamp 7.2\nkey: shorter | bowling pin 6 | vase of flowers 7.2, flower pot 3.3' }) }
    },
    own: () => ({ heading: 'Order by Length', probs: 'shortest to longest | red pencil 8, blue pencil 5, yellow pencil 6.5\ntallest to shortest | tree 6, tree 9, tree 7.5' }),
    fields: () => [
      { k: 'heading', label: 'Title', type: 'text', help: 'Put “Quiz” in the title to make it a quiz on his day (after the worksheets).' },
      { k: 'probs', label: 'Problems', type: 'area', rows: 6, help: 'One per line: shortest to longest | carrot 7, green onion 6, celery 9. Orders: shortest to longest, longest to shortest, shortest to tallest, tallest to shortest. Things: pencil, crayon, chalk, carrot, green onion, celery (lying down); tree, bottle, man, woman, boy, girl (standing); add a color like red/blue/yellow. Start with “top:” to stack them with the first one on top, or “pick:” to pick which group is in order. Compare to a key (Dec 8): key: longer | key 6 | caterpillar 4.4, leaf 7 (longer, shorter or taller; exactly one of them must be). More things: key, caterpillar, leaf, ticket, screw, pen; bowling pin, pitcher, lamp, vase of flowers, flower pot, plant, dog, table.' }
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
    if (x.kind === 'key') return `<div><div style="font:600 22px Andika,sans-serif;margin-bottom:8px"><b style="color:#2563EB">${i + 1}.</b> Circle the ${x.word} item. Compare the ${L_esc(x.key.name)} to each one.</div><div style="display:flex;gap:40px;align-items:${x.dir.tall ? 'flex-end' : 'center'};padding-left:30px;flex-wrap:wrap">${x.items.map((t, k) => LN_art(t, u * 0.9, k)).join('')}</div></div>`;
    const it = x.items.map((t, k) => x.dir.tall ? `<div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:6px">${LN_art(t, u, k)}<span style="display:inline-block;width:70px;border-bottom:2px solid #2563EB;height:24px"></span></div>` : `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;border-left:2px dashed #94A3B8">${LN_art(t, u, k)}<span style="display:inline-block;width:70px;border-bottom:2px solid #2563EB;height:24px"></span></div>`).join('');
    return `<div><div style="font:600 22px Andika,sans-serif;margin-bottom:8px"><b style="color:#2563EB">${i + 1}.</b> Order ${x.kind === 'pick' ? 'pick the group from' : 'them from'} ${x.dir.first} to ${x.dir.last}.</div><div style="display:flex;${x.dir.tall ? 'gap:30px;align-items:flex-end;border-bottom:2px solid #1F2937;padding-left:30px' : 'flex-direction:column;gap:14px;padding-left:30px'}">${it}</div></div>`; };
  return L_sheetOf(nameDate() + title(d.heading, 'Order the items with the numbers 1 to 3.', star('#2563EB'), star('#F59E0B'))
    + `<div style="display:flex;flex-direction:column;gap:26px;padding:6px 20px">${d.probs.map(one).join('')}</div>`
    + [...new Map(d.probs.filter(x => x.kind === 'key').map(x => [x.key.name, x.key])).values()].map(kk => `<div style="margin:18px 20px 0;padding:10px;border:2px dashed #94A3B8;display:inline-block">✂️ ${LN_art(kk, (LN_standing(kk) ? 16 : 40) * 0.9)}</div>`).join(''), exact, { gap: 12 });
};

LT.lenorder.run = () => {
  const d = SD;
  const P = /quiz/i.test(d.heading) ? 'Quiz' : d.probs.every(x => x.kind === 'key') ? 'Compare Lengths' : 'Order by Length';
  const doOne = async (x, i, n) => {
    window.L_CUR_I = i;   // Dec 11: which problem (🎯 Fix it runs: only the school's one is no-answer)
    const right = LN_sorted(x), U = x.dir.tall ? 26 : 52;
    const ask = `Order them from ${x.dir.first} to ${x.dir.last}.`;
    const lineUp = x.dir.tall ? 'They all stand on the same ground line, so look at the tops.' : 'They all start at the same line, so look at where they end.';
    if (x.kind === 'key') {   // Dec 8: tap the one that is longer / shorter / taller than the key
      const pos = L_shuf(x.items.map((_, k) => k)), tall = x.dir.tall, KU = tall ? 24 : 46, w = x.word, key = x.key.name;
      const names = pos.map(k => 'the ' + x.items[k].name).join(' or ');
      const q = `Which is ${w}: ${names}?`;
      const card = k => tall ? `<button class="ln-key tall" data-k="${k}"><span class="ln-pair">${LN_art(x.key, KU)}${LN_art(x.items[k], KU, k)}</span><span class="ln-kl"><small>${L_esc(key)}</small> · <b>${L_esc(x.items[k].name)}</b></span></button>`
        : `<button class="ln-key" data-k="${k}"><span class="ln-pair"><span class="ln-kr">${LN_art(x.key, KU)}<small>${L_esc(key)}</small></span><span class="ln-kr">${LN_art(x.items[k], KU, k)}<b>${L_esc(x.items[k].name)}</b></span></span></button>`;
      app.innerHTML = L_exactTag() + head(`Tap the ${w} one.`) + L_count(i, n, 'Problem')
        + `<p class="ln-q">${L_esc(q)} Compare each one to the same ${L_esc(key)}.</p><div class="ln-keys${tall ? ' tall' : ''}" id="lnK">${pos.map(card).join('')}</div><div class="message" id="msg">${tall ? 'They stand on the same ground line, so look at the tops.' : 'They start at the same line, so look at where they end.'}</div>`;
      say(`${q} Look at each one next to the ${key}. Tap the ${w} one.`, 0.9);
      const tp = []; let nr = false; await new Promise(res => { $('lnK').onclick = e => { const b = e.target.closest('.ln-key'); if (!b || b.classList.contains('nope')) return; const k = +b.dataset.k, ok = x.ans.includes(k); tp.push({ k, ok, n: tp.length + 1 });
        const vs = x.items[k].len > x.key.len ? (tall ? 'taller' : 'longer') : (tall ? 'shorter' : 'shorter');
        if (ok) { b.classList.add('good'); $('lnK').onclick = null; setMsg(`Yes! The ${x.items[k].name} is ${vs} than the ${key}.`, 'good'); fb(`Yes! The ${x.items[k].name} is ${w}.`, 1); nextUp(1700).then(res); }
        else { if (typeof L_isSchoolQ === 'function' && L_isSchoolQ(q)) { $('lnK').onclick = null; b.classList.add('nope'); shakeEl(b); { const m = SD.fixOf ? L_FIXMISS : L_NOREVEAL; setMsg(m, 'try'); fb(m, 0.95); } nr = true; nextUp(2000).then(res); return; } b.classList.add('nope'); shakeEl(b); setMsg(`The ${x.items[k].name} is ${vs} than the ${key}. We want the ${w} one. Try again.`, 'try'); fb(`The ${x.items[k].name} is ${vs} than the ${key}. Try again.`, 0.95); } }; });
      mark(P, q, tp.length === 1 && !nr, tp.map(t => x.items[t.k].name + (t.ok ? '' : ' ✗')).join(' → '), x.items[x.ans[0]].name, null,
        { ...(nr ? { noReveal: true, ...(SD.fixOf ? { flag: true } : {}) } : {}), text: `${q} (Each one is compared to the same ${key}.)`, choices: pos.map(k => x.items[k].name), html: LN_picKey(x, pos, tp), ln: { kind: 'key', taps: tp.map(t => ({ w: x.items[t.k].name, ok: t.ok })) } }, tp.map(t => x.items[t.k].name));
      return;
    }
    if (x.kind === 'pick') {   // three groups; which one is in this order?
      const asc = [...x.items].sort((a, b) => a.len - b.len), want = x.dir.up ? [...asc].reverse() : asc;
      const wrong1 = [want[1], want[0], want[2]], wrong2 = [want[0], want[2], want[1]];
      const groups = L_shuf([{ g: want, ok: true }, { g: wrong1 }, { g: wrong2 }]);
      app.innerHTML = L_exactTag() + head(`Which group is in order from ${x.dir.first} to ${x.dir.last}?`) + L_count(i, n, 'Question')
        + `<div class="ln-groups" id="lnG">${groups.map((g, k) => `<button class="ln-grp" data-k="${k}">${g.g.map((t, j) => `<span>${LN_art(t, 13, j)}</span>`).join('')}</button>`).join('')}</div><div class="message" id="msg"></div>`;
      say(`Which group is in order from ${x.dir.first} to ${x.dir.last}? The ${x.dir.first} one comes first.`, 0.9);
      const picks = [], tp = []; let nr = false; await new Promise(res => { $('lnG').onclick = e => { const b = e.target.closest('.ln-grp'); if (!b || b.classList.contains('nope')) return; const g = groups[+b.dataset.k]; picks.push(g.ok ? 'right group' : 'wrong group'); tp.push({ k: +b.dataset.k, ok: !!g.ok, n: tp.length + 1 });
        if (g.ok) { b.classList.add('good'); $('lnG').onclick = null; setMsg(`Yes! ${x.dir.first[0].toUpperCase() + x.dir.first.slice(1)} first, then smaller and smaller.`.replace('smaller and smaller', x.dir.up ? 'shorter and shorter' : 'taller and taller'), 'good'); fb('Yes!', 1); nextUp(1600).then(res); }
        else { if (typeof L_isSchoolQ === 'function' && L_isSchoolQ(`Which group is ${x.dir.first} to ${x.dir.last}?`)) { $('lnG').onclick = null; b.classList.add('nope'); shakeEl(b); { const m = SD.fixOf ? L_FIXMISS : L_NOREVEAL; setMsg(m, 'try'); fb(m, 0.95); } nr = true; nextUp(2000).then(res); return; } b.classList.add('nope'); shakeEl(b); setMsg(`Look at the first one. Is it the ${x.dir.first}? Then the next, then the last. Try again.`, 'try'); fb('Not that one. Try again.', 1); } }; });
      const gName = g => g.g.map(t => t.name).join(', ');
      mark(P, `Which group is ${x.dir.first} to ${x.dir.last}?`, picks.length === 1 && !nr, tp.map(t => gName(groups[t.k]) + (t.ok ? '' : ' ✗')).join(' → '), gName(groups.find(g => g.ok)), null,
        { ...(nr ? { noReveal: true, ...(SD.fixOf ? { flag: true } : {}) } : {}), text: `Which group is in order from ${x.dir.first} to ${x.dir.last}?`, html: LN_picGroups(groups, tp), ln: { kind: 'pick', taps: tp.map(t => ({ w: gName(groups[t.k]), ok: t.ok })) } }, tp.map(t => gName(groups[t.k])));
      return;
    }
    // order / top: tap them in order
    const pos = L_shuf(x.items.map((_, k) => k));
    if (pos.every((k, j) => k === right[j])) pos.reverse();   // don't start already in order
    const nums = {}; let nx = 0, nr = false; const wrongs = [], tp = [], pos0 = [...pos], oq = `Order ${x.items.map(t => t.name).join(', ')} from ${x.dir.first} to ${x.dir.last}`;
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
      else { wrongs.push(x.items[k].name); if (typeof L_isSchoolQ === 'function' && L_isSchoolQ(oq)) { $('lnB').onclick = null; shakeEl(b); { const m = SD.fixOf ? L_FIXMISS : L_NOREVEAL; setMsg(m, 'try'); fb(m, 0.95); } nr = true; nextUp(2000).then(res); return; } shakeEl(b); setMsg(`Not that one yet. Which is the ${x.dir.first} of the ones left? ${lineUp}`, 'try'); fb('Look again.', 1); } }; });
    const dup = new Set(x.items.map(t => t.name)).size < x.items.length, asc = x.items.map((_, k) => k).sort((a, b) => x.items[a].len - x.items[b].len);
    const SZ = x.dir.tall ? ['shortest', 'middle', 'tallest'] : ['shortest', 'middle', 'longest'];
    const nm = k => dup && x.items.length === 3 ? `${SZ[asc.indexOf(k)]} ${x.items[k].name}` : x.items[k].name;   // three trees: say which tree
    const order = [...tp.filter(t => t.ok).map(t => t.k), ...right.filter(k => !tp.some(t => t.ok && t.k === k))];   // the last one is numbered for him
    mark(P, `Order ${x.items.map(t => t.name).join(', ')} from ${x.dir.first} to ${x.dir.last}`, !wrongs.length, tp.map(t => nm(t.k) + (t.ok ? '' : ' ✗')).join(' → '), right.map(nm).join(', '), null,
      { ...(nr ? { noReveal: true, ...(SD.fixOf ? { flag: true } : {}) } : {}), text: `${ask}${x.kind === 'top' ? ' The first one goes on top.' : ''}`, html: LN_pic(x, pos0, tp, nums), ln: { kind: x.kind, taps: tp.map(t => ({ w: nm(t.k), ok: t.ok })) } }, [tp.map(t => nm(t.k) + (t.ok ? '' : ' ✗')).join(' → ')]);
  };
  PARTS = [{ name: P, run: async () => {
    await each(d.probs.length, i => new Promise(async done => { await doOne(d.probs[i], i, d.probs.length); done(); }));
    partDone(firstTry(P) + '.');
  } }];
  return { intro: d.probs.every(x => x.kind === 'key') ? `${d.heading}: longer, shorter, taller! Compare each one to the same thing.` : `${d.heading}: shortest, longest, tallest! Put them in order.` };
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
  .ln-q { text-align:center; font:600 22px Andika,sans-serif; margin:6px auto 4px; max-width:760px; }
  .ln-keys { display:flex; flex-direction:column; gap:16px; align-items:center; margin:12px auto; width:min(760px,94vw); }
  .ln-keys.tall { flex-direction:row; justify-content:center; align-items:flex-end; gap:26px; }
  .ln-key { display:flex; flex-direction:column; align-items:flex-start; gap:6px; padding:10px 16px; background:#fff; color:#1F2937; border:4px solid #CBD5E1; border-radius:16px; cursor:pointer; touch-action:manipulation; font:inherit; width:100%; max-width:640px; }
  .ln-keys.tall .ln-key { width:auto; align-items:center; }
  .ln-pair { display:flex; flex-direction:column; gap:8px; border-left:4px dashed #94A3B8; padding:4px 0; }
  .ln-key.tall .ln-pair { flex-direction:row; align-items:flex-end; gap:14px; border-left:none; border-bottom:4px solid #94A3B8; padding:0 6px; }
  .ln-kr { display:flex; align-items:center; gap:10px; } .ln-kr small, .ln-kl small { font:600 15px Andika,sans-serif; color:#64748B; } .ln-kr b, .ln-kl b { font:700 18px Andika,sans-serif; }
  .ln-key svg { display:block; }
  .ln-key.good { border-color:var(--good); box-shadow:0 0 0 5px rgba(34,197,94,.3); } .ln-key.nope { opacity:.45; }
`; document.head.appendChild(st); }

/* =====================================================================
   📏 Measure with Units (Math). Added Dec 9, 2026 for the 12/9/26 school day: Stride "Work with Length (C): Measure with Different
   Units" and the school quiz "4.03 Quiz: Measuring with Different Units". One problem per line:
     count: bicycle | 6 shoes     = the bicycle with 6 shoes lined up under it, end to end; he types how many shoes long it is
     way: carrot | 7 beans        = 3 ways to measure the carrot with beans (gaps / overlapping / end to end); he taps the right way
     gaps: ribbon | 5 dimes       = the ribbon with 5 dimes under it with gaps; is it 5 dimes long? he picks the answer and why
     over: marker | 11 pennies    = (Dec 10) the marker with 11 pennies under it, overlapping; is it 11 pennies long? (no, they overlap)
   Things: bicycle, feather, bat, towel, toothbrush, ribbon, carrot. Units: shoes, paper clips, balls, shells, buttons, beans, dimes.
   Our own drawings. Graded = right the first time (a wrong answer shows why, then he tries again).
   ===================================================================== */
const MS_one = u => /pennies$/.test(u) ? u.replace(/pennies$/, 'penny') : /pasta$/.test(u) ? u : u.replace(/s$/, '');   // shoes → shoe, paper clips → paper clip, pennies → penny
function MS_parse(s) {
  return L_lines(s).map(l => {
    const m = l.match(/^\s*(count|way|gaps|over)\s*:\s*(.+?)\s*\|\s*(\d+)\s+(.+?)\s*$/i); if (!m) return null;
    const units = m[4].trim().toLowerCase();
    return { kind: m[1].toLowerCase(), thing: m[2].trim().toLowerCase(), n: +m[3], units, unit: MS_one(units) };
  }).filter(x => x && x.n >= 2 && x.n <= 20);   // Dec 10: up to 20 (the celery is 19 peas long)
}
/* one unit, w wide (all units the same size) */
function MS_unit(u, w) {
  const A = (h, body) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;flex:none">${body}</svg>`;
  /* Dec 10, 2026 (Stride "Work with Length (D)" + school quiz "4.04 Practicing Length Measurements"): pennies, hands, beads, peas,
     craft sticks, golf balls, pasta */
  if (/penn/.test(u)) { const r = w / 2 - 1; return A(w, `<circle cx="${w / 2}" cy="${w / 2}" r="${r}" fill="#C8763A" stroke="#8A4B1F" stroke-width="2"/><circle cx="${w / 2}" cy="${w / 2}" r="${r * 0.78}" fill="none" stroke="#E0A06A"/><text x="${w / 2}" y="${w * 0.6}" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="${w * 0.3}" font-weight="700" fill="#7A3E14">1¢</text>`); }
  if (/hand/.test(u)) { const h = w * 0.62; return A(h, `<path d="M${w * 0.06} ${h * 0.62} Q${w * 0.04} ${h * 0.95} ${w * 0.4} ${h * 0.95} H${w * 0.62} Q${w * 0.78} ${h * 0.92} ${w * 0.9} ${h * 0.8} Q${w * 0.98} ${h * 0.74} ${w * 0.9} ${h * 0.7} H${w * 0.6} Q${w * 0.98} ${h * 0.6} ${w * 0.95} ${h * 0.52} Q${w * 0.9} ${h * 0.46} ${w * 0.6} ${h * 0.52} Q${w * 0.98} ${h * 0.4} ${w * 0.94} ${h * 0.32} Q${w * 0.88} ${h * 0.26} ${w * 0.56} ${h * 0.38} Q${w * 0.9} ${h * 0.22} ${w * 0.84} ${h * 0.14} Q${w * 0.78} ${h * 0.08} ${w * 0.5} ${h * 0.3} L${w * 0.3} ${h * 0.36} Q${w * 0.34} ${h * 0.06} ${w * 0.24} ${h * 0.04} Q${w * 0.14} ${h * 0.04} ${w * 0.14} ${h * 0.3} Z" fill="#D9883F" stroke="#A85F22" stroke-width="1.5"/>`); }
  if (/bead/.test(u)) { const r = w / 2 - 1; return A(w, `<circle cx="${w / 2}" cy="${w / 2}" r="${r}" fill="#F7B6D2" stroke="#E599B9" stroke-width="1.5"/><ellipse cx="${w * 0.36}" cy="${w * 0.34}" rx="${w * 0.12}" ry="${w * 0.08}" fill="#fff" opacity=".7"/>`); }
  if (/\bpea/.test(u)) { const r = w / 2 - 0.5; return A(w, `<circle cx="${w / 2}" cy="${w / 2}" r="${r}" fill="#5CA02F" stroke="#3F7A1C"/><circle cx="${w * 0.42}" cy="${w * 0.4}" r="${w * 0.14}" fill="#C9F0A8" opacity=".8"/>`); }
  if (/stick/.test(u)) { const h = Math.max(8, w * 0.16); return A(h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="${(h - 2) / 2}" fill="#D9B07A" stroke="#B88A50"/>`); }
  if (/golf/.test(u)) { const r = w / 2 - 1; return A(w, `<circle cx="${w / 2}" cy="${w / 2}" r="${r}" fill="#F1F3F5" stroke="#ADB5BD" stroke-width="1.5"/>${[[0.35, 0.3], [0.6, 0.28], [0.25, 0.52], [0.5, 0.5], [0.74, 0.5], [0.36, 0.72], [0.62, 0.72]].map(([a, b]) => `<circle cx="${w * a}" cy="${w * b}" r="${w * 0.05}" fill="#CED4DA"/>`).join('')}`); }
  if (/pasta|macaroni|noodle/.test(u)) { const h = w * 0.36; return A(h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="${h * 0.2}" fill="#F2C76B" stroke="#C9952F"/>${[0.25, 0.45, 0.65, 0.85].map(f => `<line x1="${w * f}" y1="2" x2="${w * f - h * 0.4}" y2="${h - 2}" stroke="#D9A441" stroke-width="1.5"/>`).join('')}`); }
  if (/shoe/.test(u)) { const h = w * 0.55; return A(h, `<path d="M${w * 0.04} ${h * 0.7} V${h * 0.2} Q${w * 0.1} ${h * 0.08} ${w * 0.3} ${h * 0.14} L${w * 0.5} ${h * 0.38} Q${w * 0.9} ${h * 0.42} ${w * 0.96} ${h * 0.7} Z" fill="#E64980"/><rect x="${w * 0.02}" y="${h * 0.7}" width="${w * 0.96}" height="${h * 0.22}" rx="${h * 0.08}" fill="#F1F3F5" stroke="#ADB5BD"/><path d="M${w * 0.3} ${h * 0.3} l${w * 0.1} ${h * 0.12} M${w * 0.36} ${h * 0.26} l${w * 0.1} ${h * 0.12}" stroke="#fff" stroke-width="2"/>`); }
  if (/clip/.test(u)) { const h = w * 0.34; return A(h, `<path d="M${w * 0.92} ${h * 0.3} H${w * 0.15} a${h * 0.3} ${h * 0.3} 0 0 0 0 ${h * 0.6} H${w * 0.85} a${h * 0.22} ${h * 0.22} 0 0 0 0 ${-h * 0.44} H${w * 0.25} a${h * 0.1} ${h * 0.1} 0 0 0 0 ${h * 0.2} H${w * 0.75}" fill="none" stroke="#868E96" stroke-width="${Math.max(2, h * 0.1)}" stroke-linecap="round"/>`); }
  if (/ball/.test(u)) { const r = w / 2 - 1; return A(w, `<circle cx="${w / 2}" cy="${w / 2}" r="${r}" fill="#E9E2D0" stroke="#CFC6AE"/><path d="M${w * 0.28} ${w * 0.12} Q${w * 0.42} ${w * 0.5} ${w * 0.18} ${w * 0.85} M${w * 0.78} ${w * 0.15} Q${w * 0.58} ${w * 0.5} ${w * 0.82} ${w * 0.88}" fill="none" stroke="#E03131" stroke-width="2" stroke-dasharray="3 2"/>`); }
  if (/shell/.test(u)) { const h = w * 0.6; return A(h, `<path d="M${w * 0.02} ${h * 0.5} Q${w * 0.4} ${h * 0.02} ${w * 0.82} ${h * 0.1} Q${w} ${h * 0.4} ${w * 0.84} ${h * 0.7} Q${w * 0.45} ${h * 0.85} ${w * 0.02} ${h * 0.5} Z" fill="#FFA8A8" stroke="#F08C8C"/><path d="M${w * 0.66} ${h * 0.12} V${h * 0.7} M${w * 0.76} ${h * 0.14} V${h * 0.66}" stroke="#F08C8C" stroke-width="2"/><path d="M${w * 0.1} ${h * 0.52} Q${w * 0.4} ${h * 0.95} ${w * 0.6} ${h * 0.74}" fill="#FFE3E3" stroke="#F08C8C"/>`); }
  if (/button/.test(u)) { const r = w / 2 - 1; return A(w, `<circle cx="${w / 2}" cy="${w / 2}" r="${r}" fill="#B08060" stroke="#7F5539" stroke-width="2"/><circle cx="${w / 2}" cy="${w / 2}" r="${r * 0.72}" fill="none" stroke="#7F5539"/><circle cx="${w * 0.4}" cy="${w / 2}" r="${w * 0.06}" fill="#fff"/><circle cx="${w * 0.6}" cy="${w / 2}" r="${w * 0.06}" fill="#fff"/>`); }
  if (/bean/.test(u)) { const h = w * 0.55; return A(h, `<path d="M${w * 0.06} ${h * 0.5} Q${w * 0.04} ${h * 0.08} ${w * 0.4} ${h * 0.14} Q${w * 0.5} ${h * 0.26} ${w * 0.62} ${h * 0.12} Q${w * 0.98} ${h * 0.1} ${w * 0.94} ${h * 0.55} Q${w * 0.9} ${h * 0.95} ${w * 0.5} ${h * 0.9} Q${w * 0.1} ${h * 0.95} ${w * 0.06} ${h * 0.5} Z" fill="#A61E4D" stroke="#7A1538"/><ellipse cx="${w * 0.32}" cy="${h * 0.4}" rx="${w * 0.1}" ry="${h * 0.08}" fill="#fff" opacity=".35"/>`); }
  /* Dec 11, 2026 (school quiz "4.05 Work with Length"): screws, erasers */
  if (/screw/.test(u)) { const h = w * 0.42; return A(h, `<path d="M1 ${h / 2} L${w * 0.72} ${h * 0.3} V${h * 0.7} Z" fill="#ADB5BD"/>${[0.15, 0.3, 0.45, 0.6].map(f => `<line x1="${w * f}" y1="${h * (0.42 - f * 0.14)}" x2="${w * f + w * 0.05}" y2="${h * (0.58 + f * 0.14)}" stroke="#868E96" stroke-width="1.5"/>`).join('')}<path d="M${w * 0.72} ${h * 0.06} Q${w - 1} ${h * 0.06} ${w - 1} ${h / 2} Q${w - 1} ${h * 0.94} ${w * 0.72} ${h * 0.94} Z" fill="#CED4DA" stroke="#868E96"/>`); }
  if (/eraser/.test(u)) { const h = w * 0.36; return A(h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="${h * 0.2}" fill="#E599B9" stroke="#A6577A"/><rect x="${w * 0.5}" y="1" width="${w * 0.5 - 1}" height="${h - 2}" rx="${h * 0.2}" fill="#5F9EA0" stroke="#3B6E70"/><text x="${w / 2}" y="${h * 0.68}" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="${h * 0.45}" font-style="italic" fill="#fff" opacity=".8">Eraser</text>`); }
  if (/dime|coin/.test(u)) { const r = w / 2 - 1; return A(w, `<circle cx="${w / 2}" cy="${w / 2}" r="${r}" fill="#CED4DA" stroke="#868E96" stroke-width="2"/><circle cx="${w / 2}" cy="${w / 2}" r="${r * 0.8}" fill="none" stroke="#ADB5BD"/><text x="${w / 2}" y="${w * 0.6}" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="${w * 0.3}" font-weight="700" fill="#868E96">10¢</text>`); }
  return A(w * 0.5, `<rect width="${w}" height="${w * 0.5}" rx="6" fill="#748FFC"/>`);
}
/* the thing to measure, W wide */
function MS_thing(t, W) {
  const A = (h, body) => `<svg width="${W}" height="${h}" viewBox="0 0 ${W} ${h}" style="display:block">${body}</svg>`;
  if (/bicycle|bike/.test(t)) { const h = W * 0.62, r = W * 0.19, y = h - r - 2;
    return A(h, `<circle cx="${r + 2}" cy="${y}" r="${r}" fill="none" stroke="#343A40" stroke-width="${W * 0.03}"/><circle cx="${W - r - 2}" cy="${y}" r="${r}" fill="none" stroke="#343A40" stroke-width="${W * 0.03}"/><path d="M${r + 2} ${y} L${W * 0.4} ${y - r * 1.05} L${W * 0.72} ${y - r * 1.05} L${W - r - 2} ${y} M${W * 0.4} ${y - r * 1.05} L${W * 0.5} ${y} L${W * 0.72} ${y - r * 1.05} M${r + 2} ${y} L${W * 0.5} ${y} M${W * 0.4} ${y - r * 1.05} L${W * 0.36} ${y - r * 1.5} M${W * 0.72} ${y - r * 1.05} L${W * 0.74} ${y - r * 1.5}" fill="none" stroke="#74B816" stroke-width="${W * 0.025}" stroke-linejoin="round"/><path d="M${W * 0.28} ${y - r * 1.55} h${W * 0.12}" stroke="#343A40" stroke-width="${W * 0.035}" stroke-linecap="round"/><path d="M${W * 0.66} ${y - r * 1.6} q${W * 0.08} -${W * 0.05} ${W * 0.16} 0" stroke="#ADB5BD" stroke-width="${W * 0.02}" fill="none" stroke-linecap="round"/><circle cx="${W * 0.5}" cy="${y}" r="${W * 0.035}" fill="#ADB5BD"/>`); }
  if (/feather/.test(t)) { const h = W * 0.3; return A(h, `<path d="M2 ${h * 0.75} Q${W * 0.3} ${h * 0.6} ${W * 0.45} ${h * 0.2} Q${W * 0.8} ${-h * 0.05} ${W - 2} ${h * 0.45} Q${W * 0.7} ${h * 0.95} ${W * 0.3} ${h * 0.8} Z" fill="#D0EBFF" stroke="#74C0FC"/><path d="M2 ${h * 0.78} Q${W * 0.5} ${h * 0.6} ${W - 4} ${h * 0.46}" stroke="#4DABF7" stroke-width="2" fill="none"/>`); }
  if (/bat/.test(t)) { const h = Math.max(18, W * 0.09); return A(h, `<path d="M0 ${h * 0.2} Q0 2 ${h * 0.3} 2 L${W * 0.55} ${h * 0.12} Q${W * 0.75} ${h * 0.3} ${W * 0.92} ${h * 0.36} L${W - 4} ${h * 0.3} Q${W} ${h * 0.5} ${W - 4} ${h * 0.7} L${W * 0.92} ${h * 0.64} Q${W * 0.75} ${h * 0.7} ${W * 0.55} ${h * 0.88} L${h * 0.3} ${h - 2} Q0 ${h - 2} 0 ${h * 0.8} Z" fill="#D4B483" stroke="#A68A5B"/>${[0.78, 0.82, 0.86].map(f => `<line x1="${W * f}" y1="${h * 0.3}" x2="${W * f}" y2="${h * 0.7}" stroke="#8C6A3F" stroke-width="2"/>`).join('')}`); }
  if (/towel|blanket/.test(t)) { const h = W * 0.42, f = 8; return A(h, `${Array.from({ length: 7 }, (_, j) => `<path d="M0 ${h * (0.1 + j * 0.13)} h${f} M${W - f} ${h * (0.1 + j * 0.13)} h${f}" stroke="#FFA94D" stroke-width="3"/>`).join('')}<rect x="${f}" y="0" width="${W - 2 * f}" height="${h}" fill="#FFC078"/><rect x="${f + W * 0.08}" y="${h * 0.12}" width="${W - 2 * f - W * 0.16}" height="${h * 0.76}" fill="#FFEC99"/><rect x="${f + W * 0.12}" y="${h * 0.22}" width="${W - 2 * f - W * 0.24}" height="${h * 0.56}" fill="none" stroke="#FFC078" stroke-width="3"/>`); }
  if (/toothbrush|brush/.test(t)) { const h = W * 0.2; return A(h, `<path d="M0 ${h * 0.7} Q${W * 0.3} ${h * 0.55} ${W * 0.75} ${h * 0.6} L${W - 2} ${h * 0.6} V${h * 0.85} L${W * 0.75} ${h * 0.85} Q${W * 0.3} ${h * 0.85} 0 ${h * 0.95} Z" fill="#2FB36B"/>${Array.from({ length: 9 }, (_, j) => `<line x1="${W * 0.76 + j * W * 0.026}" y1="${h * 0.6}" x2="${W * 0.76 + j * W * 0.026}" y2="${h * 0.25}" stroke="#74C0FC" stroke-width="2"/>`).join('')}<path d="M${W * 0.75} ${h * 0.28} Q${W * 0.85} ${-h * 0.05} ${W - 2} ${h * 0.2} L${W - 2} ${h * 0.3} Q${W * 0.85} ${h * 0.15} ${W * 0.75} ${h * 0.35} Z" fill="#FF922B"/>`); }
  if (/ribbon/.test(t)) { const h = Math.max(22, W * 0.07); return A(h, `<path d="M0 0 H${W} L${W - h * 0.5} ${h / 2} L${W} ${h} H0 L${h * 0.5} ${h / 2} Z" fill="#F783AC"/>`); }
  if (/carrot/.test(t)) { const h = Math.max(30, W * 0.16); return A(h, `<path d="M0 ${h * 0.2} l${W * 0.1} ${h * 0.25} M0 ${h * 0.5} h${W * 0.1} M0 ${h * 0.8} l${W * 0.1} -${h * 0.25}" stroke="#40C057" stroke-width="4" stroke-linecap="round"/><path d="M${W * 0.1} ${h * 0.12} Q${W * 0.2} 0 ${W * 0.3} ${h * 0.1} L${W} ${h * 0.5} L${W * 0.3} ${h * 0.9} Q${W * 0.2} ${h} ${W * 0.1} ${h * 0.88} Z" fill="#FD7E14"/>${[0.4, 0.55, 0.7].map(f => `<line x1="${W * f}" y1="${h * 0.25}" x2="${W * f}" y2="${h * 0.42}" stroke="#E8590C" stroke-width="2"/>`).join('')}`); }
  /* Dec 10, 2026: marker, jump rope, safety pin, celery, clipboard, golf club, sunglasses, spoon */
  if (/marker/.test(t)) { const h = Math.max(26, W * 0.07); return A(h, `<rect x="0" y="${h * 0.12}" width="${W * 0.66}" height="${h * 0.76}" rx="${h * 0.3}" fill="#CFE3D4"/><rect x="${W * 0.04}" y="${h * 0.12}" width="${W * 0.025}" height="${h * 0.76}" fill="#40C057"/><ellipse cx="${W * 0.3}" cy="${h / 2}" rx="${W * 0.2}" ry="${h * 0.16}" fill="#40C057"/><rect x="${W * 0.62}" y="${h * 0.12}" width="${W * 0.025}" height="${h * 0.76}" fill="#40C057"/><rect x="${W * 0.67}" y="0" width="${W * 0.33}" height="${h}" rx="${h * 0.15}" fill="#40C057"/>`); }
  if (/jump ?rope|rope/.test(t)) { const h = Math.max(30, W * 0.07), hw = Math.max(40, W * 0.12); return A(h, `<rect x="${hw - 4}" y="${h / 2 - 3}" width="${W - 2 * hw + 8}" height="6" fill="#4C8C8A"/><path d="M0 ${h * 0.1} Q${hw * 0.6} ${h * 0.12} ${hw} ${h * 0.3} V${h * 0.7} Q${hw * 0.6} ${h * 0.88} 0 ${h * 0.9} Z" fill="#F06272"/><path d="M${W} ${h * 0.1} Q${W - hw * 0.6} ${h * 0.12} ${W - hw} ${h * 0.3} V${h * 0.7} Q${W - hw * 0.6} ${h * 0.88} ${W} ${h * 0.9} Z" fill="#F06272"/><rect x="${hw - 6}" y="${h * 0.32}" width="10" height="${h * 0.36}" rx="3" fill="#F5B400"/><rect x="${W - hw - 4}" y="${h * 0.32}" width="10" height="${h * 0.36}" rx="3" fill="#F5B400"/>`); }
  if (/safety pin|\bpin\b/.test(t)) { const h = Math.max(40, W * 0.16), r = h * 0.32; return A(h, `<path d="M${r + 4} ${h * 0.12} H${W - h * 0.5} M${r + 4} ${h * 0.88} H${W - h * 0.5}" stroke="#7A5FB3" stroke-width="${Math.max(4, h * 0.1)}" stroke-linecap="round"/><circle cx="${r + 4}" cy="${h / 2}" r="${r}" fill="none" stroke="#7A5FB3" stroke-width="${Math.max(4, h * 0.12)}"/><path d="M${W - h * 0.55} 2 H${W - h * 0.3} A${h * 0.3} ${h * 0.3} 0 0 1 ${W - 2} ${h * 0.32} V${h * 0.68} A${h * 0.3} ${h * 0.3} 0 0 1 ${W - h * 0.3} ${h - 2} H${W - h * 0.55} Z" fill="#4DABF7"/><circle cx="${W - h * 0.3}" cy="${h / 2}" r="${h * 0.12}" fill="#fff"/>`); }
  if (/celery/.test(t)) { const h = Math.max(34, W * 0.08); return A(h, `<path d="M0 ${h * 0.25} Q${W * 0.15} ${h * 0.1} ${W * 0.38} ${h * 0.45} M0 ${h * 0.75} Q${W * 0.15} ${h * 0.9} ${W * 0.38} ${h * 0.55} M2 ${h * 0.5} H${W * 0.38}" stroke="#A9DB7A" stroke-width="${Math.max(4, h * 0.14)}" fill="none" stroke-linecap="round"/><path d="M${W * 0.36} ${h * 0.3} Q${W * 0.7} ${h * 0.22} ${W} ${h * 0.2} V${h * 0.8} Q${W * 0.7} ${h * 0.78} ${W * 0.36} ${h * 0.7} Z" fill="#8DCB5A"/><path d="M${W * 0.4} ${h * 0.45} Q${W * 0.7} ${h * 0.4} ${W - 3} ${h * 0.38} M${W * 0.4} ${h * 0.58} Q${W * 0.7} ${h * 0.6} ${W - 3} ${h * 0.62}" stroke="#C6E9A6" stroke-width="2" fill="none"/>`); }
  if (/clipboard/.test(t)) { const h = W * 0.75; return A(h, `<rect x="2" y="${h * 0.06}" width="${W - 4}" height="${h * 0.92}" rx="${W * 0.04}" fill="#9A6A2E"/><rect x="${W * 0.1}" y="${h * 0.16}" width="${W * 0.8}" height="${h * 0.72}" fill="#FCF4DD"/><path d="M0 ${h * 0.3} H${W * 0.1} V${h * 0.6} H0 Z" fill="#ADB5BD"/><circle cx="${W * 0.05}" cy="${h * 0.45}" r="${W * 0.025}" fill="#fff"/>`); }
  if (/golf/.test(t)) { const h = Math.max(36, W * 0.08); return A(h, `<path d="M${h * 0.2} ${h * 0.8} H${W * 0.8}" stroke="#ADB5BD" stroke-width="${Math.max(4, h * 0.14)}" stroke-linecap="round"/><path d="M${W * 0.8} ${h * 0.8} H${W - 3}" stroke="#495057" stroke-width="${Math.max(6, h * 0.2)}" stroke-linecap="round"/><path d="M2 ${h * 0.1} Q${h * 0.1} 0 ${h * 0.4} ${h * 0.05} Q${h * 0.6} ${h * 0.3} ${h * 0.5} ${h * 0.9} L${h * 0.18} ${h * 0.92} Q2 ${h * 0.6} 2 ${h * 0.1} Z" fill="#868E96"/>`); }
  /* Dec 11, 2026 (school quiz "4.05 Work with Length"): comb, scissors, screwdriver */
  if (/comb/.test(t)) { const h = Math.max(36, W * 0.24); return A(h, `<path d="M2 ${h * 0.35} Q${W * 0.1} ${h * 0.05} ${W * 0.45} ${h * 0.12} H${W - 2} V${h * 0.38} H${W * 0.45} Q${W * 0.15} ${h * 0.5} ${W * 0.1} ${h * 0.92} Q2 ${h * 0.9} 2 ${h * 0.35} Z" fill="#4A7F9C"/>${Array.from({ length: 14 }, (_, j) => `<rect x="${W * 0.5 + j * W * 0.034}" y="${h * 0.36}" width="${W * 0.016}" height="${h * 0.5}" rx="2" fill="#4A7F9C"/>`).join('')}`); }
  if (/scissors/.test(t)) { const h = W * 0.4, r = h * 0.24; return A(h, `<ellipse cx="${r * 1.3}" cy="${h * 0.26}" rx="${r * 1.2}" ry="${r}" fill="none" stroke="#F59F00" stroke-width="${Math.max(5, h * 0.09)}"/><ellipse cx="${r * 1.3}" cy="${h * 0.74}" rx="${r * 1.2}" ry="${r}" fill="none" stroke="#F59F00" stroke-width="${Math.max(5, h * 0.09)}"/><path d="M${r * 2.4} ${h * 0.34} Q${W * 0.36} ${h * 0.44} ${W * 0.42} ${h * 0.5} Q${W * 0.36} ${h * 0.56} ${r * 2.4} ${h * 0.66}" fill="none" stroke="#F59F00" stroke-width="${Math.max(5, h * 0.09)}"/><path d="M${W * 0.4} ${h * 0.43} L${W - 2} ${h * 0.5} L${W * 0.4} ${h * 0.57} Z" fill="#CED4DA" stroke="#ADB5BD"/><circle cx="${W * 0.44}" cy="${h * 0.5}" r="${h * 0.03}" fill="#868E96"/>`); }
  if (/screwdriver/.test(t)) { const h = Math.max(36, W * 0.16); return A(h, `<rect x="2" y="${h * 0.08}" width="${W * 0.45}" height="${h * 0.84}" rx="${h * 0.3}" fill="#B98FC7"/><rect x="${W * 0.05}" y="${h * 0.3}" width="${W * 0.36}" height="${h * 0.14}" rx="${h * 0.07}" fill="#D6B8E0"/><rect x="${W * 0.45}" y="${h * 0.22}" width="${W * 0.04}" height="${h * 0.56}" fill="#D6B8E0"/><path d="M${W * 0.49} ${h * 0.4} H${W * 0.84} L${W - 2} ${h * 0.3} V${h * 0.7} L${W * 0.84} ${h * 0.6} H${W * 0.49} Z" fill="#ADB5BD" stroke="#868E96"/>`); }
  if (/sunglasses|glasses/.test(t)) { const h = W * 0.42, lw = W * 0.42; return A(h, `<path d="M2 ${h * 0.1} H${W - 2} V${h * 0.2} H2 Z" fill="#212529"/>${[0, 1].map(j => { const x = j ? W - lw - 2 : 2; return `<path d="M${x} ${h * 0.12} H${x + lw} Q${x + lw} ${h * 0.95} ${x + lw * 0.5} ${h * 0.95} Q${x} ${h * 0.95} ${x} ${h * 0.12} Z" fill="#343A40" stroke="#212529" stroke-width="3"/><path d="M${x + lw * 0.2} ${h * 0.25} q${lw * 0.1} ${h * 0.25} ${lw * 0.05} ${h * 0.45}" stroke="#868E96" stroke-width="4" fill="none" stroke-linecap="round"/>`; }).join('')}`); }
  if (/spoon/.test(t)) { const h = Math.max(36, W * 0.2); return A(h, `<ellipse cx="${W * 0.18}" cy="${h / 2}" rx="${W * 0.17}" ry="${h * 0.45}" fill="#B07A47" stroke="#7F5530" stroke-width="2"/><ellipse cx="${W * 0.18}" cy="${h / 2}" rx="${W * 0.12}" ry="${h * 0.3}" fill="#C08A57"/><path d="M${W * 0.33} ${h * 0.42} H${W - h * 0.2} Q${W - 2} ${h * 0.5} ${W - h * 0.2} ${h * 0.58} H${W * 0.33} Z" fill="#B07A47" stroke="#7F5530" stroke-width="2"/><circle cx="${W - h * 0.22}" cy="${h / 2}" r="${h * 0.05}" fill="#4A3020"/>`); }
  return A(24, `<rect width="${W}" height="24" rx="8" fill="#748FFC"/>`);
}
/* the thing over a row of units, between two dashed lines. how: 'end' (end to end), 'gaps' (spread out), 'over' (overlapping) */
function MS_board(x, how = 'end', uw = 0) {
  const n = x.n, spread = how === 'gaps' && x.kind === 'gaps'; uw = uw || Math.max(26, Math.min(64, Math.floor((spread ? 420 : 600) / n))); const ovK = x.kind === 'over' && how === 'over', W = Math.round(ovK ? uw * (1 + (n - 1) * 0.78) : n * uw * (spread ? 1.45 : 1));   // Dec 10: n overlapping units span a bit less
  let row;
  if (how === 'gaps') { const k = spread ? n : Math.max(2, n - 2), g = (W - k * uw) / (k - 1); row = `<div style="display:flex;gap:${g}px">${Array.from({ length: k }, () => MS_unit(x.unit, uw)).join('')}</div>`; }
  else if (how === 'over') { const k = x.kind === 'over' ? n : n + 3 /* Dec 10: over: = exactly n units, overlapping */, step = (W - uw) / (k - 1); row = `<div style="position:relative;height:${uw * (ovK ? 1.1 : 0.62)}px;width:${W}px">${Array.from({ length: k }, (_, j) => `<span style="position:absolute;left:${j * step}px;top:${j % 2 ? 0 : uw * 0.08}px">${MS_unit(x.unit, uw)}</span>`).join('')}</div>`; }
  else row = `<div style="display:flex">${Array.from({ length: n }, () => MS_unit(x.unit, uw)).join('')}</div>`;
  return `<div style="display:inline-flex;flex-direction:column;gap:6px;padding:4px 10px;border-left:3px dashed #868E96;border-right:3px dashed #868E96;background:#fff;border-radius:6px">${MS_thing(x.thing, W)}${row}</div>`;
}
const MS_is = x => /(glasses|scissors|pants|shoes)$/.test(x.thing) ? 'are' : 'is';   // Dec 10: "How many paper clips long are the sunglasses?"
const MS_q = x => x.kind === 'count' ? `How many ${x.units} long ${MS_is(x)} the ${x.thing}?` : x.kind === 'way' ? `Which is the correct way to measure the ${x.thing} using ${x.units}?` : `${MS_is(x) === 'are' ? 'Are' : 'Is'} the ${x.thing} ${x.n} ${x.units} long?`;
Object.assign(LT, {
  measure: {
    name: 'Measure with Units', cls: 'math',
    help: 'Measure things with units like shoes, paper clips or beans. On screen he counts how many units long something is and types the number, picks the correct way to measure (end to end: no gaps, no overlaps), or says whether a measurement with gaps is right.',
    schools: {
      '2026-12-10': { note: 'Same problems as the school sheet “Work with Length (D): Practice Length Measurements”: first, is the marker 11 pennies long? (no, the pennies overlap); then how many hands long is the jump rope (10), beads long is the safety pin (8), peas long is the celery stalk (19), craft sticks long is the clipboard (3), balls long is the golf club (14). The pictures are our own drawings, with the same counts as the sheet.', set: () => ({ heading: 'Practice Length Measurements', probs: 'over: marker | 11 pennies\ncount: jump rope | 10 hands\ncount: safety pin | 8 beads\ncount: celery stalk | 19 peas\ncount: clipboard | 3 craft sticks\ncount: golf club | 14 golf balls' }) },
      '2026-12-09': { note: 'Same problems as the school sheet “Work with Length (C): Measure with Different Units”: first, is the ribbon 5 dimes long? (no, there are gaps between the dimes); then how many shoes long is the bicycle (6), paper clips long is the feather (5), balls long is the bat (9), shells long is the towel (10). The pictures are our own drawings, with the same counts as the sheet.', set: () => ({ heading: 'Measure with Different Units', probs: 'gaps: ribbon | 5 dimes\ncount: bicycle | 6 shoes\ncount: feather | 5 paper clips\ncount: bat | 9 balls\ncount: towel | 10 shells' }) }
    },
    own: () => ({ heading: 'Measure with Units', probs: 'count: toothbrush | 8 buttons\nway: carrot | 7 beans' }),
    fields: () => [
      { k: 'heading', label: 'Title', type: 'text', help: 'Put “Quiz” in the title to make it a quiz on his day (after the worksheets).' },
      { k: 'probs', label: 'Problems', type: 'area', rows: 6, help: 'One per line. count: bicycle | 6 shoes (he types how many). way: carrot | 7 beans (he picks the end-to-end way, not gaps or overlaps). gaps: ribbon | 5 dimes (the units have gaps: is it 5 long?). over: marker | 11 pennies (the units overlap: is it 11 long?). Things: bicycle, feather, bat, towel, toothbrush, ribbon, carrot, marker, jump rope, safety pin, celery stalk, clipboard, golf club, sunglasses, spoon. Units: shoes, paper clips, balls, shells, buttons, beans, dimes, pennies, hands, beads, peas, craft sticks, golf balls, pasta.' }
    ],
    acts: () => [],
    title: c => (c.heading || '').trim() || 'Measure with Units',
    data: c => ({ heading: LT.measure.title(c), probs: MS_parse(c.probs), schoolQ: L_lines(c.schoolQ || '') }),
    check: d => d.probs.length ? '' : 'Type a problem, like “count: bicycle | 6 shoes”.'
  }
});
L_IDS.push('measure');
L_CLASS_OF.measure = 'math';

LT.measure.print = (d, exact) => L_sheetOf(nameDate() + title(d.heading, 'Measure.', star('#2563EB'), star('#F59E0B'))
  + `<div style="display:flex;flex-direction:column;gap:26px;padding:6px 20px">${d.probs.map((x, i) => `<div><div style="font:600 22px Andika,sans-serif;margin-bottom:8px"><b style="color:#2563EB">${i + 1}.</b> ${L_esc(MS_q(x))} ${x.kind === 'count' ? `<span style="display:inline-block;width:60px;border-bottom:2px solid #2563EB"></span> ${L_esc(x.units)}` : ''}</div>${x.kind === 'way' ? ['gaps', 'over', 'end'].map(h => `<div style="margin:6px 0 6px 30px">○ ${MS_board(x, h, 40)}</div>`).join('') : `<div style="padding-left:30px">${MS_board(x, x.kind === 'gaps' || x.kind === 'over' ? x.kind : 'end', 44)}</div>`}</div>`).join('')}</div>`, exact, { gap: 12 });

LT.measure.run = () => {
  const d = SD, P = /quiz/i.test(d.heading) ? 'Quiz' : 'Measure';
  const doOne = async (x, i, n) => {
    window.L_CUR_I = i;
    const q = MS_q(x);
    if (x.kind === 'count') {
      app.innerHTML = L_exactTag() + head(L_esc(q)) + L_count(i, n, 'Problem') + `<div style="text-align:center;margin:10px 0">${MS_board(x)}</div><button class="btn" id="hearQ">${SPK}Hear it again</button><div id="io"></div>`;
      const sq = () => say(`${q} Count the ${x.units}, then type the number.`, 0.9); $('hearQ').onclick = sq; sq();
      const r = await L_numpad(x.n, { hint: `Not quite. Touch each one of the ${x.units} as you count.`, once: typeof L_isSchoolQ === 'function' && L_isSchoolQ(q) });
      mark(P, q, r.ok, r.typed, String(x.n), null, { ...(r.noReveal ? { noReveal: true, ...(SD.fixOf ? { flag: true } : {}) } : {}), text: `${q} (${x.n} ${x.units} lined up end to end under it.)`, html: MS_board(x, 'end', 30) }, r.attempts);
      return;
    }
    const OV = x.kind === 'over';   // Dec 10: "Say whether the marker is 11 pennies long" (the pennies overlap)
    const opts = x.kind === 'way' ? L_shuf(['end', 'gaps', 'over']) : OV ? L_shuf(['over', 'yes', 'gaps']) : L_shuf(['gaps', 'yes', 'past']);
    const right = x.kind === 'way' ? 'end' : OV ? 'over' : 'gaps';
    const TXT = { end: 'End to end: no gaps, no overlaps', gaps: x.kind === 'way' ? 'With gaps between them' : `No. There are gaps between the ${x.units}.`, over: OV ? `No. The ${x.units} overlap.` : 'Overlapping (on top of each other)', yes: `Yes. There are ${x.n} ${x.units}.`, past: `No. The ${x.units} go past the end.` };
    const WHY = OV ? { gaps: `Look closely: there are no gaps. The ${x.units} are on top of each other: they overlap.`, yes: `Look closely: the ${x.units} overlap (they’re on top of each other), so we can’t count them as the length.` }
      : { gaps: `There are gaps between the ${x.units}. When we measure, the ${x.units} have to touch, with no gaps.`, over: `The ${x.units} are on top of each other. When we measure, they can’t overlap.`, yes: `Look closely: there are gaps between the ${x.units}, so we can’t count them as the length.`, past: `Look at the dashed lines: the ${x.units} don’t go past the end. The problem is the gaps between them.` };
    const card = o => x.kind === 'way' ? `<button class="ms-opt" data-o="${o}"><span class="s-chsnd" data-s="${o}">🔊</span>${MS_board(x, o, Math.max(24, Math.min(48, Math.floor(420 / x.n))))}</button>` : `<button class="ms-opt txt" data-o="${o}"><span class="s-chsnd" data-s="${o}">🔊</span>${L_esc(TXT[o])}</button>`;
    app.innerHTML = L_exactTag() + head(L_esc(q)) + L_count(i, n, 'Problem') + (x.kind !== 'way' ? `<div style="text-align:center;margin:10px 0">${MS_board(x, x.kind)}</div>` : '') + `<button class="btn" id="hearQ">${SPK}Hear it again</button><div class="message" id="msg"></div><div class="ms-opts" id="msO">${opts.map(card).join('')}</div>`;
    const sayOpt = o => say(x.kind === 'way' ? { end: `This one: the ${x.units} are end to end.`, gaps: `This one: there are gaps between the ${x.units}.`, over: `This one: the ${x.units} overlap.` }[o] : TXT[o], 0.9);
    const sq = () => say(x.kind === 'way' ? `${q} Tap the speaker to hear about each one.` : `Look at the ${x.thing} and the ${x.units}. ${q} ${opts.map(o => TXT[o]).join(' Or, ')}`, 0.9); $('hearQ').onclick = sq; sq();
    const tp = []; let nr = false;
    await new Promise(res => { $('msO').onclick = e => { const hs = e.target.closest('.s-chsnd'); if (hs) return sayOpt(hs.dataset.s); const b = e.target.closest('.ms-opt'); if (!b || b.classList.contains('nope')) return; const o = b.dataset.o; tp.push(o);
      if (o === right) { b.classList.add('good'); $('msO').onclick = null; const m = x.kind === 'way' ? `Yes! The ${x.units} go end to end: no gaps and no overlaps. The ${x.thing} ${MS_is(x)} ${x.n} ${x.units} long.` : `Yes! The ${x.thing} ${MS_is(x)} not ${x.n} ${x.units} long, because ${OV ? `the ${x.units} overlap` : `there are gaps between the ${x.units}`}.`; setMsg(m, 'good'); fb(m, 0.95); nextUp(3200).then(res); }
        else { if (typeof L_isSchoolQ === 'function' && L_isSchoolQ(q)) { $('msO').onclick = null; b.classList.add('nope'); shakeEl(b); { const m = SD.fixOf ? L_FIXMISS : L_NOREVEAL; setMsg(m, 'try'); fb(m, 0.95); } nr = true; nextUp(2000).then(res); return; } b.classList.add('nope'); shakeEl(b); setMsg(WHY[o] + ' Try again.', 'try'); fb(WHY[o] + ' Try again.', 0.95); } }; });
    mark(P, q, tp.length === 1 && !nr, tp.map(o => (x.kind === 'way' ? { end: 'end to end', gaps: 'gaps', over: 'overlapping' }[o] : TXT[o]) + (o === right ? '' : ' ✗')).join(' → '), TXT[right], null,   /* Dec 9 (Dylan: the right pick showed red in Parent Review): the answer is the same words as the choice */
     
      { ...(nr ? { noReveal: true, ...(SD.fixOf ? { flag: true } : {}) } : {}), text: q, html: x.kind === 'way' ? `<div>${opts.map(o => `<div style="margin:4px 0;padding:4px;border:3px solid ${o === right ? '#40C057' : tp.includes(o) ? '#FA5252' : '#CED4DA'};border-radius:10px">${MS_board(x, o, 26)}</div>`).join('')}</div>` : MS_board(x, OV ? 'over' : 'gaps', 30), choices: opts.map(o => TXT[o]) }, tp.map(o => TXT[o]));
  };
  PARTS = [{ name: P, run: async () => {
    await each(d.probs.length, i => new Promise(async done => { await doOne(d.probs[i], i, d.probs.length); done(); }));
    partDone(firstTry(P) + '.');
  } }];
  return { intro: `${d.heading}! Count the units, and remember: when we measure, the units go end to end, with no gaps and no overlaps.` };
};
if (L_IN_DO) { const st = document.createElement('style'); st.textContent = `
  .ms-opts { display:flex; flex-direction:column; gap:14px; align-items:center; margin:12px auto; width:min(760px,94vw); }
  .ms-opt { display:flex; align-items:center; gap:12px; padding:10px 14px; background:#fff; color:#1F2937; border:4px solid #CBD5E1; border-radius:16px; cursor:pointer; touch-action:manipulation; font:inherit; }
  .ms-opt.txt { font:600 22px Andika,sans-serif; width:100%; max-width:640px; text-align:left; }
  .ms-opt .s-chsnd { display:inline-grid; place-items:center; width:40px; height:40px; border-radius:50%; background:#1E3A5F; color:#fff; font-size:20px; flex:none; }
  .ms-opt.good { border-color:var(--good); box-shadow:0 0 0 5px rgba(34,197,94,.3); } .ms-opt.nope { opacity:.45; }
`; document.head.appendChild(st); }
