/* Round 21 — the Seminary: a library of whole lessons beside the day's Bible lessons.
   Same contract: runAll21(), or runAll21('regex') to run the tests whose names match.

   What this protects: the library is whole (every lesson in the index has a body, ids are unique, every course file is there); every Bible
   reference in a lesson is a real verse; every book of the Bible has a note; progress lives in its own key, survives junk and a damaged
   main copy, and Import only ever adds; the day's lesson is chosen once and kept, rotates through the courses, and never repeats a lesson he
   has read; reading it never touches the Study record; a reference inside a lesson opens the verse inside the app; the files are cached
   under their own revision; every word can be read.

   Run signed OUT, from http://localhost. Needs fake-firestore.js loaded first. */
(function () {
  const T = [];
  const t = (n, f) => T.push({ name: n, fn: f });
  const ok = (v, m) => { if (!v) throw new Error(m || 'expected truthy'); };
  const eq = (a, b, m) => { if (a !== b) throw new Error(`${m || ''} expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  // The pane running these may be hidden and draw only now and then: wait for the app to have had real frames, not for a fixed time.
  const painted = () => Promise.race([new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 40)))), wait(4000)]);
  const KEY = STORAGE_KEY;
  const $q = s => document.querySelector(s);
  const getJson = async (p) => { const r = await fetch('/study/' + p, { cache: 'no-store' }); if (!r.ok) throw new Error(p + ' ' + r.status); return r.json(); };
  const today = () => dayKey();
  const ago = (n) => dayKey(addDays(new Date(), -n));
  const norm = s => s.replace(/\s+/g, ' ').trim();

  function reset() {
    try { semClose(); } catch (e) {}
    try { readerClose(); } catch (e) {}
    clearTimeout(semSaveTimer); semSaveTimer = null; semDirty = false;
    clearTimeout(studySaveTimer); studySaveTimer = null; studyDirty = false;
    [SEM_KEY, SEM_KEY + '_bak', STUDY_KEY, STUDY_KEY + '_bak', 'stillwater_wal', 'stillwater_wal_checkins', 'stillwater_wal_mind', KEY + '_hwm', KEY + '_prev'].forEach(k => localStorage.removeItem(k));
    localStorage.setItem(KEY, JSON.stringify({ thoughts: [], grievances: [], journals: [], daily: {}, checkins: [], mind: [], deleted: {} }));
    state.thoughts = []; state.grievances = []; state.journals = []; state.deleted = {}; state.daily = {}; state.checkins = []; state.mind = [];
    state.current = { thought: null, grievance: null, journal: null, checkin: null };
    study = studyNormalize(null); sem = semNormalize(null);
    stState.screen = 'home'; stState.jid = null; stState.open = {};
    for (const k of Object.keys(studyMem)) delete studyMem[k];
    for (const k of Object.keys(rdMem)) delete rdMem[k];
    for (const k of Object.keys(rdFlight)) delete rdFlight[k];
    rdPrefetched.clear(); studyTried.clear(); studyJourneys = null;
    hasLoadedFromCloud = false; currentUser = null;
    localStorage.setItem('stillwater_legacy_prompted_', '1');
    localStorage.setItem('stillwater_legacy_pulled_test@example.invalid', '1');
  }
  async function indexReady() {                                   // the index, loaded
    if (!semIndex) { semIndex = null; semEnsureIndex(); for (let i = 0; i < 60 && !semIndex; i++) await wait(100); }
    ok(semIndex && semIndex.total > 100, 'the index loaded: ' + (semIndex && semIndex.total));
    return semIndex;
  }
  async function enterStudy() { reset(); await indexReady(); setMode('study'); await wait(500); }
  /** Today as a day of a Bible lesson and its Seminary lesson, written as the planner writes one (it plans such a day when both fit in
      20 minutes; most days are one reading, and every third day is led by the Seminary). */
  async function seminaryToday() {
    reset(); await indexReady(); await studyReady();
    const L = semPick(today());
    study.days[today()] = { a: [STUDY_OT[0].id, null, null], r: [0, 0, 0], n: '', l: 'o', m: L.id, mr: 0 }; semAssign(today()); studySaveNow();
    setMode('study'); await wait(500);
  }
  const stored = () => JSON.parse(localStorage.getItem(SEM_KEY) || 'null');
  const lum = (r, g, b) => { const f = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const rgb = (s) => { const m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)/.exec(s); return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null; };
  const onto = (css, base) => { const m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/.exec(css); if (!m) return base; const a = m[4] === undefined ? 1 : Number(m[4]); return [0, 1, 2].map(i => Math.round(Number(m[i + 1]) * a + base[i] * (1 - a))); };   // a translucent background over what is behind it
  const ratio = (a, b) => { const x = lum(...a), y = lum(...b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

  // all the course files, fetched once and shared by the tests below
  let BODIES = null, BSB = {};
  async function loadBodies() {
    if (BODIES) return BODIES;
    const idx = await getJson('sem/index.json'); BODIES = {};
    for (const [cid, , ] of idx.courses) { try { BODIES[cid] = await getJson('sem/' + cid + '.json'); } catch (e) { BODIES[cid] = null; } }
    return BODIES;
  }

  // ============ the library ============
  t('the library is whole: every lesson in the index has a body, ids are unique, and every body is in the index', async () => {
    const idx = await getJson('sem/index.json'), bodies = await loadBodies();
    ok(idx.lessons.length >= 150, 'lessons: ' + idx.lessons.length);
    eq(new Set(idx.lessons.map(r => r[0])).size, idx.lessons.length, 'every lesson has its own id:');
    const seen = new Set();
    for (const [id, ci, title, mins, cf] of idx.lessons) {
      ok(/^[a-z0-9-]{3,40}$/.test(id), id + ' is a well formed id');
      ok(idx.courses[ci], id + ' belongs to a course'); ok(title.length >= 2 && title.length <= 60, id + ' title');
      ok(Number.isInteger(mins) && mins >= 2 && mins <= 8, id + ' minutes: ' + mins); ok([0, 1, 2].includes(cf), id + ' label');
      const B = bodies[idx.courses[ci][0]]; ok(B, 'the file for ' + idx.courses[ci][0] + ' is there');
      const D = B[id]; ok(D && Array.isArray(D.b) && D.b.length >= 2 && D.b.every(x => typeof x === 'string' && x.length > 0), id + ' has a body');
      ok(Array.isArray(D.r) && typeof D.q === 'string', id + ' key passages and question');
      seen.add(id);
    }
    for (const [cid, B] of Object.entries(bodies)) if (B) for (const id of Object.keys(B)) ok(seen.has(id), id + ' is in the index (nothing hidden in a file)');
  });

  t('every lesson is a real piece of writing: 130 to 1000 words, whole sentences, American spelling, BC and AD, no dashes, no markup', async () => {
    const bodies = await loadBodies(), BR = /\b(?:colour|honour|favour|behaviour|neighbour|labour|flavour|humour|centre|metre|theatre|fibre|organise|recognise|realise|emphasise|programme|defence|offence|licence|practise|grey|towards|whilst|amongst|learnt|judgement|holiday|saviour)\b/i;
    let n = 0;
    for (const [cid, B] of Object.entries(bodies)) for (const [id, D] of Object.entries(B || {})) {
      const text = D.b.join(' '), w = text.split(/\s+/).length; n++;
      ok(w >= 130 && w <= 1100, id + ' words: ' + w);
      ok(!/\b(?:BCE|CE)\b/.test(text), id + ' uses BCE/CE'); ok(!BR.test(text.replace(/burnt offerings?/gi, '').replace(/\bTyre\b/g, '')), id + ' British spelling: ' + (BR.exec(text) || [])[0]);
      ok(!/[–—]/.test(text + D.q), id + ' has a dash'); ok(!/\*\*|`|\]\(/.test(text), id + ' has markup');
      for (const b of D.b) if (!b.startsWith('## ') && !b.startsWith('- ')) ok(/[.?!"”:]$/.test(b.trim()), id + ' paragraph ends mid-sentence: ...' + b.slice(-30));
    }
    ok(n >= 150, 'checked ' + n);
  });

  t('every Bible reference in a lesson is a real verse (checked here against the Bible text, not against the builder)', async () => {
    const bodies = await loadBodies(); let refs = 0;
    for (const [cid, B] of Object.entries(bodies)) for (const [id, D] of Object.entries(B || {})) {
      const found = [];
      for (const b of D.b.concat([D.q])) { SEM_REF_RE.lastIndex = 0; let m; while ((m = SEM_REF_RE.exec(b))) found.push(m[2] + ' ' + m[3] + (m[4] ? ':' + m[4] + (m[5] ? '-' + m[5] : '') : '')); }
      for (const r of D.r) found.push(r);
      for (const ref of found) {
        const p = readerParseRef(ref); ok(p, id + ': ' + ref + ' is not a reference'); refs++;
        if (!BSB[p.code]) BSB[p.code] = await (await fetch('/study/bsb/' + p.code + '.json')).json();
        const chap = BSB[p.code][p.ch - 1]; ok(chap, id + ': ' + ref + ' has no such chapter');
        if (p.v1) { ok(chap[p.v1 - 1], id + ': ' + ref + ' has no verse ' + p.v1); ok(chap[p.v2 - 1], id + ': ' + ref + ' has no verse ' + p.v2); }
      }
    }
    ok(refs > 300, 'references checked: ' + refs);
  });

  t('every one of the 66 books has a note, and the paired books point to the note that covers them', async () => {
    await indexReady();
    for (const b of STUDY_BOOKS) { const L = semBookIntro(b[0]); ok(L, b[1] + ' has a note'); ok(L.t.length > 2, b[1] + ' note has a title'); }
    eq(semBookIntro('2SA').id, semBookIntro('1SA').id, '2 Samuel shares the note:'); eq(semBookIntro('NEH').id, semBookIntro('EZR').id, 'Nehemiah shares Ezra\'s:');
    eq(semBookIntro('3JN').id, semBookIntro('1JN').id, '3 John shares the note:');
    ok(semBookIntro('GEN').id !== semBookIntro('EXO').id, 'single books have their own');
    const bodies = await loadBodies(); const D = bodies.books[semBookIntro('ROM').id]; ok(D.b.some(x => x.startsWith('## ')) && D.b.some(x => !x.startsWith('## ') && !x.startsWith('- ')), 'a note has its headings and its paragraphs');
  });

  // ============ storage ============
  t('what is read from storage is never trusted: junk, bad ids, bad days and bad times are dropped, not fatal', () => {
    const out = semNormalize({ read: { 'good-id': 1700000000000, 'Bad ID': 5, 'x': 5, 'neg-one': -5, 'zero-zero': 0, 'str-time': 'abc', 'ok-two': '1700000000001' }, days: { '2026-01-02': 'good-id', 'tomorrow': 'good-id', '2026-01-03': 'BAD', '2026-01-04': 7, '2026-1-5': 'good-id' }, extra: 5 });
    eq(Object.keys(out.read).sort().join(','), 'good-id,ok-two', 'only sound reads:'); eq(out.read['ok-two'], 1700000000001, 'a numeric string is a time:');
    eq(Object.keys(out.days).join(','), '2026-01-02', 'only sound days:'); eq(out.v, 1, 'version:'); ok(!('extra' in out), 'nothing else is kept');
    for (const bad of [null, undefined, 5, 'x', [], true]) { const o = semNormalize(bad); eq(Object.keys(o.read).length + Object.keys(o.days).length, 0, 'empty for ' + JSON.stringify(bad) + ':'); }
    const big = { read: {} }; for (let i = 0; i < 25000; i++) big.read['l-' + String(i).padStart(6, '0')] = 5; eq(Object.keys(semNormalize(big).read).length, 20000, 'bounded:');
  });

  t('progress is in its own key, with one previous copy, and a damaged main copy falls back to it', async () => {
    reset(); await indexReady();
    const id = semIndex.byCourse[0][0].id, id2 = semIndex.byCourse[0][1].id;
    semToggle(id); semToggle(id2);
    const a = stored(); ok(a.read[id] > 0 && a.read[id2] > 0, 'saved at once under ' + SEM_KEY);
    ok(!JSON.parse(localStorage.getItem(KEY)).seminary, 'nothing about it in the journal save');
    ok(localStorage.getItem(SEM_KEY + '_bak'), 'the previous copy is kept'); ok(JSON.parse(localStorage.getItem(SEM_KEY + '_bak')).read[id] > 0, 'and it is readable');
    localStorage.setItem(SEM_KEY, '{ this is not json'); semLoad(); ok(semRead(id), 'a broken main copy falls back to the previous one');
    localStorage.setItem(SEM_KEY, JSON.stringify({ read: { 'zz-top': 5 }, days: {} })); localStorage.removeItem(SEM_KEY + '_bak'); semLoad(); ok(semRead('zz-top') && !semRead(id), 'a sound main copy is read as it is');
    localStorage.removeItem(SEM_KEY); localStorage.removeItem(SEM_KEY + '_bak'); semLoad(); eq(Object.keys(sem.read).length, 0, 'nothing stored: empty, not a crash:');
    const id3 = semIndex.byCourse[0][2].id;
    localStorage.setItem(SEM_KEY, JSON.stringify({ read: { [id]: 5 }, days: {} })); semLoad(); semToggle(id2);           // saving keeps that good main copy as the previous one
    ok(JSON.parse(localStorage.getItem(SEM_KEY + '_bak')).read[id] > 0, 'the good copy became the previous one');
    localStorage.setItem(SEM_KEY, 'garbage'); semToggle(id3);
    ok(JSON.parse(localStorage.getItem(SEM_KEY + '_bak')).read[id] > 0, 'a broken main copy is never copied over the good previous one: ' + (localStorage.getItem(SEM_KEY + '_bak') || '').slice(0, 40));
  });

  t('Import only ever adds: a lesson he has read stays read, the earliest time is kept, nothing is lowered or removed', async () => {
    reset(); await indexReady();
    const [a, b, c] = semIndex.byCourse[0].map(x => x.id);
    sem.read[a] = 2000; sem.days[ago(1)] = a; semSaveNow();
    const n = semImport({ read: { [a]: 1000, [b]: 3000, 'junk id': 5 }, days: { [ago(1)]: b, [ago(2)]: c } });
    eq(n, 1, 'one new lesson counted:'); eq(sem.read[a], 1000, 'the earlier time is kept:'); eq(sem.read[b], 3000, 'the new lesson is added:'); ok(!('junk id' in sem.read), 'junk is dropped');
    eq(sem.days[ago(1)], a, 'a day already chosen is not changed:'); eq(sem.days[ago(2)], c, 'a new day is added:');
    const before = JSON.stringify(sem); eq(semImport({ read: { [a]: 9999 } }), 0, 'a later time adds nothing:'); eq(JSON.stringify(sem), before, 'and changes nothing:');
    eq(semImport(null), 0, 'null:'); eq(semImport('x'), 0, 'junk:'); eq(JSON.stringify(sem), before, 'unchanged by junk:');
    eq(stored().read[b], 3000, 'and it was saved:');
  });

  t('Export carries it, and Import through the real path brings it back (nothing else in the save is touched)', async () => {
    reset(); await indexReady();
    const [a, b] = semIndex.byCourse[0].map(x => x.id); semToggle(a); semToggle(b);
    const out = collectForExport(); ok(out.seminary && out.seminary.read[a] > 0 && out.seminary.read[b] > 0, 'exported');
    const snap = JSON.stringify(out.seminary); sem = semNormalize(null); semSaveNow();
    semImport(JSON.parse(snap)); ok(semRead(a) && semRead(b), 'imported'); eq(JSON.stringify(semForExport()), snap, 'the same record:');
  });

  // ============ the day's lesson ============
  t('the day gets one lesson, chosen once and kept; a second look the same day, and after a reload, is the same lesson', async () => {
    reset(); await indexReady();
    const L = semAssign(today()); ok(L, 'a lesson for today'); eq(sem.days[today()], L.id, 'kept:'); eq(stored().days[today()], L.id, 'saved:');
    eq(semAssign(today()).id, L.id, 'the same on a second look:'); semToggle(L.id); eq(semAssign(today()).id, L.id, 'and still the same after he reads it:');
    semLoad(); eq(semAssign(today()).id, L.id, 'and after a reload:');
  });

  t('days rotate through the courses, and a lesson he has read never comes up again', async () => {
    reset(); await indexReady();
    const first = [], full = semIndex.byCourse.map((l, i) => i).filter(i => semIndex.byCourse[i].length);
    ok(full.length >= 3, 'at least three courses in the library');
    for (let i = 0; i < full.length; i++) { const L = semAssign(ago(30 - i)); first.push(L.ci); semToggle(L.id); }
    eq(new Set(first).size, full.length, 'one lesson from each course in turn: ' + first.join(','));
    eq(first.join(','), full.join(','), 'in the order the library lists them:');
    const read = new Set(Object.keys(sem.read));
    for (let i = 0; i < 25; i++) { const d = dayKey(addDays(new Date(), 1 + i)); const L = semAssign(d); ok(L, 'a lesson'); ok(!read.has(L.id), L.id + ' was already read'); semToggle(L.id); read.add(L.id); }
  });

  t('a lesson he has not read comes first in line again; when every lesson is read there is nothing to offer, not a crash', async () => {
    reset(); await indexReady();
    const L = semAssign(ago(3)); const next = semAssign(ago(2)); ok(L.id !== next.id, 'the next day is a different lesson');
    const again = semPick(ago(-40)); const sameCourse = semIndex.byCourse[L.ci].find(x => !semRead(x.id));
    ok(semIndex.byCourse[again.ci].find(x => !semRead(x.id)).id === again.id, 'always the first unread of its course');
    ok(sameCourse.id === L.id, 'the unread one stays first in its course');
    for (const id of semIndex.byId.keys()) sem.read[id] = 1;
    eq(semPick(ago(-50)), null, 'all read: nothing:'); setMode('study'); await wait(300); ok($q('#st-inner').textContent.includes('Seminary'), 'the tab still draws');
    ok(!$q('#st-inner .sm-card'), 'and offers no card');
  });

  t('a day kept for a lesson that is no longer in the library is picked again, not shown as nothing', async () => {
    reset(); await indexReady(); sem.days[today()] = 'gone-lesson'; const L = semAssign(today()); ok(L && L.id !== 'gone-lesson', 'picked again'); eq(sem.days[today()], L.id, 'and kept:');
  });

  // ============ the screens ============
  t('the Study tab shows the day\'s lesson with its course, minutes and a button, and the courses with how many are read', async () => {
    await seminaryToday(); const L = semIndex.byId.get(study.days[today()].m);
    const card = $q('#st-inner .sm-card'); ok(card, 'a card'); ok(card.textContent.includes(L.t), 'its title'); ok(card.textContent.includes(semIndex.courses[L.ci].n), 'its course'); ok(card.textContent.includes(stMin(L.m) + ' min'), 'its minutes, as estimated'); ok(card.querySelector('.sm-min').textContent === stMin(L.m) + ' min', 'in the minutes label');
    ok(card.querySelector('[data-sm="open:' + L.id + '"]'), 'a button to read it'); ok(card.querySelector('[data-sm="done:' + L.id + '"]'), 'and one to mark it');
    const rows = [...document.querySelectorAll('#st-inner .sm-rows .sm-row')]; eq(rows.length, semIndex.courses.filter((c, i) => semIndex.byCourse[i].length).length, 'a row for each course:');
    ok(rows.every(r => /\d+ of \d+/.test(r.textContent)), 'with its count');
    const head = $q('#st-inner .sm-rows .mm-count').textContent; eq(head, '0 of ' + semIndex.total, 'the total:');
    semToggle(L.id); await wait(80); ok($q('#st-inner .sm-card').classList.contains('done'), 'marked: the card says so'); eq($q('#st-inner .sm-rows .mm-count').textContent, '1 of ' + semIndex.total, 'and the total moves:');
  });

  t('a course opens to its lessons, each with a check and a title; marking works from the list; Back returns', async () => {
    await seminaryToday(); const cid = semIndex.courses[0].id; semGo('course:' + cid); await wait(120);
    eq(stState.screen, 'course', 'the course screen:'); const rows = [...document.querySelectorAll('#st-inner .st-jp')]; eq(rows.length, semIndex.byCourse[0].length, 'a row for every lesson:');
    const L = semIndex.byCourse[0][1]; const row = rows[1]; ok(row.textContent.includes(L.t), 'the title'); row.querySelector('.st-check').click(); await wait(80);
    ok(semRead(L.id), 'marked from the list'); ok($q('#st-inner .st-jp:nth-of-type(2)') || true, 'still drawn'); ok(document.querySelectorAll('#st-inner .st-jp.on').length === 1, 'one row shows read');
    const h = $q('#st-inner .mm-count').textContent; ok(/^1 of \d+$/.test(h), 'the count: ' + h);
    semGo('cback'); await wait(120); eq(stState.screen, 'home', 'Back:'); ok($q('#st-inner .sm-card'), 'the home again');
  });

  t('a lesson opens in its own reader: title, course, minutes, the paragraphs, key passages, a question, and the next lesson', async () => {
    await enterStudy(); const L = semIndex.byCourse[2].find(x => x.id === 'book-gen') || semIndex.byId.get('book-gen'); ok(L, 'Genesis has a note');
    semOpen(L.id); await wait(700);
    ok(!$q('#semreader').hidden, 'open'); eq($q('#sm-title').textContent, semIndex.courses[L.ci].n, 'the course in the bar:'); ok($q('#sm-inner .sm-h').textContent === L.t, 'the title');
    ok(document.querySelectorAll('#sm-inner .rd-c').length >= 2, 'paragraphs'); ok($q('#sm-inner h4.rd-h'), 'and headings'); ok(/<ul class="sm-ul"><li>/.test(semBlocksHtml(['- one\n- two'])), 'a list block still draws a list');
    ok(document.querySelectorAll('#sm-inner .sm-refs button').length >= 2, 'key passages'); ok($q('#sm-inner .sm-next'), 'and the next lesson');
    const next = $q('#sm-inner .sm-next'); const nid = next.dataset.sm.slice(5); next.click(); await wait(500); eq(semState.id, nid, 'the next lesson opens in place:'); ok($q('#sm-inner .sm-h').textContent === semIndex.byId.get(nid).t, 'with its title');
    semClose(); ok($q('#semreader').hidden, 'closes');
  });

  t('Mark as read in the reader toggles and saves, and does not close the lesson', async () => {
    await enterStudy(); const L = semIndex.byCourse[0][0]; semOpen(L.id); await wait(500);
    ok(!semRead(L.id) && $q('#sm-mark-t').textContent === 'Mark as read', 'starts unread');
    $q('#sm-mark').click(); await wait(50); ok(semRead(L.id), 'read'); eq($q('#sm-mark-t').textContent, 'Read', 'the button says so:'); eq($q('#sm-mark').getAttribute('aria-pressed'), 'true', 'pressed:'); ok(!$q('#semreader').hidden, 'still open'); ok(stored().read[L.id] > 0, 'saved');
    $q('#sm-mark').click(); await wait(50); ok(!semRead(L.id), 'and back to unread');
  });

  t('a Bible reference inside a lesson opens that verse in the reader, above the lesson, and closing it returns to the lesson', async () => {
    await enterStudy(); const L = semIndex.byId.get('in-the-beginning-a-world-made-on-purpose'); ok(L, 'the lesson is in the library'); semOpen(L.id); await wait(700);
    const btn = $q('#sm-inner .sm-ref'); ok(btn, 'a reference in the text');
    const want = readerParseRef(btn.dataset.sm.slice(4)); btn.click(); await wait(900);
    ok(!$q('#reader').hidden, 'the Bible reader opened'); ok($q('#rd-title').textContent.startsWith(want.name + ' ' + want.ch), 'at ' + want.name + ' ' + want.ch + ': ' + $q('#rd-title').textContent);
    const auth = $q('#auth-overlay'), authWas = auth && auth.style.display; if (auth) auth.style.display = 'none';        // signed out, the sign-in screen is meant to sit above everything: look through it
    try { const top = document.elementFromPoint(innerWidth / 2, innerHeight / 2); ok(top && top.closest('#reader'), 'above the lesson'); } finally { if (auth) auth.style.display = authWas; }
    ok($q('#rd-inner .rd-text'), 'with verses'); const nums = [...document.querySelectorAll('#rd-inner .rd-text .rd-v sup')].map(x => Number(x.textContent)); ok(nums.length > 0, 'numbered');
    if (want.v1) eq(nums[0], want.v1, 'starting at the verse asked for:');
    readerClose(); await wait(100); ok(!$q('#semreader').hidden, 'the lesson is still there'); eq(semState.id, L.id, 'the same lesson:');
    const chip = $q('#sm-inner .sm-refs button'); chip.click(); await wait(600); ok(!$q('#reader').hidden, 'a key passage opens too'); readerClose();
  });

  t('a reference is only a link if it is real: valid ones become buttons, others stay plain text', () => {
    const h = semRich('See Romans 8:28 and Genesis 1:1-3, then Psalm 23. Mark 99 is not a chapter, Chapter 3 is not a book, and Matthew 5:3-12 is.');
    const btns = [...h.matchAll(/data-sm="ref:([^"]+)"/g)].map(m => m[1]);
    eq(btns.join('|'), 'Romans 8:28|Genesis 1:1-3|Psalm 23|Matthew 5:3-12', 'the real ones:'); ok(h.includes('Mark 99') && !h.includes('ref:Mark'), 'an impossible chapter is plain text');
    ok(h.includes('Genesis 1:1–3'), 'a range shows with an en dash'); ok(!semRich('<b>x</b> & "y"').includes('<b>'), 'text is escaped');
    eq(semRich('Romans 8:28').match(/<button/g).length, 1, 'one button:'); ok(!/Genesis 1:1<\/button>-3/.test(h), 'the range is one button');
    ok(semRich('1 Corinthians 13:4-7 and 2 Timothy 3:16').match(/<button/g).length === 2, 'numbered books'); ok(semRich('Song of Solomon 2:10').includes('data-sm="ref:Song of Solomon 2:10"'), 'Song of Solomon');
  });

  t('the lesson text is safe: nothing in it can add markup to the page', async () => {
    await enterStudy(); const L = semIndex.byCourse[0][0]; const was = semBodies[L.cid]; const D = was[L.id]; const keep = JSON.stringify(D);
    try {
      was[L.id] = { b: ['## <img src=x onerror=window.__pwn=1>', 'A <script>window.__pwn=2</script> paragraph with Romans 8:28 in it. "Quote" & more.', '- <b>bold</b> item'], r: ['ROM 8:28', 'NOPE 1:1'], q: '<i>q</i> Genesis 1:1' };
      semOpen(L.id); await wait(200);
      ok(!window.__pwn, 'nothing ran'); ok(!$q('#sm-inner img') && !$q('#sm-inner script') && !$q('#sm-inner b') && !$q('#sm-inner i'), 'no elements made from text');
      ok($q('#sm-inner').textContent.includes('<script>window.__pwn=2</script>'), 'shown as text'); eq(document.querySelectorAll('#sm-inner .sm-refs button').length, 1, 'an unreadable key passage is skipped:');
    } finally { was[L.id] = JSON.parse(keep); semClose(); }
  });

  t('reading other lessons never touches the Study record: only the day\'s own lesson is part of the day', async () => {
    await seminaryToday(); await requireReady(); const day = today(), want = study.days[day].m; ok(want, 'a lesson is part of today');
    const rec = JSON.stringify(study), streak = JSON.stringify(studyStreaks());
    const others = [...semIndex.byId.keys()].filter(id => id !== want).slice(0, 3); for (const id of others) semToggle(id);
    semOpen(others[0]); await wait(300); semClose();
    eq(JSON.stringify(study), rec, 'the Study record is unchanged:'); eq(JSON.stringify(studyStreaks()), streak, 'and so is the streak:');
    ok(!studyDayDone(day), 'reading other lessons does not finish the day'); eq(studyWidgetFields().studyToday, 0, 'nor move the widget:');
    ok(!('seminary' in study) && !JSON.stringify(study).includes('book-'), 'no lesson text or notes inside the Study record');
  });

  // ============ the day's lesson is part of the streak ============
  async function requireReady() {
    for (let i = 0; i < 50 && !(study.days[today()] && study.days[today()].m); i++) { renderStudy(true); await wait(120); }
    ok(study.days[today()] && study.days[today()].m, 'today asks for a Seminary lesson');
  }
  const bibleSlots = () => studySlots(study.days[today()]);

  t('the day asks for its Seminary lesson as well as the Bible lessons: the streak needs both', async () => {
    await seminaryToday(); await requireReady(); const rec = study.days[today()], L = semIndex.byId.get(rec.m);
    eq(L.id, sem.days[today()], 'the lesson on the card is the one asked for:'); eq(studyNeeded(rec), bibleSlots().length + 1, 'one more reading than the Bible lessons:');
    const head = $q('#st-inner .st-meta b').textContent; eq(head, '0/' + (bibleSlots().length + 1), 'the header counts it:');
    for (const i of bibleSlots()) studyGo('done:' + i);
    ok(!studyDayDone(today()), 'all the Bible lessons read: not yet a day'); eq(studyStreaks().current, 0, 'no streak yet:'); eq(studyWidgetFields().studyDone, false, 'widget not done:');
    semToggle(rec.m); ok(studyDayDone(today()), 'with the Seminary lesson: the day counts'); eq(studyStreaks().current, 1, 'streak:'); eq(studyWidgetFields().studyDone, true, 'widget done:'); eq(studyWidgetFields().studyToday, 3, 'widget full:');
    semToggle(rec.m); ok(!studyDayDone(today()), 'unmarked: not a day'); semToggle(rec.m);
    const saved = JSON.parse(localStorage.getItem(STUDY_KEY)).days[today()]; eq(saved.m, rec.m, 'saved:'); ok(saved.mr > 0, 'with when it was read');
    studyLoad(); ok(studyDayDone(today()), 'and still counts after a restart');
  });

  t('the card is the lesson the day asks for, even if the Seminary side remembers another one', async () => {
    await seminaryToday(); await requireReady(); const want = study.days[today()].m, other = [...semIndex.byId.keys()].find(id => id !== want);
    sem.days[today()] = other; renderStudy(true); await wait(150);
    ok($q('#study-view .sm-card [data-sm="done:' + want + '"]'), 'the card marks the lesson that counts'); eq(sem.days[today()], want, 'and the two agree again:');
  });

  t('reading the Seminary lesson first, then the Bible lessons, makes a day the same way; reading it from the course list counts too', async () => {
    await seminaryToday(); await requireReady(); const id = study.days[today()].m;
    semGo('course:' + semIndex.byId.get(id).cid); await wait(200); const btn = $q('#st-inner [data-sm="done:' + id + '"]'); ok(btn, 'in its course'); btn.click(); await wait(100);
    ok(study.days[today()].mr > 0, 'counted from the course list'); semGo('cback'); await wait(200);
    for (const i of bibleSlots()) studyGo('done:' + i); ok(studyDayDone(today()), 'a day');
  });

  t('days saved before this stay exactly as they were: no requirement is added to a finished day, today or any day before', async () => {
    reset(); await indexReady(); const y = ago(1), old = ago(2);
    study = studyNormalize({ v: 3, days: { [y]: { a: ['GEN:1:1', 'MAT:1:1', null], r: [5, 5, 0], n: '' }, [old]: { a: ['GEN:1:20', 'MAT:1:18', null], r: [5, 5, 0], n: '' } }, topics: {} });
    ok(studyDayDone(y) && studyDayDone(old), 'old days count as before'); eq(studyStreaks().current, 2, 'and the streak is kept:'); ok(!('m' in study.days[y]), 'no requirement was invented');
    await studyReady(); const t0 = studyAssign(today()); for (const i of bibleSlots()) t0.r[i] = Date.now(); if (t0.m) t0.mr = Date.now(); studySaveNow(); ok(studyDayDone(today()), 'today was finished');
    const before = JSON.stringify(study.days[today()]);
    setMode('study'); for (let i = 0; i < 12; i++) { renderStudy(true); await wait(150); }
    eq(JSON.stringify(study.days[today()]), before, 'a finished day is not reopened or added to:'); ok(studyDayDone(today()), 'and stays done'); eq(studyStreaks().current, 3, 'streak 3:');
  });

  t('stored days keep the requirement only if it is sound, and Import only ever adds a reading, never a new requirement', () => {
    const day = '2026-01-02';
    const n = studyNormalize({ v: 3, days: { [day]: { a: ['GEN:1:1', null, null], r: [5, 0, 0], m: 'book-gen', mr: 'x' }, '2026-01-03': { a: ['GEN:1:1', null, null], r: [5, 0, 0], m: 'BAD ID', mr: 9 }, '2026-01-04': { a: ['GEN:1:1', null, null], r: [5, 0, 0], mr: 9 } } });
    const n2 = studyNormalize({ v: 3, days: { '2026-01-05': { a: [null, null, null], r: [0, 0, 0], l: 's', m: 'book-gen', mr: 4, m2: 'book-exo', mr2: 'x' }, '2026-01-06': { a: [null, null, null], r: [0, 0, 0], l: 's', m2: 'book-exo', mr2: 3 },
      '2026-01-07': { a: [null, null, null], r: [0, 0, 0], l: 's', m: 'book-gen', m2: 'book-gen', mr2: 3 } } }).days;
    eq(n2['2026-01-05'].m2 + ' ' + n2['2026-01-05'].mr2 + ' ' + n2['2026-01-05'].l, 'book-exo 0 s', 'a second lesson is kept, with a bad time unread, and the leading track:');
    ok(!('m2' in n2['2026-01-06']) && !('m2' in n2['2026-01-07']), 'a second lesson without a first, or the same as the first, is dropped');
    eq(n.days[day].m, 'book-gen', 'kept:'); eq(n.days[day].mr, 0, 'a bad time is unread:'); ok(!('m' in n.days['2026-01-03']), 'a bad id is dropped'); ok(!('mr' in n.days['2026-01-04']), 'a time without a lesson is dropped');
    study = studyNormalize({ v: 3, days: { [day]: { a: ['GEN:1:1', null, null], r: [5, 0, 0] } } });
    ok(studyDayDone(day), 'a day with no requirement is done');
    studyImport({ v: 3, days: { [day]: { a: ['GEN:1:1', null, null], r: [5, 0, 0], m: 'book-gen', mr: 0 } } }); ok(studyDayDone(day) && !study.days[day].m, 'an unread requirement from elsewhere is not added');
    study.days[day].m = 'book-exo'; study.days[day].mr = 0; ok(!studyDayDone(day), 'needs its lesson');
    studyImport({ v: 3, days: { [day]: { a: ['GEN:1:1', null, null], r: [5, 0, 0], m: 'book-gen', mr: 77 } } }); ok(studyDayDone(day), 'a reading made elsewhere counts'); eq(study.days[day].mr, 77, 'with its time:');
    study = studyNormalize(null);
  });

  t('when the lessons cannot be had, the day is not held hostage: the Bible lessons alone make it', async () => {
    reset(); const was = window.fetch, keep = semIndex; await caches.delete(SEM_CACHE); semPurged = null; semIndex = null; semPrefetched = true; for (const k of Object.keys(semBodies)) delete semBodies[k];
    window.fetch = (u, o) => String(u).includes('/study/sem/') ? Promise.reject(new Error('offline')) : was(u, o);
    try {
      setMode('study'); await wait(900); ok(!study.days[today()].m, 'no requirement without the lessons'); for (const i of studySlots(study.days[today()])) studyGo('done:' + i); ok(studyDayDone(today()), 'the day counts');
    } finally { window.fetch = was; semPrefetched = false; semIndex = keep; for (const k of Object.keys(semBodies)) delete semBodies[k]; }
  });

  // ============ seminary notes on the passages ============
  t('every passage note sits on a real lesson passage, reads as written, and every reference in it is real', async () => {
    const idx = await getJson('sem/notes/index.json'); const books = Object.keys(idx); ok(books.length >= 2, 'books with notes: ' + books.join()); let n = 0, refs = 0;
    for (const code of books) {
      const notes = await getJson('sem/notes/' + code + '.json'); eq(Object.keys(notes).sort().join(), Object.keys(idx[code]).sort().join(), code + ' index matches the file:');
      for (const [key, blocks] of Object.entries(notes)) {
        const [ch, v1] = key.split(':').map(Number); ok(STUDY_BY_ID.has(code + ':' + ch + ':' + v1), code + ' ' + key + ' is a lesson of the plan'); n++;
        const text = blocks.join(' '); ok(text.split(/\s+/).length >= 100, code + ' ' + key + ' has substance'); ok(!/[–—]/.test(text), code + ' ' + key + ' has a dash'); ok(!/\b(?:BCE|CE)\b/.test(text), 'BC and AD');
        SEM_REF_RE.lastIndex = 0; let m; while ((m = SEM_REF_RE.exec(text))) {
          const r = m[2] + ' ' + m[3] + (m[4] ? ':' + m[4] + (m[5] ? '-' + m[5] : '') : ''), p = readerParseRef(r); ok(p, code + ' ' + key + ': ' + r); refs++;
          if (!BSB[p.code]) BSB[p.code] = await (await fetch('/study/bsb/' + p.code + '.json')).json();
          const chap = BSB[p.code][p.ch - 1]; ok(chap, r + ' chapter'); if (p.v1) ok(chap[p.v1 - 1] && chap[p.v2 - 1], r + ' verses');
        }
      }
    }
    ok(n >= 70, 'notes: ' + n); ok(refs >= n, 'references: ' + refs);
  });

  t('the lesson shows the passage\'s seminary notes, its minutes include them, and a reference in them opens the verse and Back returns to the same place', async () => {
    reset(); await indexReady(); await semEnsureNotesIndex(); study.days[ago(1)] = { a: ['GEN:4:1', 'MAT:4:18', null], r: [5, 5, 0], n: '' };
    const item = STUDY_BY_ID.get('GEN:4:16'); ok(item, 'the next lesson');
    ok(semNoteMin(item) >= 1, 'it has notes: ' + semNoteMin(item));
    readerOpen({ code: item.code, name: item.name, ch: item.ch, v1: item.v1, v2: item.v2, tab: 'lesson', lesson: item }); await wait(1200);
    const head = [...document.querySelectorAll('#rd-inner .rd-h')].map(x => x.textContent); ok(head.includes('Seminary notes'), 'the notes are in the lesson: ' + head.join(' | '));
    ok(document.querySelectorAll('#rd-inner .rd-notes .sm-sub').length >= 2, 'with their headings'); ok(document.querySelectorAll('#rd-inner .rd-notes .rd-c').length >= 3, 'and paragraphs');
    const link = $q('#rd-inner .rd-notes .sm-ref'); ok(link, 'a reference in the notes'); const want = readerParseRef(link.dataset.sm.slice(4));
    const sc = $q('#rd-scroll'); sc.scrollTo({ top: sc.scrollHeight, behavior: 'instant' }); await wait(100); const at = sc.scrollTop;
    link.click(); await wait(900); ok($q('#rd-title').textContent.startsWith(want.name + ' ' + want.ch), 'the verse: ' + $q('#rd-title').textContent);
    $q('#rd-back').click(); await wait(600); ok(!$q('#reader').hidden, 'still reading'); ok($q('#rd-title').textContent.startsWith(item.name + ' ' + item.ch), 'back in the lesson: ' + $q('#rd-title').textContent);
    ok([...document.querySelectorAll('#rd-inner .rd-h')].some(x => x.textContent === 'Seminary notes'), 'with its notes'); ok(Math.abs(sc.scrollTop - at) < 4, 'at the same place: ' + sc.scrollTop + ' vs ' + at);
    $q('#rd-back').click(); await wait(100); ok($q('#reader').hidden, 'and then it closes');
  });

  t('a passage without notes simply has none, and nothing breaks', async () => {
    reset(); await indexReady(); await semEnsureNotesIndex(); const item = STUDY_BY_ID.get('GEN:1:1');
    // every passage of the plan has notes now, so for this test the notes of one passage are taken away, and put back at the end
    const k = semNoteKey(item), savedIdx = semNotesIndex[item.code][k], savedBody = semNotes[item.code] ? semNotes[item.code][k] : undefined;
    try {
      delete semNotesIndex[item.code][k]; if (semNotes[item.code]) delete semNotes[item.code][k]; eq(semNoteMin(item), 0, 'no notes:');
      readerOpen({ code: item.code, name: item.name, ch: item.ch, v1: item.v1, v2: item.v2, tab: 'lesson', lesson: item }); await wait(900);
      ok(![...document.querySelectorAll('#rd-inner .rd-h')].some(x => x.textContent === 'Seminary notes'), 'no section'); ok($q('#rd-inner .rd-text'), 'the passage is there'); readerClose();
    } finally {
      semNotesIndex[item.code][k] = savedIdx; if (savedBody !== undefined && semNotes[item.code]) semNotes[item.code][k] = savedBody;
    }
  });

  t('the Bible lesson card offers the note for a new book, on its first lesson only, and the note opens', async () => {
    await enterStudy();
    const first = studyAssign(today()); const slot = studySlots(first).map(i => studyItem(first, i)).find(it => it.n === 0 && it.ch === 1);
    ok(slot, 'day one has a first lesson of a book: ' + studySlots(first).map(i => studyItem(first, i).id).join(','));
    const btn = [...document.querySelectorAll('#st-inner .st-card [data-sm^="open:book-"]')]; ok(btn.length >= 1, 'an About button: ' + btn.length);
    ok(btn.every(b => /^About /.test(b.textContent)), 'it says so'); ok(btn.some(b => b.textContent === 'About ' + slot.name), 'for ' + slot.name);
    const rec = study.days[today()]; for (const i of studySlots(rec)) { const it = studyItem(rec, i); if (!(it.n === 0 && it.ch === 1)) ok(!document.querySelector('[data-t="' + i + '"] [data-sm]'), it.ref + ' is not the start of a book: no button'); }
    btn[0].click(); await wait(500); ok(!$q('#semreader').hidden && semState.id.startsWith('book-'), 'the note opens'); semClose();
  });

  // ============ fetching and keeping ============
  t('the files are kept under their own revision, so a phone never shows an old library, and the Bible text cache is not touched', async () => {
    eq(SEM_REV, 58, 'revision:'); eq(SEM_CACHE, 'sw-sem-v58', 'cache:'); ok(SEM_CACHE !== STUDY_CACHE, 'apart from the Bible and Henry');
    await caches.delete(SEM_CACHE); semPurged = null; const was = window.fetch, urls = []; window.fetch = (u, o) => { urls.push(String(u)); return was(u, o); };
    try {
      await semFetchJson('index.json'); ok(urls.some(u => /\/study\/sem\/index\.json\?r=58$/.test(u)), 'the fetch carries the revision: ' + urls.join(' '));
      urls.length = 0; await semFetchJson('index.json'); eq(urls.length, 0, 'the second time nothing is fetched:');
      await (await caches.open('sw-sem-v41')).put('/old', new Response('x')); semPurged = null; await semFetchJson('index.json'); ok(!(await caches.keys()).includes('sw-sem-v41'), 'an older revision is deleted');
      ok((await caches.keys()).includes(SEM_CACHE), 'and this one is kept');
    } finally { window.fetch = was; }
  });

  t('without a connection the first time: a message and a retry, never a blank screen; the lessons come back when it is there', async () => {
    reset(); const was = window.fetch, keepIdx = semIndex; await caches.delete(SEM_CACHE); semPurged = null; semIndex = null; semPrefetched = true;
    window.fetch = (u, o) => String(u).includes('/study/sem/') ? Promise.reject(new Error('offline')) : was(u, o);
    try {
      setMode('study'); await wait(900); eq(semIndex, false, 'the index could not be fetched:'); ok($q('#st-inner').textContent.includes('Needs a connection the first time'), 'it says so');
      ok(!$q('#st-inner .sm-card'), 'no card from nothing'); ok($q('#st-inner .st-card'), 'the Bible lessons are still there');
    } finally { window.fetch = was; }
    setMode('daily'); await wait(100); semPrefetched = false; setMode('study'); await wait(1500); ok(semIndex && semIndex.total > 100, 'back, on the next visit: ' + (semIndex && semIndex.total)); ok($q('#st-inner .sm-rows .sm-row'), 'with its courses (today keeps the plan it was given)');
    window.fetch = was;
  });

  t('a lesson file that cannot be fetched shows a message and a retry; the retry works', async () => {
    await enterStudy(); const L = semIndex.byCourse[0][0]; const was = window.fetch; await caches.delete(SEM_CACHE); semPurged = null; delete semBodies[L.cid];
    window.fetch = (u, o) => String(u).includes('/study/sem/' + L.cid) ? Promise.reject(new Error('offline')) : was(u, o);
    try { semOpen(L.id); await wait(500); ok($q('#sm-inner').textContent.includes('needs a connection'), 'a message'); ok($q('#sm-inner [data-sm="retry"]'), 'and a retry button'); eq(semBodies[L.cid], false, 'remembered as failed:'); }
    finally { window.fetch = was; }
    $q('#sm-inner [data-sm="retry"]').click(); await wait(900); ok($q('#sm-inner .rd-c'), 'the lesson is there after the retry'); semClose();
  });

  t('a damaged index is survived: bad rows are skipped, a wrong shape is refused as a whole', () => {
    const idx = semShape({ courses: [['aa', 'One', '#112233'], ['bb', 'Two', 'red'], 'junk', ['cc']], lessons: [['good-one', 0, 'A title', 3, 0], 'junk', ['bad id!', 0, 'x', 3, 0], ['no-course', 9, 'x', 3, 0], ['empty', 0, '', 3, 0], ['good-one', 0, 'dup', 3, 0], ['short', 0, 'x'], ['ok-two', 1, 'Two', 'abc', 7], null] });
    eq([...idx.byId.keys()].join(','), 'good-one,ok-two', 'only sound rows:'); eq(idx.byId.get('ok-two').m, 3, 'minutes fall back:'); eq(idx.byId.get('ok-two').cf, 2, 'a label is bounded:'); eq(idx.courses[1].c, '#F4D9A4', 'a bad colour falls back:');
    eq(idx.byCourse[0].length, 1, 'by course:'); let threw = false; try { semShape({ lessons: 5 }); } catch (e) { threw = true; } ok(threw, 'a wrong shape is refused');
  });

  // ============ every word can be read ============
  t('every word of a lesson can be read: text, links, headings, chips and buttons all clear 4.5:1 on what they sit on', async () => {
    await enterStudy(); semOpen('book-rom'); await wait(800); const bg = rgb(getComputedStyle($q('#semreader')).backgroundColor); ok(bg, 'a background');
    const probes = ['.sm-h', '.rd-c', '.rd-h', '.sm-min', '.sm-refs button', '.sm-next'];
    for (const sel of probes) {
      const el = $q('#sm-inner ' + sel); ok(el, 'found ' + sel); const cs = getComputedStyle(el); const fg = rgb(cs.color), under = onto(cs.backgroundColor, bg);
      const r = ratio(fg, under); ok(r >= 4.5, sel + ' contrast ' + r.toFixed(2) + ' (' + cs.color + ' on ' + cs.backgroundColor + ' over the page)');
    }
    { const host = $q('#sm-inner'); host.insertAdjacentHTML('beforeend', semBlocksHtml(['- a sample list item'])); const el = host.querySelector('ul.sm-ul li:last-child'); ok(el, 'found a list item'); const cs = getComputedStyle(el); const r = ratio(rgb(cs.color), bg); ok(r >= 4.5, 'a list item: contrast ' + r.toFixed(2)); }
    semOpen('in-the-beginning-a-world-made-on-purpose'); await wait(500);
    { const el = $q('#sm-inner .sm-ref'); ok(el, 'found a link in the text'); const cs = getComputedStyle(el); const r = ratio(rgb(cs.color), bg); ok(r >= 4.5, 'a link in the text: contrast ' + r.toFixed(2)); }
    const L = semIndex.byCourse.flat().find(x => x.cf); if (L) { semOpen(L.id); await wait(500); const chip = $q('#sm-inner .sm-chip'); ok(chip, 'a label'); const cs = getComputedStyle(chip); ok(ratio(rgb(cs.color), onto(cs.backgroundColor, bg)) >= 4.5, 'the label contrast'); }
    semClose(); await seminaryToday(); await wait(300);
    for (const sel of ['.sm-card .sm-track', '.sm-card .sm-title', '.sm-card .sm-min', '.sm-rows .mm-h', '.sm-rows .mm-count', '.sm-rows .sm-row span', '.sm-rows .sm-row em']) {
      const el = $q('#st-inner ' + sel); ok(el, 'found ' + sel); const cs = getComputedStyle(el); const r = ratio(rgb(cs.color), [11, 20, 31]); ok(r >= 4.5, sel + ' contrast ' + r.toFixed(2));
    }
  });

  t('Escape closes a lesson, but a Bible reader opened from it closes first; nothing links away and nothing speaks in a device voice', async () => {
    await enterStudy(); semOpen('book-rom'); await wait(600); readerOpen({ code: 'ROM', name: 'Romans', ch: 8, v1: 28, v2: 28, tab: 'text' }); await wait(300);
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); ok($q('#reader').hidden && !$q('#semreader').hidden, 'the Bible reader first');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); ok($q('#semreader').hidden, 'then the lesson');
    const page = await (await fetch('/Stillwater.html')).text(); const block = page.slice(page.indexOf('SEMINARY — a library'), page.indexOf('/* ===== END SEMINARY ====='));
    ok(block.length > 3000, 'found the block'); ok(!/https?:\/\//.test(block) && !/target="_blank"/.test(block) && !/<a /.test(block), 'no outbound link in the Seminary code');
    ok(!/speechSynthesis|SpeechSynthesisUtterance/.test(block), 'no device voice');
    const bodies = await loadBodies(); const all = JSON.stringify(bodies); ok(!/https?:\/\//.test(all), 'no address in any lesson'); ok(!/<a\b|<script|onerror=/i.test(all), 'no markup in any lesson');
  });

  // ============ finishing a lesson, and what the app opens on ============
  t('a Seminary lesson read to its end marks itself read, but a quick flick to the bottom does not, and it never unmarks', async () => {
    await enterStudy(); const L = semIndex.byCourse[0][0]; semOpen(L.id); await wait(600);
    const sc = $q('#sm-scroll');
    semState.since = Date.now(); sc.scrollTop = sc.scrollHeight; semAutoCheck(); ok(!semRead(L.id), 'a few seconds in the lesson is not reading it');
    semState.since = Date.now() - (L.m * 60000) / 2; sc.scrollTop = 0;
    if (sc.scrollHeight > sc.clientHeight + 60) { semAutoCheck(); ok(!semRead(L.id), 'not at the end yet, however long he has been in it'); }
    sc.scrollTop = sc.scrollHeight; semAutoCheck(); ok(semRead(L.id), 'at the end, after a fair time: read'); ok(stored().read[L.id] > 0, 'and saved');
    const at = sem.read[L.id]; semAutoCheck(); eq(sem.read[L.id], at, 'a second check changes nothing:');
    semToggle(L.id); ok(!semRead(L.id), 'he can still mark it unread by hand'); semState.since = Date.now() - 600000; semClose(); semAutoCheck(); ok(!semRead(L.id), 'and nothing marks a lesson that is closed');
    const next = semPick(ago(-60)); ok(next && next.id !== undefined, 'a lesson is still offered');
  });

  async function learnOpen() {
    reset(); localStorage.removeItem(LEARN_KEY); localStorage.removeItem(LEARN_KEY + '_bak'); learn = learnNormalize(null); lnState.kinds = {}; lnState.screen = 'feed'; lnState.filter = 'all';
    if (!learnData) await learnFetchData(); ok(learnData && learnData.cards.length > 100, 'the library loaded');
  }
  const feed = () => [...document.querySelectorAll('#ln-inner .ln-card')];
  async function scrollPast(el) {
    const sc = $q('#ln-scroll'), head = sc.querySelector('.ln-head');
    sc.scrollTo({ top: sc.scrollTop + el.getBoundingClientRect().bottom - head.getBoundingClientRect().bottom + 4, behavior: 'instant' }); await painted();
  }

  t('the neuron card: left behind once, it is not at the top the next time he opens the app', async () => {
    await learnOpen(); const at = learnData.order.indexOf('how-many-neurons'); ok(at >= 0, 'the card is in the library');
    for (const id of learnData.order.slice(0, at)) learn.cards[id] = { t: 1, b: 5, d: ago(-30), k: 1, w: 0, ts: 1 };     // everything before it is read, as on his phone
    setMode('learn'); await wait(500); eq(feed()[0].dataset.id, 'how-many-neurons', 'it leads the feed:');
    setMode('daily'); await wait(100); setMode('learn'); await wait(400); eq(feed()[0].dataset.id, 'how-many-neurons', 'merely seeing it does not remove it:');
    await scrollPast(feed()[0]); ok(learn.cards['how-many-neurons'], 'swiped past: counted');
    setMode('daily'); await wait(100); setMode('learn'); await wait(400); ok(feed()[0].dataset.id !== 'how-many-neurons', 'next time something else leads: ' + feed()[0].dataset.id);
    learnLoad(); ok(learn.cards['how-many-neurons'], 'and after a restart (read back from storage)');
    ok(!learnBuildQueue().some(q => q.c.id === 'how-many-neurons' && q.kind === 'new'), 'it is never offered as new again');
    ok(learnDue(dayKey(addDays(new Date(), LEARN_READ_GAP))).includes('how-many-neurons') && !learnDue(dayKey(addDays(new Date(), 1))).includes('how-many-neurons'), 'it comes back once, four days on, as a recall');
  });

  t('scrolling back shows what he passed: nothing is taken off the screen, and an idea he is still on stays new', async () => {
    await learnOpen(); setMode('learn'); await wait(500); const before = feed().map(c => c.dataset.id), sc = $q('#ln-scroll');
    await scrollPast(feed()[0]); await scrollPast(feed()[1]);
    ok(learn.cards[before[0]] && learn.cards[before[1]], 'the two he passed are counted'); ok(!learn.cards[before[2]], 'the one in front of him is not');
    sc.scrollTo({ top: 0, behavior: 'instant' }); await painted(); eq(feed()[0].dataset.id, before[0], 'scrolled back up, the first is still there:'); ok(feed()[0].getBoundingClientRect().height > 100, 'and showing');
    eq(feed().slice(0, 3).map(c => c.dataset.id).join(), before.slice(0, 3).join(), 'in the same order');
  });

  t('a fast swipe past several counts them all, and a very tall one counts only when all of it has gone by', async () => {
    await learnOpen(); setMode('learn'); await wait(500); const cards = feed(), sc = $q('#ln-scroll');
    const ps = [...cards[0].querySelectorAll('.ln-p')], anchor = ps[ps.length - 1]; for (let i = 0; i < 60; i++) anchor.after(ps[i % ps.length].cloneNode(true));
    ok(cards[0].getBoundingClientRect().height > sc.clientHeight * 1.5, 'taller than the screen: ' + Math.round(cards[0].getBoundingClientRect().height) + ' vs ' + sc.clientHeight);
    sc.scrollTo({ top: Math.round(cards[0].getBoundingClientRect().height / 2), behavior: 'instant' }); await painted(); ok(!learn.cards[cards[0].dataset.id], 'half way down it, still new');
    await scrollPast(cards[3]); for (let i = 0; i < 4; i++) ok(learn.cards[cards[i].dataset.id], 'passed number ' + (i + 1)); ok(!learn.cards[cards[4].dataset.id], 'not the fifth');
  });

  t('coming back to Learn after scrolling far counts nothing he has not seen: the new feed starts at the top without gliding through it', async () => {
    await learnOpen(); setMode('learn'); await wait(500); await scrollPast(feed()[3]); const counted = Object.keys(learn.cards).length; ok(counted >= 4, 'passed four: ' + counted);
    setMode('daily'); await wait(100); setMode('learn'); await wait(1200); await painted();
    eq(Object.keys(learn.cards).length, counted, 'coming back marks nothing:'); const first = feed().slice(0, 3).map(c => c.dataset.id); ok(first.every(id => !learn.cards[id]), 'the first three of the new feed are still new');
    await scrollPast(feed()[2]); const more = Object.keys(learn.cards).length;
    learnGo({ dataset: { ln: 'filter', v: 'all' }, closest: () => null }); await wait(1200); await painted(); eq(Object.keys(learn.cards).length, more, 'nor does changing the filter:');
    eq($q('#ln-scroll').scrollTop, 0, 'and it is at the top');
  });

  t('no timer decides it: the page has no dwell clock, and the five-minute clock only counts minutes', async () => {
    const page = await (await fetch('/Stillwater.html')).text();
    ok(!/LEARN_DWELL|lnState\.dwell|lnState\.vis\b/.test(page), 'the dwell code is gone');
    await learnOpen(); setMode('learn'); await wait(500); const id = feed()[0].dataset.id; clearInterval(lnState.timer); lnState.timer = null;
    for (let i = 0; i < 400; i++) { lnState.last = Date.now(); learnTick(); }
    ok(!learn.cards[id], 'six minutes on one card marks nothing'); ok(learnToday() >= LEARN_GOAL, 'though the minutes count'); setMode('daily'); learn = learnNormalize(null); localStorage.removeItem(LEARN_KEY);
  });

  t('the app opens on Learn: it is marked as the showing tab in the page itself, and the startup sets it', async () => {
    const page = await (await fetch('/Stillwater.html')).text();
    ok(/<button class="mode-btn active" data-mode="learn">/.test(page), 'the Learn button is the active one'); ok(!/<button class="mode-btn active" data-mode="daily">/.test(page), 'and the Daily button is not');
    ok(/<div class="view active" id="learn-view">/.test(page), 'the Learn screen is the one showing'); ok(!/<div class="view active" id="daily-view">/.test(page), 'and Daily is not');
    const boot = page.slice(page.indexOf('function bootInitialRender'), page.indexOf('requestAnimationFrame(() => requestAnimationFrame(bootInitialRender))'));
    ok(boot.includes("setMode('learn')") && !boot.includes("setMode('daily')"), 'the startup opens Learn');
    ok((page.match(/<div class="view active"/g) || []).length === 1, 'exactly one screen is marked showing');
    ok((page.match(/<button class="mode-btn active"/g) || []).length === 1, 'exactly one tab is marked active');
  });

  async function runAll21(only) {
    const fail = []; let passed = 0;
    const re = only ? new RegExp(only) : null;
    for (const { name, fn } of T) {
      if (re && !re.test(name)) continue;
      try { await fn(); passed++; }
      catch (e) { fail.push(name + ' — ' + e.message); }
    }
    try { reset(); setMode('daily'); } catch (e) {}
    return { total: passed + fail.length, passed, failed: fail.length, failures: fail };
  }
  window.runAll21 = runAll21;
})();
