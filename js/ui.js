/* modern layer: splash/loader, welcome, install, streak, confetti, keyboard, haptics */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const buzz = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) { } };
  const BG = '<div class="hbg"></div>';
  function loader(text, ms, done) {
    const d = document.createElement('div'); d.className = 'loader';
    d.innerHTML = `${BG}<div class="lcol">${Hama.html('wave', 170)}<div class="hpill">${text || 'Loading…'}</div><div class="lbar"><i></i></div></div>`;
    document.body.appendChild(d); Hama.start(d);
    const bar = $('.lbar i', d); requestAnimationFrame(() => { bar.style.transition = `width ${ms}ms cubic-bezier(.3,.7,.2,1)`; bar.style.width = '100%'; });
    setTimeout(() => { d.classList.add('out'); done && done(); setTimeout(() => d.remove(), 500); }, ms);
  }
  let deferred = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; document.querySelectorAll('.instbtn').forEach(b => b.hidden = false); });
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) && !navigator.standalone;
  function install() {
    if (deferred) { deferred.prompt(); deferred = null; return; }
    alert(ios ? 'To install: tap the Share button, then “Add to Home Screen”.' : 'To install: open your browser menu, then “Install app” or “Add to Home screen”.');
  }
  function welcome(onStart) {
    const d = document.createElement('div'); d.className = 'welcome';
    d.innerHTML = `${BG}<div class="wcol">${Hama.html('wave', 190)}<h1>Hi! I'm Hama.</h1><p>Practise for your Computer Science end-block. Pick an answer and watch the real program do it, step by step.</p>
      <ul><li>8 lectures, about 30 questions each</li><li>Right or wrong, you see what really happens</li><li>Works offline once opened, and saves your progress</li></ul>
      <button class="key go big" id="wgo">Start practising</button><button class="linkbtn instbtn" ${deferred || ios ? '' : 'hidden'}>Install as an app</button></div>`;
    document.body.appendChild(d); Hama.start(d);
    $('#wgo', d).onclick = () => { d.classList.add('out'); setTimeout(() => d.remove(), 500); onStart && onStart(); };
    $('.instbtn', d).onclick = install;
  }
  function confetti() {
    const c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
    const x = c.getContext('2d'), W = c.width = innerWidth, Hh = c.height = innerHeight, cols = ['#FFC93C', '#E0473C', '#6A4BC4', '#1c9be0', '#26b36d', '#fff'];
    const ps = [...Array(120)].map(() => ({ x: Math.random() * W, y: -20 - Math.random() * Hh * .4, vx: (Math.random() - .5) * 3, vy: 2 + Math.random() * 4, s: 5 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: cols[Math.random() * cols.length | 0] }));
    let f = 0; (function loop() {
      x.clearRect(0, 0, W, Hh); ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); });
      if (++f < 200) requestAnimationFrame(loop); else c.remove();
    })();
  }
  function ring(pct, label, sub) {
    const C = 2 * Math.PI * 52;
    return `<div class="sring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="bgc"/><circle cx="60" cy="60" r="52" class="fgc" ${pct > 0 ? '' : 'hidden'} style="stroke-dasharray:0 ${C}" data-to="${pct / 100 * C}" data-c="${C}"/></svg><div class="sin"><b>${label}</b><span>${sub || ''}</span></div></div>`;
  }
  function animRing(root) { root.querySelectorAll('.fgc').forEach(c => requestAnimationFrame(() => requestAnimationFrame(() => { c.style.transition = 'stroke-dasharray 1.1s cubic-bezier(.3,.7,.2,1)'; c.style.strokeDasharray = c.dataset.to + ' ' + c.dataset.c; }))); }
  // keyboard: 1-5 / A-E pick, Enter or → continue
  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea/i.test(e.target.tagName)) return;
    const k = e.key.toLowerCase(); let i = '12345'.indexOf(k); if (i < 0) i = 'abcde'.indexOf(k);
    if (i >= 0 && k.length === 1) { const o = [...document.querySelectorAll('.opt')][i]; if (o && !o.disabled) { e.preventDefault(); o.click(); } return; }
    if (k === 'enter' || k === 'arrowright') { const b = $('#cont') || $('#nx') || $('#adc:not(.hidden)'); if (b) { e.preventDefault(); b.click(); } }
  });
  window.UI = { loader, welcome, confetti, ring, animRing, buzz, install, deferred: () => !!deferred, ios };
})();
