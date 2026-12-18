/* The Study: Science lessons (added Nov 9, 2026 for the 11/13/26 school day). Loaded after lessons.js by index.html and do.html.
   Four Seasons (match the season signs, then walk the Earth around the sun like the lamp-and-balloon demo), Seasonal Cycle (match the
   clues on the wheel, draw himself dressed for each season, then spin the wheel), and Quiz (any multiple-choice quiz with pictures; the
   11/13/26 one is the Seasons lesson assessment). The pictures are our own drawings, not the school's. */

/* ---------- pictures ---------- */
const S_SEASONS = ['summer', 'fall', 'winter', 'spring'];   // the order the Earth goes around the sun
const S_NAME = { summer: 'Summer', fall: 'Fall', winter: 'Winter', spring: 'Spring' };
const S_COL = { summer: '#F59E0B', fall: '#EA580C', winter: '#38BDF8', spring: '#22C55E' };
function S_art(k, size = 120) {
  const v = `width="${size}" height="${size}" viewBox="0 0 120 120"`;
  if (k === 'summer') return `<svg ${v} aria-label="Summer sun"><g stroke="#F59E0B" stroke-width="6" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<line x1="${60 + 36 * Math.cos(a)}" y1="${60 + 36 * Math.sin(a)}" x2="${60 + 52 * Math.cos(a)}" y2="${60 + 52 * Math.sin(a)}"/>`; }).join('')}</g><circle cx="60" cy="60" r="28" fill="#FACC15" stroke="#F59E0B" stroke-width="4"/><circle cx="51" cy="56" r="3" fill="#92400E"/><circle cx="69" cy="56" r="3" fill="#92400E"/><path d="M49 67 Q60 76 71 67" stroke="#92400E" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
  if (k === 'fall') return `<svg ${v} aria-label="Fall tree"><path d="M56 108 L58 70 L48 58 M58 74 L70 60 M60 108 L62 70" stroke="#7C4A1E" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="#EA580C"><circle cx="42" cy="44" r="16"/><circle cx="62" cy="34" r="18"/><circle cx="80" cy="48" r="15"/></g><g fill="#F59E0B"><circle cx="54" cy="52" r="11"/><circle cx="74" cy="30" r="9"/></g><g fill="#DC2626"><path d="M24 82 q6 -8 12 0 q-6 8 -12 0z"/><path d="M88 74 q6 -8 12 0 q-6 8 -12 0z"/><path d="M34 104 q6 -8 12 0 q-6 8 -12 0z"/></g><path d="M74 102 q6 -8 12 0 q-6 8 -12 0z" fill="#F59E0B"/><line x1="10" y1="110" x2="110" y2="110" stroke="#A16207" stroke-width="3"/></svg>`;
  if (k === 'winter') return `<svg ${v} aria-label="Winter snow"><path d="M4 96 Q60 80 116 98 L116 116 L4 116Z" fill="#E0F2FE" stroke="#7DD3FC" stroke-width="2"/><circle cx="60" cy="82" r="16" fill="#fff" stroke="#94A3B8" stroke-width="2"/><circle cx="60" cy="58" r="11" fill="#fff" stroke="#94A3B8" stroke-width="2"/><circle cx="56" cy="56" r="1.8" fill="#1F2937"/><circle cx="64" cy="56" r="1.8" fill="#1F2937"/><path d="M60 59 l7 2 l-7 2z" fill="#F97316"/><rect x="50" y="42" width="20" height="6" fill="#1F2937"/><rect x="54" y="32" width="12" height="11" fill="#1F2937"/>${[[18, 18], [40, 30], [92, 22], [100, 52], [22, 58], [84, 40], [30, 82], [96, 76], [70, 14], [12, 38]].map(([x, y]) => `<g stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round"><line x1="${x - 5}" y1="${y}" x2="${x + 5}" y2="${y}"/><line x1="${x}" y1="${y - 5}" x2="${x}" y2="${y + 5}"/><line x1="${x - 3.5}" y1="${y - 3.5}" x2="${x + 3.5}" y2="${y + 3.5}"/><line x1="${x - 3.5}" y1="${y + 3.5}" x2="${x + 3.5}" y2="${y - 3.5}"/></g>`).join('')}</svg>`;
  if (k === 'spring') return `<svg ${v} aria-label="Spring flowers">${[[30, 52, '#EC4899'], [62, 38, '#A855F7'], [92, 56, '#F43F5E']].map(([x, y, c]) => `<line x1="${x}" y1="${y}" x2="${x}" y2="112" stroke="#16A34A" stroke-width="5"/><path d="M${x} ${y + 34} q12 -10 18 0 q-10 6 -18 0z" fill="#22C55E"/>${Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3; return `<circle cx="${x + 11 * Math.cos(a)}" cy="${y + 11 * Math.sin(a)}" r="8" fill="${c}"/>`; }).join('')}<circle cx="${x}" cy="${y}" r="7" fill="#FACC15"/>`).join('')}<path d="M86 14 q6 -6 12 0 q6 -6 12 0" stroke="#64748B" stroke-width="2" fill="none"/><circle cx="16" cy="18" r="8" fill="#FDE68A"/></svg>`;
  if (k === 'sun') return S_art('summer', size);
  // Dec 2, 2026 (By the Light of the Moon): moon shapes and fruit
  if (k === 'crescent') return `<svg ${v} aria-label="Crescent moon"><path d="M74 16 A44 44 0 1 0 74 104 A52 52 0 0 1 74 16 Z" fill="#FDE68A" stroke="#CA8A04" stroke-width="3"/></svg>`;
  if (k === 'halfmoon') return `<svg ${v} aria-label="Half moon"><path d="M60 20 A40 40 0 0 1 60 100 Z" fill="#FDE68A" stroke="#CA8A04" stroke-width="3"/><path d="M60 20 A40 40 0 0 0 60 100" fill="none" stroke="#CBD5E1" stroke-width="3" stroke-dasharray="5 5"/></svg>`;
  if (k === 'fullmoon') return `<svg ${v} aria-label="Full moon"><circle cx="60" cy="60" r="40" fill="#FDE68A" stroke="#CA8A04" stroke-width="3"/><circle cx="46" cy="48" r="7" fill="#FCD34D"/><circle cx="70" cy="72" r="10" fill="#FCD34D"/><circle cx="74" cy="42" r="5" fill="#FCD34D"/></svg>`;
  if (k === 'newmoon') return `<svg ${v} aria-label="New moon"><circle cx="60" cy="60" r="40" fill="#33305E" stroke="#94A3B8" stroke-width="3" stroke-dasharray="7 6"/></svg>`;   // Dec 3: dark, we can hardly see it
  if (k === 'banana') return `<svg ${v} aria-label="Banana"><path d="M22 40 Q30 96 92 92 Q104 90 100 82 Q50 84 34 34 Q30 26 22 40 Z" fill="#FACC15" stroke="#A16207" stroke-width="3" stroke-linejoin="round"/><path d="M24 36 L20 26" stroke="#713F12" stroke-width="5" stroke-linecap="round"/><circle cx="99" cy="86" r="3" fill="#713F12"/></svg>`;
  if (k === 'orange') return `<svg ${v} aria-label="Orange"><circle cx="60" cy="66" r="38" fill="#FB923C" stroke="#C2410C" stroke-width="3"/><g fill="#EA580C">${[[46, 56], [70, 52], [58, 80], [78, 74], [42, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g><path d="M60 28 Q74 14 88 22 Q76 34 60 28 Z" fill="#22C55E" stroke="#15803D" stroke-width="2"/></svg>`;
  if (k === 'apple') return `<svg ${v} aria-label="Apple"><path d="M60 38 Q40 24 26 40 Q12 62 30 92 Q44 110 60 98 Q76 110 90 92 Q108 62 94 40 Q80 24 60 38 Z" fill="#EF4444" stroke="#991B1B" stroke-width="3"/><path d="M60 38 Q60 24 66 16" stroke="#713F12" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M64 28 Q80 16 90 26 Q78 36 64 28 Z" fill="#22C55E" stroke="#15803D" stroke-width="2"/></svg>`;
  if (k === 'moon') return `<svg ${v} aria-label="Moon"><circle cx="60" cy="60" r="40" fill="#E5E7EB" stroke="#94A3B8" stroke-width="3"/><circle cx="46" cy="48" r="7" fill="#CBD5E1"/><circle cx="70" cy="72" r="10" fill="#CBD5E1"/><circle cx="74" cy="42" r="5" fill="#CBD5E1"/></svg>`;
  if (k === 'mars') return `<svg ${v} aria-label="Mars"><circle cx="60" cy="60" r="40" fill="#DC6B3C" stroke="#9A3412" stroke-width="3"/><circle cx="48" cy="50" r="8" fill="#B4532A"/><circle cx="72" cy="70" r="6" fill="#B4532A"/></svg>`;
  if (k === 'earth') return `<svg ${v} aria-label="Earth"><circle cx="60" cy="60" r="40" fill="#3B82F6" stroke="#1E3A8A" stroke-width="3"/><path d="M38 40 q12 -8 20 2 q-4 10 -14 8 q-8 6 -6 -10z M64 62 q14 -6 20 6 q-6 16 -18 10z" fill="#22C55E"/></svg>`;
  if (k === 'clock') return `<svg ${v} aria-label="Clock"><circle cx="60" cy="60" r="44" fill="#fff" stroke="#1E3A5F" stroke-width="5"/><line x1="60" y1="60" x2="60" y2="30" stroke="#1E3A5F" stroke-width="5" stroke-linecap="round"/><line x1="60" y1="60" x2="80" y2="70" stroke="#1E3A5F" stroke-width="4" stroke-linecap="round"/></svg>`;
  if (k === 'calendar') return `<svg ${v} aria-label="Calendar"><rect x="18" y="24" width="84" height="80" rx="8" fill="#fff" stroke="#1E3A5F" stroke-width="4"/><rect x="18" y="24" width="84" height="20" rx="6" fill="#DC2626"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${26 + (i % 4) * 19}" y="${52 + Math.floor(i / 4) * 16}" width="12" height="10" fill="#CBD5E1"/>`).join('')}</svg>`;
  if (k === 'gauge') return `<svg ${v} aria-label="Rain gauge"><path d="M30 14 H90 L66 40 H54Z" fill="#BFDBFE" stroke="#1E3A8A" stroke-width="3"/><path d="M40 38 V100 Q40 110 50 110 H70 Q80 110 80 100 V38" fill="#E0F2FE" stroke="#1E3A8A" stroke-width="3"/><path d="M42 72 H78 V100 Q78 108 70 108 H50 Q42 108 42 100Z" fill="#60A5FA"/>${[50, 62, 74, 86, 98].map(y => `<line x1="66" y1="${y}" x2="80" y2="${y}" stroke="#1E3A8A" stroke-width="2.5"/>`).join('')}</svg>`;
  if (k === 'thermo') return `<svg ${v} aria-label="Thermometer"><rect x="50" y="10" width="20" height="82" rx="10" fill="#fff" stroke="#1E3A5F" stroke-width="4"/><circle cx="60" cy="96" r="16" fill="#DC2626" stroke="#1E3A5F" stroke-width="4"/><rect x="56" y="40" width="8" height="56" fill="#DC2626"/>${[24, 36, 48, 60, 72].map(y => `<line x1="72" y1="${y}" x2="84" y2="${y}" stroke="#1E3A5F" stroke-width="3"/>`).join('')}</svg>`;
  if (k === 'vane') return `<svg ${v} aria-label="Wind vane"><line x1="60" y1="40" x2="60" y2="112" stroke="#334155" stroke-width="5"/><path d="M18 40 H92" stroke="#1F2937" stroke-width="5"/><path d="M92 30 L112 40 L92 50Z" fill="#1F2937"/><path d="M18 26 L34 40 L18 54Z" fill="#F59E0B"/><text x="60" y="80" text-anchor="middle" font-family="Fredoka" font-size="16" font-weight="700" fill="#334155">N</text></svg>`;
  if (k === 'cloud') return `<svg ${v} aria-label="Cloudy and windy"><g fill="#CBD5E1" stroke="#64748B" stroke-width="3"><path d="M24 70 Q14 50 36 46 Q40 24 64 30 Q84 20 92 44 Q112 46 104 70Z"/></g><g stroke="#38BDF8" stroke-width="4" stroke-linecap="round" fill="none"><path d="M16 86 H80 q12 0 12 -10"/><path d="M28 100 H96 q12 0 12 10"/></g></svg>`;
  if (k === 'tilt') return `<svg ${v} aria-label="Tilted Earth getting sunlight"><circle cx="18" cy="60" r="14" fill="#FACC15"/><g stroke="#FACC15" stroke-width="3">${[44, 60, 76].map(y => `<line x1="34" y1="${y}" x2="62" y2="${y}"/>`).join('')}</g><circle cx="84" cy="60" r="26" fill="#3B82F6" stroke="#1E3A8A" stroke-width="3"/><line x1="70" y1="28" x2="98" y2="92" stroke="#1F2937" stroke-width="3"/></svg>`;
  return '';
}
// a picture for a quiz choice: by the words in it
function S_choicePic(t) {
  const x = String(t).toLowerCase();
  if (/space station|\babove\b/.test(x)) return '';   // Dec 14 (Women in Space): the sentence answers share one picture above the choices
  if (/rain gauge|how much rain/.test(x)) return 'gauge'; if (/thermometer|how hot/.test(x)) return 'thermo'; if (/wind vane/.test(x)) return 'vane';   // Nov 20 (The Rain Catcher)
  if (/cloudy|windy/.test(x)) return 'cloud';
  if (/^(a )?banana/.test(x)) return 'banana'; if (/^(an )?orange/.test(x)) return 'orange'; if (/^(an )?apple/.test(x)) return 'apple';   // Dec 2 (By the Light of the Moon)
  if (/crescent/.test(x)) return 'crescent'; if (/new moon/.test(x)) return 'newmoon'; if (/half moon/.test(x)) return 'halfmoon'; if (/full moon/.test(x)) return 'fullmoon';
  if (/\bsummer\b/.test(x)) return 'summer'; if (/\b(fall|autumn)\b/.test(x)) return 'fall'; if (/\bwinter\b/.test(x)) return 'winter'; if (/\bspring\b/.test(x)) return 'spring';
  if (/tip|tilt/.test(x)) return 'tilt'; if (/\bsun\b/.test(x)) return 'sun'; if (/moon/.test(x)) return 'moon'; if (/mars/.test(x)) return 'mars';
  if (/day|hour/.test(x)) return 'clock'; if (/week|year|month/.test(x)) return 'calendar'; if (/earth/.test(x)) return 'earth';
  return '';
}

/* Dec 14, 2026 (school quiz "7.08 Check-In: Women in Space (A)": "What does the illustration show?"): a picture for a quiz question, by
   its words. S_qPic(question) is shown above the choices in the quiz, the Learn-it practice, the warm-ups and Check It.
   S_above(top, bottom, distance) draws one thing above another with a dashed line and its distance, like the school's illustration. */
function S_above(top, bot, dist, size = 260) {
  const [te, tl] = top, [be, bl] = bot;
  return `<svg width="${size}" height="${Math.round(size * 1.25)}" viewBox="0 0 200 250" role="img" aria-label="${L_esc(tl)} and ${L_esc(bl)}, ${L_esc(dist)} apart"><rect x="0" y="0" width="200" height="250" rx="16" fill="#1E3A8A"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${(i * 53) % 190 + 6}" cy="${(i * 37) % 230 + 8}" r="1.6" fill="#BFDBFE"/>`).join('')}<text x="62" y="56" text-anchor="middle" font-size="54">${te}</text><text x="62" y="84" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="15" fill="#fff">${L_esc(tl)}</text><path d="M96 46 Q160 110 120 190" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="7 6"/><text x="150" y="104" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="17" fill="#fff" transform="rotate(38 150 104)">${L_esc(dist)}</text><text x="100" y="212" text-anchor="middle" font-size="62">${be}</text><text x="100" y="242" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="15" fill="#fff">${L_esc(bl)}</text></svg>`;
}
const S_QPICS = [
  [/^what does the illustration show\?$/i, () => S_above(['🛰️', 'space station'], ['🌍', 'earth'], '200 miles')],
  [/illustration of the kite/i, () => S_above(['🪁', 'kite'], ['🧒', 'boy'], '10 feet')],
  [/illustration of the airplane/i, () => S_above(['✈️', 'airplane'], ['🏠', 'house'], '5 miles')],
  [/illustration of the bird/i, () => S_above(['🐦', 'bird'], ['🐈', 'cat'], '30 feet')],
  [/illustration of the balloon/i, () => S_above(['🎈', 'balloon'], ['🐕', 'dog'], '100 feet')],
  [/^look at the illustration\./i, () => S_above(['🛰️', 'space station'], ['🌍', 'earth'], '200 miles')]
];
function S_qPic(q, size = 230) { const t = String(q || '').replace(/\*\*/g, '').trim(), f = S_QPICS.find(([re]) => re.test(t)); return f ? `<div class="s-qpic" style="text-align:center;margin:6px 0">${f[1]().replace(/width="260" height="325"/, `width="${size}" height="${Math.round(size * 1.25)}"`)}</div>` : ''; }

/* ---------- worksheet definitions ---------- */
// "question | choice | choice | answer // why", one per line; a line starting with ! asks him to say his answer out loud first
function S_quizParse(t) {
  return String(t || '').split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    const sp = l.match(/^spell\s*:\s*([a-z'’ -]+)$/i);   // Dec 9, 2026 (school quiz "7.05 Spelling List 5"): he hears the word and types it
    if (sp) { const w = sp[1].trim().toLowerCase(); return { spell: true, q: `Spell: ${w}`, choices: [], answer: w, why: '' }; }
    const om = l.match(/^(order|multi)\s*:\s*(.+)$/i);   // Dec 18, 2026 (school quiz "3.07 The Water Cycle"): put in order / pick every right one
    if (om) { const [m0, w0 = ''] = om[2].split('//'), p0 = m0.split('|').map(x => x.trim()).filter(Boolean); if (p0.length < 3) return null;
      if (om[1].toLowerCase() === 'order') return { q: p0[0], choices: p0.slice(1), answer: p0.slice(1).join(' → '), why: w0.trim(), order: true };
      const ch = p0.slice(1).map(x => x.replace(/^\*\s*/, '')), right = p0.slice(1).filter(x => x.startsWith('*')).map(x => x.replace(/^\*\s*/, ''));
      return right.length ? { q: p0[0], choices: ch, answer: right.join(', '), why: w0.trim(), multi: true } : null; }
    const say = l.startsWith('!'); if (say) l = l.slice(1).trim();
    const [main, why = ''] = l.split('//'), p = main.split('|').map(x => x.trim()).filter(Boolean);
    if (p.length < 4) return null;
    const ans = p[p.length - 1], choices = p.slice(1, -1);
    return { q: p[0], choices, answer: choices.find(c => c.toLowerCase() === ans.toLowerCase()) || choices[0], why: why.trim(), say };
  }).filter(Boolean);
}
/* Dec 18, 2026: order / multi questions (also found from a saved answer, for Learn It Again: "a → b → c" or "a, b, c" of its choices) */
function S_special(q) {
  if (q.order) return 'order'; if (q.multi) return 'multi';
  const a = String(q.answer || ''), ch = q.choices || [];
  if (a.includes(' → ') && a.split(' → ').every(x => ch.includes(x))) return 'order';
  if (!ch.includes(a) && a.includes(', ') && a.split(', ').every(x => ch.includes(x))) return 'multi';
  return '';
}
// draws in #io; resolves { his, ok } when he taps Check (one try)
function S_askSpecial(q, kind) {
  return new Promise(res => {
    const n = q.choices.length; let mix = L_shuf(q.choices); for (let t = 0; t < 6 && kind === 'order' && mix.join('|') === q.choices.join('|'); t++) mix = L_shuf(q.choices);
    const slots = [], picked = new Set();
    const draw = () => {
      $('io').innerHTML = (kind === 'order' ? `<div class="s-slots">${Array.from({ length: n }, (_, k) => `<button class="s-slot${slots[k] != null ? ' full' : ''}" data-u="${k}"><b>${k + 1}</b>${slots[k] != null ? L_esc(mix[slots[k]]) : ''}</button>`).join('')}</div><div class="message" style="font-size:18px">Tap them in order: 1st, 2nd, 3rd… Tap a box to take one back.</div>` : `<div class="message" style="font-size:18px">Tap every right answer. Tap again to take it back.</div>`)
        + `<div class="ls-choices${mix.every(c => c.length < 24) ? ' row2' : ''}" id="ch">${mix.map((c, j) => kind === 'order' && slots.includes(j) ? '' : `<button data-c="${j}" class="${picked.has(j) ? 's-on' : ''}"><span class="s-chsnd" data-s="${j}" title="Hear it">🔊</span>${kind === 'multi' ? `<span class="s-box">${picked.has(j) ? '✓' : ''}</span>` : ''}${L_esc(c)}</button>`).join('')}</div>`
        + `<div class="row acts"><button class="btn big primary" id="sChk"${(kind === 'order' ? slots.length < n : !picked.size) ? ' disabled' : ''}>Check ✓</button></div>`;
    };
    draw();
    $('io').onclick = e => {
      const hs = e.target.closest('.s-chsnd'); if (hs) { say(mix[+hs.dataset.s], 0.9); return; }
      const u = e.target.closest('[data-u]'); if (u) { const k = +u.dataset.u; if (slots[k] != null) { slots.splice(k, 1); draw(); } return; }
      const b = e.target.closest('[data-c]'); if (b) { const j = +b.dataset.c; if (kind === 'order') slots.push(j); else picked.has(j) ? picked.delete(j) : picked.add(j); say(mix[j], 0.95); draw(); return; }
      if (e.target.closest('#sChk')) {
        $('io').onclick = null; $('io').querySelectorAll('button').forEach(x => { x.disabled = true; }); $('sChk').remove();
        const his = kind === 'order' ? slots.map(j => mix[j]).join(' → ') : q.choices.filter(c => [...picked].some(j => mix[j] === c)).join(', ');
        res({ his, ok: his === q.answer });
      }
    };
  });
}
/* Dec 9, 2026 (Dylan: he missed the Eagle on the Moon text-structure question, "some help… before the quiz… nothing long"): optional
   Learn It First cards, shown and read before the quiz. A plain line is a card ("**word**" = bold); a line with | is a practice tap
   (question | choice | choice | answer // why): a wrong tap says why and he tries again. Practice isn't graded (L_free). */
// Dec 10, 2026 (Dylan: "I don't want him to memorize the answer… I want him to learn"): the school quiz's own questions
function S_isSchoolQ(d, q) { const k = String(q || '').trim().toLowerCase(); return L_lines((d && d.schoolQ || []).join('\n')).some(s => s.toLowerCase() === k); }
// the retake written with a school quiz: retake: { 'question': { teach: learn lines (cards + practice taps), warm: quiz lines (NEW questions on the same skill) } }
// The lesson and warm-ups never give away the school question's answer.
function S_retakeFor(q, answer) {
  const k = String(q || '').trim().toLowerCase(), a = String(answer || '').trim().toLowerCase();
  const srcs = [...Object.values(LT.quiz.schools || {}), ...(typeof L_PLANNED === 'undefined' ? [] : L_PLANNED.filter(p => p.tool === 'quiz' && p.set))];   // Dec 10: a planned school quiz (📝 Making Fair Decisions) can carry its own retake
  for (const sc of srcs) {
    let c; try { c = sc.set(); } catch (e) { continue; } const r = c.retake && Object.entries(c.retake).find(([x]) => x.trim().toLowerCase() === k);
    if (!r) continue;
    const f = S_quizParse(c.questions).find(x => x.q.toLowerCase() === k); if (f && a && f.answer.toLowerCase() !== a) continue;
    return { teach: S_learnParse(r[1].teach || ''), warm: S_quizParse(r[1].warm || '') };
  }
  return null;
}
function S_learnParse(t) {
  return String(t || '').split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    if (!l.includes('|')) return { card: l };
    const [main, why = ''] = l.split('//'), p = main.split('|').map(x => x.trim()).filter(Boolean); if (p.length < 4) return { card: l };
    const ans = p[p.length - 1], choices = p.slice(1, -1);
    return { q: p[0], choices, answer: choices.find(c => c.toLowerCase() === ans.toLowerCase()) || choices[0], why: why.trim() };
  });
}
Object.assign(LT, {
  seasons: {
    name: 'Four Seasons', cls: 'science',
    help: 'Season signs and a walk around the sun. On screen he drags each season’s name onto its picture, then walks the Earth around the sun (like the lamp and balloon): at each season he hears what changes and answers a question. Printed, it’s the four signs to cut out for the lamp demo.',
    schools: {
      '2026-11-13': { note: 'The “Four Seasons Signs” sheet and the lamp-and-balloon demo from the Seasons lesson. The pictures are our own drawings.', set: () => ({ heading: 'Four Seasons', match: true, walk: true }) }
    },
    own: () => ({ heading: 'Four Seasons', match: true, walk: true }),
    fields: () => [
      { k: 'heading', label: 'Title', type: 'text' },
      { k: 'match', label: 'Match the season signs (drag each name onto its picture)', type: 'check' },
      { k: 'walk', label: 'Walk the Earth around the sun (a fact and a question at each season)', type: 'check' }
    ],
    acts: () => [],
    title: c => (c.heading || '').trim() || 'Four Seasons',
    data: c => ({ heading: LT.seasons.title(c), match: !!c.match, walk: !!c.walk }),
    check: d => d.match || d.walk ? '' : 'Pick at least one part.'
  },
  seacycle: {
    name: 'Seasonal Cycle', cls: 'science',
    help: 'The seasonal cycle wheel. On screen he drags each season onto its clue, draws himself dressed for each season, then spins the wheel (made from his drawings) to the season it asks for. Printed, it’s the wheel to cut out.',
    schools: {
      '2026-11-13': { note: 'The “Seasonal Cycle” wheel from the Seasons lesson (the paper plate wheel), on screen. The clue sentences are our own words.', set: () => ({ heading: 'Seasonal Cycle', draw: true, spin: true }) }
    },
    own: () => ({ heading: 'Seasonal Cycle', draw: true, spin: true }),
    fields: () => [
      { k: 'heading', label: 'Title', type: 'text' },
      { k: 'draw', label: 'Draw himself dressed for each season', type: 'check' },
      { k: 'spin', label: 'Turn the window to each season', type: 'check' }
    ],
    acts: () => [],
    title: c => (c.heading || '').trim() || 'Seasonal Cycle',
    data: c => ({ heading: LT.seacycle.title(c), draw: !!c.draw, spin: !!c.spin }),
    check: () => ''
  },
  quiz: {
    name: 'Quiz', cls: 'science',
    help: 'A picture quiz: each question is read to him, he taps an answer, and if it’s wrong he sees the right one and why. Questions that start with ! ask him to say his answer out loud first (recorded). Grade = right the first time.',
    schools: {
      '2026-11-13': { note: 'The 7 questions of the Seasons “Lesson Assessment”, with the answer key’s answers. The wrong choices are ours.', set: () => ({ heading: 'Seasons Quiz', questions: [
        'During what season does the sun shine most directly on us, making it very warm? | spring | summer | fall | winter | summer // In summer, the sun shines most directly on us.',
        'How long does it take for the Earth to spin once on its axis? | one day (24 hours) | one week | one year | one day (24 hours) // One spin takes one day: 24 hours.',
        'What does the Earth orbit around once every 365 days? | the moon | the sun | Mars | the sun // The Earth goes around the sun once a year: 365 days.',
        '!Why is summer hotter than winter? | Our part of Earth is tipped toward the sun | The Earth is closer to the sun | The sun gets bigger in summer | Our part of Earth is tipped toward the sun // In summer our part of the Earth is tipped toward the sun, so we get more direct sunlight and it gets hotter.',
        'What season is very cold and snowy? | summer | winter | spring | winter // Winter is the cold, snowy season.',
        'The weather gets warmer and it rains more during which season? | fall | winter | spring | spring // In spring it gets warmer and rains more.',
        'The weather gets cooler and leaves change colors during which season? | spring | fall | summer | fall // In fall it gets cooler and the leaves change colors.'
      ].join('\n') }) },
      '2026-11-20': { note: 'The 3 questions of “The Rain Catcher” Lesson Assessment, with the answer key’s answers. The wrong choices are ours. Question 3 (“accept any reasonable answer”) has him say his own weather observations out loud first (recorded for you), then tap the one that is about the weather.', set: () => ({ heading: 'The Rain Catcher Quiz', questions: [
        'What is the name of this tool you made? | a thermometer | a rain gauge | a wind vane | a rain gauge // It’s a rain gauge. It catches rain so we can measure how much fell.',
        'What are the markings on the side of the rain gauge used for? | to measure how much rain fell | to tell how hot it is | to make it look nice | to measure how much rain fell // The marks measure how much rain has fallen, in centimeters.',
        '!What are some of the weather observations you made today? Say yours, then tap the one that is about the weather. | It is cloudy and windy | I ate cereal | My shoes are blue | It is cloudy and windy // A weather observation tells about the weather: sun, clouds, rain, wind, hot or cold.'
      ].join('\n') }) },
      '2026-12-03': { note: 'For the school quiz “7.02 Check-In: By the Light of the Moon (B)” (What is the last phase of the moon? full moon / half moon / new moon). He first watches the moon go new → crescent → half → full moon, then answers. Question 1 is the school’s question (answer: full moon; fixed 2:4x PM, it first said new moon); the other two are ours. A wrong pick shows it next to the right moon and he tries again (stars = first try only).', set: () => ({ heading: 'Moon Phases Quiz', schoolQ: 'What is the last phase of the moon?', moon: true, phases: true, questions: [
        'What is the last phase of the moon? | full moon | half moon | new moon | full moon // The moon goes from a dark new moon, to a thin crescent, to a half moon. Last comes the full moon: big and round!',
        'Which one is a full moon? | half moon | full moon | new moon | full moon // A full moon is big and round. We see all of it.',
        'Which moon is dark, so we can hardly see it? | full moon | new moon | crescent moon | new moon // At the new moon the bright side faces away from us, so it looks dark.'
      ].join('\n') }) },
      '2026-12-07': { note: 'For the school quiz “7.03 Check-In: Planets (A)” (The book of planets says Venus is the hottest planet. What does the word “hottest” mean? the least hot / warm / the most hot). Question 1 is the school’s question with its own choices (answer: the most hot, because –est means the most); the other two are ours, with the same –est idea.', set: () => ({ heading: 'Planets Check-In Quiz', schoolQ: 'The book of planets says Venus is the hottest planet. What does the word “hottest” mean?', questions: [
        'The book of planets says Venus is the hottest planet. What does the word “hottest” mean? | the least hot | warm | the most hot | the most hot // When a word ends in –est, it means the MOST. Hottest means the most hot. Venus is hotter than all the other planets!',
        'Jupiter is the biggest planet. What does “biggest” mean? | the most big | a little big | the least big | the most big // Biggest means the most big. Jupiter is bigger than all the other planets.',
        'Which word means the most cold? | cold | colder | coldest | coldest // –est means the most. Coldest means the most cold.'
      ].join('\n') }) },
      '2026-12-15': { note: 'For the school quiz “7.09 Check-In: Women in Space (B)” (What happens first? Ellen Ochoa flies to the space station / Kathryn Sullivan walks in space / Sally Ride flies on the space shuttle). Question 1 is the school’s question with its own choices (answer: Sally Ride flies on the space shuttle, 1983; Kathryn Sullivan walked in space in 1984; Ellen Ochoa flew to the space station in 1999); the other two are ours, about putting things in order. The school question has a retake (first means earliest: the smallest year, the left end of a timeline).', set: () => ({ heading: 'Women in Space Check-In Quiz (B)', schoolQ: 'What happens first?', retake: {   // Dec 15: no answer shown on a miss; the fix-it teaches first = earliest year
        'What happens first?': {
          teach: [
            '**First** means the thing that happened **before** all the others.',
            'Look at the **years**. The **smallest** year happened first. 1983 came before 1984, and 1984 came before 1999.',
            'On a **timeline**, the first thing is at the **start**, on the left. Then the next thing, then the last.',
            'Which happened first? | Mia turned 6 in 2025. | Mia turned 5 in 2024. | Mia turned 7 in 2026. | Mia turned 5 in 2024. // 2024 is the smallest year, so it happened first. She turned 5 before she turned 6 or 7.',
            'Now think about the three women in space. Who went first?'
          ].join('\n'),
          warm: [
            'Which comes first? | lunch | breakfast | dinner | breakfast // Breakfast is the first meal of the day. Then lunch, then dinner.',
            'Which happened first? | A rocket landed in 1990. | A rocket landed in 1970. | A rocket landed in 1980. | A rocket landed in 1970. // 1970 is the smallest year, so it happened first.',
            'Sally Ride flew in 1983. Kathryn Sullivan walked in space in 1984. Who went first? | Sally Ride | Kathryn Sullivan | Sally Ride // 1983 is before 1984, so Sally Ride went first.'
          ].join('\n')
        }
      }, questions: [
        'What happens first? | Ellen Ochoa flies to the space station. | Kathryn Sullivan walks in space. | Sally Ride flies on the space shuttle. | Sally Ride flies on the space shuttle. // Sally Ride flew on the space shuttle in 1983. Kathryn Sullivan walked in space in 1984. Ellen Ochoa flew to the space station in 1999. 1983 is first!',
        'Who was the first American woman in space? | Sally Ride | Ellen Ochoa | Kathryn Sullivan | Sally Ride // Sally Ride flew on the space shuttle in 1983. She was the first American woman in space.',
        'What does first mean? | It happened before all the others. | It happened last. | It happened in the middle. | It happened before all the others. // First means before all the others. Last means after all the others.'
      ].join('\n') }) },
      '2026-12-18': { note: 'K12 Science 3.07 The Water Cycle, flipped so he shows The Study instead of you: Learn It First (what a cycle is, cycles in nature, the 4 keywords, how a hailstone gets its layers, the bowl-and-mug model shown in words so no hot water is needed), then 8 tap-the-answer questions from the lesson’s Think It Through (Hailstones, Watch It Happen, Water Changes, Play Precipitation; trimmed so his day isn’t too long). The hailstone’s trip is put in order. Skipped (need you there): Day 7 of the My Weather Observations chart outside, and the clay hailstone. Wrong choices and wording of our own questions are ours.', set: () => ({ heading: 'The Water Cycle: Show What You Know', learn: [
        'A **cycle** is something that happens **over and over again**, like day and night, or the seasons.',
        '**Evaporate**: when water is **heated**, it changes from a liquid into a gas called **water vapor**. The water vapor goes **up** into the air.',
        '**Condense**: when water vapor **cools down**, it changes back into tiny drops of **liquid water**. Lots of tiny drops together make a **cloud**.',
        '**Precipitation**: water that falls from the clouds as **rain**, **snow**, **sleet**, or **hail**.',
        'A **hailstone** starts as a **water droplet** in a big, cold storm cloud.',
        'Strong winds push it **up** where it is very cold, and it **freezes**. It falls **down**, gets wet, and gets pushed **up** again. Every trip up adds a new **layer of ice**. When it gets **too heavy**, it falls as **hail**.',
        'In the model (a bowl of hot water, an empty mug in the middle, plastic wrap on top), the hot water **evaporates** and rises. The water vapor touches the cool plastic wrap and **condenses** into little **drops**. The drops get big and heavy and **fall**, some right into the empty mug, like rain!'
      ].join('\n'), questions: [
        'Which one is a cycle in nature? | The moon changes shape, then starts over again every month. | A balloon pops. | A cookie gets eaten. | The moon changes shape, then starts over again every month. // The moon changes from new to full and back again, over and over. Spring flowers that grow, die back, and come back the next spring are a cycle too.',
        'How do hailstones get all of their layers? | They go up and down in the cold cloud, and each trip up adds a layer of ice. | They roll around in the snow. | Someone paints them. | They go up and down in the cold cloud, and each trip up adds a layer of ice. // Wind pushes the hailstone up and down. Each time it goes up into the cold air, a new layer of ice freezes on it.',
        'order: Put the hailstone’s trip in order. | A water droplet is in a big storm cloud. | Wind pushes it up where it is cold, and it freezes. | It goes up and down again and again, and gets a new layer of ice each time. | It gets too heavy and falls to the ground as hail. // First a droplet, then it freezes, then it gets more layers going up and down, and last it is too heavy and falls.',
        'You’ve learned about rain and hail falling from clouds down to the ground. What are the two other important types of falling water called? | snow and sleet | clouds and fog | lakes and rivers | snow and sleet // The four types of precipitation are rain, snow, sleet, and hail.',
        'What formed on the plastic wrap at the top of the bowl? | drops of water | ice cubes | dust | drops of water // The water vapor cooled on the plastic wrap and condensed into drops of water.',
        'What change is caused by heating? | Liquid water evaporates into water vapor. | Water vapor turns into drops. | Water freezes into ice. | Liquid water evaporates into water vapor. // Heat makes water evaporate. Heat also melts ice.',
        'Can the changes from heating and cooling be reversed (changed back)? | Some can and some can’t. Ice can melt and freeze again, but a cooked egg can’t turn back. | All of them can always change back. | None of them can ever change back. | Some can and some can’t. Ice can melt and freeze again, but a cooked egg can’t turn back. // Water can change back and forth: melt and freeze, evaporate and condense. But some changes, like cooking an egg or baking a cake, can’t be undone.',
        'In the water cycle, which step is when clouds form? | condensation | evaporation | precipitation | condensation // Water vapor cools and condenses into tiny drops. Lots of drops make a cloud.'
      ].join('\n') }) },
      '2026-12-17': { note: 'For the school quiz “7.11 Check-In: Dreaming of the Stars (B)” (What is the main idea of Dreaming of the Stars? Planetariums are fun to visit / Neil’s work is very important / Telescopes are great to have). Question 1 is the school’s question with its own choices (answer: Neil’s work is very important; the article is about Neil deGrasse Tyson and his work studying space, and the planetarium and telescope are only small parts of it). The other two are ours, about what a main idea is. The school question has a retake (the main idea is what the WHOLE thing is about, not one small part).', set: () => ({ heading: 'Dreaming of the Stars Check-In Quiz (B)', schoolQ: 'What is the main idea of Dreaming of the Stars?', retake: {   // Dec 17: no answer shown on a miss; the fix-it teaches main idea = what the whole thing is mostly about
        'What is the main idea of Dreaming of the Stars?': {
          teach: [
            'The **main idea** is what the **whole** story or article is **mostly about**.',
            'A **detail** is one small part. Details help tell about the main idea, but they are not the main idea.',
            'To find the main idea, ask: **Who or what is it mostly about?** Then ask: **What is the big thing it says about them?**',
            'An article tells about a dog named Max. Max learns to sit. Max learns to roll over. Max learns to fetch. What is the main idea? | Max learns to roll over. | Max learns a lot of tricks. | Dogs like balls. | Max learns a lot of tricks. // Sit, roll over and fetch are details. The whole article is mostly about Max learning tricks.',
            'Now think about Dreaming of the Stars. Who is it mostly about? What does it say about him?'
          ].join('\n'),
          warm: [
            'A story tells how Mia plants a seed, waters it every day, and watches it grow into a big sunflower. What is the main idea? | Mia grows a sunflower. | Mia has a watering can. | Sunflowers are yellow. | Mia grows a sunflower. // Planting and watering are details. The whole story is mostly about Mia growing a sunflower.',
            'Which one is the main idea, and not just a detail? | A firefighter wears a helmet. | Firefighters help keep people safe. | A fire truck is red. | Firefighters help keep people safe. // The helmet and the red truck are small details. Keeping people safe is the big idea.',
            'Dreaming of the Stars tells how Neil studied space in school, worked at a planetarium, and helps people learn about the stars. What is it mostly about? | Neil and his work studying space | a podcast | a school in New York | Neil and his work studying space // All those parts tell about Neil and his work with space. That is what it is mostly about.'
          ].join('\n')
        }
      }, questions: [
        'What is the main idea of Dreaming of the Stars? | Planetariums are fun to visit. | Neil’s work is very important. | Telescopes are great to have. | Neil’s work is very important. // The whole article is about Neil deGrasse Tyson and his important work studying space and teaching people about it. The planetarium and the telescope are just small parts.',
        'What is a main idea? | what the whole thing is mostly about | one small part of the story | the last word in the story | what the whole thing is mostly about // The main idea is the big idea: what the whole story or article is mostly about.',
        'What is Neil deGrasse Tyson’s job? | He studies space and the stars. | He fixes cars. | He bakes cakes. | He studies space and the stars. // Neil is an astrophysicist. He studies space and the stars, and he teaches people about them.'
      ].join('\n') }) },
      '2026-12-16': { note: 'For the school quiz “7.10 Check-In: Dreaming of the Stars (A)” (Which happens second? Neil buys himself a telescope / Neil hosts a podcast called Star Talk / Neil goes to work at the planetarium). Question 1 is the school’s question with its own choices (answer: Neil goes to work at the planetarium; in Neil deGrasse Tyson’s life the telescope came first, when he was a boy, then the planetarium, then StarTalk). The other two are ours, about first, second and last. The school question has a retake (second = right after the first one).', set: () => ({ heading: 'Dreaming of the Stars Check-In Quiz (A)', schoolQ: 'Which happens second?', retake: {   // Dec 16: no answer shown on a miss; the fix-it teaches second = the one right after the first
        'Which happens second?': {
          teach: [
            '**First** is the thing that happens before all the others.',
            '**Second** is the thing that happens **right after** the first one. **Last** is the thing at the very end.',
            'To find second: first find what happened **first**. Then ask: what happened **next**?',
            'I put on my socks. Then I put on my shoes. Then I go outside. Which happens second? | I go outside. | I put on my shoes. | I put on my socks. | I put on my shoes. // Socks come first. Shoes come right after, so shoes are second. Going outside is last.',
            'Now think about Neil. What did he do first, when he was a boy? What did he do next?'
          ].join('\n'),
          warm: [
            'Which comes second? | breakfast | lunch | dinner | lunch // Breakfast is first. Lunch comes right after, so it is second. Dinner is last.',
            'A seed grows into a plant. Then the plant grows a flower. Then the flower makes new seeds. Which happens second? | The plant grows a flower. | The flower makes new seeds. | A seed grows into a plant. | The plant grows a flower. // First the seed grows into a plant. Second, the plant grows a flower.',
            'Neil got a telescope when he was a boy. When he grew up, he went to work at a planetarium. Which happened first? | Neil got a telescope. | Neil went to work at a planetarium. | Neil got a telescope. // He got the telescope when he was a boy. That came first.'
          ].join('\n')
        }
      }, questions: [
        'Which happens second? | Neil buys himself a telescope. | Neil hosts a podcast called Star Talk. | Neil goes to work at the planetarium. | Neil goes to work at the planetarium. // First, Neil buys a telescope when he is a boy. Second, he grows up and goes to work at the planetarium. Last, he hosts the podcast Star Talk.',
        'What does second mean? | It happens right after the first one. | It happens before all the others. | It happens at the very end. | It happens right after the first one. // Second comes right after first. Then comes third, and so on.',
        'What does Neil use to look at the stars? | a telescope | a microscope | a magnifying glass | a telescope // A telescope makes faraway things like stars and planets look bigger and closer.'
      ].join('\n') }) },
      '2026-12-14': { note: 'For the school quiz “7.08 Check-In: Women in Space (A)” (What does the illustration show? The space station is 200 miles above Earth / The space station is 100 miles above Earth / Earth is 200 miles above the space station). Question 1 is the school’s question with its own choices and a drawing like the school’s (space station at the top, Earth at the bottom, a dashed line that says 200 miles); the other two are ours, about reading the same picture. The school question has a retake (how to read an illustration, then new pictures: kite, airplane, bird, balloon).', set: () => ({ heading: 'Women in Space Check-In Quiz (A)', schoolQ: 'What does the illustration show?', retake: {   // Dec 14: no answer shown on a miss; the fix-it teaches reading a picture: what's on top, what's on the bottom, the number on the line
        'What does the illustration show?': {
          teach: [
            'An **illustration** is a picture. It can show you things the words don’t say.',
            'To tell what an illustration shows, look at **every part**: what is at the **top**, what is at the **bottom**, and any **words and numbers** on it.',
            'The thing at the top is **above**. The thing at the bottom is **below**. A dashed line with a number tells **how far apart** they are.',
            'What does the illustration of the kite show? | The kite is 10 feet above the boy. | The kite is 20 feet above the boy. | The boy is 10 feet above the kite. | The kite is 10 feet above the boy. // The kite is at the top and the boy is at the bottom, so the kite is above the boy. The number on the dashed line says 10 feet.',
            'Now look at the space station picture the same way: what is at the top, what is at the bottom, and what does the number say?'
          ].join('\n'),
          warm: [
            'What does the illustration of the airplane show? | The airplane is 5 miles above the house. | The airplane is 50 miles above the house. | The house is 5 miles above the airplane. | The airplane is 5 miles above the house. // The airplane is at the top, so it is above the house. The dashed line says 5 miles.',
            'What does the illustration of the bird show? | The cat is 30 feet above the bird. | The bird is 30 feet above the cat. | The bird is 3 feet above the cat. | The bird is 30 feet above the cat. // The bird is at the top and the cat is at the bottom. The dashed line says 30 feet, not 3.',
            'What does the illustration of the balloon show? | The balloon is 100 feet above the dog. | The dog is 100 feet above the balloon. | The balloon is 10 feet above the dog. | The balloon is 100 feet above the dog. // The balloon is at the top, so it is above the dog. The dashed line says 100 feet.'
          ].join('\n')
        }
      }, questions: [
        'What does the illustration show? | The space station is 200 miles above Earth. | The space station is 100 miles above Earth. | Earth is 200 miles above the space station. | The space station is 200 miles above Earth. // The space station is at the top and Earth is at the bottom, so the space station is above Earth. The dashed line says 200 miles.',
        'Look at the illustration. What is the round blue and green thing at the bottom? | the moon | Earth | the sun | Earth // That’s Earth, our planet! It looks blue and green from space: blue oceans and green land.',
        'Look at the illustration. What does the dashed line with the number show? | how far apart they are | how fast the space station goes | how big Earth is | how far apart they are // A dashed line with a number shows how far it is from one thing to the other.'
      ].join('\n') }) },
      '2026-12-11': { note: 'The 5 questions of the “Water in the Air” Lesson Assessment, with the answer key’s answers (evaporation; condensation; water droplets; it rains when the droplets get large and heavy enough; a glass of ice cubes and the condensation on its side). The wrong choices are ours.', set: () => ({ heading: 'Water in the Air Quiz', schoolQ: 'What process is happening as the water goes into the air?\nWhat process is happening as the water forms clouds?\nWhat are the clouds made of?\nWhat will happen when the clouds get too heavy with water?\nHow is the humidity outside detected?', retake: {   // Dec 11, 10:3x AM (Dylan: an automatic fix-it when he misses an actual school quiz question): all 5 are the school's Lesson Assessment questions
        'What process is happening as the water goes into the air?': {
          teach: [
            'When water **warms up**, it turns into a gas you can’t see, called **water vapor**, and goes up into the air.',
            'Two big words: **evaporation** = water going **up** into the air. **Condensation** = water vapor **cooling** into tiny drops.',
            'Wet clothes hang outside in the sun. Where does the water go? | It goes into the air. | It turns into ice. | It turns into rocks. | It goes into the air. // The sun warms the water, and it goes into the air as water vapor.',
            'Now think: what is it called when water goes up into the air?'
          ].join('\n'),
          warm: [
            'A puddle dries up on a sunny day. The water goes up into the air. What is that called? | evaporation | condensation | melting | evaporation // Water going up into the air is evaporation.',
            'What makes water go into the air faster? | heat from the sun | cold ice | the dark night | heat from the sun // Warm water goes into the air faster.'
          ].join('\n')
        },
        'What process is happening as the water forms clouds?': {
          teach: [
            'Up high in the sky it is **cold**. When water vapor **cools down**, it turns back into tiny drops of water.',
            'Two big words: **evaporation** = water going **up** into the air. **Condensation** = water vapor **cooling** into tiny drops, like fog on a cold mirror.',
            'You breathe on a cold mirror. What do you see? | tiny water drops (fog) | fire | sand | tiny water drops (fog) // Your warm breath has water vapor. The cold mirror cools it into tiny drops.',
            'Now think: what is it called when water vapor cools into tiny drops?'
          ].join('\n'),
          warm: [
            'Drops show up on the outside of a cold can of juice, because water vapor cooled down. What is that called? | evaporation | condensation | melting | condensation // Water vapor cooling into drops is condensation.',
            'What happens to water vapor when it gets cold? | It turns into tiny water drops. | It gets hotter. | It turns into smoke. | It turns into tiny water drops. // Cold turns water vapor back into tiny drops of water.'
          ].join('\n')
        },
        'What are the clouds made of?': {
          teach: [
            'Clouds look soft and fluffy, but they are not cotton.',
            'A cloud is **millions of tiny drops of water** floating together, so small that they float in the air.',
            'Fog is a cloud near the ground. When you walk in fog, what gets on you? | tiny drops of water | sand | feathers | tiny drops of water // Fog makes you a little wet, because a cloud is tiny drops of water.',
            'Now think: what are clouds made of?'
          ].join('\n'),
          warm: [
            'Fog is a cloud close to the ground. What is fog made of? | tiny drops of water | cotton | dust | tiny drops of water // Fog is a cloud, so it is tiny drops of water.',
            'Why does rain fall from clouds? | Clouds have water in them. | Clouds are made of ice cream. | Clouds are made of paper. | Clouds have water in them. // Clouds hold lots of tiny water drops.'
          ].join('\n')
        },
        'What will happen when the clouds get too heavy with water?': {
          teach: [
            'Inside a cloud, the tiny drops bump together and join into **bigger drops**.',
            'When the drops get **big and heavy**, the air can’t hold them up anymore, so they **fall down**.',
            'You hold up a bucket and keep filling it with water. What happens when it gets too heavy? | It is hard to hold, and it comes down. | It floats away. | It gets lighter. | It is hard to hold, and it comes down. // Heavy things fall down. Heavy drops fall from the cloud too.',
            'Now think: what falls from a cloud when its drops are too heavy?'
          ].join('\n'),
          warm: [
            'The sky is full of big, dark clouds. What might happen soon? | rain | the sun gets bigger | it gets dark for a year | rain // Big, dark clouds are full of water. Rain may come soon.',
            'What is rain? | heavy water drops falling from clouds | water from a hose | pieces of the moon | heavy water drops falling from clouds // Rain is drops that got too big and heavy to stay up.'
          ].join('\n')
        },
        'How is the humidity outside detected?': {
          teach: [
            '**Humidity** is how much water vapor is in the air. You can’t see water vapor, but you can find it.',
            'Put something **cold** outside, like a glass of ice. If water drops show up on the **outside** of the glass, there is water vapor in the air. Lots of drips means very humid!',
            'A glass of ice water sits outside. Drops show up on the outside. What does that tell you? | There is water vapor in the air. | The glass is broken. | It is nighttime. | There is water vapor in the air. // The cold glass turns water vapor into drops. That is how we find humidity.',
            'Now think: how can you check the humidity outside?'
          ].join('\n'),
          warm: [
            'Two glasses of ice sit outside. One has lots of drips, one has a few drops. Which day is more humid? | the day with lots of drips | the day with a few drops | they are the same | the day with lots of drips // More drips means more water vapor in the air.',
            'Why do we use something cold to find humidity? | Cold turns water vapor into drops we can see. | Cold makes the air hot. | Cold makes the sun come out. | Cold turns water vapor into drops we can see. // Water vapor is invisible until it cools into drops.'
          ].join('\n')
        }
      }, questions: [
        'What process is happening as the water goes into the air? | condensation | evaporation | humidity | evaporation // Evaporation: liquid water warms up and goes into the air as water vapor.',
        'What process is happening as the water forms clouds? | evaporation | melting | condensation | condensation // Condensation: up high where it is cold, water vapor cools and turns into tiny water droplets. That makes clouds!',
        'What are the clouds made of? | water droplets | cotton | smoke | water droplets // Clouds are made of millions of tiny water droplets.',
        'What will happen when the clouds get too heavy with water? | It will rain. | The clouds will float higher. | The clouds will turn into the sun. | It will rain. // When the droplets in the clouds get large and heavy enough, they fall to the ground as rain.',
        'How is the humidity outside detected? | with a glass of ice cubes: look for water on the outside of the glass | with a ruler | by looking at the sun | with a glass of ice cubes: look for water on the outside of the glass // Put a glass of ice cubes outside and look at its side. Condensation (water droplets) means there is water vapor in the air. Lots of drips means very humid!'
      ].join('\n') }) },
      '2026-12-10': { note: 'For the school quiz “7.06 Check-In: The Eagle on the Moon (B)” (What happens first? The Eagle lands on the moon / Buzz and Neil put up an American flag / Neil Armstrong opens the hatch). Question 1 is the school’s question with its own choices (answer: The Eagle lands on the moon; it has to land before anyone can open the hatch or go outside); the other two are ours, from today’s Make Connections sheet.', set: () => ({ heading: 'The Eagle on the Moon Check-In Quiz (B)', schoolQ: 'What happens first?', retake: {   // Dec 10, 2:xx PM: he heard this answer (before the no-answer change), so the warm-ups ask about the whole order: last, and right after
        'What happens first?': {
          teach: [
            'When a question asks **what happens first**, think: **what has to happen before the other things can happen?**',
            'Getting ready to go outside: first you put on your **socks**, then your **shoes**, then you **go outside**. You can’t put on shoes before socks!',
            'Mia wants some cereal. What happens first? | She eats the cereal. | She pours the cereal in a bowl. | She gets out a bowl. | She gets out a bowl. // She needs a bowl before she can pour cereal in it, and she has to pour it before she can eat it.',
            'Sam builds a snowman. What happens first? | He puts on the hat. | He rolls a big snowball. | He adds a carrot nose. | He rolls a big snowball. // He needs the big snowball first. Then he can add the nose and the hat.',
            'Now think about the Eagle on the Moon. Ask yourself: **what has to happen before the other things can happen?**'
          ].join('\n'),
          warm: [
            'What happens last? | The Eagle lands on the moon. | Buzz and Neil put up an American flag. | Neil Armstrong opens the hatch. | Buzz and Neil put up an American flag. // They can only put up the flag after the Eagle lands and Neil opens the hatch, so they can go outside.',
            'Which happens first? | The Eagle lands on the moon. | Neil steers the Eagle away from the rocks. | Neil Armstrong opens the hatch. | Neil steers the Eagle away from the rocks. // Neil had to steer away from the rocks to find a safe spot. Only then could the Eagle land, and after that Neil opened the hatch.',
            'What happens right after the Eagle lands on the moon? | Buzz and Neil put up an American flag. | Neil Armstrong opens the hatch. | Neil and Buzz climb into the Eagle. | Neil Armstrong opens the hatch. // After the Eagle lands, Neil opens the hatch. Then they can go outside and put up the flag. They climbed into the Eagle way back at the start.'
          ].join('\n')
        }
      }, questions: [
        'What happens first? | The Eagle lands on the moon. | Buzz and Neil put up an American flag. | Neil Armstrong opens the hatch. | The Eagle lands on the moon. // First the Eagle lands on the moon. Then Neil opens the hatch, and after that they go outside and put up the flag.',
        'What did Neil do when the Eagle was heading for the rocks? | He steered the ship away from the rocks. | He went back to Earth. | He took a nap. | He steered the ship away from the rocks. // Neil took charge and steered the Eagle away from the rocks.',
        'Why did Neil have to hurry? | The Eagle was running out of fuel. | It was getting dark. | Buzz was hungry. | The Eagle was running out of fuel. // The Eagle was running out of fuel, so Neil had to find a safe spot to land fast.'
      ].join('\n') }) },
      '2026-12-09': { note: 'For the school quiz “7.05 Check-In: The Eagle on the Moon (A)” (What is the text structure of this paragraph? cause and effect / sequence / compare and contrast). The paragraph is the school’s, shown and read to him. Question 1 is the school’s question with its own choices (answer: sequence; the words soon, at last and then tell the order things happened); the other two are ours, about the same paragraph.', set: () => ({ heading: 'The Eagle on the Moon Check-In Quiz', schoolQ: 'What is the text structure of this paragraph?', passage: 'Soon, the Eagle was on its way to the Moon. It flew for about two hours. At last, it was very close to the surface. Then something went wrong. The Eagle was heading straight for some rocks.', questions: [
        'What is the text structure of this paragraph? | cause and effect | sequence | compare and contrast | sequence // Sequence means the order things happen: first, next, last. The words soon, at last and then tell us the order.',
        'Which words tell the order things happened? | soon, at last, then | Moon, rocks, surface | very, close, straight | soon, at last, then // Soon, at last and then are order words. They tell what happened first, next and last.',
        'What happened at the end of the paragraph? | The Eagle was on its way to the Moon. | The Eagle was heading straight for some rocks. | The Eagle flew for about two hours. | The Eagle was heading straight for some rocks. // Last, something went wrong: the Eagle was heading straight for some rocks!'
      ].join('\n') }) },
      '2026-12-08': { note: 'For the school quiz “7.04 Check-In: Planets (B)” (How are the planets Jupiter and Saturn alike? They both have rings / They are made of ice / They are made of gas). Question 1 is the school’s question with its own choices (answer: they are made of gas; Jupiter and Saturn are both giant balls of gas, called gas giants); the other two are ours, from today’s Earth and Saturn Venn diagram.', set: () => ({ heading: 'Planets Check-In Quiz', schoolQ: 'How are the planets Jupiter and Saturn alike?', questions: [
        'How are the planets Jupiter and Saturn alike? | They both have rings. | They are made of ice. | They are made of gas. | They are made of gas. // Jupiter and Saturn are both giant balls of gas. You could not stand on them! Earth is different: it is made of rock.',
        'How are Earth and Saturn alike? | They both have rings. | They both orbit the sun. | They both have life on them. | They both orbit the sun. // All the planets orbit (go around) the sun. Only Saturn has big rings, and only Earth has life on it.',
        'Which planet is made of rock? | Earth | Saturn | Jupiter | Earth // Earth is made of rock. Saturn and Jupiter are made of gas.'
      ].join('\n') }) },
      '2026-12-02': { note: 'For the school quiz “7.01 Check-In: By the Light of the Moon (A)” (What does the article say a crescent moon looks like?). A fun moon quiz: he first watches the moon shrink from a full moon to a crescent, then answers. A wrong pick shows that fruit next to the moon so he sees it doesn’t match, and he tries again (stars count only the first try). Question 1 is the school’s question; the other two are ours.', set: () => ({ heading: 'Moon Shapes Quiz', moon: true, questions: [
        'What does the article say a crescent moon looks like? | banana | orange | apple | banana // A crescent moon is thin and curved, like a banana.',
        'Which one is a crescent moon? | crescent moon | full moon | half moon | crescent moon // The crescent moon is the thin, curved one.',
        'A full moon is big and round. Which fruit is round like a full moon? | banana | orange | orange // An orange is round, like a full moon. A banana is curved, like a crescent moon.'
      ].join('\n') }) }
    },
    own: () => ({ heading: 'My Quiz', questions: 'What season comes after winter? | spring | fall | summer | spring // Spring comes after winter.\nWhat do we see in the sky at night? | the moon | the sun | spring | the moon' }),
    fields: () => [
      { k: 'heading', label: 'Title', type: 'text' },
      { k: 'questions', label: 'Questions', type: 'area', rows: 8, help: 'One per line: question | choice | choice | answer // why (the why is optional). Start a line with ! to have him say his answer out loud first. A spelling question: spell: chop (he hears the word and types it).' },
      { k: 'passage', label: 'Story text (optional)', type: 'area', rows: 4, help: 'Shown above each question and read to him first (like the school quiz’s paragraph).' },
      { k: 'moon', label: '🌙 Moon fun: watch the moon change shape first, show his pick next to the moon, and let him try again', type: 'check' },
      { k: 'phases', label: '🌑 With Moon fun: watch all the phases (full → half → crescent → new moon) instead of just full → crescent', type: 'check' }
    ],
    acts: () => [],
    title: c => (c.heading || '').trim() || 'Quiz',
    data: c => ({ heading: LT.quiz.title(c), qs: S_quizParse(c.questions), ...(String(c.passage || '').trim() ? { passage: String(c.passage).trim() } : {}), moon: !!c.moon, phases: !!c.moon && !!c.phases, sorry: String(c.sorry || '').trim(), ...(String(c.learn || '').trim() ? { learn: S_learnParse(c.learn) } : {}), schoolQ: L_lines(c.schoolQ || ''), ...(c.book ? { book: c.book, pass: +c.pass || 0 } : {}), ...(c.optional ? { optional: true } : {}) }),   // Dec 8: book = a 📚 Reading Stars book quiz (pass keeps the star; do.html readingQuizDone)   // Dec 3: the school's own questions (exact text), tagged in Parent Review
    check: d => d.qs.length ? '' : 'Type at least one question: question | choice | choice | answer'
  }
});
L_IDS.push('seasons', 'seacycle', 'quiz');
Object.assign(L_CLASS_OF, { seasons: 'science', seacycle: 'science', quiz: 'science' });

/* ---------- printed pages (Worksheets page only) ---------- */
const S_CLUE = {
  winter: 'The coldest season, with the least direct sunlight.',
  summer: 'The hottest season, with the most direct sunlight.',
  spring: 'The season after winter, when it gets warmer.',
  fall: 'The season after summer, when it gets cooler.'
};
const S_WHEEL = ['winter', 'summer', 'spring', 'fall'];   // top-left, top-right, bottom-left, bottom-right (like the school wheel)
{
  LT.seasons.print = (d, exact) => L_sheetOf(nameDate() + title(d.heading, 'Season Signs: cut them out', star('#F59E0B'), star('#38BDF8'))
    + `<div style="display:grid;grid-template-columns:1fr 1fr;gap:0;border:2px dashed #64748B;margin-top:10px">${['fall', 'winter', 'spring', 'summer'].map(k => `<div style="border:2px dashed #64748B;padding:16px;text-align:center">${S_art(k, 250)}<div style="font:700 30px Fredoka,sans-serif">${S_NAME[k]}</div></div>`).join('')}</div>`, exact, { gap: 10 });
  LT.seacycle.print = (d, exact) => {
    const q = [[-180, -90], [-90, 0], [90, 180], [0, 90]], P = (a, r) => [200 + r * Math.cos(a * Math.PI / 180), 200 + r * Math.sin(a * Math.PI / 180)];
    const wedge = (a0, a1) => { const [x0, y0] = P(a0, 190), [x1, y1] = P(a1, 190); return `M200 200 L${x0} ${y0} A190 190 0 0 1 ${x1} ${y1}Z`; };
    const big = `<svg width="560" height="560" viewBox="0 0 400 400">${S_WHEEL.map((k, i) => { const [a0, a1] = q[i], m = (a0 + a1) / 2, [tx, ty] = P(m, 120); return `<path d="${wedge(a0, a1)}" fill="#fff" stroke="#1F2937" stroke-width="2"/><foreignObject x="${tx - 70}" y="${ty - 40}" width="140" height="80"><div xmlns="http://www.w3.org/1999/xhtml" style="font:600 13px Fredoka,sans-serif;text-align:center;color:#334155">${S_CLUE[k]}</div></foreignObject>`; }).join('')}<circle cx="200" cy="200" r="190" fill="none" stroke="#1F2937" stroke-width="2" stroke-dasharray="3 5"/></svg>`;
    const small = `<svg width="220" height="220" viewBox="0 0 200 200"><circle cx="100" cy="100" r="95" fill="#fff" stroke="#1F2937" stroke-width="2" stroke-dasharray="3 5"/><line x1="100" y1="5" x2="100" y2="195" stroke="#1F2937" stroke-width="2"/><line x1="5" y1="100" x2="195" y2="100" stroke="#1F2937" stroke-width="2"/>${[['Winter', 52, 60], ['Summer', 148, 60], ['Spring', 52, 145], ['Fall', 148, 145]].map(([t, x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka" font-size="18">${t}</text>`).join('')}</svg>`;
    return L_sheetOf(nameDate() + title(d.heading, 'Draw yourself in each season, then cut out both circles', star('#22C55E'), star('#EA580C')) + `<div style="text-align:center">${big}</div><div style="display:flex;align-items:center;gap:20px;padding-left:30px">${small}<div style="font-size:18px;color:#334155">Cut out both circles. Put the small one in the middle and push a brad through the center.</div></div>`, exact, { gap: 6 });
  };
  LT.quiz.print = (d, exact) => L_sheetOf(nameDate() + title(d.heading, 'Circle the answer', star('#3C7DD9'), star('#F59E0B'))
    + `<div style="display:flex;flex-direction:column;gap:16px;padding:6px 30px">${d.qs.map((q, i) => q.spell ? `<div><div style="font:600 21px Andika,sans-serif"><b>${i + 1}.</b> Write the word you hear: <span style="display:inline-block;width:200px;border-bottom:2px solid #1F2937"></span></div></div>` : `<div><div style="font:600 21px Andika,sans-serif"><b>${i + 1}.</b> ${L_esc(q.q)}</div><div style="display:flex;flex-wrap:wrap;gap:10px;padding:6px 0 0 26px">${q.choices.map(c => `<span style="border:2px solid #94A3B8;border-radius:999px;padding:3px 14px;font-size:18px">${L_esc(c)}</span>`).join('')}</div></div>`).join('')}</div>`, exact, { gap: 10 });
}

/* =====================================================================
   On screen (do.html)
   ===================================================================== */
const S_css = `
  .s-signs { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; width:min(520px,94vw,72vh); }
  .s-sign { background:#fff; border:4px solid #CBD5E1; border-radius:18px; display:flex; flex-direction:column; align-items:center; padding:4px; min-height:140px; }
  .s-sign .lab { font:700 24px Fredoka,sans-serif; min-height:32px; color:#1F2937; } .s-sign.over { border-color:#FACC15; } .s-sign.good { border-color:var(--good); }
  .s-orbit { width:min(640px,96vw,58vh); background:#0B1324; border-radius:20px; display:block; }
  .s-card { background:var(--surface-2); border:2px solid var(--line); border-radius:16px; padding:10px 16px; width:min(640px,94vw); text-align:center; }
  .s-card h3 { margin:0 0 4px; font:700 26px Fredoka,sans-serif; } .s-card p { margin:4px 0; font-size:20px; }
  .s-wheel { width:min(500px,92vw,64vh); height:auto; touch-action:none; }
  .s-split { display:flex; flex-wrap:wrap; gap:14px 22px; align-items:center; justify-content:center; width:100%; }
  .s-side { display:flex; flex-direction:column; align-items:center; gap:10px; min-width:240px; max-width:360px; flex:0 1 320px; }
  .s-side .ls-bub-home { min-height:64px; } .s-wheel .q.over { stroke:#FACC15; stroke-width:6; } .s-wheel .q.good { stroke:var(--good); stroke-width:6; }
  .s-qpic svg { display:block; margin:0 auto; } .s-mcmp { display:flex; align-items:center; justify-content:center; gap:18px; margin:8px 0; font:700 40px Fredoka,sans-serif; color:#DC2626; } .s-mcmp .s-roll { animation: sRoll .9s ease-out; display:inline-block; } @keyframes sRoll { from { transform: translateX(160px) rotate(360deg); opacity:0 } to { transform:none; opacity:1 } } .s-morph { position:relative; display:inline-block; width:96px; height:96px; } .s-morph > span { position:absolute; inset:0; } .s-morph > span:first-child { animation: sOut 1.6s forwards; } .s-morph > span:last-child { opacity:0; animation: sIn 1.6s forwards; } @keyframes sOut { 0%,40% { opacity:1; transform:none } 100% { opacity:0; transform:rotate(-40deg) scale(.8) } } @keyframes sIn { 0%,40% { opacity:0; transform:rotate(40deg) scale(.8) } 100% { opacity:1; transform:none } } .ls-choices button .s-cp { display:block; margin:0 auto 4px; }
  .s-stars { display:flex; gap:6px; justify-content:center; font-size:26px; } .s-stars .on { filter:none; } .s-stars span { filter:grayscale(1) opacity(.35); }
  .s-chsnd { display:inline-grid; place-items:center; width:40px; height:40px; margin-right:8px; border-radius:50%; background:#1E3A5F; border:2px solid var(--study); font-size:20px; flex:none; }
  .s-passage { width:min(760px,94vw); font:600 24px/1.5 Andika,sans-serif; text-align:left; }
  .s-slots { display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin:6px 0; }
  .s-slot { min-width:170px; min-height:64px; border:3px dashed #64748B; border-radius:16px; background:#0F172A; color:var(--ink); font:700 22px Fredoka,sans-serif; display:flex; align-items:center; gap:8px; padding:6px 12px; cursor:pointer; touch-action:manipulation; }
  .s-slot b { color:#FACC15; } .s-slot.full { border-style:solid; border-color:var(--study); }
  #ch button.s-on { border-color:#FACC15; background:#3B2F0E; }
  .s-box { display:inline-grid; place-items:center; width:32px; height:32px; border:3px solid #94A3B8; border-radius:8px; margin-right:8px; font-size:22px; color:#FACC15; }
  .s-why { background:#1B2D47; border:2px solid var(--study); border-radius:14px; padding:10px 14px; font-size:20px; width:min(640px,94vw); }
`;
if (L_IN_DO) { const st = document.createElement('style'); st.textContent = S_css; document.head.appendChild(st); }

/* ---------- Four Seasons ---------- */
LT.seasons.run = () => {
  const d = SD;
  const match = async () => {
    const order = L_shuf(['fall', 'winter', 'spring', 'summer']), cards = L_shuf(['fall', 'winter', 'spring', 'summer']), done = new Set();
    await each(order.length, i => new Promise(async res => {
      const k = order[i];
      app.innerHTML = L_exactTag() + head('Which picture shows this season? Drag the name onto it.') + L_count(i, 4, 'Season') + `<div class="s-split"><div class="s-signs">${cards.map((c, j) => `<div class="s-sign" data-h="${j}">${S_art(c, 110)}<div class="lab">${done.has(c) ? S_NAME[c] : ''}</div></div>`).join('')}</div><div class="s-side"><div id="io"></div></div></div>`;
      const picks = await L_dragTo(S_NAME[k], '.s-sign', cards.indexOf(k), k === 'fall' ? 'Fall is when the leaves change colors and fall down.' : k === 'winter' ? 'Winter is the cold, snowy season.' : k === 'spring' ? 'Spring is when flowers grow.' : 'Summer is the hot, sunny season.', { names: cards.map(c => S_NAME[c]) });
      done.add(k);
      mark('Season Signs', `${S_NAME[k]} picture`, picks.length === 1, picks[0], S_NAME[k], null, { text: `Which picture shows ${S_NAME[k]}?`, choices: cards.map(c => S_NAME[c]), choiceHtml: Object.fromEntries(cards.map(c => [S_NAME[c], S_art(c, 70)])) }, picks);
      await wait(400); res();
    }));
    partDone(firstTry('Season Signs') + '.');
  };
  // The lamp-and-balloon demo: the sun in the middle, the season signs around it (summer at 9 o'clock, fall at 6, winter at 3, spring at
  // 12, like the lesson), the Earth tilted the same way all year. At each season: a fact and a question.
  const STOPS = [
    { k: 'summer', a: 180, fact: ['Our part of the Earth is tipped toward the sun.', 'The sunlight shines right on us, so it’s hot.', 'Days are long and nights are short.'], q: 'Is our part of the Earth tipped toward the sun, or away from it?', ch: ['toward the sun', 'away from the sun'], ans: 'toward the sun' },
    { k: 'fall', a: 90, fact: ['The sunlight hits us less directly now.', 'The weather gets cooler.', 'The days get a little shorter.'], q: 'In fall, does the weather get warmer or cooler?', ch: ['warmer', 'cooler'], ans: 'cooler' },
    { k: 'winter', a: 0, fact: ['Now our part of the Earth is tipped away from the sun.', 'We get the least direct sunlight, so it’s cold.', 'Days are the shortest and nights are the longest.'], q: 'In winter, are the days long or short?', ch: ['long', 'short'], ans: 'short' },
    { k: 'spring', a: -90, fact: ['We’re getting more direct sunlight again.', 'The weather gets warmer.', 'The days get longer.'], q: 'In spring, does it get warmer or colder?', ch: ['warmer', 'colder'], ans: 'warmer' },
    { k: 'summer', a: -180, again: true, fact: ['We’re back to summer!', 'The Earth went all the way around the sun: that takes one year.', 'Then it starts again, year after year.'], q: 'What happens after this summer?', ch: ['the seasons start again', 'the seasons stop'], ans: 'the seasons start again' }
  ];
  const scene = (ang, spin, lit) => {
    const W = 640, H = 460, cx = 320, cy = 230, rx = 200, ry = 150, P = a => [cx + rx * Math.cos(a * Math.PI / 180), cy + ry * Math.sin(a * Math.PI / 180)];
    const [ex, ey] = P(ang), sunSide = Math.atan2(cy - ey, cx - ex) * 180 / Math.PI;
    const signs = [['summer', 180], ['fall', 90], ['winter', 0], ['spring', -90]].map(([k, a]) => { const [x, y] = [cx + (rx + 82) * Math.cos(a * Math.PI / 180), cy + (ry + 62) * Math.sin(a * Math.PI / 180)]; return `<g transform="translate(${Math.max(40, Math.min(W - 40, x)) - 34} ${Math.max(30, Math.min(H - 40, y)) - 34})" opacity="${lit === k ? 1 : 0.55}"><rect width="68" height="68" rx="12" fill="#fff" stroke="${lit === k ? S_COL[k] : '#475569'}" stroke-width="${lit === k ? 5 : 2}"/><g transform="translate(6 2) scale(.47)">${S_art(k, 120).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g><text x="34" y="64" text-anchor="middle" font-family="Fredoka" font-size="11" font-weight="700" fill="#1F2937">${S_NAME[k]}</text></g>`; }).join('');
    const stars = Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97) % W}" cy="${(i * 53) % H}" r="${i % 3 ? 1 : 1.6}" fill="#E2E8F0" opacity=".6"/>`).join('');
    // Earth: tilted the same way all year (north pole leans toward the right); the half facing the sun is lit; a little continent spins
    const tilt = 23, R = 34, cont = ((spin % 360) + 360) % 360;
    const earth = `<g transform="translate(${ex} ${ey})"><defs><clipPath id="eC"><circle r="${R}"/></clipPath></defs><circle r="${R}" fill="#2563EB"/><g clip-path="url(#eC)" transform="rotate(${tilt})"><g transform="translate(${(cont / 360) * 4 * R - 2 * R} 0)"><path d="M-30 -18 q14 -10 24 2 q-4 12 -16 10z M6 6 q16 -6 22 8 q-8 16 -20 10z M50 -18 q14 -10 24 2 q-4 12 -16 10z M86 6 q16 -6 22 8 q-8 16 -20 10z" fill="#22C55E"/></g><line x1="0" y1="${-R - 14}" x2="0" y2="${R + 14}" stroke="#F8FAFC" stroke-width="3"/><circle cx="0" cy="${-R - 14}" r="4" fill="#F8FAFC"/><g transform="translate(0 ${-R * 0.55})"><circle r="4" fill="#FDE68A" stroke="#1F2937" stroke-width="1.5"/><line x1="0" y1="4" x2="0" y2="11" stroke="#1F2937" stroke-width="2"/></g></g><path d="M0 ${-R} A${R} ${R} 0 0 1 0 ${R}Z" transform="rotate(${sunSide + 180})" fill="#020617" opacity=".55"/><text x="0" y="${-R - 22}" text-anchor="middle" font-family="Fredoka" font-size="12" fill="#F8FAFC" transform="rotate(${tilt})">North Pole</text></g>`;
    const ux = (ex - cx) / Math.hypot(ex - cx, ey - cy), uy = (ey - cy) / Math.hypot(ex - cx, ey - cy);   // sun → Earth
    const rays = Array.from({ length: 5 }, (_, i) => { const o = (i - 2) * 11, px = -uy * o, py = ux * o; return `<line x1="${cx + ux * 48 + px}" y1="${cy + uy * 48 + py}" x2="${ex - ux * 36 + px}" y2="${ey - uy * 36 + py}" stroke="#FDE68A" stroke-width="2.5" opacity=".45" stroke-dasharray="7 6"/>`; }).join('');
    return `<svg class="s-orbit" viewBox="0 0 ${W} ${H}" aria-label="The Earth going around the sun">${stars}<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#334155" stroke-width="2" stroke-dasharray="6 8"/>${signs}${rays}<circle cx="${cx}" cy="${cy}" r="42" fill="#FACC15"/><circle cx="${cx}" cy="${cy}" r="54" fill="#FACC15" opacity=".25"/><text x="${cx}" y="${cy + 5}" text-anchor="middle" font-family="Fredoka" font-size="16" font-weight="700" fill="#92400E">Sun</text>${earth}</svg>`;
  };
  const walk = async () => {
    let ang = 180, spin = 0;
    const show = (sub, card, lit) => { app.innerHTML = L_exactTag() + head(sub) + `<div id="orb">${scene(ang, spin, lit)}</div>${card}<div id="io"></div>`; };
    const move = to => new Promise(res => {   // the Earth spins (day and night) as it goes around
      const from = ang, t0 = performance.now(), ms = 2600;
      const step = now => { const k = Math.min(1, (now - t0) / ms), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; ang = from + (to - from) * e; spin += 14; const o = $('orb'); if (o) o.innerHTML = scene(ang, spin, null); if (k < 1) requestAnimationFrame(step); else res(); };
      requestAnimationFrame(step);
    });
    show('Here is the sun, and the Earth going around it. The Earth is tilted (see the North Pole?), and it stays tilted the same way.', '<div class="s-card"><p>Every day the Earth spins once: that’s day and night. Every year it goes all the way around the sun: that’s the seasons!</p></div><div class="row acts"><button class="btn big primary" id="go">Start at summer ☀️</button></div>', null);
    say('Here is the sun, and the Earth going around it. The Earth is tilted, and it stays tilted the same way. Every year it goes all the way around the sun. That makes the seasons!', 0.92);
    await new Promise(r => { $('go').onclick = r; });
    for (let i = 0; i < STOPS.length; i++) {
      const s = STOPS[i];
      if (i) { show(`Walking to ${S_NAME[s.k].toLowerCase()}…`, '', null); await move(s.a); }
      ang = s.a;
      show(`${s.again ? 'Back to' : 'This is'} ${S_NAME[s.k].toLowerCase()}!`, `<div class="s-card" style="border-color:${S_COL[s.k]}"><h3 style="color:${S_COL[s.k]}">${S_NAME[s.k]}</h3>${s.fact.map(f => `<p>${L_esc(f)}</p>`).join('')}</div><div class="s-card" style="margin-top:8px"><b>${L_esc(s.q)}</b></div>`, s.k);
      say(`${s.again ? 'Back to' : 'This is'} ${s.k}. ${s.fact.join(' ')} ${s.q}`, 0.9);
      const r = await L_choose(s.ch, s.ans, { row: true, hint: 'Listen again: ' + s.fact[0] });
      mark('Walk Around the Sun', `${S_NAME[s.k]}${s.again ? ' (again)' : ''}: ${s.q}`, r.ok, r.typed, s.ans, null, { text: `${S_NAME[s.k]}: ${s.fact.join(' ')}`, choices: s.ch }, r.picks);
      if (i < STOPS.length - 1) { $('io').insertAdjacentHTML('beforeend', `<div class="row acts"><button class="btn big primary" id="next">Walk to ${S_NAME[STOPS[i + 1].k].toLowerCase()} →</button></div>`); await new Promise(rr => { $('next').onclick = rr; }); }
    }
    // the big question from the lesson
    show('One more question!', '<div class="s-card"><b>Days and nights happen because the Earth spins. What makes the seasons change?</b></div>', null);
    say('Days and nights happen because the Earth spins. What makes the seasons change?', 0.9);
    const ch = ['The tilted Earth going around the sun', 'The Earth spinning every day', 'The sun turning off and on'], ans = ch[0];
    const r = await L_choose(L_shuf(ch), ans, { hint: 'Think about our walk: the Earth stayed tilted while it went around the sun.' });
    mark('Walk Around the Sun', 'What makes the seasons change?', r.ok, r.typed, ans, null, { text: 'Days and nights happen because the Earth spins. What makes the seasons change?', choices: ch }, r.picks);
    partDone(firstTry('Walk Around the Sun') + '.');
  };
  PARTS = [];
  if (d.match) PARTS.push({ name: 'Season Signs', run: match });
  if (d.walk) PARTS.push({ name: 'Walk Around the Sun', run: walk });
  return { intro: 'Learn about the four seasons!' };
};

/* ---------- Seasonal Cycle wheel ---------- */
LT.seacycle.run = () => {
  const d = SD, pics = {};
  const Q = { winter: [-180, -90], summer: [-90, 0], spring: [90, 180], fall: [0, 90] };   // where each season sits on the wheel (degrees)
  const P = (a, r) => [200 + r * Math.cos(a * Math.PI / 180), 200 + r * Math.sin(a * Math.PI / 180)];
  const wedge = (a0, a1, r = 190) => { const [x0, y0] = P(a0, r), [x1, y1] = P(a1, r); return `M200 200 L${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}Z`; };
  const wheel = (named, opts = {}) => `<svg class="s-wheel" id="wh" viewBox="0 0 400 400">${S_WHEEL.map((k, i) => { const [a0, a1] = Q[k], m = (a0 + a1) / 2, [tx, ty] = P(m, 112);
    return `<path class="q" data-h="${i}" d="${wedge(a0, a1)}" fill="${named.has(k) ? S_COL[k] + '33' : '#fff'}" stroke="#1F2937" stroke-width="3"/>${pics[k] && opts.pics ? `<clipPath id="wc${i}"><path d="${wedge(a0, a1, 186)}"/></clipPath><image href="${pics[k]}" x="${tx - 95}" y="${ty - 80}" width="190" height="160" preserveAspectRatio="xMidYMid meet" clip-path="url(#wc${i})" pointer-events="none"/>` : ''}<foreignObject x="${tx - 72}" y="${ty - 44}" width="144" height="88" pointer-events="none"><div xmlns="http://www.w3.org/1999/xhtml" style="font:600 14px Fredoka,sans-serif;text-align:center;color:#1F2937;line-height:1.2">${opts.pics ? '' : L_esc(S_CLUE[k])}${named.has(k) ? `<div style="font:700 20px Fredoka,sans-serif;color:${S_COL[k]};margin-top:4px">${S_NAME[k]}</div>` : ''}</div></foreignObject>`; }).join('')}<circle cx="200" cy="200" r="16" fill="#94A3B8"/></svg>`;
  const clues = async () => {
    const named = new Set(), order = L_shuf(['winter', 'summer', 'spring', 'fall']);
    await each(order.length, i => new Promise(async res => {
      const k = order[i];
      app.innerHTML = L_exactTag() + head('Read each clue on the wheel. Where does this season go?') + L_count(i, 4, 'Season') + `<div class="s-split">${wheel(named)}<div class="s-side"><div id="io"></div><button class="btn" id="hearC">${SPK}Read me the clues</button></div></div>`;
      $('hearC').onclick = () => say(S_WHEEL.filter(x => !named.has(x)).map(x => S_CLUE[x]).join(' '), 0.9);
      const picks = await L_dragTo(S_NAME[k], '#wh .q', S_WHEEL.indexOf(k), 'Read the clue in that part again.', { names: S_WHEEL.map(x => S_NAME[x]) });
      named.add(k);
      mark('Match the Clues', `${S_NAME[k]}: ${S_CLUE[k]}`, picks.length === 1, picks[0], S_NAME[k], null, { text: `Where does ${S_NAME[k]} go on the wheel?`, choices: S_WHEEL.map(x => S_NAME[x]) }, picks);
      await wait(400); res();
    }));
    app.innerHTML = L_exactTag() + head('Your wheel!') + wheel(new Set(S_WHEEL)); await wait(1200);
    partDone(firstTry('Match the Clues') + '.');
  };
  const DRESS = { winter: 'Draw yourself in winter. What do you wear when it’s cold and snowy?', summer: 'Draw yourself in summer. What do you wear when it’s hot?', spring: 'Draw yourself in spring. What do you wear when it’s warm and rainy?', fall: 'Draw yourself in fall. What do you wear when it gets cooler?' };
  const draw = async () => {
    await each(4, i => new Promise(async res => {
      const k = S_SEASONS[i];
      app.innerHTML = L_exactTag() + head(DRESS[k]) + L_count(i, 4, 'Season') + `<div style="display:flex;align-items:center;gap:10px;font:700 26px Fredoka,sans-serif;color:${S_COL[k]}">${S_art(k, 56)}${S_NAME[k]}</div><div id="lsPad"></div>`;
      say(DRESS[k], 0.92);
      const r = await L_drawPad();
      pics[k] = r.img;
      mark('Draw Me', `Me in ${S_NAME[k].toLowerCase()}`, true, '', '', null, { img: r.img, text: `His drawing of himself in ${S_NAME[k].toLowerCase()}.` }, []); L_free();
      res();
    }));
    partDone('Four great pictures!');
  };
  // The wheel turns under a cover with one quarter cut out (the paper plate). He turns it with his finger (or the arrows) to the season it asks.
  const spin = async () => {
    let rot = 0;   // degrees the wheel is turned
    const winAt = -135;   // the window: the top-left quarter
    // Nov 9 (Dylan: "Is the wheel supposed to spin or the words?"): the cover with the window turns, like the top paper plate; the
    // pictures and the names circle stay put, so the window always matches the names and the words stay upright.
    const showing = () => { const a = ((winAt + rot) % 360 + 540) % 360 - 180; return S_WHEEL.find(k => { const [a0, a1] = Q[k]; return a >= a0 && a < a1; }) || 'winter'; };
    const tasks = [['summer', 'Turn the window to summer!'], ['fall', 'What comes after summer? Turn to it!'], ['winter', 'What comes after fall? Turn to it!'], ['spring', 'What comes after winter? Turn to it!']];
    const cover = `<path d="M200 200 L200 0 A200 200 0 1 1 0 200Z" fill="#334155" stroke="#0F172A" stroke-width="3"/><path d="M200 200 L200 0 A200 200 0 1 1 0 200Z" fill="url(#plate)" opacity=".5"/>`;
    const names = `<circle cx="200" cy="200" r="58" fill="#fff" stroke="#1F2937" stroke-width="3"/><line x1="200" y1="142" x2="200" y2="258" stroke="#1F2937" stroke-width="2"/><line x1="142" y1="200" x2="258" y2="200" stroke="#1F2937" stroke-width="2"/>${[['Winter', 171, 186], ['Summer', 229, 186], ['Spring', 171, 222], ['Fall', 229, 222]].map(([t, x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka" font-size="13" font-weight="700" fill="#1F2937">${t}</text>`).join('')}<circle cx="200" cy="200" r="6" fill="#B45309"/>`;
    const svg = () => `<svg class="s-wheel" id="sp" viewBox="0 0 400 400"><defs><radialGradient id="plate"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#94A3B8"/></radialGradient></defs>${wheel(new Set(S_WHEEL), { pics: true }).replace(/^<svg[^>]*>|<\/svg>$/g, '')}<g id="spinG" transform="rotate(${rot} 200 200)">${cover}</g>${names}</svg>`;
    await each(tasks.length, i => new Promise(async res => {
      const [k, q] = tasks[i]; let tries = 0; const seen = [];
      app.innerHTML = L_exactTag() + head(q + ' Turn the window with your finger, or tap the arrows.') + L_count(i, tasks.length, 'Turn') + `<div class="s-split"><div id="spWrap">${svg()}</div><div class="s-side"><div class="row" style="justify-content:center"><button class="btn big" id="ccw" aria-label="Turn left">↺</button><button class="btn big" id="cw" aria-label="Turn right">↻</button></div><button class="btn big primary" id="here">It’s ${S_NAME[k]}! ✓</button><div class="message" id="msg"></div></div></div>`;
      say(q, 0.92);
      const g = () => $('spinG'), set = a => { rot = a; g().setAttribute('transform', `rotate(${rot} 200 200)`); };
      $('cw').onclick = () => set(rot + 90); $('ccw').onclick = () => set(rot - 90);
      const sp = $('sp'); let drag = null;
      const angOf = e => { const r = sp.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; };
      sp.onpointerdown = e => { e.preventDefault(); drag = { a: angOf(e), r: rot, id: e.pointerId }; try { sp.setPointerCapture(e.pointerId); } catch (er) { } };
      sp.onpointermove = e => { if (!drag || e.pointerId !== drag.id) return; set(drag.r + angOf(e) - drag.a); };
      sp.onpointerup = sp.onpointercancel = e => { if (!drag || e.pointerId !== drag.id) return; drag = null; set(Math.round(rot / 90) * 90); };   // snap to a quarter
      await new Promise(rr => {
        $('here').onclick = () => {
          const now = showing(); seen.push(S_NAME[now]);
          if (now === k) { setMsg(`Yes! ${S_NAME[k]}!`, 'good'); fb(`Yes! ${S_NAME[k]}!`, 1); $('here').disabled = true; return nextUp(1100).then(rr); }
          tries++; setMsg(`That window shows ${S_NAME[now].toLowerCase()}. Keep turning!`, 'try'); fb(`That's ${now}. Keep turning!`, 1);
        };
      });
      mark('Spin the Wheel', q, tries === 0, seen[0], S_NAME[k], null, { text: q }, seen); res();
    }));
    confetti(); partDone(firstTry('Spin the Wheel') + '.');
  };
  PARTS = [{ name: 'Match the Clues', run: clues }];
  if (d.draw) PARTS.push({ name: 'Draw Me', run: draw });
  if (d.spin) PARTS.push({ name: 'Spin the Wheel', run: spin });
  return { intro: 'Make your own seasons wheel!' };
};

/* ---------- Quiz ---------- */
LT.quiz.run = () => {
  const d = SD, run = Date.now().toString(36); let stars = 0;
  const ask = async () => {
    await each(d.qs.length, i => new Promise(async res => {
      const q = d.qs[i], qp = S_choicePic(q.q), bar = `<div class="s-stars">${d.qs.map((_, j) => `<span class="${j < stars ? 'on' : ''}">⭐</span>`).join('')}</div>`;
      if (q.spell) {   // Dec 9, 2026 (school quiz "7.05 Spelling List 5"): hear the word, type it. One try (he can hear it as often as he wants).
        app.innerHTML = L_exactTag() + head('Listen, then spell the word.') + L_count(i, d.qs.length, 'Question') + bar + `<button class="btn big" id="hearQ">${SPK}Hear the word</button><div class="message" id="msg"></div><div id="io"></div>`;
        const hw = () => playWord(q.answer); $('hearQ').onclick = hw; hw();
        const sch = S_isSchoolQ(d, q.q);   // Dec 11 (Dylan: no school quiz tells him the right answer): a school word shows no spelling
        const r = await freeType({ answer: q.answer, test: true, reveal: !sch });
        if (r.ok) stars++;
        $('io').insertAdjacentHTML('afterbegin', r.ok || sch ? '' : `<div class="s-why">✏️ It’s spelled: <b style="font-size:30px;letter-spacing:4px">${L_esc(q.answer)}</b></div>`);
        setMsg(r.ok ? 'Yes! You spelled it right! ⭐' : sch ? L_NOREVEAL : `You wrote “${r.typed}”. The word ${q.answer} is spelled ${[...q.answer].join(' ')}.`, r.ok ? 'good' : 'try');
        fb(r.ok ? `Yes! ${q.answer}!` : sch ? L_NOREVEAL : `The word ${q.answer} is spelled ${[...q.answer].map(c => c.toUpperCase()).join(', ')}.`, 0.9);
        mark('Spelling', q.q, r.ok, r.typed, q.answer, q.answer, { text: `He heard “${q.answer}” and spelled it.`, ...(sch && !r.ok ? { noReveal: true } : {}) }, r.attempts);
        $('io').insertAdjacentHTML('beforeend', `<div class="row acts"><button class="btn big primary" id="nx">${i < d.qs.length - 1 ? 'Next question →' : 'See my stars →'}</button></div>`);
        await new Promise(rr => { $('nx').onclick = rr; });
        return res();
      }
      app.innerHTML = L_exactTag() + head(L_esc(q.q)) + L_count(i, d.qs.length, 'Question') + bar + (d.passage ? `<div class="s-card s-passage">${L_esc(d.passage)}</div>` : '') + S_qPic(q.q) + `<button class="btn" id="hearQ">${SPK}Hear the question</button><div class="message" id="msg"></div><div id="lsSay"></div><div id="io"></div>`;
      const sq = () => say((d.passage ? d.passage + ' ' : '') + q.q + ' ' + q.choices.join(', or '), 0.9); $('hearQ').onclick = sq;
      if (q.say) {   // say it first, then pick
        say(q.q + ' Say your answer out loud first.', 0.9); setMsg('Say your answer out loud first! 🗣️');
        await L_mic(); const r = await L_read({ minMs: 1800, label: 'I said my answer 🗣️', nudge: 'I’m listening… say your answer!' }); stopMic();
        mark('Quiz', `Said out loud: ${q.q}`, true, '', '', null, { text: `He answered out loud first: ${q.q}`, clips: L_keepClip('quiz', run, i, r.clip) }, [r.heard ? 'said it (microphone heard him)' : 'tapped the button']); L_free();
        $('lsSay').innerHTML = ''; setMsg('Now tap the best answer.');
      } else sq();
      const sk = S_special(q);
      if (sk) {   // Dec 18: put in order / pick every right one (one try)
        const r = await S_askSpecial(q, sk), hid = !r.ok && S_isSchoolQ(d, q.q);
        if (r.ok) { stars++; confetti(); }
        setMsg(r.ok ? 'Yes! You got it! ⭐' : hid ? 'Not this time. You’ll get to try this one again later. 💪' : `The answer is: ${q.answer}.`, r.ok ? 'good' : 'try');
        if (!r.ok && !hid) { $('io').insertAdjacentHTML('afterbegin', `<div class="s-why">✅ ${L_esc(q.answer)}${q.why ? `<br>💡 ${L_esc(q.why)}` : ''}</div>`); }
        fb(r.ok ? 'Yes! ' + (q.why || '') : hid ? 'Not this time. You will get to try this one again later.' : `The answer is ${q.answer}. ${q.why || ''}`, 0.9);
        mark('Quiz', q.q, r.ok, r.his, q.answer, null, { text: q.q, why: q.why, ...(hid ? { noReveal: true } : {}), choices: q.choices }, [r.his]);
        $('io').insertAdjacentHTML('beforeend', `<div class="row acts"><button class="btn big primary" id="nx">${i < d.qs.length - 1 ? 'Next question →' : 'See my stars →'}</button></div>`);
        await new Promise(rr => { $('nx').onclick = rr; });
        return res();
      }
      const choices = L_shuf(q.choices), first = await new Promise(rr => {
        $('io').innerHTML = `<div class="ls-choices${choices.length <= 3 && choices.every(c => c.length < 24) ? ' row2' : ''}" id="ch">${choices.map((c, j) => { const p = S_choicePic(c); return `<button data-c="${j}"><span class="s-chsnd" data-s="${j}" title="Hear it">🔊</span>${p ? `<span class="s-cp">${S_art(p, 64)}</span>` : ''}${L_esc(c)}</button>`; }).join('')}</div>`;
        $('ch').onclick = e => { const hs = e.target.closest('.s-chsnd'); if (hs) { say(choices[+hs.dataset.s], 0.9); return; } const b = e.target.closest('[data-c]'); if (!b) return; $('ch').onclick = null; rr({ b, c: choices[+b.dataset.c] }); };
      });
      const ok = first.c === q.answer, hide = !ok && S_isSchoolQ(d, q.q);   // Dec 10 (Dylan): a missed school question never shows the answer; the retake teaches the skill instead
      if (d.moon && !ok && !hide) {   // Dec 2 moon fun: show his pick next to the moon, then he tries again (stars = first try only)
        first.b.classList.add('wrong'); first.b.disabled = true;
        const ap0 = S_choicePic(q.answer), tgt = ['crescent', 'halfmoon', 'fullmoon', 'newmoon'].includes(ap0) ? ap0 : 'crescent';   // Dec 3: compare with the answer's moon
        const pk = S_choicePic(first.c), cmp = `<div class="s-mcmp"><span class="s-roll">${S_art(tgt, 90)}</span><b>≠</b><span class="s-roll">${pk ? S_art(pk, 90) : ''}</span></div>`;
        const why = d.phases ? 'Not that one. Think about how the moon changes: new moon, crescent moon, half moon, and last, the full moon.' : /crescent/i.test(q.q) && pk && !/moon/.test(pk) ? `A crescent moon is thin and curved. Does ${/^[aeiou]/i.test(first.c) ? 'an' : 'a'} ${first.c} look thin and curved? Not quite!` : `Not that one. Look again!`;
        setMsg(why + ' Try again!', 'try'); $('io').insertAdjacentHTML('afterbegin', cmp); say(why + ' Try again!', 0.9);
        await new Promise(rr => { $('ch').onclick = e => { const hs = e.target.closest('.s-chsnd'); if (hs) { say(choices[+hs.dataset.s], 0.9); return; } const b = e.target.closest('[data-c]'); if (!b || b.disabled) return; const c = choices[+b.dataset.c]; if (c === q.answer) { $('ch').onclick = null; rr(); } else { b.classList.add('wrong'); b.disabled = true; say('Not that one. Try again!', 0.9); } }; });
        app.querySelector('.s-mcmp')?.remove();
      }
      if (hide) {   // no green, no red, no why: he only learns it was not right
        $('ch').querySelectorAll('button').forEach(x => { x.disabled = true; });
        setMsg('Not this time. You’ll get to try this one again later. 💪', 'try');
        fb('Not this time. You will get to try this one again later.', 0.9);
      } else {
      $('ch').querySelectorAll('button').forEach(x => { x.disabled = true; if (choices[+x.dataset.c] === q.answer) x.classList.add('right'); });
      if (!ok) first.b.classList.add('wrong'); else stars++;
      if (d.moon) { const ap = S_choicePic(q.answer); $('io').insertAdjacentHTML('afterbegin', `<div class="s-mcmp s-yay">${/crescent/i.test(q.q) && ap === 'banana' ? `<span class="s-morph"><span>${S_art('crescent', 96)}</span><span>${S_art('banana', 96)}</span></span>` : ap ? S_art(ap, 96) : ''}</div>`); confetti(); }
      setMsg(ok ? 'Yes! You got it! ⭐' : d.moon ? `You found it: ${q.answer}! 🌙` : `The answer is: ${q.answer}.`, ok || d.moon ? 'good' : 'try');
      if (q.why) $('io').insertAdjacentHTML('beforeend', `<div class="s-why">💡 ${L_esc(q.why)}</div>`);
      fb((ok ? 'Yes! ' : d.moon ? `You found it! ${q.answer}! ` : `The answer is ${q.answer}. `) + (q.why || ''), 0.9);
      }
      mark('Quiz', q.q, ok, first.c, q.answer, null, { text: q.q, why: q.why, ...(hide ? { noReveal: true } : {}), choices: q.choices, choiceHtml: Object.fromEntries(q.choices.map(c => [c, S_choicePic(c) ? S_art(S_choicePic(c), 60) : ''])) }, [first.c]);
      $('io').insertAdjacentHTML('beforeend', `<div class="row acts"><button class="btn big primary" id="nx">${i < d.qs.length - 1 ? 'Next question →' : 'See my stars →'}</button></div>`);
      await new Promise(rr => { $('nx').onclick = rr; });
      res();
    }));
    app.innerHTML = L_exactTag() + head('Quiz done!') + `<div class="s-stars" style="font-size:44px">${d.qs.map((_, j) => `<span class="${j < stars ? 'on' : ''}">⭐</span>`).join('')}</div><div class="s-card"><h3>${stars} of ${d.qs.length} right the first time!</h3></div>`;
    if (stars === d.qs.length) confetti();
    fb(`You got ${stars} of ${d.qs.length} stars!`, 0.95); await wait(1800);
    partDone(`${stars} of ${d.qs.length} right the first time.`);
  };
  const moonWatch = async () => {   // Dec 2: the moon goes from full to a thin crescent
    const sky = `<svg class="s-sky" viewBox="0 0 240 200" width="320" height="267" aria-label="The moon changing shape"><rect width="240" height="200" rx="18" fill="#1E1B4B"/>${[[30, 30], [200, 40], [40, 160], [210, 170], [120, 20], [180, 110], [20, 100]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#FFF"/>`).join('')}<defs><mask id="mmask"><rect width="240" height="200" fill="#FFF"/><circle id="mshade" cx="260" cy="100" r="62" fill="#000"/></mask></defs><circle cx="120" cy="100" r="60" fill="#33305E"/><circle cx="120" cy="100" r="60" fill="#FDE68A" mask="url(#mmask)"/></svg>`;
    app.innerHTML = L_exactTag() + head('Watch the Moon 🌙') + `<div class="s-card" style="text-align:center">${sky}</div><div class="message" id="msg"></div><div class="row acts" id="mrow"></div>`;
    if (d.phases) {   // Dec 3 (fixed 2:4x PM: the school's answer to "the last phase" is FULL moon, so the article goes new → crescent → half → full)
      if (d.sorry) {   // Dec 3: a redo after our own mistake. Tell him first, kindly, so he knows what changed
        setMsg(d.sorry, 'try'); say(d.sorry, 0.9);
        $('mrow').innerHTML = `<button class="btn big primary" id="mok">Okay, show me! →</button>`;
        await new Promise(rr => { $('mok').onclick = rr; }); $('mrow').innerHTML = '';
      }
      const NEWM = 'This is a new moon. It is dark, so we can hardly see it.';
      $('mshade').setAttribute('cx', '118'); setMsg(NEWM); say(NEWM + ' Watch the moon change shape.', 0.9); await wait(3600);
      const sh = $('mshade'), go = (from, to, D) => new Promise(rr => { const t0 = performance.now(); const st = t => { const k = Math.min(1, (t - t0) / D); sh.setAttribute('cx', String(from + (to - from) * k)); if (k < 1) requestAnimationFrame(st); else rr(); }; requestAnimationFrame(st); });
      const STOPS = [[136, 'Now it is a crescent moon. It is thin and curved.'], [182, 'Now it is a half moon. We see half of it.'], [260, 'Last comes the full moon. It is big and round!']];
      const play = async () => { sh.setAttribute('cx', '118'); let at = 118; for (const [cx, m] of STOPS) { await go(at, cx, 2400); at = cx; setMsg(m + ' 🌙', 'good'); say(m, 0.9); await wait(3000); } };
      await play();
      mark('Watch the Moon', 'Watched the moon phases', true, '', '', null, { text: 'He watched the moon go new → crescent → half → full moon.' }, ['watched']); L_free();
      $('mrow').innerHTML = `<button class="btn" id="again">↻ Watch again</button><button class="btn big primary" id="mnx">I saw it! →</button>`;
      $('again').onclick = () => { setMsg(NEWM); play(); };
      await new Promise(rr => { $('mnx').onclick = rr; }); partDone('You watched the moon phases!');
      return;
    }
    setMsg('This is a full moon. It is big and round!'); say('This is a full moon. It is big and round! Watch the moon change shape.', 0.9);
    await wait(3200);
    const sh = $('mshade'), t0 = performance.now(), D = 4500;
    await new Promise(rr => { const step = t => { const k = Math.min(1, (t - t0) / D); sh.setAttribute('cx', String(260 - (260 - 136) * k)); if (k < 1) requestAnimationFrame(step); else rr(); }; requestAnimationFrame(step); });
    setMsg('Now it is a crescent moon! A crescent is thin and curved. 🌙', 'good'); say('Now it is a crescent moon! A crescent is thin and curved. What does it look like to you?', 0.9);
    mark('Watch the Moon', 'Watched the moon go from full to crescent', true, '', '', null, { text: 'He watched the moon change from a full moon to a crescent moon.' }, ['watched']); L_free();
    $('mrow').innerHTML = `<button class="btn" id="again">↻ Watch again</button>`; $('again').onclick = () => { sh.setAttribute('cx', '260'); const t1 = performance.now(); const st = t => { const k = Math.min(1, (t - t1) / D); sh.setAttribute('cx', String(260 - (260 - 136) * k)); if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); };
    $('mrow').insertAdjacentHTML('beforeend', `<button class="btn big primary" id="mnx">I saw it! →</button>`);
    await new Promise(rr => { $('mnx').onclick = rr; }); partDone('You watched the moon change!');
  };
  const learn = async () => {   // Dec 9: Learn It First (cards, then practice taps with try-again; not graded)
    const L = d.learn, plain = t => String(t).replace(/\*\*/g, ''), rich = t => L_esc(t).replace(/\*\*(.+?)\*\*/g, '<b style="color:#FDE68A">$1</b>');
    for (let i = 0; i < L.length; i++) {
      const c = L[i];
      if (c.card) {
        app.innerHTML = head('Read and listen 💡') + L_count(i, L.length, 'Step') + `<div class="s-card s-passage" style="font-size:28px">${rich(c.card)}</div><div class="message" id="msg"></div><div class="row acts"><button class="btn" id="hearL">${SPK}Hear it again</button><button class="btn big primary" id="lnx" disabled>Got it →</button></div>`;
        const h = () => say(plain(c.card), 0.9); $('hearL').onclick = h; h();
        setTimeout(() => { const b = $('lnx'); if (b) b.disabled = false; }, 1500);
        await new Promise(rr => { $('lnx').onclick = rr; });
        continue;
      }
      app.innerHTML = head('Practice 🧠') + L_count(i, L.length, 'Step') + `<div class="s-card s-passage">${rich(c.q)}</div>${S_qPic(c.q)}<button class="btn" id="hearQ">${SPK}Hear it</button><div class="message" id="msg"></div><div id="io"></div>`;
      const choices = L_shuf(c.choices), sq = () => say(plain(c.q) + ' ' + c.choices.join(', or '), 0.9); $('hearQ').onclick = sq; sq();
      $('io').innerHTML = `<div class="ls-choices row2" id="ch">${choices.map((x, j) => `<button data-c="${j}"><span class="s-chsnd" data-s="${j}" title="Hear it">🔊</span>${L_esc(x)}</button>`).join('')}</div>`;
      const picks = [];
      await new Promise(rr => { $('ch').onclick = e => { const hs = e.target.closest('.s-chsnd'); if (hs) { say(choices[+hs.dataset.s], 0.9); return; } const b = e.target.closest('[data-c]'); if (!b || b.disabled) return; const x = choices[+b.dataset.c]; picks.push(x);
        if (x === c.answer) { $('ch').onclick = null; b.classList.add('right'); rr(); } else { b.classList.add('wrong'); b.disabled = true; const m = `Not that one. ${c.why} Try again!`; setMsg(m, 'try'); say(m, 0.9); } }; });
      setMsg(`Yes! ${c.answer}! ⭐`, 'good'); fb(`Yes! ${c.answer}! ` + (c.why || ''), 0.9);
      if (c.why) $('io').insertAdjacentHTML('beforeend', `<div class="s-why">💡 ${L_esc(c.why)}</div>`);
      mark('Learn It First', `Practice: ${plain(c.q)}`, picks.length === 1, picks[0], c.answer, null, { text: plain(c.q), why: c.why, choices: c.choices }, picks); L_free();
      $('io').insertAdjacentHTML('beforeend', `<div class="row acts"><button class="btn big primary" id="lnx">Next →</button></div>`);
      await new Promise(rr => { $('lnx').onclick = rr; });
    }
    partDone('Now you know it! Time for the quiz.');
  };
  PARTS = d.moon ? [{ name: 'Watch the Moon', run: moonWatch }, { name: 'Quiz', run: ask }] : [{ name: 'Quiz', run: ask }];
  if (d.learn && d.learn.length) PARTS.unshift({ name: 'Learn It First', run: learn });
  return { intro: d.learn && d.learn.length ? `${d.heading}! First a little help, then ${d.qs.length === 1 ? 'the question' : d.qs.length + ' questions'}.` : d.moon ? `${d.heading}! First watch the moon change shape, then answer ${d.qs.length} questions.` : `${d.heading}: ${d.qs.length} questions. Listen to each one and tap your answer!` };
};

/* =====================================================================
   🧠 Learn It Again (Nov 13, 2026). Dylan: he got "How long does it take for the Earth to spin once on its axis?" wrong on the
   Seasons Quiz (picked one year), "need extra help developed for this". Extra help for quiz questions he missed, like Fix My Spelling
   Mistakes is for spelling: his device adds it by itself (spell.html autoRelearn) under 🛠️ Extra help, and a grown-up can assign it.
   Each question: Learn It (what he picked, the right answer with its picture, why, and what his pick really means), Show Me (hands-on,
   when there is one for the idea: spin the Earth once = one day; take it around the sun = one year), then Check It (the question again,
   new order, one try: the only graded part). A question stays on his day until his latest Check It try at it was right.
   Data { qs: [{ q, choices, answer, why, his }] }.
   ===================================================================== */
// the "why" of a question from the built-in school quizzes (older results didn't save it)
function S_whyFor(q) {
  const k = String(q || '').trim().toLowerCase();
  for (const sc of Object.values(LT.quiz.schools || {})) { const f = S_quizParse(sc.set().questions).find(x => x.q.toLowerCase() === k); if (f) return f; }
  return null;
}
// what a (wrong) choice really means, so he learns from his pick
function S_factFor(c) {
  const x = String(c || '').toLowerCase();
  if (/thermometer|how hot/.test(x)) return 'A thermometer measures how hot or cold it is. A rain gauge measures rain.';   // Nov 20 (The Rain Catcher)
  if (/wind vane/.test(x)) return 'A wind vane shows which way the wind is blowing. A rain gauge measures rain.';
  if (/look nice/.test(x)) return 'The marks aren’t there to look nice. Each mark is one centimeter, so we can count how much rain fell.';
  if (/cereal|shoes/.test(x)) return 'That isn’t about the weather. A weather observation tells about the sky, rain, wind, or how hot or cold it is.';
  if (/week/.test(x)) return 'One week is 7 days. The Earth spins 7 times in one week.';
  if (/year|365/.test(x)) return 'One year is how long the Earth takes to go all the way around the sun. That’s 365 days, much longer than one spin!';
  if (/month/.test(x)) return 'One month is about 30 days.';
  if (/moon/.test(x)) return 'The moon goes around the Earth. The Earth goes around the sun.';
  if (/mars/.test(x)) return 'Mars is another planet. It goes around the sun too.';
  if (/closer/.test(x)) return 'The Earth isn’t closer to the sun in summer. It’s the tilt: our part of the Earth leans toward the sun.';
  if (/bigger/.test(x)) return 'The sun stays the same size all year.';
  if (/\bsummer\b/.test(x)) return 'Summer is the hottest season, with the most direct sunlight.';
  if (/\bwinter\b/.test(x)) return 'Winter is the coldest season. It can be snowy.';
  if (/\bspring\b/.test(x)) return 'Spring comes after winter. It gets warmer, it rains more, and flowers grow.';
  if (/\b(fall|autumn)\b/.test(x)) return 'Fall comes after summer. It gets cooler and the leaves change colors.';
  return '';
}
// which hands-on demos fit a question: spin (one day) and/or orbit (one year)
function S_demosFor(q) {
  const t = `${q.q} ${q.answer}`.toLowerCase(), his = String(q.his || '').toLowerCase(), out = [];
  if (/spin|axis|day and night|24 hours/.test(t)) out.push('spin');
  if (/orbit|around the sun|365|one year/.test(t) || (out.includes('spin') && /year|365/.test(his))) out.push('orbit');
  if (out.includes('spin') && /week/.test(his)) out.push('week');
  if (/clara barton/.test(t)) out.push('clara');   // Social Studies: helper, not fighter (Nov 13)
  return out;
}
// "Why did you pick that one?" choices for questions where we know the likely mix-ups. Each: [button, what the page says back].
function S_whyPick(q) {
  if (!q.his || q.his.toLowerCase() === q.answer.toLowerCase()) return null;
  if (/clara barton/i.test(q.q)) return [
    ['💪 She was brave', 'You’re right, she was very brave! But brave doesn’t always mean fighting. Clara was brave because she went to the battlefield to help.'],
    ['⚔️ It said “battle”', 'Good noticing! Clara was on the battlefield. But she wasn’t there to fight. She was there to help hurt soldiers.'],
    ['👼 “Angel of the Battlefield”', 'That’s her nickname! The soldiers called her an angel because she came to help them, not to fight.'],
    ['🤷 I guessed', 'That’s OK! Let’s learn it together so you won’t have to guess next time.']
  ];
  return null;
}
// Clara Barton Show Me: does she do this? (for the cross-it-out step)
function S_claraReason(c) {
  const x = String(c || '').toLowerCase();
  if (/nurse|helping/.test(x)) return [true, 'Yes! Clara was a nurse. She helped hurt soldiers in the Civil War.'];
  if (/fought|fight|battle/.test(x)) return [false, 'No! Clara didn’t fight. She helped. And World War One came after she died.'];
  if (/washington|revolutionary/.test(x)) return [false, 'No! George Washington lived long before Clara was born.'];
  if (/general|rank|soldier/.test(x)) return [false, 'No! Clara wasn’t a soldier or a general. She was a nurse.'];
  return [false, 'No, Clara didn’t do that.'];
}
const S_CLARA_SORT = [
  ['🪖', 'A soldier', 'fighter', 'A soldier fights in a war.'],
  ['👩‍⚕️', 'A nurse', 'helper', 'A nurse takes care of people who are hurt or sick.'],
  ['🎖️', 'A general', 'fighter', 'A general is the boss of the soldiers. A general leads the fighting.'],
  ['🧑‍⚕️', 'A doctor', 'helper', 'A doctor helps sick and hurt people get better.'],
  ['🩹', 'A Red Cross volunteer', 'helper', 'Red Cross volunteers help people with health care and supplies.'],
  ['👩‍⚕️', 'Clara Barton', 'helper', 'Clara Barton was a nurse. She helped hurt soldiers. She did not fight!']
];
const S_RL_TITLE = '🧠 Let’s learn it again';
Object.assign(LT, {
  relearn: {
    name: 'Learn It Again (quiz mistakes)', cls: 'science', noSchool: true,
    help: 'Extra help for quiz questions he got wrong (any class: it’s under Science and Social Studies). Each question: he sees what he picked and the right answer with its picture, hears why, and learns what his pick really means. When there’s a hands-on part for the idea (spin the Earth once = one day, take it around the sun = one year), he does it. Then he answers the question again (the only graded part). On his device it shows under “🛠️ Extra help”. You don’t have to assign it for today’s quizzes: his device adds it by itself as soon as he misses a quiz question.',
    schools: {},
    own: () => ({ questions: '' }),
    fields: () => [
      { k: 'questions', label: 'Questions', type: 'area', rows: 6, help: 'Like the Quiz: question | choice | choice | answer // why. To show him what he picked, add it at the end after >> (… // why >> one year). To tell him why his pick isn’t right, add // after it (… >> She fought in World War I // She didn’t fight. She helped.). The 📥 buttons fill this in from his quiz results.' }
    ],
    acts: () => [['today', '📥 Load his quiz mistakes from today'], ['week', '📥 From the last 7 days']],
    act: (a, c) => S_loadQuizMisses(a === 'today' ? 0 : 6, c),
    title: () => S_RL_TITLE,
    data: c => { const sq = L_lines(c.schoolQ || '').map(x => x.toLowerCase());   // Dec 10: schoolQ = school questions (no answer shown; lesson + warm-ups from the school quiz's retake)
      const qs = String(c.questions || '').split('\n').map(l => { const [main, after = ''] = l.split('>>'), [his = '', hisWhy = ''] = after.split('//'); const q = S_quizParse(main)[0]; return q ? { q: q.q, choices: q.choices, answer: q.answer, why: q.why, his: his.trim(), ...(hisWhy.trim() ? { hisWhy: hisWhy.trim() } : {}), ...(sq.includes(q.q.toLowerCase()) ? { school: true, tries: 0 } : {}) } : null; }).filter(Boolean).slice(0, 8);
      return { qs, ...(qs.some(q => q.school) ? { schoolQ: qs.filter(q => q.school).map(q => q.q) } : {}) }; },
    check: d => d.qs.length ? '' : 'Type the questions, or tap 📥 to load his quiz mistakes.'
  }
});
L_IDS.push('relearn');
L_CLASS_OF.relearn = 'science';
// the quiz questions he missed (Study database + this device), as Learn It Again lines
async function S_loadQuizMisses(days, c) {
  await new Promise(r => setTimeout(r));
  const msg = t => { const el = document.getElementById('lsLoad'); if (el) el.textContent = t; };
  msg('Looking for his quiz mistakes…');
  const from = new Date(); from.setHours(0, 0, 0, 0); from.setDate(from.getDate() - days);
  let recs = [];
  try { const sb = sbClient(); if (sb) { const { data } = await sb.from('study_log').select('t,data').eq('kind', 'sheet').gte('t', from.toISOString()); recs = (data || []).map(r => r.data).filter(Boolean); } } catch (e) { }
  try { (store('sheet-log') || []).forEach(r => { if (r && r.t >= +from && !recs.some(x => x.id === r.id)) recs.push(r); }); } catch (e) { }
  const got = new Map();
  recs.filter(r => r.tool === 'quiz').sort((a, b) => a.t - b.t).forEach(r => (r.items || []).forEach(it => {
    if (it.part !== 'Quiz' || it.ok || !it.answer) return;
    const sh = it.shown || {}, f = S_whyFor(it.label), choices = sh.choices || (f && f.choices) || [];
    if (choices.length < 2) return;
    got.set(it.label.toLowerCase(), `${it.label} | ${choices.join(' | ')} | ${it.answer}${sh.why || (f && f.why) ? ` // ${sh.why || f.why}` : ''}${it.typed ? ` >> ${it.typed}` : ''}`);
  }));
  if (!got.size) { msg(days ? 'No quiz mistakes in the last 7 days. 🎉' : 'No quiz mistakes today. 🎉 (Results show up here once he finishes a quiz.)'); return; }
  const lines = String(c.questions || '').split('\n').filter(l => l.trim()), have = lines.map(l => l.split('|')[0].trim().toLowerCase());
  const add = [...got].filter(([k]) => !have.includes(k));
  c.questions = [...lines, ...add.map(([, l]) => l)].join('\n');
  if (typeof save === 'function') save();
  if (typeof renderPanel === 'function') renderPanel();
  msg(add.length ? `Added ${add.length} question${add.length > 1 ? 's' : ''}.` : 'Those questions are already in the list.');
}
if (!L_IN_DO) LT.relearn.print = (d, exact) => L_sheetOf(nameDate() + title('Let’s learn it again', 'Read it, then circle the answer', star('#22C55E'), star('#F59E0B'))
  + `<div style="display:flex;flex-direction:column;gap:16px;padding:6px 30px">${d.qs.map((q, i) => { const p = S_choicePic(q.answer);
    return `<div><div style="font:600 21px Andika,sans-serif"><b>${i + 1}.</b> ${L_esc(q.q)}</div><div style="display:flex;gap:12px;align-items:center;padding:6px 0 0 26px">${p ? S_art(p, 60) : ''}<div style="font-size:18px"><b>Answer: ${L_esc(q.answer)}</b>${q.why ? `<br>${L_esc(q.why)}` : ''}</div></div><div style="display:flex;flex-wrap:wrap;gap:10px;padding:8px 0 0 26px"><span style="font-size:16px;color:#475569">Now circle it:</span>${L_shuf(q.choices).map(c => `<span style="border:2px solid #94A3B8;border-radius:999px;padding:3px 14px;font-size:18px">${L_esc(c)}</span>`).join('')}</div></div>`; }).join('')}</div>`, exact, { gap: 10 });

if (L_IN_DO) { const st = document.createElement('style'); st.textContent = `
  .rl-q { font:600 24px Andika,sans-serif; } .rl-was { font:600 22px Fredoka,sans-serif; color:#FCA5A5; display:flex; flex-wrap:wrap; align-items:center; gap:4px 8px; justify-content:center; text-align:center; width:min(640px,94vw); }
  .rl-was s { color:#F87171; text-decoration-thickness:3px; } .rl-was svg, .rl-ans svg { flex:none; }
  .rl-ans { display:flex; align-items:center; gap:12px; justify-content:center; background:#0E2A1F; border:3px solid var(--good); border-radius:16px; padding:8px 16px; width:min(640px,94vw); font:700 28px Fredoka,sans-serif; color:#BBF7D0; }
  .rl-fact { background:#2A1F0E; border:2px solid #F59E0B; border-radius:14px; padding:10px 14px; font-size:20px; width:min(640px,94vw); color:#FDE68A; }
  .rl-hide { visibility:hidden; } .rl-demo { width:min(760px,96vw,110vh); touch-action:none; display:block; background:#0B1324; border-radius:20px; cursor:grab; }
  .s-card .rl-big { font:700 30px Fredoka,sans-serif; }
  .cb-card { display:flex; flex-direction:column; align-items:center; gap:4px; background:var(--surface-2); border:3px solid var(--line); border-radius:20px; padding:14px 30px; }
  .cb-emo { font-size:84px; line-height:1.1; } .cb-name { font:700 30px Fredoka,sans-serif; }
  .cb-two { display:flex; gap:14px; justify-content:center; flex-wrap:wrap; } .cb-two button { font:700 28px Fredoka,sans-serif; min-width:220px; padding:16px 22px; border-radius:18px; border:3px solid var(--line); background:var(--surface-2); color:var(--ink); cursor:pointer; touch-action:manipulation; }
  .cb-two button.wrong { border-color:var(--bad); background:var(--bad-bg); color:#FCA5A5; } .cb-two button.right { border-color:var(--good); background:var(--good-bg); color:var(--good); }
  .cb-scene { display:flex; gap:18px; align-items:stretch; justify-content:center; flex-wrap:wrap; width:min(760px,96vw); }
  .cb-sol { flex:1 1 280px; background:#3B2F1E; border:3px dashed #A16207; border-radius:20px; padding:12px; text-align:center; } .cb-sol .cb-emo { font-size:96px; } .cb-got { font-size:44px; min-height:56px; }
  .cb-bag { flex:1 1 280px; background:var(--surface-2); border:3px solid var(--line); border-radius:20px; padding:12px; display:grid; grid-template-columns:1fr 1fr; gap:10px; }
  .cb-bag button { font:700 20px Fredoka,sans-serif; border:3px solid var(--line); background:#0F172A; color:var(--ink); border-radius:16px; padding:8px; cursor:pointer; touch-action:manipulation; } .cb-bag button span { display:block; font-size:48px; }
  .cb-bag button.used { visibility:hidden; } .cb-bag button.no { border-color:var(--bad); text-decoration:line-through; opacity:.5; } .cb-shake { animation:cbShake .4s; }
  @keyframes cbShake { 25% { transform:translateX(-8px); } 75% { transform:translateX(8px); } }
  .cb-ch { font:700 24px Fredoka,sans-serif; border:3px solid var(--line); background:var(--surface-2); border-radius:16px; padding:12px 16px; width:min(640px,94vw); text-align:center; }
  .cb-ch.no { text-decoration:line-through; text-decoration-thickness:4px; color:#94A3B8; border-color:var(--bad); } .cb-ch.yes { border-color:var(--good); background:var(--good-bg); color:var(--good); } .cb-ch.now { border-color:#F59E0B; }
  .cb-list { display:flex; flex-direction:column; gap:10px; align-items:center; } .rl-cmp { display:flex; flex-wrap:wrap; gap:12px; justify-content:center; } .rl-cmp .s-card { width:min(300px,44vw); }
`; document.head.appendChild(st); }

LT.relearn.run = () => {
  const d = SD, QS = (d.qs || []).map(q => { const f = !q.why || !q.choices ? S_whyFor(q.q) : null; return { ...q, why: q.why || (f && f.why) || '', choices: q.choices && q.choices.length ? q.choices : (f ? f.choices : [q.answer]) }; });
  const pic = (c, s = 56) => { const p = S_choicePic(c); return p ? S_art(p, s) : ''; };
  QS.forEach(q => { if (q.school) q.rt = S_retakeFor(q.q, q.answer); });
  const plain = t => String(t).replace(/\*\*/g, ''), rich = t => L_esc(t).replace(/\*\*(.+?)\*\*/g, '<b style="color:#FDE68A">$1</b>');
  /* Dec 10, 2026: a school question. No "you picked", no answer: a lesson on the skill with new examples, then a NEW warm-up question he
     has to get right on the first try (a miss = the why for that one, then another new one), then the school question (Check It). */
  const schoolLearn = async (q, i) => {
    const rt = q.rt || { teach: [], warm: [] };
    const teach = rt.teach.length ? rt.teach : [{ card: 'Let’s look at this question again. This time, listen to the question and **every** answer before you tap. Think about it first!' }];
    for (let k = 0; k < teach.length; k++) {
      const c = teach[k];
      if (c.card) {
        app.innerHTML = L_exactTag() + head('Learn it 💡') + L_count(k, teach.length, 'Step') + `<div class="s-card s-passage" style="font-size:28px">${rich(c.card)}</div><div class="message" id="msg"></div><div class="row acts"><button class="btn" id="hearL">${SPK}Hear it again</button><button class="btn big primary" id="lnx" disabled>Got it →</button></div>`;
        const h = () => say(plain(c.card), 0.9); $('hearL').onclick = () => { if (canTalk) speechSynthesis.cancel(); h(); };
        await Promise.race([h(), wait(12000)]); $('lnx').disabled = false;
        await new Promise(rr => { $('lnx').onclick = rr; }); if (canTalk) speechSynthesis.cancel();
        mark('Learn the Skill', plain(c.card).slice(0, 90), true, '', '', null, { text: plain(c.card) }, ['read it']); L_free();
        continue;
      }
      app.innerHTML = L_exactTag() + head('Practice 🧠') + L_count(k, teach.length, 'Step') + `<div class="s-card s-passage">${rich(c.q)}</div>${S_qPic(c.q)}<button class="btn" id="hearQ">${SPK}Hear it</button><div class="message" id="msg"></div><div id="io"></div>`;
      const choices = L_shuf(c.choices), sq = () => say(plain(c.q) + ' ' + c.choices.join(', or '), 0.9); $('hearQ').onclick = sq; sq();
      $('io').innerHTML = `<div class="ls-choices row2" id="ch">${choices.map((x, j) => `<button data-c="${j}"><span class="s-chsnd" data-s="${j}" title="Hear it">🔊</span>${L_esc(x)}</button>`).join('')}</div>`;
      const picks = [];
      await new Promise(rr => { $('ch').onclick = e => { const hs = e.target.closest('.s-chsnd'); if (hs) { say(choices[+hs.dataset.s], 0.9); return; } const b = e.target.closest('[data-c]'); if (!b || b.disabled) return; const x = choices[+b.dataset.c]; picks.push(x);
        if (x === c.answer) { $('ch').onclick = null; b.classList.add('right'); rr(); } else { b.classList.add('wrong'); b.disabled = true; const m = `Not that one. ${c.why || ''} Try again!`; setMsg(m, 'try'); say(m, 0.9); } }; });
      const a0 = c.answer.replace(/[.!?]$/, ''); setMsg(`Yes! ${a0}! ⭐`, 'good'); fb(`Yes! ${a0}! ` + (c.why || ''), 0.9);
      if (c.why) $('io').insertAdjacentHTML('beforeend', `<div class="s-why">💡 ${L_esc(c.why)}</div>`);
      mark('Learn the Skill', `Practice: ${plain(c.q)}`, picks.length === 1, picks[0], c.answer, null, { text: plain(c.q), why: c.why, choices: c.choices }, picks); L_free();
      $('io').insertAdjacentHTML('beforeend', `<div class="row acts"><button class="btn big primary" id="lnx">Next →</button></div>`);
      await new Promise(rr => { $('lnx').onclick = rr; });
    }
    // Warm-up: new questions on the same skill, each asked once (one he was told the answer to never comes back). Graded first try.
    // He moves on to the real question after one right on the first try, or when the new questions run out.
    const pool = L_shuf(rt.warm || []);
    for (let n = 0; n < pool.length; n++) {
      const w = pool[n], choices = L_shuf(w.choices);
      app.innerHTML = L_exactTag() + head(L_esc(w.q)) + `<div class="s-card" style="text-align:center"><b>Warm-up ${n + 1}</b> · a new question to show you know how</div>${w.passage ? `<div class="s-card s-passage">${L_esc(w.passage)}</div>` : ''}${S_qPic(w.q)}<button class="btn" id="hearQ">${SPK}Hear the question</button><div class="message" id="msg"></div><div id="io"></div>`;
      const sq = () => say(w.q + ' ' + w.choices.join(', or '), 0.9); $('hearQ').onclick = sq; sq();
      $('io').innerHTML = `<div class="ls-choices${choices.length <= 3 && choices.every(c => c.length < 24) ? ' row2' : ''}" id="ch">${choices.map((c, j) => `<button data-c="${j}"><span class="s-chsnd" data-s="${j}" title="Hear it">🔊</span>${L_esc(c)}</button>`).join('')}</div>`;
      const first = await new Promise(rr => { $('ch').onclick = e => { const hs = e.target.closest('.s-chsnd'); if (hs) { say(choices[+hs.dataset.s], 0.9); return; } const b = e.target.closest('[data-c]'); if (!b) return; $('ch').onclick = null; rr({ b, c: choices[+b.dataset.c] }); }; });
      const ok = first.c === w.answer;
      $('ch').querySelectorAll('button').forEach(x => { x.disabled = true; if (choices[+x.dataset.c] === w.answer) x.classList.add('right'); });
      if (!ok) first.b.classList.add('wrong'); else confetti();
      setMsg(ok ? 'Yes! You got it on the first try! ⭐ Now the real question.' : `Not that one. The answer is: ${w.answer.replace(/[.!?]$/, '')}.${n < pool.length - 1 ? ' Let’s try another one!' : ''}`, ok ? 'good' : 'try');
      if (w.why) $('io').insertAdjacentHTML('beforeend', `<div class="s-why">💡 ${L_esc(w.why)}</div>`);
      fb((ok ? 'Yes! ' : `The answer is ${w.answer.replace(/[.!?]$/, '')}. `) + (w.why || ''), 0.9);
      mark('Warm-Up', w.q, ok, first.c, w.answer, null, { text: w.q, why: w.why, choices: w.choices, warmFor: q.q }, [first.c]);
      $('io').insertAdjacentHTML('beforeend', `<div class="row acts"><button class="btn big primary" id="nx">${ok || n === pool.length - 1 ? 'Next →' : 'Try another one →'}</button></div>`);
      await new Promise(rr => { $('nx').onclick = rr; });
      if (ok) break;
    }
  };
  const learn = async () => {
    await each(QS.length, i => new Promise(async done => {
      if (QS[i].school) { await schoolLearn(QS[i], i); return done(); }
      const askWhy = S_whyPick(QS[i]);
      if (askWhy) {   // first find out why he picked it (Nov 13, Dylan: he picked the same wrong answer twice)
        const q0 = QS[i];
        app.innerHTML = L_exactTag() + head('First, tell me something!') + L_count(i, QS.length, 'Question') + `<div class="s-card"><div class="rl-q">${L_esc(q0.q)}</div></div><div class="rl-was">You picked <s>${L_esc(q0.his)}</s></div><h3 style="margin:6px 0 0">Why did you pick that one?</h3><div class="ls-choices" id="why">${askWhy.map(([b], j) => `<button data-w="${j}">${L_esc(b)}</button>`).join('')}</div><div class="message" id="msg"></div>`;
        say(`${q0.q} You picked: ${q0.his.replace(/[.!?]$/, '')}. Why did you pick that one?`, 0.9);
        const j = await new Promise(r => { $('why').onclick = e => { const b = e.target.closest('[data-w]'); if (!b) return; $('why').onclick = null; b.classList.add('right'); $('why').querySelectorAll('button').forEach(x => x.disabled = true); r(+b.dataset.w); }; });
        if (canTalk) speechSynthesis.cancel();
        setMsg(askWhy[j][1], 'good');
        mark('Learn It', 'Why he picked it', true, askWhy[j][0], '', null, { text: `Why did he pick “${q0.his}”? He said: ${askWhy[j][0]}` }, [askWhy[j][0]]); L_free();
        await Promise.race([say(askWhy[j][1], 0.9), wait(15000)]);
        $('msg').insertAdjacentHTML('afterend', '<div class="row acts"><button class="btn big primary" id="ok">Next →</button></div>'); await new Promise(r => { $('ok').onclick = r; });
      }
      const q = QS[i], fact = q.his && q.his.toLowerCase() !== q.answer.toLowerCase() ? (q.hisWhy || S_factFor(q.his)) : '';
      const aboutHis = q.his && q.his.split(/\s+/).length > 4 ? 'Why not the one you picked?' : `What about ${q.his}?`;   // a sentence-long pick (Social Studies) reads better this way
      app.innerHTML = L_exactTag() + head('Let’s learn this one again!') + L_count(i, QS.length, 'Question')
        + `<div class="s-card"><div class="rl-q">${L_esc(q.q)}</div></div><button class="btn" id="hearQ">${SPK}Hear it again</button>`
        + (q.his ? `<div class="rl-was" id="rlWas">Earlier you picked ${pic(q.his, 40)}<s>${L_esc(q.his)}</s></div>` : '')
        + `<div class="rl-ans rl-hide" id="rlAns">${pic(q.answer, 64)}<span>${L_esc(q.answer)} ✓</span></div>`
        + (q.why ? `<div class="s-why rl-hide" id="rlWhy">💡 ${L_esc(q.why)}</div>` : '')
        + (fact ? `<div class="rl-fact rl-hide" id="rlFact"><b>${L_esc(aboutHis)}</b> ${L_esc(fact)}</div>` : '')
        + `<div class="row acts"><button class="btn big primary" id="rlGo" disabled>I got it →</button></div>`;
      let gen = 0;
      const tell = async () => {
        const my = ++gen, ok = () => my === gen, show = id => { const el = $(id); if (el) el.classList.remove('rl-hide'); };
        await say(q.q, 0.9); if (!ok()) return;
        if (q.his) { await say(`Earlier you picked ${q.his}.`, 0.9); if (!ok()) return; }
        show('rlAns'); await say(`The answer is ${q.answer.replace(/[.!?]$/, '')}.`, 0.9); if (!ok()) return;
        if (q.why) { show('rlWhy'); await say(q.why, 0.9); if (!ok()) return; }
        if (fact) { show('rlFact'); await say(`${aboutHis} ${fact}`, 0.9); }
      };
      $('hearQ').onclick = () => { if (canTalk) speechSynthesis.cancel(); tell(); };
      await Promise.race([tell(), wait(30000)]);
      ['rlAns', 'rlWhy', 'rlFact'].forEach(id => { const el = $(id); if (el) el.classList.remove('rl-hide'); });
      $('rlGo').disabled = false;
      $('rlGo').onclick = () => { gen++; if (canTalk) speechSynthesis.cancel();
        mark('Learn It', q.q, true, '', q.answer, null, { text: `${q.q}${q.his ? ` Earlier he picked “${q.his.replace(/[.!?]$/, '')}”.` : ''} The answer: ${q.answer.replace(/[.!?]$/, '')}. ${q.why}${fact ? ` (${fact})` : ''}` }, ['learned it']); L_free(); done(); };
    }));
    partDone('Now you know them!');
  };

  /* ---- Show Me: the Earth spins once = one day (seen from above the North Pole, so it turns counterclockwise; the sun is on the left,
     the night side is on the right). Our house starts at sunrise (top); 90° = noon, 180° = sunset, 270° = midnight, 360° = morning again. */
  const turnDemo = (draw, { per = 45, label = 'Spin it ↺', speak = () => '', cx, cy }) => new Promise(res => {
    let prog = 0, last = null, busy = false, finished = false, said = new Set();
    const box = $('demo'), set = p => {
      prog = Math.max(0, Math.min(360, p)); box.innerHTML = draw(prog);
      const line = speak(prog, said); if (line) fb(line, 0.95);
      if (prog >= 360 && !finished) { finished = true; box.onpointerdown = box.onpointermove = box.onpointerup = null; $('turn').disabled = true; res(); }
    };
    box.onpointerdown = e => { if (finished) return; box.setPointerCapture && box.setPointerCapture(e.pointerId); const r = box.getBoundingClientRect(), s = r.width / 640; last = Math.atan2(e.clientY - r.top - cy * s, e.clientX - r.left - cx * s) * 180 / Math.PI; };
    box.onpointermove = e => { if (last === null || finished) return; const r = box.getBoundingClientRect(), s = r.width / 640, a = Math.atan2(e.clientY - r.top - cy * s, e.clientX - r.left - cx * s) * 180 / Math.PI; let dlt = a - last; if (dlt > 180) dlt -= 360; if (dlt < -180) dlt += 360; last = a; if (Math.abs(dlt) < 40) set(prog - dlt); };
    box.onpointerup = box.onpointercancel = () => { last = null; };
    $('turn').textContent = label;
    $('turn').onclick = () => { if (busy || finished) return; busy = true; const from = prog, to = Math.min(360, prog + per), t0 = performance.now();
      const step = now => { const k = Math.min(1, (now - t0) / 650); set(from + (to - from) * k); if (k < 1 && !finished) requestAnimationFrame(step); else busy = false; }; requestAnimationFrame(step); };
    set(0);
  });
  const house = `<g><rect x="-9" y="-16" width="18" height="14" fill="#FDE68A" stroke="#1F2937" stroke-width="2"/><path d="M-12 -15 L0 -26 L12 -15Z" fill="#DC2626" stroke="#1F2937" stroke-width="2"/><rect x="-3" y="-9" width="6" height="7" fill="#7C4A1E"/></g>`;
  const spinScene = a => {
    const ex = 410, ey = 180, R = 105, hr = a / 15, night = a > 180 && a < 360, h = Math.round(hr);
    const when = a < 1 ? 'Sunrise: morning! 🌅' : a < 80 ? 'Morning ☀️' : a < 100 ? 'Noon ☀️' : a < 170 ? 'Afternoon ☀️' : a < 190 ? 'Sunset 🌇' : a < 260 ? 'Night 🌙' : a < 280 ? 'Middle of the night 🌙' : a < 359 ? 'Night 🌙 (almost morning)' : 'Morning again! 🌅';
    const clockA = (hr / 24) * 360;
    return `<svg viewBox="0 0 640 360" style="width:100%;display:block" aria-label="Spin the Earth">${Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 97) % 640}" cy="${(i * 53) % 360}" r="1.2" fill="#E2E8F0" opacity=".5"/>`).join('')}
      <circle cx="40" cy="180" r="70" fill="#FACC15"/><circle cx="40" cy="180" r="86" fill="#FACC15" opacity=".22"/><text x="60" y="186" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="20" font-weight="700" fill="#92400E">Sun</text>
      ${[120, 150, 180, 210, 240].map(y => `<line x1="128" y1="${y}" x2="${ex - R - 8}" y2="${y}" stroke="#FDE68A" stroke-width="3" opacity=".4" stroke-dasharray="8 7"/>`).join('')}
      <defs><clipPath id="rlE"><circle cx="${ex}" cy="${ey}" r="${R}"/></clipPath></defs>
      <circle cx="${ex}" cy="${ey}" r="${R}" fill="#2563EB" stroke="#1E3A8A" stroke-width="4"/>
      <g transform="rotate(${-a} ${ex} ${ey})"><g clip-path="url(#rlE)" fill="#22C55E"><path d="M${ex - 60} ${ey - 40} q30 -30 60 -6 q-8 34 -40 28 q-26 8 -20 -22z"/><path d="M${ex + 20} ${ey + 10} q40 -14 56 18 q-14 40 -48 26z"/><path d="M${ex - 70} ${ey + 40} q20 -6 30 10 q-10 20 -26 10z"/></g>
        <g transform="translate(${ex} ${ey - R + 4}) scale(1.7)">${house}</g></g>
      <path d="M${ex} ${ey - R} A${R} ${R} 0 0 1 ${ex} ${ey + R}Z" fill="#020617" opacity=".6"/>
      <circle cx="${ex}" cy="${ey}" r="7" fill="#F8FAFC" stroke="#1E3A8A" stroke-width="2"/><text x="${ex}" y="${ey + 26}" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">axis</text>
      <path d="M${ex + 70} ${ey - R - 22} A${R + 24} ${R + 24} 0 0 0 ${ex - 70} ${ey - R - 22}" fill="none" stroke="#94A3B8" stroke-width="3" stroke-dasharray="6 6"/><path d="M${ex - 70} ${ey - R - 22} l12 -10 l-2 14z" fill="#94A3B8"/>
      <g transform="translate(588 70)"><circle r="40" fill="#fff" stroke="#1E3A5F" stroke-width="4"/>${Array.from({ length: 24 }, (_, i) => `<line x1="0" y1="-34" x2="0" y2="${i % 6 ? -31 : -27}" stroke="#1E3A5F" stroke-width="2" transform="rotate(${i * 15})"/>`).join('')}<path d="M0 0 L0 -36 A36 36 0 ${clockA > 180 ? 1 : 0} 1 ${36 * Math.sin(clockA * Math.PI / 180)} ${-36 * Math.cos(clockA * Math.PI / 180)}Z" fill="#FACC15" opacity=".6"/><line x1="0" y1="0" x2="${30 * Math.sin(clockA * Math.PI / 180)}" y2="${-30 * Math.cos(clockA * Math.PI / 180)}" stroke="#1E3A5F" stroke-width="4" stroke-linecap="round"/></g>
      <text x="588" y="140" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="24" font-weight="700" fill="#F8FAFC">${h} hour${h === 1 ? '' : 's'}</text>
      <text x="410" y="345" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="24" font-weight="700" fill="${night ? '#A5B4FC' : '#FDE68A'}">${when}</text>
      <text x="${ex - R + 30}" y="${ey + 6}" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" fill="#0B1324" font-weight="700">day</text><text x="${ex + R - 34}" y="${ey + 6}" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" fill="#CBD5E1" font-weight="700">night</text></svg>`;
  };
  const spinSpeak = (a, said) => { const at = [[90, 'Noon! The sun is right in front of our house.'], [180, 'Sunset! Our house is turning away from the sun.'], [270, 'Night time! Our house is on the dark side.'], [360, 'Morning again! One whole spin. That took 24 hours. That’s one day!']].find(([v]) => a >= v && !said.has(v)); if (!at) return ''; said.add(at[0]); return at[1]; };
  // the Earth going around the sun once = one year: 365 days, and it spins once every day on the way
  const orbitScene = a => {
    const cx = 320, cy = 190, r = 140, th = -a * Math.PI / 180, ex = cx + r * Math.cos(th), ey = cy + r * Math.sin(th), days = Math.round(a / 360 * 365);
    return `<svg viewBox="0 0 640 380" style="width:100%;display:block" aria-label="Take the Earth around the sun">${Array.from({ length: 34 }, (_, i) => `<circle cx="${(i * 97) % 640}" cy="${(i * 53) % 380}" r="1.2" fill="#E2E8F0" opacity=".5"/>`).join('')}
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#334155" stroke-width="3" stroke-dasharray="7 8"/>
      ${a > 0.5 ? `<path d="M${cx + r} ${cy} A${r} ${r} 0 ${a > 180 ? 1 : 0} 0 ${ex} ${ey}" fill="none" stroke="#38BDF8" stroke-width="6" stroke-linecap="round" opacity=".7"/>` : ''}
      <circle cx="${cx}" cy="${cy}" r="48" fill="#FACC15"/><circle cx="${cx}" cy="${cy}" r="60" fill="#FACC15" opacity=".22"/><text x="${cx}" y="${cy + 7}" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="20" font-weight="700" fill="#92400E">Sun</text>
      <g transform="translate(${ex} ${ey})"><circle r="26" fill="#2563EB" stroke="#1E3A8A" stroke-width="3"/><g transform="rotate(${-days * 360})"><path d="M-14 -8 q8 -8 16 0 q-4 10 -12 6z M2 6 q10 -4 14 6 q-6 8 -12 4z" fill="#22C55E"/></g></g>
      <text x="20" y="40" font-family="Fredoka, sans-serif" font-size="24" font-weight="700" fill="#F8FAFC">Days: ${days}</text><text x="20" y="70" font-family="Fredoka, sans-serif" font-size="18" fill="#CBD5E1">Spins: ${days}</text>
      <text x="${cx}" y="370" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="20" font-weight="700" fill="#FDE68A">${a >= 360 ? 'All the way around: one year! 🎉' : 'Take the Earth around the sun ↺'}</text></svg>`;
  };
  const orbitSpeak = (a, said) => { const at = [[90, 'Keep going! The Earth spins once every day on the way.'], [180, 'Halfway around the sun. About 182 days!'], [360, 'All the way around the sun! That took 365 days. That’s one year!']].find(([v]) => a >= v && !said.has(v)); if (!at) return ''; said.add(at[0]); return at[1]; };

  const showMe = async () => {
    const want = new Set(QS.flatMap(S_demosFor));
    if (want.has('spin') && QS.some(q => /axis/i.test(q.q)) && !stepSkip()) {   // the lesson's demo: a pencil through an orange (Nov 13, Dylan shared the K12 page)
      const orange = `<svg viewBox="0 0 200 240" width="180" aria-label="An orange with a pencil through it"><rect x="94" y="8" width="12" height="20" rx="3" fill="#F472B6"/><rect x="94" y="26" width="12" height="6" fill="#94A3B8"/><rect x="94" y="32" width="12" height="166" fill="#FACC15"/><circle cx="100" cy="120" r="66" fill="#F97316" stroke="#C2410C" stroke-width="4"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${100 + 46 * Math.cos(i * 1.7)}" cy="${120 + 46 * Math.sin(i * 2.3)}" r="2" fill="#EA580C"/>`).join('')}<path d="M100 54 l-8 6 l8 -2 l8 2z" fill="#16A34A"/><rect x="94" y="54" width="12" height="132" fill="#FACC15" opacity=".55"/><path d="M94 198 L106 198 L100 222Z" fill="#FDE68A"/><path d="M98 214 L102 214 L100 222Z" fill="#1F2937"/><text x="140" y="38" font-family="Fredoka, sans-serif" font-size="16" font-weight="700" fill="#F8FAFC">pencil</text></svg>`;
      const earthSide = `<svg viewBox="0 0 220 260" width="200" aria-label="The Earth spinning on its axis"><defs><clipPath id="rlSide"><circle cx="110" cy="130" r="80"/></clipPath></defs><circle cx="110" cy="130" r="80" fill="#2563EB" stroke="#1E3A8A" stroke-width="4"/><g clip-path="url(#rlSide)" fill="#22C55E"><g><animateTransform attributeName="transform" type="translate" from="-160 0" to="0 0" dur="4s" repeatCount="indefinite"/>${[0, 160].map(o => `<path d="M${o + 40} 90 q30 -24 56 0 q-8 30 -36 24 q-24 6 -20 -24z M${o + 120} 140 q30 -10 40 14 q-10 30 -36 20z M${o + 60} 170 q18 -6 26 10 q-8 16 -22 8z"/>`).join('')}</g></g><line x1="110" y1="22" x2="110" y2="238" stroke="#F8FAFC" stroke-width="4" stroke-dasharray="8 6"/><text x="110" y="16" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#F8FAFC">North Pole</text><text x="110" y="256" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#F8FAFC">South Pole</text><text x="160" y="40" font-family="Fredoka, sans-serif" font-size="16" font-weight="700" fill="#FDE68A">axis</text></svg>`;
      app.innerHTML = L_exactTag() + head('What’s an axis?') + `<div class="rl-cmp"><div class="s-card">${orange}<p>A pencil through an orange is its <b>axis</b>. The orange spins around it.</p></div><div class="s-card">${earthSide}<p>The Earth spins on an <b>axis</b> too: a pretend line from the North Pole to the South Pole.</p></div></div><div class="row acts"><button class="btn" id="hearA">${SPK}Hear it again</button><button class="btn big primary" id="ok" disabled>Now let’s spin it →</button></div>`;
      const tellA = () => say('An axis is a line that goes through the middle of something. If you push a pencil through an orange, the pencil is its axis, and the orange can spin around it. The Earth spins on an axis too. It’s a pretend line from the North Pole to the South Pole. One spin takes 24 hours: one day.', 0.9);
      $('hearA').onclick = () => { if (canTalk) speechSynthesis.cancel(); tellA(); };
      await Promise.race([tellA(), wait(20000)]); $('ok').disabled = false;
      await new Promise(r => { $('ok').onclick = r; }); if (canTalk) speechSynthesis.cancel();
      mark('Show Me', 'What’s an axis?', true, '', '', null, { text: 'He saw and heard what an axis is: like a pencil through an orange; the Earth’s goes from the North Pole to the South Pole.' }, ['saw it']); L_free(); stepDone();
    }
    if (want.has('spin') && !stepSkip()) {
      app.innerHTML = L_exactTag() + head('Spin the Earth one time! Turn it with your finger, or tap the button.') + `<div class="rl-demo" id="demo"></div><div class="message" id="msg"></div><div class="row acts"><button class="btn big" id="turn"></button></div>`;
      say('This is the Earth, looking down on the North Pole. The dot in the middle is the axis. When our side faces the sun, it’s daytime. When our side turns away from the sun, it’s night. Spin the Earth one time, and watch our house!', 0.92);
      await turnDemo(spinScene, { per: 45, label: 'Spin it ↺ (3 hours)', speak: spinSpeak, cx: 410, cy: 180 });
      setMsg('One spin = one day = 24 hours! ⭐', 'good'); confetti();
      mark('Show Me', 'Spin the Earth once (one day)', true, '', '', null, { text: 'He turned the Earth all the way around once: sunrise, noon, sunset, night, morning again. One spin = one day = 24 hours.' }, ['spun it']); L_free();
      $('turn').insertAdjacentHTML('afterend', '<button class="btn big primary" id="ok">Next →</button>'); await new Promise(r => { $('ok').onclick = r; }); stepDone();
    }
    if (want.has('week') && !stepSkip()) {
      app.innerHTML = L_exactTag() + head('One week is 7 days: 7 spins!') + `<div class="s-card"><div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">${Array.from({ length: 7 }, (_, i) => `<div>${S_art('earth', 64)}<div><b>Day ${i + 1}</b></div></div>`).join('')}</div><p>One spin is one day. A week is 7 spins.</p></div><div class="row acts"><button class="btn big primary" id="ok">Next →</button></div>`;
      say('One spin is one day. A week is 7 days, so that’s 7 spins.', 0.92); await new Promise(r => { $('ok').onclick = r; }); stepDone();
    }
    if (want.has('orbit') && !stepSkip()) {
      app.innerHTML = L_exactTag() + head('Now take the Earth all the way around the sun! Move it with your finger, or tap the button.') + `<div class="rl-demo" id="demo"></div><div class="message" id="msg"></div><div class="row acts"><button class="btn big" id="turn"></button></div>`;
      say('Now take the Earth all the way around the sun. Watch the days add up!', 0.92);
      await turnDemo(orbitScene, { per: 30, label: 'Move it ↺ (about a month)', speak: orbitSpeak, cx: 320, cy: 190 });
      setMsg('One trip around the sun = one year = 365 days! ⭐', 'good'); confetti();
      mark('Show Me', 'Take the Earth around the sun (one year)', true, '', '', null, { text: 'He moved the Earth all the way around the sun: 365 days, 365 spins. One trip around the sun = one year.' }, ['went around']); L_free();
      $('turn').insertAdjacentHTML('afterend', '<button class="btn big primary" id="ok">Next →</button>'); await new Promise(r => { $('ok').onclick = r; }); stepDone();
    }
    if (want.has('spin') && want.has('orbit') && !stepSkip()) {
      app.innerHTML = L_exactTag() + head('Remember the difference!') + `<div class="rl-cmp"><div class="s-card">${S_art('clock', 90)}<h3>Spin once</h3><p class="rl-big">= 1 day</p><p>24 hours</p></div><div class="s-card">${S_art('calendar', 90)}<h3>Around the sun</h3><p class="rl-big">= 1 year</p><p>365 days</p></div></div><div class="row acts"><button class="btn big primary" id="ok">I got it →</button></div>`;
      say('Remember the difference! When the Earth spins once, that’s one day, 24 hours. When the Earth goes all the way around the sun, that’s one year, 365 days.', 0.9);
      await new Promise(r => { $('ok').onclick = r; }); stepDone();
    }
    if (want.has('clara')) {
      const two = (a, b) => `<div class="cb-two" id="two"><button data-v="${a[0]}">${a[1]}</button><button data-v="${b[0]}">${b[1]}</button></div>`;
      // until he taps the right one; returns whether the first tap was right
      const pickRight = (right, wrongSay) => new Promise(r => { let first = null; $('two').onclick = async e => { const b = e.target.closest('[data-v]'); if (!b || b.disabled) return;
        const ok = b.dataset.v === right; if (first === null) first = ok;
        if (!ok) { b.classList.add('wrong'); b.disabled = true; setMsg('Try the other one!', 'try'); fb(wrongSay || 'Hmm, try the other one!', 0.9); return; }
        $('two').onclick = null; b.classList.add('right'); $('two').querySelectorAll('button').forEach(x => x.disabled = true); r(first); }; });
      const nextBtn = (label = 'Next →') => new Promise(r => { $('two') ? $('two').insertAdjacentHTML('afterend', `<div class="row acts"><button class="btn big primary" id="ok">${label}</button></div>`) : app.insertAdjacentHTML('beforeend', `<div class="row acts"><button class="btn big primary" id="ok">${label}</button></div>`); $('ok').onclick = r; });

      // Practice games: always ok (Check It is the only graded part); how he did on the first try goes in typed for Parent Review.
      // 1. Fighter or helper?
      if (!stepSkip()) {
        let right = 0;
        for (let k = 0; k < S_CLARA_SORT.length; k++) {
          const [emo, name, kind, why] = S_CLARA_SORT[k];
          app.innerHTML = L_exactTag() + head('Fighter or helper?') + `<div class="count">${k + 1} of ${S_CLARA_SORT.length}</div><div class="cb-card"><div class="cb-emo">${emo}</div><div class="cb-name">${L_esc(name)}</div></div>` + two(['fighter', '⚔️ Fighter'], ['helper', '❤️ Helper']) + `<div class="message" id="msg"></div>`;
          if (!k) await Promise.race([say('Some people fight. Some people help. Tap fighter or helper.', 0.92), wait(8000)]);
          say(`${name}. Fighter, or helper?`, 0.92);
          const first = await pickRight(kind);
          if (first) right++;
          setMsg(`${kind === 'helper' ? '❤️ Helper!' : '⚔️ Fighter!'} ${why}`, 'good');
          await Promise.race([fb(`${kind === 'helper' ? 'Helper!' : 'Fighter!'} ${why}`, 0.92), wait(9000)]);
          await nextBtn(k < S_CLARA_SORT.length - 1 ? 'Next →' : 'Done →');
        }
        mark('Show Me', 'Fighter or helper?', true, `${right} of ${S_CLARA_SORT.length} first try`, '', null, { text: `He sorted soldier, nurse, general, doctor, Red Cross volunteer and Clara Barton into fighters and helpers: ${right} of ${S_CLARA_SORT.length} right the first time. Clara Barton = helper.` }, ['sorted']); L_free();
        stepDone();
      }

      // 2. Be Clara: help the hurt soldier (the sword doesn't belong in her bag)
      if (!stepSkip()) {
        const ITEMS = [['🩹', 'Bandage', 'Clara wraps his hurt arm with a bandage.'], ['⚔️', 'Sword', ''], ['💧', 'Water', 'Clara gives him a drink of water.'], ['🍞', 'Food', 'Clara brings him food so he gets strong again.']];
        app.innerHTML = L_exactTag() + head('You are Clara! Help the hurt soldier. Tap what Clara brought.') + `<div class="cb-scene"><div class="cb-sol" id="sol"><div class="cb-emo" id="face">🤕</div><b>Hurt soldier</b><div class="cb-got" id="got"></div></div><div class="cb-bag" id="bag">${ITEMS.map(([e, n], j) => `<button data-i="${j}"><span>${e}</span>${n}</button>`).join('')}</div></div><div class="message" id="msg"></div>`;
        say('You are Clara Barton! This soldier got hurt in the war. What did Clara bring to help him? Tap it!', 0.92);
        let tappedSword = false, helped = 0;
        await new Promise(r => { $('bag').onclick = e => { const b = e.target.closest('[data-i]'); if (!b || b.classList.contains('used') || b.classList.contains('no')) return; const [emo, , line] = ITEMS[+b.dataset.i];
          if (!line) { tappedSword = true; b.classList.add('no', 'cb-shake'); setMsg('Clara didn’t bring a sword! She came to help, not to fight.', 'try'); fb('No sword! Clara didn’t come to fight. She came to help.', 0.92); return; }
          b.classList.add('used'); $('got').insertAdjacentHTML('beforeend', emo); helped++; setMsg(line, 'good'); fb(line, 0.92);
          if (helped === 3) { $('bag').onclick = null; const sw = $('bag').querySelector('[data-i="1"]'); if (sw) sw.classList.add('no'); r(); } }; });
        await wait(1800); $('face').textContent = '😊'; confetti();
        setMsg('“Thank you, Clara!” That’s why the soldiers called her the Angel of the Battlefield: she came to help them. ⭐', 'good');
        await Promise.race([say('Thank you, Clara! That’s why the soldiers called her the Angel of the Battlefield. She came to help them, not to fight.', 0.9), wait(12000)]);
        mark('Show Me', 'Be Clara: help the hurt soldier', true, tappedSword ? 'tapped the sword first' : '', '', null, { text: `He played Clara and gave the hurt soldier a bandage, water and food.${tappedSword ? ' He tapped the sword too, and heard that Clara came to help, not to fight.' : ' He left the sword alone.'}` }, ['helped']); L_free();
        await nextBtn(); stepDone();
      }

      // 3. The Red Cross (he got that question right): Clara started it
      if (!stepSkip()) {
        app.innerHTML = L_exactTag() + head('You already know this!') + `<div class="cb-card"><div class="cb-emo">👩‍⚕️ 🩹</div><div class="cb-name">Clara Barton started the Red Cross.</div></div><h3 style="margin:8px 0 0">What does the Red Cross do?</h3>` + two(['help', '❤️ Helps people'], ['fight', '⚔️ Fights in wars']) + `<div class="message" id="msg"></div>`;
        say('Clara Barton started the Red Cross. What does the Red Cross do? Does it help people, or fight in wars?', 0.92);
        const first = await pickRight('help', 'No, the Red Cross doesn’t fight. Try the other one!');
        setMsg('Yes! The Red Cross helps people. Clara started it because she was a helper too! ⭐', 'good'); if (first) confetti();
        await Promise.race([fb('Yes! The Red Cross helps people. Clara started it because she was a helper too!', 0.92), wait(9000)]);
        mark('Show Me', 'The Red Cross helps people (Clara started it)', true, first ? 'Helps people' : 'Fights in wars', 'Helps people', null, { text: 'Clara Barton started the Red Cross. What does the Red Cross do?' }, [first ? 'Helps people' : 'Fights in wars']); L_free();
        await nextBtn(); stepDone();
      }

      // 4. Cross out what she didn't do (his pick first, the right one last)
      for (const q of QS.filter(x => S_demosFor(x).includes('clara'))) {
        if (stepSkip()) continue;
        const wrong = q.choices.filter(c => c !== q.answer), order = [...wrong.filter(c => c === q.his), ...wrong.filter(c => c !== q.his), q.answer];
        app.innerHTML = L_exactTag() + head('Did Clara do this? Cross out what she didn’t do!') + `<div class="cb-list">${q.choices.map(c => `<div class="cb-ch" data-c="${L_esc(c)}">${L_esc(c)}</div>`).join('')}</div>` + two(['yes', '👍 Yes'], ['no', '👎 No']) + `<div class="message" id="msg"></div>`;
        let right = 0;
        for (const c of order) {
          const [did, why] = S_claraReason(c), el = [...app.querySelectorAll('.cb-ch')].find(x => x.dataset.c === c);
          app.querySelectorAll('.cb-ch').forEach(x => x.classList.remove('now')); el.classList.add('now');
          $('two').querySelectorAll('button').forEach(x => { x.disabled = false; x.classList.remove('wrong', 'right'); }); setMsg('');
          say(`Did Clara do this? ${c.replace(/[.!?]$/, '')}?`, 0.9);
          const first = await pickRight(did ? 'yes' : 'no'); if (first) right++;
          el.classList.remove('now'); el.classList.add(did ? 'yes' : 'no'); setMsg(why, 'good');
          await Promise.race([fb(why, 0.9), wait(9000)]); await wait(400);
        }
        confetti(); setMsg('Only one is left. That’s the answer! She was a nurse who helped soldiers. ⭐', 'good');
        await Promise.race([fb('Only one is left. That’s the answer!', 0.9), wait(6000)]);
        mark('Show Me', 'Cross out what Clara didn’t do', true, `${right} of ${order.length} first try`, q.answer, null, { text: `He went through each choice of “${q.q}” and crossed out what Clara didn’t do: ${right} of ${order.length} right the first time.` }, ['crossed out']); L_free();
        $('two').remove(); await nextBtn(); stepDone();
      }
    }
    partDone('You showed it!');
  };

  const check = async () => {
    await each(QS.length, i => new Promise(async res => {
      const q = QS[i], choices = L_shuf(q.choices);
      app.innerHTML = L_exactTag() + head(L_esc(q.q)) + L_count(i, QS.length, 'Question') + S_qPic(q.q) + `<button class="btn" id="hearQ">${SPK}Hear the question</button><div class="message" id="msg"></div><div id="io"></div>`;
      const sq = () => say(q.q + ' ' + q.choices.join(', or '), 0.9); $('hearQ').onclick = sq; sq();
      const sk = S_special(q);
      if (sk) {   // Dec 18: put in order / pick every right one
        const r = await S_askSpecial(q, sk), miss = !r.ok && q.school;
        if (r.ok) confetti();
        setMsg(r.ok ? 'Yes! You got it! ⭐' : miss ? L_FIXMISS : `The answer is: ${q.answer}. We’ll practice it again next time.`, r.ok ? 'good' : 'try');
        if (!r.ok && !miss && q.why) $('io').insertAdjacentHTML('afterbegin', `<div class="s-why">💡 ${L_esc(q.why)}</div>`);
        fb(r.ok ? 'Yes! You got it!' : miss ? L_FIXMISS : `The answer is ${q.answer}. ${q.why || ''}`, 0.9);
        mark('Check It', q.q, r.ok, r.his, q.answer, null, { text: q.q, why: q.why, choices: q.choices, ...(q.school ? { v: 2 } : {}), ...(miss ? { noReveal: true, flag: true } : {}) }, [r.his]);
        $('io').insertAdjacentHTML('beforeend', `<div class="row acts"><button class="btn big primary" id="nx">${i < QS.length - 1 ? 'Next question →' : 'All done →'}</button></div>`);
        await new Promise(rr => { $('nx').onclick = rr; });
        return res();
      }
      $('io').innerHTML = `<div class="ls-choices${choices.length <= 3 && choices.every(c => c.length < 24) ? ' row2' : ''}" id="ch">${choices.map((c, j) => `<button data-c="${j}">${pic(c, 64) ? `<span class="s-cp">${pic(c, 64)}</span>` : ''}${L_esc(c)}</button>`).join('')}</div>`;
      const first = await new Promise(rr => { $('ch').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; $('ch').onclick = null; rr({ b, c: choices[+b.dataset.c] }); }; });
      const ok = first.c === q.answer;
      if (q.school && !ok) {   // Dec 11 (Dylan): a school question missed on the fix-it: no answer, no next day; flagged so his mom can decide what to do
        $('ch').querySelectorAll('button').forEach(x => { x.disabled = true; });
        setMsg(L_FIXMISS, 'try'); fb(L_FIXMISS, 0.9);
        mark('Check It', q.q, false, first.c, q.answer, null, { text: q.q, why: q.why, choices: q.choices, v: 2, noReveal: true, flag: true }, [first.c]);
        $('io').insertAdjacentHTML('beforeend', `<div class="row acts"><button class="btn big primary" id="nx">${i < QS.length - 1 ? 'Next question →' : 'All done →'}</button></div>`);
        await new Promise(rr => { $('nx').onclick = rr; });
        return res();
      }
      const flag = false;   // Dec 11: school misses are handled above (never shown the answer)
      $('ch').querySelectorAll('button').forEach(x => { x.disabled = true; if (choices[+x.dataset.c] === q.answer) x.classList.add('right'); });
      if (!ok) first.b.classList.add('wrong');
      setMsg(ok ? (q.school ? 'Yes! You got it! ⭐' : 'Yes! You remembered! ⭐') : flag ? `The answer is: ${q.answer.replace(/[.!?]$/, '')}. Let’s go over this one with a grown-up.` : `The answer is: ${q.answer.replace(/[.!?]$/, '')}. We’ll practice it again next time.`, ok ? 'good' : 'try');
      if (!ok && q.why) $('io').insertAdjacentHTML('beforeend', `<div class="s-why">💡 ${L_esc(q.why)}</div>`);
      if (ok) confetti();
      fb(ok ? (q.school ? 'Yes! You got it!' : 'Yes! You remembered!') : `The answer is ${q.answer.replace(/[.!?]$/, '')}. ${q.why || ''} ${flag ? 'Let’s go over this one with a grown-up.' : 'We’ll practice it again next time.'}`, 0.9);
      mark('Check It', q.q, ok, first.c, q.answer, null, { text: q.q, why: q.why, choices: q.choices, ...(q.school ? { v: 2 } : {}), ...(flag ? { flag: true } : {}), choiceHtml: Object.fromEntries(q.choices.map(c => [c, pic(c, 60)])) }, [first.c]);
      $('io').insertAdjacentHTML('beforeend', `<div class="row acts"><button class="btn big primary" id="nx">${i < QS.length - 1 ? 'Next question →' : 'All done →'}</button></div>`);
      await new Promise(rr => { $('nx').onclick = rr; });
      res();
    }));
    partDone(firstTry('Check It') + '.');
  };
  PARTS = [{ name: 'Learn It', run: learn }];
  if (QS.some(q => S_demosFor(q).length)) PARTS.push({ name: 'Show Me', run: showMe });
  PARTS.push({ name: 'Check It', run: check });
  if (QS.length && QS.every(q => q.school)) return { intro: `Extra help! Let’s get ready to try ${QS.length === 1 ? 'a quiz question' : `${QS.length} quiz questions`} again. First a little lesson, then a warm-up, then the real question.` };
  return { intro: `Extra help! Let’s learn ${QS.length === 1 ? 'a quiz question' : `${QS.length} quiz questions`} again. First you’ll learn the answer${QS.some(q => S_demosFor(q).some(x => x !== 'clara')) ? ', then you’ll show it with the Earth and the sun' : QS.some(q => S_demosFor(q).includes('clara')) ? ', then you’ll play some games about it' : ''}, then you’ll answer it again.` };
};
