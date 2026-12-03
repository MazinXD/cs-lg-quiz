/* Lecture 04 – Microsoft Excel */
(function () {
  const { Q, TAB, BTN, S } = Qh;
  const GRID = '[0.02,0.21,0.95,0.7]', CELL = '[0.47,0.48,0.035,0.022]', NAME = '[0.006,0.17,0.06,0.028]', FB = '[0.07,0.17,0.9,0.028]', SHEET = '[0.05,0.905,0.05,0.03]', COLS = '[0.02,0.2,0.95,0.022]';
  const q = [
    S('x01', 'What is Microsoft Excel mainly used for?', 'Organizing, analysing and calculating with data in a spreadsheet', [
      ['Writing letters and essays', 'Letters and essays are written in Word.'],
      ['Making slideshows', 'Slideshows are made in PowerPoint.'],
      ['Sending email', 'Email is sent from Outlook or a mail service.'],
      ['Managing files and folders', 'File Explorer manages files.']],
      'Excel is a spreadsheet program for organizing, analysing and manipulating data.', 'excel.Home > ~' + GRID + ' > =Excel works with data in a grid of cells.'),
    S('x02', 'Which of these is a common use of Excel?', 'Budgeting and financial calculations', [
      ['Designing a poster with pictures', 'Layout and design is better in Word or PowerPoint.'],
      ['Presenting a lecture with slides', 'That is PowerPoint.'],
      ['Writing a formal letter', 'That is Word.'],
      ['Sending a message to a colleague', 'That is email.']],
      'Excel is used for financial calculations, data analysis, budgeting and project management.', 'excel.Home > ~' + GRID + ' > =Budgets, calculations and data analysis.'),
    Q('x03', 'A collection of worksheets is called a…', 'A workbook is a collection of worksheets (the file itself).', [
      ['Workbook', 'excel.Home > ~' + SHEET + ' > =A workbook is the whole file and can contain many worksheets (tabs at the bottom).'],
      ['Cell', 'excel.Home > ~' + CELL + ' > =A cell is one box in the grid.', 'A cell is one box in the grid.'],
      ['Formula', 'excel.Home > ~' + FB + ' > =A formula is an expression that calculates.', 'A formula is a calculation.'],
      ['Range', null, 'A range is a group of cells.'],
      ['Chart', null, 'A chart is a picture of data.']]),
    Q('x04', 'A single grid of cells where you enter data is a…', 'A worksheet is a grid of rows and columns where you enter data.', [
      ['Worksheet', 'excel.Home > ~' + GRID + ' > =The worksheet: a grid of cells.'],
      ['Workbook', 'excel.Home > ~' + SHEET + ' > =The workbook contains the worksheets.', 'A workbook is the collection of worksheets.'],
      ['Formula', 'excel.Home > ~' + FB + ' > =The formula bar shows the formula in the active cell.', 'A formula is a calculation.'],
      ['Ribbon', 'excel.Home > ~[0.0,0.05,0.99,0.12] > =That is the Ribbon: tabs and commands.', 'The Ribbon holds commands.'],
      ['Status bar', null, 'The status bar shows information at the bottom.']]),
    Q('x05', 'What is a cell?', 'A cell is the intersection of a row and a column.', [
      ['The intersection of a row and a column', 'excel.Home > ' + CELL + ' > =A cell, such as D15, is where a column and a row meet.'],
      ['A whole worksheet', 'excel.Home > ~' + GRID + ' > =That whole grid is the worksheet.', 'The whole grid is the worksheet.'],
      ['A collection of workbooks', null, 'Workbooks are files; they are not collected in a cell.'],
      ['A type of chart', null, 'A cell is not a chart.'],
      ['A function name', null, 'SUM is a function; a cell holds data.']]),
    Q('x06', 'What is a formula in Excel?', 'A formula is an expression that performs a calculation.', [
      ['An expression that performs a calculation', 'excel.Home > ' + FB + ' > =Formulas start with = and calculate, e.g. =A1+B1.'],
      ['A picture of data', null, 'That is a chart.'],
      ['A collection of worksheets', null, 'That is a workbook.'],
      ['A colour applied to a cell', null, 'That is formatting.'],
      ['The name of a file', null, 'File names are not formulas.']]),
    S('x07', 'You click a cell, type data and press Enter. What happens?', 'The data is entered and the selection moves to the next cell', [
      ['The file is saved and closed', 'Enter does not save or close.'],
      ['A new worksheet is added', 'New sheets are added with the + button.'],
      ['The data is deleted', 'Enter confirms data; Delete removes it.'],
      ['A chart is created', 'Charts are made from the Insert tab.']],
      'Steps: click a cell, type the data, press Enter to move to the next cell.', 'excel.Home > ' + CELL + ' > =Click a cell, type, then press Enter.'),
    S('x08', 'Which of these is a cell formatting option?', 'Number format (currency, percentage, date)', [
      ['Page Break', 'Page breaks control printing.'],
      ['Slicer', 'Slicers filter pivot tables.'],
      ['Macro', 'Macros automate tasks.'],
      ['Freeze Panes', 'Freeze Panes keeps rows visible while scrolling.']],
      'Cells can be formatted with number format, alignment, font, fill colour and borders.', 'excel.Home > General > @x_numfmt > =Number format: General, Number, Currency, Date, Percentage…'),
    Q('x09', 'Which basic operator multiplies two cells?', 'The asterisk * is multiplication. + adds, - subtracts, / divides.', [
      ['*  (asterisk)', 'excel.Home > ' + FB + ' > =Use * to multiply, e.g. =A1*B1.'],
      ['x  (letter x)', null, 'Excel does not use the letter x for multiplication.'],
      ['/  (slash)', null, 'The slash divides.'],
      ['+  (plus)', null, 'The plus adds.'],
      ['-  (minus)', null, 'The minus subtracts.']]),
    Q('x10', 'To add the values of A1 and B1 in a cell you type…', 'Formulas start with =, so type =A1+B1.', [
      ['=A1+B1', 'excel.Home > ' + FB + ' > =Type =A1+B1 and press Enter.'],
      ['A1+B1', null, 'Without = Excel treats it as text.'],
      ['=A1B1', null, 'You need the + operator between the cells.'],
      ['A1 + B1 =', null, 'The equal sign goes first.'],
      ['+A1&B1', null, '& joins text; it does not add numbers.']]),
    S('x11', 'A relative reference…', 'Adjusts depending on the position of the cell when copied', [
      ['Never changes when copied', 'That describes an absolute reference.'],
      ['Always points to column A', 'That is not what relative means.'],
      ['Is used only in charts', 'References are used in formulas.'],
      ['Uses the # sign', 'The $ sign is used for absolute references.']],
      'Relative references adjust when you copy the formula to another cell.', 'excel.Home > ' + FB + ' > =A1 copied one cell down becomes A2.'),
    Q('x12', 'Which sign makes a reference absolute (fixed)?', 'The dollar sign $ before the column letter or row number makes it absolute, e.g. $A$1.', [
      ['$', 'excel.Home > ' + FB + ' > =$A$1 stays fixed when copied.'],
      ['#', null, '# is not used for references.'],
      ['%', null, '% means percent.'],
      ['&', null, '& joins text.'],
      ['@', null, '@ is not used for fixed references.']]),
    Q('x13', 'Which function adds a range of cells?', 'SUM adds a range of cells.', [
      ['SUM', 'excel.Home > AutoSum > =AutoSum inserts the SUM function.'],
      ['AVERAGE', null, 'AVERAGE finds the mean, not the total.'],
      ['COUNT', null, 'COUNT counts cells that contain numbers.'],
      ['TOTAL', null, 'Excel has no TOTAL function; use SUM.'],
      ['ADDALL', null, 'There is no ADDALL function.']]),
    Q('x14', 'Which function calculates the average of a range?', 'AVERAGE calculates the average of a range of cells.', [
      ['AVERAGE', 'excel.Home > ' + FB + ' > =For example =AVERAGE(A1:A10).'],
      ['SUM', null, 'SUM adds the values.'],
      ['COUNT', null, 'COUNT counts numeric cells.'],
      ['MEAN', null, 'Excel uses AVERAGE, not MEAN.'],
      ['MID', null, 'MID takes part of a text.']]),
    Q('x15', 'Which function counts the number of cells that contain numbers?', 'COUNT counts the cells containing numbers.', [
      ['COUNT', 'excel.Home > ' + FB + ' > =For example =COUNT(A1:A10).'],
      ['SUM', null, 'SUM adds.'],
      ['AVERAGE', null, 'AVERAGE finds the mean.'],
      ['NUMBER', null, 'There is no NUMBER function for counting.'],
      ['ADD', null, 'There is no ADD function.']]),
    S('x16', 'How do you start using a function in a cell?', 'Type =, enter the function name, then specify the range of cells', [
      ['Type the function name, then press F5', 'Functions start with the equal sign.'],
      ['Click Page Layout, then Margins', 'Margins are for printing.'],
      ['Type # and the function name', 'The # sign does not start a function.'],
      ['Right-click and choose Print', 'Print sends data to a printer.']],
      'Type =, enter the function name, then specify the range of cells.', 'excel.Formulas > Insert Function > =Or use the Formulas tab to pick a function.'),
    S('x17', 'Which of these is a type of chart mentioned in the lecture?', 'Line, bar, pie and scatter plots', [
      ['Slicer and timeline', 'Those filter pivot tables.'],
      ['Header and footer', 'Those belong to printing.'],
      ['Macro and module', 'Those are automation tools.'],
      ['Hyperlink and comment', 'Those are cell extras.']],
      'Types of charts: line charts, bar charts, pie charts and scatter plots.', 'excel.Insert > Charts > =Insert tab → Charts: line, bar, pie, scatter…'),
    TAB('x18', 'After selecting the data range, which tab do you open to insert a chart?', 'excel', 'Insert', 'Recommended Charts > @x_chartdlg', 'Select the data range, go to the Insert tab and choose a chart type.', 'chart commands'),
    S('x19', 'Which of these can you customize on a chart?', 'Titles, labels, legends and colours', [
      ['Only the worksheet name', 'Many more chart parts can be customized.'],
      ['Only the file name', 'File name is not a chart part.'],
      ['Macros and VBA code', 'Macros are separate.'],
      ['Only the font of the formula bar', 'That is not a chart option.']],
      'You can customize chart titles, labels, legends and colours.', '@x_chart > =Chart Design: titles, labels, legends and colours.'),
    S('x20', 'What does sorting do?', 'Arranges data in ascending or descending order', [
      ['Displays only data that meet criteria', 'That is filtering.'],
      ['Adds up all numbers', 'That is SUM.'],
      ['Protects the sheet', 'That is Protect Sheet.'],
      ['Creates a chart', 'That is the Insert tab.']],
      'Sorting arranges data in ascending or descending order.', 'excel.Data > Sort > @x_sort > =Choose the column and the order.'),
    S('x21', 'What does filtering do?', 'Displays only the data that meet specific criteria', [
      ['Arranges data from A to Z', 'That is sorting.'],
      ['Freezes the first row', 'That is Freeze Panes.'],
      ['Adds up a range', 'That is SUM.'],
      ['Deletes duplicate sheets', 'That is not filtering.']],
      'Filtering shows only the rows that match your criteria and hides the others.', 'excel.Data > Filter > @x_filter > =Use the drop-down menu to choose criteria.'),
    TAB('x22', 'Sort and Filter buttons are found on which tab?', 'excel', 'Data', 'Sort > Filter', 'Select the data range, go to the Data tab, then click Sort or Filter.', 'Sort and Filter buttons'),
    TAB('x23', 'Where is Conditional Formatting?', 'excel', 'Home', 'Conditional Formatting > @x_cf', 'Home tab → Conditional Formatting → choose a rule.', 'Conditional Formatting button', { skip: ['Insert'] }),
    S('x24', 'Which is a conditional formatting option?', 'Data bars, color scales and icon sets', [
      ['Header, footer and page number', 'Those are printing items.'],
      ['Sort A to Z', 'Sorting is a Data tab tool.'],
      ['Slicer and timeline', 'Those filter pivot tables.'],
      ['Freeze panes', 'That is on the View tab.']],
      'Conditional formatting offers highlight-cells rules, data bars, color scales and icon sets.', 'excel.Home > Conditional Formatting > @x_cfsub > =Highlight Cells Rules, Top/Bottom, Data Bars, Color Scales, Icon Sets.'),
    S('x25', 'What is the purpose of conditional formatting?', 'To apply formatting automatically based on specific conditions', [
      ['To sort rows alphabetically', 'That is sorting.'],
      ['To keep headings visible when scrolling', 'That is Freeze Panes.'],
      ['To lock cells so nobody edits them', 'That is Protect Sheet.'],
      ['To convert numbers into text', 'That is not its purpose.']],
      'Conditional formatting changes how cells look when they meet a condition (e.g. values above 10 turn red).', 'excel.Home > Conditional Formatting > @x_cf > =e.g. highlight abnormal values automatically.'),
    TAB('x26', 'Freeze Panes keeps rows or columns visible while scrolling. Which tab holds it?', 'excel', 'View', 'Freeze Panes > @x_freeze', 'View tab → Freeze Panes keeps certain rows or columns visible while you scroll.', 'Freeze Panes button'),
    TAB('x27', 'Which tab has Protect Sheet?', 'excel', 'Review', 'Protect Sheet > @x_protect', 'Review tab → Protect Sheet → set a password.', 'Protect Sheet button'),
    S('x28', 'Why do you protect a worksheet?', 'To prevent unauthorized changes to the data', [
      ['To make formulas calculate faster', 'Protection does not change speed.'],
      ['To change the colour of the cells', 'That is formatting.'],
      ['To sort the data', 'That is on the Data tab.'],
      ['To add a chart', 'Charts are on the Insert tab.']],
      'Protecting a sheet (with a password) stops unauthorized changes.', 'excel.Review > Protect Sheet > @x_protect > =Set a password to prevent unauthorized changes.'),
    TAB('x29', 'Which tab do you use to create a PivotTable?', 'excel', 'Insert', 'PivotTable > @x_pivdlg', 'Select the data range, go to the Insert tab and click PivotTable.', 'PivotTable button'),
    S('x30', 'What are PivotTables used for?', 'Summarizing and analysing large datasets', [
      ['Writing long documents', 'That is Word.'],
      ['Protecting files with passwords', 'That is Protect Sheet.'],
      ['Changing the Windows theme', 'That is a Windows setting.'],
      ['Sending emails', 'That is Outlook.']],
      'PivotTables summarize and analyse large datasets.', '@x_pivot > =Drag fields into Rows, Columns and Values to summarize data.'),
    S('x31', 'Which of these can you do to customize a PivotTable?', 'Add or remove fields, change calculations and filter data', [
      ['Add a header and footer', 'Those are printing items.'],
      ['Record a video', 'Excel does not record video.'],
      ['Change the Windows wallpaper', 'That is a Windows setting.'],
      ['Convert it to a Word table automatically', 'That is not a PivotTable option.']],
      'You can add or remove fields, change calculations and filter the data.', '@x_pivot > =Tick fields to add or remove them.'),
    TAB('x32', 'Page Layout settings such as Margins and Orientation are on which tab?', 'excel', 'PageLayout', 'Margins > Orientation', 'The Page Layout tab holds Margins, Orientation, Size and Print Area.', 'Margins button'),
    TAB('x33', 'Which tab holds the function library (AutoSum, Financial, Logical…)?', 'excel', 'Formulas', 'Insert Function > Financial', 'The Formulas tab holds the Function Library.', 'Function Library')
  ];
  window.LECS['04'] = { id: '04', title: 'Microsoft Excel', first: 'excel.Home', questions: q };
})();
