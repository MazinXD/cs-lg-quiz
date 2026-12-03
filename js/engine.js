/* Demo engine v2: real screenshots + fake mouse. Coordinates come from OCR of the screenshots. */
(function () {
  const DW = 1456, DH = 819;
  const CUR = '<svg viewBox="0 0 24 24"><path d="M3 2 L3 19 L7.6 14.8 L10.6 21.5 L13.4 20.3 L10.5 13.7 L16.8 13.4 Z" fill="#fff" stroke="#111" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  let K = 0.55;
  const sleep = (ms) => new Promise(r => setTimeout(r, ms * K));
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9+&%$=]/g, '');
  const IMG = {}; // preloaded natural sizes

  const E = {
    demo: null, wrap: null, cam: null, stage: null, cursor: null, caption: null,
    token: 0, cx: 0.5 * DW, cy: 0.5 * DH, frame: null, rectF: null, playing: false, imgs: [], front: 0,

    mount(demoEl) {
      this.demo = demoEl;
      this.wrap = demoEl.querySelector('.camwrap'); this.cam = demoEl.querySelector('.cam');
      this.stage = demoEl.querySelector('.stage'); this.cursor = demoEl.querySelector('.cursor');
      this.caption = demoEl.querySelector('.caption'); this.cursor.innerHTML = CUR;
      this.stage.innerHTML = '<img class="f" alt=""><img class="f" alt="">';
      this.imgs = [...this.stage.querySelectorAll('img')]; this.front = 0;
      if (this._ro) this._ro.disconnect();
      this._ro = new ResizeObserver(() => this.layout(true)); this._ro.observe(this.wrap);
      this.reset();
    },
    isPortrait() { return window.matchMedia('(max-width:860px) and (orientation:portrait)').matches; },

    src(name) { return 'img/' + (window.FRAMES[name] || name) + '.jpg'; },
    preload(names) { names.forEach(n => { const i = new Image(); i.src = this.src(n); }); },

    // show a frame; returns design-space rect of the picture inside the stage
    async show(name, instant) {
      const key = window.FRAMES[name] || name;
      if (this.frame === key) return;
      const url = this.src(name);
      const nat = await new Promise(res => { if (IMG[url]) return res(IMG[url]); const i = new Image(); i.onload = () => { IMG[url] = [i.naturalWidth, i.naturalHeight]; res(IMG[url]); }; i.onerror = () => res([DW, DH]); i.src = url; });
      const a = nat[0] / nat[1];
      let w, h, x, y;
      if (a >= DW / DH) { w = DW; h = DW / a; x = 0; y = (DH - h) / 2; } else { h = DH; w = DH * a; y = 0; x = (DW - w) / 2; }
      const nxt = this.imgs[1 - this.front], cur = this.imgs[this.front];
      nxt.src = url; nxt.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:0`;
      void nxt.offsetWidth;
      if (instant) { nxt.style.transition = 'none'; }
      nxt.style.opacity = 1; cur.style.opacity = 0; cur.classList.remove('on'); nxt.classList.add('on');
      if (instant) { void nxt.offsetWidth; nxt.style.transition = ''; }
      this.front = 1 - this.front; this.frame = key; this.rectF = { x, y, w, h };
    },
    P(fx, fy) { const r = this.rectF; return [r.x + fx * r.w, r.y + fy * r.h]; },

    // OCR label lookup -> {x,y,w,h} fractions of the picture
    find(label, opts = {}) {
      const words = (window.OCR[this.frame] || []);
      const toks = label.split(/\s+/).map(norm).filter(Boolean);
      const maxY = opts.maxY != null ? opts.maxY : 1; if (!toks.length) return null;
      const m = (w, k) => { const n = norm(w[0]); return n === toks[k] || (toks[k].length > 3 && n.startsWith(toks[k])); };
      for (const w0 of words) {
        if (w0[2] > maxY || !m(w0, 0)) continue;
        let box = { x: w0[1], y: w0[2], w: w0[3], h: w0[4] }, prev = w0, ok = true;
        for (let k = 1; k < toks.length; k++) {
          const nx = words.find(w => m(w, k) && w !== prev && (
            (Math.abs(w[2] - prev[2]) < prev[4] * 0.9 && w[1] - (prev[1] + prev[3]) > -0.004 && w[1] - (prev[1] + prev[3]) < 0.02) ||
            (w[2] > prev[2] + prev[4] * 0.5 && w[2] < prev[2] + prev[4] * 3 && Math.abs((w[1] + w[3] / 2) - (prev[1] + prev[3] / 2)) < 0.03)));
          if (!nx) { ok = false; break; }
          const x0 = Math.min(box.x, nx[1]), y0 = Math.min(box.y, nx[2]), x1 = Math.max(box.x + box.w, nx[1] + nx[3]), y1 = Math.max(box.y + box.h, nx[2] + nx[4]);
          box = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; prev = nx;
        }
        if (ok) return box;
      }
      return null;
    },

    layout(instant) {
      const W = this.wrap.clientWidth, H = this.wrap.clientHeight; if (!W || !H) return;
      this.W = W; this.H = H;
      const z = this.playing && !this.fxFull ? (this.isPortrait() ? 1.9 : 1.55) : 1;
      this.zoom = z; this.s = z === 1 ? Math.min(W / DW, H / DH) : (W * z) / DW;
      this.follow(this.cx, this.cy, instant);
    },
    follow(cx, cy, instant) {
      if (!this.s) return; const s = this.s, W = this.W, H = this.H; let tx, ty;
      if (this.zoom === 1) { tx = (W - DW * s) / 2; ty = (H - DH * s) / 2; }
      else {
        tx = Math.min(0, Math.max(W - DW * s, W / 2 - cx * s));
        ty = (DH * s <= H) ? (H - DH * s) / 2 : Math.min(0, Math.max(H - DH * s, H * 0.45 - cy * s));
      }
      if (instant) this.cam.style.transition = 'none';
      this.cam.style.transform = `translate(${tx}px,${ty}px) scale(${s})`;
      if (instant) { void this.cam.offsetWidth; this.cam.style.transition = ''; }
    },
    setCursor(x, y, instant, fast) {
      const c = this.cursor; c.classList.toggle('fast', !!fast);
      if (instant) c.style.transition = 'none';
      c.style.left = x + 'px'; c.style.top = y + 'px';
      if (instant) { void c.offsetWidth; c.style.transition = ''; }
      this.cx = x; this.cy = y;
    },
    async reset() {
      if (window.FX) FX.clear(this.wrap);
      this.token++; this.playing = false; this.say('');
      this.cam.querySelectorAll('.hl,.ripple').forEach(e => e.remove());
      this.frame = null; this.first = this.first || null;
      this.ready = this.show(this.first || 'word.Home', true);
      await this.ready; this.setCursor(DW * 0.62, DH * 0.55, true); this.layout(true);
    },
    setFirst(name) { this.first = name; },
    async check(t) { if (t !== this.token) throw new Error('cancel'); },
    ripple(x, y) { const d = document.createElement('div'); d.className = 'ripple'; d.style.left = x + 'px'; d.style.top = y + 'px'; this.cam.appendChild(d); setTimeout(() => d.remove(), 700); },
    say(t) { if (!this.caption) return; this.caption.textContent = t || ''; this.caption.classList.toggle('on', !!t); },
    hl(box, pad) { const r = this.rectF; const d = document.createElement('div'); d.className = 'hl';
      const p = pad == null ? 0.004 : pad;
      d.style.left = (r.x + (box.x - p) * r.w) + 'px'; d.style.top = (r.y + (box.y - p * 1.6) * r.h) + 'px';
      d.style.width = ((box.w + 2 * p) * r.w) + 'px'; d.style.height = ((box.h + 3.2 * p) * r.h) + 'px'; this.cam.appendChild(d); return d; },

    // resolve a target to a box (fractions): label string | [x,y,w,h]
    target(tg, opts) {
      if (Array.isArray(tg)) return { x: tg[0], y: tg[1], w: tg[2], h: tg[3] };
      const b = this.find(tg, opts);
      if (!b) throw new Error(`label "${tg}" not found in ${this.frame}`);
      // big ribbon buttons: icon sits above the caption -> grow the box upward
      if (!opts || !opts.flat) { if (b.y > 0.085 && b.y < 0.17 && this.frame.match(/^(word|excel|ppt)_/)) { const up = Math.min(0.05, b.y - 0.07); return { x: b.x - 0.004, y: b.y - up, w: b.w + 0.008, h: b.h + up }; } }
      return b;
    },
    async moveTo(box, t, fast) {
      const [x, y] = this.P(box.x + box.w / 2, box.y + box.h / 2);
      this.follow(x, y); this.setCursor(x - 3, y - 2, false, fast);
      await sleep(fast ? 520 : 1100); await this.check(t);
    },
    async click(tg, t, o = {}) {
      const box = this.target(tg, o);
      const h = this.hl(box); await this.moveTo(box, t, o.fast);
      await sleep(250); this.ripple(this.cx + 3, this.cy + 2); await sleep(o.ms || 600);
      h.remove();
    },
    async point(tg, t, o = {}) {
      const box = this.target(tg, o);
      const h = this.hl(box); await this.moveTo(box, t, o.fast); await sleep(o.ms || 1100); h.remove();
    },

    // one step: string DSL or object
    async step(s, t) {
      if (typeof s === 'string') {
        s = s.trim();
        if (s[0] === '=') { this.say(s.slice(1).trim()); await sleep(Math.max(1300, s.length * 38)); return; }
        if (s[0] === '!') {
          if (!window.FX) return;
          // dock the drawn example onto the real app window (zoomed out so the whole app shows), landscape only
          const app = String(this.frame || '').split('_')[0], R = { word: [4, 140, 1436, 618], excel: [4, 146, 1436, 590], ppt: [4, 140, 1436, 618] }[app];
          const dock = R && !this.isPortrait() && /^(word|excel|ppt)_/.test(String(this.frame));
          if (dock) { this.fxFull = true; this.layout(false); }
          await sleep(dock ? 900 : 500); await this.check(t);
          try { await FX.run(s.slice(1).trim(), this.wrap, () => this.check(t), dock ? { host: this.cam, rect: R } : null); }
          finally { if (dock) { this.fxFull = false; if (this.playing) this.layout(false); } }
          return;
        }
        if (s[0] === '~') { const lb = s.slice(1).trim(); return this.point(lb[0] === '[' ? JSON.parse(lb) : lb, t); }
        if (s[0] === '>') { return this.step(s.slice(1), t); }
        if (s[0] === '@' || /^(word|excel|ppt)\.\w+$/.test(s)) {
          const name = s[0] === '@' ? s.slice(1) : s;
          if (/^(word|excel|ppt)\./.test(name) && this.frame && /^(word|excel|ppt)_/.test(this.frame) && name.split('.')[0] === (Object.keys(window.FRAMES).find(k => window.FRAMES[k] === this.frame) || '').split('.')[0]) {
            const tab = name.split('.')[1].replace('TableLayout', 'Table Layout').replace('PageLayout', 'Page Layout').replace('SlideShow', 'Slide Show');
            const b = this.find(tab, { maxY: 0.075 });
            if (b) { const h = this.hl(b, 0.003); await this.moveTo(b, t, true); await sleep(200); this.ripple(this.cx + 3, this.cy + 2); h.remove(); await sleep(250); }
          }
          await this.show(name); await sleep(450); return;
        }
        return this.click(s.startsWith('[') ? JSON.parse(s) : s, t);
      }
      if (s.say !== undefined) { this.say(s.say); await sleep(s.ms || 1500); return; }
      if (s.wait) { await sleep(s.wait); return; }
    },
    async play(steps) {
      const t = ++this.token; if (this.ready) await this.ready; this.playing = true; this.demo.classList.remove('idle'); this.layout(false);
      if (typeof steps === 'string') steps = steps.split(/\s>\s/).map(x => x.trim()).filter(Boolean);
      try { for (const s of steps) { await this.check(t); await this.step(s, t); } await this.check(t); await sleep(500); await this.check(t); }
      catch (e) { if (e.message === 'cancel') return false; console.warn('demo step failed:', e.message); }
      this.say(''); this.playing = false; this.layout(false); return true;
    },
    // validation: walk a demo without timing, report labels/frames that don't resolve
    dry(steps, first) {
      const errs = []; let fr = first || 'word.Home'; const keep = this.frame;
      if (typeof steps === 'string') steps = steps.split(/\s>\s/).map(x => x.trim()).filter(Boolean);
      for (let s of steps) {
        if (typeof s !== 'string') continue; s = s.trim(); if (!s || s[0] === '=') continue;
        if (s[0] === '!') { if (!(window.FX && FX.has(s.slice(1).trim()))) errs.push('no fx ' + s); continue; }
        if (s[0] === '>') s = s.slice(1).trim();
        if (s[0] === '@' || /^(word|excel|ppt)\.\w+$/.test(s)) { const n = s[0] === '@' ? s.slice(1) : s; if (!window.FRAMES[n]) errs.push('no frame ' + n); else fr = n; continue; }
        const lb = s[0] === '~' ? s.slice(1).trim() : s; if (lb[0] === '[') continue;
        this.frame = window.FRAMES[fr] || fr; if (!this.find(lb)) errs.push(`"${lb}" not in ${fr}`);
      }
      this.frame = keep; return errs;
    },
    cancel() { this.token++; this.say(''); this.playing = false; if (window.FX) FX.clear(this.wrap); },
    setSpeed(k) { K = k; }
  };
  window.Engine = E;
})();
