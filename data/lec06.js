/* Lecture 06 – Advanced Microsoft Word */
(function () {
  const { Q, TAB, BTN, S } = Qh;
  const FILE = '[0.008,0.045,0.017,0.028]', SHARE = '[0.955,0.022,0.04,0.03]', STY = '[0.42,0.075,0.46,0.06]';
  const q = [
    S('a01', 'What is a mail merge?', 'A feature that creates personalised documents from a data source', [
      ['A tool that joins two Word files into one', 'Merging files is not what mail merge does.'],
      ['A tool that sends email to the whole class automatically without a document', 'Mail merge builds personalised documents from a template and a list.'],
      ['A feature that checks spelling', 'That is Spelling & Grammar in Review.'],
      ['A style for letters', 'A style is a set of formatting options.']],
      'Mail merge creates personalised documents based on a data source such as a list of recipients.', 'word.Mailings > Start Mail Merge > =Start from the Mailings tab.'),
    S('a02', 'Which are the two components of a mail merge?', 'The main document and the data source', [
      ['The header and the footer', 'Those are page elements.'],
      ['The table of contents and the index', 'Those are reference tools.'],
      ['The template and the style', 'Those are about formatting.'],
      ['The footnote and the endnote', 'Those are note tools.']],
      'The main document holds the base template with placeholders; the data source is a list of recipients and their information.', '@w_dear > =Main document with placeholders, e.g. Dear + First_Name field.'),
    S('a03', 'The data source of a mail merge is…', 'A list of recipients and their information (e.g. an Excel spreadsheet)', [
      ['The letter that contains the placeholders', 'That is the main document.'],
      ['The printer', 'The printer is only used at the end.'],
      ['The Ribbon', 'The Ribbon is the command area.'],
      ['A picture file', 'A data source is a list of data.']],
      'The data source is a list of recipients and their information, such as an Excel spreadsheet or an address list.', '@w_addrlist > =The recipient list: title, first name, last name, address…'),
    TAB('a04', 'Which tab do you open to start a mail merge?', 'word', 'Mailings', 'Start Mail Merge', 'The Mailings tab holds all the mail merge tools.', 'Start Mail Merge button'),
    S('a05', 'Which step comes first in creating a mail merge?', 'Create a main document with placeholders', [
      ['Print the merged documents', 'Printing is the last step.'],
      ['Preview the merged documents', 'Preview comes after inserting fields.'],
      ['Insert fields from the data source', 'You first need the main document.'],
      ['Start the mail merge process', 'The main document and data source come first.']],
      'Steps: 1 create the main document with placeholders, 2 create the data source, 3 start the mail merge, 4 insert fields.', 'word.Mailings > =The main document comes first.'),
    S('a06', 'After starting the mail merge, you insert the fields from the data source into…', 'The main document', [
      ['The data source only', 'Fields are placed in the main document.'],
      ['The status bar', 'The status bar shows page info.'],
      ['The Quick Access Toolbar', 'That is a command bar.'],
      ['The printer settings', 'Printer settings are chosen at the end.']],
      'You insert merge fields into the main document where the personal details should appear.', 'word.Mailings > [0.318,0.088,0.032,0.06] > @w_mergefield > =Pick a field such as First_Name.'),
    S('a07', 'Which of these is a type of mail merge field?', 'Text, address, date and number fields', [
      ['Header, footer and page number fields', 'Those are header/footer elements.'],
      ['Bold, italic and underline fields', 'Those are formatting buttons.'],
      ['Chart, table and picture fields', 'Those are inserted objects.'],
      ['Square, tight and through fields', 'Those are picture wrap options.']],
      'Types of fields: text fields, address fields, date fields and number fields.', '@w_mergefield > =Fields: First_Name, Address_Line_1, City, Home_Phone…'),
    S('a08', 'Why preview a mail merge before printing?', 'To check the merged documents for mistakes', [
      ['To make the file smaller', 'Preview does not shrink files.'],
      ['To change the data source colour', 'That is not what preview does.'],
      ['To add a watermark', 'Watermarks are on the Design tab.'],
      ['To protect the document', 'Protection is a separate setting.']],
      'Preview the merged documents first, then print them.', 'word.Mailings > Preview Results > @w_preview > =The First_Name field becomes the real name: Dear Ahmed.'),
    S('a09', 'Where do you finish and print or send a mail merge?', 'Finish & Merge on the Mailings tab', [
      ['Page Break on the Insert tab', 'Page Break starts a new page.'],
      ['Track Changes on the Review tab', 'Track Changes records edits.'],
      ['Watermark on the Design tab', 'Watermark adds background text.'],
      ['Margins on the Layout tab', 'Margins change the page setup.']],
      'Finish & Merge lets you edit individual documents, print them or send email messages.', 'word.Mailings > Finish > @w_finish > =Edit Individual Documents, Print Documents or Send Email Messages.'),
    S('a10', 'What is a template?', 'A pre-designed document with formatting and content', [
      ['A single formatting option', 'That describes a style.'],
      ['A list of recipients', 'That is a mail merge data source.'],
      ['A table of keywords', 'That is an index.'],
      ['A tracked change', 'Tracked changes record edits.']],
      'Templates are pre-designed documents with formatting and content; styles are pre-defined sets of formatting options.', '@w_start > =Templates on the New page: resumes, letters, calendars…'),
    S('a11', 'Which statement correctly separates a template from a style?', 'A template is a whole pre-designed document; a style is a set of formatting options', [
      ['A template formats one word; a style is a whole document', 'It is the other way round.'],
      ['They are exactly the same thing', 'They are different tools.'],
      ['A template is a picture; a style is a table', 'Neither is a picture or table.'],
      ['A style is only used in Excel', 'Styles are used in Word.']],
      'A template is a pre-designed document; a style is a pre-defined set of formatting options.', '@w_styles > =Styles gallery (formatting sets) vs the New page templates.'),
    S('a12', 'How do you create a custom template?', 'Create a new document, apply the formatting, save it as a template', [
      ['Press Page Break, then Print', 'That does not create a template.'],
      ['Insert a chart and press Enter', 'That does not create a template.'],
      ['Use Spelling & Grammar', 'That checks text.'],
      ['Insert a footnote', 'That adds a note.']],
      'Steps: create a new document, apply the desired formatting, save the document as a template.', 'word.Home > ' + FILE + ' > =File › Save As › choose “Word Template”.'),
    S('a13', 'How do you use a built-in template?', 'Click File › New, then choose a template', [
      ['Click Insert › Table', 'That inserts a table.'],
      ['Click Layout › Breaks', 'That inserts a break.'],
      ['Click Review › Track Changes', 'That tracks edits.'],
      ['Click Design › Watermark', 'That adds a watermark.']],
      'Click File › New and choose a template from the available options.', 'word.Home > ' + FILE + ' > @w_start > =Choose a template such as a resume or calendar.'),
    S('a14', 'How do you apply a style to text?', 'Select the text, then choose a style from the Styles gallery', [
      ['Select the text, then click Page Break', 'Page Break starts a new page.'],
      ['Click the Print button', 'Print sends to a printer.'],
      ['Select the text and click Track Changes', 'That records changes.'],
      ['Click Design › Page Borders', 'That adds a border.']],
      'Select the text, then choose a style from the Styles gallery.', 'word.Home > ' + STY + ' > =Choose from Normal, Heading 1, Title…'),
    S('a15', 'How do you create a custom style?', 'Home › Styles › New Style, then customise the settings', [
      ['Insert › Styles › New Style', 'Styles are on the Home tab.'],
      ['Review › Styles › New Style', 'Styles are on the Home tab.'],
      ['View › Styles › New Style', 'Styles are on the Home tab.'],
      ['Layout › Styles › New Style', 'Styles are on the Home tab.']],
      'Go to Home, click Styles, click New Style, then customise the style settings.', 'word.Home > ' + STY + ' > @w_newstyle > =“Create New Style from Formatting”: set name and formatting.'),
    S('a16', 'What does a table of contents do?', 'Automatically lists headings with their page numbers', [
      ['Lists keywords alphabetically', 'That is an index.'],
      ['Lists recipients for a mail merge', 'That is a data source.'],
      ['Adds notes at the bottom of the page', 'Those are footnotes.'],
      ['Records the changes made to the document', 'That is Track Changes.']],
      'A table of contents automatically generates a list of headings and their page numbers.', 'word.References > Table of Contents > =It builds from your heading styles.'),
    S('a17', 'What must you do BEFORE inserting a table of contents?', 'Apply heading styles to your headings', [
      ['Insert a page break after every line', 'Not required.'],
      ['Mark every keyword', 'That is for an index.'],
      ['Turn on Track Changes', 'Not required.'],
      ['Save the document as a template', 'Not required.']],
      'Apply heading styles to the text first, then go to References › Table of Contents.', 'word.Home > ' + STY + ' > word.References > Table of Contents > =Heading styles feed the table of contents.'),
    TAB('a18', 'Which tab holds Table of Contents?', 'word', 'References', 'Table of Contents', 'References tab → Table of Contents.', 'Table of Contents button'),
    S('a19', 'Which of these can you customise in a table of contents?', 'Heading levels, formatting and automatic updating', [
      ['Only the file name', 'More than that can be customised.'],
      ['The mail merge fields', 'Fields belong to mail merge.'],
      ['The printer driver', 'Not part of a table of contents.'],
      ['The slide transition', 'Transitions belong to PowerPoint.']],
      'Customise heading levels, formatting and automatic updating.', 'word.References > Update Table > =Click Update Table after you change headings.'),
    S('a20', 'What is an index?', 'An alphabetical list of keywords and their page numbers', [
      ['A list of headings in page order', 'That is a table of contents.'],
      ['A list of recipients', 'That is a mail merge list.'],
      ['A list of changes', 'That is the revisions list.'],
      ['A list of fonts', 'That is the font menu.']],
      'An index is an alphabetical list of keywords and their page numbers.', 'word.References > Insert Index > =The index lists keywords alphabetically.'),
    S('a21', 'How do you create an index?', 'Mark keywords in the document, then References › Index', [
      ['Apply heading styles, then References › Table of Contents', 'That creates a table of contents.'],
      ['Turn on Track Changes, then review', 'That tracks edits.'],
      ['Insert a page break after each keyword', 'That does not create an index.'],
      ['Use Mailings › Finish & Merge', 'That finishes a mail merge.']],
      'Mark your keywords, go to the References tab, then click Index.', 'word.References > Mark Entry > @w_index > =“Mark Index Entry”: type the main entry and click Mark.'),
    S('a22', 'What is a footnote used for?', 'Extra information at the bottom of a page', [
      ['Extra information at the end of the whole document', 'That is an endnote.'],
      ['A list of keywords', 'That is an index.'],
      ['A list of headings', 'That is a table of contents.'],
      ['A tracked change', 'That is Track Changes.']],
      'Footnotes appear at the bottom of a page; endnotes appear at the end of the document.', 'word.References > Insert Footnote > =A number appears in the text and the note at the page bottom.'),
    S('a23', 'Where do endnotes appear?', 'At the end of the document', [
      ['At the bottom of every page', 'That is a footnote.'],
      ['At the top of every page', 'That is a header.'],
      ['Beside the page number only', 'Not true.'],
      ['In the status bar', 'Not true.']],
      'Endnotes appear at the end of the document.', 'word.References > Insert Endnote > =Endnotes collect at the end of the document.'),
    TAB('a24', 'Which tab holds Footnote and Endnote buttons?', 'word', 'References', 'Insert Footnote > Insert Endnote', 'References tab → Insert Footnote / Insert Endnote.', 'Footnote and Endnote buttons'),
    S('a25', 'What does Track Changes do?', 'Monitors the changes made to a document', [
      ['Keeps rows visible while scrolling', 'That is Freeze Panes in Excel.'],
      ['Creates a table of contents', 'That is on the References tab.'],
      ['Joins documents together', 'That is a merge.'],
      ['Counts the words', 'That is Word Count.']],
      'Track Changes monitors changes made to a document so they can be accepted or rejected.', 'word.Review > Track Changes > =Every edit is marked.'),
    S('a26', 'What can you do with tracked changes?', 'Accept or reject them', [
      ['Convert them into pictures', 'Not possible.'],
      ['Turn them into footnotes', 'Not possible.'],
      ['Move them to the Excel sheet', 'Not possible.'],
      ['Use them as styles', 'Not possible.']],
      'Review the tracked changes, then accept or reject each one.', 'word.Review > Accept > Reject > =Accept keeps a change; Reject removes it.'),
    TAB('a27', 'Which tab holds Track Changes?', 'word', 'Review', 'Track Changes', 'Review tab → Track Changes.', 'Track Changes button'),
    S('a28', 'Which of these are reviewing and editing tools?', 'Comments, revisions and proofreading tools', [
      ['Header, footer and page numbers', 'Those are page elements.'],
      ['Bold, italic and underline', 'Those are font formats.'],
      ['Table, chart and picture', 'Those are inserted objects.'],
      ['Square, tight and through', 'Those are wrap options.']],
      'Reviewing tools: comments, revisions and proofreading tools.', 'word.Review > New Comment > =Comments, tracking and proofing tools are on the Review tab.'),
    S('a29', 'How do you collaborate on a document?', 'Save it to cloud storage, share it with collaborators, track changes and comments', [
      ['Print it and post it', 'That is not online collaboration.'],
      ['Email a screenshot of it', 'A screenshot cannot be edited.'],
      ['Convert it to a slideshow', 'Not needed.'],
      ['Hide it from everyone', 'Collaboration requires sharing.']],
      'Save to a cloud service, share with collaborators and use tracked changes and comments.', 'word.Home > ' + SHARE + ' > =The Share button invites others to the document.'),
    S('a30', 'Which are ways to protect a document?', 'Password protection and read-only permissions', [
      ['Dropcaps and watermarks', 'Those are decorations.'],
      ['Footnotes and endnotes', 'Those are notes.'],
      ['Mail merge and labels', 'Those are Mailings tools.'],
      ['Headers and footers', 'Those are page elements.']],
      'Protection options: password protection and read-only permissions.', 'word.Review > Restrict Editing > =Restrict who can edit; also File › Info › Protect Document.'),
    S('a31', 'What is a drop cap?', 'A large initial letter', [
      ['A background image or text', 'That is a watermark.'],
      ['A border around text', 'That is a border.'],
      ['A footer on every page', 'That is a footer.'],
      ['A list of keywords', 'That is an index.']],
      'Drop caps are large initial letters; watermarks are background images or text.', 'word.Insert > [0.628,0.092,0.028,0.035] > =The first letter becomes large.'),
    TAB('a32', 'Which tab has the Watermark button?', 'word', 'Design', 'Watermark', 'Design tab → Page Background → Watermark.', 'Watermark button'),
    S('a33', 'Where do you add borders and shading around a page or text?', 'Design tab → Page Borders (Borders and Shading dialog)', [
      ['Review tab → Spelling', 'Spelling checks mistakes.'],
      ['References tab → Index', 'Index lists keywords.'],
      ['Mailings tab → Labels', 'Labels create address labels.'],
      ['View tab → Zoom', 'Zoom changes the view.']],
      'Borders and shading customise the appearance of text and objects.', 'word.Design > Page Borders > @w_borders > =Borders and Shading dialog.'),
    S('a34', 'Which are the key advanced features in the summary?', 'Mail merge, templates and styles, tables of contents, footnotes and endnotes, tracking changes', [
      ['Drag-and-drop, bold, italic', 'Those are basic features.'],
      ['Charts, animations, transitions', 'Those are PowerPoint features.'],
      ['Formulas, pivot tables, macros', 'Those are Excel features.'],
      ['Start menu, taskbar, desktop', 'Those are Windows components.']],
      'Key advanced features: mail merge, templates and styles, tables of contents, footnotes and endnotes, tracking changes.', 'word.Mailings > =Mail merge is one of the key advanced features.')
  ];
  window.LECS['06'] = { id: '06', title: 'Advanced Word', first: 'word.Home', questions: q };
})();
