/* The Study: 📣 messages from a grown-up to his iPad (Dec 8, 2026).
   Dylan: "is there a way i can make his ipad talk to him from afar to make it show him its watching no matter what screen he's on?
   (Like it pauses his work like an airplane and send the message that I type to him?)"
   - The grown-up types a message on the Today page (📣 Talk to his iPad). It's saved as study_log kind 'msg', key msg:<id>,
     data { id, t, text, from }.
   - Every Study page he can be on loads this file (study-ui.js adds it). On his login only (…@kids.thatonedrawer.com) it checks for new
     messages every 8 seconds while the page is open. A new one stops everything like an airplane announcement: two-tone ding, full
     screen "✈️ A message from Dad", the message read out loud, sounds and talking on the page stopped, Gym Time paused
     (window event 'study-hold'). He taps "👍 OK, got it!" to go back; that saves seen (time) so the Today page shows "Seen 10:47".
   - Messages older than 6 hours never pop up. Shown ones are also remembered on the iPad (study-msg-seen) so one can't pop up twice. */
(function () {
  if (window.__studyMsg) return; window.__studyMsg = 1;
  const SB_URL = 'https://wpgclwmssnmiidvnekml.supabase.co';
  const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndwZ2Nsd21zc25taWlkdm5la21sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM1NzE4NDUsImV4cCI6MjEwOTE0Nzg0NX0.o19X9l7zS1bk34DpR3id0gt6mAB42ZZb6olRr8ohzTc';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let sb = null, kid = null, open = false, busy = false;
  function client() {
    if (sb) return sb;
    try { if (typeof sbClient === 'function') { const c = sbClient(); if (c) return (sb = c); } } catch (e) { }
    try { if (typeof cloud !== 'undefined' && cloud.sb) return (sb = cloud.sb); } catch (e) { }
    try { if (window.__bugSb) return (sb = window.__bugSb); } catch (e) { }
    try { if (window.supabase && window.supabase.createClient) return (sb = window.__bugSb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { storageKey: 'study-auth', persistSession: true, autoRefreshToken: true } })); } catch (e) { }
    return null;
  }
  const seenHere = () => { try { return JSON.parse(localStorage.getItem('study-msg-seen') || '[]'); } catch (e) { return []; } };
  const markHere = id => { try { localStorage.setItem('study-msg-seen', JSON.stringify([...seenHere(), id].slice(-60))); } catch (e) { } };

  function ding() {
    try { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; const c = new A(), now = c.currentTime;
      [[988, 0], [784, 0.45]].forEach(([f, d]) => { const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, now + d); g.gain.exponentialRampToValueAtTime(0.35, now + d + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, now + d + 1.1); o.connect(g); g.connect(c.destination); o.start(now + d); o.stop(now + d + 1.2); });
      setTimeout(() => { try { c.close(); } catch (e) { } }, 2500); } catch (e) { }
  }
  function speak(text) {
    try { if (!('speechSynthesis' in window)) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.rate = 0.9; u.lang = 'en-US'; u.__msg = true; speechSynthesis.speak(u); } catch (e) { }
  }
  const css = () => { if (document.getElementById('msgCss')) return; const st = document.createElement('style'); st.id = 'msgCss'; st.textContent = `
    #studyMsg { position:fixed; inset:0; z-index:2147483000; display:grid; place-items:center; background:rgba(5,10,25,.92); padding:20px; font-family:Fredoka,system-ui,sans-serif; }
    #studyMsg .mb { width:min(720px,94vw); background:#F8FAFC; color:#0F172A; border-radius:26px; border:6px solid #3B82F6; box-shadow:0 18px 60px rgba(0,0,0,.6); padding:26px 28px; text-align:center; animation:msgIn .5s cubic-bezier(.2,1.4,.4,1); }
    #studyMsg .mh { font:700 26px Fredoka,sans-serif; color:#1D4ED8; display:flex; align-items:center; justify-content:center; gap:10px; }
    #studyMsg .mh span { font-size:44px; animation:msgPlane 2.2s ease-in-out infinite; display:inline-block; }
    #studyMsg.bot .mb { border-color:#F59E0B; } #studyMsg.bot .mh { color:#B45309; }
    #studyMsg .mt { font:700 clamp(26px,4.4vw,40px) Andika,Fredoka,sans-serif; margin:18px 0 22px; line-height:1.25; white-space:pre-wrap; word-break:break-word; }
    #studyMsg .mbt { display:flex; gap:12px; justify-content:center; flex-wrap:wrap; }
    #studyMsg button { font:700 24px Fredoka,sans-serif; padding:14px 26px; border-radius:18px; border:4px solid #0F172A; cursor:pointer; touch-action:manipulation; }
    #studyMsg .ok { background:#22C55E; color:#052E16; } #studyMsg .again { background:#E2E8F0; color:#0F172A; font-size:20px; }
    @keyframes msgIn { from { transform:scale(.6); opacity:0; } to { transform:none; opacity:1; } }
    @keyframes msgPlane { 0%,100% { transform:translateX(-6px) rotate(-6deg); } 50% { transform:translateX(6px) rotate(6deg); } }`; document.head.appendChild(st); };

  function show(m) {
    open = true; css();
    const paused = [...document.querySelectorAll('audio, video')].filter(el => !el.paused); paused.forEach(el => { try { el.pause(); } catch (e) { } });
    try { window.STUDY_MUSIC && STUDY_MUSIC.duck && STUDY_MUSIC.duck(true); } catch (e) { }
    try { window.dispatchEvent(new CustomEvent('study-hold', { detail: { on: true } })); } catch (e) { }
    const from = (m.from || 'your grown-up').trim(), bot = !!m.bot;   // Dec 8: bot = looks like The Study noticed it itself (no name)
    const w = document.createElement('div'); w.id = 'studyMsg'; if (bot) w.className = 'bot'; w.setAttribute('data-free', ''); w.setAttribute('role', 'alertdialog');
    w.innerHTML = `<div class="mb"><div class="mh">${bot ? '<span>🤖</span>The Study noticed something' : `<span>✈️</span>Ding! A message from ${esc(from)}`}</div><div class="mt">${esc(m.text)}</div>
      <div class="mbt"><button type="button" class="again" data-free>🔊 Hear it again</button><button type="button" class="ok" data-free>👍 OK, got it!</button></div></div>`;
    document.body.appendChild(w);
    const said = bot ? m.text : `A message from ${from}. ${m.text}`;
    ding(); setTimeout(() => speak(said), 1300);
    w.querySelector('.again').onclick = () => speak(m.text);
    w.querySelector('.ok').onclick = async () => {
      try { speechSynthesis.cancel(); } catch (e) { }
      w.remove(); open = false; markHere(m.id);
      try { window.STUDY_MUSIC && STUDY_MUSIC.duck && STUDY_MUSIC.duck(false); } catch (e) { }
      try { window.dispatchEvent(new CustomEvent('study-hold', { detail: { on: false } })); } catch (e) { }
      try { const c = client(); if (c) await c.from('study_log').upsert({ key: 'msg:' + m.id, kind: 'msg', t: new Date(m.t).toISOString(), data: { ...m, seen: Date.now(), seenOn: document.title } }); } catch (e) { }
      setTimeout(check, 500);   // another one waiting?
    };
  }

  async function check() {
    if (busy || open || document.hidden) return; busy = true;
    try {
      const c = client(); if (!c) return;
      if (kid === null) { const { data } = await c.auth.getSession(); const em = data && data.session && data.session.user && data.session.user.email || ''; if (!em) return; kid = /@kids\./i.test(em); }
      if (!kid) return;
      try { if (sessionStorage.getItem('study-testday')) return; } catch (e) { }
      const since = new Date(Date.now() - 6 * 3600e3).toISOString();
      const { data, error } = await c.from('study_log').select('data').eq('kind', 'msg').gte('t', since).order('t'); if (error) return;
      const here = seenHere(), m = (data || []).map(r => r.data).find(x => x && x.id && x.text && !x.seen && !here.includes(x.id));
      if (m) show(m);
    } catch (e) { } finally { busy = false; }
  }
  const start = () => { setTimeout(check, 1500); setInterval(check, 8000); document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
