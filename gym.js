/* The Study: 🏃 Gym Time (Dec 4, 2026).
   Dylan: "I currently make him watch a youtube video to do some basic exercises for a 7 year old so he can have gym time. Can you make
   something for that that can be 5 min, 10min, 15min, and 30min options that I can pick for him. Giving animations (with music playing)
   to do 7 year old friendly exercises (don't want it to be the same every day)".
   gym.html?min=10&aid=gym-YYYY-MM-DD (&try=1 = nothing saved). Pip (the brain break buddy) shows each move; music.js plays the gym tune
   (a calm one for the cool-down); the recorded voice says each move, "3, 2, 1" and cheers. Warm-up → moves with short rests (a water
   break every 10 minutes on long days) → cool-down. Moves he hasn't had for the longest come first (localStorage gym-hist), so every
   day is different. When it's done it saves a result like a worksheet (sheet-log + Study database), so his day ticks it off. */
(function () {
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const P = new URLSearchParams(location.search), MIN = [5, 10, 15, 30].includes(+P.get('min')) ? +P.get('min') : 10, AID = P.get('aid') || '', TRY = P.get('try') === '1';
  const talk = (t, rate = 0.95) => new Promise(res => { try { if (!('speechSynthesis' in window)) return res(); const u = new SpeechSynthesisUtterance(t); u.rate = rate; u.lang = 'en-US'; u.onend = u.onerror = () => res(); speechSynthesis.speak(u); setTimeout(res, 6000); } catch (e) { res(); } });
  const hush = () => { try { speechSynthesis.cancel(); } catch (e) { } };

  /* the moves: pose = Pip's look (a class, or a list it switches between every `beat` ms) */
  const M = [
    // warm-up
    { id: 'march', k: 'warm', name: 'March in place', emo: '🥁', pose: 'march', cue: 'March in place. Lift those knees!' },
    { id: 'circles', k: 'warm', name: 'Arm circles', emo: '🔄', pose: 'circles', cue: 'Arms out wide. Make little circles, then big circles!' },
    { id: 'reachtoes', k: 'warm', name: 'Reach up, touch your toes', emo: '🙆', pose: ['up', 'down'], beat: 2000, cue: 'Reach up high, then touch your toes.' },
    { id: 'shake', k: 'warm', name: 'Shake it out', emo: '🙌', pose: 'wiggle', cue: 'Shake your hands, shake your feet, shake it all out!' },
    { id: 'sidebend', k: 'warm', name: 'Side bends', emo: '🌈', pose: ['bendL', 'bendR'], beat: 2000, cue: 'Hands up. Lean to one side like a rainbow, then the other side.' },
    { id: 'toetaps', k: 'warm', name: 'Toe taps', emo: '👣', pose: 'march', fast: true, cue: 'Tap your toes fast, like you’re running in place!' },
    // moves
    { id: 'jacks', k: 'main', name: 'Jumping jacks', emo: '⭐', pose: ['jackOut', 'jackIn'], beat: 600, cue: 'Jumping jacks! Arms up and feet out, then back in.' },
    { id: 'knees', k: 'main', name: 'High knees', emo: '🦵', pose: 'march', fast: true, cue: 'High knees! Bring your knees up high, fast!' },
    { id: 'squats', k: 'main', name: 'Squats', emo: '🪑', pose: ['down', ''], beat: 1500, cue: 'Squats! Sit back like there’s a chair, then stand up tall.' },
    { id: 'frog', k: 'main', name: 'Frog jumps', emo: '🐸', pose: ['down', 'jump1'], beat: 1300, cue: 'Frog jumps! Squat down low, then jump up high. Ribbit!' },
    { id: 'star', k: 'main', name: 'Star jumps', emo: '🌟', pose: ['down', 'jackOut'], beat: 1100, cue: 'Star jumps! Crouch down, then jump up as big as a star!' },
    { id: 'bunny', k: 'main', name: 'Bunny hops', emo: '🐰', pose: 'hop', cue: 'Bunny hops! Little hops with your feet together.' },
    { id: 'skater', k: 'main', name: 'Skater hops', emo: '⛸️', pose: 'dance', cue: 'Skater hops! Hop side to side like an ice skater.' },
    { id: 'punch', k: 'main', name: 'Super punches', emo: '🥊', pose: 'punch', cue: 'Super punches! Punch the air, left, right, left, right!' },
    { id: 'robot', k: 'main', name: 'Robot moves', emo: '🤖', pose: 'robot', cue: 'Robot moves! Stiff arms, beep boop!' },
    { id: 'swim', k: 'main', name: 'Swim strokes', emo: '🏊', pose: 'swim', cue: 'Swim! Big arm strokes like you’re in the pool.' },
    { id: 'plank', k: 'main', name: 'Plank hold', emo: '🧱', pose: 'plank', cue: 'Plank! Hands on the floor, body straight like a board. Hold it!' },
    { id: 'climbers', k: 'main', name: 'Mountain climbers', emo: '⛰️', pose: 'plank climb', cue: 'Mountain climbers! Hands on the floor, run your knees in, slowly.' },
    { id: 'bear', k: 'main', name: 'Bear walk', emo: '🐻', pose: 'bear', cue: 'Bear walk! Hands and feet on the floor, walk like a bear. Grrr!' },
    { id: 'airplane', k: 'main', name: 'Airplane balance', emo: '✈️', pose: 'airplane', cue: 'Airplane! Arms out wide, stand on one foot, lean forward and fly!' },
    { id: 'flamingo', k: 'main', name: 'Flamingo balance', emo: '🦩', pose: ['flamingo', 'flamingo2'], beat: 7000, cue: 'Flamingo! Stand on one foot. Halfway through, switch feet.' },
    { id: 'freeze', k: 'main', name: 'Freeze dance', emo: '🧊', pose: ['dance', 'dance', 'freeze'], beat: 1600, cue: 'Freeze dance! Dance, and freeze when Pip freezes!' },
    { id: 'rocket', k: 'main', name: 'Rocket jumps', emo: '🚀', pose: ['down', 'down', 'jump1'], beat: 900, cue: 'Rocket jumps! Crouch down, count, then blast off!' },
    { id: 'skip', k: 'main', name: 'Skipping in place', emo: '🎈', pose: 'hop', fast: true, cue: 'Skip in place! Hop, hop, switch feet!' },
    // cool-down
    { id: 'tree', k: 'cool', name: 'Tree pose', emo: '🌳', pose: 'flamingo up', cue: 'Tree pose. Stand on one foot and reach your branches up. Breathe.' },
    { id: 'butterfly', k: 'cool', name: 'Butterfly stretch', emo: '🦋', pose: 'tiny', cue: 'Sit down, put the bottoms of your feet together, and flap your knees like butterfly wings.' },
    { id: 'skyreach', k: 'cool', name: 'Slow sky reach', emo: '☁️', pose: ['up', ''], beat: 4000, cue: 'Reach up slowly and breathe in. Lower your arms and breathe out.' },
    { id: 'turtle', k: 'cool', name: 'Turtle stretch', emo: '🐢', pose: 'tiny', cue: 'Curl up small like a turtle in its shell. Nice and still.' },
    { id: 'balloon', k: 'cool', name: 'Balloon breaths', emo: '🎈', pose: '', balloon: true, cue: 'Balloon breaths. Breathe in slowly, and breathe out slowly.' }
  ];
  const CHEER = ['Keep going!', 'You’ve got this!', 'Awesome!', 'Great job!', 'So strong!', 'Nice moves!'];

  function hist() { try { return JSON.parse(localStorage.getItem('gym-hist') || '[]'); } catch (e) { return []; } }
  function pickN(pool, n, H) {   // least recently used first; repeats only once everything has had a turn
    const out = []; let order = pool.map(x => [x, H.lastIndexOf(x.id), Math.random()]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(x => x[0]);
    while (out.length < n) { const x = order.shift(); out.push(x); order.push(x); }
    return out;
  }
  /* the plan: warm-up ~18%, cool-down ~15%, moves in between (work + rest), a water break every 10 minutes */
  function plan(min) {
    const T = min * 60, H = hist(), warmT = Math.round(T * 0.18), coolT = Math.round(T * 0.15);
    const work = min <= 5 ? 25 : 30, rest = min <= 5 ? 8 : 10, warmEach = min <= 5 ? 25 : 30, coolEach = min <= 5 ? 25 : 35;
    const warm = pickN(M.filter(m => m.k === 'warm'), Math.min(6, Math.max(2, Math.round(warmT / warmEach))), H).map(m => ({ m, s: warmEach, kind: 'warm' }));
    const cool = pickN(M.filter(m => m.k === 'cool'), Math.min(5, Math.max(2, Math.round(coolT / coolEach))), H).map(m => ({ m, s: coolEach, kind: 'cool' }));
    const water = min >= 15 ? Math.floor(min / 10) : 0, mainT = T - warm.length * warmEach - cool.length * coolEach - water * 45;
    const n = Math.max(3, Math.floor(mainT / (work + rest)));
    const main = pickN(M.filter(m => m.k === 'main'), n, H);
    const steps = [...warm];
    main.forEach((m, i) => { steps.push({ m, s: work, kind: 'main' }); if (water && i > 0 && i % Math.ceil(n / (water + 1)) === 0) steps.push({ water: true, s: 45 }); else if (i < n - 1) steps.push({ rest: true, s: rest }); });
    steps.push(...cool);
    let short = T - steps.reduce((x, y) => x + y.s, 0), i = 0;   // fill to exactly MIN minutes: a few extra seconds on each move
    const mv = steps.filter(x => x.kind === 'main'); while (short > 0 && mv.length) { mv[i++ % mv.length].s++; short--; }
    return steps;
  }
  function css() {
    if (window.STUDY_BB_CSS) STUDY_BB_CSS();
    const st = document.createElement('style'); st.textContent = `
    body { margin:0; background:radial-gradient(circle at 50% 30%, #3B1F5E, #120A24 70%); color:#F8FAFC; min-height:100vh; font-family:Fredoka,system-ui,sans-serif; overflow:hidden; }
    #gym { position:fixed; inset:0; display:flex; flex-direction:column; align-items:center; }
    .g-top { width:min(900px,94vw); margin-top:calc(58px + env(safe-area-inset-top)); display:flex; align-items:center; gap:12px; font:700 20px Fredoka,sans-serif; color:#FBBF24; }
    .g-top .g-bar { flex:1; height:12px; border-radius:99px; background:#2A1C46; overflow:hidden; } .g-top .g-bar i { display:block; height:100%; width:0; background:linear-gradient(90deg,#34D399,#FBBF24); transition:width 1s linear; }
    .g-top .g-left { font:600 16px Fredoka,sans-serif; color:#E9D5FF; min-width:90px; text-align:right; }
    #gName { font:700 clamp(30px,5.4vw,56px)/1.1 Fredoka,sans-serif; text-align:center; margin:14px 10px 0; text-shadow:0 3px 0 #120A24; }
    #gTip { font:500 clamp(17px,2.4vw,24px) Fredoka,sans-serif; color:#DDD6FE; text-align:center; min-height:1.3em; margin:4px 12px; max-width:860px; }
    .g-stage { flex:1; width:100%; display:flex; align-items:center; justify-content:center; gap:5vw; }
    .g-stage .bb-pip { width:min(250px,36vw); }
    .g-ring { position:relative; width:clamp(120px,18vw,180px); aspect-ratio:1; } .g-ring svg { width:100%; height:100%; transform:rotate(-90deg); }
    .g-ring circle { fill:none; stroke-width:12; } .g-ring .bg { stroke:#2A1C46; } .g-ring .fg { stroke:#34D399; stroke-linecap:round; transition:stroke-dashoffset 1s linear; }
    .g-ring b { position:absolute; inset:0; display:grid; place-items:center; font:700 clamp(40px,6vw,64px) Fredoka,sans-serif; }
    .g-ring.rest .fg { stroke:#60A5FA; } .g-ring.warm .fg { stroke:#FBBF24; } .g-ring.cool .fg { stroke:#A78BFA; }
    #gNext { font:600 clamp(16px,2.2vw,22px) Fredoka,sans-serif; color:#C4B5FD; margin-bottom:10px; min-height:1.3em; }
    .g-btns { display:flex; gap:12px; margin-bottom:max(16px, env(safe-area-inset-bottom)); }
    .g-btns button, .g-go { font:700 22px Fredoka,sans-serif; padding:14px 26px; border-radius:18px; border:4px solid #17201A; background:#F8FAFC; color:#17201A; box-shadow:4px 4px 0 #17201A; cursor:pointer; }
    .g-go { background:#34D399; font-size:clamp(26px,4vw,36px); padding:18px 42px; }
    .g-hold { position:fixed; right:10px; bottom:max(10px, env(safe-area-inset-bottom)); font:600 13px Fredoka,sans-serif; color:#A78BFA; background:transparent; border:2px solid #4C1D95; border-radius:10px; padding:6px 10px; }
    .g-hold.holding { background:#FBBF24; color:#17201A; }
    .g-emo { font-size:clamp(70px,11vw,120px); line-height:1; }
    /* extra Pip poses for the gym */
    .bb-pip.circles .bb-armL { animation:gCirL 1s linear infinite; } .bb-pip.circles .bb-armR { animation:gCirR 1s linear infinite; }
    @keyframes gCirL { from { transform:rotate(0); } to { transform:rotate(360deg); } } @keyframes gCirR { from { transform:rotate(0); } to { transform:rotate(-360deg); } }
    .bb-pip.bendL .bb-body { transform:rotate(-14deg); } .bb-pip.bendR .bb-body { transform:rotate(14deg); } .bb-pip.bendL .bb-armL, .bb-pip.bendL .bb-armR, .bb-pip.bendR .bb-armL, .bb-pip.bendR .bb-armR { transform:rotate(55deg); }
    .bb-pip.bendR .bb-armR, .bb-pip.bendL .bb-armR { transform:rotate(-55deg); }
    .bb-pip.jackOut .bb-armL { transform:rotate(70deg); } .bb-pip.jackOut .bb-armR { transform:rotate(-70deg); } .bb-pip.jackOut .bb-legL, .bb-pip.jackOut .bb-footL { transform:translateX(-16px); } .bb-pip.jackOut .bb-legR, .bb-pip.jackOut .bb-footR { transform:translateX(16px); } .bb-pip.jackOut { transform:translateY(-24px); }
    .bb-pip.jackIn .bb-armL { transform:rotate(-70deg); } .bb-pip.jackIn .bb-armR { transform:rotate(70deg); }
    .bb-pip.jump1 { transform:translateY(-70px); } .bb-pip { transition:transform .3s ease; }
    .bb-pip.punch .bb-armL { animation:gPunL .6s ease-in-out infinite; } .bb-pip.punch .bb-armR { animation:gPunR .6s .3s ease-in-out infinite; }
    @keyframes gPunL { 50% { transform:rotate(-40deg) translateX(-14px); } } @keyframes gPunR { 50% { transform:rotate(40deg) translateX(14px); } }
    .bb-pip.plank { transform:rotate(-80deg) translateX(-40px); } .bb-pip.climb .bb-legs { animation:gClimb .7s ease-in-out infinite; } @keyframes gClimb { 50% { transform:translateY(-14px); } }
    .bb-pip.bear { animation:gBear 1.2s ease-in-out infinite; } @keyframes gBear { 0%,100% { transform:rotate(-55deg) translateX(-20px); } 50% { transform:rotate(-55deg) translateX(20px); } }
    .bb-pip.airplane .bb-armL { transform:rotate(-20deg); } .bb-pip.airplane .bb-armR { transform:rotate(20deg); } .bb-pip.airplane { transform:rotate(-18deg); } .bb-pip.airplane .bb-legR, .bb-pip.airplane .bb-footR { transform:translate(-10px,-34px); }
    .bb-pip.march.fast { animation-duration:.6s; } .bb-pip.hop.fast { animation-duration:.6s; }
    .g-balloon { width:clamp(120px,20vw,200px); aspect-ratio:.85; border-radius:50% 50% 46% 46%; background:radial-gradient(circle at 35% 30%, #FCA5A5, #EF4444); border:5px solid #17201A; transform:scale(.45); transition:transform 4s ease-in-out; }
    `; document.head.appendChild(st);
  }
  const PIPHTML = () => (window.STUDY_PIP ? STUDY_PIP() : '<div class="g-emo">🏃</div>');

  async function run() {
    css();
    const steps = plan(MIN), total = steps.reduce((a, b) => a + b.s, 0);
    const root = document.createElement('div'); root.id = 'gym'; document.body.appendChild(root);
    root.innerHTML = `<div class="g-top">🏃 Gym Time <span class="g-bar"><i id="gBar"></i></span><span class="g-left" id="gLeft">${MIN}:00</span></div>
      <div id="gName">🏃 Gym Time!</div><div id="gTip">${MIN} minutes of moving. ${TRY ? '(Trying it out: nothing is saved.)' : 'Get ready to move!'}</div>
      <div class="g-stage" id="gStage">${PIPHTML()}</div><div id="gNext">First up: ${esc(steps[0].m.name)} ${steps[0].m.emo}</div>
      <div class="g-btns" id="gBtns"><button type="button" class="g-go" id="gGo">▶ Let’s go!</button></div>
      <button type="button" class="g-hold" id="gHold">🔒 Grown-up: end early (hold)</button>`;
    const pip = () => root.querySelector('.bb-pip');
    talk(`Gym time! ${MIN} minutes. Tap let's go!`);
    await new Promise(r => { $('gGo').onclick = r; });
    hush();
    let paused = false, ended = false, elapsed = 0, cycle = null;
    const done = [];
    $('gBtns').innerHTML = '<button type="button" id="gPause">⏸ Pause</button>';
    $('gPause').onclick = () => { paused = !paused; $('gPause').textContent = paused ? '▶ Keep going' : '⏸ Pause'; if (paused) { hush(); window.STUDY_MUSIC && STUDY_MUSIC.duck(true); $('gTip').textContent = 'Paused. Get a drink of water if you need one! 💧'; } else window.STUDY_MUSIC && STUDY_MUSIC.duck(false); };
    const hb = $('gHold'); hb.onpointerdown = e => { e.preventDefault(); hb.classList.add('holding'); hb._t = setTimeout(() => { ended = 'early'; }, 2000); };
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => hb.addEventListener(ev, () => { clearTimeout(hb._t); hb.classList.remove('holding'); }));
    const mus = st => { try { if (window.STUDY_MUSIC && !STUDY_MUSIC.off()) STUDY_MUSIC.start(st, { seed: Math.floor(Math.random() * 1e9) }); } catch (e) { } };
    const setPose = m => {
      clearInterval(cycle); const p = pip(); if (!p) return;
      const set = c => { p.className.baseVal = 'bb-pip' + (c ? ' ' + c : '') + (m.fast ? ' fast' : ''); };
      if (Array.isArray(m.pose)) { let i = 0; set(m.pose[0]); cycle = setInterval(() => { i = (i + 1) % m.pose.length; set(m.pose[i]); }, m.beat || 1000); } else set(m.pose || '');
    };
    const ring = (kind) => `<div class="g-ring ${kind}"><svg viewBox="0 0 120 120"><circle class="bg" cx="60" cy="60" r="52"/><circle class="fg" id="gArc" cx="60" cy="60" r="52" stroke-dasharray="326.7" stroke-dashoffset="0"/></svg><b id="gSec"></b></div>`;
    let music = '';
    for (let si = 0; si < steps.length && !ended; si++) {
      const S = steps[si], nx = steps.slice(si + 1).find(x => x.m);
      const want = S.kind === 'cool' ? 'calm' : 'gym'; if (want !== music) { music = want; mus(want); }
      if (S.m) {
        $('gName').textContent = `${S.m.emo} ${S.m.name}`; $('gTip').textContent = S.m.cue;
        $('gStage').innerHTML = S.m.balloon ? '<div class="g-balloon" id="gBal"></div>' + ring(S.kind) : PIPHTML() + ring(S.kind); setPose(S.m);
        talk(S.m.cue);
      } else {
        clearInterval(cycle);
        $('gName').textContent = S.water ? '💧 Water break!' : '😮‍💨 Rest'; $('gTip').textContent = S.water ? 'Get a drink of water and catch your breath.' : 'Shake out your arms and breathe.';
        $('gStage').innerHTML = (nx ? `<div style="text-align:center"><div class="g-emo">${nx.m.emo}</div><div style="font:600 18px Fredoka,sans-serif;color:#C4B5FD">Next up</div></div>` : '') + ring('rest');
        talk(S.water ? `Water break! Next up: ${nx ? nx.m.name : 'the cool down'}.` : `Rest. Next up: ${nx ? nx.m.name : 'the cool down'}.`);
      }
      $('gNext').textContent = nx && S.m ? `Next: ${nx.m.name} ${nx.m.emo}` : '';
      let left = S.s;
      while (left > 0 && !ended) {
        $('gSec').textContent = left; const arc = $('gArc'); if (arc) arc.style.strokeDashoffset = String(326.7 * (1 - left / S.s));
        const tl = Math.max(0, total - elapsed); $('gLeft').textContent = `${Math.floor(tl / 60)}:${String(tl % 60).padStart(2, '0')} left`; $('gBar').style.width = Math.min(100, elapsed / total * 100) + '%';
        if (S.m && S.m.balloon) { const b = $('gBal'); if (b) { const ph = Math.floor((S.s - left) / 4) % 2; b.style.transform = ph ? 'scale(.45)' : 'scale(1)'; if ((S.s - left) % 4 === 0) talk(ph ? 'Breathe out' : 'Breathe in', 0.85); } }
        else if (left <= 3) talk(String(left), 1.1);
        else if (S.m && left === Math.floor(S.s / 2) && S.s >= 20) talk(CHEER[Math.floor(Math.random() * CHEER.length)]);
        await wait(1000);
        while (paused && !ended) await wait(300);
        left--; elapsed++;
      }
      if (S.m && !ended) done.push(S.m.id);
    }
    clearInterval(cycle); hush();
    try { localStorage.setItem('gym-hist', JSON.stringify([...hist(), ...done].slice(-80))); } catch (e) { }
    const secs = elapsed, names = [...new Set(done)].map(id => M.find(m => m.id === id).name);
    $('gBar').style.width = '100%'; $('gLeft').textContent = '0:00';
    $('gName').textContent = ended === 'early' ? '🏁 Gym Time ended' : '🏆 Great workout!'; $('gTip').textContent = ended === 'early' ? 'A grown-up ended it early.' : `You moved for ${MIN} minutes! Way to go!`;
    $('gStage').innerHTML = PIPHTML(); const p = pip(); if (p) p.className.baseVal = 'bb-pip jump';
    $('gNext').textContent = names.length ? `Today: ${names.join(', ')}` : '';
    if (window.STUDY_MUSIC && !STUDY_MUSIC.off()) STUDY_MUSIC.start('sunset'); talk(ended === 'early' ? 'Gym time is done.' : `Great workout! You moved for ${MIN} minutes!`);
    if (!TRY && AID) save({ secs, names, early: ended === 'early' });
    $('gBtns').innerHTML = `<button type="button" class="g-go" id="gBack">✓ Back to my day</button>`;
    $('gBack').onclick = () => { try { STUDY_MUSIC.stop(); } catch (e) { } location.href = TRY && P.get('back') ? P.get('back') : 'spell.html'; };
  }
  function save({ secs, names, early }) {
    const t = Date.now(), rec = { id: 'gym' + t.toString(36), aid: AID, tool: 'gym', title: `🏃 Gym Time · ${MIN} min`, t, items: [], of: 0, right: 0,
      partSum: [['Gym Time', `${early ? `Ended early after ${Math.round(secs / 60)} min` : `${MIN} minutes`}: ${names.join(', ')}`]], extra: { gym: { min: MIN, secs, moves: names, early: !!early } } };
    try { const L = JSON.parse(localStorage.getItem('sheet-log') || '[]'); L.push(rec); localStorage.setItem('sheet-log', JSON.stringify(L.slice(-200))); } catch (e) { }
    try {
      const sb = window.supabase && window.supabase.createClient && window.GYM_SB ? window.supabase.createClient(GYM_SB.url, GYM_SB.key, { auth: { storageKey: 'study-auth', persistSession: true, autoRefreshToken: true } }) : null;
      if (sb) sb.from('study_log').upsert({ key: `sheet:${rec.id}`, kind: 'sheet', t: new Date(t).toISOString(), data: rec }).then(r => { if (r.error) throw r.error; }).catch(() => { try { const q = JSON.parse(localStorage.getItem('study-cloud-queue') || '[]'); q.push({ op: 'log', args: { key: `sheet:${rec.id}`, kind: 'sheet', t, data: rec } }); localStorage.setItem('study-cloud-queue', JSON.stringify(q.slice(-200))); } catch (e) { } });
    } catch (e) { }
  }
  window.GYM_PLAN = plan;   // for testing
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
