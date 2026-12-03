/* extra drawn examples: "name the part" questions and tip lists */
(function () {
  const hl = 'outline:3px solid #ffc93c;outline-offset:2px;background:#fff7d6;';
  const tag = (t) => `<span style="position:absolute;right:3%;background:#ffc93c;color:#15151A;font-weight:800;font-size:.8em;padding:.15em .6em;border-radius:99px">${t}</span>`;
  const win = (on) => (p) => `<div style="position:absolute;inset:4%;background:#fff;border-radius:8px;box-shadow:0 6px 24px #0004;overflow:hidden;font-size:.82em;color:#222">
    <div style="display:flex;gap:.5em;padding:.4em .6em;background:#2b579a;color:#fff;align-items:center;${on === 'qat' ? hl + 'color:#222' : ''}"><span>💾 ↶ ↷</span><span style="flex:1;text-align:center">Document1 - Word</span></div>
    <div style="display:flex;gap:1em;padding:.3em .8em;background:#f3f3f3;border-bottom:1px solid #ddd"><b>File</b><b style="border-bottom:2px solid #2b579a">Home</b><span>Insert</span><span>Layout</span><span>Review</span></div>
    <div style="padding:.5em .8em;background:#f8f8f8;display:flex;gap:.8em;${on === 'rib' ? hl : ''}"><span>📋 Paste</span><b>B</b><i>I</i><u>U</u><span>≡ ≡ ≡</span><span>Styles</span></div>
    <div style="margin:3% 12%;background:#fff;height:55%;border:1px solid #ddd;padding:3%;${on === 'doc' ? hl : ''}">${p || ''}<div class="ln" style="width:85%"></div><div class="ln" style="width:70%"></div><div class="ln" style="width:78%"></div></div></div>`;
  const W = (name, t, lab) => ({ t, a: win()('' ) , b: win(name)('') + `<div class="abs" style="left:0;right:0;top:${name === 'qat' ? '1%' : name === 'rib' ? '24%' : '40%'}">${tag(lab)}</div>`, pre: 900 });
  const tick = (ok, s) => `<div style="display:flex;gap:.6em;align-items:center;padding:.35em .8em;margin:.3em 0;background:#fff;border-radius:8px;color:#222"><span style="font-weight:900;color:${ok ? '#1fa85a' : '#e0473c'}">${ok ? '✓' : '✗'}</span><span>${s}</span></div>`;
  const list = (rows, shown) => `<div class="abs" style="inset:8% 10%;background:#e9edf3;border-radius:10px;padding:3%">${rows.map(r => shown ? tick(r[1], r[0]) : `<div style="padding:.35em .8em;margin:.3em 0;background:#fff;border-radius:8px;color:#222">${r[0]}</div>`).join('')}</div>`;
  const tabs = (act) => ['Home', 'Insert', 'Page Layout', 'Formulas', 'Data', 'View'].map(x => `<span style="padding:.3em .7em;${x === act ? 'background:#fff;font-weight:800;border-bottom:3px solid #217346;' + hl : ''}">${x}</span>`).join('');
  const xl = (act, extra) => `<div class="abs" style="inset:6%;background:#fff;border-radius:8px;box-shadow:0 6px 24px #0004;overflow:hidden;color:#222;font-size:.85em"><div style="display:flex;background:#e8f0e8;padding:.3em">${tabs(act)}</div><div style="padding:6%;text-align:center">${extra}</div></div>`;
  FX.defs({
    wqat: W('qat', 'Quick Access Toolbar: Save, Undo, Redo', 'Quick Access Toolbar'),
    wribbon: W('rib', 'The Ribbon: tabs with groups of commands', 'Ribbon'),
    wdocwin: W('doc', 'Document window: where you type', 'Document window'),
    xworkbook: { t: 'Workbook = the whole file, worksheets = its tabs', pre: 900,
      a: `<div class="abs" style="inset:8%;background:#fff;border-radius:8px;color:#222;padding:4%">${H().sheet([['Name', 'Mark'], ['Ali', '80'], ['Sara', '92']])}<div style="position:absolute;left:4%;bottom:4%;display:flex;gap:.4em"><span style="background:#e8f0e8;padding:.2em .7em">Sheet1</span><span style="background:#f3f3f3;padding:.2em .7em">Sheet2</span><span style="background:#f3f3f3;padding:.2em .7em">Sheet3</span></div></div>`,
      b: `<div class="abs" style="inset:8%;background:#fff;border-radius:8px;color:#222;padding:4%;${hl}">${H().sheet([['Name', 'Mark'], ['Ali', '80'], ['Sara', '92']])}<div style="position:absolute;left:4%;bottom:4%;display:flex;gap:.4em"><span style="padding:.2em .7em;${hl}">Sheet1</span><span style="padding:.2em .7em;${hl}">Sheet2</span><span style="padding:.2em .7em;${hl}">Sheet3</span></div></div><div class="abs" style="top:2%;left:0;right:0;text-align:center">${tag('Workbook = whole file')}</div><div class="abs" style="bottom:0;left:0;right:0;text-align:center">${tag('Worksheets = tabs')}</div>` },
    xpagelayout: { t: 'Margins and Orientation live on Page Layout', pre: 900, a: xl('Home', 'Click a tab to see its commands'), b: xl('Page Layout', '<b>Margins</b> &nbsp; <b>Orientation</b> &nbsp; <b>Size</b> &nbsp; <b>Print Area</b>') },
    ptips: { t: 'Delivering a presentation', pre: 900, a: list([['Practise beforehand'], ['Speak clearly'], ['Keep eye contact'], ['Read every word from the slide']]), b: list([['Practise beforehand', 1], ['Speak clearly', 1], ['Keep eye contact', 1], ['Read every word from the slide', 0]], 1) },
    asummary: { t: 'Key advanced Word features', pre: 900, a: list([['Mail merge'], ['Templates and styles'], ['Tables of contents'], ['Track changes']]), b: list([['Mail merge', 1], ['Templates and styles', 1], ['Tables of contents', 1], ['Track changes', 1]], 1) },
    bslidemaster: { t: 'Embedding media list', pre: 900, a: list([['Audio'], ['Video'], ['Screen recording'], ['Slide Master']]), b: list([['Audio', 1], ['Video', 1], ['Screen recording', 1], ['Slide Master: NOT in the list', 0]], 1) }
  });
  function H() { return window.FXH; }
})();
