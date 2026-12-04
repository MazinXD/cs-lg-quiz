/* CS LG study site – shell, quiz logic, progress, ads */
(function () {
  const TG = 'https://t.me/MNOTES_UPDATES';
  // id, name, glyph, colour, dark edge
  const LECTURES = [
    ['02', 'Windows', '⊞', '#1c9be0', '#157cb8'], ['03', 'Microsoft Word', 'W', '#3b7ddd', '#2c60b0'], ['04', 'Microsoft Excel', 'X', '#26b36d', '#1c8a53'],
    ['05', 'Microsoft PowerPoint', 'P', '#f06a3a', '#c24f26'], ['06', 'Advanced Word', 'W+', '#6f63e8', '#5247bd'], ['07', 'Advanced Excel', 'X+', '#12a38f', '#0d7d6d'],
    ['08', 'Advanced PowerPoint', 'P+', '#e8478a', '#bb3369'], ['09', 'Email', '✉', '#a066f2', '#7d49c4']
  ];
  const ADS = { '02': 'ads/m/ad-02-intro.mp4', '03': 'ads/m/ad-03-general.mp4' };
  const SKIP_AT = 0.35;
  const LV = { 1: 'Easy', 2: 'Medium', 3: 'Hard', 4: 'Very hard' };
  const KEY = 'cslg.v1';
  const $ = (s, r = document) => r.querySelector(s);
  const el = (h) => { const d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- storage ---------- */
  let P;
  function load() { try { P = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { P = {}; } P.lec = P.lec || {}; P.marks = P.marks || {}; P.adOrder = P.adOrder || null; P.theme = P.theme || 'dark'; P.best = P.best || 0; P.days = P.days || []; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { } }
  load();
  document.documentElement.dataset.theme = P.theme;
  function toggleTheme() { P.theme = P.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = P.theme; save(); document.querySelectorAll('.themebtn').forEach(b => b.textContent = P.theme === 'dark' ? '☀' : '☾'); }
  const themeBtn = () => `<button class="ibtn sndbtn" aria-label="Sound and music on or off">${window.SFX && SFX.on ? '🔊' : '🔇'}</button><button class="ibtn themebtn" aria-label="Switch light or dark theme">${P.theme === 'dark' ? '☀' : '☾'}</button>`;
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('.sndbtn')) SFX.toggle(); });
  const markKey = (qid) => Z.id + ':' + qid;
  const isMarked = (qid) => !!P.marks[markKey(qid)];

  function adFor(id) {
    if (ADS[id]) return ADS[id];
    if (!P.adOrder) { P.adOrder = shuffle([1, 2, 3, 4, 5, 6]); save(); }
    const n = parseInt(id, 10) - 4;
    return `ads/m/ad-v${P.adOrder[Math.max(0, Math.min(5, n))]}.mp4`;
  }

  const dayStr = (d) => d.toISOString().slice(0, 10);
  function markDay() { const t = dayStr(new Date()); if (P.days[P.days.length - 1] !== t) { P.days.push(t); P.days = P.days.slice(-400); save(); } }
  function dayStreak() { let n = 0; const d = new Date(); const has = (x) => P.days.includes(dayStr(x)); if (!has(d)) d.setDate(d.getDate() - 1); while (has(d)) { n++; d.setDate(d.getDate() - 1); } return n; }
  const standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
  const thirdOf = (at) => Math.max(1, Math.ceil(at.qids.filter(i => !(at.ans[i] && !at.ans[i].skipped)).length / 3));
  const root = $('#app');
  let Z;

  /* ---------- router ---------- */
  let firstRoute = true;
  function route() {
    if (firstRoute) { firstRoute = false; return doRoute(); }
    root.classList.add('leaving');
    setTimeout(() => { doRoute(); root.classList.remove('leaving'); }, 170);
  }
  function doRoute() {
    Engine.cancel();
    const h = location.hash.replace(/^#\/?/, '');
    let m;
    const inq = /^(lec|saved)\/\d+/.test(h);
    document.documentElement.classList.toggle('inquiz', inq);
    window.scrollTo(0, 0);
    if ((m = /^saved\/(\d+)/.exec(h)) && window.LECS && window.LECS[m[1]]) startQuiz(m[1], true);
    else if ((m = /^lec\/(\d+)/.exec(h)) && window.LECS && window.LECS[m[1]]) startQuiz(m[1]);
    else {
      const ad = needAd() ? Z.id : null; if (Z) Z.active = false;
      home();
      if (ad) { Z.solved = 0; showAd(ad, () => { }); }
    }
  }
  // The ad is owed when the student leaves after solving a third of the questions that were still unanswered
  // when they came in (or since the last ad). Finishing the whole lecture always shows it (see finish()).
  function needAd() {
    if (!(Z && Z.active && !Z.savedOnly && Z.mode === 'q')) return false;
    const at = Z.at, n = at.qids.length, answered = at.qids.filter(i => at.ans[i] && !at.ans[i].skipped).length;
    return answered >= Math.max(1, Math.ceil(n / 3));
  }
  function exitQuiz() {
    Engine.cancel();
    const ad = needAd() ? Z.id : null; if (Z) Z.active = false;
    if (ad) { Z.solved = 0; showAd(ad, () => { location.hash = '#/'; }); } else location.hash = '#/';
  }
  window.addEventListener('hashchange', route);

  /* ---------- home: learning path ---------- */
  function home() {
    document.title = 'CS LG – Computer Science practice';
    root.innerHTML = '';
    const totalBest = Object.values(P.lec).reduce((s, l) => s + (l.best || 0), 0);
    let nextId = null;
    const nodes = LECTURES.map(([id, name, gl, c, cd]) => {
      const ready = !!(window.LECS && window.LECS[id]);
      const pr = P.lec[id] || {};
      const total = ready ? window.LECS[id].questions.length : 0;
      const done = pr.best != null && pr.best === pr.total;
      if (ready && !done && !nextId) nextId = id;
      const sub = ready ? (pr.best != null ? `Best ${pr.best} / ${pr.total}` : (pr.attempt && pr.attempt.idx ? `In progress · ${pr.attempt.idx}/${total}` : `${total} questions`)) : 'Coming soon';
      const pct = ready && pr.best != null ? Math.round(pr.best / pr.total * 100) : 0;
      return { id, name, gl, c, cd, ready, sub, pct, done };
    });
    const marked = LECTURES.map(([id]) => [id, Object.keys(P.marks).filter(k => k.startsWith(id + ':')).length]).filter(x => x[1] && window.LECS[x[0]]);
    const page = el(`<div class="home">
      <div class="top"><div class="logo">M</div><div class="title">CS LG</div><div class="spacer"></div><span class="chip star" title="Total of your best scores">★ ${totalBest}</span>${themeBtn()}</div>
      <div class="hero"><h1>Practice the way you will use it</h1><p>Answer a question, then watch the real program do it, right or wrong. Eight lectures, one path.</p><div class="statrow" id="stats"></div><button class="key instbtn" id="inst" ${standalone ? 'hidden' : ''}>⬇ Install as an app</button><button class="key namebtn" id="namebtn"></button><p class="disc-note">A product of M Brand, made by Mazin Al Khayat, developer of M Notes. We are not responsible for any error or mistake on this website.</p></div>
      ${dash(nodes, nextId)}
      <div class="path">${nodes.map(n => `<div class="node ${n.ready ? '' : 'lock'}"><button class="disc" style="--c:${n.c};--cd:${n.cd}" data-l="${n.id}" ${n.ready ? '' : 'disabled'} aria-label="Lecture ${n.id} ${n.name}">${n.ready ? n.gl : '🔒'}${n.ready && n.id === nextId ? '<span class="start">START</span>' : ''}${n.pct ? `<svg class="pring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="#ffffff55" stroke-width="5"/><circle cx="50" cy="50" r="46" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="${n.pct * 2.89} 289" transform="rotate(-90 50 50)"/></svg>` : ''}</button><div class="nm">Lecture ${n.id}: ${n.name}</div><div class="sb">${n.sub}</div></div>`).join('')}</div>
      <div class="homefoot">${marked.map(([id, c]) => `<a class="key sq" href="#/saved/${id}">★ Saved from lecture ${id} (${c})</a>`).join('')}
        <div>Free practice. Make your own lecture notes with M Notes.</div><p class="legal">This website is a product of M Brand. It was made possible by Mazin Al Khayat, the developer of M Notes.<br>We try to keep everything correct, but we are not responsible for any error or mistake on this website.</p><button class="devlink" id="devopen">Developer</button><a class="key blue" href="${TG}" target="_blank" rel="noopener">Join the M Notes channel</a></div></div>`);
    root.appendChild(page);
    $('#inst', page).onclick = UI.install; Stats.show($('#stats', page)); $('#devopen', page).onclick = Dev.open;
    const nb = $('#namebtn', page), setNb = () => { nb.textContent = P.name ? '👤 ' + P.name + ' · change' : '👤 Add your name'; };
    setNb(); nb.onclick = () => Dev.askName(true, setNb); Dev.askName();
    UI.animRing(page); const gb = $('[data-go]', page); if (gb) gb.onclick = () => { location.hash = '#/lec/' + gb.dataset.go; };
    page.querySelectorAll('.disc:not([disabled])').forEach(b => b.onclick = () => { location.hash = '#/lec/' + b.dataset.l; });
    $('.themebtn', page).onclick = toggleTheme;
  }

  function dash(nodes, nextId) {
    const ready = nodes.filter(n => n.ready), done = ready.filter(n => n.done).length, started = ready.filter(n => P.lec[n.id] && (P.lec[n.id].best != null || (P.lec[n.id].attempt && P.lec[n.id].attempt.idx))).length;
    const pct = ready.length ? Math.round(ready.reduce((t, n) => t + n.pct, 0) / ready.length) : 0, st = dayStreak();
    const cont = nodes.find(n => n.ready && P.lec[n.id] && P.lec[n.id].attempt && P.lec[n.id].attempt.idx && P.lec[n.id].attempt.idx < P.lec[n.id].attempt.qids.length) || nodes.find(n => n.id === nextId);
    const lab = cont ? (P.lec[cont.id] && P.lec[cont.id].attempt && P.lec[cont.id].attempt.idx ? 'Continue' : 'Start') + ' lecture ' + cont.id : '';
    return `<div class="dash">${UI.ring(pct, pct + '%', 'average score')}<div class="meta"><b>Your progress</b><div class="stats"><em>🔥 ${st} day${st === 1 ? '' : 's'} streak</em><em>${started}/${ready.length} started</em></div>${cont ? `<button class="key go" data-go="${cont.id}">${lab} ▶</button>` : '<span>All lectures complete. Great work!</span>'}</div></div>`;
  }

  /* ---------- quiz ---------- */
  function startQuiz(id, savedOnly) {
    const L = window.LECS[id];
    const saved = P.lec[id] && P.lec[id].attempt;
    let at = saved && saved.qids && saved.qids.length === L.questions.length ? saved : null;
    if (!at) at = newAttempt(L);
    Z = { L, id, at, busy: false, mode: 'q', savedOnly: !!savedOnly, solved: 0, adShown: false, active: true, thresh: thirdOf(at) }; markDay();
    document.title = `Lecture ${id} – ${L.title}`;
    root.innerHTML = '';
    const q = el(`<div class="quiz">
      <div class="qtop"><button class="x" id="bk" aria-label="Leave quiz">✕</button><div class="pbar"><i id="pb"></i></div><span class="chip fire" id="stk" title="Correct answers in a row">🔥 0</span><span class="chip star" id="scr" title="Correct answers">★ 0</span>${themeBtn()}</div>
      <div class="split">
        <div class="demo idle" id="demo">
          <button class="key sq dclose" id="dclose">✕ Close</button>
          <div class="camwrap"><div class="cam"><div class="stage"></div><div class="cursor"></div></div>
            <div class="idlemsg"><div><b>Pick an answer</b><span>and watch it done step by step</span></div></div></div>
          <div class="caption"></div>
          <div class="resbar" id="resbar"></div>
        </div>
        <div class="qpane" id="qpane"></div>
      </div>
      <div class="nav"><div class="navin" id="navin">
        <button class="key" id="nPrev"><span>◀</span><span class="tx">Previous</span></button>
        <div class="mid"><button class="key" id="nReplay"><span>↻</span><span class="tx">Replay</span></button><button class="key sq" id="nMark" aria-label="Save this question">★</button></div>
        <button class="key" id="nSkip"><span class="tx" id="nSkipT">Skip</span><span>▶</span></button>
      </div></div></div>`);
    root.appendChild(q);
    $('#bk').onclick = () => exitQuiz();
    $('#dclose').onclick = () => closeDemo();
    $('.themebtn', q).onclick = toggleTheme;
    $('#nPrev').onclick = prev; $('#nSkip').onclick = skipOrNext; $('#nReplay').onclick = replay; $('#nMark').onclick = toggleMark;
    Engine.setFirst(L.first || 'word.Home'); Engine.mount($('#demo'));
    if (Z.savedOnly) showResults(); else if (at.idx >= at.qids.length) showResults(); else showQuestion();
  }

  function newAttempt(L) {
    const qids = shuffle(L.questions.map(q => q.id));
    const at = { qids, idx: 0, ans: {} , orders: {} };
    qids.forEach(id => { at.orders[id] = shuffle([0, 1, 2, 3, 4]); });
    return at;
  }
  function persist() { P.lec[Z.id] = P.lec[Z.id] || {}; P.lec[Z.id].attempt = Z.at; save(); }
  const qById = (id) => Z.L.questions.find(q => q.id === id);

  function stats() {
    const at = Z.at; let score = 0, streak = 0;
    at.qids.forEach(id => { const a = at.ans[id]; if (a && a.ok) score++; });
    for (let i = Math.min(at.idx, at.qids.length) - 1; i >= 0; i--) { const a = at.ans[at.qids[i]]; if (a && a.ok) streak++; else break; }
    return { score, streak };
  }
  function setProgress() {
    const n = Z.at.qids.length; const st = stats();
    $('#pb').style.width = (Math.min(Z.at.idx, n) / n * 100) + '%';
    $('#stk').textContent = '🔥 ' + st.streak; $('#scr').textContent = '★ ' + st.score;
  }
  function setRes(txt, cls) { const r = $('#resbar'); r.className = 'resbar ' + (cls || ''); r.textContent = txt || (Z.mode === 'r' ? 'Tap “Watch” on a question to see the correct way' : 'Choose an answer to see it done'); }
  function demoReset() { Engine.reset(); $('#demo').classList.add('idle'); setRes('', ''); }

  function updateNav() {
    const at = Z.at, inQ = Z.mode === 'q';
    const qid = inQ ? at.qids[at.idx] : null;
    const a = inQ ? at.ans[qid] : null;
    const answered = !!(a && !a.skipped);
    $('#navin').style.visibility = inQ ? 'visible' : 'hidden';
    if (!inQ) return;
    $('#nPrev').disabled = at.idx === 0 || Z.busy;
    $('#nReplay').disabled = !answered || Z.busy;
    $('#nSkipT').textContent = answered ? 'Next' : 'Skip';
    $('#nSkip').disabled = Z.busy;
    $('#nMark').classList.toggle('mark', true); $('#nMark').classList.toggle('on', isMarked(qid));
    $('#nMark').textContent = isMarked(qid) ? '★' : '☆';
  }
  function toggleMark() {
    if (Z.mode !== 'q') return; const qid = Z.at.qids[Z.at.idx], k = markKey(qid);
    if (P.marks[k]) delete P.marks[k]; else P.marks[k] = 1; save(); updateNav();
  }

  function showQuestion() {
    Z.mode = 'q'; Z.busy = false;
    demoReset(); closeDemo(true);
    const at = Z.at, qid = at.qids[at.idx], q = qById(qid), ord = at.orders[qid], a = at.ans[qid];
    const answered = !!(a && !a.skipped);
    const pane = $('#qpane'); pane.innerHTML = '';
    const dl = LV[q.d || 2];
    pane.appendChild(el(`<div><div class="qmeta">Question ${at.idx + 1} of ${at.qids.length}${a && a.skipped ? ' · skipped earlier' : ''}<span class="dchip d${q.d || 2}">${dl} question</span></div><div class="qhead">${esc(q.q)}</div></div>`));
    const wrap = el('<div class="opts"></div>');
    const ci = q.opts.findIndex(x => x.ok);
    ord.forEach((oi, pos) => {
      const o = q.opts[oi];
      const b = el(`<button class="opt" data-o="${oi}"><span class="l">${'ABCDE'[pos]}</span><span>${esc(o.t)}</span></button>`);
      if (answered) { b.disabled = true; if (oi === a.o) b.classList.add(a.ok ? 'right' : 'wrong'); else if (oi === ci && !a.ok) b.classList.add('right'); else b.classList.add('dim'); }
      else b.onclick = () => choose(oi);
      wrap.appendChild(b);
    });
    pane.appendChild(wrap);
    if (answered) addRevisit(q, a);
    pane.scrollTop = 0;
    setProgress(); updateNav();
  }

  function addRevisit(q, a) {
    const pane = $('#qpane');
    const ci = q.opts.findIndex(x => x.ok);
    const fb = el(`<div class="fb ${a.ok ? 'ok' : 'bad'}"><div class="why"><b class="t">${a.ok ? 'You got this one right' : 'You missed this one'}</b>${esc(a.ok ? q.explain : q.opts[a.o].res)}</div><div class="row"><button class="key" id="rMine">↻ Replay my answer</button>${a.ok ? '' : '<button class="key go" id="rRight">▶ Show correct answer</button>'}</div></div>`);
    pane.appendChild(fb);
    $('#rMine').onclick = () => replayOpt(q, a.o);
    if (!a.ok) $('#rRight').onclick = () => replayOpt(q, ci);
  }

  function openDemo() { const d = $('#demo'); d.classList.add('show'); d.classList.remove('idle'); Engine.layout(true); }
  function closeDemo(quiet) { const d = $('#demo'); if (!d) return; d.classList.remove('show', 'modal'); if (!quiet) Engine.cancel(); }
  function closeDemoSoft() { const d = $('#demo'); d.classList.remove('show', 'modal'); }

  async function runDemo(q, oi, modal) {
    const o = q.opts[oi];
    Engine.reset();
    if (modal) $('#demo').classList.add('modal');
    openDemo();
    await new Promise(r => setTimeout(r, Engine.isPortrait() ? 600 : 150));
    setRes('Watch what happens…', '');
    const done = await Engine.play(o.demo);
    if (done === false) return false;
    setRes((o.ok ? '✔ ' : '✘ ') + o.res, o.ok ? 'ok' : 'bad');
    await new Promise(r => setTimeout(r, 1100));
    return true;
  }
  async function replayOpt(q, oi) {
    if (Z.busy) return; Z.busy = true; updateNav();
    await runDemo(q, oi);
    Z.busy = false; closeDemoSoft(); updateNav();
  }
  function replay() {
    if (Z.mode !== 'q') return; const qid = Z.at.qids[Z.at.idx], a = Z.at.ans[qid];
    if (a && !a.skipped) replayOpt(qById(qid), a.o);
  }

  async function choose(oi) {
    if (Z.busy) return; Z.busy = true; updateNav();
    const at = Z.at, qid = at.qids[at.idx], q = qById(qid), o = q.opts[oi];
    at.ans[qid] = { o: oi, ok: !!o.ok }; Z.solved = (Z.solved || 0) + 1;
    persist();
    const pane = $('#qpane');
    pane.querySelectorAll('.opt').forEach(b => { b.disabled = true; const i = +b.dataset.o; if (i === oi) b.classList.add(o.ok ? 'right' : 'wrong'); else b.classList.add('dim'); });
    if (window.SFX) SFX.pick();
    const ok = await runDemo(q, oi);
    if (ok === false) return;
    closeDemoSoft(); setProgress();
    if (window.SFX) (o.ok ? SFX.good() : SFX.bad()); UI.buzz(o.ok ? 15 : [30, 50, 30]);
    const fb = el(`<div class="fb ${o.ok ? 'ok' : 'bad'}"><div class="why"><b class="t">${o.ok ? 'Nicely done!' : 'Not quite'}</b>${esc(o.ok ? q.explain : o.res)}</div><div class="row">${o.ok ? '' : '<button class="key go" id="showc">▶ Show correct answer</button>'}<button class="key ${o.ok ? 'go' : ''}" id="cont">${o.ok ? 'Continue' : 'Leave it for the end'}</button></div></div>`);
    pane.appendChild(fb); fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    Z.busy = false; updateNav();
    $('#cont').onclick = next;
    if (!o.ok) $('#showc').onclick = async () => {
      const ci = q.opts.findIndex(x => x.ok);
      fb.remove();
      pane.querySelectorAll('.opt').forEach(b => { if (+b.dataset.o === ci) { b.classList.remove('dim'); b.classList.add('right'); } });
      Z.busy = true; updateNav();
      const r = await runDemo(q, ci); if (r === false) return;
      closeDemoSoft(); Z.busy = false; updateNav();
      const nb = el(`<div class="fb info"><div class="why"><b class="t">The correct way</b>${esc(q.explain)}</div><div class="row"><button class="key go" id="nx">Continue</button></div></div>`);
      pane.appendChild(nb); nb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      $('#nx').onclick = next;
    };
  }

  function prev() { if (Z.busy || Z.at.idx === 0) return; Engine.cancel(); Z.at.idx--; persist(); showQuestion(); }
  function skipOrNext() {
    if (Z.busy) return; Engine.cancel();
    const at = Z.at, qid = at.qids[at.idx];
    if (!at.ans[qid]) at.ans[qid] = { skipped: true };
    next();
  }
  function next() {
    Z.busy = false;
    Z.at.idx++; persist();
    if (Z.at.idx >= Z.at.qids.length) finish(); else showQuestion();
  }

  function finish() {
    const at = Z.at, total = at.qids.length, score = at.qids.filter(id => at.ans[id] && at.ans[id].ok).length;
    const reveal = () => { Z.solved = 0; if (window.SFX) SFX.done(); showResults(); };
    if (!at.retry) { const pr = P.lec[Z.id] = P.lec[Z.id] || {}; pr.best = Math.max(pr.best || 0, score); pr.total = total; pr.last = score; pr.attempt = at; save(); }
    // finished the lecture: ad first, then a smooth fade into the score of that lecture
    showAd(Z.id, reveal);
  }

  function listItem(q, a, why) {
    const ci = q.opts.findIndex(x => x.ok);
    const mine = a && !a.skipped ? `Your answer: <s>${esc(q.opts[a.o].t)}</s><br>` : (why || '');
    const it = el(`<div class="card ritem"><div class="rq">${esc(q.q)}</div><div class="ra">${mine}Correct: <b>${esc(q.opts[ci].t)}</b></div><div class="row" style="margin-top:10px"><button class="key">▶ Watch</button></div></div>`);
    it.querySelector('button').onclick = async () => { if (Z.busy) return; Z.busy = true; await runDemo(q, ci, true); closeDemoSoft(); Z.busy = false; };
    return it;
  }

  function showResults() {
    Z.mode = 'r'; Z.busy = false;
    demoReset(); closeDemo(true);
    const at = Z.at, total = at.qids.length;
    $('#pb').style.width = '100%'; updateNav();
    const st = stats();
    const wrong = at.qids.filter(id => at.ans[id] && !at.ans[id].skipped && !at.ans[id].ok);
    const skipped = at.qids.filter(id => !at.ans[id] || at.ans[id].skipped);
    const saved = Z.L.questions.filter(q => isMarked(q.id));
    const pane = $('#qpane'); pane.innerHTML = '';
    if (!Z.savedOnly) {
      const pc = Math.round(st.score / total * 100), msg = pc === 100 ? 'Perfect! Every answer was right.' : pc >= 80 ? 'Excellent work!' : pc >= 60 ? 'Good. A little more practice and you are there.' : 'Keep going. Watch the ones you missed below.';
      const left = wrong.length + skipped.length;
      pane.appendChild(el(`<div class="card rescard"><div class="qmeta">Your result</div>${UI.ring(pc, st.score + '/' + total, pc + '%').replace('sring', 'sring big')}${Hama.html(pc >= 80 ? 'cheer' : 'point', 90)}
        <p style="color:var(--mut);margin:8px 0 14px;font-size:16px;line-height:1.5">${msg}${left ? ` ${wrong.length} wrong, ${skipped.length} skipped.` : ''}</p>
        <div class="row">${left ? '<button class="key go" id="retry">Retry the ones I missed</button>' : ''}<button class="key ${left ? '' : 'go'}" id="again">↻ Try again (new order)</button><button class="key" id="hm">All lectures</button></div></div>`));
      UI.animRing(pane); Hama.start(pane); if (pc >= 80) { UI.confetti(); UI.buzz([20, 40, 20, 40, 60]); }
      const rb = $('#retry'); if (rb) rb.onclick = () => { const ids = wrong.concat(skipped); const a2 = { qids: ids.slice(), idx: 0, ans: {}, orders: {}, retry: true }; ids.forEach(i => { a2.orders[i] = shuffle([0, 1, 2, 3, 4]); }); Z.at = a2; Z.solved = 0; Z.adShown = false; Z.active = true; Z.thresh = thirdOf(a2); showQuestion(); };
      $('#again').onclick = () => { Z.at = newAttempt(Z.L); persist(); Z.solved = 0; Z.adShown = false; Z.active = true; Z.thresh = thirdOf(Z.at); showQuestion(); };
      $('#hm').onclick = () => { location.hash = '#/'; };
    } else {
      pane.appendChild(el(`<div class="card"><div class="qmeta">Lecture ${Z.id}</div><div class="qhead">Saved questions</div><div class="row" style="margin-top:12px"><button class="key" id="hm">All lectures</button></div></div>`));
      $('#hm').onclick = () => { location.hash = '#/'; };
    }
    const sect = (t, items, why) => { if (!items.length) return; pane.appendChild(el(`<div class="sec">${t}</div>`)); const l = el('<div class="rlist"></div>'); items.forEach(it => l.appendChild(listItem(it.q, it.a, why))); pane.appendChild(l); };
    if (!Z.savedOnly) {
      sect('Wrong answers', wrong.map(id => ({ q: qById(id), a: at.ans[id] })));
      sect('Skipped', skipped.map(id => ({ q: qById(id), a: null })), 'You skipped this one.<br>');
    }
    sect('★ Saved questions', saved.map(q => ({ q, a: at.ans[q.id] })));
    if (Z.savedOnly && !saved.length) pane.appendChild(el('<div class="card">No saved questions yet. Tap the ☆ button during a quiz to save one.</div>'));
    setRes('', '');
  }


  /* ---------- names (optional) + hidden developer panel ---------- */
  const Dev = (function () {
    const T = 'https://ntfy.sh/cslg-hmu-quiz-presence-9k2x7q', HASH = ['e4fd1a3cf18da68e15b2c9ad83444b762eb798817b554fa151ff0a2486aa29bf', '29f57ce2df4eddd0bdffb524117a97494560016ca6a4735abddfdd98cf8e790e'];
    const sha = async (t) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');
    const clean = (n) => String(n || '').replace(/[<>"&]/g, '').trim().slice(0, 24);
    const uid = () => { if (!P.uid) { P.uid = Math.random().toString(36).slice(2, 10); save(); } return P.uid; };
    // one heartbeat per browser while the page is open and visible; a "left" message when it closes or goes to the background
    function send(off) { try { fetch(T, { method: 'POST', body: JSON.stringify({ i: uid(), n: P.name || '', t: Date.now(), o: off ? 1 : 0 }), keepalive: !!off, mode: off ? 'no-cors' : 'cors' }).catch(() => { }); } catch (e) { } }
    function ping() { if (!document.hidden) send(false); }
    document.addEventListener('visibilitychange', () => send(document.hidden));
    window.addEventListener('pagehide', () => send(true));
    const LIVE = 75000;
    async function online() { try { const now = Date.now(); return (await list('3m')).filter(d => !d.o && now - d.t < LIVE).length; } catch (e) { return null; } }
    function askName(force, done) {
      if ((!force && P.nameAsked) || document.querySelector('.devbox')) return;
      const has = !!P.name;
      const b = el(`<div class="devbox"><div class="card"><h3>${force ? (has ? 'Change your name' : 'Add your name') : 'What is your name?'}</h3><p>Optional. Only the site owner can see it.</p><input id="dn" maxlength="24" placeholder="Your name" autocomplete="off"><div class="row"><button class="key go" id="dok">Save</button><button class="key" id="dskip">${force ? 'Cancel' : 'Skip'}</button></div>${force && has ? '<button class="key" id="dclr" style="margin-top:10px;width:100%">Remove my name</button>' : ''}</div></div>`);
      document.body.appendChild(b);
      const inp = $('#dn', b); if (force && has) inp.value = P.name;
      const close = () => { P.nameAsked = 1; save(); b.remove(); if (done) done(); };
      $('#dok', b).onclick = () => { const n = clean(inp.value); if (n) { P.name = n; } else if (force) { delete P.name; } ping(); close(); };
      $('#dskip', b).onclick = close;
      const cl = $('#dclr', b); if (cl) cl.onclick = () => { delete P.name; ping(); close(); };
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') $('#dok', b).click(); });
      if (force) setTimeout(() => inp.focus(), 50);
    }
    async function list(since) {
      const r = await fetch(`${T}/json?poll=1&since=${since || '12h'}`); const txt = await r.text(); const m = new Map();
      txt.split('\n').forEach(l => { try { const e = JSON.parse(l); if (e.event !== 'message') return; const d = JSON.parse(e.message); if (d && d.i && (!m.has(d.i) || m.get(d.i).t < d.t)) m.set(d.i, d); } catch (x) { } });
      return [...m.values()].sort((a, b) => b.t - a.t);
    }
    async function panel() {
      const b = el(`<div class="devbox"><div class="card wide"><h3>Developer panel</h3><div id="dlist" class="dlist">Loading…</div><div class="row"><button class="key" id="drf">Refresh</button><button class="key" id="dcl">Close</button></div></div></div>`);
      document.body.appendChild(b); let timer;
      const draw = async () => {
        let rows; try { rows = await list(); } catch (e) { $('#dlist', b).textContent = 'Could not load the list. Check your internet.'; return; }
        const now = Date.now(), live = (d) => !d.o && now - d.t < LIVE, all = rows.filter(live), on = all.filter(d => d.n), anon = all.length - on.length;
        $('#dlist', b).innerHTML = `<div class="dh">Online now: <b>${all.length}</b>${anon ? ` (${anon} without a name)` : ''}</div>` + (on.map(d => `<div class="dr on"><i></i>${esc(d.n)}</div>`).join('') || '<div class="dr">No named users online.</div>') +
          `<div class="dh">Seen in the last 12 hours: <b>${rows.length}</b></div>` + rows.filter(d => d.n && !live(d)).map(d => `<div class="dr">${esc(d.n)}<em>${Math.max(1, Math.round((now - d.t) / 60000))} min ago</em></div>`).join('');
      };
      $('#drf', b).onclick = draw; $('#dcl', b).onclick = () => { clearInterval(timer); b.remove(); }; draw(); timer = setInterval(draw, 30000);
    }
    function open() {
      const b = el(`<div class="devbox"><div class="card"><h3>Developer</h3><input id="dpw" type="password" placeholder="Password" autocomplete="off"><div id="dmsg" class="dmsg"></div><div class="row"><button class="key go" id="dgo">Open</button><button class="key" id="dx">Cancel</button></div></div></div>`);
      document.body.appendChild(b);
      const go = async () => { const h = await sha($('#dpw', b).value.trim()); if (HASH.includes(h)) { b.remove(); panel(); } else { $('#dmsg', b).textContent = 'Wrong password.'; } };
      $('#dgo', b).onclick = go; $('#dpw', b).onkeydown = (e) => { if (e.key === 'Enter') go(); }; $('#dx', b).onclick = () => b.remove();
    }
    return { open, askName, ping, online };
  })();

  /* ---------- anonymous visitor counter (no names) ---------- */
  const Stats = (function () {
    const B = 'https://abacus.jasoncameron.dev', NS = 'cslg-hmu-quiz';
    const j = (u) => fetch(u).then(r => r.ok ? r.json() : { value: 0 }).then(d => +d.value || 0).catch(() => null);
    const min = () => Math.floor(Date.now() / 60000);
    let nodeEl = null, timer = 0;
    async function refresh() {
      if (!nodeEl || !nodeEl.isConnected) return;
      let total = P.seen ? await j(`${B}/get/${NS}/visitors`) : await j(`${B}/hit/${NS}/visitors`);
      if (!P.seen && total != null) { P.seen = 1; save(); }
      const on = Math.max((await Dev.online()) || 0, 1);
      if (total == null) { nodeEl.innerHTML = ''; return; }
      nodeEl.innerHTML = `<span>👥 <b>${total.toLocaleString()}</b> students visited</span><span><i class="live"></i> <b>${on}</b> online now</span>`;
    }
    function beat() { Dev.ping(); }
    return { show(n) { nodeEl = n; refresh(); clearInterval(timer); timer = setInterval(() => { beat(); refresh(); }, 30000); beat(); } };
  })();

  /* ---------- ads ---------- */
  function showAd(id, done) {
    const src = adFor(id);
    const ad = el(`<div class="ad"><div class="vwrap"><video playsinline webkit-playsinline preload="auto" src="${src}"></video><button class="snd" hidden>🔊 Tap for sound</button><div class="tag">Ad · M Notes</div><button class="skip" disabled>Skip in …</button><div class="track"><i></i></div></div>
      <div class="cta"><a class="key blue big" href="${TG}" target="_blank" rel="noopener">Join the M Notes channel</a><button class="key big hidden" id="adc">Continue</button></div></div>`);
    root.classList.add('dimmed'); if (window.SFX) { SFX.whoosh(); SFX.duck(true); }
    document.body.appendChild(ad);
    requestAnimationFrame(() => requestAnimationFrame(() => ad.classList.add('in')));
    const v = $('video', ad), sk = $('.skip', ad), tr = $('.track i', ad), cb = $('#adc', ad);
    let ended = false;
    const end = () => { if (ended) return; ended = true; v.pause(); if (window.SFX) { SFX.duck(false); SFX.whoosh(); } done(); root.classList.remove('dimmed'); ad.classList.remove('in'); ad.classList.add('out'); setTimeout(() => ad.remove(), 700); };
    sk.onclick = () => { if (!sk.disabled) end(); };
    cb.onclick = end;
    v.onerror = () => { cb.classList.remove('hidden'); sk.remove(); };
    v.ontimeupdate = () => {
      if (!v.duration) return;
      const f = v.currentTime / v.duration; tr.style.width = (f * 100) + '%';
      if (f >= SKIP_AT) { sk.disabled = false; sk.textContent = 'Skip ad ▶'; }
      else sk.textContent = `Skip in ${Math.ceil(v.duration * SKIP_AT - v.currentTime)}s`;
    };
    v.onended = end;
    // iOS: start muted (always allowed), offer sound with a tap; never leave the viewer stuck
    const sb = $('.snd', ad);
    const unmute = () => { v.muted = false; sb.hidden = true; if (v.paused) v.play().catch(() => { }); };
    sb.onclick = unmute;
    let last = -1, stuck = 0;
    const wd = setInterval(() => {
      if (ended) return clearInterval(wd);
      if (v.currentTime === last && !v.ended) { if (++stuck >= 5) { cb.classList.remove('hidden'); sk.disabled = false; sk.textContent = 'Skip ad ▶'; } } else { stuck = 0; last = v.currentTime; }
    }, 1500);
    v.muted = false; v.volume = 1;
    const p = v.play();
    if (p && p.then) p.then(() => { }).catch(() => { v.muted = true; v.play().then(() => { sb.hidden = false; }).catch(() => { v.controls = true; cb.classList.remove('hidden'); }); });
    setTimeout(() => { if (!ended && v.readyState < 2) { cb.classList.remove('hidden'); } }, 8000);
  }

  window.addEventListener('DOMContentLoaded', () => {
    route();
    UI.loader('Loading…', 1100);
  });
})();
