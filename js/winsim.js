/* Windows 11 desktop replica (drawn, interactive by script). Design space 1456x819.
   Used by the Windows lecture demos: the mouse really moves, clicks, right-clicks, drags and types. */
(function () {
  const DW = 1456, DH = 819;
  const $c = (c) => `<span class="ic">${c}</span>`;
  /* ---------- icons ---------- */
  const SQ = (bg, t, fs) => `<svg viewBox="0 0 48 48"><rect x="4" y="4" width="40" height="40" rx="9" fill="${bg}"/><text x="24" y="${fs ? 32 : 33}" text-anchor="middle" font-family="Segoe UI,Arial" font-weight="700" font-size="${fs || 24}" fill="#fff">${t}</text></svg>`;
  const IC = {
    folder: '<svg viewBox="0 0 48 48"><path d="M4 12a3 3 0 0 1 3-3h12l4 5h18a3 3 0 0 1 3 3v21a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="#e0a526"/><path d="M4 18h40v18a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="#ffcd4d"/></svg>',
    docx: '<svg viewBox="0 0 48 48"><path d="M10 4h20l10 10v28a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#f4f4f4"/><path d="M30 4l10 10H32a2 2 0 0 1-2-2z" fill="#c9c9c9"/><rect x="4" y="18" width="22" height="18" rx="3" fill="#185abd"/><text x="15" y="32" text-anchor="middle" font-family="Segoe UI,Arial" font-weight="700" font-size="14" fill="#fff">W</text></svg>',
    pdf: '<svg viewBox="0 0 48 48"><path d="M10 4h20l10 10v28a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#f4f4f4"/><path d="M30 4l10 10H32a2 2 0 0 1-2-2z" fill="#c9c9c9"/><rect x="6" y="24" width="26" height="12" rx="3" fill="#d93025"/><text x="19" y="33.5" text-anchor="middle" font-family="Segoe UI,Arial" font-weight="700" font-size="9.5" fill="#fff">PDF</text></svg>',
    txt: '<svg viewBox="0 0 48 48"><path d="M10 4h20l10 10v28a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#f4f4f4"/><path d="M30 4l10 10H32a2 2 0 0 1-2-2z" fill="#c9c9c9"/><g stroke="#8a94a0" stroke-width="2"><path d="M14 22h20M14 28h20M14 34h14"/></g></svg>',
    bin0: '<svg viewBox="0 0 48 48"><path d="M13 14h22l-2 28a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2z" fill="#cfd8e0" fill-opacity=".85" stroke="#fff" stroke-opacity=".8" stroke-width="1.5"/><rect x="10" y="9" width="28" height="5" rx="2" fill="#e6edf3"/><rect x="19" y="5" width="10" height="5" rx="2" fill="#e6edf3"/><g stroke="#8fa3b5" stroke-width="2"><path d="M20 20v18M24 20v18M28 20v18"/></g></svg>',
    bin1: '<svg viewBox="0 0 48 48"><path d="M13 16h22l-2 26a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2z" fill="#cfd8e0" fill-opacity=".85" stroke="#fff" stroke-opacity=".8" stroke-width="1.5"/><rect x="10" y="11" width="28" height="5" rx="2" fill="#e6edf3"/><path d="M16 12l3-8h8l1 8z" fill="#f4f4f4"/><path d="M26 12l6-6 5 5-3 4z" fill="#dfe6ee"/><g stroke="#8fa3b5" stroke-width="2"><path d="M20 22v16M24 22v16M28 22v16"/></g></svg>',
    pc: '<svg viewBox="0 0 48 48"><rect x="6" y="8" width="36" height="25" rx="3" fill="#1b6fd1"/><rect x="9" y="11" width="30" height="19" rx="1.5" fill="#5bb0ff"/><rect x="19" y="34" width="10" height="4" fill="#9aa7b5"/><rect x="13" y="38" width="22" height="3" rx="1.5" fill="#b8c3cf"/></svg>',
    word: SQ('#185abd', 'W'), excel: SQ('#107c41', 'X'), ppt: SQ('#c43e1c', 'P'), outlook: SQ('#0f6cbd', 'O'),
    edge: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="19" fill="#0f9d58"/><path d="M8 26a16 16 0 0 1 31-6c-6-6-20-4-22 5 6-3 18-2 18 5-6 6-20 6-27-4z" fill="#2a8ff0"/></svg>',
    set: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="17" fill="#8d99a6"/><circle cx="24" cy="24" r="7" fill="#2f3943"/><g fill="#8d99a6"><rect x="21" y="3" width="6" height="8"/><rect x="21" y="37" width="6" height="8"/><rect x="3" y="21" width="8" height="6"/><rect x="37" y="21" width="8" height="6"/></g></svg>',
    store: SQ('#2a6df4', '▶', 20), calc: SQ('#3b4452', '+', 28), photos: SQ('#e8503a', '✿', 24), paint: SQ('#7a45d1', '✎', 24), clock: SQ('#0e7a7a', '◔', 24),
    xbox: SQ('#107c10', 'X', 22), todo: SQ('#2564cf', '✓', 24),
    wifi: '<svg viewBox="0 0 24 24"><path d="M2 9a15 15 0 0 1 20 0M5 13a10 10 0 0 1 14 0M8.5 16.5a5 5 0 0 1 7 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="20" r="1.6" fill="#fff"/></svg>',
    spk: '<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3z" fill="#fff"/><path d="M15 8a5 5 0 0 1 0 8M17.5 5.5a9 9 0 0 1 0 13" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>',
    bat: '<svg viewBox="0 0 24 24"><rect x="2" y="7" width="17" height="10" rx="2" fill="none" stroke="#fff" stroke-width="1.8"/><rect x="4" y="9" width="11" height="6" fill="#fff"/><rect x="20" y="10" width="2" height="4" fill="#fff"/></svg>',
    start: '<svg viewBox="0 0 24 24"><g fill="#4cc2ff"><rect x="2" y="2" width="9.5" height="9.5" rx="1"/><rect x="12.5" y="2" width="9.5" height="9.5" rx="1"/><rect x="2" y="12.5" width="9.5" height="9.5" rx="1"/><rect x="12.5" y="12.5" width="9.5" height="9.5" rx="1"/></g></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" fill="none" stroke="#fff" stroke-width="2"/><path d="M15 15l6 6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>',
    tv: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="12" rx="2" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M7 20h10" stroke="#fff" stroke-width="1.8"/></svg>',
    shield: '<svg viewBox="0 0 48 48"><path d="M24 4l16 6v12c0 11-7 18-16 22C15 40 8 33 8 22V10z" fill="#1f9d55"/><path d="M16 24l6 6 11-12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    user: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#5b6b7c"/><circle cx="24" cy="19" r="7" fill="#dfe6ee"/><path d="M9 39c3-8 9-10 15-10s12 2 15 10a21 21 0 0 1-30 0z" fill="#dfe6ee"/></svg>',
    pwr: '<svg viewBox="0 0 24 24"><path d="M12 3v9" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M6.5 6.8a8 8 0 1 0 11 0" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>',
    cpcat: (c, g) => `<svg viewBox="0 0 48 48"><rect x="5" y="5" width="38" height="38" rx="8" fill="${c}"/><text x="24" y="33" text-anchor="middle" font-size="24" fill="#fff" font-family="Segoe UI Symbol,Arial">${g}</text></svg>`
  };
  const ICON_OF = { folder: IC.folder, docx: IC.docx, pdf: IC.pdf, txt: IC.txt };
  const APPS = [
    ['edge', 'Microsoft Edge', IC.edge], ['word', 'Word', IC.word], ['excel', 'Excel', IC.excel], ['ppt', 'PowerPoint', IC.ppt], ['outlook', 'Outlook', IC.outlook], ['set', 'Settings', IC.set],
    ['exp', 'File Explorer', IC.folder], ['calc', 'Calculator', IC.calc], ['photos', 'Photos', IC.photos], ['store', 'Microsoft Store', IC.store], ['paint', 'Paint', IC.paint], ['clock', 'Clock', IC.clock]
  ];
  const ALLAPPS = [['cp', 'Control Panel', IC.cpcat('#2b78c9', '⚙')], ['edge', 'Microsoft Edge', IC.edge], ['excel', 'Excel', IC.excel], ['exp', 'File Explorer', IC.folder], ['outlook', 'Outlook', IC.outlook], ['paint', 'Paint', IC.paint], ['ppt', 'PowerPoint', IC.ppt], ['set', 'Settings', IC.set], ['sec', 'Windows Security', IC.shield], ['word', 'Word', IC.word]];

  /* ---------- static key list (used to validate demos without rendering) ---------- */
  const KEYS = new Set(('desk icons recycle thispc dicon_anatomy taskbar startbtn tsearch tview twidgets tapps app_exp app_edge app_word tray wifi spk bat clock ' +
    'smenu ssearch pinned recent allapps back power sleep shutdown restart p_edge p_word p_excel p_ppt p_outlook p_set p_exp a_cp a_excel a_set a_sec ' +
    'res_cp res_exp res_set res_sec res_edge res_word res_excel res_ppt res_outlook res_paint ' +
    'win win_min win_max win_close addr search navpane nav_home nav_desktop nav_docs nav_dl nav_pics content cmdbar btn_new btn_cut btn_copy btn_paste btn_rename btn_share btn_delete btn_sort btn_view status ' +
    'it_anatomy it_physiology it_biochemistry it_notes it_lecture it_newfolder it_newtext ' +
    'ctx ctx_new ctx_folder ctx_text ctx_open ctx_rename ctx_delete ctx_personalize ctx_display ctx_view ctx_sort ctx_refresh ctx_empty ctx_closewin ' +
    'rb_empty rb_item cal qs qs_wifi widgets wg_weather ' +
    'cp_sys cp_net cp_hw cp_prog cp_user cp_app cp_clock cp_ease cp_back cp_title cplink_pers cplink_display cplink_sound cplink_net cplink_firewall cplink_acc cplink_update cplink_devices cplink_power cplink_taskbar ' +
    'sn_system sn_personal sn_accounts sn_update sn_network sn_privacy row_display row_bg row_colors row_themes bg_0 bg_1 bg_2 bg_3 res_dd resopt_0 resopt_1 resopt_2 acc_add acc_type acc_opt_admin acc_opt_std upd_check sec_quick net_fix set_main ' +
    'edge_addr edge_menu edge_clear dlg_cookies dlg_cache dlg_delete dlg_cancel edge_page word_blank').split(/\s+/));
  const VERBS = new Set(['reset', 'click', 'dbl', 'right', 'hover', 'point', 'drag', 'type', 'key', 'wait']);
  const keyOk = (k) => KEYS.has(k) || /^it_[a-z0-9]+$/.test(k);

  /* ---------- state ---------- */
  let root = null, S = null;
  const fresh = () => ({
    bg: 0, res: 0, start: false, all: false, power: false, q: '', focus: null, wins: [], ctx: null, sel: null, cal: false, qs: false, widgets: false, mode: null,
    fs: {
      'Documents': [{ n: 'Anatomy', t: 'folder' }, { n: 'Physiology', t: 'folder' }, { n: 'Notes.docx', t: 'docx' }, { n: 'Lecture 1.pdf', t: 'pdf' }],
      'Documents/Anatomy': [{ n: 'Heart notes.docx', t: 'docx' }], 'Documents/Physiology': [], 'Documents/Biochemistry': [],
      'Desktop': [], 'Downloads': [{ n: 'Syllabus.pdf', t: 'pdf' }], 'Pictures': []
    },
    recycle: [], edit: null, editText: '', accType: 'Standard user', accDD: false, resDD: false, upd: 'idle', scan: 'idle', netfix: 'idle', url: '', edgeMenu: false, dlg: null, dlgCookies: false, dlgCache: false, toast: ''
  });
  const slug = (n) => 'it_' + n.toLowerCase().replace(/\.[a-z]+$/, '').replace(/[^a-z0-9]/g, '').replace(/^new(folder|text)document$/, 'new$1');
  const BGS = ['radial-gradient(900px 600px at 70% 30%,#5ab0ff,transparent 60%),radial-gradient(800px 700px at 30% 80%,#1c4fd8,transparent 60%),linear-gradient(135deg,#0b2a6b,#1c6fe0)',
    'radial-gradient(800px 600px at 30% 30%,#ffb199,transparent 60%),linear-gradient(135deg,#ff6a88,#6a3093)',
    'radial-gradient(800px 600px at 60% 40%,#a8ff78,transparent 60%),linear-gradient(135deg,#0f9b6a,#044d3a)',
    'linear-gradient(160deg,#fdc830,#f37335 60%,#5b1a0a)'];
  const RES = ['1920 × 1080 (Recommended)', '1600 × 900', '1280 × 720'];
  const wpath = () => { const w = S.wins[S.wins.length - 1]; return w ? w.path : null; };
  const items = () => S.fs[wpath()] || [];

  /* ---------- render ---------- */
  const k = (key, cls, inner, st) => `<div class="${cls || ''}" data-k="${key}"${st ? ` style="${st}"` : ''}>${inner || ''}</div>`;
  const apps = ['exp', 'edge', 'word'];
  function taskbar() {
    const run = (id) => S.wins.some(w => w.t === id);
    const app = (id, svg) => k('app_' + id, 'tbi' + (run(id) ? ' run' : ''), svg);
    return k('taskbar', 'tb', `
      ${k('twidgets', 'tbw', `<b>54°F</b><span>Partly cloudy</span>`)}
      <div class="tbc">${k('startbtn', 'tbi' + (S.start ? ' act' : ''), IC.start)}${k('tsearch', 'tbs', IC.search + '<span>Search</span>')}${k('tview', 'tbi', IC.tv)}
        ${k('tapps', 'tapps', app('exp', IC.folder) + app('edge', IC.edge) + app('word', IC.word))}</div>
      ${k('tray', 'tbt', `<span class="chev">^</span>${k('wifi', 'tbi sm', IC.wifi + IC.spk + IC.bat)}${k('clock', 'clk', `<b>10:30 AM</b><span>12/4/2026</span>`)}`)}`);
  }
  function deskIcons() {
    const bin = S.recycle.length ? IC.bin1 : IC.bin0;
    return k('icons', 'dicons',
      k('recycle', 'di' + (S.sel === 'recycle' ? ' sel' : ''), bin + '<span>Recycle Bin</span>') +
      k('thispc', 'di' + (S.sel === 'thispc' ? ' sel' : ''), IC.pc + '<span>This PC</span>') +
      k('dicon_anatomy', 'di' + (S.sel === 'dicon_anatomy' ? ' sel' : ''), IC.folder + '<span>Anatomy</span>'));
  }
  function startMenu() {
    if (!S.start) return '';
    let body;
    if (S.q) {
      const hits = ALLAPPS.filter(a => a[1].toLowerCase().includes(S.q.toLowerCase().trim()) || (S.q.trim().length > 2 && a[1].toLowerCase().startsWith(S.q.toLowerCase().trim().slice(0, 3))));
      body = `<div class="sh">Best match</div>` + (hits.length ? hits.map((a, i) => k('res_' + a[0], 'rs' + (i ? '' : ' best'), `<span class="ri">${a[2]}</span><span><b>${a[1]}</b><em>${a[0] === 'cp' ? 'Control Panel' : 'App'}</em></span>`)).join('') : '<div class="none">No results</div>');
    } else if (S.all) {
      body = `<div class="sh">All apps ${k('back', 'lnk', '‹ Back')}</div><div class="alist">${ALLAPPS.map(a => k('a_' + a[0], 'ar', `<span class="ri">${a[2]}</span><b>${a[1]}</b>`)).join('')}</div>`;
    } else {
      body = `<div class="sh">Pinned ${k('allapps', 'lnk', 'All apps ›')}</div>
        ${k('pinned', 'pgrid', APPS.map(a => k('p_' + a[0], 'pa', a[2] + `<span>${a[1]}</span>`)).join(''))}
        <div class="sh">Recommended</div>
        ${k('recent', 'rgrid', `<div class="rr">${IC.docx}<span><b>Notes.docx</b><em>Recently added</em></span></div><div class="rr">${IC.pdf}<span><b>Lecture 1.pdf</b><em>5m ago</em></span></div><div class="rr">${IC.docx}<span><b>Heart notes.docx</b><em>1h ago</em></span></div><div class="rr">${IC.pdf}<span><b>Syllabus.pdf</b><em>Yesterday</em></span></div>`)}`;
    }
    const pw = S.power ? `<div class="pmenu">${k('sleep', 'pm', 'Sleep')}${k('shutdown', 'pm', 'Shut down')}${k('restart', 'pm', 'Restart')}</div>` : '';
    return k('smenu', 'sm', `${k('ssearch', 'ssb', IC.search + `<span class="${S.q ? 'tx' : 'ph'}">${S.q || 'Search for apps, settings, and documents'}${S.focus === 'ssearch' ? '<i class="caret"></i>' : ''}</span>`)}${body}
      <div class="sf"><span class="usr">${IC.user}<b>Mazin</b></span>${pw}${k('power', 'pwb' + (S.power ? ' act' : ''), IC.pwr)}</div>`);
  }
  function tile(it) {
    const key = slug(it.n), editing = S.edit === it.n;
    const lab = editing ? `<span class="edit">${S.editText}<i class="caret"></i></span>` : `<span>${it.n}</span>`;
    return k(key, 'ti' + (S.sel === key ? ' sel' : ''), (it.t === 'folder' ? IC.folder : ICON_OF[it.t] || IC.txt) + lab);
  }
  function winChrome(w, title, icon, bodyHtml, st) {
    const top = w === S.wins[S.wins.length - 1];
    const pos = w.max ? 'left:0;top:0;width:1456px;height:775px' : `left:${w.x}px;top:${w.y}px;width:${w.w}px;height:${w.h}px`;
    return `<div class="win${w.max ? ' max' : ''}${top ? ' top' : ''}${w.min ? ' mini' : ''}" style="${pos}">
      <div class="wt"><span class="wti">${icon}<b>${title}</b></span><span class="wbs">${top ? k('win_min', 'wb', '—') + k('win_max', 'wb', w.max ? '❐' : '☐') + k('win_close', 'wb x', '✕') : '<i class="wb">—</i><i class="wb">☐</i><i class="wb x">✕</i>'}</span></div>${bodyHtml}</div>`;
  }
  function winExp(w) {
    const crumbs = ['This PC'].concat(w.path.split('/')).join(' <i>›</i> ');
    const its = S.fs[w.path] || [];
    const nav = (key, ic, n, p) => k(key, 'ni' + (w.path.split('/')[0] === p ? ' act' : ''), `${ic}<span>${n}</span>`);
    const small = (c) => `<svg viewBox="0 0 24 24" width="18" height="18">${c}</svg>`;
    return winChrome(w, w.path.split('/').pop(), `<span class="tinyic">${IC.folder}</span>`, `
      <div class="ex"><div class="exb">${k('addr', 'addr', `<span>‹ › ↑</span><em>${crumbs}</em>`)}${k('search', 'esr', 'Search ' + w.path.split('/').pop())}</div>
      ${k('cmdbar', 'cmd', `${k('btn_new', 'cb nw', '＋ New ▾')}${k('btn_cut', 'cb', '✂')}${k('btn_copy', 'cb', '⧉')}${k('btn_paste', 'cb', '📋')}${k('btn_rename', 'cb', 'Ⓐ')}${k('btn_share', 'cb', '⇪')}${k('btn_delete', 'cb', '🗑')}<span class="sp"></span>${k('btn_sort', 'cb', '⇅ Sort ▾')}${k('btn_view', 'cb', '▦ View ▾')}`)}
      <div class="exm">${k('navpane', 'nav', nav('nav_home', '🏠', 'Home', '') + nav('nav_desktop', IC.folder, 'Desktop', 'Desktop') + nav('nav_dl', IC.folder, 'Downloads', 'Downloads') + nav('nav_docs', IC.folder, 'Documents', 'Documents') + nav('nav_pics', IC.folder, 'Pictures', 'Pictures'))}
      ${k('content', 'ct', its.map(tile).join('') || '<div class="empty">This folder is empty.</div>')}</div>
      ${k('status', 'stt', `${its.length} item${its.length === 1 ? '' : 's'}`)}</div>`);
  }
  function winRB(w) {
    return winChrome(w, 'Recycle Bin', `<span class="tinyic">${IC.bin1}</span>`, `<div class="ex"><div class="exb">${k('addr', 'addr', '<span>‹ › ↑</span><em>Recycle Bin</em>')}</div>
      <div class="cmd">${k('rb_empty', 'cb nw', '🗑 Empty Recycle Bin')}</div>
      <div class="exm">${k('content', 'ct wide', S.recycle.map(it => k('rb_item', 'ti', (ICON_OF[it.t] || IC.txt) + `<span>${it.n}</span>`)).join('') || '<div class="empty">Recycle Bin is empty</div>')}</div>
      ${k('status', 'stt', `${S.recycle.length} item${S.recycle.length === 1 ? '' : 's'}`)}</div>`);
  }
  const CPCATS = [['cp_sys', 'System and Security', '#1f7a4d', '🛡', 'Review your computer\'s status · Back up your files'], ['cp_user', 'User Accounts', '#6b5bb5', '👤', 'Change account type'],
    ['cp_net', 'Network and Internet', '#2b78c9', '🌐', 'View network status and tasks'], ['cp_app', 'Appearance and Personalization', '#c0577d', '🖌', 'Change the theme · Adjust screen resolution'],
    ['cp_hw', 'Hardware and Sound', '#5b6b7c', '🔊', 'View devices and printers · Adjust system volume'], ['cp_clock', 'Clock and Region', '#2e8b8b', '🕒', 'Change date, time or number formats'],
    ['cp_prog', 'Programs', '#b9772a', '▦', 'Uninstall a program'], ['cp_ease', 'Ease of Access', '#2a6df4', '♿', 'Let Windows suggest settings']];
  const CPPAGE = { cp_sys: ['System and Security', [['cplink_update', 'Windows Update'], ['cplink_firewall', 'Windows Defender Firewall'], ['cplink_power', 'Power Options'], ['cplink_acc', 'Security and Maintenance']]],
    cp_net: ['Network and Internet', [['cplink_net', 'Network and Sharing Center'], ['cplink_net', 'Internet Options'], ['cplink_net', 'View network status and tasks']]],
    cp_hw: ['Hardware and Sound', [['cplink_devices', 'Devices and Printers'], ['cplink_sound', 'Sound'], ['cplink_power', 'Power Options']]],
    cp_app: ['Appearance and Personalization', [['cplink_pers', 'Personalization'], ['cplink_display', 'Display'], ['cplink_taskbar', 'Taskbar and Navigation']]],
    cp_user: ['User Accounts', [['cplink_acc', 'Change account type'], ['cplink_acc', 'Add or remove user accounts']]] };
  function winCP(w) {
    let body;
    if (w.page && CPPAGE[w.page]) { const [t, links] = CPPAGE[w.page]; body = `<h2>${t}</h2><div class="cpl">${links.map(l => k(l[0], 'lk', l[1])).join('')}</div>`; }
    else body = `<h2>Adjust your computer's settings</h2><div class="cpg">${CPCATS.map(c => k(c[0], 'cpc', `<span class="cpi">${IC.cpcat(c[2], c[3])}</span><span><b>${c[1]}</b><em>${c[3] && c[4]}</em></span>`)).join('')}</div>`;
    return winChrome(w, 'Control Panel', `<span class="tinyic">${IC.cpcat('#2b78c9', '⚙')}</span>`, `<div class="ex"><div class="exb">${k('addr', 'addr', `<span>${k('cp_back', 'bk', '‹')} › ↑</span><em>Control Panel${w.page ? ' <i>›</i> ' + CPPAGE[w.page][0] : ''}</em>`)}${k('search', 'esr', 'Search Control Panel')}</div><div class="cpb" data-k="cp_title">${body}</div></div>`);
  }
  function winSet(w) {
    const nav = (key, n, p) => k(key, 'sni' + (w.page === p ? ' act' : ''), n);
    let main = '';
    const p = w.page;
    if (p === 'personal') main = `<h1>Personalization</h1><div class="prev" style="background:${BGS[S.bg]}"><i></i></div><div class="sub">Select a theme to apply</div><div class="themes">${[0, 1, 2, 3].map(i => k('bg_' + i, 'th' + (S.bg === i ? ' on' : ''), '', `background:${BGS[i]}`)).join('')}</div>
      ${k('row_bg', 'srow', '<b>Background</b><em>Background image, color, slideshow</em>')}${k('row_colors', 'srow', '<b>Colors</b><em>Accent color, transparency effects, color theme</em>')}${k('row_themes', 'srow', '<b>Themes</b><em>Install, create, manage</em>')}`;
    else if (p === 'display') main = `<h1>System <i>›</i> Display</h1><div class="srow"><b>Scale</b><em>125% (Recommended)</em></div>${k('res_dd', 'srow dd', `<b>Display resolution</b><em>${RES[S.res]} ▾</em>`)}${S.resDD ? `<div class="ddl">${RES.map((r, i) => k('resopt_' + i, 'ddi' + (S.res === i ? ' on' : ''), r)).join('')}</div>` : ''}<div class="srow"><b>Display orientation</b><em>Landscape</em></div>`;
    else if (p === 'accounts') main = `<h1>Accounts <i>›</i> Other users</h1><div class="srow"><b>Add other user</b>${k('acc_add', 'sbtn', 'Add account')}</div>
      <div class="srow"><span class="ri sm">${IC.user}</span><b>Sara</b>${k('acc_type', 'dd2', S.accType + ' ▾')}</div>${S.accDD ? `<div class="ddl r">${k('acc_opt_admin', 'ddi', 'Administrator')}${k('acc_opt_std', 'ddi', 'Standard user')}</div>` : ''}`;
    else if (p === 'update') main = `<h1>Windows Update</h1><div class="srow big"><b>${S.upd === 'ok' ? 'You\'re up to date' : S.upd === 'checking' ? 'Checking for updates…' : 'Updates available'}</b><em>${S.upd === 'ok' ? 'Last checked: today, 10:31 AM' : 'Install the latest fixes and improvements'}</em>${k('upd_check', 'sbtn', 'Check for updates')}</div>`;
    else if (p === 'privacy') main = `<h1>Windows Security <i>›</i> Virus &amp; threat protection</h1><div class="shield">${IC.shield}<span><b>${S.scan === 'ok' ? 'No current threats.' : S.scan === 'run' ? 'Scanning…' : 'Protection is on'}</b><em>${S.scan === 'ok' ? 'Last scan: just now (quick scan)' : 'Run an antivirus scan to look for harmful software'}</em></span></div>${k('sec_quick', 'sbtn big', 'Quick scan')}`;
    else if (p === 'network') main = `<h1>Network &amp; internet</h1><div class="srow"><span class="ri sm">${IC.wifi.replace(/#fff/g, '#4cc2ff')}</span><b>Wi-Fi</b><em>Connected, secured</em></div>${k('net_fix', 'srow dd', '<b>Network troubleshooter</b><em>' + (S.netfix === 'ok' ? 'No problems found ✓' : S.netfix === 'run' ? 'Detecting problems…' : 'Run') + '</em>')}`;
    else main = `<h1>System</h1><div class="srow big"><b>Mazin\'s laptop</b><em>Windows 11</em></div>${k('row_display', 'srow', '<b>Display</b><em>Monitors, brightness, scale, resolution</em>')}<div class="srow"><b>Sound</b><em>Volume levels, output</em></div><div class="srow"><b>Power</b><em>Sleep, battery usage</em></div>`;
    return winChrome(w, 'Settings', `<span class="tinyic">${IC.set}</span>`, `<div class="set"><div class="sn"><div class="sus">${IC.user}<span><b>Mazin</b><em>Local account</em></span></div>
      ${nav('sn_system', 'System', 'system')}${nav('sn_network', 'Network &amp; internet', 'network')}${nav('sn_personal', 'Personalization', 'personal')}${nav('sn_accounts', 'Accounts', 'accounts')}${nav('sn_privacy', 'Privacy &amp; security', 'privacy')}${nav('sn_update', 'Windows Update', 'update')}</div>
      <div class="sm2" data-k="set_main">${main}</div></div>`);
  }
  function winEdge(w) {
    const url = S.url;
    const page = /support/.test(url) ? `<div class="sup"><div class="sh1">Microsoft <b>Support</b></div><div class="sbx">Search Microsoft Support</div><div class="stl"><span>Windows</span><span>Microsoft 365</span><span>Office</span><span>Edge</span></div><h3>Learn Windows: tutorials and courses</h3></div>` : `<div class="ntp"><div class="bing">Search the web</div></div>`;
    return winChrome(w, 'Microsoft Edge', `<span class="tinyic">${IC.edge}</span>`, `<div class="edg"><div class="etabs"><span class="etab">${/support/.test(url) ? 'Microsoft Support' : 'New tab'}</span></div>
      <div class="ebar">${k('edge_addr', 'eaddr' + (S.focus === 'edge' ? ' f' : ''), (url || 'Search or enter web address') + (S.focus === 'edge' ? '<i class="caret"></i>' : ''))}${k('edge_menu', 'em', '⋯')}</div>
      ${S.edgeMenu ? `<div class="emenu">${k('edge_clear', 'ddi', 'Delete browsing data')}<div class="ddi">Settings</div><div class="ddi">New window</div></div>` : ''}
      ${k('edge_page', 'epage', page)}</div>`);
  }
  function winWord(w) {
    return winChrome(w, 'Word', `<span class="tinyic">${IC.word}</span>`, `<div class="wd"><h2>Good morning</h2><div class="wtiles">${k('word_blank', 'wtile', '<i>＋</i><span>Blank document</span>')}<div class="wtile"><i>▤</i><span>Take a tour</span></div><div class="wtile"><i>✉</i><span>Letter</span></div></div><p>Word is a word-processing program — it is part of Microsoft Office, not part of Windows itself.</p></div>`);
  }
  function wins() {
    return S.wins.map(w => ({ exp: winExp, rb: winRB, cp: winCP, set: winSet, edge: winEdge, word: winWord }[w.t](w))).join('');
  }
  function ctxMenu() {
    const c = S.ctx; if (!c) return '';
    const row = (key, t, extra) => k(key, 'cr' + (extra || ''), t);
    let rows = '';
    if (c.type === 'desk') rows = row('ctx_view', 'View <i>›</i>') + row('ctx_sort', 'Sort by <i>›</i>') + row('ctx_refresh', 'Refresh') + '<hr>' + row('ctx_new', 'New <i>›</i>', c.sub ? ' on' : '') + '<hr>' + row('ctx_display', 'Display settings') + row('ctx_personalize', 'Personalize');
    else if (c.type === 'blank') rows = row('ctx_view', 'View <i>›</i>') + row('ctx_sort', 'Sort by <i>›</i>') + row('ctx_refresh', 'Refresh') + '<hr>' + row('ctx_new', 'New <i>›</i>', c.sub ? ' on' : '');
    else if (c.type === 'item') rows = row('ctx_open', 'Open') + '<hr>' + row('btn_cut', 'Cut') + row('btn_copy', 'Copy') + row('ctx_rename', 'Rename') + row('ctx_delete', 'Delete') + '<hr><div class="cr">Properties</div>';
    else if (c.type === 'bin') rows = row('ctx_open', 'Open') + row('ctx_empty', 'Empty Recycle Bin') + '<div class="cr">Properties</div>';
    else if (c.type === 'tb') rows = '<div class="cr">Pin to taskbar</div>' + row('ctx_closewin', 'Close window');
    else if (c.type === 'newmenu') rows = row('ctx_folder', IC.folder.replace('<svg', '<svg class="mi"') + 'Folder') + '<div class="cr">Shortcut</div>' + row('ctx_text', IC.txt.replace('<svg', '<svg class="mi"') + 'Text Document');
    const sub = c.sub && (c.type === 'desk' || c.type === 'blank') ? `<div class="ctx subm" style="left:${c.x + 214}px;top:${c.y + (c.type === 'desk' ? 118 : 118)}px">${row('ctx_folder', IC.folder.replace('<svg', '<svg class="mi"') + 'Folder')}<div class="cr">Shortcut</div>${row('ctx_text', IC.txt.replace('<svg', '<svg class="mi"') + 'Text Document')}</div>` : '';
    return `<div class="ctx" data-k="ctx" style="left:${c.x}px;top:${c.y}px">${rows}</div>${sub}`;
  }
  function flyouts() {
    let h = '';
    if (S.cal) h += `<div class="fly cal" data-k="cal"><div class="ct1">Friday, December 4</div><div class="cgrid">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => `<b>${d}</b>`).join('')}${Array.from({ length: 35 }, (_, i) => { const n = i - 1; return `<span class="${n === 4 ? 'today' : ''}">${n < 1 ? 28 + i : n > 31 ? n - 31 : n}</span>`; }).join('')}</div></div>`;
    if (S.qs) h += `<div class="fly qs" data-k="qs"><div class="qg">${k('qs_wifi', 'qt on', '<b>Wi-Fi</b><em>Connected</em>')}<div class="qt"><b>Bluetooth</b><em>Off</em></div><div class="qt"><b>Airplane mode</b><em>Off</em></div><div class="qt"><b>Battery saver</b><em>Off</em></div></div><div class="sl"><span>🔊</span><i></i></div><div class="sl"><span>☀</span><i></i></div></div>`;
    if (S.widgets) h += `<div class="fly wg" data-k="widgets">${k('wg_weather', 'wc', '<b>Erbil</b><span class="wt1">54°F</span><em>Partly cloudy · Hi 61° Lo 45°</em>')}<div class="wc"><b>Calendar</b><span class="wt1">Fri 4</span><em>No events today</em></div><div class="wc"><b>Clock</b><span class="wt1">10:30</span><em>AM</em></div></div>`;
    return h;
  }
  function dialog() {
    if (S.dlg !== 'clear') return '';
    const cb = (key, on, t) => k(key, 'cbx', `<i class="${on ? 'on' : ''}">${on ? '✓' : ''}</i><span>${t}</span>`);
    return `<div class="dim"></div><div class="dlgx"><h3>Delete browsing data</h3><div class="dd2 w">Time range: All time ▾</div>
      <div class="cbx"><i class="on">✓</i><span>Browsing history</span></div>${cb('dlg_cookies', S.dlgCookies, 'Cookies and other site data')}${cb('dlg_cache', S.dlgCache, 'Cached images and files')}
      <div class="dbt">${k('dlg_delete', 'sbtn', 'Delete now')}${k('dlg_cancel', 'sbtn gr', 'Cancel')}</div></div>`;
  }
  function render() {
    if (!root) return;
    const full = S.mode;
    root.innerHTML = `<div class="wall" data-k="desk" style="background:${BGS[S.bg]}"></div>${deskIcons()}${wins()}${flyouts()}${dialog()}${startMenu()}${taskbar()}${ctxMenu()}${S.toast ? `<div class="toast">${S.toast}</div>` : ''}
      ${full ? `<div class="scr ${full}"><div class="spin"></div><b>${full === 'restart' ? 'Restarting' : full === 'shutdown' ? 'Shutting down' : 'Sleeping'}…</b></div>` : ''}`;
  }

  /* ---------- actions ---------- */
  const closeFly = () => { S.cal = false; S.qs = false; S.widgets = false; };
  const closeAll = () => { S.start = false; S.all = false; S.power = false; S.q = ''; S.focus = null; S.ctx = null; closeFly(); S.edgeMenu = false; };
  const open = (t, o) => {
    const ex = S.wins.find(w => w.t === t);
    if (ex) { S.wins = S.wins.filter(w => w !== ex); ex.min = false; Object.assign(ex, o || {}); S.wins.push(ex); return ex; }
    const w = Object.assign({ t, x: 240 + S.wins.length * 24, y: 64 + S.wins.length * 20, w: 980, h: 620, max: false, min: false, path: 'Documents', page: null }, o || {}); S.wins.push(w); return w;
  };
  const top = () => S.wins[S.wins.length - 1];
  const commit = () => {
    if (S.edit == null) return; const list = items(), it = list.find(i => i.n === S.edit); const nm = (S.editText || '').trim() || S.edit;
    if (it) { it.n = nm; it.editing = false; S.sel = slug(nm); } S.edit = null; S.editText = ''; S.focus = null;
  };
  function newItem(t) {
    const list = items(); const n = t === 'folder' ? 'New folder' : 'New Text Document.txt'; list.push({ n, t }); S.edit = n; S.editText = n; S.focus = 'edit'; S.sel = slug(n);
  }
  const selItem = () => items().find(i => slug(i.n) === S.sel);
  function click(key) {
    if (/^it_/.test(key)) { closeAll(); commit(); S.sel = key; return; }
    switch (key) {
      case 'startbtn': { const o = !S.start; closeAll(); S.start = o; return; }
      case 'tsearch': closeAll(); S.start = true; S.focus = 'ssearch'; return;
      case 'ssearch': S.focus = 'ssearch'; return;
      case 'allapps': S.all = true; return; case 'back': S.all = false; return;
      case 'power': S.power = !S.power; return;
      case 'restart': case 'shutdown': case 'sleep': S.mode = key; S.power = false; return;
      case 'p_exp': case 'a_exp': case 'res_exp': case 'app_exp': { const wasTop = top() && top().t === 'exp' && !top().min; closeAll(); if (key === 'app_exp' && wasTop) top().min = true; else open('exp', { path: 'Documents' }); return; }
      case 'p_edge': case 'a_edge': case 'res_edge': case 'app_edge': closeAll(); open('edge'); return;
      case 'p_word': case 'a_word': case 'res_word': case 'app_word': closeAll(); open('word', { w: 760, h: 520 }); return;
      case 'p_set': case 'a_set': case 'res_set': closeAll(); open('set', { page: 'system', w: 1040, h: 640 }); return;
      case 'a_cp': case 'res_cp': closeAll(); open('cp', { page: null }); return;
      case 'a_sec': case 'res_sec': closeAll(); open('set', { page: 'privacy', w: 1040, h: 640 }); return;
      case 'p_excel': case 'a_excel': case 'res_excel': case 'p_ppt': case 'a_ppt': case 'res_ppt': case 'p_outlook': case 'a_outlook': case 'res_outlook': case 'res_paint': case 'a_paint': closeAll(); return;
      case 'clock': { const o = !S.cal; closeAll(); S.cal = o; return; }
      case 'wifi': { const o = !S.qs; closeAll(); S.qs = o; return; }
      case 'twidgets': { const o = !S.widgets; closeAll(); S.widgets = o; return; }
      case 'win_min': top().min = true; return;
      case 'win_max': top().max = !top().max; return;
      case 'win_close': S.wins.pop(); return;
      case 'nav_docs': top().path = 'Documents'; S.sel = null; return; case 'nav_desktop': top().path = 'Desktop'; S.sel = null; return;
      case 'nav_dl': top().path = 'Downloads'; S.sel = null; return; case 'nav_pics': top().path = 'Pictures'; S.sel = null; return; case 'nav_home': top().path = 'Documents'; return;
      case 'btn_new': { const b = box(key); S.ctx = { type: 'newmenu', x: b.x * DW, y: (b.y + b.h) * DH }; return; }
      case 'btn_rename': case 'ctx_rename': { const it = selItem(); S.ctx = null; if (it) { S.edit = it.n; S.editText = it.n; S.focus = 'edit'; } return; }
      case 'btn_delete': case 'ctx_delete': { const it = selItem(); S.ctx = null; if (it) { const l = items(); l.splice(l.indexOf(it), 1); S.recycle.push(it); S.sel = null; } return; }
      case 'ctx_folder': S.ctx = null; newItem('folder'); return; case 'ctx_text': S.ctx = null; newItem('txt'); return;
      case 'ctx_new': S.ctx.sub = true; return;
      case 'ctx_open': { const c = S.ctx; S.ctx = null; if (c && c.target === 'recycle') open('rb'); else { const it = selItem(); if (it && it.t === 'folder') top().path += '/' + it.n; } return; }
      case 'ctx_personalize': closeAll(); open('set', { page: 'personal', w: 1040, h: 640 }); return;
      case 'ctx_display': closeAll(); open('set', { page: 'display', w: 1040, h: 640 }); return;
      case 'ctx_refresh': S.ctx = null; return;
      case 'ctx_empty': case 'rb_empty': S.ctx = null; S.recycle = []; return;
      case 'ctx_closewin': S.ctx = null; S.wins.pop(); return;
      case 'cp_sys': case 'cp_net': case 'cp_hw': case 'cp_app': case 'cp_user': top().page = key; return;
      case 'cp_prog': case 'cp_clock': case 'cp_ease': return;
      case 'cp_back': top().page = null; return;
      case 'cplink_pers': top().t = 'set'; top().page = 'personal'; top().w = 1040; top().h = 640; return;
      case 'cplink_display': top().t = 'set'; top().page = 'display'; top().w = 1040; top().h = 640; return;
      case 'cplink_acc': top().t = 'set'; top().page = 'accounts'; top().w = 1040; top().h = 640; return;
      case 'cplink_update': top().t = 'set'; top().page = 'update'; top().w = 1040; top().h = 640; return;
      case 'cplink_net': top().t = 'set'; top().page = 'network'; top().w = 1040; top().h = 640; return;
      case 'sn_system': top().page = 'system'; return; case 'sn_personal': top().page = 'personal'; return; case 'sn_accounts': top().page = 'accounts'; return;
      case 'sn_update': top().page = 'update'; return; case 'sn_network': top().page = 'network'; return; case 'sn_privacy': top().page = 'privacy'; return;
      case 'row_display': top().page = 'display'; return;
      case 'res_dd': S.resDD = !S.resDD; return; case 'resopt_0': case 'resopt_1': case 'resopt_2': S.res = +key.slice(-1); S.resDD = false; return;
      case 'bg_0': case 'bg_1': case 'bg_2': case 'bg_3': S.bg = +key.slice(-1); return;
      case 'acc_type': S.accDD = !S.accDD; return; case 'acc_opt_admin': S.accType = 'Administrator'; S.accDD = false; return; case 'acc_opt_std': S.accType = 'Standard user'; S.accDD = false; return;
      case 'upd_check': S.upd = 'checking'; setTimeout(() => { if (S) { S.upd = 'ok'; render(); } }, 700 * (window.__simK || 1)); return;
      case 'sec_quick': S.scan = 'run'; setTimeout(() => { if (S) { S.scan = 'ok'; render(); } }, 900 * (window.__simK || 1)); return;
      case 'net_fix': S.netfix = 'run'; setTimeout(() => { if (S) { S.netfix = 'ok'; render(); } }, 800 * (window.__simK || 1)); return;
      case 'edge_addr': S.focus = 'edge'; S.url = ''; return;
      case 'edge_menu': S.edgeMenu = !S.edgeMenu; return;
      case 'edge_clear': S.edgeMenu = false; S.dlg = 'clear'; return;
      case 'dlg_cookies': S.dlgCookies = !S.dlgCookies; return; case 'dlg_cache': S.dlgCache = !S.dlgCache; return;
      case 'dlg_delete': case 'dlg_cancel': S.dlg = null; if (key === 'dlg_delete') S.toast = 'Cookies and cached files cleared'; return;
      case 'desk': closeAll(); commit(); S.sel = null; return;
      case 'content': commit(); S.sel = null; S.ctx = null; return;
      case 'recycle': case 'thispc': case 'dicon_anatomy': closeAll(); S.sel = key; return;
    }
  }
  function dbl(key) {
    closeAll();
    if (key === 'recycle') { open('rb'); return; }
    if (key === 'thispc') { open('exp', { path: 'Documents' }); return; }
    if (key === 'dicon_anatomy') { open('exp', { path: 'Documents/Anatomy' }); return; }
    if (/^it_/.test(key)) { const it = items().find(i => slug(i.n) === key); if (it && it.t === 'folder') { top().path += '/' + it.n; S.sel = null; } else if (it) { open('word', { w: 760, h: 520 }); } return; }
    click(key);
  }
  function right(key) {
    const b = box(key), cx = (b.x + b.w * 0.5) * DW, cy = (b.y + b.h * 0.5) * DH;
    closeAll();
    if (key === 'desk') S.ctx = { type: 'desk', x: Math.min(cx, DW - 330), y: Math.min(cy, 520) };
    else if (key === 'content') S.ctx = { type: 'blank', x: cx, y: cy };
    else if (key === 'recycle') { S.sel = key; S.ctx = { type: 'bin', x: cx, y: cy, target: 'recycle' }; }
    else if (/^it_/.test(key)) { S.sel = key; S.ctx = { type: 'item', x: cx, y: cy }; }
    else if (/^app_/.test(key)) S.ctx = { type: 'tb', x: cx, y: cy - 90 };
  }
  async function drag(a, b2) { /* the mouse animation is done by the engine; here we apply the result */
    const it = items().find(i => slug(i.n) === a), tg = items().find(i => slug(i.n) === b2);
    if (it && tg && tg.t === 'folder') { const l = items(); l.splice(l.indexOf(it), 1); const p = top().path + '/' + tg.n; (S.fs[p] = S.fs[p] || []).push(it); S.sel = b2; }
    else if (a === 'it_notes' && (b2 === 'recycle')) { const l = items(); l.splice(l.indexOf(it), 1); S.recycle.push(it); }
  }
  /* ---------- geometry ---------- */
  function box(key) {
    if (!root) return { x: .4, y: .4, w: .1, h: .1 };
    const el = root.querySelector(`[data-k="${key}"]`); if (!el) throw new Error(`sim key "${key}" not on screen`);
    const c = root.getBoundingClientRect(), r = el.getBoundingClientRect();
    return { x: (r.left - c.left) / c.width, y: (r.top - c.top) / c.height, w: r.width / c.width, h: r.height / c.height };
  }
  const Sim = {
    FRAMES: { sim: 'sim' },
    mount(stage) { if (!root || root.parentNode !== stage) { root = document.createElement('div'); root.className = 'wsim'; stage.appendChild(root); } root.style.display = 'block'; S = fresh(); render(); },
    show() { if (root) root.style.display = 'block'; }, hide() { if (root) root.style.display = 'none'; },
    reset() { S = fresh(); render(); },
    has() { return !!root && root.style.display !== 'none'; },
    box, KEYS,
    check(cmd) {
      const [v, ...r] = cmd.trim().split(/\s+/); if (!VERBS.has(v)) return 'bad verb ' + v;
      if (['click', 'dbl', 'right', 'hover', 'point'].includes(v) && !keyOk(r[0])) return 'bad key ' + r[0];
      if (v === 'drag' && !(keyOk(r[0]) && keyOk(r[1]))) return 'bad drag ' + r.join(' ');
      return null;
    },
    act(kind, a, b) {
      if (kind === 'click') click(a); else if (kind === 'dbl') dbl(a); else if (kind === 'right') right(a);
      else if (kind === 'hover') { if (a === 'ctx_new' && S.ctx) S.ctx.sub = true; }
      else if (kind === 'drag') drag(a, b);
      else if (kind === 'key') { if (/^enter$/i.test(a)) { if (S.focus === 'edge') { S.focus = null; } else commit(); if (S.focus === 'ssearch') { /* stay */ } } if (/^delete$/i.test(a)) click('ctx_delete'); }
      render();
    },
    setText(t) { if (S.focus === 'ssearch') S.q = t; else if (S.focus === 'edit') S.editText = t; else if (S.focus === 'edge') S.url = t; render(); },
    toastOff() { S.toast = ''; render(); },
    state: () => S
  };
  window.FRAMES = window.FRAMES || {}; window.FRAMES.sim = 'sim';
  window.WinSim = Sim;
})();
