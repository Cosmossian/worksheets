/* The Study: lesson worksheets.
   10 More or Less (Math), Sound Investigator, Story Time, Word Chains, Heart Word (Phonics), Handwriting (ELA).
   One file, loaded by index.html (settings + the printed page) and by do.html (the on-screen version).
   Each worksheet has dated official school sheets (📄 Load MM/DD/YY Official School Worksheet: the same questions as that day's
   sheet from school) and "own" (✏️ My own: change it for next time). A school sheet's title starts with "📄 School MM/DD/YY ·". */

const L_IN_DO = !!document.getElementById('app') && !document.getElementById('panel');   // do.html has #app; the Worksheets page has #panel

/* ---------------- shared helpers ---------------- */
const L_esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const L_rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const L_shuf = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const L_list = s => String(s || '').split(/[,\n]+/).map(x => x.trim()).filter(Boolean);
const L_lines = s => String(s || '').split('\n').map(x => x.trim()).filter(Boolean);
const L_ints = s => String(s || '').split(/[^0-9]+/).filter(Boolean).map(Number);
const L_letters = w => String(w).toLowerCase().replace(/[^a-z]/g, '');
const L_COL = ['#3C7DD9', '#0F9F8F', '#8B5CF6', '#EA580C', '#DB2777', '#16A34A', '#6366F1', '#D97706'];

/* "question | choice | choice | answer" per line */
function L_questions(s) {
  return L_lines(s).map(l => l.split('|').map(x => x.trim())).filter(p => p.length >= 3)
    .map(p => { const ans = p.length >= 4 ? p[p.length - 1] : p[1], choices = p.slice(1, p.length >= 4 ? -1 : undefined); return { q: p[0], choices, answer: choices.find(c => c.toLowerCase() === ans.toLowerCase()) || choices[0] }; });
}

/* Spelling patterns: "a_e" = a, then 1–2 consonants, then e (cave, snakes, plate); anything else = those letters (ai, igh, ee) */
const L_IRREG = new Set(['have', 'are', 'were', 'come', 'some', 'done', 'gone', 'give', 'live', 'love', 'one', 'none', 'there', 'where', 'move', 'lose', 'whose', 'sure', 'eye', 'the', 'once', 'above', 'glove', 'dove', 'shove']);
function L_pattern(p) {
  p = String(p || '').toLowerCase().replace(/[–—-]/g, '_').replace(/\s/g, '');
  // Nov 18, 2026 (UFLI Lesson 57 "VCe review"): "VCe" or "e_e & review" = any vowel + 1–2 consonants + silent e (hike, these, drove)
  const vce = p === 'vce' || /^[a-z]_e&review$/.test(p);
  const m = vce ? [p, '[aeiou]'] : p.match(/^([a-z]+)_e$/);
  if (m) {
    const re = new RegExp(`(${m[1]})([bcdfghjklmnpqrstvwxz]{1,2})(e)(s|d)?$`);
    return { label: vce ? 'silent e' : `${m[1]}_e`, spoken: vce ? 'silent e' : `${m[1]} blank e`, test: w => { const x = L_letters(w); return !L_IRREG.has(x) && re.test(x); },
      marks: w => { const x = w.toLowerCase(), mm = x.match(new RegExp(`${m[1]}[bcdfghjklmnpqrstvwxz]{1,2}e(?=s?d?[^a-z]*$)`)); if (!mm) return []; const i = mm.index; return [i, i + mm[0].length - 1]; } };
  }
  if (!/^[a-z]+$/.test(p)) return null;
  return { label: p, spoken: p, test: w => L_letters(w).includes(p), marks: w => { const i = w.toLowerCase().indexOf(p); return i < 0 ? [] : Array.from({ length: p.length }, (_, k) => i + k); } };
}
/* word with the pattern's letters underlined in color */
function L_hlWord(w, pat, color = '#7E22CE') {
  const idx = pat && pat.test(w) ? pat.marks(w) : [];
  return [...w].map((ch, i) => idx.includes(i) ? `<span style="color:${color};text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:5px">${L_esc(ch)}</span>` : L_esc(ch)).join('');
}
/* "wh*|o*" → [{t:'wh', heart:true}, {t:'o', heart:true}] */
const L_parts = s => String(s || '').split('|').map(x => x.trim()).filter(Boolean).map(x => ({ t: x.replace(/\*/g, ''), heart: x.includes('*') }));
const L_HEART = (s = 22, c = '#E11D48') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21 C5 15.5 2 12.5 2 8.5 C2 5.5 4.4 3 7.3 3 C9.2 3 10.9 4 12 5.6 C13.1 4 14.8 3 16.7 3 C19.6 3 22 5.5 22 8.5 C22 12.5 19 15.5 12 21 Z" fill="${c}"/></svg>`;

/* Base-ten blocks: green ten sticks and blue ones, like the school sheet */
function L_blocks(n, { unit = 13, tap = false } = {}) {
  const tens = Math.floor(n / 10), ones = n % 10, gap = 8, sw = unit + 4, H = unit * 10 + 4;
  const W = tens * (sw + gap) + (ones ? unit + 10 : 0) + 6;
  let g = '';
  for (let t = 0; t < tens; t++) {
    const x = 3 + t * (sw + gap);
    g += `<g ${tap ? `data-stick="${t}" style="cursor:pointer"` : ''}><rect x="${x}" y="2" width="${sw}" height="${H}" rx="3" fill="#16A34A" stroke="#14532D" stroke-width="2"/>${Array.from({ length: 9 }, (_, k) => `<line x1="${x}" x2="${x + sw}" y1="${2 + (k + 1) * unit + 2}" y2="${2 + (k + 1) * unit + 2}" stroke="#14532D" stroke-width="1.2"/>`).join('')}${Array.from({ length: 10 }, (_, k) => `<circle cx="${x + sw / 2}" cy="${4 + k * unit + unit / 2}" r="${unit * 0.22}" fill="#4ADE80"/>`).join('')}</g>`;
  }
  const ox = 3 + tens * (sw + gap) + 4;
  for (let o = 0; o < ones; o++) g += `<rect x="${ox}" y="${H - (o + 1) * (unit + 4) + 4}" width="${unit}" height="${unit}" rx="2" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2"/>`;
  return `<svg width="${Math.max(W, 20)}" height="${H + 4}" viewBox="0 0 ${Math.max(W, 20)} ${H + 4}" aria-label="${tens} tens and ${ones} ones">${g}</svg>`;
}
/* A 100 chart with inline styles (prints, and shows in Parent Review's Replay) */
function L_chart(lit = [], { cell = 34, fs = 15, ring = [] } = {}) {
  let h = `<div style="display:inline-grid;grid-template-columns:repeat(10,${cell}px);border:2px solid #1F2937;background:#fff">`;
  for (let n = 1; n <= 100; n++) h += `<div style="height:${cell}px;display:grid;place-items:center;border:1px solid #94A3B8;font:700 ${fs}px Fredoka,sans-serif;color:${lit.includes(n) ? '#DB2777' : '#1F2937'};${ring.includes(n) ? 'background:#DCFCE7;box-shadow:inset 0 0 0 3px #16A34A;' : ''}">${n}</div>`;
  return h + '</div>';
}

/* ---------------- the six worksheets ---------------- */
function L_tenRandom(dir) {
  if (dir === 'both') {
    const used = new Set(), nums = []; while (nums.length < 10) { const n = L_rand(11, 89); if (!used.has(n)) { used.add(n); nums.push(n); } }
    const a = L_rand(20, 50), b = L_rand(60, 95), row = (s, k) => [0, 1, 2, 3, 4].map(j => s + j * k).join(', ');
    return { dir, heading: 'Find 10 More or 10 Less', blocks: '', chart: '', nums: nums.join(', '), patterns: L_shuf([row(a, 10), row(a, -1), row(a, 1)]).join(' | ') + ' || ' + L_shuf([row(b, -1), row(b, 1), row(b, -10)]).join(' | '), aloud: true };
  }
  const more = dir !== 'less', lo = more ? 10 : 11, hi = more ? 89 : 99, used = new Set(), nums = [];
  while (nums.length < 8) { const n = L_rand(lo, hi); if (!used.has(n)) { used.add(n); nums.push(n); } }
  const s = more ? L_rand(20, 50) : L_rand(55, 90), D = more ? 10 : -10;
  const rows = L_shuf([[0, 1, 2, 3, 4].map(k => s + k * D), [0, 1, 2, 3, 4].map(k => s + k), [0, 1, 2, 3, 4].map(k => s - k)]);
  return { dir, heading: more ? 'Find 10 More' : 'Find 10 Less', blocks: more ? L_rand(12, 79) : L_rand(21, 89), chart: more ? L_rand(11, 89) : L_rand(12, 99), nums: nums.join(', '), patterns: rows.map(r => r.join(', ')).join(' | '), aloud: true };
}
const L_SOUNDS = {
  a: { sound: '/ā/', cols: 'a_e: lace, plate, made, tape, page, snake, lane, cane, place, grape\nai: rain, chain, train, brain, sail, paint, main, braid, pail, faint\nay: play, way, say, stay, day, spray, pay, tray, May, gray\neigh: eight, weight, weigh, sleigh, freight, neigh\na: acorn, David, raven, label, data, major, fable, basic, April, bacon', questions: 'Where do you see ai in words? | middle | end | middle\nWhere do you see ay in words? | middle | end | end\nWhich spelling has more words? | ai | eigh | ai' },
  e: { sound: '/ē/', cols: 'ee: see, tree, feet, green, sleep, three, week, queen\nea: eat, sea, team, read, leaf, beach, clean, dream\ne_e: these, Pete, eve, theme, Steve\ny: happy, funny, baby, candy, sunny, puppy\ne: me, he, she, we, be, even', questions: 'Where do you see y in these words? | middle | end | end\nWhich spelling has more words? | ea | e_e | ea' },
  i: { sound: '/ī/', cols: 'i_e: bike, time, kite, five, ride, smile, pine, slide\nigh: high, night, light, right, sight, bright, might\ny: my, fly, cry, try, sky, shy\nie: pie, tie, lie, die\ni: hi, mind, kind, find, child, wild', questions: 'Where do you see y in these words? | middle | end | end\nWhich spelling has more words? | i_e | ie | i_e' },
  o: { sound: '/ō/', cols: 'o_e: home, rope, bone, nose, hope, stone, note, smoke\noa: boat, road, coat, soap, goat, toast, float\now: snow, grow, show, slow, blow, bowl\noe: toe, hoe, doe, foe\no: go, no, so, cold, most, open', questions: 'Where do you see oa in words? | middle | end | middle\nWhere do you see oe in words? | middle | end | end' },
  u: { sound: '/ū/', cols: 'u_e: cute, mule, tube, flute, June, rule, huge\new: new, few, grew, chew, flew, drew\nue: blue, glue, true, clue, due\nu: music, menu, unit, human, tuba', questions: 'Where do you see ue in words? | middle | end | end\nWhich spelling has more words? | ew | ue | ew' }
};
const L_cols = s => L_lines(s).map(l => { const i = l.indexOf(':'); return i < 0 ? null : { label: l.slice(0, i).trim(), words: L_list(l.slice(i + 1)) }; }).filter(c => c && c.words.length);
const L_SIGHT_POOL = 'the they their there then them said say sad was saw as of off for from have has had his her here where were what when who why you your our out are said some come one on no do to two go so see she he we me my by be is it in at and can could would should look like little said want went with will'.split(' ');
function L_heartRow(word) {
  const w = word.toLowerCase(), others = [...new Set(L_SIGHT_POOL)].filter(x => x !== w);
  const near = L_shuf(others.filter(x => x[0] === w[0] || Math.abs(x.length - w.length) <= 1)).slice(0, 6);
  const rest = L_shuf(others.filter(x => !near.includes(x))).slice(0, 8 - near.length);
  return L_shuf([w, w, w, w, ...near, ...rest]).join(' ');
}

const LT = {
  tenmore: {
    name: '10 More or Less', cls: 'math',
    help: 'Ten sticks, the 100 chart, “what is 10 more than…”, and a 10-more pattern. On screen he taps a ten stick on, finds the number on the 100 chart, and types the answers.',
    schools: {
      '2026-11-09': { note: 'Same numbers as the school sheet “10 More or Less (A): Find 10 More”.', set: () => ({ dir: 'more', heading: 'Find 10 More', blocks: 34, chart: 58, nums: '12, 26, 87, 53, 50, 88, 49, 82', patterns: '46, 47, 48, 49, 50 | 46, 56, 66, 76, 86 | 46, 45, 44, 43, 42', aloud: true }) },
      '2026-11-12': { note: 'Same questions and numbers as the school sheet “10 More or Less (C): Find 10 More or 10 Less”.', set: () => ({ dir: 'both', heading: 'Find 10 More or 10 Less', blocks: '', chart: '', nums: '34, 27, 60, 57, 25, 85, 41, 72, 81, 17', patterns: '45, 55, 65, 75, 85 | 45, 44, 43, 42, 41 | 45, 46, 47, 48, 49 || 99, 98, 97, 96, 95 | 99, 100, 101, 102, 103 | 99, 89, 79, 69, 59', aloud: true }) },
      '2026-11-10': { note: 'Same numbers as the school sheet “10 More or Less (B): Find 10 Less”.', set: () => ({ dir: 'less', heading: 'Find 10 Less', blocks: 55, chart: 28, nums: '20, 61, 31, 11, 64, 76, 45, 33', patterns: '62, 52, 42, 32, 22 | 62, 61, 60, 59, 58 | 62, 63, 64, 65, 66', aloud: true }) }
    },
    own: () => L_tenRandom('more'),
    fields: () => [
      { k: 'dir', label: '10 more or 10 less?', type: 'select', options: [['more', '10 more'], ['less', '10 less'], ['both', '10 more and 10 less']] },
      { k: 'heading', label: 'Title', type: 'text' },
      { k: 'blocks', label: 'Ten sticks show this number', type: 'num', help: 'Leave empty to skip (10 more and 10 less skips it).' },
      { k: 'chart', label: '100 chart: start at', type: 'num', help: 'Leave empty to skip.' },
      { k: 'nums', label: 'Write the number 10 more (or less) than…', type: 'area', help: 'Separate the numbers with commas.' },
      { k: 'patterns', label: 'Find the pattern rows', type: 'area', help: 'Rows separated by | . One of them should go up (or down) by 10. For 10 more and 10 less: the 10-more rows, then || , then the 10-less rows.' },
      { k: 'aloud', label: 'Say how he found it out loud (microphone)', type: 'check' }
    ],
    acts: mode => mode === 'own' ? [['shuffle', '🎲 New numbers']] : [],
    act: (a, c) => { if (a === 'shuffle') Object.assign(c, L_tenRandom(c.dir)); },
    title: c => (c.heading || '').trim() || (c.dir === 'both' ? 'Find 10 More or 10 Less' : c.dir === 'less' ? 'Find 10 Less' : 'Find 10 More'),
    data: c => {
      const both = c.dir === 'both', more = c.dir !== 'less', ok = n => both ? n >= 10 && n <= 90 : more ? n >= 1 && n <= 90 : n >= 10 && n <= 100;
      const rowsOf = t => String(t || '').split('|').map(L_ints).filter(r => r.length >= 2);
      const sets = String(c.patterns || '').split('||');
      return { dir: both ? 'both' : more ? 'more' : 'less', heading: LT.tenmore.title(c), blocks: +c.blocks || 0, chart: +c.chart || 0, nums: L_ints(c.nums).filter(ok), rows: both ? [] : rowsOf(c.patterns), rowsMore: both ? rowsOf(sets[0]) : [], rowsLess: both ? rowsOf(sets[1]) : [], aloud: !!c.aloud };
    },
    check: d => {
      if (d.dir === 'both') return d.nums.length ? '' : 'Type some numbers (10 to 90).';
      const more = d.dir === 'more';
      if (d.blocks && (more ? !(d.blocks >= 1 && d.blocks <= 90) : !(d.blocks >= 10 && d.blocks <= 100))) return `The ten sticks number has to be ${more ? '1 to 90' : '10 to 100'}.`;
      if (d.chart && (more ? !(d.chart >= 1 && d.chart <= 90) : !(d.chart >= 11 && d.chart <= 100))) return `The 100 chart number has to be ${more ? '1 to 90' : '11 to 100'}.`;
      return '';
    }
  },
  sound: {
    name: 'Sound Investigator', cls: 'phonics',
    help: 'Columns of words, one column per spelling of a sound. He reads down each column, then across each row, and answers the questions. On screen the microphone listens as he reads each word.',
    schools: {
      '2026-11-09': { note: 'Same words and questions as the school sheet “Spellings for Sound /ā/ (A): Investigator”.', set: () => ({ heading: 'Spellings for Sound /ā/', sound: '/ā/', cols: L_SOUNDS.a.cols.replace('a_e:', 'a–e:'), across: true, questions: L_SOUNDS.a.questions, sort: false }) }
    },
    own: () => ({ heading: 'Spellings for Sound /ā/', sound: '/ā/', cols: L_SOUNDS.a.cols, across: true, questions: L_SOUNDS.a.questions, sort: true }),
    fields: () => [
      { k: 'heading', label: 'Title', type: 'text' },
      { k: 'cols', label: 'Columns', type: 'area', rows: 6, help: 'One line per spelling: “ai: rain, chain, train”.' },
      { k: 'across', label: 'Then read across each row too', type: 'check' },
      { k: 'questions', label: 'Questions', type: 'area', rows: 4, help: 'One per line: question | choice | choice | answer' },
      { k: 'sort', label: 'Add a sorting game on screen (sort words into their spelling)', type: 'check' }
    ],
    acts: mode => mode === 'own' ? [['a', 'Long a'], ['e', 'Long e'], ['i', 'Long i'], ['o', 'Long o'], ['u', 'Long u']] : [],
    act: (a, c) => { const s = L_SOUNDS[a]; if (s) Object.assign(c, { heading: `Spellings for Sound ${s.sound}`, sound: s.sound, cols: s.cols, questions: s.questions }); },
    title: c => (c.heading || '').trim() || 'Sound Investigator',
    data: c => ({ heading: LT.sound.title(c), cols: L_cols(c.cols), across: !!c.across, questions: L_questions(c.questions), sort: !!c.sort }),
    check: d => d.cols.length ? '' : 'Add at least one column, like “ai: rain, chain, train”.'
  },
  story: {
    name: 'Story Time', cls: 'phonics',
    help: 'A short decodable story. He reads it a sentence at a time (the microphone listens, and his reading is saved for Parent Review), finds the words with the lesson’s spelling, and draws the story.',
    schools: {
      '2026-11-09': { note: 'The UFLI story isn’t built in, so type it in the Story box from the sheet. The title and lesson are already filled in.', set: () => ({ label: 'Lesson 54: a_e /ā/', heading: 'Cave in the Maze', pattern: 'a_e', text: '', questions: '', draw: true }) },
      '2026-11-16': { note: 'The UFLI story “The Drive Home” (Lesson 56) isn’t built in, so type or paste it in the Story box from the sheet. The title and lesson are already filled in.', set: () => ({ label: 'Lesson 56: o_e /ō/', heading: 'The Drive Home', pattern: 'o_e', text: '', questions: '', draw: true }) },
      '2026-11-18': { note: 'The UFLI story “Five Mile Hike” (Lesson 57: VCe review 1; e_e /ē/) isn’t built in, so paste it in the Story box from the sheet. The title and lesson are filled in. It’s a review, so he finds every word with a silent e (hike, these, five, lake…).', set: () => ({ label: 'Lesson 57: VCe review 1; e_e /ē/', heading: 'Five Mile Hike', pattern: 'VCe', text: '', questions: '', draw: true }) },
      '2026-11-30': { note: 'Same story as the school sheet “A Cake for Tess” (UFLI Lesson 59: VCe review 2), typed in with your wording. It’s a review, so he finds every word with a silent e (Niles, Blake, bake, cake, bride, white, while, stove, time, plate, cute, take, bite), then draws the story like the sheet asks.', set: () => ({ label: 'Lesson 59: VCe review 2', heading: 'A Cake for Tess', pattern: 'VCe', text: 'Niles and Blake went to bake a cake for Tess. Tess is their big sis. She will be a bride, so they want to bake a white cake. Niles and Blake mix the cake while Dad gets one pan. The mix goes, Drip! Drip! into the pan.\nThey ask Dad for help with the stove. The cake bakes for a long time. Next the cake goes on a glass plate. “The cake looks so cute. I want to take a bite!” says Niles. “We can not take a bite. This cake is for Tess!” says Blake.', questions: '', draw: true }) },
      '2026-12-02': { note: 'Same story as the school sheet “Pete’s Pet Snake” (UFLI Lesson 61: _ge /j/), typed in with your wording. He finds the words with ge (huge, cage, age, change, strange), then draws the story like the sheet asks.', set: () => ({ label: 'Lesson 61: _ge /j/', heading: 'Pete’s Pet Snake', pattern: 'ge', text: 'Pete got a pet snake. Pete gave the snake a name. “You are Steve,” Pete said to the snake. Steve has a huge glass cage. Pete has to lock the cage, so Steve is safe.\nSteve likes his cage. He can hide next to the rocks. He can rest in the sunshine or the shade. At his age, Steve’s skin sheds and his scales change. This looks a bit strange, but Pete likes Steve all the same.', questions: '', draw: true }) },
      '2026-12-14': { note: 'Same story as the school sheet “Will the Whale” (UFLI Lesson 64: –ed), typed in with your wording. He finds the words with ed (named, lived, loved, splashed, jumped, drifted, ended, filled, flicked), then draws the story like the sheet asks (“Illustrate the story here”).', set: () => ({ label: 'Lesson 64: –ed', heading: 'Will the Whale', pattern: 'ed', text: 'Once upon a time there was a whale named Will. Will lived with many whales in a pod. Will loved his pod. The pod splashed and jumped in the waves. The pod drifted from place to place.\nOne time, Will and his pod of whales ended up in a cove. The cove was filled with fish and shrimp. The fish swam in the waves. The shrimp drifted with the tide. Will and his pod of whales flicked their fins to splash the fish. The fish flicked their fins back at the whales.\nThe whales and the fish did not splash any of the shrimp. And the shrimp did not splash any of the whales or the fish. The whales and the fish had fun while the shrimp just drifted.', questions: '', draw: true }) },
      '2026-12-15': { note: 'The same story as 12/14, “Will the Whale” (UFLI Lesson 64: –ed), typed in with your wording (you asked for yesterday’s story again). He finds the words with ed (named, lived, loved, splashed, jumped, drifted, ended, filled, flicked), then draws the story like the sheet asks (“Illustrate the story here”).', set: () => ({ label: 'Lesson 64: –ed', heading: 'Will the Whale', pattern: 'ed', text: 'Once upon a time there was a whale named Will. Will lived with many whales in a pod. Will loved his pod. The pod splashed and jumped in the waves. The pod drifted from place to place.\nOne time, Will and his pod of whales ended up in a cove. The cove was filled with fish and shrimp. The fish swam in the waves. The shrimp drifted with the tide. Will and his pod of whales flicked their fins to splash the fish. The fish flicked their fins back at the whales.\nThe whales and the fish did not splash any of the shrimp. And the shrimp did not splash any of the whales or the fish. The whales and the fish had fun while the shrimp just drifted.', questions: '', draw: true }) },
      '2026-12-16': { note: 'Same story as the school sheet “We Love Camp” (UFLI Lesson 65: –ing), typed in with your wording. He finds the words with ing (going, things, doing, fishing, boxing, ring, resting, acting, looking, spending; ring and things have the letters ing too, though they aren’t an ending), then draws the story like the sheet asks (“Illustrate the story here”).', set: () => ({ label: 'Lesson 65: –ing', heading: 'We Love Camp', pattern: 'ing', text: 'Going to camp is so much fun. We all get to spend time doing things we love. Chance is fishing at the pond. Ming and Beth are boxing in the ring. Sage is resting in the tent.\nJace and Tess are acting on the stage. Len is looking for bugs in the grass. We will be sad when camp ends. We love spending time at camp!', questions: '', draw: true }) },
    },
    own: () => ({ label: 'Long a: a_e', heading: 'The Snake at the Lake', pattern: 'a_e', text: 'Kate and Gabe went to the lake. They made up a game. Gabe had to name each shape in the sand. Kate got a cane to dig with. Then they saw a snake by the gate! “Let’s not wake it,” said Kate. The snake did not wake up. Gabe and Kate came home late. It was a fun day at the lake!', questions: 'Where did Kate and Gabe go? | the lake | the store | the lake\nWhat was by the gate? | a snake | a cake | a snake\nDid the snake wake up? | yes | no | no', draw: true }),
    fields: mode => [
      { k: 'label', label: 'Lesson', type: 'text' },
      { k: 'heading', label: 'Story title', type: 'text' },
      { k: 'pattern', label: 'Spelling to find', type: 'text', help: 'Like a_e, ai, ay, igh, or VCe for every silent e word (a review). Leave empty to skip “Find the words”.' },
      { k: 'text', label: 'Story', type: 'area', rows: 8, help: mode === 'school' ? 'Type the story from the school sheet here.' : '' },
      { k: 'draw', label: 'Draw the story', type: 'check' },
      { k: 'questions', label: 'Questions (optional)', type: 'area', rows: 3, help: 'One per line: question | choice | choice | answer' }
    ],
    acts: () => [],
    title: c => (c.heading || '').trim() || 'Story Time',
    data: c => ({ label: (c.label || '').trim(), heading: LT.story.title(c), pattern: (c.pattern || '').trim(), text: String(c.text || '').trim(), questions: L_questions(c.questions), draw: !!c.draw }),
    check: d => d.text ? '' : 'Type the story in the Story box first.'
  },
  chains: {
    name: 'Word Chains', cls: 'phonics',
    help: 'A home-practice lesson: the new words, a heart word, word chains (change one letter to make a new word) and two sentences. On screen the chains go spell, read, spell, read, like the lesson script.',
    schools: {
      '2026-11-09': { note: 'Same words, chains and sentences as the school sheet “Home Practice Lesson 54”.', set: () => ({ lesson: 'Lesson 54', concept: 'a_e', words: 'make, cape, fade, plate, skate, shade', heart: 'wh*|o*', chains: 'make, lake, cake, bake\nname, same, came, game', sentences: 'Who will be at the lake?\nBlake was late to the game.' }) },
      '2026-11-16': { note: 'Same words, chains and sentences as the school sheet “Home Practice Lesson 56” (no new irregular word this time).', set: () => ({ lesson: 'Lesson 56', concept: 'o_e', words: 'hope, note, bone, close, phone, those', heart: '', chains: 'rope, mope, cope, hope\nwoke, joke, poke, spoke', sentences: 'Who did you vote for?\nWe drove home at nine.' }) },
      '2026-11-17': { note: 'The school sent the same Lesson 56 sheet as 11/16, so this one is new practice with the same o_e pattern: new words, chains that add the magic e (hop → hope, cod → code) and new sentences.', set: () => ({ lesson: 'Lesson 56 (more practice)', concept: 'o_e', words: 'home, rope, stone, smoke, globe, froze', heart: '', chains: 'hop, hope, rope, robe\ncod, code, rode, rose\nhole, pole, pose, nose', sentences: 'I hope the note is by the stove.\nRose rode home with a cone.\nThe dog woke up and froze.' }) },
      '2026-11-18': { note: 'Same words, chains and sentences as the school sheet “Home Practice Lesson 57” (e_e & review), with its three review irregular words: who, by, my.', set: () => ({ lesson: 'Lesson 57', concept: 'e_e & review', words: 'eve, theme, these, here, shape, while, drove', heart: 'wh*|o*, b|y*, m|y*', chains: 'ride, rode, mode, made\ncame, tame, time, lime', sentences: 'They should hike by the lake.\nI will bake a cake for my class.' }) },
      '2026-11-19': { note: 'The school sent the same Lesson 57 sheet as 11/18, so this one is new practice with the same pattern (e_e and the other silent e spellings): new words, chains that add the silent e (them → theme, cut → cute, pin → pine), new sentences, and the same review heart words: who, by, my.', set: () => ({ lesson: 'Lesson 57 (more practice)', concept: 'e_e & review', words: 'Pete, Steve, theme, these, cute, spine, stone', heart: 'wh*|o*, b|y*, m|y*', chains: 'them, theme, these\ncut, cute, mute, mule\npin, pine, pane, cane', sentences: 'Pete and Steve rode by the lake.\nMy mule ate a huge pile of hay.\nWho will ride the bike home with me?' }) },
      '2026-11-30': { note: 'Same words, chains and sentences as the school sheet “Home Practice Lesson 59” (silent e review 2), with its five review irregular words: who, by, my, one, once.', set: () => ({ lesson: 'Lesson 59', concept: 'VCe', words: 'grade, chase, slide, quite, froze, these', heart: 'wh*|o*, b|y*, m|y*, o*|n|e*, o*|n|c|e*', chains: 'tune, tone, cone, cane\ntame, time, dime, dome', sentences: 'Who drove to see my game?\nThere are five cones at the gate.' }) },
      '2026-12-01': { note: 'Same words, chains and sentences as the school sheet “Home Practice Lesson 60” (_ce /s/), with its five review irregular words: who, by, my, one, once.', set: () => ({ lesson: 'Lesson 60', concept: '_ce /s/', words: 'nice, race, lace, place, spice, twice', heart: 'wh*|o*, b|y*, m|y*, o*|n|e*, o*|n|c|e*', chains: 'face, pace, lace, race\nice, mice, nice, lice', sentences: 'Can you get one ice cube?\nI think there will be space in the trunk.' }) },
      '2026-12-02': { note: 'Same words, chains and sentences as the school sheet “Home Practice Lesson 61” (_ge /j/), with its five review irregular words: who, by, my, one, once.', set: () => ({ lesson: 'Lesson 61', concept: '_ge /j/', words: 'age, cage, sage, rage, wage, change', heart: 'wh*|o*, b|y*, m|y*, o*|n|e*, o*|n|c|e*', chains: 'cage, wage, sage, stage\nage, page, rage, range', sentences: 'That stage is huge!\nShe wants to look at the next page.' }) },
      '2026-12-03': { note: 'The school sent “Home Practice Lesson 61” (_ge /j/) again today: same words, chains, sentences and review irregular words (who, by, my, one, once) as 12/2.', set: () => ({ lesson: 'Lesson 61', concept: '_ge /j/', words: 'age, cage, sage, rage, wage, change', heart: 'wh*|o*, b|y*, m|y*, o*|n|e*, o*|n|c|e*', chains: 'cage, wage, sage, stage\nage, page, rage, range', sentences: 'That stage is huge!\nShe wants to look at the next page.' }) },
      '2026-12-14': { note: 'Same words, word work and sentences as the school sheet “Home Practice Lesson 64” (–ed), with its new irregular words any and many (the a and the y are the heart parts). The word work adds ed: fill → filled, block → blocked, call → called, wish → wished.', set: () => ({ lesson: 'Lesson 64', concept: 'ed', words: 'yelled, pulled, fixed, picked, ended, rested', heart: 'a*|n|y*, m|a*|n|y*', chains: 'fill, filled\nblock, blocked\ncall, called\nwish, wished', sentences: 'She fixed many of the kites.\nHave they missed any of the shots?' }) },
      '2026-12-16': { note: 'Same words, word work and sentences as the school sheet “Home Practice Lesson 65” (–ing), with its new irregular words been and into (the hearts are under ee in been, which says /i/, and o in into, which says /oo/). The word work adds ing: act → acting, help → helping, sink → sinking, stand → standing.', set: () => ({ lesson: 'Lesson 65', concept: 'ing', words: 'asking, sending, resting, fishing, thinking, singing', heart: 'b|ee*|n, i|n|t|o*', chains: 'act, acting\nhelp, helping\nsink, sinking\nstand, standing', sentences: 'Have you been camping?\nHe is lifting the box into the trunk.' }) },
    },
    own: () => ({ lesson: 'Long a: ai', concept: 'ai', words: 'rain, tail, paint, snail, wait, chain', heart: 's|ai*|d', chains: 'rain, pain, main, mail\nsail, tail, nail, snail', sentences: 'The snail is on the trail.\nWait for the rain to stop.' }),
    fields: () => [
      { k: 'lesson', label: 'Lesson', type: 'text' },
      { k: 'concept', label: 'New spelling', type: 'text', help: 'Like a_e, ai, igh. “e_e & review” (or VCe) means every silent e spelling.' },
      { k: 'words', label: 'Sample words', type: 'area' },
      { k: 'heart', label: 'Heart words, split into sounds', type: 'text', help: 'Split with | and put * after the heart parts: wh*|o* for who, s|ai*|d for said. Several (review words): separate with commas, like wh*|o*, b|y*. Leave empty if the lesson has none.' },
      { k: 'chains', label: 'Word chains', type: 'area', rows: 3, help: 'One chain per line: make, lake, cake, bake' },
      { k: 'sentences', label: 'Sentences', type: 'area', rows: 3, help: 'One per line.' }
    ],
    acts: () => [],
    title: c => `Word Chains${(c.lesson || '').trim() ? ' · ' + c.lesson.trim() : ''}`,
    data: c => ({ lesson: (c.lesson || '').trim(), concept: (c.concept || '').trim(), words: L_list(c.words), ...(h => ({ heart: h[0] || [], hearts: h }))(String(c.heart || '').split(',').map(L_parts).filter(x => x.length)), chains: L_lines(c.chains).map(l => L_list(l).map(w => w.toLowerCase())).filter(ch => ch.length >= 2), sentences: L_lines(c.sentences) }),
    check: d => d.words.length || d.chains.length ? '' : 'Add some sample words or a word chain.'
  },
  heart: {
    name: 'Heart Word', cls: 'phonics',
    help: 'One heart word (a word with a part you learn by heart): map its sounds into boxes, write it 3 times, write a sentence with it, and find it in a row of words.',
    schools: {
      '2026-11-09': { note: 'Same word and the same row of words as the school sheet for “their”.', set: () => ({ word: 'their', parts: 'th|eir*', row: 'the their they she say go have their their said I of I' }) },
      '2026-11-12': { note: 'Same word and the same row of words as the school sheet for “my” (m is regular, y is the heart part).', set: () => ({ word: 'my', parts: 'm|y*', row: 'my the said look me my and my me too my said me is' }) },
      '2026-11-16': { note: 'Same word and the same row of words as the school sheet for “who” (both parts are heart parts).', set: () => ({ word: 'who', parts: 'wh*|o*', row: 'Said me who see are was who as you who be I who and' }) },
      '2026-11-18': { note: 'Same word and the same row of words as the school sheet for “whose” (all three parts, wh, o and se, are heart parts).', set: () => ({ word: 'whose', parts: 'wh*|o*|se*', row: 'whom whose are two whose sure both whose were whose I' }) },
      '2026-11-30': { note: 'Same word and the same row of words as the school sheet for “what” (wh and t are regular, a is the heart part).', set: () => ({ word: 'what', parts: 'wh|a*|t', row: 'is and what see what was is are what I from what me' }) },
      '2026-12-02': { note: 'Same word and the same row of words as the school sheet for “your” (y is regular, our is the heart part).', set: () => ({ word: 'your', parts: 'y|our*', row: 'your are to your look I your you and said your are a' }) },
      '2026-12-15': { note: 'Same word and the same row of words as the school sheet for “once” (3 boxes: o | n | ce; the hearts are over o and ce, which don’t sound like they look: o says /w/ + /u/, ce says /s/).', set: () => ({ word: 'once', parts: 'o*|n|ce*', row: 'Could look once one who want who once I said by once', tip: 'In once, the o says /wu/ and the ce says /s/. Only the n says what it looks like.' }) },
      '2026-12-17': { note: 'Same word and the same row of words as the school sheet for “two” (3 boxes like the sheet: t | w | o; the hearts are over w and o: the w is silent and the o says /oo/. Only the t says what it looks like). The row also has too, which sounds the same but is a different word.', set: () => ({ word: 'two', parts: 't|w*|o*', row: 'by see two is two by the I two by two too two was', tip: 'In two, the w is silent and the o says /oo/. Only the t says what it looks like.' }) },
    },
    own: () => ({ word: 'said', parts: 's|ai*|d', row: L_heartRow('said') }),
    fields: () => [
      { k: 'word', label: 'Word', type: 'text' },
      { k: 'parts', label: 'Its sounds (one box each)', type: 'text', help: 'Split with | and put * after the heart part: th|eir* for their, s|ai*|d for said.' },
      { k: 'row', label: 'Find the word in this row', type: 'area', help: 'Words separated by spaces.' },
      { k: 'tip', label: 'Tip when he picks the wrong part (optional)', type: 'text', help: 'How the tricky part sounds compared with how it looks, like: In cat, a says /a/. In what, the a says /u/.' },
      { k: 'more', label: 'More tricky-part practice (optional)', type: 'area', rows: 4, help: 'One word per line: word | its sounds with * | tip. Like: said | s|ai*|d | ai usually says /ay/, like in rain. In said it says /e/.' }
    ],
    acts: mode => mode === 'own' ? [['row', '🎲 Make a new row']] : [],
    act: (a, c) => { if (a === 'row') c.row = L_heartRow(c.word || 'said'); },
    title: c => `Heart Word: ${(c.word || '').trim() || '…'}`,
    data: c => { const w = (c.word || '').trim(); let parts = L_parts(c.parts); if (parts.map(p => p.t).join('').toLowerCase() !== w.toLowerCase()) parts = [{ t: w, heart: true }]; const more = L_lines(c.more).map(l => l.split('|').map(x => x.trim())).filter(x => x.length >= 3).map(x => ({ w: x[0], parts: L_parts(x.slice(1, x.length - 1).join('|')), tip: x[x.length - 1] })).filter(m => m.w && m.parts.map(p => p.t).join('').toLowerCase() === m.w.toLowerCase() && m.parts.some(p => p.heart));
      return { word: w, parts, row: String(c.row || '').split(/\s+/).filter(Boolean), tip: String(c.tip || '').trim(), more }; },
    check: d => d.word ? (d.row.some(x => x.toLowerCase() === d.word.toLowerCase()) ? '' : `Put “${d.word}” in the row at least once.`) : 'Type the word first.'
  },
  letter: {
    name: 'Handwriting', cls: 'ela',
    help: 'Trace and write a letter, then names, a sentence to trace and a sentence to copy. On screen he writes with his Apple Pencil, and every line is saved as a picture in Parent Review.',
    schools: {
      '2026-11-09': { note: 'Same letter, names and sentences as the school sheet “Uppercase Q”.', set: () => ({ letter: 'Q', words: 'Quinn, Quella, Quentin', trace: 'Quency has a quilt.', copy: 'Quinn the quail quests for food.' }) },
      '2026-11-10': { note: 'Same letter, words and sentences as the school sheet “Lowercase f”.', set: () => ({ letter: 'f', words: 'fish, fan, fat', trace: 'The fawn is fast.', copy: 'The fox has fuzzy fur.' }) },
      '2026-11-12': { note: 'Same letter, names and sentences as the school sheet “Uppercase F”.', set: () => ({ letter: 'F', words: 'Felicia, Frank, Finn', trace: 'Flora fed the fish.', copy: 'Fred the fly flies fast.' }) },
      '2026-11-16': { note: 'Same letter, words and sentences as the school sheet “Lowercase s”.', set: () => ({ letter: 's', words: 'see, sub, snap', trace: 'The shop sells salt.', copy: 'Sally the seal sings a song.' }) },
      '2026-11-17': { note: 'Same letter, words and sentences as the school sheet “Uppercase S”.', set: () => ({ letter: 'S', words: 'Sam, Sophia, Sal', trace: 'Sean sat in the snow.', copy: 'Silly Steve spits seeds.' }) },
      '2026-11-18': { note: 'Same letter, words and sentences as the school sheet “Lowercase x”.', set: () => ({ letter: 'x', words: 'x-ray, xylophone, xerox', trace: 'Xu has an extra axe.', copy: 'Xavier has a wax fox.' }) },
      '2026-11-19': { note: 'Same letter, names and sentences as the school sheet “Uppercase X”.', set: () => ({ letter: 'X', words: 'Xander, Xena, Xu', trace: 'Xena x-rayed a fish.', copy: 'Xaiden xeroxed a text.' }) },
      '2026-11-23': { note: 'Same letter, words and sentences as the school sheet “Lowercase v”.', set: () => ({ letter: 'v', words: 'very, visit, van', trace: 'Vera likes vanilla.', copy: 'The violet vase is velvet.' }) },
      '2026-11-24': { note: 'Same letter, names and sentences as the school sheet “Uppercase V”.', set: () => ({ letter: 'V', words: 'Vin, Vanna, Victor', trace: 'Veda is a vet.', copy: 'Vince the viper votes.' }) },
      '2026-11-30': { note: 'Same letter, words and sentences as the school sheet “Lowercase y”.', set: () => ({ letter: 'y', words: 'yes, yuck, yell', trace: 'The yak ate a yolk.', copy: 'Yuri likes yellow yo-yos.' }) },
      '2026-12-07': { note: 'Same letter, names and sentences as the school sheet “Uppercase Z”. (The sheet spells it “zippper”; we use zipper, like its tracing line.)', set: () => ({ letter: 'Z', words: 'Zeke, Zelda, Zack', trace: 'Zoe zips her zipper.', copy: 'Zane loves zesty zucchini.' }) },
      '2026-12-02': { note: 'Same letter, names and sentences as the school sheet “Uppercase Y”.', set: () => ({ letter: 'Y', words: 'Yara, Yuna, Yul', trace: 'Yuki yelps for help.', copy: 'Yuna yells yes for yams.' }) },
      '2026-12-03': { note: 'Same letter, words and sentences as the school sheet “Lowercase z”.', set: () => ({ letter: 'z', words: 'zap, zone, zip', trace: 'Zany zoo has zebras.', copy: 'Zoe zigs and zags.' }) },
      '2026-12-09': { note: 'Same letter, words and sentences as the school sheet “Uppercase N”.', set: () => ({ letter: 'N', words: 'Nick, Nora, Nate', trace: 'Nico eats noisy nuts.', copy: 'Nina’s neon net is new.' }) },
      '2026-12-10': { note: 'Same letter, words and sentences as the school sheet “Lowercase m”.', set: () => ({ letter: 'm', words: 'mat, mom, mad', trace: 'Meg mops mud.', copy: 'Millie munches on muffins.' }) },
      '2026-12-14': { note: 'Same letter, names and sentences as the school sheet “Uppercase M”.', set: () => ({ letter: 'M', words: 'Mia, Mateo, Mike', trace: 'Marie makes a mask.', copy: 'Max mixes milk in a mug.' }) },
      '2026-12-15': { note: 'Same letter, words and sentences as the school sheet “Lowercase r”.', set: () => ({ letter: 'r', words: 'rat, ring, rib', trace: 'The red robot runs.', copy: 'Rob runs rocky races.' }) },
      '2026-12-16': { note: 'Same letter and names as the school sheet “Uppercase R” (Riley, Ryan, Rhett). You sent page 1 of 2 only, so the two sentences are ours: send page 2 and they’ll be swapped for the school’s.', set: () => ({ letter: 'R', words: 'Riley, Ryan, Rhett', trace: 'Rosa rides a red bike.', copy: 'Rex runs up the road.' }) },
      '2026-12-17': { note: 'Same letter, words and sentences as the school sheet “Lowercase w”.', set: () => ({ letter: 'w', words: 'went, will, with', trace: 'The web was wet.', copy: 'The white wolf woke.' }) },
      '2026-12-08': { note: 'Same letter, words and sentences as the school sheet “Lowercase n”.', set: () => ({ letter: 'n', words: 'net, name, nod', trace: 'Nick needs nine nests.', copy: 'Nancy the nurse is nice.' }) }
    },
    own: () => ({ letter: 'R', words: 'Rosa, Ryan, Rudy', trace: 'Rex ran to the rug.', copy: 'Rita reads a red book.' }),
    fields: () => [
      { k: 'letter', label: 'Letter', type: 'text', help: 'A capital (Q) or a small letter (q).' },
      { k: 'words', label: 'Words to trace, then write', type: 'text' },
      { k: 'trace', label: 'Sentence to trace', type: 'text' },
      { k: 'copy', label: 'Sentence to copy', type: 'text' },
      { k: 'strict', label: 'Check his writing (tracing, staying on the lines, capitals) and ask him to fix it', type: 'check', help: 'Off: Done takes whatever he writes, and Parent Review notes anything the checks would have asked about, so you can go over it with him.' }
    ],
    acts: () => [],
    title: c => { const l = (String(c.letter || '').trim()[0] || 'A'); return `${l === l.toUpperCase() ? 'Uppercase' : 'Lowercase'} ${l}`; },
    data: c => ({ letter: String(c.letter || '').trim()[0] || 'A', words: L_list(c.words).slice(0, 4), trace: (c.trace || '').trim(), copy: (c.copy || '').trim(), strict: !!c.strict }),
    check: d => /[a-z]/i.test(d.letter) ? '' : 'Type a letter.'
  },
  sort: {
    name: 'Spelling Sort', cls: 'ela',
    help: 'Sort spelling words under headings (like the endings –ff, –ll, –ss, –zz), spell each one when he hears it, then say sentences with 3 of them out loud. Printed, it has word cards to cut out, the chart and the activity.',
    schools: {
      '2026-11-23': { note: 'Same headings and words as the school sheet “The Wonderful Brocade” (B): Apply Spelling List 4. Page 1: the 8 new words (clock, lack, flock, rack, sick, stuck, tick, truck): he spells each one when he hears it and puts it in the chart. Page 2: the 12 Spelling List 4 cutouts go into a second chart by dragging (the sheet’s “glue”).', set: () => ({ heading: 'Spelling List 4: Sort the New Words', heads: '–ack, –ick, –ock, –uck', words: 'clock, lack, flock, rack, sick, stuck, tick, truck', glue2: 'lock, luck, pack, pick, back, quack, buck, quick, dock, rock, lick, tuck', spell: true, say: false }) },
      '2026-12-07': { note: 'Same as the school sheet “Planets” (A): Apply Spelling List 5. Page 1: the word hunt, word for word from the sheet (he taps every word that BEGINS with ch–, sh–, th– or wh–; that includes they, the, them, then and this). Page 2: the 12 spelling cutouts dragged under ch–, sh–, th–, wh– (the sheet’s sort and glue).', set: () => ({ heading: 'Spelling List 5: Word Hunt', heads: 'ch–, sh–, th–, wh–', words: 'chop, where, ship, there, chat, when, shell, shut, chin, thin, that, what', hunt: 'Chad and Chet go to the shed. They think they hear a bird. They whip open the door. They see a chick! This shocks them! What shall they do? They make a little shack. Then they put the chick in it.', spell: false, glue: true, say: false }) },
      '2026-12-03': { note: 'Same headings and words as the school sheet “By the Light of the Moon” (B): Practice Spelling List 5. He spells each word, sorts it by the letters it starts with (ch–, sh–, th–, wh–), then says sentences with 3 of the words (the sheet’s “Say sentences” choice).', set: () => ({ heading: 'Spelling List 5', heads: 'ch–, sh–, th–, wh–', words: 'chop, where, ship, there, chat, when, shell, shut, chin, thin, that, what', spell: true, say: true }) },
      '2026-12-15': { note: 'Same headings and words as the school sheet “Women in Space” (B): Practice Spelling List 6. He spells each word, sorts it by the letters it ends with (–ch, –nch, –tch; pinch, bench, inch and lunch go under –nch, not –ch), then says sentences with 3 of the words (the sheet’s “Say sentences” choice).', set: () => ({ heading: 'Spelling List 6', heads: '–ch, –nch, –tch', words: 'much, pinch, pitch, batch, rich, bench, such, catch, watch, inch, which, lunch', spell: true, say: true }) },
      '2026-12-16': { note: 'Same headings and words as the school sheet “Dreaming of the Stars” (A): Apply: Spelling List 6. He spells each new word, then sorts it by the letters it ends with: –ch (each, teach), –nch (punch, ranch), –tch (itch, patch).', set: () => ({ heading: 'Apply: Spelling List 6', heads: '–ch, –nch, –tch', words: 'each, itch, punch, patch, ranch, teach', spell: true, say: false }) },
      '2026-11-19': { note: 'Same headings and words as the school sheet “The Wonderful Brocade” (A): Practice Spelling List 4. He spells each word, sorts it by its ending, then says sentences with 3 of the words (the sheet’s “Say sentences” choice).', set: () => ({ heading: 'Spelling List 4', heads: '–ack, –ick, –ock, –uck', words: 'lock, luck, pack, pick, back, quack, buck, quick, dock, rock, lick, tuck', spell: true, say: true }) },
      '2026-11-12': { need: c => String(c.hunt || '').trim() ? '' : 'Paste the word hunt paragraph from the school sheet.', note: 'Same headings and words as the school sheet “The Poor Man’s Reward” (C): Apply Spelling List 3: the word hunt, then sort and glue the chart. The word hunt paragraph isn’t built in: copy it from the school PDF into the Word hunt box.', set: () => ({ heading: 'Spelling List 3: Word Hunt', heads: '–ff, –ll, –ss, –zz', words: 'miss, off, pass, pull, boss, buzz, fizz, less, small, still, stuff, tell', hunt: '', spell: false, glue: true, say: false }) },
      '2026-11-10': { note: 'Same headings and words as the school sheet “The Poor Man’s Reward” (B): Practice Spelling List 3.', set: () => ({ heading: 'Spelling List 3', heads: '–ff, –ll, –ss, –zz', words: 'miss, off, pass, pull, boss, buzz, fizz, less, small, still, stuff, tell', spell: true, say: true }) }
    },
    own: () => ({ heading: 'My Spelling Sort', heads: '–ck, –ng', words: 'back, sock, duck, kick, ring, song, long, king', spell: true, say: true }),
    fields: () => [
      { k: 'heading', label: 'Title', type: 'text' },
      { k: 'heads', label: 'Headings', type: 'text', help: 'Separate with commas. Endings like –ff (or ff) match words that end with those letters; anything else matches words that have them.' },
      { k: 'words', label: 'Spelling words', type: 'area', rows: 3, help: 'Separate with commas.' },
      { k: 'glue2', label: 'Spelling cutouts for a second chart (optional)', type: 'area', rows: 2, help: 'Separate with commas. After the first chart, he drags each of these into a new chart under its heading (no spelling). Leave empty to skip.' },
      { k: 'hunt', label: 'Word hunt paragraph (optional)', type: 'area', rows: 4, help: 'He taps every word that ends like a heading. Leave empty to skip.' },
      { k: 'spell', label: 'Spell each word when he hears it, then drag it into the chart', type: 'check' },
      { k: 'glue', label: 'Drag each word into the chart (without spelling it first)', type: 'check' },
      { k: 'say', label: 'Say a sentence with 3 of the words out loud (microphone)', type: 'check' }
    ],
    acts: () => [],
    title: c => (c.heading || '').trim() || 'Spelling Sort',
    data: c => {
      // Dec 3, 2026 (Spelling List 5: ch– sh– th– wh–): a dash AFTER the letters (ch–) = words that START with them
      const heads = L_list(c.heads).map(h => ({ label: h, end: /^[-–—]/.test(h), start: /[-–—]$/.test(h), k: h.replace(/^[-–—]\s*|\s*[-–—]$/g, '').toLowerCase() })).filter(h => h.k);
      const of = w => { const x = w.toLowerCase(); let i = -1; heads.forEach((h, j) => { if (h.end && x.endsWith(h.k) && (i < 0 || h.k.length > heads[i].k.length)) i = j; });   // Dec 15 (–ch, –nch, –tch): the longest ending wins, so pinch goes under –nch
       if (i < 0) i = heads.findIndex(h => h.start && x.startsWith(h.k)); if (i < 0) i = heads.findIndex(h => !h.end && !h.start && x.includes(h.k)); return i; };
      return { heading: LT.sort.title(c), start: heads.length > 0 && heads.every(h => h.start), heads: heads.map(h => h.label), words: L_list(c.words).map(w => ({ w: w.toLowerCase(), h: of(w) })), glue2: L_list(c.glue2 || '').map(w => ({ w: w.toLowerCase(), h: of(w) })), hunt: String(c.hunt || '').trim(), spell: !!c.spell, glue: !!c.glue, say: !!c.say };
    },
    check: d => { const bad = [...d.words, ...(d.glue2 || [])].filter(x => x.h < 0); return d.heads.length < 2 ? 'Type at least 2 headings.' : !d.words.length ? 'Type the spelling words.' : (bad.length ? `These don’t fit a heading: ${bad.map(x => x.w).join(', ')}.` : ''); }
  },
  readaloud: {
    name: 'Read Story for Class Recording', cls: 'phonics',
    help: 'Just the story, big and easy to read, so he can read it out loud while his school website records him. This page doesn’t talk and doesn’t record. It can show the picture he drew of the story in Story Time.',
    schools: {
      '2026-11-10': { note: 'Read aloud of “Cave in the Maze” (UFLI Lesson 54). The story isn’t built in: it’s copied from what you typed in Story Time’s 11/09/26 sheet (or type it here).', set: () => ({ heading: 'Cave in the Maze', text: '', pic: true, follow: false }) },
      '2026-11-17': { note: 'Read aloud of “The Drive Home” (UFLI Lesson 56). The story isn’t built in: it’s copied from what you typed in Story Time’s 11/16/26 sheet (or paste it here).', set: () => ({ heading: 'The Drive Home', text: '', pic: true, follow: false }) }
    },
    own: () => ({ heading: '', text: '', pic: true, follow: false }),
    prefill: c => { if (c.text || typeof state === 'undefined' || !state.story) return; const st = state.story, all = [...Object.values(st.schools || {}), st.school, st.own].filter(Boolean); const m = all.find(x => (x.heading || '').trim().toLowerCase() === (c.heading || '').trim().toLowerCase() && (x.text || '').trim()); if (m) c.text = m.text; },
    fields: () => [
      { k: 'heading', label: 'Story title', type: 'text' },
      { k: 'text', label: 'Story', type: 'area', rows: 8, help: 'Copied from Story Time when the title matches. You can also paste or type it.' },
      { k: 'pic', label: 'Show the picture he drew of this story (from Story Time)', type: 'check' },
      { k: 'follow', label: 'Light up one sentence at a time (he taps Next to move on)', type: 'check' }
    ],
    acts: () => [['fromStory', '📋 Use the story from Story Time']],
    act: (a, c) => { if (a === 'fromStory') { const keep = c.text; c.text = ''; LT.readaloud.prefill(c); if (!c.text) { c.text = keep; alert('Story Time doesn’t have a story with this title yet. Type the title exactly as it is there, or paste the story.'); } } },
    title: c => `Read for class: ${(c.heading || '').trim() || 'my story'}`,
    data: c => ({ heading: (c.heading || '').trim(), text: String(c.text || '').trim(), pic: !!c.pic, follow: !!c.follow }),
    check: d => d.text ? '' : 'Type or paste the story (or tap 📋 Use the story from Story Time).'
  },
  /* Nov 10, 2026 (Dylan: a "Fix it" assignment for the words he missed spelling on his worksheets, "so he can practice hearing them,
     tracing them, then spelling them"; on his start screen it sits after his worksheets and before his sight words, under 🛠️ Extra help) */
  fixit: {
    name: 'Fix My Spelling Mistakes', cls: 'phonics', noSchool: true,
    help: 'Extra help for words he spelled wrong on his worksheets. Each word: he hears it spelled out loud (and sees what he wrote last time), traces it, then spells it by himself from hearing it. On his device it shows under “🛠️ Extra help”, after his worksheets and before his sight words. You don’t have to assign it for words he misses today: his device adds it by itself as soon as he finishes a worksheet with a spelling mistake. Use this to add words from earlier days, or your own.',
    schools: {},
    own: () => ({ words: '', trace: '2' }),
    fields: () => [
      { k: 'words', label: 'Words to fix', type: 'area', rows: 3, help: 'Separate with commas. To show him what he wrote, add it after a colon: pull: plull. The 📥 buttons fill this in from his worksheet results.' },
      { k: 'trace', label: 'Trace each word', type: 'select', options: [['1', '1 time'], ['2', '2 times'], ['3', '3 times']] }
    ],
    acts: () => [['today', '📥 Load his spelling mistakes from today'], ['week', '📥 From the last 7 days']],
    act: (a, c) => L_loadMisses(a === 'today' ? 0 : 6, c),
    title: () => '🛠️ Let’s fix our mistakes from earlier',
    data: c => {
      const seen = new Set(), words = [];
      L_list(c.words).forEach(x => { const [w, his = ''] = x.split(':').map(y => y.trim().toLowerCase()); const k = L_letters(w); if (k && !seen.has(w)) { seen.add(w); words.push({ w, his: L_letters(his) && L_letters(his) !== k ? his : '' }); } });
      return { words: words.slice(0, 12), trace: Math.min(3, Math.max(1, +c.trace || 2)) };
    },
    check: d => d.words.length ? '' : 'Type the words, or tap 📥 to load his spelling mistakes.'
  },
  /* Nov 17, 2026 (Stride "Respond: The Water of Life" (B)): draw a picture about a story, then finish sentence starters in his own words */
  respond: {
    name: 'Draw and Write', cls: 'ela',
    help: 'He draws a picture about a story, then finishes each sentence starter in his own words: he says it out loud first (saved), then writes it on the lines. Nothing is graded; you see his drawing, his voice and his writing in Parent Review.',
    schools: {
      '2026-11-17': { note: 'Same task as the school sheet “Respond: The Water of Life” (B): draw your favorite character, then finish the two sentences.', set: () => ({ heading: 'Respond: “The Water of Life”', prompt: 'Draw a picture of your favorite character from the story.', starters: 'My favorite character is ___.\nI like this character because ___.', say: true }) },
      '2026-11-23': { note: 'Same task as the school sheet “Respond: The Wonderful Brocade” (B): draw the brocade he would make. The sheet is only the drawing; the one sentence after it (“My brocade has ___.”, said out loud, then written) is ours so you hear him describe it. Clear the Sentence starters box to leave it out.', set: () => ({ heading: 'Respond: “The Wonderful Brocade”', prompt: 'The old woman weaves a beautiful brocade. If you made a brocade, what would it look like? Draw a picture of your brocade.', starters: 'My brocade has ___.', say: true }) },
      '2026-11-30': { note: 'Same task as the school Writing Journal page 5 “Seasons Haiku”: pick a season from the haiku, draw it, and tell what else you see, hear or smell. The sentence starters are ours so he says, then writes, his answer.', set: () => ({ heading: 'Seasons Haiku', prompt: 'Pick one of the seasons from the haiku. Draw a picture of that season.', starters: 'My season is ___.\nIn my season I see ___.\nI hear ___.\nI smell ___.', say: true }) }
    },
    own: () => ({ heading: 'My Favorite Part', prompt: 'Draw a picture of your favorite part of the story.', starters: 'My favorite part is when ___.\nI liked it because ___.', say: true }),
    fields: () => [
      { k: 'heading', label: 'Title', type: 'text' },
      { k: 'prompt', label: 'What to draw', type: 'text' },
      { k: 'starters', label: 'Sentence starters', type: 'area', rows: 4, help: 'One per line. Put ___ where he finishes it: My favorite character is ___.' },
      { k: 'say', label: 'Say each answer out loud first (microphone)', type: 'check' }
    ],
    acts: () => [],
    title: c => (c.heading || '').trim() || 'Draw and Write',
    data: c => ({ heading: LT.respond.title(c), prompt: (c.prompt || '').trim(), say: !!c.say,
      starters: L_lines(c.starters).map(l => { const k = l.indexOf('___'); return k < 0 ? { a: l.replace(/[.!?]\s*$/, '') + ' ', b: '.' } : { a: l.slice(0, k), b: l.slice(k).replace(/^_+/, '') }; }) }),
    check: d => d.prompt || d.starters.length ? '' : 'Type what to draw or a sentence starter.'
  },
  /* Nov 16, 2026 (UFLI Lesson 56 "o_e /ō/" word search): find the words in a grid of letters, across → and down ↓ */
  wsearch: {
    name: 'Word Search', cls: 'phonics',
    help: 'Words hidden in a grid of letters, across → and down ↓. On screen he taps the first letter of a word, then its last letter, and hears the word when he finds it. 🆘 Help me lights up where a word starts (noted in Parent Review).',
    schools: {
      '2026-11-16': { note: 'Same letter grid and words as the school word search “o_e /ō/” (UFLI Lesson 56).', set: () => ({ heading: 'o_e /ō/', pattern: 'o_e', words: 'hole, rode, home, rose, those, phone, close, stove, globe', grid: 'QTCMAHOLEOHF\nRHLWGDXXNHRC\nDOOSXPGLOBER\nTSSTIHLPMIRO\nZEEOEORPSKQD\nLFBVANSHOMEE\nKREEBEHROSEK\nBWSQQHRBZTWF' }) },
      '2026-11-18': { note: 'Same letter grid and words as the school word search “VCe Review” (UFLI Lesson 57).', set: () => ({ heading: 'VCe Review', pattern: 'VCe', words: 'home, theme, eve, time, same, here, ride', grid: 'EPVRRZGHOMER\nTXKCIAJQKKNZ\nABTHDTCSRSJK\nOTHEEGIVXAKD\nEIERVHLFFMQQ\nVMMETTSFFEBJ\nEEEJMYNAUBZE\nFNQSAMNNNCJS' }) },
      '2026-12-01': { note: 'Same letter grid and words as the school word search “_ce /s/” (UFLI Lesson 60). Words go across, down and diagonally, and some go backward (PRICE reads up).', set: () => ({ heading: '_ce /s/ Word Search', pattern: 'ce', words: 'face, ice, nice, price, slice', grid: 'UFACEDAXIH\nHEXDVXRCSN\nBACGHQTAIR\nGWUWRNHOCS\nSLICEIZAEY\nZFWNEKIEGE\nYKDCCMDLLC\nTIIZBXORDI\nMNCRJUTLSR\nGWCBVHYJCP', any: true }) },
      '2026-12-03': { optional: true, note: 'OPTIONAL on the teacher’s list, so it shows under “📄 Optional from school” on his day (not locked, not counted). Same letter grid and words as the school word search “_ge /j/” (UFLI Lesson 61). Words go across, down and diagonally (HUGE goes up on a slant).', set: () => ({ heading: '_ge /j/', pattern: 'ge', words: 'cage, page, huge, age, stage', grid: 'QCAGENZJLJ\nFYWWRVIDAH\nMXNIQZKUPV\nXMERBEZGAE\nWRRZVGKRGD\nSTAGEWUCEJ\nNCQGPUTEVZ\nNQUKANLSBE\nYHXLBPLSYG\nAMHDRGHQLA', any: true }) },
      '2026-12-14': { optional: true, note: 'OPTIONAL (you moved it to Optional), so it shows under “📄 Optional from school” on his day (not locked, not counted). Same letter grid and words as the school word search “Ending –ed”: called, filled, pulled, rolled, yelled, hidden across → and down ↓.', set: () => ({ heading: 'Ending –ed', pattern: 'ed', words: 'called, filled, pulled, rolled, yelled', grid: 'RKKAWPJVXDGX\nONFIYJIEVTBC\nLRYELLEDALAA\nLRQAQFAZIYHL\nEOAMBDZLWYJL\nDAIEFILLEDPE\nPULLEDWXUMKD\nOTZVBBXXMHPL' }) },
      '2026-12-16': { optional: true, note: 'OPTIONAL (on your list as optional), so it shows under “📄 Optional from school” on his day (not locked, not counted). Same letter grid and words as the school word search “Ending -ing”: falling, telling, asking, willing, calling, hidden across → and down ↓.', set: () => ({ heading: 'Ending -ing', pattern: 'ing', words: 'falling, telling, asking, willing, calling', grid: 'TLSFCALLINGW\nESXAZEUGPBXI\nLBXLRNVXZWWL\nLAGLVIOSCYNL\nIGWIKMGBMOZI\nNGBNLKQAYONN\nGRKGASKINGWG\nHVHGQFDKWMHA' }) },
    },
    own: () => { const c = { heading: 'Long a: a_e', pattern: 'a_e', words: 'cake, game, lake, name, plate, snake, gate, wave', grid: '' }; c.grid = L_makeSearch(L_list(c.words)); return c; },
    fields: () => [
      { k: 'heading', label: 'Title', type: 'text' },
      { k: 'pattern', label: 'Spelling pattern (optional)', type: 'text', help: 'Like o_e or ai, or VCe for every silent e. Found words show it in color. Leave empty to skip.' },
      { k: 'words', label: 'Words to find', type: 'area', help: 'Separate with commas. Each one has to be in the grid, across or down.' },
      { k: 'grid', label: 'Letter grid', type: 'area', rows: 8, help: 'One row of letters per line, every row the same length. Tap 🎲 to make a new grid from the words.' },
      { k: 'any', label: 'Words can also go diagonally and backward (like the school’s _ce search)', type: 'check' }
    ],
    acts: mode => mode === 'own' ? [['grid', '🎲 Make a new puzzle from the words']] : [],
    act: (a, c) => { if (a === 'grid') c.grid = L_makeSearch(L_list(c.words)); },
    title: c => `Word Search${(c.heading || '').trim() ? ': ' + c.heading.trim() : ''}`,
    data: c => ({ heading: (c.heading || '').trim(), pattern: (c.pattern || '').trim(), words: [...new Set(L_list(c.words).map(L_letters).filter(Boolean))], rows: L_lines(c.grid).map(r => r.toUpperCase().replace(/[^A-Z]/g, '')).filter(Boolean), any: !!c.any }),
    check: d => {
      if (!d.words.length) return 'Type the words to find.';
      if (!d.rows.length) return 'Type the letter grid (or tap 🎲 to make one).';
      if (d.rows.some(r => r.length !== d.rows[0].length)) return 'Every row of the grid needs the same number of letters.';
      const gone = d.words.filter(w => !L_findIn(d.rows, w, d.any));
      return gone.length ? `These aren’t in the grid (${d.any ? 'any direction' : 'across or down'}): ${gone.join(', ')}.` : '';
    }
  },
  /* Nov 16, 2026 (Stride "Finish the Job", Silent e spelling for sound /ō/): pick a word from the box, write it in the blank, read the sentence out loud */
  fillin: {
    name: 'Fill in the Blank', cls: 'phonics',
    help: 'A word box and sentences with a missing word. On screen he types the word that fits into the blank (a word he tries that doesn’t fit gets crossed out), then reads the whole sentence out loud. His reading is saved for Parent Review.',
    schools: {
      '2026-11-16': { note: 'Same word box and sentences as the school sheet “Finish the Job” (Silent e Spelling for Sound /ō/).', set: () => ({ heading: 'Finish the Job', label: 'Silent e spelling for sound /ō/', bank: 'time, hope, miles, robe, vase, plate', sentences: 'I rode my bike for five [miles].\nPut the rose in a [vase].\nFor the first [time], I can skate fast.\nDid you put the cake on this [plate]?\nThe king has a red [robe].\nI [hope] the plane is on time.', aloud: true }) }
    },
    own: () => ({ heading: 'Finish the Sentence', label: 'Long o: o_e', bank: 'home, rope, nose, bone, note, stone', sentences: 'The dog dug up a [bone].\nI wrote Mom a [note].\nWe walked [home] from the park.\nShe can jump [rope] fast.\nI smell with my [nose].\nHe sat on a big [stone].', aloud: true }),
    fields: () => [
      { k: 'heading', label: 'Title', type: 'text' },
      { k: 'label', label: 'Lesson (optional)', type: 'text' },
      { k: 'bank', label: 'Word box', type: 'text', help: 'Separate with commas.' },
      { k: 'sentences', label: 'Sentences', type: 'area', rows: 6, help: 'One per line. Put the missing word in [square brackets]: I rode my bike for five [miles].' },
      { k: 'aloud', label: 'Then read the sentence out loud (microphone)', type: 'check' },
      { k: 'pick', label: 'Tap the word instead of typing it (for words that mean different things, like who / whose)', type: 'check' },
      { k: 'teach', label: 'Learn It first (optional)', type: 'area', rows: 3, help: 'One word per line: word | what it means | an example | a trick (optional). who | asks about a person | Who is at the door?' },
      { k: 'tips', label: 'Clues after a wrong answer (optional)', type: 'area', rows: 3, help: 'One per line: the right word, then the clue. {next} is the word after the blank (it lights up). whose: Look at {next}. Who owns the {next}? Use whose.' }
    ],
    acts: () => [],
    title: c => (c.heading || '').trim() || 'Fill in the Blank',
    data: c => ({ heading: LT.fillin.title(c), label: (c.label || '').trim(), bank: L_list(c.bank), aloud: !!c.aloud, pick: !!c.pick,
      teach: L_lines(c.teach).map(l => { const [w, mean, ex, trick] = l.split('|').map(x => (x || '').trim()); return w && mean ? { w, mean, ex: ex || '', trick: trick || '' } : null; }).filter(Boolean),
      tips: Object.fromEntries(L_lines(c.tips).map(l => { const i = l.indexOf(':'); return i > 0 ? [l.slice(0, i).trim().toLowerCase(), l.slice(i + 1).trim()] : null; }).filter(Boolean)),
      sents: L_lines(c.sentences).map(l => { const m = l.match(/\[([^\]]+)\]/); return m ? { a: l.slice(0, m.index), w: m[1].trim(), b: l.slice(m.index + m[0].length) } : null; }).filter(Boolean) }),
    check: d => {
      if (!d.sents.length) return 'Type a sentence with the missing word in [square brackets].';
      const out = d.sents.map(s => s.w).filter(w => !d.bank.some(b => b.toLowerCase() === w.toLowerCase()));
      return out.length ? `Add these to the word box: ${out.join(', ')}.` : '';
    }
  },
  /* Nov 18, 2026 (Stride "Addition Strategies (A)": Add Three Numbers): use a fact to add the same numbers in a new order,
     find the two numbers that make 10 then add, and add three numbers */
  add3: {
    name: 'Add Three Numbers', cls: 'math',
    help: 'Adding three numbers. Use the fact: the same numbers in a new order make the same answer. Make a 10: he taps the two numbers that make 10, then adds the third. Add: three numbers, with 🆘 Show me dots if he needs them.',
    schools: {
      '2026-11-18': { note: 'Same numbers as the school sheet “Addition Strategies (A): Add Three Numbers”.', set: () => ({ heading: 'Add Three Numbers', facts: '5 + 2 + 7 | 7 + 2 + 5\n3 + 3 + 6 | 3 + 3 + 6\n9 + 4 + 6 | 4 + 6 + 9\n6 + 9 + 1 | 6 + 9 + 1\n5 + 6 + 3 | 3 + 5 + 6\n15 + 2 + 1 | 15 + 2 + 1', tens: '6 + 5 + 4\n3 + 8 + 2\n7 + 9 + 3\n2 + 9 + 1', adds: '1 + 4 + 3\n8 + 5 + 5\n10 + 9 + 1\n4 + 3 + 2' }) }
    },
    own: () => L_add3Random(),
    fields: () => [
      { k: 'heading', label: 'Title', type: 'text' },
      { k: 'facts', label: 'Use the fact to add', type: 'area', rows: 4, help: 'One per line: the fact | the same numbers in a new order. 5 + 2 + 7 | 7 + 2 + 5 (the answer is worked out for you). Leave empty to skip.' },
      { k: 'tens', label: 'Circle the two numbers that make 10, then add', type: 'area', rows: 3, help: 'One per line: 6 + 5 + 4. Two of the numbers have to make 10. Leave empty to skip.' },
      { k: 'adds', label: 'Add', type: 'area', rows: 3, help: 'One per line: 1 + 4 + 3. Leave empty to skip.' }
    ],
    acts: mode => mode === 'own' ? [['shuffle', '🎲 New numbers']] : [],
    act: (a, c) => { if (a === 'shuffle') Object.assign(c, L_add3Random()); },
    title: c => (c.heading || '').trim() || 'Add Three Numbers',
    data: c => {
      const sum3 = l => L_ints(l).slice(0, 3);
      return { heading: LT.add3.title(c),
        facts: L_lines(c.facts).map(l => { const [a, b] = l.split('|'); const f = sum3(a), q = sum3(b || a); return f.length === 3 && q.length === 3 ? { f, q } : null; }).filter(Boolean),
        tens: L_lines(c.tens).map(sum3).filter(x => x.length === 3),
        adds: L_lines(c.adds).map(sum3).filter(x => x.length === 3) };
    },
    check: d => {
      if (!d.facts.length && !d.tens.length && !d.adds.length) return 'Type some problems, like 5 + 2 + 7.';
      const off = d.facts.filter(x => [...x.f].sort().join() !== [...x.q].sort().join());
      if (off.length) return `In “Use the fact”, the new order has to use the same numbers: ${off.map(x => x.f.join(' + ')).join('; ')}.`;
      const no10 = d.tens.filter(t => !L_tenPair(t));
      return no10.length ? `Two numbers have to make 10 in: ${no10.map(t => t.join(' + ')).join('; ')}.` : '';
    }
  },
  /* Nov 19, 2026 (Stride "Addition Strategies (B): Add by Counting On within 20"): start at the bigger number, then hop one at a time on a number line */
  counton: {
    name: 'Count On', cls: 'math',
    help: 'Add by counting on. Count on: he taps the number to start on (the bigger one), hops one number at a time on a number line, then types the answer. Add: two numbers, with 🆘 Show me the number line if he needs it.',
    schools: {
      '2026-11-19': { note: 'Same numbers as the school sheet “Addition Strategies (B): Add by Counting On within 20”. 12 + 5 and 14 + 4 are stacked (one number on top of the other), like the sheet.', set: () => ({ heading: 'Add by Counting On', line: '9 + 2\n3 + 16\n11 + 4\n6 + 11\n13 + 7', adds: '9 + 4\n5 + 10\ndown: 12 + 5\ndown: 14 + 4' }) },
      '2026-11-30': { note: 'Same problems as the school sheet “Addition Strategies (C): Add Near Doubles within 20” (problems 1–9). The ten-frames and the doubles break-apart boxes aren’t built in, so he adds each one, with 🆘 Show me the number line if he needs it.', set: () => ({ heading: 'Add Near Doubles', line: '', adds: '6 + 6\n8 + 8\n9 + 9\n10 + 9\n7 + 9\n8 + 6\n5 + 6\n6 + 7\n7 + 5' }) }
    },
    own: () => L_countOnRandom(),
    fields: () => [
      { k: 'heading', label: 'Title', type: 'text' },
      { k: 'line', label: 'Count on with a number line', type: 'area', rows: 4, help: 'One per line: 9 + 2. The number line goes to 20. Leave empty to skip.' },
      { k: 'adds', label: 'Add', type: 'area', rows: 3, help: 'One per line: 9 + 4. Put “down:” in front to stack it (12 on top of + 5): down: 12 + 5. Leave empty to skip.' }
    ],
    acts: mode => mode === 'own' ? [['shuffle', '🎲 New numbers']] : [],
    act: (a, c) => { if (a === 'shuffle') Object.assign(c, L_countOnRandom()); },
    title: c => (c.heading || '').trim() || 'Add by Counting On',
    data: c => {
      const two = l => { const n = L_ints(l).slice(0, 2); return n.length === 2 ? { n, down: /^\s*down\s*:/i.test(l) } : null; };
      return { heading: LT.counton.title(c), line: L_lines(c.line).map(two).filter(Boolean), adds: L_lines(c.adds).map(two).filter(Boolean) };
    },
    check: d => {
      if (!d.line.length && !d.adds.length) return 'Type some problems, like 9 + 2.';
      const big = d.line.filter(x => x.n[0] + x.n[1] > 20);
      return big.length ? `The number line goes to 20, so these are too big for it: ${big.map(x => x.n.join(' + ')).join('; ')}. Put them under Add.` : '';
    }
  },
  /* Nov 18, 2026 (Stride "Make Connections: The Water of Life" (C)): a chart that compares characters, one row per character */
  compare: {
    name: 'Compare Chart', cls: 'ela',
    help: 'A chart that compares characters in a story: one row per character, one question per column. For a yes/no or good/bad question he taps the answer (checked if you give the answer). For the others he says his answer out loud first (saved), then writes a few words. You see his chart, his voice and his writing in Parent Review.',
    schools: {
      '2026-11-18': { note: 'Same chart as the school sheet “Make Connections: The Water of Life” (C): the older brothers and the youngest brother, four questions. The yes/no and good/bad answers are filled in from the story; he writes the other two in his own words.', set: () => ({ heading: 'Make Connections: “The Water of Life”', inst: 'Fill in the chart to compare the brothers in “The Water of Life.”', cols: 'What words describe the characters?\nHow do the characters treat the dwarf?\nDo the characters lie to the king? | yes | no\nIs the ending good or bad for the characters? | good | bad', rows: 'Older brothers | | | yes | bad\nYoungest brother | | | no | good', bank: 'rude, mean, greedy, kind, nice, polite, helpful, brave', say: true }) },
      '2026-11-24': { note: 'Same questions as the school sheet “Make Connections: The Wonderful Brocade” (C), which compares it with “The Water of Life”. On paper the questions go down the side and the stories across the top; here each story is a row and each question a column, so he does one story at a time. “Which brother finds what he is looking for?” is a tap answer (the youngest brother in both stories); he says and writes the other four in his own words.', set: () => ({ heading: 'Make Connections: “The Wonderful Brocade”', inst: 'Fill in the chart to compare and contrast two stories.', rowHead: 'Stories', cols: 'What is the setting?\nWhat are the brothers looking for?\nWho are the brothers trying to help?\nWhich brother finds what he is looking for? | the older brothers | the youngest brother\nWhat happens to the youngest brother at the end?', rows: '“The Wonderful Brocade” | | | | the youngest brother\n“The Water of Life” | | | | the youngest brother', bank: 'China, village, mountain, kingdom, castle, brocade, water, mother, father, king, sick, youngest, married, princess, fairy, home, happy', say: true }) },
      '2026-12-01': { note: 'Same chart as the school sheet “Theme Time: Lessons to Learn” (Lessons to Learn Wrap-Up): the three problems from the unit; for each one he says, then writes, how the character solves it.', set: () => ({ heading: 'Theme Time: Lessons to Learn', inst: 'Each of the main characters has a problem. How do the characters solve their problems? Complete the chart.', rowHead: 'Problem', cols: 'Solution: how does he solve the problem?', rows: 'The poor man has to do difficult tasks to marry the princess.\nThe king’s youngest son needs to find the water of life.\nThe youngest son needs to find his mother’s brocade.', bank: 'help, helps, helped, kind, brave, friends, dwarf, fairy, fairies, horse, mountain, water, brocade, princess, king, mother, finds, tasks', say: true }) },
      '2026-12-02': { note: 'The school KWL chart for “By the Light of the Moon” (A): what he KNOWS, what he WANTS to find out, and what he LEARNED. The sheet’s example for each column is in the question so he sees what kind of answer goes there; he says, then writes, his own.', set: () => ({ heading: 'KWL Chart: “By the Light of the Moon”', inst: 'Complete the KWL chart. An example is given for each column.', rowHead: 'The moon', cols: 'K: What do you KNOW? (Example: The moon is round.)\nW: What do you WANT to find out? (Example: When did the first astronaut walk on the moon?)\nL: What did you LEARN? (Example: It takes about one month for the moon to go around the earth one time.)', rows: 'My ideas', bank: 'moon, round, sky, night, light, bright, sun, earth, stars, shape, crescent, full, half, month, astronaut, rocket, craters, walk, space', say: true }) },
      '2026-12-15': { note: 'Same chart as the school sheet “Make Connections: Women in Space” (B): compare and contrast two astronauts, Neil Armstrong and Sally Ride. On paper the questions go down the side and the astronauts across the top; here each astronaut is a row, so he does one at a time. “Went to space more than once?” is a tap answer (yes for both: Armstrong on Gemini 8 and Apollo 11, Ride on two shuttle flights). He says, then writes, the other three. For you: Armstrong became an astronaut in 1962, first went to space in 1966, and was the first person to walk on the moon (1969). Ride became an astronaut in 1978, first went to space in 1983, and was the first American woman in space.', set: () => ({ heading: 'Make Connections: “Women in Space”', inst: 'Fill in the chart to compare and contrast two astronauts.', rowHead: 'Astronaut', cols: 'Year became an astronaut?\nFirst year in space?\nWent to space more than once? | yes | no\nWhy important?', rows: 'Neil Armstrong | | | yes\nSally Ride | | | yes', bank: 'first, person, woman, American, walk, walked, moon, space, shuttle, rocket, astronaut, flew', say: true }) },
    },
    own: () => ({ heading: 'Compare the Characters', inst: 'Fill in the chart to compare the characters.', cols: 'What words describe the character?\nWhat does the character want?\nIs the character kind? | yes | no', rows: 'The tortoise | | | yes\nThe hare | | | no', bank: '', say: true }),
    fields: () => [
      { k: 'heading', label: 'Title', type: 'text' },
      { k: 'inst', label: 'What to do', type: 'text' },
      { k: 'cols', label: 'Questions (one column each)', type: 'area', rows: 4, help: 'One per line. For a question he answers by tapping, add the choices after |: Do the characters lie to the king? | yes | no' },
      { k: 'rowHead', label: 'First column heading (optional)', type: 'text', help: 'Leave empty for “Characters”. Use “Stories” when each row is a story.' },
      { k: 'rows', label: 'Characters (one row each)', type: 'area', rows: 3, help: 'One per line. To check a tapping answer, add the answers after | in column order, leaving his-own-words columns empty: Older brothers | | | yes | bad' },
      { k: 'bank', label: 'Word box to help his spelling (optional)', type: 'text', help: 'Separate with commas. Shown when he writes. Leave empty for none.' },
      { k: 'say', label: 'Say each written answer out loud first (microphone)', type: 'check' }
    ],
    acts: () => [],
    title: c => (c.heading || '').trim() || 'Compare Chart',
    data: c => {
      const cols = L_lines(c.cols).map(l => { const p = l.split('|').map(x => x.trim()); return { q: p[0], choices: p.slice(1).filter(Boolean) }; }).filter(x => x.q);
      const rows = L_lines(c.rows).map(l => { const p = l.split('|').map(x => x.trim()); return { name: p[0], ans: cols.map((col, k) => { const a = p[k + 1] || ''; return col.choices.length ? (col.choices.find(ch => ch.toLowerCase() === a.toLowerCase()) || '') : ''; }) }; }).filter(x => x.name);
      return { heading: LT.compare.title(c), inst: (c.inst || '').trim(), rowHead: (c.rowHead || '').trim() || 'Characters', cols, rows, bank: L_list(c.bank), say: !!c.say };
    },
    check: d => !d.cols.length ? 'Type at least one question.' : !d.rows.length ? 'Type at least one character.' : ''
  },
  /* Nov 18, 2026 (Dylan: "He thinks have has a silent e in it cause it has an e in it"): what makes a silent e,
     and heart words that break the rule. Learn It (add an e: cap → cape) → Detective (yes/no + the 3 checks, every word) */
  silente: {
    name: 'Silent e Detective', cls: 'phonics', noSchool: true,
    help: 'What makes a silent e. Learn It: he adds an e to a word (cap → cape) and hears the vowel say its name, then meets the heart words that break the rule (have, give, come, some). Detective: for each word he says if it has a silent e, then sees the 3 checks: the e is at the end, a vowel + one letter + e, the vowel says its name. Heart words (have) aren’t silent e words.',
    schools: {},
    own: () => ({ pairs: 'cap, cape\nkit, kite\nhop, hope\ncub, cube\nthem, theme', heart: 'have, give, come, some', words: 'have, cake, bed, hike, give, these, ten, rope, come, five, help, some' }),
    fields: () => [
      { k: 'pairs', label: 'Learn It: add a silent e', type: 'area', rows: 4, help: 'One pair per line: cap, cape. Leave empty to skip Learn It.' },
      { k: 'heart', label: 'Heart words that break the rule', type: 'text', help: 'Separate with commas. They have an e at the end, but the vowel doesn’t say its name. Shown at the end of Learn It.' },
      { k: 'words', label: 'Detective words', type: 'area', rows: 3, help: 'Separate with commas. Mix silent e words (cake), words with an e that isn’t at the end (bed), and heart words (have). The answer is worked out for you.' }
    ],
    acts: () => [],
    title: () => '🛠️ Silent e Detective',
    data: c => ({ pairs: L_lines(c.pairs).map(l => L_list(l)).filter(x => x.length === 2).map(([a, b]) => ({ a: a.toLowerCase(), b: b.toLowerCase() })),
      heart: L_list(c.heart).map(w => w.toLowerCase()), words: L_list(c.words).map(w => w.toLowerCase()).filter(w => /^[a-z]+$/.test(w)).map(w => ({ w, ...L_silentE(w) })) }),
    check: d => !d.pairs.length && !d.words.length ? 'Type some pairs or some detective words.' : (d.pairs.filter(p => p.b !== p.a + 'e').map(p => `${p.a} + e isn’t ${p.b}`)[0] || '')
  }
};
/* Silent e Detective: the 3 checks for a word. end = e is the last letter; vce = a vowel, 1–2 letters, then that e; name = the vowel says its name (not a heart word) */
function L_silentE(w) {
  const end = /e$/.test(w), m = w.match(/([aeiou])([bcdfghjklmnpqrstvwxz]{1,2})e$/), vce = !!m, heart = vce && L_IRREG.has(w);
  return { end, vce, heart, ok: vce && !heart, v: m ? m[1] : '', vi: m ? m.index : -1 };
}
/* Planned extra help (Nov 18, 2026, Dylan: "create assignments for extra help so we can push to the ipad now").
   autoSchool (index.html) puts each on his day like the school sheets, but as 🛠️ Extra help (a.extra), not 📄 School.
   key must be unique; removing one on the Worksheets page keeps it off (autoSkip 'plan:<key>'). */
/* Nov 30, 2026 (Dylan: options 1, 2 and 3 "as like optional help… it auto adds if he gets more than x wrong"): practice packs for a
   kind of mistake. spell.html counts his mistakes by kind (trapAt) and, past the grown-up's number, puts the pack in "🎯 Extra practice
   (optional)" at the bottom of his day. Ids: opt-<kind>-<k>-<day it started>; do.html builds each one from here. */
const L_OPT_PACKS = {
  ing: { name: 'i before ng / nk', items: [
    { k: 'fix', tool: 'fixit', title: '🎯 -ing and -ink words', set: () => ({ words: 'thing, sing, ring, king, bring, pink, sink, think', trace: '2' }) },
    { k: 'chain', tool: 'chains', title: '🎯 Word Chains: -ing and -ink', set: () => ({ lesson: 'Extra practice', concept: 'ing, ink', words: 'sing, ring, king, wing, wink, pink, sink, think', heart: '', chains: 'sing, ring, king, wing\nwing, wink, pink, sink, think', sentences: 'The king can sing.\nI think the ink is pink.' }) },
    { k: 'sort', tool: 'sort', title: '🎯 ee or i? Listen and sort', set: () => ({ heading: 'ee or i?', heads: 'ee, i', words: 'green, sing, feet, sink, seen, king, sheep, think', spell: true, say: false }) }
  ] },
  qu: { name: 'q and u go together', items: [
    { k: 'fix', tool: 'fixit', title: '🎯 qu words', set: () => ({ words: 'quack, quick, quit, quilt, queen, quiz', trace: '2' }) }
  ] },
  ck: { name: 'ck after a short vowel', items: [
    { k: 'fix', tool: 'fixit', title: '🎯 -ck words', set: () => ({ words: 'duck, back, sick, rock, kick, truck', trace: '2' }) },
    { k: 'sort', tool: 'sort', title: '🎯 -ck or -ke? Listen and sort', set: () => ({ heading: '-ck or -ke?', heads: '–ck, –ke', words: 'back, bake, lick, like, duck, poke, sock, cake', spell: true, say: false }) }
  ] },
  yend: { name: 'y at the end saying ee', items: [
    { k: 'fix', tool: 'fixit', title: '🎯 Words that end in y', set: () => ({ words: 'happy, any, many, funny, puppy, baby', trace: '2' }) }
  ] },
  vce: { name: 'quiet e', items: [
    { k: 'det', tool: 'silente', title: '🎯 Silent e Detective', set: () => ({ pairs: 'hat, hate\nkit, kite\nhop, hope\ncub, cube', heart: 'there, are, have, were', words: 'cake, cat, kite, kit, home, hop, cute, cut, the, she' }) }
  ] }
};
function L_optFind(id) {   // opt-<kind>-<k>-<YYYY-MM-DD> → { pack, item, day }
  const m = /^opt-([a-z]+)-([a-z]+)-(\d{4}-\d{2}-\d{2})$/.exec(String(id || '')); if (!m) return null;
  const pack = L_OPT_PACKS[m[1]], item = pack && pack.items.find(x => x.k === m[2]); return item ? { pack, item, day: m[3] } : null;
}
const L_PLANNED = [
  /* Dec 3, 2026 (Dylan: "lets add it for tomorrow"): 🔟 Make 10 partners, a 2-minute warm-up with his Math, every school day from 12/4
     until he gets all 6 right the first time 2 days in a row (do.html autoSchoolHere, repeat). 8, 9 and 4 every day (his misses on 12/3),
     plus 3 more that change by day. */
  { key: 'm10partners', repeat: true, from: '2026-12-04', until: '2026-12-08', streak: 2,   /* Dec 8 (Dylan: "why does he keep having Make 10 partners… he doesn't need that daily"): stopped after 12/8 */ work: true, tool: 'make10', title: '🔟 Make 10 partners (warm-up)', why: 'He knows how making 10 works but not the make-10 partners by heart yet (missed 4 needs 6, 8 needs 2, 9 needs 1). A little every day until he gets them all right 2 days in a row.',
    set: day => { const rest = [1, 2, 3, 5, 6, 7], h = [...String(day || '')].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);
      const pick = rest.map((n, i) => [n, (h >> (i * 3)) & 7, i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).slice(0, 3).map(x => x[0]);
      const all = [8, 9, 4, ...pick], order = all.map((n, i) => [n, (h * (i + 3)) % 97]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
      return { heading: 'Make 10 Partners', probs: order.map(n => `partner: ${n}`).join('\n') }; } },
  /* Dec 3, 2026, 2:44 PM (Dylan: C on the Making 10 quiz → "learning material… then requiz him on the same concepts, in the same
     assignment"). He missed 4 + 10 (put 5), "4 needs ? to make 10" (put 3) and "8 needs ? to make 10" (put 5). */
  { key: 'make10redo-1203', day: '2026-12-03', tool: 'make10', title: '🛠️ Making 10: learn it, practice, quiz again', why: 'He got a C on the Adding by Making 10 Quiz (missed how many more make 10, and 10 + 4). A short lesson, practice with help, then the same kinds of problems as a quiz.',
    set: () => ({ heading: 'Making 10: Learn It, Then Quiz', probs: 'learn: 10\nfill: 4\nfill: 8\nfill: 6\ntens: 4 + 10\nbond: 8 + 5\nleft: 6 + 8\nquiz:\ntens: 10 + 3\ntens: 6 + 10\nbond: 4 + 8\nbond: 8 + 6\nleft: 7 + 8\nright: 9 + 5\nadd: 7 + 4' }) },
  /* Dec 3, 2026, 2:4x PM: our Moon Phases Quiz taught "new moon" as the last phase; the school's answer is FULL moon. He did ours and
     thinks new moon is right, so this re-teaches it (says it was our mistake first). */
  { key: 'moonfix-1203', day: '2026-12-03', tool: 'quiz', title: '🛠️ Moon phases: let’s fix it!', why: 'Our moon quiz said the new moon comes last. The school’s answer is the full moon, so he learns the right order.',
    set: () => ({ heading: 'Moon Phases: Let’s Fix It!', moon: true, phases: true, sorry: 'Oops! Earlier the moon quiz said the new moon comes last. That was our mistake! The full moon comes last. Let’s watch it again the right way.', questions: [
      'What is the last phase of the moon? | full moon | half moon | new moon | full moon // The moon goes new moon, crescent, half moon, and last, the full moon: big and round!',
      'Which phase comes first? | new moon | half moon | full moon | new moon // First is the new moon. It is dark, so we can hardly see it.',
      'What comes right before the full moon? | crescent moon | half moon | new moon | half moon // Half moon, then full moon. The moon gets bigger and bigger.'
    ].join('\n') }) },
  /* Dec 3, 2026: the school's math quiz "5.04 Quiz: Adding by Making 10" (from Dylan's screenshots). quiz: true = it goes in the 📝 Quiz step
     (after the worksheets), not in Extra help. 4 + 7 breaks the 7 apart; 6 + 8 is □ + □ + 8 (6 = 4 + 2). */
  /* Dec 8, 2026: the school's math quiz "4.02 Quiz: Comparing Lengths" (Dylan's screenshots): the pencil and the crayon each next to the
     same pen (the pencil is longer), the dog and the plant each next to the same table (the plant is taller). */
  /* Dec 9, 2026: the school quizzes "7.05 Quiz: Spelling List 5" (he hears each word and types it; question 7 is a word sort question)
     and "4.03 Quiz: Measuring with Different Units" (toothbrush = 8 buttons; the right way to measure the carrot with beans). */
  /* Dec 9, 2026, 11:43 AM (Dylan: 2 of 3 on our Eagle on the Moon Check-In Quiz; he missed the school's question, picked cause and
     effect for sequence. "retake this question specifically… some help… before the quiz… nothing long"): 3 short cards on the three
     text structures with their clue words, 2 practice taps with new sentences, then the school's question again with its paragraph. */
  { key: 'textstruct-1209', day: '2026-12-09', tool: 'quiz', title: '🛠️ Text structure: learn it, then try the Eagle question again', why: 'On The Eagle on the Moon Check-In Quiz he picked “cause and effect” for “What is the text structure of this paragraph?” (answer: sequence). A short lesson on the three structures and their clue words, 2 practice taps, then the school’s question again.',
    set: () => ({ heading: 'Text Structure: Try It Again', schoolQ: 'What is the text structure of this paragraph?', passage: 'Soon, the Eagle was on its way to the Moon. It flew for about two hours. At last, it was very close to the surface. Then something went wrong. The Eagle was heading straight for some rocks.',
      learn: [
        '**Sequence** tells the order things happen: first, next, last. Clue words: **first**, **soon**, **then**, **next**, **at last**.',
        '**Cause and effect** tells why something happens. Clue words: **because** and **so**. It rained, **so** the grass got wet.',
        '**Compare and contrast** tells how two things are the same and different. Clue words: **both**, **but**, **same**, **different**.',
        'First, I put on my socks. Then I put on my shoes. At last, I went outside. What is the text structure? | cause and effect | sequence | compare and contrast | sequence // First, then and at last tell the order things happened.',
        'The dog was hungry, so it ate its food. What is the text structure? | cause and effect | sequence | compare and contrast | cause and effect // So tells why: the dog ate because it was hungry.'
      ].join('\n'),
      questions: 'What is the text structure of this paragraph? | cause and effect | sequence | compare and contrast | sequence // Sequence means the order things happen. The words soon, at last and then tell us the order.' }) },
  { key: 'spellquiz-1209', day: '2026-12-09', tool: 'quiz', quiz: true, title: '📝 Spelling List 5 Quiz', why: 'The school quiz “7.05 Spelling List 5”, the same 9 questions in the same order: he hears each word and spells it; question 7 asks why “shell” goes under “sh” in a word sort.',
    set: () => ({ heading: 'Spelling List 5 Quiz', schoolQ: 'Spell: chop\nSpell: ship\nSpell: there\nSpell: what\nSpell: that\nSpell: when\nWhy does the word “shell” begin under the heading “sh” in a word sort?\nSpell: chip\nSpell: shop', questions: 'spell: chop\nspell: ship\nspell: there\nspell: what\nspell: that\nspell: when\nWhy does the word “shell” begin under the heading “sh” in a word sort? | The word shell begins with the letters sh. | The word shell begins with the letters th. | The word shell begins with the letters ch. | The word shell begins with the letters sh. // Shell starts with s and h: sh, like ship and shop. That’s why it goes under the sh heading.\nspell: chip\nspell: shop' }) },
  /* Dec 15, 2026 (~8:20 AM, Dylan's screenshots for Tue 12/15): the school quiz "2.09 Quiz: Reading Charts" (4 points). A tally chart of
     fruits (apple 4, orange 2, banana 6: 5 and 1 more) and a T-chart of cold drinks (4) and hot drinks (3). Which fruit has the most? banana.
     How many MORE bananas than oranges? 6 − 2 = 4. How many drinks are cold? 4 (typed in the box). How many FEWER hot than cold? 1.
     The school's own choices. fix: per school question, 2 practice questions on new charts, then the school's question last. */
  { key: 'chartquiz-1215', day: '2026-12-15', tool: 'chartread', quiz: true, title: '📝 Reading Charts Quiz', why: 'The school quiz “2.09 Reading Charts”, the same 4 questions with the school’s choices: which fruit has the most (banana), how many MORE bananas than oranges (4), how many drinks are cold (4), how many FEWER hot drinks than cold (1).',
    set: () => ({ heading: 'Reading Charts Quiz', inst: 'Listen to each question and use the chart.',
      schoolQ: 'Which fruit has the most?\nHow many MORE bananas than oranges are in the basket?\nHow many drinks are cold? Enter the number of cold drinks in the box.\nHow many FEWER drinks are hot than cold?',
      boards: [
          '[fruit] tally Fruits',
          '🍎 apples = 4',
          '🍊 oranges = 2',
          '🍌 bananas = 6',
          '[drinks] tchart',
          'Cold = 🥤 iced tea, 🧃 juice, 🥛 milk, 🧋 smoothie',
          'Hot = ☕ hot cocoa, 🍵 tea, ☕ hot cider',
          '[pets] tally Pets',
          '🐶 dogs = 3',
          '🐱 cats = 7',
          '🐟 fish = 4',
          '[balls] tally Balls',
          '⚽ soccer balls = 5',
          '🏀 basketballs = 2',
          '⚾ baseballs = 4',
          '[snacks] tchart',
          'Sweet = 🍪 cookie, 🍩 donut, 🧁 cupcake, 🍫 chocolate, 🍭 lollipop',
          'Salty = 🥨 pretzel, 🍿 popcorn, 🍟 fries',
          '[weather] tchart',
          'Sunny = ☀️×6',
          'Rainy = 🌧️×2'
        ].join('\n'),
      probs: [
          'fruit: Which fruit has the most? | 🍌 banana | 🍎 apple | 🍊 orange | 🍌 banana',
          'fruit: How many MORE bananas than oranges are in the basket? | 2 more bananas | 3 more bananas | 4 more bananas | 4 more bananas',
          'drinks: How many drinks are cold? Enter the number of cold drinks in the box. = 4',
          'drinks: How many FEWER drinks are hot than cold? | 1 fewer hot drink | 3 fewer hot drinks | 7 fewer hot drinks | 1 fewer hot drink'
        ].join('\n'),
      fix: {
        'Which fruit has the most?': [
          'pets: Which pet has the most? | 🐶 dogs | 🐱 cats | 🐟 fish | 🐱 cats // A tally with a line across is 5. Cats: 5 and 2 more = 7. That is the most.',
          'balls: Which ball has the most? | ⚽ soccer ball | 🏀 basketball | ⚾ baseball | ⚽ soccer ball // The soccer balls have a bundle of 5 (4 lines and a line across). 5 is the most.',
          'fruit: Which fruit has the most? | 🍌 banana | 🍎 apple | 🍊 orange | 🍌 banana'
        ].join('\n'),
        'How many MORE bananas than oranges are in the basket?': [
          'pets: How many MORE cats than dogs are there? | 2 more cats | 4 more cats | 10 more cats | 4 more cats // Cats: 7. Dogs: 3. 7 − 3 = 4 more.',
          'balls: How many MORE soccer balls than basketballs are there? | 2 more soccer balls | 3 more soccer balls | 7 more soccer balls | 3 more soccer balls // Soccer balls: 5. Basketballs: 2. 5 − 2 = 3 more.',
          'fruit: How many MORE bananas than oranges are in the basket? | 2 more bananas | 3 more bananas | 4 more bananas | 4 more bananas'
        ].join('\n'),
        'How many drinks are cold? Enter the number of cold drinks in the box.': [
          'snacks: How many snacks are sweet? = 5 // Count only the pictures under Sweet: 5.',
          'weather: How many days were sunny? = 6 // Count only the suns under Sunny: 6.',
          'drinks: How many drinks are cold? Enter the number of cold drinks in the box. = 4'
        ].join('\n'),
        'How many FEWER drinks are hot than cold?': [
          'snacks: How many FEWER snacks are salty than sweet? | 2 fewer salty snacks | 3 fewer salty snacks | 8 fewer salty snacks | 2 fewer salty snacks // Sweet: 5. Salty: 3. 5 − 3 = 2 fewer.',
          'weather: How many FEWER rainy days than sunny days? | 2 fewer rainy days | 4 fewer rainy days | 8 fewer rainy days | 4 fewer rainy days // Sunny: 6. Rainy: 2. 6 − 2 = 4 fewer.',
          'drinks: How many FEWER drinks are hot than cold? | 1 fewer hot drink | 3 fewer hot drinks | 7 fewer hot drinks | 1 fewer hot drink'
        ].join('\n')
      } }) },
  /* Dec 16, 2026 (~8:45 AM, Dylan's screenshots for Wed 12/16): the school quiz "2.10 Quiz: Reading Picture Graphs and Pictographs" (4 points,
     he types each number in the box). Pets at the vet picture graph (cats 4, dogs 6, birds 3, 6 boxes a row) and an Instruments pictograph
     (drums 3, trumpets 7, guitars 5; Key: each ✖ = 1 instrument). Cats? 4. Birds AND dogs? 9. Trumpets? 7. How many MORE trumpets than drums? 4.
     Screenshots showed questions 1 and 3; 2 and 4 came from Dylan's list (assumed: 2 uses the Pets graph, 4 the Instruments graph, both typed).
     fix: per school question, 2 practice questions on new graphs, then the school's question last. */
  { key: 'pgquiz-1216', day: '2026-12-16', tool: 'chartread', quiz: true, title: '📝 Reading Picture Graphs and Pictographs Quiz', why: 'The school quiz “2.10 Reading Picture Graphs and Pictographs”, the same 4 questions (he types each number): cats at the vet (4), birds AND dogs (9), trumpets in the band (7), how many MORE trumpets than drums (4).',
    set: () => ({ heading: 'Reading Picture Graphs and Pictographs Quiz', inst: 'Listen to each question and use the graph.',
      schoolQ: 'How many cats are at the vet? Enter the number of cats in the box.\nHow many birds AND dogs are at the vet? Enter the number of birds AND dogs in the box.\nHow many trumpets are in the band? Enter the number of trumpets in the box.\nHow many MORE trumpets THAN drums are in the band?',
      boards: [
          '[pets] picture Pets cols 6',
          '🐱 cats = 4',
          '🐶 dogs = 6',
          '🐤 birds = 3',
          '[band] picture Instruments cols 7',
          '🥁 drums = 3 ✖',
          '🎺 trumpets = 7 ✖',
          '🎸 guitars = 5 ✖',
          'key ✖ = 1 instrument',
          '[fruit] picture Fruit cols 6',
          '🍎 apples = 5',
          '🍌 bananas = 2',
          '🍇 grapes = 4',
          '[toys] picture Toys cols 7',
          '🚗 cars = 6 ✖',
          '🧸 bears = 2 ✖',
          '⚽ balls = 4 ✖',
          'key ✖ = 1 toy'
        ].join('\n'),
      probs: [
          'pets: How many cats are at the vet? Enter the number of cats in the box. = 4',
          'pets: How many birds AND dogs are at the vet? Enter the number of birds AND dogs in the box. = 9',
          'band: How many trumpets are in the band? Enter the number of trumpets in the box. = 7',
          'band: How many MORE trumpets THAN drums are in the band? = 4'
        ].join('\n'),
      fix: {
        'How many cats are at the vet? Enter the number of cats in the box.': [
          'fruit: How many apples are there? = 5 // Count only the apples in the apple row: 5.',
          'fruit: How many grapes are there? = 4 // Count only the grapes in the grape row: 4. Empty boxes don’t count.',
          'pets: How many cats are at the vet? Enter the number of cats in the box. = 4'
        ].join('\n'),
        'How many birds AND dogs are at the vet? Enter the number of birds AND dogs in the box.': [
          'fruit: How many apples AND bananas are there? = 7 // AND means put them together. Apples 5 + bananas 2 = 7.',
          'fruit: How many bananas AND grapes are there? = 6 // Bananas 2 + grapes 4 = 6.',
          'pets: How many birds AND dogs are at the vet? Enter the number of birds AND dogs in the box. = 9'
        ].join('\n'),
        'How many trumpets are in the band? Enter the number of trumpets in the box.': [
          'toys: How many cars are there? = 6 // The key says each ✖ is 1 toy. Count the ✖ in the car row: 6.',
          'toys: How many balls are there? = 4 // Count the ✖ in the ball row: 4.',
          'band: How many trumpets are in the band? Enter the number of trumpets in the box. = 7'
        ].join('\n'),
        'How many MORE trumpets THAN drums are in the band?': [
          'toys: How many MORE cars THAN bears are there? = 4 // Cars: 6. Bears: 2. 6 − 2 = 4 more.',
          'fruit: How many MORE apples THAN bananas are there? = 3 // Apples: 5. Bananas: 2. 5 − 2 = 3 more.',
          'band: How many MORE trumpets THAN drums are in the band? = 4'
        ].join('\n')
      } }) },
  /* Dec 18, 2026 (~8:30 AM, Dylan's screenshots + list for Fri 12/18): the school's "2.14 Unit Checkpoint: Data Online Checkpoint"
     (30 points, 10 questions, audio questions typed by Dylan). Q8: the drinks graph's first column is its label column (juice 4, milk 6),
     so juice AND milk = 10 (Dylan confirmed). Q7 asks about cars only (Dylan). Q9 picture: 4 guinea pigs, 5 squirrels, 2 mice = graph 3.
     fix: per school question, 1 practice on a new chart, then the school's question last. */
  { key: 'datacheck-1218', day: '2026-12-18', tool: 'chartread', quiz: true, title: '📝 Data Online Checkpoint', why: 'The school’s “2.14 Unit Checkpoint: Data Online Checkpoint”, all 10 questions: sort things by room, the muffins Venn diagram (8), make a tally chart of the crayons, pens and pencils, birds that can’t fly (2), waffles vs cereal (1 fewer), make the bookshelf pictograph (1, 3, 5), cars past Rumi’s house (8), juice AND milk (10), the bar graph that matches the animals (graph 3), acorns (6).',
    set: () => ({ heading: 'Data Online Checkpoint', inst: 'Listen to each question and use the chart.',
      schoolQ: [
        'Move the items to sort them into Bedroom, Kitchen, or Living Room.',
        'How many muffins have chocolate chips?',
        'Make a tally chart for the objects in the picture. Move tally marks to the chart for each object.',
        'How many birds can NOT fly? Enter the number of birds in the box.',
        'How many FEWER people choose waffles than cereal?',
        'The top shelf has 1 book, the middle shelf has 3 books, and the bottom shelf has 5 books. Make a pictograph for this.',
        'How many cars pass Rumi’s house?',
        'How many juice AND milk cartons are there?',
        'Which bar graph matches these animals?',
        'How many acorns are collected? Enter the number of acorns in the box.'
      ].join('\n'),
      boards: [
        '[rooms] groups',
        'Bedroom = 🛏️ bed',
        'Kitchen = ☕ coffee maker, 🍞 toaster, 🧊 refrigerator',
        'Living Room = 🛋️ couch',
        '[muffins] venn Chocolate chips | Nuts // The Venn diagram shows muffins with chocolate chips and muffins with nuts.',
        'Chocolate chips = 🧁×5',
        'Chocolate chips + Nuts = 🧁×3',
        'Nuts = 🧁×4',
        '[school] things // Look at the picture.',
        '🖍️ crayons = 5',
        '🖊️ pens = 2',
        '✏️ pencils = 3',
        '[objtally] tally Objects',
        '🖍️ crayons = 5',
        '🖊️ pens = 2',
        '✏️ pencils = 3',
        '[birds] tchart // The T-chart shows birds that can fly and birds that can NOT fly.',
        'Can fly = 🦆 duck, 🦅 eagle, 🐦 blue jay, 🐤 finch, 🐦 cardinal, hawk, pelican',
        'Can NOT fly = 🐧 penguin, ostrich',
        '[breakfast] tally Breakfast Foods // The tally chart shows the breakfast foods people choose.',
        '🥣 cereal = 6',
        '🍳 eggs = 3',
        '🧇 waffles = 5',
        '[shelf] picture Bookshelf cols 6',
        'Top = 1 📙',
        'Middle = 3 📙',
        'Bottom = 5 📙',
        '[vehicles] picture Vehicles cols 10 // The pictograph shows the vehicles that pass Rumi’s house.',
        '🚗 cars = 8 ⭐',
        '🚚 trucks = 5 ⭐',
        '🚌 buses = 2 ⭐',
        'key ⭐ = 1 vehicle',
        '[drinks] picture Drinks cols 10 // The picture graph shows juice, milk, and water.',
        '🧃 juice = 4',
        '🥛 milk = 6',
        '💧 water = 10',
        '[pets] things // Look at the animals.',
        '🐹 guinea pigs = 4',
        '🐿️ squirrels = 5',
        '🐭 mice = 2',
        '[ga] bar Animals max 10', '🐹 guinea pigs = 4 #7FCBC4', '🐿️ squirrels = 2 #B4A0D6', '🐭 mice = 5 #EBA0BC',
        '[gb] bar Animals max 10', '🐹 guinea pigs = 5 #7FCBC4', '🐿️ squirrels = 2 #B4A0D6', '🐭 mice = 4 #EBA0BC',
        '[gc] bar Animals max 10', '🐹 guinea pigs = 4 #7FCBC4', '🐿️ squirrels = 5 #B4A0D6', '🐭 mice = 2 #EBA0BC',
        '[collect] bar Objects Collected max 10 // The bar graph shows the objects collected.',
        '🍃 leaves = 5 #93B5E1',
        '🌰 acorns = 6 #E38FB0',
        '🪨 rocks = 2 #FDCBB0',
        // practice charts for the fix-its
        '[rooms2] groups', 'Bathroom = 🛁 bathtub, 🪥 toothbrush', 'Bedroom = 🛏️ bed, 🧸 teddy bear',
        '[snack] venn Fruit | Red', 'Fruit = 🍌 banana, 🍇 grapes', 'Fruit + Red = 🍎 apple, 🍓 strawberry', 'Red = 🚒 fire truck, 🌹 rose, 🎈 balloon',
        '[toys] things // Look at the toys.', '🚗 cars = 3', '⚽ balls = 4',
        '[toytally] tally Toys', '🚗 cars = 3', '⚽ balls = 4',
        '[legs] tchart // The T-chart shows animals with legs and animals with NO legs.', 'Has legs = 🐶 dog, 🐱 cat', 'Has NO legs = 🐍 snake, 🐟 fish, 🪱 worm',
        '[colors] tally Favorite Colors', '🔴 red = 7', '🔵 blue = 4', '🟢 green = 5',
        '[toybox] picture Toy Box cols 6', 'Cars = 2 🚗', 'Balls = 4 ⚽',
        '[fruitpg] picture Fruit Sold cols 10', '🍎 apples = 6 ⭐', '🍌 bananas = 3 ⭐', 'key ⭐ = 1 fruit',
        '[snacks] picture Snacks cols 10', '🍪 cookies = 3', '🍎 apples = 5', '🥨 pretzels = 6',
        '[farm] things // Look at the farm animals.', '🐄 cows = 3', '🐔 chickens = 5',
        '[fa] bar Farm max 6', '🐄 cows = 5 #FDE68A', '🐔 chickens = 3 #FBCFE8',
        '[fb] bar Farm max 6', '🐄 cows = 3 #FDE68A', '🐔 chickens = 5 #FBCFE8',
        '[toyshop] bar Toys Sold max 10', '🪀 yo-yos = 7 #FDE68A', '🧸 bears = 4 #FBCFE8', '🪁 kites = 3 #BAE6FD'
      ].join('\n'),
      probs: [
        'rooms: @sort Move the items to sort them into Bedroom, Kitchen, or Living Room.',
        'muffins: How many muffins have chocolate chips? | 5 muffins | 8 muffins | 13 muffins | 8 muffins',
        'objtally: @make[school] Make a tally chart for the objects in the picture. Move tally marks to the chart for each object.',
        'birds: How many birds can NOT fly? Enter the number of birds in the box. = 2',
        'breakfast: How many FEWER people choose waffles than cereal? | 1 fewer person | 2 fewer people | 3 fewer people | 1 fewer person',
        'shelf: @make The top shelf has 1 book, the middle shelf has 3 books, and the bottom shelf has 5 books. Make a pictograph for this.',
        'vehicles: How many cars pass Rumi’s house? = 8',
        'drinks: How many juice AND milk cartons are there? | 1 carton | 7 cartons | 10 cartons | 10 cartons',
        'pets: Which bar graph matches these animals? | #ga | #gb | #gc | #gc',
        'collect: How many acorns are collected? Enter the number of acorns in the box. = 6'
      ].join('\n'),
      fix: {
        'Move the items to sort them into Bedroom, Kitchen, or Living Room.': 'rooms2: @sort Move the items to sort them into Bathroom or Bedroom. // Think: where do you use it?\nrooms: @sort Move the items to sort them into Bedroom, Kitchen, or Living Room.',
        'How many muffins have chocolate chips?': 'snack: How many things are fruit? = 4 // Count everything inside the Fruit circle, and that includes the middle part where the circles cross: 2 + 2 = 4.\nmuffins: How many muffins have chocolate chips? | 5 muffins | 8 muffins | 13 muffins | 8 muffins',
        'Make a tally chart for the objects in the picture.': 'toytally: @make[toys] Make a tally chart for the toys in the picture. // Tap each car as you count it. Then each ball. One tally mark for each one: cars 3, balls 4.\nobjtally: @make[school] Make a tally chart for the objects in the picture. Move tally marks to the chart for each object.',
        'How many birds can NOT fly?': 'legs: How many animals have NO legs? = 3 // Count only the animals under Has NO legs: snake, fish, worm = 3.\nbirds: How many birds can NOT fly? Enter the number of birds in the box. = 2',
        'How many FEWER people choose waffles than cereal?': 'colors: How many FEWER people choose green than red? | 1 fewer person | 2 fewer people | 3 fewer people | 2 fewer people // Red has 7 (5 and 2 more). Green has 5. Fewer means take away: 7 − 5 = 2.\nbreakfast: How many FEWER people choose waffles than cereal? | 1 fewer person | 2 fewer people | 3 fewer people | 1 fewer person',
        'The top shelf has 1 book, the middle shelf has 3 books': 'toybox: @make There are 2 cars and 4 balls in the toy box. Make a pictograph for this. // Put 2 cars in the Cars row and 4 balls in the Balls row.\nshelf: @make The top shelf has 1 book, the middle shelf has 3 books, and the bottom shelf has 5 books. Make a pictograph for this.',
        'How many cars pass Rumi’s house?': 'fruitpg: How many apples are sold? = 6 // Each ⭐ is 1 fruit. Count the stars in the apple row only: 6.\nvehicles: How many cars pass Rumi’s house? = 8',
        'How many juice AND milk cartons are there?': 'snacks: How many cookies AND apples are there? | 2 snacks | 8 snacks | 11 snacks | 8 snacks // AND means put them together. Cookies 3 + apples 5 = 8. The first box in each row is just its name.\ndrinks: How many juice AND milk cartons are there? | 1 carton | 7 cartons | 10 cartons | 10 cartons',
        'Which bar graph matches these animals?': 'farm: Which bar graph matches these animals? | #fa | #fb | #fb // Count each animal in the picture first: 3 cows and 5 chickens. Find the graph with cows 3 and chickens 5.\npets: Which bar graph matches these animals? | #ga | #gb | #gc | #gc',
        'How many acorns are collected?': 'toyshop: How many kites are sold? = 3 // Find the top of the kite bar and look across to the number: 3.\ncollect: How many acorns are collected? Enter the number of acorns in the box. = 6'
      } }) },
  /* Dec 18, 2026 (Dylan's screenshots for Fri 12/18): "2.10: Responsibility". The lesson's Review questions (the Answer links he should
     have clicked; Dylan: "give him something to ask him about that stuff he should know"), said out loud first, plus the Student Guide's
     keywords and the "My Responsibilities" sheet (he names 3 of his own), then the school quiz "2.10 Quiz: Responsibility" (3 points,
     the school's choices). Retakes for the 3 school questions (no answers given away). */
  { key: 'respquiz-1218', day: '2026-12-18', tool: 'quiz', quiz: true, title: '📝 Responsibility Quiz (Social Studies)', why: '4 tap-the-answer review questions from the lesson “2.10 Responsibility”, then the school quiz “2.10 Responsibility” (3 questions): the best example of good citizenship (community clean-up day), a responsibility (doing chores at home), a right (voting for our leaders). A missed school question shows no answer and comes back with a short lesson.',
    set: () => ({ heading: 'Responsibility Quiz', schoolQ: 'Which of the following is the best example of good citizenship in the community?\nWhich of the following is a responsibility?\nWhich of the following is a right?', questions: [
      'Something a person should take care of or do is called a… | responsibility | right | holiday | responsibility // A responsibility is something you should take care of or do.',
      'How is getting along with others being responsible? | When we take turns, share, and are kind, everyone can work and play together. | Getting along means always getting your own way. | Getting along means staying away from everyone. | When we take turns, share, and are kind, everyone can work and play together. // Getting along is a responsibility: we listen, take turns, share, follow the rules, and treat others kindly.',
      'Which one is a school responsibility? | listening to my teacher and doing my best work | taking a friend’s snack | running in the hallway | listening to my teacher and doing my best work // At school we listen, do our work, follow class rules, are on time, and take care of our things.',
      'Which one is a home responsibility? | making my bed and putting my toys away | watching TV all day | leaving my clothes on the floor | making my bed and putting my toys away // At home we help our family: make our bed, clean our room, put toys away, feed a pet, help set the table.',
      'Which of the following is the best example of good citizenship in the community? | going to the pool | listening to a concert | helping out on community clean-up day | helping out on community clean-up day // Good citizens help their community. Cleaning up helps everyone.',
      'Which of the following is a responsibility? | playing a game for fun | doing chores at home | checking out books | doing chores at home // A responsibility is something you should take care of or do, like chores.',
      'Which of the following is a right? | voting for our leaders | cleaning up trash | painting a building | voting for our leaders // A right is something you are free to do. In our country, grown-ups have the right to vote for our leaders.'
    ].join('\n'), retake: {
      'Which of the following is the best example of good citizenship in the community?': {
        teach: [
          'A **citizen** is a person who belongs to a community or a country.',
          '**Good citizenship** means **helping** your community and the people in it, not just having fun for yourself.',
          'Which one helps the community? | planting flowers at the park for everyone | eating a snack | taking a nap | planting flowers at the park for everyone // Planting flowers makes the park nicer for everyone. That’s good citizenship.',
          'Now think: which choice helps the whole community?'
        ].join('\n'),
        warm: [
          'Which one is good citizenship? | picking up litter at the playground | watching a movie | riding a bike for fun | picking up litter at the playground // Picking up litter helps everyone who uses the playground.',
          'Which one is good citizenship? | helping a neighbor carry groceries | playing tag | eating ice cream | helping a neighbor carry groceries // Helping others in your community is good citizenship.'
        ].join('\n')
      },
      'Which of the following is a responsibility?': {
        teach: [
          'A **responsibility** is something you **should** take care of or do, even when it isn’t fun.',
          'Things you do just for **fun** are not responsibilities.',
          'Which one is a responsibility? | feeding the dog | jumping on the bed | eating candy | feeding the dog // The dog needs food. Feeding it is a job you should do.',
          'Now think: which choice is a job you should take care of?'
        ].join('\n'),
        warm: [
          'Which one is a responsibility? | brushing my teeth | watching cartoons | blowing bubbles | brushing my teeth // You should brush your teeth every day. That’s a responsibility.',
          'Which one is a responsibility? | putting my toys away | building a sandcastle | singing a song | putting my toys away // Cleaning up your toys is a job you should do.'
        ].join('\n')
      },
      'Which of the following is a right?': {
        teach: [
          'A **right** is something a person is **free** to do.',
          'In our country, people have rights, like the right to **say what they think**, the right to **meet with other people**, and the right to **vote** when they are grown up.',
          'Which one is a right? | saying what you think | taking out the trash | washing the dishes | saying what you think // You are free to say what you think. Taking out the trash and washing dishes are responsibilities (jobs).',
          'Now think: which choice is something people are free to do, not a job?'
        ].join('\n'),
        warm: [
          'Which one is a right? | meeting your friends at the park | sweeping the floor | folding laundry | meeting your friends at the park // People are free to meet with others. The others are chores.',
          'Which one is a responsibility, not a right? | feeding the cat | saying what you think | meeting your friends | feeding the cat // Feeding the cat is a job you should do. The others are rights.'
        ].join('\n')
      }
    } }) },
  /* Dec 18, 2026 (Dylan's screenshots for Fri 12/18): the school quiz "3.07 Quiz: The Water Cycle" (3 points): order evaporation →
     condensation → precipitation (drag), how hail is formed (the school's choices), the four main types of precipitation (select four:
     sleet, hail, rain, snow; not humidity or clouds). Uses the quiz tool's new order: / multi: questions. Retakes for all three. */
  { key: 'waterquiz-1218', day: '2026-12-18', tool: 'quiz', quiz: true, title: '📝 The Water Cycle Quiz', why: 'The school quiz “3.07 The Water Cycle” (3 questions): put evaporation, condensation and precipitation in order; how hail is formed (a water droplet freezes and then falls and rises in a cold cloud); the four main types of precipitation (sleet, hail, rain, snow). A missed school question shows no answer and comes back with a short lesson.',
    set: () => ({ heading: 'The Water Cycle Quiz', schoolQ: 'Drag the words to order them according to their correct place in the water cycle.\nHow is hail formed?\nWhat are the main types of precipitation? Select the four correct answers.', questions: [
      'order: Drag the words to order them according to their correct place in the water cycle. | evaporation | condensation | precipitation // First water evaporates and goes up. Then it condenses into clouds. Then it falls as precipitation.',
      'How is hail formed? | Crystals of ice form around bits of dirt in the air. | A water droplet freezes and then falls and rises in a cold cloud. | Snow falls through warm air and melts, and then freezes as it falls through a cold layer of air. | A water droplet freezes and then falls and rises in a cold cloud. // Hail goes up and down in a cold storm cloud and gets a new layer of ice each time.',
      'multi: What are the main types of precipitation? Select the four correct answers. | humidity | *sleet | *hail | *rain | *snow | clouds // Precipitation is water that falls from clouds: rain, snow, sleet and hail. Clouds and humidity stay up in the air.'
    ].join('\n'), retake: {
      'Drag the words to order them according to their correct place in the water cycle.': {
        teach: [
          'The water cycle has **three steps**, and they always go in the **same order**.',
          '1. The sun **heats** water and it goes **up** into the air as water vapor. (**up**)',
          '2. High in the sky the water vapor **cools** and makes tiny drops: **clouds**. (**clouds**)',
          '3. The drops get heavy and **fall back down**. (**down**)',
          'What happens right after water goes up into the air? | it cools and makes clouds | it falls as rain | it soaks into the ground | it cools and makes clouds // Up, then clouds, then down.',
          'Now think: up, clouds, down. Which word means each one?'
        ].join('\n'),
        warm: [
          'Which comes first in the water cycle? | water goes up into the air | rain falls | clouds form | water goes up into the air // First the sun heats the water and it goes up.',
          'Which comes last in the water cycle? | rain and snow fall down | water goes up | clouds form | rain and snow fall down // Last, the water falls back down. Then it starts again.'
        ].join('\n')
      },
      'How is hail formed?': {
        teach: [
          '**Hail** is balls of ice that fall from big storm clouds.',
          'Hail is made **inside a cold cloud**. Wind pushes a frozen drop **up and down, up and down**. Each trip adds another layer of ice, until it’s too heavy and falls.',
          '**Snow** is different: snow is ice crystals that grow around tiny bits of dust. **Sleet** is different too: it melts on the way down, then freezes again near the ground.',
          'Where does hail get its layers? | going up and down inside a cold cloud | sitting in a puddle | from the sun | going up and down inside a cold cloud // Up and down, up and down: a new layer each time.',
          'Now think: which answer says the drop goes up and down in the cloud?'
        ].join('\n'),
        warm: [
          'What makes a hailstone get bigger? | going up and down in a cold cloud again and again | melting in the sun | falling into a lake | going up and down in a cold cloud again and again // Each trip up adds another layer of ice.',
          'Snow is made from… | ice crystals that grow around tiny bits of dust | drops going up and down in a storm | rain that melts | ice crystals that grow around tiny bits of dust // That’s snow, not hail. Hail goes up and down in a storm cloud.'
        ].join('\n')
      },
      'What are the main types of precipitation? Select the four correct answers.': {
        teach: [
          '**Precipitation** is water that **falls** from the clouds to the ground.',
          'There are **four** main kinds: **rain**, **snow**, **sleet**, and **hail**.',
          '**Clouds** stay up in the sky. **Humidity** is water vapor in the air. They don’t fall, so they are not precipitation.',
          'Which one is precipitation? | rain | a cloud | the sun | rain // Rain falls from the clouds.',
          'Now think: which ones fall down from the clouds?'
        ].join('\n'),
        warm: [
          'Which one is NOT precipitation? | fog | snow | hail | fog // Fog is a cloud near the ground. It doesn’t fall.',
          'Which one is precipitation? | sleet | wind | the sun | sleet // Sleet is icy rain that falls from the clouds.'
        ].join('\n')
      }
    } }) },
  /* Dec 17, 2026 (~8:20 AM, Dylan's screenshot + list for Thu 12/17): the school quiz "2.11 Quiz: Reading Bar Graphs" (3 points). One bar
     graph, no title seen: muffins 9, pies 5, cakes 7 (scale 0–10). Muffins? 9. How many FEWER pies than cake? 2. Muffins AND cakes? 16.
     Screenshot showed question 3 (he types the number in the box); 1 and 2 came from Dylan's list (assumed typed too, like 1 and 3).
     fix: per school question, 2 practice questions on new bar graphs, then the school's question last. */
  { key: 'bgquiz-1217', day: '2026-12-17', tool: 'chartread', quiz: true, title: '📝 Reading Bar Graphs Quiz', why: 'The school quiz “2.11 Reading Bar Graphs”, the same 3 questions about the muffins, pies and cakes graph (he types each number): muffins sold (9), how many FEWER pies than cake (2), muffins AND cakes (16).',
    set: () => ({ heading: 'Reading Bar Graphs Quiz', inst: 'Listen to each question and use the bar graph.',
      schoolQ: 'How many muffins are sold? Enter the number of muffins in the box.\nHow many FEWER pies than cake are sold?\nHow many muffins AND cakes are sold? Enter the number of muffins AND cakes in the box',
      boards: [
          '[bakery] bar max 10 // Use the bar graph of muffins, pies, and cakes that are sold.',
          '🧁 muffins = 9 #7FCBC4',
          '🥧 pies = 5 #B4A0D6',
          '🎂 cakes = 7 #EBA0BC',
          '[pets] bar Pets at the Park max 10',
          '🐶 dogs = 8 #FDE68A',
          '🐱 cats = 3 #FBCFE8',
          '🐰 rabbits = 5 #BAE6FD',
          '[fruit] bar Fruit We Picked max 10',
          '🍎 apples = 4 #FCA5A5',
          '🍌 bananas = 10 #FDE68A',
          '🍇 grapes = 6 #DDD6FE'
        ].join('\n'),
      probs: [
          'bakery: How many muffins are sold? Enter the number of muffins in the box. = 9',
          'bakery: How many FEWER pies than cake are sold? = 2',
          'bakery: How many muffins AND cakes are sold? Enter the number of muffins AND cakes in the box = 16'
        ].join('\n'),
      fix: {
        'How many muffins are sold? Enter the number of muffins in the box.': [
          'pets: How many dogs are at the park? = 8 // Find the top of the dog bar. Look straight across to the number: 8.',
          'fruit: How many grapes did we pick? = 6 // The top of the grape bar lines up with 6. You can also count the boxes: 6.',
          'bakery: How many muffins are sold? Enter the number of muffins in the box. = 9'
        ].join('\n'),
        'How many FEWER pies than cake are sold?': [
          'pets: How many FEWER cats than dogs are at the park? = 5 // Dogs: 8. Cats: 3. Fewer means take away: 8 − 3 = 5.',
          'fruit: How many FEWER apples than grapes did we pick? = 2 // Grapes: 6. Apples: 4. 6 − 4 = 2 fewer.',
          'bakery: How many FEWER pies than cake are sold? = 2'
        ].join('\n'),
        'How many muffins AND cakes are sold? Enter the number of muffins AND cakes in the box': [
          'pets: How many dogs AND rabbits are at the park? = 13 // AND means put them together. Dogs 8 + rabbits 5 = 13.',
          'fruit: How many apples AND bananas did we pick? = 14 // Apples 4 + bananas 10 = 14.',
          'bakery: How many muffins AND cakes are sold? Enter the number of muffins AND cakes in the box = 16'
        ].join('\n')
      } }) },
  /* Dec 14, 2026 (~9:10 AM, Dylan's screenshots for Mon 12/14): the school quiz "2.08 Quiz: Reading Venn Diagrams" (3 points): animals that
     breathe air and animals that swim (horse, chicken, zebra, monkey, cow, giraffe | frog, whale, dolphin in the middle | eel, fish, shark,
     seahorse). How many can swim? 7. Swim AND breathe air? 3. How many MORE breathe air than swim? 9 − 7 = 2. The school's own choices.
     fix: per school question, 2 practice questions on new diagrams, then the school's question last (do.html S_fixData). */
  { key: 'vennquiz-1214', day: '2026-12-14', tool: 'vennread', quiz: true, title: '📝 Reading Venn Diagrams Quiz', why: 'The school quiz “2.08 Reading Venn Diagrams”, the same 3 questions with the school’s choices: how many animals can swim (7), how many can swim AND breathe air (3), how many MORE breathe air than swim (2).',
    set: () => ({ heading: 'Reading Venn Diagrams Quiz', inst: 'This Venn diagram shows animals that breathe air and animals that can swim.',
      schoolQ: 'This Venn diagram shows animals that breathe air and animals that can swim. How many animals can swim?\nHow many animals can swim AND breathe air?\nHow many MORE animals breathe air than swim?',
      boards: [
        '[quiz] Breathes air | Swims',
        'Breathes air = 🐴 horse, 🐔 chicken, 🦓 zebra, 🐒 monkey, 🐄 cow, 🦒 giraffe',
        'Breathes air + Swims = 🐸 frog, 🐋 whale, 🐬 dolphin',
        'Swims = eel, 🐟 fish, 🦈 shark, seahorse',
        '[farm] Lives on a farm | Can fly',
        'Lives on a farm = 🐄 cow, 🐖 pig, 🐑 sheep, 🐴 horse',
        'Lives on a farm + Can fly = 🐔 chicken, 🦆 duck',
        'Can fly = 🦅 eagle, 🦋 butterfly, 🐝 bee',
        '[red] Has wings | Is red',
        'Has wings = 🦋 butterfly, 🐝 bee, 🦅 eagle',
        'Has wings + Is red = 🐞 ladybug',
        'Is red = 🍎 apple, 🍓 strawberry, 🚒 fire truck, 🌹 rose'
      ].join('\n'),
      probs: [
        'quiz: This Venn diagram shows animals that breathe air and animals that can swim. How many animals can swim? | 3 animals | 4 animals | 7 animals | 7 animals',
        'quiz: How many animals can swim AND breathe air? | 3 animals | 9 animals | 13 animals | 3 animals',
        'quiz: How many MORE animals breathe air than swim? | 2 more animals | 3 more animals | 4 more animals | 2 more animals'
      ].join('\n'),
      fix: {
        'This Venn diagram shows animals that breathe air and animals that can swim. How many animals can swim?': [
          'farm: How many animals can fly? | 3 animals | 5 animals | 9 animals | 5 animals // Count everyone in the Can fly circle, and the middle counts too: 3 + 2 = 5.',
          'red: How many things are red? | 1 thing | 4 things | 5 things | 5 things // Count everything in the Is red circle, and the middle counts too: 4 + 1 = 5.',
          'quiz: This Venn diagram shows animals that breathe air and animals that can swim. How many animals can swim? | 3 animals | 4 animals | 7 animals | 7 animals'
        ].join('\n'),
        'How many animals can swim AND breathe air?': [
          'farm: How many animals live on a farm AND can fly? | 2 animals | 4 animals | 6 animals | 2 animals // AND means both: look only in the middle, where the circles overlap.',
          'red: How many things have wings AND are red? | 1 thing | 3 things | 4 things | 1 thing // AND means both: look only in the middle. Just the ladybug.',
          'quiz: How many animals can swim AND breathe air? | 3 animals | 9 animals | 13 animals | 3 animals'
        ].join('\n'),
        'How many MORE animals breathe air than swim?': [
          'farm: How many MORE animals live on a farm than fly? | 1 more animal | 2 more animals | 4 more animals | 1 more animal // Farm: 4 + 2 = 6. Fly: 3 + 2 = 5. 6 − 5 = 1 more.',
          'red: How many MORE things are red than have wings? | 1 more thing | 3 more things | 5 more things | 1 more thing // Red: 4 + 1 = 5. Wings: 3 + 1 = 4. 5 − 4 = 1 more.',
          'quiz: How many MORE animals breathe air than swim? | 2 more animals | 3 more animals | 4 more animals | 2 more animals'
        ].join('\n')
      } }) },
  /* Dec 10, 2026 (~2:40 PM, Dylan's screenshots for Fri 12/11): the school quiz "2.07 Quiz: Making Fair Decisions" (Why are there laws?
     answer: to keep people safe; Which rule could be decided by children voting? answer: the pizza party or ice cream party), after the
     3 review questions from the lesson "2.07 Resolving Conflicts" (their answers were hidden; ours). Retakes for both school questions. */
  { key: 'fairquiz-1211', day: '2026-12-11', tool: 'quiz', quiz: true, title: '📝 Making Fair Decisions Quiz (Social Studies)', why: 'The school quiz “2.07 Making Fair Decisions” (2 questions), after the 3 review questions from “Resolving Conflicts”. A missed school question shows no answer and comes back with a short lesson.',
    set: () => ({ heading: 'Making Fair Decisions Quiz', schoolQ: 'Why are there laws?\nWhich rule could be decided by children voting?', questions: [
      'What is one way often used to resolve a conflict at home? | Talk it out and listen to each other. | Yell until the other person gives up. | Never talk to each other again. | Talk it out and listen to each other. // At home, families talk it out: each person says how they feel and listens, and sometimes a grown-up helps decide.',
      'What is a way that schools and classrooms sometimes resolve conflict? | The class votes, or the teacher helps with fair rules. | Whoever is the biggest wins. | Everyone goes home. | The class votes, or the teacher helps with fair rules. // In school, a class can vote, follow the class rules, or ask the teacher to help solve the problem fairly.',
      'When communities have conflict, what is one way they might use to resolve it? | People vote, and they follow the laws. | They stop being a community. | They ignore the problem. | People vote, and they follow the laws. // Communities vote, make laws, and have leaders and judges to help solve problems fairly.',
      'Why are there laws? | to keep people happy | to keep people safe | to keep people friendly | to keep people safe // Laws keep people safe. A speed limit keeps cars from going too fast, so people don’t get hurt.',
      'Which rule could be decided by children voting? | The team should have a pizza party or ice cream party. | The speed limit is 25 miles per hour or 35 miles per hour. | There are 6 days in a week or 7 days in a week. | The team should have a pizza party or ice cream party. // Kids can vote on a choice that is up to them, like which party to have. Speed limits are laws for safety, and a week always has 7 days.'
    ].join('\n'), retake: {
      'Why are there laws?': {
        teach: [
          'A **law** is a rule for everyone in a town or a country. Grown-ups have to follow laws too.',
          'Laws are made so people **don’t get hurt**. Stop at a red light: that law stops cars from crashing.',
          'Why do we wear a seat belt in the car? | so we look cool | so we don’t get hurt in a crash | so the car goes faster | so we don’t get hurt in a crash // A seat belt holds you in your seat so you don’t get hurt.',
          'Now think: what do laws do for people?'
        ].join('\n'),
        warm: [
          'Why is there a law that cars must stop at a red light? | so drivers can rest | so cars don’t crash into people | so the light can change color | so cars don’t crash into people // Stopping at red lights keeps people from getting hit.',
          'Why must kids wear a helmet when they ride a bike? | to protect their head if they fall | to keep their hair neat | to look like a race car driver | to protect their head if they fall // A helmet protects your head.'
        ].join('\n')
      },
      'Which rule could be decided by children voting?': {
        teach: [
          'Some things are **choices** a group can **vote** on. Everyone picks, and the choice with the most votes wins.',
          'Some things are **not** choices. A law for safety is decided by grown-up leaders, and some things are just **facts**, like how many days are in a week.',
          'Which one could your class vote on? | what game to play at recess | how many days are in a week | what color the sky is | what game to play at recess // The class can pick a game. The days in a week and the color of the sky are facts.',
          'Now think: which one is a choice that kids can pick?'
        ].join('\n'),
        warm: [
          'Which could kids vote on? | which movie to watch at the class party | how many legs a dog has | if cars stop at a red light | which movie to watch at the class party // Kids can pick a movie together. A dog’s legs are a fact, and stopping at red lights is a safety law.',
          'Which could a family vote on? | what to eat for dinner tonight | how many hours are in a day | if you wear a seat belt | what to eat for dinner tonight // Dinner is a choice. Hours in a day are a fact, and seat belts are a safety law.'
        ].join('\n')
      }
    } }) },
  /* Dec 10, 2026 (~2:35 PM, Dylan's screenshots for Fri 12/11): the school quiz "4.05 Quiz: Work with Length", 6 questions, split by tool:
     1 of 2 (lenorder): the plants in order shortest to tallest (pick the group), is the spoon or the knife longer (each next to the same
     fork: the spoon is shorter than the fork, the knife longer), order the logs longest to shortest (longest on top).
     2 of 2 (measure): the correct way to measure the screwdriver with screws (end to end, 5), the comb = 7 pennies, the scissors = 3 erasers. */
  { key: 'lengthquiz-1211', day: '2026-12-11', tool: 'lenorder', quiz: true, title: '📝 Work with Length Quiz (1 of 2)', why: 'The school quiz “4.05 Work with Length”, questions 1, 2 and 5: the plants from shortest to tallest, is the spoon or the knife longer (both next to the same fork), the logs from longest to shortest.',
    set: () => ({ heading: 'Work with Length Quiz', schoolQ: 'Which group is shortest to tallest?\nWhich is longer: the spoon or the knife?\nWhich is longer: the knife or the spoon?\nOrder brown log, red log, orange log', probs: 'pick: shortest to tallest | red flower 4, pink flower 5.5, sunflower 7.5\nkey: longer | fork 6 | spoon 5, knife 7.5\ntop: longest to shortest | brown log 7, red log 4.5, orange log 9',
      /* Dec 11 (Dylan: automatic fix-it for a missed actual school quiz question): per school question, 2 new practice problems on the
         same skill, then the school's problem again (spell.html autoSchoolFix → do.html S_fixData). */
      fix: {
        'Which group is shortest to tallest?': 'pick: shortest to tallest | tree 5, tree 7, tree 9\npick: shortest to tallest | yellow bottle 4, red bottle 6, blue bottle 8.5\npick: shortest to tallest | red flower 4, pink flower 5.5, sunflower 7.5',
        'Which is longer:': 'key: longer | key 6 | screw 4, caterpillar 8\nkey: longer | yellow pencil 6 | ticket 3.5, leaf 8\nkey: longer | fork 6 | spoon 5, knife 7.5',
        'Order brown log, red log, orange log': 'top: longest to shortest | yellow pencil 8.5, green crayon 5.5, chalk 7\ntop: longest to shortest | carrot 7, green onion 5, celery 9\ntop: longest to shortest | brown log 7, red log 4.5, orange log 9'
      } }) },
  { key: 'measurequiz-1211', day: '2026-12-11', tool: 'measure', quiz: true, title: '📝 Work with Length Quiz (2 of 2)', why: 'The school quiz “4.05 Work with Length”, questions 3, 4 and 6: the correct way to measure the screwdriver using screws (end to end, 5), how many pennies long is the comb (7), how many erasers long are the scissors (3).',
    set: () => ({ heading: 'Work with Length Quiz', schoolQ: 'Which is the correct way to measure the screwdriver using screws?\nHow many pennies long is the comb?\nHow many erasers long are the scissors?', probs: 'way: screwdriver | 5 screws\ncount: comb | 7 pennies\ncount: scissors | 3 erasers',
      fix: {   // Dec 11: practice first, then the school's problem (see lengthquiz-1211)
        'Which is the correct way to measure the screwdriver using screws?': 'way: carrot | 7 beans\nway: spoon | 6 pasta\nway: screwdriver | 5 screws',
        'How many pennies long is the comb?': 'count: toothbrush | 8 pennies\ncount: feather | 5 pennies\ncount: comb | 7 pennies',
        'How many erasers long are the scissors?': 'count: spoon | 4 erasers\ncount: marker | 6 erasers\ncount: scissors | 3 erasers'
      } }) },
  /* Dec 10, 2026 (~2:20 PM, Dylan: "auto add it" to his day): the Eagle school question retake as a real Extra help item, so it's on his
     list and the Today page. Lesson + new warm-ups (science.js LT.quiz.schools['2026-12-10'].retake), then the school question; no answer shown. */
  { key: 'eagle-retake-1210', day: '2026-12-10', tool: 'relearn', title: '🛠️ The Eagle on the Moon: what happens first?', why: 'He missed the school’s “What happens first?” on The Eagle on the Moon Check-In Quiz (B) (picked “Neil Armstrong opens the hatch”). A short lesson on finding what happens first, warm-up questions about the order (which happens first, right after landing, last), then the school question again. No answer shown if he misses it; it comes back next school day.',
    set: () => ({ schoolQ: 'What happens first?', questions: 'What happens first? | The Eagle lands on the moon. | Buzz and Neil put up an American flag. | Neil Armstrong opens the hatch. | The Eagle lands on the moon. // First the Eagle lands on the moon. Then Neil opens the hatch, and after that they go outside and put up the flag. >> Neil Armstrong opens the hatch.' }) },
  /* Dec 10, 2026: the school quiz "4.04 Quiz: Practicing Length Measurements" (Dylan's screenshots): how many paper clips long are the
     sunglasses (6), and the correct way to measure the spoon using pasta (end to end; the other two have gaps / overlap). */
  { key: 'measurequiz-1210', day: '2026-12-10', tool: 'measure', quiz: true, title: '📝 Practicing Length Measurements Quiz', why: 'The school quiz “4.04 Practicing Length Measurements”: how many paper clips long are the sunglasses (6), and which is the correct way to measure the spoon using pasta (end to end, 6 pieces).',
    set: () => ({ heading: 'Practicing Length Measurements Quiz', schoolQ: 'How many paper clips long are these sunglasses?\nChoose the correct way to measure the spoon using pasta.', probs: 'count: sunglasses | 6 paper clips\nway: spoon | 6 pasta' }) },
  { key: 'measurequiz-1209', day: '2026-12-09', tool: 'measure', quiz: true, title: '📝 Measuring with Different Units Quiz', why: 'The school quiz “4.03 Measuring with Different Units”: how many buttons long is the toothbrush (8), and which is the correct way to measure the carrot using beans (end to end, 7 beans).',
    set: () => ({ heading: 'Measuring with Different Units Quiz', schoolQ: 'How many buttons long is the toothbrush?\nWhich is the correct way to measure the carrot using beans?', probs: 'count: toothbrush | 8 buttons\nway: carrot | 7 beans' }) },
  { key: 'lengthquiz-1208', day: '2026-12-08', tool: 'lenorder', quiz: true, title: '📝 Comparing Lengths Quiz', why: 'The school quiz “4.02 Comparing Lengths”: is the pencil or the crayon longer (each next to the same pen), and is the dog or the plant taller (each next to the same table).',
    set: () => ({ heading: 'Comparing Lengths Quiz', schoolQ: 'Which is longer: the pencil or the crayon?\nWhich is longer: the crayon or the pencil?\nWhich is taller: the dog or the plant?\nWhich is taller: the plant or the dog?', probs: 'key: longer | pen 6 | pencil 7.5, crayon 3.5\nkey: taller | table 6 | dog 4.2, plant 6.6' }) },
  /* Dec 8, 2026: the 📚 book quiz moved to bookquiz.js (it opens inside My Reading Stars, not as its own optional row). */
  { key: 'lengthquiz-1207', day: '2026-12-07', tool: 'lenorder', quiz: true, title: '📝 Ordering by Length Quiz', why: 'The school quiz “4.01 Ordering by Length”: order the pencils shortest to longest (shortest on top), then pick the group of people in order from tallest to shortest.',
    set: () => ({ heading: 'Ordering by Length Quiz', schoolQ: 'Order the pencils from shortest to longest. Put the shortest on top.\nWhich group of people is ordered from tallest to shortest?', probs: 'top: shortest to longest | blue pencil 6, yellow pencil 3.5, red pencil 7.5\npick: tallest to shortest | man 9, woman 7.5, boy 5' }) },
  { key: 'make10quiz-1203', day: '2026-12-03', tool: 'make10', quiz: true, title: '📝 Adding by Making 10 Quiz', why: 'The school quiz “5.04 Adding by Making 10”: the same problems, so he practices them the same way.',
    set: () => ({ heading: 'Adding by Making 10 Quiz', schoolQ: '4 + 10, 10 + 7, 2 + 10, 4 + 7, 6 + 8, 5 + 7, 6 + 9', probs: 'tens: 4 + 10\ntens: 10 + 7\ntens: 2 + 10\nbond: 4 + 7\nleft: 6 + 8\nadd: 5 + 7\nadd: 6 + 9' }) },
  { key: 'map-your-1203', day: '2026-12-03', tool: 'heart', title: '🛠️ Map it again: your (y | our)', why: 'On Heart Word: your (12/2) he mapped it yo|ur, so he thinks the y and o go together. y is its own sound; our goes together and is the heart part. A quick practice with you and four, which work the same way.',
    set: () => ({ word: 'your', parts: 'y|our*', row: 'you your our your four you your yes your', tip: 'In your, the y says /y/ by itself. Then o-u-r goes together: our. Your is you with an r at the end!',
      more: 'you | y|ou* | In you, the y says /y/ by itself, then o-u says /oo/.\nfour | f|our* | In four, the f says /f/ by itself, then o-u-r goes together, like in your.' }) },
  { key: 'bigY-1202', day: '2026-12-02', tool: 'letter', title: '🛠️ Redo: uppercase Y (big Y, not small y)', why: 'On Handwriting: Uppercase Y (12/2) he wrote a lowercase y on Write the Letter and in Yara (the tail went below the line; the capital check said it looked small). Yesterday was lowercase y, so the two got mixed up. Same letter and names with the writing checks on, so a small y gets caught and he fixes it. Uppercase Y: two slanted lines meet in the middle, then one line straight down to the bottom line; it touches the top line and nothing hangs below.',
    set: () => ({ letter: 'Y', words: 'Yara, Yuna, Yul', trace: 'Yuki yelps for help.', copy: 'Yuna yells yes for yams.', strict: true }) },
  { key: 'tricky-1201', day: '2026-12-01', tool: 'heart', title: '🛠️ Tricky parts: what, was, said, of, the', why: 'On Heart Word make-up: what (11/30) he picked t, then a, for the heart part, and tapped “when” for “what”. The question now says what a heart part is (the part that doesn’t sound the way it looks), with a tip, then 4 more words to practice it.',
    set: () => ({ word: 'what', parts: 'wh|a*|t', row: 'when what wait what that want what hat what', tip: 'In cat, the a says /a/. In what, the a says /u/.',
      more: 'was | w|a*|s | In cat, the a says /a/. In was, the a says /u/.\nsaid | s|ai*|d | In rain, ai says /ay/. In said, it says /e/.\nof | o*|f* | In of, the o says /u/ and the f says /v/. Both are tricky!\nthe | th|e* | In he, the e says /ee/. In the, it says /u/.' }) },
  { key: 'quack-1130', day: '2026-11-30', tool: 'fixit', title: '🛠️ Fix it: quack (q and u go together)', why: 'On the school quiz “6.11 Quiz: Spelling List 4” he wrote “qack” for quack (lock and rock were right). Q almost always has a u with it: qu. Practice before he retakes it.',
    set: () => ({ words: 'quack: qack, quick, quit, quilt', trace: '2' }) },
  { key: 'senses-1130', day: '2026-11-30', tool: 'compare', title: '🛠️ Haiku senses: see, hear or smell?', why: 'On the school quiz “6.11 Check-In: Seasons Haiku” (What helps readers hear something?) he picked “Red, yellow, orange, and brown” instead of “Acorns hit the ground.” Practice before he retakes it.',
    set: () => ({ heading: 'Haiku senses: see, hear or smell?', inst: 'Read each haiku line out loud. Does it help you SEE something, HEAR something, or SMELL something? A sound is something you hear: acorns hitting the ground make a sound.',
      cols: 'What does this line help you do? | see | hear | smell', rowHead: 'Haiku lines',
      rows: 'Leaves begin to turn | see\nRed, yellow, orange, and brown | see\nAcorns hit the ground. | hear\nBirds sing in the trees | hear\nSnow falls soft and white | see\nThunder booms outside | hear\nWarm pies in the oven | smell\nRain taps on the roof | hear\nThe sun is bright and gold | see\nBees buzz by the flowers | hear',
      bank: '', say: false }) },
  { key: 'heart-who-1201', day: '2026-11-30', tool: 'heart', title: '🛠️ Heart Word make-up: who', why: 'On Heart Word: what (11/30) he mapped w|h|at and picked wh as the heart part. Same skills on a new word: wh is one sound in one box.',
    set: () => ({ word: 'who', parts: 'wh*|o*', row: 'who how why who hot when who what who him' }) },
  { key: 'heart-what-1201', day: '2026-11-30', tool: 'heart', title: '🛠️ Heart Word make-up: what', why: 'On Heart Word: what (11/30) he got 1 of 3 right the first time (mapped w|h|at, picked wh as the heart part). A clean first try: wh is one sound, the a is the heart part.',
    set: () => ({ word: 'what', parts: 'wh|a*|t', row: 'that what want what hat was what wait when what' }) },
  { key: 'silente-1201', day: '2026-11-30', tool: 'silente', title: '🛠️ Silent e Detective: not every e is silent', why: 'In “There are five cones at the gate.” (Lesson 59 Word Chains, 11/30) he tapped there along with five, cones and gate: he picks any word with an e in it.',
    set: () => ({ pairs: 'hat, hate\nfin, fine\nnot, note\ncut, cute\nrid, ride', heart: 'there, are, have, were, where',
      words: 'there, gate, the, five, are, bike, she, home, were, ten, tune, have, bed, cake, we, slide' }) },
  { key: 'spring-1130', day: '2026-11-30', tool: 'fixit', why: 'On Seasons Haiku (Draw and Write) he wrote “seing” for spring: he missed the spr at the start.', set: () => ({ words: 'spring: seing', trace: '2' }) },
  { key: 'fix-1118', day: '2026-11-18', tool: 'fixit', why: 'He wrote “era” for are and “awx” for wax in his handwriting sentences.', set: () => ({ words: 'are: era, wax: awx', trace: '2' }) },
  { key: 'whose-1118', day: '2026-11-18', tool: 'fillin', title: '🛠️ Who or whose?', why: 'His sentence “Whose are you” didn’t use whose the right way. Whose asks who something belongs to: Whose hat is this?',
    set: () => ({ heading: 'Who or Whose?', label: 'Whose asks who something belongs to', bank: 'whose, who', aloud: true,
      sentences: '[Whose] hat is this?\n[Who] is at the door?\n[Whose] dog is in the yard?\n[Who] can run fast?\n[Whose] cup is on the table?\nDo you know [whose] bike this is?' }) },
  { key: 'make10-1118', day: '2026-11-18', tool: 'add3', title: '🛠️ Make a 10 practice', why: 'On Add Three Numbers he picked 5 + 4, then 5 + 6, before finding 6 + 4 in 6 + 5 + 4.',
    set: () => ({ heading: 'Make a 10 practice', facts: '', tens: '4 + 7 + 6\n5 + 3 + 5\n9 + 2 + 1\n7 + 4 + 3\n8 + 6 + 2\n1 + 5 + 9', adds: '' }) },
  { key: 'silente-1118', day: '2026-11-18', tool: 'silente', why: 'He thinks have has a silent e because it has an e in it.', set: () => LT.silente.own() },
  { key: 'silente2-1118', day: '2026-11-18', tool: 'silente', title: '🛠️ Silent e Detective 2: words from the story', why: 'In Five Mile Hike he tapped when, the, black, dock, want, Chan, thank, have and are as silent e words.',
    set: () => ({ pairs: 'can, cane\npin, pine\nnot, note\ntub, tube\nrid, ride\nman, mane', heart: 'have, are, give, come',
      words: 'when, hike, the, lake, black, five, dock, these, want, smile, chan, wide, thank, close, have, are' }) },
  { key: 'whose2-1118', day: '2026-11-18', tool: 'fillin', title: '🛠️ Who or Whose? Learn the difference', why: 'On Who or whose? he typed “who” where it was “whose” (Whose cup…, Do you know whose bike…): he thinks they’re the same word.',
    set: () => ({ heading: 'Who or Whose?', label: 'Who asks about a person. Whose asks who owns something.', bank: 'who, whose', aloud: true, pick: true,
      teach: 'who | asks about a person | Who is at the door? | Who is at the door? Mom is!\nwhose | asks who something belongs to | Whose cup is this? | Whose cup? means: who owns the cup? A thing comes right after whose.',
      tips: 'whose: Look at the word after the blank: {next}. It’s a thing! Who owns the {next}? Use whose.\nwho: The word after the blank is {next}. That’s not a thing someone owns. We’re asking about a person, so use who.',
      sentences: '[Whose] cup is on the table?\n[Who] is at the door?\n[Whose] shoes are these?\n[Who] can jump high?\n[Whose] dog is barking?\n[Who] made this cake?\n[Whose] turn is it?\n[Who] wants a snack?\nDo you know [whose] bike this is?\nDo you know [who] took my pen?' }) }
];
function L_plannedSnap(p, day) {
  const c = p.set(day), d = LT[p.tool].data(c), need = LT[p.tool].check(d);
  return { ok: !need, need, title: p.title || LT[p.tool].title(c), data: d };
}
/* Add Three Numbers: two numbers that make 10 (indexes), and new numbers for ✏️ My own */
function L_tenPair(t) { for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) if (t[i] + t[j] === 10) return [i, j]; return null; }
function L_add3Random() {
  const r = () => L_rand(1, 9), three = () => [r(), r(), r()];
  const facts = Array.from({ length: 4 }, () => { const f = three(); let q = L_shuf(f); if (q.join() === f.join()) q = [f[2], f[1], f[0]]; return `${f.join(' + ')} | ${q.join(' + ')}`; });
  const tens = Array.from({ length: 4 }, () => { const a = L_rand(1, 9), t = [a, 10 - a, r()]; return L_shuf(t).join(' + '); });
  return { heading: 'Add Three Numbers', facts: facts.join('\n'), tens: tens.join('\n'), adds: Array.from({ length: 4 }, () => three().join(' + ')).join('\n') };
}
/* Count On: new numbers for ✏️ My own (within 20; some with the small number first, so he has to pick the bigger one) */
function L_countOnRandom() {
  const pair = () => { const big = L_rand(6, 16), small = L_rand(1, Math.min(6, 20 - big)); return Math.random() < 0.4 ? `${small} + ${big}` : `${big} + ${small}`; };
  return { heading: 'Add by Counting On', line: Array.from({ length: 5 }, pair).join('\n'), adds: Array.from({ length: 4 }, (_, i) => (i >= 2 ? 'down: ' : '') + pair()).join('\n') };
}
/* Dec 1, 2026 (Stride "Sound /s/ Spelled c": Careful Counting): count the syllables in each word. On screen he hears the word, claps each
   part (optional; the claps are noted), then taps how many. Words are typed with | between the parts (brace|let) so the page knows the
   answer and can show the parts afterwards. A c that says /s/ (before e, i or y) is shown in purple. */
LT.syllables = {
  name: 'Count the Syllables', cls: 'phonics',
  help: 'He hears each word, claps each part, then taps how many syllables it has (1 to 4). After each one he sees the word split into its parts. Graded on the number. A c that says /s/ (before e, i or y) shows in purple.',
  schools: {
    '2026-12-01': { note: 'Same 14 words as the school sheet “Careful Counting” (Sound /s/ Spelled c).', set: () => ({ heading: 'Careful Counting', label: 'Sound /s/ spelled c', words: 'race, brace|let, pen|cil, ice|box, trace, Bruce, play|mate, con|vince, spice, race|track, since, place|ment, rice, sen|tence', soft: true }) }
  },
  own: () => ({ heading: 'Count the Syllables', label: '', words: 'cat, rab|bit, but|ter|fly, sun, pump|kin, el|e|phant, dog, ta|ble', soft: false }),
  fields: () => [
    { k: 'heading', label: 'Title', type: 'text' },
    { k: 'label', label: 'Lesson (optional)', type: 'text' },
    { k: 'words', label: 'Words', type: 'area', rows: 4, help: 'Separate with commas. Put | between the syllables: brace|let, pen|cil. A word with no | has 1 syllable.' },
    { k: 'soft', label: 'Show a c that says /s/ in purple (cent, city, pencil)', type: 'check' }
  ],
  acts: () => [],
  title: c => (c.heading || '').trim() || 'Count the Syllables',
  data: c => ({ heading: LT.syllables.title(c), label: (c.label || '').trim(), soft: !!c.soft,
    words: L_list(c.words).map(x => { const parts = x.split('|').map(p => p.trim()).filter(Boolean); return { w: parts.join(''), parts }; }).filter(x => x.w) }),
  check: d => !d.words.length ? 'Type the words.' : (d.words.some(x => x.parts.length > 4) ? 'Words can have at most 4 syllables here.' : '')
};
/* Dec 1, 2026 (Stride Lessons to Learn Wrap-Up, "(Optional) Mini-Project: Solve a Problem!"): make two puppets of characters from a story
   and act out one helping the other. On screen: pick a story and two characters, draw each puppet, cut it out and tape it to a stick,
   say the three lines of the scene (problem → help → thank you, his voice saved), then watch the puppet show with his own voice.
   It's optional: on his day it sits under ⭐ Just for fun, never locks anything and never counts as missed (spell.html FUN_TOOLS). */
LT.puppets = {
  name: 'Puppet Show', cls: 'ela',
  help: 'A just-for-fun puppet show. He picks a story and two characters (one with a problem, one who helps), draws and colors each puppet, “cuts it out” and tapes it to a stick, then says the three lines of the scene out loud (the problem, how the other one helps, thank you). Last, the curtain opens and the puppets act it out with his own voice. Optional: it never counts toward his day. You see his puppets and hear his lines in Parent Review.',
  schools: {
    '2026-12-01': { note: 'For the school’s “(Optional) Mini-Project: Solve a Problem!” (Lessons to Learn Wrap-Up). The three stories from the unit’s chart. Optional on his day: it shows under ⭐ Just for fun and never counts as missed. Turn on “Make real puppets too” to end with the paper, crayons, scissors, tape and craft sticks steps.', set: () => ({ heading: 'Solve a Problem! Puppet Show', stories: 'The Poor Man’s Reward | the poor man, the princess, the king | 👑\nThe Water of Life | the youngest son, the dwarf, the king, the older brothers, the princess | 💧\nThe Wonderful Brocade | the youngest son, the mother, the older brothers, the fairy | 🧵', real: true }) }
  },
  own: () => ({ heading: 'Puppet Show', stories: 'The Lion and the Mouse | the mouse, the lion | 🦁\nThe Tortoise and the Hare | the tortoise, the hare | 🐢', real: true }),
  fields: () => [
    { k: 'heading', label: 'Title', type: 'text' },
    { k: 'stories', label: 'Stories to pick from', type: 'area', rows: 4, help: 'One per line: story | characters (separate with commas) | a picture (optional emoji). The Water of Life | the youngest son, the dwarf | 💧' },
    { k: 'real', label: 'Make real puppets too (shows the paper, crayons, scissors, tape and craft sticks steps at the end)', type: 'check' }
  ],
  acts: () => [],
  title: c => `⭐ ${(c.heading || '').trim() || 'Puppet Show'}`,
  data: c => ({ heading: (c.heading || '').trim() || 'Puppet Show', real: !!c.real,
    stories: L_lines(c.stories).map(l => { const [t, ch = '', em = ''] = l.split('|').map(x => x.trim()); return t ? { t, chars: L_list(ch), em: em || '📖' } : null; }).filter(Boolean) }),
  check: d => !d.stories.length ? 'Type at least one story.' : (d.stories.some(s => s.chars.length < 2) ? 'Each story needs at least 2 characters.' : '')
};

/* Dec 1, 2026: ✍️ Stay on the Lines, a 2–3 minute warm-up that puts itself first on his day Monday to Friday (spell.html autoLines):
   meet the sky / grass / dirt lines, then a short, a tall and a tail letter (trace once, write it twice), then 2 short words. Every
   writing box uses the line check (L_lineCheck); here the letter is known, so the "why" names it (t is a tall letter…). */
LT.lines = {
  name: 'Stay on the Lines', cls: 'ela', noSchool: true,
  help: 'A short warm-up for writing on the lines (sky, grass and dirt lines). He learns where tall, short and tail letters go, traces and writes a few letters, then writes 2 short words. Letters that go off the lines turn orange and he fixes just those. It puts itself first on his day Monday to Friday; this tab is for printing or trying it.',
  own: () => ({ letters: 't, a, g', words: 'cat, dog' }),
  fields: () => [
    { k: 'letters', label: 'Letters', type: 'text', help: 'Separate with commas. Mix tall (b d f h k l t), short (a c e o…) and tail (g j p q y) letters.' },
    { k: 'words', label: 'Words', type: 'text' }
  ],
  acts: () => [],
  title: () => '✍️ Stay on the Lines',
  data: c => ({ letters: L_list(c.letters).map(x => x.trim().slice(0, 1)).filter(x => /[a-z]/i.test(x)), words: L_list(c.words).filter(Boolean) }),
  check: d => d.letters.length || d.words.length ? '' : 'Type a few letters or words.'
};
LT.lines.print = (d, exact) => L_sheetOf(nameDate() + title('Stay on the Lines', 'Tall letters reach the sky. Every letter sits on the grass. Only tails dig into the dirt.', star('#0EA5E9'), star('#16A34A'), 38)
  + [...d.letters, ...d.words].map(t => `<div style="position:relative;height:120px;margin:6px 0"><div style="position:absolute;left:0;right:0;top:14px;height:34px;background:#E0F2FE;border-top:2px solid #1E3A5F;border-bottom:2px dashed #94A3B8"></div><div style="position:absolute;left:0;right:0;top:50px;height:34px;background:#DCFCE7;border-bottom:3px solid #15803D"></div><div style="position:absolute;left:0;right:0;top:87px;height:30px;background:#F5E9DA"></div><div style="position:absolute;left:12px;top:22px;font:400 58px Andika,sans-serif;color:#CBD5E1;line-height:62px">${L_esc(t)}</div></div>`).join(''), exact, { gap: 4 });
LT.lines.run = () => {
  const d = SD, lv = L_lineState().level;
  const meetP = async () => {
    app.innerHTML = L_exactTag() + head('Meet the lines! Every letter has a place.') + `<div class="ls-lines-demo"><div class="sky">☁️ Sky <small>tall letters reach up here: b d f h k l t</small></div><div class="grass">🌱 Grass <small>every letter sits on the green line · short letters stay here: a c e o</small></div><div class="dirt">🟫 Dirt <small>only tails dig down here: g j p q y</small></div></div>
      <div class="row" style="justify-content:center"><button class="btn" id="hearL">${SPK}Hear it</button></div><p class="ls-inst" id="lq" style="text-align:center;font-size:22px;margin:8px 0"></p><div id="io"></div>`;
    $('hearL').onclick = () => say(L_LINES_SAY, 0.9);
    await say(L_LINES_SAY, 0.9);
    const Q = [['Where do tall letters like t reach up to?', 'Sky ☁️'], ['Every letter sits on which line?', 'Grass 🌱'], ['Where do tails like on g dig down to?', 'Dirt 🟫']];
    for (const [q, a] of Q) {
      $('lq').textContent = q; say(q, 0.92);
      const r = await L_choose(['Sky ☁️', 'Grass 🌱', 'Dirt 🟫'], a, { row: true, hint: 'Look at the lines again.' });
      mark('Meet the Lines', q, r.ok, r.typed, a, null, { text: q }, r.picks);
    }
    partDone(`Level ${lv} of 4. Now let’s write!`);
  };
  const lettersP = async () => {
    await each(d.letters.length, i => new Promise(async go => {
      const ch = d.letters[i], k = L_kindOf(ch), intro = k === 'tall' ? `${ch} is a tall letter. It reaches up into the sky, and sits on the grass line.` : k === 'tail' ? `${ch} has a tail. It sits on the grass line, and its tail digs down into the dirt.` : `${ch} is a short letter. It stays in the grass, and sits on the grass line.`;
      app.innerHTML = L_exactTag() + head(`Trace <b>${L_esc(ch)}</b>. ${L_esc(intro)}`) + L_count(i, d.letters.length, 'Letter') + '<div id="lsPad"></div>';
      say(intro, 0.9);
      const tr = await L_pad({ text: ch, guide: true, fsMax: 150, check: false });
      mark('Letters', `Trace ${ch}`, true, '', '', null, { img: tr.img, text: `Tracing “${ch}”.${L_padNote(tr, true)}` }, []); L_free();
      for (let n = 0; n < 2; n++) {
        app.innerHTML = L_exactTag() + head(`Now write <b>${L_esc(ch)}</b> by yourself${n ? ' one more time' : ''}. ${L_esc(intro)}`) + L_count(i, d.letters.length, 'Letter') + '<div id="lsPad"></div>';
        if (!n) say(`Now write ${ch} by yourself.`, 0.9);
        const r = await L_pad({ text: ch, guide: false, fsMax: 150, label: `the letter ${ch}`, check: false });
        mark('Letters', `Write ${ch} (${n + 1})`, !r.lines || r.lines.first >= L_LINE_NEED, '', '', null, { img: r.img, text: `Writing “${ch}”, time ${n + 1} of 2.${L_padNote(r, false)}` }, []); L_free();
      }
      go();
    }));
    partDone('Great letters!');
  };
  const wordsP = async () => {
    await each(d.words.length, i => new Promise(async go => {
      const w = d.words[i];
      app.innerHTML = L_exactTag() + head(`Write <b>${L_esc(w)}</b> on the lines.`) + L_count(i, d.words.length, 'Word') + `<div class="ls-model" style="margin:0 auto 6px;width:fit-content">${L_esc(w)}</div><div id="lsPad"></div>`;
      say(`Write ${w}. Every letter sits on the grass line.`, 0.9);
      const r = await L_pad({ text: w, guide: false, fsMax: 130, label: `“${w}”` });
      mark('Words', `Write ${w}`, !r.lines || r.lines.first >= L_LINE_NEED, '', '', null, { img: r.img, text: `Writing “${w}”.${L_padNote(r, false)}` }, []); L_free();
      go();
    }));
    partDone('You stayed on the lines!');
  };
  PARTS = [{ name: 'Meet the Lines', run: meetP }, ...(d.letters.length ? [{ name: 'Letters', run: lettersP }] : []), ...(d.words.length ? [{ name: 'Words', run: wordsP }] : [])];
  return { intro: `A quick warm-up: keep your letters on the lines. (Level ${lv} of 4)` };
};

const L_IDS = Object.keys(LT);
const L_CLASS_OF = { lines: 'ela', syllables: 'phonics', puppets: 'ela', fixit: 'phonics', tenmore: 'math', sound: 'phonics', story: 'phonics', readaloud: 'phonics', chains: 'phonics', heart: 'phonics', letter: 'ela', sort: 'ela', wsearch: 'phonics', fillin: 'phonics', respond: 'ela', add3: 'math', counton: 'math', compare: 'ela', silente: 'phonics' };
/* Word search helpers: where a word is in the grid (across or down) as cell indexes, and a new grid from a list of words */
function L_findIn(rows, w, any) {
  const W = String(w).toUpperCase(), R = rows.length, C = (rows[0] || '').length;
  // across and down first; with any (Dec 1, the school's _ce search) also diagonal and backward
  const DIRS = any ? [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]] : [[0, 1], [1, 0]];
  for (const [dr, dc] of DIRS) for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    if ([...W].every((ch, k) => { const y = r + dr * k, x = c + dc * k; return y >= 0 && y < R && x >= 0 && x < C && rows[y][x] === ch; })) return [...W].map((_, k) => (r + dr * k) * C + c + dc * k);
  }
  return null;
}
function L_makeSearch(words, R = 8, C = 12) {
  const ws = words.map(w => L_letters(w).toUpperCase()).filter(Boolean).sort((a, b) => b.length - a.length);
  C = Math.max(C, ...ws.map(w => w.length)); R = Math.max(R, Math.ceil(ws.length * 0.9));
  for (let attempt = 0; attempt < 200; attempt++) {
    const g = Array.from({ length: R }, () => Array(C).fill('')); let ok = true;
    for (const w of ws) {
      let placed = false;
      for (let t = 0; t < 300 && !placed; t++) {
        const down = Math.random() < 0.45, r = L_rand(0, down ? R - w.length : R - 1), c = L_rand(0, down ? C - 1 : C - w.length);
        if (r < 0 || c < 0) continue;
        if ([...w].every((ch, k) => { const x = down ? g[r + k][c] : g[r][c + k]; return !x || x === ch; })) { [...w].forEach((ch, k) => { if (down) g[r + k][c] = ch; else g[r][c + k] = ch; }); placed = true; }
      }
      if (!placed) { ok = false; break; }
    }
    if (!ok) continue;
    const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', rows = g.map(row => row.map(x => x || AZ[L_rand(0, 25)]).join(''));
    if (ws.every(w => L_findIn(rows, w))) return rows.join('\n');
  }
  return '';
}

/* =====================================================================
   Worksheets page (index.html): the settings panel and the printed page
   ===================================================================== */
if (!L_IN_DO) {
  (() => { const st = document.createElement('style'); st.textContent = `
    .ls-mode { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:12px; } .ls-mode button { flex:1 1 180px; font:600 15px Fredoka,sans-serif; border:2px solid var(--line); background:var(--surface-2); color:var(--ink); border-radius:12px; padding:10px 8px; cursor:pointer; }
    .ls-mode button[aria-pressed="true"].school { background:#3A2E0C; border-color:#F59E0B; color:#FDE68A; } .ls-mode button[aria-pressed="true"].own { background:#1B2D47; border-color:var(--study); }
    .ls-school { background:#3A2E0C; border:1px solid #B7791F; color:#FDE68A; border-radius:10px; padding:8px 10px; font-size:14px; margin-bottom:12px; line-height:1.35; }
    .ls-acts { display:flex; gap:6px; flex-wrap:wrap; margin-bottom:12px; }
    .ls-tag { position:absolute; top:15px; right:40px; font:700 13px Fredoka,sans-serif; color:#92400E; background:#FEF3C7; border:1.5px solid #F59E0B; border-radius:999px; padding:2px 10px; }
    .ls-h2 { font:700 22px Fredoka,sans-serif; color:#1E3A5F; margin:0; display:flex; align-items:center; gap:10px; } .ls-h2 .n { width:30px; height:30px; border-radius:50%; color:#fff; display:grid; place-items:center; font-size:16px; flex:none; }
    .ls-inst { font-size:17px; color:#334155; margin:0 0 0 40px; }
    .ls-card { border:2px solid #CBD5E1; border-radius:16px; padding:12px 16px; }
    .ls-cols { display:flex; gap:10px; justify-content:center; } .ls-cols > div { border:2px solid #CBD5E1; border-radius:12px; overflow:hidden; min-width:110px; text-align:center; }
    .ls-cols b { display:block; color:#fff; font:700 20px Fredoka,sans-serif; padding:4px 8px; } .ls-cols span { display:block; font-size:19px; padding:3px 8px; border-top:1px solid #E2E8F0; }
    .ls-circ { display:inline-block; border:2px solid #CBD5E1; border-radius:999px; padding:2px 16px; margin:0 8px; font-size:19px; }
    .ls-tiles span { display:inline-grid; place-items:center; min-width:46px; height:52px; border:2px solid #1F2937; border-radius:6px; font:700 30px Andika,sans-serif; margin-right:-2px; background:#fff; position:relative; }
    `; document.head.appendChild(st); })();
}
function L_tag(exact) { return exact ? '<span class="ls-tag">📄 School copy</span>' : ''; }
const L_h = (n, c, t) => `<div class="ls-h2"><span class="n" style="background:${c}">${n}</span>${t}</div>`;
function L_sheetOf(page, exact, opts) { return sheet(L_tag(exact) + page, opts); }

LT.tenmore.print = (d, exact) => {
  if (d.dir === 'both') {
    const pat = (n, w, rows) => rows.length ? L_h(n, '#EA580C', `Which numbers show a pattern of 10 ${w}? Circle it.`) + `<div style="display:flex;flex-direction:column;gap:12px;align-items:center;padding:4px 0 10px">${rows.map(r => `<div style="font:600 28px Fredoka,sans-serif;border:2px dashed #CBD5E1;border-radius:999px;padding:5px 26px">${r.join(', ')}</div>`).join('')}</div>` : '';
    const p1 = nameDate() + title(d.heading, '10 More or Less', star('#16A34A'), star('#1D4ED8'))
      + L_h(1, '#16A34A', 'Answer out loud: How do you find 10 more than a number?') + writebox(736, '', 46)
      + L_h(2, '#0F766E', 'Answer out loud: How do you find 10 less than a number?') + writebox(736, '', 46)
      + pat(3, 'more', d.rowsMore) + pat(4, 'less', d.rowsLess);
    const p2 = nameDate() + L_h(5, '#1D4ED8', 'Write the numbers that are 10 less and 10 more than the number shown.')
      + `<div style="display:flex;flex-direction:column;gap:20px;padding:10px 40px">${d.nums.map((n, i) => `<div style="display:flex;align-items:center;gap:16px;font:700 32px Fredoka,sans-serif"><span style="width:44px;color:#64748B;font-size:22px">${i + 5}.</span><span style="flex:1;border-bottom:3px solid #1F2937;height:38px"></span><span style="width:70px;text-align:center">${n}</span><span style="flex:1;border-bottom:3px solid #1F2937;height:38px"></span></div>`).join('')}</div>`
      + '<div style="display:flex;justify-content:space-between;padding:0 60px 0 110px;font:600 18px Fredoka,sans-serif;color:#64748B"><span>← 10 less</span><span>10 more →</span></div>';
    return L_sheetOf(p1, exact, { gap: 12 }) + L_sheetOf(p2, exact, { gap: 14 });
  }
  const w = d.dir === 'more' ? 'more' : 'less', More = d.dir === 'more' ? 'More' : 'Less';
  const p1 = nameDate() + title(d.heading, `10 ${More} or Less`, star('#16A34A'), star('#1D4ED8'))
    + L_h(1, '#16A34A', `Find 10 ${w} than the number. Say your answer out loud.`)
    + `<div class="ls-card" style="display:flex;align-items:flex-end;gap:30px;justify-content:center">${L_blocks(d.blocks, { unit: 15 })}<div style="font:700 26px Fredoka,sans-serif">10 ${w} = ${blank(110)}</div></div>`
    + L_h(2, '#DB2777', `Find the pink number. Circle the number that is 10 ${w}.`)
    + `<div style="text-align:center">${L_chart([d.chart], { cell: 52, fs: 21 })}</div>`;
  const p2 = nameDate() + L_h(3, '#1D4ED8', `Write the number that is 10 ${w} than the number shown.`)
    + `<div style="display:grid;grid-template-columns:1fr 1fr;gap:26px 40px;padding:10px 30px">${d.nums.map((n, i) => `<div style="display:flex;align-items:center;gap:14px;font:700 34px Fredoka,sans-serif"><span style="width:44px;color:#64748B;font-size:22px">${i + 3}.</span><span style="width:60px">${n}</span><span style="font-size:26px;color:#64748B">→</span><span style="flex:1;border-bottom:3px solid #1F2937;height:40px"></span></div>`).join('')}</div>`
    + (d.rows.length ? L_h(4, '#EA580C', `Circle the numbers that show a pattern of 10 ${w}.`) + `<div style="display:flex;flex-direction:column;gap:16px;align-items:center;padding-top:6px">${d.rows.map(r => `<div style="font:600 30px Fredoka,sans-serif;border:2px dashed #CBD5E1;border-radius:999px;padding:6px 28px">${r.join(', ')}</div>`).join('')}</div>` : '');
  return L_sheetOf(p1, exact, { gap: 16 }) + L_sheetOf(p2, exact, { gap: 18 });
};
LT.sound.print = (d, exact) => {
  const n = Math.max(...d.cols.map(c => c.words.length));
  const cols = `<div class="ls-cols">${d.cols.map((c, i) => `<div><b style="background:${L_COL[i % 8]}">${L_esc(c.label)}</b>${Array.from({ length: n }, (_, k) => `<span>${L_esc(c.words[k] || ' ')}</span>`).join('')}</div>`).join('')}</div>`;
  return L_sheetOf(nameDate() + title(d.heading, 'Investigator', mag, star('#1D4ED8'))
    + L_h(1, '#1D4ED8', 'Read each word out loud, going down each column.') + (d.across ? `<p class="ls-inst">Then read each word again, going across each row.</p>` : '') + cols
    + (d.questions.length ? L_h(2, '#0F766E', 'Circle the answer.') + `<div style="display:flex;flex-direction:column;gap:12px;padding-left:40px">${d.questions.map((q, i) => `<div style="font-size:20px;display:flex;align-items:center;gap:6px"><b>${i + 1}.</b> ${L_esc(q.q)}<span style="flex:1"></span>${q.choices.map(c => `<span class="ls-circ">${L_esc(c)}</span>`).join('')}</div>`).join('')}</div>` : ''), exact, { gap: 12 });
};
LT.story.print = (d, exact) => {
  const pat = L_pattern(d.pattern), text = L_esc(d.text);
  return L_sheetOf(nameDate() + `<div style="display:flex;justify-content:space-between;font:600 16px Fredoka,sans-serif;color:#475569"><span>${L_esc(d.label)}</span><span>Story Time</span></div>`
    + `<h1 style="font:700 36px Fredoka,sans-serif;text-align:center;margin:0;color:#1E3A5F">${L_esc(d.heading)}</h1>`
    + (d.draw ? `<div style="font-size:15px;color:#475569">Draw the story here:</div><div style="border:2px solid #1F2937;height:300px;flex:none"></div>` : '')
    + `<div style="font-size:${d.text.length > 600 ? 20 : 24}px;line-height:1.7;text-indent:40px">${text || '<span style="color:#94A3B8">(Type the story in the box on the left.)</span>'}</div>`
    + (pat && d.text ? `<div style="font-size:17px;color:#475569">Underline every word with <b>${L_esc(pat.label)}</b>.</div>` : '')
    + (d.questions.length ? `<div style="display:flex;flex-direction:column;gap:10px">${d.questions.map((q, i) => `<div style="font-size:19px"><b>${i + 1}.</b> ${L_esc(q.q)} ${q.choices.map(c => `<span class="ls-circ">${L_esc(c)}</span>`).join('')}</div>`).join('')}</div>` : ''), exact, { gap: 12 });
};
LT.chains.print = (d, exact) => {
  const pat = L_pattern(d.concept);
  const box = (h, body) => `<div class="ls-card" style="padding:0;overflow:hidden"><div style="background:#1E3A5F;color:#fff;font:700 20px Fredoka,sans-serif;padding:6px 14px;text-align:center">${h}</div><div style="padding:12px 16px">${body}</div></div>`;
  const hearts = d.hearts || (d.heart.length ? [d.heart] : []);
  const heart = `<div style="display:flex;flex-wrap:wrap;gap:16px 28px;justify-content:center">${hearts.map(h => `<span class="ls-tiles">${h.map(p => `<span>${L_esc(p.t)}${p.heart ? `<i style="position:absolute;bottom:-26px">${L_HEART(22)}</i>` : ''}</span>`).join('')}</span>`).join('')}</div><div style="height:22px"></div>`;
  return L_sheetOf(nameDate() + title('Home Practice', d.lesson, star('#E11D48'), star('#1D4ED8'))
    + `<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">`
    + box(`New Concept: ${L_esc(d.concept)}`, `<div style="columns:2;font-size:26px;line-height:1.6;text-align:center">${d.words.map(w => `<div>${L_hlWord(w, pat)}</div>`).join('')}</div>`)
    + box('Word Chains', d.chains.map((ch, i) => `<div style="font-size:19px;margin:4px 0"><b>${i + 1}.</b> ${ch.map(L_esc).join(' → ')}</div>`).join('') + `<div style="font-size:14px;color:#475569;margin-top:6px">Make the first word. Change one letter at a time to make the next.</div>`)
    + box(hearts.length > 1 ? 'Review Irregular Words' : 'New Irregular Word', hearts.length ? heart + `<div style="font-size:14px;color:#475569;text-align:center">♥ = the part you learn by heart</div>` : `<div style="font-size:22px;text-align:center;color:#475569">None this time</div>`)
    + box('Sentences', d.sentences.map((s, i) => `<div style="font-size:21px;margin:4px 0"><b>${i + 1}.</b> ${L_esc(s)}</div>`).join(''))
    + `</div>` + L_h('✎', '#0F766E', 'Spell each word in the chain.') + `<div style="display:flex;flex-direction:column;gap:8px">${(d.chains[0] || []).map(() => writebox(736, '', 40)).join('')}</div>`, exact, { gap: 14 });
};
LT.heart.print = (d, exact) => {
  const big = `<div style="border:3px solid #1F2937;border-radius:8px;padding:30px 18px 4px;display:inline-flex;align-items:flex-end;gap:0;font:700 80px/1 Andika,sans-serif;position:relative;background:#fff">${d.parts.map(p => `<span style="position:relative">${L_esc(p.t)}${p.heart ? `<i style="position:absolute;left:50%;top:-32px;transform:translateX(-50%)">${L_HEART(36)}</i>` : ''}</span>`).join('')}</div>`;
  const map = `<div style="display:flex">${d.parts.map(() => `<div style="width:120px;height:100px;border:3px solid #1F2937;margin-right:-3px"></div>`).join('')}</div>`;
  return L_sheetOf(nameDate() + `<div style="display:flex;align-items:center;justify-content:space-around;padding-top:16px">${big}<div style="text-align:center"><div style="font:700 20px Fredoka,sans-serif;margin-bottom:6px">Map the word:</div>${map}</div></div>`
    + L_h(1, '#1D4ED8', `Write the word <u>${L_esc(d.word)}</u> three times:`) + [1, 2, 3].map(() => writebox(736, '', 46)).join('')
    + L_h(2, '#0F766E', `Write a sentence with the word: <u>${L_esc(d.word)}</u>`) + writebox(736, '', 46) + writebox(736, '', 46)
    + L_h(3, '#7E22CE', `Circle the word: <u>${L_esc(d.word)}</u>`) + `<div style="border:2px solid #1F2937;padding:8px 12px;display:flex;justify-content:space-between;font-size:26px">${d.row.map(w => `<span>${L_esc(w)}</span>`).join('')}</div>`, exact, { gap: 14 });
};
LT.letter.print = (d, exact) => {
  const L = d.letter, hw = (txt, ghost) => writebox(736, ghost ? txt : '', 60);
  const p1 = nameDate() + title(LT.letter.title(d), 'Handwriting', star('#F59E0B'), star('#1D4ED8'))
    + L_h(1, '#1D4ED8', `Trace and write the ${L === L.toUpperCase() ? 'uppercase' : 'lowercase'} letter ${L_esc(L)}.`) + hw(`${L}   ${L}   ${L}   ${L}   ${L}`, true) + hw('', false)
    + (d.words.length ? L_h(2, '#0F766E', `Trace the words ${L_esc(d.words.join(', '))}.`) + hw(d.words.join('   '), true) + L_h(3, '#7E22CE', 'Write the words.') + hw('', false) : '');
  const p2 = nameDate() + (d.trace ? L_h(4, '#EA580C', `Trace the sentence.`) + hw(d.trace, true) + hw(d.trace, true) : '')
    + (d.copy ? L_h(5, '#DB2777', 'Copy the sentence.') + `<div style="font-size:30px;padding-left:40px">${L_esc(d.copy)}</div>` + hw('', false) + hw('', false) : '');
  return L_sheetOf(p1, exact, { gap: 16 }) + L_sheetOf(p2, exact, { gap: 18 });
};

LT.sort.print = (d, exact) => {
  const card = (t, bold, c) => `<div style="border:2px dashed #475569;border-radius:8px;padding:10px 6px;text-align:center;font:${bold ? '700 30px Fredoka' : '700 28px Andika'},sans-serif;${c ? `color:${c}` : ''}">${L_esc(t)}</div>`;
  const per = d.heads.map((_, hi) => d.words.filter(x => x.h === hi).length), rows = Math.max(3, ...per) + 1;
  const p1 = nameDate() + title(d.heading, 'Spelling Sort', star('#0F766E'), star('#DB2777'))
    + L_h(1, '#0F766E', `Cut out the headings and the spelling words. Lay the headings out in a row, then sort each word under the heading that matches how it ${d.start ? 'begins' : 'ends'}.`)
    + `<div style="display:grid;grid-template-columns:repeat(${Math.min(4, d.heads.length)},1fr);gap:10px;margin:6px 0 16px">${d.heads.map((h, hi) => card(h, true, L_COL[hi % 8])).join('')}</div>`
    + `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">${d.words.map(x => card(x.w)).join('')}</div>`;
  const p2 = nameDate() + L_h(2, '#1D4ED8', d.glue && !d.spell ? 'Look at your sort. Glue each spelling word under its heading.' : 'Look at your sort. Write each spelling word under its heading.')
    + `<table style="width:100%;border-collapse:collapse;font:700 26px Fredoka,sans-serif;margin-bottom:18px"><tr>${d.heads.map((h, hi) => `<th style="border:2px solid #1F2937;padding:8px;color:${L_COL[hi % 8]}">${L_esc(h)}</th>`).join('')}</tr>${Array.from({ length: rows }, () => `<tr>${d.heads.map(() => '<td style="border:2px solid #1F2937;height:54px"></td>').join('')}</tr>`).join('')}</table>`
    + L_h(3, '#7E22CE', 'Practice your spelling words. Pick one:')
    + `<div style="font-size:21px;line-height:1.5;padding-left:40px"><p><b>🎭 Act it out.</b> Pick three spelling words and act each one out. Can someone guess the word?</p><p><b>🗣️ Say sentences.</b> Pick three spelling words. Make up a sentence with each one and say it out loud to someone.</p></div>`;
  const p0 = d.hunt ? L_sheetOf(nameDate() + title(d.heading, 'Word Hunt', star('#0F766E'), star('#DB2777')) + L_h(1, '#0F766E', `Word hunt! Circle the words that end with ${L_esc(d.heads.join(', '))}.`)
    + `<div style="font:400 30px/2 Andika,sans-serif;padding:10px 30px">${L_esc(d.hunt)}</div>`, exact, { gap: 14 }) : '';
  // Nov 22, 2026: the (B) sheet's second chart: cut out the spelling words (glue2), sort them, glue them under the headings
  const g = d.glue2 || [], gper = d.heads.map((_, hi) => g.filter(x => x.h === hi).length), grows = Math.max(3, ...gper) + 1;
  const p3 = g.length ? L_sheetOf(nameDate() + L_h(3, '#0F766E', 'Cut out your spelling words. Sort them by the word family at the end of each word.')
    + `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:16px">${g.map(x => card(x.w)).join('')}</div>`
    + L_h(4, '#1D4ED8', 'Glue each spelling word under the correct heading.')
    + `<table style="width:100%;border-collapse:collapse;font:700 26px Fredoka,sans-serif"><tr>${d.heads.map((h, hi) => `<th style="border:2px solid #1F2937;padding:8px;color:${L_COL[hi % 8]}">${L_esc(h)}</th>`).join('')}</tr>${Array.from({ length: grows }, () => `<tr>${d.heads.map(() => '<td style="border:2px solid #1F2937;height:54px"></td>').join('')}</tr>`).join('')}</table>`, exact, { gap: 14 }) : '';
  return p0 + L_sheetOf(p1, exact, { gap: 14 }) + L_sheetOf(p2, exact, { gap: 14 }) + p3;
};
/* Fix My Spelling Mistakes: the words he missed spelling on his on-screen worksheets (what each result calls `missed`, with what he
   typed), from the Study database and this device. days = 0 → today only. */
async function L_loadMisses(days, c) {
  await new Promise(r => setTimeout(r));   // after the panel redraws from the click
  const msg = t => { const el = document.getElementById('lsLoad'); if (el) el.textContent = t; };
  msg('Looking for his spelling mistakes…');
  const from = new Date(); from.setHours(0, 0, 0, 0); from.setDate(from.getDate() - days);
  let recs = [];
  try { const sb = sbClient(); if (sb) { const { data } = await sb.from('study_log').select('t,data').eq('kind', 'sheet').gte('t', from.toISOString()); recs = (data || []).map(r => r.data).filter(Boolean); } } catch (e) { }
  try { (store('sheet-log') || []).forEach(r => { if (r && r.t >= +from && !recs.some(x => x.id === r.id)) recs.push(r); }); } catch (e) { }
  const got = new Map(), from2 = new Map();
  recs.sort((a, b) => a.t - b.t).forEach(r => (r.missed || []).forEach(m => {
    const w = String(m.word || '').trim().toLowerCase(); if (!L_letters(w)) return;
    const his = String(m.typed || '').trim().toLowerCase();
    if (!got.has(w) || (his && !got.get(w))) got.set(w, his);
    if (!from2.has(w)) from2.set(w, r.title || '');
  }));
  if (!got.size) { msg(days ? 'No spelling mistakes on his worksheets in the last 7 days. 🎉' : 'No spelling mistakes on his worksheets today. 🎉 (Results show up here once he finishes a worksheet.)'); return; }
  const have = L_list(c.words).map(x => x.split(':')[0].trim().toLowerCase());
  const add = [...got].filter(([w]) => !have.includes(w));
  c.words = [...L_list(c.words), ...add.map(([w, his]) => his && his !== w ? `${w}: ${his}` : w)].join(', ');
  if (typeof save === 'function') save();
  if (typeof renderPanel === 'function') renderPanel();
  const sheets = [...new Set([...got.keys()].map(w => from2.get(w)).filter(Boolean))];
  msg(add.length ? `Added ${add.length} word${add.length > 1 ? 's' : ''}: ${add.map(([w]) => w).join(', ')}${sheets.length ? ` (from ${sheets.join('; ')})` : ''}.` : 'Those words are already in the list.');
}
LT.fixit.print = d => {
  const row = x => `<div style="display:grid;grid-template-columns:1fr 1.3fr 1.3fr;gap:14px;align-items:center;border-bottom:2px solid #E2E8F0;padding:10px 0">
      <div style="font:700 40px Andika,sans-serif;color:#1F2937">${L_esc(x.w)}${x.his ? `<div style="font:400 16px Fredoka,sans-serif;color:#64748B">not <s>${L_esc(x.his)}</s></div>` : ''}</div>
      <div style="font:700 44px Andika,sans-serif;color:#CBD5E1;border-bottom:2px solid #1F2937;line-height:1.3">${L_esc(x.w)}</div>
      <div style="border-bottom:2px solid #1F2937;height:58px"></div></div>`;
  return L_sheetOf(nameDate() + title('Fix My Spelling Mistakes', 'Hear it, trace it, spell it', star('#F59E0B'), star('#DB2777'))
    + L_h(1, '#0F766E', 'Say each word out loud and spell it. Trace it in the middle. Then fold the paper, listen, and write it on your own.')
    + `<div style="display:grid;grid-template-columns:1fr 1.3fr 1.3fr;gap:14px;font:700 18px Fredoka,sans-serif;color:#475569;margin-top:10px"><div>Look</div><div>Trace</div><div>Write it</div></div>`
    + d.words.map(row).join(''), false, { gap: 8 });
};
LT.readaloud.print = (d, exact) => L_sheetOf(nameDate() + title(d.heading || 'My Story', 'Read it out loud', star('#F59E0B'), star('#1D4ED8'))
  + `<div style="font:400 30px/1.9 Andika,sans-serif;padding:10px 24px">${L_esc(d.text)}</div>`, exact, { gap: 14 });
LT.wsearch.print = (d, exact) => {
  const C = (d.rows[0] || '').length, cell = Math.min(52, Math.floor(700 / Math.max(C, 1)));
  return L_sheetOf(nameDate() + title(d.heading || 'Word Search', 'Word Search', star('#0F766E'), star('#7E22CE'))
    + `<div style="display:flex;justify-content:center"><table style="border:2px solid #1F2937;border-collapse:collapse;padding:6px">${d.rows.map(r => `<tr>${[...r].map(ch => `<td style="width:${cell}px;height:${cell}px;text-align:center;font:600 ${Math.round(cell * 0.55)}px Fredoka,sans-serif;color:#1F2937">${L_esc(ch)}</td>`).join('')}</tr>`).join('')}</table></div>`
    + `<div style="font-size:20px">Find the following words in the puzzle. ${d.any ? 'Words may go across, down, or diagonally.' : 'Words are hidden → and ↓.'}</div>`
    + `<div style="columns:3;font:600 24px Fredoka,sans-serif;line-height:1.6;padding-left:20px">${d.words.map(w => `<div>☐ ${L_esc(w.toUpperCase())}</div>`).join('')}</div>`, exact, { gap: 16 });
};
LT.respond.print = (d, exact) => L_sheetOf(nameDate() + title(d.heading, d.prompt || 'Draw and write', star('#7E22CE'), star('#0F766E'), 40)
  + (d.prompt ? `<div style="height:430px;border:3px solid #3B82F6;border-radius:18px"></div>` : '')
  + `<div style="display:flex;flex-direction:column;gap:34px;margin-top:10px">${d.starters.map(x => `<div style="font:400 27px Andika,sans-serif;line-height:2.2">${L_esc(x.a)}<span style="display:inline-block;width:300px;border-bottom:2px solid #38BDF8"></span>${L_esc(x.b)}<div style="border-bottom:2px solid #38BDF8;height:44px"></div></div>`).join('')}</div>`, exact, { gap: 14 });
LT.fillin.print = (d, exact) => L_sheetOf(nameDate() + (d.label ? `<div style="font:600 15px Fredoka,sans-serif;color:#475569;text-transform:uppercase">${L_esc(d.label)}</div>` : '')
  + title(d.heading, 'Choose a word from the box. Write it. Then read the sentence out loud.', star('#7E22CE'), star('#EA580C'), 40)
  + `<div style="display:flex;justify-content:center"><div style="border:3px dotted #F59E0B;border-radius:18px;background:#FFFBEB;padding:14px 26px;display:grid;grid-template-columns:repeat(3,auto);gap:8px 46px;font:700 28px Andika,sans-serif">${d.bank.map(w => `<span>${L_esc(w)}</span>`).join('')}</div></div>`
  + `<div style="display:flex;flex-direction:column;gap:30px;margin-top:14px;padding-left:20px">${d.sents.map((x, i) => `<div style="font:400 27px Andika,sans-serif"><b style="color:#7E22CE">${i + 1}.</b> ${L_esc(x.a)}<span style="display:inline-block;width:190px;border-bottom:2px solid #38BDF8;margin:0 6px"></span>${L_esc(x.b)}</div>`).join('')}</div>`, exact, { gap: 16 });

LT.add3.print = (d, exact) => {
  const prob = (t, i, extra = '') => `<div style="display:flex;align-items:center;gap:12px;font:700 30px Fredoka,sans-serif"><span style="width:40px;color:#64748B;font-size:20px">${i}.</span>${t.join(' + ')} =<span style="display:inline-block;width:90px;border-bottom:3px solid #1F2937;height:34px"></span>${extra}</div>`;
  let n = 0;
  const p1 = nameDate() + title(d.heading, 'Addition Strategies', star('#16A34A'), star('#1D4ED8'))
    + (d.facts.length ? L_h(1, '#16A34A', 'Use the fact to add. Same numbers, new order: same answer!') + `<div style="display:grid;grid-template-columns:1fr 1fr;gap:22px 30px;padding:6px 20px">${d.facts.map(x => { n++; const s = x.f[0] + x.f[1] + x.f[2]; return `<div style="font:700 28px Fredoka,sans-serif"><div><span style="color:#64748B;font-size:20px">${n}.</span> ${x.f.join(' + ')} = ${s}</div><div style="padding-left:30px;margin-top:8px">${x.q.join(' + ')} = <span style="display:inline-block;width:80px;border-bottom:3px solid #1F2937;height:32px"></span></div></div>`; }).join('')}</div>` : '');
  const p2 = nameDate()
    + (d.tens.length ? L_h(2, '#EA580C', 'Circle the two numbers that make 10. Then add.') + `<div style="display:flex;flex-direction:column;gap:24px;padding:6px 20px">${d.tens.map(t => prob(t, ++n)).join('')}</div>` : '')
    + (d.adds.length ? L_h(3, '#1D4ED8', 'Add.') + `<div style="display:flex;flex-direction:column;gap:24px;padding:6px 20px">${d.adds.map(t => prob(t, ++n)).join('')}</div>` : '');
  return (d.facts.length ? L_sheetOf(p1, exact, { gap: 14 }) : '') + (d.tens.length || d.adds.length ? L_sheetOf(p2, exact, { gap: 16 }) : '');
};
/* Count On printout: a 0–20 number line under each Count on problem */
const L_nlSvg = top => { const m = Math.max(20, top), w = 620 / m; return `<svg viewBox="0 0 660 46" style="width:92%;display:block;margin:4px 0 0 34px"><line x1="14" y1="14" x2="646" y2="14" stroke="#1F2937" stroke-width="2.5"/>${Array.from({ length: m + 1 }, (_, k) => `<line x1="${20 + k * w}" y1="6" x2="${20 + k * w}" y2="22" stroke="#1F2937" stroke-width="2"/><text x="${20 + k * w}" y="40" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="15" font-weight="600" fill="#334155">${k}</text>`).join('')}</svg>`; };
const L_blank = w => `<span style="display:inline-block;width:${w}px;border-bottom:3px solid #1F2937;height:32px"></span>`;
LT.counton.print = (d, exact) => {
  let n = 0;
  const num = () => `<span style="width:40px;display:inline-block;color:#64748B;font-size:20px">${++n}.</span>`;
  const across = x => `<div style="font:700 30px Fredoka,sans-serif;display:flex;align-items:center;gap:10px">${num()}${x.n[0]} + ${x.n[1]} = ${L_blank(90)}</div>`;
  const down = x => `<div style="font:700 30px Fredoka,sans-serif;display:flex;align-items:flex-start">${num()}<div style="display:inline-grid;text-align:right;line-height:1.15"><span>${x.n[0]}</span><span>+ ${x.n[1]}</span><span style="border-top:3px solid #1F2937;min-width:90px;height:44px"></span></div></div>`;
  const top = nameDate() + title(d.heading, 'Addition Strategies', star('#16A34A'), star('#1D4ED8'));
  const p1 = top + L_h(1, '#16A34A', 'Count on to add. Start at the bigger number. Show your hops!') + `<div style="display:flex;flex-direction:column;gap:22px;padding:6px 20px">${d.line.map(x => `<div>${across(x)}${L_nlSvg(x.n[0] + x.n[1])}</div>`).join('')}</div>`;
  const p2 = (d.line.length ? nameDate() : top) + L_h(d.line.length ? 2 : 1, '#1D4ED8', 'Add.') + `<div style="display:grid;grid-template-columns:1fr 1fr;gap:34px 30px;padding:6px 20px">${d.adds.map(x => x.down ? down(x) : across(x)).join('')}</div>`;
  return (d.line.length ? L_sheetOf(p1, exact, { gap: 14 }) : '') + (d.adds.length ? L_sheetOf(p2, exact, { gap: 16 }) : '');
};
LT.compare.print = (d, exact) => {
  const th = 'border:2px solid #1F2937;padding:8px;font:700 17px Fredoka,sans-serif;background:#E0F2FE;vertical-align:bottom';
  return L_sheetOf(nameDate() + title(d.heading, d.inst || 'Fill in the chart.', star('#0F766E'), star('#7E22CE'), 34)
    + `<table style="width:100%;border-collapse:collapse;table-layout:fixed"><tr><th style="${th};width:16%">${L_esc(d.rowHead || 'Characters')}</th>${d.cols.map(c => `<th style="${th}">${L_esc(c.q)}</th>`).join('')}</tr>`
    + d.rows.map(r => `<tr><td style="border:2px solid #1F2937;padding:8px;font:700 22px Andika,sans-serif;height:230px">${L_esc(r.name)}</td>${d.cols.map(c => `<td style="border:2px solid #1F2937;vertical-align:${c.choices.length ? 'middle' : 'top'};text-align:center">${c.choices.length ? c.choices.map(ch => `<div style="font:400 24px Andika,sans-serif;margin:8px 0">${L_esc(ch)}</div>`).join('') + '<div style="font-size:13px;color:#64748B">circle one</div>' : ''}</td>`).join('')}</tr>`).join('') + '</table>'
    + (d.bank.length ? `<div style="font:400 20px Andika,sans-serif;color:#475569;text-align:center">Words that may help: ${d.bank.map(L_esc).join(', ')}</div>` : ''), exact, { gap: 14 });
};

LT.silente.print = (d, exact) => L_sheetOf(nameDate() + title('Silent e Detective', 'A silent e is quiet. It makes the vowel say its name.', star('#7E22CE'), star('#0F766E'))
  + (d.pairs.length ? L_h(1, '#7E22CE', 'Add a silent e. Write the new word and read both.') + `<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px 30px;padding:4px 20px">${d.pairs.map(p => `<div style="font:400 30px Andika,sans-serif">${L_esc(p.a)} + e → <span style="display:inline-block;width:130px;border-bottom:3px solid #1F2937;height:34px"></span></div>`).join('')}</div>` : '')
  + (d.heart.length ? `<div style="margin:6px 20px;padding:8px 14px;border:2px dashed #DB2777;border-radius:12px;font:400 20px Andika,sans-serif">${L_HEART(18)} Watch out! <b>${d.heart.map(L_esc).join(', ')}</b> have an e at the end, but the vowel doesn’t say its name. They’re heart words.</div>` : '')
  + (d.words.length ? L_h(2, '#0F766E', 'Does it have a silent e? Circle yes or no.') + `<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px 30px;padding:4px 20px">${d.words.map(x => `<div style="display:flex;gap:18px;align-items:center;font:400 30px Andika,sans-serif"><span style="width:110px">${L_esc(x.w)}</span><span style="font-size:22px">yes</span><span style="font-size:22px">no</span></div>`).join('')}</div>` : ''), exact, { gap: 14 });

LT.syllables.print = (d, exact) => {
  const half = Math.ceil(d.words.length / 2), col = (list, at) => `<div style="display:flex;flex-direction:column;gap:22px">${list.map((x, i) => `<div style="display:flex;align-items:center;gap:12px;font:400 30px Andika,sans-serif"><b style="color:#7E22CE;width:44px;font:700 22px Fredoka,sans-serif">${at + i + 1}.</b><span style="flex:1">${d.soft ? L_syWord(x.w, '#7E22CE') : L_esc(x.w)}</span>${L_blank(80)}</div>`).join('')}</div>`;
  return L_sheetOf(nameDate() + (d.label ? `<div style="font:600 15px Fredoka,sans-serif;color:#475569;text-transform:uppercase">${L_esc(d.label)}</div>` : '')
    + title(d.heading, 'Count how many syllables you hear in the word. Clap each part, then write the number.', star('#7E22CE'), star('#0F766E'), 40)
    + `<div style="display:grid;grid-template-columns:1fr 1fr;gap:0 50px;padding:10px 20px">${col(d.words.slice(0, half), 0)}${col(d.words.slice(half), half)}</div>`, exact, { gap: 16 });
};
LT.puppets.print = (d, exact) => {
  const pup = n => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px"><div style="font:700 20px Fredoka,sans-serif">Puppet ${n}: <span style="display:inline-block;width:190px;border-bottom:2px solid #1F2937"></span></div><div style="width:270px;height:330px;border:3px dashed #94A3B8;border-radius:46% 46% 40% 40%;display:grid;place-items:center;color:#CBD5E1;font:600 18px Fredoka,sans-serif">draw and color ✂️ cut</div><div style="width:34px;height:150px;background:#F5D9A8;border:2px solid #B45309;border-radius:12px;margin-top:-14px"></div></div>`;
  return L_sheetOf(nameDate() + title(d.heading, 'Make puppets of two characters. Act out a scene where one character helps the other solve a problem.', star('#F59E0B'), star('#7E22CE'), 34)
    + `<div style="font:400 20px Andika,sans-serif;line-height:1.6;padding:0 20px">You need: paper, crayons, scissors, tape and craft sticks.<br>Stories: ${d.stories.map(s => L_esc(s.t)).join(' · ')}</div>`
    + `<div style="display:flex;gap:30px;padding:6px 20px">${pup(1)}${pup(2)}</div>`
    + `<div style="font:400 24px Andika,sans-serif;line-height:2.1;padding:0 20px">Oh no! My problem is <span style="display:inline-block;width:360px;border-bottom:2px solid #38BDF8"></span>.<br>I can help! I will <span style="display:inline-block;width:420px;border-bottom:2px solid #38BDF8"></span>.<br>Thank you! Now <span style="display:inline-block;width:470px;border-bottom:2px solid #38BDF8"></span>.</div>`, exact, { gap: 12 });
};
/* a word with every c that says /s/ (c before e, i or y) in color */
function L_syWord(w, color = '#7E22CE') { return [...String(w)].map((ch, i, a) => /c/i.test(ch) && /[eiy]/i.test(a[i + 1] || '') ? `<span style="color:${color};text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:5px">${L_esc(ch)}</span>` : L_esc(ch)).join(''); }

/* settings panel. Each worksheet can have several official school sheets, one per school day (Nov 9, 2026, Dylan: "Load 11/10/26
   Official School Worksheets so I know it's for the next day's assignments"). state[t] = { mode: 'school'|'own', day: 'YYYY-MM-DD',
   schools: { day: settings }, own }. The first version had one "school" set; it was the 11/09/26 sheet, so it moves there. */
const L_dayLabel = d => { const [y, m, dd] = String(d).split('-'); return `${m}/${dd}/${String(y).slice(2)}`; };
const L_days = t => Object.keys(LT[t].schools || {}).sort();
const L_schoolTag = day => `📄 School ${L_dayLabel(day)} · `;
function L_st(t) {
  if (LT[t].noSchool) { const s = state[t] || (state[t] = {}); s.mode = 'own'; if (!s.own) s.own = LT[t].own(); if (!s.schools) s.schools = {}; return s; }   // no official school sheets (Fix My Spelling Mistakes)
  const s = state[t] || (state[t] = { mode: 'school' });
  if (!s.schools) { s.schools = {}; if (s.school) s.schools[L_days(t)[0]] = s.school; delete s.school; }
  if (!s.day || !LT[t].schools[s.day]) s.day = L_days(t).at(-1);
  if (!s.schools[s.day]) { s.schools[s.day] = LT[t].schools[s.day].set(); if (LT[t].prefill) LT[t].prefill(s.schools[s.day]); }
  if (!s.own) s.own = LT[t].own();
  if (s.mode !== 'own') s.mode = 'school';
  return s;
}
function L_cur(t) { const s = L_st(t); return s.mode === 'own' ? s.own : s.schools[s.day]; }
function L_panel(t) {
  const L = LT[t], s = L_st(t), mode = s.mode, c = L_cur(t);
  const f = L.fields(mode).map(x => {
    const id = `lk_${x.k}`, v = c[x.k];
    const inp = x.type === 'area' ? `<textarea id="${id}" data-lk="${x.k}" rows="${x.rows || 2}">${L_esc(v)}</textarea>`
      : x.type === 'select' ? `<select id="${id}" data-lk="${x.k}">${x.options.map(([val, lab]) => `<option value="${val}" ${val === v ? 'selected' : ''}>${lab}</option>`).join('')}</select>`
      : x.type === 'check' ? '' : `<input type="text" id="${id}" data-lk="${x.k}" value="${L_esc(v)}" ${x.type === 'num' ? 'inputmode="numeric"' : ''}>`;
    if (x.type === 'check') return `<label class="check"><input type="checkbox" data-lk="${x.k}" ${v ? 'checked' : ''}>${L_esc(x.label)}</label>`;
    return `<div class="field"><label for="${id}">${L_esc(x.label)}</label>${inp}${x.help ? `<small>${L_esc(x.help)}</small>` : ''}</div>`;
  }).join('');
  const acts = (L.acts(mode) || []);
  const d = L.data(c), problem = L.check(d), sc = L.schools[s.day];
  return `<h2>${L_esc(L.name)}</h2><p class="help">${L_esc(L.help)}</p>${L.panelTop ? L.panelTop() : ''}
    ${L.noSchool ? '' : `<div class="ls-mode" role="group" aria-label="Which version">${L_days(t).map(day => `<button class="school" data-lday="${day}" aria-pressed="${mode === 'school' && s.day === day}">📄 Load ${L_dayLabel(day)} Official School Worksheet</button>`).join('')}<button class="own" data-lmode="own" aria-pressed="${mode === 'own'}">✏️ My own</button></div>`}
    ${L.noSchool ? '' : mode === 'school' ? `<div class="ls-school"><b>📄 ${L_dayLabel(s.day)} official school worksheet:</b> ${L_esc(sc.note)} On his device it’s called “${L_esc(L_schoolTag(s.day) + L.title(c))}”.</div>` : '<p class="help" style="margin-top:-4px">Your own version: change anything, and use it again any time. The school worksheets stay as they are.</p>'}
    ${acts.length ? `<div class="ls-acts">${acts.map(([k, lab]) => `<button class="btn btn-small" data-lact="${k}">${L_esc(lab)}</button>`).join('')}</div>` : ''}
    ${L.noSchool ? '<div class="note" id="lsLoad" style="margin:-4px 0 12px"></div>' : ''}
    ${f}
    ${mode === 'school' ? `<button class="btn btn-small" data-lact="__reset" style="margin-bottom:12px">↺ Back to the ${L_dayLabel(s.day)} school sheet</button>` : ''}
    ${problem ? `<div class="warn" id="lsWarn">${L_esc(problem)}</div>` : '<div class="warn" id="lsWarn" hidden></div>'}
    ${printBlock(['tenmore', 'letter', 'sort', 'add3'].includes(t))}`;
}
function L_snapshot(t) {
  const L = LT[t], s = L_st(t), c = L_cur(t), d = L.data(c), need = L.check(d), school = s.mode === 'school';
  return { title: (school ? L_schoolTag(s.day) : '') + L.title(c), data: { ...d, exact: school, schoolDay: school ? s.day : '' }, ok: !need, need };
}
/* A school worksheet for one day, ready to assign (used to put every official school worksheet on his day by itself, Nov 9, 2026).
   Uses what's typed on that day's sheet on this device, if anything. need = what's missing before it can go on his day. */
function L_snapshotDay(t, day) {
  const L = LT[t], sc = L.schools && L.schools[day]; if (!sc) return null;
  const st = state[t] || {}, have = st.schools && st.schools[day];
  const c = have ? have : (() => { const x = sc.set(); if (L.prefill) L.prefill(x); return x; })();
  const d = L.data(c), need = L.check(d) || (sc.need ? sc.need(c) : '');
  return { title: L_schoolTag(day) + L.title(c), data: { ...d, exact: true, schoolDay: day, ...(sc.optional ? { optional: true } : {}) }, ok: !need, need };   // Dec 3: optional: true = the teacher marked it OPTIONAL
}
function L_build(t) { const L = LT[t], s = L_st(t), d = L.data(L_cur(t)); return L.print(d, s.mode === 'school'); }
function L_defaults() { return Object.fromEntries(L_IDS.map(k => [k, { mode: 'school', day: L_days(k).at(-1), schools: {}, own: LT[k].own() }])); }
/* panel events (called from index.html's input/click handlers) */
function L_input(el) {
  const t = state.tool; if (!LT[t] || !el.dataset.lk) return false;
  const c = L_cur(t), k = el.dataset.lk;
  c[k] = el.type === 'checkbox' ? el.checked : el.value;
  const w = document.getElementById('lsWarn'); if (w) { const p = LT[t].check(LT[t].data(c)); w.hidden = !p; w.textContent = p; }
  if (L_st(t).mode === 'school' && typeof autoSchoolSoon === 'function') autoSchoolSoon();
  return true;
}
function L_click(el) {
  const t = state.tool; if (!LT[t]) return false;
  if (el.dataset.lday) { const s = L_st(t); s.mode = 'school'; s.day = el.dataset.lday; L_st(t); return 'panel'; }
  if (el.dataset.lmode) { L_st(t).mode = el.dataset.lmode; return 'panel'; }
  if (el.dataset.lact === '__reset') { const s = L_st(t); if (!confirm(`Put the ${L_dayLabel(s.day)} school sheet back the way the school has it?`)) return true; s.schools[s.day] = LT[t].schools[s.day].set(); if (LT[t].prefill) LT[t].prefill(s.schools[s.day]); if (typeof autoSchoolSoon === 'function') autoSchoolSoon(); return 'panel'; }
  if (el.dataset.lact) { LT[t].act(el.dataset.lact, L_cur(t)); return 'panel'; }
  return false;
}

/* =====================================================================
   On screen (do.html)
   ===================================================================== */
if (L_IN_DO) {
  (() => { const st = document.createElement('style'); st.textContent = `
    .ls-exact { display:inline-block; font:700 14px Fredoka,sans-serif; color:#FDE68A; background:#3A2E0C; border:1px solid #B7791F; border-radius:999px; padding:2px 10px; margin-bottom:4px; }
    .ls-blk { background:#fff; border-radius:18px; padding:14px 18px; display:inline-block; }
    .ls-blk [data-stick]:hover rect { filter:brightness(1.1); }
    .ls-num { display:flex; gap:8px; justify-content:center; min-height:84px; }
    .ls-num span { width:66px; height:80px; border-radius:14px; border:3px dashed var(--field-line); background:var(--field); display:grid; place-items:center; font:700 48px Fredoka,sans-serif; }
    .ls-num span.f { border-style:solid; border-color:var(--study); } .ls-num.ok span { border-color:var(--good); color:var(--good); }
    .ls-chart { display:grid; grid-template-columns:repeat(10, minmax(0,1fr)); gap:3px; width:min(640px, 94vw); }
    .ls-chart button { aspect-ratio:1; border-radius:8px; border:2px solid var(--line); background:var(--surface-2); color:var(--ink); font:700 clamp(14px,2.6vw,22px) Fredoka,sans-serif; cursor:pointer; padding:0; touch-action:manipulation; }
    .ls-chart button.lit { background:#DB2777; border-color:#DB2777; color:#fff; } .ls-chart button.right { background:var(--good); border-color:var(--good); color:#0E151D; }
    .ls-chart button.wrong { border-color:var(--bad); background:var(--bad-bg); } .ls-chart button.col { border-color:var(--try); }
    .ls-chart.view button { cursor:default; }
    .ls-big { font:700 clamp(46px,9vw,80px) Fredoka,sans-serif; background:#fff; color:#1F2937; border-radius:20px; padding:4px 30px; }
    .ls-choices { display:flex; flex-direction:column; gap:12px; width:min(640px,94vw); }
    .ls-choices.row2 { flex-direction:row; flex-wrap:wrap; justify-content:center; } .ls-choices.row2 button { flex:1 1 200px; }
    .ls-choices button { font:700 26px Fredoka,sans-serif; border:3px solid var(--line); background:var(--surface-2); color:var(--ink); border-radius:18px; padding:16px 18px; cursor:pointer; touch-action:manipulation; }
    .ls-choices button.wrong { border-color:var(--bad); background:var(--bad-bg); color:#FCA5A5; } .ls-choices button.right { border-color:var(--good); background:var(--good-bg); color:var(--good); }
    .ls-grid { display:flex; gap:8px; justify-content:center; flex-wrap:wrap; }
    .ls-pick { display:flex; flex-wrap:wrap; gap:10px; justify-content:center; max-width:720px; margin:10px auto; } .ls-pick button { font:700 28px Andika,sans-serif; padding:10px 20px; border-radius:14px; border:3px solid var(--line); background:var(--surface-2); color:var(--ink); cursor:pointer; } .ls-pick button.on { border-color:var(--good); background:var(--good-bg); }
    .ra-wrap { display:flex; flex-wrap:wrap; gap:16px; justify-content:center; align-items:flex-start; width:min(1100px,96vw); margin:6px auto; }
    .ra-pic { width:min(360px,90vw); border-radius:14px; border:3px solid var(--line); background:#fff; }
    .ra-page { flex:1 1 520px; box-sizing:border-box; max-width:100%; background:#fff; color:#1F2937; border-radius:16px; padding:18px 26px; }
    .ra-title { font:700 34px Fredoka,sans-serif; text-align:center; color:#1E3A5F; margin-bottom:8px; }
    .ra-text { font:400 clamp(28px,3.6vw,40px)/1.8 Andika,sans-serif; } .ra-s.now { background:#FEF08A; border-radius:8px; box-shadow:0 0 0 4px #FEF08A; } .ra-s.done { color:#94A3B8; }
    .ls-bub-home { min-height:74px; display:flex; justify-content:center; align-items:center; margin:6px 0; }
    .ls-bubble { display:inline-block; font:700 36px Andika,sans-serif; background:#FACC15; color:#17201A; border-radius:999px; padding:6px 28px; touch-action:none; cursor:grab; box-shadow:0 4px 0 #A16207; user-select:none; }
    .ls-bubble.sel { outline:4px solid #fff; outline-offset:3px; } .ls-bubble.drag { position:fixed; z-index:60; pointer-events:none; cursor:grabbing; box-shadow:0 10px 24px rgba(0,0,0,.45); }
    #sortChart .c { min-width:120px; transition:outline-color .1s; } #sortChart .c.over { outline:4px solid #FACC15; outline-offset:2px; } #sortChart .c.good { outline:4px solid var(--good); }
    #sortChart .c span { min-height:28px; }
    #hunt .w { cursor:pointer; display:inline-block; border:2px solid #CBD5E1; border-bottom-width:4px; background:#F8FAFC; border-radius:10px; padding:0 7px; margin:3px 0; line-height:1.45; } #hunt .w.found { background:#BBF7D0; color:#14532D; } #hunt .w.nope { background:#FECACA; } #hunt .w.missed { background:#FDE68A; outline:2px dashed #B45309; }
    .ls-ten .q { color:var(--try); }
    #lsErase.on, #undoBtn + #eraseBtn.on, #wlErase.on { background:#FDE68A; color:#17201A; border-color:#F59E0B; } canvas.erasing { cursor:cell; }
    .ls-help-box .ls-choices { width:100%; } .ls-help-box .ls-choices.row2 button { flex:1 1 120px; }
    .ls-help-box { background:var(--surface-2); border:2px solid var(--try); border-radius:16px; padding:10px 14px; margin:8px auto; max-width:620px; text-align:center; display:flex; flex-direction:column; gap:8px; align-items:center; }
    .ls-teamwords { display:flex; flex-wrap:wrap; gap:10px 22px; justify-content:center; max-width:760px; margin:8px auto; font:700 40px Andika,sans-serif; }
    .ls-teamwords mark.ls-team { background:#FACC15; color:#17201A; border-radius:8px; padding:0 3px; }
    .ls-grid .c { background:var(--surface-2); border:2px solid var(--line); border-radius:14px; overflow:hidden; min-width:96px; }
    .ls-grid .c b { display:block; color:#fff; font:700 20px Fredoka,sans-serif; padding:4px 10px; text-align:center; }
    .ls-grid .c span { display:block; font:400 20px Andika,sans-serif; padding:2px 10px; text-align:center; border-top:1px solid var(--line); min-height:30px; }
    .ls-grid .c span.now { background:#FDE68A; color:#1F2937; font-weight:700; } .ls-grid .c span.did { color:var(--good); }
    .ls-grid.small .c span { font-size:16px; min-height:24px; }
    .ls-story { background:#fff; color:#1F2937; border-radius:18px; padding:16px 22px; font:400 clamp(20px,3vw,27px)/1.7 Andika,sans-serif; width:min(900px,96vw); text-align:left; }
    .ls-story .w { display:inline-block; border:2px solid #CBD5E1; border-bottom-width:4px; background:#F8FAFC; border-radius:10px; padding:0 7px; margin:3px 0; line-height:1.45; cursor:pointer; -webkit-user-select:none; user-select:none; } .ls-story .w:active { transform:translateY(2px); border-bottom-width:2px; }   /* Nov 20: every word he can tap looks like a button */ .ls-story .s.now { background:#FEF3C7; box-shadow:0 0 0 4px #FEF3C7; border-radius:6px; } .ls-story .s.done { color:#64748B; }
    .ls-story .w.found { background:#DDD6FE; color:#5B21B6; font-weight:700; } .ls-story .w.miss { background:#FED7AA; animation:lspulse 1s infinite; } .ls-story .w.no { background:#FECACA; }
    @keyframes lspulse { 50% { box-shadow:0 0 0 4px #FDBA74; } }
    .ls-tiles { display:flex; gap:0; justify-content:center; flex-wrap:wrap; }
    .ls-tiles .t { min-width:70px; height:86px; display:grid; place-items:center; background:#fff; color:#1F2937; border:3px solid #1F2937; margin-right:-3px; font:700 54px Andika,sans-serif; position:relative; padding:0 8px; }
    .ls-tiles .t.ch { background:#FEF3C7; box-shadow:inset 0 0 0 4px #F59E0B; }
    .ls-tiles .t .hrt { position:absolute; top:-30px; left:50%; transform:translateX(-50%); }
    .ls-tiles button.t { cursor:pointer; } .ls-tiles .t.pick { background:#FCE7F3; box-shadow:inset 0 0 0 4px #DB2777; }
    .ls-split { display:flex; align-items:stretch; justify-content:center; }
    .ls-split .l { width:62px; height:86px; display:grid; place-items:center; background:#fff; color:#1F2937; font:700 54px Andika,sans-serif; border-top:3px solid #1F2937; border-bottom:3px solid #1F2937; }
    .ls-split .l.first { border-left:3px solid #1F2937; border-radius:10px 0 0 10px; } .ls-split .l.last { border-right:3px solid #1F2937; border-radius:0 10px 10px 0; }
    .ls-split .g { width:30px; border:0; border-top:3px solid #1F2937; border-bottom:3px solid #1F2937; background:#fff; cursor:pointer; position:relative; touch-action:manipulation; padding:0; }
    .ls-split .g::after { content:''; position:absolute; left:50%; top:10px; bottom:10px; transform:translateX(-50%); border-left:3px dotted #CBD5E1; }
    .ls-split .g.on { background:transparent; border-color:transparent; width:36px; } .ls-split .g.on::after { top:-6px; bottom:-6px; border-left:5px solid #F59E0B; } .ls-split .g.on + .l { border-left:3px solid #1F2937; border-radius:10px 0 0 10px; } .ls-split .l.endb { border-right:3px solid #1F2937; border-radius:0 10px 10px 0; }
    .ls-row { display:flex; flex-wrap:wrap; gap:10px; justify-content:center; width:min(900px,96vw); }
    .ls-row button { font:700 28px Andika,sans-serif; background:#fff; color:#1F2937; border:3px solid #CBD5E1; border-radius:999px; padding:6px 20px; cursor:pointer; touch-action:manipulation; }
    .ls-row button.found { border-color:#7E22CE; background:#F3E8FF; box-shadow:0 0 0 3px #7E22CE; } .ls-row button.no { border-color:var(--bad); background:#FEE2E2; }
    .ls-lkey { display:flex; flex-wrap:wrap; gap:6px 10px; justify-content:center; align-items:center; margin:2px auto 6px; max-width:960px; font:600 14px Fredoka,sans-serif; }
    .ls-lkey span { border-radius:10px; padding:3px 10px; color:#1F2937; } .ls-lkey .sky { background:#E0F2FE; } .ls-lkey .grass { background:#DCFCE7; } .ls-lkey .dirt { background:#F5E9DA; }
    .ls-lkey .ls-lsay { border:2px solid var(--line); background:var(--surface-2); color:var(--ink); border-radius:10px; width:38px; height:34px; cursor:pointer; font-size:16px; }
    .ls-lines-demo { width:min(720px,92vw); margin:8px auto; border-radius:16px; overflow:hidden; background:#fff; color:#1F2937; font:700 22px Fredoka,sans-serif; }
    .ls-lines-demo div { display:flex; align-items:center; gap:12px; padding:0 16px; height:74px; border-bottom:3px solid transparent; }
    .ls-lines-demo .sky { background:#E0F2FE; border-top:3px solid #1E3A5F; border-bottom:2px dashed #94A3B8; } .ls-lines-demo .grass { background:#DCFCE7; border-bottom:4px solid #15803D; } .ls-lines-demo .dirt { background:#F5E9DA; }
    .ls-lines-demo small { font:600 16px Andika,sans-serif; color:#475569; }
    .ls-palette { display:flex; gap:8px; flex-wrap:wrap; justify-content:center; } .ls-palette button { width:48px; height:48px; border-radius:50%; border:3px solid var(--line); cursor:pointer; font-size:22px; }
    .ls-palette button.on { box-shadow:0 0 0 4px #fff; } .ls-model { font:700 clamp(30px,6vw,52px) Andika,sans-serif; background:#fff; color:#1F2937; border-radius:16px; padding:2px 22px; }
    .ls-ws { display:flex; gap:22px; align-items:flex-start; justify-content:center; flex-wrap:wrap; }
    .ls-wsg { display:grid; gap:3px; background:#fff; padding:8px; border-radius:14px; }
    .ls-wsg button { width:clamp(30px,5.6vw,46px); height:clamp(30px,5.6vw,46px); border-radius:9px; border:2px solid #E2E8F0; background:#fff; color:#1F2937; font:700 clamp(18px,3.2vw,26px) Fredoka,sans-serif; display:grid; place-items:center; cursor:pointer; touch-action:manipulation; padding:0; }
    .ls-wsg button.first { border-color:#F59E0B; background:#FEF3C7; } .ls-wsg button.found { border-color:transparent; color:#0E151D; } .ls-wsg button.hint { animation:lspulse 1s infinite; border-color:#EA580C; background:#FED7AA; }
    .ls-wsg button.no { background:#FECACA; }
    .ls-wsf { display:flex; flex-direction:column; gap:8px; } .ls-wsf div { display:flex; align-items:center; gap:10px; font:700 26px Andika,sans-serif; }
    .ls-wsf i { width:26px; height:26px; border:3px solid var(--field-line); border-radius:8px; display:grid; place-items:center; font-style:normal; font-size:18px; }
    .ls-wsf .got { color:var(--good); } .ls-wsf .got i { border-color:var(--good); background:var(--good); color:#0E151D; } .ls-wsf button { border:0; background:none; cursor:pointer; color:var(--muted); }
    .pill.used { opacity:.4; } .fj-fill { color:var(--good); border-bottom:4px solid var(--good); padding:0 6px; }
    .ls-add { display:flex; align-items:center; gap:14px; font:700 clamp(40px,8vw,66px) Fredoka,sans-serif; flex-wrap:wrap; justify-content:center; } .ls-add i { font-style:normal; color:var(--muted); font-size:.7em; }
    .ls-add button { font:inherit; min-width:96px; height:110px; border-radius:50%; border:4px solid var(--line); background:var(--surface-2); color:var(--ink); cursor:pointer; touch-action:manipulation; padding:0 14px; }
    .ls-add button.sel { border-color:var(--try); background:var(--try-bg); } .ls-add button.ten { border-color:var(--good); background:var(--good-bg); color:var(--good); } .ls-add button.hint { animation:lspulse 1s infinite; border-color:#EA580C; }
    .ls-fact { font:700 clamp(30px,5vw,44px) Fredoka,sans-serif; background:var(--surface); border:2px solid var(--line); border-radius:16px; padding:4px 22px; }
    .ls-dots { display:flex; gap:22px; flex-wrap:wrap; justify-content:center; background:#fff; border-radius:16px; padding:12px 18px; }
    .ls-dots div { display:grid; grid-template-columns:repeat(5,24px); gap:6px; align-content:start; } .ls-dots span { width:24px; height:24px; border-radius:50%; }
    .ls-nl { display:flex; gap:3px; width:min(1000px,98vw); margin-top:22px; } .ls-nl button { flex:1 1 0; min-width:0; height:56px; padding:0; border-radius:10px; border:3px solid var(--line); background:var(--surface-2); color:var(--ink); font:700 clamp(14px,2.3vw,24px) Fredoka,sans-serif; cursor:pointer; touch-action:manipulation; position:relative; }
    .ls-nl button.start { border-color:#2563EB; background:#DBEAFE; color:#1E3A8A; } .ls-nl button.hop { border-color:var(--good); background:var(--good-bg); color:var(--good); }
    .ls-nl button.hop::before { content:attr(data-hop); position:absolute; top:-26px; left:50%; transform:translateX(-50%); font-size:18px; color:#FDBA74; } .ls-nl button.hint { animation:lspulse 1s infinite; border-color:#EA580C; } .ls-nl button.no { background:#FECACA; color:#1F2937; }
    .ls-nl.static button { cursor:default; pointer-events:none; }
    .ls-stack { display:inline-grid; text-align:right; font:700 clamp(32px,5.5vw,46px) Fredoka,sans-serif; line-height:1; } .ls-stack .bar { border-top:5px solid var(--ink); height:6px; }
    .ls-cmp { border-collapse:collapse; background:#fff; color:#1F2937; border-radius:12px; overflow:hidden; font:600 14px Fredoka,sans-serif; table-layout:fixed; width:min(900px,96vw); }
    .ls-cmp th, .ls-cmp td { border:2px solid #CBD5E1; padding:4px 6px; text-align:center; } .ls-cmp th { background:#E0F2FE; } .ls-cmp th.now { background:#FDE68A; }
    .ls-cmp td { height:46px; font:700 18px Andika,sans-serif; } .ls-cmp td.nm { font:700 16px Fredoka,sans-serif; } .ls-cmp td.now { background:#FEF3C7; } .ls-cmp td.cur { background:#FEF9C3; box-shadow:inset 0 0 0 3px #F59E0B; }
    .ls-cmp img { max-width:100%; max-height:40px; display:block; margin:0 auto; }
    .ls-help { font-size:15px; } mark.fj-next { background:#FDE68A; color:#1F2937; border-radius:6px; padding:0 4px; }
    .ls-se { font:700 clamp(54px,10vw,96px) Andika,sans-serif; letter-spacing:4px; } .ls-se .v { color:#FBBF24; } .ls-se .e { color:#94A3B8; } .ls-se .e.new { display:inline-block; animation:lsdrop .6s ease-out; }
    @keyframes lsdrop { from { transform:translateY(-60px); opacity:0; } to { transform:none; opacity:1; } }
    .ls-checks { display:flex; flex-direction:column; gap:6px; font:600 19px Fredoka,sans-serif; text-align:left; background:var(--surface); border:2px solid var(--line); border-radius:14px; padding:10px 18px; }
    .ls-checks .y::before { content:'✅ '; } .ls-checks .n::before { content:'❌ '; } .ls-checks .n { color:var(--muted); } .ls-ten { display:flex; align-items:center; gap:18px; font:700 clamp(40px,8vw,70px) Fredoka,sans-serif; } .ls-ten i { font-style:normal; color:var(--muted); font-size:.6em; }
    `; document.head.appendChild(st); })();
}

/* ---- on-screen helpers ---- */
const L_wantMic = () => (typeof store === 'function' ? (store('spell-daily') || {}).mic !== false : true);
async function L_mic() { return L_wantMic() ? await getMic() : null; }
const L_count = (i, n, what = 'Number') => `<div class="count">${what} ${i + 1} of ${n}</div>`;
const L_exactTag = () => SD && SD.exact ? `<div class="ls-exact">📄 ${SD.schoolDay ? `School worksheet ${L_dayLabel(SD.schoolDay)}` : 'School copy'}</div>` : '';

/* Wait for him to read something out loud. Microphone: waits until it hears him (and at least minMs). No microphone: an "I read it" button
   that only works after minMs. Needs a <div id="lsSay"> on the screen. Resolves { heard, clip }. */
async function L_read({ minMs = 800, label = 'I read it! 🗣️', nudge = 'I’m listening… read it out loud!' } = {}) {
  const g = partGen, t0 = Date.now(), box = $('lsSay'); let clip = null;
  if (mic && box && talkMode() === 'button') {   // 🎤 hold to talk (Nov 20: always)
    for (;;) {
      await quiet(); if (g !== partGen) return stale(g); if (!mic) break;
      const r = await speakNow(box, { minMs, maxMs: Math.max(12000, minMs + 9000), what: /read/i.test(label) ? 'Read it now!' : 'Say it now!' });
      if (g !== partGen) return stale(g);
      if (r) { box.innerHTML = ''; return { heard: r.heard, clip: r.clip }; }
    }
  }
  if (mic && box) {
    box.innerHTML = '<div class="meter"><i id="mfill"></i></div>';
    for (;;) {
      await quiet(); if (g !== partGen) return stale(g); if (!mic) break;
      const r = await listenForVoice((lvl, over) => { const f = $('mfill'); if (f) { f.style.width = Math.round(lvl * 100) + '%'; f.style.background = over ? 'var(--good)' : 'var(--try)'; } }, () => setMsg(nudge, 'try'));
      if (g !== partGen) return stale(g);
      if (r) { if (!clip && r.clip) clip = r.clip; if (Date.now() - t0 >= minMs) return { heard: true, clip }; setMsg('Keep reading!', 'good'); }
    }
  }
  if (!box) return { heard: false };
  box.innerHTML = `<button class="btn big primary" id="lsSaid" disabled>${label}</button>`;
  await wait(Math.max(minMs, 900)); if (g !== partGen) return stale(g);
  const b = $('lsSaid'); if (!b) return { heard: false }; b.disabled = false;
  await new Promise(r => { b.onclick = r; });
  return { heard: false };
}
/* type a number on the number pad into #io; practice style (wrong → try again; after 2 it shows the answer). Resolves { typed, ok, tries, attempts } */
const L_NOREVEAL = 'Not this time. You’ll get to try this one again later.';   // Dec 11: a missed school quiz question shows no answer
const L_FIXMISS = 'Not this time. A grown-up will go over this one with you.';   // Dec 11: a school question missed on its 🎯 fix-it (no answer; flagged for Mom)
function L_numpad(answer, { hint = 'Not quite. Count again and try again.', once = false } = {}) {
  answer = String(answer);
  return new Promise(res => {
    let typed = '', tries = 0, first = null, live = true; const attempts = [];
    $('io').innerHTML = `<div class="ls-num" id="nshow"></div><div class="message" id="msg"></div><div class="numpad" id="np">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => `<button data-n="${n}">${n}</button>`).join('')}</div>
      <div class="row acts"><button class="btn big" id="nBack">⌫ Back</button><button class="btn big primary" id="nDone" disabled>Check ✓</button></div>`;
    const draw = (cls = '') => { $('nshow').className = 'ls-num ' + cls; $('nshow').innerHTML = (typed ? [...typed].map(c => `<span class="f">${c}</span>`).join('') : '') + (typed.length < 3 && !cls ? '<span></span>' : ''); $('nDone').disabled = !typed; };
    draw();
    const add = n => { if (live && typed.length < 3) { typed += n; draw(); } };
    $('np').onclick = e => { const b = e.target.closest('[data-n]'); if (b) add(b.dataset.n); };
    const kd = e => { if (!live) return document.removeEventListener('keydown', kd); if (/^[0-9]$/.test(e.key)) add(e.key); else if (e.key === 'Backspace') { e.preventDefault(); $('nBack').click(); } else if (e.key === 'Enter' && !$('nDone').disabled) { e.preventDefault(); $('nDone').click(); } };
    document.addEventListener('keydown', kd);
    $('nBack').onclick = () => { typed = typed.slice(0, -1); draw(); };
    $('nDone').onclick = () => {
      if (!typed) return;
      if (first === null) first = typed; attempts.push(typed);
      if (+typed === +answer) {
        live = false; document.removeEventListener('keydown', kd); draw('ok'); $('nDone').disabled = $('nBack').disabled = true;
        setMsg(tries ? 'You got it!' : 'Yes! Right the first time!', 'good'); fb(`Yes! ${answer}!`, 0.95);
        nextUp(1200).then(() => res({ typed: first, ok: tries === 0, tries, attempts }));
      } else {
        tries++; typed = ''; draw(); shakeEl($('nshow'));
        if (once) { live = false; document.removeEventListener('keydown', kd); $('nDone').disabled = $('nBack').disabled = true; $('np').onclick = null; { const m = typeof SD !== 'undefined' && SD && SD.fixOf ? L_FIXMISS : L_NOREVEAL; setMsg(m, 'try'); fb(m, 0.95); } nextUp(2000).then(() => res({ typed: first, ok: false, tries, attempts, noReveal: true })); return; }   // Dec 11: school question, one try, no answer
        if (tries >= 2) { setMsg(`It’s ${answer}. Now you type it.`, 'try'); fb(`It's ${answer}. Now you type it.`, 0.9); }
        else setMsg(hint, 'try');
      }
    };
  });
}
/* tap one of the choices in #io; practice style. Resolves { typed (first pick), ok, picks } */
function L_choose(choices, answer, { hint = 'Not quite. Look again.', row = false, sayIt = false } = {}) {
  return new Promise(res => {
    const picks = [];
    $('io').innerHTML = `<div class="ls-choices${row ? ' row2' : ''}" id="ch">${choices.map((c, i) => `<button data-c="${i}">${L_esc(c)}</button>`).join('')}</div><div class="message" id="msg"></div>`;
    $('ch').onclick = e => {
      const b = e.target.closest('[data-c]'); if (!b || b.disabled) return;
      const c = choices[+b.dataset.c]; picks.push(c);
      if (sayIt) say(c, 0.9);
      if (c === answer) {
        b.classList.add('right'); $('ch').querySelectorAll('button').forEach(x => x.disabled = true);
        setMsg(picks.length === 1 ? 'Yes! Right the first time!' : 'You got it!', 'good'); if (!sayIt) fb('Yes!', 1);
        nextUp(1200).then(() => res({ typed: picks[0], ok: picks.length === 1, picks }));
      } else { b.classList.add('wrong'); b.disabled = true; shakeEl(b); setMsg(hint, 'try'); }
    };
  });
}
const L_ask = qs => async () => {
  await each(qs.length, i => new Promise(async done => {
    const q = qs[i], pn = PARTS[partIdx].name;
    app.innerHTML = head(L_esc(q.q)) + L_count(i, qs.length, 'Question') + `<button class="btn" id="hearQ">${SPK}Hear the question</button>` + (L_ask.extra ? L_ask.extra() : '') + '<div id="io"></div>';
    const sq = () => say(q.q + ' ' + q.choices.join(', or '), 0.9); $('hearQ').onclick = sq; sq();
    const r = await L_choose(q.choices, q.answer, { row: q.choices.length <= 3 });
    mark(pn, q.q, r.ok, r.typed, q.answer, null, { text: q.q, choices: q.choices }, r.picks); done();
  }));
  partDone(firstTry(PARTS[partIdx].name) + '.');
};

/* Finger / Apple Pencil writing on handwriting lines.
   guide: gray letters to trace (checked letter by letter, like Sight Word Practice). No guide: free writing (checked that he wrote across the line).
   Renders into #lsPad. Resolves { img, redo }. */
let L_usedPen = false;
/* What happened on a writing pad, for Parent Review (Nov 10, Dylan: "he had to trace more 2 times… I don't know what he had to trace";
   "don't know if he did 4 lines or if it auto came that way") */
function L_padNote(r, guide) {
  const x = n => n === 1 ? 'once' : `${n} times`, w = r.why || {}, bits = [];
  if (w.missed) bits.push(`${x(w.missed)} it asked him to trace letters he had skipped (they turned orange)`);
  if (w.off) bits.push(`${x(w.off)} it asked him to stay on the gray letters`);
  if (w.lines) bits.push(`${x(w.lines)} it asked him to keep his letters on the lines`);
  if (w.short) bits.push(`${x(w.short)} it asked him to write all of it`);
  if (!bits.length && r.redo) bits.push(`${x(r.redo)} it asked him to fix it`);
  let t = r.loose ? ` No writing checks on this sheet: Done took it as he wrote it.${r.loose.length ? ` The checks would have said ${r.loose.join('; ')}.` : ' The checks found nothing to fix.'}`
    : bits.length ? ` Before it was right, ${bits.join('; ')}.` : ' Right the first time he tapped Done.';
  if (r.lines) t += ` ✍️ On the lines: ${r.lines.score}%${r.lines.tries ? ` (first try ${r.lines.first}%, ${r.lines.tries === 1 ? '1 try again' : `${r.lines.tries} tries again`}${r.lines.kept ? '; kept after 2 tries' : ''})` : ''} · level ${r.lines.level} of 4.`;
  if (r.more) t += guide ? ` He tapped ➕ Need more space ${x(r.more)} for bigger letters (the tracing started over).` : ` He tapped ➕ Need more space ${x(r.more)} (${r.rows || r.more + 1} lines; it starts with 1).`;
  else if (!guide) t += ' He used the 1 line it starts with.';
  return t;
}

/* ---------- ✍️ Stay on the lines (Dec 1, 2026) ----------
   Dylan: "he's writing out of the box and not in the line". He picked: a daily warm-up (ink outside its band turns orange, he sees
   why and redoes just that part; easy at first, stricter as he gets better), a reminder on all writing, a score for Parent Review,
   "if it's less than 70% then he needs to try again", and sky / grass / dirt lines with an explanation on the page.
   Every free-writing pad (not tracing): his strokes are grouped into letters (strokes that overlap side to side), and each letter is
   checked against the lines with a tolerance that depends on his level (1 easy … 4 strict): it may not go above the top line (sky),
   must sit on the bottom line (grass; a letter whose lowest point is above it "floats"), and may not go below the dirt. Dots and tiny
   marks don't count. Score = share of his ink in letters that pass. Under 70%: the letters that didn't pass turn orange, he's told why,
   ✏️ Fix the orange ones erases just those, and he writes them again. After 2 tries it takes it anyway (noted), so he can't get stuck.
   Level (his iPad, localStorage study-lines): 6 boxes in a row at 85%+ on the first try → stricter; 3 in a row under 70% → easier. */
const L_LINE_TOL = [0.7, 0.55, 0.42, 0.3];   // how far past a line still counts, as a share of half the writing space, for levels 1–4
const L_LINE_NEED = 70;
function L_lineState() { try { return JSON.parse(localStorage.getItem('study-lines') || 'null') || { level: 1, up: 0, down: 0 }; } catch (e) { return { level: 1, up: 0, down: 0 }; } }
function L_lineRecord(first) {   // after a writing box: move his level up or down (not when trying it out)
  if (typeof TRY !== 'undefined' && TRY) return; if ((typeof cloudRole === 'function' ? cloudRole() : localStorage.getItem('study-role')) !== 'kid') return;
  const st = L_lineState();
  if (first >= 85) { st.up++; st.down = 0; } else if (first < L_LINE_NEED) { st.down++; st.up = 0; } else { st.up = 0; st.down = 0; }
  if (st.up >= 6 && st.level < 4) { st.level++; st.up = 0; }
  if (st.down >= 3 && st.level > 1) { st.level--; st.down = 0; }
  try { localStorage.setItem('study-lines', JSON.stringify(st)); } catch (e) { }
}
const L_TALL = 'bdfhklt', L_TAIL = 'gjpqy';
const L_kindOf = ch => /[A-Z]/.test(ch) ? (L_TAIL.includes(ch.toLowerCase()) && ch === 'J' ? 'tall' : 'tall') : L_TALL.includes(ch) ? 'tall' : L_TAIL.includes(ch) ? 'tail' : 'short';
function L_lineCheck(strokes, geo, rowH, nRows, text) {
  const lv = L_lineState().level, tolF = L_LINE_TOL[lv - 1], rowOf = y => Math.max(0, Math.min(nRows - 1, Math.floor(y / rowH)));
  const len = st => st.reduce((a, p, k) => a + (k ? Math.hypot(p[0] - st[k - 1][0], p[1] - st[k - 1][1]) : 1), 0);
  const boxes = strokes.filter(st => st.length).map(st => { const ys = st.map(p => p[1]).sort((a, b) => a - b), xs = st.map(p => p[0]); return { st, x0: Math.min(...xs), x1: Math.max(...xs), y0: ys[0], y1: ys[ys.length - 1], row: rowOf(ys[Math.floor(ys.length / 2)]), ink: len(st) }; }).sort((a, b) => a.x0 - b.x0);
  const half0 = geo(0).base - geo(0).mid, gap = half0 * 0.12, cl = [];
  boxes.forEach(b => { const c = cl.find(c => c.row === b.row && b.x0 <= c.x1 + gap && b.x1 >= c.x0 - gap); if (c) { c.sts.push(b.st); c.x0 = Math.min(c.x0, b.x0); c.x1 = Math.max(c.x1, b.x1); c.y0 = Math.min(c.y0, b.y0); c.y1 = Math.max(c.y1, b.y1); c.ink += b.ink; } else cl.push({ sts: [b.st], x0: b.x0, x1: b.x1, y0: b.y0, y1: b.y1, row: b.row, ink: b.ink }); });
  const one = String(text || '').trim().length === 1 ? String(text).trim() : '', oneKind = one ? L_kindOf(one) : '';
  let all = 0, good = 0; const bad = [], why = { high: 0, float: 0, low: 0, tallshort: 0 };
  cl.forEach(c => {
    const g = geo(c.row), half = g.base - g.mid, t = half * tolF;
    if (c.ink < half * 0.5 && c.y1 - c.y0 < half * 0.4 && cl.length > 1) return;   // a dot or a tiny mark
    all += c.ink;
    const p = c.y0 < g.top - t ? 'high' : c.y1 > g.base + half + t * 0.6 ? 'low' : c.y1 < g.base - t ? 'float' : oneKind === 'short' && c.y0 < g.mid - t * 1.2 ? 'tallshort' : (oneKind === 'tail' && c.y1 < g.base + half * 0.35) ? 'notail' : '';
    if (p) { bad.push(c); why[p] = (why[p] || 0) + c.ink; } else good += c.ink;
  });
  const score = all ? Math.round(good / all * 100) : 100, top = Object.keys(why).sort((a, b) => why[b] - why[a])[0];
  return { score, level: lv, bad, problem: bad.length ? top : '', flagged: new Set(bad.flatMap(c => c.sts)) };
}
/* why, in his words: letter by letter when we know the letter (the warm-up's single letters), otherwise with a letter from the text */
function L_lineWhy(problem, text) {
  const t = String(text || '').trim(), one = t.length === 1 ? t : '';
  const pick = kind => one && L_kindOf(one) === kind ? one : ([...t].find(ch => /[a-z]/i.test(ch) && L_kindOf(ch) === kind) || '');
  const tall = pick('tall'), tail = pick('tail'), short = pick('short');
  if (problem === 'high') return tall ? `${tall} is a tall letter: it reaches up into the sky ☁️ and stops at the top line.` : 'Even tall letters stop at the top line. Nothing goes above the sky ☁️.';
  if (problem === 'float') return one ? `Sit ${one} on the grass line 🌱 (the bottom line), like it’s standing on the ground.` : `Every letter sits on the grass line 🌱 (the bottom line), like it’s standing on the ground${tall ? `, even tall ones like ${tall}` : ''}.`;
  if (problem === 'low') return tail ? `Only tails like the one on ${tail} dig down into the dirt 🟫, and they stop at the bottom of the dirt.` : `${short || 'These letters'} ${short ? 'has' : 'have'} no tail, so ${short ? 'it stops' : 'they stop'} at the grass line 🌱.`;
  if (problem === 'tallshort') return `${one} is a short letter: it stays in the grass 🌱, under the dashed line.`;
  if (problem === 'notail') return `${one} has a tail: it sits on the grass line 🌱 and its tail digs down into the dirt 🟫.`;
  return '';
}
const L_LINES_KEY = `<div class="ls-lkey" role="note"><span class="sky">☁️ <b>Sky</b>: tall letters (b d f h k l t) reach up here</span><span class="grass">🌱 <b>Grass</b>: every letter sits on the bottom line; short letters (a c e o) stay in the grass</span><span class="dirt">🟫 <b>Dirt</b>: only tails (g j p q y) dig down here</span><button type="button" class="ls-lsay" aria-label="Hear how the lines work">🔊</button></div>`;
const L_LINES_SAY = 'Here is how the lines work. Tall letters reach up into the sky. Every letter sits on the grass line, at the bottom, like it is standing on the ground. Short letters stay in the grass. And only tails, like on g and y, dig down into the dirt.';
/* loose (Nov 24, 2026, Dylan: "the writing restrictions taken away. Sometimes its too harsh. On the V, he wrote a V but it didn't count it.
   I'll go over the problems with him"): Done always takes his writing. The checks still run, but only to note in Parent Review
   what they would have asked (`r.loose`); nothing turns orange and he isn't asked to fix anything. */
async function L_pad({ text, guide = true, fsMax = 150, H = 230, need = 0.45, label = '', check = true, rows: rows0 = 0, loose = false }) {
  try { await document.fonts.load(`700 ${fsMax}px Andika`); } catch (e) { }
  // Free writing of a sentence (Nov 9, 2026, Dylan: "make sure he is writing in his grids… Need more space"): big rows like a
  // single word's, starting with 2, and ➕ Need more space adds another (up to 5). Every pad has ↶ Undo (the last line he drew).
  // Tracing a sentence (Nov 9, later: "This section needs an option to add more space"): it wraps onto rows at a size he can trace
  // (not squeezed onto one line), and ➕ Need more space makes the letters bigger (more rows; starts the tracing over).
  const multi = !guide && /\s/.test(text.trim()), gMulti = guide && /\s/.test(text.trim());
  if (multi) { fsMax = Math.max(fsMax, 110); H = Math.max(H, 200); }
  if (gMulti) { fsMax = Math.min(fsMax, 110); H = Math.min(H, 190); }
  let nRows = guide ? 1 : rows0 || 1; const maxRows = guide ? 1 : multi ? 5 : 2;   // Nov 10 (Dylan): always one row first; ➕ Need more space adds rows
  const gSizes = [fsMax, Math.round(fsMax * 1.25), Math.round(fsMax * 1.5)]; let gStep = 0;
  return new Promise(done => {
    $('lsPad').innerHTML = `${L_LINES_KEY}<div class="tracebox"><canvas id="lsCv"></canvas></div><div class="message" id="msg"></div>
      <div class="row acts"><button class="btn big" id="lsFixO" hidden>✏️ Fix the orange ones</button><button class="btn big" id="lsUndo">↶ Undo</button><button class="btn big" id="lsErase" aria-pressed="false">🧽 Eraser</button><button class="btn big" id="lsClear">↺ Start over</button>${!guide || gMulti ? '<button class="btn big" id="lsMore">➕ Need more space</button>' : ''}<button class="btn big primary" id="lsDone">Done ✓</button></div>`;
    const cv = $('lsCv'), dpr = window.devicePixelRatio || 1, Wd = Math.min(960, window.innerWidth - 40); let rowH = H;
    let Ht = rowH * nRows, ctx = cv.getContext('2d');
    const size = () => { Ht = rowH * nRows; cv.width = Wd * dpr; cv.height = Ht * dpr; cv.style.width = Wd + 'px'; cv.style.height = Ht + 'px'; ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size();
    const font = s => `700 ${s}px Andika, sans-serif`;
    let fs = fsMax, tw = 0, x0 = 24, gRows = [], spans = [], coreD = null, nearD = null;
    /* Nov 30, 2026 (Dylan: "the same size across top and bottom not where the top gets smaller… across the site"): the dashed line is
       halfway, so the top half and the bottom half are the same height (like Spelling Fix-Up's box and his school paper). Small letters
       still come up to the dashed line; the top line moved up (was fs * 0.74, which made the top half about half as tall). */
    const geo = r => { const base = r * rowH + rowH * 0.68, half = Math.min(fs * 0.5, (base - r * rowH - 4) / 2); return { top: base - 2 * half, mid: base - half, base }; };
    const make = (h = Ht) => { const c = document.createElement('canvas'); c.width = Wd; c.height = h; const g = c.getContext('2d'); g.font = font(fs); return [c, g]; };
    const layout = () => {   // guide text → rows (a sentence wraps by words), each centered; the letter spans remember their row
      fs = guide && gMulti ? gSizes[gStep] : fsMax; ctx.font = font(fs); if (guide && gMulti) rowH = Math.max(150, Math.round(fs * 1.55));
      if (guide && !gMulti) { while (ctx.measureText(text).width > Wd * 0.9 && fs > 34) { fs -= 4; ctx.font = font(fs); } }
      if (!guide) { fs = Math.min(fs, rowH * 0.55); ctx.font = font(fs); }
      tw = ctx.measureText(text).width;
      if (guide) {
        const lines = []; if (gMulti) { let cur = ''; text.trim().split(/\s+/).forEach(w => { const t = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(t).width > Wd * 0.92) { lines.push(cur); cur = w; } else cur = t; }); if (cur) lines.push(cur); } else lines.push(text);
        nRows = lines.length; size(); ctx.font = font(fs);
        gRows = lines.map((t, r) => ({ t, r, x: (Wd - ctx.measureText(t).width) / 2 }));
        spans = gRows.flatMap(g => [...g.t].map((ch, k) => ({ ch, r: g.r, a: g.x + ctx.measureText(g.t.slice(0, k)).width, b: g.x + ctx.measureText(g.t.slice(0, k + 1)).width })).filter(z => /[a-z]/i.test(z.ch)));
        const [core, cg] = make(); gRows.forEach(g => cg.fillText(g.t, g.x, geo(g.r).base));
        const [near, ng] = make(); ng.lineWidth = Math.max(16, fs * 0.16); ng.lineJoin = 'round'; gRows.forEach(g => { ng.strokeText(g.t, g.x, geo(g.r).base); ng.fillText(g.t, g.x, geo(g.r).base); });
        coreD = cg.getImageData(0, 0, Wd, Ht).data; nearD = ng.getImageData(0, 0, Wd, Ht).data;
      }
    };
    layout();
    const base = geo(0).base;
    let more = 0; const why = { missed: 0, off: 0, lines: 0, short: 0 };   // for Parent Review: what each "try again" was about, and ➕ taps
    let strokes = [], cur = null, orange = new Set(), redo = 0, flagged = null, offLines = new Set(), caseAsked = '', caseN = 0, lineTries = 0, lineFirst = null, lineLast = null;
    { const k = $('lsPad').querySelector('.ls-lsay'); if (k) k.onclick = () => say(L_LINES_SAY, 0.9); }
    try { const d = new Date().toDateString(); if (!guide && localStorage.getItem('study-lines-intro') !== d) { localStorage.setItem('study-lines-intro', d); setTimeout(() => say(L_LINES_SAY, 0.9), 400); } } catch (e) { }   // said once a day, the first time he writes
    $('lsFixO').onclick = () => { strokes = strokes.filter(st => !offLines.has(st)); offLines.clear(); $('lsFixO').hidden = true; draw(); setMsg('Now write those letters again. Keep them on the lines!', 'good'); };
    window.__lsPad = { text, x0, base, get fs() { return fs; }, Wd, get Ht() { return Ht; }, guide, rowH, geo, rows: () => nRows, strokes: () => strokes, spans: () => spans };   // for automated tests
    const lines = () => {
      for (let r = 0; r < nRows; r++) {
        const g = geo(r), half = g.base - g.mid;
        // Dec 1: sky (top line → dashed), grass (dashed → bottom line), dirt (under the bottom line)
        ctx.fillStyle = '#E0F2FE'; ctx.fillRect(8, g.top, Wd - 16, half);
        ctx.fillStyle = '#DCFCE7'; ctx.fillRect(8, g.mid, Wd - 16, half);
        ctx.fillStyle = '#F5E9DA'; ctx.fillRect(8, g.base, Wd - 16, Math.min(half, (r + 1) * rowH - g.base - 2));
        ctx.lineWidth = 2; ctx.strokeStyle = '#1E3A5F'; ctx.setLineDash([]);
        ctx.beginPath(); ctx.moveTo(8, g.top); ctx.lineTo(Wd - 8, g.top); ctx.stroke();
        ctx.lineWidth = 3.5; ctx.strokeStyle = '#15803D'; ctx.beginPath(); ctx.moveTo(8, g.base); ctx.lineTo(Wd - 8, g.base); ctx.stroke(); ctx.lineWidth = 2;   // the grass line he sits letters on
        ctx.strokeStyle = '#94A3B8'; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(8, g.mid); ctx.lineTo(Wd - 8, g.mid); ctx.stroke(); ctx.setLineDash([]);
        if (nRows > 1) { ctx.fillStyle = '#94A3B8'; ctx.font = '700 16px Fredoka, sans-serif'; ctx.fillText(String(r + 1), 10, Math.max(r * rowH + 16, g.top - 8)); }
      }
    };
    const draw = () => {
      ctx.clearRect(0, 0, Wd, Ht); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, Wd, Ht);
      if (flagged) { ctx.fillStyle = 'rgba(251,146,60,.28)'; flagged.forEach(f => { const g = geo(f.row); ctx.fillRect(f.x0 - 6, g.top - 10, f.x1 - f.x0 + 12, g.base - g.top + 20); }); }
      lines();
      if (guide) { ctx.font = font(fs); gRows.forEach(g => [...g.t].forEach((ch, k) => { const xa = g.x + ctx.measureText(g.t.slice(0, k)).width, s = spans.find(z => z.r === g.r && Math.abs(z.a - xa) < 0.01); ctx.fillStyle = s && orange.has(s) ? '#FDBA74' : '#CBD5E1'; ctx.fillText(ch, xa, geo(g.r).base); })); }
      ctx.lineCap = ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(7, fs * 0.07);
      strokes.forEach(st => { ctx.strokeStyle = offLines.has(st) ? '#F97316' : '#2563EB'; ctx.beginPath(); st.forEach(([px, py], k) => k ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); if (st.length === 1) ctx.lineTo(st[0][0] + 0.1, st[0][1]); ctx.stroke(); });
    };
    draw();
    const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * Wd / r.width, (e.clientY - r.top) * Ht / r.height]; };
    const changed = () => { flagged = null; caseAsked = ''; caseN = 0; offLines.clear(); if ($('lsFixO')) $('lsFixO').hidden = true; };
    let penId = null;
    cv.onpointerdown = e => { e.preventDefault(); if (e.pointerType === 'pen') L_usedPen = true; if ((L_usedPen && e.pointerType === 'touch') || (cur && penId !== e.pointerId)) return; penId = e.pointerId; try { cv.setPointerCapture(e.pointerId); } catch (er) { } cur = [pt(e)]; strokes.push(cur); changed(); draw(); };
    cv.onpointermove = e => { if (!cur || e.pointerId !== penId) return; const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : []; (evs.length ? evs : [e]).forEach(ev => cur.push(pt(ev))); draw(); };
    cv.onpointerup = cv.onpointercancel = e => { if (e.pointerId === penId) { cur = null; penId = null; } };
    $('lsClear').onclick = () => { strokes = []; orange.clear(); changed(); setMsg(''); draw(); };
    $('lsUndo').onclick = () => { if (cur) return; strokes.pop(); changed(); setMsg(''); draw(); };
    const tools = padTools({ cv, get: () => strokes, set: v => { strokes = v; }, pt, redraw: () => draw(), radius: Math.max(14, fs * 0.13), eraseBtn: $('lsErase'), undoBtn: $('lsUndo'), clearBtn: $('lsClear'), changed: () => { if (!cur) { changed(); setMsg(''); } } });
    if ($('lsMore')) {
      const moreBtn = $('lsMore'), syncMore = () => { moreBtn.disabled = nRows >= maxRows; moreBtn.textContent = nRows >= maxRows ? 'No more space' : '➕ Need more space'; };
      if (guide) {   // tracing: bigger letters on more rows (the tracing starts over)
        const syncG = () => { moreBtn.disabled = gStep >= gSizes.length - 1; moreBtn.textContent = moreBtn.disabled ? 'Biggest letters' : '➕ Need more space'; };
        moreBtn.onclick = () => { if (gStep >= gSizes.length - 1) return; gStep++; more++; strokes = []; orange.clear(); changed(); layout(); draw(); syncG(); setMsg('Bigger letters! Trace them from the start.', 'good'); cv.scrollIntoView({ block: 'end', behavior: 'smooth' }); };
        syncG();
      } else {
      moreBtn.onclick = () => { if (nRows >= maxRows) return; nRows++; more++; size(); changed(); draw(); syncMore(); setMsg('Here’s another line. Keep going!', 'good'); cv.scrollIntoView({ block: 'end', behavior: 'smooth' }); };
      syncMore();
      }
    }
    const snap = () => { try { const sm = document.createElement('canvas'); sm.width = 420; sm.height = Math.round(420 * Ht / Wd); sm.getContext('2d').drawImage(cv, 0, 0, sm.width, sm.height); return sm.toDataURL('image/png'); } catch (er) { return ''; } };
    const finishPad = ex => {   // (not called `extra`: that's do.html's results object, which the line scores go into)
      setMsg(guide ? 'Beautiful tracing!' : 'Nice writing!', 'good'); fb(guide ? 'Beautiful!' : 'Nice writing!', 0.95);
      flagged = null; draw();
      tools.setMode(false); flagged = null; draw();
      const img = snap(); ['lsDone', 'lsClear', 'lsUndo', 'lsMore', 'lsErase', 'lsFixO'].forEach(id => { if ($(id)) $(id).disabled = true; });
      const ln = lineLast ? { lines: { score: lineLast.score, first: lineFirst, tries: lineTries, level: lineLast.level, kept: lineLast.score < L_LINE_NEED } } : {};
      if (lineLast) { L_lineRecord(lineFirst); try { if (typeof extra === 'object' && extra) { (extra.lines = extra.lines || []).push({ s: lineLast.score, f: lineFirst, t: lineTries, l: lineLast.level }); } } catch (e) { } }
      nextUp(1100).then(() => done({ img, redo, more, why, rows: nRows, ...ln, ...ex }));
    };
    $('lsDone').onclick = () => {
      if (!strokes.length) return setMsg(guide ? 'Use your pencil to trace the gray letters.' : 'Write it on the lines with your pencil.', 'try');
      if (guide) {
        const [ink, ig] = make(); ig.lineCap = ig.lineJoin = 'round'; ig.lineWidth = Math.max(12, fs * 0.12);
        strokes.forEach(st => { ig.beginPath(); st.forEach(([px, py], k) => k ? ig.lineTo(px, py) : ig.moveTo(px, py)); if (st.length === 1) ig.lineTo(st[0][0] + 0.1, st[0][1]); ig.stroke(); });
        const inkD = ig.getImageData(0, 0, Wd, Ht).data;
        let all = 0, out = 0; const per = spans.map(() => [0, 0]);
        for (let py = 0; py < Ht; py += 3) { const r = Math.min(nRows - 1, Math.floor(py / rowH)); for (let px = 0; px < Wd; px += 3) {
          const o = (py * Wd + px) * 4 + 3, isInk = inkD[o] > 40;
          if (isInk) { all++; if (nearD[o] < 40) out++; }
          if (coreD[o] > 100) { const s = spans.findIndex(z => z.r === r && px >= z.a && px < z.b); if (s >= 0) { per[s][1]++; if (isInk) per[s][0]++; } }
        } }
        const missed = spans.filter((s, k) => per[k][1] && per[k][0] / per[k][1] < need);
        if (loose) { const n = []; if ((all ? out / all : 1) > 0.4) n.push('a lot of his tracing was off the gray letters'); else if (missed.length) n.push(`${missed.length} letter${missed.length > 1 ? 's were' : ' was'} not traced all the way`); return finishPad({ loose: n }); }
        orange = new Set(missed);
        if ((all ? out / all : 1) > 0.4) { redo++; why.off++; draw(); setMsg('Stay on the gray letters. Tap ↶ Undo or Start over and trace them carefully.', 'try'); fb('Stay on the gray letters.', 0.95); return; }
        if (missed.length) { redo++; why.missed++; draw(); setMsg(`Trace the orange letter${missed.length > 1 ? 's' : ''} too.`, 'try'); fb(`Trace the orange letter${missed.length > 1 ? 's' : ''} too.`, 0.95); return; }
        return finishPad({});
      }
      // free writing: (1) on the lines, (2) all of it, (3) capital or small letters
      const pts = strokes.flat(), rowOf = y => Math.max(0, Math.min(nRows - 1, Math.floor(y / rowH)));
      { // Dec 1: ✍️ on the lines, 70% or try again (loose sheets too; after 2 tries it takes it)
        const lc = L_lineCheck(strokes, geo, rowH, nRows, text); lineLast = lc; if (lineFirst === null) lineFirst = lc.score;
        if (lc.score < L_LINE_NEED && lineTries < 2) {
          lineTries++; redo++; why.lines++; offLines = lc.flagged; draw(); $('lsFixO').hidden = false;
          const w = L_lineWhy(lc.problem, text); setMsg(`${w} Tap ✏️ Fix the orange ones and write them again.`, 'try'); fb(w.replace(/[☁️🌱🟫]/gu, ''), 0.92); return;
        }
        offLines.clear();
      }
      const inBand = ([, y]) => { const g = geo(rowOf(y)), xh = g.base - g.mid; return y >= g.top - xh * 0.45 && y <= g.base + xh * 1.1; };
      offLines = new Set(strokes.filter(st => st.filter(p => !inBand(p)).length > st.length * 0.5));
      const outFrac = pts.filter(p => !inBand(p)).length / pts.length;
      if (loose) {
        const n = []; offLines.clear();
        if (lineLast && lineLast.score < L_LINE_NEED) n.push('his letters were still off the lines after 2 tries');
        let lw = 0; for (let r = 0; r < nRows; r++) { const xs = pts.filter(p => rowOf(p[1]) === r).map(p => p[0]); if (xs.length > 2) lw += Math.max(...xs) - Math.min(...xs); }
        if (lw < Math.min(tw, (Wd - 48) * nRows) * (multi ? 0.35 : 0.45) || pts.length < 40) n.push('it looked shorter than all of it');
        let cf = [];
        if (check && typeof hcCheck === 'function') { const dense = hcDense(strokes), rows = Array.from({ length: nRows }, (_, r) => ({ ...geo(r), pts: dense.filter(p => rowOf(p[1]) === r) })); cf = hcCheck(rows, text); }
        return finishPad({ loose: n, ...(cf.length ? { caseFlags: cf.map(f => `${f.ch} in “${f.word}” (${f.want === 'small' ? 'looked like a capital' : 'looked small'})`) } : {}) });
      }
      offLines.clear();   // Dec 1: the old 25%-off-the-lines check is replaced by the line check above
      let width = 0, n = pts.length;
      for (let r = 0; r < nRows; r++) { const xs = pts.filter(p => rowOf(p[1]) === r).map(p => p[0]); if (xs.length > 2) width += Math.max(...xs) - Math.min(...xs); }
      const want = Math.min(tw, (Wd - 48) * nRows) * (multi ? 0.35 : 0.45);
      if (width < want || n < 40) { redo++; why.short++; draw(); setMsg(label ? `Write ${label}. Keep going!` : `Write all of “${text}”. Keep going!${multi && nRows < maxRows ? ' Tap ➕ Need more space if you run out of room.' : ''}`, 'try'); fb('Write all of it.', 0.95); return; }
      if (check && typeof hcCheck === 'function') {
        const dense = hcDense(strokes), rows = Array.from({ length: nRows }, (_, r) => ({ ...geo(r), pts: dense.filter(p => rowOf(p[1]) === r) }));
        const flags = hcCheck(rows, text), key = flags.map(f => f.ch + f.row + Math.round(f.x0)).join();
        if (flags.length && (caseAsked !== key || caseN < 2)) {   // ask twice (Dec 2: was once); Done a third time means "it's right" (the check can be wrong)
          caseN = caseAsked === key ? caseN + 1 : 1; caseAsked = key; flagged = flags; draw();
          const m = (caseN > 1 ? 'Look again! ' : '') + hcMessage(flags); setMsg(`${m} Fix it with ↶ Undo or 🧽 Eraser.${caseN > 1 ? ' If it really is right, tap Done again.' : ''}`, 'try'); fb(m, 0.95); return;
        }
        if (flags.length) return finishPad({ caseFlags: flags.map(f => `${f.ch} in “${f.word}” (${f.want === 'small' ? 'looked like a capital' : 'looked small'})`) });
      }
      finishPad({});
    };
  });
}
/* Drawing area with colors (for "draw the story"). Renders into #lsPad. Resolves { img } */
function L_drawPad() {
  return new Promise(done => {
    const PAL = [['#1F2937', 'black'], ['#DC2626', 'red'], ['#EA580C', 'orange'], ['#FACC15', 'yellow'], ['#16A34A', 'green'], ['#2563EB', 'blue'], ['#7C3AED', 'purple'], ['#92400E', 'brown'], ['#F9A8D4', 'pink'], ['#FFFFFF', 'eraser']];
    $('lsPad').innerHTML = `<div class="ls-palette" id="lsPal">${PAL.map(([c, n], i) => `<button data-c="${c}" aria-label="${n}" class="${i ? '' : 'on'}" style="background:${c}">${n === 'eraser' ? '🧽' : ''}</button>`).join('')}</div>
      <div class="tracebox"><canvas id="lsCv" data-noflat></canvas></div><div class="message" id="msg"></div>
      <div class="row acts"><button class="btn big" id="lsUndo">↶ Undo</button><button class="btn big" id="lsClear">↺ Start over</button><button class="btn big primary" id="lsDone">Done ✓</button></div>`;
    const cv = $('lsCv'), dpr = window.devicePixelRatio || 1, Wd = Math.min(960, window.innerWidth - 40), Ht = Math.round(Math.max(240, Math.min(520, window.innerHeight - 390, Wd * 0.62)));
    cv.width = Wd * dpr; cv.height = Ht * dpr; cv.style.width = Wd + 'px'; cv.style.height = Ht + 'px';
    const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr); ctx.lineCap = ctx.lineJoin = 'round';
    const clear = () => { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, Wd, Ht); };
    clear();
    let color = PAL[0][0], last = null, penId = null, inked = 0;
    $('lsPal').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; color = b.dataset.c; $('lsPal').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); };
    const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * Wd / r.width, (e.clientY - r.top) * Ht / r.height]; };
    const seg = (a, b) => { ctx.strokeStyle = color; ctx.lineWidth = color === '#FFFFFF' ? 28 : 7; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0] + 0.1, b[1]); ctx.stroke(); if (color !== '#FFFFFF') inked += Math.hypot(b[0] - a[0], b[1] - a[1]) + 1; };
    cv.onpointerdown = e => { e.preventDefault(); if (e.pointerType === 'pen') L_usedPen = true; if ((L_usedPen && e.pointerType === 'touch') || penId !== null) return; penId = e.pointerId; try { cv.setPointerCapture(e.pointerId); } catch (er) { } last = pt(e); seg(last, last); };
    cv.onpointermove = e => { if (e.pointerId !== penId) return; const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : []; (evs.length ? evs : [e]).forEach(ev => { const p = pt(ev); seg(last, p); last = p; }); };
    cv.onpointerup = cv.onpointercancel = e => { if (e.pointerId === penId) penId = null; };
    $('lsClear').onclick = () => { clear(); inked = 0; hist.length = 0; };
    const hist = [];   // ↶ Undo: the picture before each line he drew (last 15)
    cv.addEventListener('pointerdown', e => { if (penId !== null || (L_usedPen && e.pointerType === 'touch')) return; try { hist.push([ctx.getImageData(0, 0, cv.width, cv.height), inked]); if (hist.length > 15) hist.shift(); } catch (er) { } }, true);
    $('lsUndo').onclick = () => { const h = hist.pop(); if (!h) return; ctx.putImageData(h[0], 0, 0); inked = h[1]; };
    $('lsDone').onclick = () => {
      if (inked < 300) return setMsg('Draw a little more of the story first.', 'try');
      let img = ''; try { const sm = document.createElement('canvas'); sm.width = 480; sm.height = Math.round(480 * Ht / Wd); sm.getContext('2d').drawImage(cv, 0, 0, sm.width, sm.height); img = sm.toDataURL('image/jpeg', 0.8); } catch (er) { }
      setMsg('What a great picture!', 'good'); fb('What a great picture!', 0.95); $('lsDone').disabled = true;
      nextUp(1100).then(() => done({ img }));
    };
  });
}
const L_free = () => { items.at(-1).free = true; };
const L_clipKey = (kind, run, i) => `clip:${kind}:${run}:${i}`;
function L_keepClip(kind, run, i, clip) { if (!clip) return []; const k = L_clipKey(kind, run, i); saveClip(k, clip, run); return [k]; }

/* ---------- 10 More or Less ---------- */
LT.tenmore.run = () => {
  const d = SD, more = d.dir !== 'less', D = more ? 10 : -10, word = more ? 'more' : 'less', More = more ? 'More' : 'Less', run = Date.now().toString(36);
  const sticks = async () => {
    const ans = d.blocks + D; let n = d.blocks;
    const draw = (sub, tap) => { app.innerHTML = L_exactTag() + head(sub) + `<div class="ls-blk" id="blk">${L_blocks(n, { unit: 20, tap })}</div><div id="lsBtn"></div><div class="message" id="msg"></div><div id="io"></div>`; };
    await new Promise(r => {
      if (more) {
        draw(`This shows ${d.blocks}. Add a ten stick to make 10 more.`, false);
        $('lsBtn').innerHTML = '<button class="btn big primary" id="addTen">+ Add a ten stick</button>';
        say(`This shows ${d.blocks}. Add a ten stick to make 10 more.`, 0.95);
        $('addTen').onclick = () => { n += 10; $('blk').innerHTML = L_blocks(n, { unit: 20 }); $('lsBtn').innerHTML = ''; fb('One more ten!', 1); r(); };
      } else {
        draw(`This shows ${d.blocks}. Tap a ten stick to take it away.`, true);
        say(`This shows ${d.blocks}. Tap a ten stick to take it away. That makes 10 less.`, 0.95);
        $('blk').onclick = e => { if (!e.target.closest('[data-stick]')) return; n -= 10; $('blk').innerHTML = L_blocks(n, { unit: 20 }); $('blk').onclick = null; fb('One less ten!', 1); r(); };
      }
    });
    setMsg('Count the tens and ones. What number is it now?'); say('What number is it now?', 0.95);
    const r = await L_numpad(ans);
    mark('Ten Sticks', `10 ${word} than ${d.blocks}`, r.ok, r.typed, String(ans), null, { html: `<div style="background:#fff;padding:10px;border-radius:12px;display:inline-block">${L_blocks(d.blocks, { unit: 14 })}</div>`, text: `${d.blocks} in ten sticks and ones. He ${more ? 'added' : 'took away'} a ten.` }, r.attempts);
    if (d.aloud) {
      app.innerHTML = L_exactTag() + head(`Say it out loud: how did you find 10 ${word} than ${d.blocks}?`) + `<div class="ls-ten">${d.blocks}<i>→</i>${ans}</div><div class="message" id="msg"></div><div id="lsSay"></div>`;
      await L_mic(); say(`Now say it out loud. How did you find 10 ${word} than ${d.blocks}?`, 0.95);
      const s = await L_read({ minMs: 1500, label: 'I said it! 🗣️', nudge: 'I’m listening… say how you found it!' }); stopMic();
      mark('Ten Sticks', `Said out loud how he found 10 ${word}`, true, '', '', null, { text: `He explained out loud how to find 10 ${word} than ${d.blocks}.`, clips: L_keepClip('ten', run, 0, s.clip) }, [s.heard ? 'said it (microphone heard him)' : 'tapped “I said it”']); L_free();
    }
    partDone(r.ok ? `${ans}, right the first time!` : `${ans}.`);
  };
  const chart = async () => {
    const target = d.chart + D; let tries = 0; const picks = [];
    app.innerHTML = L_exactTag() + head(`Find the pink number, ${d.chart}. Tap the number that is 10 ${word}.`) + `<div class="ls-chart" id="ch">${Array.from({ length: 100 }, (_, k) => `<button data-n="${k + 1}" class="${k + 1 === d.chart ? 'lit' : ''}">${k + 1}</button>`).join('')}</div><div class="message" id="msg"></div>`;
    say(`Find the pink number, ${d.chart}. Tap the number that is 10 ${word}.`, 0.95);
    await new Promise(r => {
      $('ch').onclick = e => {
        const b = e.target.closest('[data-n]'); if (!b || b.disabled || +b.dataset.n === d.chart) return;
        const n = +b.dataset.n; picks.push(String(n));
        if (n === target) { b.classList.add('right'); $('ch').onclick = null; setMsg(`Yes! 10 ${word} than ${d.chart} is ${target}. It’s right ${more ? 'below' : 'above'} it!`, 'good'); fb(`Yes! ${target}!`, 0.95); nextUp(1600).then(r); return; }
        tries++; b.classList.add('wrong'); b.disabled = true; shakeEl(b);
        if (tries === 1) setMsg(`Not quite. 10 ${word} is in the same column, one row ${more ? 'down' : 'up'}.`, 'try');
        else { setMsg(`Look in the yellow column, right ${more ? 'below' : 'above'} ${d.chart}.`, 'try'); $('ch').querySelectorAll('button').forEach(x => { if ((+x.dataset.n - d.chart) % 10 === 0) x.classList.add('col'); }); }
      };
    });
    mark('100 Chart', `10 ${word} than ${d.chart}`, tries === 0, picks[0], String(target), null, { html: L_chart([d.chart], { cell: 26, fs: 12 }), text: `The 100 chart with ${d.chart} in pink.` }, picks);
    partDone(tries ? `Found ${target} on try ${tries + 1}.` : `Found ${target} right the first time.`);
  };
  const write = async () => {
    await each(d.nums.length, i => new Promise(async done => {
      const n = d.nums[i], ans = n + D; let helped = false;
      app.innerHTML = L_exactTag() + head(`What number is 10 ${word} than ${n}?`) + L_count(i, d.nums.length) + `<div class="ls-ten">${n}<i>→</i>?</div>
        <button class="btn ls-help" id="showChart">🔢 Show me the 100 chart</button><div id="chartBox"></div><div id="io"></div>`;
      say(`What number is 10 ${word} than ${n}?`, 0.95);
      $('showChart').onclick = () => { helped = true; $('showChart').remove(); $('chartBox').innerHTML = `<div class="ls-chart view">${Array.from({ length: 100 }, (_, k) => `<button tabindex="-1" class="${k + 1 === n ? 'lit' : ''}">${k + 1}</button>`).join('')}</div>`; };
      const r = await L_numpad(ans);
      mark(`10 ${More}`, `10 ${word} than ${n}`, r.ok, r.typed, String(ans), null, { text: `What number is 10 ${word} than ${n}?${helped ? ' (He opened the 100 chart to help.)' : ''}` }, r.attempts);
      done();
    }));
    partDone(firstTry(`10 ${More}`) + '.');
  };
  const pattern = async () => {
    const rows = d.rows.map(r => r.join(', ')), good = d.rows.find(r => r.every((x, k) => !k || x - r[k - 1] === D));
    app.innerHTML = L_exactTag() + head(`Which numbers show a pattern of 10 ${word}? Tap it.`) + '<div id="io"></div>';
    say(`Which numbers show a pattern of 10 ${word}? Tap it.`, 0.95);
    const r = await L_choose(rows, good ? good.join(', ') : rows[0], { hint: `Look at the tens. In a 10 ${word} pattern, the tens go ${more ? 'up' : 'down'} by one each time.` });
    mark('Find the Pattern', `Pattern of 10 ${word}`, r.ok, r.typed, good ? good.join(', ') : '', null, { text: `Which numbers show a pattern of 10 ${word}?`, choices: rows }, r.picks);
    partDone(r.ok ? 'Right the first time!' : 'Found it!');
  };
  if (d.dir === 'both') return LT.tenmore.runBoth(run);
  PARTS = [];
  if (d.blocks) PARTS.push({ name: 'Ten Sticks', run: sticks });
  if (d.chart) PARTS.push({ name: '100 Chart', run: chart });
  if (d.nums.length) PARTS.push({ name: `10 ${More}`, run: write });
  if (d.rows.length >= 2) PARTS.push({ name: 'Find the Pattern', run: pattern });
  return { intro: `Find the number that is 10 ${word}!` };
};

/* 10 more AND 10 less (the (C) sheet, Nov 9, 2026): say how you find each one, pick each pattern, then 10 less and 10 more of each number */
LT.tenmore.runBoth = run => {
  const d = SD;
  const sayIt = async () => {
    await L_mic();
    const qs = [['more', 'How do you find 10 more than a number?'], ['less', 'How do you find 10 less than a number?']];
    await each(qs.length, i => new Promise(async done => {
      const [w, q] = qs[i];
      app.innerHTML = L_exactTag() + head('Answer the question out loud.') + L_count(i, qs.length, 'Question') + `<div class="ls-model" style="font-size:clamp(26px,4vw,40px)">${L_esc(q)}</div><div class="message" id="msg"></div><div id="lsSay"></div>`;
      say(q, 0.92);
      const r = await L_read({ minMs: 1800, label: 'I said it! 🗣️', nudge: 'I’m listening… say how you do it!' });
      mark('Say It', q, true, '', '', null, { text: `He answered out loud: ${q}`, clips: L_keepClip('ten', run, i, r.clip) }, [r.heard ? 'said it (microphone heard him)' : 'tapped “I said it”']); L_free();
      setMsg('Great explaining!', 'good'); await wait(500); done();
    }));
    stopMic(); partDone('Both answered out loud!');
  };
  const patterns = async () => {
    const sets = [['more', d.rowsMore, 10], ['less', d.rowsLess, -10]].filter(x => x[1].length >= 2);
    await each(sets.length, i => new Promise(async done => {
      const [w, rows, D] = sets[i], txt = rows.map(r => r.join(', ')), good = rows.find(r => r.every((x, k) => !k || x - r[k - 1] === D));
      app.innerHTML = L_exactTag() + head(`Which numbers show a pattern of 10 ${w}? Tap it.`) + L_count(i, sets.length, 'Question') + '<div id="io"></div>';
      say(`Which numbers show a pattern of 10 ${w}?`, 0.95);
      const r = await L_choose(txt, good ? good.join(', ') : txt[0], { hint: `Look at the tens. In a 10 ${w} pattern, the tens go ${D > 0 ? 'up' : 'down'} by one each time.` });
      mark('Find the Pattern', `Pattern of 10 ${w}`, r.ok, r.typed, good ? good.join(', ') : '', null, { text: `Which numbers show a pattern of 10 ${w}?`, choices: txt }, r.picks); done();
    }));
    partDone(firstTry('Find the Pattern') + '.');
  };
  const both = async () => {
    await each(d.nums.length, i => new Promise(async done => {
      const n = d.nums[i]; let helped = false;
      for (const [w, D] of [['less', -10], ['more', 10]]) {
        const ans = n + D, row = w === 'less' ? `<b class="q">?</b><i>←</i>${n}<i>→</i><span style="opacity:.35">?</span>` : `${n - 10}<i>←</i>${n}<i>→</i><b class="q">?</b>`;
        app.innerHTML = L_exactTag() + head(`What number is 10 ${w} than ${n}?`) + L_count(i, d.nums.length) + `<div class="ls-ten">${row}</div>
          <button class="btn ls-help" id="showChart">🔢 Show me the 100 chart</button><div id="chartBox"></div><div id="io"></div>`;
        say(`What number is 10 ${w} than ${n}?`, 0.95);
        $('showChart').onclick = () => { helped = true; $('showChart').remove(); $('chartBox').innerHTML = `<div class="ls-chart view">${Array.from({ length: 100 }, (_, k) => `<button tabindex="-1" class="${k + 1 === n ? 'lit' : ''}">${k + 1}</button>`).join('')}</div>`; };
        const r = await L_numpad(ans);
        mark('10 More and 10 Less', `10 ${w} than ${n}`, r.ok, r.typed, String(ans), null, { text: `What number is 10 ${w} than ${n}?${helped ? ' (He opened the 100 chart to help.)' : ''}` }, r.attempts);
      }
      done();
    }));
    partDone(firstTry('10 More and 10 Less') + '.');
  };
  PARTS = [];
  if (d.aloud) PARTS.push({ name: 'Say It', run: sayIt });
  if (d.rowsMore.length >= 2 || d.rowsLess.length >= 2) PARTS.push({ name: 'Find the Pattern', run: patterns });
  if (d.nums.length) PARTS.push({ name: '10 More and 10 Less', run: both });
  return { intro: 'Find 10 more and 10 less!' };
};

/* ---------- Sound Investigator ---------- */
LT.sound.run = () => {
  const d = SD, cols = d.cols, n = Math.max(...cols.map(c => c.words.length));
  const grid = (now, did, small) => `<div class="ls-grid${small ? ' small' : ''}">${cols.map((c, ci) => `<div class="c"><b style="background:${L_COL[ci % 8]}">${L_esc(c.label)}</b>${Array.from({ length: n }, (_, k) => { const key = ci + ':' + k, w = c.words[k]; return `<span class="${now === key ? 'now' : did && did.has(key) ? 'did' : ''}">${w ? L_esc(w) : ''}</span>`; }).join('')}</div>`).join('')}</div>`;
  const reading = (order, part, sub) => async () => {
    await L_mic(); const did = new Set(), helped = [];
    await each(order.length, i => new Promise(async done => {
      const [ci, k] = order[i], w = cols[ci].words[k];
      app.innerHTML = L_exactTag() + head(sub) + L_count(i, order.length, 'Word') + `<div class="big-word">${L_esc(w)}</div><div class="message" id="msg">${mic ? 'Read it out loud!' : 'Read it out loud, then tap the button.'}</div><div id="lsSay"></div>
        <button class="btn ls-help" id="helpW">${SPK}Help: what’s this word?</button>${grid(ci + ':' + k, did, true)}`;
      $('helpW').onclick = () => { listenToken++; if (!helped.includes(w)) helped.push(w); playWord(w); };
      const r = await L_read({ minMs: 500 });
      did.add(ci + ':' + k); setMsg(r.heard ? 'I heard you!' : 'Great!', 'good'); await wait(350); done();
    }));
    stopMic();
    mark(part, sub, helped.length === 0, '', '', null, { text: `He read ${order.length} words out loud.${helped.length ? ` He asked for help with: ${helped.join(', ')}.` : ''}` }, helped.length ? helped.map(w => 'help: ' + w) : ['read them all']); L_free();
    partDone(helped.length ? `Read every word (help with ${helped.length}).` : 'Read every word all by himself!');
  };
  const down = [], across = [];
  cols.forEach((c, ci) => c.words.forEach((w, k) => down.push([ci, k])));
  for (let k = 0; k < n; k++) cols.forEach((c, ci) => { if (c.words[k]) across.push([ci, k]); });
  PARTS = [{ name: 'Read Down', run: reading(down, 'Read Down', 'Read each word out loud, going down each column.') }];
  if (d.across) PARTS.push({ name: 'Read Across', run: reading(across, 'Read Across', 'Now read each word again, going across each row.') });
  // Questions. "Where do you see ay in words?" comes in two steps (Nov 9, 2026: the ay column was in the middle of the grid, so he
  // answered "middle"): first find the ay column, then look at just its words with ay lit up, and say where ay is IN THE WORD.
  const norm = t => String(t || '').toLowerCase().replace(/[–—-]/g, '_').trim();
  const where = q => { const m = q.q.match(/where do you see\s+(\S+)\s+in/i); if (!m) return null; const ci = cols.findIndex(c => norm(c.label) === norm(m[1])); return ci < 0 || /_/.test(norm(m[1])) ? null : { ci, team: norm(m[1]) }; };
  const inWord = c => /^(middle|end|beginning|start)$/i.test(c) ? (/end/i.test(c) ? 'at the end of the word' : `${/beg|start/i.test(c) ? 'at the' : 'in the'} ${c.toLowerCase()} of the word`) : c;
  const lit = (w, team) => { const k = w.toLowerCase().lastIndexOf(team); return k < 0 ? L_esc(w) : L_esc(w.slice(0, k)) + `<mark class="ls-team">${L_esc(w.slice(k, k + team.length))}</mark>` + L_esc(w.slice(k + team.length)); };
  if (d.questions.length) PARTS.push({ name: 'Questions', run: async () => {
    const steps = d.questions.flatMap((q, qi) => { const wq = where(q); return wq ? [{ q, qi, wq, col: true }, { q, qi, wq }] : [{ q, qi }]; });
    await each(steps.length, i => new Promise(async done => {
      const { q, qi, wq, col } = steps[i], cnt = L_count(qi, d.questions.length, 'Question');
      if (wq && col) {
        const lab = cols[wq.ci].label, sq = () => say(`Find the ${wq.team.split('').join(' ')} column. Tap its name.`, 0.9);
        app.innerHTML = head(`First, find the <b>${L_esc(lab)}</b> column. Tap its name.`) + cnt + `<button class="btn" id="hearQ">${SPK}Hear it</button>` + grid(null, null, true) + '<div id="io"></div>';
        $('hearQ').onclick = sq; sq();
        const r = await L_choose(cols.map(c => c.label), lab, { row: true, hint: 'Look at the colored names at the top of each column.' });
        mark('Questions', `Find the ${lab} column`, r.ok, r.typed, lab, null, { text: `Find the ${lab} column.`, choices: cols.map(c => c.label) }, r.picks); return done();
      }
      if (wq) {
        const team = wq.team, words = cols[wq.ci].words, disp = q.choices.map(inWord), qq = `Look at the ${team} in each word. Where is ${team}: ${disp.join(', or ')}?`;
        const sq = () => say(`Look at the ${team.split('').join(' ')} in each word. Is it ${disp.join(', or ')}?`, 0.9);
        app.innerHTML = head(L_esc(qq)) + cnt + `<button class="btn" id="hearQ">${SPK}Hear the question</button><div class="ls-teamwords">${words.map(w => `<span>${lit(w, team)}</span>`).join('')}</div><div id="io"></div>`;
        $('hearQ').onclick = sq; sq();
        const r = await L_choose(disp, inWord(q.answer), { row: true, hint: `Look where the yellow ${team} is inside each word. Is it at the very end?` });
        const back = v => q.choices[disp.indexOf(v)] || v;
        mark('Questions', q.q, r.ok, back(r.typed), q.answer, null, { text: qq, choices: q.choices }, r.picks.map(back)); return done();
      }
      app.innerHTML = head(L_esc(q.q)) + cnt + `<button class="btn" id="hearQ">${SPK}Hear the question</button>` + grid(null, null, true) + '<div id="io"></div>';
      const sq = () => say(q.q + ' ' + q.choices.join(', or '), 0.9); $('hearQ').onclick = sq; sq();
      const r = await L_choose(q.choices, q.answer, { row: q.choices.length <= 3 });
      mark('Questions', q.q, r.ok, r.typed, q.answer, null, { text: q.q, choices: q.choices }, r.picks); done();
    }));
    partDone(firstTry('Questions') + '.');
  } });
  if (d.sort && cols.length >= 2) PARTS.push({ name: 'Sort the Words', run: async () => {
    const pool = L_shuf(cols.flatMap((c, ci) => c.words.map(w => [w, ci]))).slice(0, 12);
    await each(pool.length, i => new Promise(async done => {
      const [w, ci] = pool[i];
      app.innerHTML = L_exactTag() + head('Which spelling does this word use? Tap its box.') + L_count(i, pool.length, 'Word') + `<div class="big-word">${L_esc(w)}</div><button class="btn" id="hearW">${SPK}Hear it</button><div id="io"></div>`;
      $('hearW').onclick = () => playWord(w); playWord(w);
      const r = await L_choose(cols.map(c => c.label), cols[ci].label, { row: true, hint: 'Look at the letters that make the sound. Try again.' });
      mark('Sort the Words', w, r.ok, r.typed, cols[ci].label, null, { text: `Which spelling does “${w}” use?`, choices: cols.map(c => c.label) }, r.picks); done();
    }));
    partDone(firstTry('Sort the Words') + '.');
  } });
  return { intro: `Read the words like an investigator!` };
};

/* ---------- Story Time ---------- */
LT.story.run = () => {
  const d = SD, pat = L_pattern(d.pattern), run = Date.now().toString(36);
  const sents = (d.text.match(/[^.!?]+[.!?]+["”’']*\s*|[^.!?]+$/g) || [d.text]).map(s => s.trim()).filter(Boolean);
  let wi = 0; const words = []; // {t, s}
  const html = sents.map((s, si) => `<span class="s" data-s="${si}">${s.split(/\s+/).map(t => { words.push({ t, s: si }); return `<span class="w" data-w="${wi++}">${L_esc(t)}</span>`; }).join(' ')}</span>`).join(' ');
  const story = () => `<div class="ls-story" id="story"><div style="font:700 26px Fredoka,sans-serif;text-align:center;color:#1E3A5F;margin-bottom:6px">${L_esc(d.heading)}</div>${html}</div>`;
  const read = async () => {
    await L_mic(); const helped = [];
    await each(sents.length, i => new Promise(async done => {
      app.innerHTML = L_exactTag() + head('Read the story out loud, one sentence at a time. Tap a word if you need help.') + L_count(i, sents.length, 'Sentence') + `<div class="message" id="msg">${mic ? 'Read the yellow sentence out loud!' : 'Read the yellow sentence out loud, then tap the button.'}</div><div id="lsSay"></div>` + story();
      app.querySelectorAll('.s').forEach(s => { const k = +s.dataset.s; s.classList.toggle('now', k === i); s.classList.toggle('done', k < i); });
      const cur = app.querySelector('.s.now'); if (cur) cur.scrollIntoView({ block: 'center', behavior: 'smooth' });
      $('story').onclick = e => { const w = e.target.closest('[data-w]'); if (!w) return; const t = L_letters(w.textContent); if (!t) return; listenToken++; if (!helped.includes(t)) helped.push(t); playWord(t); };
      const nW = sents[i].split(/\s+/).length;
      const r = await L_read({ minMs: Math.min(6000, nW * 380) });
      mark('Read the Story', `Sentence ${i + 1}`, true, '', '', null, { text: sents[i], clips: L_keepClip('story', run, i, r.clip) }, [r.heard ? 'read it out loud (microphone heard him)' : 'tapped “I read it”']); L_free();
      setMsg('Great reading!', 'good'); await wait(400); done();
    }));
    stopMic();
    extra.storyHelp = helped;
    partDone(helped.length ? `Read the whole story (tapped for help: ${helped.join(', ')}).` : 'Read the whole story!');
  };
  const find = async () => {
    const targets = [...new Set(words.filter(w => pat.test(w.t)).map(w => L_letters(w.t)))], found = new Set(), wrong = new Set(); let dones = 0, streak = 0, slows = 0, lockedTil = 0;
    // Nov 18, 2026 (Dylan: "he's rushing and picking random words… a lot of these words don't even have e's in them"):
    // for silent e patterns a wrong tap says why (no e at all / e not at the end / heart word), and 2 wrong taps in a row lock the story for 5 s
    const silentPat = /_e$|^silent e$/.test(pat.label);
    const whyNot = t => { if (!silentPat) return `“${t}” doesn’t have ${pat.label}. Look again.`;
      const x = L_silentE(t);
      return !/e/.test(t) ? `“${t}” doesn’t even have an e! A silent e word ends in e.`
        : !x.end ? `The e in “${t}” isn’t at the end. A silent e word ends in e.`
        : x.heart ? `“${t}” ends in e, but the ${x.v} doesn’t say its name. It’s a heart word.`
        : !x.vce ? `“${t}” ends in e, but it doesn’t have a vowel, one letter, then e.`
        : `“${t}” doesn’t have ${pat.label}. Look again.`; };
    const sayWhy = m => m.replace(/[“”]/g, '').replace(/the ([aeiou]) doesn’t/, (q, v) => `the ${letterName(v)} doesn't`);
    app.innerHTML = L_exactTag() + head(`Find every word with <b>${L_esc(pat.label)}</b>. Tap them!`) + `<div class="count" id="fc"></div><div class="message" id="msg"></div>` + story() + `<button class="btn big primary" id="allFound">I found them all ✓</button>`;
    say(`Find every word with ${pat.spoken} and tap it.`, 0.95);
    const upd = () => { $('fc').textContent = `Found ${found.size} of ${targets.length}`; };
    upd();
    await new Promise(res => {
      $('story').onclick = e => {
        const el = e.target.closest('[data-w]'); if (!el) return; const t = L_letters(el.textContent); if (!t || found.has(t)) return;
        if (Date.now() < lockedTil) return;
        if (targets.includes(t)) { streak = 0; found.add(t); app.querySelectorAll('[data-w]').forEach(x => { if (L_letters(x.textContent) === t) x.classList.add('found'); }); setMsg(`Yes! “${t}” has ${pat.label}.`, 'good'); upd(); if (found.size === targets.length) { $('allFound').hidden = true; nextUp(1300).then(res); } }
        else {
          if (!wrong.has(t)) wrong.add(t); el.classList.add('no'); shakeEl(el); setTimeout(() => el.classList.remove('no'), 900);
          const m = whyNot(t); setMsg(m, 'try'); streak++;
          if (streak >= 2) {
            streak = 0; slows++; lockedTil = Date.now() + 5000; $('story').style.opacity = '.45';
            const slow = 'Slow down 🐢. Read each word before you tap.';
            fb(sayWhy(m) + ' ' + (silentPat ? 'Slow down. Read each word. A silent e word ends in e.' : 'Slow down. Read each word carefully.'), 0.9);
            let left = 5; const tick = () => { if (left <= 0) { $('story').style.opacity = ''; setMsg('OK, try again. Read before you tap.', 'try'); return; } setMsg(`${m} ${silentPat ? slow : 'Slow down 🐢. Read each word carefully.'} (${left})`, 'try'); left--; setTimeout(tick, 1000); }; tick();
          } else fb(sayWhy(m), 0.9);
        }
      };
      $('allFound').onclick = () => {
        if (Date.now() < lockedTil) return;
        if (found.size === targets.length) return res();
        dones++;
        if (dones === 1) { setMsg(`There ${targets.length - found.size === 1 ? 'is 1 more' : `are ${targets.length - found.size} more`}. Keep looking!`, 'try'); fb('Keep looking!', 1); return; }
        app.querySelectorAll('[data-w]').forEach(x => { const t = L_letters(x.textContent); if (targets.includes(t) && !found.has(t)) x.classList.add('miss'); });
        setMsg('Here are the ones you missed, in orange.', 'try'); $('allFound').textContent = 'Next →'; $('allFound').onclick = res;
      };
    });
    targets.forEach(t => mark('Find the Words', t, found.has(t), found.has(t) ? t : '', t, null, { text: `A word with ${pat.label} in the story.` }, found.has(t) ? [t] : ['missed']));
    wrong.forEach(t => mark('Find the Words', `${t} (no ${pat.label})`, false, t, `not ${pat.label}`, null, { text: `He tapped “${t}”: ${whyNot(t).replace(/ Look again\.$/, '')}` }, [t]));
    if (slows) { mark('Find the Words', 'Slow down', true, '', '', null, { text: `He tapped 2 wrong words in a row ${slows} time${slows > 1 ? 's' : ''}, so the story paused for 5 seconds to slow him down.` }, [`slowed down ${slows}×`]); L_free(); }
    partDone(`Found ${found.size} of ${targets.length}${wrong.size ? `, ${wrong.size} wrong tap${wrong.size > 1 ? 's' : ''}` : ''}${slows ? ` (slowed down ${slows}×)` : ''}.`);
  };
  const drawIt = async () => {
    app.innerHTML = L_exactTag() + head(`Draw the story “${L_esc(d.heading)}”.`) + '<div id="lsPad"></div>';
    say('Draw a picture of the story.', 0.95);
    const r = await L_drawPad();
    mark('Draw the Story', d.heading, true, '', '', null, { img: r.img, text: `His drawing of “${d.heading}”.` }, []); L_free();
    partDone('What a picture!');
  };
  PARTS = [{ name: 'Read the Story', run: read }];
  if (pat && words.some(w => pat.test(w.t))) PARTS.push({ name: 'Find the Words', run: find });
  if (d.draw) PARTS.push({ name: 'Draw the Story', run: drawIt });
  if (d.questions.length) PARTS.push({ name: 'Questions', run: async () => { L_ask.extra = () => story(); await L_ask(d.questions)(); L_ask.extra = null; } });
  return { intro: `${d.label ? d.label + ' · ' : ''}${d.heading}: read it, find the words, and draw it!` };
};

/* ---------- Word Chains (home practice) ---------- */
function L_change(a, b) {
  if (a.length === b.length) { const idx = [...a].map((c, i) => c !== b[i] ? i : -1).filter(i => i >= 0); if (idx.length === 1) { const i = idx[0]; return { text: `Change the ${a[i]} to ${b[i]}.`, speak: `Change the ${letterName(a[i])} to ${letterName(b[i])}.`, at: [i] }; } }
  if (b.startsWith(a)) { const x = b.slice(a.length); return { text: `Add ${x} at the end.`, speak: `Add ${[...x].map(letterName).join(' ')} at the end.`, at: [...x].map((_, k) => a.length + k) }; }
  if (b.endsWith(a)) { const x = b.slice(0, b.length - a.length); return { text: `Add ${x} at the start.`, speak: `Add ${[...x].map(letterName).join(' ')} at the start.`, at: [...x].map((_, k) => k) }; }
  for (let i = 0; i < b.length; i++) if (b.slice(0, i) + b.slice(i + 1) === a) return { text: `Add ${b[i]}.`, speak: `Add ${letterName(b[i])}.`, at: [i] };
  for (let i = 0; i < a.length; i++) if (a.slice(0, i) + a.slice(i + 1) === b) return { text: `Take away the ${a[i]}.`, speak: `Take away the ${letterName(a[i])}.`, at: [] };
  return { text: `Change ${a} to ${b}.`, speak: `Change ${a} to ${b}.`, at: [...b].map((c, i) => c !== a[i] ? i : -1).filter(i => i >= 0) };
}
/* Letters that can make the same sound (Word Chains help, Nov 9, 2026: "lake to cake… but there is already a k").
   [letter, also, sound name] */
const L_SAME = [['c', 'k', 'the /k/ sound'], ['k', 'c', 'the /k/ sound'], ['ck', 'k', 'the /k/ sound'], ['s', 'c', 'the /s/ sound'], ['c', 's', 'the /s/ sound'], ['j', 'g', 'the /j/ sound'], ['g', 'j', 'the /j/ sound'], ['f', 'ph', 'the /f/ sound'], ['z', 's', 'the /z/ sound'], ['s', 'z', 'the /z/ sound']];
const L_sameAs = (want, got) => L_SAME.find(([a, b]) => a === want && b === got);
// the sound a letter makes at position i of word (c and g are soft before e, i, y), and the other letters for that sound
function L_alike(word, i) {
  const ch = word[i], soft = /[eiy]/.test(word[i + 1] || '');
  const sound = ch === 'c' ? (soft ? 'the /s/ sound' : 'the /k/ sound') : ch === 'g' ? (soft ? 'the /j/ sound' : '') : ch === 's' ? 'the /s/ sound' : (L_SAME.find(x => x[0] === ch) || [])[2] || '';
  return { sound, alts: sound ? L_SAME.filter(([a, , snd]) => a === ch && snd === sound).map(x => x[1]) : [] };
}
// he typed a word that sounds right but uses a sound-alike letter (kake for cake): say so
function L_soundAlike(typed, answer) {
  const t = String(typed).toLowerCase().trim(), a = answer.toLowerCase();
  if (t.length !== a.length) return null;
  const diff = [...a].map((c, i) => c !== t[i] ? i : -1).filter(i => i >= 0);
  if (!diff.length || diff.length > 1) return null;
  const al = L_alike(a, diff[0]); if (!al.alts.includes(t[diff[0]])) return null;
  return { want: a[diff[0]], got: t[diff[0]], sound: al.sound };
}
const L_tiles = (w, at = []) => `<div class="ls-tiles">${[...w].map((c, i) => `<span class="t${at.includes(i) ? ' ch' : ''}">${L_esc(c)}</span>`).join('')}</div>`;
/* Word Chains "🆘 Help me" (Nov 9, 2026): 1) hear both words slowly and pick which sound changed (first / middle / last),
   2) pick the letter for the new sound out of 3 (a sound-alike letter gets "that makes the sound too, but…"), 3) the letter to change lights up.
   Uses #chHelp, #chBox, #prevT. Returns { used() } = the help steps he opened, for Parent Review. */
function L_chainHelp(prev, w) {
  const c = L_change(prev, w), used = []; let step = 0;
  const same = prev.length === w.length && c.at.length === 1, i = same ? c.at[0] : -1;
  const place = i === 0 ? 'first' : i === prev.length - 1 ? 'last' : 'middle';
  const btn = $('chHelp'), box = $('chBox');
  if (!btn || !box) return { used: () => used };
  if (!same) { btn.onclick = () => { used.push('showed the change'); box.innerHTML = `<div class="message try">${L_esc(c.text)}</div>`; say(c.speak, 0.9); }; return { used: () => used }; }
  const light = () => { const t = $('prevT'); if (t) t.innerHTML = L_tiles(prev, [i]); };
  btn.onclick = () => {
    step++;
    if (step === 1) {
      used.push('which sound changed');
      box.innerHTML = `<div class="ls-help-box"><b>Say both words slowly. Which sound is different?</b><div class="ls-choices row2" id="chPl">${['first', 'middle', 'last'].map(p => `<button data-p="${p}">${p} sound</button>`).join('')}</div><button class="btn" id="chAgain">${SPK}Hear both again</button></div>`;
      const both = () => say(`${prev}. ${w}. Which sound is different?`, 0.7); $('chAgain').onclick = both; both();
      $('chPl').onclick = e => { const b = e.target.closest('[data-p]'); if (!b || b.disabled) return;
        if (b.dataset.p === place) { b.classList.add('right'); $('chPl').querySelectorAll('button').forEach(x => x.disabled = true); light(); fb(`Yes! The ${place} sound changes.`, 0.95); btn.textContent = '🆘 More help'; }
        else { b.classList.add('wrong'); b.disabled = true; fb('Listen again.', 0.95); both(); } };
    } else if (step === 2) {
      used.push('which letter');
      light();
      const want = w[i], al = L_alike(w, i), alike = al.alts.filter(x => x.length === 1);
      const pool = [want, ...alike, ...'bdmnprt'.split('').filter(x => x !== want && x !== prev[i] && !alike.includes(x))].slice(0, 3);
      const opts = L_shuf(pool);
      box.innerHTML = `<div class="ls-help-box"><b>Which letter makes the new ${place} sound in “${L_esc(w)}”?</b><div class="ls-choices row2" id="chLt">${opts.map(x => `<button data-l="${x}">${x}</button>`).join('')}</div><div class="message" id="chMsg"></div></div>`;
      say(`Which letter makes the new ${place} sound in ${w}?`, 0.9);
      $('chLt').onclick = e => { const b = e.target.closest('[data-l]'); if (!b || b.disabled) return; const l = b.dataset.l, m = alike.includes(l) ? [want, l, al.sound] : null;
        say(l, 1);
        if (l === want) { b.classList.add('right'); $('chLt').querySelectorAll('button').forEach(x => x.disabled = true); const tip = alike.length ? ` ${al.sound[0].toUpperCase() + al.sound.slice(1)} can be spelled ${[want, ...alike].join(' or ')}. In ${w}, it’s ${want}.` : ''; $('chMsg').className = 'message good'; $('chMsg').textContent = `Yes! Change the ${prev[i]} to ${want}.${tip}`; fb(`Yes! Change the ${letterName(prev[i])} to ${letterName(want)}.`, 0.9); btn.textContent = '🆘 Show me'; }
        else if (m) { b.classList.add('wrong'); b.disabled = true; $('chMsg').className = 'message try'; $('chMsg').textContent = `${l} makes that sound too! But ${w} is spelled with ${want}. ${m[2][0].toUpperCase() + m[2].slice(1)} can be spelled ${want} or ${l}.`; fb(`${l} makes that sound too! But ${w} is spelled with ${letterName(want)}.`, 0.9); }
        else { b.classList.add('wrong'); b.disabled = true; $('chMsg').className = 'message try'; $('chMsg').textContent = 'Say the sound and listen. Try another letter.'; } };
    } else {
      used.push('showed the letter');
      light(); box.innerHTML = `<div class="message try">Change the <b>${L_esc(prev[i])}</b> to <b>${L_esc(w[i])}</b>.</div>`; say(`Change the ${letterName(prev[i])} to ${letterName(w[i])}.`, 0.9); btn.disabled = true;
    }
  };
  return { used: () => used };
}
LT.chains.run = () => {
  const d = SD, pat = L_pattern(d.concept), run = Date.now().toString(36);
  const sample = async () => {
    await L_mic(); const helped = [];
    await each(d.words.length, i => new Promise(async done => {
      const w = d.words[i];
      app.innerHTML = L_exactTag() + head(`New spelling: <b>${L_esc(d.concept)}</b>. Read each word out loud.`) + L_count(i, d.words.length, 'Word') + `<div class="big-word">${L_hlWord(w, pat)}</div><div class="message" id="msg"></div><div id="lsSay"></div><button class="btn ls-help" id="helpW">${SPK}Help: what’s this word?</button>`;
      $('helpW').onclick = () => { listenToken++; if (!helped.includes(w)) helped.push(w); playWord(w); };
      await L_read({ minMs: 500 }); setMsg('Great!', 'good'); await wait(350); done();
    }));
    stopMic();
    mark('Read the Words', d.words.join(', '), !helped.length, '', '', null, { text: `He read the new ${d.concept} words out loud.${helped.length ? ` Help with: ${helped.join(', ')}.` : ''}` }, helped.length ? helped.map(w => 'help: ' + w) : ['read them all']); L_free();
    partDone(helped.length ? `Read them all (help with ${helped.length}).` : 'Read them all by himself!');
  };
  // Nov 18, 2026: several heart words (UFLI Lesson 57's review words who, by, my), one after another. Old assignments have just d.heart.
  const hearts = (d.hearts || (d.heart.length ? [d.heart] : [])).map(h => ({ parts: h, w: h.map(p => p.t).join('') })).filter(h => h.w), word = hearts.map(h => h.w).join(', ');
  const heartTiles = h => `<div class="ls-tiles" style="margin-top:34px">${h.parts.map(p => `<span class="t">${L_esc(p.t)}${p.heart ? `<i class="hrt">${L_HEART(30)}</i>` : ''}</span>`).join('')}</div>`;
  const heartW = async () => {
    const n = hearts.length, ok = [];
    await each(n, i => new Promise(async done => {
      const h = hearts[i], w = h.w;
      app.innerHTML = L_exactTag() + head(`A heart word: <b>${L_esc(w)}</b>. The parts with a ♥ you learn by heart.`) + (n > 1 ? L_count(i, n, 'Heart word') : '') + heartTiles(h) + `<button class="btn" id="hearW">${SPK}Hear it</button><button class="btn big primary" id="cover">I know it: cover it 🙈</button>`;
      $('hearW').onclick = () => playWord(w); await playWord(w);
      await new Promise(r => { $('cover').onclick = r; });
      app.innerHTML = L_exactTag() + head('Spell the heart word from memory. No peeking!') + (n > 1 ? L_count(i, n, 'Heart word') : '') + `<div class="hidden-word">The word is covered</div><button class="btn" id="hearW">${SPK}Hear it</button><div id="io"></div>`;
      $('hearW').onclick = () => playWord(w); playWord(w);
      const r = await freeType({ answer: w.toLowerCase() }); ok.push(r.ok);
      mark('Heart Word', w, r.ok, r.typed, w, w, { text: 'He heard the heart word and spelled it from memory.' }, r.attempts);
      done();
    }));
    partDone(n > 1 ? firstTry('Heart Word') + '.' : ok[0] ? 'Spelled right the first time!' : 'Spelled it!');
  };
  const chainsP = async () => {
    const steps = []; d.chains.forEach((ch, ci) => ch.forEach((w, k) => steps.push({ ci, k, w, prev: k ? ch[k - 1] : null, ch })));
    await each(steps.length, i => new Promise(async done => {
      const s = steps[i], label = `Chain ${s.ci + 1}: ${s.ch.join(' → ')}`;
      if (s.k === 0 || s.k % 2 === 0) {   // spelling
        const sub = s.k === 0 ? `Make the word you hear.` : `Change ${L_esc(s.prev)} to the word you hear.`;
        app.innerHTML = L_exactTag() + head(sub) + `<div class="count">${L_esc(label.split(':')[0])} · step ${s.k + 1} of ${s.ch.length}</div>` + (s.prev ? `<div id="prevT">${L_tiles(s.prev)}</div>` : '') + `<div class="row" style="justify-content:center"><button class="btn" id="hearW">${SPK}Hear the word</button>${s.prev ? '<button class="btn" id="chHelp">🆘 Help me</button>' : ''}</div><div id="chBox"></div><div id="io"></div>`;
        const sp = () => (typeof lockKeysFor === 'function' ? lockKeysFor : x => x)(say(s.k === 0 ? `Make the word ${s.w}.` : `Change ${s.prev} to ${s.w}.`, 0.85)); $('hearW').onclick = sp; sp();
        const helps = s.prev ? L_chainHelp(s.prev, s.w) : null;
        const hint = t => { const m = L_soundAlike(t, s.w); return m ? `Good listening, ${t} sounds right! But ${s.w} is spelled with ${m.want}, not ${m.got}. ${m.sound[0].toUpperCase() + m.sound.slice(1)} can be spelled ${m.want} or ${m.got}.` : 'Not quite. Say it slowly and listen for each sound.'; };
        const r = await freeType({ answer: s.w, hint });
        const used = helps ? helps.used() : [];
        mark('Word Chains', `Spell “${s.w}”${s.prev ? ` (from ${s.prev})` : ''}`, r.ok && !used.length, r.typed, s.w, s.w, { text: (s.k === 0 ? `He heard “${s.w}” and spelled it.` : `He saw “${s.prev}”, heard “${s.w}”, and spelled it.`) + (used.length ? ` Help he used: ${used.join('; ')}.` : '') }, r.attempts);
      } else {   // reading
        const c = L_change(s.prev, s.w), same = [...new Set([...s.ch, ...d.chains.flat()])].filter(x => x !== s.w && x !== s.prev && Math.abs(x.length - s.w.length) <= 1), others = [s.prev, ...L_shuf(same)].slice(0, 2);
        const choices = L_shuf([s.w, ...others]);
        app.innerHTML = L_exactTag() + head(`${L_esc(c.text)} What word is this?`) + `<div class="count">${L_esc(label.split(':')[0])} · step ${s.k + 1} of ${s.ch.length}</div><div style="opacity:.55">${L_tiles(s.prev)}</div><div style="font-size:30px">⬇</div>${L_tiles(s.w, c.at)}<div id="io"></div>`;
        say(`${c.speak} What word is this?`, 0.9);
        const r = await L_choose(choices, s.w, { row: true, hint: 'Look at each letter and sound it out.' });
        mark('Word Chains', `Read “${s.w}” (${c.text})`, r.ok, r.typed, s.w, null, { text: `${c.text} What word is this?`, html: `<div style="font:700 40px Andika,sans-serif;background:#fff;color:#1F2937;border-radius:12px;padding:4px 16px;display:inline-block">${L_esc(s.w)}</div>`, choices }, r.picks);
      }
      done();
    }));
    partDone(firstTry('Word Chains') + '.');
  };
  const sentP = async () => {
    await L_mic();
    await each(d.sentences.length, i => new Promise(async done => {
      const sent = d.sentences[i], toks = sent.split(/\s+/);
      const targets = pat ? [...new Set(toks.filter(t => pat.test(t)).map(L_letters))] : [];
      app.innerHTML = L_exactTag() + head('Read the sentence out loud.') + L_count(i, d.sentences.length, 'Sentence') + `<div class="ls-story" id="story" style="text-align:center">${toks.map((t, k) => `<span class="w" data-w="${k}">${L_esc(t)}</span>`).join(' ')}</div><div class="message" id="msg"></div><div id="lsSay"></div>`;
      const r = await L_read({ minMs: Math.min(5000, toks.length * 380) });
      const clips = L_keepClip('chain', run, i, r.clip);
      if (!targets.length) { mark('Sentences', sent, true, '', '', null, { text: sent, clips }, ['read it']); L_free(); return done(); }
      $('lsSay').innerHTML = ''; setMsg(`Now tap the word${targets.length > 1 ? 's' : ''} with ${pat.label}.`); say(`Now tap the word${targets.length > 1 ? 's' : ''} with ${pat.spoken}.`, 0.95);
      const found = new Set(), picks = []; let wrongs = 0;
      await new Promise(res => {
        $('story').onclick = e => {
          const el = e.target.closest('[data-w]'); if (!el) return; const t = L_letters(el.textContent); if (!t || found.has(t)) return; picks.push(t);
          if (targets.includes(t)) { found.add(t); el.classList.add('found'); if (found.size === targets.length) { setMsg('Yes! You found them!', 'good'); fb('Yes!', 1); nextUp(1200).then(res); } else setMsg('Yes! Is there another one?', 'good'); }
          else { wrongs++; el.classList.add('no'); shakeEl(el); setTimeout(() => el.classList.remove('no'), 900); setMsg(`“${t}” doesn’t have ${pat.label}. Look again.`, 'try'); }
        };
      });
      mark('Sentences', sent, wrongs === 0, picks.join(', '), targets.join(', '), null, { text: `He read “${sent}” out loud, then tapped the ${pat.label} word${targets.length > 1 ? 's' : ''}.`, clips }, picks);
      done();
    }));
    stopMic();
    partDone('Sentences done!');
  };
  PARTS = [];
  if (d.words.length) PARTS.push({ name: 'Read the Words', run: sample });
  if (word) PARTS.push({ name: 'Heart Word', run: heartW });
  if (d.chains.length) PARTS.push({ name: 'Word Chains', run: chainsP });
  if (d.sentences.length) PARTS.push({ name: 'Sentences', run: sentP });
  return { intro: `${d.lesson ? d.lesson + ': ' : ''}new words, ${hearts.length > 1 ? `heart words (${word})` : hearts.length ? 'a heart word, ' : ''}${hearts.length > 1 ? ', ' : ''}word chains and sentences.` };
};

/* ---------- Heart Word ---------- */
LT.heart.run = () => {
  const d = SD, w = d.word, parts = d.parts, run = Date.now().toString(36);
  const big = () => `<div class="ls-tiles" style="margin-top:36px">${parts.map(p => `<span class="t">${L_esc(p.t)}${p.heart ? `<i class="hrt">${L_HEART(32)}</i>` : ''}</span>`).join('')}</div>`;
  const mapP = async () => {
    app.innerHTML = L_exactTag() + head(`This is a heart word: <b>${L_esc(w)}</b>. The ♥ part you learn by heart.`) + big() + `<button class="btn" id="hearW">${SPK}Hear it</button><button class="btn big primary" id="go2">Map the word →</button>`;
    $('hearW').onclick = () => playWord(w); await playWord(w);
    await new Promise(r => { $('go2').onclick = r; });
    const L = [...w], ends = []; let acc = 0; parts.forEach((p, i) => { acc += p.t.length; if (i < parts.length - 1) ends.push(acc); });
    let on = new Set(), tries = 0; const picks = [];
    app.innerHTML = L_exactTag() + head(`Map the word: tap between the letters to split it into ${parts.length} sound box${parts.length > 1 ? 'es' : ''}.`) + `<button class="btn" id="hearW">${SPK}Hear it slowly</button><div class="ls-split" id="sp"></div><div class="count" id="bx"></div><div class="message" id="msg"></div><button class="btn big primary" id="chk">Check ✓</button>`;
    const slow = () => say(parts.map(p => p.t).join(' ... '), 0.6);
    $('hearW').onclick = () => { playWord(w).then(() => wait(300)).then(slow); };
    const draw = () => { $('sp').innerHTML = L.map((c, i) => `${i ? `<button class="g${on.has(i) ? ' on' : ''}" data-g="${i}" aria-label="Split before ${c}"></button>` : ''}<span class="l${i === 0 ? ' first' : ''}${i === L.length - 1 ? ' last' : ''}${on.has(i + 1) ? ' endb' : ''}">${L_esc(c)}</span>`).join(''); $('bx').textContent = `${on.size + 1} box${on.size ? 'es' : ''} now · it needs ${parts.length}`; };
    draw(); say(`Tap between the letters to split ${w} into ${parts.length} sounds.`, 0.95);
    $('sp').onclick = e => { const g = e.target.closest('[data-g]'); if (!g) return; const i = +g.dataset.g; on.has(i) ? on.delete(i) : on.add(i); draw(); };
    await new Promise(res => {
      $('chk').onclick = () => {
        const mine = [...on].sort((a, b) => a - b), pick = L.map((c, i) => (on.has(i) ? '|' : '') + c).join(''); picks.push(pick);
        if (mine.join() === ends.join()) { setMsg('Yes! Those are the sounds!', 'good'); fb('Yes!', 1); $('chk').disabled = true; $('sp').onclick = null; nextUp(1200).then(res); return; }
        tries++; shakeEl($('sp'));
        // Dec 3 (Dylan, after "yo|ur" for y|our): the first miss gets a hint and a free retry (right on the 2nd try still counts)
        const hp = parts.find(p => p.heart && p.t.length > 1);
        if (tries >= 3) { on = new Set(ends); draw(); setMsg(`It’s ${parts.map(p => p.t).join(' | ')}. Look, then tap Check.`, 'try'); slow(); }
        else if (tries === 1) { const h = mine.length + 1 !== parts.length ? `It needs ${parts.length} boxes.` : 'Almost!'; const tip = hp ? ` The tricky ♥ part is “${hp.t}”: keep ${hp.t.split('').join(', ')} together in one box.` : ' Say it slowly. Where does each sound stop?'; setMsg(`${h}${tip} Try again!`, 'try'); say(`${h}${hp ? ` The tricky heart part is ${hp.t}. Keep those letters together.` : ''} Try again!`, 0.92); }
        else setMsg(mine.length + 1 !== parts.length ? `It needs ${parts.length} boxes. Say it slowly and try again.` : 'Not quite. Say it slowly. Where does each sound stop?', 'try');
      };
    });
    mark('Map the Word', w, tries <= 1, picks[0], parts.map(p => p.t).join('|'), null, { text: `He split “${w}” into its sounds.${tries === 1 ? ' (right on the free 2nd try, after the hint)' : ''}` }, picks);
    const hearts = parts.map((p, i) => p.heart ? i : -1).filter(i => i >= 0);
    if (hearts.length && hearts.length < parts.length) {
      const sel = new Set(), hp = []; let t2 = 0;
      /* Nov 30, 2026 (Dylan: "This question is kind of confusing… make it make more sense"): say what a heart part IS (the part that
         doesn't sound the way it looks), let him hear the word, and after a wrong tap give the word's tip (d.tip) */
      app.innerHTML = L_exactTag() + head(`Say <b>${L_esc(w)}</b>. Which part is <b>tricky</b>? It doesn’t sound the way it looks, so you learn it by heart ♥. Tap it.`) + `<button class="btn" id="hearW2">${SPK}Hear it</button><div class="ls-tiles" id="hp">${parts.map((p, i) => `<button class="t" data-p="${i}">${L_esc(p.t)}</button>`).join('')}</div><div class="message" id="msg"></div>`;
      $('hearW2').onclick = () => playWord(w);
      await say(`Say ${w}. Which part doesn’t sound the way it looks? Tap it.`, 0.95);
      await new Promise(res => {
        $('hp').onclick = e => {
          const b = e.target.closest('[data-p]'); if (!b) return; const i = +b.dataset.p; if (sel.has(i)) return; hp.push(parts[i].t);
          if (hearts.includes(i)) { sel.add(i); b.classList.add('pick'); b.insertAdjacentHTML('beforeend', `<i class="hrt">${L_HEART(30)}</i>`); if (hearts.every(h => sel.has(h))) { setMsg('Yes! That’s the heart part.', 'good'); fb('Yes!', 1); $('hp').onclick = null; nextUp(1200).then(res); } }
          else { t2++; shakeEl(b); const m = `“${parts[i].t}” sounds the way it looks. ${d.tip ? d.tip + ' ' : ''}Which part is tricky?`; setMsg(m, 'try'); say(m, 0.95); }
        };
      });
      mark('Map the Word', `Heart part of ${w}`, t2 === 0, hp[0], hearts.map(i => parts[i].t).join(', '), null, { text: `Which part of “${w}” is the heart part?`, choices: parts.map(p => p.t) }, hp);
    }
    partDone(tries ? 'Mapped it!' : 'Mapped it right the first time!');
  };
  const write3 = async () => {
    for (let i = 0; i < 3; i++) {
      app.innerHTML = L_exactTag() + head(`Write the word <b>${L_esc(w)}</b> on the lines.`) + L_count(i, 3, 'Time') + `<div class="ls-model">${L_esc(w)}</div><div id="lsPad"></div>`;
      if (i === 0) playWord(w);
      const r = await L_pad({ text: w, guide: false });
      mark('Write It 3 Times', `${w} (${i + 1})`, true, '', '', null, { img: r.img, text: `Writing “${w}”, time ${i + 1} of 3.${L_padNote(r, false)}` }, []); L_free();
    }
    partDone('Written 3 times!');
  };
  const sentence = async () => {
    await L_mic();
    app.innerHTML = L_exactTag() + head(`Think of a sentence with the word <b>${L_esc(w)}</b>. Say it out loud first.`) + `<div class="ls-model">${L_esc(w)}</div><div class="message" id="msg"></div><div id="lsSay"></div>`;
    say(`Think of a sentence with the word ${w}. Say it out loud.`, 0.95);
    const r = await L_read({ minMs: 1500, label: 'I said my sentence 🗣️', nudge: 'I’m listening… say your sentence!' });
    stopMic();
    app.innerHTML = L_exactTag() + head(`Now write your sentence with <b>${L_esc(w)}</b>.`) + '<div id="lsPad"></div>';
    const p = await L_pad({ text: `${w} ${w} ${w} ${w}`, guide: false, fsMax: 70, H: 200, label: 'your whole sentence', check: false });
    mark('Write a Sentence', `A sentence with ${w}`, true, '', '', null, { img: p.img, text: `He said a sentence with “${w}” out loud, then wrote it.${L_padNote(p, false)}`, clips: L_keepClip('heart', run, 0, r.clip) }, [r.heard ? 'said it out loud, then wrote it' : 'wrote it']); L_free();
    partDone('Great sentence!');
  };
  const findP = async () => {
    const row = d.row, target = w.toLowerCase(), need = row.filter(x => x.toLowerCase() === target).length; let got = 0; const wrong = [];
    app.innerHTML = L_exactTag() + head(`Tap every <b>${L_esc(w)}</b>.`) + `<div class="count" id="fc">Found 0 of ${need}</div><div class="ls-row" id="row">${row.map((x, i) => `<button data-i="${i}">${L_esc(x)}</button>`).join('')}</div><div class="message" id="msg"></div>`;
    say(`Tap every ${w}.`, 0.95);
    await new Promise(res => {
      $('row').onclick = e => {
        const b = e.target.closest('[data-i]'); if (!b || b.classList.contains('found')) return; const x = row[+b.dataset.i];
        if (x.toLowerCase() === target) { b.classList.add('found'); got++; $('fc').textContent = `Found ${got} of ${need}`; if (got === need) { setMsg('You found them all!', 'good'); fb('You found them all!', 1); $('row').onclick = null; nextUp(1300).then(res); } else setMsg('Yes!', 'good'); }
        else { wrong.push(x); b.classList.add('no'); shakeEl(b); setTimeout(() => b.classList.remove('no'), 900); setMsg(`That says “${x}”. Look at every letter.`, 'try'); say(x, 0.9); }
      };
    });
    mark('Find the Word', `Every “${w}” in the row`, wrong.length === 0, wrong[0] || target, target, null, { text: row.join(' ') }, wrong.length ? wrong : [target]);
    partDone(wrong.length ? `Found all ${need} (${wrong.length} wrong tap${wrong.length > 1 ? 's' : ''}).` : `Found all ${need}, no wrong taps!`);
  };
  /* Nov 30: more tricky-part practice (d.more): for each word, hear it, tap the part that doesn't sound the way it looks */
  const trickyP = async () => {
    for (const m of d.more) {
      const hs = m.parts.map((p, i) => p.heart ? i : -1).filter(i => i >= 0), sel = new Set(), taps = []; let wr = 0;
      app.innerHTML = L_exactTag() + head(`Say <b>${L_esc(m.w)}</b>. Which part doesn’t sound the way it looks? Tap it.`) + `<button class="btn" id="hearM">${SPK}Hear it</button><div class="ls-tiles" id="tp">${m.parts.map((p, i) => `<button class="t" data-p="${i}">${L_esc(p.t)}</button>`).join('')}</div><div class="message" id="msg"></div>`;
      $('hearM').onclick = () => playWord(m.w); await playWord(m.w);
      await new Promise(res => {
        $('tp').onclick = e => {
          const b = e.target.closest('[data-p]'); if (!b) return; const i = +b.dataset.p; if (sel.has(i)) return; taps.push(m.parts[i].t);
          if (hs.includes(i)) { sel.add(i); b.classList.add('pick'); b.insertAdjacentHTML('beforeend', `<i class="hrt">${L_HEART(30)}</i>`); if (hs.every(h => sel.has(h))) { const ok = `Yes! ${m.tip}`; setMsg(ok, 'good'); fb('Yes!', 1); $('tp').onclick = null; say(ok, 0.95).then(() => wait(600)).then(res); } else setMsg('Yes! Is another part tricky too?', 'good'); }
          else { wr++; shakeEl(b); const t = `“${m.parts[i].t}” sounds the way it looks. ${wr >= 2 ? m.tip + ' ' : ''}Try again.`; setMsg(t, 'try'); say(t, 0.95); }
        };
      });
      mark('Tricky Parts', m.w, wr === 0, taps[0], hs.map(i => m.parts[i].t).join(', '), null, { text: `Which part of “${m.w}” doesn’t sound the way it looks?`, choices: m.parts.map(p => p.t) }, taps);
    }
    partDone('Tricky parts done!');
  };
  PARTS = [{ name: 'Map the Word', run: mapP }, ...(d.more && d.more.length ? [{ name: 'Tricky Parts', run: trickyP }] : []), { name: 'Write It 3 Times', run: write3 }, { name: 'Write a Sentence', run: sentence }, { name: 'Find the Word', run: findP }];
  return { intro: `Learn the heart word “${w}”.` };
};

/* ---------- Handwriting ---------- */
LT.letter.run = () => {
  const d = SD, Lt = d.letter, nm = Lt === Lt.toUpperCase() ? 'uppercase' : 'lowercase';
  const doPad = async (part, sub, text, guide, n = 1, extraTop = '') => {
    for (let i = 0; i < n; i++) {
      if (stepSkip()) continue;   // done before a reload
      app.innerHTML = L_exactTag() + head(sub) + (n > 1 ? L_count(i, n, 'Time') : '') + extraTop + '<div id="lsPad"></div>';
      const r = await L_pad({ text, guide, fsMax: text.length <= 1 ? 190 : 150, H: text.length <= 1 ? 250 : 230, loose: !d.strict });
      mark(part, `${text}${n > 1 ? ` (${i + 1})` : ''}`, r.redo === 0, '', '', null, { img: r.img, text: `${guide ? 'Tracing' : 'Writing'} “${text}”${/[.!?]$/.test(text) ? '' : '.'}${L_padNote(r, guide)}${r.caseFlags ? r.loose ? ` The capital-letter check noticed ${r.caseFlags.join(', ')}.` : ` The capital-letter check asked about ${r.caseFlags.join(', ')}, and he kept it.` : ''}` }, []); L_free(); stepDone();
    }
  };
  const P = [
    { name: 'Trace the Letter', run: async () => { say(`Trace the ${nm} letter ${Lt}.`, 0.95); await doPad('Trace the Letter', `Trace the ${nm} letter <b>${L_esc(Lt)}</b>.`, Lt, true, 3); partDone('Letter traced 3 times!'); } },
    { name: 'Write the Letter', run: async () => { say(`Now write the ${nm} letter ${Lt} by yourself.`, 0.95); await doPad('Write the Letter', `Write the ${nm} letter <b>${L_esc(Lt)}</b> by yourself.`, Lt, false, 3, `<div class="ls-model">${L_esc(Lt)}</div>`); partDone('Letter written 3 times!'); } }
  ];
  if (d.words.length) {
    P.push({ name: 'Trace the Words', run: async () => { for (const w of d.words) { playWord(w); await doPad('Trace the Words', `Trace the word <b>${L_esc(w)}</b>.`, w, true); } partDone('Words traced!'); } });
    P.push({ name: 'Write the Words', run: async () => { for (const w of d.words) { playWord(w); await doPad('Write the Words', `Write the word <b>${L_esc(w)}</b>.`, w, false, 1, `<div class="ls-model">${L_esc(w)}</div>`); } partDone('Words written!'); } });
  }
  if (d.trace) P.push({ name: 'Trace the Sentence', run: async () => { say(d.trace, 0.85); await doPad('Trace the Sentence', 'Trace the sentence.', d.trace, true); partDone('Sentence traced!'); } });
  if (d.copy) P.push({ name: 'Copy the Sentence', run: async () => { say(d.copy, 0.85); await doPad('Copy the Sentence', 'Copy the sentence.', d.copy, false, 1, `<div class="ls-model" style="font-size:clamp(24px,4vw,40px)">${L_esc(d.copy)}</div>`); partDone('Sentence copied!'); } });
  PARTS = P;
  return { intro: `Handwriting: the ${nm} letter ${Lt}. Use your Apple Pencil.` };
};

/* ---------- Spelling Sort ---------- */
/* The word he just spelled becomes a yellow bubble: he drags it onto a column of #sortChart (or taps the bubble, then a column).
   A wrong column shakes and the bubble goes back. Resolves the headings he tried, in order. */
function L_placeBubble(word, heads, right, hint) { return L_dragTo(word, '#sortChart .c', right, hint, { names: heads }); }
/* Generic: a yellow bubble with `word` he drags onto one of the elements matching `sel` (each has data-h = its index; SVG shapes work too),
   or taps the bubble, then a target. Right = the data-h that's right. Needs #io on the screen. Resolves the names he tried, in order. */
function L_dragTo(word, sel, right, hint, { names = null, prompt = null, sayIt = true, html = null } = {}) {
  return new Promise(res => {
    const picks = [], io = $('io'), nm = h => names ? names[h] : String(h);
    io.innerHTML = `<div class="message" id="msg">${prompt || `Now put “${L_esc(word)}” where it goes. Drag the bubble, or tap it and then tap where it goes.`}</div><div class="ls-bub-home"><span class="ls-bubble" id="bub">${html || L_esc(word)}</span></div>`;
    if (sayIt) say(`Now put ${word} where it goes.`, 0.95);
    const bub = $('bub'), targetAt = (x, y) => { const el = document.elementFromPoint(x, y); return el && el.closest(sel); };
    let sel2 = false, drag = null, over = null, live = true;
    const setOver = c => { if (over) over.classList.remove('over'); over = c; if (c) c.classList.add('over'); };
    const back = () => { bub.classList.remove('drag', 'sel'); bub.style.left = bub.style.top = ''; sel2 = false; setOver(null); };
    const drop = c => {
      if (!live || !c) return back();
      const hi = +c.dataset.h; picks.push(nm(hi)); back();
      if (hi === right) { live = false; c.classList.add('good'); bub.remove(); document.removeEventListener('click', onT, true); setMsg(picks.length === 1 ? 'Yes! It goes there!' : 'You got it!', 'good'); fb('Yes!', 1); return setTimeout(() => res(picks), 500); }
      shakeEl(c); setMsg(`Not that one. ${hint}`, 'try'); fb('Not that one.', 0.95);
    };
    bub.onpointerdown = e => {
      if (!live) return; e.preventDefault(); const r = bub.getBoundingClientRect();
      drag = { id: e.pointerId, dx: e.clientX - r.left, dy: e.clientY - r.top, x0: e.clientX, y0: e.clientY, moved: false };
      try { bub.setPointerCapture(e.pointerId); } catch (er) { }
    };
    bub.onpointermove = e => {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.moved && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 8) return;
      drag.moved = true; bub.classList.add('drag'); bub.style.left = (e.clientX - drag.dx) + 'px'; bub.style.top = (e.clientY - drag.dy) + 'px';
      setOver(targetAt(e.clientX, e.clientY));
    };
    bub.onpointerup = bub.onpointercancel = e => {
      if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null;
      if (d.moved) return drop(targetAt(e.clientX, e.clientY));
      sel2 = !sel2; bub.classList.toggle('sel', sel2); if (sel2) setMsg('Now tap where it goes.');
    };
    const onT = e => { if (!sel2 || !live) return; const c = e.target.closest && e.target.closest(sel); if (c) { e.stopPropagation(); drop(c); } };
    document.addEventListener('click', onT, true);
  });
}
LT.sort.run = () => {
  const d = SD, H = d.heads, run = Date.now().toString(36);
  const chart = (filled, W = d.words) => `<div class="ls-grid small" id="sortChart" style="margin-top:12px">${H.map((h, hi) => `<div class="c" data-h="${hi}"><b style="background:${L_COL[hi % 8]}">${L_esc(h)}</b>${W.filter(x => x.h === hi).map(x => `<span>${filled.has(x.w) ? L_esc(x.w) : '&nbsp;'}</span>`).join('')}</div>`).join('')}</div>`;
  const ending = x => H[x.h].replace(/^[-–—]\s*|\s*[-–—]$/g, '');
  const sortP = async () => {
    const pool = L_shuf(d.words);
    await each(pool.length, i => new Promise(async done => {
      const x = pool[i];
      app.innerHTML = L_exactTag() + head(d.start ? 'Which heading does this word go under? Look at how it starts.' : 'Which heading does this word go under? Look at how it ends.') + L_count(i, pool.length, 'Word') + `<div class="big-word">${L_esc(x.w)}</div><button class="btn" id="hearW">${SPK}Hear it</button><div id="io"></div>`;
      $('hearW').onclick = () => playWord(x.w); playWord(x.w);
      const r = await L_choose(H, H[x.h], { row: true, hint: d.start ? 'Look at the first letters of the word. Try again.' : 'Look at the last letters of the word. Try again.' });
      mark('Sort the Words', x.w, r.ok, r.typed, H[x.h], null, { text: `Which heading does “${x.w}” go under?`, choices: H }, r.picks); done();
    }));
    partDone(firstTry('Sort the Words') + '.');
  };
  // Nov 22, 2026: also runs for the second chart (glue2, the (B) sheet's spelling cutouts): W = those words, spell off, own part name
  const spellP = async (W = d.words, spell = d.spell, PN = PN1) => {
    const pool = L_shuf(W), filled = new Set();
    await each(pool.length, i => new Promise(async done => {
      const x = pool[i];
      app.innerHTML = L_exactTag() + head(spell ? 'Listen to the word, then spell it. It goes in the chart!' : 'Put each spelling word in the chart, under the right heading.') + L_count(i, pool.length, 'Word') + (spell ? `<div class="hidden-word">Listen 👂</div>` : '') + `<button class="btn" id="hearW">${SPK}Hear the word</button><div id="io"></div>` + chart(filled, W);
      $('hearW').onclick = () => playWord(x.w); playWord(x.w);
      if (spell) {
        const r = await freeType({ answer: x.w, hint: t => { const m = L_soundAlike(t, x.w); return m ? `Good listening, ${t} sounds right! But it’s spelled with ${m.want}.` : (d.start ? 'Not quite. Say it slowly and listen to the start of the word. Try again.' : 'Not quite. Say it slowly and listen to the end of the word. Try again.'); } });
        mark(PN, `Spell “${x.w}”`, r.ok, r.typed, x.w, x.w, { text: `He heard “${x.w}” and spelled it.` }, r.attempts);
      }
      const picks = await L_placeBubble(x.w, H, x.h, d.start ? `Look at how ${x.w} starts: ${ending(x)}.` : `Look at how ${x.w} ends: ${ending(x)}.`);
      filled.add(x.w); app.querySelector('#sortChart').outerHTML = chart(filled, W);
      mark(PN, `Put “${x.w}” in its column`, picks.length === 1, picks[0], H[x.h], null, { text: spell ? `He spelled “${x.w}”, then put it under a heading.` : `He put “${x.w}” under a heading.`, choices: H }, picks);
      await wait(700); done();
    }));
    app.innerHTML = L_exactTag() + head('Your chart is done!') + chart(new Set(W.map(x => x.w)), W);
    await wait(1500);
    partDone(firstTry(PN) + '.');
  };
  const PN1 = d.spell ? 'Write the Chart' : 'Glue the Chart';
  // Word Hunt (the (C) sheet): tap every word in the paragraph that ends like one of the headings
  const huntP = async () => {
    /* Dec 7, 2026 (Spelling List 5 word hunt, ch– sh– th– wh–): start headings → words that BEGIN with them */
    const toks = d.hunt.split(/\s+/).filter(Boolean), ends = H.map(h => h.replace(/^[-–—]\s*|\s*[-–—]$/g, '').toLowerCase());
    const hit = t => { const w = L_letters(t).toLowerCase(); return ends.some(e => w.length > e.length && (d.start ? w.startsWith(e) : w.endsWith(e))); };
    const EWS = d.start ? 'begin' : 'end';
    const targets = toks.map((t, k) => hit(t) ? k : -1).filter(k => k >= 0);
    const found = new Set(), wrong = []; let checks = 0;
    app.innerHTML = L_exactTag() + head(`Word hunt! Tap every word that ${EWS}s with ${H.join(', ')}.`) + `<div class="ls-story" id="hunt" style="text-align:left">${toks.map((t, k) => `<span class="w" data-k="${k}">${L_esc(t)}</span>`).join(' ')}</div><div class="message" id="msg"></div><div class="row acts"><button class="btn big primary" id="huntDone">I found them all ✓</button></div>`;
    say(`Word hunt! Tap every word that ${EWS}s with ${ends.map(e => e.split('').join(' ')).join(', or ')}.`, 0.92);
    await new Promise(res => {
      $('hunt').onclick = e => { const el = e.target.closest('[data-k]'); if (!el) return; const k = +el.dataset.k;
        if (targets.includes(k)) { if (found.has(k)) return; found.add(k); el.classList.add('found'); say(L_letters(toks[k]), 1); }
        else { if (!wrong.includes(toks[k])) wrong.push(L_letters(toks[k])); el.classList.add('nope'); shakeEl(el); setTimeout(() => el.classList.remove('nope'), 700); setMsg(`${L_letters(toks[k])} doesn’t ${EWS} with ${H.join(', ')}. Look at the ${d.start ? 'first' : 'last'} letters.`, 'try'); } };
      $('huntDone').onclick = () => {
        const left = targets.filter(k => !found.has(k)); checks++;
        if (!left.length) { setMsg('You found them all!', 'good'); fb('You found them all!', 1); return nextUp(1200).then(res); }
        if (checks < 2) { setMsg(`${left.length} more to find! ${d.start ? 'Look at how each word begins.' : 'Read each word to the very end.'}`, 'try'); fb(`${left.length} more to find!`, 1); return; }
        left.forEach(k => app.querySelector(`[data-k="${k}"]`).classList.add('missed')); setMsg(`These were hiding: ${left.map(k => L_letters(toks[k])).join(', ')}.`, 'try'); $('huntDone').textContent = 'Next →'; $('huntDone').onclick = res;
      };
    });
    const missed = targets.filter(k => !found.has(k)).map(k => L_letters(toks[k]));
    mark('Word Hunt', `Words that ${EWS} with ${H.join(', ')}`, !missed.length && !wrong.length, `${found.size} of ${targets.length}`, targets.map(k => L_letters(toks[k])).join(', '), null, { text: `He found ${found.size} of ${targets.length}.${missed.length ? ` Missed: ${missed.join(', ')}.` : ''}${wrong.length ? ` Wrong taps: ${wrong.join(', ')}.` : ''}` }, [...[...found].map(k => L_letters(toks[k])), ...wrong.map(w => '✗ ' + w)]);
    partDone(missed.length ? `Found ${found.size} of ${targets.length}.` : `Found all ${targets.length}!`);
  };
  const sayP = async () => {
    const picked = await new Promise(res => {
      const on = new Set();
      app.innerHTML = L_exactTag() + head('Pick 3 spelling words. You’ll say a sentence with each one.') + `<div class="ls-pick" id="pk">${d.words.map(x => `<button data-w="${L_esc(x.w)}">${L_esc(x.w)}</button>`).join('')}</div><div class="row acts"><button class="btn big primary" id="pkGo" disabled>Start →</button></div>`;
      say('Pick 3 spelling words.', 0.95);
      $('pk').onclick = e => { const b = e.target.closest('[data-w]'); if (!b) return; const w = b.dataset.w; if (on.has(w)) on.delete(w); else if (on.size < 3) on.add(w); $('pk').querySelectorAll('[data-w]').forEach(x => x.classList.toggle('on', on.has(x.dataset.w))); $('pkGo').disabled = on.size !== 3; };
      $('pkGo').onclick = () => res([...on]);
    });
    await L_mic();
    await each(picked.length, i => new Promise(async done => {
      const w = picked[i];
      app.innerHTML = L_exactTag() + head(`Think of a sentence with <b>${L_esc(w)}</b>. Say it out loud.`) + L_count(i, picked.length, 'Sentence') + `<div class="ls-model">${L_esc(w)}</div><div class="message" id="msg"></div><div id="lsSay"></div>`;
      say(`Say a sentence with the word ${w}.`, 0.95);
      const r = await L_read({ minMs: 1500, label: 'I said my sentence 🗣️', nudge: 'I’m listening… say your sentence!' });
      mark('Say Sentences', `A sentence with “${w}”`, true, '', '', null, { text: `He said a sentence with “${w}” out loud.`, clips: L_keepClip('sort', run, i, r.clip) }, [r.heard ? 'said it out loud' : 'tapped the button']); L_free();
      setMsg('Great sentence!', 'good'); await wait(600); done();
    }));
    stopMic();
    partDone('Three great sentences!');
  };
  PARTS = [];
  if (d.hunt) PARTS.push({ name: 'Word Hunt', run: huntP });
  PARTS.push({ name: 'Sort the Words', run: sortP });
  if (d.spell || d.glue) PARTS.push({ name: PN1, run: () => spellP() });   // spell it, then drag it into its column (Nov 9: "put the word into a little draggable bubble")
  if (d.glue2 && d.glue2.length) PARTS.push({ name: 'Glue the Spelling Words', run: () => spellP(d.glue2, false, 'Glue the Spelling Words') });
  if (d.say) PARTS.push({ name: 'Say Sentences', run: sayP });
  return { intro: 'Sort your spelling words!' };
};

/* ---------- Read Story for Class Recording (Nov 9, 2026) ----------
   Just the story, big, for reading out loud while his school website records him. The page never talks or records here.
   It can show his Story Time drawing of the same story (from this device's results, or the Study database). */
async function L_findDrawing(heading) {
  const h = String(heading || '').trim().toLowerCase();
  const pick = recs => { for (const r of recs) { if (!r || r.tool !== 'story') continue; const it = (r.items || []).find(x => x.part === 'Draw the Story' && x.shown && x.shown.img && (!h || String(x.label || '').trim().toLowerCase() === h)); if (it) return it.shown.img; } return null; };
  let img = pick((store('sheet-log') || []).slice().sort((a, b) => b.t - a.t));
  if (img) return img;
  try { const sb = sbClient(); if (!sb) return null; const { data } = await sb.from('study_log').select('data').eq('kind', 'sheet').order('t', { ascending: false }).limit(80); img = pick((data || []).map(r => r.data)); } catch (e) { }
  return img;
}
LT.readaloud.run = () => {
  const d = SD, sents = (d.text.match(/[^.!?]+[.!?]+["”’']*\s*|[^.!?]+$/g) || [d.text]).map(s => s.trim()).filter(Boolean);
  const readP = async () => {
    const pic = d.pic ? await L_findDrawing(d.heading) : null;
    let i = 0;
    await new Promise(res => {
      const draw = () => {
        app.innerHTML = L_exactTag() + head('Read the story out loud for your class recording. Take your time!')
          + `<div class="ra-wrap">${pic ? `<img class="ra-pic" src="${pic}" alt="His drawing of the story">` : ''}<div class="ra-page"><div class="ra-title">${L_esc(d.heading)}</div><div class="ra-text">${sents.map((s, k) => `<span class="ra-s${d.follow ? (k === i ? ' now' : k < i ? ' done' : '') : ''}">${L_esc(s)}</span>`).join(' ')}</div></div></div>`
          + `<div class="row acts">${d.follow ? `<button class="btn big" id="raBack" ${i ? '' : 'disabled'}>← Back</button><button class="btn big primary" id="raNext">${i < sents.length - 1 ? 'Next sentence →' : 'I read it all ✓'}</button>` : '<button class="btn big primary" id="raNext">I read it all ✓</button>'}</div>`;
        const now = app.querySelector('.ra-s.now'); if (now) now.scrollIntoView({ block: 'center', behavior: 'smooth' });
        $('raNext').onclick = () => { if (d.follow && i < sents.length - 1) { i++; draw(); } else res(); };
        if ($('raBack')) $('raBack').onclick = () => { if (i) { i--; draw(); } };
      };
      draw();
    });
    mark('Read Aloud', d.heading || 'Story', true, '', '', null, { text: `He read “${d.heading}” out loud for his class recording (his school website recorded it).` }, ['read it']); L_free();
    partDone('Great reading!');
  };
  PARTS = [{ name: 'Read Aloud', run: readP }];
  return { intro: `Get ready to read “${d.heading}” for your class. When you’re ready, start your school recording, then tap Let’s go.` };
};

/* ---------- Fix My Spelling Mistakes (Nov 10, 2026): hear it, trace it, spell it ---------- */
if (L_IN_DO) { (() => { const st = document.createElement('style'); st.textContent = `
  .fx-was { font:600 22px Fredoka,sans-serif; color:#FCA5A5; margin:4px 0 2px; } .fx-was s { color:#F87171; text-decoration-thickness:3px; }
  .fx-tiles .t { transition:background .15s, box-shadow .15s; } .fx-tiles .t.now { background:#FEF08A; box-shadow:inset 0 0 0 4px #F59E0B; }
  .fx-tiles button.t { cursor:pointer; touch-action:manipulation; }
`; document.head.appendChild(st); })(); }
LT.fixit.run = () => {
  const d = SD, W = d.words;
  const tiles = w => `<div class="ls-tiles fx-tiles" id="fxT">${[...w].map((ch, i) => isLetter(ch) ? `<button class="t" data-i="${i}" aria-label="${L_esc(letterName(ch))}">${L_esc(ch)}</button>` : `<span class="t" style="border-color:transparent;background:transparent"></span>`).join('')}</div>`;
  let spellGen = 0;
  const spellOut = async w => {   // the word, each letter lighting up as it's said, then the word again
    const my = ++spellGen, el = () => [...document.querySelectorAll('#fxT .t')];
    await Promise.race([playWord(w), wait(2500)]); if (my !== spellGen) return;
    for (const [i, ch] of [...w].entries()) {
      if (!isLetter(ch)) continue; if (my !== spellGen) return;
      el().forEach(x => x.classList.toggle('now', +x.dataset.i === i));
      const nm = letterName(ch), mine = typeof lrec === 'function' ? lrec('l', ch) : (typeof voices !== 'undefined' && voices['l:' + ch]); await Promise.race([typeof sayLetter === 'function' ? sayLetter(ch, 0.85) : say(nm, 0.85), wait(mine ? 1500 : 550 + 110 * nm.length)]); await wait(150);
    }
    if (my !== spellGen) return; el().forEach(x => x.classList.remove('now'));
    await Promise.race([playWord(w), wait(2500)]);
  };
  const hearP = async () => {
    await each(W.length, i => new Promise(async done => {
      const x = W[i];
      app.innerHTML = head('Listen to how it’s spelled. Tap a letter to hear it again.') + L_count(i, W.length, 'Word')
        + (x.his ? `<div class="fx-was">Earlier you wrote <s>${L_esc(x.his)}</s>. It’s spelled:</div>` : '')
        + tiles(x.w) + `<div class="message" id="msg"></div><div class="row acts"><button class="btn big" id="fxAgain">${SPK}Hear it again</button><button class="btn big primary" id="fxNext" disabled>I heard it →</button></div>`;
      $('fxT').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; spellGen++; document.querySelectorAll('#fxT .t').forEach(t => t.classList.toggle('now', t === b)); const lc = x.w[+b.dataset.i]; typeof sayLetter === 'function' ? sayLetter(lc, 0.85) : say(letterName(lc), 0.85); };
      $('fxAgain').onclick = () => spellOut(x.w);
      await spellOut(x.w); $('fxNext').disabled = false;
      $('fxNext').onclick = () => { spellGen++; mark('Hear It', `Hear “${x.w}” spelled`, true, '', '', null, { text: `He heard “${x.w}” spelled out loud${x.his ? ` (earlier he wrote “${x.his}”)` : ''}.` }, ['heard it']); L_free(); done(); };
    }));
    partDone('You heard every word!');
  };
  const traceP = async () => {
    const n = d.trace || 2;
    for (let i = 0; i < W.length; i++) for (let k = 0; k < n; k++) {
      if (stepSkip()) continue;   // done before a reload
      const w = W[i].w;
      app.innerHTML = head(`Trace the word <b>${L_esc(w)}</b>. Say each letter as you trace it.`) + L_count(i, W.length, 'Word') + (n > 1 ? L_count(k, n, 'Time') : '') + '<div id="lsPad"></div>';
      playWord(w);
      const r = await L_pad({ text: w, guide: true });
      mark('Trace It', `${w}${n > 1 ? ` (${k + 1})` : ''}`, true, '', '', null, { img: r.img, text: `Tracing “${w}”.${L_padNote(r, true)}` }, []); L_free(); stepDone();
    }
    partDone('All traced!');
  };
  const spellP = async () => {
    const pool = L_shuf(W);
    await each(pool.length, i => new Promise(async done => {
      const x = pool[i];
      app.innerHTML = head('Now you spell it! Listen to the word, then type it.') + L_count(i, pool.length, 'Word') + `<div class="hidden-word">Listen 👂</div><button class="btn" id="hearW">${SPK}Hear the word</button><div id="io"></div>`;
      $('hearW').onclick = () => playWord(x.w); playWord(x.w);
      const r = await freeType({ answer: x.w, hint: t => { const m = typeof L_soundAlike === 'function' && L_soundAlike(t, x.w); return m ? `Good listening, ${t} sounds right! But it’s spelled with ${m.want}.` : 'Not quite. Think about how you heard it spelled. Try again.'; } });
      mark('Spell It', `Spell “${x.w}”`, r.ok, r.typed, x.w, x.w, { text: `He heard “${x.w}” and spelled it${x.his ? ` (earlier he wrote “${x.his}”)` : ''}.` }, r.attempts);
      done();
    }));
    partDone(firstTry('Spell It') + '.');
  };
  PARTS = [{ name: 'Hear It', run: hearP }, { name: 'Trace It', run: traceP }, { name: 'Spell It', run: spellP }];
  return { intro: `Extra help! Let’s fix ${W.length === 1 ? 'a word' : `${W.length} words`} from earlier. First you’ll hear ${W.length === 1 ? 'it' : 'each one'} spelled, then trace ${W.length === 1 ? 'it' : 'them'}, then spell ${W.length === 1 ? 'it' : 'them'} by yourself.` };
};

/* ================= 🔥 Warm-up before the daily quiz (Nov 11, 2026) =================
   Dylan: "if more than half of the practice required additional help… flag for additional practice before he gets to the quiz. We don't
   want too much and burden him." spell.html picks the words (a word that needed deep help in at least half of the spelling parts it went
   through; at most half of today's words) and runs this in the daily Sight Word Practice frame. No points, no grade, runs once, never loops:
   Look at It (the word, each letter lit up and said; what he wrote wrong earlier, crossed out) → Trace It (once) → Spell It (from memory;
   wrong → Wordle colors and red keys for one more try; still wrong → the word shows and he copies it). Data { words: [{ w, his }] }. */
function L_warmup() {
  const W = (SD.words || []).filter(x => x && x.w);
  const tiles = w => `<div class="ls-tiles fx-tiles" id="fxT">${[...w].map((ch, i) => isLetter(ch) ? `<button class="t" data-i="${i}" aria-label="${L_esc(letterName(ch))}">${L_esc(ch)}</button>` : `<span class="t" style="border-color:transparent;background:transparent"></span>`).join('')}</div>`;
  let spellGen = 0;
  const spellOut = async w => {
    const my = ++spellGen, el = () => [...document.querySelectorAll('#fxT .t')];
    await Promise.race([playWord(w), wait(2500)]); if (my !== spellGen) return;
    for (const [i, ch] of [...w].entries()) {
      if (!isLetter(ch)) continue; if (my !== spellGen) return;
      el().forEach(x => x.classList.toggle('now', +x.dataset.i === i));
      const nm = letterName(ch), mine = typeof lrec === 'function' ? lrec('l', ch) : (typeof voices !== 'undefined' && voices['l:' + ch]); await Promise.race([sayLetter(ch, 0.85), wait(mine ? 1500 : 550 + 110 * nm.length)]); await wait(150);
    }
    if (my !== spellGen) return; el().forEach(x => x.classList.remove('now'));
    await Promise.race([playWord(w), wait(2500)]);
  };
  const lookP = async () => {
    await each(W.length, i => new Promise(async done => {
      const x = W[i];
      app.innerHTML = head('Look at the word and listen to how it’s spelled. Tap a letter to hear it again.') + L_count(i, W.length, 'Word')
        + (x.his ? `<div class="fx-was">Earlier you wrote <s>${L_esc(x.his)}</s>. It’s spelled:</div>` : '')
        + tiles(x.w) + `<div class="message" id="msg"></div><div class="row acts"><button class="btn big" id="fxAgain">${SPK}Hear it again</button><button class="btn big primary" id="fxNext" disabled>I looked at it →</button></div>`;
      $('fxT').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; spellGen++; document.querySelectorAll('#fxT .t').forEach(t => t.classList.toggle('now', t === b)); sayLetter(x.w[+b.dataset.i], 0.85); };
      $('fxAgain').onclick = () => spellOut(x.w);
      await spellOut(x.w); $('fxNext').disabled = false;
      $('fxNext').onclick = () => { spellGen++; mark('Look at It', `Look at “${x.w}”`, true, '', '', null, { text: `He saw “${x.w}” and heard it spelled out loud${x.his ? ` (earlier he wrote “${x.his}”)` : ''}.` }, ['looked at it']); L_free(); done(); };
    }));
    partDone('You looked at every word!');
  };
  const traceP = async () => {
    for (let i = 0; i < W.length; i++) {
      if (stepSkip()) continue;
      const w = W[i].w;
      heardReset();
      app.innerHTML = head(`Trace the word <b>${L_esc(w)}</b>. Say each letter as you trace it.`) + L_count(i, W.length, 'Word') + '<div id="lsPad"></div>';
      playWord(w);
      const r = await L_pad({ text: w, guide: true });
      mark('Trace It', w, true, '', '', null, { img: r.img, text: `Tracing “${w}”.${L_padNote(r, true)}` }, []); L_free(); stepDone();
    }
    partDone('All traced!');
  };
  const how = {};
  const spellP = async () => {
    await each(W.length, i => new Promise(done => {
      const x = W[i], tgt = x.w.toLowerCase().replace(/[^a-z]/g, ''); const tries = [];
      const screen = () => {
        const copy = tries.length >= 2, hints = tries.length === 1;
        let typed = '';
        app.innerHTML = head(copy ? 'Look at the word and type it. You can see it this time.' : hints ? 'One more try! Use the colors.' : 'Spell it from memory! The word is hiding.') + L_count(i, W.length, 'Word')
          + (copy ? `<div class="big-word">${L_esc(x.w)}</div>` : `<div class="hidden-word">The word is hiding 🙈</div>`)
          + `<div class="row"><button class="btn" id="hearW">${SPK}Hear the word</button></div>` + (hints ? wordleHtml(tries, tgt) : '') + '<div id="io"></div>';
        $('io').innerHTML = `<div class="boxes" id="ans"></div><div class="message" id="msg"></div>${keysHtml()}
          <div class="row acts"><button class="btn big" id="backBtn">⌫ Back</button><button class="btn big primary" id="doneBtn" disabled>Check ✓</button></div>`;
        if (tries.length) tries.forEach(t => redOut(t, tgt));
        $('hearW').onclick = () => playWord(x.w);
        const draw = () => { $('ans').innerHTML = boxes(typed, 'typed') + '<span class="lbox cur"></span>'; $('doneBtn').disabled = !typed; };
        draw();
        onKey = c => { if (redKeys.has(c)) return setMsg(`${c} isn’t in the word. Try a different letter.`, 'try'); if (typed.length < 24) { typed += c; draw(); } };
        $('backBtn').onclick = () => { typed = typed.slice(0, -1); draw(); };
        $('doneBtn').onclick = () => {
          const t = typed.toLowerCase(); if (!t) return; onKey = null; tries.push(t);
          $('backBtn').disabled = $('doneBtn').disabled = true;
          if (t === tgt) {
            how[x.w] = tries.length === 1 ? 'right from memory' : tries.length === 2 ? 'right on the second try (with the colors)' : 'copied it';
            $('ans').innerHTML = boxes(t, 'done');
            mark('Spell It', x.w, tries.length === 1, tries[0], x.w, null, { text: `Warm-up: he spelled “${x.w}” from memory${tries.length === 2 ? ' (second try, with the Wordle colors)' : tries.length > 2 ? ' (then the word showed and he copied it)' : ''}.` }, tries);
            L_free();
            setMsg(tries.length === 1 ? 'Yes! Right from memory!' : 'You got it!', 'good'); fb(tries.length === 1 ? 'Yes!' : 'You got it!', 1); nextUp(1300).then(done);
            return;
          }
          shakeEl($('ans'));
          if (tries.length === 1) { setMsg('Not quite. Look at the colors: green is in the right spot, yellow goes somewhere else, red isn’t in the word.', 'try'); fb('Not quite. Look at the colors, and try one more time.', 0.95); }
          else if (tries.length === 2) { setMsg('Here’s the word. Look at it and type it.', 'try'); fb('Here is the word. Look at it, and type it.', 0.95); }
          else { setMsg('Look closely at every letter, and type it again.', 'try'); fb('Look closely at every letter.', 0.95); }
          nextUp(1600, 'Get ready…').then(screen);
        };
        if (!copy) playWord(x.w);
      };
      heardReset(); screen();
    }));
    partDone(W.map(x => `${x.w}: ${how[x.w] || 'done'}`).join(' · '));
  };
  PARTS = [{ name: 'Look at It', run: lookP }, { name: 'Trace It', run: traceP }, { name: 'Spell It', run: spellP }];
  return { intro: `Quick warm-up! ${W.length === 1 ? 'One tricky word' : `${W.length} tricky words`} before the quiz: look at ${W.length === 1 ? 'it' : 'each one'}, trace ${W.length === 1 ? 'it' : 'it once'}, then spell ${W.length === 1 ? 'it' : 'them'} from memory.` };
}

/* ---------- Word Search (Nov 16, 2026) ---------- */
LT.wsearch.run = () => {
  const d = SD, R = d.rows, C = R[0].length, pat = L_pattern(d.pattern), COL = ['#34D399', '#7FB0F0', '#FBBF24', '#C4B5FD', '#F9A8D4', '#FDBA74'];
  const at = n => R[Math.floor(n / C)][n % C];
  const findP = async () => {
    const found = new Map(), helped = new Set(), wrong = []; let first = null, hintCell = -1;
    /* Dec 1, 2026 (Dylan: "tell me if he pushes for help and how fast… I think he gave up really fast"): times for Parent Review.
       extra.ws = { secs, words: [{ w, at, help, helpAt, waited }] (seconds from the start), helps: [{ w, at, waited }], wrong }.
       waited = how long he'd been looking (since the start or his last find) when he tapped 🆘 Help. */
    const t0 = Date.now(), sec = t => Math.round((t - t0) / 1000), helpAt = {}, foundAt = {}; let lastFind = t0;
    const ws = extra.ws = { secs: 0, words: [], helps: [], wrong: 0 };
    app.innerHTML = L_exactTag() + head(d.any ? 'Find each word. Tap its first letter, then its last letter. Words go across, down or diagonally, and some go backward!' : 'Find each word. Tap its first letter, then its last letter. Words go across → or down ↓.')
      + `<div class="ls-ws"><div class="ls-wsg" id="wsg" style="grid-template-columns:repeat(${C},auto)"></div><div class="ls-wsf" id="wsf"></div></div><div class="message" id="msg"></div><div class="row" style="justify-content:center"><button class="btn" id="wsHelp">🆘 Help me</button></div>`;
    const draw = () => {
      const color = {}; [...found.values()].forEach((cells, k) => cells.forEach(c => color[c] = COL[k % COL.length]));   // in the order he found them, so neighbors differ
      $('wsg').innerHTML = R.join('').split('').map((ch, n) => `<button class="${color[n] ? 'found' : ''}${first === n ? ' first' : ''}${hintCell === n && first !== n ? ' hint' : ''}" data-n="${n}" style="${color[n] ? `background:${color[n]}` : ''}" aria-label="${ch}">${ch}</button>`).join('');
      $('wsf').innerHTML = d.words.map(w => `<div class="${found.has(w) ? 'got' : ''}"><i>${found.has(w) ? '✓' : ''}</i><span>${found.has(w) && pat ? L_hlWord(w, pat, '#C4B5FD') : L_esc(w)}</span><button data-say="${L_esc(w)}" aria-label="Hear ${L_esc(w)}">${SPK}</button></div>`).join('');
    };
    draw(); fb('Find each word. Tap its first letter, then its last letter.', 0.95);
    $('wsf').onclick = e => { const b = e.target.closest('[data-say]'); if (b) playWord(b.dataset.say); };
    $('wsHelp').onclick = () => {
      const w = d.words.find(x => !found.has(x)); if (!w) return;
      if (!helped.has(w)) { const now = Date.now(); helpAt[w] = now; ws.helps.push({ w, at: sec(now), waited: Math.round((now - lastFind) / 1000) }); }
      helped.add(w); hintCell = L_findIn(R, w, d.any)[0]; draw();
      setMsg(`Look for “${w}”. It starts with the orange ${w[0].toUpperCase()}.`, 'try'); say(`Look for ${w}. It starts here.`, 0.9);
    };
    await new Promise(res => {
      $('wsg').onclick = e => {
        const b = e.target.closest('[data-n]'); if (!b) return; const n = +b.dataset.n;
        if (first === null) { first = n; draw(); setMsg('Now tap the last letter of the word.'); return; }
        if (n === first) { first = null; draw(); setMsg(''); return; }
        let a = first, z = n; first = null;
        if (!d.any && z < a) [a, z] = [z, a];   // tapped the last letter first: that's fine too
        const r1 = Math.floor(a / C), c1 = a % C, r2 = Math.floor(z / C), c2 = z % C, cells = [];
        const dr = Math.sign(r2 - r1), dc = Math.sign(c2 - c1), len = Math.max(Math.abs(r2 - r1), Math.abs(c2 - c1)) + 1;
        const straight = r1 === r2 || c1 === c2 || (d.any && Math.abs(r2 - r1) === Math.abs(c2 - c1));
        if (!straight) { draw(); setMsg(d.any ? 'Words go in a straight line: across, down or corner to corner. Tap the first letter, then the last letter.' : 'Words go straight across → or straight down ↓. Tap the first letter, then the last letter.', 'try'); return; }
        for (let k = 0; k < len; k++) cells.push((r1 + dr * k) * C + c1 + dc * k);
        // with any direction, tapping the last letter first still counts (the letters are read both ways)
        const fw = cells.map(at).join('').toLowerCase(), bw = [...fw].reverse().join('');
        let str = fw, hit = d.words.find(w => w === fw && !found.has(w));
        if (!hit && d.any) { hit = d.words.find(w => w === bw && !found.has(w)); if (hit) { str = bw; cells.reverse(); } }
        if (!hit && d.words.includes(bw) && found.has(bw)) str = bw;
        if (hit) {
          found.set(hit, cells); if (hintCell === cells[0]) hintCell = -1; draw();
          { const now = Date.now(); foundAt[hit] = now; ws.words.push({ w: hit, at: sec(now), help: helped.has(hit), ...(helped.has(hit) ? { helpAt: sec(helpAt[hit]), waited: (ws.helps.find(h => h.w === hit) || {}).waited } : { took: Math.round((now - lastFind) / 1000) }) }); lastFind = now; }
          setMsg(`You found “${hit}”!`, 'good'); playWord(hit);
          if (found.size === d.words.length) { $('wsHelp').disabled = true; $('wsg').onclick = null; setTimeout(() => { setMsg('You found them all!', 'good'); fb('You found them all!', 1); nextUp(1400).then(res); }, 900); }
        } else {
          wrong.push(str.toUpperCase()); draw();
          cells.forEach(c => { const el = app.querySelector(`[data-n="${c}"]`); if (el && !el.classList.contains('found')) { el.classList.add('no'); setTimeout(() => el.classList.remove('no'), 800); } });
          setMsg(found.has(str) ? `You already found “${str}”. Look for another word.` : 'That’s not one of the words. Try again!', 'try');
        }
      };
    });
    ws.secs = sec(Date.now()); ws.wrong = wrong.length;
    const ago = n => n < 60 ? `${n} s` : `${Math.floor(n / 60)} min ${n % 60} s`;
    d.words.forEach(w => { const x = ws.words.find(y => y.w === w) || {};
      mark('Find the Words', w, true, '', '', null, { text: helped.has(w) ? `He tapped 🆘 Help me for “${w}” after looking ${ago(x.waited || 0)}, then found it ${ago(Math.max(0, x.at - x.helpAt))} after Help showed where it starts (${ago(x.at)} into the search).` : `He found “${w}” by himself in ${ago(x.took || 0)} (${ago(x.at || 0)} into the search).` }, [helped.has(w) ? `Help after ${ago(x.waited || 0)}` : `by himself, ${ago(x.took || 0)}`]); L_free(); });   // no grade: a search, not a test
    if (wrong.length) { mark('Find the Words', 'Wrong taps', true, '', '', null, { text: `Letters he tapped that weren’t a word: ${wrong.join(', ')}.` }, wrong); L_free(); }
    partDone(helped.size ? `Found all ${d.words.length} (help with ${helped.size}).` : `Found all ${d.words.length} by himself!`);
  };
  PARTS = [{ name: 'Find the Words', run: findP }];
  return { intro: `Word search: find ${d.words.length} words.` };
};

/* ---------- Fill in the Blank (Nov 16, 2026) ---------- */
LT.fillin.run = () => {
  const d = SD, run = Date.now().toString(36), n = d.sents.length;
  const fillP = async () => {
    if (d.aloud) await L_mic();
    const used = new Set();
    await each(n, i => new Promise(async done => {
      const s = d.sents[i], blankS = `${s.a}___${s.b}`, full = `${s.a}${s.w}${s.b}`;
      d.sents.slice(0, i).forEach(x => used.add(x.w.toLowerCase()));
      app.innerHTML = L_exactTag() + head(d.pick ? 'Tap the word that finishes the sentence.' : 'Choose a word from the box to finish the sentence. Type it in.') + L_count(i, n, 'Sentence')
        + `<div class="sentence" id="fs">${L_esc(s.a)}<span class="blankbox" id="blank"></span>${L_esc(s.b)}</div>`
        + `<div class="bank"${d.pick ? ' hidden' : ''}>${d.bank.map(w => `<span class="pill show${used.has(w.toLowerCase()) ? ' used' : ''}" data-bw="${L_esc(w.toLowerCase())}">${L_esc(w)}</span>`).join('')}</div>`
        + `<button class="btn" id="hear">${SPK}Hear the sentence</button><div id="io"></div><div id="lsSay"></div>`;
      $('hear').onclick = () => sayBlank(blankS); sayBlank(blankS);
      const ans = s.w.toLowerCase();
      // Nov 18, 2026 (who / whose): a clue for the right word after a wrong answer; {next} = the word after the blank, lit up
      const next = (s.b.match(/[A-Za-z']+/) || [''])[0], tipRaw = (d.tips || {})[ans], tip = tipRaw ? tipRaw.replace(/\{next\}/g, next) : '';
      const showClue = () => { if (!tip || !next) return; const fs = $('fs'); if (fs && !fs.querySelector('.fj-next')) fs.innerHTML = fs.innerHTML.replace(new RegExp(`(<span class="blankbox" id="blank"></span>\\W*)(${next})`), '$1<mark class="fj-next">$2</mark>'); };
      const missHint = tip || 'Not quite. Read the sentence again. Which word makes sense?';
      const r = d.pick ? await new Promise(res => {
        const picks = [];
        $('io').innerHTML = `<div class="ls-choices row2" id="ch">${d.bank.map(w => `<button data-c="${L_esc(w)}">${L_esc(w)}</button>`).join('')}</div><div class="message" id="msg"></div>`;
        $('ch').onclick = e => {
          const b = e.target.closest('[data-c]'); if (!b || b.disabled) return; const c = b.dataset.c; picks.push(c);
          if (c.toLowerCase() === ans) { b.classList.add('right'); $('ch').querySelectorAll('button').forEach(x => x.disabled = true); setMsg(picks.length === 1 ? 'Yes! Right the first time!' : 'You got it!', 'good'); fb(`Yes! ${full}`, 0.9); nextUp(1600).then(() => res({ ok: picks.length === 1, typed: picks[0], attempts: picks })); }
          else { b.classList.add('wrong'); b.disabled = true; shakeEl(b); app.querySelectorAll('.bank .pill').forEach(p => { if (p.dataset.bw === c.toLowerCase()) p.classList.add('wrong'); }); showClue(); setMsg(missHint, 'try'); fb(missHint, 0.9); }
        };
      }) : await freeType({ answer: s.w, hint: missHint, onMiss: t => {
        const tn = String(t).toLowerCase().trim(); app.querySelectorAll('.bank .pill').forEach(p => { if (p.dataset.bw === tn) p.classList.add('wrong'); });
        if (typeof redOut === 'function') redOut(tn, ans);
        showClue(); if (tip) fb(tip, 0.9);
      } });
      mark('Fill in the Blank', blankS, r.ok, r.typed, s.w, d.pick ? null : s.w, { text: blankS + (tip && !r.ok ? ` (Clue he got: ${tip})` : ''), bank: d.bank }, r.attempts);
      $('blank').outerHTML = `<b class="fj-fill">${L_esc(s.w)}</b>`;
      app.querySelectorAll('.bank .pill').forEach(p => { if (p.dataset.bw === ans) p.classList.add('used'); });
      if (!d.aloud) return done();
      $('io').innerHTML = '<div class="message" id="msg"></div>'; $('hear').remove();
      setMsg('Now read the whole sentence out loud.'); fb('Now read the whole sentence out loud.', 0.95);
      const rd = await L_read({ minMs: Math.min(5000, full.split(/\s+/).length * 380) });
      mark('Read It Out Loud', full, true, '', '', null, { text: `He read “${full}” out loud.`, clips: L_keepClip('fillin', run, i, rd.clip) }, [rd.heard ? 'read it out loud' : 'tapped the button']); L_free();
      setMsg('Great reading!', 'good'); await wait(600); done();
    }));
    if (d.aloud) stopMic();
    partDone(firstTry('Fill in the Blank') + '.');
  };
  const learnP = async () => {
    const t = d.teach, m = t.length;
    await each(m, i => new Promise(async done => {
      const x = t[i], exHtml = L_esc(x.ex).replace(new RegExp(`\\b(${x.w})\\b`, 'i'), '<b class="fj-fill">$1</b>');
      app.innerHTML = L_exactTag() + head('Learn the words.') + L_count(i, m, 'Word')
        + `<div class="ls-se" style="font-size:clamp(56px,10vw,90px)">${L_esc(x.w)}</div><div class="message good" style="font-size:24px">${L_esc(x.w)} ${L_esc(x.mean)}.</div>`
        + (x.ex ? `<div class="sentence">${exHtml}</div>` : '') + (x.trick ? `<div class="message try" style="font-size:22px">💡 ${L_esc(x.trick)}</div>` : '')
        + `<button class="btn" id="hearT">${SPK}Hear it again</button><button class="btn big primary" id="gotT">Got it 👍</button>`;
      const talk = () => fb(`${x.w}. ${x.w} ${x.mean}. ${x.ex ? 'Like this: ' + x.ex : ''} ${x.trick}`, 0.85);
      $('hearT').onclick = talk; talk();
      await new Promise(r => { $('gotT').onclick = r; });
      mark('Learn It', x.w, true, '', '', null, { text: `${x.w} ${x.mean}. ${x.ex} ${x.trick}` }, ['looked at it']); L_free();
      done();
    }));
    partDone('Now let’s use them!');
  };
  PARTS = [...((d.teach || []).length ? [{ name: 'Learn It', run: learnP }] : []), { name: 'Fill in the Blank', run: fillP }];
  return { intro: `${d.heading}: ${(d.teach || []).length ? 'learn the words, then ' : ''}${n} sentence${n > 1 ? 's' : ''} to finish${d.aloud ? ', then read out loud' : ''}.` };
};

/* ---------- Draw and Write (Nov 17, 2026) ---------- */
LT.respond.run = () => {
  const d = SD, run = Date.now().toString(36), n = d.starters.length;
  const drawIt = async () => {
    app.innerHTML = L_exactTag() + head(L_esc(d.prompt)) + '<div id="lsPad"></div>';
    say(d.prompt, 0.95);
    const r = await L_drawPad();
    mark('Draw It', d.prompt, true, '', '', null, { img: r.img, text: `His drawing: ${d.prompt}` }, []); L_free();
    partDone('What a picture!');
  };
  const writeIt = async () => {
    if (d.say) await L_mic();
    await each(n, i => new Promise(async done => {
      const x = d.starters[i], spoken = `${x.a.trim()} blank${x.b.trim() && x.b.trim() !== '.' ? ' ' + x.b.trim() : ''}`;
      const top = `<div class="sentence">${L_esc(x.a)}<span class="blankbox"></span>${L_esc(x.b)}</div>`;
      let clip = null, heard = false;
      if (d.say) {
        app.innerHTML = L_exactTag() + head('Finish the sentence. Say it out loud first.') + L_count(i, n, 'Sentence') + top + `<button class="btn" id="hear">${SPK}Hear it</button><div class="message" id="msg"></div><div id="lsSay"></div>`;
        $('hear').onclick = () => say(spoken, 0.9); say(`${spoken}. Say the whole sentence out loud.`, 0.9);
        const rd = await L_read({ minMs: 1800, label: 'I said it 🗣️', nudge: 'I’m listening… say your sentence!' }); clip = rd.clip; heard = rd.heard;
      }
      app.innerHTML = L_exactTag() + head('Now write how you finish the sentence.') + L_count(i, n, 'Sentence') + top + '<div id="lsPad"></div>';
      if (!d.say) say(spoken, 0.9);
      const long = /because|when|so /i.test(x.a);
      const p = await L_pad({ text: long ? 'he is kind and he helps' : 'the little king', guide: false, fsMax: 70, H: 200, label: 'your words', check: false, rows: long ? 2 : 0 });
      mark('Finish the Sentences', `${x.a.trim()} ___${x.b}`, true, '', '', null, { img: p.img, text: `${d.say ? 'He said his sentence out loud, then wrote the end' : 'He wrote the end'} of “${x.a.trim()} ___${x.b}”.${L_padNote(p, false)}`, clips: clip ? L_keepClip('respond', run, i, clip) : undefined }, [d.say ? (heard ? 'said it out loud, then wrote it' : 'wrote it') : 'wrote it']); L_free();
      done();
    }));
    if (d.say) stopMic();
    partDone('Great writing!');
  };
  PARTS = [];
  if (d.prompt) PARTS.push({ name: 'Draw It', run: drawIt });
  if (n) PARTS.push({ name: 'Finish the Sentences', run: writeIt });
  return { intro: `${d.heading}: ${d.prompt ? 'draw a picture' : ''}${d.prompt && n ? ', then ' : ''}${n ? `finish ${n} sentence${n > 1 ? 's' : ''}` : ''}.` };
};


/* ---------- Add Three Numbers (Nov 18, 2026) ---------- */
const L_ADDCOL = ['#7FB0F0', '#FDBA74', '#34D399'], L_DOTCOL = ['#2563EB', '#EA580C', '#16A34A'];
const L_sum = t => t.reduce((a, b) => a + b, 0);
const L_dots = t => `<div class="ls-dots">${t.map((v, k) => `<div>${Array.from({ length: v }, () => `<span style="background:${L_DOTCOL[k]}"></span>`).join('')}</div>`).join('')}</div>`;
LT.add3.run = () => {
  const d = SD;
  const factP = async () => {
    const n = d.facts.length;
    await each(n, i => new Promise(async done => {
      const x = d.facts[i], s = L_sum(x.f), used = [];
      const colOf = x.q.map(v => { const k = x.f.findIndex((w, j) => w === v && !used.includes(j)); used.push(k); return L_ADDCOL[k] || 'inherit'; });
      app.innerHTML = L_exactTag() + head('Use the fact to add.') + L_count(i, n, 'Problem')
        + `<div class="ls-fact">${x.f.map((v, k) => `<span style="color:${L_ADDCOL[k]}">${v}</span>`).join(' + ')} = ${s}</div>`
        + `<div class="ls-add">${x.q.map((v, k) => `<span style="color:${colOf[k]}">${v}</span>`).join('<i>+</i>')}<i>=</i>?</div><div id="io"></div>`;
      say(`${x.f.join(' plus ')} equals ${s}. So, what is ${x.q.join(' plus ')}?`, 0.9);
      const r = await L_numpad(s, { hint: 'Look at the fact. They’re the same numbers, so it’s the same answer!' });
      mark('Use the Fact', `${x.q.join(' + ')} (fact: ${x.f.join(' + ')} = ${s})`, r.ok, r.typed, String(s), null, { text: `He saw ${x.f.join(' + ')} = ${s}, then added ${x.q.join(' + ')}.` }, r.attempts);
      done();
    }));
    partDone(firstTry('Use the Fact') + '.');
  };
  const tenP = async () => {
    const n = d.tens.length;
    await each(n, i => new Promise(async done => {
      const t = d.tens[i], s = L_sum(t), right = L_tenPair(t), picks = []; let sel = [], wrong = 0;
      app.innerHTML = L_exactTag() + head('Tap the two numbers that make 10.') + L_count(i, n, 'Problem')
        + `<div class="ls-add" id="nums">${t.map((v, k) => `<button data-k="${k}">${v}</button>`).join('<i>+</i>')}<i>=</i>?</div><div id="tenLine"></div><div id="io"><div class="message" id="msg"></div></div>`;
      say(`${t.join(' plus ')}. Tap the two numbers that make 10.`, 0.9);
      await new Promise(res => {
        $('nums').onclick = e => {
          const b = e.target.closest('[data-k]'); if (!b) return; const k = +b.dataset.k;
          if (sel.includes(k)) { sel = sel.filter(x => x !== k); b.classList.remove('sel'); return; }
          if (sel.length >= 2) return;
          sel.push(k); b.classList.add('sel'); if (sel.length < 2) return;
          const [a, c] = [...sel].sort((x, y) => x - y), sm = t[a] + t[c]; picks.push(`${t[a]} + ${t[c]}`);   // in the problem's order, so a right pair matches the answer in Parent Review (Nov 18)
          if (sm === 10) {
            $('nums').onclick = null; sel.forEach(j => { const x = $('nums').querySelector(`[data-k="${j}"]`); x.classList.remove('sel', 'hint'); x.classList.add('ten'); });
            setMsg(`Yes! ${t[a]} + ${t[c]} = 10!`, 'good'); fb(`Yes! ${t[a]} plus ${t[c]} makes 10!`, 0.95); nextUp(1200).then(res); return;
          }
          wrong++; shakeEl($('nums'));
          const big = Math.max(t[right[0]], t[right[1]]);   // Nov 18: point him at one number of the pair
          setMsg(`${t[a]} + ${t[c]} = ${sm}. That’s not 10. Look at the ${big}. Which number goes with ${big} to make 10?`, 'try'); fb(`That's ${sm}, not 10. Look at the ${big}. What goes with ${big} to make 10?`, 0.9);
          setTimeout(() => { sel = []; $('nums').querySelectorAll('button').forEach(x => x.classList.remove('sel')); if (wrong >= 2) right.forEach(j => $('nums').querySelector(`[data-k="${j}"]`).classList.add('hint')); }, 700);
        };
      });
      const pair = sel, other = t[3 - pair[0] - pair[1]];
      mark('Make a 10', `Find the 10 in ${t.join(' + ')}`, wrong === 0, picks[0], `${t[right[0]]} + ${t[right[1]]}`, null, { text: `Which two numbers in ${t.join(' + ')} make 10?` }, picks);
      $('tenLine').innerHTML = `<div class="ls-fact">10 + ${other} = ?</div>`;
      say(`10 plus ${other}. What's the answer?`, 0.9);
      const r = await L_numpad(s, { hint: `Start at 10 and count on ${other} more.` });
      mark('Make a 10', t.join(' + '), r.ok, r.typed, String(s), null, { text: `${t.join(' + ')}: he made 10 first (${t[pair[0]]} + ${t[pair[1]]}), then added ${other}.` }, r.attempts);
      done();
    }));
    partDone(firstTry('Make a 10') + '.');
  };
  const addP = async () => {
    const n = d.adds.length;
    await each(n, i => new Promise(async done => {
      const t = d.adds[i], s = L_sum(t); let helped = false;
      app.innerHTML = L_exactTag() + head('Add the three numbers.') + L_count(i, n, 'Problem')
        + `<div class="ls-add">${t.map((v, k) => `<span style="color:${L_ADDCOL[k]}">${v}</span>`).join('<i>+</i>')}<i>=</i>?</div><button class="btn ls-help" id="dotsBtn">🆘 Show me dots</button><div id="dotsBox"></div><div id="io"></div>`;
      say(`What is ${t.join(' plus ')}?`, 0.9);
      $('dotsBtn').onclick = () => { helped = true; $('dotsBtn').remove(); $('dotsBox').innerHTML = L_dots(t); fb(L_tenPair(t) ? 'Look for two numbers that make 10!' : 'Start with the biggest number and count on.', 0.95); };
      const r = await L_numpad(s, { hint: L_tenPair(t) ? 'Look for two numbers that make 10 first.' : 'Start with the biggest number and count on.' });
      mark('Add', t.join(' + '), r.ok, r.typed, String(s), null, { text: `What is ${t.join(' + ')}?${helped ? ' (He opened the dots to help.)' : ''}` }, r.attempts);
      done();
    }));
    partDone(firstTry('Add') + '.');
  };
  PARTS = [];
  if (d.facts.length) PARTS.push({ name: 'Use the Fact', run: factP });
  if (d.tens.length) PARTS.push({ name: 'Make a 10', run: tenP });
  if (d.adds.length) PARTS.push({ name: 'Add', run: addP });
  return { intro: `${d.heading}: add three numbers!` };
};

/* ---------- Count On (Nov 19, 2026) ---------- */
const L_nlButtons = top => Array.from({ length: Math.max(20, top) + 1 }, (_, k) => `<button data-v="${k}">${k}</button>`).join('');
const L_probHtml = x => x.down ? `<div class="ls-stack"><span>${x.n[0]}</span><span>+ ${x.n[1]}</span><span class="bar"></span></div>` : `<div class="ls-add">${x.n[0]}<i>+</i>${x.n[1]}<i>=</i>?</div>`;
LT.counton.run = () => {
  const d = SD;
  const lineP = async () => {
    const n = d.line.length;
    await each(n, i => new Promise(async done => {
      const [a, b] = d.line[i].n, s = a + b, big = Math.max(a, b), small = Math.min(a, b), starts = []; let hopWrong = 0;
      app.innerHTML = L_exactTag() + head('Start at the bigger number. Then hop!') + L_count(i, n, 'Problem')
        + L_probHtml(d.line[i]) + `<div class="ls-nl" id="nl">${L_nlButtons(s)}</div><div id="io"><div class="message" id="msg">Tap the number you start on.</div></div>`;
      const btn = v => $('nl').querySelector(`[data-v="${v}"]`);
      say(`${a} plus ${b}. Which number do you start on? Tap it on the number line.`, 0.9);
      // 1. where to start (graded on the first tap)
      await new Promise(res => {
        $('nl').onclick = e => {
          const t = e.target.closest('[data-v]'); if (!t) return; const v = +t.dataset.v; starts.push(String(v));
          if (v === big) { $('nl').onclick = null; t.classList.remove('hint'); t.classList.add('start'); setMsg(`Yes! Start at ${big}.`, 'good'); fb(`Yes! Start at ${big}.`, 0.95); nextUp(1000).then(res); return; }
          shakeEl(t); t.classList.add('no'); setTimeout(() => t.classList.remove('no'), 700);
          const m = v === small ? `You could start at ${small}, but ${big} is bigger. Start at the bigger number, so you count less!` : `Start at one of the numbers in ${a} + ${b}. Which one is bigger?`;
          setMsg(m, 'try'); fb(m, 0.9);
          if (starts.length >= 2) btn(big).classList.add('hint');
        };
      });
      mark('Count On', `Where to start: ${a} + ${b}`, starts.length === 1, starts[0], String(big), null, { text: `${a} + ${b}: which number does he start on? (the bigger one)` }, starts);
      // 2. hop one at a time (not graded; wrong hops go in the note)
      if (small) {
        let at = big;
        setMsg(`Now count on ${small}. Hop one number at a time.`, ''); say(`Now count on ${small}. Hop one number at a time.`, 0.9);
        await new Promise(res => {
          $('nl').onclick = e => {
            const t = e.target.closest('[data-v]'); if (!t) return; const v = +t.dataset.v;
            if (v === at + 1) {
              at = v; const h = at - big; t.classList.remove('hint'); t.classList.add('hop'); t.dataset.hop = h; fb(String(v), 1);
              if (h === small) { $('nl').onclick = null; setMsg(`${small} hop${small > 1 ? 's' : ''}! You landed on ${at}.`, 'good'); nextUp(1200).then(res); }
              else setMsg(`${v}. That’s ${h}. Keep hopping!`, 'good');
              return;
            }
            if (v <= at) return;   // one he already did
            hopWrong++; shakeEl(t); setMsg(`Hop to the very next number: ${at + 1}.`, 'try'); fb(`Hop to the next number. ${at + 1}.`, 0.9);
            if (hopWrong >= 2) btn(at + 1).classList.add('hint');
          };
        });
      }
      // 3. the answer (graded)
      say(`So, ${a} plus ${b} is?`, 0.9);
      const r = await L_numpad(s, { hint: 'Look where you landed on the number line.' });
      mark('Count On', `${a} + ${b}`, r.ok, r.typed, String(s), null, { text: `${a} + ${b}: he started at ${big} and hopped ${small}${hopWrong ? ` (${hopWrong} wrong hop${hopWrong > 1 ? 's' : ''} on the way)` : ''}.` }, r.attempts);
      done();
    }));
    partDone(firstTry('Count On') + '.');
  };
  const addP = async () => {
    const n = d.adds.length;
    await each(n, i => new Promise(async done => {
      const x = d.adds[i], [a, b] = x.n, s = a + b, big = Math.max(a, b), small = Math.min(a, b); let helped = false;
      app.innerHTML = L_exactTag() + head('Add. Start at the bigger number and count on.') + L_count(i, n, 'Problem') + L_probHtml(x)
        + `<button class="btn ls-help" id="nlBtn">🆘 Show me the number line</button><div id="nlBox"></div><div id="io"></div>`;
      say(`What is ${a} plus ${b}?`, 0.9);
      $('nlBtn').onclick = () => { helped = true; $('nlBtn').remove(); $('nlBox').innerHTML = `<div class="ls-nl static">${L_nlButtons(s)}</div>`; $('nlBox').querySelector(`[data-v="${big}"]`).classList.add('start'); fb(`Start at ${big}. Count on ${small}.`, 0.95); };
      const r = await L_numpad(s, { hint: `Start at ${big} and count on ${small}.` });
      mark('Add', `${a} + ${b}`, r.ok, r.typed, String(s), null, { text: `What is ${a} + ${b}?${x.down ? ' (stacked)' : ''}${helped ? ' (He opened the number line to help.)' : ''}` }, r.attempts);
      done();
    }));
    partDone(firstTry('Add') + '.');
  };
  PARTS = [];
  if (d.line.length) PARTS.push({ name: 'Count On', run: lineP });
  if (d.adds.length) PARTS.push({ name: 'Add', run: addP });
  return { intro: `${d.heading}: start at the bigger number and count on!` };
};

/* ---------- Compare Chart (Nov 18, 2026) ---------- */
function L_pick(choices) {
  return new Promise(res => {
    $('io').innerHTML = `<div class="ls-choices row2" id="ch">${choices.map((c, i) => `<button data-c="${i}">${L_esc(c)}</button>`).join('')}</div><div class="message" id="msg"></div>`;
    $('ch').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; $('ch').querySelectorAll('button').forEach(x => x.disabled = true); b.classList.add('right'); setMsg('Got it!', 'good'); fb('Got it!', 1); nextUp(900).then(() => res(choices[+b.dataset.c])); };
  });
}
LT.compare.run = () => {
  const d = SD, run = Date.now().toString(36), got = d.rows.map(() => d.cols.map(() => null));
  const chart = (ri, ci) => `<table class="ls-cmp"><tr><th>${L_esc(d.rowHead || 'Characters')}</th>${d.cols.map((c, k) => `<th class="${k === ci ? 'now' : ''}">${L_esc(c.q)}</th>`).join('')}</tr>${d.rows.map((r, i) => `<tr><td class="nm${i === ri ? ' now' : ''}">${L_esc(r.name)}</td>${d.cols.map((c, k) => { const g = got[i][k]; return `<td class="${i === ri && k === ci ? 'cur' : ''}">${g ? (g.img ? `<img src="${g.img}" alt="his writing">` : L_esc(g.text)) : ''}</td>`; }).join('')}</tr>`).join('')}</table>`;
  const rowPart = ri => async () => {
    const r = d.rows[ri], who = r.name, nC = d.cols.length;
    if (d.say) await L_mic();
    await each(nC, ci => new Promise(async done => {
      const c = d.cols[ci], q = c.q, ask = `${who}. ${q}`;
      if (c.choices.length) {
        app.innerHTML = L_exactTag() + head(`<b>${L_esc(who)}</b>: ${L_esc(q)}`) + chart(ri, ci) + `<button class="btn" id="hearQ">${SPK}Hear the question</button><div id="io"></div>`;
        const sq = () => say(`${ask} ${c.choices.join(', or ')}?`, 0.9); $('hearQ').onclick = sq; sq();
        const ans = r.ans[ci];
        if (ans) {
          const x = await L_choose(c.choices, ans, { row: true, hint: 'Not quite. Think about what happened in the story.' });
          got[ri][ci] = { text: ans };
          mark(who, `${who}: ${q}`, x.ok, x.typed, ans, null, { text: `${who}: ${q}`, choices: c.choices }, x.picks);
        } else {
          const pick = await L_pick(c.choices); got[ri][ci] = { text: pick };
          mark(who, `${who}: ${q}`, true, pick, '', null, { text: `${who}: ${q} He picked “${pick}”.`, choices: c.choices }, [pick]); L_free();
        }
        return done();
      }
      let clip = null, heard = false;
      if (d.say) {
        app.innerHTML = L_exactTag() + head(`<b>${L_esc(who)}</b>: ${L_esc(q)} Say your answer out loud.`) + chart(ri, ci) + `<button class="btn" id="hearQ">${SPK}Hear the question</button><div class="message" id="msg"></div><div id="lsSay"></div>`;
        $('hearQ').onclick = () => say(ask, 0.9); say(`${ask} Say your answer out loud.`, 0.9);
        const rd = await L_read({ minMs: 1500, label: 'I said it 🗣️', nudge: 'I’m listening… say your answer!' }); clip = rd.clip; heard = rd.heard;
      }
      app.innerHTML = L_exactTag() + head(`Now write a few words: <b>${L_esc(who)}</b>, ${L_esc(q)}`) + chart(ri, ci)
        + (d.bank.length ? `<div class="bank">${d.bank.map(w => `<span class="pill show">${L_esc(w)}</span>`).join('')}</div>` : '') + '<div id="lsPad"></div>';
      if (!d.say) say(`${ask} Write a few words.`, 0.9);
      const p = await L_pad({ text: 'kind', guide: false, fsMax: 70, H: 190, label: 'your answer', check: false });
      got[ri][ci] = { img: p.img };
      mark(who, `${who}: ${q}`, true, '', '', null, { img: p.img, text: `${d.say ? 'He said his answer out loud, then wrote it' : 'He wrote his answer'}: ${who}, ${q}${L_padNote(p, false)}`, clips: clip ? L_keepClip('compare', run, ri * 10 + ci, clip) : undefined }, [d.say ? (heard ? 'said it out loud, then wrote it' : 'wrote it') : 'wrote it']); L_free();
      done();
    }));
    if (d.say) stopMic();
    partDone(`${who}: done!`);
  };
  PARTS = d.rows.map((r, i) => ({ name: r.name, run: rowPart(i) }));
  return { intro: `${d.heading}: fill in the chart for ${d.rows.map(r => r.name).join(' and ')}.` };
};


/* ---------- Silent e Detective (Nov 18, 2026) ---------- */
const L_seWord = (w, vi, eNew) => { const ei = w.length - 1; return `<span class="ls-se">${[...w].map((c, i) => `<span class="${i === vi ? 'v' : i === ei && c === 'e' && vi >= 0 ? 'e' + (eNew ? ' new' : '') : ''}">${L_esc(c)}</span>`).join('')}</span>`; };
const L_seWhy = x => x.ok ? `Yes! ${x.w}: ${x.v === 'a' || x.v === 'e' || x.v === 'i' || x.v === 'o' ? 'an' : 'a'} ${x.v}, then a letter, then e at the end. The e is quiet and makes the ${x.v} say its name.`
  : x.heart ? `${x.w} has an e at the end, but the ${x.v} doesn't say its name. ${x.w} is a heart word. It breaks the rule, so it's not a silent e word.`
  : !x.end ? `The e in ${x.w} isn't at the end. It says e, like in egg. That's not a silent e.`
  : `The e in ${x.w} is at the end, but there's no vowel, then one letter, then e. That's not a silent e.`;
const L_seSay = t => t.replace(/the ([aeiou]) (say|doesn)/g, (m, v, r) => `the ${letterName(v)} ${r}`).replace(/(an?) ([aeiou]), then/, (m, a, v) => `${a} ${letterName(v)}, then`);
LT.silente.run = () => {
  const d = SD;
  const learnP = async () => {
    const n = d.pairs.length;
    await each(n, i => new Promise(async done => {
      const p = d.pairs[i], x = L_silentE(p.b);
      app.innerHTML = L_exactTag() + head('Add a silent e and listen.') + L_count(i, n, 'Word')
        + `<div id="seW">${L_seWord(p.a, -1)}</div><button class="btn" id="hearA">${SPK}Hear it</button><button class="btn big primary" id="addE">✨ Add a silent e</button><div class="message" id="msg"></div>`;
      $('hearA').onclick = () => playWord(p.a); await playWord(p.a);
      await new Promise(r => { $('addE').onclick = r; });
      $('seW').innerHTML = L_seWord(p.b, x.vi, true); $('addE').remove();
      $('hearA').onclick = async () => { await playWord(p.a); await wait(300); playWord(p.b); };
      setMsg(`${p.a} → ${p.b}. The e is quiet. It makes the ${x.v} say its name!`, 'good');
      await playWord(p.a); await wait(300); await playWord(p.b); await fb(`The e is quiet. It makes the ${letterName(x.v)} say its name.`, 0.9);
      mark('Learn It', `${p.a} → ${p.b}`, true, p.b, p.b, null, { text: `He added a silent e: ${p.a} became ${p.b}.` }, [p.b]); L_free();
      await nextUp(600); done();
    }));
    if (d.heart.length) {
      app.innerHTML = L_exactTag() + head(`${L_HEART(26)} Watch out! These words break the rule.`)
        + `<div>${d.heart.map(w => `<button class="btn" data-hw="${L_esc(w)}" style="font:700 clamp(34px,6vw,54px) Andika,sans-serif;margin:6px">${L_esc(w)}</button>`).join('')}</div>`
        + `<div class="message try">They have an e at the end, but the vowel doesn’t say its name. They’re heart words, not silent e words. Tap one to hear it.</div><button class="btn big primary" id="gotIt">Got it 👍</button>`;
      app.querySelectorAll('[data-hw]').forEach(b => b.onclick = () => playWord(b.dataset.hw));
      await fb(`Watch out! ${d.heart.join(', ')}. They have an e at the end, but the vowel doesn't say its name. They're heart words.`, 0.85);
      await new Promise(r => { $('gotIt').onclick = r; });
    }
    partDone('Now you know how a silent e works!');
  };
  const detP = async () => {
    const n = d.words.length;
    await each(n, i => new Promise(async done => {
      const x = d.words[i];
      app.innerHTML = L_exactTag() + head('Does it have a silent e?') + L_count(i, n, 'Word')
        + `<div id="seW">${L_seWord(x.w, -1)}</div><button class="btn" id="hearW">${SPK}Hear it</button>`
        + `<div class="ls-choices row2" id="ch"><button data-a="1">Yes, silent e</button><button data-a="0">No</button></div><div id="why"></div>`;
      $('hearW').onclick = () => playWord(x.w); await playWord(x.w); fb('Does it have a silent e?', 0.95);
      const pick = await new Promise(r => { $('ch').onclick = e => { const b = e.target.closest('[data-a]'); if (b) { $('ch').onclick = null; r(b.dataset.a === '1'); } }; });
      const right = pick === x.ok;
      $('ch').querySelectorAll('button').forEach(b => { b.disabled = true; if ((b.dataset.a === '1') === x.ok) b.classList.add('right'); else b.classList.add('wrong'); });
      $('seW').innerHTML = L_seWord(x.w, x.ok ? x.vi : -1);
      const why = L_seWhy(x).replace(/^Yes! /, '');
      $('why').innerHTML = `<div class="ls-checks"><div class="${x.end ? 'y' : 'n'}">The e is at the end</div><div class="${x.vce ? 'y' : 'n'}">A vowel, one letter, then e</div><div class="${x.ok ? 'y' : 'n'}">The vowel says its name${x.heart ? ` (no: ${L_esc(x.w)} is a heart word ${L_HEART(16)})` : ''}</div></div>`
        + `<div class="message ${right ? 'good' : 'try'}">${right ? 'You got it! ' : 'Not this time. '}${L_esc(why)}</div><button class="btn big primary" id="seNext" style="display:block;margin:10px auto 0">Next →</button>`;
      fb((right ? 'You got it! ' : 'Not this time. ') + L_seSay(why), 0.9);
      mark('Detective', `Does ${x.w} have a silent e?`, right, pick ? 'yes' : 'no', x.ok ? 'yes' : 'no', null, { text: `${x.w}: ${why}` }, [pick ? 'yes' : 'no']);
      await new Promise(r => { $('seNext').onclick = r; });
      done();
    }));
    partDone(firstTry('Detective') + '.');
  };
  PARTS = [];
  if (d.pairs.length || d.heart.length) PARTS.push({ name: 'Learn It', run: learnP });
  if (d.words.length) PARTS.push({ name: 'Detective', run: detP });
  return { intro: 'Silent e Detective: what makes a silent e, and the heart words that break the rule.' };
};


/* ---------- Count the Syllables (Dec 1, 2026) ---------- */
LT.syllables.run = () => {
  const d = SD, n = d.words.length, PART = 'Count the Syllables';
  const countP = async () => {
    await each(n, i => new Promise(async done => {
      const x = d.words[i], np = x.parts.length, show = (sp) => sp ? x.parts.map(p => d.soft ? L_syWord(p) : L_esc(p)).join('<i class="sy-dot">·</i>') : (d.soft ? L_syWord(x.w) : L_esc(x.w));
      app.innerHTML = L_exactTag() + head('Say the word. Clap each part. How many syllables do you hear?') + L_count(i, n, 'Word')
        + `<div class="big-word" id="syW">${show(false)}</div>
        <div class="row" style="justify-content:center"><button class="btn" id="hear">${SPK}Hear it</button><button class="btn" id="slow">🐢 Say it slowly</button></div>
        <div class="sy-clap"><button class="btn big sy-cb" id="clap">👏 Clap</button><div class="sy-claps" id="claps" aria-live="polite"></div><button class="btn small" id="clr" aria-label="Start the claps over">↺</button></div>
        <div id="io"></div>`;
      let claps = 0;
      const drawClaps = () => { $('claps').innerHTML = claps ? Array.from({ length: claps }, () => '<span>👏</span>').join('') : '<small>Tap 👏 for each part you hear</small>'; };
      drawClaps();
      $('clap').onclick = () => { if (claps < 6) claps++; drawClaps(); const c = $('claps').lastElementChild; if (c) c.classList.add('pop'); };
      $('clr').onclick = () => { claps = 0; drawClaps(); };
      $('hear').onclick = () => say(x.w, 0.85);
      $('slow').onclick = () => say(x.w, 0.45);
      say(`${x.w}. How many syllables?`, 0.85);
      const r = await L_choose(['1', '2', '3', '4'], String(np), { row: true, hint: 'Not quite. Say it slowly and clap each part.' });
      $('syW').innerHTML = show(true);
      $('io').innerHTML = `<div class="message good">${L_esc(x.parts.join(' · '))}: ${np} syllable${np > 1 ? 's' : ''}${d.soft && /c[eiy]/i.test(x.w) ? '. The purple c says /s/!' : ''}</div>`;
      fb(`${np === 1 ? x.w : x.parts.join(', ')}. ${np} syllable${np > 1 ? 's' : ''}.`, 0.85);
      mark(PART, x.w, r.ok, r.typed, String(np), null, { text: `${x.w} = ${x.parts.join(' · ')} (${np}). He clapped ${claps} time${claps === 1 ? '' : 's'}.` }, r.picks);
      await nextUp(1800);
      done();
    }));
    partDone(firstTry(PART) + '.');
  };
  if (!document.getElementById('syCss')) { const s = document.createElement('style'); s.id = 'syCss'; s.textContent = `
    .sy-clap { display:flex; align-items:center; justify-content:center; gap:12px; margin:12px 0; flex-wrap:wrap; }
    .sy-cb { font-size:30px !important; min-width:180px; }
    .sy-claps { min-width:180px; min-height:52px; display:flex; align-items:center; justify-content:center; gap:4px; font-size:36px; border:2px dashed var(--line); border-radius:16px; padding:2px 10px; }
    .sy-claps small { font:600 15px Fredoka,sans-serif; color:var(--muted); }
    .sy-claps .pop { animation: syPop .35s ease; } @keyframes syPop { 0% { transform:scale(.3); } 70% { transform:scale(1.3); } 100% { transform:scale(1); } }
    .sy-dot { color:#F59E0B; font-style:normal; margin:0 6px; }`; document.head.appendChild(s); }
  PARTS = [{ name: PART, run: countP }];
  return { intro: `${d.heading}: count the syllables in ${n} word${n > 1 ? 's' : ''}.` };
};


/* ---------- Puppet Show (Dec 1, 2026): just for fun ---------- */
function P_css() {
  if (document.getElementById('pupCss')) return;
  const s = document.createElement('style'); s.id = 'pupCss'; s.textContent = `
  .pp-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:14px; width:min(900px,94vw); margin:10px auto; }
  .pp-card { display:flex; flex-direction:column; align-items:center; gap:6px; padding:18px 10px; border-radius:22px; border:3px solid var(--line); background:var(--surface-2); color:var(--ink); font:700 24px Fredoka,sans-serif; cursor:pointer; touch-action:manipulation; }
  .pp-card .em { font-size:64px; line-height:1; } .pp-card small { font:600 15px Andika,sans-serif; color:var(--muted); }
  .pp-card.on { border-color:var(--good); background:var(--good-bg); } .pp-card:disabled { opacity:.35; cursor:default; }
  .pp-chips { display:flex; flex-wrap:wrap; gap:12px; justify-content:center; width:min(900px,94vw); margin:10px auto; }
  .pp-chips button { font:700 24px Fredoka,sans-serif; padding:14px 22px; border-radius:18px; border:3px solid var(--line); background:var(--surface-2); color:var(--ink); cursor:pointer; touch-action:manipulation; }
  .pp-chips button:disabled { opacity:.35; }
  .pp-pup { display:flex; flex-direction:column; align-items:center; position:relative; }
  .pp-paper { width:190px; height:220px; background:#fff; border-radius:8px; box-shadow:0 0 0 3px #CBD5E1; overflow:hidden; display:grid; place-items:center; transition:border-radius .35s ease, box-shadow .35s ease; position:relative; }
  .pp-paper img { width:100%; height:100%; object-fit:contain; display:block; }
  .pp-paper.cut { box-shadow:0 0 0 6px #fff, 0 8px 18px rgba(0,0,0,.45); }
  .pp-paper .dash { position:absolute; inset:8px; border:3px dashed #94A3B8; border-radius:inherit; pointer-events:none; }
  .pp-paper.cut .dash { display:none; }
  .pp-stick { width:30px; height:0; background:linear-gradient(90deg,#E9C48A,#F5D9A8,#D9AE6C); border:2px solid #B45309; border-radius:0 0 12px 12px; transition:height .5s ease; margin-top:-24px; position:relative; z-index:-1; }
  .pp-stick.on { height:150px; }
  .pp-tape { position:absolute; top:204px; left:50%; width:80px; height:24px; margin-left:-40px; z-index:2; background:rgba(226,232,240,.85); border:1px solid #94A3B8; transform:rotate(-6deg) scale(0); transition:transform .3s ease; }
  .pp-tape.b { top:188px; transform:rotate(5deg) scale(0); } .pp-actor .pp-tape { top:160px; } .pp-actor .pp-tape.b { top:146px; } .pp-tape.on { transform:rotate(-6deg) scale(1); } .pp-tape.b.on { transform:rotate(5deg) scale(1); }
  .pp-name { font:700 20px Fredoka,sans-serif; margin-top:6px; text-align:center; }
  .pp-snip { position:absolute; font-size:34px; animation:ppSnip .5s ease; pointer-events:none; } @keyframes ppSnip { 0% { transform:scale(.4) rotate(-30deg); opacity:0; } 50% { transform:scale(1.3) rotate(20deg); opacity:1; } 100% { transform:scale(1) rotate(0); opacity:0; } }
  .pp-bubble { background:#fff; color:#1F2937; border-radius:22px; padding:12px 18px; font:400 24px Andika,sans-serif; max-width:min(560px,90vw); position:relative; margin:8px auto; text-align:center; }
  .pp-bubble:after { content:''; position:absolute; bottom:-14px; left:50%; margin-left:-12px; border:12px solid transparent; border-top-color:#fff; border-bottom:0; }
  .pp-bubble.side:after { bottom:auto; top:50%; left:-14px; margin:-12px 0 0; border:12px solid transparent; border-right-color:#fff; border-left:0; }
  .pp-bubble .blank { display:inline-block; width:110px; border-bottom:3px solid #94A3B8; }
  .pp-stage { position:relative; width:min(900px,96vw); height:min(480px,62vh); margin:8px auto; border-radius:22px; overflow:hidden; background:linear-gradient(#1E293B,#334155 70%,#7C2D12 70%,#9A3412); border:4px solid #B45309; touch-action:none; }
  .pp-stage .floor { position:absolute; left:0; right:0; bottom:0; height:30%; background:repeating-linear-gradient(90deg,#9A3412 0 60px,#7C2D12 60px 64px); }
  .pp-stage .lamp { position:absolute; top:-40px; width:220px; height:300px; background:radial-gradient(ellipse at top, rgba(253,224,71,.35), transparent 70%); }
  .pp-cur { position:absolute; top:0; bottom:0; width:51%; background:repeating-linear-gradient(90deg,#991B1B 0 26px,#B91C1C 26px 52px); transition:transform 1.4s ease; z-index:5; box-shadow:inset 0 -20px 30px rgba(0,0,0,.4); }
  .pp-cur.l { left:0; } .pp-cur.r { right:0; } .pp-stage.open .pp-cur.l { transform:translateX(-92%); } .pp-stage.open .pp-cur.r { transform:translateX(92%); }
  .pp-valance { position:absolute; top:0; left:0; right:0; height:34px; background:repeating-radial-gradient(circle at 26px -6px,#7F1D1D 0 24px,#991B1B 24px 30px); z-index:6; }
  .pp-actor { position:absolute; bottom:-330px; width:170px; transform:translateX(-50%); transition:bottom .8s ease; z-index:3; cursor:grab; }
  .pp-actor .pp-paper { width:150px; height:175px; } .pp-actor .pp-stick.on { height:140px; }
  .pp-stage.open .pp-actor { bottom:-40px; }
  .pp-actor.talk { animation:ppTalk .45s ease-in-out infinite; }
  @keyframes ppTalk { 0%,100% { transform:translateX(-50%) translateY(0) rotate(0); } 25% { transform:translateX(-50%) translateY(-16px) rotate(-4deg); } 75% { transform:translateX(-50%) translateY(-8px) rotate(4deg); } }
  .pp-say { position:absolute; top:46px; z-index:4; max-width:46%; font-size:20px; padding:8px 14px; transform:translateX(-50%); }
  .pp-sign { position:absolute; inset:0; display:grid; place-items:center; z-index:7; font:700 clamp(28px,5vw,48px) Fredoka,sans-serif; color:#FDE047; text-shadow:0 3px 0 #7F1D1D; text-align:center; pointer-events:none; }
  .pp-real { border:3px dashed #F59E0B; border-radius:18px; padding:12px 18px; width:min(700px,94vw); margin:12px auto; background:var(--surface-2); }
  .pp-real ol { margin:6px 0 0; padding-left:26px; font:400 20px Andika,sans-serif; line-height:1.6; }
  `; document.head.appendChild(s);
}
const P_pupHtml = (img, name, { cut = false, stick = false, tape = 0, id = '' } = {}) => `<div class="pp-pup"${id ? ` id="${id}"` : ''}><div class="pp-paper${cut ? ' cut' : ''}" style="${cut ? 'border-radius:46% 46% 40% 40%' : ''}"><img src="${img}" alt="${L_esc(name)} puppet"><span class="dash"></span></div><i class="pp-tape${tape > 0 ? ' on' : ''}"></i><i class="pp-tape b${tape > 1 ? ' on' : ''}"></i><div class="pp-stick${stick ? ' on' : ''}"></div>${name ? `<div class="pp-name">${L_esc(name)}</div>` : ''}</div>`;
const P_cap = s => s.charAt(0).toUpperCase() + s.slice(1);
/* crop a drawing to the part he drew on (plus a little white), so the puppet fills the paper */
function P_trim(url) {
  return new Promise(res => {
    if (!url) return res(url);
    const im = new Image();
    im.onload = () => {
      try {
        const W = im.width, H = im.height, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
        const x = cv.getContext('2d'); x.drawImage(im, 0, 0); const px = x.getImageData(0, 0, W, H).data;
        let x0 = W, y0 = H, x1 = -1, y1 = -1;
        for (let y = 0; y < H; y++) for (let i = 0; i < W; i++) { const k = (y * W + i) * 4; if (px[k] < 225 || px[k + 1] < 225 || px[k + 2] < 225) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
        if (x1 < 0) return res(url);
        const pad = 14; x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(W - 1, x1 + pad); y1 = Math.min(H - 1, y1 + pad);
        const o = document.createElement('canvas'); o.width = x1 - x0 + 1; o.height = y1 - y0 + 1;
        const ox = o.getContext('2d'); ox.fillStyle = '#fff'; ox.fillRect(0, 0, o.width, o.height); ox.drawImage(cv, x0, y0, o.width, o.height, 0, 0, o.width, o.height);
        res(o.toDataURL('image/jpeg', 0.85));
      } catch (e) { res(url); }
    };
    im.onerror = () => res(url); im.src = url;
  });
}
/* play a recording of him and wait until it ends (no 5-second cap, his lines can be long) */
function P_play(url) {
  if (canTalk) speechSynthesis.cancel();
  return new Promise(res => { let done = false; const end = () => { if (!done) { done = true; res(); } }; const a = new Audio(url); a.onended = a.onerror = end; a.play().catch(end); setTimeout(end, 25000); });
}
LT.puppets.run = () => {
  const d = SD, run = Date.now().toString(36), pick = { story: null, a: '', b: '' }, pups = {}, lines = [];
  P_css();
  const LINES = () => [
    { who: 'a', ask: `Be ${pick.a}. Tell your problem!`, start: 'Oh no! My problem is', end: '.' },
    { who: 'b', ask: `Be ${pick.b}. Say how you will help!`, start: 'I can help! I will', end: '.' },
    { who: 'a', ask: `Be ${pick.a} again. Say thank you, and how it ended!`, start: 'Thank you! Now', end: '.' }
  ];
  const nameOf = k => k === 'a' ? pick.a : pick.b;
  // 1. Pick a story and two characters
  const pickP = async () => {
    app.innerHTML = L_exactTag() + head('Pick a story for your puppet show!') + `<div class="pp-grid" id="ppS">${d.stories.map((s, i) => `<button class="pp-card" data-i="${i}"><span class="em">${L_esc(s.em)}</span>${L_esc(s.t)}<small>${L_esc(s.chars.join(', '))}</small></button>`).join('')}</div><div class="message" id="msg"></div>`;
    say('Pick a story for your puppet show!', 0.95);
    pick.story = d.stories[await new Promise(r => { $('ppS').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; say(d.stories[+b.dataset.i].t, 0.9); b.classList.add('on'); $('ppS').onclick = null; r(+b.dataset.i); }; })];
    await nextUp(900);
    const chars = pick.story.chars;
    const ask = async (q, not) => {
      app.innerHTML = L_exactTag() + head(L_esc(q)) + `<div style="font:600 18px Fredoka,sans-serif;color:var(--muted);text-align:center">${L_esc(pick.story.em)} ${L_esc(pick.story.t)}</div><div class="pp-chips" id="ppC">${chars.map((c, i) => `<button data-i="${i}"${c === not ? ' disabled' : ''}>${L_esc(P_cap(c))}</button>`).join('')}</div><div class="message" id="msg"></div>`;
      say(q, 0.95);
      const c = chars[await new Promise(r => { $('ppC').onclick = e => { const b = e.target.closest('[data-i]'); if (!b || b.disabled) return; say(chars[+b.dataset.i], 0.9); b.classList.add('right'); $('ppC').onclick = null; r(+b.dataset.i); }; })];
      await nextUp(900); return c;
    };
    pick.a = await ask('Puppet 1: who has a problem?', '');
    pick.b = await ask(`Puppet 2: who helps ${pick.a}?`, pick.a);
    extra.puppets = { story: pick.story.t, a: pick.a, b: pick.b };
    mark('Pick the Puppets', 'Story and characters', true, '', '', null, { text: `${pick.story.t}: ${P_cap(pick.a)} has a problem, and ${pick.b} helps.` }, [pick.story.t, pick.a, pick.b]); L_free();
    partDone(`${P_cap(pick.a)} and ${pick.b}!`);
  };
  // 2. Draw each puppet, cut it out, tape it to a stick
  const makeP = async () => {
    for (const k of ['a', 'b']) {
      const who = nameOf(k), n = k === 'a' ? 1 : 2;
      app.innerHTML = L_exactTag() + head(`Puppet ${n}: draw and color <b>${L_esc(who)}</b>. Make it big!`) + '<div id="lsPad"></div>';
      say(`Puppet ${n}. Draw and color ${who}. Make it big, so it fills the paper!`, 0.95);
      const r = await L_drawPad();
      r.img = await P_trim(r.img);
      pups[k] = r.img;
      // ✂️ cut it out: 4 snips round the corners
      app.innerHTML = L_exactTag() + head(`Cut out ${L_esc(who)}! Tap ✂️ 4 times.`) + `<div style="display:flex;justify-content:center;margin:10px 0">${P_pupHtml(r.img, '', { id: 'ppP' })}</div><div class="row" style="justify-content:center"><button class="btn big primary" id="snip">✂️ Snip!</button></div><div class="message" id="msg"></div>`;
      say(`Cut out ${who}! Tap the scissors 4 times.`, 0.95);
      const paper = $('ppP').querySelector('.pp-paper'), R = ['46% 8px 8px 8px', '46% 46% 8px 8px', '46% 46% 40% 8px', '46% 46% 40% 40%'], SP = [[-10, -10], [160, -10], [160, 190], [-10, 190]];
      for (let s = 0; s < 4; s++) {
        await new Promise(go => { $('snip').onclick = go; });
        paper.style.borderRadius = R[s]; const sn = document.createElement('span'); sn.className = 'pp-snip'; sn.textContent = '✂️'; sn.style.left = SP[s][0] + 'px'; sn.style.top = SP[s][1] + 'px'; paper.appendChild(sn); setTimeout(() => sn.remove(), 520);
        fb(s < 3 ? 'Snip!' : 'All cut out!', 1.05);
      }
      paper.classList.add('cut');
      $('snip').textContent = '🩹 Tape it to a stick!'; setMsg('Now tape it to a craft stick. Tap twice!', 'good'); fb('Now tape it to a craft stick. Tap twice!', 0.95);
      $('ppP').querySelector('.pp-stick').classList.add('on');
      for (let s = 0; s < 2; s++) { await new Promise(go => { $('snip').onclick = go; }); $('ppP').querySelectorAll('.pp-tape')[s].classList.add('on'); fb(s ? 'Done!' : 'Tape!', 1.05); }
      $('snip').disabled = true; setMsg(`${P_cap(who)} is ready for the show!`, 'good'); fb(`${who} is ready for the show!`, 0.95);
      mark('Make the Puppets', `Puppet ${n}: ${who}`, true, '', '', null, { img: r.img, text: `His puppet of ${who}.` }, [who]); L_free();
      await nextUp(1600);
    }
    partDone('Two puppets on sticks!');
  };
  // 3. Say the three lines of the scene (his voice is the show)
  const planP = async () => {
    await L_mic();
    const L = LINES();
    await each(L.length, i => new Promise(async done => {
      const ln = L[i], who = nameOf(ln.who);
      app.innerHTML = L_exactTag() + head(L_esc(ln.ask)) + L_count(i, L.length, 'Line')
        + `<div style="display:flex;align-items:center;justify-content:center;gap:18px;flex-wrap:wrap"><div style="zoom:.62">${P_pupHtml(pups[ln.who], who, { cut: true, stick: true, tape: 2 })}</div><div class="pp-bubble side">${L_esc(ln.start)} <span class="blank"></span>${L_esc(ln.end)}</div></div>
        <button class="btn" id="hearL">${SPK}Hear it</button><div class="message" id="msg"></div><div id="lsSay"></div>`;
      const hint = () => say(`${ln.ask} You can start with: ${ln.start}, blank.`, 0.92);
      $('hearL').onclick = hint; hint();
      const rd = await L_read({ minMs: 1500, label: 'I said it 🗣️', nudge: `I’m listening… be ${who}!` });
      lines[i] = { who: ln.who, clip: rd.clip || null, start: ln.start };
      mark('Plan the Scene', `${P_cap(who)}: ${ln.start} ___${ln.end}`, true, '', '', null, { text: `${P_cap(who)} (line ${i + 1}): ${ln.start} ___${ln.end}${rd.clip ? '' : ' (no recording)'}`, clips: rd.clip ? L_keepClip('puppets', run, i, rd.clip) : undefined }, [rd.heard ? 'said it out loud' : 'said it']); L_free();
      done();
    }));
    stopMic();
    partDone('Your lines are ready. Time for the show!');
  };
  // 4. The puppet show
  const showP = async () => {
    const pos = { a: 30, b: 70 };
    app.innerHTML = L_exactTag() + head(`${L_esc(pick.story ? pick.story.t : d.heading)}: the puppet show!`)
      + `<div class="pp-stage" id="ppStage"><div class="lamp" style="left:10%"></div><div class="lamp" style="left:58%"></div><div class="floor"></div>
          <div class="pp-actor" id="actA" style="left:${pos.a}%">${P_pupHtml(pups.a || '', '', { cut: true, stick: true, tape: 2 })}</div>
          <div class="pp-actor" id="actB" style="left:${pos.b}%">${P_pupHtml(pups.b || '', '', { cut: true, stick: true, tape: 2 })}</div>
          <div class="pp-bubble pp-say" id="saySay" hidden></div>
          <div class="pp-cur l"></div><div class="pp-cur r"></div><div class="pp-valance"></div><div class="pp-sign" id="ppSign">🎭 ${L_esc(P_cap(pick.a || 'Puppet 1'))} and ${L_esc(pick.b || 'Puppet 2')}</div></div>
        <div class="row" style="justify-content:center"><button class="btn big primary" id="ppGo">🎬 Start the show!</button><button class="btn big" id="ppDone" hidden>Done ✓</button></div>
        <div class="message" id="msg">Tip: you can slide your puppets across the stage with your finger.</div>
        ${d.real ? `<div class="pp-real"><b style="font:700 22px Fredoka,sans-serif">✂️ Make real puppets too!</b><ol><li>Get paper, crayons, scissors, tape and craft sticks.</li><li>Draw and color ${L_esc(pick.a || 'your two characters')}${pick.b ? ' and ' + L_esc(pick.b) : ''}.</li><li>Cut them out and tape them to the sticks.</li><li>Put on your show for your family!</li></ol></div>` : ''}`;
    say('Time for the puppet show! Tap Start the show.', 0.95);
    // slide the puppets left and right
    ['A', 'B'].forEach(K => { const el = $('act' + K); let pid = null; el.onpointerdown = e => { pid = e.pointerId; try { el.setPointerCapture(pid); } catch (x) { } }; el.onpointermove = e => { if (e.pointerId !== pid) return; const r = $('ppStage').getBoundingClientRect(); el.style.left = Math.max(10, Math.min(90, (e.clientX - r.left) / r.width * 100)) + '%'; }; el.onpointerup = el.onpointercancel = () => { pid = null; }; });
    const stage = $('ppStage'), sign = $('ppSign');
    const play = async () => {
      $('ppGo').disabled = true; $('ppDone').hidden = true;
      sign.textContent = `🎭 ${P_cap(pick.a || 'Puppet 1')} and ${pick.b || 'Puppet 2'}`; sign.hidden = false;
      await say(`Welcome to the puppet show! ${pick.story ? pick.story.t : ''}. Starring ${pick.a} and ${pick.b}!`, 0.95);
      sign.hidden = true; stage.classList.add('open'); await wait(1600);
      for (const ln of lines) {
        if (!ln) continue;
        const el = $(ln.who === 'a' ? 'actA' : 'actB'), sb = $('saySay');
        el.classList.add('talk'); sb.hidden = false; sb.textContent = `${ln.start} …`; sb.style.left = el.style.left;
        if (ln.clip) await P_play(ln.clip); else { await say(`${nameOf(ln.who)} says: ${ln.start}…`, 0.9); await wait(600); }
        el.classList.remove('talk'); sb.hidden = true; await wait(500);
      }
      stage.classList.remove('open'); await wait(1300);
      sign.textContent = '👏 The End! 👏'; sign.hidden = false; confetti(); fb('The end! What a great show!', 0.95);
      $('ppGo').textContent = '▶ Watch it again'; $('ppGo').disabled = false; $('ppDone').hidden = false;
    };
    $('ppGo').onclick = play;
    await new Promise(r => { $('ppDone').onclick = r; });
    mark('Puppet Show', 'The show', true, '', '', null, { text: `He put on the puppet show: ${pick.story ? pick.story.t : ''}, ${pick.a} and ${pick.b}.` }, ['watched the show']); L_free();
    partDone('Bravo! What a show!');
  };
  PARTS = [{ name: 'Pick the Puppets', run: pickP }, { name: 'Make the Puppets', run: makeP }, { name: 'Plan the Scene', run: planP }, { name: 'Puppet Show', run: showP }];
  return { intro: `${d.heading}: make two puppets and put on a show where one character helps the other solve a problem.` };
};
