/* The Study: 🎁 reading rewards. Added Dec 10, 2026.
   Dylan: "5 stars, he can pick one candy item / ice cream / or something from the store or a $ toy amount… 10 stars = 30 more minutes
   of youtube, 15 stars = 30 more minutes of being awake on a weekday, 30 stars = Mcdonalds coupon he can exchange any weekday… He has
   to tell his parents prior to dinner time… 60 stars = Fortnite Vbucks card. I need a way to 'redeem' or mark off that he got his
   reward. 30 stars and 60 stars can stay for the whole month… Everything else falls off at the beginning of the week. I don't want
   him to know what the reward is, just that there is a reward." Then: more than one book a day is fine (each new book has its own
   quiz), a book he already has a star for never earns another; don't push him to read more ("Let it be his choice").
   Rules:
   - A star counts toward a reward only once it's KEPT: he passed its 📚 book quiz (entry.quiz.ok), or a grown-up tapped Count it
     (entry.count, for a book with no quiz). Until then it's waiting. A failed quiz never counted, so nothing is ever taken back.
   - Weekly (Sun–Sat) by the day he READ it: 5 / 10 / 15. Monthly by the month he read it: 30 / 60. Every kept star counts in both.
     Friday/weekend books are quizzed Monday and still count for the week they were read.
   - Counts start over each week / month. A reward he earned but hasn't been given stays owed until a grown-up marks it Given.
   - 🍟 coupon: after Given, his Reading Stars page shows it until a grown-up marks it Used, or the month it was given ends.
   Saved: study_state "rewards" = { given: { <rid>: t }, used: { <rid>: t } }. rid = w:<sunday>:<n> or m:<YYYY-MM>:<n>.
   Starts with the week of Sun Dec 6, 2026 (stars read before that don't count).
   Dec 10, 4:29 PM (Dylan: "build in a disable / enable feature for the rewards. Idk if i want this enabled atm"): rewards.on (off until a
   grown-up turns it on on the Today page → ⭐ Optional → 🎁 Earned Rewards). While off: no surprise pop-ups, nothing about rewards on his
   screen (coupons hidden too), nothing in the day summary, and nothing to give. Turning it on sets onAt: only rewards earned after that
   count, so stars he kept while it was off never set off a pile of surprises at once. Stars still count toward his totals either way. */
(function () {
  const FROM = '2026-12-06';
  const WEEK = [
    { n: 5, em: '🍬', name: 'Pick a treat', what: 'He picks one: a candy, ice cream, something from the store, or a toy (up to $5).' },
    { n: 10, em: '📺', name: '+30 min YouTube', what: '30 more minutes of YouTube (on top of his hour).' },
    { n: 15, em: '🌙', name: '+30 min awake', what: '30 more minutes awake on a weekday night.' }];
  const MONTH = [
    { n: 30, em: '🍟', name: 'McDonald’s coupon', coupon: true, what: 'A McDonald’s coupon for any weekday. He has to tell a grown-up before dinner that he wants to use it.' },
    { n: 60, em: '🎮', name: 'V-Bucks card', what: 'A Fortnite V-Bucks card.' }];
  const pad = n => String(n).padStart(2, '0');
  const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const toDate = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
  const sunOf = s => { const d = toDate(s); d.setDate(d.getDate() - d.getDay()); return ymd(d); };
  const monOf = s => s.slice(0, 7);
  const isStar = e => e && !e.del && !e.again && e.d && e.d >= FROM;
  const keptAt = e => e.count ? e.count : e.quiz && e.quiz.ok ? (e.u || e.t || 0) : 0;
  const tierOf = rid => { const [p, , n] = rid.split(':'); return (p === 'w' ? WEEK : MONTH).find(x => x.n === +n); };
  const monthEnd = t => { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth() + 1, 1).getTime(); };

  /* R = study_state "reading", S = study_state "rewards", now = ms */
  function compute(R, S, now = Date.now()) {
    S = S || {}; const given = S.given || {}, used = S.used || {}, on = !!S.on, onAt = S.onAt || 0;
    const all = Object.entries((R && R.log) || {}).filter(([, e]) => isStar(e)).map(([id, e]) => ({ id, ...e }));
    const kept = all.filter(e => keptAt(e)).map(e => ({ ...e, at: keptAt(e) }));
    const waiting = all.filter(e => !keptAt(e) && !(e.quiz && !e.quiz.ok));
    const earned = [];
    const tally = (key, list, tiers, p) => { const L = list.slice().sort((a, b) => a.at - b.at);
      tiers.forEach(T => { if (L.length < T.n) return; const rid = `${p}:${key}:${T.n}`;
        const x = { rid, ...T, period: key, kind: p, at: L[T.n - 1].at, given: given[rid] || 0, used: used[rid] || 0 };
        if (T.coupon && x.given && !x.used && now >= monthEnd(x.given)) x.expired = monthEnd(x.given);
        if (!x.given && (!on || x.at < onAt)) return;   // off, or earned before it was turned on: not a reward
        earned.push(x); }); };
    const byW = {}, byM = {};
    kept.forEach(e => { (byW[sunOf(e.d)] = byW[sunOf(e.d)] || []).push(e); (byM[monOf(e.d)] = byM[monOf(e.d)] || []).push(e); });
    Object.entries(byW).forEach(([k, L]) => tally(k, L, WEEK, 'w'));
    Object.entries(byM).forEach(([k, L]) => tally(k, L, MONTH, 'm'));
    earned.sort((a, b) => b.at - a.at);
    const today = ymd(new Date(now)), wk = sunOf(today), mo = monOf(today);
    const cnt = (L, f) => L.filter(f).length;
    const cur = { week: wk, month: mo,
      keptW: cnt(kept, e => sunOf(e.d) === wk), waitW: cnt(waiting, e => sunOf(e.d) === wk),
      keptM: cnt(kept, e => monOf(e.d) === mo), waitM: cnt(waiting, e => monOf(e.d) === mo) };
    cur.nextW = WEEK.find(T => cur.keptW < T.n) || null; cur.nextM = MONTH.find(T => cur.keptM < T.n) || null;
    return { on, onAt, kept, waiting, earned, cur,
      owed: earned.filter(x => !x.given),
      coupons: on ? earned.filter(x => x.coupon && x.given && !x.used && !x.expired) : [] };
  }
  async function loadState(sb) {
    const { data, error } = await sb.from('study_state').select('key,data').in('key', ['reading', 'rewards']); if (error) throw error;
    const o = {}; (data || []).forEach(r => { o[r.key] = r.data; }); return { R: o.reading || { log: {} }, S: o.rewards || {} };
  }
  /* grown-up: mark Given / Used (or undo with on = false). Fetch + merge so two devices don't undo each other. */
  async function mark(sb, what, rid, on = true) {
    const { data, error } = await sb.from('study_state').select('data').eq('key', 'rewards').maybeSingle(); if (error) throw error;
    const S = (data && data.data) || {}; S.given = S.given || {}; S.used = S.used || {};
    if (on) S[what][rid] = Date.now(); else { delete S[what][rid]; if (what === 'given') delete S.used[rid]; }
    const r = await sb.from('study_state').upsert({ key: 'rewards', data: S, updated_at: new Date().toISOString() }); if (r.error) throw r.error; return S;
  }
  /* grown-up: Count it, for a star whose book has no quiz (or undo). Same entry fields reading.html merges by (u = changed). */
  async function countStar(sb, id, on = true) {
    const { data, error } = await sb.from('study_state').select('data').eq('key', 'reading').maybeSingle(); if (error) throw error;
    const R = (data && data.data) || { log: {} }; const e = R.log && R.log[id]; if (!e) throw new Error('That star isn’t there anymore.');
    const t = Date.now(); R.log[id] = { ...e, u: t }; if (on) R.log[id].count = t; else delete R.log[id].count;
    const r = await sb.from('study_state').upsert({ key: 'reading', data: R, updated_at: new Date().toISOString() }); if (r.error) throw r.error; return R;
  }
  async function setOn(sb, on) {
    const { data, error } = await sb.from('study_state').select('data').eq('key', 'rewards').maybeSingle(); if (error) throw error;
    const S = (data && data.data) || {}; S.on = !!on; if (on) S.onAt = Date.now(); else S.offAt = Date.now();
    const r = await sb.from('study_state').upsert({ key: 'rewards', data: S, updated_at: new Date().toISOString() }); if (r.error) throw r.error; return S;
  }
  window.RW = { setOn, FROM, WEEK, MONTH, compute, loadState, mark, countStar, sunOf, monOf, tierOf, monthEnd };
})();
