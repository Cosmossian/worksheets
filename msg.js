/* The Study: 📣 messages from a grown-up to his iPad (Dec 8, 2026).
   Dylan: "is there a way i can make his ipad talk to him from afar to make it show him its watching no matter what screen he's on?
   (Like it pauses his work like an airplane and send the message that I type to him?)"
   - The grown-up types a message on the Today page (📣 Talk to his iPad). It's saved as study_log kind 'msg', key msg:<id>,
     data { id, t, text, from }.
   - Every Study page he can be on loads this file (study-ui.js adds it). On his login only (…@kids.thatonedrawer.com) it checks for new
     messages every 8 seconds while the page is open. A new one stops everything like an airplane announcement: two-tone ding, full
     screen "✈️ A message from Dad", the message read out loud, sounds and talking on the page stopped, Gym Time paused
     (window event 'study-hold'). He taps "👍 OK, got it!" to go back; that saves seen (time) so the Today page shows "Seen 10:47".
   - Messages older than 6 hours never pop up. Shown ones are also remembered on the iPad (study-msg-seen) so one can't pop up twice.
   Dec 8, 2026 (Dylan: "a pause button… incase he's on an assignment and its lunch time… on my side… so that way it doesn't flag a bug if
   he doesn't do anything for 5 minutes"): study state "pause" = { on, at, until (ms or 0 = until turned off), why, by } set on the
   Today page. While it's on, every page of his is covered by "⏸️ Paused" (no button; taps can't reach the work), talking and sounds
   stop, Gym Time pauses (study-hold), and window.STUDY_PAUSED keeps the 5-minute stuck timer (study-ui.js) from counting.
   Checked with the messages every 8 s. A grown-up can hold the 🔒 corner button 3 s to clear it on this iPad only (no internet). */
(function () {
  if (window.__studyMsg) return; window.__studyMsg = 1;
  const SB_URL = 'https://wpgclwmssnmiidvnekml.supabase.co';
  const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndwZ2Nsd21zc25taWlkdm5la21sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM1NzE4NDUsImV4cCI6MjEwOTE0Nzg0NX0.o19X9l7zS1bk34DpR3id0gt6mAB42ZZb6olRr8ohzTc';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let sb = null, kid = null, open = false, busy = false, cur = null;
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
  const noEmoji = t => String(t || '').replace(/\p{Extended_Pictographic}|\u{FE0F}|\u{200D}/gu, '').replace(/\s+/g, ' ').trim();   // Dec 8: don't read "star" for ⭐
  function speak(text) {
    try { if (!('speechSynthesis' in window)) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(noEmoji(text)); u.rate = 0.9; u.lang = 'en-US'; u.__msg = true; speechSynthesis.speak(u); } catch (e) { }
  }
  const css = () => { if (document.getElementById('msgCss')) return; const st = document.createElement('style'); st.id = 'msgCss'; st.textContent = `
    #studyMsg { position:fixed; inset:0; z-index:2147483000; display:grid; place-items:center; background:rgba(5,10,25,.92); padding:20px; font-family:Fredoka,system-ui,sans-serif; }
    #studyMsg .mb { width:min(720px,94vw); background:#F8FAFC; color:#0F172A; border-radius:26px; border:6px solid #3B82F6; box-shadow:0 18px 60px rgba(0,0,0,.6); padding:26px 28px; text-align:center; animation:msgIn .5s cubic-bezier(.2,1.4,.4,1); }
    #studyMsg .mh { font:700 26px Fredoka,sans-serif; color:#1D4ED8; display:flex; align-items:center; justify-content:center; gap:10px; }
    #studyMsg .mh span { font-size:44px; animation:msgPlane 2.2s ease-in-out infinite; display:inline-block; }
    #studyMsg.bot .mb { border-color:#F59E0B; } #studyMsg.bot .mh { color:#B45309; } #studyMsg.rw .mb { border-color:#A855F7; } #studyMsg.rw .mh { color:#7E22CE; }
    #studyMsg .mt { font:700 clamp(26px,4.4vw,40px) Andika,Fredoka,sans-serif; margin:18px 0 22px; line-height:1.25; white-space:pre-wrap; word-break:break-word; }
    #studyMsg .mbt { display:flex; gap:12px; justify-content:center; flex-wrap:wrap; }
    #studyMsg button { font:700 24px Fredoka,sans-serif; padding:14px 26px; border-radius:18px; border:4px solid #0F172A; cursor:pointer; touch-action:manipulation; }
    #studyMsg .ok { background:#22C55E; color:#052E16; } #studyMsg .again { background:#E2E8F0; color:#0F172A; font-size:20px; }
    #studyPause { position:fixed; inset:0; z-index:2147482000; display:grid; place-items:center; background:radial-gradient(circle at 50% 35%, #1E3A6E, #070B18 75%); color:#F8FAFC; font-family:Fredoka,system-ui,sans-serif; padding:20px; }
    #studyPause .pb { text-align:center; max-width:680px; } #studyPause .pi { font-size:110px; line-height:1; animation:msgPlane 3s ease-in-out infinite; }
    #studyPause h2 { font:700 clamp(34px,5vw,52px) Fredoka,sans-serif; margin:14px 0 6px; } #studyPause .pw { font:700 clamp(26px,3.6vw,36px) Andika,Fredoka,sans-serif; color:#FDE68A; margin:6px 0; white-space:pre-wrap; }
    #studyPause .pt { font:600 20px Fredoka,sans-serif; color:#CBD5E1; }
    #studyPause .pback { margin-top:26px; font:700 28px Fredoka,sans-serif; padding:14px 34px; border-radius:18px; border:3px solid #34D399; background:#065F46; color:#ECFDF5; cursor:pointer; }
    #studyPause .phold { position:fixed; right:10px; bottom:10px; font-size:14px; background:transparent; border:1px solid #334155; color:#64748B; border-radius:10px; padding:6px 10px; opacity:.6; }
    @keyframes msgIn { from { transform:scale(.6); opacity:0; } to { transform:none; opacity:1; } }
    @keyframes msgPlane { 0%,100% { transform:translateX(-6px) rotate(-6deg); } 50% { transform:translateX(6px) rotate(6deg); } }`; document.head.appendChild(st); };

  function show(m) {
    open = true; cur = m; css();
    const paused = [...document.querySelectorAll('audio, video')].filter(el => !el.paused); paused.forEach(el => { try { el.pause(); } catch (e) { } });
    try { window.STUDY_MUSIC && STUDY_MUSIC.duck && STUDY_MUSIC.duck(true); } catch (e) { }
    try { window.dispatchEvent(new CustomEvent('study-hold', { detail: { on: true } })); } catch (e) { }
    const from = (m.from || 'your grown-up').trim(), bot = !!m.bot;   // Dec 8: bot = looks like The Study noticed it itself (no name)
    const w = document.createElement('div'); w.id = 'studyMsg'; if (bot) w.className = 'bot'; w.setAttribute('data-free', ''); w.setAttribute('role', 'alertdialog');
    w.innerHTML = `<div class="mb"><div class="mh">${m.rw ? '<span>🎁</span>Surprise!' : bot ? '<span>🤖</span>The Study noticed something' : `<span>✈️</span>Ding! A message from ${esc(from)}`}</div><div class="mt">${esc(m.text)}</div>
      <div class="mbt"><button type="button" class="again" data-free>🔊 Hear it again</button><button type="button" class="ok" data-free>👍 OK, got it!</button></div></div>`;
    document.body.appendChild(w);
    const said = bot ? m.text : `A message from ${from}. ${m.text}`;
    const aP = m.audioKey ? fetchAudio(m.audioKey) : Promise.resolve(null); let aUrl = null;
    ding(); if (m.rw) w.classList.add('rw'); setTimeout(async () => { aUrl = await aP; if (open) playOr(aUrl, said); }, 1300);
    w.querySelector('.again').onclick = () => playOr(aUrl, aUrl ? said : m.text);
    w.querySelector('.ok').onclick = async () => {
      try { speechSynthesis.cancel(); } catch (e) { } stopAudio();
      w.remove(); open = false; cur = null; markHere(m.id);
      try { window.STUDY_MUSIC && STUDY_MUSIC.duck && STUDY_MUSIC.duck(false); } catch (e) { }
      if (!window.STUDY_PAUSED) try { window.dispatchEvent(new CustomEvent('study-hold', { detail: { on: false } })); } catch (e) { }
      try { const c = client(); if (c) await c.from('study_log').upsert({ key: 'msg:' + m.id, kind: 'msg', t: new Date(m.t).toISOString(), data: { ...m, seen: Date.now(), seenOn: document.title } }); } catch (e) { }
      setTimeout(check, 500);   // another one waiting?
    };
  }

  /* Dec 8 (Dylan: "can we make the announcement sound like the good voice instead of the default robot voice"): the Today page makes
     typed messages in the same Kokoro voice on the grown-up's device and saves the sound as study_log kind 'msgaudio' (key in
     m.audioKey / P.audioKey). Fixed lines (the pause screen, quick messages, "A message from Dad.") are recordings in voice/. */
  let curAudio = null;
  const stopAudio = () => { try { if (curAudio) { curAudio.pause(); curAudio = null; } } catch (e) { } };
  async function fetchAudio(key) { try { const c = client(); if (!c || !key) return null; const { data } = await c.from('study_log').select('data').eq('key', key).maybeSingle(); return data && data.data && data.data.audio || null; } catch (e) { return null; } }
  function playOr(url, text) { stopAudio(); if (!url) return speak(text); try { speechSynthesis.cancel(); } catch (e) { } const a = new Audio(url); curAudio = a; a.play().catch(() => { curAudio = null; speak(text); }); }
  /* Dec 8 (Dylan: "can I hear what it will sound like before i send it to him"): the Today page plays the same ding and words here */
  window.STUDY_MSG_PREVIEW = m => { const said = m.bot ? m.text : `A message from ${(m.from || 'your grown-up').trim()}. ${m.text}`; ding(); setTimeout(() => playOr(m.audio || null, said), 1300); };
  /* ---------- ⏸️ paused by a grown-up ---------- */
  let pauseShown = null, localOff = 0, pauseC = null;
  try { localOff = +localStorage.getItem('study-pause-off') || 0; } catch (e) { }   // Dec 11: remembered, so another page doesn't pause him again
  const pauseOffHere = at => { localOff = at; try { localStorage.setItem('study-pause-off', String(at)); } catch (e) { } };
  /* Dec 11, 2026 (Dylan: "let's just add the feature for him to unpause it himself and just tell me if he does"): ▶ I'm back on the
     pause screen. It ends the pause on his iPad, saves it for the Today page (study_log help 'gpause' with by: 'kid', so the timeline
     and paused time work like your Resume) and emails you. */
  async function kidResume(P) {
    pauseOffHere(P.at); pauseOff();
    const to = Date.now(), id = 'kidresume-' + P.at;
    try { const c = pauseC || client(); if (c) await c.from('study_log').upsert({ key: 'help:' + id, kind: 'help', t: new Date(P.at).toISOString(), data: { id, t: P.at, what: 'gpause', from: P.at, to, why: P.why || '', by: 'kid' } }); } catch (e) { }
    try { if (window.STUDY_NOTIFY) STUDY_NOTIFY(`▶️ ${(((JSON.parse(localStorage.getItem('study-profile') || '{}')) || {}).name || 'He').trim()} ended the pause himself`, [['Paused', new Date(P.at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) + (P.why ? ` · “${P.why}”` : '')], ['He came back', new Date(to).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })], ['See his day', new URL('today.html', location.href).href]]); } catch (e) { }
  }
  function pauseOn(P) {
    window.STUDY_PAUSED = true; if (pauseShown && pauseShown.at === P.at) return;
    pauseOff(true); window.STUDY_PAUSED = true; css(); pauseShown = P;
    try { speechSynthesis.cancel(); } catch (e) { }
    [...document.querySelectorAll('audio, video')].forEach(el => { try { if (!el.paused) el.pause(); } catch (e) { } });
    try { window.STUDY_MUSIC && STUDY_MUSIC.duck && STUDY_MUSIC.duck(true); } catch (e) { }
    try { window.dispatchEvent(new CustomEvent('study-hold', { detail: { on: true } })); } catch (e) { }
    const w = document.createElement('div'); w.id = 'studyPause'; w.setAttribute('data-free', '');
    const why = String(P.why || '').trim();
    w.innerHTML = `<div class="pb"><div class="pi">⏸️</div><h2>Your work is paused</h2>${why ? `<p class="pw">${esc(why)}</p>` : ''}<p class="pt">Everything is saved. It will start again right where you left off.</p><button type="button" class="pback" data-free>▶ I’m back</button></div><button type="button" class="phold" data-free>🔒</button>`;
    document.body.appendChild(w);
    const whyS = why && !/[.!?]$/.test(why) ? why + '.' : why, said = `Your work is paused. ${whyS} Everything is saved. It will start again right where you left off.`;
    (P.audioKey ? fetchAudio(P.audioKey) : Promise.resolve(null)).then(u => { if (pauseShown === P) playOr(u, said); });
    w.querySelector('.pback').onclick = () => kidResume(P);
    const hb = w.querySelector('.phold'); hb.onpointerdown = e => { e.preventDefault(); hb._t = setTimeout(() => { pauseOffHere(P.at); pauseOff(); }, 3000); };
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => hb.addEventListener(ev, () => clearTimeout(hb._t)));
  }
  function pauseOff(quiet) {
    const w = document.getElementById('studyPause'); if (!w && !pauseShown) { window.STUDY_PAUSED = false; return; }
    if (w) w.remove(); stopAudio(); const was = pauseShown; pauseShown = null; window.STUDY_PAUSED = false;
    if (quiet) return;
    try { window.STUDY_MUSIC && STUDY_MUSIC.duck && STUDY_MUSIC.duck(false); } catch (e) { }
    try { window.dispatchEvent(new CustomEvent('study-hold', { detail: { on: false } })); } catch (e) { }
    if (was) speak('Welcome back! Let’s keep going.');
  }
  async function pauseCheck(c) {
    pauseC = c;
    try { const { data, error } = await c.from('study_state').select('data').eq('key', 'pause').maybeSingle(); if (error) return;
      const P = data && data.data, live = P && P.on && (!P.until || Date.now() < P.until) && P.at !== localOff;
      if (live) pauseOn(P); else pauseOff();
    } catch (e) { }
  }
  /* Dec 8, 2026 (Dylan: "an undo button so it doesn't send if we change our mind"): the Today page's ↩️ Undo deletes the message.
     If it's already up on his screen, close it quietly (no seen saved) once it's gone. */
  async function undoneCheck() {
    if (busy || !cur) return; busy = true; const m = cur;
    try { const c = client(); if (!c) return; const { data, error } = await c.from('study_log').select('key').eq('key', 'msg:' + m.id).maybeSingle(); if (error || data || cur !== m) return;
      const w = document.getElementById('studyMsg'); try { speechSynthesis.cancel(); } catch (e) { } stopAudio(); if (w) w.remove(); open = false; cur = null; markHere(m.id);
      try { window.STUDY_MUSIC && STUDY_MUSIC.duck && STUDY_MUSIC.duck(false); } catch (e) { }
      if (!window.STUDY_PAUSED) try { window.dispatchEvent(new CustomEvent('study-hold', { detail: { on: false } })); } catch (e) { }
    } catch (e) { } finally { busy = false; }
  }
  /* Dec 10, 2026 (Dylan: "When the child sends a picture and it hasn't been acknowledged (add * or done (no star)) I want a banner at the
     top of the screen saying 'Your child added a book'"): on a grown-up login, every Study page (not in a frame, not his screens) gets a
     yellow bar pinned to the top while a 📸 book picture he sent in the last 45 days isn't handled yet (Add ⭐ / Done (no star) on Reading
     Stars). Tap = Reading Stars' 📸 list. Checked every 30 s. (Replaces the Today page's own notice.) */
  let picAt = 0;
  async function picBar(c) {
    if (Date.now() - picAt < 29000) return; picAt = Date.now();
    try { if (window.parent !== window || sessionStorage.getItem('study-testday') || (window.STUDY_TRYING && STUDY_TRYING())) return; } catch (e) { }
    let n = 0;
    try { const { data, error } = await c.from('study_log').select('t,done:data->>done').eq('kind', 'bookpic').gte('t', new Date(Date.now() - 45 * 864e5).toISOString()); if (error) return; n = (data || []).filter(r => !r.done).length; } catch (e) { return; }
    let bar = document.getElementById('studyPicBar');
    if (!n) { if (bar) bar.remove(); return; }
    if (!document.getElementById('studyPicCss')) { const st = document.createElement('style'); st.id = 'studyPicCss';
      st.textContent = `#studyPicBar { position:sticky; top:0; z-index:9000; display:block; margin:0; padding:12px 18px; background:#3B2A05; border-bottom:3px solid #FBBF24; color:#FDE68A; font:700 19px Fredoka,sans-serif; text-decoration:none; text-align:center; animation:studyPicPulse 2s ease-in-out infinite; }
        #studyPicBar small { display:block; font:600 14px Andika,sans-serif; color:#FCD34D; }
        @keyframes studyPicPulse { 0%,100% { background:#3B2A05; } 50% { background:#5A3F07; } }
        body.kid #studyPicBar, body.onkid #studyPicBar, body.embed #studyPicBar, body.gated #studyPicBar, body.authwait #studyPicBar { display:none !important; }`;
      document.head.appendChild(st); }
    if (!bar) { bar = document.createElement('a'); bar.id = 'studyPicBar'; bar.href = 'reading.html#pPicsCard'; bar.setAttribute('role', 'status');
      bar.addEventListener('click', e => { const card = document.getElementById('pPicsCard'); if (card && /reading\.html$/.test(location.pathname)) { e.preventDefault(); card.scrollIntoView({ behavior: 'smooth', block: 'start' }); } });
      document.body.prepend(bar); }
    bar.innerHTML = `📸 Your child added a book${n > 1 ? ` (${n} pictures)` : ''}! Tap to add his star →<small>Type the book’s name and tap Add ⭐, or Done (no star).</small>`;
  }
  /* Dec 10, 2026 (Dylan: "If his rushing for the day gets to 25% I need an announcement made to him that he has lost 15 minutes of
     youtube time. (He's been warned about the rushing so he doesn't need a warning) if he gets 50% - 30 minutes, and so on… I need this
     also told to me on the website… and put on the daily summary"):
     📺 YouTube loss. On his login, about once a minute, his iPad works out today's 🏃 Rushing exactly like the Today page (every saved
     try today: sheet / fixup / check results, not testing, not removed; taps marked over ÷ taps not blocked). Every 25% = 15 min of his
     1 hour gone (25% → 15, 50% → 30, 75% → 45, 100% → 60). Only once he has 20+ taps today (so 1 rushed tap out of 3 can't do it).
     A level, once reached, stays lost for the day even if the % comes back down.
     Each level saved once as study_log kind 'ytloss', key ytloss:<day>:<level>, data { day, level, mins (total lost), pct, over, taps, t,
     msgId, undone? }. A grown-up's ↩️ Give it back sets undone (the row stays, so it never fires again that day).
     The announcement is a normal 🤖 message (kind 'msg', bot) so it pops up the same way, reads out loud and shows "Seen" on the Today page. */
  const YT = { from: '2026-12-11', step: 25, per: 15, max: 60, minTaps: 20 };
  const ymdL = d => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
  let ytAt = 0;
  async function ytCheck(c) {
    if (Date.now() - ytAt < 55000) return; ytAt = Date.now();
    const day = ymdL(Date.now()); if (day < YT.from) return;
    try { if (window.parent !== window || (window.STUDY_TRYING && STUDY_TRYING())) return; } catch (e) { }
    const from = new Date(day + 'T00:00:00'), to = new Date(from); to.setDate(to.getDate() + 1);
    const [{ data: rows, error }, { data: rm }, { data: had, error: e2 }] = await Promise.all([
      c.from('study_log').select('kind,id:data->>id,tool:data->>tool,testing:data->testing,taps:data->taps').in('kind', ['sheet', 'fixup', 'check']).gte('t', from.toISOString()).lt('t', to.toISOString()),
      c.from('study_state').select('data').eq('key', 'rmsheets').maybeSingle(),
      c.from('study_log').select('key').eq('kind', 'ytloss').gte('t', from.toISOString()).lt('t', to.toISOString())]);
    if (error || e2) return;
    const RM = new Set((rm && rm.data && rm.data.ids) || []);
    let over = 0, taps = 0;
    (rows || []).forEach(r => { if (r.testing || (r.kind === 'sheet' && RM.has(r.id))) return; const R = window.STUDY_RUSH ? STUDY_RUSH({ ...r, tool: r.tool }) : { o: 0, n: 0 }; over += R.o; taps += R.n; });
    if (taps < YT.minTaps) return;
    const pct = Math.round(100 * over / taps), level = Math.min(Math.floor(pct / YT.step), YT.max / YT.per);
    const done = new Set((had || []).map(r => +String(r.key).split(':').pop()));
    const todo = []; for (let L = 1; L <= level; L++) if (!done.has(L)) todo.push(L);
    if (!todo.length) return;
    const top = Math.max(...todo), mins = top * YT.per, more = todo.length * YT.per, t = Date.now(), id = 'yt' + t.toString(36);
    const text = mins >= YT.max ? `You are still rushing. You did not wait for the iPad to finish talking. You lost all of your YouTube time today.`
      : top === todo.length ? `You are rushing. You did not wait for the iPad to finish talking. You lost ${mins} minutes of YouTube time today.`
      : `You are still rushing. You did not wait for the iPad to finish talking. You lost ${more} more minutes of YouTube time. That is ${mins} minutes gone today.`;
    const loss = todo.map(L => ({ key: `ytloss:${day}:${L}`, kind: 'ytloss', t: new Date(t).toISOString(), data: { day, level: L, mins: L * YT.per, pct, over, taps, t, msgId: id } }));
    const r1 = await c.from('study_log').upsert(loss, { onConflict: 'key', ignoreDuplicates: true }); if (r1.error) return;
    await c.from('study_log').upsert({ key: 'msg:' + id, kind: 'msg', t: new Date(t).toISOString(), data: { id, t, text, bot: true, ytloss: top, ytMins: mins } });
  }
  /* Dec 10, 2026: 🎁 reading rewards (rewards.js). When a kept star makes a new reward, his iPad tells him there's a surprise, never
     what it is ("I don't want him to know what the reward is, just that there is a reward"). One 🤖 message per reward
     (key msg:rw-<rid>, so it's said once on any device). Only rewards earned in the last 7 days and not given yet. */
  let rwAt = 0;
  async function rwCheck(c) {
    if (Date.now() - rwAt < 55000 || !window.RW) return; rwAt = Date.now();
    try { if (window.parent !== window || (window.STUDY_TRYING && STUDY_TRYING())) return; } catch (e) { }
    const { R, S } = await RW.loadState(c), X = RW.compute(R, S);
    const fresh = X.owed.filter(x => x.at > Date.now() - 7 * 864e5).sort((a, b) => a.at - b.at); if (!fresh.length) return;
    const keys = fresh.map(x => 'msg:rw-' + x.rid.replace(/:/g, '-'));
    const { data: had, error } = await c.from('study_log').select('key').in('key', keys); if (error) return;
    const have = new Set((had || []).map(r => r.key));
    for (const x of fresh) { const key = 'msg:rw-' + x.rid.replace(/:/g, '-'); if (have.has(key)) continue;
      const t = Date.now(), id = key.slice(4);
      await c.from('study_log').upsert({ key, kind: 'msg', t: new Date(t).toISOString(), data: { id, t, bot: true, rw: x.rid, text: 'You earned a surprise for reading! 🎁 Tell a grown-up.' } }, { onConflict: 'key', ignoreDuplicates: true }); }
  }
  async function check() {
    if (busy || document.hidden) return; if (open) return undoneCheck(); busy = true;
    try {
      const c = client(); if (!c) return;
      if (kid === null) { const { data } = await c.auth.getSession(); const em = data && data.session && data.session.user && data.session.user.email || ''; if (!em) return; kid = /@kids\./i.test(em); }
      if (!kid) { await picBar(c); return; }   // Dec 10: grown-up → the 📸 book picture bar
      try { if (sessionStorage.getItem('study-testday')) return; } catch (e) { }
      await pauseCheck(c);
      if (!window.STUDY_PAUSED) try { await ytCheck(c); } catch (e) { }   // Dec 10: 📺 YouTube loss for rushing
      if (!window.STUDY_PAUSED) try { await rwCheck(c); } catch (e) { }   // Dec 10: 🎁 reading reward surprise
      const since = new Date(Date.now() - 6 * 3600e3).toISOString();
      const { data, error } = await c.from('study_log').select('data').eq('kind', 'msg').gte('t', since).order('t'); if (error) return;   // messages are small (the sound is saved apart, kind msgaudio)
      const here = seenHere(), m = (data || []).map(r => r.data).find(x => x && x.id && x.text && !x.seen && !here.includes(x.id));
      if (m) show(m);
    } catch (e) { } finally { busy = false; }
  }
  const start = () => { setTimeout(check, 1500); setInterval(check, 8000); document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
