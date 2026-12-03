/* Lecture 03 – Microsoft Word */
(function () {
  const { Q, TAB, BTN, S } = Qh;
  const FILE = '[0.008,0.045,0.017,0.028]';
  const QAT = '[0.03,0.006,0.12,0.03]', RIB = '[0.0,0.045,0.99,0.15]', DOC = '[0.284,0.19,0.42,0.6]';
  const B = '[0.100,0.112,0.013,0.028]', I = '[0.113,0.112,0.013,0.028]', U = '[0.126,0.112,0.013,0.028]', FC = '[0.236,0.112,0.016,0.028]';
  const AL = '[0.265,0.112,0.075,0.028]', FN = '[0.098,0.082,0.065,0.03]', FS = '[0.168,0.082,0.025,0.03]', STY = '[0.42,0.075,0.46,0.06]';
  const q = [
    Q('w01', 'What is Microsoft Word?', 'Word is a powerful word-processing program for creating documents such as letters, essays, reports and resumes.', [
      ['A word-processing program for creating documents', 'word.Home > ~' + DOC + ' > =Word is used to type and format documents.'],
      ['A spreadsheet program for calculations', null, 'Spreadsheets are made in Excel, not Word.'],
      ['A program for playing slideshows', null, 'Slideshows are made in PowerPoint.'],
      ['An email service', null, 'Email is sent with programs like Outlook.'],
      ['An operating system', null, 'Windows is an operating system. Word runs on it.']]),
    Q('w02', 'Which of these is a common use of Word?', 'Letters, essays, reports and resumes are all typical Word documents.', [
      ['Writing a resume', 'word.Home > ~' + DOC + ' > =A resume is a typical Word document.'],
      ['Calculating a budget with formulas', null, 'Formulas and budgets are Excel work.'],
      ['Designing a slideshow with animations', null, 'Animations belong to PowerPoint.'],
      ['Recording a lecture video', null, 'Word cannot record video.'],
      ['Managing files and folders', null, 'File Explorer manages files and folders.']]),
    Q('w03', 'The customizable toolbar at the very top left that holds your favourite commands is called…', 'The Quick Access Toolbar holds commands you use often, such as Save and Undo.', [
      ['Quick Access Toolbar', 'word.Home > ~' + QAT + ' > =This is the Quick Access Toolbar: Save, Undo, Redo…'],
      ['Ribbon', 'word.Home > ~' + RIB + ' > =That is the Ribbon: tabs with groups of commands.', 'The Ribbon holds the tabs and their command groups.'],
      ['Document window', 'word.Home > ~' + DOC + ' > =That is the Document window: where you type.', 'The Document window is where you create the text.'],
      ['Status bar', '~[0.0,0.46,0.99,0.03] > =That is the status bar: page and word count.', 'The status bar shows page and word counts.'],
      ['Taskbar', '~[0.0,0.955,0.99,0.045] > =That is the Windows taskbar, not part of Word.', 'The taskbar belongs to Windows, not Word.']]),
    Q('w04', 'Which part of Word contains tabs with groups of related commands?', 'The Ribbon contains the tabs (Home, Insert, Layout…) and their groups of commands.', [
      ['The Ribbon', 'word.Home > ~' + RIB + ' > =The Ribbon: tabs with groups of related commands.'],
      ['The Quick Access Toolbar', 'word.Home > ~' + QAT + ' > =That small bar holds only a few favourite commands.', 'The Quick Access Toolbar has only a few shortcut commands.'],
      ['The Document window', 'word.Home > ~' + DOC + ' > =That is the page you type on.', 'The Document window is where you type.'],
      ['The Start menu', null, 'The Start menu belongs to Windows.'],
      ['The scroll bar', null, 'The scroll bar only moves the page up and down.']]),
    Q('w05', 'The area where you create and edit your document is the…', 'The Document window is the working area where you type and edit.', [
      ['Document window', 'word.Home > ~' + DOC + ' > =The Document window: the white page where you type.'],
      ['Ribbon', 'word.Home > ~' + RIB + ' > =That is the Ribbon.', 'The Ribbon is the command area.'],
      ['Quick Access Toolbar', 'word.Home > ~' + QAT + ' > =That is the Quick Access Toolbar.', 'The Quick Access Toolbar is only a shortcut bar.'],
      ['Title bar', null, 'The title bar shows the file name.'],
      ['Taskbar', null, 'The taskbar shows running Windows programs.']]),
    Q('w06', 'How do you start a new document in Word?', 'Click New, then choose a template or a blank document.', [
      ['Click New, then choose a template or a blank document', 'word.Home > ' + FILE + ' > @w_start > =Choose “Blank document” or a template.'],
      ['Click Design, then Page Break', 'word.Design > =The Design tab applies themes, it does not create documents.', 'Design applies themes.'],
      ['Click View, then Zoom', 'word.View > Zoom > =Zoom only changes how big the page looks.', 'Zoom does not create a document.'],
      ['Click Review, then Spelling', 'word.Review > Spelling > =Spelling checks mistakes in an existing document.', 'Spelling checks existing text.'],
      ['Click Insert, then Table', 'word.Insert > Table > =A table is added to an existing document.', 'Insert Table adds a table to a document.']]),
    S('w07', 'Which of these is NOT basic text formatting?', 'Page Break', [
      ['Bold', 'Bold is basic text formatting.', 'word.Home > ' + B + ' > =Bold is basic text formatting.'],
      ['Underline', 'Underline is basic text formatting.', 'word.Home > ' + U + ' > =Underline is basic text formatting.'],
      ['Font size', 'Font size is basic text formatting.', 'word.Home > ' + FS + ' > =Font size is basic text formatting.'],
      ['Italic', 'Italic is basic text formatting.', 'word.Home > ' + I + ' > =Italic is basic text formatting.']],
      'Font, font size, bold, italic and underline are basic formatting. A page break forces a new page and is not text formatting.',
      'word.Insert > Page Break > =Page Break starts a new page. It is not text formatting.'),
    Q('w08', 'Which button makes selected text slanted?', 'Italic slants the text.', [
      ['Italic (I)', 'word.Home > ' + I + ' > =Italic slants the text.'],
      ['Bold (B)', 'word.Home > ' + B + ' > =Bold makes the text thicker, not slanted.', 'Bold makes text thicker.'],
      ['Underline (U)', 'word.Home > ' + U + ' > =Underline draws a line under the text.', 'Underline draws a line under the text.'],
      ['Font Color (A)', 'word.Home > ' + FC + ' > =Font Color changes the colour of the text.', 'Font Color changes colour.'],
      ['Font Size box', 'word.Home > ' + FS + ' > =Font Size changes how big the text is.', 'Font Size changes the size.']]),
    Q('w09', 'Where do you change the font (typeface) of selected text?', 'On the Home tab, in the Font group, in the font name box.', [
      ['Home tab, Font group', 'word.Home > ' + FN + ' > =The font name box is in the Font group of the Home tab.'],
      ['Layout tab, Page Setup', 'word.Layout > Margins > =Page Setup changes margins and orientation, not the font.', 'Page Setup changes the page, not the font.'],
      ['Review tab, Proofing', 'word.Review > Spelling > =Proofing checks spelling.', 'Proofing checks spelling.'],
      ['View tab, Zoom', 'word.View > Zoom > =Zoom only changes the view.', 'Zoom does not change the font.'],
      ['References tab, Footnotes', 'word.References > Insert Footnote > =Footnotes add notes at the bottom of the page.', 'Footnotes add notes.']]),
    S('w10', 'Which list contains ONLY text alignment options?', 'Left, centered, right and justified', [
      ['Bold, italic, underline, colour', 'Those are font formats, not alignments.'],
      ['Portrait, landscape, margins, columns', 'Those are page layout options.'],
      ['Square, tight, through, in line', 'Those are picture text-wrapping options.'],
      ['Header, footer, page number, date', 'Those are header and footer elements.']],
      'Alignment can be left-aligned, centered, right-aligned or justified.', 'word.Home > ' + AL + ' > =Alignment buttons: left, center, right, justify.'),
    S('w11', 'Justified alignment means…', 'Text is stretched so both the left and right edges are straight', [
      ['All lines are centred on the page', 'That is centred alignment.'],
      ['Only the left edge is straight', 'That is left alignment.'],
      ['Only the right edge is straight', 'That is right alignment.'],
      ['The first line is bold', 'That has nothing to do with alignment.']],
      'Justified text has straight left and right edges, like a newspaper column.', 'word.Home > ' + AL + ' > =Justify makes both edges straight.'),
    S('w12', 'What are styles in Word?', 'Pre-defined sets of formatting options', [
      ['Pictures that decorate the page', 'Pictures are inserted from the Insert tab.'],
      ['Different languages for spell checking', 'Languages are set in the Review tab.'],
      ['Types of printers', 'Printers are chosen in File > Print.'],
      ['Folders for saving documents', 'Folders belong to File Explorer.']],
      'A style is a saved bundle of formatting (font, size, colour, spacing) you apply in one click.', 'word.Home > ' + STY + ' > =The Styles gallery: Normal, Heading, Title…'),
    S('w13', 'Which is a benefit of using styles?', 'Consistency, efficiency and easy editing', [
      ['They make the file smaller on disk', 'Styles are about formatting, not file size.'],
      ['They protect the document with a password', 'Passwords are set in File > Info.'],
      ['They translate the text automatically', 'Translation is in the Review tab.'],
      ['They add pictures automatically', 'Styles do not add pictures.']],
      'Styles keep every heading looking the same (consistency), save time (efficiency) and let you change them all at once (easy editing).', 'word.Home > ' + STY + ' > =Change a style once and every paragraph using it updates.'),
    Q('w14', 'To apply a style to some text you should…', 'Select the text, then choose a style from the Styles group.', [
      ['Select the text, then click a style in the Styles group', 'word.Home > ' + STY + ' > @w_styles > =Select the text first, then pick the style.'],
      ['Click Page Break, then choose a style', 'word.Insert > Page Break > =Page Break does not apply styles.', 'Page Break starts a new page.'],
      ['Select the text, then press Print', 'word.Home > =Print sends the document to the printer.', 'Print sends the document to the printer.'],
      ['Click Header and type the style name', 'word.Insert > Header > =Header adds text to the top of every page.', 'Header edits the top of pages.'],
      ['Click Review, then Word Count', 'word.Review > Count > =Word Count only counts words.', 'Word Count only counts.']]),
    S('w15', 'Which of these are the elements of a theme?', 'Colors, fonts and backgrounds', [
      ['Tables, charts and pictures', 'Those are inserted objects, not theme elements.'],
      ['Headers, footers and page numbers', 'Those are page elements.'],
      ['Bold, italic and underline', 'Those are font formats.'],
      ['Margins, columns and breaks', 'Those are page layout options.']],
      'A theme applies a consistent look using colors, fonts and backgrounds.', 'word.Design > Colors > =Themes control Colors, Fonts and Effects.'),
    TAB('w16', 'Which tab do you open to choose a theme?', 'word', 'Design', 'Themes', 'The Design tab contains Themes: go to Design and choose a theme.', 'Themes button'),
    S('w17', 'What is the purpose of headers and footers?', 'To show information at the top or bottom of every page', [
      ['To add pictures to the middle of the page', 'Pictures are inserted anywhere with Insert > Pictures.'],
      ['To change the page colour', 'Page colour is set in the Design tab.'],
      ['To split the document into chapters', 'Sections and breaks do that.'],
      ['To check spelling', 'Spelling is in the Review tab.']],
      'Headers and footers repeat information (such as page number, date or title) on every page.', 'word.Insert > Header > =Header: repeats at the top of every page.'),
    S('w18', 'Which is a common header or footer element?', 'Page numbers', [
      ['A chart of results', 'Charts are inserted into the page body.'],
      ['A table of 10 columns', 'Tables are usually in the page body.'],
      ['A hyperlink to a website', 'Links go in the text.'],
      ['A page break', 'A page break is not a header/footer element.']],
      'Common elements are page numbers, the date and the document title.', 'word.Insert > Page Number > =Page numbers are the most common footer element.'),
    TAB('w19', 'Which tab holds the Header and Footer buttons?', 'word', 'Insert', 'Header > Footer', 'Go to the Insert tab, then click Header or Footer.', 'Header/Footer buttons'),
    TAB('w20', 'To force the text to continue on a new page you use a Page Break. On which tab is it?', 'word', 'Insert', 'Page Break', 'Insert tab → Page Break forces a new page to start at that point.', 'Page Break button'),
    TAB('w21', 'To divide a document into sections with different formatting, which tab has the Breaks button?', 'word', 'Layout', 'Breaks', 'Layout tab → Breaks → choose a section break type.', 'Breaks button'),
    S('w22', 'What is the purpose of a section?', 'To give parts of a document different formatting options', [
      ['To show the same text on every page', 'That is a header or footer.'],
      ['To correct spelling mistakes', 'Spelling is in Review.'],
      ['To list headings with page numbers', 'That is a table of contents.'],
      ['To protect a document with a password', 'Protection is a File setting.']],
      'Sections let parts of a document have their own margins, orientation or headers.', 'word.Layout > Breaks > =Choose a section break type here.'),
    TAB('w23', 'Which tab do you use to insert a picture from a file?', 'word', 'Insert', 'Pictures > @w_picdlg', 'Insert tab → Pictures → select an image file.', 'Pictures button'),
    S('w24', 'How can you make a picture bigger or smaller?', 'Drag its corners or sides', [
      ['Click Page Break', 'Page Break starts a new page.'],
      ['Press the Print button', 'Print sends the document to the printer.'],
      ['Change the theme', 'A theme does not resize pictures.'],
      ['Use Spelling & Grammar', 'That checks text.']],
      'Click the picture and drag a corner or side handle to resize it.', 'word.Insert > =Click the picture, then drag its corner handles to resize.'),
    S('w25', 'What does the Crop button do to a picture?', 'Removes unwanted parts of the picture', [
      ['Makes the picture bigger', 'Resizing is done by dragging handles.'],
      ['Adds a border around the picture', 'Borders are in Picture Format › Picture Border.'],
      ['Deletes the whole picture', 'Delete removes it, Crop only trims.'],
      ['Rotates it', 'Rotate is a different button.']],
      'Crop trims off the unwanted edges of a picture.', 'word.Insert > Pictures > =After inserting, use Crop to trim unwanted parts.'),
    S('w26', 'Which of these is a text-wrapping option for a picture?', 'Square', [
      ['Justified', 'Justified is a text alignment.'],
      ['Landscape', 'Landscape is a page orientation.'],
      ['Subscript', 'Subscript is a font effect.'],
      ['Hyperlink', 'A hyperlink is a clickable link.']],
      'Wrap options include In line with text, Square, Tight and Through.', '@w_wrap > =Wrap Text options: In Line with Text, Square, Tight, Through…'),
    TAB('w27', 'Which tab do you open to insert a table?', 'word', 'Insert', 'Table', 'Insert tab → Table → choose the number of rows and columns.', 'Table button'),
    S('w28', 'Which of these are table formatting options in the lecture?', 'Borders, shading and alignment', [
      ['Headers, footers and page numbers', 'Those are page elements.'],
      ['Crop, wrap and rotate', 'Those are picture options.'],
      ['Mail merge and labels', 'Those are Mailings tools.'],
      ['Footnotes and endnotes', 'Those are References tools.']],
      'Tables can be formatted with borders, shading and alignment.', '@w_tablestyles > =Table Design: borders, shading and table styles.'),
    TAB('w29', 'Which tab do you open to insert a chart?', 'word', 'Insert', 'Chart', 'Insert tab → Charts → choose a chart type.', 'Chart button'),
    S('w30', 'What is a hyperlink?', 'A clickable link in your document to a website or another file', [
      ['A very long document', 'A hyperlink is a link, not a type of document.'],
      ['A picture style', 'Picture styles are different.'],
      ['A kind of page break', 'It does not break pages.'],
      ['A spell-check suggestion', 'Spell check underlines mistakes.']],
      'A hyperlink connects text or an image to another document or website.', 'word.Insert > Link > =Link lets you connect text or a picture to a website or file.'),
    S('w31', 'How do you create a link from selected text?', 'Right-click, choose Link, then enter the URL or browse for a file', [
      ['Press Page Break, then type the URL', 'Page Break does not create links.'],
      ['Click Design, then Themes', 'Themes change the look.'],
      ['Press Save, then type the URL', 'Save stores the file.'],
      ['Click Layout, then Margins', 'Margins change the page.']],
      'Select the text or image, right-click and choose Link, then enter the URL or browse for a file.', 'word.Insert > Link > =Select the text, then Link → enter the URL.'),
    S('w32', 'How do you save a document with a new name or location?', 'File › Save As, then choose a file name and location', [
      ['Insert › Save As', 'Save As is not on the Insert tab.'],
      ['Design › Save As', 'Save As is not on the Design tab.'],
      ['Review › Save As', 'Save As is not on the Review tab.'],
      ['Layout › Save As', 'Save As is not on the Layout tab.']],
      'Click File › Save As, then pick a name and a location.', 'word.Home > ' + FILE + ' > =File › Save As, choose a name and location.'),
    S('w33', 'How do you print a document?', 'File › Print, then choose the printer settings and options', [
      ['Insert › Print', 'Print is not on the Insert tab.'],
      ['View › Print', 'View changes how the page looks.'],
      ['Review › Print', 'Print is not on the Review tab.'],
      ['Design › Print', 'Print is not on the Design tab.']],
      'Click File › Print and set the printer, number of copies and other options.', 'word.Home > ' + FILE + ' > =File › Print: choose the printer and options.'),
    TAB('w34', 'Margins and Orientation (portrait/landscape) are on which tab?', 'word', 'Layout', 'Margins > Orientation', 'The Layout tab → Page Setup group holds Margins and Orientation.', 'Margins button'),
    TAB('w35', 'Spelling & Grammar is on which tab?', 'word', 'Review', 'Spelling', 'Review tab → Proofing → Spelling & Grammar.', 'Spelling & Grammar button'),
    TAB('w36', 'Which tab changes the Zoom of the page?', 'word', 'View', 'Zoom', 'The View tab → Zoom group controls how large the page looks.', 'Zoom button')
  ];
  window.LECS['03'] = { id: '03', title: 'Microsoft Word', first: 'word.Home', questions: q };
})();
