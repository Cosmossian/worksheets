/* The Study: 🧠 Brain Break between subjects (Dec 3, 2026).
   Dylan: "a way to give him forced brain breaks between class assignments between subjects. Like between ELA -> Math -> Reading ->
   Sight words… Some fun little 1-2 minute animation to give him a break. Maybe incorporating his activities from the day…
   I don't want it after each assignment, I want it after each subject."
   spell.html (his start screen) decides when: the moment a subject (a step on his path) is all done and more work is still to come,
   it calls studyBrainBreak(). The order of his day doesn't change; the break just sits between the steps.
   About 1½ minutes: 🎉 hooray for the subject he just finished, a look back at what he did (his work's titles and words float by),
   two moves (reach for the moon, jump and count to 10 on a ten-frame, march like an astronaut, wiggle, dance-and-freeze), slow
   balloon breaths, then "Up next: …". "I'm ready!" shows at the end; ⏭ Skip my break (with one "are you sure?") lets him skip any time.
   Not part of the 🧘 break cooldown. Saved as study_log kind 'help', what 'brainbreak' (the Today page shows it).
   Our own drawings and words. */
(function () {
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let gen = 0;

  function talk(text, rate = 0.92) {
    try { if (typeof window.say === 'function') return window.say(text, rate); } catch (e) { }
    try {
      if (!('speechSynthesis' in window)) return Promise.resolve();
      speechSynthesis.cancel();
      return new Promise(res => { const u = new SpeechSynthesisUtterance(text); u.rate = rate; u.pitch = 1.05; u.lang = 'en-US'; u.onend = u.onerror = () => res(); speechSynthesis.speak(u); setTimeout(res, 9000); });
    } catch (e) { return Promise.resolve(); }
  }
  const hush = () => { try { speechSynthesis.cancel(); } catch (e) { } };

  /* Pip, our little Study buddy (a round blue blob with arms and feet) */
  const PIP = `<svg class="bb-pip" viewBox="0 0 200 220" aria-hidden="true">
    <g class="bb-body">
      <g class="bb-armL"><path d="M52 112 L18 92" stroke="#17201A" stroke-width="9" stroke-linecap="round"/><circle cx="16" cy="90" r="9" fill="#FBBF24" stroke="#17201A" stroke-width="4"/></g>
      <g class="bb-armR"><path d="M148 112 L182 92" stroke="#17201A" stroke-width="9" stroke-linecap="round"/><circle cx="184" cy="90" r="9" fill="#FBBF24" stroke="#17201A" stroke-width="4"/></g>
      <g class="bb-legs"><path class="bb-legL" d="M80 172 L72 204" stroke="#17201A" stroke-width="9" stroke-linecap="round"/><path class="bb-legR" d="M120 172 L128 204" stroke="#17201A" stroke-width="9" stroke-linecap="round"/>
        <ellipse cx="68" cy="208" rx="16" ry="8" fill="#F97316" stroke="#17201A" stroke-width="4"/><ellipse cx="132" cy="208" rx="16" ry="8" fill="#F97316" stroke="#17201A" stroke-width="4"/></g>
      <circle cx="100" cy="110" r="66" fill="#3C7DD9" stroke="#17201A" stroke-width="6"/>
      <ellipse cx="78" cy="84" rx="18" ry="10" fill="#7FB0F0" opacity=".7"/>
      <g class="bb-eyes"><circle cx="76" cy="104" r="15" fill="#fff" stroke="#17201A" stroke-width="4"/><circle cx="124" cy="104" r="15" fill="#fff" stroke="#17201A" stroke-width="4"/>
        <circle class="bb-pupil" cx="79" cy="106" r="7" fill="#17201A"/><circle class="bb-pupil" cx="127" cy="106" r="7" fill="#17201A"/></g>
      <path class="bb-mouth" d="M78 136 Q100 156 122 136" fill="none" stroke="#17201A" stroke-width="6" stroke-linecap="round"/>
      <circle cx="60" cy="130" r="7" fill="#F9A8D4" opacity=".8"/><circle cx="140" cy="130" r="7" fill="#F9A8D4" opacity=".8"/>
    </g></svg>`;
  const MOON = `<svg class="bb-moon" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="44" fill="#FDE68A" stroke="#CA8A04" stroke-width="4"/><circle cx="44" cy="48" r="8" fill="#FCD34D"/><circle cx="72" cy="74" r="11" fill="#FCD34D"/><circle cx="78" cy="42" r="5" fill="#FCD34D"/></svg>`;
  const STAR = `<svg class="bb-moon" viewBox="0 0 120 120" aria-hidden="true"><path d="M60 8 L74 44 L112 46 L82 70 L92 108 L60 86 L28 108 L38 70 L8 46 L46 44 Z" fill="#FDE68A" stroke="#CA8A04" stroke-width="4" stroke-linejoin="round"/></svg>`;

  function css() {
    if ($('bbCss')) return;
    const st = document.createElement('style'); st.id = 'bbCss'; st.textContent = `
    #bbWrap { position:fixed; inset:0; z-index:2147482000; background:radial-gradient(circle at 50% 30%, #1E3A6E, #0B1226 70%); color:#F8FAFC; display:flex; flex-direction:column; align-items:center; justify-content:flex-start; overflow:hidden; font-family:Fredoka, 'Bricolage Grotesque', system-ui, sans-serif; touch-action:none; user-select:none; -webkit-user-select:none; }
    #bbWrap .bb-top { margin-top:max(18px, env(safe-area-inset-top)); display:flex; align-items:center; gap:12px; font:700 clamp(20px,3vw,28px) Fredoka,sans-serif; color:#FBBF24; letter-spacing:.5px; }
    #bbWrap .bb-time { height:10px; width:min(560px,80vw); border-radius:99px; background:#1F2E4F; overflow:hidden; margin-top:10px; } #bbWrap .bb-time i { display:block; height:100%; width:0; background:linear-gradient(90deg,#34D399,#FBBF24); transition:width 1s linear; }
    #bbStage { position:relative; flex:1; width:100%; max-width:980px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px; padding:10px 16px 0; }
    #bbSay { font:700 clamp(28px,5vw,52px)/1.15 Fredoka,sans-serif; text-align:center; text-shadow:0 3px 0 #0B1226; max-width:900px; min-height:1.2em; }
    #bbSub { font:500 clamp(18px,2.6vw,26px) Fredoka,sans-serif; color:#BFDBFE; text-align:center; min-height:1.2em; }
    .bb-scene { position:relative; width:min(760px,94vw); height:min(46vh,380px); display:flex; align-items:flex-end; justify-content:center; }
    .bb-pip { width:min(210px,34vw); height:auto; transform-origin:50% 100%; overflow:visible; }
    .bb-pip .bb-armL { transform-origin:52px 112px; transition:transform .6s ease; } .bb-pip .bb-armR { transform-origin:148px 112px; transition:transform .6s ease; }
    .bb-pip .bb-body { transform-origin:100px 210px; transition:transform .6s ease; }
    .bb-pip.up .bb-armL { transform:rotate(58deg); } .bb-pip.up .bb-armR { transform:rotate(-58deg); } .bb-pip.up .bb-body { transform:scaleY(1.08); }
    .bb-pip.down .bb-armL { transform:rotate(-80deg); } .bb-pip.down .bb-armR { transform:rotate(80deg); } .bb-pip.down .bb-body { transform:scaleY(.78) translateY(10px); }
    .bb-pip.jump { animation:bbJump .55s ease-in-out infinite; } @keyframes bbJump { 0%,100% { transform:translateY(0) scaleY(1); } 15% { transform:translateY(0) scaleY(.86); } 50% { transform:translateY(-90px) scaleY(1.05); } }
    .bb-pip.jump .bb-armL { transform:rotate(40deg); } .bb-pip.jump .bb-armR { transform:rotate(-40deg); }
    .bb-pip.wiggle { animation:bbWig .28s ease-in-out infinite; } @keyframes bbWig { 0%,100% { transform:rotate(-9deg); } 50% { transform:rotate(9deg); } }
    .bb-pip.wiggle .bb-armL { animation:bbArmL .28s infinite; } .bb-pip.wiggle .bb-armR { animation:bbArmR .28s infinite; } @keyframes bbArmL { 50% { transform:rotate(50deg); } } @keyframes bbArmR { 50% { transform:rotate(-50deg); } }
    .bb-pip.march { animation:bbMarch 1.6s ease-in-out infinite; } @keyframes bbMarch { 0%,100% { transform:translateY(0) rotate(-4deg); } 25% { transform:translateY(-34px) rotate(0); } 50% { transform:translateY(0) rotate(4deg); } 75% { transform:translateY(-34px) rotate(0); } }
    .bb-pip.march .bb-armL { animation:bbArmL 1.6s infinite; } .bb-pip.march .bb-armR { animation:bbArmR 1.6s .8s infinite; }
    .bb-pip.dance { animation:bbDance .7s ease-in-out infinite; } @keyframes bbDance { 0%,100% { transform:translateX(-26px) rotate(-8deg); } 50% { transform:translateX(26px) rotate(8deg); } }
    .bb-pip.dance .bb-armL { transform:rotate(70deg); } .bb-pip.dance .bb-armR { transform:rotate(-20deg); }
    .bb-pip.freeze { filter:drop-shadow(0 0 14px #93C5FD) saturate(.6); } .bb-pip.freeze .bb-armL { transform:rotate(30deg); } .bb-pip.freeze .bb-armR { transform:rotate(-70deg); }
    .bb-pip.hop { animation:bbHop 1.2s ease-in-out infinite; } @keyframes bbHop { 0%,100% { transform:translateY(0); } 40% { transform:translateY(-60px) rotate(-6deg); } 60% { transform:translateY(-60px) rotate(6deg); } }
    .bb-pip.big .bb-mouth { d:path("M74 132 Q100 166 126 132 Z"); fill:#17201A; }
    .bb-moon { position:absolute; width:clamp(70px,12vw,120px); top:0; right:12%; animation:bbGlow 2.4s ease-in-out infinite; } @keyframes bbGlow { 50% { filter:drop-shadow(0 0 18px #FDE68A); transform:scale(1.06); } }
    .bb-ground { position:absolute; left:0; right:0; bottom:-8px; height:34px; border-radius:50% 50% 0 0; background:#94A3B8; opacity:.55; }
    .bb-stars i { position:absolute; width:4px; height:4px; border-radius:50%; background:#fff; animation:bbTw 2s ease-in-out infinite; } @keyframes bbTw { 50% { opacity:.25; } }
    .bb-chips { display:flex; flex-wrap:wrap; justify-content:center; gap:10px; max-width:860px; }
    .bb-chip { padding:10px 18px; border-radius:16px; background:#F8FAFC; color:#17201A; font:700 clamp(17px,2.4vw,24px) Fredoka,sans-serif; border:4px solid #17201A; box-shadow:4px 4px 0 #17201A; animation:bbIn .5s cubic-bezier(.3,1.6,.5,1) both; }
    .bb-chip b { color:#16A34A; } @keyframes bbIn { from { transform:scale(0) rotate(-12deg); opacity:0; } }
    .bb-bal { position:absolute; bottom:-120px; display:grid; place-items:center; width:clamp(86px,13vw,120px); aspect-ratio:.82; border-radius:50% 50% 46% 46%; font:700 clamp(16px,2.4vw,22px) Fredoka,sans-serif; color:#17201A; border:3px solid rgba(0,0,0,.25); animation:bbUp 7s linear forwards; }
    .bb-bal::after { content:''; position:absolute; bottom:-36px; left:50%; width:2px; height:34px; background:#CBD5E1; } @keyframes bbUp { to { transform:translateY(calc(-100vh - 160px)) rotate(8deg); } }
    .bb-tf { display:inline-grid; grid-template-columns:repeat(5,clamp(44px,7vw,64px)); border:4px solid #F8FAFC; border-radius:8px; background:#0F1A33; }
    .bb-tf span { height:clamp(44px,7vw,64px); border:1px solid #475569; display:grid; place-items:center; } .bb-tf span i { width:70%; height:70%; border-radius:50%; background:#F87171; animation:bbIn .35s cubic-bezier(.3,1.6,.5,1) both; }
    .bb-count { font:700 clamp(64px,12vw,120px) Fredoka,sans-serif; color:#FBBF24; line-height:1; text-shadow:0 5px 0 #0B1226; }
    .bb-balloon { width:clamp(120px,22vw,220px); aspect-ratio:.85; border-radius:50% 50% 46% 46%; background:radial-gradient(circle at 35% 30%, #FCA5A5, #EF4444); border:5px solid #17201A; transform:scale(.45); transition:transform 4s ease-in-out; position:relative; }
    .bb-balloon::after { content:''; position:absolute; bottom:-50px; left:50%; width:3px; height:48px; background:#E2E8F0; }
    .bb-burst i { position:absolute; left:50%; top:45%; width:14px; height:14px; border-radius:3px; animation:bbBurst 1.4s ease-out forwards; } @keyframes bbBurst { to { transform:translate(var(--x), var(--y)) rotate(540deg); opacity:0; } }
    .bb-next { display:flex; align-items:center; gap:16px; padding:16px 26px; border-radius:20px; background:#F8FAFC; color:#17201A; border:5px solid #17201A; box-shadow:6px 6px 0 #FBBF24; font:700 clamp(28px,4.6vw,46px) Fredoka,sans-serif; animation:bbIn .6s cubic-bezier(.3,1.6,.5,1) both; }
    #bbGo { margin:18px 0 max(26px, env(safe-area-inset-bottom)); font:700 clamp(26px,4vw,38px) Fredoka,sans-serif; padding:18px 44px; border-radius:22px; border:5px solid #17201A; background:#34D399; color:#17201A; box-shadow:6px 6px 0 #17201A; cursor:pointer; animation:bbIn .5s cubic-bezier(.3,1.6,.5,1) both; }
    #bbGo[hidden] { display:none; }
    #bbSkip { position:absolute; right:14px; bottom:max(14px, env(safe-area-inset-bottom)); font:700 18px Fredoka,sans-serif; color:#E2E8F0; background:#1F2E4F; border:3px solid #475569; border-radius:14px; padding:10px 16px; cursor:pointer; }
    #bbAsk { position:absolute; inset:0; background:rgba(11,18,38,.82); display:grid; place-items:center; z-index:2; } #bbAsk[hidden] { display:none; }
    .bb-askbox { background:#F8FAFC; color:#17201A; border:5px solid #17201A; border-radius:22px; box-shadow:6px 6px 0 #FBBF24; padding:24px 26px; max-width:min(560px,90vw); display:flex; flex-direction:column; gap:12px; text-align:center; animation:bbIn .4s cubic-bezier(.3,1.6,.5,1) both; }
    .bb-askbox b { font:700 clamp(26px,4vw,34px) Fredoka,sans-serif; } .bb-askbox span { font:500 20px Fredoka,sans-serif; color:#475569; }
    .bb-askbox div { display:flex; gap:14px; justify-content:center; flex-wrap:wrap; } .bb-askbox button { font:700 22px Fredoka,sans-serif; padding:14px 20px; border-radius:16px; border:4px solid #17201A; box-shadow:4px 4px 0 #17201A; cursor:pointer; }
    #bbKeep { background:#34D399; } #bbYes { background:#E2E8F0; }
    @media (prefers-reduced-motion: reduce) { #bbWrap * { animation-duration:3s !important; } }
    `; document.head.appendChild(st);
  }

  /* what to show from the subject he just finished: short titles + some of the words / problems from his work */
  function cleanTitle(t) { return String(t || '').replace(/^📄\s*School[^·]*·\s*/, '').replace(/^[^\p{L}\p{N}]+/u, '').replace(/^🛠️\s*/, '').trim(); }
  function wordsOf(items) {
    const out = [];
    (items || []).forEach(a => { const d = (a && a.data) || {};
      const ws = Array.isArray(d.words) ? d.words.map(w => typeof w === 'string' ? w : w && (w.w || w.word)) : [];
      ws.forEach(w => w && out.push(w));
      if (d.letter) out.push(d.letter);
      if (Array.isArray(d.probs)) d.probs.slice(0, 4).forEach(p => p && p.a != null && out.push(p.kind === 'fill' ? `${p.a} + ? = 10` : `${p.a} + ${p.b}`));
      if (Array.isArray(d.qs)) d.qs.slice(0, 2).forEach(q => q && q.answer && out.push(q.answer));
    });
    return [...new Set(out.map(x => String(x).trim()).filter(x => x && x.length <= 14))].slice(0, 7);
  }

  const MOVES = ['reach', 'jump', 'march', 'wiggle', 'freeze', 'hop'];
  const PLAN = [['reach', 'jump'], ['march', 'wiggle'], ['freeze', 'jump'], ['hop', 'reach'], ['wiggle', 'march'], ['jump', 'freeze']];

  window.studyBrainBreak = function (o = {}) {
    css(); const my = ++gen; hush();
    const done = o.done || { name: 'your work', icon: '⭐', items: [] }, next = o.next || null, moon = !!o.moon, n = +o.n || 0;
    const plan = o.moves || PLAN[n % PLAN.length];
    const total = 9 + 14 + plan.length * 18 + 27 + 8;   // seconds, for the bar
    const w = document.createElement('div'); w.id = 'bbWrap'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'Brain break');
    w.innerHTML = `<div class="bb-top">🧠 Brain Break!</div><div class="bb-time"><i id="bbBar"></i></div>
      <div id="bbStage"><div id="bbSay"></div><div id="bbSub"></div><div id="bbBox" class="bb-scene"></div></div>
      <button type="button" id="bbGo" hidden>I’m ready! →</button><button type="button" id="bbSkip">⏭ Skip my break</button>
      <div id="bbAsk" hidden><div class="bb-askbox"><b>Skip your brain break?</b><span>A break helps your brain get ready. It’s okay to skip if you feel ready now.</span><div><button type="button" id="bbKeep">🧠 Keep my break</button><button type="button" id="bbYes">⏭ Yes, skip it</button></div></div></div>`;
    document.querySelector('#bbWrap')?.remove();
    document.body.appendChild(w);
    const t0 = Date.now(), tick = setInterval(() => { const b = $('bbBar'); if (!b || my !== gen) return clearInterval(tick); b.style.width = Math.min(100, (Date.now() - t0) / 10 / total) + '%'; }, 1000);
    const alive = () => my === gen && document.body.contains(w);
    const box = () => $('bbBox');
    const set = (big, sub = '') => { if (!alive()) return; $('bbSay').textContent = big; $('bbSub').textContent = sub; };
    const sky = () => `<div class="bb-stars">${Array.from({ length: 18 }, (_, i) => `<i style="left:${(i * 67 + i * i * 11) % 100}%;top:${(i * 29 + i * i * 7) % 70}%;animation-delay:${(i % 5) * .4}s"></i>`).join('')}</div>`;
    const scene = (cls, extra = '') => { if (!alive()) return null; box().innerHTML = sky() + (moon ? MOON : STAR) + '<div class="bb-ground"></div>' + extra + PIP; const p = box().querySelector('.bb-pip'); if (cls) p.classList.add(...cls.split(' ')); return p; };
    const burst = () => { if (!alive()) return; const b = document.createElement('div'); b.className = 'bb-burst'; const cols = ['#FBBF24', '#34D399', '#60A5FA', '#F472B6', '#F87171', '#A78BFA'];
      b.innerHTML = Array.from({ length: 36 }, (_, i) => `<i style="background:${cols[i % 6]};--x:${Math.round(Math.cos(i) * (160 + (i * 13) % 220))}px;--y:${Math.round(Math.sin(i) * (140 + (i * 7) % 200))}px"></i>`).join(''); w.appendChild(b); setTimeout(() => b.remove(), 1600); };
    let finished = false;
    const finish = (how) => {
      if (finished) return; finished = true; gen++; clearInterval(tick); hush(); w.remove();
      try { o.onEnd && o.onEnd({ secs: Math.round((Date.now() - t0) / 1000), how }); } catch (e) { }
    };
    $('bbGo').onclick = () => finish('ready');
    // Dec 3 (Dylan: "give him the option to skip it if he wants"): he can skip, after one "are you sure?"
    $('bbSkip').onclick = () => { $('bbAsk').hidden = false; talk('Skip your brain break? A break helps your brain get ready. It is okay to skip if you feel ready now.'); };
    $('bbKeep').onclick = () => { $('bbAsk').hidden = true; talk('Great! Let’s keep going.'); };
    $('bbYes').onclick = () => finish('skipped');

    const counted = async (sec, fn) => { for (let s = sec; s > 0 && alive(); s--) { fn && fn(s); await wait(1000); } };
    const MOVE = {
      reach: async () => {
        const p = scene('', ''); set(moon ? 'Reach for the moon! 🌙' : 'Reach for the stars! ⭐', 'Stand up tall.');
        await talk(moon ? 'Stand up! Reach up high for the moon!' : 'Stand up! Reach up high for the stars!');
        for (let r = 0; r < 3 && alive(); r++) {
          p.classList.remove('down'); p.classList.add('up'); set('Reach up high! ⬆️', `${r + 1} of 3`); talk('Reach up high!'); await wait(3000);
          if (!alive()) return; p.classList.remove('up'); p.classList.add('down'); set('Now touch your toes! ⬇️', `${r + 1} of 3`); talk('Now touch your toes!'); await wait(3000);
        }
        if (alive()) p.classList.remove('down');
      },
      jump: async () => {
        scene('', ''); set('Jump 10 times! 🦘', 'Count with me.');
        box().innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;gap:16px;width:100%"><div class="bb-tf" id="bbTf">${'<span></span>'.repeat(10)}</div>${PIP}</div>`;
        const p = box().querySelector('.bb-pip'); p.style.width = 'min(150px,26vw)';
        await talk('Jump ten times! Count with me. Every jump fills the ten frame.');
        if (!alive()) return; p.classList.add('jump');
        for (let k = 1; k <= 10 && alive(); k++) { const c = $('bbTf').children[k - 1]; c.innerHTML = '<i></i>'; set(String(k), k === 10 ? 'You made a 10! 🎉' : 'Jump!'); talk(String(k), 1.05); await wait(1150); }
        if (!alive()) return; p.classList.remove('jump'); burst(); await talk('Ten jumps! You made a ten!'); await wait(800);
      },
      march: async () => {
        scene('march'); set(moon ? 'March like an astronaut! 👩‍🚀' : 'March in place! 🥁', moon ? 'Big, slow, bouncy moon steps.' : 'Knees up high!');
        await talk(moon ? 'March like an astronaut on the moon. Big, slow, bouncy steps!' : 'March in place. Knees up high!');
        await counted(12, s => set(moon ? 'March like an astronaut! 👩‍🚀' : 'March in place! 🥁', `${s}…`));
      },
      wiggle: async () => {
        const p = scene('wiggle'); set('Shake it out! 🙌', 'Shake your hands!'); await talk('Shake your hands!');
        await wait(3500); if (!alive()) return; set('Shake it out! 🦶', 'Shake your feet!'); await talk('Now shake your feet!');
        await wait(3500); if (!alive()) return; set('Wiggle all over! 🌀', ''); await talk('Wiggle all over!'); await wait(3500);
        if (alive()) { p.classList.remove('wiggle'); set('And stop. 😌', ''); await talk('And… stop.'); }
      },
      freeze: async () => {
        const p = scene('dance'); await talk('Dance, and when I say freeze, freeze like a statue!');
        for (let r = 0; r < 3 && alive(); r++) {
          p.classList.remove('freeze'); p.classList.add('dance'); set('Dance! 💃', `${r + 1} of 3`); await wait(3200 + r * 600);
          if (!alive()) return; p.classList.remove('dance'); p.classList.add('freeze'); set('FREEZE! 🧊', 'Don’t move…'); talk('Freeze!', 1); await wait(2400);
        }
        if (alive()) { p.classList.remove('freeze'); set('You can move again! 😄', ''); await talk('Great freezing!'); }
      },
      hop: async () => {
        scene('hop'); set('Hop like a bunny! 🐰', 'Little hops on the spot.'); await talk('Hop like a bunny. Little hops!');
        await counted(10, s => set('Hop like a bunny! 🐰', `${s}…`));
      }
    };

    (async () => {
      // 1. hooray
      scene('big jump'); burst();
      set(`You finished ${done.name}! ${done.icon || '🎉'}`, 'Time for a brain break.');
      await talk(`Brain break! You finished your ${done.name} work. Great job!`); await wait(1500); if (!alive()) return;
      box().querySelector('.bb-pip')?.classList.remove('jump');
      // 2. look back at what he did
      const titles = [...new Set((done.items || []).map(a => cleanTitle(a.title)).filter(Boolean))].slice(0, 5), words = wordsOf(done.items);
      set('Look what you did! ⭐', '');
      box().innerHTML = `<div class="bb-chips" id="bbChips"></div>`;
      const said = titles.length ? `You did ${titles.length === 1 ? titles[0] : titles.slice(0, -1).join(', ') + ', and ' + titles.at(-1)}.` : 'You did all of it!';
      talk(said);
      for (const t of titles) { if (!alive()) return; $('bbChips').insertAdjacentHTML('beforeend', `<span class="bb-chip"><b>✓</b> ${esc(t)}</span>`); await wait(900); }
      const cols = ['#FCA5A5', '#FDE68A', '#86EFAC', '#93C5FD', '#C4B5FD', '#F9A8D4', '#FDBA74'];
      words.forEach((wd, i) => setTimeout(() => { if (!alive()) return; const b = document.createElement('div'); b.className = 'bb-bal'; b.style.left = `${6 + (i * 13) % 82}%`; b.style.background = cols[i % cols.length]; b.textContent = wd; w.appendChild(b); setTimeout(() => b.remove(), 7200); }, i * 650));
      if (words.length) { set('Look what you did! ⭐', 'Your words are floating away! 🎈'); }
      await wait(Math.max(5000, 1200 + words.length * 650 + 2500)); if (!alive()) return;
      // 3. two moves
      for (const m of plan) { if (!alive()) return; await (MOVE[m] || MOVE.reach)(); await wait(600); }
      if (!alive()) return;
      // 4. balloon breaths (calm down before the next subject)
      box().innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;gap:30px"><div class="bb-balloon" id="bbBal"></div></div>`;
      set('Balloon breaths 🎈', 'Breathe in slowly… and out.'); await talk('Now let’s calm down. Balloon breaths.');
      for (let r = 0; r < 3 && alive(); r++) {
        $('bbBal').style.transform = 'scale(1)'; set('Breathe in… 🌬️', `${r + 1} of 3`); talk('Breathe in', 0.8); await wait(4200);
        if (!alive()) return; $('bbBal').style.transform = 'scale(.45)'; set('…and breathe out. 😮‍💨', `${r + 1} of 3`); talk('and breathe out', 0.8); await wait(4200);
      }
      if (!alive()) return;
      // 5. up next
      scene('');
      if (next) { box().innerHTML = `<div class="bb-next">${esc(next.icon || '➡️')} Up next: ${esc(next.name)}</div>`; set('Ready? 💪', 'Take your time and try your best!'); await talk(`Up next: ${next.say || next.name}. Take your time and try your best!`); }
      else { set('Ready? 💪', 'Take your time and try your best!'); await talk('Take your time and try your best!'); }
      if (!alive()) return;
      $('bbGo').hidden = false; clearInterval(tick); const b = $('bbBar'); if (b) b.style.width = '100%';
    })();
    return { close: () => finish('closed') };
  };
})();
