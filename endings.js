/* The Study: Add the Ending (Phonics). Added Dec 14, 2026 for the 12/14/26 school day.
   Loaded after vennread.js by index.html and do.html.
   From Stride "Practice What You Know: Ending –ed" (read the word aloud, rewrite it adding –ed and –ing, read the new words aloud).
   Words: one per line. "land" = just add the endings; "run | ran | running" = type the forms yourself (for words that change).
   A line starting with * is the sheet's done example (shown and read to him, not graded).
   Dec 16, 2026 (Stride "Alphabet Addition", Endings –ing and –est (A)): "fast + est" = this word gets only that ending
   ("hop + ing | hopping" if it changes). "Just for Fun" sentences (one per line) are read out loud at the end (recorded).
   On screen, for each word: he reads it out loud, types it with each ending (the base word is shown, the ending is not), then reads
   the new words out loud. Readings are saved for Parent Review. Graded = typed right the first time. */

function EN_parse(words, ends) {
  const E = L_list(ends || 'ed, ing').map(x => x.replace(/^[-–—]/, '').trim().toLowerCase()).filter(Boolean);
  return L_lines(words).map(l => {
    const ex = l.startsWith('*'); if (ex) l = l.slice(1);
    const pm = l.match(/^\s*([A-Za-z']+)\s*\+\s*[-–—]?([A-Za-z]+)\s*(?:\|\s*([A-Za-z']+))?\s*$/);
    if (pm) { const b = pm[1].toLowerCase(), e = pm[2].toLowerCase(); return { base: b, forms: [{ e, w: (pm[3] || b + e).toLowerCase() }], ex, one: true }; }
    const p = l.split('|').map(x => x.trim().toLowerCase()).filter(Boolean); if (!p.length) return null;
    return { base: p[0], forms: E.map((e, i) => ({ e, w: p[i + 1] || p[0] + e })), ex };
  }).filter(Boolean);
}

Object.assign(LT, {
  endings: {
    name: 'Add the Ending', cls: 'phonics',
    help: 'Read a word, then write it again with an ending added (like –ed and –ing), then read the new words out loud. On screen he types each new word; his reading is saved for Parent Review.',
    schools: {
      '2026-12-14': { note: 'Same words as the school sheet “Practice What You Know: Ending –ed”: land (the sheet’s example: landed, landing), jump, park, sort, twist, trust. For each one he reads the word aloud, types it with –ed and with –ing, then reads the words he wrote aloud.', set: () => ({ heading: 'Practice What You Know: Ending –ed', label: 'Ending –ed', ends: 'ed, ing', words: '*land\njump\npark\nsort\ntwist\ntrust', aloud: true }) },
      '2026-12-16': { note: 'Same words as the school sheet “Endings –ing and –est (A): Alphabet Addition”: kick + ing (the sheet’s example: kicking), fast + est, wish + ing, rest + ing, fresh + est, strong + est, bark + ing. For each one he reads the word aloud, types the new word, then reads it aloud. Then “Just for Fun”: he reads the sheet’s 2 sentences aloud (recorded).', set: () => ({ heading: 'Alphabet Addition', label: 'Endings –ing and –est', ends: 'ing, est', words: '*kick + ing\nfast + est\nwish + ing\nrest + ing\nfresh + est\nstrong + est\nbark + ing', fun: 'They are camping and fishing.\nThat was the quickest trip!', aloud: true }) }
    },
    own: () => ({ heading: 'Add the Ending', label: 'Ending –ed', ends: 'ed, ing', words: '*help\nlock\nmelt\nkick\npaint', aloud: true }),
    fields: () => [
      { k: 'heading', label: 'Title', type: 'text' },
      { k: 'label', label: 'Lesson (optional)', type: 'text' },
      { k: 'ends', label: 'Endings', type: 'text', help: 'Separate with commas: ed, ing (or s, ed, ing).' },
      { k: 'words', label: 'Base words', type: 'area', rows: 7, help: 'One per line. Start a line with * for the sheet’s done example (shown, not graded). A word that changes: type the forms after |, like hop | hopped | hopping. Just one ending for a word: fast + est.' },
      { k: 'fun', label: 'Just for Fun sentences (optional)', type: 'area', rows: 2, help: 'One per line. He reads each one out loud at the end.' },
      { k: 'aloud', label: 'Read the words out loud (microphone)', type: 'check' }
    ],
    acts: () => [],
    title: c => (c.heading || '').trim() || 'Add the Ending',
    data: c => ({ heading: LT.endings.title(c), label: (c.label || '').trim(), items: EN_parse(c.words, c.ends), fun: L_lines(c.fun || ''), aloud: !!c.aloud }),
    check: d => d.items.filter(x => !x.ex).length ? '' : 'Type at least one base word.'
  }
});
L_IDS.push('endings');
L_CLASS_OF.endings = 'phonics';

LT.endings.print = (d, exact) => {
  if (d.items.some(x => x.one)) {
    return L_sheetOf(nameDate() + title(d.heading, 'Add the letters to make a word. Write the word, and then read it aloud.', star('#7C3AED'), star('#F59E0B'))
      + `<div style="display:flex;flex-direction:column;gap:20px;padding:14px 40px">${d.items.map((x, i) => `<div style="display:flex;align-items:baseline;gap:22px;font:600 28px Andika,sans-serif"><b style="color:#7C3AED;width:30px">${i + 1}.</b><span style="width:110px">${L_esc(x.base)}</span><span>+</span><span style="width:60px">${L_esc(x.forms[0].e)}</span><span>=</span><span style="flex:1;border-bottom:2px solid #38BDF8;min-height:34px;color:#A21CAF">${x.ex ? L_esc(x.forms[0].w) : ''}</span></div>`).join('')}</div>`
      + (d.fun.length ? `<div style="margin:14px 40px;border:3px dashed #86EFAC;border-radius:18px;padding:12px 20px"><div style="font:700 24px Fredoka,sans-serif;color:#16A34A">Just for Fun</div><div style="font:700 18px Andika,sans-serif;color:#7C3AED">Read the sentences aloud.</div>${d.fun.map(t => `<div style="font:600 24px Andika,sans-serif;margin-top:6px">${L_esc(t)}</div>`).join('')}</div>` : ''), exact, { gap: 10 });
  }
  const E = (d.items[0] || { forms: [] }).forms.map(f => f.e);
  const cell = 'border:2px solid #94A3B8;padding:10px 12px;font:600 24px Andika,sans-serif;height:34px';
  return L_sheetOf(nameDate() + title(d.heading, `Read the word aloud. Then rewrite the word, adding the endings ${E.map(e => '–' + e).join(' and ')}. Read the words you wrote aloud.`, star('#7C3AED'), star('#F59E0B'))
    + `<table style="border-collapse:collapse;margin:10px auto;width:92%"><tr>${['Base Word', ...E.map(e => 'Add –' + e)].map(h => `<th style="${cell};background:#EDE9FE;font-size:20px">${h}</th>`).join('')}</tr>${d.items.map((x, i) => `<tr><td style="${cell}"><b style="color:#7C3AED">${i + 1}.</b> ${L_esc(x.base)}</td>${x.forms.map(f => `<td style="${cell}">${x.ex ? L_esc(f.w) : ''}</td>`).join('')}</tr>`).join('')}</table>`, exact, { gap: 10 });
};

LT.endings.run = () => {
  const d = SD, run = Date.now().toString(36), P = 'Add the Ending', ex = d.items.find(x => x.ex), list = d.items.filter(x => !x.ex);
  const ends = [...new Set(d.items.flatMap(x => x.forms.map(f => f.e)))];
  const pretty = w => { for (const e of ends) if (w.endsWith(e) && w.length > e.length + 1) return `${L_esc(w.slice(0, -e.length))}<span style="color:#7C3AED;text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:5px">${L_esc(e)}</span>`; return L_esc(w); };
  const learn = async () => {
    const x = ex || { base: 'help', forms: ends.map(e => ({ e, w: 'help' + e })) };
    app.innerHTML = L_exactTag() + head(`An ending goes on the end of a word. ${ends.map(e => '–' + e).join(' and ')}!`) + `<div class="s-card" style="text-align:center;font:700 34px Andika,sans-serif;line-height:1.8">${L_esc(x.base)}<br>${x.forms.map(f => `${L_esc(x.base)} + ${L_esc(f.e)} = ${pretty(f.w)}`).join('<br>')}</div><div class="row acts"><button class="btn" id="hearE">${SPK}Hear it again</button><button class="btn big primary" id="go">Got it →</button></div>`;
    const sp = () => say(`${x.base}. ${x.forms.map(f => `Add ${f.e === 'ed' ? 'e d' : [...f.e].join(' ')}: ${f.w}.`).join(' ')} The word stays the same, and the ending goes on the end.`, 0.85);
    $('hearE').onclick = sp; sp();
    await new Promise(r => { $('go').onclick = r; });
    mark('Learn It', `Example: ${x.base}`, true, '', '', null, { text: `The example: ${x.base} → ${x.forms.map(f => f.w).join(', ')}.` }, ['looked at the example']); L_free();
    partDone('Now you try!');
  };
  const doAll = async () => {
    if (d.aloud) await L_mic();
    await each(list.length, i => new Promise(async done => {
      const x = list[i];
      if (d.aloud) {
        app.innerHTML = L_exactTag() + head('Read the word out loud.') + L_count(i, list.length, 'Word') + `<div class="big-word">${L_esc(x.base)}</div><div class="message" id="msg"></div><div id="lsSay"></div><button class="btn ls-help" id="helpW">${SPK}Help: what’s this word?</button>`;
        let helped = false; $('helpW').onclick = () => { listenToken++; helped = true; playWord(x.base); };
        const r = await L_read({ minMs: 500 });
        mark(P, `Read “${x.base}”`, !helped, '', '', null, { text: `He read “${x.base}” out loud.${helped ? ' He tapped for help.' : ''}`, clips: L_keepClip('endings', run, i * 10, r.clip) }, [helped ? 'help: ' + x.base : 'read it']); L_free();
      }
      for (const f of x.forms) {
        app.innerHTML = L_exactTag() + head(`Add <b>–${L_esc(f.e)}</b> to <b>${L_esc(x.base)}</b>. Type the new word.`) + L_count(i, list.length, 'Word') + `<div class="big-word">${L_esc(x.base)} <span style="opacity:.6">+</span> <span style="color:#7C3AED">${L_esc(f.e)}</span></div><button class="btn" id="hearW">${SPK}Hear the new word</button><div id="io"></div>`;
        const hw = () => say(`Add ${[...f.e].join(' ')} to ${x.base}. Type ${f.w}.`, 0.85); $('hearW').onclick = hw; hw();
        const r = await freeType({ answer: f.w, hint: `Not quite. Start with ${x.base}, then add ${f.e} at the end.` });
        mark(P, `${x.base} + ${f.e}`, r.ok, r.typed, f.w, f.w, { text: `He added –${f.e} to “${x.base}”.` }, r.attempts);
      }
      if (d.aloud) {
        app.innerHTML = L_exactTag() + head('Read the words you wrote out loud.') + L_count(i, list.length, 'Word') + `<div class="big-word" style="line-height:1.5">${x.forms.map(f => pretty(f.w)).join('<br>')}</div><div class="message" id="msg"></div><div id="lsSay"></div>`;
        const r = await L_read({ minMs: 1200 });
        mark(P, `Read ${x.forms.map(f => f.w).join(', ')}`, true, '', '', null, { text: `He read the words he wrote: ${x.forms.map(f => f.w).join(', ')}.`, clips: L_keepClip('endings', run, i * 10 + 1, r.clip) }, [r.heard ? 'read them (microphone heard him)' : 'tapped “I read it”']); L_free();
        setMsg('Great reading!', 'good'); await wait(400);
      }
      done();
    }));
    if (d.aloud) stopMic();
    partDone(firstTry(P) + '.');
  };
  const fun = async () => {
    await L_mic();
    await each(d.fun.length, i => new Promise(async done => {
      const t = d.fun[i];
      app.innerHTML = L_exactTag() + head('Just for Fun! Read the sentence out loud.') + L_count(i, d.fun.length, 'Sentence') + `<div class="big-word" style="font-size:clamp(28px,5vw,46px);line-height:1.4">${t.split(/(\s+)/).map(w => { const m = w.match(/^([A-Za-z']+)(.*)$/); return m ? pretty(m[1].toLowerCase() === m[1] ? m[1] : m[1]) + L_esc(m[2]) : L_esc(w); }).join('')}</div><div class="message" id="msg"></div><div id="lsSay"></div><button class="btn ls-help" id="helpS">${SPK}Help: read it to me</button>`;
      let helped = false; $('helpS').onclick = () => { listenToken++; helped = true; say(t, 0.85); };
      const r = await L_read({ minMs: 1500 });
      mark('Just for Fun', `Read: ${t}`, !helped, '', '', null, { text: `He read “${t}” out loud.${helped ? ' He tapped for help.' : ''}`, clips: L_keepClip('endings', run, 900 + i, r.clip) }, [helped ? 'help' : r.heard ? 'read it (microphone heard him)' : 'tapped “I read it”']); L_free();
      setMsg('Great reading!', 'good'); await wait(400); done();
    }));
    stopMic(); partDone('Fun reading!');
  };
  PARTS = [{ name: 'Learn It', run: learn }, { name: P, run: doAll }].concat(d.fun && d.fun.length ? [{ name: 'Just for Fun', run: fun }] : []);
  return { intro: `${d.label ? d.label + ': ' : ''}read each word, then add the endings ${ends.map(e => '–' + e).join(' and ')}!` };
};
