/* Example engine: builds a small "document" and animates before -> after, drawn by us (no screenshot needed). */
(function () {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const REG = {};
  const H = {};
  /* ---------- building blocks ---------- */
  H.ln = (...w) => w.map(x => `<div class="ln" style="width:${x}%"></div>`).join('');
  H.pg = (inner, cls) => `<div class="pgw ${cls || ''}">${inner}</div>`;
  H.sun = (vb) => `<svg class="pic" viewBox="${vb || '0 0 160 100'}" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc4ff"/><stop offset="1" stop-color="#d8f0ff"/></linearGradient></defs><rect width="160" height="100" fill="url(#sk)"/><circle cx="118" cy="26" r="13" fill="#ffd54a"/><path d="M0 100 L38 44 L66 78 L98 36 L160 100Z" fill="#4c8c5a"/><path d="M0 100 L52 70 L100 100Z" fill="#2f6b43"/><rect x="20" y="8" width="30" height="8" rx="4" fill="#fff" opacity=".9"/></svg>`;
  H.sheet = (rows, o = {}) => {
    const cols = Math.max(...rows.map(r => r.length)), L = 'ABCDEFGH';
    const head = `<tr><th class="rn"></th>${[...Array(cols)].map((_, i) => `<th>${L[i]}</th>`).join('')}</tr>`;
    const body = rows.map((r, i) => `<tr><th class="rn">${i + 1}</th>${r.map(c => { const [v, cl] = String(c).split('|'); return `<td class="${(cl || '') + (/^[-$\d.,%]+$/.test(v) ? ' n' : '')}" ${/w=/.test(cl || '') ? '' : ''}>${v}</td>`; }).join('')}</tr>`).join('');
    return `<div class="sheet" style="${o.css || ''}"><table>${head}${body}</table></div>`;
  };
  H.slide = (inner, st) => `<div class="slide" style="${st || ''}">${inner}</div>`;
  H.dlg = (inner, st) => `<div class="dlg" style="${st || ''}">${inner}</div>`;
  H.mail = (inner) => `<div class="mail">${inner}</div>`;
  H.row = (k, v) => `<div class="row"><b>${k}</b><span>${v}</span></div>`;
  H.bars = (vals, col) => `<div class="chart">${vals.map(v => `<i style="height:${v}%;${col ? 'background:' + col : ''}"></i>`).join('')}</div>`;
  // a text page where the "selected" words change style
  H.fmt = (css, word) => ({
    a: H.pg(`<div class="tx">Hospitals are busy places. <span class="sel">${word}</span> and clear writing matter.</div>${H.ln(90, 80, 86)}`),
    b: H.pg(`<div class="tx">Hospitals are busy places. <span style="${css}">${word}</span> and clear writing matter.</div>${H.ln(90, 80, 86)}`)
  });
  H.sw = (c) => c.classList.add('sw');
  window.FXH = H;

  /* ---------- registry ---------- */
  // spec: {t: title, a: html before, b: html after, run?: async(ctx), nope?: true}
  window.FX = {
    def(name, spec) { REG[name] = spec; },
    defs(o) { Object.keys(o).forEach(k => REG[k] = o[k]); },
    get(n) { return REG[n]; },
    has(n) { return !!REG[n.replace(/:nope$/, '')]; },
    names() { return Object.keys(REG); },
    clear(wrap) { (wrap || document).querySelectorAll('.fxp').forEach(e => e.remove()); },
    async run(name, wrap, check, dock) {
      let nope = /:nope$/.test(name); name = name.replace(/:nope$/, ''); let spec = REG[name]; if (!spec) return; if (typeof spec === 'function') spec = spec(); if (nope) spec = Object.assign({}, spec, { nope: true });
      const chk = check || (async () => { });
      FX.clear(wrap);
      const p = document.createElement('div'); p.className = 'fxp';
      p.innerHTML = `<div class="fxw"><div class="fxbar"><span class="fxchip">Before</span><span class="fxt">${spec.t || ''}</span></div><div class="cv"><div class="ly a">${spec.a || ''}</div><div class="ly b">${spec.b || ''}</div></div></div>`;
      if (dock) { p.classList.add('dock'); const r = dock.rect; p.style.cssText = `inset:auto;left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px;`; dock.host.appendChild(p); } else wrap.appendChild(p);
      try {
        const cv = p.querySelector('.cv'), chip = p.querySelector('.fxchip');
        requestAnimationFrame(() => requestAnimationFrame(() => p.classList.add('on')));
        await sleep(spec.pre || 1000); await chk();
        const ctx = {
          cv, a: p.querySelector('.ly.a'), b: p.querySelector('.ly.b'), sleep, chk,
          sw() { cv.classList.add('sw'); chip.textContent = spec.nope ? 'Not this' : 'After'; chip.classList.add(spec.nope ? 'nope' : 'after'); },
          type: async (el, text, ms) => { for (let i = 1; i <= text.length; i++) { el.textContent = text.slice(0, i); await sleep(ms || 85); await chk(); } }
        };
        if (spec.run) await spec.run(ctx); else ctx.sw();
        await sleep(spec.hold || 2300); await chk();
      } finally {
        p.classList.remove('on'); setTimeout(() => p.remove(), 500);
      }
    }
  };
})();
