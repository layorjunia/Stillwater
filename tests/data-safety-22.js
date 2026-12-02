/* Round 22 — Letters to the future self. Same contract: runAll22(), or runAll22('regex').

   What this protects: a letter reaches the disk before its draft is let go; a sealed letter cannot be read early and a
   random arrival date is never shown; letters sit inside every safety layer (safety copy, export, import, deletion,
   encrypted cloud, merge by id); the phone's reminders get ids and times only, never the words; the Mind Map keeps its
   data and moves to the menu.

   Run signed OUT, from http://localhost. Needs fake-firestore.js loaded first. */
(function () {
  const T = [];
  const t = (n, f) => T.push({ name: n, fn: f });
  const ok = (v, m) => { if (!v) throw new Error(m || 'expected truthy'); };
  const eq = (a, b, m) => { if (a !== b) throw new Error(`${m || ''} expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const KEY = STORAGE_KEY, PIN = '73920486', SECRET = 'SECRET-LETTER-WORDS';
  const $q = s => document.querySelector(s);
  const tap = s => { const el = $q(s); if (!el) throw new Error('nothing to tap: ' + s); el.click(); };
  const type = (s, v) => { const el = $q(s); if (!el) throw new Error('nothing to type into: ' + s); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); };
  const stored = () => JSON.parse(localStorage.getItem(KEY) || '{}');
  const DAY = 86400000;
  const letter = (id, over) => Object.assign({ id, createdAt: Date.now() - 100 * DAY, updatedAt: Date.now() - 100 * DAY, at: Date.now() + 100 * DAY, pick: '3-6m', text: SECRET + ' ' + id, openedAt: 0 }, over || {});
  const due = (id, over) => letter(id, Object.assign({ at: Date.now() - DAY }, over || {}));
  const seed = (...ls) => { state.letters = ls.map(l => JSON.parse(JSON.stringify(l))); persist(); };
  const realConfirm = window.confirm, realAlert = window.alert;
  let asked = [], calls = [], tapped = '', perm = 'granted';

  function reset() {
    if (typeof cloudSaveTimer !== 'undefined' && cloudSaveTimer) { clearTimeout(cloudSaveTimer); cloudSaveTimer = null; }
    ['stillwater_wal', 'stillwater_wal_checkins', 'stillwater_wal_mind', LT_DRAFT_KEY, KEY + '_hwm', KEY + '_prev'].forEach(k => localStorage.removeItem(k));
    localStorage.setItem(KEY, JSON.stringify({ thoughts: [], grievances: [], journals: [], daily: {}, checkins: [], mind: [], letters: [], deleted: {} }));
    state.thoughts = []; state.grievances = []; state.journals = []; state.deleted = {}; state.daily = {}; state.checkins = []; state.mind = []; state.letters = [];
    state.current = { thought: null, grievance: null, journal: null, checkin: null };
    for (const t of ltGone.values()) clearTimeout(t); ltGone.clear(); ltForgetLast(); lt.draft = null; lt.signedOut = false; lt.perm = '';
    ltClose(); hasLoadedFromCloud = false; currentUser = null;
    localStorage.setItem('stillwater_legacy_prompted_', '1');
    localStorage.setItem('stillwater_legacy_pulled_test@example.invalid', '1');
    TestCloud.resetE2ee(PIN); hideUnlock();
    asked = []; calls = []; tapped = ''; perm = 'granted';
    window.confirm = (m) => { asked.push(m); return true; }; window.alert = (m) => { asked.push(m); };
    const el = $q('#lt-inner'); if (el) el.innerHTML = '';
  }
  function fakePhone() {                       // the native side, as the web page sees it
    const had = window.Capacitor;
    window.Capacitor = { Plugins: { StillwaterLetters: {
      status: async () => ({ permission: perm }), request: async () => { calls.push(['request']); return { permission: perm }; },
      schedule: async (x) => { calls.push(['schedule', JSON.parse(JSON.stringify(x))]); return { scheduled: x.letters.length }; },
      takeTapped: async () => { const id = tapped; tapped = ''; return { id }; }, openSettings: async () => { calls.push(['settings']); }, addListener: () => {} } } };
    return () => { if (had === undefined) delete window.Capacitor; else window.Capacitor = had; };
  }
  const lastSchedule = () => calls.filter(c => c[0] === 'schedule').pop();
  const enter = () => { setMode('daily'); setMode('letters'); };
  const write = (text) => { enter(); type('#lt-text', text); };

  // ============ the tab ============
  t('Letters sits in the bar where the Mind Map was; the Mind Map is in the menu with its answers untouched', () => {
    reset(); state.mind = [{ id: 'm1', kind: 'ex', ex: 'carried', at: 1, f: { what: 'KEPT' }, updatedAt: 1 }]; persist();
    eq([...document.querySelectorAll('.mode-btn')].map(b => b.dataset.mode).join(','), 'learn,journal,daily,study,checkin,letters', 'the bar:');
    setMode('letters'); eq([...document.querySelectorAll('#workspace > .view.active')].map(v => v.id).join(), 'letters-view', 'screens:');
    const link = $q('#sidebar .side-link[data-mode="mind"]'); ok(link, 'a Mind Map link in the menu'); eq(link.textContent.trim(), 'Mind Map', 'its name:');
    const box = $q('#sidebar .side-nav').getBoundingClientRect();
    document.querySelectorAll('#sidebar .side-link').forEach(b => { const r = b.getBoundingClientRect(); ok(r.left >= box.left - 1 && r.right <= box.right + 1 && b.scrollWidth <= b.clientWidth + 1, b.textContent.trim() + ' spills out of the menu'); });
    link.click(); eq(state.mode, 'mind', 'mode:'); eq(stored().mind[0].f.what, 'KEPT', 'its data:'); setMode('daily');
  });

  // ============ writing and sealing ============
  t('every keystroke of a letter is on disk, and comes back after a restart', () => {
    reset(); write('half a thought');
    eq(JSON.parse(localStorage.getItem(LT_DRAFT_KEY)).text, 'half a thought', 'on disk:');
    lt.draft = null; setMode('daily'); setMode('letters'); eq($q('#lt-text').value, 'half a thought', 'after a restart:');
  });

  t('Seal does it at once, with no pop-up: saved first, then a fresh page', () => {
    reset(); write(SECRET + ' one'); tap('[data-lt="seal"]');
    eq(asked.length, 0, 'nothing asked:');
    const s = stored().letters; eq(s.length, 1, 'saved:'); eq(s[0].text, SECRET + ' one', 'with the words'); eq(s[0].pick, '1-3m', 'default window:'); eq(s[0].openedAt, 0, 'unopened');
    eq($q('#lt-text').value, '', 'a fresh page to write on'); eq(JSON.parse(localStorage.getItem(LT_DRAFT_KEY)).text, '', 'and on disk');
    ok($q('#lt-inner .lt-undo').textContent.includes('Sealed'), 'says so, with Undo');
  });

  t('sealed letters are out of sight: a quiet line at the bottom, no count, shown only after a tap and hidden again on every visit', () => {
    reset(); seed(letter('s1'), letter('s2'), due('o1', { openedAt: 5 })); enter();
    eq($q('#lt-inner .lt-row [data-lt="del:s1"]'), null, 'no sealed letter is listed on entering');
    const peek = $q('#lt-inner [data-lt="peek"]'); ok(peek, 'a line to show them'); eq(peek.textContent, 'Sealed letters', 'it says only that:');
    ok(!/\d/.test(peek.textContent), 'no count'); ok(!$q('#lt-inner').textContent.includes(SECRET + ' s1'), 'no words, ever');
    const lists = [...$q('#lt-lists').children]; eq(lists[lists.length - 1], peek, 'it is the last thing on the screen:');
    tap('[data-lt="peek"]'); ok($q('#lt-inner [data-lt="del:s1"]') && $q('#lt-inner [data-lt="del:s2"]'), 'a tap shows them');
    ok(!$q('#lt-inner').textContent.includes(SECRET), 'still without their words'); eq($q('#lt-inner [data-lt="open:s1"]'), null, 'and they cannot be opened');
    tap('[data-lt="peek"]'); eq($q('#lt-inner [data-lt="del:s1"]'), null, 'a second tap hides them');
    tap('[data-lt="peek"]'); setMode('daily'); setMode('letters'); eq($q('#lt-inner [data-lt="del:s1"]'), null, 'and leaving hides them again');
    reset(); seed(due('o2', { openedAt: 5 })); enter(); eq($q('#lt-inner [data-lt="peek"]'), null, 'with nothing sealed there is no line at all');
  });

  t('Undo takes the letter back: the words return to the page and the record goes for good', () => {
    reset(); write(SECRET + ' hasty'); tap('[data-lt="pick:3-6m"]'); tap('[data-lt="seal"]'); const id = state.letters[0].id;
    tap('[data-lt="unseal"]');
    eq($q('#lt-text').value, SECRET + ' hasty', 'back on the page:'); eq(JSON.parse(localStorage.getItem(LT_DRAFT_KEY)).text, SECRET + ' hasty', 'and on disk:'); eq(ltDraft().pick, '3-6m', 'same window:');
    eq(stored().letters.length, 0, 'record gone:'); ok(stored().deleted[id] > 0, 'and marked deleted'); healFromHighWaterMark(); eq(state.letters.length, 0, 'the safety copy does not bring it back:');
    eq($q('#lt-inner .lt-undo'), null, 'the offer goes');
  });

  t('Undo keeps anything typed since', () => {
    reset(); write('first'); tap('[data-lt="seal"]'); type('#lt-text', 'second'); tap('[data-lt="unseal"]');
    eq($q('#lt-text').value, 'first\n\nsecond', 'both kept:');
  });

  t('if the letter cannot be saved, the draft is kept', () => {
    reset(); write(SECRET + ' precious');
    // overridden on localStorage itself, as the other rounds do (their restore leaves a property there that would hide a prototype override)
    const real = localStorage.setItem; let refused = 0;
    localStorage.setItem = function (k, v) { if (k === KEY) { refused++; const e = new Error('full'); e.name = 'QuotaExceededError'; throw e; } return real.call(localStorage, k, v); };
    try { tap('[data-lt="seal"]'); } finally { localStorage.setItem = real; }
    ok(refused > 0, 'the save really was refused');
    eq(JSON.parse(localStorage.getItem(LT_DRAFT_KEY)).text, SECRET + ' precious', 'the draft:');
  });

  t('an empty letter, a missing date and a date gone by are refused', () => {
    reset(); enter(); tap('[data-lt="seal"]'); eq(state.letters.length, 0, 'empty:'); eq(asked.length, 0, 'no pop-up:');
    type('#lt-text', 'x'); tap('[data-lt="pick:date"]'); tap('[data-lt="seal"]'); eq(state.letters.length, 0, 'no date:');
    type('#lt-date', '2001-01-01'); tap('[data-lt="seal"]'); eq(state.letters.length, 0, 'past date:');
    eq(ltDateAt('2027-02-30'), 0, 'a day that does not exist:');
  });

  const minute = (ts) => { const d = new Date(ts); return d.getHours() * 60 + d.getMinutes(); };
  t('there is no time to choose, and a chosen date arrives that day at some time from 10 AM to 7 PM', () => {
    reset(); write('x'); eq($q('#lt-inner [data-lt^="hour:"]'), null, 'no time buttons');
    tap('[data-lt="pick:date"]'); const y = new Date().getFullYear() + 1; type('#lt-date', y + '-03-09'); tap('[data-lt="seal"]');
    const at = new Date(state.letters[0].at); eq([at.getFullYear(), at.getMonth(), at.getDate()].join('-'), [y, 2, 9].join('-'), 'the day:');
    ok(minute(state.letters[0].at) >= 600 && minute(state.letters[0].at) <= 1140, 'the time: ' + at);
    tap('[data-lt="peek"]'); const row = $q('#lt-inner .lt-row em').textContent; eq(row, 'Arrives Mar 9, ' + y, 'the day is shown, not the time:');
  });

  t('the five windows stay inside their months, every time from 10 AM to 7 PM, ends included and really random', () => {
    const now = new Date(2027, 0, 31, 22, 15);
    for (const [pick, [a, b]] of Object.entries(LT_WINDOWS)) {
      const lo = ltAddMonths(now, a), hi = ltAddMonths(now, b);
      const first = new Date(ltRandomAt(pick, now, () => 0)), last = new Date(ltRandomAt(pick, now, () => 0.9999999));
      eq(first.toDateString(), lo.toDateString(), pick + ' earliest day:'); eq(last.toDateString(), hi.toDateString(), pick + ' latest day:');
      eq(minute(first.getTime()), 600, 'earliest time 10:00:'); eq(minute(last.getTime()), 1140, 'latest time 7:00 PM:');
      for (let i = 0; i < 500; i++) { const d = ltRandomAt(pick, now); ok(d >= first.getTime() && d <= last.getTime() && minute(d) >= 600 && minute(d) <= 1140, pick + ' out of range: ' + new Date(d)); }
    }
    eq(ltAddMonths(new Date(2027, 0, 31), 1).toDateString(), new Date(2027, 1, 28).toDateString(), 'Jan 31 plus a month:');
    eq(Object.keys(LT_WINDOWS).join(), '1-3m,3-6m,9-12m,1-3y,3-5y', 'the windows he asked for:');
    eq(LT_WINDOWS['3-5y'].slice(0, 2).join('-'), '36-60', 'three to five years, in months:');
    const times = new Set(), days = new Set(); for (let i = 0; i < 400; i++) { const d = ltRandomAt('1-3y', now); times.add(minute(d)); days.add(new Date(d).toDateString()); }
    ok(times.size > 200 && days.size > 200, 'varied: ' + times.size + ' times, ' + days.size + ' days');
  });

  t('today can be chosen only while there is time left before 7 PM, and the time is still ahead', () => {
    const noon = new Date(2027, 4, 5, 12, 30), late = new Date(2027, 4, 5, 19, 5), early = new Date(2027, 4, 5, 7, 0);
    for (let i = 0; i < 200; i++) { const at = ltDateAt('2027-05-05', noon); ok(at > noon.getTime() && minute(at) <= 1140, 'ahead of now: ' + new Date(at)); }
    eq(minute(ltDateAt('2027-05-05', early, () => 0)), 600, 'early morning: from 10:');
    eq(ltDateAt('2027-05-05', late), 0, 'after 7 PM: not today'); eq(ltDateAt('2027-05-04', noon), 0, 'not yesterday');
  });

  t('a random date is never shown, and sealed letters are listed by when they were written', () => {
    reset();
    const far = letter('old', { createdAt: Date.now() - 20 * DAY, at: Date.now() + 900 * DAY, pick: '1-3y' }), soon = letter('new', { createdAt: Date.now() - 10 * DAY, at: Date.now() + 40 * DAY, pick: '1-3m' });
    seed(far, soon); enter(); tap('[data-lt="peek"]');
    const text = $q('#lt-inner').textContent;
    ok(!text.includes(ltDay(far.at)) && !text.includes(ltDay(soon.at)), 'no arrival date on screen');
    ok(text.includes('Arrives 1 to 3 years after writing') && text.includes('Arrives 1 to 3 months after writing'), 'the window is shown');
    ok(text.indexOf('after writing') >= 0 && text.indexOf('1 to 3 months after') < text.indexOf('1 to 3 years after'), 'newest writing first, not soonest arrival');
    ok(!$q('#lt-inner').innerHTML.includes(String(far.at)) && !$q('#lt-inner').innerHTML.includes(SECRET + ' old'), 'neither the time nor the words are in the page');
  });

  t('a sealed letter cannot be opened, by a tap or by a tapped notification', async () => {
    reset(); const un = fakePhone();
    try {
      seed(letter('shut')); enter(); eq($q('#lt-inner [data-lt="open:shut"]'), null, 'no way to tap it open');
      eq(ltOpen('shut'), false, 'refused'); eq($q('#ltreader').hidden, true, 'no reader'); eq(state.letters[0].openedAt, 0, 'still sealed');
      tapped = 'shut'; await ltTakeTapped(); eq($q('#ltreader').hidden, true, 'a stray notification does not open it'); eq(state.letters[0].openedAt, 0, 'still sealed');
    } finally { un(); }
  });

  // ============ arriving ============
  t('an arrived letter says a message is waiting, counts on the tab, opens, and can be read again', () => {
    reset(); seed(due('a'), letter('b')); setMode('daily'); ltBadge();
    eq($q('#mode-letter-badge').hidden, false, 'the tab is marked'); eq($q('#mode-letter-badge').textContent, '1', 'count:');
    setMode('letters'); ok($q('#lt-inner').textContent.includes('A message is waiting for you'), 'said');
    tap('#lt-inner [data-lt="open:a"]'); eq($q('#ltreader').hidden, false, 'reader'); ok($q('#ltr-inner').textContent.includes(SECRET + ' a'), 'the words');
    ok(stored().letters.find(l => l.id === 'a').openedAt > 0, 'remembered as opened'); eq($q('#mode-letter-badge').hidden, true, 'the mark goes');
    tap('#lt-back'); eq($q('#ltreader').hidden, true, 'closed'); eq($q('#ltr-inner').textContent, '', 'and cleared');
    ok(!$q('#lt-inner').textContent.includes('A message is waiting'), 'no longer waiting'); tap('#lt-inner [data-lt="open:a"]'); ok($q('#ltr-inner').textContent.includes(SECRET + ' a'), 'read again'); ltClose();
  });

  t('a letter’s words are only ever text, never markup', () => {
    reset(); seed(due('x', { text: '<img src=x onerror="window.__ltpwn=1"> & "q"\nsecond line' })); enter(); tap('[data-lt="open:x"]');
    eq($q('#ltr-inner img'), null, 'no element made'); ok($q('#ltr-inner .lt-body').textContent.includes('<img src=x'), 'shown as written'); eq(window.__ltpwn, undefined, 'nothing ran'); ltClose();
  });

  // ============ deleting ============
  t('Delete needs no pop-up and can be undone; nothing is removed until then', () => {
    reset(); seed(letter('go'), letter('stay')); enter(); tap('[data-lt="peek"]'); tap('[data-lt="del:go"]');
    eq(asked.length, 0, 'nothing asked:'); ok($q('#lt-inner .lt-row.gone'), 'the row says Deleted'); eq(stored().letters.length, 2, 'still saved while it can be undone:');
    tap('[data-lt="keep:go"]'); eq($q('#lt-inner .lt-row.gone'), null, 'back:'); eq(state.letters.length, 2, 'both:'); ok(!stored().deleted.go, 'not marked');
  });

  t('leaving the screen or the app finishes a delete, and it never comes back from the safety copy or a backup', async () => {
    reset(); seed(letter('go'), letter('also'), letter('stay')); const backup = collectForExport(); enter();
    tap('[data-lt="peek"]'); tap('[data-lt="del:go"]'); setMode('daily'); eq(stored().letters.map(l => l.id).sort().join(), 'also,stay', 'left the screen:');
    setMode('letters'); tap('[data-lt="peek"]'); tap('[data-lt="del:also"]'); flushPending(); eq(stored().letters.map(l => l.id).join(), 'stay', 'left the app:');
    healFromHighWaterMark(); eq(state.letters.map(l => l.id).join(), 'stay', 'after healing:');
    await importBackup({ text: async () => JSON.stringify(backup) }); eq(state.letters.map(l => l.id).join(), 'stay', 'after importing an old backup:');
  });

  // ============ the safety layers ============
  t('letters survive a store that lost them (the safety copy), and a restart', () => {
    reset(); seed(letter('k1'), due('k2'));
    const s = stored(); delete s.letters; localStorage.setItem(KEY, JSON.stringify(s)); state.letters = [];
    restoreOnLaunch(); eq(state.letters.map(l => l.id).sort().join(), 'k1,k2', 'put back:');
    persist(); eq(stored().letters.length, 2, 'and saved:');
  });

  t('Export carries letters, Import only adds, and junk is dropped', async () => {
    reset(); seed(letter('e1', { text: 'newer here', updatedAt: Date.now() }));
    const out = collectForExport(); eq(out.letters.length, 1, 'exported:');
    out.letters = [letter('e1', { text: 'older copy', updatedAt: 5 }), letter('e2'), { id: 'bad1' }, { id: 'bad2', text: '', at: 5 }, { id: 'bad3', text: 'x', at: 'soon' }, null, 'x'];
    await importBackup({ text: async () => JSON.stringify(out) });
    eq(state.letters.map(l => l.id).sort().join(), 'e1,e2', 'added, junk dropped:'); eq(state.letters.find(l => l.id === 'e1').text, 'newer here', 'the newer copy wins');
    eq(normalizeCloudPayload({}).letters.length, 0, 'an old backup without letters:');
  });

  t('the newest copy of a letter wins a merge, so an opened letter stays opened', () => {
    reset();
    const shut = due('m', { updatedAt: 10 }), opened = due('m', { updatedAt: 20, openedAt: 20 });
    eq(unionPayload({ letters: [shut] }, { letters: [opened] }).letters[0].openedAt, 20, 'either way:'); eq(unionPayload({ letters: [opened] }, { letters: [shut] }).letters[0].openedAt, 20, 'round:');
    eq(unionPayload({ letters: [shut] }, { letters: [], deleted: { m: 1 } }).letters.length, 0, 'a deletion outranks it:');
    eq((readCloudEnvelope({ letters: [shut] }).plain || { letters: [] }).letters.length, 1, 'a readable cloud copy is read for letters too:');
  });

  t('the cloud copy is sealed: no word or field of a letter can be seen, and a new phone gets them back', async () => {
    reset(); seed(letter('c1'), due('c2'));
    const cloud = new TestCloud.FakeCloud({}); const un = cloud.install();
    try {
      eq(TestCloud.docProblem(currentPayload()), '', 'fits Firestore:');
      eq(await cloudLoadOrMigrate('u'), 'synced', 'sync:');
      const doc = cloud.peek(), text = JSON.stringify(doc);
      ok(doc.enc && !doc.letters, 'only the sealed copy'); [SECRET, btoa(SECRET), '"letters"', 'openedAt', '3-6m'].forEach(w => ok(text.indexOf(w) < 0, 'the cloud shows ' + w));
      eq((await e2eeDecrypt(doc.enc, e2ee.key)).data.letters.map(l => l.id).sort().join(), 'c1,c2', 'opens to them:');
      state.letters = []; localStorage.setItem(KEY, '{}'); localStorage.removeItem(KEY + '_hwm');
      eq(await cloudLoadOrMigrate('u'), 'synced', 'again:'); eq(state.letters.map(l => l.id).sort().join(), 'c1,c2', 'back on the device:');
    } finally { un(); currentUser = null; hasLoadedFromCloud = false; TestCloud.resetE2ee(null); hideUnlock(); }
  });

  t('a cloud that holds only a letter is not mistaken for an empty one', async () => {
    reset(); state.journals = [{ id: 'jj', title: 'x', text: 'mine', type: 'negative', savedAt: 9 }]; persist();
    const sealed = await TestCloud.sealedDoc({ thoughts: [], grievances: [], journals: [], daily: {}, checkins: [], mind: [], letters: [letter('only')], deleted: {} }, PIN, 2);
    const cloud = new TestCloud.FakeCloud({ 'users/u': sealed.doc }); const un = cloud.install();
    try {
      eq(await cloudLoadOrMigrate('u'), 'synced', 'sync:'); ok(state.letters.some(l => l.id === 'only'), 'it arrives'); ok(state.journals.some(j => j.id === 'jj'), 'the journal stays');
      ok((await e2eeDecrypt(cloud.peek().enc, e2ee.key)).data.letters.some(l => l.id === 'only'), 'and is still in the cloud');
    } finally { un(); currentUser = null; hasLoadedFromCloud = false; TestCloud.resetE2ee(null); hideUnlock(); }
  });

  // ============ the screen ============
  const slide = (i) => { const r = $q('#lt-range'); r.value = String(i); r.dispatchEvent(new Event('input', { bubbles: true })); };
  t('the slider has a stop for each choice; sliding picks it, says it, and it is remembered', () => {
    reset(); enter(); const r = $q('#lt-range'); eq([r.type, r.min, r.max, r.step].join(), 'range,0,5,1', 'six stops:');
    const want = [['1-3m', '1 to 3 months'], ['3-6m', '3 to 6 months'], ['9-12m', '9 to 12 months'], ['1-3y', '1 to 3 years'], ['3-5y', '3 to 5 years'], ['date', 'A date you choose']];
    want.forEach(([pick, words], i) => {
      slide(i); eq(ltDraft().pick, pick, 'stop ' + i + ':'); eq($q('#lt-out').textContent, words, 'said:'); eq(r.getAttribute('aria-valuetext'), words, 'to a screen reader:');
      eq([...document.querySelectorAll('#lt-inner .lt-stop')].findIndex(b => b.classList.contains('on')), i, 'its label lights:'); eq($q('#lt-date').hidden, pick !== 'date', 'date field:');
    });
    slide(4); lt.draft = null; $q('#lt-inner').innerHTML = ''; setMode('daily'); setMode('letters'); eq($q('#lt-range').value, '4', 'after a restart:');
    tap('#lt-inner [data-lt="pick:3-6m"]'); eq($q('#lt-range').value, '1', 'tapping a label moves the slider:');
  });

  t('a 3 to 5 year letter is sealed from the slider, arrives within those years and gets its reminder', async () => {
    reset(); const un = fakePhone();
    try {
      write(SECRET + ' far'); slide(4); tap('[data-lt="seal"]'); await wait(60);
      const l = stored().letters[0], now = new Date(); eq(l.pick, '3-5y', 'window:');
      ok(l.at >= ltAddMonths(now, 36).getTime() && l.at < ltAddMonths(now, 60).getTime() + DAY, 'when: ' + new Date(l.at).getFullYear());
      eq(lastSchedule()[1].letters[0].at, l.at, 'reminder:'); tap('[data-lt="peek"]'); ok($q('#lt-inner').textContent.includes('Arrives 3 to 5 years after writing'), 'shown as a window only (once the sealed letters are shown)');
    } finally { un(); }
  });

  t('a chosen date shows above the slider', () => {
    reset(); enter(); slide(5); const y = new Date().getFullYear() + 1; type('#lt-date', y + '-03-09'); eq($q('#lt-out').textContent, 'Mar 9, ' + y, 'said:');
  });

  t('everything needed to write and seal fits one screen: Seal, the slider, then the page', () => {
    reset(); enter(); const seal = $q('#lt-inner .lt-seal').getBoundingClientRect(), stops = [...document.querySelectorAll('#lt-inner .lt-stop')], page = $q('#lt-text').getBoundingClientRect();
    eq(stops.map(b => b.textContent).join(' | '), '1-3 mo | 3-6 mo | 9-12 mo | 1-3 yr | 3-5 yr | Date', 'the labels:');
    const boxes = stops.map(b => b.getBoundingClientRect()), card = $q('#lt-inner .lt-when').getBoundingClientRect();
    eq(new Set(boxes.map(r => Math.round(r.top))).size, 1, 'on one row:');
    for (let i = 1; i < boxes.length; i++) ok(boxes[i].left >= boxes[i - 1].right, stops[i].textContent + ' overlaps its neighbor');
    ok(boxes[0].left >= card.left && boxes[5].right <= card.right, 'inside the card');
    ok(seal.bottom <= card.top && card.bottom <= page.top, 'in that order');
    ok(page.bottom <= innerHeight && page.height >= 200, 'the page fits: bottom ' + Math.round(page.bottom) + ' of ' + innerHeight);
  });

  t('redrawing never interrupts typing', async () => {
    reset(); const un = fakePhone();
    try {
      seed(letter('a'), due('b')); enter(); const box = $q('#lt-text'); box.focus(); type('#lt-text', 'mid sentence'); box.setSelectionRange(3, 3);
      lettersChanged(); await ltRefreshPermission(); ltDelete('a'); ltDeleteNow('a');
      ok($q('#lt-text') === box, 'the same page, not a new one'); eq(box.value, 'mid sentence', 'words:'); eq(box.selectionStart, 3, 'the cursor stays:');
      if (document.hasFocus()) ok(document.activeElement === box, 'still typing there');
    } finally { un(); }
  });

  // ============ the reminders ============
  t('sealing asks for notifications and hands the phone ids and times only', async () => {
    reset(); const un = fakePhone();
    try {
      write(SECRET + ' for later'); tap('[data-lt="seal"]'); await wait(60);
      ok(calls.some(c => c[0] === 'request'), 'permission asked');
      const x = lastSchedule()[1]; eq(x.letters.length, 1, 'one reminder:'); eq(Object.keys(x.letters[0]).sort().join(), 'at,id', 'only these:'); eq(x.letters[0].at, state.letters[0].at, 'for that time');
      ok(!JSON.stringify(calls).includes(SECRET), 'no words leave the page');
    } finally { un(); }
  });

  t('the list sent to the phone is the sealed letters, soonest first, at most sixty; opened ones are cleared', async () => {
    reset(); const un = fakePhone();
    try {
      const many = Array.from({ length: 70 }, (_, i) => letter('n' + i, { at: Date.now() + (100 - i) * DAY }));
      seed(due('was'), due('seen', { openedAt: 5 }), ...many); await ltSyncNotifications();
      const x = lastSchedule()[1]; eq(x.letters.length, 60, 'sixty:'); eq(x.letters[0].id, 'n69', 'soonest first:'); ok(!x.letters.some(l => l.id === 'was' || l.id === 'seen'), 'nothing past'); eq(x.clear.join(), 'seen', 'cleared:');
      calls = []; lt.signedOut = true; await ltSyncNotifications(); eq(calls.length, 0, 'signed out: the reminders on the phone are left alone:');
    } finally { un(); }
  });

  t('deleting a letter takes its reminder away', async () => {
    reset(); const un = fakePhone();
    try {
      seed(letter('d1'), letter('d2')); enter(); tap('[data-lt="peek"]'); tap('[data-lt="del:d1"]'); ltCommit(); await wait(30);
      eq(lastSchedule()[1].letters.map(l => l.id).join(), 'd2', 'left:');
    } finally { un(); }
  });

  t('tapping the notification goes to Letters and opens that letter', async () => {
    reset(); const un = fakePhone();
    try {
      seed(due('hit'), due('other')); setMode('daily'); tapped = 'hit'; await ltTakeTapped();
      eq(state.mode, 'letters', 'on the tab'); eq($q('#ltreader').hidden, false, 'open'); ok($q('#ltr-inner').textContent.includes(SECRET + ' hit'), 'that one'); ltClose();
      setMode('daily'); await ltTakeTapped(); eq(state.mode, 'daily', 'asked again with nothing tapped, nothing happens:');
    } finally { un(); }
  });

  t('opened from a notification, the app does not put Learn over the letter while it is still starting', async () => {
    reset(); const un = fakePhone();
    try {
      seed(due('cold')); setMode('learn'); lt.booted = false; tapped = 'cold';
      await ltTakeTapped(); eq(state.mode, 'learn', 'nothing yet while starting:'); eq(tapped, 'cold', 'the tap is still held');
      bootInitialRender(); await wait(50);
      eq(state.mode, 'letters', 'after the first screen, to the letter:'); eq($q('#ltreader').hidden, false, 'open'); ok($q('#ltr-inner').textContent.includes(SECRET + ' cold'), 'that letter'); ltClose();
    } finally { lt.booted = true; un(); }
  });

  t('with notifications refused it says so, with a way to Settings; on a web page there is no mention', async () => {
    reset(); const un = fakePhone(); perm = 'denied';
    try { enter(); await wait(60); ok($q('#lt-inner').textContent.includes('Notifications are off'), 'said'); tap('[data-lt="settings"]'); await wait(20); ok(calls.some(c => c[0] === 'settings'), 'opens Settings'); }
    finally { un(); }
    reset(); enter(); await wait(30); ok(!$q('#lt-inner').textContent.includes('Notifications'), 'nothing on the web');
  });

  // ============ readable ============
  const rgba = s => { const m = /rgba?\(([^)]+)\)/.exec(s); if (!m) return null; const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const over = (a, b) => ({ r: a.r * a.a + b.r * (1 - a.a), g: a.g * a.a + b.g * (1 - a.a), b: a.b * a.a + b.b * (1 - a.a), a: 1 });
  const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
  function audit(root) {
    const bad = []; let checked = 0;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n; (n = walker.nextNode());) {
      const el = n.parentElement; if (!n.nodeValue.trim() || !el || !el.getClientRects().length) continue;
      const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      if (/rgba\(0, 0, 0, 0\)|transparent/.test(cs.webkitTextFillColor || '')) continue;      // the gradient page title
      const chain = []; for (let e = el; e; e = e.parentElement) chain.unshift(e);
      let bg = { r: 45, g: 122, b: 177, a: 1 };
      for (const e of chain) { const c = rgba(getComputedStyle(e).backgroundColor); if (c && c.a > 0) bg = over(c, bg); }
      const fg = rgba(cs.color), x = lum(over(fg, bg)), y = lum(bg), r = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); checked++;
      if (r < 4.5) bad.push(n.nodeValue.trim().slice(0, 24) + ' ' + r.toFixed(2));
    }
    return { bad, checked };
  }
  t('every word on the Letters screen and in an opened letter can be read', async () => {
    reset(); const un = fakePhone(); perm = 'denied';
    try {
      seed(due('r1'), letter('r2'), letter('r3', { pick: 'date' }), due('r4', { openedAt: 5 })); enter(); await wait(60);
      let a = audit($q('#lt-inner')); ok(a.checked > 12, 'looked at ' + a.checked); eq(a.bad.join(' | '), '', 'screen:');
      tap('[data-lt="pick:date"]'); a = audit($q('#lt-inner')); eq(a.bad.join(' | '), '', 'with a date picker:');
      tap('[data-lt="peek"]'); a = audit($q('#lt-inner')); eq(a.bad.join(' | '), '', 'with the sealed letters shown:');
      tap('[data-lt="del:r2"]'); type('#lt-text', 'x'); tap('[data-lt="pick:1-3m"]'); tap('[data-lt="seal"]'); a = audit($q('#lt-inner')); eq(a.bad.join(' | '), '', 'with Undo showing:');
      tap('[data-lt="open:r1"]'); a = audit($q('#ltreader')); ok(a.checked >= 3, 'reader ' + a.checked); eq(a.bad.join(' | '), '', 'reader:'); ltClose();
    } finally { un(); }
  });

  async function runAll22(only) {
    // started right after a page load, the app's first screen may not be up yet (a hidden pane draws slowly): wait for it
    for (let i = 0; i < 100 && !lt.booted; i++) await wait(100);
    ok(lt.booted, 'the app finished starting');
    const fail = []; let passed = 0;
    const re = only ? new RegExp(only) : null;
    for (const { name, fn } of T) {
      if (re && !re.test(name)) continue;
      try { await fn(); passed++; }
      catch (e) { fail.push(name + ' — ' + e.message); }
    }
    try { reset(); setMode('daily'); TestCloud.resetE2ee(null); } catch (e) {}
    window.confirm = realConfirm; window.alert = realAlert;
    return { total: passed + fail.length, passed, failed: fail.length, failures: fail };
  }
  window.runAll22 = runAll22;
})();
