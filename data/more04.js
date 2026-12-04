/* Lecture 04 – extra questions so that every slide of "Microsoft Excel" is covered */
(function () {
  const S = (lv, ...a) => { const q = Qh.S(...a); q.d = lv; return q; };
  const L = window.LECS['04'];
  const num = (id, lv, q, right, wrongs, explain, why, demo) => S(lv, id, q, right, wrongs.map(w => [w, why]), explain, demo);
  L.questions.push(
    S(1, 'x34', 'Which list shows the common uses of Excel from the lecture?', 'Financial calculations, data analysis, budgeting and project management', [
      ['Letters, essays, reports and resumes', 'Those are Word documents.'],
      ['Slideshows, animations, transitions and notes', 'Those are PowerPoint uses.'],
      ['Sending email, CC lines and BCC lines', 'Those belong to email.'],
      ['Folders, taskbar, Start Menu and Recycle Bin', 'Those belong to Windows.']],
      'Common uses of Excel: financial calculations, data analysis, budgeting and project management.', 'excel.Home > =Excel: calculations, data analysis, budgets and project plans.'),
    S(1, 'x35', 'Which three groups of topics make up the content of the Excel lecture?', 'Excel Basics, Formatting Cells and Worksheets, and Working with Data', [
      ['Word Basics, Document Structure and Inserting Elements', 'Those are the Word lecture topics.'],
      ['Animations, Master Slides and Embedded Media', 'Those are advanced PowerPoint topics.'],
      ['Mail Merge, Templates and Indexes', 'Those are advanced Word topics.'],
      ['Windows, Taskbar and File Explorer', 'Those are Windows topics.']],
      'Content: Excel Basics, Formatting Cells and Worksheets, Working with Data.'),
    S(1, 'x36', 'What does Excel help you do with data?', 'Organize, analyze and manipulate it', [
      ['Only print it', 'Printing is just one small task.'],
      ['Only delete it', 'Excel does much more than delete.'],
      ['Only translate it', 'Excel is not a translation tool.'],
      ['Only email it', 'Email is sent from a mail program.']],
      'Excel is spreadsheet software for organizing, analysing and manipulating data.'),
    S(2, 'x37', 'Which statement about workbooks and worksheets is correct?', 'A workbook is a collection of worksheets, and a worksheet is a grid of cells', [
      ['A worksheet is a collection of workbooks', 'The two terms are swapped.'],
      ['A workbook is a single cell', 'A cell is the intersection of a row and a column.'],
      ['A worksheet is a chart', 'A chart is built from worksheet data.'],
      ['A workbook is a formula', 'A formula performs a calculation.']],
      'Workbook = collection of worksheets. Worksheet = grid of cells for entering data.', 'excel.Home > ~[0.0,0.25,0.99,0.6] > =The grid is the worksheet; the whole file is the workbook.'),
    S(2, 'x38', 'What is the first step when entering data in a cell?', 'Click on the cell', [
      ['Press Enter', 'Enter comes last.'],
      ['Type the formula', 'You first choose the cell.'],
      ['Choose a chart', 'Charts come after entering data.'],
      ['Sort the data', 'Sorting comes after entering data.']],
      'Click a cell, type the data, press Enter to move to the next cell.', 'excel.Home > ~[0.0,0.25,0.4,0.2] > =Step 1: click on a cell.'),
    S(3, 'x39', 'Which order enters data in Excel?', 'Click on a cell → type the data → press Enter', [
      ['Press Enter → click on a cell → type the data', 'You cannot press Enter before typing.'],
      ['Type the data → press Enter → click on a cell', 'You must choose a cell before typing.'],
      ['Click on a cell → press Enter → type the data', 'Enter finishes the entry.'],
      ['Type the data → click on a cell → press Delete', 'Delete would remove data.']],
      'Click on a cell, type the data, then press Enter to move to the next cell.'),
    S(1, 'x40', 'Which list shows the cell formatting options in the lecture?', 'Number format, alignment, font, fill color and borders', [
      ['Slicers, timelines and macros', 'Those are advanced features.'],
      ['Freeze panes, protect sheet and pivot tables', 'Those are worksheet tools.'],
      ['Sorting, filtering and charts', 'Those work with data, not cell formatting.'],
      ['Transitions, animations and themes', 'Those are PowerPoint features.']],
      'Cell formatting: number format, alignment, font, fill colour and borders.', 'excel.Home > Number > =Number format, alignment, font, fill colour and borders are on the Home tab.'),
    S(1, 'x41', 'Which number formats does the lecture mention?', 'Currency, percentage and date', [
      ['Bold, italic and underline', 'Those are font styles.'],
      ['Left, center and right', 'Those are alignment options.'],
      ['Row, column and cell', 'Those are parts of a worksheet.'],
      ['Line, bar and pie', 'Those are chart types.']],
      'Number formats include currency, percentage, date and more.', 'excel.Home > Number > =The Number group: currency, percentage, date…'),
    S(2, 'x42', 'Which formatting option colours the background of a cell?', 'Fill color', [
      ['Font', 'Font changes the letters.'],
      ['Borders', 'Borders draw lines around cells.'],
      ['Alignment', 'Alignment positions the content.'],
      ['Number format', 'Number format changes how numbers are shown.']],
      'Fill colour colours the cell background.', 'excel.Home > ~[0.30,0.085,0.07,0.07] > =Fill colour paints the cell background.'),
    S(2, 'x43', 'Which cell formatting shows 0.25 as 25%?', 'The Percentage number format', [
      ['The Currency number format', 'Currency would show a money symbol.'],
      ['The Date number format', 'Date would show a calendar date.'],
      ['Fill color', 'Fill colour only paints the cell.'],
      ['Borders', 'Borders draw lines.']],
      'The Percentage number format multiplies by 100 and adds the % sign.'),
    S(1, 'x44', 'Which list contains the four basic operators in Excel?', '+, -, * and /', [
      ['+, -, % and #', '% and # are not basic operators.'],
      ['$, &, @ and #', 'These are other symbols.'],
      ['=, >, < and ?', 'Not the arithmetic operators.'],
      ['(, ), [ and ]', 'These are brackets.']],
      'Basic operators: addition (+), subtraction (-), multiplication (*) and division (/).'),
    S(1, 'x45', 'Which operator divides one number by another in Excel?', '/ (slash)', [
      ['* (asterisk)', 'That multiplies.'],
      ['+ (plus)', 'That adds.'],
      ['- (minus)', 'That subtracts.'],
      ['$ (dollar)', 'That makes a reference absolute.']],
      'The division operator is /.'),
    num('x46', 2, 'A1 contains 5 and B1 contains 7. What does =A1+B1 show?', '12', ['57', '35', '2', '75'], '=A1+B1 adds the two values: 5 + 7 = 12.', 'Adding gives 12, not this.', 'excel.Home > ~[0.0,0.25,0.4,0.2] > =5 + 7 = 12.'),
    num('x47', 2, 'A1 contains 8 and B1 contains 5. What does =A1*B1 show?', '40', ['13', '3', '85', '1.6'], '* multiplies: 8 × 5 = 40.', 'Multiplying gives 40, not this.', 'excel.Home > ~[0.0,0.25,0.4,0.2] > =8 × 5 = 40.'),
    num('x48', 2, 'A1 contains 9 and B1 contains 4. What does =A1-B1 show?', '5', ['13', '36', '2.25', '49'], '- subtracts: 9 − 4 = 5.', 'Subtracting gives 5, not this.', 'excel.Home > ~[0.0,0.25,0.4,0.2] > =9 − 4 = 5.'),
    num('x49', 2, 'A1 contains 6 and B1 contains 3. What does =A1/B1 show?', '2', ['18', '9', '3', '0.5'], '/ divides: 6 ÷ 3 = 2.', 'Dividing gives 2, not this.', 'excel.Home > ~[0.0,0.25,0.4,0.2] > =6 ÷ 3 = 2.'),
    S(3, 'x50', 'The formula =A1+B1 is in C1 and you copy it down to C2. What does C2 contain?', '=A2+B2', [
      ['=A1+B1', 'Relative references move when copied.'],
      ['=A1+B2', 'Both references move down one row.'],
      ['=A2+B1', 'Both references move down one row.'],
      ['=$A$1+$B$1', 'Only absolute references stay fixed.']],
      'Relative references adjust to the new position: row 1 becomes row 2.'),
    S(4, 'x51', 'The formula =$A$1*B1 is in C1 and you copy it down to C2. What does C2 contain?', '=$A$1*B2', [
      ['=A2*B2', 'The $ signs keep A1 fixed.'],
      ['=$A$1*B1', 'B1 is relative and moves to B2.'],
      ['=$A$2*B2', '$A$1 stays fixed and does not become $A$2.'],
      ['=A$1*B2', 'The reference is written with $ on both column and row.']],
      '$A$1 is absolute and stays fixed; B1 is relative and becomes B2.'),
    S(3, 'x52', 'Which reference stays completely fixed when the formula is copied?', '$A$1', [
      ['A1', 'A1 is relative.'],
      ['A1:B1', 'A range without $ is relative.'],
      ['=A1', 'A reference without $ is relative.'],
      ['A1+B1', 'That is a formula part, and it is relative.']],
      'A $ before both the column letter and the row number makes the reference absolute.'),
    S(2, 'x53', 'Which formula finds the average of B2:B10?', '=AVERAGE(B2:B10)', [
      ['=SUM(B2:B10)', 'SUM adds the values.', 'excel.Home > AutoSum > =SUM adds the values; it does not average.'],
      ['=COUNT(B2:B10)', 'COUNT counts cells with numbers.'],
      ['=TOTAL(B2:B10)', 'TOTAL is not an Excel function.'],
      ['=B2+B10', 'That adds only two cells.']],
      'AVERAGE calculates the average of a range of cells.'),
    S(2, 'x54', 'Which formula counts how many cells in A1:A20 contain numbers?', '=COUNT(A1:A20)', [
      ['=SUM(A1:A20)', 'SUM adds the numbers.'],
      ['=AVERAGE(A1:A20)', 'AVERAGE calculates the mean.'],
      ['=NUMBER(A1:A20)', 'NUMBER is not an Excel function.'],
      ['=ADD(A1:A20)', 'ADD is not an Excel function.']],
      'COUNT counts the cells that contain numbers.'),
    S(1, 'x55', 'Which formula adds all numbers in C1:C5?', '=SUM(C1:C5)', [
      ['=ADD(C1:C5)', 'ADD is not an Excel function.'],
      ['=TOTAL(C1:C5)', 'TOTAL is not an Excel function.'],
      ['=C1+C5', 'That adds only the first and last cell.'],
      ['=PLUS(C1:C5)', 'PLUS is not an Excel function.']],
      'SUM adds a range of cells.'),
    S(4, 'x56', 'Cells A1:A4 contain 2, 4, the word “none”, and 6. What does =COUNT(A1:A4) return?', '3', [
      ['4', 'COUNT does not count the text cell.'],
      ['12', '12 would be the SUM.'],
      ['2', 'Three cells contain numbers.'],
      ['6', '6 is one of the numbers, not the count.']],
      'COUNT counts only cells that contain numbers: 2, 4 and 6.'),
    S(2, 'x57', 'What do you type first to start a function in a cell?', 'An equal sign (=)', [
      ['The function name', 'The equal sign comes before the name.'],
      ['The range of cells', 'The range comes last.'],
      ['A dollar sign', 'A $ makes a reference absolute.'],
      ['An asterisk', 'An asterisk multiplies.']],
      'Type =, enter the function name, then specify the range of cells.'),
    S(2, 'x58', 'Which chart type shows a trend over time as a connected line?', 'Line chart', [
      ['Pie chart', 'A pie chart shows parts of a whole.'],
      ['Bar chart', 'A bar chart compares values with bars.'],
      ['Scatter plot', 'A scatter plot shows two numeric variables as dots.'],
      ['Table', 'A table is not a chart.']],
      'A line chart connects points to show a trend.', 'excel.Insert > Line > =A line chart shows a trend over time.'),
    S(2, 'x59', 'Which chart type shows parts of a whole as slices?', 'Pie chart', [
      ['Line chart', 'A line chart shows a trend.'],
      ['Bar chart', 'A bar chart compares values.'],
      ['Scatter plot', 'A scatter plot shows pairs of numbers.'],
      ['Column ruler', 'This is not a chart type.']],
      'A pie chart divides a whole into slices.'),
    S(2, 'x60', 'What is the first step in creating a chart?', 'Select the data range', [
      ['Choose a chart type', 'You choose the type after selecting data and opening Insert.'],
      ['Add the chart title', 'Titles are customised after the chart exists.'],
      ['Print the sheet', 'Printing is not a chart step.'],
      ['Freeze the panes', 'Freezing panes is not a chart step.']],
      'Select the data range → Insert tab → choose a chart type.'),
    S(3, 'x61', 'Which order creates a chart?', 'Select the data range → Insert tab → choose a chart type', [
      ['Insert tab → choose a chart type → select the data range', 'Select the data first.'],
      ['Choose a chart type → Home tab → select the data range', 'Charts are on the Insert tab, and you select data first.'],
      ['Select the data range → Review tab → choose a chart type', 'Charts are on the Insert tab.'],
      ['Select the data range → Data tab → choose a chart type', 'Charts are on the Insert tab.']],
      'Select the data range, go to the Insert tab, then choose a chart type.'),
    S(2, 'x62', 'Which chart element explains what each colour in the chart stands for?', 'Legend', [
      ['Title', 'The title names the chart.'],
      ['Data label', 'Data labels show values on the chart.'],
      ['Gridline', 'Gridlines are guide lines behind the chart.'],
      ['Fill color of the cell', 'That is a cell format, not a chart element.']],
      'The legend explains the colours or series of a chart.'),
    S(2, 'x63', 'What are the steps for sorting data?', 'Select the data range → Data tab → click Sort → specify the sort criteria', [
      ['Select the data range → Review tab → click Sort → set a password', 'Sort is on the Data tab.'],
      ['Data tab → click Sort → select the data range', 'Select the range first.'],
      ['Select the data range → Insert tab → click Sort', 'Sort is on the Data tab.'],
      ['Select the data range → View tab → click Freeze Panes', 'That freezes panes; it does not sort.']],
      'Select the range, open the Data tab, click Sort and specify the criteria.', 'excel.Data > Sort > @x_sort > =Choose the column and the order, then click OK.'),
    S(2, 'x64', 'What are the steps for filtering data?', 'Select the data range → Data tab → click Filter → use the drop-down menus to apply criteria', [
      ['Select the range → Home tab → click Filter → set a password', 'Filter is on the Data tab.'],
      ['Data tab → click Sort → choose a chart', 'That is not filtering.'],
      ['Select the range → Insert tab → click PivotTable', 'That creates a PivotTable.'],
      ['Select the range → View tab → click Freeze Panes', 'That freezes panes.']],
      'Select the range, open the Data tab, click Filter and use the drop-downs.', 'excel.Data > Filter > @x_filter > =Use the drop-down arrows to pick the criteria.'),
    S(2, 'x65', 'What does ascending order mean for numbers?', 'From the smallest to the largest', [
      ['From the largest to the smallest', 'That is descending order.'],
      ['In random order', 'Sorting is never random.'],
      ['Only the even numbers', 'Sorting does not remove numbers.'],
      ['Alphabetically only', 'Ascending works for numbers too.']],
      'Ascending = small to large (or A to Z). Descending = large to small (or Z to A).'),
    S(3, 'x66', 'The marks 70, 90 and 80 are sorted in descending order. What is the result?', '90, 80, 70', [
      ['70, 80, 90', 'That is ascending order.'],
      ['80, 90, 70', 'Not sorted.'],
      ['90, 70, 80', 'Not sorted.'],
      ['70, 90, 80', 'Not sorted.']],
      'Descending order goes from the largest to the smallest.'),
    S(3, 'x67', 'You want to see only the students with marks above 80. Which feature do you use?', 'Filter', [
      ['Sort', 'Sort rearranges all the rows, it does not hide any.'],
      ['Freeze Panes', 'Freeze Panes keeps rows visible while scrolling.'],
      ['Protect Sheet', 'Protect Sheet blocks changes.'],
      ['Insert Chart', 'A chart is a picture of the data.']],
      'Filtering displays only the data that meet specific criteria.'),
    S(3, 'x68', 'Which option colours cells that are above a number you choose?', 'Highlight cells rules', [
      ['Data bars', 'Data bars draw a bar inside each cell.'],
      ['Color scales', 'Color scales use a gradient from low to high.'],
      ['Icon sets', 'Icon sets add small icons.'],
      ['Freeze Panes', 'Freeze Panes is not a conditional formatting option.']],
      'Highlight cells rules colour the cells that meet a condition.'),
    S(2, 'x69', 'Which conditional formatting option draws a bar inside each cell that is longer for bigger values?', 'Data bars', [
      ['Highlight cells rules', 'Those colour cells meeting a rule.'],
      ['Color scales', 'Those use a colour gradient.'],
      ['Icon sets', 'Those add small icons.'],
      ['Number format', 'That changes how numbers look, not bars.']],
      'Data bars show the size of each value as a bar.'),
    S(2, 'x70', 'What are the steps for applying conditional formatting?', 'Select the data range → Home tab → Conditional Formatting → choose a rule or create a custom rule', [
      ['Select the data range → Review tab → Conditional Formatting', 'It is on the Home tab.'],
      ['Home tab → Conditional Formatting → select the data range', 'Select the range first.'],
      ['Select the range → Data tab → Conditional Formatting', 'It is on the Home tab.'],
      ['Select the range → Insert tab → Conditional Formatting', 'It is on the Home tab.']],
      'Select the range, open Home, click Conditional Formatting and choose a rule.', 'excel.Home > Conditional Formatting > @x_cf > =Choose a rule.'),
    S(3, 'x71', 'A long patient list scrolls down, and the title row must stay visible. Which feature do you use?', 'Freeze Panes', [
      ['Protect Sheet', 'Protect Sheet blocks changes.'],
      ['Sort', 'Sort rearranges the data.'],
      ['Filter', 'Filter hides rows that do not meet criteria.'],
      ['PivotTable', 'A PivotTable summarises data.']],
      'Freeze Panes keeps selected rows or columns visible while scrolling (View tab).', 'excel.View > Freeze Panes > @x_freeze > =Freeze Top Row keeps the header visible.'),
    S(2, 'x72', 'What are the steps for protecting a worksheet?', 'Review tab → Protect Sheet → set a password', [
      ['View tab → Protect Sheet → set a password', 'Protect Sheet is on the Review tab.'],
      ['Home tab → Protect Sheet → choose a font', 'Not the steps.'],
      ['Insert tab → Protect Sheet → choose a chart', 'Not the steps.'],
      ['Data tab → Protect Sheet → sort the data', 'Not the steps.']],
      'Review tab → Protect Sheet → set a password.', 'excel.Review > Protect Sheet > @x_protect > =Type a password to protect the sheet.'),
    S(2, 'x73', 'Which feature prevents unauthorized changes to the data in a sheet?', 'Protect Sheet', [
      ['Freeze Panes', 'Freeze Panes only keeps rows visible.'],
      ['Sort', 'Sort rearranges data.'],
      ['Filter', 'Filter hides rows.'],
      ['Insert Chart', 'A chart displays data.']],
      'Protect Sheet prevents unauthorized changes to data.'),
    S(2, 'x74', 'What are the steps for creating a PivotTable?', 'Select the data range → Insert tab → click PivotTable', [
      ['Select the data range → Review tab → click PivotTable', 'PivotTable is on the Insert tab.'],
      ['Insert tab → click PivotTable → select the data range', 'Select the range first.'],
      ['Select the data range → Home tab → click PivotTable', 'PivotTable is on the Insert tab.'],
      ['Select the data range → View tab → click PivotTable', 'PivotTable is on the Insert tab.']],
      'Select the data range, open the Insert tab and click PivotTable.', 'excel.Insert > PivotTable > @x_pivdlg > =Choose where to put the PivotTable.'),
    S(4, 'x75', 'Which of these is NOT a way to customize a PivotTable in the lecture?', 'Setting a password for the sheet', [
      ['Adding fields', 'This is a customization option.'],
      ['Removing fields', 'This is a customization option.'],
      ['Changing the calculations', 'This is a customization option.'],
      ['Filtering the data', 'This is a customization option.']],
      'PivotTable customisation: add or remove fields, change calculations, filter data.'),
    S(3, 'x76', 'You must total the sales per department from 500 rows. Which feature fits best?', 'PivotTable', [
      ['Freeze Panes', 'Freeze Panes keeps rows visible.'],
      ['Protect Sheet', 'Protect Sheet blocks changes.'],
      ['Data bars', 'Data bars show sizes inside cells.'],
      ['Sort', 'Sort only rearranges rows.']],
      'PivotTables summarise and analyse large datasets.'),
    S(3, 'x77', 'A teacher wants failing marks to turn red automatically. Which feature is made for that?', 'Conditional Formatting', [
      ['Filter', 'Filter hides rows.'],
      ['Sort', 'Sort only rearranges rows.'],
      ['Freeze Panes', 'Freeze Panes keeps rows visible.'],
      ['Protect Sheet', 'Protect Sheet blocks changes.']],
      'Conditional formatting applies formatting automatically when a condition is met.'),
    S(4, 'x78', 'Which statement is TRUE?', 'Sorting arranges the data; filtering shows only the rows that meet the criteria', [
      ['Sorting hides rows; filtering arranges the data', 'The two are swapped.'],
      ['Sorting protects the sheet; filtering freezes panes', 'Neither does that.'],
      ['Sorting creates a chart; filtering creates a PivotTable', 'Neither does that.'],
      ['Sorting and filtering are the same thing', 'They do different jobs.']],
      'Sorting arranges data in order. Filtering displays only the data that meet the criteria.')
  );
  window.FXMORE = Object.assign(window.FXMORE || {}, {
    x34: 'sum', x37: 'xworkbook', x38: 'enter', x39: 'enter', x40: 'numfmt', x41: 'numfmt', x43: 'numfmt', x46: 'add', x47: 'mult', x48: 'formula', x49: 'formula', x50: 'relref', x51: 'absref', x52: 'absref',
    x53: 'avg', x54: 'count', x55: 'sum2', x56: 'count', x58: 'xchart', x59: 'xchart', x60: 'xchart', x61: 'xchart', x62: 'xchart', x63: 'sort', x64: 'filter', x65: 'sort', x66: 'sort', x67: 'filter',
    x68: 'condfmt', x69: 'databars', x70: 'condfmt', x71: 'freeze', x72: 'xprotect', x73: 'xprotect', x74: 'pivot', x76: 'pivot', x77: 'condfmt'
  });
})();
