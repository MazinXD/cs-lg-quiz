/* Lecture 07 – extra questions so that every slide of "Advanced Excel" is covered */
(function () {
  const S = (lv, ...a) => { const q = Qh.S(...a); q.d = lv; return q; };
  const L = window.LECS['07'];
  const num = (id, lv, q, right, wrongs, explain, why) => S(lv, id, q, right, wrongs.map(w => [w, why]), explain);
  L.questions.push(
    S(1, 'e32', 'Which three groups of topics make up the Advanced Excel lecture?', 'Advanced Formulas, Data Validation and Macros', [
      ['Excel Basics, Formatting Cells and Working with Data', 'Those are the basic Excel lecture topics.'],
      ['Mail Merge, Templates and Indexes', 'Those are advanced Word topics.'],
      ['Animations, Master Slides and Embedded Media', 'Those are advanced PowerPoint topics.'],
      ['To, CC and BCC', 'Those are email parts.']],
      'Content: Advanced Formulas, Data Validation, Macros.'),
    S(2, 'e33', 'What does “nesting” mean in Excel?', 'Joining several functions together in one formula', [
      ['Putting several worksheets in one workbook', 'That is a workbook.'],
      ['Copying a formula to another cell', 'That is copying.'],
      ['Hiding rows that do not match a rule', 'That is filtering.'],
      ['Protecting a sheet with a password', 'That is Protect Sheet.']],
      'Nesting refers to joining multiple functions together in one formula.'),
    S(2, 'e34', 'Which function returns TRUE only when ALL of its tests are true?', 'AND', [
      ['OR', 'OR returns TRUE if at least one test is true.'],
      ['NOT', 'NOT reverses a single result.'],
      ['SUM', 'SUM adds numbers.'],
      ['COUNT', 'COUNT counts numbers.']],
      'AND returns TRUE only if every test is true.'),
    S(2, 'e35', 'Which function returns TRUE if AT LEAST ONE of its tests is true?', 'OR', [
      ['AND', 'AND needs all the tests to be true.'],
      ['NOT', 'NOT reverses a single result.'],
      ['VLOOKUP', 'VLOOKUP looks up a value in a table.'],
      ['AVERAGE', 'AVERAGE calculates the mean.']],
      'OR returns TRUE if at least one test is true.'),
    S(2, 'e36', 'What does the NOT function do?', 'It reverses TRUE to FALSE and FALSE to TRUE', [
      ['It adds two values', 'That is the + operator or SUM.'],
      ['It looks up a value in a row', 'That is HLOOKUP.'],
      ['It counts the cells with numbers', 'That is COUNT.'],
      ['It records a macro', 'Macros are recorded from the Developer tab.']],
      'NOT reverses the logical result of its test.'),
    S(3, 'e37', 'What does =AND(5>3, 2>1) return?', 'TRUE', [
      ['FALSE', 'Both tests are true, so AND returns TRUE.'],
      ['5', 'AND returns TRUE or FALSE, not numbers.'],
      ['2', 'AND returns TRUE or FALSE, not numbers.'],
      ['#ERROR', 'The formula is valid.']],
      '5>3 is TRUE and 2>1 is TRUE, so AND returns TRUE.'),
    S(3, 'e38', 'What does =AND(5>3, 1>2) return?', 'FALSE', [
      ['TRUE', 'One test is false, so AND returns FALSE.'],
      ['5', 'AND returns TRUE or FALSE.'],
      ['1', 'AND returns TRUE or FALSE.'],
      ['3', 'AND returns TRUE or FALSE.']],
      '1>2 is FALSE, so AND returns FALSE.'),
    S(3, 'e39', 'What does =OR(5<3, 2>1) return?', 'TRUE', [
      ['FALSE', 'The second test is true, so OR returns TRUE.'],
      ['5', 'OR returns TRUE or FALSE.'],
      ['2', 'OR returns TRUE or FALSE.'],
      ['0', 'OR returns TRUE or FALSE.']],
      '5<3 is FALSE but 2>1 is TRUE, so OR returns TRUE.'),
    S(3, 'e40', 'What does =NOT(5>3) return?', 'FALSE', [
      ['TRUE', '5>3 is TRUE and NOT reverses it.'],
      ['5', 'NOT returns TRUE or FALSE.'],
      ['3', 'NOT returns TRUE or FALSE.'],
      ['2', 'NOT returns TRUE or FALSE.']],
      '5>3 is TRUE, and NOT reverses it to FALSE.'),
    num('e41', 3, 'With =IF(A2>10000, A2*0.1, A2*0.05), what is the result when A2 = 10000?', '500', ['1000', '5000', '10000', '50'], '10000 is not greater than 10000, so the second value is used: 10000 × 0.05 = 500.', 'The test A2>10000 is false for exactly 10000, so the result is 500.'),
    S(2, 'e42', 'In =IF(A2>10000, A2*0.1, A2*0.05), what does A2*0.1 mean?', 'The value used when the test is true (10% commission)', [
      ['The test that Excel checks', 'The test is A2>10000.'],
      ['The value used when the test is false', 'That is A2*0.05.'],
      ['The range to look up', 'IF has no range.'],
      ['The name of the macro', 'IF has no macro.']],
      'IF(test, value_if_true, value_if_false): A2*0.1 is used when A2>10000 is true.'),
    S(2, 'e43', 'In =IF(B2>=60,"Pass","Fail"), what does "Fail" mean?', 'The value returned if the test is false', [
      ['The value returned if the test is true', 'That is "Pass".'],
      ['The test that Excel checks', 'The test is B2>=60.'],
      ['The cell that holds the score', 'That is B2.'],
      ['A macro name', 'It is just text returned by IF.']],
      'The third part of IF is returned when the test is false.'),
    S(3, 'e44', 'What does =IF(B2>=60,"Pass","Fail") show when B2 = 60?', 'Pass', [
      ['Fail', '60 is greater than or equal to 60, so the test is true.'],
      ['60', 'IF returns the text "Pass" or "Fail".'],
      ['TRUE', 'IF returns one of its two values.'],
      ['#N/A', 'The formula is valid.']],
      '60>=60 is TRUE, so the result is Pass.'),
    S(3, 'e45', 'With the nested IF for grades, what grade does a score of 89 get?', 'B', [
      ['A', '89 is not greater than 89.'],
      ['C', '89 is greater than 79, so it is a B.'],
      ['D', '89 is greater than 79, so it is a B.'],
      ['F', '89 is greater than 79, so it is a B.']],
      'D2>89 is false, D2>79 is true, so the grade is B.'),
    S(3, 'e46', 'With the nested IF for grades, what grade does a score of 79 get?', 'C', [
      ['B', '79 is not greater than 79.'],
      ['A', '79 is not greater than 89.'],
      ['D', '79 is greater than 69, so it is a C.'],
      ['F', '79 is greater than 69, so it is a C.']],
      '79>89 false, 79>79 false, 79>69 true: the grade is C.'),
    S(4, 'e47', 'With the nested IF for grades, what grade does a score of 60 get?', 'D', [
      ['C', '60 is not greater than 69.'],
      ['F', '60 is greater than 59, so it is a D.'],
      ['B', '60 is not greater than 79.'],
      ['A', '60 is not greater than 89.']],
      '60>69 is false, 60>59 is true, so the grade is D.'),
    S(2, 'e48', 'In the nested IF for grades, when does a student get an F?', 'When the score is not greater than 59', [
      ['When the score is greater than 89', 'That gives an A.'],
      ['When the score is greater than 79', 'That gives a B (or an A).'],
      ['When the score is greater than 69', 'That gives a C (or higher).'],
      ['Never', 'F is the last (otherwise) value.']],
      'F is the “otherwise” result when every test is false.'),
    S(2, 'e49', 'In VLOOKUP, what is the “lookup_value”?', 'The value you want to find', [
      ['The table that contains the data', 'That is table_array.'],
      ['The column number to return', 'That is col_index_num.'],
      ['TRUE or FALSE for the match type', 'That is range_lookup.'],
      ['The name of a macro', 'Macros are not part of VLOOKUP.']],
      'VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup]).'),
    S(2, 'e50', 'In VLOOKUP, what is the “table_array”?', 'The table of cells where Excel searches', [
      ['The value you want to find', 'That is the lookup_value.'],
      ['The number of the column to return', 'That is col_index_num.'],
      ['A drop-down list', 'That is data validation.'],
      ['The picture of the chart', 'Not part of VLOOKUP.']],
      'table_array is the range that contains the lookup column and the result columns.'),
    S(3, 'e51', 'In VLOOKUP, what does “col_index_num” tell Excel?', 'Which column of the table to return the result from', [
      ['Which row to return', 'Rows are for HLOOKUP’s row_index_num.'],
      ['Which value to find', 'That is the lookup_value.'],
      ['Whether to sort the table', 'VLOOKUP does not sort.'],
      ['Which macro to run', 'VLOOKUP does not run macros.']],
      'col_index_num is the column number (counted inside the table) that holds the result.'),
    S(2, 'e52', 'VLOOKUP searches for the lookup value in which part of the table?', 'The first column', [
      ['The last row', 'That is not how VLOOKUP works.'],
      ['The first row', 'That is HLOOKUP.'],
      ['Every cell at once', 'VLOOKUP searches the first column.'],
      ['The sheet name', 'VLOOKUP searches in cells.']],
      'VLOOKUP looks down the first column of the table.'),
    S(2, 'e53', 'Which function is best when your lookup values are in the first ROW of a table?', 'HLOOKUP', [
      ['VLOOKUP', 'VLOOKUP looks down the first column.'],
      ['COUNT', 'COUNT counts numbers.'],
      ['SUM', 'SUM adds numbers.'],
      ['NOT', 'NOT reverses TRUE and FALSE.']],
      'HLOOKUP looks up a value in a row.'),
    S(3, 'e54', 'In HLOOKUP(lookup_value, table_array, row_index_num, [range_lookup]), what does row_index_num tell Excel?', 'Which row of the table to return the result from', [
      ['Which column to return', 'Columns are for VLOOKUP’s col_index_num.'],
      ['Which value to find', 'That is lookup_value.'],
      ['Which table to use', 'That is table_array.'],
      ['Whether the match is exact', 'That is range_lookup.']],
      'row_index_num is the row number that holds the value to return.'),
    S(2, 'e55', 'What does MATCH do?', 'It finds the position of a value in a list or range', [
      ['It adds the values in a range', 'That is SUM.'],
      ['It returns the value at a row and column', 'That is INDEX.'],
      ['It reverses TRUE and FALSE', 'That is NOT.'],
      ['It records a macro', 'Macros are recorded from the Developer tab.']],
      'MATCH returns the relative position of a value in a range.'),
    S(2, 'e56', 'What does INDEX do?', 'It returns the value in a given row and column of a range', [
      ['It finds the position of a value', 'That is MATCH.'],
      ['It adds the numbers in a range', 'That is SUM.'],
      ['It counts the cells with numbers', 'That is COUNT.'],
      ['It checks if all tests are true', 'That is AND.']],
      'INDEX(array, row_num, [column_num]) returns the value at that position.'),
    S(4, 'e57', 'Using INDEX(A2:C6, 5, 2), which cell’s content is returned?', 'B6', [
      ['C3', 'That is row 2, column 3.'],
      ['A6', 'Column 2 is column B.'],
      ['B5', 'Row 5 of A2:C6 is row 6 of the sheet.'],
      ['C6', 'Column 2 is column B.']],
      'Row 5 of the range A2:C6 is sheet row 6, and column 2 is B, so the result is B6.'),
    S(4, 'e58', 'Using INDEX(A2:C6, 1, 1), which cell’s content is returned?', 'A2', [
      ['A1', 'The range starts at A2.'],
      ['C6', 'That is the last cell of the range.'],
      ['B2', 'Column 1 is column A.'],
      ['A3', 'Row 1 of the range is sheet row 2.']],
      'The first row and first column of A2:C6 is A2.'),
    S(2, 'e59', 'Which type of data validation shows a drop-down list of allowed choices?', 'List', [
      ['Decimal', 'Decimal restricts decimal numbers.'],
      ['Whole number', 'Whole number restricts to integers.'],
      ['Date', 'Date restricts to a range of dates.'],
      ['Text color', 'This is not a validation type.']],
      'List validation lets the user choose only from the listed values.', 'excel.Data > Data Validation > @x_dvlist > =The Allow box set to List shows a drop-down.'),
    S(3, 'e60', 'A cell must accept only ages as whole numbers such as 18 or 25 (no 18.5). Which validation type?', 'Whole number', [
      ['List', 'List offers a drop-down of choices.'],
      ['Decimal', 'Decimal allows numbers with decimal places.'],
      ['Date', 'Date restricts to dates.'],
      ['Any value', 'Any value does not restrict anything.']],
      'Whole number validation accepts only integers.', 'excel.Data > Data Validation > @x_dv > =Allow: Whole number, then set the minimum and maximum.'),
    S(3, 'e61', 'A cell must accept only dates in 2026. Which validation type?', 'Date range', [
      ['List', 'List offers a drop-down of choices.'],
      ['Whole number', 'Whole number restricts to integers.'],
      ['Decimal', 'Decimal restricts numbers with decimals.'],
      ['Text length', 'That restricts the number of characters.']],
      'Date validation restricts entries to a range of dates.'),
    S(2, 'e62', 'Which order applies data validation?', 'Select the cell range → Data tab → Data Validation → set the criteria', [
      ['Data tab → Data Validation → select the range → set the criteria', 'Select the range first.'],
      ['Select the range → Review tab → Data Validation', 'Data Validation is on the Data tab.'],
      ['Select the range → Home tab → Data Validation', 'Data Validation is on the Data tab.'],
      ['Select the range → View tab → Data Validation', 'Data Validation is on the Data tab.']],
      'Select the range, Data tab, Data Validation, set the criteria.', 'excel.Data > Data Validation > @x_dv > =Set the validation criteria.'),
    S(2, 'e63', 'What is the purpose of a macro?', 'To automate repetitive tasks', [
      ['To restrict data entry', 'That is data validation.'],
      ['To look up a value in a table', 'That is a lookup function.'],
      ['To colour cells by a rule', 'That is conditional formatting.'],
      ['To filter a PivotTable', 'That is a slicer or timeline.']],
      'Macros automate repetitive tasks by recording your actions.'),
    S(3, 'e64', 'Which order records a macro?', 'Turn on macro recording → perform the actions → stop recording', [
      ['Perform the actions → turn on recording → stop recording', 'Recording must be on before you act.'],
      ['Stop recording → perform the actions → turn on recording', 'The order is reversed.'],
      ['Turn on recording → stop recording → perform the actions', 'Actions happen between start and stop.'],
      ['Run the macro → record it → delete it', 'Not the recording steps.']],
      'Turn on recording, perform the desired actions, stop recording.', 'excel.View > Macros > @x_record > =Record Macro: name it, click OK, do the actions, then Stop Recording.'),
    S(2, 'e65', 'Which tab do you use to run a macro in the lecture?', 'Developer tab → Macros', [
      ['Home tab → Macros', 'Macros are on the Developer tab in the lecture.'],
      ['Insert tab → Macros', 'Macros are on the Developer tab in the lecture.'],
      ['Review tab → Macros', 'Macros are on the Developer tab in the lecture.'],
      ['Data tab → Macros', 'Macros are on the Developer tab in the lecture.']],
      'Developer tab → Macros → choose the macro and run it.', 'excel.View > Macros > @x_macros > =Choose the macro and click Run.'),
    S(3, 'e66', 'Which button on the Developer tab lets you edit the code of a macro?', 'Visual Basic', [
      ['Macros', 'Macros lists and runs macros.'],
      ['Record Macro', 'Record Macro starts recording.'],
      ['Data Validation', 'That is on the Data tab.'],
      ['Protect Sheet', 'That is on the Review tab.']],
      'Developer tab → Visual Basic → edit the macro code.'),
    S(2, 'e67', 'Which option adds slicers to filter a PivotTable by clicking buttons?', 'Analyze tab → Insert Slicer', [
      ['Review tab → Protect Sheet', 'That blocks changes.'],
      ['Home tab → Conditional Formatting', 'That colours cells.'],
      ['Data tab → Data Validation', 'That restricts data entry.'],
      ['View tab → Freeze Panes', 'That keeps rows visible.']],
      'Analyze tab → Insert Slicer → choose the field(s).', 'excel.Insert > Slicer > @x_slicer > =Choose the field to slice.'),
    S(3, 'e68', 'Which PivotTable tool filters the data by dates or times?', 'Timeline', [
      ['Slicer', 'A slicer filters by field values using buttons.'],
      ['Calculated Field', 'A calculated field adds a new calculation.'],
      ['Data Validation', 'That restricts data entry.'],
      ['Freeze Panes', 'That keeps rows visible.']],
      'A timeline filters PivotTable data by date or time.', 'excel.Insert > Timeline > @x_timeline > =A timeline filters by date.'),
    S(3, 'e69', 'Which PivotTable feature creates a new field from a formula?', 'Calculated Field', [
      ['Slicer', 'A slicer filters data.'],
      ['Timeline', 'A timeline filters by date.'],
      ['Data bars', 'Data bars are a conditional formatting option.'],
      ['Macro', 'A macro automates tasks.']],
      'Analyze tab → Fields, Items & Sets → Calculated Field → create a formula.', 'excel.Insert > PivotTable > @x_calcfield > =Insert Calculated Field: name it and type the formula.'),
    S(4, 'e70', 'A cell must offer only “Yes” or “No”, and a separate cell must give “Pass” when the mark is at least 60. Which pair of features?', 'Data validation (List) and the IF function', [
      ['Macro and Freeze Panes', 'Neither restricts entries or tests a mark.'],
      ['Slicer and Timeline', 'Those filter PivotTables.'],
      ['Protect Sheet and Sort', 'Neither restricts entries or tests a mark.'],
      ['HLOOKUP and Data bars', 'Not the best match.']],
      'Data validation restricts what can be typed; IF returns different results based on a test.'),
    S(4, 'e71', 'Which statement correctly separates VLOOKUP from HLOOKUP?', 'VLOOKUP searches down the first column; HLOOKUP searches across the first row', [
      ['VLOOKUP searches across the first row; HLOOKUP searches down the first column', 'The two are swapped.'],
      ['Both search only in text', 'Both can search numbers or text.'],
      ['VLOOKUP records macros; HLOOKUP runs macros', 'Neither records or runs macros.'],
      ['They are exactly the same', 'They search in different directions.']],
      'V = vertical (first column), H = horizontal (first row).')
  );
  window.FXMORE = Object.assign(window.FXMORE || {}, {
    e33: 'iffn', e34: 'iffn', e35: 'iffn', e36: 'iffn', e37: 'iffn', e38: 'iffn', e39: 'iffn', e40: 'iffn', e41: 'iffn', e42: 'iffn', e43: 'passfail', e44: 'passfail', e45: 'grade', e46: 'grade', e47: 'grade', e48: 'grade',
    e49: 'vlookup', e50: 'vlookup', e51: 'vlookup', e52: 'vlookup', e53: 'hlookup', e54: 'hlookup', e55: 'indexmatch', e56: 'indexmatch', e57: 'indexmatch', e58: 'indexmatch',
    e59: 'valid', e60: 'valid', e61: 'valid', e62: 'valid', e63: 'macro', e64: 'macro', e65: 'macro', e66: 'macro', e67: 'slicer', e68: 'timeline', e69: 'calcfield'
  });
})();
