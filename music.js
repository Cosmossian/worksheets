/* The Study: little background tunes (Dec 4, 2026). Dylan: "For the brain breaks maybe play some audio that sounds like fun game music or
   goes with the theme of the brain break?" and Gym Time "with music playing".
   Our own music, made on the spot with Web Audio (no files, nothing copied): a 4-chord loop with bass, a melody made up from the
   chord notes (different every time, from a seed), a light beat, in a sound that fits the theme:
     space  = bleepy square-wave arcade      ocean = soft round sine, bubbly
     jungle = woody marimba plucks + bongos   sunset = warm triangle, laid-back
     snow   = tinkly bells                    calm = slow soft pad, no beat (calm-downs)
     gym    = faster, punchy (Gym Time)
   STUDY_MUSIC.start(style, { seed, tempo }) / .stop() / .duck(on). It gets quiet by itself while the page is talking. */
(function () {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) { window.STUDY_MUSIC = { start() { }, stop() { }, duck() { } }; return; }
  let ctx = null, master = null, timer = null, step = 0, nextT = 0, song = null, ducked = false;
  const STY = {
    space: { tempo: 116, wave: 'square', bass: 'triangle', scale: [0, 3, 5, 7, 10], prog: [[0, 3, 7], [8, 12, 15], [3, 7, 10], [10, 14, 17]], root: 57, beat: 'arcade', vol: 0.05 },
    ocean: { tempo: 92, wave: 'sine', bass: 'sine', scale: [0, 2, 4, 7, 9], prog: [[0, 4, 7], [9, 12, 16], [5, 9, 12], [7, 11, 14]], root: 60, beat: 'soft', vol: 0.09 },
    jungle: { tempo: 108, wave: 'marimba', bass: 'triangle', scale: [0, 2, 4, 7, 9], prog: [[0, 4, 7], [5, 9, 12], [7, 11, 14], [5, 9, 12]], root: 62, beat: 'bongo', vol: 0.09 },
    sunset: { tempo: 96, wave: 'triangle', bass: 'sine', scale: [0, 2, 4, 7, 9], prog: [[0, 4, 7, 11], [9, 12, 16], [2, 5, 9], [7, 11, 14]], root: 58, beat: 'soft', vol: 0.08 },
    snow: { tempo: 100, wave: 'bell', bass: 'sine', scale: [0, 2, 4, 7, 9, 12], prog: [[0, 4, 7], [7, 11, 14], [9, 12, 16], [5, 9, 12]], root: 67, beat: 'none', vol: 0.07 },
    calm: { tempo: 64, wave: 'pad', bass: 'sine', scale: [0, 2, 4, 7, 9], prog: [[0, 4, 7, 11], [5, 9, 12, 16], [9, 12, 16], [7, 11, 14]], root: 55, beat: 'none', vol: 0.07, sparse: true },
    gym: { tempo: 126, wave: 'square', bass: 'sawtooth', scale: [0, 2, 4, 7, 9], prog: [[0, 4, 7], [7, 11, 14], [9, 12, 16], [5, 9, 12]], root: 60, beat: 'gym', vol: 0.05 }
  };
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const rnd = seed => { let t = seed >>> 0; return () => { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; };
  function tone(t, f, dur, kind, vol) {
    const o = ctx.createOscillator(), g = ctx.createGain(); let out = g;   // null = already wired through a filter
    if (kind === 'marimba' || kind === 'bell') {
      o.type = 'sine'; o.frequency.value = f; const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = f * (kind === 'bell' ? 2.76 : 4); const g2 = ctx.createGain(); g2.gain.setValueAtTime(vol * 0.35, t); g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.15); o2.connect(g2).connect(master); o2.start(t); o2.stop(t + 0.2);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + (kind === 'bell' ? 1.2 : 0.45));
    } else if (kind === 'pad') {
      o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + dur * 0.4); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    } else {
      o.type = kind; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.08, dur));
      if (kind === 'square' || kind === 'sawtooth') { const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200; g.connect(lp); lp.connect(master); out = null; }
    }
    o.connect(g); if (out) g.connect(master);
    o.start(t); o.stop(t + dur + 1.3);
  }
  function noise(t, dur, vol, hp) {
    const b = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp; s.buffer = b; g.gain.value = vol; s.connect(f).connect(g).connect(master); s.start(t);
  }
  function kick(t, vol) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.15); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2); o.connect(g).connect(master); o.start(t); o.stop(t + 0.25); }
  function bongo(t, hi, vol) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(hi ? 420 : 300, t); o.frequency.exponentialRampToValueAtTime(hi ? 330 : 220, t + 0.12); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16); o.connect(g).connect(master); o.start(t); o.stop(t + 0.2); }
  function makeSong(style, seed) {
    const S = STY[style] || STY.space, r = rnd(seed || 7);
    const mel = [];   // 4 bars × 8 eighth notes, made from the chord notes and the scale, with rests
    for (let bar = 0; bar < 4; bar++) for (let k = 0; k < 8; k++) {
      const ch = S.prog[bar];
      if (S.sparse ? k % 4 : r() < 0.25) { mel.push(null); continue; }
      const n = (k % 2 === 0 || r() < 0.5) ? ch[Math.floor(r() * ch.length)] : S.scale[Math.floor(r() * S.scale.length)];
      mel.push(n + (r() < 0.2 ? 12 : 0));
    }
    return { S, mel };
  }
  function schedule() {
    if (!song) return; const { S, mel } = song, e = 60 / S.tempo / 2;
    while (nextT < ctx.currentTime + 0.25) {
      const bar = Math.floor(step / 8) % 4, k = step % 8, ch = S.prog[bar], t = nextT, v = S.vol;
      const n = mel[(step) % 32]; if (n != null) tone(t, hz(S.root + 12 + n), e * (S.sparse ? 3.5 : 0.9), S.wave, v);
      if (k === 0) { tone(t, hz(S.root - 12 + ch[0]), e * (S.sparse ? 7.5 : 3.5), S.bass, v * 1.3); if (S.wave === 'pad') ch.forEach(c => tone(t, hz(S.root + c), e * 8, 'pad', v * 0.6)); }
      if (k === 4 && !S.sparse) tone(t, hz(S.root - 12 + ch[ch.length > 3 ? 2 : 1]), e * 3, S.bass, v * 1.1);
      if (S.beat === 'arcade' || S.beat === 'gym') { if (k % 4 === 0) kick(t, S.beat === 'gym' ? 0.3 : 0.22); if (k % 2 === 1) noise(t, 0.04, 0.05, 7000); if (k === 4) noise(t, 0.12, 0.07, 1500); }
      else if (S.beat === 'bongo') { if (k % 2 === 0) bongo(t, k % 4 === 2, 0.18); if (k === 7) bongo(t, true, 0.12); }
      else if (S.beat === 'soft') { if (k % 4 === 0) kick(t, 0.15); if (k % 2 === 1) noise(t, 0.03, 0.025, 8000); }
      nextT += e; step++;
    }
  }
  function level() { if (!master) return; const talking = ducked || (window.speechSynthesis && speechSynthesis.speaking); master.gain.setTargetAtTime(talking ? 0.35 : 1, ctx.currentTime, 0.15); }
  window.STUDY_MUSIC = {
    start(style, o = {}) {
      try {
        if (!ctx) { ctx = new AC(); master = ctx.createGain(); master.gain.value = 1; master.connect(ctx.destination); }
        if (ctx.state === 'suspended') ctx.resume().catch(() => { });
        song = makeSong(style, o.seed || Math.floor(Math.random() * 1e9)); if (o.tempo) song.S = { ...song.S, tempo: o.tempo };
        step = 0; nextT = ctx.currentTime + 0.1; clearInterval(timer); timer = setInterval(() => { schedule(); level(); }, 100);
      } catch (e) { }
    },
    stop() { clearInterval(timer); timer = null; song = null; try { if (master) master.gain.setTargetAtTime(0, ctx.currentTime, 0.05); setTimeout(() => { if (master && !song) master.gain.value = 1; }, 300); } catch (e) { } },
    duck(on) { ducked = !!on; level(); },
    resume() { try { if (ctx && ctx.state === 'suspended') ctx.resume(); } catch (e) { } },
    off: () => { try { return !!(JSON.parse(localStorage.getItem('spell-settings') || '{}').musicOff); } catch (e) { return false; } }
  };
  // iPads only allow sound after a tap: wake it up on the first touch
  ['pointerdown', 'touchend', 'click'].forEach(ev => document.addEventListener(ev, () => window.STUDY_MUSIC.resume(), { passive: true }));
})();
