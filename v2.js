/* The Study v2 (Nov 29, 2026, Dylan: "swap to v2… push the changes and we'll adjust as we go").
   Loaded by spell.html, do.html, fixup.html, chores.html and index.html right after study-ui.js.

   v2 is a new way his day LOOKS and FEELS. It runs on the same pages, the same worksheets and the same Study database as v1, so his
   sight words, mastered words, points, money/clock levels and results are exactly the same in both. Nothing is copied or reset.

   Which version a device shows:
     1. This device's own choice, if it has one (localStorage study-v2-device = 'on' | 'off'). /worksheets/v2/ sets 'on';
        ?v2=0 on any Study page sets 'off'. Used to preview v2 on a grown-up's device.
     2. Otherwise, on his login: the choice on the grown-up's Today page (study state "ui" → localStorage study-ui {kid: 'v1'|'v2'}).
     3. Otherwise v1.
   v1 is untouched when v2 is off: everything below only runs with body.v2.

   What this file adds in v2:
     - Letters always from fixed sound files (sounds/l-<letter>.mp3 = "G.", sounds/ls-<letter>.mp3 = "G. Like goat."), never the
       iPad's voice, so C/G, "a" = "eye" and "capital F" can't happen. A grown-up's own recording of a letter still wins.
       (Made once with the open-source Kokoro voice, af_heart; checked letter by letter.)
     - The letter shows big on screen while it's said (window.v2Letter), just as it was shown to him (a, not Aa).
     - 🙋 I need help on every page of his: Come help me / I'm confused / I need a break (a 2-minute stretch break). Each one is
       saved as study_log kind 'help' so it shows on the grown-up's Today page, and emailed to the grown-up (results mailer) so the phone buzzes.
     - The worksheet frame: part dots with "Part N of M", the part title as a band at the top. */
(function () {
  const LS = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const J = k => { try { return JSON.parse(LS(k) || 'null'); } catch (e) { return null; } };
  const PAGE = location.pathname.split('/').pop() || 'index.html';
  const EMBED = new URLSearchParams(location.search).get('embed') === '1' && window.parent !== window;
  try {
    const q = new URLSearchParams(location.search);
    if (q.has('v2')) {
      localStorage.setItem('study-v2-device', q.get('v2') === '0' ? 'off' : 'on');
      const u = new URL(location.href); u.searchParams.delete('v2'); history.replaceState(history.state, '', u.pathname + (u.search || '') + u.hash);
    }
  } catch (e) { }
  function v2On() {
    const d = LS('study-v2-device'); if (d === 'on') return true; if (d === 'off') return false;
    return LS('study-role') === 'kid' && ((J('study-ui') || {}).kid === 'v2');
  }
  window.STUDY_V2 = v2On();
  const mark = () => document.body && document.body.classList.toggle('v2', !!window.STUDY_V2);
  mark();
  // spell.html calls this after it pulls the Study's settings (the grown-up may have just switched him): true = it changed
  window.studyV2Refresh = () => { const on = v2On(); if (on === window.STUDY_V2) return false; window.STUDY_V2 = on; mark(); return true; };

  /* ---------- Letters from fixed sound files ---------- */
  const BASE = (() => { try { return new URL('.', document.currentScript.src).href; } catch (e) { return ''; } })();
  window.letterRec = (kind, ch, voices) => {
    ch = String(ch || '').toLowerCase();
    const mine = voices && voices[kind + ':' + ch]; if (mine) return mine;
    if (!window.STUDY_V2 || !/^[a-z]$/.test(ch) || (kind !== 'l' && kind !== 'ls')) return '';
    return `${BASE}sounds/${kind}-${ch}.mp3?v=4`;   // ?v=2 (Nov 30): letter clips re-cut, so iPads fetch the new ones
  };
  // warm the browser's cache once a day so the letters play right away (about 400 KB)
  if (window.STUDY_V2 && PAGE === 'spell.html') setTimeout(() => {
    try { if (LS("study-v2-warm") === new Date().toDateString() + ":4") return; localStorage.setItem("study-v2-warm", new Date().toDateString() + ":4"); } catch (e) { }
    'abcdefghijklmnopqrstuvwxyz'.split('').forEach(c => ['l', 'ls'].forEach(k => fetch(`${BASE}sounds/${k}-${c}.mp3?v=4`).catch(() => { })));
  }, 4000);
  /* the letter, big, while it's said */
  let bubT = 0;
  window.v2Letter = ch => {
    if (!window.STUDY_V2 || !/^[a-z]$/i.test(String(ch || ''))) return;
    let b = document.getElementById('v2Letter');
    if (!b) { b = document.createElement('div'); b.id = 'v2Letter'; b.setAttribute('aria-hidden', 'true'); b.setAttribute('data-free', ''); document.body.appendChild(b); }
    b.textContent = String(ch);   // Nov 30: just the letter as he sees it (was “Aa” for every letter)
    b.classList.remove('show'); void b.offsetWidth; b.classList.add('show');
    clearTimeout(bubT); bubT = setTimeout(() => b.classList.remove('show'), 1500);
  };

  /* ---------- 🙋 I need help ---------- */
  const sbGet = () => {
    try { if (typeof sbClient === 'function') { const c = sbClient(); if (c) return c; } } catch (e) { }
    try { if (typeof cloud !== 'undefined' && cloud.sb) return cloud.sb; } catch (e) { }
    try { if (window.__bugSb) return window.__bugSb; if (window.supabase && typeof SB_URL !== 'undefined') return (window.__bugSb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { storageKey: 'study-auth', persistSession: true, autoRefreshToken: false } })); } catch (e) { }
    return null;
  };
  async function putHelp(rec) {
    const sb = sbGet(); if (!sb) return false;
    try { const { data } = await sb.auth.getSession(); if (!data || !data.session) return false;
      const r = await sb.from('study_log').upsert({ key: 'help:' + rec.id, kind: 'help', t: new Date(rec.t).toISOString(), data: rec }); if (r.error) throw r.error; return true; } catch (e) { console.warn('help', e); return false; }
  }
  async function sendHelp(rec) {
    if (await putHelp(rec)) return true;
    try { const box = J('study-help-outbox') || []; box.push(rec); localStorage.setItem('study-help-outbox', JSON.stringify(box.slice(-20))); } catch (e) { }
    return false;
  }
  const helpRetry = async () => { const box = J('study-help-outbox') || []; if (!box.length) return; const left = []; for (const r of box) if (!(await putHelp(r))) left.push(r); try { localStorage.setItem('study-help-outbox', JSON.stringify(left)); } catch (e) { } };
  setTimeout(helpRetry, 6000); window.addEventListener('online', helpRetry);
  /* Email to the grown-up's phone (Nov 29, Dylan picked option 1): the same Google Apps Script mailer as the results emails, from his
     Gmail to his Gmail, so Gmail's notification buzzes the phone. Help requests and the start of a break; not when a grown-up is
     testing (Try it / Test day); "(preview)" in the subject when it's a grown-up's device previewing v2. Unsent ones wait in
     study-help-mail-outbox and go when the internet is back. */
  const MAILER_URL = 'https://script.google.com/macros/s/AKfycbzbr4Wpw4mrT6MbTViKI3K7PxLnp1avmygg0E5_imNpjTaF_Za6smj70ay-e1tKEJQr/exec';
  async function mailPost(payload) {
    const go = opts => { const c = new AbortController(), t = setTimeout(() => c.abort(), 20000); return fetch(MAILER_URL, { ...opts, signal: c.signal }).finally(() => clearTimeout(t)); };
    try { const r = await go({ method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: payload, redirect: 'follow' }); let j = {}; try { j = await r.json(); } catch (e) { } return r.ok && (j.success === 'true' || j.success === true); }
    catch (e) { if (e && e.name === 'AbortError') return false; try { await go({ method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: payload }); return true; } catch (e2) { return false; } }
  }
  function helpMail(rec) {
    if (rec.testing || rec.ended) return;
    const name = ((J('study-profile') || {}).name || 'He').trim(), kid = rec.who === 'kid';
    const subject = `${kid ? '' : '(preview) '}${rec.what === 'break' ? `🧘 ${name} is taking a 2-minute break` : `🙋 ${name} needs help: ${rec.label}`}`;
    const where = [rec.title, rec.part].filter(Boolean).join(' · ') || (rec.page === 'spell.html' ? 'His start screen' : rec.page);
    const payload = JSON.stringify({ subject, rows: [['What', rec.what === 'break' ? 'Stretch break (2 minutes)' : rec.label], ['Where', where], ['When', new Date(rec.t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })], ['See his day', 'https://thatonedrawer.com/worksheets/today.html']], attachments: [] });
    mailPost(payload).then(ok => { if (ok) return; try { const box = J('study-help-mail-outbox') || []; box.push(payload); localStorage.setItem('study-help-mail-outbox', JSON.stringify(box.slice(-10))); } catch (e) { } });
  }
  const mailRetry = async () => { const box = J('study-help-mail-outbox') || []; if (!box.length) return; const left = []; for (const pl of box) if (!(await mailPost(pl))) left.push(pl); try { localStorage.setItem('study-help-mail-outbox', JSON.stringify(left)); } catch (e) { } };
  setTimeout(mailRetry, 8000); window.addEventListener('online', mailRetry);
  function where() {
    const out = { page: PAGE, title: document.title };
    try { if (typeof A !== 'undefined' && A) { out.aid = A.id; out.title = A.title; out.tool = A.tool; } } catch (e) { }
    try { if (typeof PARTS !== 'undefined' && typeof partIdx !== 'undefined' && PARTS[partIdx]) out.part = PARTS[partIdx].name; } catch (e) { }
    try { const q = new URLSearchParams(location.search); if (!out.aid && q.get('cid')) { out.aid = q.get('cid'); out.title = q.get('from') || 'Spelling Fix-Up'; out.tool = 'fixup'; } } catch (e) { }
    return out;
  }
  const helpSay = t => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.rate = 0.95; u.__bug = true; speechSynthesis.speak(u); } catch (e) { } };
  const HELP = [['come', '🙋', 'Come help me'], ['confused', '😕', 'I’m confused'], ['break', '🧘', 'I need a break']];
  let helpOpen = false;
  window.openHelp = function () {
    if (helpOpen) return; helpOpen = true;
    const w = document.createElement('div'); w.id = 'v2Help'; w.setAttribute('data-free', ''); w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'I need help');
    w.innerHTML = `<div class="v2h-box"><h3>What do you need?</h3><div class="v2h-picks">${HELP.map(([k, ic, t]) => `<button type="button" data-help="${k}"><span aria-hidden="true">${ic}</span>${t}</button>`).join('')}</div><button type="button" class="v2h-x">Never mind</button></div>`;
    document.body.appendChild(w);
    helpSay('What do you need?');
    const close = () => { helpOpen = false; w.remove(); try { speechSynthesis.cancel(); } catch (e) { } };
    w.querySelector('.v2h-x').onclick = close;
    w.querySelector('.v2h-picks').onclick = async e => {
      const b = e.target.closest('[data-help]'); if (!b) return;
      const k = b.dataset.help, lab = HELP.find(x => x[0] === k)[2], t = Date.now();
      const rec = { id: t.toString(36), t, what: k, label: lab, ...where(), who: LS('study-role') || '', testing: (() => { try { return sessionStorage.getItem('study-testday') === '1' || new URLSearchParams(location.search).get('try') === '1'; } catch (x) { return false; } })() };
      helpMail(rec);
      if (k === 'break') { close(); sendHelp(rec); startBreak(rec); return; }
      const box = w.querySelector('.v2h-box'); box.innerHTML = '<h3>Sending…</h3>';
      const ok = await sendHelp(rec);
      box.innerHTML = `<div class="v2h-done" aria-hidden="true">✓</div><h3>${ok ? 'Your grown-up got your message.' : 'Saved! It will send when the internet is back.'}</h3><p>“${lab}”. Your work is saved.</p><button type="button" class="v2h-ok">OK</button>`;
      helpSay(ok ? 'Your grown-up got your message. Your work is saved.' : 'Saved. It will send when the internet is back.');
      box.querySelector('.v2h-ok').onclick = close; setTimeout(() => { if (w.isConnected) close(); }, 8000);
    };
  };
  function startBreak(rec) {
    const MS = 2 * 60 * 1000, end = Date.now() + MS;
    const w = document.createElement('div'); w.id = 'v2Break'; w.setAttribute('data-free', ''); w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'Stretch break');
    w.innerHTML = `<div class="v2b-in"><p class="v2b-h">Stretch break</p><div class="v2b-t">2:00</div><p class="v2b-s">Reach up high. Touch your toes. Get some water.</p><button type="button" class="v2b-back">I’m back</button><p class="v2b-n">Your work is saved. You’ll go right back to where you were.</p></div>`;
    document.body.appendChild(w);
    try { document.querySelectorAll('audio').forEach(a => a.pause()); } catch (e) { }
    helpSay('Stretch break! Reach up high. Touch your toes. Get some water.');
    const tick = () => { const s = Math.max(0, Math.ceil((end - Date.now()) / 1000)); w.querySelector('.v2b-t').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; if (!s) { clearInterval(iv); w.querySelector('.v2b-s').textContent = 'Break’s over. Tap I’m back when you’re ready.'; helpSay('Break is over. Tap I’m back when you’re ready.'); } };
    const iv = setInterval(tick, 500);
    w.querySelector('.v2b-back').onclick = () => { clearInterval(iv); w.remove(); try { speechSynthesis.cancel(); } catch (e) { } sendHelp({ ...rec, ended: Date.now(), secs: Math.round((Date.now() - rec.t) / 1000) }); };
  }
  function addHelp() {
    if (!window.STUDY_V2 || EMBED || PAGE === 'index.html' || PAGE === 'today.html') return;
    if (LS('study-role') !== 'kid' && LS('study-v2-device') !== 'on') return;   // grown-up screens don't need it (unless previewing v2)
    if (document.getElementById('v2HelpBtn')) return;
    const tools = document.getElementById('studyTools'); if (!tools) return setTimeout(addHelp, 400);
    const b = document.createElement('button'); b.type = 'button'; b.id = 'v2HelpBtn'; b.setAttribute('data-free', ''); b.innerHTML = '🙋 I need help';
    b.onclick = () => window.openHelp(); tools.insertBefore(b, tools.firstChild);
    const pad = () => { const n = document.getElementById('tod-nav'); if (n) n.style.paddingRight = (tools.offsetWidth + 24) + 'px'; };   // keep the top bar's own links clear of the wider tool row
    pad(); setTimeout(pad, 300); setTimeout(pad, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(addHelp, 50)); else setTimeout(addHelp, 50);

  /* ---------- the worksheet frame: dots + "Part N of M" ---------- */
  function watchProg() {
    const p = document.getElementById('prog'); if (!p) return;
    const upd = () => { const s = [...p.children], i = s.findIndex(x => x.classList.contains('now')); p.dataset.of = s.length > 1 && i >= 0 ? `Part ${i + 1} of ${s.length}` : ''; s.forEach(x => { if (!x.title) x.title = x.textContent.trim(); }); };
    new MutationObserver(upd).observe(p, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); upd();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watchProg); else watchProg();

  /* ---------- Styles (v2 only) ---------- */
  const css = document.createElement('style');
  css.textContent = `
    body.v2 #v2HelpBtn { font:700 15px Fredoka, Figtree, system-ui, sans-serif; color:#33270C; background:#FBBF24; border:2px solid #17201A; border-radius:999px; padding:6px 14px; min-height:36px; cursor:pointer; box-shadow:0 2px 0 #17201A; }
    body.v2 #v2HelpBtn:active { transform:translateY(2px); box-shadow:none; }
    body.listening #v2HelpBtn { opacity:1 !important; }
    #v2Help { position:fixed; inset:0; z-index:99990; background:rgba(5,10,16,.78); display:flex; align-items:center; justify-content:center; padding:16px; }
    #v2Help .v2h-box { background:#16202B; color:#E5ECF4; border:3px solid #FBBF24; border-radius:24px; padding:20px; width:min(560px, 100%); text-align:center; font-family:Fredoka, system-ui, sans-serif; }
    #v2Help h3 { margin:2px 0 14px; font:700 28px Fredoka, sans-serif; }
    #v2Help .v2h-picks { display:flex; flex-direction:column; gap:10px; }
    #v2Help .v2h-picks button { display:flex; align-items:center; gap:14px; font:700 24px Fredoka, sans-serif; color:#E5ECF4; background:#1C2836; border:3px solid #2B3A4D; border-radius:18px; padding:14px 18px; cursor:pointer; text-align:left; }
    #v2Help .v2h-picks span { font-size:34px; line-height:1; }
    #v2Help .v2h-x, #v2Help .v2h-ok { margin-top:14px; font:700 20px Fredoka, sans-serif; border-radius:16px; padding:12px 22px; cursor:pointer; border:2px solid #2B3A4D; background:#1C2836; color:#E5ECF4; }
    #v2Help .v2h-ok { background:#3C7DD9; border-color:#3C7DD9; color:#fff; }
    #v2Help .v2h-done { font-size:64px; color:#34D399; line-height:1; }
    #v2Break { position:fixed; inset:0; z-index:99991; background:#0F2E25; color:#D1FAE5; display:flex; align-items:center; justify-content:center; text-align:center; font-family:Fredoka, system-ui, sans-serif; padding:20px; }
    #v2Break .v2b-h { font:700 30px Fredoka, sans-serif; margin:0; color:#34D399; }
    #v2Break .v2b-t { font:700 140px/1 Fredoka, sans-serif; margin:10px 0; color:#fff; }
    #v2Break .v2b-s { font:600 24px Fredoka, sans-serif; margin:0 0 20px; }
    #v2Break .v2b-n { font:500 16px Fredoka, sans-serif; opacity:.8; margin-top:14px; }
    #v2Break .v2b-back { font:700 26px Fredoka, sans-serif; color:#fff; background:#059669; border:3px solid #34D399; border-radius:20px; padding:14px 34px; cursor:pointer; }
    #v2Letter { position:fixed; top:70px; right:18px; z-index:9500; pointer-events:none; min-width:120px; height:120px; padding:0 14px; border-radius:24px; display:flex; align-items:center; justify-content:center;
      font:700 76px/1 Andika, Fredoka, system-ui, sans-serif; color:#fff; background:#1C2836; border:4px solid #3C7DD9; opacity:0; transform:scale(.85); transition:opacity .15s, transform .15s; }
    #v2Letter.show { opacity:1; transform:scale(1); }
    /* the worksheet frame */
    body.v2 .prog { display:flex !important; gap:8px; align-items:center; }
    body.v2 .prog span { font-size:0 !important; width:14px; height:14px; padding:0 !important; border-radius:7px; border:0 !important; background:#2B3A4D; transition:width .2s; }
    body.v2 .prog span.done { background:#34D399; }
    body.v2 .prog span.now { width:40px; background:#3C7DD9; }
    body.v2 .prog::after { content:attr(data-of); font:700 15px Fredoka, sans-serif; color:#9AABBF; margin-left:6px; white-space:nowrap; }
    body.v2.inpart #app .part-title { background:#16202B; border:1px solid #2B3A4D; border-radius:18px; padding:12px 16px; margin-bottom:14px; }
    body.v2.inpart #app .part-title h2 { font-size:30px; }
    body.v2.inpart #app .part-title p { font-size:19px; color:#C9D6E5; }
  `;
  document.head.appendChild(css);
})();
