(function () {
  const H = FXH, S = H.sheet;
  const nums = [['Item', 'Price', 'Qty'], ['Pen', '2', '10'], ['Book', '5', '4'], ['Bag', '12', '3']];
  const typed = (rowsBefore, rowsAfter, cell, formula, title) => ({
    t: title, a: S(rowsBefore), b: S(rowsAfter),
    async run(c) { const td = c.cv.querySelector('.ly.a td.tgt'); c.sw(); }
  });
  const T = (rows) => rows; // helper
  FX.defs({
    sum: { t: '=SUM(B2:B4) adds the range', a: S([['Price', ''], ['2', ''], ['5', ''], ['12', '']].map((r, i) => i ? r : r)), b: S([['Price', 'Total'], ['2', '19|sel'], ['5', '=SUM(B2:B4)'], ['12', '']]) },
    sum2: { t: '=SUM(A2:A4)', a: S([['Price', 'Total'], ['2', '|sel'], ['5', ''], ['12', '']]), b: S([['Price', 'Total'], ['2', '19|sel'], ['5', '=SUM(A2:A4)'], ['12', '']]) },
    avg: { t: '=AVERAGE(A2:A4)', a: S([['Score', 'Average'], ['70', '|sel'], ['80', ''], ['90', '']]), b: S([['Score', 'Average'], ['70', '80|sel'], ['80', '=AVERAGE(A2:A4)'], ['90', '']]) },
    count: { t: '=COUNT(A2:A5) counts cells with numbers', a: S([['Value', 'Count'], ['4', '|sel'], ['x', ''], ['9', ''], ['', '']]), b: S([['Value', 'Count'], ['4', '2|sel'], ['x', 'text is not counted'], ['9', ''], ['', '']]) },
    mult: { t: '=A2*B2 multiplies two cells', a: S([['Price', 'Qty', 'Cost'], ['5', '4', '|sel']]), b: S([['Price', 'Qty', 'Cost'], ['5', '4', '20|sel'], ['', '', '=A2*B2']]) },
    add: { t: '=A1+B1', a: S([['4', '6', '|sel']]), b: S([['4', '6', '10|sel'], ['', '', '=A1+B1']]) },
    formula: { t: 'A formula always starts with =', a: S([['3', '4', '|sel']]), b: S([['3', '4', '7|sel'], ['', '', '=A1+B1']]) },
    enter: { t: 'Type data, press Enter: the selection moves down', a: S([['Name'], ['Sara|sel'], ['']]), b: S([['Name'], ['Sara'], ['|sel']]) },
    relref: { t: 'Relative reference: copied down, it changes', a: S([['5', '2', '=A1*B1|sel'], ['6', '3', ''], ['7', '4', '']]), b: S([['5', '2', '10'], ['6', '3', '=A2*B2|sel'], ['7', '4', '=A3*B3']]) },
    absref: { t: 'Absolute reference ($): stays fixed when copied', a: S([['5', '=A1*$D$1|sel', '', '3'], ['6', '', '', '']]), b: S([['5', '15', '', '3'], ['6', '=A2*$D$1|sel', '', '3']]) },
    iffn: { t: '=IF(A2>10000, A2*0.1, A2*0.05)', a: S([['Sales', 'Commission'], ['12000', '|sel']]), b: S([['Sales', 'Commission'], ['12000', '1200|sel'], ['', '10% because 12000 > 10000']]) },
    iffn2: { t: '=IF(A2>10000, …) with 8000', a: S([['Sales', 'Commission'], ['8000', '|sel']]), b: S([['Sales', 'Commission'], ['8000', '400|sel'], ['', '5% because 8000 is not > 10000']]) },
    passfail: { t: '=IF(B2>=60,"Pass","Fail")', a: S([['Name', 'Mark', 'Result'], ['Sara', '45', '|sel']]), b: S([['Name', 'Mark', 'Result'], ['Sara', '45', 'Fail|r']]) },
    grade: { t: 'Nested IF gives a letter grade', a: S([['Score', 'Grade'], ['85', '|sel'], ['55', '']]), b: S([['Score', 'Grade'], ['85', 'B|g'], ['55', 'F|r']]) },
    vlookup: { t: '=VLOOKUP(lookup_value, table_array, col_index, FALSE)', a: S([['ID', 'Name', 'Price'], ['101', 'Pen', '2'], ['102', 'Book', '5'], ['Find 102 →', '|sel', '']]), b: S([['ID', 'Name', 'Price'], ['101', 'Pen', '2'], ['102', 'Book|g', '5'], ['Find 102 →', 'Book|sel', '=VLOOKUP(102,A2:C3,2,FALSE)']]) },
    hlookup: { t: 'HLOOKUP looks across a row', a: S([['Axles', 'Gears', 'Bolts'], ['4', '9', '7'], ['|sel', '', '']]), b: S([['Axles|g', 'Gears', 'Bolts'], ['4|g', '9', '7'], ['4|sel', '=HLOOKUP("Axles",A1:C2,2)', '']]) },
    indexmatch: { t: 'INDEX + MATCH: find a position, then return the value', a: S([['', 'A', 'B', 'C'], ['r1', '1', '2', '3'], ['r2', '4', '5', '6'], ['', '|sel', '', '']]), b: S([['', 'A', 'B', 'C'], ['r1', '1', '2', '3'], ['r2', '4', '5', '6|g'], ['', '6|sel', '=INDEX(B2:D3,2,3)', '']]) },
    sort: { t: 'Data › Sort: A to Z', a: S([['Name', 'Mark'], ['Omar', '70'], ['Lina', '90'], ['Sara', '80']]), b: S([['Name', 'Mark'], ['Lina|g', '90'], ['Omar|g', '70'], ['Sara|g', '80']]) },
    filter: { t: 'Data › Filter: only matching rows are shown', a: S([['Name', 'Mark ▾'], ['Omar', '70'], ['Lina', '90'], ['Sara', '80']]), b: S([['Name', 'Mark ▾'], ['Lina', '90'], ['Sara', '80']]) },
    condfmt: { t: 'Conditional Formatting: data bars, colour scales, icon sets', a: S([['Mark'], ['40'], ['85'], ['65']]), b: S([['Mark'], ['40|r'], ['85|g'], ['65|y']]) },
    databars: { t: 'Data bars', a: S([['Sales'], ['40'], ['85'], ['65']]), b: `<div class="sheet"><table><tr><th class="rn"></th><th>A</th></tr>${[['Sales', 0], ['40', 40], ['85', 85], ['65', 65]].map((r, i) => `<tr><th class="rn">${i + 1}</th><td style="${i ? `background:linear-gradient(90deg,#63a4ff ${r[1]}%,transparent ${r[1]}%)` : ''}">${r[0]}</td></tr>`).join('')}</table></div>` },
    freeze: { t: 'Freeze Panes: the header stays while you scroll', a: S([['Name', 'Mark'], ['Omar', '70'], ['Lina', '90'], ['Sara', '80'], ['Noor', '60']]), b: S([['Name|hdr', 'Mark|hdr'], ['Sara', '80'], ['Noor', '60'], ['Huda', '75'], ['Ali', '88']]) },
    xprotect: { t: 'Protect Sheet: locked cells cannot be changed', a: S([['Total', '100|sel']]), b: S([['Total', '100|sel']]) + H.dlg(`🔒 <b>The cell is protected.</b><div style="margin-top:.6em"><span class="btnx">OK</span></div>`) },
    pivot: { t: 'PivotTable: summarise a long list', a: S([['City', 'Sales'], ['Erbil', '10'], ['Duhok', '5'], ['Erbil', '20'], ['Duhok', '15']]), b: S([['City', 'Sum of Sales'], ['Duhok', '20|g'], ['Erbil', '30|g'], ['Grand Total', '50|y']]) },
    xchart: { t: 'Insert › Chart from the selected data', a: S([['Month', 'Sales'], ['Jan', '40'], ['Feb', '70'], ['Mar', '55']]), b: `<div class="sheet" style="padding:4%">${H.bars([40, 70, 55, 85])}<div style="text-align:center;margin-top:.4em;color:#555">Jan &nbsp; Feb &nbsp; Mar &nbsp; Apr</div></div>` },
    valid: { t: 'Data Validation: choose from a list', a: S([['Status', '|sel']]), b: S([['Status', 'Yes|sel'], ['', 'Yes'], ['', 'No']]) },
    macro: { t: 'Macro: record once, run any time', a: S([['Name', 'Mark'], ['Omar', '70']]), b: S([['Name|hdr', 'Mark|hdr'], ['Omar', '70']]) },
    slicer: { t: 'Slicer: click a button to filter the PivotTable', a: S([['City', 'Sales'], ['Duhok', '20'], ['Erbil', '30']]) , b: S([['City', 'Sales'], ['Erbil|g', '30|g']]) + `<div class="abs" style="right:4%;top:10%;background:#fff;border-radius:.6em;padding:.4em;box-shadow:0 3px 12px #0003;font-size:.8em">Duhok<br><b style="background:#217346;color:#fff;padding:0 .5em;border-radius:.3em">Erbil</b></div>` },
    timeline: { t: 'Timeline: filter by date', a: S([['Date', 'Sales'], ['Jan', '10'], ['Feb', '20'], ['Mar', '30']]), b: S([['Date', 'Sales'], ['Feb|g', '20|g']]) + `<div class="abs" style="left:10%;right:10%;bottom:6%;background:#fff;border-radius:.6em;padding:.3em .6em;font-size:.8em;box-shadow:0 3px 12px #0003">Jan &nbsp;<b style="background:#217346;color:#fff;padding:0 1.6em;border-radius:.3em">Feb</b>&nbsp; Mar</div>` },
    numfmt: { t: 'Number format: Currency, Percentage, Date', a: S([['0.25', '1200', '45000']]), b: S([['25%|g', '$1,200.00|g', '12/03/2026|g']]) },
    calcfield: { t: 'Calculated field in a PivotTable', a: S([['City', 'Sales', 'Cost'], ['Erbil', '30', '20']]), b: S([['City', 'Sales', 'Cost', 'Profit'], ['Erbil', '30', '20', '10|g']]) },
    xcols: { t: 'Cells are made of rows and columns: B3 = column B, row 3', a: S([['', '', ''], ['', '', ''], ['', '', '']]), b: S([['', '', ''], ['', '', ''], ['', 'B3|sel', '']]) }
  });
})();
