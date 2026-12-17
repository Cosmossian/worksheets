/* The Study: 🏃 Gym Time coach (Dec 17, 2026). Replaces the stick figure from Dec 4.
   Dylan (Dec 17): "He also said something about one of the gym exercises being wrong. Maybe revamp the gym exercises and how they
   appear to him. Make them look realistic and doable. Don't be cheap about it."
   A drawn kid (hair, face, T-shirt, shorts, sneakers, real arm and leg thickness) on a 2-joint skeleton. Each move is shown from the
   side that makes it clear: FRONT (jumping jacks, side bends, balances) or SIDE (squats, high knees, plank, bear crawl…).
   The body is put on the floor every frame (the lowest foot / hand / knee / seat touches the floor line), so nothing floats or sinks
   unless the pose says air: N (a jump). Angles are screen degrees from straight down (90 = to the right, -90 = left, 180 = up).
   In SIDE view the kid faces right: 90 = forward, -90 = back. t = torso lean (0 = upright, + = to the right / forward).
   Keys: uL fL uR fR (upper arm, forearm), hL sL hR sR (thigh, shin), fdL fdR (foot direction, side view), x, air, t, hd (head tilt),
   z… (foreshortening 0–1 for a limb pointing at you: zhL thigh, zsL shin, zuL upper arm, zfL forearm), face ('o' = breathing).
   L/R: front view L = the left of the screen; side view R = the near side (bright), L = the far side (shaded, drawn behind). */
(function () {
  const OUT = '#2B1B3F', SKIN = '#EDB98A', SKIN2 = '#CD976A', SHIRT = '#F97316', SHIRT2 = '#C2560F', SHORTS = '#2563EB', SHORTS2 = '#1D4AB8', HAIR = '#4A2E1F', SHOE = '#F8FAFC', SOLE = '#E11D48';
  const TOR = 46, NECK = 5, HR = 19, UA = 24, FA = 22, TH = 30, SH = 30, GY = 214;
  const R = d => d * Math.PI / 180, dir = a => [Math.sin(R(a)), Math.cos(R(a))], add = (p, d, l) => [p[0] + d[0] * l, p[1] + d[1] * l];
  const lerp = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const BASE = {
    front: { x: 0, air: 0, t: 0, hd: 0, uL: -9, fL: -5, uR: 9, fR: 5, hL: -4, sL: -4, hR: 4, sR: 4, zhL: 1, zsL: 1, zhR: 1, zsR: 1, zuL: 1, zfL: 1, zuR: 1, zfR: 1, fdL: -90, fdR: 90 },
    side: { x: 0, air: 0, t: 0, hd: 0, uL: 6, fL: 14, uR: -4, fR: 6, hL: 0, sL: 0, hR: 0, sR: 0, zhL: 1, zsL: 1, zhR: 1, zsR: 1, zuL: 1, zfL: 1, zuR: 1, zfR: 1, fdL: 90, fdR: 90 }
  };

  /* the skeleton for one pose: every point, then shifted so the body rests on the floor */
  function solve(p, view) {
    const front = view === 'front', td = [Math.sin(R(p.t)), -Math.cos(R(p.t))], perp = [-td[1], td[0]];
    const P = [0, 0], N = add(P, td, TOR), sw = front ? 13 : 0, hw = front ? 7 : 0;
    const shC = add(N, td, -4), shL = add(shC, perp, -sw), shR = add(shC, perp, sw);
    const hpL = add(P, perp, -hw), hpR = add(P, perp, hw);
    const limb = (o, a1, l1, a2, l2) => { const j = add(o, dir(a1), l1); return [o, j, add(j, dir(a2), l2)]; };
    const aL = limb(shL, p.uL, UA * p.zuL, p.fL, FA * p.zfL), aR = limb(shR, p.uR, UA * p.zuR, p.fR, FA * p.zfR);
    const lL = limb(hpL, p.hL, TH * p.zhL, p.sL, SH * p.zsL), lR = limb(hpR, p.hR, TH * p.zhR, p.sR, SH * p.zsR);
    const ha = p.t + p.hd, hdir = [Math.sin(R(ha)), -Math.cos(R(ha))], H = add(add(N, td, NECK), hdir, HR - 1);
    const foot = (leg, fd) => front ? [[leg[2][0] - 6, leg[2][1] + 3], [leg[2][0] + 6, leg[2][1] + 3]] : [add(leg[2], dir(fd), -4), add(leg[2], dir(fd), 15)];
    const fL = foot(lL, p.fdL), fR = foot(lR, p.fdR), seat = add(P, td, -9);
    const pts = { P, N, shL, shR, aL, aR, lL, lR, H, ha, fL, fR, seat, td };
    // floor: the lowest thing that can touch it (shoes, hands, knees, seat, elbows, the head)
    const low = [fL[0][1] + 6, fL[1][1] + 6, fR[0][1] + 6, fR[1][1] + 6, aL[2][1] + 5, aR[2][1] + 5, aL[1][1] + 5, aR[1][1] + 5, lL[1][1] + 6, lR[1][1] + 6, seat[1] + 6, H[1] + HR];
    const dy = GY - Math.max(...low) - (p.air || 0), dx = 120 + (p.x || 0);
    const mv = q => [q[0] + dx, q[1] + dy], walk = o => Array.isArray(o) && typeof o[0] === 'number' ? mv(o) : Array.isArray(o) ? o.map(walk) : o;
    for (const k in pts) if (k !== 'ha' && k !== 'td') pts[k] = walk(pts[k]);
    pts.air = p.air || 0; return pts;
  }

  /* the drawing: built once per view, then only the points move */
  const pl = (id, col, w, extra = '') => `<polyline id="${id}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const limbSvg = (id, skin, cloth, w, cw) => pl(id + 'o', OUT, w + 5) + pl(id + 's', skin, w) + pl(id + 'co', OUT, cw + 5) + pl(id + 'c', cloth, cw);
  const shoeSvg = id => pl(id + 'o', OUT, 14) + pl(id + 's', SHOE, 10) + pl(id + 'b', SOLE, 3.5);
  const handSvg = (id, skin) => `<circle id="${id}" r="6.2" fill="${skin}" stroke="${OUT}" stroke-width="2.5"/>`;
  function headSvg(view) {
    const face = view === 'front'
      ? `<path d="M-19 0 C-21 -27 21 -27 19 0 C15 -11 7 -15 -1 -12 C-8 -16 -16 -10 -19 0Z" fill="${HAIR}" stroke="${OUT}" stroke-width="2.5"/>
         <ellipse cx="-6.5" cy="0" rx="2.6" ry="3.2" fill="${OUT}"/><ellipse cx="6.5" cy="0" rx="2.6" ry="3.2" fill="${OUT}"/>
         <circle cx="-11" cy="6" r="3" fill="#F9A8A8" opacity=".55"/><circle cx="11" cy="6" r="3" fill="#F9A8A8" opacity=".55"/>
         <path class="gk-smile" d="M-6 7 Q0 13 6 7" fill="none" stroke="${OUT}" stroke-width="2.4" stroke-linecap="round"/><circle class="gk-o" cx="0" cy="9" r="3.4" fill="${OUT}" style="display:none"/>`
      : `<circle cx="-3" cy="2" r="4.5" fill="${SKIN}" stroke="${OUT}" stroke-width="2"/>
         <path d="M-19 4 C-23 -23 17 -28 19 -7 C11 -14 2 -11 -4 -6 C-9 -2 -14 3 -19 4Z" fill="${HAIR}" stroke="${OUT}" stroke-width="2.5"/>
         <ellipse cx="9" cy="-1" rx="2.4" ry="3.1" fill="${OUT}"/><circle cx="8" cy="6" r="2.8" fill="#F9A8A8" opacity=".55"/>
         <path class="gk-smile" d="M8 9 Q13 11 16 6" fill="none" stroke="${OUT}" stroke-width="2.4" stroke-linecap="round"/><circle class="gk-o" cx="15" cy="8" r="3" fill="${OUT}" style="display:none"/>`;
    return `<g id="gkHead"><circle r="${HR}" fill="${SKIN}" stroke="${OUT}" stroke-width="3"/>${face}</g>`;
  }
  function svgFor(view) {
    const front = view === 'front', tw = front ? 29 : 25;
    const L = (s) => s, legL = limbSvg('lL', front ? SKIN : SKIN2, front ? SHORTS : SHORTS2, 11, 14) + shoeSvg('fL'), legR = limbSvg('lR', SKIN, SHORTS, 11, 14) + shoeSvg('fR');
    const armL = limbSvg('aL', front ? SKIN : SKIN2, front ? SHIRT : SHIRT2, 9, 12) + handSvg('hdL', front ? SKIN : SKIN2), armR = limbSvg('aR', SKIN, SHIRT, 9, 12) + handSvg('hdR', SKIN);
    const torso = pl('tqo', OUT, tw + 5) + pl('tq', SHIRT, tw) + pl('wbo', OUT, tw + 6) + pl('wb', SHORTS, tw + 1) + pl('nk', SKIN, 9);
    const body = front ? legL + legR + torso + headSvg(view) + armL + armR : armL + legL + torso + legR + pl('wb2o', OUT, tw + 6) + pl('wb2', SHORTS, tw + 1) + headSvg(view) + armR;
    return `<ellipse id="gkShadow" cx="120" cy="${GY + 3}" rx="54" ry="7" fill="#000" opacity=".28"/><line x1="-30" y1="${GY + 2}" x2="270" y2="${GY + 2}" stroke="#6D5A9E" stroke-width="4" stroke-linecap="round"/>${L(body)}`;
  }
  function draw(svg, p, view) {
    const s = solve(p, view), q = id => svg.querySelector('#' + id), set = (id, pts) => { const e = q(id); if (e) e.setAttribute('points', pts.map(v => v[0].toFixed(1) + ',' + v[1].toFixed(1)).join(' ')); };
    const limb = (id, pts, k) => { set(id + 'o', pts); set(id + 's', pts); const c = [pts[0], lerp(pts[0], pts[1], k)]; set(id + 'co', c); set(id + 'c', c); };
    limb('aL', s.aL, 0.45); limb('aR', s.aR, 0.45); limb('lL', s.lL, 0.55); limb('lR', s.lR, 0.55);
    ['fL', 'fR'].forEach(f => { set(f + 'o', s[f]); set(f + 's', s[f]); const b = s[f].map(v => [v[0], v[1] + 4]); set(f + 'b', b); });
    const hd = (id, a) => { const e = q(id); e.setAttribute('cx', a[2][0]); e.setAttribute('cy', a[2][1]); }; hd('hdL', s.aL); hd('hdR', s.aR);
    const neckTop = lerp(s.N, s.H, 0.35), tTop = add(s.N, s.td, -3), sh = add(s.P, s.td, 4), wb = [add(s.P, s.td, 7), add(s.P, s.td, -3)];
    set('tqo', [tTop, sh]); set('tq', [tTop, sh]); set('wbo', wb); set('wb', wb); set('nk', [s.N, neckTop]); if (q('wb2')) { set('wb2o', wb); set('wb2', wb); }
    const h = q('gkHead'); h.setAttribute('transform', `translate(${s.H[0].toFixed(1)},${s.H[1].toFixed(1)}) rotate(${s.ha.toFixed(1)})`);
    const o = p.face === 'o'; h.querySelectorAll('.gk-smile').forEach(e => e.style.display = o ? 'none' : ''); h.querySelectorAll('.gk-o').forEach(e => e.style.display = o ? '' : 'none');
    const sd = q('gkShadow'), cx = (s.fL[0][0] + s.fR[1][0]) / 2; sd.setAttribute('cx', cx.toFixed(1)); sd.setAttribute('rx', Math.max(30, 54 - s.air * 0.5).toFixed(1)); sd.setAttribute('opacity', Math.max(0.12, 0.28 - s.air * 0.003).toFixed(2));
  }

  /* one coach on screen: html(view, label), play(svg, move, {onCycle, half}) */
  const ANG = /^(t|hd|[uf][LR]|[hs][LR]|fd[LR])$/;
  function make() {
    let raf = 0, view = 'front';
    const html = (v, label = '👀 Do it like me!') => { view = v || 'front'; return `<div class="g-fig"><svg viewBox="-10 -36 260 262" aria-hidden="true">${svgFor(view)}</svg><b>${label}</b></div>`; };
    const play = (svg, frames, opt = {}) => {
      cancelAnimationFrame(raf); if (!svg || !frames || !frames.length) return;
      const base = BASE[view], F = frames.map(([o, ms]) => [Object.assign({}, base, o), ms]), tot = F.reduce((a, b) => a + b[1], 0), t0 = performance.now();
      const ease = x => x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; let lastCycle = 0;
      const step = now => {
        const el = now - t0, cyc = Math.floor(el / tot); if (cyc > lastCycle) { lastCycle = cyc; opt.onCycle && opt.onCycle(cyc); }
        let t = el % tot, i = 0; while (t > F[i][1] && i < F.length - 1) { t -= F[i][1]; i++; }
        const a = F[i][0], b = F[(i + 1) % F.length][0], hold = a.hold != null ? a.hold : 0.35, x = Math.max(0, (t / F[i][1] - hold) / (1 - hold)), k = ease(Math.min(1, x));
        const p = {}; for (const key in a) { if (typeof a[key] !== 'number') { p[key] = a[key]; continue; } let d = (b[key] != null ? b[key] : base[key] || 0) - a[key]; if (ANG.test(key)) d = ((d % 360) + 540) % 360 - 180; p[key] = a[key] + d * k; } draw(svg, p, view);   // angles take the short way round (swim, circles)
        if (document.body.contains(svg)) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const still = (svg, pose) => { cancelAnimationFrame(raf); draw(svg, Object.assign({}, BASE[view], pose), view); };
    return { html, play, still, stop: () => cancelAnimationFrame(raf) };
  }

  /* ───── the moves ───── each: view, frames [[pose, ms], …] (one rep), or half: [first side, second side] */
  const MARCH_A = { hR: 72, sR: 2, hL: 0, sL: 0, uR: -32, fR: 18, uL: 38, fL: 112 }, MARCH_B = { hL: 72, sL: 2, hR: 0, sR: 0, uL: -32, fL: 18, uR: 38, fR: 112 };
  const SQ_DOWN = { t: 38, hL: 82, sL: -24, hR: 84, sR: -22, uL: 92, fL: 92, uR: 96, fR: 96 };
  const PLANK = { t: 76, hd: 0, hL: -76, sL: -76, hR: -77, sR: -77, uL: -2, fL: -2, uR: 2, fR: 2, fdL: 15, fdR: 15 };
  const F_CROUCH = { hL: -38, sL: 18, hR: 38, sR: -18, zhL: 0.62, zhR: 0.62, uL: -28, fL: 8, uR: 28, fR: -8 };
  const FIG = {
    // warm-up
    march: { view: 'side', frames: [[MARCH_A, 520], [MARCH_B, 520]] },
    jog: { view: 'side', frames: [[{ ...MARCH_A, hR: 48, sR: -40, t: 6, air: 5, uR: -40, fR: 40, uL: 40, fL: 130 }, 330], [{ ...MARCH_B, hL: 48, sL: -40, t: 6, air: 5, uL: -40, fL: 40, uR: 40, fR: 130 }, 330]] },
    circles: { view: 'front', frames: [[{ uL: -88, fL: -88, uR: 88, fR: 88 }, 260, 0], [{ uL: -96, fL: -96, uR: 96, fR: 96, zuL: 0.96, zuR: 0.96 }, 260], [{ uL: -92, fL: -94, uR: 92, fR: 94, zuL: 0.9, zfL: 0.85, zuR: 0.9, zfR: 0.85 }, 260], [{ uL: -84, fL: -82, uR: 84, fR: 82 }, 260]].map(([o, ms]) => [{ ...o, hold: 0 }, ms]) },
    reachtoes: { view: 'side', frames: [[{ uL: 164, fL: 168, uR: 160, fR: 166, hold: 0.55 }, 1700], [{ t: 128, hd: -20, hL: 8, sL: -8, hR: 10, sR: -6, uL: 4, fL: 2, uR: 8, fR: 4, hold: 0.55 }, 1700]] },
    shake: { view: 'front', frames: [[{ uL: -34, fL: -58, uR: 22, fR: 6, hL: -14, sL: 2, air: 0 }, 150], [{ uL: -22, fL: -6, uR: 34, fR: 58, hR: 14, sR: -2 }, 150]].map(([o, ms]) => [{ ...o, hold: 0 }, ms]) },
    sidebend: { view: 'front', frames: [[{ t: -24, hd: -6, uL: -150, fL: -128, uR: 168, fR: -158, hL: -7, sL: -7, hR: 7, sR: 7, hold: 0.5 }, 1700], [{ t: 24, hd: 6, uL: -168, fL: 158, uR: 150, fR: 128, hL: -7, sL: -7, hR: 7, sR: 7, hold: 0.5 }, 1700]] },
    // moves
    jacks: { view: 'front', frames: [[{ hold: 0.15 }, 420], [{ uL: -150, fL: -168, uR: 150, fR: 168, hL: -24, sL: -24, hR: 24, sR: 24, air: 8, hold: 0.15 }, 420]] },
    knees: { view: 'side', frames: [[{ ...MARCH_A, hR: 96, sR: 4, air: 6, uR: -45, fR: 20, uL: 55, fL: 150 }, 300], [{ ...MARCH_B, hL: 96, sL: 4, air: 6, uL: -45, fL: 20, uR: 55, fR: 150 }, 300]] },
    buttkicks: { view: 'side', frames: [[{ hR: -6, sR: -158, fdR: -60, air: 5, t: 4, uR: 40, fR: 130, uL: -40, fL: 20 }, 300], [{ hL: -6, sL: -158, fdL: -60, air: 5, t: 4, uL: 40, fL: 130, uR: -40, fR: 20 }, 300]] },
    squats: { view: 'side', frames: [[{ hold: 0.4 }, 1300], [{ ...SQ_DOWN, hold: 0.45 }, 1500]] },
    lunges: { view: 'side', frames: [[{ uL: 25, fL: 120, uR: -25, fR: 60, hold: 0.4 }, 900], [{ t: 2, hR: 86, sR: 2, hL: -18, sL: -88, fdL: 10, uL: 25, fL: 120, uR: -25, fR: 60, hold: 0.45 }, 1300], [{ uL: 25, fL: 120, uR: -25, fR: 60, hold: 0.4 }, 900], [{ t: 2, hL: 86, sL: 2, hR: -18, sR: -88, fdR: 10, uL: 25, fL: 120, uR: -25, fR: 60, hold: 0.45 }, 1300]] },
    frog: { view: 'side', frames: [[{ t: 52, hL: 96, sL: -42, hR: 98, sR: -40, uL: 22, fL: 8, uR: 28, fR: 12, hold: 0.5 }, 900], [{ uL: 170, fL: 176, uR: 165, fR: 172, hL: -8, sL: -26, hR: 4, sR: -22, fdL: 120, fdR: 120, air: 46, hold: 0.2 }, 450], [{ t: 26, hL: 60, sL: -28, hR: 62, sR: -26, uL: 60, fL: 70, uR: 64, fR: 74, hold: 0.2 }, 350]] },
    star: { view: 'front', frames: [[{ ...F_CROUCH, hold: 0.5 }, 800], [{ uL: -136, fL: -140, uR: 136, fR: 140, hL: -32, sL: -32, hR: 32, sR: 32, air: 44, hold: 0.2 }, 450], [{ ...F_CROUCH, zhL: 0.8, zhR: 0.8, uL: -20, fL: -10, uR: 20, fR: 10, hold: 0.2 }, 350]] },
    rocket: { view: 'front', frames: [[{ ...F_CROUCH, uL: -176, fL: 178, uR: 176, fR: -178, hold: 0.6 }, 1100], [{ uL: -176, fL: 178, uR: 176, fR: -178, hL: -3, sL: 4, hR: 3, sR: -4, air: 52, hold: 0.2 }, 500], [{ ...F_CROUCH, zhL: 0.82, zhR: 0.82, uL: -40, fL: -30, uR: 40, fR: 30, hold: 0.2 }, 400]] },
    bunny: { view: 'front', frames: [[{ uL: -150, fL: 150, uR: 150, fR: -150, hL: -14, sL: 12, hR: 14, sR: -12, zhL: 0.85, zhR: 0.85, hold: 0.2 }, 280], [{ uL: -150, fL: 150, uR: 150, fR: -150, hL: -2, sL: 2, hR: 2, sR: -2, air: 16, hold: 0.1 }, 260]] },
    skater: { view: 'front', frames: [[{ x: -34, t: -10, hL: -6, sL: 10, zhL: 0.9, hR: -26, sR: -48, zhR: 0.8, zsR: 0.8, uL: -48, fL: -40, uR: -24, fR: -60, hold: 0.45 }, 650], [{ x: 0, air: 16, hL: -4, sL: 4, hR: 4, sR: -4, uL: -14, fL: -10, uR: 14, fR: 10, hold: 0 }, 220], [{ x: 34, t: 10, hR: 6, sR: -10, zhR: 0.9, hL: 26, sL: 48, zhL: 0.8, zsL: 0.8, uR: 48, fR: 40, uL: 24, fL: 60, hold: 0.45 }, 650], [{ x: 0, air: 16, hL: -4, sL: 4, hR: 4, sR: -4, uL: -14, fL: -10, uR: 14, fR: 10, hold: 0 }, 220]] },
    punch: { view: 'side', frames: [[{ hR: 16, sR: 6, hL: -16, sL: -8, t: 6, uR: 90, fR: 90, uL: 20, fL: 165, hold: 0.3 }, 380], [{ hR: 16, sR: 6, hL: -16, sL: -8, t: 6, uR: 20, fR: 165, uL: 90, fL: 90, hold: 0.3 }, 380]] },
    robot: { view: 'front', frames: [[{ uL: -90, fL: 180, uR: 90, fR: 0, hold: 0.6 }, 550], [{ uL: -90, fL: 0, uR: 90, fR: 180, hold: 0.6 }, 550], [{ uL: -92, fL: -180, uR: 92, fR: 180, x: 6, hold: 0.6 }, 550], [{ uL: -20, fL: -20, uR: 20, fR: 20, x: -6, hold: 0.6 }, 550]] },
    swim: { view: 'side', frames: [[{ t: 14, uR: 170, fR: 172, uL: -40, fL: -40 }, 450], [{ t: 14, uR: 95, fR: 95, uL: -120, fL: -120 }, 450], [{ t: 14, uR: -40, fR: -40, uL: 170, fL: 172 }, 450], [{ t: 14, uR: -120, fR: -120, uL: 95, fL: 95 }, 450]].map(([o, ms]) => [{ ...o, hold: 0 }, ms]) },
    plank: { view: 'side', frames: [[{ ...PLANK, hold: 0.4 }, 2200], [{ ...PLANK, t: 75, hold: 0.4 }, 2200]] },
    climbers: { view: 'side', frames: [[{ ...PLANK, hR: 18, sR: -82, fdR: 20, hold: 0.35 }, 650], [{ ...PLANK, hold: 0.2 }, 250], [{ ...PLANK, hL: 18, sL: -82, fdL: 20, hold: 0.35 }, 650], [{ ...PLANK, hold: 0.2 }, 250]] },
    bear: { view: 'side', frames: [[{ t: 84, hd: -10, uR: 4, fR: 2, uL: -6, fL: -4, hR: 2, sR: -60, hL: -14, sL: -54, fdL: 90, fdR: 90, x: -4, hold: 0.4 }, 560], [{ t: 84, hd: -10, uR: -6, fR: -4, uL: 4, fL: 2, hR: -14, sR: -54, hL: 2, sL: -60, fdL: 90, fdR: 90, x: 4, hold: 0.4 }, 560]] },
    crab: { view: 'side', frames: [[{ t: -68, hd: 60, uR: 18, fR: 18, uL: 28, fL: 28, hR: 100, sR: 4, hL: 86, sL: -2, x: -6, hold: 0.4 }, 600], [{ t: -68, hd: 60, uR: 28, fR: 28, uL: 18, fL: 18, hR: 86, sR: -2, hL: 100, sL: 4, x: 6, hold: 0.4 }, 600]] },
    airplane: { view: 'side', half: [[[{ t: 82, hd: -12, hR: 0, sR: 0, hL: -96, sL: -96, fdL: -30, uR: -100, fR: -100, uL: -94, fL: -94, hold: 0.6 }, 1800], [{ t: 78, hd: -12, hR: 0, sR: 0, hL: -92, sL: -92, fdL: -30, uR: -104, fR: -104, uL: -98, fL: -98, hold: 0.6 }, 1800]],
      [[{ t: 82, hd: -12, hL: 0, sL: 0, hR: -96, sR: -96, fdR: -30, uR: -100, fR: -100, uL: -94, fL: -94, hold: 0.6 }, 1800], [{ t: 78, hd: -12, hL: 0, sL: 0, hR: -92, sR: -92, fdR: -30, uR: -104, fR: -104, uL: -98, fL: -98, hold: 0.6 }, 1800]]] },
    flamingo: { view: 'front', half: [[[{ uL: -90, fL: -90, uR: 90, fR: 90, hL: -2, sL: -2, hR: 8, sR: -4, zhR: 0.36, hold: 0.6 }, 1600], [{ uL: -86, fL: -84, uR: 86, fR: 84, hL: -2, sL: -2, hR: 8, sR: -4, zhR: 0.32, x: 1, hold: 0.6 }, 1600]],
      [[{ uL: -90, fL: -90, uR: 90, fR: 90, hR: 2, sR: 2, hL: -8, sL: 4, zhL: 0.36, hold: 0.6 }, 1600], [{ uL: -86, fL: -84, uR: 86, fR: 84, hR: 2, sR: 2, hL: -8, sL: 4, zhL: 0.32, x: -1, hold: 0.6 }, 1600]]] },
    freeze: { view: 'front', frames: [[{ t: 8, x: -8, uL: -140, fL: -165, uR: 40, fR: 100, hL: -12, sL: -4, hold: 0.2 }, 420], [{ t: -8, x: 8, uR: 140, fR: 165, uL: -40, fL: -100, hR: 12, sR: 4, hold: 0.2 }, 420], [{ t: 8, x: -8, uL: -140, fL: -165, uR: 40, fR: 100, hL: -12, sL: -4, hold: 0.2 }, 420], [{ uL: -120, fL: -170, uR: 60, fR: 150, hL: -28, sL: -8, hR: 4, sR: 4, face: 'o', hold: 0.95 }, 1500]] },
    // cool-down
    tree: { view: 'front', half: [[[{ hL: -2, sL: -2, hR: 58, sR: -42, zhR: 0.9, uL: -40, fL: 120, uR: 40, fR: -120, hold: 0.6 }, 2600], [{ hL: -2, sL: -2, hR: 58, sR: -42, zhR: 0.9, uL: -168, fL: 176, uR: 168, fR: -176, hold: 0.6 }, 2600]],
      [[{ hR: 2, sR: 2, hL: -58, sL: 42, zhL: 0.9, uL: -40, fL: 120, uR: 40, fR: -120, hold: 0.6 }, 2600], [{ hR: 2, sR: 2, hL: -58, sL: 42, zhL: 0.9, uL: -168, fL: 176, uR: 168, fR: -176, hold: 0.6 }, 2600]]] },
    butterfly: { view: 'front', frames: [[{ hL: -72, sL: 58, hR: 72, sR: -58, zhL: 0.95, zhR: 0.95, uL: -2, fL: 40, uR: 2, fR: -40, hold: 0.15 }, 500], [{ hL: -58, sL: 70, hR: 58, sR: -70, zhL: 0.95, zhR: 0.95, uL: -2, fL: 40, uR: 2, fR: -40, hold: 0.15 }, 500]] },
    skyreach: { view: 'front', frames: [[{ uL: -170, fL: -176, uR: 170, fR: 176, face: 'o', hold: 0.6 }, 4000], [{ uL: -9, fL: -5, uR: 9, fR: 5, hold: 0.6 }, 4000]] },
    turtle: { view: 'side', frames: [[{ t: 104, hd: -10, hR: 80, sR: -92, hL: 78, sL: -94, fdL: -92, fdR: -92, uR: 98, fR: 92, uL: 102, fL: 94, hold: 0.6 }, 3000], [{ t: 100, hd: -10, hR: 80, sR: -92, hL: 78, sL: -94, fdL: -92, fdR: -92, uR: 100, fR: 93, uL: 104, fL: 95, face: 'o', hold: 0.6 }, 3000]] },
    balloon: { view: 'front', frames: [[{ hL: -78, sL: 74, hR: 78, sR: -74, zhL: 0.8, zhR: 0.8, zsL: 0.8, zsR: 0.8, uL: -16, fL: 62, uR: 16, fR: -62, face: 'o', hold: 0.5 }, 4000], [{ hL: -78, sL: 74, hR: 78, sR: -74, zhL: 0.8, zhR: 0.8, zsL: 0.8, zsR: 0.8, uL: -18, fL: 66, uR: 18, fR: -66, hold: 0.5 }, 4000]] }
  };
  window.GYMKID = { make, FIG, solve, BASE };
})();
