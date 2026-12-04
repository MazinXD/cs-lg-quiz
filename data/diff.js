/* Difficulty levels for the ORIGINAL questions: 1 Easy, 2 Medium, 3 Hard, 4 Very hard.
   New questions already carry q.d. Anything without a level falls back to Medium. */
(function () {
  const r = (p, a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(p + String(i).padStart(2, '0')); return o; };
  const sp = (s) => s.split(/\s+/).filter(Boolean);
  const D = {
    '02': { 1: sp('n01 n02 n04 n05 n06 n07 n11 n12 n13 n15 n16 n17 n23 n25'), 3: sp('n18 n24 n29 n32'), 4: ['n31'] },
    '03': { 1: sp('w01 w02 w04 w05 w12 w16 w17 w18 w22 w24 w25 w30 w35 w36'), 3: ['w28', 'w31'], 4: ['w07'] },
    '04': { 1: [...r('x', 1, 6), ...sp('x13 x14 x15 x20 x21 x28 x30')], 3: sp('x12 x24 x31'), 4: ['x11'] },
    '05': { 1: [...r('p', 1, 5), ...sp('p17 p20 p25 p27 p30')], 3: sp('p21 p26 p29') },
    '06': { 1: sp('a01 a02 a03 a10 a16 a20 a22 a23 a25 a31'), 3: sp('a11 a19 a29 a30 a34'), 4: ['a17', 'a21'] },
    '07': { 1: sp('e01 e02 e03 e11 e13 e17 e21 e28 e30'), 3: ['e09', 'e10'], 4: ['e14', 'e16'] },
    '08': { 1: sp('b01 b04 b06 b08 b12 b14 b15 b16 b18 b21 b23 b26'), 3: ['b28'], 4: ['b27'] },
    '09': { 1: sp('m01 m02 m04 m05 m07 m10 m14 m15 m16 m30'), 3: ['m19', 'm25'], 4: ['m35'] }
  };
  Object.keys(D).forEach((lec) => {
    const L = window.LECS && window.LECS[lec]; if (!L) return;
    const map = {};
    [1, 3, 4].forEach((lv) => (D[lec][lv] || []).forEach((id) => { map[id] = lv; }));
    L.questions.forEach((q) => { if (!q.d) q.d = map[q.id] || 2; });
  });
})();
