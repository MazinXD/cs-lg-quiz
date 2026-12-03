/* Lecture 07 – Advanced Microsoft Excel */
(function () {
  const { Q, TAB, BTN, S } = Qh;
  const FB = '[0.07,0.17,0.9,0.028]', CELL = '[0.47,0.48,0.035,0.022]';
  const F = (t) => `excel.Home > ${FB} > =${t}`;
  const q = [
    S('e01', 'What is a nested function?', 'Several functions combined inside one formula', [
      ['A function that works only in one cell', 'Functions can be used in any cell.'],
      ['A function stored in a different workbook', 'Nesting means combining functions in one formula.'],
      ['A function that never changes', 'Nesting is about combining functions.'],
      ['A chart made from a function', 'A chart is a picture of data.']],
      'Nesting means joining multiple functions together in one formula.', F('=IF(D2>89,"A",IF(D2>79,"B","C")) has IF inside IF.')),
    S('e02', 'Which of these are logical functions?', 'IF, AND, OR, NOT', [
      ['SUM, AVERAGE, COUNT', 'Those are basic math functions.'],
      ['VLOOKUP, HLOOKUP, INDEX', 'Those are lookup functions.'],
      ['LEFT, RIGHT, MID', 'Those are text functions.'],
      ['DATE, TIME, NOW', 'Those are date/time functions.']],
      'Logical functions are IF, AND, OR and NOT.', 'excel.Formulas > Logical > =Logical functions are in the Function Library.'),
    S('e03', 'Which of these are lookup functions?', 'VLOOKUP, HLOOKUP, INDEX and MATCH', [
      ['IF, AND, OR, NOT', 'Those are logical functions.'],
      ['SUM, AVERAGE, COUNT', 'Those are basic math functions.'],
      ['YEAR, MONTH, DAY', 'Those are date functions.'],
      ['UPPER, LOWER, TRIM', 'Those are text functions.']],
      'Lookup functions: VLOOKUP, HLOOKUP, INDEX and MATCH.', 'excel.Formulas > Lookup > =Lookup & Reference functions.'),
    Q('e04', 'The formula =IF(A2>10000, A2*0.1, A2*0.05) calculates…', 'The commission: 10% of sales over 10,000, otherwise 5%.', [
      ['The commission based on sales and a commission rate', F('If A2 is over 10000 the answer is A2*0.1, otherwise A2*0.05.')],
      ['The average of the sales', null, 'Averages use the AVERAGE function.'],
      ['The total of all sales', null, 'Totals use the SUM function.'],
      ['The number of sales', null, 'Counting uses COUNT.'],
      ['The highest sale', null, 'The highest value uses MAX.']]),
    Q('e05', 'With =IF(A2>10000, A2*0.1, A2*0.05), what is the result if A2 = 12000?', 'Because 12000 > 10000, the answer is 12000 × 0.1 = 1200.', [
      ['1200', F('12000 is greater than 10000, so it uses A2*0.1 = 1200.')],
      ['600', F('600 would be 12000 × 0.05, the “false” branch.'), '600 is 5% of 12000, but the test A2>10000 is TRUE so 10% applies.'],
      ['12000', null, 'The formula does not return the sales itself.'],
      ['120', null, 'That is 1% of 12000.'],
      ['0', null, 'The formula returns a commission value.']]),
    Q('e06', 'With =IF(A2>10000, A2*0.1, A2*0.05), what is the result if A2 = 8000?', 'Because 8000 is not greater than 10000, the answer is 8000 × 0.05 = 400.', [
      ['400', F('8000 is not above 10000, so it uses A2*0.05 = 400.')],
      ['800', null, '800 would be 10% of 8000, but the test is FALSE.'],
      ['8000', null, 'The formula returns a commission.'],
      ['80', null, 'That is 1% of 8000.'],
      ['TRUE', null, 'IF returns one of the two values, not TRUE/FALSE.']]),
    Q('e07', 'What does =IF(B2>=60,"Pass","Fail") show when B2 = 45?', 'Because 45 is not ≥ 60, it shows Fail.', [
      ['Fail', F('45 is below 60, so the answer is “Fail”.')],
      ['Pass', null, 'Pass is shown only when B2 is 60 or more.'],
      ['45', null, 'IF returns the text Pass or Fail.'],
      ['TRUE', null, 'IF returns one of the two values.'],
      ['An error', null, 'The formula is correct, so no error.']]),
    Q('e08', 'In =IF(B2>=60,"Pass","Fail"), what is the second part ("Pass") for?', 'It is the value returned when the test is TRUE.', [
      ['The value returned if the test is true', F('IF(test, value if true, value if false).')],
      ['The value returned if the test is false', null, 'That is the third part.'],
      ['The cell to test', null, 'The test is the first part.'],
      ['The name of the sheet', null, 'A sheet name is not part of IF.'],
      ['A comment', null, 'It is a value, not a comment.']]),
    Q('e09', 'Using =IF(D2>89,"A",IF(D2>79,"B",IF(D2>69,"C",IF(D2>59,"D","F")))), what grade does a score of 85 get?', '85 is not above 89 but is above 79, so the grade is B.', [
      ['B', F('Is 85 above 89? No. Above 79? Yes, so “B”.')],
      ['A', null, 'A needs a score over 89.'],
      ['C', null, 'C is only checked if 85 were not above 79.'],
      ['D', null, 'D is for scores 60–69.'],
      ['F', null, 'F is for 59 or less.']]),
    Q('e10', 'Using the same nested IF, what grade does a score of 55 get?', '55 fails every test (not above 89, 79, 69 or 59), so it falls to F.', [
      ['F', F('55 is not above 59, so it is the “otherwise” value: F.')],
      ['D', null, 'D needs more than 59.'],
      ['C', null, 'C needs more than 69.'],
      ['B', null, 'B needs more than 79.'],
      ['A', null, 'A needs more than 89.']]),
    S('e11', 'What does VLOOKUP do?', 'Looks up a value in a table (down the first column)', [
      ['Looks up a value in a row', 'That describes HLOOKUP.'],
      ['Adds a range of cells', 'That is SUM.'],
      ['Counts cells with numbers', 'That is COUNT.'],
      ['Checks a condition', 'That is IF.']],
      'VLOOKUP looks up a value in a table. Syntax: VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup]).', 'excel.Formulas > Lookup > =Lookup & Reference › VLOOKUP.'),
    Q('e12', 'Which is the correct syntax of VLOOKUP?', 'VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])', [
      ['VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])', F('=VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])')],
      ['VLOOKUP(lookup_value, table_array, row_index_num, [range_lookup])', null, 'row_index_num belongs to HLOOKUP.'],
      ['VLOOKUP(table_array, lookup_value)', null, 'More arguments are needed.'],
      ['VLOOKUP(range, criteria, sum_range)', null, 'That resembles SUMIF.'],
      ['VLOOKUP(array, row_num, column_num)', null, 'That resembles INDEX.']]),
    S('e13', 'What does HLOOKUP do?', 'Looks up a value in a row', [
      ['Looks up a value in a column', 'That describes VLOOKUP.'],
      ['Joins text', 'That is CONCAT.'],
      ['Counts blank cells', 'That is COUNTBLANK.'],
      ['Rounds a number', 'That is ROUND.']],
      'HLOOKUP looks up a value in a row. Syntax: HLOOKUP(lookup_value, table_array, row_index_num, [range_lookup]).', 'excel.Formulas > Lookup > =HLOOKUP searches across the top row.'),
    Q('e14', 'HLOOKUP looks up "Axles" in row 1 and returns the value from row 2 in the same column. What does the "2" in the formula represent?', 'The row_index_num: which row of the table to return the value from.', [
      ['The row index number', F('=HLOOKUP("Axles",A1:C4,2,FALSE): return the value from row 2.')],
      ['The column index number', null, 'HLOOKUP uses a row index, not a column index.'],
      ['The number of results', null, 'It always returns one value.'],
      ['The sheet number', null, 'It is not a sheet number.'],
      ['The number of decimal places', null, 'It is not about decimals.']]),
    S('e15', 'What do INDEX and MATCH do together?', 'Look up a value in a table', [
      ['Format cells', 'Formatting uses the Home tab.'],
      ['Sort a list', 'Sorting uses the Data tab.'],
      ['Protect a sheet', 'Protection uses the Review tab.'],
      ['Draw a chart', 'Charts use the Insert tab.']],
      'INDEX and MATCH combine to look up a value in a table.', F('=INDEX(A2:C6,2,3) returns the contents of C3.')),
    Q('e16', 'INDEX(A2:C6, 2, 3) returns the intersection of the second row and third column in A2:C6. Which cell is that?', 'Row 2 of the range starts at row 3 (A2 is row 1), so the cell is C3.', [
      ['C3', F('Range A2:C6: 2nd row = row 3, 3rd column = C → C3.')],
      ['C2', null, 'C2 would be the 1st row of the range.'],
      ['B3', null, 'B is the 2nd column, not the 3rd.'],
      ['A3', null, 'A is the 1st column.'],
      ['C6', null, 'C6 is the 5th row of the range.']]),
    S('e17', 'What is the purpose of data validation?', 'To restrict data entry to specific values or criteria', [
      ['To change the colour of cells automatically', 'That is conditional formatting.'],
      ['To record repeated actions', 'That is a macro.'],
      ['To summarise large data', 'That is a PivotTable.'],
      ['To sort data', 'That is sorting.']],
      'Data validation restricts what can be typed into a cell (e.g. only whole numbers or a list).', 'excel.Data > Data Validation > @x_dv > =Set the rule: allow whole numbers, a list, dates…'),
    S('e18', 'Which is a type of data validation rule?', 'List, decimal, whole number and date range', [
      ['Data bars and colour scales', 'Those are conditional formatting.'],
      ['Entrance and exit', 'Those are PowerPoint animations.'],
      ['Header and footer', 'Those are printing options.'],
      ['Slicer and timeline', 'Those filter PivotTables.']],
      'Types: data validation lists, decimal places, whole numbers and date ranges.', '@x_dvlist > =Allow: Whole number, Decimal, List, Date, Time, Text length…'),
    S('e19', 'What are the steps to apply data validation?', 'Select the cells → Data tab → Data Validation → set the criteria', [
      ['Select the cells → Review tab → Protect Sheet', 'That protects a sheet.'],
      ['Select the cells → Insert tab → PivotTable', 'That creates a PivotTable.'],
      ['Select the cells → View tab → Freeze Panes', 'That freezes panes.'],
      ['Select the cells → Home tab → Conditional Formatting', 'That formats cells by condition.']],
      'Select the cell range, go to the Data tab, click Data Validation, then set the validation criteria.', 'excel.Data > Data Validation > @x_dvmenu > =Data Validation… is the first item.'),
    TAB('e20', 'Which tab has the Data Validation button?', 'excel', 'Data', 'Data Validation', 'The Data tab → Data Tools group → Data Validation.', 'Data Validation button'),
    S('e21', 'What is a macro?', 'A recorded set of actions that automates repetitive tasks', [
      ['A rule that limits what can be typed', 'That is data validation.'],
      ['A chart type', 'A macro is not a chart.'],
      ['A formula that looks up a value', 'That is VLOOKUP.'],
      ['A way to protect a sheet', 'That is Protect Sheet.']],
      'Macros automate repetitive tasks by recording your actions and replaying them.', 'excel.View > Macros > @x_macros > =View Macros, Record Macro, Use Relative References.'),
    S('e22', 'What are the steps to record a macro?', 'Turn on recording → perform the actions → stop recording', [
      ['Write a formula → press Enter → save', 'That does not record a macro.'],
      ['Insert a chart → add a title → print', 'That creates a chart.'],
      ['Sort the data → filter → protect', 'Those are data tools.'],
      ['Open VBA → delete the code → close', 'That removes code.']],
      'Recording macros: turn on macro recording, perform the desired actions, stop recording.', 'excel.View > Macros > @x_macros > [0.57,0.172,0.09,0.022] > @x_record > =Name the macro, then perform your actions.'),
    S('e23', 'How do you run a macro (according to the lecture)?', 'Developer tab → Macros → choose the macro and run it', [
      ['Insert tab → PivotTable → Run', 'That creates a PivotTable.'],
      ['Review tab → Protect Sheet → Run', 'That protects a sheet.'],
      ['Home tab → Format as Table → Run', 'That formats a table.'],
      ['Formulas tab → AutoSum → Run', 'That sums numbers.']],
      'Go to the Developer tab, click Macros, choose the macro and run it. (In our screenshots the Macros button is also on the View tab.)', 'excel.View > Macros > @x_macros > =Choose View Macros, pick the macro, then Run.'),
    S('e24', 'How do you edit a macro?', 'Developer tab → Visual Basic → edit the macro code', [
      ['Home tab → Cut → edit the cell', 'That edits cells.'],
      ['Data tab → Sort → edit', 'That sorts data.'],
      ['Review tab → New Comment', 'That adds a comment.'],
      ['Insert tab → Chart → edit', 'That edits a chart.']],
      'Go to the Developer tab, click Visual Basic and edit the macro code.', 'excel.View > Macros > @x_macros > =Macros are stored as Visual Basic code you can edit.'),
    S('e25', 'Which are advanced conditional formatting techniques?', 'Highlight cells rules, data bars, colour scales and icon sets', [
      ['Slicers and timelines', 'Those filter PivotTables.'],
      ['VLOOKUP and HLOOKUP', 'Those are lookup functions.'],
      ['Macros and modules', 'Those automate tasks.'],
      ['IF, AND, OR', 'Those are logical functions.']],
      'Advanced techniques: highlight cells rules, data bars, colour scales and icon sets.', 'excel.Home > Conditional Formatting > @x_cfsub > =Highlight Cells Rules, Top/Bottom, Data Bars, Color Scales, Icon Sets.'),
    S('e26', 'Which are advanced PivotTable techniques in the lecture?', 'Calculated fields, slicers and timelines', [
      ['Data bars, colour scales and icon sets', 'Those are conditional formatting.'],
      ['VLOOKUP, INDEX and MATCH', 'Those are lookup functions.'],
      ['Drop caps and watermarks', 'Those are Word features.'],
      ['Entrance and exit animations', 'Those are PowerPoint features.']],
      'Advanced PivotTable techniques: calculated fields, slicers and timelines.', '@x_pivot > =PivotTable Analyze tab: Insert Slicer, Insert Timeline, Fields Items & Sets.'),
    S('e27', 'Steps to create a calculated field?', 'Analyze tab → Fields, Items & Sets → Calculated Field → create a formula', [
      ['Insert tab → Slicer → Calculated Field', 'The slicer filters data.'],
      ['Data tab → Data Validation → Calculated Field', 'Data validation limits entries.'],
      ['Review tab → Protect Sheet → Calculated Field', 'That protects the sheet.'],
      ['Formulas tab → AutoSum → Calculated Field', 'AutoSum adds numbers.']],
      'Analyze tab → Fields, Items & Sets → Calculated Field, then create a formula.', '@x_pivot > [0.554,0.078,0.036,0.062] > @x_calcfield > =Calculated Field… lets you create a formula.'),
    S('e28', 'What is a slicer used for?', 'Filtering PivotTable data interactively', [
      ['Filtering PivotTable data by date or time', 'That describes a timeline.'],
      ['Restricting data entry', 'That is data validation.'],
      ['Recording actions', 'That is a macro.'],
      ['Looking up values', 'That is VLOOKUP.']],
      'Slicers filter PivotTable data interactively using buttons.', '@x_pivot > [0.304,0.078,0.017,0.06] > @x_slicer > =Choose the field(s) to slice.'),
    S('e29', 'Steps to use a slicer?', 'Analyze tab → Insert Slicer → choose the field(s)', [
      ['Insert tab → PivotChart → choose the field', 'That creates a PivotChart.'],
      ['Data tab → Sort → choose the field', 'That sorts data.'],
      ['View tab → Freeze Panes → choose the field', 'That freezes panes.'],
      ['Review tab → Protect → choose the field', 'That protects.']],
      'Go to the Analyze tab, click Insert Slicer, then choose the field(s) to slice.', '@x_pivot > [0.304,0.078,0.017,0.06] > @x_slicer > =Tick the fields you want to slice by.'),
    S('e30', 'What is a timeline used for?', 'Filtering PivotTable data by date or time', [
      ['Filtering PivotTable data with buttons for any field', 'That describes a slicer.'],
      ['Making a chart title', 'Not its job.'],
      ['Protecting a workbook', 'Not its job.'],
      ['Recording macros', 'Not its job.']],
      'Timelines filter PivotTable data by date or time.', '@x_pivot > [0.326,0.078,0.024,0.06] > @x_timeline > =It needs a field formatted as a date.'),
    S('e31', 'Steps to use a timeline?', 'Analyze tab → Insert Timeline → choose the date or time field', [
      ['Analyze tab → Insert Slicer → choose a date', 'That inserts a slicer.'],
      ['Data tab → Filter → choose a date', 'That is a normal filter.'],
      ['Home tab → Format → choose a date', 'That is formatting.'],
      ['View tab → Zoom → choose a date', 'Zoom changes the view.']],
      'Go to the Analyze tab, click Insert Timeline, then choose the date or time field.', '@x_pivot > [0.326,0.078,0.024,0.06] > @x_timeline > =“Can’t create a timeline” if the field is not formatted as a date.')
  ];
  window.LECS['07'] = { id: '07', title: 'Advanced Excel', first: 'excel.Home', questions: q };
})();
