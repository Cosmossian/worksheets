/* The Study: one voice everywhere (Dec 4, 2026).
   Dylan: "The voice we use for the keyboard… Can that replace the voice for everything else on the study so the voice is consistent".
   The keyboard letters are recordings made ahead of time with the open-source Kokoro voice (af_heart). This does the same for
   everything the pages say: voice/index.json maps each line (lowercase, tidied) to a recording in voice/. Every page already talks
   through speechSynthesis.speak(); this file steps in front of it:
   - a line with a recording plays the recording (at the speed the page asked for), and the page sees the usual start/end events
     and speechSynthesis.speaking, so its waits work the same;
   - a line made of sentences that each have a recording plays them one after another;
   - anything else uses the iPad's voice as before, and the line is written down (localStorage voice-miss, then the Study
     database, kind 'voicemiss') so it can be recorded next time. Parent Settings → App settings shows the list.
   Off switch: Parent Settings (spell-settings.voiceOff). Loaded by study-ui.js on every page. */
(function () {
  if (window.__studyVoice || !('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) return;
  window.__studyVoice = true;
  const ss = window.speechSynthesis, nSpeak = ss.speak.bind(ss), nCancel = ss.cancel.bind(ss);
  const proto = Object.getPrototypeOf(ss), d = Object.getOwnPropertyDescriptor(proto, 'speaking'), dp = Object.getOwnPropertyDescriptor(proto, 'pending');
  const nSpeaking = () => { try { return d ? d.get.call(ss) : false; } catch (e) { return false; } };
  const nPending = () => { try { return dp ? dp.get.call(ss) : false; } catch (e) { return false; } };
  const base = (document.currentScript && document.currentScript.src || location.href).replace(/[^/]*$/, '');
  let man = null, cur = null; const queue = [];
  fetch(base + 'voice/index.json?v=' + (window.STUDY_VOICE_V || 1)).then(r => r.ok ? r.json() : null).then(j => { man = j; }).catch(() => { });
  const off = () => { try { return !!(JSON.parse(localStorage.getItem('spell-settings') || '{}').voiceOff); } catch (e) { return false; } };
  const norm = t => String(t || '').toLowerCase().replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/…/g, '...').replace(/\s+/g, ' ').trim();
  const filesFor = t => {
    if (!man) return null; const k = norm(t); if (!k) return null;
    if (man[k]) return [man[k]];
    const parts = String(t).split(/(?<=[.!?])\s+/).filter(p => p.trim());
    if (parts.length > 1) { const f = parts.map(p => man[norm(p)]); if (f.every(Boolean)) return f; }
    return null;
  };
  // lines that still use the iPad voice
  const miss = t => { try { const k = norm(t); if (!k || k.length > 400 || /^[a-z]$/.test(k)) return; const L = JSON.parse(localStorage.getItem('voice-miss') || '[]'); if (L.some(x => x.k === k)) return; L.push({ k, t: String(t).trim(), at: Date.now() }); localStorage.setItem('voice-miss', JSON.stringify(L.slice(-400))); } catch (e) { } };
  window.VOICE_MISSES = () => { try { return JSON.parse(localStorage.getItem('voice-miss') || '[]'); } catch (e) { return []; } };
  // send them to the Study database now and then (whichever Supabase client this page has)
  const flush = () => {
    try {
      const L = window.VOICE_MISSES(); if (!L.length) return;
      const sb = (window.cloud && window.cloud.sb) || (typeof window.sbClient === 'function' ? window.sbClient() : null); if (!sb || !sb.from) return;
      const dev = localStorage.getItem('voice-dev') || (() => { const v = Math.random().toString(36).slice(2, 8); localStorage.setItem('voice-dev', v); return v; })();
      const day = new Date().toISOString().slice(0, 10);
      sb.from('study_log').upsert({ key: `voicemiss:${day}:${dev}`, kind: 'voicemiss', t: new Date().toISOString(), data: { list: L.map(x => x.t) } }).then(r => { if (!r || !r.error) localStorage.setItem('voice-miss-sent', String(L.length)); }, () => { });
    } catch (e) { }
  };
  setInterval(flush, 90000); setTimeout(flush, 20000);

  const fire = (u, type) => { try { u.dispatchEvent(new Event(type)); } catch (e) { try { const h = u['on' + type]; if (h) h.call(u, { type }); } catch (x) { } } };
  const finish = (job, ok) => { if (cur !== job) return; cur = null; fire(job.u, ok ? 'end' : 'error'); next(); };
  const next = () => { if (cur || !queue.length) return; start(queue.shift()); };
  function start(job) {
    cur = job; let i = 0, started = false;
    const a = job.a = new Audio();
    a.preservesPitch = true; a.mozPreservesPitch = true; a.webkitPreservesPitch = true;
    const rate = Math.min(1.35, Math.max(0.7, (job.u.rate || 1) / 0.9));
    const play = () => {
      if (cur !== job) return;
      a.src = base + 'voice/' + job.f[i]; a.playbackRate = rate; a.volume = job.u.volume == null ? 1 : job.u.volume;
      a.play().then(() => { if (!started) { started = true; fire(job.u, 'start'); } }, () => {   // can't play (no tap yet, file missing): the iPad voice says it
        if (cur !== job) return; cur = null; miss(job.u.text); nSpeak(job.u); next(); });
    };
    a.onended = () => { if (cur !== job) return; i++; if (i < job.f.length) play(); else finish(job, true); };
    a.onerror = () => { if (cur !== job || started) return finish(job, false); cur = null; nSpeak(job.u); next(); };
    play();
  }
  ss.speak = u => {
    const f = !off() && u && filesFor(u.text);
    if (!f) { if (u && man && !off()) miss(u.text); return nSpeak(u); }
    const job = { u, f }; if (cur) queue.push(job); else start(job);
  };
  ss.cancel = () => { queue.length = 0; if (cur) { const j = cur; cur = null; try { j.a.pause(); j.a.removeAttribute('src'); } catch (e) { } } nCancel(); };
  try { Object.defineProperty(ss, 'speaking', { configurable: true, get: () => !!cur || nSpeaking() }); } catch (e) { }
  try { Object.defineProperty(ss, 'pending', { configurable: true, get: () => queue.length > 0 || nPending() }); } catch (e) { }
  window.VOICE_HAS = t => !!filesFor(t);
})();
