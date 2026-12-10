/* The Study: 💧 Water in the Air (Science). Added Dec 10, 2026 for the 12/11/26 school day, K12 Science "Everyday Weather 3.05: Water in the Air".
   Loaded after seq.js by index.html and do.html.
   Parts (each can be turned off):
   - Disappearing Picture (Get Ready): he paints on a pretend sidewalk with water, the sun dries it, then the 4 Get Ready questions.
   - Evaporation (Investigate): spoonful of water on a saucer, check it later (morning → noon → afternoon), the evaporation question.
   - Condensation: the cold mirror from the fridge; he holds 🌬️ Blow and droplets form; the condensation question.
   - Humidity: the glass of ice outside for 10 minutes, what the glass tells you (dry / droplets / dripping), the "very humid" question,
     then the 4 Think It Through questions.
   - Raindrops: the Down Comes the Rain facts, how rain forms in order, the jar cloud (hot water + ice on the lid) and the
     condensation question.
   - Water Mystery: the school sheet's 8 sentences and word bank; each circled letter goes into the mystery word (RAINDROP).
   - Rainy Rain Forest (Beyond the Lesson): build the terrarium in order, watch it for 3 days, 2 questions.
   - Check It Again: every question he missed the first time comes back once, mixed up (graded on its own).
   The lesson's "Answer" buttons became tap questions: a wrong tap shakes with a hint and he tries again; a right tap shows why.
   Wording of questions and instructions is the school's; wrong choices, hints and pictures are ours. */

const WA_PARTS = [['paint', 'Disappearing Picture'], ['evap', 'Evaporation'], ['cond', 'Condensation'], ['humid', 'Humidity'], ['rain', 'Raindrops'], ['mystery', 'Water Mystery'], ['forest', 'Rainy Rain Forest'], ['again', 'Check It Again']];
/* question | choice | choice | answer // why ## hint */
const WA_Q = {
  paint: [
    'What happened to the water? | It slowly disappeared (dried up). | It turned into ice. | It soaked into my finger. | It slowly disappeared (dried up). // The sun warmed the water and it dried up. It looked like it disappeared! ## Look at the sidewalk now. Is the water still there?',
    'Where do you think it went? | Into the air | Down to the center of the Earth | Into the clouds right away as rain | Into the air // The water went up into the air. It turned into a gas we can’t see. ## It didn’t go down, and it didn’t rain. Where could it go that we can’t see?',
    'Can you remember what water is called when it has turned into a gas? | water vapor | ice | snow | water vapor // Water as a gas is called water vapor. It is in the air, but we can’t see it. ## Ice and snow are hard and cold. Which one is a gas?',
    'Sometimes, water vapor can make air feel damp or wet, but most of the time you can’t even tell it is there. What might the weather be like if hardly any water vapor is in the air? | dry, with no rain | rainy and stormy | foggy and wet | dry, with no rain // Hardly any water vapor means dry air. No water in the air means no clouds full of water and no rain. ## Rain and fog need lots of water in the air. What if there is hardly any?'
  ],
  evap: ['Do you remember the word that describes what happens when liquid water moves into the air and becomes water vapor? | condensation | evaporation | humidity | evaporation // Evaporation: liquid water warms up and goes into the air as water vapor. The water on the saucer evaporated! ## The water went UP into the air. Which word starts like “e-VAPOR”?'],
  cond: ['Do you remember the word that describes the process when water vapor cools back into liquid water? | evaporation | condensation | humidity | condensation // Condensation: water vapor cools down and turns back into liquid water, like the droplets on the cold mirror. ## Evaporation is water going INTO the air. This is the other way: back to liquid.'],
  humid: [
    'What do you think might happen to the weather if it is very humid? | It might rain soon, or may already be raining. | It will be very dry. | It will snow for sure. | It might rain soon, or may already be raining. // Very humid air is full of water vapor. That water can make clouds and rain. ## Very humid air has LOTS of water in it. Where could all that water go?',
    'If the air is humid, what is happening in the air? | There is a lot of water vapor in the air. | There is no water in the air. | The air is full of ice. | There is a lot of water vapor in the air. // Humid means there is a lot of water vapor in the air. ## Think of the glass with water dripping down the side.',
    'If it is raining outside, do you think there is a lot of water vapor or a little water vapor in the air? | a lot of water vapor | a little water vapor | a lot of water vapor // When it rains, the air is full of water. There is a lot of water vapor. ## Rain is water falling from the sky. Is the air wet or dry?',
    'Deserts are very dry. Would you expect there to be a lot or a little water vapor in desert air? | a lot | a little | a little // Dry air has only a little water vapor. That’s why it hardly ever rains in a desert. ## Very dry air. Lots of water or not much?',
    'If you were a weather forecaster and you saw big, dark clouds overhead and measured a lot of water vapor in the air, what would your forecast predict? | Rain is coming! | A hot, dry, sunny day | No change at all | Rain is coming! // Big dark clouds and lots of water vapor mean rain is on the way. Bring an umbrella! ## Big dark clouds… lots of water… what comes next?'
  ],
  rain: ['What is the process called when a gas turns back into a liquid? | evaporation | humidity | condensation | condensation // Condensation! The water vapor cooled under the icy lid and turned back into liquid water drops. ## Liquid going into the air is evaporation. This is a gas turning back into a liquid.'],
  forest: [
    'What is happening to the water inside the jar? | It evaporates, then condenses on the sides and top, like rain. | It is disappearing forever. | It is turning into ice. | It evaporates, then condenses on the sides and top, like rain. // The sun warms the water so it evaporates. The water vapor cools on the plastic and condenses into drops that drip back down, like rain! ## Look at the drops on the sides. Where did they come from?',
    'What is causing the water to condense on the side? | The water vapor cools when it touches the plastic. | The plant is crying. | The tape is wet. | The water vapor cools when it touches the plastic. // Water vapor condenses when it cools down. The plastic is cooler than the warm, wet air inside. ## Condensation happens when water vapor gets cooler.'
  ]
};
const WA_parse = l => { const [main, hint = ''] = l.split('##'), [qc, why = ''] = main.split('//'), p = qc.split('|').map(x => x.trim()); return { q: p[0], choices: p.slice(1, -1), answer: p[p.length - 1], why: why.trim(), hint: hint.trim() }; };
/* The school's "Water Mystery" sheet */
const WA_BANK = ['droplets', 'water vapor', 'liquid', 'water', 'humidity', 'evaporation', 'colder', 'rains'];
const WA_MYS = [
  ['Raindrops are made out of liquid', 'water', 4], ['The process of a liquid changing into a gas is called', 'evaporation', 2],
  ['Condensation is the process of a gas changing into a', 'liquid', 1], ['When droplets in the clouds become large and heavy, it', 'rains', 3],
  ['You placed a glass of ice outside to measure', 'humidity', 4], ['When liquid water evaporates, it turns into', 'water vapor', 10],
  ['When you go higher and higher in the sky, the air gets', 'colder', 1], ['Clouds are made up of millions of tiny water', 'droplets', 3]
];

Object.assign(LT, {
  waterair: {
    name: 'Water in the Air', cls: 'science',
    help: 'Evaporation, condensation and humidity, hands on: paint with water and watch it dry, a saucer of water, breath on a cold mirror, a glass of ice, a cloud in a jar, the Water Mystery word sheet and a terrarium. Every question is a tap question: a wrong tap gives a hint, a right one shows why. Missed questions come back at the end. Printed: the Water Mystery sheet and the questions.',
    schools: {
      '2026-12-11': { note: 'K12 Science 3.05 Water in the Air: Get Ready (water painting), the 3 Investigations (evaporation, condensation, humidity) with Think It Through, Raindrops (jar cloud), the “Water Mystery” sheet word for word, and Beyond the Lesson (Rainy Rain Forest). The lesson’s Answer buttons are tap questions here (his answer is checked). Real-life versions are suggested on screen; hot water is a grown-up job.', set: () => ({ heading: 'Water in the Air', ...Object.fromEntries(WA_PARTS.map(([k]) => [k, true])) }) }
    },
    own: () => ({ heading: 'Water in the Air', ...Object.fromEntries(WA_PARTS.map(([k]) => [k, true])) }),
    fields: () => [{ k: 'heading', label: 'Title', type: 'text' }, ...WA_PARTS.map(([k, n]) => ({ k, label: n, type: 'check' }))],
    acts: () => [],
    title: c => (c.heading || '').trim() || 'Water in the Air',
    data: c => ({ heading: LT.waterair.title(c), parts: WA_PARTS.map(([k]) => k).filter(k => c[k]) }),
    check: d => d.parts.filter(k => k !== 'again').length ? '' : 'Pick at least one part.'
  }
});
L_IDS.push('waterair');
L_CLASS_OF.waterair = 'science';

LT.waterair.print = (d, exact) => {
  const qs = d.parts.includes('mystery') ? [] : d.parts.flatMap(k => (WA_Q[k] || []).map(WA_parse));   // one page: the Water Mystery sheet, or the questions if it's off
  const mys = d.parts.includes('mystery') ? `<div style="border:2px solid #1F2937;padding:8px 14px;font:600 22px Andika,sans-serif;display:flex;flex-wrap:wrap;gap:6px 28px">${WA_BANK.map(w => `<span>${w}</span>`).join('')}</div>`
    + WA_MYS.map(([s, w, c], i) => `<div style="font:600 18px Andika,sans-serif;margin:6px 0">${i + 1}. ${L_esc(s)} ${[...w].map((ch, j) => ch === ' ' ? '&nbsp;&nbsp;' : `<span style="display:inline-block;width:18px;border-bottom:2px solid #1F2937;${j === c ? 'border:2px solid #1F2937;border-radius:50%;height:20px' : ''}">&nbsp;</span>`).join(' ')}.</div>`).join('')
    + `<div style="font:700 26px Fredoka,sans-serif;margin-top:10px">Mystery Word: ${Array.from({ length: 8 }, (_, i) => `<span style="display:inline-block;width:30px;border-bottom:3px solid #1F2937;text-align:center;font-size:14px;vertical-align:bottom">${i + 1}</span>`).join(' ')}</div>` : '';
  return L_sheetOf(nameDate() + title(d.heading, 'Evaporation, condensation and humidity', star('#38BDF8'), star('#3C7DD9')) + mys
    + `<div style="font:600 17px Andika,sans-serif;columns:2;column-gap:28px;margin-top:10px">${qs.map((q, i) => `<div style="break-inside:avoid;margin-bottom:8px"><b>${i + 1}.</b> ${L_esc(q.q)}<br>${q.choices.map(c => `○ ${L_esc(c)}`).join('<br>')}</div>`).join('')}</div>`, exact, { gap: 8 });
};

/* ---------- pictures (our own) ---------- */
const WA_sun = (x, y, r = 26) => `<g class="wa-sun"><circle cx="${x}" cy="${y}" r="${r}" fill="#FCD34D"/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<line x1="${x + Math.cos(a) * (r + 6)}" y1="${y + Math.sin(a) * (r + 6)}" x2="${x + Math.cos(a) * (r + 16)}" y2="${y + Math.sin(a) * (r + 16)}" stroke="#FCD34D" stroke-width="4" stroke-linecap="round"/>`; }).join('')}</g>`;
const WA_wisps = (xs, y, on = true) => on ? `<g class="wa-wisp">${xs.map((x, i) => `<path d="M${x} ${y} q-8 -12 0 -24 q8 -12 0 -24" fill="none" stroke="#BAE6FD" stroke-width="3" stroke-linecap="round" style="animation-delay:${(i * 0.4) % 1.6}s"/>`).join('')}</g>` : '';
function WA_saucer(f, t) {   // f = how much water is left (0..1), t = sun height 0..2
  const sx = [70, 200, 330][t] || 70, sy = [90, 40, 90][t] || 90;
  return `<svg class="wa-pic" viewBox="0 0 400 260"><rect width="400" height="260" fill="#BAE6FD"/><rect y="170" width="400" height="90" fill="#86EFAC"/>${WA_sun(sx, sy)}<rect x="290" y="110" width="90" height="70" fill="#A16207"/><path d="M280 112 L335 70 L390 112Z" fill="#B91C1C"/>
    <ellipse cx="180" cy="200" rx="100" ry="24" fill="#F8FAFC" stroke="#94A3B8" stroke-width="3"/><ellipse cx="180" cy="196" rx="70" ry="14" fill="#E2E8F0"/>
    ${f > 0 ? `<ellipse cx="180" cy="196" rx="${12 + 46 * f}" ry="${4 + 8 * f}" fill="#3B82F6" opacity=".8"/>` : ''}${WA_wisps(f > 0 && f < 1 ? [150, 180, 210] : [], 180)}
    <text x="200" y="250" text-anchor="middle" font-family="Fredoka" font-size="20" font-weight="700" fill="#14532D">${['Morning', 'Noon', 'Afternoon'][t] || ''}</text></svg>`;
}
function WA_mirror(fog, drops) {
  const ds = Array.from({ length: drops }, (_, i) => `<ellipse cx="${80 + (i * 53) % 220}" cy="${70 + (i * 37) % 150}" rx="${5 + i % 3}" ry="${7 + i % 3}" fill="#E0F2FE" stroke="#7DD3FC" stroke-width="1.5"/>`).join('');
  return `<svg class="wa-pic" viewBox="0 0 380 300"><rect width="380" height="300" rx="16" fill="#1E293B"/><ellipse cx="190" cy="150" rx="140" ry="125" fill="#94A3B8"/><ellipse cx="190" cy="150" rx="126" ry="112" fill="#CBD5E1"/>
    <path d="M110 90 l40 -30 M120 120 l60 -50" stroke="#fff" stroke-width="6" opacity=".6" stroke-linecap="round"/><text x="300" y="50" font-size="30">❄️</text>
    <ellipse cx="190" cy="150" rx="126" ry="112" fill="#fff" opacity="${0.75 * fog}"/>${ds}</svg>`;
}
const WA_glass = (k, small = false) => {   // k: 0 dry, 1 droplets, 2 dripping
  const d = k === 0 ? '' : Array.from({ length: k === 1 ? 10 : 18 }, (_, i) => `<ellipse cx="${46 + (i * 29) % 90}" cy="${70 + (i * 41) % 120 + (k === 2 && i % 3 === 0 ? 20 : 0)}" rx="${k === 2 ? 5 : 3.5}" ry="${k === 2 ? 8 : 4.5}" fill="#E0F2FE" stroke="#38BDF8" stroke-width="1.5"/>`).join('')
    + (k === 2 ? [60, 100, 125].map(x => `<path d="M${x} 150 v40" stroke="#7DD3FC" stroke-width="5" stroke-linecap="round"/>`).join('') + '<ellipse cx="90" cy="232" rx="70" ry="8" fill="#7DD3FC" opacity=".7"/>' : '');
  return `<svg class="wa-pic${small ? ' sm' : ''}" viewBox="0 0 180 240"><path d="M35 30 L50 225 H130 L145 30 Z" fill="#E0F2FE" fill-opacity=".5" stroke="#94A3B8" stroke-width="4"/>${[[60, 60], [95, 55], [75, 95], [110, 100], [70, 140], [102, 150]].map(([x, y]) => `<rect x="${x - 15}" y="${y - 15}" width="32" height="30" rx="6" fill="#F0F9FF" stroke="#7DD3FC" stroke-width="2"/>`).join('')}${d}</svg>`;
};
function WA_jar(st) {   // st: {hot, lid, ice, cloud 0..1, drops 0..3, drip}
  return `<svg class="wa-pic" viewBox="0 0 300 320"><rect x="70" y="${st.lid ? 74 : 64}" width="160" height="12" rx="4" fill="${st.lid ? '#94A3B8' : 'none'}"/>
    ${st.ice ? [95, 135, 175].map(x => `<rect x="${x}" y="44" width="32" height="30" rx="6" fill="#F0F9FF" stroke="#7DD3FC" stroke-width="2"/>`).join('') : ''}
    <path d="M80 88 H220 V290 Q220 305 205 305 H95 Q80 305 80 290 Z" fill="#F0F9FF" fill-opacity=".35" stroke="#CBD5E1" stroke-width="4"/>
    ${st.hot ? `<path d="M83 230 H217 V290 Q217 302 205 302 H95 Q83 302 83 290 Z" fill="#60A5FA" opacity=".85"/>${WA_wisps(st.cloud < 1 ? [120, 150, 180] : [], 222)}` : ''}
    ${st.cloud ? `<g opacity="${st.cloud}" fill="#F1F5F9"><circle cx="120" cy="125" r="26"/><circle cx="150" cy="112" r="32"/><circle cx="182" cy="126" r="26"/><rect x="100" y="120" width="104" height="30" rx="15"/></g>` : ''}
    ${st.drops ? [100, 130, 160, 190].map((x, i) => `<ellipse cx="${x}" cy="${92 + st.drops * 2}" rx="${2 + st.drops * 1.5}" ry="${2.5 + st.drops * 2}" fill="#7DD3FC"/>`).join('') : ''}
    ${st.drip ? `<g class="wa-drip">${[115, 175].map((x, i) => `<ellipse cx="${x}" cy="110" rx="5" ry="8" fill="#38BDF8" style="animation-delay:${i * 0.7}s"/>`).join('')}</g>` : ''}</svg>`;
}
function WA_terra(day) {
  const drops = Array.from({ length: day * 9 }, (_, i) => `<ellipse cx="${70 + (i * 37) % 160}" cy="${60 + (i * 53) % 150}" rx="3.5" ry="5" fill="#E0F2FE" stroke="#38BDF8"/>`).join('');
  return `<svg class="wa-pic" viewBox="0 0 300 320">${WA_sun(260, 40, 20)}<rect x="60" y="40" width="180" height="8" fill="#E0F2FE" stroke="#94A3B8"/><path d="M60 48 V290 Q60 305 75 305 H225 Q240 305 240 290 V48" fill="#F0F9FF" fill-opacity=".3" stroke="#94A3B8" stroke-width="4"/>
    <rect x="63" y="230" width="174" height="72" fill="#78350F"/><path d="M150 232 V150" stroke="#15803D" stroke-width="6"/>${[[120, 170, -30], [180, 160, 30], [130, 200, -20], [172, 196, 25], [150, 140, 0]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="26" ry="11" fill="#22C55E" transform="rotate(${r} ${x} ${y})"/>`).join('')}${drops}</svg>`;
}

/* =====================================================================
   On screen (do.html)
   ===================================================================== */
if (L_IN_DO) { const st = document.createElement('style'); st.textContent = `
  .wa-pic { width:min(400px,88vw); height:auto; max-height:46vh; display:block; margin:0 auto; border-radius:16px; } .wa-pic.sm { width:min(150px,26vw); max-height:24vh; }
  .wa-wisp path { animation: waUp 1.6s ease-out infinite; opacity:0; } @keyframes waUp { 0% { transform:translateY(0); opacity:0 } 30% { opacity:.9 } 100% { transform:translateY(-40px); opacity:0 } }
  .wa-drip ellipse { animation: waDrip 1.4s ease-in infinite; } @keyframes waDrip { from { transform:translateY(0) } to { transform:translateY(120px); opacity:.2 } }
  .wa-walk { position:relative; width:min(640px,94vw); aspect-ratio:16/10; border-radius:18px; overflow:hidden; touch-action:none; background:#9CA3AF; }
  .wa-walk canvas { position:absolute; inset:0; width:100%; height:100%; } .wa-walk .wa-paint { transition: opacity 7s linear; }
  .wa-walk .wa-sunbig { position:absolute; top:-90px; right:20px; font-size:72px; transition: top 1.5s ease-out; } .wa-walk.dry .wa-sunbig { top:6px; }
  .wa-q { display:flex; flex-direction:column; gap:10px; width:min(720px,96vw); }
  .wa-q button { display:flex; align-items:center; gap:10px; text-align:left; background:#fff; color:#1F2937; border:4px solid #CBD5E1; border-radius:16px; padding:10px 14px; font:600 22px Andika,sans-serif; cursor:pointer; touch-action:manipulation; }
  .wa-q button.right { border-color:var(--good); box-shadow:0 0 0 5px rgba(34,197,94,.3); } .wa-q button.wrong { opacity:.45; }
  .wa-pics { display:flex; gap:14px; justify-content:center; flex-wrap:wrap; } .wa-pics button { background:#fff; border:4px solid #CBD5E1; border-radius:16px; padding:6px; cursor:pointer; }
  .wa-pics button.right { border-color:var(--good); } .wa-pics button.wrong { opacity:.45; } .wa-pics b { display:block; font:700 20px Fredoka,sans-serif; color:#1F2937; }
  .wa-hold { user-select:none; -webkit-user-select:none; touch-action:none; font-size:26px !important; } .wa-hold.on { background:#1D4ED8; }
  .wa-sent { font:600 26px/1.6 Andika,sans-serif; width:min(820px,96vw); text-align:center; } .wa-sent .bl { display:inline-block; min-width:150px; border-bottom:3px solid var(--ink); }
  .wa-sent .bl b.c { display:inline-grid; place-items:center; width:1.3em; height:1.3em; border:3px solid #F59E0B; border-radius:50%; margin:0 1px; }
  .wa-bank { display:flex; flex-wrap:wrap; gap:10px; justify-content:center; width:min(820px,96vw); } .wa-bank button { font:700 22px Fredoka,sans-serif; padding:10px 16px; border-radius:14px; background:#fff; color:#1F2937; border:3px solid #CBD5E1; }
  .wa-bank button.used { opacity:.35; } .wa-bank button.wrong { border-color:#F87171; }
  .wa-mys { display:flex; gap:8px; justify-content:center; margin:6px 0; } .wa-mys span { display:inline-grid; place-items:center; width:46px; height:56px; border-bottom:4px solid var(--ink); font:700 36px Fredoka,sans-serif; color:#FBBF24; }
  .wa-mys span.new { animation: waPop .6s ease-out; } @keyframes waPop { from { transform:scale(2.2); color:#fff } }
  .wa-steps { display:flex; flex-direction:column; gap:8px; width:min(640px,94vw); } .wa-steps button { font:600 21px Andika,sans-serif; text-align:left; padding:10px 14px; border-radius:14px; background:#fff; color:#1F2937; border:3px solid #CBD5E1; }
  .wa-steps button.done { border-color:var(--good); background:#DCFCE7; } .wa-steps button.nope { opacity:.5; }
  .wa-real { background:#3F2D0C; border:2px solid #F59E0B; border-radius:14px; padding:8px 14px; font-size:19px; width:min(640px,94vw); }
`; document.head.appendChild(st); }

LT.waterair.run = () => {
  const d = SD, has = k => d.parts.includes(k);
  const scr = (sub, body) => { app.innerHTML = L_exactTag() + head(sub) + body + '<div class="message" id="msg"></div><div id="io"></div>'; };
  const btn = (label, id = 'waGo', cls = 'primary') => new Promise(r => { $('io').insertAdjacentHTML('beforeend', `<div class="row acts"><button class="btn big ${cls}" id="${id}">${label}</button></div>`); $(id).onclick = () => { $(id).disabled = true; r(); }; });
  const card = (html, speak) => `<div class="s-card">${html}</div>`;
  const real = t => `<div class="wa-real">🏠 <b>Do it for real:</b> ${t}</div>`;
  /* one tap question: wrong = hint, try again; right = why + Next */
  const ask = async (part, Q, { pic = '', picks = null, shuffle = true } = {}) => {
    const q = typeof Q === 'string' ? WA_parse(Q) : Q, ch = shuffle ? L_shuf([...q.choices]) : q.choices, tries = [];
    scr(L_esc(q.q), (pic ? `<div>${pic}</div>` : '') + `<button class="btn" id="hearQ">${SPK}Hear the question</button>`
      + (picks ? `<div class="wa-pics" id="ch">${ch.map((c, j) => `<button data-c="${j}">${picks[c] || ''}<b>${L_esc(c)}</b></button>`).join('')}</div>`
        : `<div class="wa-q" id="ch">${ch.map((c, j) => `<button data-c="${j}"><span class="s-chsnd" data-s="${j}" title="Hear it">🔊</span>${L_esc(c)}</button>`).join('')}</div>`));
    const sq = () => say(`${q.q} ${picks ? '' : ch.join(', or ')}`, 0.9); $('hearQ').onclick = sq; sq();
    await new Promise(res => { $('ch').onclick = e => {
      const hs = e.target.closest('.s-chsnd'); if (hs) { say(ch[+hs.dataset.s], 0.9); return; }
      const b = e.target.closest('[data-c]'); if (!b || b.disabled) return; const c = ch[+b.dataset.c]; tries.push(c);
      if (c === q.answer) { $('ch').onclick = null; b.classList.add('right'); $('ch').querySelectorAll('button').forEach(x => x.disabled = true); res(); }
      else { b.classList.add('wrong'); b.disabled = true; shakeEl(b); const h = q.hint || 'Not quite. Think again.'; setMsg(`Not quite. ${h}`, 'try'); fb(`Not quite. ${h}`, 0.92); }
    }; });
    mark(part, q.q, tries.length === 1, tries[0], q.answer, null, { text: q.q, choices: q.choices }, tries);
    setMsg(tries.length === 1 ? 'Yes! Right the first time!' : 'You got it!', 'good');
    if (q.why) { $('io').insertAdjacentHTML('afterbegin', `<div class="s-why">💡 ${L_esc(q.why)}</div>`); fb(`Yes! ${q.why}`, 0.92); } else fb('Yes!', 1);
    await btn('Next →');
  };
  const askAll = async (part, list, opts) => { await each(list.length, i => new Promise(async r => { await ask(part, list[i], opts); r(); })); };
  /* a story card he reads/hears, then taps on */
  const cards = async (list, label = 'Next →') => {
    await each(list.length, i => new Promise(async r => { const [pic, t] = list[i];
      scr('', `${pic ? `<div style="font-size:64px">${pic}</div>` : ''}${card(`<p>${t}</p>`)}<button class="btn" id="hearS">${SPK}Hear it again</button>`);
      const s = () => say(t.replace(/<[^>]+>/g, ''), 0.9); $('hearS').onclick = s; s(); await btn(i === list.length - 1 ? label : 'Next →'); r(); }));
  };
  /* tap the steps in order */
  const inOrder = async (part, prompt, steps) => {
    let order = L_shuf(steps.map((_, k) => k)); if (order.every((k, j) => k === j)) order = [...order.slice(1), order[0]];
    const done = [], wrong = [];
    scr(L_esc(prompt), `<div class="wa-steps" id="st">${order.map(k => `<button data-k="${k}">${L_esc(steps[k])}</button>`).join('')}</div>`);
    say(prompt, 0.9);
    await new Promise(res => { $('st').onclick = e => { const b = e.target.closest('[data-k]'); if (!b || b.classList.contains('done')) return; const k = +b.dataset.k;
      if (k === done.length) { done.push(k); b.classList.add('done'); b.textContent = `${done.length}. ${steps[k]}`; say(steps[k], 0.92); if (done.length === steps.length) { $('st').onclick = null; setMsg('Yes! That’s the right order!', 'good'); res(); } }
      else { wrong.push(steps[k]); b.classList.add('nope'); shakeEl(b); setMsg('Not yet! That one comes later.', 'try'); fb('Not yet. That one comes later.', 0.95); setTimeout(() => b.classList.remove('nope'), 1500); } }; });
    mark(part, prompt, !wrong.length, wrong.length ? `${wrong.length} out of order` : 'in order', steps.join(' → '), null, { text: prompt, choices: steps }, wrong);
    await btn('Next →');
  };

  const P = {};
  P.paint = async () => {
    await each(1, () => new Promise(async r => {
      scr('Dip your brush in water and paint a picture on the sidewalk! Use your finger.', `<div class="wa-walk" id="walk"><canvas id="cw"></canvas><canvas class="wa-paint" id="cp"></canvas><div class="wa-sunbig">☀️</div></div>`);
      say('Let’s pretend this is the sidewalk outside. Dip your brush in water and paint a picture with your finger!', 0.92);
      const walk = $('walk'), cw = $('cw'), cp = $('cp'), R = walk.getBoundingClientRect(), W = cw.width = cp.width = Math.round(R.width), H = cw.height = cp.height = Math.round(R.height);
      const g = cw.getContext('2d'); g.fillStyle = '#A8A29E'; g.fillRect(0, 0, W, H); g.strokeStyle = '#78716C'; g.lineWidth = 3; [W / 3, 2 * W / 3].forEach(x => { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }); g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W, H / 2); g.stroke();
      for (let i = 0; i < 400; i++) { g.fillStyle = Math.random() < 0.5 ? '#9CA3AF' : '#B8B2AC'; g.fillRect(Math.random() * W, Math.random() * H, 2, 2); }
      const p = cp.getContext('2d'); p.strokeStyle = 'rgba(68,64,60,.85)'; p.lineWidth = Math.max(14, W / 30); p.lineCap = p.lineJoin = 'round';
      let last = null, ink = 0;
      const pt = e => { const b = cp.getBoundingClientRect(); return [(e.clientX - b.left) * W / b.width, (e.clientY - b.top) * H / b.height]; };
      cp.onpointerdown = e => { last = pt(e); cp.setPointerCapture(e.pointerId); };
      cp.onpointermove = e => { if (!last) return; const q = pt(e); p.beginPath(); p.moveTo(...last); p.lineTo(...q); p.stroke(); ink += Math.hypot(q[0] - last[0], q[1] - last[1]); last = q; if (ink > W * 1.5 && $('waGo')) $('waGo').disabled = false; };
      cp.onpointerup = cp.onpointercancel = () => { last = null; };
      const go = btn('I’m done painting! ☀️'); $('waGo').disabled = true; await go;
      cp.onpointerdown = null; walk.classList.add('dry'); cp.style.opacity = '0';
      setMsg('Watch your picture for a moment…'); say('Now the sun is shining on it. Watch your picture for a moment.', 0.9);
      await wait(7500); setMsg('It disappeared!', 'good'); fb('Whoa! It disappeared!', 1);
      mark('Disappearing Picture', 'Painted with water', true, '', '', null, { text: 'He painted a water picture on the pretend sidewalk and watched it dry.' }, []); L_free();
      $('io').innerHTML = real('With a grown-up, dip a paintbrush in a cup of water and paint on the sidewalk outside. Watch it disappear!'); await btn('Next →'); r();
    }));
    await askAll('Disappearing Picture', WA_Q.paint); partDone(firstTry('Disappearing Picture') + '.');
  };
  P.evap = async () => {
    await cards([['📖', 'With your grown-up, read pages 1 to 15 in <b>Down Comes the Rain</b>. Clouds are made of tiny water droplets!'],
      ['☀️', 'When the sun heats water, it changes into <b>water vapor</b>. This is called <b>evaporation</b>.'],
      ['❄️', 'When water vapor cools, it changes back into liquid water. This is called <b>condensation</b>.']]);
    await each(1, () => new Promise(async r => {
      let f = 0, t = 0; scr('Observe evaporation. Put a spoonful of water on the saucer. Then check it later in the day.', `<div id="pic">${WA_saucer(0, 0)}</div>`);
      say('Let’s watch evaporation. We set the saucer outside where wind and animals won’t bother it. Tap to put a spoonful of water on it.', 0.9);
      await btn('🥄 Add a spoonful of water'); f = 1; $('pic').innerHTML = WA_saucer(1, 0); $('io').innerHTML = '';
      for (const [ff, tt, lab] of [[0.5, 1, '⏰ Check it at noon'], [0, 2, '⏰ Check it in the afternoon']]) { await btn(lab, 'waT' + tt); $('io').innerHTML = ''; f = ff; t = tt; $('pic').innerHTML = WA_saucer(f, t); fb(f ? 'There is less water now!' : 'The water is all gone!', 0.95); await wait(1200); }
      setMsg('The water went into the air as water vapor!', 'good'); mark('Evaporation', 'Watched the saucer dry', true, '', '', null, { text: 'Spoonful of water on a saucer, checked at noon and in the afternoon.' }, []); L_free();
      $('io').innerHTML = real('Put a spoonful of water on a small saucer outside in a sheltered spot. Check it later today!'); await btn('Next →'); r();
    }));
    await askAll('Evaporation', WA_Q.evap); partDone(firstTry('Evaporation') + '.');
  };
  P.cond = async () => {
    await each(1, () => new Promise(async r => {
      scr('Observe condensation. Take the mirror out of the refrigerator. Blow gently on it!', `<div id="pic">${WA_mirror(0, 0)}</div>`);
      say('This mirror was in the refrigerator, so it is cold. Hold the blow button to blow gently on the mirror.', 0.9);
      $('io').innerHTML = `<div class="row acts"><button class="btn big wa-hold" id="blow">🌬️ Hold to blow</button></div>`;
      await new Promise(res => { let v = 0, tm = null; const b = $('blow');
        const step = () => { v = Math.min(1, v + 0.035); $('pic').innerHTML = WA_mirror(v, Math.floor(v * 14)); if (v >= 1) { clearInterval(tm); b.onpointerdown = null; b.classList.remove('on'); res(); } };
        b.onpointerdown = e => { e.preventDefault(); b.classList.add('on'); tm = setInterval(step, 80); };
        b.onpointerup = b.onpointerleave = b.onpointercancel = () => { b.classList.remove('on'); clearInterval(tm); }; });
      $('io').innerHTML = ''; const t = 'When your breath hit the mirror, the cold mirror cooled your breath. Look: water droplets formed on the mirror!';
      setMsg(t, 'good'); say(t, 0.9); mark('Condensation', 'Blew on the cold mirror', true, '', '', null, { text: 'Blew on a cold mirror and saw droplets form.' }, []); L_free();
      $('io').innerHTML = real('Put a small mirror in the refrigerator for a while. Take it out and blow gently on it.'); await btn('Next →'); r();
    }));
    await askAll('Condensation', WA_Q.cond);
    await cards([['🪞', 'The mirror cooled your breath. Your breath has formed <b>condensation</b> on the mirror.']], 'Done ✓');
    partDone(firstTry('Condensation') + '.');
  };
  P.humid = async () => {
    await each(1, () => new Promise(async r => {
      scr('Observe humidity. Fill a tall, clear glass with ice cubes and place it outside in a shaded area for 10 minutes.', `<div id="pic">${WA_glass(0)}</div><div class="count" id="clk">0 minutes</div>`);
      say('Let’s check the humidity. We fill a glass with ice and put it outside in the shade for 10 minutes. Tap to start the timer. We’ll make it go fast!', 0.9);
      await btn('⏱️ Start 10 minutes'); $('io').innerHTML = '';
      for (let m = 1; m <= 10; m++) { await wait(450); $('clk').textContent = `${m} minute${m > 1 ? 's' : ''}`; if (m === 6) $('pic').innerHTML = WA_glass(1); }
      setMsg('Look! Small droplets formed on the outside of the glass.', 'good'); fb('Look! Small droplets formed on the outside of the glass.', 0.92);
      mark('Humidity', 'Watched the glass of ice', true, '', '', null, { text: 'Glass of ice outside 10 minutes (sped up).' }, []); L_free();
      await btn('What does it mean? →'); r();
    }));
    await cards([['', `<div class="wa-pics">${WA_glass(0, true)}</div>If the outside of the glass is <b>dry</b>, not much water vapor is in the air. The humidity is <b>low</b>.`],
      ['', `<div class="wa-pics">${WA_glass(1, true)}</div>If <b>small droplets</b> formed on the glass, there is <b>some</b> water vapor in the air.`],
      ['', `<div class="wa-pics">${WA_glass(2, true)}</div>If so many droplets form that they <b>drip down</b> the side, the air is <b>very humid</b>. The air around you will feel damp.`]]);
    const picks = { 'dry glass': WA_glass(0, true), 'small droplets': WA_glass(1, true), 'dripping': WA_glass(2, true) };
    const glassQ = (q, a, hint) => ({ q, choices: Object.keys(picks), answer: a, why: '', hint });
    await askAll('Humidity', [glassQ('Which glass shows VERY humid air?', 'dripping', 'Very humid air has the MOST water. Which glass has the most?'), glassQ('Which glass shows LOW humidity: not much water vapor?', 'dry glass', 'Low humidity means hardly any water. Which glass has none?')], { picks });
    await each(1, () => new Promise(async r => { scr('Have your student complete the Humidity column on his My Weather Observations chart.', card('<p>📋 On your <b>My Weather Observations</b> chart, fill in the <b>Humidity</b> column. Use the symbol on page 3 for Humidity.</p><p>While the glass waits outside, do the other weather observations too!</p>'));
      say('On your My Weather Observations chart, fill in the Humidity column, using the symbol on page 3. Do the other weather observations while the glass waits.', 0.9); await btn('Done ✓'); r(); }));
    await askAll('Humidity', WA_Q.humid); partDone(firstTry('Humidity') + '.');
  };
  P.rain = async () => {
    await cards([['📖', 'With your grown-up, read pages 16 to 21 in <b>Down Comes the Rain</b>.'],
      ['🌬️', 'Breezes move air and water vapor high in the sky, away from the Earth.'], ['🏔️', 'The higher you go in the sky, the colder it gets.'],
      ['☁️', 'When the air gets cold enough, the water vapor in the air condenses into water droplets, which form clouds.'],
      ['🌧️', 'More water vapor condenses into little water droplets, and they join together to make bigger and heavier water drops. When they finally get big enough, they fall as raindrops.']]);
    await inOrder('Raindrops', 'How does rain happen? Tap them in order.', ['Water evaporates into the air as water vapor.', 'Breezes carry the water vapor high in the sky.', 'High up it is cold, so the water vapor condenses into droplets: a cloud!', 'The droplets join together and get big and heavy.', 'They fall as raindrops.']);
    await each(1, () => new Promise(async r => {
      const st = { hot: false, lid: false, ice: false, cloud: 0, drops: 0, drip: false };
      scr('Make a cloud in a jar! (Hot water is a grown-up job.)', `<div id="pic">${WA_jar(st)}</div>`);
      say('Let’s make a cloud in a jar. Hot water is a grown-up job! Tap each step.', 0.9);
      for (const [lab, f, t] of [['🚿 Rinse the jar with very warm water', () => { }, 'The jar is nice and warm.'], ['♨️ Pour hot water into the jar', () => { st.hot = true; }, 'Hot water in the bottom.'], ['🔄 Set the metal lid upside down on top', () => { st.lid = true; }, 'The lid is on.'], ['🧊 Put ice cubes on the lid', () => { st.ice = true; }, 'Ice on the lid!']]) {
        await btn(lab, 'waS'); $('io').innerHTML = ''; f(); $('pic').innerHTML = WA_jar(st); fb(t, 1); await wait(700);
      }
      setMsg('Watch for a few minutes…'); say('Now watch for a few minutes.', 0.9);
      for (let i = 1; i <= 6; i++) { await wait(900); st.cloud = Math.min(1, i / 4); st.drops = Math.min(3, Math.floor(i / 2)); st.drip = i >= 6; $('pic').innerHTML = WA_jar(st); }
      const t = 'A cloud formed inside the jar, and water drops formed on the lid. They got so big and heavy that they started to drip: it’s raining in the jar!';
      setMsg(t, 'good'); say(t, 0.9); mark('Raindrops', 'Cloud in a jar', true, '', '', null, { text: 'Jar with hot water and ice on the lid.' }, []); L_free();
      $('io').innerHTML = real('With a grown-up: a jar with a metal lid, hot water, and ice cubes. Never be near very hot water without a grown-up!'); await btn('Next →'); r();
    }));
    await cards([['☁️', 'The cloud inside the jar is made of the water vapor that rose from the warm water below it. The water collecting under the lid is the water vapor that turned back into liquid because the ice on top of the lid cooled it.']]);
    await askAll('Raindrops', WA_Q.rain);
    await cards([['🌊', 'An example of how condensation happens in nature is when water evaporates from the ground, oceans, lakes, ponds, and rivers, and goes into the air as water vapor. As the water vapor rises, it cools down and condenses back into liquid to form clouds.']], 'Done ✓');
    partDone(firstTry('Raindrops') + '.');
  };
  P.mystery = async () => {
    const got = WA_MYS.map(() => null);
    const mys = () => `<div class="wa-mys">${got.map((c, i) => `<span class="${i === got.lastNew ? 'new' : ''}">${c ? c.toUpperCase() : ''}</span>`).join('')}</div>`;
    await each(WA_MYS.length, i => new Promise(async r => {
      const [s, w, c] = WA_MYS[i], tries = [];
      WA_MYS.forEach(([, ww, cc], j) => { if (j < i && !got[j]) got[j] = ww[cc]; });   // after a reload
      const blank = (fill = false) => `<span class="bl">${fill ? [...w].map((ch, j) => j === c ? `<b class="c">${ch}</b>` : ch).join('') : '&nbsp;'}</span>`;
      scr('Choose a word from the word bank that completes the sentence.', L_count(i, WA_MYS.length, 'Sentence') + mys() + `<div class="wa-sent" id="sent">${i + 1}. ${L_esc(s)} ${blank()}.</div><button class="btn" id="hearQ">${SPK}Hear it</button>`
        + `<div class="wa-bank" id="bank">${WA_BANK.map(b => `<button data-w="${b}" class="${got.some((g, j) => g && WA_MYS[j][1] === b) ? 'used' : ''}">${b}</button>`).join('')}</div>`);
      const sq = () => say(`${s}, blank.`, 0.88); $('hearQ').onclick = sq; sq();
      await new Promise(res => { $('bank').onclick = e => { const b = e.target.closest('[data-w]'); if (!b || b.disabled) return; const x = b.dataset.w; tries.push(x); say(x, 1);
        if (x === w) { $('bank').onclick = null; $('bank').querySelectorAll('button').forEach(z => z.disabled = true); b.classList.add('used'); $('sent').innerHTML = `${i + 1}. ${L_esc(s)} ${blank(true)}.`; got[i] = w[c]; got.lastNew = i; $('app').querySelector('.wa-mys').outerHTML = mys(); setMsg(`Yes! The circled letter is ${w[c].toUpperCase()}.`, 'good'); fb(`Yes! ${s} ${w}. The circled letter is ${w[c]}.`, 0.92); res(); }
        else { b.classList.add('wrong'); b.disabled = true; shakeEl(b); setMsg('Not quite. Read the sentence with that word. Does it make sense?', 'try'); fb('Not quite. Try another word.', 0.95); } }; });
      mark('Water Mystery', `${s} ___`, tries.length === 1, tries[0], w, null, { text: `${s} ___.`, choices: WA_BANK }, tries);
      await btn('Next →'); r();
    }));
    await each(1, () => new Promise(async r => {
      WA_MYS.forEach(([, ww, cc], j) => { if (!got[j]) got[j] = ww[cc]; }); got.lastNew = -1;
      await ask('Water Mystery', { q: 'Read the mystery word! What is it?', choices: ['raindrop', 'rainbow', 'snowdrop'], answer: 'raindrop', why: 'The mystery word is RAINDROP! Water evaporates, condenses into clouds, and falls as raindrops.', hint: 'Read the letters one at a time: R, A, I, N…' }, { pic: mys() });
      confetti(); r();
    }));
    partDone(firstTry('Water Mystery') + '.');
  };
  P.forest = async () => {
    await cards([['🌿', 'Beyond the lesson: build a <b>terrarium</b> that shows the rainfall and humidity of a rain forest!']]);
    await inOrder('Rainy Rain Forest', 'Build the terrarium. Tap the steps in order.', ['Cut the top off a 2-liter bottle (with help).', 'Pour potting soil in the bottom and set a plant in the soil.', 'Pour some water into the soil around the plant.', 'Tape plastic wrap tightly across the top.', 'Place it in a sunny place.']);
    await each(1, () => new Promise(async r => {
      scr('Observe the terrarium over the next few days.', `<div id="pic">${WA_terra(0)}</div><div class="count" id="day">Day 1</div>`);
      say('You have created a rain forest! Let’s watch it over the next few days.', 0.9);
      for (let dd = 1; dd <= 3; dd++) { await btn(dd === 1 ? '☀️ Watch day 1' : `☀️ Day ${dd}`, 'waD' + dd); $('io').innerHTML = ''; $('day').textContent = `Day ${dd}`; $('pic').innerHTML = WA_terra(dd); await wait(600); }
      const t = 'Look how water is forming on the sides and top of the plastic!'; setMsg(t, 'good'); say(t, 0.9);
      mark('Rainy Rain Forest', 'Watched the terrarium', true, '', '', null, { text: 'Terrarium watched for 3 days (sped up).' }, []); L_free();
      $('io').innerHTML = real('Build one with a grown-up: a 2-liter bottle, potting soil, a small plant, water, plastic wrap and tape. Check it every day!'); await btn('Next →'); r();
    }));
    await askAll('Rainy Rain Forest', WA_Q.forest); partDone(firstTry('Rainy Rain Forest') + '.');
  };
  P.again = async () => {
    const all = Object.values(WA_Q).flat().map(WA_parse), miss = [];
    items.filter(x => x.part !== 'Check It Again' && !x.ok && !x.free).forEach(x => { const q = all.find(y => y.q === x.label); if (q && !miss.includes(q)) miss.push(q); });
    if (!miss.length) { app.innerHTML = head('You got every question right the first time! 🌟'); fb('You got every question right the first time!', 1); confetti(); await wait(1600); return partDone('Nothing to redo. Every question was right the first time!'); }
    await each(1, () => new Promise(async r => { scr(`Let’s try the ${miss.length === 1 ? 'one' : miss.length} you missed one more time!`, ''); say(`Let’s try the ${miss.length === 1 ? 'question' : 'questions'} you missed, one more time!`, 0.92); await btn('Let’s go →'); r(); }));
    await askAll('Check It Again', L_shuf(miss)); partDone(firstTry('Check It Again') + '.');
  };
  PARTS = WA_PARTS.filter(([k]) => has(k)).map(([k, name]) => ({ name, run: P[k] }));
  return { intro: 'Water in the Air! Where does water go when it dries up?' };
};
