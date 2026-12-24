/* Round 23 — one account on two devices. Same contract: runAll23().

   What this protects: Study, Seminary and Learn progress travel inside the encrypted copy and are merged, never
   replaced; an un-tick is not undone by the other device; an open app picks up the other device's writes but never
   while he is typing; progress can never stop the journal from syncing.

   Run signed OUT, from http://localhost. Needs fake-firestore.js loaded first. */
(function () {
  const T = [];
  const t = (n, f) => T.push({ name: n, fn: f });
  const ok = (v, m) => { if (!v) throw new Error(m || 'expected truthy'); };
  const eq = (a, b, m) => { if (a !== b) throw new Error(`${m || ''} expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`); };
  const PIN = '73920486', DAY = '2026-12-01';
  const A = () => STUDY_OT[0].id, B = () => STUDY_NT[0].id;
  const PROGRESS_KEYS = () => [STUDY_KEY, SEM_KEY, LEARN_KEY].flatMap(k => [k, k + '_bak']);

  /** A device with nothing on it, signed in to the same account. */
  function freshDevice() {
    clearTimeout(cloudSaveTimer); cloudSaveTimer = null; clearTimeout(progressTimer); progressTimer = null;
    PROGRESS_KEYS().forEach(k => localStorage.removeItem(k));
    ['stillwater_wal', 'stillwater_wal_checkins', 'stillwater_wal_mind', STORAGE_KEY + '_hwm', STORAGE_KEY + '_prev'].forEach(k => localStorage.removeItem(k));
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ thoughts: [], grievances: [], journals: [], daily: {}, checkins: [], mind: [], letters: [], deleted: {} }));
    state.thoughts = []; state.grievances = []; state.journals = []; state.deleted = {}; state.daily = {}; state.checkins = []; state.mind = []; state.letters = [];
    state.current = { thought: null, grievance: null, journal: null, checkin: null };
    studyLoad(); semLoad(); learnLoad();
    hasLoadedFromCloud = false; e2ee.progSig = '';
  }
  async function signIn() { currentUser = { uid: 'u', email: 'test@example.invalid' }; return cloudLoadOrMigrate('u'); }
  async function withCloud(fn) {
    localStorage.setItem('stillwater_legacy_prompted_test@example.invalid', '1'); localStorage.setItem('stillwater_legacy_pulled_test@example.invalid', '1');
    const kept = PROGRESS_KEYS().map(k => [k, localStorage.getItem(k)]);
    TestCloud.resetE2ee(PIN); freshDevice();
    const cloud = new TestCloud.FakeCloud({}), un = cloud.install();
    try { await fn(cloud); }
    finally {
      un(); delete document.hidden; currentUser = null; hasLoadedFromCloud = false; freshDevice(); TestCloud.resetE2ee(null); hideUnlock();
      kept.forEach(([k, v]) => { if (v !== null) localStorage.setItem(k, v); }); studyLoad(); semLoad(); learnLoad();
    }
  }
  const inCloud = async (cloud) => TestCloud.readable(cloud.peek('users/u'));
  /** Another device writes: change what the cloud holds and move the revision on. */
  async function elsewhere(cloud, change) {
    const doc = cloud.peek('users/u'), data = (await e2eeDecrypt(doc.enc, e2ee.key)).data;
    change(data);
    const sealed = await e2eeEncrypt(data, e2ee.key, e2ee.salt, e2ee.iterUsed);
    cloud.docs.set('users/u', { enc: sealed.env, rev: doc.rev + 1, updatedAt: Date.now() });
  }
  const visible = () => Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
  function doSomeProgress() {
    study.days[DAY] = { a: [A(), null, null], r: [1000, 0, 0], n: 'my note', nt: 1000 };
    sem.read['a-lesson'] = 2000; sem.days[DAY] = 'a-lesson';
    learn.saved['testing'] = 3000; learn.days[DAY] = { s: 120, n: 2, a: 1, r: 1 };
    studySaveNow(); semSaveNow(); learnSaveNow();
  }

  t('progress goes up inside the encrypted copy and arrives on a second device', () => withCloud(async (cloud) => {
    await signIn(); doSomeProgress();
    state.journals.push({ id: 'j1', savedAt: 1, type: 'negative', text: 'x' }); persist();
    eq(await e2eeSyncUp('u', {}), 'synced', 'sent:');
    ok(!cloud.text().includes('my note') && !cloud.text().includes('a-lesson'), 'nothing readable in the cloud');
    freshDevice(); eq(Object.keys(study.days).length, 0, 'an empty device:');
    eq(await signIn(), 'synced', 'signs in:');
    eq(study.days[DAY].r[0], 1000, 'the Study mark:'); eq(study.days[DAY].n, 'my note', 'the note:');
    eq(sem.read['a-lesson'], 2000, 'the Seminary lesson:'); eq(learn.saved.testing, 3000, 'the saved idea:'); eq(learn.days[DAY].s, 120, 'the learning time:');
    ok(JSON.parse(localStorage.getItem(STUDY_KEY)).days[DAY], 'and on disk');
  }));

  t('what each device did alone is joined, and the cloud ends up with both', () => withCloud(async (cloud) => {
    await signIn(); doSomeProgress(); await e2eeSyncUp('u', {});
    freshDevice();
    study.days[DAY] = { a: [B(), null, null], r: [1500, 0, 0], n: '' }; studySaveNow(); sem.read['b-lesson'] = 1; semSaveNow();
    await signIn(); await e2ee.chain;
    const d = study.days[DAY]; ok(d.a.includes(A()) && d.a.includes(B()), 'both readings on the day');
    const p = (await inCloud(cloud)).progress; ok(p.seminary.read['a-lesson'] && p.seminary.read['b-lesson'], 'both in the cloud');
  }));

  t('an un-tick is not undone by the copy that still has the tick', () => withCloud(async (cloud) => {
    await signIn(); doSomeProgress(); await e2eeSyncUp('u', {});
    await elsewhere(cloud, (d) => {
      d.progress.study.un = { [DAY + '|' + A()]: 5000 }; d.progress.study.days[DAY].r = [0, 0, 0];
      d.progress.seminary.un = { 'a-lesson': 5000 }; delete d.progress.seminary.read['a-lesson'];
      d.progress.learn.un = { testing: 5000 }; delete d.progress.learn.saved.testing;
    });
    await signIn(); await e2ee.chain;
    eq(study.days[DAY].r[0], 0, 'the Study mark stays off:'); ok(!sem.read['a-lesson'], 'the lesson stays unread'); ok(!learn.saved.testing, 'the idea stays unsaved');
    const p = (await inCloud(cloud)).progress; ok(!p.seminary.read['a-lesson'] && !p.learn.saved.testing, 'and the cloud is not given them back');
  }));

  t('the later note wins', () => withCloud(async (cloud) => {
    await signIn(); doSomeProgress(); await e2eeSyncUp('u', {});
    await elsewhere(cloud, (d) => { d.progress.study.days[DAY].n = 'written later'; d.progress.study.days[DAY].nt = 9000; });
    await signIn(); eq(study.days[DAY].n, 'written later', 'note:');
  }));

  t('an open app picks up the other device’s writing when it comes back to the front, but not while he is typing', () => withCloud(async (cloud) => {
    await signIn(); state.journals.push({ id: 'j1', savedAt: 1, type: 'negative', text: 'mine' }); persist(); await e2eeSyncUp('u', {});
    visible();
    eq(await syncPull(), false, 'nothing changed, nothing done:');
    await elsewhere(cloud, (d) => { d.journals.push({ id: 'j2', savedAt: 2, type: 'negative', text: 'from the laptop' }); });
    const box = document.createElement('textarea'); document.body.appendChild(box); box.focus();
    try { eq(await syncPull(), false, 'left alone while typing:'); eq(state.journals.length, 1, 'still one:'); } finally { box.remove(); }
    eq(await syncPull(), true, 'then brought in:'); eq(state.journals.map(j => j.id).sort().join(), 'j1,j2', 'both entries:');
    eq(await e2eeSyncUp('u', {}), 'synced', 'and writing works again:');
  }));

  t('a change to progress alone is enough to send, and no change sends nothing', () => withCloud(async (cloud) => {
    await signIn(); state.journals.push({ id: 'j1', savedAt: 1, type: 'negative', text: 'x' }); persist(); await e2eeSyncUp('u', {});
    const n = cloud.sets().length;
    progressSend(); await e2ee.chain; eq(cloud.sets().length, n, 'nothing new, nothing sent:');
    sem.read['c-lesson'] = 5; semSaveNow(); ok(progressTimer, 'a send is waiting');
    progressSend(); await new Promise(r => setTimeout(r, 50)); await e2ee.chain;
    ok(cloud.sets().length > n && (await inCloud(cloud)).progress.seminary.read['c-lesson'] === 5, 'sent');
  }));

  t('a copy written by an older version, with no progress in it, loses nothing and gets it back', () => withCloud(async (cloud) => {
    await signIn(); doSomeProgress(); await e2eeSyncUp('u', {});
    await elsewhere(cloud, (d) => { delete d.progress; d.journals.push({ id: 'old', savedAt: 3, type: 'negative', text: 'x' }); });
    await signIn(); await e2ee.chain;
    eq(sem.read['a-lesson'], 2000, 'kept here:'); ok((await inCloud(cloud)).progress.seminary.read['a-lesson'], 'and sent again');
  }));

  t('progress too big for the cloud never stops the journal', () => withCloud(async (cloud) => {
    await signIn(); state.journals.push({ id: 'j1', savedAt: 1, type: 'negative', text: 'x' }); persist();
    const noise = () => Array.from(crypto.getRandomValues(new Uint8Array(30000)), x => x.toString(36)).join('');
    let big = ''; while (big.length < 2000000) big += noise();
    study.days[DAY] = { a: null, r: [0, 0, 0], n: big }; studySaveNow();
    eq(await e2eeSyncUp('u', {}), 'synced', 'the journal goes:');
    const data = await inCloud(cloud); eq(data.journals.length, 1, 'journal:'); ok(!data.progress, 'progress left out this time');
  }));

  window.runAll23 = async function () {
    const results = [];
    for (const x of T) { try { await x.fn(); results.push({ name: x.name, ok: true }); } catch (e) { results.push({ name: x.name, ok: false, err: String((e && e.stack) || e).slice(0, 400) }); } }
    const failures = results.filter(r => !r.ok).map(r => r.name + ': ' + r.err);
    return { total: results.length, passed: results.length - failures.length, failures };
  };
})();
