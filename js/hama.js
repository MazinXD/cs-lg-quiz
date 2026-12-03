/* Hama, the M Brand guide. Exact port of the app's drawing (lib/hama.dart): same shapes, colours and poses. */
(function () {
  const POSES = { wave: [0.35, 2.5], cheer: [2.6, 2.6], point: [0.35, 1.75], idle: [0.3, 0.3] };
  const deg = (r) => r * 180 / Math.PI;
  let cid = 0;
  function svg(pose) {
    const id = 'hc' + (++cid);
    let cells = '';
    for (let y = 24; y < 74; y += 7) for (let x = 60; x < 140; x += 7) if ((Math.round((x - 60) / 7) + Math.round((y - 24) / 7)) % 2 === 0) cells += `<rect x="${x}" y="${y}" width="7" height="7" fill="#15151A"/>`;
    let belt = ''; for (let x = 57; x < 146; x += 9) belt += `<rect x="${x}" y="190" width="4" height="16" fill="#FFC93C"/>`;
    const arm = (cls, x) => `<g class="${cls}" transform="translate(${x} 128)"><g class="rot"><rect x="-8" y="-4" width="16" height="58" rx="8" fill="#7B5433"/><circle cx="0" cy="58" r="8" fill="#E8B48A"/></g></g>`;
    return `<svg class="hama" viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><clipPath id="${id}"><path d="M68 70Q70 30 100 30Q130 30 132 70Q100 62 68 70Z"/></clipPath></defs><g class="bob">
      ${arm('armL', 62)}${arm('armR', 138)}
      <path d="M60 120Q100 108 140 120L150 222L50 222Z" fill="#7B5433"/><rect x="94" y="122" width="12" height="100" fill="#654328"/>
      <rect x="74" y="118" width="9" height="72" rx="3" fill="#6A4BC4"/><rect x="117" y="118" width="9" height="72" rx="3" fill="#6A4BC4"/>
      <rect x="54" y="190" width="92" height="16" fill="#E0473C"/>${belt}
      <rect x="91" y="100" width="18" height="16" fill="#E8B48A"/><ellipse cx="100" cy="78" rx="30" ry="32" fill="#E8B48A"/>
      <g clip-path="url(#${id})"><rect x="60" y="24" width="80" height="50" fill="#fff"/>${cells}</g></g></svg>`;
  }
  const alive = new Set();
  let raf = 0;
  function tick(ts) {
    const t = (ts % 1600) / 1600, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    alive.forEach(o => {
      if (!o.el.isConnected) { alive.delete(o); return; }
      const [l, r0] = POSES[o.pose] || POSES.wave; let r = r0, L = l;
      if (o.pose === 'wave') r = 2.5 + Math.sin(t * Math.PI * 4) * 0.35;
      else if (o.pose === 'cheer') { L = 2.6 + Math.sin(t * Math.PI * 4) * 0.12; r = 2.6 - Math.sin(t * Math.PI * 4) * 0.12; }
      else if (o.pose === 'point') r = 1.75 + Math.sin(t * Math.PI * 2) * 0.08;
      const b = still ? 0 : Math.sin(t * Math.PI * 2) * 1.5;
      o.bob.setAttribute('transform', `translate(0 ${b})`);
      o.aL.setAttribute('transform', `rotate(${deg(L)})`); o.aR.setAttribute('transform', `rotate(${deg(-r)})`);
    });
    raf = alive.size ? requestAnimationFrame(tick) : 0;
  }
  window.Hama = {
    html: (pose, size) => `<div class="hamawrap" data-pose="${pose || 'wave'}" style="width:${size || 160}px;height:${(size || 160) * 1.15}px">${svg(pose)}</div>`,
    start(root) {
      (root || document).querySelectorAll('.hamawrap:not([data-on])').forEach(w => {
        w.dataset.on = 1; const s = w.querySelector('svg');
        alive.add({ el: w, pose: w.dataset.pose, bob: s.querySelector('.bob'), aL: s.querySelector('.armL .rot'), aR: s.querySelector('.armR .rot') });
      });
      if (!raf) raf = requestAnimationFrame(tick);
    },
    hop(w) { w.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-26px)' }, { transform: 'translateY(0)' }], { duration: 420, easing: 'ease-out' }); }
  };
})();
