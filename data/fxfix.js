/* exact-number examples so the drawn demo matches the question */
(function () {
  const S = FXH.sheet;
  const one = (f, res, cls, note) => ({ t: f.replace(/</g, '&lt;'), a: S([['Formula', 'Result'], [f.replace(/</g, '&lt;'), '|sel']]), b: S([['Formula', 'Result'], [f.replace(/</g, '&lt;'), res + '|' + (cls || 'g')]].concat(note ? [[note, '']] : [])) });
  const calc = (x, y, op, res) => ({ t: `=A1${op}B1`, a: S([[x, y, '|sel']]), b: S([[x, y, res + '|sel'], ['', '', `=A1${op}B1`]]) });
  const grade = (sc, g) => ({ t: 'Nested IF gives a letter grade', a: S([['Score', 'Grade'], [sc, '|sel']]), b: S([['Score', 'Grade'], [sc, g + '|' + (g === 'F' ? 'r' : 'g')]]) });
  const idx = (r, c) => {
    const rows = [['Name', 'Dept', 'Mark']].concat([2, 3, 4, 5, 6].map(n => ['A' + n, 'B' + n, 'C' + n]));
    const hit = (m) => rows.map((row, i) => row.map((v, j) => (i + 1 === r && j + 1 === c && m) ? v + '|g' : v));
    return { t: `=INDEX(A2:C6, ${r - 1}, ${c}) returns row ${r - 1}, column ${c} of A2:C6`, a: S(rows), b: S(hit(true)) };
  };
  FX.defs({
    f_and1: one('=AND(5>3, 2>1)', 'TRUE'), f_and0: one('=AND(5>3, 1>2)', 'FALSE', 'r'),
    f_or1: one('=OR(5<3, 2>1)', 'TRUE'), f_not0: one('=NOT(5>3)', 'FALSE', 'r'),
    f_logic: { t: 'Logical functions: IF, AND, OR, NOT', a: S([['Function', 'Meaning'], ['', '']]), b: S([['Function', 'Meaning'], ['IF|g', 'choose between two results'], ['AND|g', 'TRUE only if all are true'], ['OR|g', 'TRUE if at least one is true'], ['NOT|g', 'reverses TRUE / FALSE']]) },
    f_add57: calc('5', '7', '+', '12'), f_mul85: calc('8', '5', '*', '40'), f_sub94: calc('9', '4', '-', '5'), f_div63: calc('6', '3', '/', '2'),
    f_ops: { t: 'The four basic operators', a: S([['Add', 'Subtract', 'Multiply', 'Divide']]), b: S([['Add', 'Subtract', 'Multiply', 'Divide'], ['+|g', '-|g', '*|g', '/|g']]) },
    f_fill: { t: 'Fill color paints the cell background', a: S([['Mark'], ['85|sel']]), b: S([['Mark'], ['85|g']]) },
    f_rel50: { t: 'Copied down, the references move: =A1+B1 becomes =A2+B2', a: S([['5', '7', '=A1+B1|sel'], ['2', '3', '']]), b: S([['5', '7', '12'], ['2', '3', '=A2+B2|sel']]) },
    f_abs51: { t: '=$A$1*B1 copied down becomes =$A$1*B2', a: S([['2', '4', '=$A$1*B1|sel'], ['', '5', '']]), b: S([['2', '4', '8'], ['', '5', '=$A$1*B2|sel']]) },
    f_cnt56: { t: '=COUNT(A1:A4) counts only the numbers', a: S([['2'], ['4'], ['none'], ['6'], ['|sel']]), b: S([['2|g'], ['4|g'], ['none|r'], ['6|g'], ['3|sel']]) },
    f_desc66: { t: 'Descending order: biggest first', a: S([['Mark'], ['70'], ['90'], ['80']]), b: S([['Mark'], ['90|g'], ['80|g'], ['70|g']]) },
    f_if10k: { t: '=IF(A2>10000, A2*0.1, A2*0.05) with 10000', a: S([['Sales', 'Commission'], ['10000', '|sel']]), b: S([['Sales', 'Commission'], ['10000', '500|sel'], ['', '10000 is not > 10000, so 5%']]) },
    f_pass60: { t: '=IF(B2>=60,"Pass","Fail") with 60', a: S([['Name', 'Mark', 'Result'], ['Sara', '60', '|sel']]), b: S([['Name', 'Mark', 'Result'], ['Sara', '60', 'Pass|g']]) },
    f_g89: grade('89', 'B'), f_g79: grade('79', 'C'), f_g60: grade('60', 'D'),
    f_idx23: idx(3, 3), f_idx52: idx(6, 2), f_idx11: idx(2, 1)
  });
  window.FXMORE = Object.assign(window.FXMORE || {}, {
    e02: 'f_logic', e34: 'f_and1', e35: 'f_or1', e36: 'f_logic', e37: 'f_and1', e38: 'f_and0', e39: 'f_or1', e40: 'f_not0',
    e41: 'f_if10k', e44: 'f_pass60', e45: 'f_g89', e46: 'f_g79', e47: 'f_g60', e16: 'f_idx23', e57: 'f_idx52', e58: 'f_idx11', e33: 'grade',
    x42: 'f_fill', x44: 'f_ops', x45: 'f_div63', x46: 'f_add57', x47: 'f_mul85', x48: 'f_sub94', x49: 'f_div63', x50: 'f_rel50', x51: 'f_abs51',
    x56: 'f_cnt56', x57: 'formula', x66: 'f_desc66',
    w59: 'wrap', w72: 'pagenum', a44: 'style', p21: 'anim', p34: 'newslide'
  });
})();
