/* Sound: tiny synth for effects + a soft generative music loop. No audio files, no copyright. */
(function () {
  const KEY = 'cslg.snd';
  let ctx, mus, sfx, delay, on = true, started = false, timer, nextT = 0, bar = 0, ducked = false;
  try { on = localStorage.getItem(KEY) !== '0'; } catch (e) { }
  const N = { C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196, A3: 220, B3: 246.94, C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, C6: 1046.5 };
  const PROG = [['C3', 'E4', 'G4', 'B4'], ['A3', 'E4', 'G4', 'C5'], ['F3', 'C4', 'E4', 'A4'], ['G3', 'D4', 'G4', 'B4']];
  const BEAT = 60 / 74;
  function init() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    ctx = new AC();
    mus = ctx.createGain(); mus.gain.value = 0; mus.connect(ctx.destination);
    sfx = ctx.createGain(); sfx.gain.value = on ? 1 : 0; sfx.connect(ctx.destination);
    delay = ctx.createDelay(1); delay.delayTime.value = BEAT * 0.75;
    const fb = ctx.createGain(); fb.gain.value = 0.32; delay.connect(fb); fb.connect(delay);
    const dl = ctx.createGain(); dl.gain.value = 0.5; delay.connect(dl); dl.connect(mus);
    return ctx;
  }
  function tone(f, t, dur, type, vol, dest, attack) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + (attack || 0.01));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest || sfx); o.start(t); o.stop(t + dur + 0.05);
  }
  function scheduleBar(t, i) {
    const ch = PROG[i % PROG.length];
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.connect(mus);
    ch.forEach((n, k) => tone(N[n], t, BEAT * 4.2, k ? 'triangle' : 'sine', k ? 0.05 : 0.09, lp, 0.9));
    const pat = [3, 2, 1, 2, 3, 1, 2, 0];
    for (let s = 0; s < 8; s++) {
      if (((i + s) % 5) === 4) continue;
      const f = N[ch[pat[s]]] * 2;
      const o = ctx.createOscillator(), g = ctx.createGain(), tt = t + s * BEAT / 2;
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, tt); g.gain.exponentialRampToValueAtTime(0.05, tt + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, tt + 0.55);
      o.connect(g); g.connect(mus); g.connect(delay); o.start(tt); o.stop(tt + 0.6);
    }
  }
  function loop() {
    if (!ctx || ctx.state !== 'running') return;
    if (nextT < ctx.currentTime) nextT = ctx.currentTime + 0.1;
    while (nextT < ctx.currentTime + 2.5) { scheduleBar(nextT, bar++); nextT += BEAT * 4; }
  }
  function level() {
    if (!ctx) return;
    const v = on && !ducked ? 0.16 : 0;
    mus.gain.cancelScheduledValues(ctx.currentTime);
    mus.gain.setTargetAtTime(v, ctx.currentTime, 0.6);
    sfx.gain.setTargetAtTime(on ? 1 : 0, ctx.currentTime, 0.05);
  }
  const S = {
    get on() { return on; },
    start() {
      if (!init()) return;
      if (ctx.state !== 'running') { try { const r = ctx.resume(); if (r && r.then) r.then(() => { nextT = 0; loop(); level(); }).catch(() => { }); } catch (e) { } }
      if (!started) { started = true; timer = setInterval(loop, 600); }
      loop(); level();
    },
    toggle() {
      if (on && (!ctx || ctx.state !== 'running')) { S.start(); return on; } // first tap only unlocks sound
      on = !on; try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) { }
      if (on) S.start(); else level();
      document.querySelectorAll('.sndbtn').forEach(b => { b.textContent = on ? '🔊' : '🔇'; });
      if (on) S.tap();
      return on;
    },
    duck(d) { ducked = d; level(); },
    ok() { return ctx && on && ctx.state === 'running'; },
    // realistic mouse click: a sharp "tick" when pressed and a softer one on release
    mouse() {
      if (!S.ok()) return; const t = ctx.currentTime;
      const hit = (at, vol, f) => {
        const len = 0.035, b = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * len), ctx.sampleRate), d = b.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
        const src = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
        src.buffer = b; hp.type = 'highpass'; hp.frequency.value = 900; bp.type = 'peaking'; bp.frequency.value = f; bp.gain.value = 9; bp.Q.value = 1.2;
        g.gain.value = vol; src.connect(hp); hp.connect(bp); bp.connect(g); g.connect(sfx); src.start(at);
        tone(f * 0.45, at, 0.03, 'square', vol * 0.18, sfx);
      };
      hit(t, 0.55, 2600); hit(t + 0.07, 0.3, 2000);
    },
    tap() { if (!S.ok()) return; const t = ctx.currentTime; tone(740, t, 0.07, 'sine', 0.10); },
    pick() { if (!S.ok()) return; const t = ctx.currentTime; tone(520, t, 0.09, 'triangle', 0.12); tone(780, t + 0.04, 0.09, 'sine', 0.08); },
    good() { if (!S.ok()) return; const t = ctx.currentTime; [N.C5, N.E5, N.G5].forEach((f, i) => tone(f, t + i * 0.09, 0.45, 'sine', 0.16)); },
    bad() { if (!S.ok()) return; const t = ctx.currentTime; const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 500; lp.connect(sfx); tone(185, t, 0.22, 'sawtooth', 0.10, lp); tone(147, t + 0.12, 0.32, 'sawtooth', 0.10, lp); },
    done() { if (!S.ok()) return; const t = ctx.currentTime; [N.C5, N.E5, N.G5, N.C6].forEach((f, i) => tone(f, t + i * 0.11, 0.7, 'sine', 0.15)); },
    whoosh() {
      if (!S.ok()) return; const t = ctx.currentTime, len = 0.6, b = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
      const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      s.buffer = b; f.type = 'bandpass'; f.Q.value = 0.8; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(3200, t + len);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.25); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
      s.connect(f); f.connect(g); g.connect(sfx); s.start(t);
    }
  };
  window.SFX = S;
  // browsers only unlock audio inside a real tap/click/key: keep trying on every gesture until it is running
  ['pointerdown', 'touchend', 'click', 'keydown'].forEach(ev => window.addEventListener(ev, e => { if (e.target && e.target.closest && e.target.closest('.sndbtn')) return; if (on && (!ctx || ctx.state !== 'running')) S.start(); }, { capture: true }));
  document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend(); else if (on) ctx.resume(); });
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('button,a.key,.opt');
    if (!b || b.disabled || b.classList.contains('opt') || b.classList.contains('sndbtn')) return;
    S.tap();
  }, true);
})();
