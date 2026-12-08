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
  /* Dec 4 (Dylan: "does it show him what to do if he doesn't know instead of just explaining it?"): a kid figure does each move on the
     screen, over and over, so he can copy it. Angles are screen degrees from straight down (90 = right, -90 = left, 180 = up);
     t = body lean from straight up; x/y move the whole body; L/R = the figure's left/right on screen. Side-view moves face right. */
  const ST = { x: 0, y: 0, t: 0, uL: -12, fL: -8, uR: 12, fR: 8, hL: -6, sL: -6, hR: 6, sR: 6 };
  const P_ = o => Object.assign({}, ST, o);
  const UP = { uL: -165, fL: -172, uR: 165, fR: 172 }, OUT = { uL: -90, fL: -90, uR: 90, fR: 90 }, WIDE = { hL: -22, sL: -22, hR: 22, sR: 22 };
  const CROUCH = { y: 30, hL: -62, sL: -8, hR: 62, sR: 8, uL: -40, fL: -10, uR: 40, fR: 10 };
  const PLANK = { y: 37, t: 62, hL: -62, sL: -62, hR: -62, sR: -62, uL: 0, fL: 0, uR: 0, fR: 0 };
  const MA = { y: -4, hL: 80, sL: 0, hR: 0, sR: 0, uL: -35, fL: -10, uR: 55, fR: 125 }, MB = { y: -4, hL: 0, sL: 0, hR: 80, sR: 0, uL: 55, fL: 125, uR: -35, fR: -10 };
  const FIG = {
    march: [[MA, 450], [MB, 450]], toetaps: [[{ hL: 28, sL: 28, hR: 0, sR: 0, uL: 30, fL: 30, uR: -20, fR: -20 }, 220], [{ hL: 0, sL: 0, hR: 28, sR: 28, uL: -20, fL: -20, uR: 30, fR: 30 }, 220]],
    knees: [[{ ...MA, hL: 95, sL: 5, y: -10 }, 240], [{ ...MB, hR: 95, sR: 5, y: -10 }, 240]],
    skip: [[{ ...MA, y: -18 }, 300], [ST, 150], [{ ...MB, y: -18 }, 300], [ST, 150]],
    circles: [[{ ...OUT, uL: -80, fL: -80, uR: 80, fR: 80 }, 250], [{ ...OUT, uL: -100, fL: -100, uR: 100, fR: 100 }, 250]],
    reachtoes: [[UP, 1600], [{ t: 115, uL: -44, fL: -44, uR: -40, fR: -40, hL: -2, sL: -2, hR: 2, sR: 2 }, 1600]],
    shake: [[{ uL: -40, fL: -70, uR: 40, fR: 70, hL: -12, sL: -2 }, 140], [{ uL: -25, fL: -10, uR: 25, fR: 10, hR: 12, sR: 2 }, 140]],
    sidebend: [[{ t: -22, uL: -150, fL: -120, uR: 175, fR: -150, x: 4 }, 1600], [{ t: 22, uL: -175, fL: 150, uR: 150, fR: 120, x: -4 }, 1600]],
    jacks: [[{ ...WIDE, uL: -140, fL: -155, uR: 140, fR: 155, hL: -26, sL: -26, hR: 26, sR: 26, y: -12 }, 330], [ST, 330]],
    squats: [[ST, 900], [{ ...CROUCH, uL: -88, fL: -88, uR: 88, fR: 88 }, 900]],
    frog: [[{ ...CROUCH, uL: -15, fL: -10, uR: 15, fR: 10, y: 34 }, 700], [{ ...UP, y: -40, hL: -10, sL: 5, hR: 10, sR: -5 }, 500], [ST, 300]],
    star: [[CROUCH, 600], [{ uL: -135, fL: -140, uR: 135, fR: 140, hL: -32, sL: -32, hR: 32, sR: 32, y: -40 }, 450], [ST, 300]],
    rocket: [[{ ...CROUCH, uL: -170, fL: -175, uR: 170, fR: 175 }, 900], [{ ...UP, y: -48 }, 400], [ST, 300]],
    bunny: [[{ uL: -150, fL: 175, uR: 150, fR: -175, y: 0 }, 220], [{ uL: -150, fL: 175, uR: 150, fR: -175, y: -22, hL: -2, sL: 10, hR: 2, sR: -10 }, 220]],
    skater: [[{ x: -34, t: -14, hL: -4, sL: -4, hR: -40, sR: -60, uL: -60, fL: -60, uR: 40, fR: 60, y: 6 }, 600], [{ x: 34, t: 14, hR: 4, sR: 4, hL: 40, sL: 60, uR: 60, fR: 60, uL: -40, fL: -60, y: 6 }, 600]],
    punch: [[{ ...WIDE, uL: -90, fL: -90, uR: 35, fR: 160 }, 300], [{ ...WIDE, uR: 90, fR: 90, uL: -35, fL: -160 }, 300]],
    robot: [[{ uL: -90, fL: 180, uR: 90, fR: 0 }, 500], [{ uL: -90, fL: 0, uR: 90, fR: 180 }, 500], [{ uL: -90, fL: 0, uR: 90, fR: 0, x: 8 }, 500]],
    swim: [[{ uL: -170, fL: -170, uR: 40, fR: 40 }, 400], [{ uL: -90, fL: -90, uR: 120, fR: 120 }, 400], [{ uL: -20, fL: -20, uR: 175, fR: 175 }, 400], [{ uL: -120, fL: -120, uR: 90, fR: 90 }, 400]],
    plank: [[PLANK, 2000], [{ ...PLANK, y: 36 }, 2000]],
    climbers: [[{ ...PLANK, hR: 75, sR: -30 }, 450], [{ ...PLANK, hL: 75, sL: -30 }, 450]],
    bear: [[{ y: 4, t: 125, hL: -12, sL: -12, hR: -30, sR: -30, uL: 45, fL: 45, uR: 60, fR: 60 }, 500], [{ y: 4, t: 125, hL: -30, sL: -30, hR: -12, sR: -12, uL: 60, fL: 60, uR: 45, fR: 45 }, 500]],
    airplane: [[{ t: 78, hL: 0, sL: 0, hR: -95, sR: -95, uL: -60, fL: -60, uR: -40, fR: -40, y: 0 }, 1600], [{ t: 72, hL: 0, sL: 0, hR: -88, sR: -88, uL: -70, fL: -70, uR: -50, fR: -50 }, 1600]],
    flamingo: [[{ ...OUT, hL: -70, sL: 15, hR: 2, sR: 2 }, 6500], [{ ...OUT, hR: 70, sR: -15, hL: -2, sL: -2 }, 6500]],
    freeze: [[{ t: 10, x: -6, uL: -130, fL: -160, uR: 40, fR: 110, hL: -14, sL: -4 }, 400], [{ t: -10, x: 6, uR: 130, fR: 160, uL: -40, fL: -110, hR: 14, sR: 4 }, 400], [{ t: 10, x: -6, uL: -130, fL: -160, uR: 40, fR: 110 }, 400], [{ uL: -60, fL: -150, uR: 150, fR: 100, hL: -30, sL: -10, freeze: 1 }, 1400]],
    tree: [[{ ...UP, hL: -75, sL: 25, hR: 2, sR: 2 }, 4000], [{ ...UP, uL: -170, uR: 170, hL: -75, sL: 25, hR: 2, sR: 2, x: 2 }, 4000]],
    butterfly: [[{ y: 62, hL: -82, sL: 50, hR: 82, sR: -50, uL: -25, fL: 20, uR: 25, fR: -20 }, 500], [{ y: 62, hL: -62, sL: 70, hR: 62, sR: -70, uL: -25, fL: 20, uR: 25, fR: -20 }, 500]],
    skyreach: [[UP, 4000], [ST, 4000]],
    turtle: [[{ y: 58, t: 78, hL: 70, sL: -90, hR: 70, sR: -90, uL: 40, fL: 85, uR: 42, fR: 87 }, 2500], [{ y: 58, t: 82, hL: 70, sL: -90, hR: 70, sR: -90, uL: 44, fL: 88, uR: 46, fR: 90 }, 2500]],
    balloon: [[{ uL: -20, fL: 60, uR: 20, fR: -60 }, 4000], [{ uL: -30, fL: 80, uR: 30, fR: -80 }, 4000]]
  };
  function kidFig() {
    const L = (id, w = 9) => `<line id="${id}" stroke="#F8FAFC" stroke-width="${w}" stroke-linecap="round"/>`;
    const html = `<div class="g-fig"><svg viewBox="-20 0 240 230" aria-hidden="true"><line x1="-20" y1="203" x2="220" y2="203" stroke="#4C3A77" stroke-width="4" stroke-linecap="round"/>
      ${L('kaL')}${L('kfL')}${L('khL', 10)}${L('ksL', 10)}${L('kt', 12)}${L('khR', 10)}${L('ksR', 10)}${L('kaR')}${L('kfR')}
      <circle id="kHead" r="17" fill="#FBBF24" stroke="#F8FAFC" stroke-width="4"/><circle id="kEyeL" r="2.6" fill="#17201A"/><circle id="kEyeR" r="2.6" fill="#17201A"/></svg><b>👀 Do it like me!</b></div>`;
    let raf = 0;
    const R = d => d * Math.PI / 180, dirDown = a => [Math.sin(R(a)), Math.cos(R(a))];
    const draw = (svg, p) => {
      const q = id => svg.querySelector('#' + id), seg = (id, a, b) => { const e = q(id); e.setAttribute('x1', a[0]); e.setAttribute('y1', a[1]); e.setAttribute('x2', b[0]); e.setAttribute('y2', b[1]); };
      const H = [100 + p.x, 133 + p.y], td = [Math.sin(R(p.t)), -Math.cos(R(p.t))], N = [H[0] + td[0] * 52, H[1] + td[1] * 52];
      const go = (o, a, len) => { const d = dirDown(a); return [o[0] + d[0] * len, o[1] + d[1] * len]; };
      seg('kt', H, N);
      const eL = go(N, p.uL, 30), eR = go(N, p.uR, 30); seg('kaL', N, eL); seg('kfL', eL, go(eL, p.fL, 28)); seg('kaR', N, eR); seg('kfR', eR, go(eR, p.fR, 28));
      const kL = go(H, p.hL, 35), kR = go(H, p.hR, 35); seg('khL', H, kL); seg('ksL', kL, go(kL, p.sL, 35)); seg('khR', H, kR); seg('ksR', kR, go(kR, p.sR, 35));
      const hc = [N[0] + td[0] * 21, N[1] + td[1] * 21], hd = q('kHead'); hd.setAttribute('cx', hc[0]); hd.setAttribute('cy', hc[1]);
      hd.setAttribute('fill', p.freeze > 0.5 ? '#93C5FD' : '#FBBF24');
      const side = Math.abs(p.t) > 40 || ['hL', 'hR'].some(k => Math.abs(p[k]) > 60 && Math.sign(p.hL) === Math.sign(p.hR));
      const ex = [[-6, -3], [6, -3]].map(([dx, dy]) => side ? [hc[0] + 7 + dx * 0.3, hc[1] + dy] : [hc[0] + dx, hc[1] + dy]);
      q('kEyeL').setAttribute('cx', ex[0][0]); q('kEyeL').setAttribute('cy', ex[0][1]); q('kEyeR').setAttribute('cx', ex[1][0]); q('kEyeR').setAttribute('cy', ex[1][1]);
    };
    const play = (svg, frames) => {
      cancelAnimationFrame(raf); if (!svg || !frames) return;
      const F = frames.map(([o, ms]) => [P_(o), ms]), tot = F.reduce((a, b) => a + b[1], 0), t0 = performance.now();
      const ease = x => x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
      const step = now => {
        let t = (now - t0) % tot, i = 0; while (t > F[i][1]) { t -= F[i][1]; i++; }
        const a = F[i][0], b = F[(i + 1) % F.length][0], hold = 0.45, x = Math.max(0, (t / F[i][1] - hold) / (1 - hold)), k = ease(x);
        const p = {}; for (const key in a) p[key] = a[key] + ((b[key] || 0) - a[key]) * k; draw(svg, p);
        if (document.body.contains(svg)) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    return { html, play, stop: () => cancelAnimationFrame(raf) };
  }
  const KID = kidFig();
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
    .g-fig { display:flex; flex-direction:column; align-items:center; gap:4px; } .g-fig svg { width:min(300px,40vw); height:auto; overflow:visible; } .g-fig b { font:600 clamp(16px,2.2vw,22px) Fredoka,sans-serif; color:#FBBF24; }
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
      if (S.m) {
        $('gName').textContent = `${S.m.emo} ${S.m.name}`; $('gTip').textContent = S.m.cue;
        $('gStage').innerHTML = (S.m.balloon ? '<div class="g-balloon" id="gBal"></div>' : '') + KID.html + ring(S.kind) + `<div class="g-pipmini">${PIPHTML()}</div>`; setPose(S.m);
        KID.play($('gStage').querySelector('.g-fig svg'), FIG[S.m.id]);
        talk(S.m.cue);
      } else {
        clearInterval(cycle); KID.stop();
        $('gName').textContent = S.water ? '💧 Water break!' : '😮‍💨 Rest'; $('gTip').textContent = S.water ? 'Get a drink of water and catch your breath.' : 'Shake out your arms and breathe.';
        $('gStage').innerHTML = (nx ? KID.html.replace('👀 Do it like me!', `Next up: ${esc(nx.m.name)} ${nx.m.emo}`) : '') + ring('rest');   // a preview of the next move while he rests
        if (nx) KID.play($('gStage').querySelector('.g-fig svg'), FIG[nx.m.id]);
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
  window.GYM_PLAN = plan; window.GYM_TEST = { FIG, KID, kidFig };   // for testing
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
