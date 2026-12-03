/* helpers to write questions compactly. First option in every list is the CORRECT one (the app shuffles). */
window.LECS = window.LECS || {};
(function () {
  const TABS = {
    word: ['Home', 'Insert', 'Design', 'Layout', 'References', 'Mailings', 'Review', 'View'],
    excel: ['Home', 'Insert', 'PageLayout', 'Formulas', 'Data', 'Review', 'View'],
    ppt: ['Home', 'Insert', 'Design', 'Transitions', 'Animations', 'SlideShow', 'Review', 'View']
  };
  const nice = (t) => t.replace('PageLayout', 'Page Layout').replace('SlideShow', 'Slide Show');
  const hash = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  // generic question. opts: [text, demo, whyWrong]   (demo may be string, array or omitted)
  function Q(id, q, explain, opts) {
    return {
      id, q, explain, opts: opts.map((o, i) => ({
        t: o[0], ok: i === 0,
        demo: o[1] ? o[1] : ['=' + (i === 0 ? explain : o[2])],
        res: i === 0 ? explain : (o[2] || 'That is not correct.')
      }))
    };
  }
  // Which tab? right tab is shown doing `path`; wrong tabs open and show nothing like it
  function TAB(id, q, app, right, path, explain, what, o = {}) {
    const list = TABS[app], pool = list.filter(t => t !== right && !(o.skip || []).includes(t));
    const off = hash(id) % pool.length, wr = [];
    for (let k = 0; wr.length < 4; k++) { const t = pool[(off + k * 2 + (k > 1 ? 1 : 0)) % pool.length]; if (!wr.includes(t)) wr.push(t); }
    return Q(id, q, explain, [[nice(right) + ' tab', `${app}.${right} > ${path}`]].concat(
      wr.map(t => [nice(t) + ' tab', `${app}.${t} > =There is no ${what} on the ${nice(t)} tab. It is on the ${nice(right)} tab.`, `The ${nice(t)} tab has no ${what}. It is on the ${nice(right)} tab.`])));
  }
  // Which button on a given tab? list: [label, whyWrong]; first = right
  function BTN(id, q, app, tab, right, wrongs, explain, after) {
    return Q(id, q, explain, [[right, `${app}.${tab} > ${right}${after ? ' > ' + after : ''}`]].concat(
      wrongs.map(([b, why]) => [b, `${app}.${tab} > ${b} > =${why}`, why])));
  }
  // statement question: wrongs [text, why, demo?]
  function S(id, q, right, wrongs, explain, demo) {
    return Q(id, q, explain, [[right, demo]].concat(wrongs.map(w => [w[0], w[2], w[1]])));
  }
  window.Qh = { Q, TAB, BTN, S };
})();
