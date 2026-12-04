/* Lecture 02: every demo runs on the Windows 11 replica (js/winsim.js). The mouse moves, clicks, right-clicks, drags and types.
   A wrong option shows what that option would really do, labelled "Not this". */
(function () {
  window.FRAMES = window.FRAMES || {}; window.FRAMES.sim = 'sim';
  const L = window.LECS && window.LECS['02']; if (!L) return;
  const R = ['@sim', '$reset'];
  const CPOPEN = '$click startbtn > $click ssearch > $type Control Panel > $click res_cp';
  const SET = '$click startbtn > $click p_set';
  const NEWF = (name) => `$right content > $hover ctx_new > $click ctx_folder > $type ${name} > $key Enter`;
  const E = { // explicit scripts for the right answers (steps after the reset)
    n01: '$point desk > $point taskbar > $click startbtn',
    n02: '$point icons > $click startbtn > $click app_exp',
    n03: '$point icons > $click startbtn > $click startbtn > $point taskbar',
    n04: '$point desk > $point icons',
    n05: '$point icons > $dbl dicon_anatomy',
    n06: '$dbl recycle',
    n07: '$point taskbar',
    n08: '$point tapps > $point tsearch > $point tray',
    n09: '$click tsearch > $type Settings',
    n10: '$click app_edge > $click app_exp > $right app_edge',
    n11: '$point clock > $click clock',
    n12: '$click startbtn > $point pinned',
    n13: '$click startbtn > $click ssearch > $type Control Panel',
    n14: '$click startbtn > $point pinned',
    n15: '$click startbtn > $click allapps',
    n16: '$click startbtn > $click power > $point restart',
    n17: '$click app_exp > $point navpane > $point content',
    n18: '$click app_exp > $point addr > $point content',
    n19: '$click app_exp > ' + NEWF('Biochemistry'),
    n20: '$click app_exp > $right it_physiology > $click ctx_rename > $type Physiology notes > $key Enter',
    n21: '$click app_exp > $drag it_notes it_anatomy > $dbl it_anatomy',
    n22: '$click app_exp > $right it_notes > $click ctx_delete > $click win_min > $dbl recycle',
    n23: '$click app_exp > $point navpane > $point content',
    n24: '$click app_exp > ' + NEWF('Biochemistry') + ' > $dbl it_biochemistry > ' + NEWF('Lecture notes'),
    n25: CPOPEN,
    n26: CPOPEN + ' > $click cp_sys',
    n27: CPOPEN + ' > $click cp_net',
    n28: CPOPEN + ' > $click cp_app',
    n29: '$right desk > $click ctx_personalize > $click bg_1 > $click bg_2',
    n30: CPOPEN + ' > $click cp_user > $click cplink_acc > $click acc_type > $click acc_opt_admin',
    n31: '$point desk > $point taskbar',
    n32: '$click startbtn > $click power > $click restart',
    n33: '$point icons > $click startbtn > $click startbtn > $point taskbar > $click app_exp > $click win_close > ' + CPOPEN,
    n34: '$point desk > $dbl dicon_anatomy',
    n35: '$click startbtn > $point pinned > $click allapps',
    n36: '$point taskbar > $point tapps',
    n37: '$point icons > $point recycle > $point dicon_anatomy',
    n38: '$dbl dicon_anatomy',
    n39: '$click app_exp > $right it_lecture1 > $click ctx_delete > $click win_min > $dbl recycle',
    n40: '$click startbtn > $point ssearch > $point pinned > $point recent > $click allapps',
    n41: '$point taskbar',
    n42: '$point clock > $click tsearch > $type Word',
    n43: '$click app_exp > $point navpane',
    n44: '$click app_exp > $right content > $hover ctx_new > $click ctx_folder',
    n45: '$click app_exp > $right content > $hover ctx_new',
    n46: '$click app_exp > $right it_anatomy > $click ctx_rename',
    n47: '$click app_exp > $right it_physiology > $click ctx_rename > $type Physiology 2025 > $key Enter',
    n48: '$click app_exp > ' + NEWF('Anatomy notes') + ' > ' + NEWF('Physiology notes') + ' > ' + NEWF('Biochemistry notes'),
    n49: CPOPEN + ' > $click cp_hw',
    n50: CPOPEN + ' > $point cp_sys > $point cp_net > $point cp_hw > $point cp_app',
    n51: CPOPEN + ' > $click cp_app > $click cplink_pers > $click bg_1',
    n52: CPOPEN + ' > $click cp_net',
    n53: CPOPEN + ' > $click cp_sys',
    n54: '$right desk > $click ctx_personalize > $click bg_3',
    n55: '$right desk > $click ctx_display > $click res_dd > $click resopt_1',
    n56: '$click twidgets > $point wg_weather',
    n57: CPOPEN + ' > $click cp_user > $click cplink_acc > $click acc_add > $click acc_type',
    n58: SET + ' > $click sn_accounts > $click acc_type',
    n59: SET + ' > $click sn_network > $click net_fix',
    n60: SET + ' > $click sn_network > $click net_fix',
    n61: '$click startbtn > $click power > $click restart',
    n62: SET + ' > $click sn_privacy > $click sec_quick',
    n63: '$click app_edge > $click edge_menu > $click edge_clear > $click dlg_cookies > $click dlg_cache > $click dlg_delete',
    n64: '$point desk > $point taskbar',
    n65: '$click app_exp > $click win_close > ' + CPOPEN,
    n66: '$click app_edge > $click edge_addr > $type support.microsoft.com > $key Enter',
    n67: '$click startbtn > $click power > $click restart',
    n68: '$click app_exp > $click win_close > ' + CPOPEN,
    n69: '$click startbtn > $point smenu > $click startbtn > $point taskbar'
  };
  // what a wrong option really leads to, by its wording
  const RES = [
    [/recycle bin/i, '$dbl recycle'],
    [/control panel/i, CPOPEN],
    [/restart|turn(s)? the computer off and on/i, '$click startbtn > $click power > $click restart'],
    [/shut down|power button|power off|sleep/i, '$click startbtn > $click power > $point shutdown'],
    [/clock|date/i, '$click clock'],
    [/resolution/i, '$right desk > $click ctx_display > $click res_dd'],
    [/widget|gadget|weather/i, '$click twidgets'],
    [/wallpaper|colou?rs?|theme|personali|look and feel|appearance/i, '$right desk > $click ctx_personalize'],
    [/wi-?fi|network|internet connection|internet settings|connections/i, '$click wifi'],
    [/user account|administrator|account type|accounts/i, SET + ' > $click sn_accounts'],
    [/update/i, SET + ' > $click sn_update'],
    [/antivirus|virus|harmful|malware|security/i, SET + ' > $click sn_privacy'],
    [/browser|cache|cookie|web browsing/i, '$click app_edge > $click edge_menu'],
    [/microsoft support|tutorial|course|resource/i, '$click app_edge'],
    [/double-click/i, '$click app_exp > $dbl it_notes'],
    [/print/i, '$click app_exp > $right it_notes'],
    [/start menu|press start|press the start|pinned|all apps|\bstart\b/i, '$click startbtn > $point pinned'],
    [/search/i, '$click tsearch'],
    [/rename|drag|move|folder|file explorer|files|subfolder|manage/i, '$click app_exp'],
    [/taskbar|bottom bar|bottom of the screen|running app/i, '$point taskbar'],
    [/word|excel|slide|email|outlook|office|ribbon|cell|chart|pivot|macro|header|footer|clipboard|powerpoint/i, '$click startbtn > $click allapps'],
    [/\bbottom\b/i, '$point taskbar'],
    [/desktop|icon/i, '$point desk > $point icons']
  ];
  const OV = {'n15:Only Microsoft apps': '$click startbtn > $click allapps'};
  const norm = (d) => Array.isArray(d) ? d.slice() : String(d).split(/\s>\s/).map(x => x.trim()).filter(Boolean);
  L.questions.forEach(q => q.opts.forEach(o => {
    let steps;
    if (o.ok) steps = E[q.id] || (RES.find(r => r[0].test(o.t)) || [0, '$point desk'])[1];
    else {
      const rs = String(o.res || '').replace(/^Not this\.?\s*/i, '');
      const r = (OV[q.id + ':' + o.t]) ? [0, OV[q.id + ':' + o.t]] : (RES.find(r => r[0].test(rs)) || RES.find(r => r[0].test(o.t)));
      steps = r ? r[1] : '$point desk';
    }
    const cap = o.ok ? o.res : 'Not this. ' + o.res;
    o.demo = R.concat(['=' + cap.replace(/\s>\s/g, ', ')], norm(steps));
  }));
})();
