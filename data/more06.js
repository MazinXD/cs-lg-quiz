/* Lecture 06 – extra questions so that every slide of "Advanced Microsoft Word" is covered */
(function () {
  const S = (lv, ...a) => { const q = Qh.S(...a); q.d = lv; return q; };
  const L = window.LECS['06'];
  L.questions.push(
    S(1, 'a35', 'Which three topics make up the content of the Advanced Word lecture?', 'Mail Merge, Templates and Styles, and Tables of Contents and Indexes', [
      ['Word Basics, Document Structure and Inserting Elements', 'Those are the basic Word lecture topics.'],
      ['Animations, Master Slides and Embedded Media', 'Those are advanced PowerPoint topics.'],
      ['Nested Functions, Data Validation and Macros', 'Those are advanced Excel topics.'],
      ['Desktop, Start Menu and Taskbar', 'Those are Windows topics.']],
      'Content: Mail Merge, Templates and Styles, Tables of Contents and Indexes.'),
    S(1, 'a36', 'What is the main document in a mail merge?', 'The document that contains the base template with placeholders', [
      ['The list of recipients', 'That is the data source.'],
      ['The printed copy', 'The printed copy is the result.'],
      ['The email inbox', 'Mail merge does not need an inbox.'],
      ['The Excel chart', 'A chart is not part of a mail merge.']],
      'The main document contains the base template. The data source holds the recipients’ information.', 'word.Mailings > ~[0.284,0.19,0.42,0.6] > =The main document is the letter with placeholders.'),
    S(2, 'a37', 'Which of these can be used as a data source for a mail merge?', 'An Excel spreadsheet with the list of recipients', [
      ['A PowerPoint slide', 'A slide is not a list of recipients.'],
      ['A picture', 'A picture is not a list of recipients.'],
      ['The Recycle Bin', 'It stores deleted files.'],
      ['The Zoom slider', 'It only changes the view.']],
      'The data source is a list of recipients and their information, for example an Excel spreadsheet.', 'word.Mailings > Select Recipients > @w_addrlist > =The data source is the list of recipients, for example an Excel file.'),
    S(3, 'a38', 'Which order creates a mail merge, as in the lecture?', 'Create the main document → create the data source → start the mail merge → insert the fields', [
      ['Insert the fields → start the mail merge → create the data source → create the main document', 'The order is reversed.'],
      ['Start the mail merge → insert the fields → create the main document → create the data source', 'The documents must exist first.'],
      ['Create the data source → insert the fields → create the main document → start the mail merge', 'The main document comes first and fields come last.'],
      ['Print → preview → create the data source → create the main document', 'Printing is the last step.']],
      'Main document with placeholders → data source → start mail merge → insert fields.'),
    S(2, 'a39', 'Which list shows the types of mail merge fields in the lecture?', 'Text, address, date and number fields', [
      ['Header, footer, page and section fields', 'Those are document structure items.'],
      ['Bold, italic, underline and strike fields', 'Those are font styles.'],
      ['Chart, table, picture and shape fields', 'Those are inserted objects.'],
      ['Currency, percentage, date and time cells', 'Those are Excel number formats.']],
      'Field types: text, address, date and number.', 'word.Mailings > [0.277,0.075,0.04,0.065] > @w_mergefield > =Insert text, address, date or number fields.'),
    S(2, 'a40', 'Which button inserts a field such as “First Name” into the main document?', 'Insert Merge Field', [
      ['Select Recipients', 'That chooses the data source.', 'word.Mailings > Select Recipients > @w_addrlist > =Select Recipients chooses the list of people.'],
      ['Preview Results', 'That shows the merged documents.', 'word.Mailings > Preview Results > @w_preview > =Preview Results shows the real names.'],
      ['Finish & Merge', 'That completes the merge.', 'word.Mailings > [0.491,0.075,0.028,0.065] > @w_finish > =Finish & Merge prints or sends the documents.'],
      ['Envelopes', 'That creates envelopes.']],
      'Insert Merge Field adds placeholders such as First Name.', 'word.Mailings > [0.277,0.075,0.04,0.065] > @w_mergefield > =Choose the field, for example First_Name.'),
    S(2, 'a41', 'What do you do after inserting the fields and before printing a mail merge?', 'Preview the merged documents', [
      ['Delete the data source', 'You still need the data source.'],
      ['Close Word', 'That would lose the merge.'],
      ['Insert a footnote', 'A footnote is not part of mail merge.'],
      ['Add a watermark', 'A watermark is not a mail merge step.']],
      'Preview the merged documents, then print them.', 'word.Mailings > Preview Results > @w_preview > =Check each merged letter before printing.'),
    S(2, 'a42', 'A hospital wants to send the same letter to 200 patients, each with their own name. Which Word feature is made for that?', 'Mail merge', [
      ['Track Changes', 'It monitors changes made to a document.'],
      ['Table of Contents', 'It lists headings and page numbers.'],
      ['Footnotes', 'They add extra information at the bottom of a page.'],
      ['Watermark', 'It adds a background image or text.']],
      'Mail merge creates personalised documents from a data source.'),
    S(1, 'a43', 'What is a template?', 'A pre-designed document with formatting and content', [
      ['A single pre-defined set of formatting options', 'That describes a style.'],
      ['A list of headings with page numbers', 'That is a table of contents.'],
      ['A note at the bottom of a page', 'That is a footnote.'],
      ['A list of recipients', 'That is the mail merge data source.']],
      'Templates are pre-designed documents with formatting and content.'),
    S(2, 'a44', 'What is a style?', 'A pre-defined set of formatting options', [
      ['A pre-designed document with content', 'That describes a template.'],
      ['A list of keywords and page numbers', 'That is an index.'],
      ['A cloud storage service', 'Not what a style is.'],
      ['A password', 'A password protects a document.']],
      'Styles are pre-defined sets of formatting options.'),
    S(3, 'a45', 'Which order creates a custom template?', 'Create a new document → apply the formatting → save it as a template', [
      ['Save it as a template → create a new document → apply the formatting', 'Saving comes last.'],
      ['Apply the formatting → save it as a template → create a new document', 'Start with a new document.'],
      ['Create a new document → save it as a template → apply the formatting', 'Format before saving.'],
      ['Print the document → save it as a template → apply the formatting', 'Printing is not a step.']],
      'New document → apply formatting → save as a template.', 'word.Home > [0.008,0.045,0.017,0.028] > @w_finish > =File › Save As, then choose “Word Template”.'),
    S(2, 'a46', 'How do you open the built-in templates?', 'Click File, then New, then choose a template', [
      ['Click Review, then Spelling', 'Spelling checks mistakes.'],
      ['Click View, then Zoom', 'Zoom changes the view.'],
      ['Click Layout, then Margins', 'Margins change the page.'],
      ['Click Insert, then Table', 'Table inserts a table.']],
      'Click File › New and choose a template from the available options.', 'word.Home > [0.008,0.045,0.017,0.028] > @w_start > =New: choose a template from the gallery.'),
    S(2, 'a47', 'What is the first step to apply a style to text?', 'Select the text you want to format', [
      ['Choose a style from the gallery', 'That comes after selecting the text.'],
      ['Save the document', 'Saving is not a step for applying styles.'],
      ['Insert a page break', 'A page break starts a new page.'],
      ['Open the Review tab', 'The Review tab has proofing tools.']],
      'Select the text, then choose a style from the Styles gallery.', 'word.Home > Styles > @w_styles > =Select the text, then choose a style from the gallery.'),
    S(3, 'a48', 'Which order creates a custom style?', 'Home tab → Styles → New Style → customize the style settings', [
      ['Review tab → Styles → New Style → customize', 'Styles are on the Home tab.'],
      ['Home tab → New Style → Styles → customize', 'Open Styles first, then New Style.'],
      ['Insert tab → Styles → New Style → customize', 'Styles are on the Home tab.'],
      ['Home tab → Styles → Delete Style → customize', 'Delete Style removes a style.']],
      'Home tab, click Styles, click New Style and customize the settings.', 'word.Home > Styles > @w_newstyle > =Name the style and choose its font, size and colour.'),
    S(2, 'a49', 'What is the purpose of a table of contents?', 'To automatically generate a list of headings and their page numbers', [
      ['To list keywords alphabetically', 'That is an index.'],
      ['To protect the document', 'That is password protection.'],
      ['To add notes at the bottom of the page', 'That is a footnote.'],
      ['To merge letters with names', 'That is a mail merge.']],
      'A table of contents automatically lists headings and their page numbers.'),
    S(3, 'a50', 'Which order creates a table of contents?', 'Apply heading styles → References tab → click Table of Contents', [
      ['References tab → Table of Contents → apply heading styles', 'Apply heading styles first.'],
      ['Apply heading styles → Review tab → Table of Contents', 'Table of Contents is on the References tab.'],
      ['Home tab → Table of Contents → apply heading styles', 'Table of Contents is on the References tab.'],
      ['Mark the keywords → References tab → Table of Contents', 'Marking keywords is for an index.']],
      'Apply heading styles, go to the References tab and click Table of Contents.', 'word.References > Table of Contents > =Pick an automatic table of contents.'),
    S(2, 'a51', 'Why must you apply heading styles before inserting a table of contents?', 'Because Word builds the list from the heading styles', [
      ['Because headings add page numbers to the footer', 'The table uses headings to know what to list.'],
      ['Because headings protect the document', 'Headings do not protect.'],
      ['Because headings send the document by email', 'Headings do not send anything.'],
      ['Because headings become the mail merge data', 'Headings are not mail merge data.']],
      'Word creates the table of contents from your heading styles.'),
    S(2, 'a52', 'Which option lets the table of contents refresh itself when headings change?', 'Automatic updating', [
      ['Heading levels', 'Heading levels choose how many levels are shown.'],
      ['Formatting', 'Formatting changes the look of the table.'],
      ['Read-only permission', 'That prevents editing.'],
      ['Drop cap', 'A drop cap is a large first letter.']],
      'You can customise heading levels, formatting and automatic updating.'),
    S(1, 'a53', 'What does an index contain?', 'An alphabetical list of keywords with their page numbers', [
      ['A list of headings in page order', 'That is a table of contents.'],
      ['A list of recipients', 'That is the mail merge data source.'],
      ['The accepted changes of a document', 'That belongs to Track Changes.'],
      ['A list of fonts', 'Not what an index is.']],
      'An index is an alphabetical list of keywords and their page numbers.'),
    S(3, 'a54', 'Which order creates an index?', 'Mark the keywords → References tab → click Index', [
      ['References tab → Index → mark the keywords', 'Mark the keywords first.'],
      ['Apply heading styles → References tab → Index', 'Heading styles are for a table of contents.'],
      ['Mark the keywords → Review tab → Index', 'Index is on the References tab.'],
      ['Mark the keywords → Insert tab → Index', 'Index is on the References tab.']],
      'Mark the keywords in your document, then References › Index.', 'word.References > Mark Entry > @w_index > =Mark the keyword, then insert the index.'),
    S(1, 'a55', 'Which one gives extra information at the bottom of the same page?', 'A footnote', [
      ['An endnote', 'An endnote appears at the end of the document.'],
      ['A header', 'A header is at the top of the pages.'],
      ['A comment', 'A comment is a note to a reviewer.'],
      ['A watermark', 'A watermark is background text or image.']],
      'Footnotes appear at the bottom of the page. Endnotes appear at the end of the document.', 'word.References > Insert Footnote > =The note appears at the bottom of the page.'),
    S(2, 'a56', 'Which order adds a footnote or endnote?', 'Insert the footnote or endnote → type the citation or explanation', [
      ['Type the explanation → insert the footnote', 'The note is inserted first, then you type in it.'],
      ['Print the page → insert the endnote', 'Printing is not a step.'],
      ['Protect the document → insert the footnote', 'Protection is not a step.'],
      ['Apply a style → insert the endnote', 'A style is not a step.']],
      'Insert a footnote or endnote, then type the citation or explanation.', 'word.References > Insert Endnote > =Type the explanation in the note area.'),
    S(1, 'a57', 'What is the purpose of Track Changes?', 'To monitor the changes made to a document', [
      ['To create a list of headings', 'That is a table of contents.'],
      ['To create personalised letters', 'That is mail merge.'],
      ['To make the first letter large', 'That is a drop cap.'],
      ['To add a background picture', 'That is a watermark.']],
      'Track Changes monitors the changes made to a document.'),
    S(3, 'a58', 'Which order uses Track Changes?', 'Turn on Track Changes → review and accept or reject the changes', [
      ['Accept the changes → turn on Track Changes', 'You must turn it on first.'],
      ['Save as template → turn on Track Changes', 'Saving as a template is not a step.'],
      ['Mark keywords → accept the changes', 'Marking keywords is for an index.'],
      ['Insert footnote → reject the changes', 'A footnote is not part of Track Changes.']],
      'Turn on Track Changes, then review and accept or reject the changes.', 'word.Review > Track Changes > =Changes are marked; Accept or Reject each one.'),
    S(2, 'a59', 'Which list shows the reviewing and editing tools in the lecture?', 'Comments, revisions and proofreading tools', [
      ['Slicers, timelines and pivot tables', 'Those are Excel tools.'],
      ['Entrance, exit and emphasis effects', 'Those are PowerPoint animations.'],
      ['Headers, footers and page numbers', 'Those are document structure items.'],
      ['Fill color, borders and number format', 'Those are Excel formatting options.']],
      'Reviewing tools: comments, revisions and proofreading tools.', 'word.Review > Comment > =Comments, revisions and proofing tools are on the Review tab.'),
    S(2, 'a60', 'How do you collaborate on a document, according to the lecture?', 'Save it to cloud storage, share it with collaborators, and track changes and comments', [
      ['Print it and read it aloud', 'Printing is not collaboration in the lecture.'],
      ['Rename it and delete the original', 'Not a collaboration method.'],
      ['Apply a drop cap and a watermark', 'Those are advanced formatting.'],
      ['Insert a table of contents and an index', 'Those organise the document.']],
      'Collaboration: save to the cloud, share with collaborators, track changes and comments.', 'word.Home > ~[0.93,0.02,0.07,0.03] > =Share the document with collaborators.'),
    S(2, 'a61', 'Which two options protect a document in the lecture?', 'Password protection and read-only permissions', [
      ['Drop caps and watermarks', 'Those are formatting features.'],
      ['Headers and footers', 'Those add information to pages.'],
      ['Comments and revisions', 'Those are review tools.'],
      ['Footnotes and endnotes', 'Those add explanations.']],
      'Protecting documents: password protection and read-only permissions.', 'word.Review > Restrict Editing > =Restrict editing and add a password.'),
    S(2, 'a62', 'Which advanced formatting technique makes the first letter of a paragraph large?', 'Drop cap', [
      ['Watermark', 'A watermark is a background image or text.'],
      ['Border', 'A border is a line around text or objects.'],
      ['Shading', 'Shading adds colour behind text.'],
      ['Footnote', 'A footnote adds a note at the bottom of the page.']],
      'A drop cap is a large initial letter.'),
    S(2, 'a63', 'What is a watermark?', 'A background image or text behind the content of a page', [
      ['A large initial letter', 'That is a drop cap.'],
      ['A note at the bottom of a page', 'That is a footnote.'],
      ['A line around the page', 'That is a border.'],
      ['A list of keywords', 'That is an index.']],
      'Watermarks are background images or text, such as “DRAFT”.', 'word.Design > Watermark > =Choose a watermark such as DRAFT.'),
    S(3, 'a64', 'Which techniques customize the appearance of text and objects with lines and colour?', 'Borders and shading', [
      ['Drop caps', 'A drop cap makes the first letter large.'],
      ['Watermarks', 'Watermarks are background images or text.'],
      ['Footnotes', 'Footnotes explain text.'],
      ['Track Changes', 'Track Changes monitors edits.']],
      'Borders and shading customise the appearance of text and objects.', 'word.Design > Page Borders > @w_borders > =Borders and Shading dialog.'),
    S(2, 'a65', 'Which list matches the key advanced features in the summary?', 'Mail merge, templates and styles, tables of contents, footnotes and endnotes, tracking changes', [
      ['Slicers, timelines, macros, data validation, lookups', 'Those are advanced Excel features.'],
      ['Entrance, exit, emphasis, motion paths, triggers', 'Those are advanced PowerPoint features.'],
      ['Desktop, Start Menu, Taskbar, File Explorer, Control Panel', 'Those are Windows topics.'],
      ['To, CC, BCC, subject, signature', 'Those are parts of an email.']],
      'Summary: mail merge, templates and styles, tables of contents, footnotes and endnotes, tracking changes.'),
    S(4, 'a66', 'Which statement correctly separates a table of contents from an index?', 'A table of contents lists headings in page order; an index lists keywords alphabetically', [
      ['A table of contents lists keywords alphabetically; an index lists headings in page order', 'The two are swapped.'],
      ['Both are lists of recipients', 'Neither is a list of recipients.'],
      ['A table of contents protects the document; an index tracks changes', 'Neither does that.'],
      ['They are the same feature', 'They are different features.']],
      'Table of contents: headings with page numbers. Index: alphabetical keywords with page numbers.'),
    S(4, 'a67', 'Which statement correctly separates a footnote from an endnote?', 'A footnote is at the bottom of the page; an endnote is at the end of the document', [
      ['A footnote is at the end of the document; an endnote is at the bottom of the page', 'The two are swapped.'],
      ['A footnote is a comment to a reviewer; an endnote is a password', 'Neither is that.'],
      ['Both appear at the top of the page', 'Footnotes and endnotes do not appear at the top.'],
      ['They are the same thing in every way', 'Their positions differ.']],
      'Footnotes appear at the bottom of a page. Endnotes appear at the end of the document.')
  );
  window.FXMORE = Object.assign(window.FXMORE || {}, {
    a36: 'merge', a37: 'merge', a38: 'merge', a39: 'merge', a40: 'merge', a41: 'merge', a42: 'merge', a43: 'template', a45: 'template', a46: 'template', a47: 'style', a48: 'style',
    a49: 'toc', a50: 'toc', a51: 'toc', a52: 'toc', a53: 'index', a54: 'index', a55: 'footnote', a56: 'footnote', a57: 'track', a58: 'track', a59: 'comment', a60: 'share', a61: 'protect', a62: 'dropcap', a63: 'watermark', a64: 'borders'
  });
})();
