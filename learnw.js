/* learnw.js: Learn My Words, the daily sight-word routine (Dec 1, 2026, Dylan).
   "The main point is to see the word, see how it's spelt, learn it, and be able to say and spell it correctly."
   It replaces Look & Listen, the separate Spelling Helper step and the Sight Word Practice sheet. The quiz after it stays the same.
   One word at a time, 4 screens each:
     1. Meet it: the word in parts, ❤️ on the heart (tricky) parts, a "Watch out!" note; the robot says it and spells it while the
        letters light up; he taps the parts to hear them.
     2. Say it: robot first, he echoes (part by part for longer words, then the whole word). 🎭 a silly turn (Parent Settings can turn
        it off), then the regular way. Then "say it with me" (the parts light up at an even pace) and once all by himself.
        Slow and clear gets praise. A stretched-out word ("everythingggg") gets one gentle "say it the regular way"; the second try
        always counts (he has a speech problem: never a loop). 👄 mouth tips for the sounds a grown-up picked; 👂 the iPad listening
        (practice only, never scored, off unless turned on).
     3. Spell it: look, cover, type it; wrong letters show in red with why; then write it on the sky/grass/dirt lines with his pencil.
     4. Use it: finish a sentence (pick the right spelling), and on the long days read the whole sentence.
   Long days: his first 2 school days with a word, and any word he missed on the last quiz. Other days are shorter.
   Runs in do.html (tool "learnw", started by spell.html's startDaily). */

/* parts: | between parts, * after a heart part. say: how the longer words are said in parts [shown, said]. snd: sounds for 👄 tips. */
const SW_BANK = {
  // Spelling List 5 (Dec 3, 2026). Notes aim at what he wrote on 12/3: chel, then (for thin), whut, chn, shot (for shut)
  shell: { p: 'sh|e|ll*', why: 'Starts with sh, not ch: sh is the quiet “shh” sound. Ends with two l’s.', s: 'I found a ___ at the beach.', snd: ['sh', 'l'] },
  thin: { p: 'th|i*|n', why: 'The middle is i, like in pin. Thin is not then: thin has an i, then has an e.', s: 'The paper is very ___.', snd: ['th'] },
  chin: { p: 'ch|i*|n', why: 'Don’t forget the i in the middle! ch + i + n, like pin with ch.', s: 'He has jam on his ___.', snd: ['ch'] },
  shut: { p: 'sh|u*|t', why: 'The middle is u, like in cut. Shut is not shot: shut has a u.', s: 'Please ___ the door.', snd: ['sh'] },
  chop: { p: 'ch|o|p', why: 'ch + o + p. Like hop with ch.', s: 'Dad will ___ the wood.', snd: ['ch'] },
  ship: { p: 'sh|i|p', why: 'sh + i + p. Like hip with sh.', s: 'The big ___ sails on the sea.', snd: ['sh'] },
  chat: { p: 'ch|a|t', why: 'ch + a + t. Like cat with ch.', s: 'We like to ___ at lunch.', snd: ['ch'] },
  were: { p: 'w|ere*', why: 'ere says “er” here. It rhymes with “her”, not “here”.', s: 'We ___ at the park all day.', snd: ['w', 'r'] },
  whose: { p: 'wh*|o*|se*', why: 'wh says “h”, o says “oo”, and se says “z”. It sounds like “hooz”.', s: '___ hat is on the floor?', snd: ['z'] },
  everything: { p: 'ev|er|y*|th|ing', why: 'Two words stuck together: every + thing. The y says “ee”.', say: [['ev', 'ev'], ['ery', 'ree'], ['thing', 'thing']], s: 'I put ___ in my backpack.', snd: ['v', 'r', 'th'] },
  friend: { p: 'fr|ie*|nd', why: 'ie says “e” here. A friend is there to the end: fri + end.', s: 'My best ___ came to play.', snd: ['f', 'r'] },
  goes: { p: 'g|oe*|s*', why: 'oe says “oh”, and s says “z”. It is go + es.', s: 'The bus ___ to school.', snd: ['z'] },
  where: { p: 'wh|ere*', why: 'Starts with wh. ere says “air” here. Where has “here” inside it, and both are place words!', s: 'Do you know ___ my hat is?', snd: ['w', 'r'] },
  who: { p: 'wh*|o*', why: 'wh says “h” and o says “oo”.', s: '___ is at the door?' },
  said: { p: 's|ai*|d', why: 'ai says “e” here, like in “bed”.', s: 'Mom ___ it is time for bed.', snd: ['s'] },
  was: { p: 'w|a*|s*', why: 'a says “u” and s says “z”. It sounds like “wuz”.', s: 'The dog ___ wet.', snd: ['w', 'z'] },
  the: { p: 'th|e*', why: 'th together, and e says “uh”.', s: 'I see ___ moon.', snd: ['th'] },
  of: { p: 'o*|f*', why: 'o says “u” and f says “v”. It sounds like “uv”.', s: 'I want a cup ___ milk.', snd: ['v'] },
  one: { p: 'one*', why: 'It sounds like “won”, but there is no w!', s: 'I have ___ dog.' },
  once: { p: 'once*', why: 'It sounds like “wunss”. one + ce.', s: '___ upon a time, there was a king.', snd: ['s'] },
  could: { p: 'c|oul*|d', why: 'ou says “oo” and the l is quiet.', s: 'I ___ see the stars.' },
  would: { p: 'w|oul*|d', why: 'ou says “oo” and the l is quiet.', s: '___ you like a snack?', snd: ['w'] },
  should: { p: 'sh|oul*|d', why: 'ou says “oo” and the l is quiet.', s: 'You ___ wear a coat.', snd: ['sh'] },
  there: { p: 'th|ere*', why: 'ere says “air” here. There has “here” inside it, a place word!', s: 'The ball is over ___.', snd: ['th', 'r'] },
  their: { p: 'th|eir*', why: 'eir says “air”. It means it belongs to them.', s: 'The kids got ___ coats.', snd: ['th', 'r'] },
  they: { p: 'th|ey*', why: 'ey says “ay” here.', s: '___ like to play tag.', snd: ['th'] },
  because: { p: 'be|c|au*|se*', why: 'au says “o” and se says “z”.', say: [['be', 'bee'], ['cause', 'cuz']], s: 'I ate ___ I was hungry.', snd: ['z'] },
  people: { p: 'p|eo*|p|le', why: 'eo says “ee”, and the o is quiet.', say: [['peo', 'pee'], ['ple', 'pull']], s: 'Lots of ___ came to the party.', snd: ['l'] },
  any: { p: 'a*|n|y', why: 'a says “e” here.', say: [['an', 'en'], ['y', 'ee']], s: 'Do you have ___ grapes?' },
  many: { p: 'm|a*|n|y', why: 'a says “e” here.', say: [['man', 'men'], ['y', 'ee']], s: 'How ___ cats do you see?' },
  every: { p: 'ev|er|y*', why: 'The y says “ee”.', say: [['ev', 'ev'], ['ery', 'ree']], s: 'I brush my teeth ___ day.', snd: ['v', 'r'] },
  very: { p: 'v|er|y*', why: 'The y says “ee”.', say: [['ver', 'vair'], ['y', 'ee']], s: 'The sun is ___ hot.', snd: ['v', 'r'] },
  what: { p: 'wh|a*|t', why: 'a says “u” here, but we spell it with a, not u. Starts with wh.', s: '___ is your name?', snd: ['w'] },
  does: { p: 'd|oe*|s*', why: 'oe says “u” and s says “z”. It sounds like “duz”.', s: 'Where ___ the cat sleep?', snd: ['z'] },
  some: { p: 's|o*|me', why: 'o says “u”, and the e is quiet.', s: 'Can I have ___ juice?', snd: ['s'] },
  come: { p: 'c|o*|me', why: 'o says “u”, and the e is quiet.', s: 'Please ___ to my house.' },
  have: { p: 'h|a|ve*', why: 'The e is quiet, and a still says “a” like in “cat”.', s: 'I ___ a red bike.', snd: ['v'] },
  give: { p: 'g|i|ve*', why: 'The e is quiet, and i still says “i” like in “sit”.', s: 'Please ___ me the ball.', snd: ['v'] },
  love: { p: 'l|o*|ve', why: 'o says “u”, and the e is quiet.', s: 'I ___ my family.', snd: ['l', 'v'] },
  two: { p: 't|wo*', why: 'The w is quiet. It sounds like “too”.', s: 'I have ___ hands.' },
  to: { p: 't|o*', why: 'o says “oo” here.', s: 'We went ___ the store.' },
  do: { p: 'd|o*', why: 'o says “oo” here.', s: 'What do you want to ___?' },
  from: { p: 'fr|o*|m', why: 'o says “u” here.', s: 'This card is ___ Grandma.', snd: ['f', 'r'] },
  again: { p: 'a|g|ai*|n', why: 'ai says “e” here.', say: [['a', 'uh'], ['gain', 'gen']], s: 'Can we play ___?' },
  my: { p: 'm|y*', why: 'y says “i” at the end.', s: 'This is ___ dog.' },
  by: { p: 'b|y*', why: 'y says “i” at the end.', s: 'Sit ___ me.' },
  your: { p: 'y|our*', why: 'our says “or” here.', s: 'Is this ___ cup?', snd: ['r'] },
  know: { p: 'kn*|ow', why: 'The k is quiet.', s: 'I ___ my ABCs.' },
  pretty: { p: 'pr|e*|tt|y', why: 'e says “i” here, and there are two t’s.', say: [['pret', 'prit'], ['ty', 'tee']], s: 'The flower is ___.', snd: ['r'] }
};
/* 👄 Mouth tips (Parent Settings picks which sounds) */
const SW_TIPS = {
  r: '🦁 <b>R</b>: pull your tongue back so it doesn’t touch the top, lips a little round. Growl like a lion: rrr.',
  l: '👅 <b>L</b>: tongue tip up, touching right behind your top teeth.',
  th: '👅 <b>TH</b>: let your tongue peek out between your teeth, and blow a little air.',
  w: '😗 <b>W</b>: make your lips small and round, like blowing out a candle, then open them.',
  s: '🐍 <b>S</b>: teeth close together, tongue stays behind your teeth. Hiss like a snake.',
  z: '🐝 <b>Z</b>: just like S, but turn your voice on. Buzz like a bee.',
  f: '🐰 <b>F</b>: top teeth on your bottom lip, and blow.',
  v: '🐰 <b>V</b>: top teeth on your bottom lip, and turn your voice on.',
  sh: '🤫 <b>SH</b>: push your lips out and say “shhh”, like a library.',
  ch: '🚂 <b>CH</b>: lips out, a quick sound like a train: choo choo.'
};
const SW_TIP_KEYS = Object.keys(SW_TIPS);
/* any other word: split into letter groups, and the tricky part (do.html trickyFor) becomes the heart part */
const SW_GROUPS = ['tch', 'igh', 'ear', 'air', 'ere', 'our', 'sh', 'ch', 'th', 'wh', 'ck', 'ng', 'ph', 'qu', 'kn', 'wr', 'ee', 'ea', 'oa', 'ai', 'ay', 'oo', 'ou', 'ow', 'oi', 'oy', 'ar', 'or', 'er', 'ir', 'ur', 'ie', 'oe', 'ue', 'ew', 'aw', 'au', 'ey', 'll', 'ss', 'ff', 'tt'];
function SW_info(w0, note) {
  const w = String(w0).toLowerCase(), b = SW_BANK[w];
  let parts;
  if (b) parts = L_parts(b.p);
  else {
    const out = []; let i = 0;
    while (i < w.length) { const g = SW_GROUPS.find(x => w.startsWith(x, i)); const t = g || w[i]; out.push({ t, at: i }); i += t.length; }
    const tr = typeof trickyFor === 'function' ? trickyFor(w) : { idx: [], tip: '' };
    parts = out.map(p => ({ t: p.t, heart: tr.idx.some(k => k >= p.at && k < p.at + p.t.length) }));
  }
  if (parts.map(p => p.t).join('') !== w) parts = [{ t: w, heart: true }];
  const tr = b ? null : (typeof trickyFor === 'function' ? trickyFor(w) : { tip: '' });
  const sent = (b && b.s) || ((typeof SENTENCES !== 'undefined' && SENTENCES[w] && SENTENCES[w][0].includes('___')) ? SENTENCES[w][0] : '');
  const snd = (b && b.snd) || SW_TIP_KEYS.filter(k => k.length === 2 ? w.includes(k) : w.includes(k) && !(k === 's' && /sh/.test(w)) && !(k === 'h'));
  const say = (b && b.say) || null;
  return { w, parts, why: note || (b ? b.why : tr && tr.tip ? `Watch the tricky part: ${tr.tip}.` : ''), sent, snd, say, nsyl: say ? say.length : 1 };
}
const SW_partsHtml = (x, { lit = -1, letters = false } = {}) => `<div class="sw-word">${x.parts.map((p, k) => `<button type="button" class="sw-part${p.heart ? ' heart' : ''}${k === lit ? ' lit' : ''}" data-part="${k}">${p.heart ? '<i class="sw-h">❤️</i>' : ''}${letters ? [...p.t].map(c => `<span class="sw-l">${esc(c)}</span>`).join('') : esc(p.t)}</button>`).join('')}</div>`;
const SW_count = (i, n) => `<div class="count">Step ${i + 1} of ${n}</div>`;

/* hold-to-talk once; resolves { heard, clip, ms, loud } (no microphone: an "I said it" button). onPress: when he presses. */
async function SW_talk(boxId, opts = {}) {
  const box = $(boxId), g = partGen;
  if (mic && box) {
    await quiet(); if (g !== partGen) return stale(g);
    const r = await speakNow(box, { minMs: 500, maxMs: 9000, what: 'Say it now!', ...opts });
    if (g !== partGen) return stale(g);
    if (r) { box.innerHTML = ''; return r; }
    return { heard: false };
  }
  if (!box) return { heard: false };
  box.innerHTML = `<button class="btn big primary" id="swSaid" disabled>I said it! 🗣️</button>`;
  await wait(1200); if (g !== partGen) return stale(g);
  const b = $('swSaid'); if (!b) return { heard: false }; b.disabled = false;
  if (opts.onPress) b.addEventListener('pointerdown', opts.onPress, { once: true });
  await new Promise(r => { b.onclick = r; }); box.innerHTML = '';
  return { heard: false };
}
/* how long the voice should be on for a word said the regular way (generous: slow and careful is fine, "everythingggg" isn't) */
const SW_long = x => 1500 + 550 * x.nsyl;

function SW_learn() {
  const d = SD || {}, W = (d.words || []).map(o => typeof o === 'string' ? { w: o } : o).map(o => ({ ...SW_info(o.w, o.note), full: o.full !== false, missed: !!o.missed }));
  const silly = d.silly !== false, tips = Array.isArray(d.tips) ? d.tips : [], hearOn = !!d.hear, run = Date.now().toString(36);
  extra.sw = extra.sw || {};
  extra.deepParts = Object.fromEntries(W.map(x => [x.w, ['Spell It', ...(x.sent ? ['Use It'] : [])]]));
  const rec = w => extra.sw[w] = extra.sw[w] || { full: false, clips: [], lbl: [], stretched: 0, nudged: 0, quiet: 0, said: 0, slowClear: 0 };
  const keepClip = (x, r, lbl) => { if (!r || !r.clip) return; const key = `clip:learn:${run}:${x.w}:${rec(x.w).clips.length}`; rec(x.w).clips.push(key); rec(x.w).lbl.push(lbl); saveClip(key, r.clip, run); };

  const word = x => async () => {
    const S = rec(x.w); S.full = x.full; S.missed = x.missed;
    const steps = [meet, sayIt, spellIt, ...(x.sent ? [useIt] : [])];
    await each(steps.length, i => steps[i](x, i, steps.length));
    const bits = [`${S.said} time${S.said === 1 ? '' : 's'} said out loud`];
    if (S.spell != null) bits.push(S.spell === 0 ? 'spelled it right the first time' : `spelled it after ${S.spell + 1} tries${S.spell >= 2 ? ' (needed the colors)' : ''}`);
    if (S.use != null) bits.push(S.use ? 'picked the right spelling in the sentence' : 'needed a second look in the sentence');
    if (S.stretched) bits.push(`⚠️ stretched it out ${S.stretched === 1 ? 'once' : S.stretched + ' times'}`);
    if (S.stretched >= 2 || S.quiet >= 2) { bits.push('🗣️ Needs more saying practice'); (extra.sayPractice = extra.sayPractice || []).includes(x.w) || extra.sayPractice.push(x.w); }
    partDone(`${x.full ? 'The long way' : 'The quick way'}${x.missed ? ' (missed on the last quiz)' : ''}: ${bits.join(', ')}.`);
  };

  /* 1. Meet it */
  const meet = (x, i, n) => new Promise(async done => {
    const hearts = x.parts.map((p, k) => p.heart ? k : -1).filter(k => k >= 0), must = new Set(x.full ? x.parts.map((p, k) => k) : (hearts.length ? hearts : [])), tapped = new Set();
    app.innerHTML = head(x.full ? 'Meet the word! Watch the letters light up.' : 'Here’s your word again. Look at the ❤️ part.') + SW_count(i, n)
      + `<div id="swW">${SW_partsHtml(x, { letters: true })}</div>${x.why ? `<div class="sw-watch"><b>⚠️ Watch out!</b> ${esc(x.why)}</div>` : ''}
      <div class="row"><button class="btn" id="hear">${SPK}Hear it again</button></div><p class="sw-inst" id="swI"></p><div class="message" id="msg"></div><div class="row acts"><button class="btn big primary" id="swNext" hidden>Next →</button></div>`;
    const L = [...app.querySelectorAll('.sw-l')], P = [...app.querySelectorAll('.sw-part')];
    let busy = true;
    const show = async () => {
      busy = true; const g = partGen;
      await playWord(x.w); await wait(250);
      let li = 0;
      for (const p of x.parts) {
        for (const c of p.t) { if (g !== partGen) return; L.forEach(e => e.classList.remove('on')); L[li].classList.add('on'); await Promise.race([sayLetter(c, 0.9), wait(1600)]); await wait(180); li++; }
        await wait(300);
      }
      L.forEach(e => e.classList.remove('on')); await playWord(x.w); busy = false;
    };
    const ready = () => {
      const left = [...must].filter(k => !tapped.has(k));
      $('swI').textContent = left.length ? (x.full ? 'Tap each part to hear it.' : 'Tap the ❤️ part to hear it.') : 'Great looking!';
      if (!left.length) { $('swNext').hidden = false; }
    };
    $('hear').onclick = () => { if (!busy) show().then(ready); };
    $('swW').onclick = async e => {
      const b = e.target.closest('[data-part]'); if (!b || busy) return; busy = true;
      const k = +b.dataset.part, p = x.parts[k]; P.forEach(q => q.classList.remove('lit')); b.classList.add('lit');
      for (const c of p.t) { await Promise.race([sayLetter(c, 0.95), wait(1400)]); await wait(120); }
      if (p.heart && x.why) await fb(x.why, 0.9);
      b.classList.remove('lit'); tapped.add(k); busy = false; ready();
    };
    $('swNext').onclick = () => { $('swNext').disabled = true; mark(x.w, 'Meet it', true, '', '', x.w, { text: `He saw “${x.w}” in parts${x.why ? ` (Watch out! ${x.why})` : ''} and tapped ${tapped.size} part${tapped.size === 1 ? '' : 's'}.` }, []); L_free(); nextUp(900).then(done); };
    await show(); if (!must.size) $('swNext').hidden = false;
    ready();
  });

  /* 2. Say it */
  const sayIt = (x, i, n) => new Promise(async done => {
    const S = rec(x.w), m = (d.mic !== false) ? await getMic() : null, tipHtml = x.snd.filter(s => tips.includes(s)).map(s => `<div class="sw-tip">${SW_TIPS[s]}</div>`).join('');
    const screen = (inst, extraHtml = '') => {
      app.innerHTML = head(inst) + SW_count(i, n) + `<div id="swW">${SW_partsHtml(x)}</div>${tipHtml ? `<div class="sw-tips"><b>👄 Mouth tip</b>${tipHtml}</div>` : ''}${extraHtml}
        <div class="row"><button class="btn" id="hear">${SPK}Hear it</button></div><div id="swTalk"></div><div class="message" id="msg"></div>`;
      $('hear').onclick = () => { listenToken++; playWord(x.w); };
    };
    const lightAlong = () => { const P = [...app.querySelectorAll('.sw-part')], step = Math.max(450, 900 / Math.max(1, P.length) + 250); P.forEach((p, k) => setTimeout(() => { P.forEach(q => q.classList.remove('lit')); p.classList.add('lit'); }, 200 + k * step)); setTimeout(() => P.forEach(q => q.classList.remove('lit')), 200 + P.length * step + 500); };
    /* one "the regular way" say, with the stretched-out check (one nudge per word, then it always counts) */
    const regular = async (lbl, opts = {}) => {
      let r = await SW_talk('swTalk', opts); S.said++;
      if (!r.heard && m) S.quiet++;
      if (m && r.heard && r.loud > SW_long(x)) {
        S.stretched++;
        keepClip(x, r, lbl + ' (stretched)');
        if (!S.nudged) {
          S.nudged++;
          setMsg('Say it the regular way, like you’re talking to a friend. Not stretched out!', 'try'); await fb('Say it the regular way, like you’re talking to a friend.', 0.95);
          r = await SW_talk('swTalk', opts); S.said++;
          if (m && r.heard && r.loud > SW_long(x)) S.stretched++;
          keepClip(x, r, lbl + ' (again)');
        }
      } else keepClip(x, r, lbl);
      const good = !m || !r.heard || r.loud <= SW_long(x);
      if (good && r.heard) { S.slowClear++; setMsg(['Nice and clear!', 'I heard every part!', 'Great saying!', 'Slow and clear, that’s it!'][S.said % 4], 'good'); fb(['Nice and clear!', 'Great saying!', 'Slow and clear!'][S.said % 3], 1); }
      else if (!r.heard && m) setMsg('Okay! Next time say it nice and loud.', 'try');
      await wait(700); return r;
    };
    // a) echo: robot first, then him. Longer words go part by part first.
    if (x.full && x.say) {
      for (const [shown, said] of x.say) {
        screen(`Listen, then say this part: <b>${esc(shown)}</b>`);
        const P = [...app.querySelectorAll('.sw-part')]; let pos = 0; const start = x.w.indexOf(shown); x.parts.forEach((p, k) => { const a = pos, b2 = pos + p.t.length; pos = b2; if (a < start + shown.length && b2 > start) P[k].classList.add('lit'); });
        await say(said, 0.75);
        const r = await SW_talk('swTalk'); S.said++; keepClip(x, r, `Part “${shown}”`); if (r.heard) setMsg('Good!', 'good'); await wait(500);
      }
    }
    screen(x.full ? 'Listen, then say the whole word just like the robot.' : 'Listen, then say it.');
    await playWord(x.w);
    const first = await regular('Then: his first try');
    // b) 🎭 silly turn (long days), then the regular way again
    if (silly && x.full && m) {
      screen('🎭 Silly turn! Say it in your silliest voice!', '<div class="sw-silly">🤪</div>');
      await fb('Silly turn! Say it in your silliest voice!', 1);
      const r = await SW_talk('swTalk'); S.said++; keepClip(x, r, '🎭 Silly voice'); S.silly = true;
      setMsg('Ha ha! Now back to the regular way.', 'good'); await fb('Ha ha! Now back to the regular way.', 1);
    }
    // c) say it with me: the parts light up at an even pace while he says it
    if (x.full) {
      screen('Say it with me! Hold the button and say it as the parts light up.');
      await playWord(x.w, 0.7);
      await regular('Said along with the lights', { onPress: lightAlong });
    }
    // d) all by himself (the "now" clip)
    screen('Now all by yourself. Nice and clear!');
    const now = await regular('Now: all by himself');
    // e) 👂 the iPad listens (practice only, never scored)
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (hearOn && SR) {
      screen('👂 Want the iPad to listen? This is just practice.');
      $('swTalk').innerHTML = `<div class="row"><button class="btn big primary" id="swEar">👂 Listen to me</button><button class="btn big" id="swEarNo">Skip</button></div><div class="sw-heard" id="swHeard"></div>`;
      await new Promise(res => {
        let n2 = 0;
        $('swEarNo').onclick = res;
        $('swEar').onclick = () => {
          if (canTalk) speechSynthesis.cancel(); stopMic();
          const sr = new SR(); sr.lang = 'en-US'; sr.interimResults = false; sr.maxAlternatives = 5;
          $('swEar').disabled = true; $('swHeard').textContent = '👂 Listening… say it now!';
          let got = false;
          sr.onresult = e => {
            got = true; const alts = [...e.results[0]].map(a => a.transcript.trim().toLowerCase()), hit = alts.some(a => a.split(/\s+/).includes(x.w));
            n2++; (S.ear = S.ear || []).push({ heard: alts[0] || '', ok: hit });
            $('swHeard').innerHTML = hit ? `✅ I heard <b>${esc(x.w)}</b>! Great saying!` : `I heard “${esc(alts[0] || '…')}”. ${n2 < 2 ? 'Try once more, nice and clear!' : 'Good practice!'}`;
            fb(hit ? 'I heard it! Great saying!' : n2 < 2 ? 'Try once more, nice and clear.' : 'Good practice!', 1);
            if (hit || n2 >= 2) { $('swEar').hidden = true; $('swEarNo').textContent = 'Next →'; } else $('swEar').disabled = false;
          };
          sr.onerror = () => { $('swHeard').textContent = 'The iPad couldn’t listen right now. That’s okay!'; $('swEar').hidden = true; $('swEarNo').textContent = 'Next →'; };
          sr.onend = () => { if (!got && !$('swEar').hidden) { $('swEar').disabled = false; $('swHeard').textContent = 'I didn’t catch that. Try again?'; } };
          try { sr.start(); } catch (er) { sr.onerror(); }
        };
      });
    }
    stopMic();
    mark(x.w, 'Say it', true, '', '', x.w, { text: `He said “${x.w}” out loud ${S.said} time${S.said === 1 ? '' : 's'}.${S.stretched ? ` ⚠️ Stretched out ${S.stretched === 1 ? 'once' : S.stretched + ' times'} (he was asked once to say it the regular way).` : ''}${S.silly ? ' 🎭 He had a silly turn.' : ''}${S.ear ? ` 👂 The iPad heard: ${S.ear.map(e => `“${e.heard}”${e.ok ? ' ✓' : ''}`).join(', ')} (practice only).` : ''}`, clips: S.clips.slice(), clipLbl: S.lbl.slice() }, [first && first.heard ? 'heard' : 'quiet', now && now.heard ? 'heard' : 'quiet']);
    L_free(); nextUp(900).then(done);
  });

  /* 3. Spell it: type it from memory, then write it on the lines */
  /* Dec 3, 2026 (Dylan: "it's still showing him the word when it says cover the word… he's just cheating"): each word is its own part, so
     the part title ("1. above") and the progress list named the word on the covered screens. They're hidden while the word is covered. */
  const hideWord = on => { const h = app.querySelector('.part-title h2'); if (h && on) h.textContent = `${partIdx + 1}. 🙈 The word is covered`; const pr = $('prog'); if (pr) pr.style.visibility = on ? 'hidden' : ''; };
  const spellIt = (x, i, n) => new Promise(async done => {
    const S = rec(x.w), tgt = x.w; let tries = 0, first = null; const tried = [];
    const look = (again) => {
      onKey = null;
      app.innerHTML = head(again ? 'Look again. Watch the red letters and the ❤️ part.' : 'Look at every letter. Then cover it and spell it.') + SW_count(i, n)
        + `${SW_partsHtml(x)}${x.why ? `<div class="sw-watch"><b>⚠️ Watch out!</b> ${esc(x.why)}</div>` : ''}${again && tried.length ? `<div class="sw-tried">Your try: ${SW_marks(tried.at(-1), tgt)}</div>` : ''}
        <div class="row"><button class="btn" id="hear">${SPK}Hear it</button><button class="btn big primary" id="cover">Cover it 🙈</button></div>`;
      hideWord(false); $('hear').onclick = () => playWord(x.w); $('cover').onclick = write;
      if (!again) playWord(x.w); else if (x.why) fb(x.why, 0.9);
    };
    const write = () => {
      let typed = ''; const copy = tries >= 3;
      app.innerHTML = head(copy ? 'Look at the word and type it. You can see it this time.' : tries ? 'Try again! Spell it from memory.' : 'Spell it from memory. No peeking!') + SW_count(i, n)
        + (copy ? SW_partsHtml(x) : '<div class="hidden-word">The word is covered</div>') + `<div class="row"><button class="btn" id="hear">${SPK}Hear it</button></div><div id="io"></div>`;
      $('hear').onclick = () => playWord(x.w); hideWord(!copy);
      $('io').innerHTML = `<div class="boxes" id="ans"></div><div class="message" id="msg"></div>${keysHtml()}<div class="row acts"><button class="btn big" id="backBtn">⌫ Back</button><button class="btn big primary" id="doneBtn" disabled>Check ✓</button></div>`;
      const draw = () => { $('ans').innerHTML = boxes(typed, 'typed') + '<span class="lbox cur"></span>'; $('doneBtn').disabled = !typed; };
      draw();
      onKey = c => { if (typed.length < 20) { typed += c; draw(); } };
      $('backBtn').onclick = () => { typed = typed.slice(0, -1); draw(); };
      $('doneBtn').onclick = () => {
        onKey = null; if (first === null) first = typed; tried.push(typed);
        $('ans').innerHTML = SW_marks(typed, tgt); $('backBtn').disabled = $('doneBtn').disabled = true;
        if (typed === tgt) {
          S.spell = tries; if (tries >= 2) noteDeep('Spell It', x.w);
          mark(x.w, 'Spell it', tries === 0, first, tgt, x.w, { text: `He saw “${x.w}”, then it was covered and he spelled it.${tries >= 3 ? ' (After 3 tries the word stayed up and he copied it.)' : ''}` }, tried);
          setMsg(tries ? 'You fixed it!' : 'Yes! Right from memory!', 'good'); fb(tries ? 'You fixed it!' : 'Yes!', 1);
          nextUp(1200).then(lines); return;
        }
        tries++;
        setMsg(`Not quite. ${SW_why(typed, x)}`, 'try'); fb('Not quite. Let’s look again.', 0.95);
        nextUp(2200, 'Let’s look again…').then(() => tries >= 3 ? write() : look(true));
      };
    };
    // then write it on the lines with his pencil (long days: trace first)
    const lines = async () => {
      if (x.full) {
        /* Dec 3, 2026 (Dylan: "he doesn't say it, he skips over until I tell him to… I'm tired of micromanaging him"): the microphone listens
           while he traces. If it didn't hear him saying the letters, he traces it again ("I didn't hear you say the letters…"); the second
           time always counts. A dead microphone (pure silence) never makes him redo it. Parent Review notes whether he said them. */
        let said = null;
        for (let k = 0; k < 2; k++) {
          app.innerHTML = head(k ? `Trace <b>${esc(x.w)}</b> again, and this time say each letter OUT LOUD as you trace it! 🗣️` : `Trace <b>${esc(x.w)}</b> on the lines. Say each letter as you trace it.`) + SW_count(i, n)
            + '<div class="sw-saymeter" id="swSM"><span>🎤 Say each letter!</span><i><b id="swSMf"></b></i></div><div class="message" id="msg"></div><div id="lsPad"></div>';
          const m = d.mic !== false ? await getMic() : null;
          await say(k ? 'Trace it again. This time, say each letter out loud as you trace it!' : 'Trace it on the lines. Say each letter as you trace it.', 0.9); await quiet();
          let voiced = 0, peak = 0, th = 0;
          if (m) { if (m.ctx.state === 'suspended') { try { await m.ctx.resume(); } catch (e) { } } const room = []; for (let q = 0; q < 10; q++) { room.push(micLevel()); await wait(40); } room.sort((p1, p2) => p1 - p2); th = Math.max(sens().min * 1.5, Math.min(sens().min * 10, (room[5] || 0) * 1.6)); }
          const need = Math.min(1800, 220 * x.w.length);
          const tick = m ? setInterval(() => { if (canTalk && speechSynthesis.speaking) return; const l = micLevel(); if (l > peak) peak = l; if (l > th) voiced += 50; const f = $('swSMf'); if (f) f.style.width = Math.min(100, voiced / need * 100) + '%'; }, 50) : null;
          const tr = await L_pad({ text: x.w, guide: true, fsMax: 130, check: false });
          if (tick) clearInterval(tick);
          said = !m ? null : peak === 0 ? null : voiced >= need;
          mark(x.w, 'Trace it', true, '', '', null, { img: tr.img, text: `Tracing “${x.w}”.${L_padNote(tr, true)}${said === true ? ' 🗣️ He said the letters out loud.' : said === false ? ' 🤐 He didn’t say the letters out loud.' : m && peak === 0 ? ' (The microphone gave no sound, so saying wasn’t checked.)' : ''}${k ? ' (second time)' : ''}` }, []); L_free();
          if (said !== false || k === 1) break;
          setMsg('I didn’t hear you say the letters. Let’s trace it again and say each one out loud!', 'try');
          await fb('I didn’t hear you say the letters. Let’s trace it again, and say each one out loud!', 0.95); await wait(600);
        }
        if (said === false) (extra.notSaid = extra.notSaid || []).push(x.w);
      }
      /* Dec 2, 2026 (Dylan: "the cover and write portion… is showing him the word still, he can still scroll up and see it"): the word stays
         covered here too (it was in the heading and above the lines). He can hear it; after Done the word shows next to his writing to check. */
      app.innerHTML = head('Now write the word on the lines from memory. No peeking! Tall letters reach the sky, tails dig into the dirt.') + SW_count(i, n)
        + `<div class="hidden-word">The word is covered</div><div class="row"><button class="btn" id="hear">${SPK}Hear it</button></div><div id="lsPad"></div>`;
      $('hear').onclick = () => playWord(x.w); hideWord(true);
      say(`Now write ${x.w} on the lines, from memory.`, 0.9);
      const r = await L_pad({ text: x.w, guide: false, fsMax: 130, label: 'the word' });
      hideWord(false);
      mark(x.w, 'Write it', !r.lines || r.lines.first >= L_LINE_NEED, '', '', null, { img: r.img, text: `Writing “${x.w}” on the lines from memory (the word was covered).${L_padNote(r, false)}` }, []); L_free();
      app.innerHTML = head('Check it! Does yours match?') + SW_count(i, n) + `${r.img ? `<div style="text-align:center"><img src="${r.img}" alt="His writing" style="max-width:min(560px,92%);border-radius:14px;background:#fff"></div>` : ''}${SW_partsHtml(x)}`
        + '<div class="row acts"><button class="btn big primary" id="lwNext">It matches! Next →</button></div>';
      fb(`Check it. Here is ${x.w}. Does yours match?`, 0.95);
      await new Promise(rr => { $('lwNext').onclick = rr; });
      done();
    };
    look(false);
  });

  /* 4. Use it: finish the sentence (and read it on the long days) */
  const useIt = (x, i, n) => new Promise(async done => {
    const S = rec(x.w), wrong = (typeof misspellings === 'function' ? misspellings(x.w) : []).slice(0, 2), opts = SW_mix([x.w, ...wrong]);
    const sent = x.sent, said = sent.replace('___', 'blank'), cap = s => s.replace(/^___/, '<span class="sw-blank">?</span>').replace('___', '<span class="sw-blank">?</span>');
    app.innerHTML = head('Finish the sentence! Pick the word that is spelled right.') + SW_count(i, n) + `<div class="sw-sent" id="swS">${cap(esc(sent).replace('___', '___'))}</div>
      <div class="row"><button class="btn" id="hear">${SPK}Hear the sentence</button></div><div id="io"></div>`;
    const hearS = () => say(sent.replace('___', x.w), 0.85); $('hear').onclick = hearS; await hearS();
    const r = await L_choose(opts, x.w, { hint: 'Look closely at every letter. Which one is spelled right?', row: true });
    S.use = r.ok; if (!r.ok) noteDeep('Use It', x.w);
    mark(x.w, 'Use it', r.ok, r.typed, x.w, x.w, { text: sent, choices: opts }, r.picks);
    $('swS').textContent = sent.replace('___', x.w);
    if (x.full) {
      $('io').innerHTML = '<p class="sw-inst">Now read the whole sentence out loud!</p><div id="swTalk"></div><div class="message" id="msg"></div>';
      const m = d.mic !== false ? await getMic() : null; await fb('Now read the whole sentence out loud!', 1);
      const rr = await SW_talk('swTalk', {}); if (m) stopMic(); S.said++; keepClip(x, rr, 'Read the sentence');
      setMsg('Great reading!', 'good'); await fb('Great reading!', 1);
    }
    nextUp(900).then(done);
  });

  PARTS = W.map(x => ({ name: x.w, run: word(x) }));
  return { intro: `Today’s words, one at a time: meet it, say it, spell it, use it. ${W.length} words.`, words: W.map(x => x.w) };
}
const SW_mix = a => { const o = [...a]; for (let k = o.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [o[k], o[j]] = [o[j], o[k]]; } return o; };
/* his try in boxes: green where the letter matches, red where it doesn't (and empty red boxes for missing letters) */
function SW_marks(typed, tgt) {
  const n = Math.max(typed.length, tgt.length);
  return `<span class="sw-marks">${Array.from({ length: n }, (_, k) => { const c = typed[k], ok = c && c === tgt[k]; return `<span class="lbox ${ok ? 'rightl' : 'wrongl'}">${c ? esc(c) : '&nbsp;'}</span>`; }).join('')}</span>`;
}
/* why it's wrong, in a sentence he can follow: the first part he got wrong */
function SW_why(typed, x) {
  let pos = 0;
  for (const p of x.parts) {
    const got = typed.slice(pos, pos + p.t.length);
    if (got !== p.t) {
      if (p.heart && x.why) return `Look at the ❤️ part: “${p.t}”. ${x.why}`;
      return `Look at the part “${p.t}”.`;
    }
    pos += p.t.length;
  }
  return typed.length > x.w.length ? 'There are extra letters at the end.' : 'Look at every letter.';
}
