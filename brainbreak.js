/* The Study: 🧠 Brain Break between subjects (Dec 3, 2026).
   Dylan: "a way to give him forced brain breaks between class assignments between subjects. Like between ELA -> Math -> Reading ->
   Sight words… Some fun little 1-2 minute animation to give him a break. Maybe incorporating his activities from the day…
   I don't want it after each assignment, I want it after each subject."
   spell.html (his start screen) decides when: the moment a subject (a step on his path) is all done and more work is still to come,
   it calls studyBrainBreak(). The order of his day doesn't change; the break just sits between the steps.
   About 1½ minutes: 🎉 hooray for the subject he just finished, a look back at what he did (his work's titles and words float by),
   two moves (reach for the moon, jump and count to 10 on a ten-frame, march like an astronaut, wiggle, dance-and-freeze), slow
   balloon breaths, then "Up next: …". "I'm ready!" shows at the end; ⏭ Skip my break (with one "are you sure?") lets him skip any time.
   Dec 8: interactive mini games (8) in about half the breaks (see GAMES).
   Dec 8: but not two in a row: after a skipped break the next one has no Skip button (o.noSkip, from spell.html study-bb-skipped).
   Dec 14: stops while a grown-up pause or a message is up (study-hold), picks up where it was.
   Not part of the 🧘 break cooldown. Saved as study_log kind 'help', what 'brainbreak' (the Today page shows it).
   Our own drawings and words. */
(function () {
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let gen = 0;
  /* Dec 14, 2026 (Dylan: "if I pause his screen for lunch or something and he's in a brain break it doesn't pause the brain break"):
     the break now stops while a grown-up pause (or a message) is up (window event 'study-hold' from msg.js). Its waits, game timers,
     time bar and animations stand still, nothing new is said, the music stops, and it picks up where it was ~2½ s after he's back
     (after "Welcome back!"). clock() is a time that doesn't move while paused, so game lengths and the saved secs leave the pause out. */
  let held = !!window.STUDY_PAUSED, heldAt = held ? Date.now() : 0, heldMs = 0, backAt = 0, musNow = null;
  const clock = () => Date.now() - heldMs - (held ? Date.now() - heldAt : 0);
  const wait = ms => new Promise(r => { let left = ms, last = Date.now(); const step = () => { const t = Date.now(); if (!held) left -= t - last; last = t; if (left <= 0) r(); else setTimeout(step, Math.min(left, 100)); }; setTimeout(step, Math.min(Math.max(ms, 0), 100)); });
  const later = (fn, ms) => { let on = true; wait(ms).then(() => { if (on) fn(); }); return () => { on = false; }; };   // a setTimeout that stops while paused
  const gate = async () => { while (held) await new Promise(r => setTimeout(r, 200)); const left = 2500 - (Date.now() - backAt); if (left > 0) await new Promise(r => setTimeout(r, left)); if (held) return gate(); };
  window.addEventListener('study-hold', e => {
    const on = !!(e.detail && e.detail.on), w = document.getElementById('bbWrap');
    if (on && !held) { held = true; heldAt = Date.now(); if (w) { w.classList.add('bb-held'); try { if (musNow && window.STUDY_MUSIC) STUDY_MUSIC.stop(); } catch (er) { } } }
    else if (!on && held) { held = false; heldMs += Date.now() - heldAt; backAt = Date.now(); if (w) { w.classList.remove('bb-held'); const m = musNow; setTimeout(() => { try { if (!held && m && musNow === m && document.getElementById('bbWrap') && window.STUDY_MUSIC) STUDY_MUSIC.start(m, { seed: Math.floor(Math.random() * 1e9) }); } catch (er) { } }, 2500); } }
  });

  async function talk(text, rate = 0.92) {
    await gate();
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
        <ellipse class="bb-footL" cx="68" cy="208" rx="16" ry="8" fill="#F97316" stroke="#17201A" stroke-width="4"/><ellipse class="bb-footR" cx="132" cy="208" rx="16" ry="8" fill="#F97316" stroke="#17201A" stroke-width="4"/></g>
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
    #bbWrap.bb-held, #bbWrap.bb-held * { animation-play-state:paused !important; }   /* Dec 14: everything stands still while he's paused */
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
    .bb-noskip { position:absolute; left:50%; transform:translateX(-50%); top:78px; max-width:90vw; text-align:center; font:600 15px Fredoka,sans-serif; color:#CBD5E1; background:rgba(15,23,42,.7); border:2px solid #475569; border-radius:12px; padding:8px 12px; }
    #bbSkip { position:absolute; right:14px; bottom:max(14px, env(safe-area-inset-bottom)); font:700 18px Fredoka,sans-serif; color:#E2E8F0; background:#1F2E4F; border:3px solid #475569; border-radius:14px; padding:10px 16px; cursor:pointer; }
    #bbAsk { position:absolute; inset:0; background:rgba(11,18,38,.82); display:grid; place-items:center; z-index:2; } #bbAsk[hidden] { display:none; }
    .bb-askbox { background:#F8FAFC; color:#17201A; border:5px solid #17201A; border-radius:22px; box-shadow:6px 6px 0 #FBBF24; padding:24px 26px; max-width:min(560px,90vw); display:flex; flex-direction:column; gap:12px; text-align:center; animation:bbIn .4s cubic-bezier(.3,1.6,.5,1) both; }
    .bb-askbox b { font:700 clamp(26px,4vw,34px) Fredoka,sans-serif; } .bb-askbox span { font:500 20px Fredoka,sans-serif; color:#475569; }
    .bb-askbox div { display:flex; gap:14px; justify-content:center; flex-wrap:wrap; } .bb-askbox button { font:700 22px Fredoka,sans-serif; padding:14px 20px; border-radius:16px; border:4px solid #17201A; box-shadow:4px 4px 0 #17201A; cursor:pointer; }
    #bbKeep { background:#34D399; } #bbYes { background:#E2E8F0; }
    .bb-emo { font-size:clamp(60px,10vw,100px); line-height:1; display:block; text-align:center; }
    .bb-pip .bb-legL, .bb-pip .bb-footL, .bb-pip .bb-legR, .bb-pip .bb-footR { transition:transform .5s ease; }
    .bb-pip.flamingo .bb-legL, .bb-pip.flamingo .bb-footL { transform:translate(10px,-34px); } .bb-pip.flamingo2 .bb-legR, .bb-pip.flamingo2 .bb-footR { transform:translate(-10px,-34px); }
    .bb-pip.flamingo .bb-armL, .bb-pip.flamingo2 .bb-armL { transform:rotate(-20deg); } .bb-pip.flamingo .bb-armR, .bb-pip.flamingo2 .bb-armR { transform:rotate(20deg); }
    .bb-pip.flamingo, .bb-pip.flamingo2 { animation:bbWob 2s ease-in-out infinite; } @keyframes bbWob { 50% { transform:rotate(3deg); } }
    .bb-pip.robot { animation:bbRobot 1s steps(2) infinite; } @keyframes bbRobot { 0% { transform:rotate(-6deg) translateX(-10px); } 100% { transform:rotate(6deg) translateX(10px); } }
    .bb-pip.robot .bb-armL { transform:rotate(-90deg); } .bb-pip.robot .bb-armR { animation:bbArmR 1s steps(2) infinite; }
    .bb-pip.swim .bb-armL { animation:bbSwimL 1.2s ease-in-out infinite; } .bb-pip.swim .bb-armR { animation:bbSwimR 1.2s .6s ease-in-out infinite; }
    @keyframes bbSwimL { 50% { transform:rotate(120deg); } } @keyframes bbSwimR { 50% { transform:rotate(-120deg); } }
    .bb-pip.tiny .bb-body { transform:scale(.55) translateY(60px); } .bb-pip.grow .bb-body { transform:scale(1.12); transition:transform 3.5s ease; }
    .bb-draw { width:min(300px,50vw); height:auto; } .bb-draw path { fill:none; stroke:#FDE68A; stroke-width:6; stroke-linecap:round; stroke-linejoin:round; stroke-dasharray:100; stroke-dashoffset:100; animation:bbDraw 4.5s ease-in-out forwards; }
    @keyframes bbDraw { to { stroke-dashoffset:0; } }
    .bb-two { display:flex; gap:40px; justify-content:center; align-items:center; } .bb-big-emo { font-size:clamp(90px,16vw,160px); line-height:1; display:inline-block; transition:transform 4s ease-in-out; }
    .bb-starb { width:min(300px,50vw); height:auto; overflow:visible; } #bbStD { transform:translate(8px,46px); }
    .bb-bub-area { position:relative; width:100%; height:100%; overflow:hidden; }
    .bb-bub { position:absolute; bottom:-90px; width:clamp(70px,10vw,96px); aspect-ratio:1; border-radius:50%; border:3px solid rgba(255,255,255,.8); background:radial-gradient(circle at 30% 30%, rgba(255,255,255,.9), rgba(147,197,253,.35) 40%, rgba(167,139,250,.25)); animation:bbBub linear forwards; cursor:pointer; touch-action:none; }
    .bb-bub.pop { animation:none; transform:scale(1.5); opacity:0; transition:all .25s; } @keyframes bbBub { to { transform:translateY(calc(-1 * (min(46vh,380px) + 120px))); } }
    .bb-guess { position:absolute; top:0; left:0; right:0; display:flex; gap:16px; justify-content:center; } .bb-guess button { font-size:54px; padding:8px 18px; border-radius:18px; border:4px solid #17201A; background:#F8FAFC; box-shadow:4px 4px 0 #17201A; cursor:pointer; }
    .bb-guess button.ok { background:#34D399; } .bb-guess button.no { opacity:.35; }
    .bb-mole, .bb-cup, .bb-cbal, .bb-card, .bb-pad { margin:0; } .bb-mole, .bb-cup, .bb-cbal { box-shadow:none; }
    .bb-holes { display:grid; grid-template-columns:repeat(3,clamp(96px,16vw,150px)); gap:clamp(14px,3vw,34px); margin:auto; }
    .bb-hole { position:relative; height:clamp(96px,15vw,140px); overflow:hidden; }
    .bb-hole::after { content:''; position:absolute; left:0; right:0; bottom:0; height:30%; border-radius:50%; background:#3B2416; border:4px solid #17201A; pointer-events:none; z-index:1; }
    .bb-mole { position:absolute; left:50%; bottom:12%; transform:translate(-50%,170%); font-size:clamp(56px,9vw,84px); line-height:1; background:none; border:0; padding:0; cursor:pointer; transition:transform .18s ease-out; touch-action:none; }
    .bb-mole.up { transform:translate(-50%,0); } .bb-mole.hit { transform:translate(-50%,10%) scale(1.15); }
    .bb-catch { position:relative; width:100%; height:100%; overflow:hidden; touch-action:none; border-radius:18px; background:rgba(255,255,255,.04); }
    .bb-basket { position:absolute; bottom:4px; transform:translateX(-50%); font-size:clamp(64px,10vw,90px); line-height:1; pointer-events:none; transition:left .06s linear; }
    .bb-fall { position:absolute; top:0; font-size:clamp(40px,6vw,54px); line-height:1; pointer-events:none; }
    .bb-plus { position:absolute; bottom:90px; transform:translateX(-50%); font:700 30px Fredoka,sans-serif; color:#FBBF24; animation:bbPlus .8s ease-out forwards; pointer-events:none; } @keyframes bbPlus { to { transform:translate(-50%,-50px); opacity:0; } }
    .bb-cards { display:grid; grid-template-columns:repeat(4,clamp(76px,13vw,120px)); gap:clamp(10px,2.2vw,20px); margin:auto; }
    .bb-card { aspect-ratio:.8; border-radius:16px; border:4px solid #17201A; background:#3C7DD9 repeating-linear-gradient(45deg,transparent 0 10px,rgba(255,255,255,.14) 10px 20px); box-shadow:4px 4px 0 #17201A; font-size:clamp(40px,6.5vw,60px); cursor:pointer; padding:0; transition:background .2s, transform .2s; }
    .bb-card span { opacity:0; transition:opacity .15s; } .bb-card.up { background:#F8FAFC; transform:scale(1.05); } .bb-card.up span { opacity:1; } .bb-card.ok { background:#BBF7D0; transform:none; }
    .bb-cbal { position:absolute; bottom:-110px; width:clamp(64px,9vw,90px); aspect-ratio:.82; border-radius:50% 50% 46% 46%; border:3px solid rgba(0,0,0,.3); animation:bbBub linear forwards; cursor:pointer; touch-action:none; padding:0; }
    .bb-cbal.pop { animation:none; transform:scale(1.5); opacity:0; transition:all .25s; } .bb-cbal.oops { animation-play-state:paused; outline:4px dashed #F8FAFC; }
    .bb-want { display:inline-block; padding:0 14px; border-radius:14px; border:4px solid #17201A; color:#17201A; }
    .bb-pads { display:grid; grid-template-columns:repeat(2,clamp(110px,17vw,160px)); gap:clamp(14px,2.6vw,24px); margin:auto; }
    .bb-pad { aspect-ratio:1; border-radius:28px; border:5px solid #17201A; box-shadow:5px 5px 0 #17201A; cursor:pointer; opacity:.45; transition:opacity .12s, transform .12s; font-size:clamp(40px,6vw,56px); touch-action:none; }
    .bb-pad.lit { opacity:1; transform:scale(1.07); filter:brightness(1.25) drop-shadow(0 0 18px #FDE68A); } .bb-pads.go .bb-pad { opacity:.8; }
    .bb-cups { position:relative; width:min(600px,90vw); height:100%; margin:auto; }
    .bb-cup { position:absolute; bottom:24px; transform:translateX(-50%); width:clamp(90px,15vw,140px); height:clamp(116px,19vw,170px); background:none; border:0; padding:0; cursor:pointer; transition:left .5s ease-in-out; }
    .bb-cupstar { position:absolute; left:50%; bottom:6px; transform:translateX(-50%); font-size:clamp(44px,7vw,64px); line-height:1; opacity:0; } .bb-cup.has .bb-cupstar { opacity:1; }
    .bb-cupc { position:absolute; inset:0; clip-path:polygon(14% 0,86% 0,100% 100%,0 100%); background:linear-gradient(to bottom,#B91C1C 0 8%,#EF4444 8% 66%,#FECACA 66% 76%,#EF4444 76%); transition:transform .35s ease; }
    .bb-cup.lift .bb-cupc { transform:translateY(-78%); }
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

  /* Dec 3, 2026 (Dylan: "different types of brain breaks… so it's fresh for him and something to look forward to"): every break picks
     2 moves, 1 calm-down and a look, choosing the ones he hasn't had for the longest (history in localStorage study-bb-hist, last 40),
     and about 1 break in 3 adds a little game as a treat. */
  const MOVES = ['reach', 'jump', 'march', 'wiggle', 'freeze', 'hop', 'flamingo', 'frog', 'rocket', 'robot', 'simon', 'mirror', 'swim', 'airdraw', 'shake5', 'tree'];
  const CALMS = ['balloon', 'flower', 'snake', 'star', 'turtle'];
  /* Dec 8 (Dylan: "For some of his brain breaks can we do some interactive mini games for him too"): 6 more games (8 in all), and about
     1 break in 2 now has one. A break with a game does 1 move instead of 2, so it stays about 1½–2 minutes. */
  const GAMES = ['bubbles', 'guess', 'mole', 'catch', 'memory', 'colorpop', 'lights', 'cups'];
  const GAME_SECS = { bubbles: 22, guess: 22, mole: 26, catch: 28, memory: 35, colorpop: 30, lights: 35, cups: 40 };
  const GAME_NAMES = { bubbles: 'Bubble pop', guess: 'Guess the animal', mole: 'Bonk the mole', catch: 'Catch the stars', memory: 'Match the pairs', colorpop: 'Color pop', lights: 'Follow the lights', cups: 'Find the star' };
  window.STUDY_BB_GAMES = GAMES.slice(); window.STUDY_BB_GAME_NAMES = GAME_NAMES;
  let AC = null;   // little sounds for taps (the iPad allows them after the "Let's go" tap)
  const beep = (f, ms = 220, vol = .16) => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
    const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + ms / 1000); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + ms / 1000 + .02); } catch (e) { } };
  const shuffle = a => a.map(x => [x, Math.random()]).sort((p, q) => p[1] - q[1]).map(x => x[0]);
  const THEMES = { space: ['#1E3A6E', '#0B1226'], ocean: ['#0E5A7A', '#062236'], jungle: ['#1F5F3A', '#0A2015'], sunset: ['#7C3A5E', '#1E1030'], snow: ['#3B5B85', '#141F33'] };
  const THEME_PROP = { ocean: '🐠', jungle: '🌴', sunset: '🌅', snow: '❄️' };
  function hist() { try { return JSON.parse(localStorage.getItem('study-bb-hist') || '[]'); } catch (e) { return []; } }
  function pick(pool, k, h, avoid = []) {   // least recently used first, random among ties
    const last = id => { const i = h.lastIndexOf(id); return i < 0 ? -1 : i; };
    return pool.filter(x => !avoid.includes(x)).map(x => [x, last(x), Math.random()]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).slice(0, k).map(x => x[0]);
  }

  window.STUDY_PIP = () => PIP; window.STUDY_BB_CSS = () => css();   // Dec 4: Gym Time (gym.js) uses Pip and these styles
  window.studyBrainBreak = function (o = {}) {
    css(); const my = ++gen; hush();
    const done = o.done || { name: 'your work', icon: '⭐', items: [] }, next = o.next || null, moon = !!o.moon, n = +o.n || 0;
    const H = hist();
    const game = o.game !== undefined ? o.game : (Math.random() < 0.5 ? pick(GAMES, 1, H)[0] : null);
    const plan = o.moves || pick(MOVES, game ? 1 : 2, H);
    const calm = o.calm || pick(CALMS, 1, H)[0];
    let gameNote = '';
    const theme = moon ? 'space' : (o.theme || pick(Object.keys(THEMES), 1, H)[0]);
    if (!o.preview) try { localStorage.setItem('study-bb-hist', JSON.stringify([...H, ...plan, calm, ...(game ? [game] : []), theme].slice(-40))); } catch (e) { }
    const letter = ((done.items || []).map(a => a && a.data && a.data.letter).find(Boolean) || '').toLowerCase();
    const total = 9 + 14 + plan.length * 18 + (game ? GAME_SECS[game] || 25 : 0) + 25 + 8;   // seconds, for the bar
    const w = document.createElement('div'); w.id = 'bbWrap'; w.setAttribute('role', 'dialog'); w.setAttribute('data-free', '');   // Dec 4: taps always work in a break (listen.js) w.setAttribute('aria-label', 'Brain break');
    w.innerHTML = `<div class="bb-top">🧠 Brain Break!</div><div class="bb-time"><i id="bbBar"></i></div>
      <div id="bbStage"><div id="bbSay"></div><div id="bbSub"></div><div id="bbBox" class="bb-scene"></div></div>
      <button type="button" id="bbGo" data-free hidden>I’m ready! →</button><button type="button" id="bbSkip" data-free>⏭ Skip my break</button>
      <div id="bbAsk" hidden><div class="bb-askbox"><b>Skip your brain break?</b><span>A break helps your brain get ready. It’s okay to skip if you feel ready now.</span><div><button type="button" id="bbKeep" data-free>🧠 Keep my break</button><button type="button" id="bbYes" data-free>⏭ Yes, skip it</button></div></div></div>`;
    document.querySelector('#bbWrap')?.remove();
    const TH = THEMES[theme] || THEMES.space; w.style.background = `radial-gradient(circle at 50% 30%, ${TH[0]}, ${TH[1]} 70%)`;
    document.body.appendChild(w);
    const t0 = clock(), tick = setInterval(() => { const b = $('bbBar'); if (!b || my !== gen) return clearInterval(tick); b.style.width = Math.min(100, (clock() - t0) / 10 / total) + '%'; }, 1000);
    const alive = () => my === gen && document.body.contains(w);
    const box = () => $('bbBox');
    const set = (big, sub = '') => { if (!alive()) return; $('bbSay').textContent = big; $('bbSub').textContent = sub; };
    const sky = () => `<div class="bb-stars">${Array.from({ length: 18 }, (_, i) => `<i style="left:${(i * 67 + i * i * 11) % 100}%;top:${(i * 29 + i * i * 7) % 70}%;animation-delay:${(i % 5) * .4}s"></i>`).join('')}</div>`;
    const scene = (cls, extra = '') => { if (!alive()) return null; box().innerHTML = sky() + (moon ? MOON : THEME_PROP[theme] ? `<span class="bb-moon bb-emo">${THEME_PROP[theme]}</span>` : STAR) + '<div class="bb-ground"></div>' + extra + PIP; const p = box().querySelector('.bb-pip'); if (cls) p.classList.add(...cls.split(' ')); return p; };
    const burst = () => { if (!alive()) return; const b = document.createElement('div'); b.className = 'bb-burst'; const cols = ['#FBBF24', '#34D399', '#60A5FA', '#F472B6', '#F87171', '#A78BFA'];
      b.innerHTML = Array.from({ length: 36 }, (_, i) => `<i style="background:${cols[i % 6]};--x:${Math.round(Math.cos(i) * (160 + (i * 13) % 220))}px;--y:${Math.round(Math.sin(i) * (140 + (i * 7) % 200))}px"></i>`).join(''); w.appendChild(b); setTimeout(() => b.remove(), 1600); };
    let finished = false;
    const finish = (how) => {
      if (finished) return; finished = true; gen++; clearInterval(tick); hush(); w.remove(); musNow = null; try { window.STUDY_MUSIC && STUDY_MUSIC.stop(); } catch (e) { }
      try { o.onEnd && o.onEnd({ secs: Math.round((clock() - t0) / 1000), how, ...(game ? { game, gameNote } : {}) }); } catch (e) { }
    };
    $('bbGo').onclick = () => finish('ready');
    // Dec 3 (Dylan: "give him the option to skip it if he wants"): he can skip, after one "are you sure?"
    // Dec 4 (Dylan: "the skip button… doesn't seem to work"): listen.js swallowed taps while the break was talking (it talks almost the
    // whole time). Skip, Keep, Yes and the go buttons are data-free now, so they always work.
    $('bbSkip').onclick = () => { $('bbAsk').hidden = false; talk('Skip your brain break? A break helps your brain get ready. It is okay to skip if you feel ready now.'); };
    $('bbKeep').onclick = () => { $('bbAsk').hidden = true; talk('Great! Let’s keep going.'); };
    $('bbYes').onclick = () => finish('skipped');
    // Dec 8 (Dylan: "if he skips one he can't skip the next one"): o.noSkip = he skipped the last break, so no Skip button this time
    if (o.noSkip) { $('bbSkip').hidden = true; $('bbSkip').onclick = null; const nb = document.createElement('div'); nb.className = 'bb-noskip'; nb.textContent = 'You skipped your last break, so this one can’t be skipped. 🧠'; w.appendChild(nb); }

    /* Dec 3 (Dylan: the countdown went "5 4 3 1"): a number said right after another could cut it off and the iPad dropped it. Each number
       now waits until it has been said (at most 1.6 s), then keeps the beat (at least ms between numbers). */
    const sayNum = async (n, ms) => { const t0 = clock(); await Promise.race([talk(String(n), 1), wait(1600)]); await wait(Math.max(150, ms - (clock() - t0))); };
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
        for (let k = 1; k <= 10 && alive(); k++) { const c = $('bbTf').children[k - 1]; c.innerHTML = '<i></i>'; set(String(k), k === 10 ? 'You made a 10! 🎉' : 'Jump!'); await sayNum(k, 1150); }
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
      flamingo: async () => {
        const p = scene('flamingo'); set('Stand like a flamingo! 🦩', 'One foot up. Can you balance?'); await talk('Stand on one foot like a flamingo!');
        await counted(8, s => set('Stand like a flamingo! 🦩', `${s}…`)); if (!alive()) return;
        p.classList.remove('flamingo'); p.classList.add('flamingo2'); set('Other foot! 🦩', ''); await talk('Now the other foot!');
        await counted(8, s => set('Other foot! 🦩', `${s}…`)); if (alive()) { p.classList.remove('flamingo2'); set('Great balancing! ⭐', ''); }
      },
      frog: async () => {
        const p = scene('down'); set('Frog jumps! 🐸', 'Squat down low…'); await talk('Frog jumps! Squat down low, then jump up high. Five times!');
        for (let k = 1; k <= 5 && alive(); k++) { p.classList.remove('down'); p.classList.add('jump'); set(`${k} 🐸`, 'Ribbit!'); await sayNum(k, 900); if (!alive()) return; p.classList.remove('jump'); p.classList.add('down'); await wait(700); }
        if (alive()) { p.classList.remove('down'); burst(); await talk('Ribbit! Great frog jumps!'); }
      },
      rocket: async () => {
        const p = scene('down'); set('Rocket launch! 🚀', 'Crouch down low like a rocket.'); await talk('Crouch down low like a rocket. Count down with me!');
        box().insertAdjacentHTML('afterbegin', '<div class="bb-count" id="bbCt" style="position:absolute;top:0;left:50%;transform:translateX(-50%)">10</div>');
        for (let k = 10; k >= 1 && alive(); k--) { $('bbCt').textContent = k; await sayNum(k, 850); }
        if (!alive()) return; $('bbCt').textContent = '🚀'; p.classList.remove('down'); p.classList.add('jump'); set('BLAST OFF! 🚀', 'Jump up high!'); burst(); await talk('Blast off! Jump up high!'); await wait(1500);
        if (alive()) p.classList.remove('jump');
      },
      robot: async () => {
        scene('robot'); set('Robot dance! 🤖', 'Stiff arms, beep boop!'); await talk('Robot dance! Move like a robot. Beep boop!');
        await counted(10, s => set('Robot dance! 🤖', s % 2 ? 'Beep!' : 'Boop!'));
      },
      simon: async () => {
        const p = scene(''); set('Simon says! 🗣️', 'Only move when Simon says!'); await talk('Let’s play Simon says. Only do it when Simon says!');
        const C = [['Simon says touch your nose 👃', 'Simon says touch your nose', 'up'], ['Simon says pat your head 🙌', 'Simon says pat your head', 'up'], ['Jump! 🦘', 'Jump!', ''], ['Simon says spin around slowly 🌀', 'Simon says spin around slowly', 'wiggle'], ['Simon says sit down… and stand up! 🪑', 'Simon says sit down, and stand up!', 'down']];
        for (const [t, sp, pose] of C) { if (!alive()) return; p.className.baseVal = 'bb-pip' + (pose ? ' ' + pose : ''); set(t, ''); await talk(sp); await wait(2600);
          if (!pose && alive()) { set('Oops! Simon didn’t say! 😄', 'Did you stay still?'); await talk('Oops! Simon didn’t say! Did you stay still?'); await wait(1200); } }
        if (alive()) p.className.baseVal = 'bb-pip';
      },
      mirror: async () => {
        const p = scene(''); set('Copy me! 🪞', 'Do what Pip does.'); await talk('Copy me! Do what I do.');
        for (const [pose, t] of [['up', 'Arms up high!'], ['down', 'Squat down low!'], ['freeze', 'Silly pose!'], ['wiggle', 'Wiggle!'], ['dance', 'Dance!']]) { if (!alive()) return; p.className.baseVal = 'bb-pip ' + pose; set(t + ' 🪞', ''); talk(t); await wait(3000); }
        if (alive()) p.className.baseVal = 'bb-pip';
      },
      swim: async () => {
        scene('swim'); set('Swim like a fish! 🐟', 'Big arm strokes!'); await talk('Swim like a fish! Big arm strokes!');
        await counted(10, s => set('Swim like a fish! 🐟', `${s}…`));
      },
      airdraw: async () => {
        const shapes = [['a big circle', 'M60 10 A50 50 0 1 1 59.9 10'], ['a big number 8', 'M60 60 C20 40 20 5 60 8 C100 5 100 40 60 60 C15 80 15 115 60 114 C105 115 105 80 60 60']];
        if (letter === 'z') shapes.push(['a big letter z', 'M20 20 H100 L20 100 H100']);
        set('Draw in the air! ✍️', 'Use your pointer finger.'); await talk('Draw in the air with your pointer finger. Follow the line!');
        for (const [name, d] of shapes) { if (!alive()) return;
          box().innerHTML = `<svg class="bb-draw" viewBox="0 0 120 124"><path d="${d}" pathLength="100"/></svg>`; set(`Draw ${name}! ✍️`, ''); talk(`Draw ${name}!`); await wait(5200); }
      },
      shake5: async () => {
        const p = scene('wiggle'); set('Shake down! 🖐️', ''); await talk('Shake down! Shake each part five times. Count down with me!');
        for (const part of ['right hand', 'left hand', 'right foot', 'left foot']) { if (!alive()) return;
          set(`Shake your ${part}!`, ''); await talk(`Shake your ${part}!`, 1); for (let k = 5; k >= 1 && alive(); k--) { set(`Shake your ${part}!`, String(k)); await sayNum(k, 560); } }
        if (alive()) { p.classList.remove('wiggle'); burst(); }
      },
      tree: async () => {
        const p = scene('tiny'); set('Grow like a tree! 🌱', 'Start as a tiny seed. Curl up small.'); await talk('Grow like a tree! Start as a tiny seed. Curl up small.'); await wait(1500);
        if (!alive()) return; p.classList.remove('tiny'); p.classList.add('grow', 'up'); set('Grow… grow… grow! 🌳', 'Stretch up slowly.'); await talk('Grow slowly. Up, up, up!', 0.85); await wait(3500);
        if (!alive()) return; p.classList.remove('grow', 'up'); p.classList.add('dance'); set('Sway in the wind! 🍃', ''); await talk('Now sway in the wind.'); await wait(5000);
        if (alive()) p.classList.remove('dance');
      },
      hop: async () => {
        scene('hop'); set('Hop like a bunny! 🐰', 'Little hops on the spot.'); await talk('Hop like a bunny. Little hops!');
        await counted(10, s => set('Hop like a bunny! 🐰', `${s}…`));
      }
    };

    const breathe = async (title, inT, outT, inSay, outSay, el, big, small) => {
      for (let r = 0; r < 3 && alive(); r++) {
        if (el) $(el).style.transform = big; set(inT, `${r + 1} of 3`); talk(inSay, 0.8); await wait(4200);
        if (!alive()) return; if (el) $(el).style.transform = small; set(outT, `${r + 1} of 3`); talk(outSay, 0.8); await wait(4200);
      }
    };
    const CALM = {
      balloon: async () => {
        box().innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;gap:30px"><div class="bb-balloon" id="bbBal"></div></div>`;
        set('Balloon breaths 🎈', 'Breathe in slowly… and out.'); await talk('Now let’s calm down. Balloon breaths.');
        await breathe('', 'Breathe in… 🌬️', '…and breathe out. 😮‍💨', 'Breathe in', 'and breathe out', 'bbBal', 'scale(1)', 'scale(.45)');
      },
      flower: async () => {
        box().innerHTML = `<div class="bb-two"><span class="bb-big-emo" id="bbFl">🌸</span><span class="bb-big-emo" id="bbCa">🕯️</span></div>`;
        set('Flower and candle 🌸🕯️', 'Smell the flower… blow out the candle.'); await talk('Let’s calm down. Smell the flower, and blow out the candle.');
        for (let r = 0; r < 3 && alive(); r++) {
          $('bbFl').style.transform = 'scale(1.3)'; $('bbCa').style.transform = 'scale(1)'; set('Smell the flower… 🌸', `${r + 1} of 3`); talk('Smell the flower', 0.8); await wait(4200);
          if (!alive()) return; $('bbFl').style.transform = 'scale(1)'; $('bbCa').style.transform = 'scale(.75)'; set('Blow out the candle… 🕯️', `${r + 1} of 3`); talk('Blow out the candle', 0.8); await wait(4200);
        }
      },
      snake: async () => {
        box().innerHTML = `<div class="bb-two"><span class="bb-big-emo" id="bbSn">🐍</span></div>`;
        set('Snake breaths 🐍', 'Breathe in… then hiss it out slowly: sssss'); await talk('Snake breaths. Breathe in, then hiss it out slowly. Ssssss.');
        await breathe('', 'Breathe in… 🌬️', 'Sssssss… 🐍', 'Breathe in', 'ssssss', 'bbSn', 'scale(1.25)', 'scale(.9) translateX(20px)');
      },
      star: async () => {
        box().innerHTML = `<svg class="bb-starb" viewBox="0 0 120 120"><path id="bbStP" d="M60 8 L74 44 L112 46 L82 70 L92 108 L60 86 L28 108 L38 70 L8 46 L46 44 Z" fill="none" stroke="#FDE68A" stroke-width="4" stroke-linejoin="round"/><circle id="bbStD" r="6" fill="#F472B6"/></svg>`;
        set('Star breathing ⭐', 'Breathe in going up, out going down.'); await talk('Star breathing. Follow the dot. Breathe in going up, and out going down.');
        const P = [[8, 46], [46, 44], [60, 8], [74, 44], [112, 46], [82, 70], [92, 108], [60, 86], [28, 108], [38, 70], [8, 46]], d = $('bbStD');
        for (let k = 1; k < P.length && alive(); k++) { const up = P[k][1] < P[k - 1][1]; d.style.transition = 'transform 2s ease-in-out'; d.style.transform = `translate(${P[k][0]}px,${P[k][1]}px)`; set(up ? 'Breathe in… ⬆️' : 'Breathe out… ⬇️', ''); if (k % 2) talk(up ? 'in' : 'out', 0.8); await wait(2000); }
      },
      turtle: async () => {
        const p = scene('tiny'); set('Turtle time 🐢', 'Curl up small in your shell.'); await talk('Turtle time. Curl up small in your shell, and be very still.');
        for (let r = 0; r < 2 && alive(); r++) {
          p.classList.add('tiny'); await counted(5, s => set('Hide in your shell… 🐢', `${s}…`)); if (!alive()) return;
          p.classList.remove('tiny'); set('Slowly peek out… 🐢', ''); await talk('Slowly peek out.', 0.8); await wait(3000);
        }
      }
    };
    const GAME = {
      bubbles: async () => {
        set('Bubble pop! 🫧', 'Tap the bubbles!'); await talk('Treat time! Pop as many bubbles as you can!');
        box().innerHTML = '<div class="bb-bub-area" id="bbBA"></div>'; let popped = 0;
        const A = $('bbBA'), add = () => { if (!alive()) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'bb-bub'; b.style.left = `${5 + Math.random() * 82}%`; b.style.animationDuration = `${4 + Math.random() * 3}s`;
          b.onpointerdown = e => { e.preventDefault(); popped++; set('Bubble pop! 🫧', `${popped} popped!`); b.classList.add('pop'); setTimeout(() => b.remove(), 250); }; A.appendChild(b); later(() => b.remove(), 7200); };
        for (let k = 0; k < 24 && alive(); k++) { add(); await wait(650); }
        await wait(1500); if (!alive()) return; gameNote = `popped ${popped} bubbles`; set(`You popped ${popped}! 🎉`, ''); burst(); await talk(`You popped ${popped} bubbles!`);
      },
      guess: async () => {
        set('Guess the animal! 🤔', 'Watch Pip, then tap the animal.'); await talk('Treat time! Guess the animal. Watch me, then tap the animal.');
        const R = [['hop', '🐸', 'a frog'], ['swim', '🐟', 'a fish'], ['wiggle', '🐦', 'a bird']].sort(() => Math.random() - .5).slice(0, 2);
        for (const [pose, emo, name] of R) { if (!alive()) return;
          const p = scene(pose); box().insertAdjacentHTML('beforeend', `<div class="bb-guess">${['🐸', '🐟', '🐦'].map(e => `<button type="button" data-e="${e}">${e}</button>`).join('')}</div>`);
          set('What animal am I? 🤔', ''); talk('What animal am I?');
          await new Promise(res => box().querySelectorAll('.bb-guess button').forEach(b => b.onclick = async () => { if (b.dataset.e === emo) { b.classList.add('ok'); set(`Yes! ${name}! ${emo}`, ''); burst(); await talk(`Yes! I'm ${name}!`); await wait(600); res(); } else { b.classList.add('no'); talk('Not that one. Try again!'); } }));
        }
        gameNote = 'guessed both animals';
      },
      /* ---- Dec 8: six more games ---- */
      // Bonk the mole: moles pop out of 6 holes for about 20 s; tap them before they hide (they get a little quicker as he goes)
      mole: async () => {
        set('Bonk the mole! 🐹', 'Tap the moles when they pop up!'); await talk('Treat time! Bonk the moles when they pop up!'); if (!alive()) return;
        box().innerHTML = `<div class="bb-holes">${'<div class="bb-hole"><button type="button" class="bb-mole">🐹</button></div>'.repeat(6)}</div>`;
        let hits = 0; const ms = [...box().querySelectorAll('.bb-mole')];
        ms.forEach(m => m.onpointerdown = e => { e.preventDefault(); if (!m.classList.contains('up') || m.classList.contains('hit')) return;
          hits++; beep(520 + hits * 20, 160); m.classList.add('hit'); m.textContent = '😵'; set('Bonk the mole! 🐹', `${hits} bonked!`);
          setTimeout(() => { m.classList.remove('up', 'hit'); m.textContent = '🐹'; }, 380); });
        const end = clock() + 20000; let lastI = -1;
        while (clock() < end && alive()) { let i; do { i = Math.floor(Math.random() * 6); } while (i === lastI); lastI = i;
          const m = ms[i]; m.classList.add('up'); await wait(Math.max(750, 1400 - hits * 45)); if (!m.classList.contains('hit')) m.classList.remove('up'); await wait(200 + Math.random() * 350); }
        if (!alive()) return; gameNote = `bonked ${hits} moles`; set(`You bonked ${hits}! 🎉`, ''); burst(); await talk(`You bonked ${hits} moles!`);
      },
      // Catch the stars: he slides the basket (finger or pencil) to catch stars falling for about 20 s
      catch: async () => {
        set('Catch the stars! ⭐', 'Slide the basket with your finger.'); await talk('Treat time! Slide the basket to catch the falling stars!'); if (!alive()) return;
        box().innerHTML = '<div class="bb-catch" id="bbCt2"><span class="bb-basket" id="bbBk">🧺</span></div>';
        const A = $('bbCt2'), bk = $('bbBk'); let x = .5, got = 0;
        const place = () => { bk.style.left = (x * 100) + '%'; }; place();
        const follow = e => { const r = A.getBoundingClientRect(); x = Math.min(.94, Math.max(.06, (e.clientX - r.left) / r.width)); place(); };
        A.onpointerdown = e => { e.preventDefault(); try { A.setPointerCapture(e.pointerId); } catch (er) { } follow(e); }; A.onpointermove = follow;
        const items = [], end = clock() + 20000; let last = performance.now(), spawn = 300;
        await new Promise(res => { const step = now => { if (!alive()) return res(); if (held) { last = now; return requestAnimationFrame(step); } const dt = Math.min(50, now - last); last = now; spawn -= dt;
          if (clock() < end && spawn <= 0) { spawn = 850 + Math.random() * 550; const s = document.createElement('span'); s.className = 'bb-fall'; const sx = .08 + Math.random() * .84;
            s.textContent = Math.random() < .2 ? '🌟' : '⭐'; s.style.left = sx * 100 + '%'; A.appendChild(s); items.push({ s, x: sx, y: -50, v: .11 + Math.random() * .05 + got * .004 }); }
          const h = A.clientHeight;
          for (let k = items.length - 1; k >= 0; k--) { const it = items[k]; it.y += it.v * dt; it.s.style.transform = `translate(-50%,${it.y}px)`;
            if (it.y > h - 135 && it.y < h - 40 && Math.abs(it.x - x) < .1) { got++; beep(660 + (got % 5) * 90, 180); it.s.remove(); items.splice(k, 1); set('Catch the stars! ⭐', `${got} caught!`);
              const p = document.createElement('span'); p.className = 'bb-plus'; p.textContent = '+1'; p.style.left = x * 100 + '%'; A.appendChild(p); setTimeout(() => p.remove(), 800); }
            else if (it.y > h) { it.s.remove(); items.splice(k, 1); } }
          if (clock() >= end && !items.length) return res(); requestAnimationFrame(step); }; requestAnimationFrame(step); });
        if (!alive()) return; gameNote = `caught ${got} stars`; set(`You caught ${got}! 🎉`, ''); burst(); await talk(`You caught ${got} stars!`);
      },
      // Match the pairs: 8 cards (4 pairs of animals), tap two at a time
      memory: async () => {
        set('Match the pairs! 🃏', 'Tap two cards to flip them.'); await talk('Treat time! Find the matching pairs. Tap two cards.'); if (!alive()) return;
        const E = shuffle(['🐶', '🐱', '🐸', '🦊', '🐼', '🐵', '🦁', '🐷', '🐰', '🐻']).slice(0, 4), deck = shuffle([...E, ...E]);
        box().innerHTML = `<div class="bb-cards">${deck.map(e => `<button type="button" class="bb-card"><span>${e}</span></button>`).join('')}</div>`;
        let open = [], matched = 0, tries = 0, busy = false;
        await new Promise(res => { const to = later(res, 60000);
          box().querySelectorAll('.bb-card').forEach(c => c.onclick = async () => { if (busy || !alive() || c.classList.contains('up')) return;
            c.classList.add('up'); beep(440, 90, .1); open.push(c); if (open.length < 2) return; tries++; busy = true; const [a, b] = open; open = [];
            if (a.textContent === b.textContent) { matched++; a.classList.add('ok'); b.classList.add('ok'); beep(784, 260); set('Match the pairs! 🃏', `${matched} of 4 pairs!`); busy = false;
              if (matched === 4) { to(); res(); } else talk('A match!'); }
            else { await wait(950); a.classList.remove('up'); b.classList.remove('up'); busy = false; } }); });
        if (!alive()) return; gameNote = matched === 4 ? `matched all 4 pairs in ${tries} tries` : `matched ${matched} of 4 pairs`;
        set(matched === 4 ? 'You matched them all! 🎉' : `You matched ${matched}! 🎉`, ''); burst(); await talk(matched === 4 ? 'You matched them all!' : `You matched ${matched} pairs!`);
      },
      // Color pop: balloons float up; pop only the color Pip says (it switches halfway, so he has to listen)
      colorpop: async () => {
        const C = shuffle([['red', '#EF4444'], ['blue', '#3B82F6'], ['yellow', '#FACC15'], ['green', '#22C55E']]).slice(0, 3);
        let want = C[0], good = 0, oops = 0;
        const head = () => { $('bbSay').innerHTML = `Pop only <span class="bb-want" style="background:${want[1]}">${want[0]}</span>! 🎈`; };
        set('', 'Listen for the color.'); head(); await talk(`Treat time! Pop only the ${want[0]} balloons!`); if (!alive()) return;
        box().innerHTML = '<div class="bb-bub-area" id="bbCP"></div>'; const A = $('bbCP');
        const add = () => { if (!alive()) return; const c = Math.random() < .45 ? want : C[Math.floor(Math.random() * 3)]; const b = document.createElement('button'); b.type = 'button'; b.className = 'bb-cbal';
          b.style.left = `${5 + Math.random() * 82}%`; b.style.background = `radial-gradient(circle at 32% 28%, rgba(255,255,255,.7), ${c[1]} 45%)`; b.style.animationDuration = `${4.5 + Math.random() * 2.5}s`;
          b.onpointerdown = e => { e.preventDefault(); if (b.classList.contains('pop')) return;
            if (c[0] === want[0]) { good++; beep(600 + (good % 6) * 60, 140); b.classList.add('pop'); setTimeout(() => b.remove(), 250); $('bbSub').textContent = `${good} popped!`; }
            else { oops++; beep(200, 200, .12); b.classList.add('oops'); $('bbSub').textContent = `Oops, that one is ${c[0]}!`; setTimeout(() => b.classList.remove('oops'), 600); } };
          A.appendChild(b); later(() => b.remove(), 7200); };
        for (let k = 0; k < 13 && alive(); k++) { add(); await wait(650); }
        if (!alive()) return; want = C[1]; head(); $('bbSub').textContent = 'Switch!'; talk(`Switch! Now pop only the ${want[0]} balloons!`);
        for (let k = 0; k < 13 && alive(); k++) { add(); await wait(650); }
        await wait(1800); if (!alive()) return; gameNote = `popped ${good} right${oops ? `, ${oops} wrong color` : ''}`;
        set(`You popped ${good}! 🎉`, oops ? '' : 'Every one was the right color!'); burst(); await talk(`You popped ${good} balloons!`);
      },
      // Follow the lights: 4 colored pads light up in a pattern (2, then 3, 4, 5); he taps them back in the same order
      lights: async () => {
        set('Follow the lights! 💡', 'Watch, then tap the same ones.'); await talk('Treat time! Watch the lights, then tap them in the same order.'); if (!alive()) return;
        const P = [['#EF4444', 262], ['#3B82F6', 330], ['#FACC15', 392], ['#22C55E', 523]];
        box().innerHTML = `<div class="bb-pads" id="bbPd">${P.map(p => `<button type="button" class="bb-pad" style="background:${p[0]}"></button>`).join('')}</div>`;
        const pads = [...box().querySelectorAll('.bb-pad')], flash = k => { const p = pads[k]; p.classList.add('lit'); beep(P[k][1], 330, .2); setTimeout(() => p.classList.remove('lit'), 360); };
        let best = 0, misses = 0, len = 2;
        while (len <= 5 && misses < 2 && alive()) {
          const seq = Array.from({ length: len }, () => Math.floor(Math.random() * 4));
          $('bbPd').classList.remove('go'); set('Watch… 👀', `${len} lights`); await wait(800);
          for (const k of seq) { if (!alive()) return; flash(k); await wait(Math.max(480, 720 - len * 40)); }
          if (!alive()) return; $('bbPd').classList.add('go'); set('Your turn! 👆', `${len} lights`);
          const ok = await new Promise(res => { let i = 0; const to = later(() => res(false), 7000 + len * 2000);
            pads.forEach((p, k) => p.onpointerdown = e => { e.preventDefault(); flash(k); if (k === seq[i]) { i++; if (i === seq.length) { to(); res(true); } } else { to(); res(false); } }); });
          pads.forEach(p => p.onpointerdown = null); if (!alive()) return;
          if (ok) { best = len; len++; set('Yes! 🎉', ''); talk('Yes!'); await wait(1100); }
          else { misses++; set(misses < 2 ? 'Oops! Let’s try another one. 🙂' : 'Nice try! 🙂', ''); await talk(misses < 2 ? 'Oops! Let’s try another one.' : 'Nice try!'); }
        }
        if (!alive()) return; gameNote = best ? `remembered ${best} lights in a row` : 'tried the lights';
        set(best ? `You remembered ${best} in a row! 🎉` : 'Good trying! ⭐', ''); burst(); await talk(best ? `You remembered ${best} lights in a row!` : 'Good trying!');
      },
      // Find the star: a star hides under one of 3 cups, the cups mix up, he taps the cup (3 rounds, faster each time)
      cups: async () => {
        set('Find the star! ⭐', 'Watch the cups!'); await talk('Treat time! Watch the star hide under a cup, then find it!'); if (!alive()) return;
        box().innerHTML = `<div class="bb-cups">${[0, 1, 2].map(() => '<button type="button" class="bb-cup"><span class="bb-cupstar">⭐</span><span class="bb-cupc"></span></button>').join('')}</div>`;
        const cups = [...box().querySelectorAll('.bb-cup')], slot = [0, 1, 2], pos = () => cups.forEach((c, i) => { c.style.left = `${16.66 + slot[i] * 33.33}%`; }); pos();
        let found = 0;
        for (let r = 0; r < 3 && alive(); r++) {
          const star = Math.floor(Math.random() * 3); cups.forEach((c, i) => c.classList.toggle('has', i === star));
          cups[star].classList.add('lift'); set('The star is here! ⭐', `Round ${r + 1} of 3`); await wait(1700); if (!alive()) return; cups[star].classList.remove('lift'); await wait(600);
          const sp = [650, 480, 360][r], swaps = 3 + r * 2; cups.forEach(c => { c.style.transitionDuration = sp + 'ms'; }); set('Watch… 👀', `Round ${r + 1} of 3`);
          for (let s = 0; s < swaps && alive(); s++) { const a = Math.floor(Math.random() * 3), b = (a + 1 + Math.floor(Math.random() * 2)) % 3, ia = slot.indexOf(a), ib = slot.indexOf(b); slot[ia] = b; slot[ib] = a; pos(); beep(300 + s * 20, 80, .06); await wait(sp + 90); }
          if (!alive()) return; set('Where is the star? 🤔', 'Tap a cup!'); talk('Where is the star?');
          const got = await new Promise(res => { const to = later(() => res(-1), 15000); cups.forEach((c, i) => c.onclick = () => { to(); res(i); }); });
          cups.forEach(c => { c.onclick = null; }); if (!alive()) return;
          cups[star].classList.add('lift'); if (got >= 0) cups[got].classList.add('lift');
          if (got === star) { found++; beep(784, 260); set('You found it! ⭐', `Round ${r + 1} of 3`); burst(); await talk('You found it!'); } else { set('There it is! ⭐', `Round ${r + 1} of 3`); await talk('There it is!'); }
          await wait(1000); cups.forEach(c => c.classList.remove('lift')); await wait(500);
        }
        if (!alive()) return; gameNote = `found the star ${found} of 3 times`; set(`You found it ${found} of 3 times! 🎉`, ''); burst(); await talk(`You found the star ${found} times!`);
      }
    };
    /* Dec 4 (Dylan: music that goes with the theme): music.js plays a tune in the break's look (calm music for the calm-down). It starts
       with a tap on "▶ Let's go!", because iPads only allow sound after a tap (the recorded voice needs it too). */
    const mus = st => { try { if (window.STUDY_MUSIC && !STUDY_MUSIC.off()) { musNow = st; if (!held) STUDY_MUSIC.start(st, { seed: Math.floor(Math.random() * 1e9) }); } } catch (e) { } };
    (async () => {
      box().innerHTML = PIP; box().querySelector('.bb-pip').classList.add('jump'); set('🧠 Brain break time!', `You finished ${done.name}! ${done.icon || '🎉'}`);
      $('bbGo').textContent = '▶ Let’s go!'; $('bbGo').hidden = false; talk(`Brain break time! You finished ${done.name}! Tap let's go!`);
      await new Promise(r => { $('bbGo').onclick = r; }); $('bbGo').hidden = true; $('bbGo').textContent = 'I’m ready! →'; $('bbGo').onclick = () => finish('ready');
      if (!alive()) return; hush(); mus(theme);
      if (o.gameOnly && game) { scene(''); await (GAME[game] || GAME.bubbles)(); if (!alive()) return; $('bbGo').hidden = false; clearInterval(tick); const gb = $('bbBar'); if (gb) gb.style.width = '100%'; return; }   // brainbreak.html: try one game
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
      words.forEach((wd, i) => later(() => { if (!alive()) return; const b = document.createElement('div'); b.className = 'bb-bal'; b.style.left = `${6 + (i * 13) % 82}%`; b.style.background = cols[i % cols.length]; b.textContent = wd; w.appendChild(b); later(() => b.remove(), 7200); }, i * 650));
      if (words.length) { set('Look what you did! ⭐', 'Your words are floating away! 🎈'); }
      await wait(Math.max(5000, 1200 + words.length * 650 + 2500)); if (!alive()) return;
      // 3. two moves
      for (const m of plan) { if (!alive()) return; await (MOVE[m] || MOVE.reach)(); await wait(600); }
      if (!alive()) return;
      // 3b. sometimes a little game (a treat)
      if (game && alive()) { await (GAME[game] || GAME.bubbles)(); await wait(500); }
      if (!alive()) return;
      // 4. calm down before the next subject
      mus('calm'); await (CALM[calm] || CALM.balloon)();
      if (!alive()) return;
      // 5. up next
      mus(theme); scene('');
      if (next) { box().innerHTML = `<div class="bb-next">${esc(next.icon || '➡️')} Up next: ${esc(next.name)}</div>`; set('Ready? 💪', 'Take your time and try your best!'); await talk(`Up next: ${next.say || next.name}. Take your time and try your best!`); }
      else { set('Ready? 💪', 'Take your time and try your best!'); await talk('Take your time and try your best!'); }
      if (!alive()) return;
      $('bbGo').hidden = false; clearInterval(tick); const b = $('bbBar'); if (b) b.style.width = '100%';
    })();
    return { close: () => finish('closed') };
  };
})();
