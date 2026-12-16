/* bbplan.js — when brain breaks come on his day (Dec 16, 2026).
   Dylan: "his brain breaks are after each class section which I don't think is ideal. I think they should be after a set amount of
   assignments depending on his assignments per day". Before this, a break played after every finished subject, so a one-sheet subject
   (Math on 12/16) gave two breaks 3 minutes apart.

   Now: count today's items on his path (worksheets, Extra help, quiz, test, sight words, Mastered Words Test, Money and time, book quiz;
   NOT the ✍️ Stay on the Lines warm-up, NOT Gym Time, NOT optional/fun sheets), pick how many breaks from that count, and space them
   evenly. A break slides to a subject change if one is within BB_PLAN.snap items. Gym Time counts as one of the breaks (the planned
   break nearest to it is dropped). At least BB_PLAN.gapMin minutes between breaks (and after Gym Time); a break that comes too soon waits.
   Pure functions here so they can be tested in node; spell.html brainBreakCheck uses them. */
var BB_PLAN = {
  // [at least this many items, this many breaks], first match wins
  table: [[10, 3], [6, 2], [4, 1]],
  snap: 1,      // move a break up to 1 item to land on a subject change
  gapMin: 15    // minutes of work between breaks (and after Gym Time)
};

function bbCount(n) { for (const [min, b] of BB_PLAN.table) if (n >= min) return b; return 0; }

/* items: [{ seg }] in path order (counted items only). gymAt: number of counted items before Gym Time, or -1.
   Returns the break spots: a break plays once this many items are done (1 … n-1), increasing. */
function bbPlan(items, gymAt) {
  const n = items.length, b = bbCount(n); if (!b) return [];
  const cuts = []; for (let k = 1; k < n; k++) if (items[k].seg !== items[k - 1].seg) cuts.push(k);
  let spots = [];
  for (let i = 1; i <= b; i++) {
    const ideal = i * n / (b + 1); let p = Math.round(ideal);
    const near = cuts.filter(c => Math.abs(c - ideal) <= BB_PLAN.snap + 0.5 - 1e-9).sort((x, y) => Math.abs(x - ideal) - Math.abs(y - ideal))[0];
    if (near != null) p = near;
    p = Math.max(1, Math.min(n - 1, p));
    if (spots.length && p <= spots[spots.length - 1]) p = spots[spots.length - 1] + 1;
    if (p <= n - 1) spots.push(p);
  }
  if (gymAt >= 0 && spots.length) {   // Gym Time is the break nearest to it
    let bi = 0; spots.forEach((p, i) => { if (Math.abs(p - gymAt) < Math.abs(spots[bi] - gymAt)) bi = i; });
    spots.splice(bi, 1);
    spots = spots.filter(p => p !== gymAt);   // and never right before or after it (the 15-minute gap covers just after)
  }
  return spots;
}

if (typeof module !== 'undefined') module.exports = { BB_PLAN, bbCount, bbPlan };
