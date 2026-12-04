/* Lecture 05 – extra questions so that every slide of "Microsoft PowerPoint" is covered */
(function () {
  const S = (lv, ...a) => { const q = Qh.S(...a); q.d = lv; return q; };
  const L = window.LECS['05'];
  L.questions.push(
    S(1, 'p31', 'Which list shows the common uses of PowerPoint from the lecture?', 'Business presentations, classroom lectures and product demonstrations', [
      ['Budgets, formulas and pivot tables', 'Those are Excel uses.'],
      ['Letters, essays and resumes', 'Those are Word uses.'],
      ['Folders, files and icons', 'Those belong to Windows.'],
      ['CC lines, BCC lines and subjects', 'Those belong to email.']],
      'Common uses: business presentations, classroom lectures and product demonstrations.', 'ppt.Home > =Presentations for business, classrooms and product demos.'),
    S(1, 'p32', 'Which three groups of topics make up the PowerPoint lecture?', 'PowerPoint Basics, Formatting Slides and Delivering Presentations', [
      ['Word Basics, Document Structure and Inserting Elements', 'Those are the Word lecture topics.'],
      ['Excel Basics, Formulas and Pivot Tables', 'Those are Excel topics.'],
      ['Mail Merge, Templates and Indexes', 'Those are advanced Word topics.'],
      ['Windows, Taskbar and File Explorer', 'Those are Windows topics.']],
      'Content: PowerPoint Basics, Formatting Slides, Delivering Presentations.'),
    S(1, 'p33', 'What kind of content can a PowerPoint slideshow include?', 'Text, images and multimedia', [
      ['Only numbers', 'PowerPoint is not only for numbers.'],
      ['Only formulas', 'Formulas are Excel.'],
      ['Only emails', 'Emails are sent from a mail program.'],
      ['Only folders', 'Folders belong to File Explorer.']],
      'PowerPoint creates slideshows with text, images and multimedia.'),
    S(2, 'p34', 'Which three panes make up the PowerPoint interface in the lecture?', 'Slides pane, Outline pane and Notes pane', [
      ['Ribbon, Taskbar and Start pane', 'Not the PowerPoint panes.'],
      ['Header pane, Footer pane and Section pane', 'Those are Word ideas.'],
      ['Formula pane, Chart pane and Filter pane', 'Those are Excel ideas.'],
      ['Folder pane, File pane and Recycle pane', 'Those are Windows ideas.']],
      'Slides pane (the slides), Outline pane (the text) and Notes pane (speaker notes).', 'ppt.Home > ~[0.0,0.19,0.14,0.55] > =The Slides pane shows every slide in the presentation.'),
    S(2, 'p35', 'What is the first step to create a new presentation?', 'Click the “New” button', [
      ['Click Slide Show', 'Slide Show plays the presentation.'],
      ['Choose a transition', 'Transitions come after slides exist.'],
      ['Print the handouts', 'Printing comes at the end.'],
      ['Open Presenter View', 'Presenter View is for delivering.']],
      'Click New, then choose a template or start from a blank presentation.', 'ppt.Home > [0.008,0.045,0.017,0.028] > @p_new > =Click New, then choose a template or blank presentation.'),
    S(2, 'p36', 'Which list shows the ways to add a slide?', 'Click New Slide, right-click in the Slides pane, or choose a slide layout', [
      ['Click Slide Show, choose Presenter View, or print handouts', 'Those do not add slides.'],
      ['Press Delete, choose Fade, or click Crop', 'Those do not add slides.'],
      ['Click Spelling, choose Zoom, or click Save', 'Those do not add slides.'],
      ['Click Sort, choose Filter, or click Freeze', 'Those are Excel commands.']],
      'Add slides with the New Slide button, a right-click in the Slides pane, or by choosing a layout.', 'ppt.Home > New Slide > =New Slide adds a slide; you can also right-click in the Slides pane.'),
    S(1, 'p37', 'You right-click in the Slides pane. What can you do?', 'Add a new slide', [
      ['Start Presenter View', 'Presenter View is on the Slide Show tab.'],
      ['Insert a chart', 'Charts are on the Insert tab.'],
      ['Apply a transition', 'Transitions are on the Transitions tab.'],
      ['Print handouts', 'Handouts are printed from the File menu.']],
      'Right-clicking in the Slides pane is one way to add a slide.'),
    S(2, 'p38', 'How do you add text to a slide?', 'Click in a text placeholder, then type', [
      ['Click Slide Show, then type', 'Slide Show does not add text.'],
      ['Open the Notes pane and type', 'That adds speaker notes, not slide text.'],
      ['Choose a transition and type', 'Transitions do not add text.'],
      ['Right-click the Recycle Bin and type', 'This has nothing to do with PowerPoint text.']],
      'Click in a text placeholder and type your text.', 'ppt.Home > ~[0.76,0.31,0.19,0.18] > =Click inside the placeholder and type.'),
    S(1, 'p39', 'Which list shows the text formatting options in PowerPoint?', 'Font, font size, color, alignment, bullet points and numbering', [
      ['Borders, shading and sort', 'Those are table and Excel options.'],
      ['Fade, push and wipe', 'Those are transitions.'],
      ['Entrance, exit and emphasis', 'Those are animations.'],
      ['Outline, slides and notes pages', 'Those are handout options.']],
      'Text formatting: font, font size, colour, alignment, bullet points, numbering.'),
    S(2, 'p40', 'Which formatting option adds a list of dots before each line?', 'Bullet points', [
      ['Numbering', 'Numbering adds 1, 2, 3.'],
      ['Alignment', 'Alignment positions text.'],
      ['Font colour', 'Colour changes the letters.'],
      ['Font size', 'Size changes how big the letters are.']],
      'Bullet points put a dot before each line of a list.'),
    S(3, 'p41', 'Which order adds a picture to a slide?', 'Insert tab → Pictures → select an image file', [
      ['Home tab → Pictures → select an image file', 'Pictures is on the Insert tab.'],
      ['Insert tab → Shapes → select an image file', 'Shapes draws shapes.'],
      ['Design tab → Pictures → select an image file', 'Pictures is on the Insert tab.'],
      ['Review tab → Pictures → paste a file', 'Pictures is on the Insert tab.']],
      'Go to the Insert tab, click Pictures, then select an image file.', 'ppt.Insert > Pictures > =Select an image file, then click Insert.'),
    S(2, 'p42', 'Dragging the corner of a picture on a slide does what?', 'It resizes the picture', [
      ['It crops the picture', 'Cropping uses the Crop button.'],
      ['It deletes the picture', 'Dragging does not delete.'],
      ['It starts the slide show', 'The slide show starts from the Slide Show tab.'],
      ['It adds a transition', 'Transitions come from the Transitions tab.']],
      'Click and drag the corners or sides to resize; use Crop to remove unwanted parts.'),
    S(3, 'p43', 'Which order adds a shape to a slide?', 'Insert tab → Shapes → choose a shape → draw it on the slide', [
      ['Home tab → Shapes → choose a picture → paste it', 'Shapes is on the Insert tab, and you draw shapes.'],
      ['Insert tab → Chart → choose a shape → draw it', 'Chart adds a chart, not a shape.'],
      ['Design tab → Shapes → choose a shape → draw it', 'Shapes is on the Insert tab.'],
      ['Review tab → Shapes → choose a shape → draw it', 'Shapes is on the Insert tab.']],
      'Insert tab › Shapes, choose a shape and draw it on the slide.', 'ppt.Insert > Shapes > =Pick a shape, then drag on the slide to draw it.'),
    S(2, 'p44', 'Which option changes the colour inside a shape?', 'Fill color', [
      ['Outline color', 'Outline colour changes the border line.'],
      ['Shape effects', 'Effects add shadows, glow and similar.'],
      ['Font size', 'Font size changes letters.'],
      ['Transition', 'A transition is a slide effect.']],
      'Shape formatting: fill colour, outline colour and shape effects.'),
    S(2, 'p45', 'Which option changes the colour of a shape’s border line?', 'Outline color', [
      ['Fill color', 'Fill colour paints the inside.'],
      ['Shape effects', 'Effects add shadows, glow, etc.'],
      ['Alignment', 'Alignment positions text.'],
      ['Numbering', 'Numbering adds 1, 2, 3 to lists.']],
      'Outline colour changes the border line of a shape.'),
    S(2, 'p46', 'Which order adds a chart to a slide?', 'Insert tab → Charts → choose a chart type', [
      ['Home tab → Charts → choose a chart type', 'Charts is on the Insert tab.'],
      ['Design tab → Charts → choose a chart type', 'Charts is on the Insert tab.'],
      ['Transitions tab → Charts → choose a type', 'Charts is on the Insert tab.'],
      ['View tab → Charts → choose a type', 'Charts is on the Insert tab.']],
      'Insert tab › Charts, then choose a chart type.', 'ppt.Insert > Chart > =Choose a chart type.'),
    S(2, 'p47', 'Which order adds audio or video to a slide?', 'Insert tab → Audio or Video → select a media file', [
      ['Home tab → Audio or Video → select a media file', 'Audio and Video are on the Insert tab.'],
      ['Transitions tab → Audio → select a file', 'Audio is on the Insert tab.'],
      ['Review tab → Video → select a file', 'Video is on the Insert tab.'],
      ['View tab → Audio → select a file', 'Audio is on the Insert tab.']],
      'Insert tab › Audio or Video, then select a media file.', 'ppt.Insert > Video > =Choose a video file from your computer.'),
    S(1, 'p48', 'Which list shows examples of transition effects?', 'Dissolve, Fade, Wipe and Push', [
      ['Entrance, Exit, Emphasis and Path', 'Those are animation types.'],
      ['Bold, Italic, Underline and Strike', 'Those are font styles.'],
      ['Left, Center, Right and Justify', 'Those are alignment options.'],
      ['Outline, Slides, Notes and Handout', 'Those are printing options.']],
      'Transition examples: Dissolve, Fade, Wipe, Push.', 'ppt.Transitions > ~[0.30,0.075,0.5,0.07] > =Transition effects: Dissolve, Fade, Wipe, Push…'),
    S(2, 'p49', 'Which effect makes the next slide appear by sliding in and pushing the old one out?', 'Push', [
      ['Fade', 'Fade softly dims into the next slide.', 'ppt.Transitions > Fade > =Fade softly changes to the next slide.'],
      ['Dissolve', 'Dissolve breaks the slide into dots.'],
      ['Wipe', 'Wipe sweeps across the slide.', 'ppt.Transitions > Wipe > =Wipe sweeps the new slide in like a curtain.'],
      ['Crop', 'Crop trims pictures; it is not a transition.']],
      'Push slides the new slide in and pushes the old one out.', 'ppt.Transitions > Push > =Push slides the new slide in.'),
    S(3, 'p50', 'Which order applies a transition?', 'Select a slide → Transitions tab → choose a transition effect', [
      ['Choose an effect → select a slide → Animations tab', 'Select the slide first, and use the Transitions tab.'],
      ['Select an object → Animations tab → choose an effect', 'That applies an animation to an object.'],
      ['Select a slide → Insert tab → choose a transition', 'Transitions are on the Transitions tab.'],
      ['Select a slide → View tab → choose a transition', 'Transitions are on the Transitions tab.']],
      'Select a slide, open the Transitions tab, choose an effect.'),
    S(2, 'p51', 'What is the difference between a transition and an animation?', 'A transition moves between slides; an animation moves objects on a slide', [
      ['A transition moves objects on a slide; an animation moves between slides', 'The two are swapped.'],
      ['They are the same thing', 'They work on different things.'],
      ['A transition prints slides; an animation saves slides', 'Neither prints or saves.'],
      ['A transition adds notes; an animation adds handouts', 'Neither does that.']],
      'Transitions: visual effects between slides. Animations: movement for text, shapes and objects.'),
    S(1, 'p52', 'Which are the three kinds of animation effects in the lecture?', 'Entrance, exit and emphasis', [
      ['Dissolve, fade and wipe', 'Those are transitions.'],
      ['Outline, slides and notes', 'Those are print formats.'],
      ['Font, size and colour', 'Those are text formats.'],
      ['Left, centre and right', 'Those are alignments.']],
      'Animation effects: entrance, exit and emphasis.'),
    S(2, 'p53', 'Which animation type makes an object appear on the slide?', 'Entrance', [
      ['Exit', 'Exit makes the object leave.'],
      ['Emphasis', 'Emphasis draws attention to an object already on the slide.'],
      ['Transition', 'A transition is not an animation type.'],
      ['Handout', 'A handout is a printed copy.']],
      'An entrance animation brings an object onto the slide.', 'ppt.Animations > ~[0.1,0.075,0.7,0.07] > =Entrance effects bring the object in.'),
    S(3, 'p54', 'Which order applies an animation?', 'Select an object → Animations tab → choose an animation effect', [
      ['Select a slide → Transitions tab → choose an effect', 'That applies a transition to a slide.'],
      ['Select an object → Insert tab → choose an effect', 'Animations are on the Animations tab.'],
      ['Choose an effect → select an object → Review tab', 'Select the object first, and use the Animations tab.'],
      ['Select an object → View tab → choose an effect', 'Animations are on the Animations tab.']],
      'Select an object, open the Animations tab, choose an animation effect.'),
    S(1, 'p55', 'What are speaker notes for?', 'Giving the presenter additional information', [
      ['Showing text to the audience on the slide', 'Speaker notes are not shown to the audience.'],
      ['Changing the slide background', 'Backgrounds are on the Design tab.'],
      ['Adding an animation', 'Animations are on the Animations tab.'],
      ['Printing the slides', 'Printing is done from File › Print.']],
      'Speaker notes give the presenter additional information.'),
    S(2, 'p56', 'Which steps add speaker notes?', 'Click the Notes pane, then type your notes', [
      ['Click the Slides pane, then type your notes', 'The Slides pane shows slides.'],
      ['Click the Transitions tab, then type your notes', 'That tab applies transitions.'],
      ['Click the Insert tab, then type your notes', 'Insert adds objects.'],
      ['Click the Outline pane, then type your notes', 'The Outline pane shows slide text.']],
      'Click the Notes pane and type your notes.', 'ppt.Home > ~[0.2,0.88,0.6,0.07] > =Click “Click to add notes” and type.'),
    S(1, 'p57', 'Which list shows tips for delivering a presentation?', 'Practise, speak clearly and confidently, use eye contact and use gestures', [
      ['Read every word from the slide, face the screen, speak quietly', 'Those are bad habits.'],
      ['Skip practice, speak fast, avoid eye contact', 'Those are bad habits.'],
      ['Add more text, use small fonts, add many animations', 'Those make slides harder to follow.'],
      ['Turn off the lights, whisper, stay still', 'Not tips from the lecture.']],
      'Delivering tips: practise, speak clearly and confidently, use eye contact, use gestures.', 'ppt.Home > ~[0.2,0.2,0.6,0.5] > =Practise, speak clearly, make eye contact, use gestures.'),
    S(2, 'p58', 'Which tip helps you stay in touch with your audience?', 'Use eye contact', [
      ['Look only at the screen', 'The audience needs eye contact.'],
      ['Read every word aloud', 'Reading hides your connection with the audience.'],
      ['Turn your back to the audience', 'That breaks contact.'],
      ['Speak quietly', 'The lecture says speak clearly and confidently.']],
      'Use eye contact with your audience.'),
    S(2, 'p59', 'Which two things does Presenter View show in addition to your slides?', 'Speaker notes and a timer', [
      ['Handouts and a printer', 'Handouts are printed copies.'],
      ['A chart and a table', 'These are slide content.'],
      ['The Recycle Bin and the taskbar', 'Those belong to Windows.'],
      ['Mail merge and a macro', 'Those belong to Word and Excel.']],
      'Presenter View shows your presentation with speaker notes and a timer.', 'ppt.SlideShow > Presenter View > @p_title > =Presenter View: current slide, next slide, notes and a timer.'),
    S(2, 'p60', 'Which two buttons on the Slide Show tab start the presentation?', 'From Beginning and From Current Slide', [
      ['From Top and From Bottom', 'These buttons do not exist.'],
      ['Start Notes and End Notes', 'These buttons do not exist.'],
      ['New Slide and Delete Slide', 'Those are on the Home tab.'],
      ['Fade and Push', 'Those are transitions.']],
      'Slide Show tab › From Beginning or From Current Slide.', 'ppt.SlideShow > From Beginning > =From Beginning starts at slide 1; From Current Slide starts where you are.'),
    S(1, 'p61', 'Which list shows the handout printing options?', 'Outline format, slides format and notes pages', [
      ['Fade, push and wipe', 'Those are transitions.'],
      ['Entrance, exit and emphasis', 'Those are animation types.'],
      ['Currency, percentage and date', 'Those are Excel number formats.'],
      ['Left, centre and right', 'Those are alignment options.']],
      'Handout options: outline format, slides format and notes pages.', 'ppt.Home > [0.008,0.045,0.017,0.028] > @p_print > =Print: choose Handouts, Notes Pages or Outline.'),
    S(2, 'p62', 'Which printing option prints the slide with its speaker notes?', 'Notes pages', [
      ['Outline format', 'Outline format prints only the text of the slides.'],
      ['Slides format', 'Slides format prints the slides as handouts.'],
      ['Transition format', 'This is not a printing option.'],
      ['Animation format', 'This is not a printing option.']],
      'Notes pages print each slide with its speaker notes.'),
    S(4, 'p63', 'A lecturer wants the audience to take home copies with only the text of each slide. Which handout format?', 'Outline format', [
      ['Slides format', 'That prints pictures of the slides.'],
      ['Notes pages', 'That prints the slide with the speaker notes.'],
      ['A transition', 'Not a print format.'],
      ['An animation', 'Not a print format.']],
      'Outline format prints the text content of the slides.'),
    S(4, 'p64', 'Which statement about the lecture’s sections is correct?', 'Formatting Slides includes backgrounds, layouts, transitions, images, shapes and charts', [
      ['Delivering Presentations includes shapes and charts', 'Shapes and charts belong to Formatting Slides.'],
      ['PowerPoint Basics includes presenter view and handouts', 'Those belong to Delivering Presentations.'],
      ['Formatting Slides includes mail merge and macros', 'Those belong to advanced Word and Excel.'],
      ['PowerPoint Basics includes pivot tables and slicers', 'Those belong to Excel.']],
      'Basics: creating, adding slides and text, templates and themes. Formatting: backgrounds, layouts, transitions, images, shapes, charts. Delivering: presenter view, notes, handouts.')
  );
  window.FXMORE = Object.assign(window.FXMORE || {}, {
    p35: 'newslide', p36: 'newslide', p37: 'newslide', p38: 'addtext', p39: 'pptfmt', p40: 'pptfmt', p41: 'ppic', p42: 'presize', p43: 'shape', p44: 'shapefmt', p45: 'shapefmt', p46: 'pchart', p47: 'media',
    p48: 'transition', p49: 'transition', p50: 'transition', p51: 'transition', p52: 'anim', p53: 'anim', p54: 'anim', p55: 'notes', p56: 'notes', p57: 'ptips', p58: 'ptips', p59: 'presenter', p60: 'show', p61: 'handout', p62: 'handout', p63: 'handout'
  });
})();
