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

  /* the moves. Dec 17, 2026 revamp (Dylan: "one of the gym exercises being wrong… make them look realistic and doable"):
     a drawn kid (gymkid.js) does each move with correct form; steps = what to do, shown on screen; easy = an easier way for the hard ones;
     max = longest time for a hard move (plank etc.); reps = count each rep on screen; half = do one side, then "Switch!" for the other.
     Removed: "Toe taps" (unclear) and "Skipping in place" (not a real move). Added: Jog in place, Butt kicks, Superhero lunges, Crab walk.
     Cues kept word for word where they were already right, so the recorded voice still plays them. */
  const M = [
    // warm-up
    { id: 'march', k: 'warm', name: 'March in place', emo: '🥁', pose: 'march', cue: 'March in place. Lift those knees!', steps: ['Stand tall', 'Lift one knee, then the other', 'Swing your arms'] },
    { id: 'jog', k: 'warm', name: 'Jog in place', emo: '👟', pose: 'march', fast: true, cue: 'Jog in place. Light and easy!', steps: ['Run without moving forward', 'Land softly on your toes', 'Swing your arms'] },
    { id: 'circles', k: 'warm', name: 'Arm circles', emo: '🔄', pose: 'circles', cue: 'Arms out wide. Make little circles, then big circles!', steps: ['Arms straight out to the sides', 'Make little circles', 'Then make big circles'] },
    { id: 'reachtoes', k: 'warm', name: 'Reach up, touch your toes', emo: '🙆', pose: ['up', 'down'], beat: 2000, reps: true, cue: 'Reach up high, then touch your toes.', steps: ['Reach up high to the sky', 'Bend down and touch your toes', 'Bend your knees a little if you need to'] },
    { id: 'shake', k: 'warm', name: 'Shake it out', emo: '🙌', pose: 'wiggle', cue: 'Shake your hands, shake your feet, shake it all out!', steps: ['Shake your hands', 'Shake one foot, then the other', 'Wiggle everything!'] },
    { id: 'sidebend', k: 'warm', name: 'Side bends', emo: '🌈', pose: ['bendL', 'bendR'], beat: 2000, reps: true, cue: 'Hands up. Lean to one side like a rainbow, then the other side.', steps: ['Feet apart, arms up', 'Lean to one side like a rainbow', 'Come up, then lean to the other side'] },
    // moves
    { id: 'jacks', k: 'main', name: 'Jumping jacks', emo: '⭐', pose: ['jackOut', 'jackIn'], beat: 600, reps: true, cue: 'Jumping jacks! Arms up and feet out, then back in.', steps: ['Jump your feet out and arms up', 'Jump your feet in and arms down', 'Keep going!'], easy: 'Step one foot out at a time instead of jumping.' },
    { id: 'knees', k: 'main', name: 'High knees', emo: '🦵', pose: 'march', fast: true, cue: 'High knees! Bring your knees up high, fast!', steps: ['Run in place', 'Bring each knee up to your belly button', 'Pump your arms'], easy: 'Go slower, like a march.' },
    { id: 'buttkicks', k: 'main', name: 'Butt kicks', emo: '🍑', pose: 'march', fast: true, cue: 'Butt kicks! Run in place and kick your heels up to your bottom.', steps: ['Run in place', 'Kick each heel up behind you', 'Try to tap your bottom!'] },
    { id: 'squats', k: 'main', name: 'Squats', emo: '🪑', pose: ['down', ''], beat: 1500, reps: true, cue: 'Squats! Sit back like there’s a chair, then stand up tall.', steps: ['Feet apart, arms out in front', 'Sit back like there’s a chair', 'Stand up tall'], easy: 'Don’t go down as far.' },
    { id: 'lunges', k: 'main', name: 'Superhero lunges', emo: '🦸', pose: ['down', ''], beat: 1500, reps: true, cue: 'Superhero lunges! Take a big step, bend your knees, then step back.', steps: ['Hands on your hips', 'Take a big step and bend both knees', 'Step back, then switch legs'], easy: 'Take a smaller step and don’t go down as far.' },
    { id: 'frog', k: 'main', name: 'Frog jumps', emo: '🐸', pose: ['down', 'jump1'], beat: 1300, reps: true, cue: 'Frog jumps! Squat down low, then jump up high. Ribbit!', steps: ['Squat low, hands near the floor', 'Jump up high', 'Land softly with bent knees'], easy: 'Do a little hop instead of a big jump.' },
    { id: 'star', k: 'main', name: 'Star jumps', emo: '🌟', pose: ['down', 'jackOut'], beat: 1100, reps: true, cue: 'Star jumps! Crouch down, then jump up as big as a star!', steps: ['Crouch down', 'Jump up with arms and legs out wide', 'Land softly'], easy: 'Stand up on your toes as big as a star, no jump.' },
    { id: 'rocket', k: 'main', name: 'Rocket jumps', emo: '🚀', pose: ['down', 'down', 'jump1'], beat: 900, reps: true, cue: 'Rocket jumps! Crouch down, count, then blast off!', steps: ['Hands together over your head', 'Crouch down and count 3, 2, 1', 'Blast off! Jump up high'] },
    { id: 'bunny', k: 'main', name: 'Bunny hops', emo: '🐰', pose: 'hop', cue: 'Bunny hops! Little hops with your feet together.', steps: ['Hands up by your head like bunny ears', 'Keep your feet together', 'Little hops!'] },
    { id: 'skater', k: 'main', name: 'Skater hops', emo: '⛸️', pose: 'dance', cue: 'Skater hops! Hop side to side like an ice skater.', steps: ['Hop to the side onto one foot', 'Swing the other foot behind you', 'Hop back the other way'], easy: 'Step side to side instead of hopping.' },
    { id: 'punch', k: 'main', name: 'Super punches', emo: '🥊', pose: 'punch', cue: 'Super punches! Punch the air, left, right, left, right!', steps: ['One foot in front, knees soft', 'Fists up by your chin', 'Punch straight out: left, right!'] },
    { id: 'robot', k: 'main', name: 'Robot moves', emo: '🤖', pose: 'robot', cue: 'Robot moves! Stiff arms, beep boop!', steps: ['Bend your elbows like a robot', 'Move one arm up, one arm down', 'Stiff and jerky. Beep boop!'] },
    { id: 'swim', k: 'main', name: 'Swim strokes', emo: '🏊', pose: 'swim', cue: 'Swim! Big arm strokes like you’re in the pool.', steps: ['Lean forward a little', 'Reach one arm over and pull it back', 'Then the other arm'] },
    { id: 'plank', k: 'main', name: 'Plank hold', emo: '🧱', pose: 'plank', max: 20, cue: 'Plank! Hands on the floor, body straight like a board. Hold it!', steps: ['Hands on the floor under your shoulders', 'Legs straight back, up on your toes', 'Body straight like a board. Hold it!'], easy: 'Put your knees on the floor.' },
    { id: 'climbers', k: 'main', name: 'Mountain climbers', emo: '⛰️', pose: 'plank climb', max: 20, cue: 'Mountain climbers! Hands on the floor, run your knees in, slowly.', steps: ['Start in a plank', 'Bring one knee in to your chest', 'Switch knees, slowly'], easy: 'Step your knees in, one at a time, nice and slow.' },
    { id: 'bear', k: 'main', name: 'Bear walk', emo: '🐻', pose: 'bear', max: 25, cue: 'Bear walk! Hands and feet on the floor, walk like a bear. Grrr!', steps: ['Hands and feet on the floor', 'Knees off the floor, bottom down low', 'Walk a few steps forward, then back'], easy: 'Crawl on your hands and knees.' },
    { id: 'crab', k: 'main', name: 'Crab walk', emo: '🦀', pose: 'bear', max: 20, cue: 'Crab walk! Sit down, hands behind you, lift your bottom, and walk.', steps: ['Sit down, hands on the floor behind you', 'Lift your bottom up', 'Walk with your hands and feet'], easy: 'Just lift your bottom up and hold it.' },
    { id: 'airplane', k: 'main', name: 'Airplane balance', emo: '✈️', pose: 'airplane', half: true, cue: 'Airplane! Stand on one foot, lean forward, and stretch your other leg back. Arms back like wings!', steps: ['Stand on one foot', 'Lean forward and stretch the other leg back', 'Arms back like wings. Switch at halfway!'], easy: 'Keep your back toe on the floor.' },
    { id: 'flamingo', k: 'main', name: 'Flamingo balance', emo: '🦩', pose: ['flamingo', 'flamingo2'], beat: 7000, half: true, cue: 'Flamingo! Stand on one foot. Halfway through, switch feet.', steps: ['Arms out to the sides', 'Lift one knee up and stand on one foot', 'Switch feet at halfway'], easy: 'Touch a wall with one hand.' },
    { id: 'freeze', k: 'main', name: 'Freeze dance', emo: '🧊', pose: ['dance', 'dance', 'freeze'], beat: 1600, cue: 'Freeze dance! Dance, and freeze when I freeze!', steps: ['Dance any way you like', 'When the kid on the screen freezes, freeze!', 'Hold still like a statue'] },
    // cool-down
    { id: 'tree', k: 'cool', name: 'Tree pose', emo: '🌳', pose: 'flamingo up', half: true, cue: 'Tree pose. Stand on one foot and reach your branches up. Breathe.', steps: ['Stand on one foot', 'Put your other foot on your ankle or leg (not your knee)', 'Hands together, then reach up. Switch at halfway'], easy: 'Keep your toes on the floor.' },
    { id: 'butterfly', k: 'cool', name: 'Butterfly stretch', emo: '🦋', pose: 'tiny', cue: 'Sit down, put the bottoms of your feet together, and flap your knees like butterfly wings.', steps: ['Sit down tall', 'Put the bottoms of your feet together', 'Flap your knees like wings'] },
    { id: 'skyreach', k: 'cool', name: 'Slow sky reach', emo: '☁️', pose: ['up', ''], beat: 4000, cue: 'Reach up slowly and breathe in. Lower your arms and breathe out.', steps: ['Reach up slowly, breathe in', 'Lower your arms slowly, breathe out', 'Nice and slow'] },
    { id: 'turtle', k: 'cool', name: 'Turtle stretch', emo: '🐢', pose: 'tiny', cue: 'Curl up small like a turtle in its shell. Nice and still.', steps: ['Kneel down and sit on your heels', 'Fold forward, forehead to the floor', 'Arms stretched out in front. Rest'] },
    { id: 'balloon', k: 'cool', name: 'Balloon breaths', emo: '🎈', pose: '', balloon: true, cue: 'Balloon breaths. Breathe in slowly, and breathe out slowly.', steps: ['Sit with your legs crossed', 'Hands on your belly', 'Breathe in, belly gets big. Breathe out'] }
  ];
  const KID = window.GYMKID ? GYMKID.make() : null, KFIG = id => (window.GYMKID && GYMKID.FIG[id]) || { view: 'front', frames: [[{}, 1000]] };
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
    const main0 = pickN(M.filter(m => m.k === 'main'), n, H);
    // Dec 17: the hard ones (plank, bear walk…) never first and never back to back: easy, easy, hard, easy, easy, hard…
    const hard = main0.filter(m => m.max), easy = main0.filter(m => !m.max), main = [];
    while (hard.length || easy.length) { if (main.length % 3 === 2 && hard.length) main.push(hard.shift()); else if (easy.length) main.push(easy.shift()); else main.push(hard.shift()); }
    const steps = [...warm];
    main.forEach((m, i) => { steps.push({ m, s: m.max ? Math.min(work, m.max) : work, kind: 'main' }); if (water && i > 0 && i % Math.ceil(n / (water + 1)) === 0) steps.push({ water: true, s: 45 }); else if (i < n - 1) steps.push({ rest: true, s: rest }); });
    steps.push(...cool);
    let short = T - steps.reduce((x, y) => x + y.s, 0), i = 0;   // fill to exactly MIN minutes: a few extra seconds on each move
    const mv = steps.filter(x => x.kind === 'main' && !x.m.max); while (short > 0 && mv.length) { mv[i++ % mv.length].s++; short--; }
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
    .g-fig { display:flex; flex-direction:column; align-items:center; gap:4px; } .g-fig svg { width:min(430px,52vw,58vh); height:auto; overflow:visible; background:radial-gradient(ellipse at 50% 85%, #3A2766, rgba(0,0,0,0) 70%); border-radius:24px; }
    .g-col { display:flex; flex-direction:column; align-items:center; gap:14px; max-width:min(330px,38vw); }
    .g-how { background:rgba(255,255,255,.07); border:2px solid #4C3A77; border-radius:18px; padding:10px 16px; font:500 clamp(15px,1.9vw,20px)/1.35 Fredoka,sans-serif; color:#F1EAFF; }
    .g-how > b { color:#FBBF24; font-weight:700; } .g-how ol { margin:6px 0 0; padding-left:24px; } .g-how li { margin:3px 0; }
    .g-easy { margin-top:8px; color:#86EFAC; font-weight:600; } .g-side { margin-top:8px; color:#93C5FD; font-weight:700; }
    .g-reps { margin-top:8px; font:700 clamp(26px,3.6vw,38px) Fredoka,sans-serif; color:#FDE68A; text-align:center; } .g-reps.pop { animation:gPop .35s ease; } @keyframes gPop { 50% { transform:scale(1.25); } }
    @media (max-width:760px) { .g-how { display:none; } } .g-fig b { font:600 clamp(16px,2.2vw,22px) Fredoka,sans-serif; color:#FBBF24; }
    .g-pipmini .bb-pip { width:min(120px,16vw) !important; } .g-stage { position:relative; }
    @media (max-width:700px) { .g-pipmini { display:none; } }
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
    /* Dec 8, 2026 (Dylan: "i want it noted if he paused his timer and for how long"): every pause is kept (when, how long, which
       move) and saved with the result (extra.gym.pauses / pauseSecs); the Today page shows them. */
    const pauses = [], startedAt = Date.now(); let pauseAt = 0, pauseWhat = '';
    const pauseEnd = () => { if (!pauseAt) return; pauses.push({ at: pauseAt, secs: Math.round((Date.now() - pauseAt) / 1000), during: pauseWhat }); pauseAt = 0; };
    $('gPause').addEventListener('click', () => { if (!paused) { pauseAt = Date.now(); pauseWhat = ($('gName').textContent || '').replace(/^\S+\s/, ''); } else pauseEnd(); }, true);
    // Dec 8: a 📣 message from a grown-up (msg.js) pauses Gym Time while it's on screen (not counted as his pause)
    let held = false; window.addEventListener('study-hold', e => { const on = !!(e.detail && e.detail.on); if (on && !paused) { held = true; paused = true; } else if (!on && held) { held = false; paused = false; } });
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
      let reps = 0, half2 = false;
      const showFig = (m, label, second) => {   // the coach doing move m (second = the other side of a switch-sides move)
        const f = KFIG(m.id), fr = f.half ? f.half[second ? 1 : 0] : f.frames, svg = () => $('gStage').querySelector('.g-fig svg');
        return { html: KID.html(f.view, label), go: () => KID.play(svg(), fr, { onCycle: () => { if (paused || !m.reps || label !== '👀 Do it like me!') return; reps++; const r = $('gReps'); if (r) { r.textContent = '🔁 ' + reps; r.classList.remove('pop'); void r.offsetWidth; r.classList.add('pop'); } } }) };
      };
      if (S.m) {
        $('gName').textContent = `${S.m.emo} ${S.m.name}`; $('gTip').textContent = S.m.cue;
        const F = showFig(S.m, '👀 Do it like me!');
        const how = `<div class="g-how"><b>How to do it</b><ol>${(S.m.steps || []).map(x => `<li>${esc(x)}</li>`).join('')}</ol>${S.m.easy ? `<div class="g-easy">👍 Too hard? ${esc(S.m.easy)}</div>` : ''}${S.m.half ? '<div class="g-side" id="gSide">Side 1 of 2</div>' : ''}${S.m.reps ? '<div class="g-reps" id="gReps">🔁 0</div>' : ''}${S.m.max ? '<div class="g-side">Short one! Hold strong.</div>' : ''}</div>`;
        $('gStage').innerHTML = (S.m.balloon ? '<div class="g-balloon" id="gBal"></div>' : '') + F.html + `<div class="g-col">${ring(S.kind)}${how}</div><div class="g-pipmini">${PIPHTML()}</div>`; setPose(S.m);
        F.go();
        talk(S.m.cue);
      } else {
        clearInterval(cycle); KID.stop();
        $('gName').textContent = S.water ? '💧 Water break!' : '😮‍💨 Rest'; $('gTip').textContent = S.water ? 'Get a drink of water and catch your breath.' : 'Shake out your arms and breathe.';
        const F = nx ? showFig(nx.m, `Next up: ${esc(nx.m.name)} ${nx.m.emo}`) : null;
        $('gStage').innerHTML = (F ? F.html : '') + ring('rest');   // a preview of the next move while he rests
        if (F) F.go();
        talk(S.water ? `Water break! Next up: ${nx ? nx.m.name : 'the cool down'}.` : `Rest. Next up: ${nx ? nx.m.name : 'the cool down'}.`);
      }
      $('gNext').textContent = nx && S.m ? `Next: ${nx.m.name} ${nx.m.emo}` : '';
      let left = S.s;
      while (left > 0 && !ended) {
        $('gSec').textContent = left; const arc = $('gArc'); if (arc) arc.style.strokeDashoffset = String(326.7 * (1 - left / S.s));
        const tl = Math.max(0, total - elapsed); $('gLeft').textContent = `${Math.floor(tl / 60)}:${String(tl % 60).padStart(2, '0')} left`; $('gBar').style.width = Math.min(100, elapsed / total * 100) + '%';
        if (S.m && S.m.balloon) { const b = $('gBal'); if (b) { const ph = Math.floor((S.s - left) / 4) % 2; b.style.transform = ph ? 'scale(.45)' : 'scale(1)'; if ((S.s - left) % 4 === 0) talk(ph ? 'Breathe out' : 'Breathe in', 0.85); } }
        else if (left <= 3) talk(String(left), 1.1);
        else if (S.m && S.m.half && !half2 && left <= Math.ceil(S.s / 2)) { half2 = true; talk('Switch feet!'); const sd = $('gSide'); if (sd) sd.textContent = 'Side 2 of 2: switch!'; showFig(S.m, '👀 Do it like me!', true).go(); }
        else if (S.m && !S.m.half && left === Math.floor(S.s / 2) && S.s >= 20) talk(CHEER[Math.floor(Math.random() * CHEER.length)]);
        await wait(1000);
        while (paused && !ended) await wait(300);
        left--; elapsed++;
      }
      if (S.m && !ended) done.push(S.m.id);
    }
    clearInterval(cycle); KID.stop(); hush();
    try { localStorage.setItem('gym-hist', JSON.stringify([...hist(), ...done].slice(-80))); } catch (e) { }
    const secs = elapsed, names = [...new Set(done)].map(id => M.find(m => m.id === id).name);
    $('gBar').style.width = '100%'; $('gLeft').textContent = '0:00';
    $('gName').textContent = ended === 'early' ? '🏁 Gym Time ended' : '🏆 Great workout!'; $('gTip').textContent = ended === 'early' ? 'A grown-up ended it early.' : `You moved for ${MIN} minutes! Way to go!`;
    $('gStage').innerHTML = PIPHTML(); const p = pip(); if (p) p.className.baseVal = 'bb-pip jump';
    $('gNext').textContent = names.length ? `Today: ${names.join(', ')}` : '';
    if (window.STUDY_MUSIC && !STUDY_MUSIC.off()) STUDY_MUSIC.start('sunset'); talk(ended === 'early' ? 'Gym time is done.' : `Great workout! You moved for ${MIN} minutes!`);
    pauseEnd();
    if (!TRY && AID) save({ secs, names, early: ended === 'early', pauses, startedAt });
    $('gBtns').innerHTML = `<button type="button" class="g-go" id="gBack">✓ Back to my day</button>`;
    $('gBack').onclick = () => { try { STUDY_MUSIC.stop(); } catch (e) { } location.href = TRY && P.get('back') ? P.get('back') : 'spell.html'; };
  }
  const GYM_DUR = s => s >= 60 ? `${Math.floor(s / 60)} min${s % 60 ? ` ${s % 60} s` : ''}` : `${s} s`;
  function save({ secs, names, early, pauses = [], startedAt = 0 }) {
    const ps = pauses.reduce((a, p) => a + p.secs, 0), pLine = pauses.length ? ` · ⏸ paused ${pauses.length} time${pauses.length > 1 ? 's' : ''} (${GYM_DUR(ps)})` : ' · no pauses';
    const t = Date.now(), rec = { id: 'gym' + t.toString(36), aid: AID, tool: 'gym', title: `🏃 Gym Time · ${MIN} min`, t, items: [], of: 0, right: 0,
      partSum: [['Gym Time', `${early ? `Ended early after ${Math.round(secs / 60)} min` : `${MIN} minutes`}: ${names.join(', ')}${pLine}`]], extra: { gym: { min: MIN, secs, moves: names, early: !!early, pauses, pauseSecs: ps, startedAt } } };
    try { const L = JSON.parse(localStorage.getItem('sheet-log') || '[]'); L.push(rec); localStorage.setItem('sheet-log', JSON.stringify(L.slice(-200))); } catch (e) { }
    try {
      const sb = window.supabase && window.supabase.createClient && window.GYM_SB ? window.supabase.createClient(GYM_SB.url, GYM_SB.key, { auth: { storageKey: 'study-auth', persistSession: true, autoRefreshToken: true } }) : null;
      if (sb) sb.from('study_log').upsert({ key: `sheet:${rec.id}`, kind: 'sheet', t: new Date(t).toISOString(), data: rec }).then(r => { if (r.error) throw r.error; }).catch(() => { try { const q = JSON.parse(localStorage.getItem('study-cloud-queue') || '[]'); q.push({ op: 'log', args: { key: `sheet:${rec.id}`, kind: 'sheet', t, data: rec } }); localStorage.setItem('study-cloud-queue', JSON.stringify(q.slice(-200))); } catch (e) { } });
    } catch (e) { }
  }
  window.GYM_PLAN = plan; window.GYM_TEST = { M, KID };   // for testing
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
