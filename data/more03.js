/* Lecture 03 – extra questions so that every slide of "Microsoft Word" is covered */
(function () {
  const S = (lv, ...a) => { const q = Qh.S(...a); q.d = lv; return q; };
  const T = (lv, ...a) => { const q = Qh.TAB(...a); q.d = lv; return q; };
  const L = window.LECS['03'];
  const LEFT = '[0.2615,0.112,0.013,0.028]', CENTER = '[0.275,0.112,0.013,0.028]', RIGHT = '[0.2888,0.112,0.013,0.028]', JUST = '[0.3025,0.112,0.013,0.028]';
  const FS = '[0.168,0.082,0.025,0.03]', FC = '[0.236,0.112,0.016,0.028]', STY = '[0.42,0.075,0.46,0.06]', DOC = '[0.284,0.19,0.42,0.6]';
  const FILE = '[0.008,0.045,0.017,0.028]';
  L.questions.push(
    S(2, 'w37', 'Which list shows the common uses of Word given in the lecture?', 'Letters, essays, reports, resumes and presentations', [
      ['Budgets, formulas, pivot tables and charts', 'Those are Excel uses.'],
      ['Emails, phone calls, texts and chats', 'Those are communication tools.'],
      ['Slideshows, animations, transitions and notes', 'Those are PowerPoint uses.'],
      ['Folders, files, icons and taskbars', 'Those belong to Windows.']],
      'Common uses of Word: letters, essays, reports, resumes and presentations.', 'word.Home > ~' + DOC + ' > =Letters, essays, reports, resumes: all typed in the document window.'),
    S(2, 'w38', 'Which three groups of topics make up the content of the Word lecture?', 'Word Basics, Document Structure and Inserting Elements', [
      ['Mail Merge, Macros and Pivot Tables', 'Those are advanced lectures.'],
      ['Windows, Excel and Email', 'Those are other lectures.'],
      ['Animations, Transitions and Master Slides', 'Those are PowerPoint topics.'],
      ['Formulas, Functions and Charts', 'Those are Excel topics.']],
      'The content: Word Basics, Document Structure and Inserting Elements.'),
    S(1, 'w39', 'Which list shows the basic text formatting options in the lecture?', 'Font, font size, bold, italic and underline', [
      ['Font, margin, slide, cell and row', 'Margin, slide, cell and row are not text formatting.'],
      ['Header, footer, page break, section and index', 'Those are document structure features.'],
      ['Borders, shading, merge, filter and sort', 'Those are table and Excel features.'],
      ['Bold, italic, macro, formula and hyperlink', 'Macro and formula are not basic text formatting.']],
      'Basic formatting: font, font size, bold, italic and underline.'),
    S(1, 'w40', 'Which alignment button places the selected text in the middle of the page?', 'Center', [
      ['Align Left', 'Left alignment sits on the left edge.', 'word.Home > ' + LEFT + ' > =Align Left puts the text on the left edge.'],
      ['Align Right', 'Right alignment sits on the right edge.', 'word.Home > ' + RIGHT + ' > =Align Right puts the text on the right edge.'],
      ['Justify', 'Justify straightens both edges.', 'word.Home > ' + JUST + ' > =Justify makes both edges straight.'],
      ['Font Color', 'Font Color changes the colour, not the position.', 'word.Home > ' + FC + ' > =Font Color changes the colour of the text.']],
      'The Center button places the text in the middle.', 'word.Home > ' + CENTER + ' > =Center puts the text in the middle of the line.'),
    S(1, 'w41', 'Which alignment lines text up along the right edge?', 'Right-aligned', [
      ['Left-aligned', 'Left-aligned text lines up on the left.', 'word.Home > ' + LEFT + ' > =Left-aligned text sits on the left.'],
      ['Centered', 'Centered text sits in the middle.', 'word.Home > ' + CENTER + ' > =Centered text sits in the middle.'],
      ['Justified', 'Justified text has two straight edges.', 'word.Home > ' + JUST + ' > =Justified text has both edges straight.'],
      ['Bulleted', 'Bullets are a list style, not an alignment.']],
      'Right-aligned text lines up along the right edge.', 'word.Home > ' + RIGHT + ' > =Right-aligned text lines up on the right.'),
    S(1, 'w42', 'Which alignment places text along the left margin?', 'Left-aligned', [
      ['Right-aligned', 'That is the right margin.', 'word.Home > ' + RIGHT + ' > =That is the right side.'],
      ['Centered', 'That is the middle.', 'word.Home > ' + CENTER + ' > =That is the middle.'],
      ['Justified', 'Justified text spreads across both margins.', 'word.Home > ' + JUST + ' > =Justified fills the whole line.'],
      ['Underlined', 'Underline draws a line below the text.']],
      'Left-aligned text sits along the left margin.', 'word.Home > ' + LEFT + ' > =Left-aligned text sits on the left margin.'),
    S(2, 'w43', 'Which list shows the four alignment options from the lecture?', 'Left-aligned, centered, right-aligned and justified', [
      ['Top, middle, bottom and diagonal', 'Not alignment options in Word text.'],
      ['Bold, italic, underline and strikethrough', 'Those are font styles.'],
      ['Single, double, triple and quadruple', 'Those are line spacing ideas.'],
      ['Portrait, landscape, tall and wide', 'Those are page orientation ideas.']],
      'Alignment: left-aligned, centered, right-aligned and justified.'),
    S(1, 'w44', 'Which formatting option changes how big the letters are?', 'Font size', [
      ['Bold', 'Bold makes letters thicker.', 'word.Home > [0.100,0.112,0.013,0.028] > =Bold makes letters thicker, not bigger.'],
      ['Alignment', 'Alignment moves the text.', 'word.Home > ' + CENTER + ' > =Alignment moves the text, it does not resize letters.'],
      ['Font color', 'Font colour changes the colour.', 'word.Home > ' + FC + ' > =Font Color changes the colour.'],
      ['Underline', 'Underline draws a line under the text.', 'word.Home > [0.126,0.112,0.013,0.028] > =Underline adds a line under the text.']],
      'The Font size box changes the size of the letters.', 'word.Home > ' + FS + ' > =Font size: choose a bigger or smaller number.'),
    S(2, 'w45', 'Which benefit of styles lets you change the look of all headings at once?', 'Easy editing', [
      ['Zooming', 'Zoom only changes how large the page looks.'],
      ['Proofreading', 'Proofreading checks spelling and grammar.'],
      ['Page numbering', 'Page numbers are a header/footer element.'],
      ['Mail merging', 'Mail merge personalises letters.']],
      'Easy editing: change the style once and every text that uses it updates.', 'word.Home > ~' + STY + ' > =Change a style once and all text using it updates.'),
    S(2, 'w46', 'What is the first step to apply a style?', 'Select the text you want to format', [
      ['Click Print', 'Printing comes after the document is finished.'],
      ['Insert a page break', 'A page break starts a new page.'],
      ['Save the file', 'Saving does not apply a style.'],
      ['Open the Design tab', 'The Design tab applies themes.']],
      'Select the text, then click the Styles button and choose a style.', 'word.Home > ~' + DOC + ' > =First select the text you want to format.'),
    S(2, 'w47', 'After selecting the text, where do you click to choose a style?', 'The Styles group on the Home tab', [
      ['The Margins button on the Layout tab', 'Margins change the page, not the style.'],
      ['The Table button on the Insert tab', 'That inserts a table.'],
      ['The Spelling button on the Review tab', 'That checks spelling.'],
      ['The Zoom button on the View tab', 'That changes the zoom.']],
      'Click the Styles button/gallery on the Home tab and choose a style.', 'word.Home > ' + STY + ' > =Click a style in the Styles group, for example Heading 1.'),
    S(1, 'w48', 'What does a theme give your document?', 'A consistent look and feel', [
      ['A table of contents', 'A table of contents is a References feature.'],
      ['A page break', 'A page break starts a new page.'],
      ['A hyperlink', 'A hyperlink links to a website or file.'],
      ['A chart', 'A chart is inserted from the Insert tab.']],
      'Themes apply a consistent look and feel: colours, fonts and backgrounds.', 'word.Design > ~[0.0,0.075,0.99,0.07] > =Themes change colours, fonts and backgrounds together.'),
    S(2, 'w49', 'You have opened the Design tab. What is the next step to apply a theme?', 'Choose a theme from the available options', [
      ['Choose a picture from the computer', 'Pictures are inserted from the Insert tab.'],
      ['Click Page Break', 'That is on the Insert tab.'],
      ['Click Save As', 'That is on the File menu.'],
      ['Select the Spelling button', 'That is on the Review tab.']],
      'Go to the Design tab, then choose a theme from the available options.', 'word.Design > ~[0.0,0.075,0.99,0.07] > =Choose a theme from the gallery.'),
    S(2, 'w50', 'Which list shows common elements of headers and footers?', 'Page numbers, date and document title', [
      ['Tables, charts and pictures', 'Those are inserted elements, not header/footer elements.'],
      ['Bold, italic and underline', 'Those are text formatting options.'],
      ['Mail merge, macros and slicers', 'Those are advanced features.'],
      ['Wallpaper, widgets and themes', 'Those are desktop or theme items.']],
      'Common header/footer elements: page numbers, date and document title.'),
    S(1, 'w51', 'Where does a footer appear?', 'At the bottom of every page', [
      ['At the top of every page', 'That is the header.'],
      ['Only on the first page', 'Headers and footers repeat on every page.'],
      ['Only on the last page', 'Headers and footers repeat on every page.'],
      ['Inside a table', 'A footer is part of the page, not a table.']],
      'A footer shows information at the bottom of every page.'),
    S(1, 'w52', 'Where does a header appear?', 'At the top of every page', [
      ['At the bottom of every page', 'That is the footer.'],
      ['Only on the first page', 'Headers and footers repeat on every page.'],
      ['Next to every picture', 'A header is part of the page.'],
      ['In the status bar', 'The status bar is part of the Word window.']],
      'A header shows information at the top of every page.'),
    S(1, 'w53', 'What does a page break do?', 'Forces a new page to start at a specific point', [
      ['Deletes the current page', 'A page break does not delete.'],
      ['Makes the text bold', 'Bold is a font style.'],
      ['Adds a border around the page', 'Borders are a Design feature.'],
      ['Splits the page into two columns', 'Columns are a Layout feature.']],
      'A page break forces a new page to start where you choose.'),
    S(2, 'w54', 'Which steps insert a page break?', 'Insert tab, then click Page Break', [
      ['Layout tab, then click Margins', 'Margins set the page edges.'],
      ['View tab, then click Zoom', 'Zoom only changes how big the page looks.'],
      ['Home tab, then click Bold', 'Bold thickens the text.'],
      ['Review tab, then click Spelling', 'Spelling checks mistakes.']],
      'Go to the Insert tab and click Page Break.', 'word.Insert > Page Break > =Page Break: the text after the cursor moves to a new page.'),
    S(3, 'w55', 'What is the difference between a page break and a section break?', 'A page break only starts a new page; a section break lets each part have its own formatting', [
      ['A page break lets parts have different formatting; a section break only starts a new page', 'The two are swapped.'],
      ['They are exactly the same', 'They have different purposes.'],
      ['A section break deletes pages; a page break adds a header', 'Neither does that.'],
      ['A page break is on the Review tab; a section break is on the View tab', 'Page Break is on Insert and Breaks is on Layout.']],
      'Page break: a new page. Section break: separate formatting options for each section.'),
    S(2, 'w56', 'Which steps create a section break?', 'Layout tab, click Breaks, then choose a section break type', [
      ['Insert tab, click Page Break', 'That only starts a new page.'],
      ['Design tab, click Themes', 'Themes change the look of the whole document.'],
      ['Home tab, click Styles', 'Styles format text.'],
      ['Review tab, click Spelling', 'Spelling checks mistakes.']],
      'Go to the Layout tab, click Breaks and choose a section break type.', 'word.Layout > Breaks > =Choose a section break type, for example Next Page.'),
    S(3, 'w57', 'Which order inserts a picture from your computer, as in the lecture?', 'Insert tab → Pictures → select an image file', [
      ['Review tab → Pictures → select an image file', 'Pictures is on the Insert tab.'],
      ['Insert tab → Table → select an image file', 'Table inserts a table, not a picture.'],
      ['Layout tab → Breaks → select an image file', 'Breaks divide the document.'],
      ['Design tab → Pictures → paste the file', 'Pictures is on the Insert tab.']],
      'Go to the Insert tab, click Pictures, then select an image file.', 'word.Insert > Pictures > @w_picdlg > =Select an image file, then click Insert.'),
    S(2, 'w58', 'You dragged a corner of a picture. What did you do?', 'You resized the picture', [
      ['You cropped the picture', 'Cropping removes parts using the Crop button.'],
      ['You changed the text wrapping', 'Wrapping is a separate option.'],
      ['You deleted the picture', 'Dragging does not delete.'],
      ['You made a hyperlink', 'A hyperlink is made with right-click › Link.']],
      'Click and drag the corners or sides to resize; use Crop to remove unwanted parts.'),
    S(2, 'w59', 'Which list shows the text-wrapping options named in the lecture?', 'In line with text, Square, Tight and Through', [
      ['Bold, Italic, Underline and Strike', 'Those are font styles.'],
      ['Portrait, Landscape, Square and Round', 'Orientation is not wrapping.'],
      ['Left, Center, Right and Justify', 'Those are alignment options.'],
      ['Header, Footer, Margin and Border', 'Those are page features.']],
      'Wrapping options: In line with text, Square, Tight and Through.', '@w_wrap > =The wrap menu: In Line with Text, Square, Tight, Through.'),
    S(2, 'w60', 'Which wrapping option places the picture in the line like a typed character?', 'In line with text', [
      ['Square', 'Square lets text flow around a square box.'],
      ['Tight', 'Tight follows the outline of the picture.'],
      ['Through', 'Through lets text flow through open areas of the picture.'],
      ['Justified', 'Justified is a text alignment, not a wrapping option.']],
      'In line with text keeps the picture in the same line as the words.', '@w_wrap > =In Line with Text keeps the picture inside the line.'),
    S(3, 'w61', 'Which wrapping option lets text flow around the picture in a square shape?', 'Square', [
      ['In line with text', 'The picture stays inside the line, text does not flow around it.'],
      ['Tight', 'Tight follows the outline of the picture, not a square box.'],
      ['Through', 'Through flows text through open areas of the picture.'],
      ['Crop', 'Crop removes parts of the picture; it is not a wrapping option.']],
      'Square wraps the text around the picture in a rectangular box.', '@w_wrap > =Square: text flows around the picture in a box shape.'),
    S(2, 'w62', 'Which steps insert a table?', 'Insert tab → Table → choose the number of rows and columns', [
      ['Home tab → Bold → choose rows and columns', 'Bold formats text.'],
      ['Review tab → Table → choose rows and columns', 'Table is on the Insert tab.'],
      ['View tab → Zoom → choose rows and columns', 'Zoom changes the view.'],
      ['Layout tab → Breaks → choose rows and columns', 'Breaks divide pages and sections.']],
      'Insert tab › Table, then choose the number of rows and columns.', 'word.Insert > Table > =Drag over the grid to choose rows and columns.'),
    S(2, 'w63', 'Which table formatting option adds colour inside the cells?', 'Shading', [
      ['Borders', 'Borders draw the lines around cells.'],
      ['Alignment', 'Alignment positions the text in the cells.'],
      ['Hyperlink', 'A hyperlink links to a website or file.'],
      ['Page break', 'A page break starts a new page.']],
      'Shading fills the cells with colour.', 'word.TableLayout > =Table design: Shading fills the cells with colour.'),
    S(2, 'w64', 'Which table formatting option draws the lines around the cells?', 'Borders', [
      ['Shading', 'Shading adds colour inside the cells.'],
      ['Alignment', 'Alignment positions text in the cells.'],
      ['Zoom', 'Zoom changes the view only.'],
      ['Crop', 'Crop trims pictures.']],
      'Borders draw lines around the cells.', 'word.TableLayout > =Table design: Borders draw lines around the cells.'),
    S(2, 'w65', 'Which steps insert a chart?', 'Insert tab → Charts → choose a chart type', [
      ['Home tab → Charts → choose a chart type', 'Charts is on the Insert tab.'],
      ['Layout tab → Charts → choose a chart type', 'Charts is on the Insert tab.'],
      ['Review tab → Charts → choose a chart type', 'Charts is on the Insert tab.'],
      ['View tab → Charts → choose a chart type', 'Charts is on the Insert tab.']],
      'Insert tab › Charts, then choose a chart type.', 'word.Insert > Chart > =Choose a chart type.'),
    S(1, 'w66', 'What is “linking” in Word?', 'Connecting text or an image to another document or a website', [
      ['Joining two tables into one', 'That is not linking.'],
      ['Changing the font of a paragraph', 'That is formatting.'],
      ['Printing two copies', 'That is printing.'],
      ['Adding page numbers', 'That is a header/footer feature.']],
      'Linking connects text or an image to another document or website.'),
    S(2, 'w67', 'Which of these can you turn into a link?', 'Text or an image', [
      ['Only numbers', 'Any text can be linked, not only numbers.'],
      ['Only page numbers', 'Page numbers are a footer item.'],
      ['Only tables', 'Text or images are linked in the lecture.'],
      ['Only headers', 'Text or images are linked in the lecture.']],
      'Select the text or image you want to link.'),
    S(3, 'w68', 'What is the first step in creating a link?', 'Select the text or image', [
      ['Enter the URL', 'That comes last.'],
      ['Choose Print', 'Printing has nothing to do with links.'],
      ['Click Save As', 'Saving does not create a link.'],
      ['Right-click and choose Link', 'That is the second step.']],
      'First select the text or image, then right-click and choose Link.', 'word.Home > ~' + DOC + ' > =Step 1: select the text or the image.'),
    S(3, 'w69', 'Which order creates a link?', 'Select the text or image → right-click and choose Link → enter the URL or browse for the file', [
      ['Enter the URL → select the text → right-click and choose Link', 'You cannot enter the URL before choosing Link.'],
      ['Right-click and choose Link → select the text → enter the URL', 'Select the text first.'],
      ['Browse for the file → select the text → choose Print', 'Print is not part of linking.'],
      ['Select the text → enter the URL → right-click', 'Right-click and Link come before the URL.']],
      'Select, right-click › Link, then enter the URL or browse for the file.', 'word.Home > ~' + DOC + ' > =Select the text, right-click, choose Link, then enter the URL.'),
    S(1, 'w70', 'In File › Save As, what do you choose?', 'A file name and a location', [
      ['A printer and the number of copies', 'That is File › Print.'],
      ['A theme and a style', 'Those are Design and Home options.'],
      ['A table and a chart', 'Those are inserted from the Insert tab.'],
      ['A header and a footer', 'Those are inserted from the Insert tab.']],
      'Save As: choose a file name and a location.', 'word.Home > ' + FILE + ' > @w_finish > =Save As: choose a file name and location.'),
    S(1, 'w71', 'After File › Print, what do you choose?', 'The printer settings and options', [
      ['The file name and the folder', 'That is Save As.'],
      ['The font and the colour', 'That is formatting.'],
      ['The theme and the style', 'Those are Design and Home options.'],
      ['The table and the chart', 'Those are inserted from the Insert tab.']],
      'Print: choose the printer settings and options.', 'word.Home > ' + FILE + ' > @w_finish > =Print: choose the printer and options.'),
    S(4, 'w72', 'Which action belongs to Document Structure rather than Inserting Elements?', 'Adding page numbers in the footer', [
      ['Inserting a picture', 'Pictures are an inserted element.'],
      ['Inserting a table', 'Tables are an inserted element.'],
      ['Inserting a chart', 'Charts are an inserted element.'],
      ['Creating a hyperlink', 'Links are an inserted element.']],
      'Document Structure: headers, footers, page numbers, sections and breaks.'),
    S(3, 'w73', 'Which topic is NOT in the Word lecture?', 'Pivot tables', [
      ['Headers and footers', 'This is in the lecture.'],
      ['Sections and breaks', 'This is in the lecture.'],
      ['Links and hyperlinks', 'This is in the lecture.'],
      ['Styles and themes', 'This is in the lecture.']],
      'Pivot tables belong to Excel.'),
    S(4, 'w74', 'A report needs a different look in its second part. Which feature do you use?', 'A section break (Layout › Breaks)', [
      ['A page break (Insert › Page Break)', 'A page break only starts a new page.'],
      ['The Zoom button', 'Zoom only changes the view.'],
      ['The Spelling button', 'Spelling checks mistakes.'],
      ['A hyperlink', 'A hyperlink links to a website or file.']],
      'Sections give separate parts of a document different formatting options.'),
    S(4, 'w75', 'You want the same footer text and page number on every page. Which feature is made for that?', 'Insert › Footer', [
      ['Insert › Page Break', 'A page break starts a new page.'],
      ['Layout › Breaks', 'Breaks divide the document into sections.'],
      ['Design › Themes', 'Themes change colours and fonts.'],
      ['Home › Styles', 'Styles format text.']],
      'Headers and footers repeat information on every page: Insert tab › Header or Footer.', 'word.Insert > Footer > =The footer repeats on every page.')
  );
  window.FXMORE = Object.assign(window.FXMORE || {}, {
    w37: 'newdoc', w39: 'bold', w40: 'align', w41: 'align', w42: 'align', w43: 'align', w44: 'fontsize', w45: 'style', w46: 'style', w47: 'style', w48: 'theme', w49: 'theme', w50: 'header', w51: 'header', w52: 'header', w53: 'pagebreak', w54: 'pagebreak', w55: 'section', w56: 'section',
    w57: 'picture', w58: 'resize', w60: 'wrap', w61: 'wrap', w62: 'table', w63: 'tablefmt', w64: 'tablefmt', w65: 'wchart', w66: 'hyperlink', w67: 'hyperlink', w68: 'hyperlink', w69: 'hyperlink', w70: 'saveas', w71: 'print', w74: 'section', w75: 'pagenum'
  });
})();
